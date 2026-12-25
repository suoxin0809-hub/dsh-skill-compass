/**
 * Skill switchboard: automatic skill analysis, bundle grouping, localization,
 * per-skill and whole-bundle switches, and a small same-origin HTTP API.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { mkdir, rename, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'
import {
  SECTION_DEFS, classifySection, deriveBundle, humanizeIdentifier, parseSkillFrontmatter,
  sectionDefinition, slugHash, summarizeSkill,
} from './catalog-engine.js'
import { createTimeoutSignal } from './runtime-compat.js'
import { UI_EN, UI_ZH, isEnglish, isMostlyChinese, isMostlyEnglish, isZhHans, normalizeLocaleTag } from './ui-i18n.js'
import { TranslationCache, translateRaw } from './translation.js'

export const name = 'skill-compass'
// Only the HTTP host is a hard dependency for the Web panel. Skills, Agents,
// working directories and the translator are resolved optionally at runtime.
export const inject = ['webServer']
export { summarizeSkill }

const BASE = '/skill-compass'
const STATE_VERSION = 1
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const REGISTRY_PATCH = Symbol.for('dsh.skill-switchboard.registry-patch')

function errorText(error) {
  return error instanceof Error ? error.message : String(error)
}

function getService(ctx, name) {
  try {
    if (typeof ctx.get === 'function') {
      const service = ctx.get(name)
      if (service !== undefined && service !== null) return service
    }
  } catch {
    // Older Cordis hosts may not expose ctx.get(); fall back to direct access.
  }
  try {
    return ctx[name]
  } catch {
    return undefined
  }
}

function warn(ctx, message) {
  try {
    const logger = getService(ctx, 'logger')
    if (logger && typeof logger.warn === 'function') logger.warn(message)
    else if (typeof console !== 'undefined' && typeof console.warn === 'function') console.warn(message)
  } catch {
    // Logging must never break a request.
  }
}

function normalizeSkillArray(value) {
  if (Array.isArray(value)) return value
  if (value && Array.isArray(value.skills)) return value.skills
  return []
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status })
}

function dshHomeDir() {
  return process.env.DSH_HOME || path.join(homedir(), '.dsh')
}

function agentsHomeDir() {
  return process.env.DSH_AGENTS_HOME || path.join(homedir(), '.agents')
}

function parseBooleanFrontmatter(value, fallback) {
  if (value === undefined) return fallback
  const normalized = String(value).trim().replace(/^['"]|['"]$/g, '').toLowerCase()
  if (['true', 'yes', 'on', '1'].includes(normalized)) return true
  if (['false', 'no', 'off', '0'].includes(normalized)) return false
  return fallback
}

/** Fallback parser used only when no live Agent can supply its scoped skill catalog. */
function parseUserSkillDirectory(directory, source) {
  const output = []
  let entries
  try {
    entries = readdirSync(directory, { withFileTypes: true })
  } catch {
    return output
  }
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const file = path.join(directory, entry.name, 'SKILL.md')
    let raw
    try {
      raw = readFileSync(file, 'utf8').replace(/\r\n?/g, '\n')
    } catch {
      continue
    }
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
    if (!match) continue
    const front = match[1]
    const content = match[2]
    const get = key => {
      const found = front.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, 'm'))
      return found ? found[1].replace(/^['"]|['"]$/g, '') : undefined
    }
    const skillName = get('name') || entry.name
    const description = get('description')
    if (!SKILL_NAME.test(skillName) || !description) continue
    output.push({
      summary: {
        name: skillName,
        description,
        invocation: {
          modelInvocable: parseBooleanFrontmatter(get('disable-model-invocation'), false) === false,
          userInvocable: parseBooleanFrontmatter(get('user-invocable'), true),
        },
        source,
        provider: 'filesystem',
        path: file,
      },
      content,
      lookup: undefined,
    })
  }
  return output
}

