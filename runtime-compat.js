/** Small runtime adapters so the Host half also works on older Node/Electron builds. */
import http from 'node:http'
import https from 'node:https'

export function createTimeoutSignal(ms) {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return AbortSignal.timeout(ms)
  }
  const controller = new AbortController()
  const timer = setTimeout(() => {
    const error = new Error(`Operation timed out after ${ms}ms`)
    error.name = 'TimeoutError'
    error.code = 'ABORT_ERR'
    controller.abort(error)
  }, ms)
  if (timer && typeof timer.unref === 'function') timer.unref()
  return controller.signal
}

export function combineSignals(signals) {
  const list = signals.filter(Boolean)
  if (list.length === 0) return undefined
  if (list.length === 1) return list[0]
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.any === 'function') {
    return AbortSignal.any(list)
  }
  const controller = new AbortController()
  const listeners = []
  const cleanup = () => {
    for (const [source, listener] of listeners) source.removeEventListener('abort', listener)
    listeners.length = 0
  }
  const abort = reason => {
    cleanup()
    controller.abort(reason)
  }
  for (const source of list) {
    if (source.aborted) {
      abort(source.reason)
      return controller.signal
    }
    const listener = () => abort(source.reason)
    listeners.push([source, listener])
    source.addEventListener('abort', listener, { once: true })
  }
  return controller.signal
}

function nodeRequestJson(url, init, signal, maxBytes) {
  return new Promise((resolve, reject) => {
    let settled = false
    const finish = (error, value) => {
      if (settled) return
      settled = true
      if (error) reject(error)
      else resolve(value)
    }
    let target
    try {
      target = url instanceof URL ? url : new URL(url)
    } catch (error) {
      finish(error)
      return
    }
    const transport = target.protocol === 'https:' ? https : http
    const request = transport.request(target, {
      method: init.method || 'GET',
      headers: init.headers || {},
    }, response => {
      const status = response.statusCode || 0
      if (status >= 300 && status < 400) {
        response.resume()
        finish(new Error('translation endpoint redirects are not allowed'))
        return
      }
      if (status < 200 || status >= 300) {
        response.resume()
        finish(new Error(`translation endpoint returned HTTP ${status}`))
        return
      }
      const chunks = []
      let size = 0
      response.on('data', chunk => {
        size += chunk.length
        if (size > maxBytes) {
          request.destroy(new Error('translation response too large'))
          return
        }
        chunks.push(chunk)
      })
      response.on('end', () => {
        try {
          finish(null, JSON.parse(Buffer.concat(chunks).toString('utf8')))
        } catch (error) {
          finish(error)
        }
      })
      response.on('error', error => finish(error))
    })
    request.on('error', error => finish(error))
    if (signal) {
      if (signal.aborted) {
        request.destroy(signal.reason || new Error('aborted'))
        return
      }
      const onAbort = () => request.destroy(signal.reason || new Error('aborted'))
      signal.addEventListener('abort', onAbort, { once: true })
      request.on('close', () => signal.removeEventListener('abort', onAbort))
    }
    if (init.body !== undefined && init.body !== null) request.write(init.body)
    request.end()
  })
}

/** Fetch JSON with bounded response size; falls back to node:http(s) when global fetch is absent. */
export async function requestJson(url, init, signal, maxBytes = 1024 * 1024) {
  if (typeof fetch === 'function') {
    const response = await fetch(url, {
      ...init,
      redirect: 'error',
      credentials: 'omit',
      signal,
    })
    if (!response.ok) {
      await response.body?.cancel?.().catch(() => {})
      throw new Error(`translation endpoint returned HTTP ${response.status}`)
    }
    const buffer = Buffer.from(await response.arrayBuffer())
    if (buffer.byteLength > maxBytes) throw new Error('translation response too large')
    return JSON.parse(buffer.toString('utf8'))
  }
  return nodeRequestJson(url, init, signal, maxBytes)
}
