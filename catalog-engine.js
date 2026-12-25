/** Automatic skill analysis, bundle grouping, and section classification. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { GROUPS as SEED_GROUPS } from './catalog-zh.js'

export const SECTION_DEFS = [
  { id: 'design-writing', title: 'Design, writing & voice', zh: '设计、写作与语气' },
  { id: 'system', title: 'System, plugins & productivity', zh: '系统、插件与生产力' },
  { id: 'art-worlds', title: 'Art direction & worlds', zh: '美术方向与世界观' },
  { id: 'materials-rendering', title: 'Materials, lighting & rendering', zh: '材质、灯光与渲染' },
  { id: 'environment', title: 'Environments, architecture & props', zh: '场景、建筑与道具' },
  { id: 'character', title: 'Characters, rigging & motion', zh: '角色、绑定与动画' },
  { id: 'production', title: 'Modeling, optimization & delivery', zh: '建模、优化与交付' },
  { id: 'foundations', title: 'Core workflow & foundations', zh: '核心流程与基础' },
  { id: 'general', title: 'Other workflows', zh: '其他工作流' },
]

const SECTION_BY_ID = new Map(SECTION_DEFS.map(section => [section.id, section]))

const SECTION_RULES = [
  {
    id: 'design-writing',
    tokens: ['guizang', 'ppt', 'slide', 'slides', 'presentation', 'social card', 'typography', 'layout',
      '排版', '图文', '卡片', '润色', '语气', '讲稿', '文案', '写作', 'voice', 'humanizer', 'web page', 'html', '小红书'],
  },
  {
    id: 'system',
    tokens: ['dsh', 'plugin', 'official', 'market', 'install card', 'computer use', 'office', 'excel', 'powerpoint',
      'windows', 'acl', 'sandbox', 'upgrade', 'diagnostic', 'preset', '办公', '插件', '诊断', '沙箱'],
  },
  {
    id: 'art-worlds',
    tokens: ['style', 'mood', 'horror', 'world', 'worlds', 'aesthetic', 'aesthetics', 'genre', 'retro', 'lowpoly', 'low-poly',
      'cartoon', 'anime', 'manga', 'comic', 'mascot', 'liminal', 'dreamcore', 'weirdcore', 'noir', 'painterly', 'pixel',
      'voxel', 'realistic', 'stylized', 'minimalist', 'neon', 'cozy', 'surreal', 'brutalist', 'frutiger', 'sci-fi',
      'hyperreal', 'hd-2d', 'vector', '风格', '美术', '世界观', '恐怖', '氛围', '动漫', '漫画', '像素', '体素', '写实', '风格化', '美学'],
  },
  {
    id: 'materials-rendering',
    tokens: ['material', 'materials', 'pbr', 'texture', 'shader', 'baking', 'bake', 'lighting', 'light', 'hdri', 'render',
      'rendering', 'cycles', 'eevee', 'camera', 'cinematography', 'compositing', 'vfx', 'smoke', 'fire', 'weather', 'sky',
      'fog', 'lightning', '材质', '灯光', '渲染', '烘焙', '镜头', '合成', '天气', '特效', '贴图', '打光'],
  },
  {
    id: 'environment',
    tokens: ['environment', 'landscape', 'terrain', 'biome', 'vegetation', 'foliage', 'architecture', 'archviz', 'interior',
      'exterior', 'modular', 'prop', 'vehicle', 'furniture', 'set dressing', 'scene assembly', 'scatter', 'cave', 'forest',
      'desert', 'urban', '场景', '建筑', '地形', '植被', '道具', '载具', '室内', '室外', '模块化'],
  },
  {
    id: 'character',
    tokens: ['character', 'characters', 'creature', 'anatomy', 'facial', 'expression', 'rig', 'rigging', 'skin', 'skinning',
      'weights', 'bone', 'bones', 'armature', 'animation', 'animate', 'motion', 'pose', 'cloth', 'clothing', 'garment',
      'hair', 'groom', 'simulation', 'deform', 'corrective', 'joint', 'knee', 'shoulder', 'hip', '角色', '绑定', '动画',
      '蒙皮', '姿态', '姿势', '服装', '毛发', '变形', '修形', '关节', '骨骼', '生物', '人像'],
  },
  {
    id: 'production',
    tokens: ['model', 'modeling', 'sculpt', 'sculpting', 'retopology', 'retopo', 'topology', 'uv', 'hard surface',
      'geometry nodes', 'procedural', 'optimization', 'optimize', 'export', 'fbx', 'gltf', 'usd', 'unity', 'unreal',
      'godot', 'blender', 'lod', 'collision', 'pipeline', 'batch', 'automation', 'addon', 'add-on', '建模', '拓扑', '雕刻',
      '几何', '导出', '优化', '管线', '自动化', '批处理', 'uv'],
  },
  {
    id: 'foundations',
    tokens: ['core', 'workflow', 'quality', 'qa', 'setup', 'audit', 'guide', 'base', 'foundation', '基础', '工作流', '指南', '检查', '验收'],
  },
]

function shorten(text, max = 92) {
  const value = String(text ?? '').replace(/\s+/g, ' ').trim()
  return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value
}

function cleanMarkdown(text) {
  return String(text ?? '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function humanizeIdentifier(value) {
  const words = String(value || '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_.]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  return words.map(word => word.length <= 1 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)).join(' ') || String(value || 'Skills')
}

export function summarizeSkill(skill) {
  const body = String(skill?.content ?? '').replace(/\r\n?/g, '\n')
  const lines = body.split('\n')
  const headings = []
  const sectionLeads = new Map()
  const bullets = []
  let sourceTitle = ''
  let lead = ''
  let paragraph = []
  let inFence = false
  let currentHeading = null
  const GENERIC_HEADING = /^(?:when(?: to use)?|how to use|usage|overview|workflow|workflow overview|process|steps?|guidelines?|rules?|constraints?|notes?|checklist|best practices|tips?|summary|key points|implementation|contents?|table of contents)$/i

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      const text = cleanMarkdown(paragraph.join(' '))
      if (text) {
        if (!lead) lead = text
        if (currentHeading && !sectionLeads.has(currentHeading)) sectionLeads.set(currentHeading, text)
      }
    }
    paragraph = []
  }
  const pushUnique = (list, value) => {
    if (value && !list.includes(value)) list.push(value)
  }

  for (const rawLine of lines) {
    if (/^\s*(```|~~~)/.test(rawLine)) {
      inFence = !inFence
      flushParagraph()
      continue
    }
    if (inFence) continue
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      continue
    }
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/)
    if (heading) {
      flushParagraph()
      if (heading[1].length === 1) {
        if (!sourceTitle) sourceTitle = cleanMarkdown(heading[2])
        currentHeading = null
      } else {
        const title = cleanMarkdown(heading[2])
        currentHeading = title || null
        if (title && !GENERIC_HEADING.test(title)) pushUnique(headings, title)
      }
      continue
    }
    if (line.startsWith('|') || line.startsWith('<!--') || line.startsWith('>') || /^[-*_]{3,}$/.test(line)) {
      flushParagraph()
      continue
    }
    const bullet = line.match(/^(?:[-*+]|\d+[.)])\s+(.+)$/)
    if (bullet) {
      flushParagraph()
      const item = cleanMarkdown(bullet[1])
      if (item.length >= 4 && bullets.length < 8) pushUnique(bullets, item)
      continue
    }
    if (!lead || (currentHeading && !sectionLeads.has(currentHeading))) paragraph.push(line)
  }
  flushParagraph()

  const leadSentences = lead
    .split(/(?<=[.!?。！？])\s+/)
    .map(sentence => cleanMarkdown(sentence))
    .filter(Boolean)
  let keyPoints = []
  if (headings.length >= 2) {
    keyPoints = headings.slice(0, 3)
  } else if (bullets.length >= 2) {
    keyPoints = bullets.slice(0, 3)
    if (headings.length === 1 && keyPoints.length < 3) keyPoints.push(headings[0])
  } else if (headings.length === 1) {
    const heading = headings[0]
    const detail = sectionLeads.get(heading)
    if (lead && lead !== heading) keyPoints.push(leadSentences[0])
    keyPoints.push(detail ? `${heading}: ${detail}` : heading)
    for (const item of bullets) pushUnique(keyPoints, item)
  } else {
    keyPoints = [...leadSentences, ...bullets]
  }

  return {
    sourceTitle: shorten(sourceTitle, 80),
    lead: shorten(lead, 260),
    keyPoints: keyPoints.filter(Boolean).slice(0, 3).map(point => shorten(point, 124)),
  }
}

function unquoteYaml(value) {
  return String(value ?? '').trim().replace(/^['"]|['"]$/g, '')
}

/** Lightweight, side-effect-free frontmatter reader for grouping metadata. */
export function parseSkillFrontmatter(filePath) {
  const empty = { name: '', description: '', license: '', author: '', version: '', metadata: {} }
  if (!filePath) return empty
  let raw
  try {
    raw = readFileSync(filePath, 'utf8').replace(/\r\n?/g, '\n')
  } catch {
    return empty
  }
  const match = raw.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
  if (!match) return empty
  const result = { ...empty, metadata: {} }
  let inMetadata = false
  for (const line of match[1].split('\n')) {
    if (!line.trim() || /^\s*#/.test(line)) continue
    const top = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (top) {
      const key = top[1]
      const value = unquoteYaml(top[2])
      inMetadata = key === 'metadata' && value === ''
      if (key === 'name') result.name = value
      else if (key === 'description') result.description = value
      else if (key === 'license') result.license = value
      else if (key === 'author') result.author = value
      else if (key === 'version') result.version = value
      else if (key === 'metadata' && value !== '') {
        try {
          const parsed = JSON.parse(value)
          if (parsed && typeof parsed === 'object') Object.assign(result.metadata, parsed)
        } catch {
          // Ignore non-JSON inline metadata; nested fields below are still read.
        }
      }
      continue
    }
    if (inMetadata) {
      const nested = line.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/)
      if (nested) result.metadata[nested[1]] = unquoteYaml(nested[2])
    }
  }
  result.author = String(result.metadata.author || result.author || '').trim()
  result.version = String(result.metadata.version || result.version || '').trim()
  result.license = String(result.metadata.license || result.license || '').trim()
  return result
}