/** Install an instance-level filter on the shared skill registry (snapshot/list/get shapes). */
function installRegistryFilter(registry, isDisabled) {
  const previous = registry[REGISTRY_PATCH]
  if (previous && typeof previous.dispose === 'function') previous.dispose()

  const original = {
    list: registry.list,
    snapshot: registry.snapshot,
    get: registry.get,
  }
  let disposed = false

  const hasList = typeof original.list === 'function'
  const hasSnapshot = typeof original.snapshot === 'function'
  const hasGet = typeof original.get === 'function'

  const list = hasList ? async function skillSwitchboardList(options = {}) {
    const current = await original.list.call(registry, options)
    if (Array.isArray(current)) return current.filter(skill => !isDisabled(skill.name))
    if (current && Array.isArray(current.skills)) {
      return { ...current, skills: current.skills.filter(skill => !isDisabled(skill.name)) }
    }
    return current
  } : undefined
  const snapshot = hasSnapshot ? async function skillSwitchboardSnapshot(options = {}) {
    const current = await original.snapshot.call(registry, options)
    if (Array.isArray(current)) return current.filter(skill => !isDisabled(skill.name))
    return {
      ...current,
      skills: normalizeSkillArray(current).filter(skill => !isDisabled(skill.name)),
    }
  } : undefined
  const get = hasGet ? async function skillSwitchboardGet(skillName, options = {}) {
    if (isDisabled(skillName)) return undefined
    const definition = await original.get.call(registry, skillName, options)
    if (definition === undefined) return undefined
    return isDisabled(skillName) ? undefined : definition
  } : undefined

  const patch = {
    original,
    dispose() {
      if (disposed) return
      disposed = true
      if (hasList && registry.list === list) registry.list = original.list
      if (hasSnapshot && registry.snapshot === snapshot) registry.snapshot = original.snapshot
      if (hasGet && registry.get === get) registry.get = original.get
      if (registry[REGISTRY_PATCH] === patch) delete registry[REGISTRY_PATCH]
    },
  }

  if (hasList) registry.list = list
  if (hasSnapshot) registry.snapshot = snapshot
  if (hasGet) registry.get = get
  registry[REGISTRY_PATCH] = patch
  return patch
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(JSON.stringify(body))
}

function sameOrigin(req) {
  const origin = req.headers.origin
  if (!origin) return true
  try {
    return new URL(origin).host === req.headers.host
  } catch {
    return false
  }
}

async function readJsonBody(req, limit = 16 * 1024) {
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
    throw httpError(415, 'Expected application/json')
  }
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw httpError(413, 'Request body too large')
    chunks.push(chunk)
  }
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('JSON object expected')
    }
    return parsed
  } catch (error) {
    throw httpError(400, `Invalid JSON body: ${errorText(error)}`)
  }
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length)
  let cursor = 0
  async function run() {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await worker(items[index], index)
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, () => run())
  await Promise.all(workers)
  return results
}

function autoGroupZh(group) {
  const count = group.members.length
  const bundle = group.bundle
  switch (bundle.type) {
    case 'builtin':
      return {
        title: 'DSH 内置与系统',
        subtitle: '随 DSH 与已安装插件提供',
        description: '随 DSH 提供的系统、插件开发、办公与诊断类技能。',
        icon: 'system',
      }
    case 'plugin': {
      const label = humanizeIdentifier(bundle.provider)
      return {
        title: `${label} 技能包`,
        subtitle: `插件 · ${bundle.provider}`,
        description: `由插件 ${bundle.provider} 提供的 ${count} 个技能。`,
        icon: 'system',
      }
    }
    case 'author':
      return {
        title: `${bundle.authorLabel} 合集`,
        subtitle: `${bundle.authorLabel}${bundle.version ? ` · v${bundle.version}` : ''}`,
        description: `来自 ${bundle.authorLabel} 的 ${count} 个技能${bundle.version ? `（v${bundle.version}）` : ''}。`,
        icon: 'palette',
      }
    case 'standalone':
      return {
        title: group.baseTitle,
        subtitle: '独立技能',
        description: '从独立目录安装的技能。',
        icon: 'skill',
      }
    case 'project':
    case 'collection':
    default:
      return {
        title: bundle.baseTitle,
        subtitle: bundle.subtitle,
        description: bundle.description,
        icon: bundle.icon || 'system',
      }
  }
}

