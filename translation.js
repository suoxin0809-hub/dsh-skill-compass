/** Cached batch translation through DSH's optional translator service or public endpoints. */
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { mkdir, rename, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const CACHE_VERSION = 1
const CACHE_LIMIT = 16000
const BING_ENDPOINT = 'https://edge.microsoft.com/translate/translatetext'
const GOOGLE_ENDPOINT = 'https://translate.googleapis.com/translate_a/single'
const REQUEST_TIMEOUT_MS = 12000

function providerLanguage(tag, provider) {
  const lower = String(tag || '').toLowerCase()
  if (['zh', 'zh-cn', 'zh-sg', 'zh-hans'].includes(lower)) return provider === 'google' ? 'zh-CN' : 'zh-Hans'
  if (['zh-tw', 'zh-hk', 'zh-mo', 'zh-hant'].includes(lower)) return provider === 'google' ? 'zh-TW' : 'zh-Hant'
  return tag
}

function combineSignals(signal) {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  return signal ? AbortSignal.any([signal, timeout]) : timeout
}

async function fetchJson(url, init, signal) {
  const response = await fetch(url, { ...init, redirect: 'error', credentials: 'omit', signal: combineSignals(signal) })
  if (!response.ok) {
    await response.body?.cancel().catch(() => {})
    throw new Error(`translation endpoint returned HTTP ${response.status}`)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.byteLength > 1024 * 1024) throw new Error('translation response too large')
  return JSON.parse(buffer.toString('utf8'))
}

async function directBing(text, targetLanguage, sourceLanguage, signal) {
  const url = new URL(BING_ENDPOINT)
  const source = providerLanguage(sourceLanguage || 'auto', 'bing')
  if (source !== 'auto') url.searchParams.set('from', source)
  url.searchParams.set('to', providerLanguage(targetLanguage, 'bing'))
  url.searchParams.set('isEnterpriseClient', 'false')
  const payload = await fetchJson(url, {
    method: 'POST',
    body: JSON.stringify([text]),
    headers: { 'content-type': 'application/json' },
  }, signal)
  const translated = payload?.[0]?.translations?.[0]?.text
  if (typeof translated !== 'string') throw new Error('bing returned an invalid translation')
  return translated
}

async function directGoogle(text, targetLanguage, sourceLanguage, signal) {
  const url = new URL(GOOGLE_ENDPOINT)
  const form = new URLSearchParams({
    client: 'gtx',
    sl: sourceLanguage || 'auto',
    tl: providerLanguage(targetLanguage, 'google'),
    dt: 't',
    q: text,
  })
  const payload = await fetchJson(url, {
    method: 'POST',
    body: form.toString(),
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
  }, signal)
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) throw new Error('google returned an invalid translation')
  return payload[0].map(segment => Array.isArray(segment) && typeof segment[0] === 'string' ? segment[0] : '').join('')
}

/** Prefer DSH's translator service (proxy-aware), then same anonymous protocols directly. */
export async function translateRaw(ctx, text, targetLanguage, signal, sourceLanguage = 'auto') {
  const translator = ctx.get?.('translator')
  if (translator && typeof translator.resolve === 'function' && typeof translator.translate === 'function') {
    for (const provider of ['bing', 'google']) {
      try {
        const spec = translator.resolve({ text, targetLanguage, sourceLanguage, provider })
        const output = await translator.translate(spec, combineSignals(signal))
        if (typeof output === 'string' && output.length > 0) return output
      } catch {
        // Service and direct protocols are tried independently; cancellation still rejects the outer promise.
      }
    }
  }
  let lastError
  for (const attempt of [directBing, directGoogle]) {
    try {
      const output = await attempt(text, targetLanguage, sourceLanguage, signal)
      if (typeof output === 'string' && output.length > 0) return output
    } catch (error) {
      lastError = error
      if (signal?.aborted) throw signal.reason || error
    }
  }
  throw lastError || new Error('translation failed')
}

function sourceProfile(text) {
  const value = String(text || '')
  if ((value.match(/[\u3040-\u30ff]/g) || []).length >= 2) return { bucket: 'ja', hint: 'ja' }
  if ((value.match(/[\uac00-\ud7af]/g) || []).length >= 2) return { bucket: 'ko', hint: 'ko' }
  if ((value.match(/[\u3400-\u9fff]/g) || []).length >= 2) return { bucket: 'zh', hint: 'zh-Hans' }
  if ((value.match(/[\u0400-\u04ff]/g) || []).length >= 2) return { bucket: 'cyrillic', hint: 'auto' }
  if ((value.match(/[\u0600-\u06ff]/g) || []).length >= 2) return { bucket: 'arabic', hint: 'auto' }
  return { bucket: 'latin', hint: 'auto' }
}

function makeBatches(texts, maxChars) {
  const batches = []
  let current = []
  let used = 0
  for (const text of texts) {
    const cost = text.length + 28
    if (current.length > 0 && used + cost > maxChars) {
      batches.push(current)
      current = []
      used = 0
    }
    if (cost > maxChars) {
      // Very long strings are translated alone; callers keep skill fields short.
      batches.push([text])
    } else {
      current.push(text)
      used += cost
    }
  }
  if (current.length > 0) batches.push(current)
  return batches
}