function isInside(child, root) {
  if (!child || !root) return false
  const c = path.resolve(child).toLowerCase()
  const r = path.resolve(root).toLowerCase()
  return c === r || c.startsWith(r + path.sep)
}

function authorDisplayName(author) {
  const value = String(author || '').trim()
  if (!value) return 'Unknown author'
  let label = value
  if (/^https?:\/\//i.test(value)) {
    try {
      const parts = new URL(value).pathname.split('/').filter(Boolean)
      label = decodeURIComponent(parts.pop() || value)
    } catch {
      label = value
    }
  }
  if (/^[a-z0-9]+$/i.test(label)) return label[0].toUpperCase() + label.slice(1)
  return humanizeIdentifier(label)
}

export function slugHash(value) {
  let hash = 2166136261
  const text = String(value || '')
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

export function deriveBundle(summary, frontmatter, roots = []) {
  const provider = String(summary.provider || '')
  const source = String(summary.source || '')
  const filePath = summary.path || ''
  const author = String(frontmatter.author || '').trim()
  const version = String(frontmatter.version || '').trim()

  if (provider && !['filesystem', 'runtime'].includes(provider) && !provider.startsWith('dsh-')) {
    return {
      key: `plugin:${provider}`,
      type: 'plugin',
      provider,
      icon: 'system',
      baseTitle: `${humanizeIdentifier(provider)} skills`,
      subtitle: `Plugin · ${provider}`,
      description: `Skills provided by the ${provider} plugin.`,
    }
  }

  const underUserRoot = roots.some(root => isInside(filePath, root))
  if (source === 'bundled' || source === 'runtime' || provider.startsWith('dsh-')
    || (source === 'custom' && filePath && !underUserRoot)) {
    return {
      key: 'system:builtin',
      type: 'builtin',
      icon: 'system',
      baseTitle: 'DSH built-in & system',
      subtitle: 'Included with DSH and installed plugins',
      description: 'System, plugin development, office and diagnostic skills included with DSH.',
    }
  }

  if (author) {
    const label = authorDisplayName(author)
    return {
      key: `author:${author.toLowerCase()}|${version}`,
      type: 'author',
      author,
      authorLabel: label,
      version,
      icon: 'palette',
      baseTitle: `${label} collection`,
      subtitle: `${label}${version ? ` · v${version}` : ''}`,
      description: `Skills bundled by ${label}${version ? `, version ${version}` : ''}.`,
    }
  }

  if (source === 'project-dsh' || source === 'project-agents') {
    const root = filePath ? path.basename(path.dirname(path.dirname(filePath))) : 'Project'
    return {
      key: `project:${root.toLowerCase()}`,
      type: 'project',
      icon: 'system',
      baseTitle: `${humanizeIdentifier(root)} project skills`,
      subtitle: source === 'project-dsh' ? 'Project-local skills' : 'Shared project skills',
      description: `Skills discovered for the ${root} project.`,
    }
  }

  if (source === 'custom' && filePath) {
    const root = path.basename(path.dirname(path.dirname(filePath)))
    return {
      key: `custom:${root.toLowerCase()}`,
      type: 'collection',
      icon: 'skill',
      baseTitle: `${humanizeIdentifier(root)} skills`,
      subtitle: 'Custom skill collection',
      description: 'Skills discovered from a custom local directory.',
    }
  }

  return {
    key: `standalone:${summary.name}`,
    type: 'standalone',
    icon: 'skill',
    baseTitle: '',
    subtitle: 'Standalone skill',
    description: 'A standalone skill installed in its own directory.',
  }
}

function tokenScore(haystack, normalizedName, token) {
  const value = String(token).toLowerCase()
  let hits = 0
  if (/^[a-z0-9 -]+$/.test(value)) {
    const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const pattern = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'g')
    hits += (haystack.match(pattern) || []).length
    if (hits > 0 && normalizedName.includes(value)) hits += 2
  } else {
    let from = 0
    while (true) {
      const index = haystack.indexOf(value, from)
      if (index < 0) break
      hits += 1
      if (normalizedName.includes(value)) hits += 2
      from = index + value.length
    }
  }
  return hits
}

export function classifySection(skill) {
  const haystack = [
    skill.name, skill.baseTitle || '', skill.description || '', ...(skill.keyPoints || []),
  ].join(' ').toLowerCase()
  const normalizedName = String(skill.name || '').toLowerCase()
  let bestId = 'general'
  let bestScore = 0
  for (const rule of SECTION_RULES) {
    let score = 0
    for (const token of rule.tokens) score += tokenScore(haystack, normalizedName, token)
    if (score > bestScore) {
      bestScore = score
      bestId = rule.id
    }
  }
  if (bestId === 'general' && /blender|bpy|3d/i.test(haystack)) return 'production'
  return bestId
}

export function sectionDefinition(id) {
  return SECTION_BY_ID.get(id) || SECTION_BY_ID.get('general')
}

export function seedGroupForNames(names) {
  const signature = [...names].sort().join('|')
  for (const group of SEED_GROUPS) {
    const groupNames = group.sections.flatMap(section => section.names)
    if (groupNames.length !== names.length) continue
    if ([...groupNames].sort().join('|') === signature) return group
  }
  return null
}