export function apply(ctx) {
  const stateFile = path.join(dshHomeDir(), 'skill-compass.json')
  const legacyStateFile = path.join(dshHomeDir(), 'skill-switchboard.json')
  const cacheFile = path.join(dshHomeDir(), 'skill-compass-cache.json')
  const translations = new TranslationCache(cacheFile)
  let disabled = new Set()
  let updatedAt = null

  try {
    let stored
    try {
      stored = JSON.parse(readFileSync(stateFile, 'utf8'))
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error
      try {
        stored = JSON.parse(readFileSync(legacyStateFile, 'utf8'))
      } catch (legacyError) {
        if (legacyError?.code !== 'ENOENT') throw legacyError
      }
    }
    if (stored && Array.isArray(stored.disabledSkills)) {
      disabled = new Set(stored.disabledSkills.filter(skillName => typeof skillName === 'string' && SKILL_NAME.test(skillName)))
      updatedAt = typeof stored.updatedAt === 'string' ? stored.updatedAt : null
    }
  } catch (error) {
    if (error?.code !== 'ENOENT') warn(ctx, `skill-compass: ignoring unreadable state file: ${errorText(error)}`)
  }

  let activeRegistry = null
  let activePatch = null
  const ensureRegistryFilter = (candidate) => {
    let registry = candidate
    if (!registry || typeof registry !== 'object') registry = getService(ctx, 'skills')
    if (!registry || typeof registry !== 'object') return null
    if (registry === activeRegistry && activePatch) return activePatch
    if (activePatch) activePatch.dispose()
    activeRegistry = registry
    activePatch = installRegistryFilter(registry, skillName => disabled.has(skillName))
    return activePatch
  }

  ensureRegistryFilter()
  try {
    if (typeof ctx.effect === 'function') {
      ctx.effect(() => () => {
        if (activePatch) activePatch.dispose()
        activePatch = null
        activeRegistry = null
      }, 'skill-compass registry filter')
    }
    if (typeof ctx.inject === 'function') {
      ctx.inject(['skills'], scope => {
        ensureRegistryFilter(scope.skills || getService(scope, 'skills') || getService(ctx, 'skills'))
      })
    }
  } catch {
    // A host without Cordis scoped injection still gets the active registry above.
  }

  const rawSkillList = async (options) => {
    const patch = ensureRegistryFilter()
    const registry = activeRegistry
    if (!patch || !registry) return []
    if (typeof patch.original.snapshot === 'function') {
      return normalizeSkillArray(await patch.original.snapshot.call(registry, options))
    }
    if (typeof patch.original.list === 'function') {
      return normalizeSkillArray(await patch.original.list.call(registry, options))
    }
    return []
  }

  const rawGet = async (skillName, options) => {
    const patch = ensureRegistryFilter()
    const registry = activeRegistry
    if (!patch || !registry) return undefined
    if (typeof patch.original.get === 'function') {
      return patch.original.get.call(registry, skillName, options)
    }
    const candidates = await rawSkillList(options)
    return candidates.find(candidate => candidate && candidate.name === skillName)
  }

  const persist = async () => {
    await mkdir(path.dirname(stateFile), { recursive: true })
    const stamp = new Date().toISOString()
    const payload = {
      version: STATE_VERSION,
      updatedAt: stamp,
      disabledSkills: [...disabled].sort(),
    }
    const temporary = `${stateFile}.${process.pid}.${Date.now()}.tmp`
    await writeFile(temporary, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
    try {
      await rename(temporary, stateFile)
    } catch (error) {
      await rm(temporary, { force: true }).catch(() => {})
      throw error
    }
    updatedAt = stamp
    return payload
  }

  let queue = Promise.resolve()
  const serialize = task => {
    const next = queue.then(task, task)
    queue = next.catch(() => {})
    return next
  }

  /** Collect the global catalog and every live Agent's scoped catalog. */
  const collectCandidates = async (signal) => {
    const merged = new Map()
    let defaultDirectory = process.cwd()
    const workingDirectory = getService(ctx, 'workingDirectory')
    try {
      if (workingDirectory && typeof workingDirectory.defaultDirectory === 'string') {
        defaultDirectory = workingDirectory.defaultDirectory
      }
    } catch {
      // Keep the process working directory as a conservative fallback.
    }

    const add = async (lookup) => {
      try {
        const skills = await rawSkillList({ ...lookup, signal })
        for (const summary of skills) {
          if (!summary || typeof summary.name !== 'string') continue
          merged.set(summary.name, {
            summary,
            lookup: { ...lookup },
          })
        }
      } catch (error) {
        if (signal?.aborted) throw error
        warn(ctx, `skill-compass: skill lookup skipped: ${errorText(error)}`)
      }
    }

    await add({ cwd: defaultDirectory })

    let agents = []
    const agentsService = getService(ctx, 'agents')
    try {
      if (agentsService && typeof agentsService.list === 'function') {
        const listed = agentsService.list()
        agents = Array.isArray(listed) ? listed : []
      }
    } catch {
      // No active Agent; the filesystem fallback below still lists user skills.
    }
    for (const agent of agents) {
      try {
        const host = workingDirectory && typeof workingDirectory.host === 'function'
          ? workingDirectory.host(agent.session)
          : undefined
        if (host !== undefined) {
          await add({ cwd: host.cwd, host: host.id, scope: agent })
        } else {
          let cwd = defaultDirectory
          try {
            if (workingDirectory && typeof workingDirectory.get === 'function') {
              cwd = workingDirectory.get(agent.session) || defaultDirectory
            }
          } catch {
            cwd = defaultDirectory
          }
          await add({ cwd, scope: agent })
        }
      } catch (error) {
        warn(ctx, `skill-compass: could not inspect an Agent's skills: ${errorText(error)}`)
      }
    }

    // Web/Desktop profiles mount the filesystem provider inside presets. If no
    // Agent exists yet, read the user-level roots directly so the panel is not empty.
    if (![...merged.values()].some(entry => entry.summary.source === 'user-dsh')) {
      for (const item of parseUserSkillDirectory(path.join(dshHomeDir(), 'skills'), 'user-dsh')) {
        if (!merged.has(item.summary.name)) merged.set(item.summary.name, item)
      }
    }
    if (![...merged.values()].some(entry => entry.summary.source === 'user-agents')) {
      for (const item of parseUserSkillDirectory(path.join(agentsHomeDir(), 'skills'), 'user-agents')) {
        if (!merged.has(item.summary.name)) merged.set(item.summary.name, item)
      }
    }

    return merged
  }

  /** Read every skill once: original summary, extracted points, and inferred bundle. */
  const buildBaseModel = async (signal) => {
    const entries = await collectCandidates(signal)
    const userRoots = [path.join(dshHomeDir(), 'skills'), path.join(agentsHomeDir(), 'skills')]
    const baseSkills = await mapLimit([...entries.values()], 12, async (entry) => {
      let definition
      try {
        if (entry.content !== undefined) {
          definition = { ...entry.summary, content: entry.content }
        } else if (entry.lookup !== undefined) {
          definition = await rawGet(entry.summary.name, entry.lookup)
        }
      } catch (error) {
        warn(ctx, `skill-compass: could not load "${entry.summary.name}": ${errorText(error)}`)
      }
      const content = definition?.content ?? entry.content ?? ''
      const extracted = summarizeSkill({ content })
      const frontmatter = parseSkillFrontmatter(entry.summary.path)
      const skillName = entry.summary.name
      const baseTitle = extracted.sourceTitle || humanizeIdentifier(skillName)
      const baseDescription = entry.summary.description || frontmatter.description || extracted.lead || skillName
      const baseKeyPoints = extracted.keyPoints.length > 0 ? extracted.keyPoints : (extracted.lead ? [extracted.lead] : [])
      const bundle = deriveBundle(entry.summary, frontmatter, userRoots)
      const autoSection = classifySection({ name: skillName, baseTitle, description: baseDescription, keyPoints: baseKeyPoints })
      return {
        name: skillName,
        baseTitle,
        baseDescription,
        baseKeyPoints,
        lead: extracted.lead,
        bundle,
        autoSection,
        source: entry.summary.source || 'custom',
        provider: entry.summary.provider || '',
        version: frontmatter.version || null,
        modelInvocable: entry.summary.invocation?.modelInvocable !== false,
        userInvocable: entry.summary.invocation?.userInvocable !== false,
      }
    })

    const groupMap = new Map()
    for (const skill of baseSkills) {
      if (!groupMap.has(skill.bundle.key)) {
        groupMap.set(skill.bundle.key, {
          key: skill.bundle.key,
          bundle: skill.bundle,
          members: [],
        })
      }
      groupMap.get(skill.bundle.key).members.push(skill)
    }

    const groups = [...groupMap.values()].map(group => {
      const sortedMembers = group.members.slice().sort((a, b) => a.name.localeCompare(b.name))
      for (const skill of sortedMembers) {
        skill.groupId = `g-${slugHash(group.key)}`
      }
      return {
        id: `g-${slugHash(group.key)}`,
        key: group.key,
        bundle: group.bundle,
        baseTitle: group.bundle.baseTitle || sortedMembers[0]?.baseTitle || humanizeIdentifier(group.key),
        baseSubtitle: group.bundle.subtitle || '',
        baseDescription: group.bundle.description || '',
        icon: group.bundle.icon || 'skill',
        members: sortedMembers,
      }
    })

    const typeOrder = { builtin: 0, plugin: 1, collection: 2, project: 3, author: 4, standalone: 5 }
    groups.sort((a, b) => {
      const typeDiff = (typeOrder[a.bundle.type] ?? 9) - (typeOrder[b.bundle.type] ?? 9)
      return typeDiff !== 0 ? typeDiff : String(a.baseTitle).localeCompare(String(b.baseTitle))
    })

    return {
      skills: groups.flatMap(group => group.members),
      groups,
    }
  }

  const translationMaxChars = () => {
    const translator = getService(ctx, 'translator')
    const configured = Number(translator?.maxTextChars || 0)
    return configured > 0 ? Math.min(configured, 3800) : 3200
  }

  /** Turn the source-language model into a localized, UI-ready catalog. */
  const localizeCatalog = async (model, targetLocale, signal) => {
    const locale = normalizeLocaleTag(targetLocale)
    const zhHans = isZhHans(locale)
    const english = isEnglish(locale)
    const pending = new Set()

    const want = (text) => {
      if (!text || typeof text !== 'string') return text
      if (zhHans && isMostlyChinese(text)) return text
      if (english && isMostlyEnglish(text)) return text
      pending.add(text)
      return text
    }

    const skillPreviews = new Map()
    for (const skill of model.skills) {
      skillPreviews.set(skill.name, {
        title: want(skill.baseTitle),
        description: want(skill.baseDescription),
        keyPoints: skill.baseKeyPoints.map(want),
      })
    }

    const groupPreviews = new Map()
    for (const group of model.groups) {
      const usedSectionIds = [...new Set(group.members.map(skill => skill.autoSection))]
      const sortedSectionIds = SECTION_DEFS.map(section => section.id).filter(id => usedSectionIds.includes(id))
      let meta
      if (zhHans) {
        meta = autoGroupZh(group)
        const standalone = group.bundle.type === 'standalone'
          ? skillPreviews.get(group.members[0]?.name || '')
          : null
        if (standalone) meta.title = standalone.title
        groupPreviews.set(group.id, {
          title: meta.title,
          subtitle: meta.subtitle,
          description: meta.description,
          icon: meta.icon,
          sections: sortedSectionIds.map(id => ({ id, title: sectionDefinition(id).zh })),
        })
      } else {
        const standalone = group.bundle.type === 'standalone'
          ? skillPreviews.get(group.members[0]?.name || '')
          : null
        const baseTitle = standalone ? standalone.title : group.baseTitle
        groupPreviews.set(group.id, {
          title: want(baseTitle),
          subtitle: want(group.baseSubtitle),
          description: want(group.baseDescription),
          icon: group.icon,
          sections: sortedSectionIds.map(id => ({ id, title: want(sectionDefinition(id).title) })),
        })
      }
    }

    let translationResult = { map: new Map(), translated: 0, failed: 0 }
    if (pending.size > 0) {
      translationResult = await translations.translateMany(
        [...pending],
        locale,
        (text, sourceHint) => translateRaw(ctx, text, locale, signal, sourceHint),
        signal,
        translationMaxChars(),
      )
      if (translationResult.failed > 0) {
        warn(ctx, `skill-compass: ${translationResult.failed} translation segment(s) failed for locale ${locale}; original text kept`)
      }
    }
    const tr = text => (text && translationResult.map.get(text)) || text

    const skills = model.skills.map(skill => {
      const preview = skillPreviews.get(skill.name)
      return {
        name: skill.name,
        title: tr(preview.title),
        description: tr(preview.description),
        descriptionOriginal: skill.baseDescription,
        keyPoints: preview.keyPoints.map(tr),
        keyPointsOriginal: skill.baseKeyPoints,
        group: skill.groupId,
        section: skill.autoSection,
        localized: false,
        source: skill.source,
        provider: skill.provider,
        enabled: !disabled.has(skill.name),
        modelInvocable: skill.modelInvocable,
        userInvocable: skill.userInvocable,
        version: skill.version,
      }
    })
    skills.sort((a, b) => a.name.localeCompare(b.name))

    const groups = model.groups.map(group => {
      const preview = groupPreviews.get(group.id)
      return {
        id: group.id,
        title: tr(preview.title),
        subtitle: tr(preview.subtitle),
        description: tr(preview.description),
        icon: preview.icon,
        sections: preview.sections.map(section => ({ id: section.id, title: tr(section.title) })),
      }
    })

    const enabledCount = skills.filter(skill => skill.enabled).length
    return {
      ok: true,
      version: STATE_VERSION,
      updatedAt,
      locale,
      total: skills.length,
      enabledCount,
      disabledCount: skills.length - enabledCount,
      translation: {
        used: pending.size > 0,
        partial: translationResult.failed > 0,
        translatedCount: translationResult.translated,
        failedCount: translationResult.failed,
      },
      groups,
      skills,
    }
  }

  const translateUi = async (targetLocale, signal) => {
    const locale = normalizeLocaleTag(targetLocale)
    if (isZhHans(locale)) return { ok: true, locale, ui: UI_ZH, partial: false }
    if (isEnglish(locale)) return { ok: true, locale, ui: UI_EN, partial: false }
    const tokenKeys = []
    const protect = text => text.replace(/\{(\w+)\}/g, (_, key) => {
      const index = tokenKeys.length
      tokenKeys.push(key)
      return `SSBVAR${index}END`
    })
    const entries = Object.entries(UI_EN)
    const protectedEntries = entries.map(([key, original]) => ({ key, original, protectedOriginal: protect(original) }))
    const protectedTexts = protectedEntries.map(entry => entry.protectedOriginal)
    const result = await translations.translateMany(
      protectedTexts,
      locale,
      (text, sourceHint) => translateRaw(ctx, text, locale, signal, sourceHint),
      signal,
      translationMaxChars(),
    )
    const ui = {}
    let partial = result.failed > 0
    for (const { key, original, protectedOriginal } of protectedEntries) {
      const translated = result.map.get(protectedOriginal) || protectedOriginal
      const restored = translated
        .replace(/SSBVAR(\d+)END/g, (match, index) => {
          const keyName = tokenKeys[Number(index)]
          return keyName === undefined ? match : `{${keyName}}`
        })
        .replace(/\{\s*(\w+)\s*\}/g, '{$1}')
      const needed = [...original.matchAll(/\{(\w+)\}/g)].map(match => match[1])
      if (needed.every(name => restored.includes(`{${name}}`))) ui[key] = restored
      else {
        ui[key] = original
        partial = true
      }
    }
    return { ok: true, locale, ui, partial }
  }

  const toggleSkill = (skillName, enabled) => serialize(async () => {
    if (typeof skillName !== 'string' || !SKILL_NAME.test(skillName)) {
      throw httpError(400, 'Invalid skill name')
    }
    if (typeof enabled !== 'boolean') throw httpError(400, 'enabled must be a boolean')

    const candidates = await collectCandidates(createTimeoutSignal(20000))
    if (!candidates.has(skillName)) throw httpError(404, `Unknown skill: ${skillName}`)

    const previous = new Set(disabled)
    if (enabled) disabled.delete(skillName)
    else disabled.add(skillName)
    try {
      await persist()
    } catch (error) {
      disabled = previous
      throw httpError(500, `Could not save switch state: ${errorText(error)}`)
    }

    const total = candidates.size
    let enabledCount = 0
    for (const key of candidates.keys()) if (!disabled.has(key)) enabledCount += 1
    return {
      ok: true,
      name: skillName,
      enabled,
      total,
      enabledCount,
      disabledCount: total - enabledCount,
      updatedAt,
    }
  })

  const toggleGroup = (groupId, enabled) => serialize(async () => {
    if (typeof groupId !== 'string' || !/^g-[0-9a-f]{8}$/.test(groupId)) throw httpError(400, 'Invalid skill group')
    if (typeof enabled !== 'boolean') throw httpError(400, 'enabled must be a boolean')

    const model = await buildBaseModel(createTimeoutSignal(20000))
    const group = model.groups.find(item => item.id === groupId)
    if (!group) throw httpError(404, `Unknown skill group: ${groupId}`)
    const names = group.members.map(member => member.name)
    if (names.length === 0) throw httpError(404, `No installed skills in group: ${groupId}`)

    const previous = new Set(disabled)
    for (const name of names) {
      if (enabled) disabled.delete(name)
      else disabled.add(name)
    }
    try {
      await persist()
    } catch (error) {
      disabled = previous
      throw httpError(500, `Could not save group switch state: ${errorText(error)}`)
    }

    const total = model.skills.length
    const enabledCount = model.skills.filter(skill => !disabled.has(skill.name)).length
    return {
      ok: true,
      groupId,
      enabled,
      names,
      total,
      enabledCount,
      disabledCount: total - enabledCount,
      updatedAt,
    }
  })

  const routeHandler = async (req, res) => {
      const url = new URL(req.url || '/', 'http://skill-switchboard.local')
      const targetLocale = normalizeLocaleTag(url.searchParams.get('lang') || 'en')
      let rest
      try {
        rest = decodeURIComponent(url.pathname.slice(BASE.length)) || '/'
      } catch {
        return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding' })
      }

      if (rest === '/api/state' && (req.method === 'GET' || req.method === 'HEAD')) {
        try {
          const signal = createTimeoutSignal(60000)
          const model = await buildBaseModel(signal)
          const body = await localizeCatalog(model, targetLocale, signal)
          if (req.method === 'HEAD') {
            res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
            return res.end()
          }
          return sendJson(res, 200, body)
        } catch (error) {
          warn(ctx, `skill-compass: state request failed: ${errorText(error)}`)
          return sendJson(res, 500, { ok: false, error: errorText(error) })
        }
      }

      if (rest === '/api/ui' && (req.method === 'GET' || req.method === 'HEAD')) {
        try {
          const body = await translateUi(targetLocale, createTimeoutSignal(45000))
          if (req.method === 'HEAD') {
            res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
            return res.end()
          }
          return sendJson(res, 200, body)
        } catch (error) {
          warn(ctx, `skill-compass: UI translation failed: ${errorText(error)}`)
          return sendJson(res, 200, { ok: true, locale: targetLocale, ui: isZhHans(targetLocale) ? UI_ZH : UI_EN, partial: true })
        }
      }

      if (rest === '/api/toggle' && req.method === 'POST') {
        if (!sameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Cross-origin request refused' })
        try {
          const body = await readJsonBody(req)
          const result = await toggleSkill(body.name, body.enabled)
          return sendJson(res, 200, result)
        } catch (error) {
          const status = typeof error?.status === 'number' ? error.status : 500
          if (status >= 500) warn(ctx, `skill-compass: toggle failed: ${errorText(error)}`)
          return sendJson(res, status, { ok: false, error: errorText(error) })
        }
      }

      if (rest === '/api/toggle-group' && req.method === 'POST') {
        if (!sameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Cross-origin request refused' })
        try {
          const body = await readJsonBody(req)
          const result = await toggleGroup(body.groupId, body.enabled)
          return sendJson(res, 200, result)
        } catch (error) {
          const status = typeof error?.status === 'number' ? error.status : 500
          if (status >= 500) warn(ctx, `skill-compass: group toggle failed: ${errorText(error)}`)
          return sendJson(res, status, { ok: false, error: errorText(error) })
        }
      }

      return sendJson(res, 404, { ok: false, error: 'Not found' })
  }

  const registerRoutes = () => {
    const webServer = getService(ctx, 'webServer')
    if (webServer && typeof webServer.register === 'function') {
      try {
        return webServer.register({ kind: 'prefix', path: BASE, handler: routeHandler })
      } catch (primaryError) {
        try {
          return webServer.register(BASE, routeHandler)
        } catch (legacyError) {
          warn(ctx, `skill-compass: webServer.register shape unsupported: ${errorText(primaryError)} / ${errorText(legacyError)}`)
        }
      }
    }
    const server = getService(ctx, 'server') || getService(ctx, 'httpServer')
    if (server && typeof server.on === 'function') {
      const listener = (req, res) => {
        try {
          const pathname = new URL(req.url || '/', 'http://localhost').pathname
          if (pathname === BASE || pathname.startsWith(`${BASE}/`)) {
            void routeHandler(req, res)
            return true
          }
        } catch {
          // Ignore malformed URLs and leave them to the host server.
        }
        return false
      }
      server.on('request', listener)
      return () => {
        if (typeof server.removeListener === 'function') server.removeListener('request', listener)
      }
    }
    warn(ctx, 'skill-compass: no compatible HTTP server service found; the panel routes are unavailable')
    return () => {}
  }

  if (typeof ctx.effect === 'function') ctx.effect(() => registerRoutes(), 'skill-compass HTTP routes')
  else registerRoutes()
}