function parseSegments(output, count) {
  const marker = /\[\[\s*SSB[_\s-]*SEG[_\s-]*(\d+)\s*\]\]/g
  const matches = [...output.matchAll(marker)]
  if (matches.length !== count) return null
  const values = new Array(count)
  const seen = new Set()
  for (let i = 0; i < matches.length; i += 1) {
    const index = Number(matches[i][1])
    if (!Number.isInteger(index) || index < 0 || index >= count || seen.has(index)) return null
    seen.add(index)
    const start = matches[i].index + matches[i][0].length
    const end = i + 1 < matches.length ? matches[i + 1].index : output.length
    values[index] = output.slice(start, end).trim()
  }
  return seen.size === count && values.every(Boolean) ? values : null
}

export class TranslationCache {
  constructor(file) {
    this.file = file
    this.entries = new Map()
    this.dirty = false
    this.writeQueue = Promise.resolve()
    try {
      const saved = JSON.parse(readFileSync(file, 'utf8'))
      if (saved && saved.version === CACHE_VERSION && saved.entries && typeof saved.entries === 'object') {
        for (const [key, value] of Object.entries(saved.entries)) {
          if (typeof value === 'string' && value) this.entries.set(key, value)
        }
      }
    } catch {
      // Missing or unreadable cache is treated as empty.
    }
  }

  key(locale, text) {
    return `${String(locale || 'en').toLowerCase()}|${createHash('sha256').update(text).digest('hex')}`
  }

  get(locale, text) {
    return this.entries.get(this.key(locale, text))
  }

  set(locale, source, translated) {
    if (!translated) return
    const cacheKey = this.key(locale, source)
    this.entries.delete(cacheKey)
    this.entries.set(cacheKey, translated)
    while (this.entries.size > CACHE_LIMIT) {
      const oldest = this.entries.keys().next().value
      if (oldest === undefined) break
      this.entries.delete(oldest)
    }
    this.dirty = true
  }

  async save() {
    if (!this.dirty) return
    this.dirty = false
    const payload = { version: CACHE_VERSION, updatedAt: new Date().toISOString(), entries: Object.fromEntries(this.entries) }
    this.writeQueue = this.writeQueue.catch(() => {}).then(async () => {
      await mkdir(path.dirname(this.file), { recursive: true })
      const temporary = `${this.file}.${process.pid}.${Date.now()}.tmp`
      await writeFile(temporary, `${JSON.stringify(payload)}\n`, 'utf8')
      try {
        await rename(temporary, this.file)
      } catch (error) {
        await rm(temporary, { force: true }).catch(() => {})
        throw error
      }
    })
    await this.writeQueue
  }

  /**
   * Translate a set of strings in batches. Returns a map containing every input
   * (translated where successful, original otherwise) and the failed count.
   */
  async translateMany(texts, targetLocale, translateFn, signal, maxChars = 3200) {
    const unique = [...new Set(texts.filter(text => typeof text === 'string' && text.length > 0))]
    const output = new Map()
    const pending = []
    for (const text of unique) {
      const cached = this.get(targetLocale, text)
      if (cached !== undefined) output.set(text, cached)
      else pending.push(text)
    }
    let failed = 0
    const limit = Math.max(600, Math.min(Number(maxChars) || 3200, 3800))
    const buckets = new Map()
    for (const text of pending) {
      const profile = sourceProfile(text)
      if (!buckets.has(profile.bucket)) buckets.set(profile.bucket, { hint: profile.hint, texts: [] })
      buckets.get(profile.bucket).texts.push(text)
    }
    const batches = []
    for (const bucket of buckets.values()) {
      for (const texts of makeBatches(bucket.texts, limit)) batches.push({ texts, hint: bucket.hint })
    }
    const concurrency = 2
    let cursor = 0
    const worker = async () => {
      while (cursor < batches.length) {
        const batch = batches[cursor].texts
        const sourceHint = batches[cursor].hint
        cursor += 1
        const joined = batch.map((text, index) => `[[SSB_SEG_${index}]]\n${text}`).join('\n')
        let translatedText
        try {
          translatedText = await translateFn(joined, sourceHint)
        } catch {
          failed += batch.length
          continue
        }
        const parsed = parseSegments(translatedText, batch.length)
        if (parsed) {
          for (let i = 0; i < batch.length; i += 1) {
            this.set(targetLocale, batch[i], parsed[i])
            output.set(batch[i], parsed[i])
          }
          continue
        }
        // Markers were lost or altered: fall back to per-string requests for this small batch.
        for (let i = 0; i < batch.length; i += 1) {
          if (signal?.aborted) break
          try {
            const translated = await translateFn(batch[i], sourceHint)
            if (translated) {
              this.set(targetLocale, batch[i], translated)
              output.set(batch[i], translated)
            } else {
              failed += 1
            }
          } catch {
            failed += 1
          }
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, batches.length)) }, () => worker()))
    for (const text of unique) if (!output.has(text)) output.set(text, text)
    if (this.dirty) await this.save().catch(() => {})
    return { map: output, translated: pending.length - failed, failed }
  }
}
