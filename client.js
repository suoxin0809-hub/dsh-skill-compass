/* Browser half of Skill Compass: localized, grouped skill library + switch controls. */
window.__ModuleLoader__.load({
  id: 'dsh-skill-compass',
  factory(require) {
    var module = { exports: {} }
    var exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

    const React = require('react')
    const h = React.createElement
    const PANEL_ID = 'skill-compass'
    const API = '/skill-compass/api'
    const EXPANDED_KEY = 'dsh-skill-compass:expanded-groups'

    const TEXTS = {
      zh: {
        navLabel: '技能',
        eyebrow: 'DSH · 技能库',
        title: '技能管理',
        subtitle: '按来源技能包分组，自动提取简介与关键内容。停用会跳过后续目录与 skill、/技能名 调用；已载入正文不会撤回。',
        refresh: '刷新',
        refreshing: '刷新中…',
        toolbarLabel: '技能筛选与搜索',
        searchPlaceholder: '搜索名称、简介、要点或英文标识…',
        searchLabel: '搜索技能',
        clear: '清除',
        filtersLabel: '按启用状态筛选',
        filterAll: '全部',
        filterEnabled: '已启用',
        filterDisabled: '已停用',
        shownCount: '显示 {shown} / {total} 个',
        librarySummary: '{groups} 个技能包 · 共 {total} 个技能 · 已启用 {enabled}',
        matchSummary: '命中 {matches} 个技能 · {groups} 个技能包',
        expandAll: '全部展开',
        collapseAll: '全部收起',
        expandGroup: '展开「{title}」',
        collapseGroup: '收起「{title}」',
        groupSwitchLabel: '「{title}」整组启用开关',
        groupSwitchOffTitle: '当前整组启用，点击停用整组 {count} 个技能',
        groupSwitchOnTitle: '当前有技能停用，点击启用整组 {count} 个技能',
        groupEnabledCount: '已启用 {enabled} / {total}',
        skillCount: '共 {count} 项',
        loading: '正在读取并分析已安装技能…',
        loadError: '读取技能目录失败：{message}',
        retry: '重试',
        empty: '还没有发现技能',
        emptyHint: '安装技能后，它们会自动按来源技能包出现在这里。',
        noMatches: '没有符合条件的技能',
        noMatchesHint: '试试换一个关键词，或清除当前筛选条件。',
        emptyDisabled: '还没有已停用的技能',
        emptyDisabledHint: '关闭任意技能的开关后，它会出现在这里，并停止参与后续调用。',
        emptyEnabled: '没有已启用的技能',
        emptyEnabledHint: '打开任意技能的开关后，它会重新出现在这里。',
        clearFilters: '清除筛选',
        keyContent: '关键内容',
        expand: '展开简介',
        collapse: '收起简介',
        enabledLabel: '已启用',
        disabledLabel: '已停用',
        savingLabel: '保存中…',
        switchLabel: '「{title}」的启用开关',
        savedOn: '已启用技能「{name}」',
        savedOff: '已停用技能「{name}」，后续调用将被跳过',
        savedGroupOn: '已启用「{name}」整组技能',
        savedGroupOff: '已停用「{name}」整组技能',
        switchOn: '当前已启用，点击停用',
        switchOff: '当前已停用，点击启用',
        toggleError: '「{title}」切换失败：{message}',
        groupToggleError: '「{title}」整组切换失败：{message}',
        dismiss: '关闭提示',
        translationPartial: '部分内容自动翻译失败，已保留原文显示。',
      },
      en: {
        navLabel: 'Skills',
        eyebrow: 'DSH · SKILL LIBRARY',
        title: 'Skill manager',
        subtitle: 'Skills are grouped by their source bundle, with automatic summaries and key points. Disabled skills are skipped by future catalogs, the skill tool and /name; text already loaded in this context is not retracted.',
        refresh: 'Refresh',
        refreshing: 'Refreshing…',
        toolbarLabel: 'Filter and search skills',
        searchPlaceholder: 'Search titles, summaries, key points, or skill IDs…',
        searchLabel: 'Search skills',
        clear: 'Clear',
        filtersLabel: 'Filter by status',
        filterAll: 'All',
        filterEnabled: 'Enabled',
        filterDisabled: 'Disabled',
        shownCount: 'Showing {shown} of {total}',
        librarySummary: '{groups} bundles · {total} skills · {enabled} enabled',
        matchSummary: '{matches} matching skills · {groups} bundles',
        expandAll: 'Expand all',
        collapseAll: 'Collapse all',
        expandGroup: 'Expand “{title}”',
        collapseGroup: 'Collapse “{title}”',
        groupSwitchLabel: 'Switch for all skills in “{title}”',
        groupSwitchOffTitle: 'Entire bundle is enabled — click to disable all {count} skills',
        groupSwitchOnTitle: 'Some skills are disabled — click to enable all {count} skills',
        groupEnabledCount: '{enabled} of {total} enabled',
        skillCount: '{count} skills',
        loading: 'Reading and analyzing installed skills…',
        loadError: 'Could not load the skill catalog: {message}',
        retry: 'Retry',
        empty: 'No skills found yet',
        emptyHint: 'Installed skills will appear here automatically, grouped by their bundle.',
        noMatches: 'No skills match these filters',
        noMatchesHint: 'Try another keyword or clear the current filters.',
        emptyDisabled: 'No disabled skills yet',
        emptyDisabledHint: 'Turn off a skill\'s switch and it will appear here, skipped by future calls.',
        emptyEnabled: 'No enabled skills',
        emptyEnabledHint: 'Turn on a skill\'s switch to make it available again.',
        clearFilters: 'Clear filters',
        keyContent: 'Key points',
        expand: 'Show full summary',
        collapse: 'Show less',
        enabledLabel: 'Enabled',
        disabledLabel: 'Disabled',
        savingLabel: 'Saving…',
        switchLabel: 'Enable switch for “{title}”',
        savedOn: 'Enabled skill “{name}”',
        savedOff: 'Disabled skill “{name}”; future calls will skip it',
        savedGroupOn: 'Enabled the entire “{name}” bundle',
        savedGroupOff: 'Disabled the entire “{name}” bundle',
        switchOn: 'Enabled — click to disable',
        switchOff: 'Disabled — click to enable',
        toggleError: 'Could not toggle “{title}”: {message}',
        groupToggleError: 'Could not switch “{title}”: {message}',
        dismiss: 'Dismiss notice',
        translationPartial: 'Some text could not be translated and is shown in its original language.',
      },
    }

    const currentLocale = (Array.isArray(navigator.languages) && navigator.languages[0]) || navigator.language || 'en'
    let currentLang = /^zh\b/i.test(currentLocale) ? 'zh' : 'en'
    let remoteUi = null
    let remoteUiLocale = ''
    const uiListeners = new Set()
    const NAV_LABELS = {
      zh: '技能', en: 'Skills', ja: 'スキル', ko: '스킬', es: 'Habilidades', pt: 'Habilidades',
      fr: 'Compétences', de: 'Fähigkeiten', ru: 'Навыки', it: 'Competenze', ar: 'المهارات',
    }

    function getLang() {
      return currentLang
    }

    function getLocale() {
      return currentLocale
    }

    function subscribeUi(listener) {
      uiListeners.add(listener)
      return () => { uiListeners.delete(listener) }
    }

    function setRemoteUi(locale, ui) {
      remoteUi = ui && typeof ui === 'object' ? ui : null
      remoteUiLocale = locale || ''
      for (const listener of uiListeners) listener()
    }

    function getNavLabel() {
      if (remoteUi && remoteUi.navLabel) return remoteUi.navLabel
      const base = String(currentLocale).split('-')[0].toLowerCase()
      return NAV_LABELS[base] || 'Skills'
    }

    function format(lang, key, vars) {
      const table = TEXTS[lang] || TEXTS.zh
      let value = (remoteUi && typeof remoteUi[key] === 'string' && remoteUi[key]) || table[key] || TEXTS.zh[key] || key
      if (vars) {
        value = value.replace(/\{(\w+)\}/g, (_, name) => vars[name] === undefined ? '' : String(vars[name]))
      }
      return value
    }

    function makeApiError(status, message) {
      const error = new Error(message || `HTTP ${status}`)
      error.status = status
      return error
    }

    async function apiRequest(path, init) {
      const options = Object.assign({ credentials: 'same-origin', headers: {} }, init || {})
      options.headers = Object.assign({ accept: 'application/json' }, options.headers || {})
      let response
      try {
        response = await fetch(`${API}${path}`, options)
      } catch (error) {
        throw makeApiError(0, error && error.message || String(error))
      }
      let data = null
      try {
        data = await response.json()
      } catch {
        // The status check below reports a useful failure when the body is not JSON.
      }
      if (!response.ok || !data || data.ok !== true) {
        throw makeApiError(response.status, data && data.error || `HTTP ${response.status}`)
      }
      return data
    }

    function readExpandedGroups() {
      try {
        const parsed = JSON.parse(localStorage.getItem(EXPANDED_KEY) || '[]')
        return new Set(Array.isArray(parsed) ? parsed.filter(value => typeof value === 'string') : [])
      } catch {
        return new Set()
      }
    }

    function writeExpandedGroups(groups) {
      try {
        localStorage.setItem(EXPANDED_KEY, JSON.stringify([...groups]))
      } catch {
        // A disabled or full localStorage only affects expansion persistence.
      }
    }

    function Icon(props) {
      const kind = props.kind || 'skill'
      const size = props.size || 18
      const common = {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        className: props.className,
      }
      if (kind === 'refresh') {
        return h('svg', common,
          h('path', { d: 'M20 11a8 8 0 0 0-14.6-4.2L4 8.5' }),
          h('path', { d: 'M4 4v4.5h4.5' }),
          h('path', { d: 'M4 13a8 8 0 0 0 14.6 4.2L20 15.5' }),
          h('path', { d: 'M20 20v-4.5h-4.5' }))
      }
      if (kind === 'search') {
        return h('svg', common, h('circle', { cx: 11, cy: 11, r: 6.5 }), h('path', { d: 'm16 16 4 4' }))
      }
      if (kind === 'close') {
        return h('svg', common, h('path', { d: 'm6 6 12 12M18 6 6 18' }))
      }
      if (kind === 'chevron') {
        return h('svg', common, h('path', { d: 'm9 6 6 6-6 6' }))
      }
      if (kind === 'cube') {
        return h('svg', common,
          h('path', { d: 'M12 3 4.5 7.3v9.4L12 21l7.5-4.3V7.3L12 3Z' }),
          h('path', { d: 'M4.5 7.3 12 11.7l7.5-4.4' }),
          h('path', { d: 'M12 11.7V21' }))
      }
      if (kind === 'palette') {
        return h('svg', common,
          h('path', { d: 'M12 3a9 9 0 1 0 0 18h1.1a1.8 1.8 0 0 0 1.2-3.2 1.8 1.8 0 0 1 1.2-3.2H18a3 3 0 0 0 3-3.1C21 7.4 17 3 12 3Z' }),
          h('circle', { cx: 8, cy: 9.5, r: 0.9, fill: 'currentColor', stroke: 'none' }),
          h('circle', { cx: 12.5, cy: 7, r: 0.9, fill: 'currentColor', stroke: 'none' }),
          h('circle', { cx: 7.2, cy: 14, r: 0.9, fill: 'currentColor', stroke: 'none' }))
      }
      if (kind === 'design') {
        return h('svg', common,
          h('path', { d: 'm4 20 4.2-1 10.2-10.2-3.2-3.2L5 15.8 4 20Z' }),
          h('path', { d: 'm13.4 7.4 3.2 3.2' }),
          h('path', { d: 'M14.5 20H20' }))
      }
      if (kind === 'system') {
        return h('svg', common,
          h('rect', { x: 4, y: 4, width: 6.2, height: 6.2, rx: 1.4 }),
          h('rect', { x: 13.8, y: 4, width: 6.2, height: 6.2, rx: 1.4 }),
          h('rect', { x: 4, y: 13.8, width: 6.2, height: 6.2, rx: 1.4 }),
          h('rect', { x: 13.8, y: 13.8, width: 6.2, height: 6.2, rx: 1.4 }))
      }
      if (kind === 'rig') {
        return h('svg', common,
          h('circle', { cx: 6.5, cy: 6.5, r: 2.3 }),
          h('circle', { cx: 17.5, cy: 17.5, r: 2.3 }),
          h('path', { d: 'm8.2 8.2 7.6 7.6' }),
          h('path', { d: 'M15.5 6.5h2v2' }))
      }
      if (kind === 'image') {
        return h('svg', common,
          h('rect', { x: 3.5, y: 5, width: 17, height: 14, rx: 2 }),
          h('circle', { cx: 8.5, cy: 10, r: 1.4 }),
          h('path', { d: 'm5.5 17 4.5-4.5 3.2 3.2 2.3-2.3 3 3' }))
      }
      return h('svg', common,
        h('rect', { x: 4, y: 3.5, width: 16, height: 6, rx: 2 }),
        h('path', { d: 'M14.5 6.5h2' }),
        h('rect', { x: 4, y: 9.5, width: 16, height: 6, rx: 2 }),
        h('path', { d: 'M15.5 12.5h1' }),
        h('rect', { x: 4, y: 15.5, width: 16, height: 5.5, rx: 2 }),
        h('path', { d: 'M14.5 18.2h2' }))
    }

    function PanelIcon(props) {
      return h(Icon, { kind: 'skill', size: props && props.size || 18 })
    }

    function Card(props) {
      const skill = props.skill
      const lang = props.lang
      const pending = props.pending
      const t = (key, vars) => format(lang, key, vars)
      const [expanded, setExpanded] = React.useState(false)
      const [overflowing, setOverflowing] = React.useState(false)
      const descRef = React.useRef(null)
      const nameId = `ssb-skill-${skill.name}`
      const description = skill.description || ''
      const expandable = overflowing

      React.useLayoutEffect(() => {
        const element = descRef.current
        if (!element || expanded) return undefined
        const measure = () => {
          setOverflowing(element.scrollHeight > element.clientHeight + 1)
        }
        measure()
        if (typeof ResizeObserver === 'undefined') return undefined
        const observer = new ResizeObserver(measure)
        observer.observe(element)
        return () => observer.disconnect()
      }, [description, expanded])

      return h('article', {
        className: 'ssb-card',
        'data-enabled': skill.enabled ? 'true' : 'false',
        'aria-labelledby': nameId,
      },
        h('div', { className: 'ssb-card-head' },
          h('div', { className: 'ssb-card-id' },
            h('span', { className: 'ssb-card-glyph' }, h(Icon, { kind: 'skill', size: 14 })),
            h('div', { className: 'ssb-card-titles' },
              h('h4', { className: 'ssb-card-title', id: nameId, title: skill.title }, skill.title),
              h('div', { className: 'ssb-name', title: skill.name }, skill.name))),
          h('button', {
            type: 'button',
            role: 'switch',
            className: 'ssb-switch',
            'aria-checked': skill.enabled,
            'aria-label': t('switchLabel', { title: skill.title }),
            'aria-disabled': pending ? 'true' : 'false',
            'aria-busy': pending ? 'true' : 'false',
            title: pending ? t('savingLabel') : t(skill.enabled ? 'switchOn' : 'switchOff'),
            onClick: () => { if (!pending) props.onToggle(skill) },
          }, h('span', { className: 'ssb-thumb', 'aria-hidden': true }))),
        h('p', {
          id: `${nameId}-desc`,
          ref: descRef,
          className: `ssb-desc${expanded ? ' is-expanded' : ''}`,
        }, description),
        expandable
          ? h('button', {
              type: 'button',
              className: 'ssb-more',
              'aria-expanded': expanded,
              'aria-controls': `${nameId}-desc`,
              onClick: () => setExpanded(value => !value),
            }, t(expanded ? 'collapse' : 'expand'))
          : null,
        skill.keyPoints && skill.keyPoints.length > 0
          ? h('div', { className: 'ssb-keys' },
              h('div', { className: 'ssb-keys-label' }, t('keyContent')),
              h('div', { className: 'ssb-chips' },
                skill.keyPoints.map((point, index) => h('span', { className: 'ssb-chip', key: index, title: point }, point))))
          : null,
        h('div', { className: 'ssb-card-foot' },
          h('span', { className: 'ssb-state', 'data-on': skill.enabled ? 'true' : 'false' },
            h('span', { className: 'ssb-state-dot', 'aria-hidden': true }),
            pending ? t('savingLabel') : t(skill.enabled ? 'enabledLabel' : 'disabledLabel'))))
    }

    function SkillPanel() {
      const lang = getLang()
      const [, setUiRevision] = React.useState(0)
      const [skills, setSkills] = React.useState([])
      const [groupsMeta, setGroupsMeta] = React.useState([])
      const [loaded, setLoaded] = React.useState(false)
      const [loading, setLoading] = React.useState(true)
      const [loadError, setLoadError] = React.useState('')
      const [translationPartial, setTranslationPartial] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const [query, setQuery] = React.useState('')
      const [filter, setFilter] = React.useState('all')
      const [pendingSkills, setPendingSkills] = React.useState({})
      const [pendingGroups, setPendingGroups] = React.useState({})
      const [expandedGroups, setExpandedGroups] = React.useState(readExpandedGroups)
      const [lastResult, setLastResult] = React.useState(null)
      const mounted = React.useRef(true)
      const loadedRef = React.useRef(false)

      React.useEffect(() => {
        mounted.current = true
        return () => { mounted.current = false }
      }, [])

      React.useEffect(() => subscribeUi(() => setUiRevision(value => value + 1)), [])

      React.useEffect(() => {
        let alive = true
        apiRequest(`/ui?lang=${encodeURIComponent(getLocale())}`, { method: 'GET' })
          .then(data => {
            if (alive && data && data.ui) setRemoteUi(data.locale || getLocale(), data.ui)
          })
          .catch(() => {})
        return () => { alive = false }
      }, [])

      const t = (key, vars) => format(lang, key, vars)

      const load = React.useCallback(async () => {
        setLoading(true)
        setLoadError('')
        try {
          const data = await apiRequest(`/state?lang=${encodeURIComponent(getLocale())}`, { method: 'GET' })
          if (!mounted.current) return
          setSkills(Array.isArray(data.skills) ? data.skills : [])
          setGroupsMeta(Array.isArray(data.groups) ? data.groups : [])
          setTranslationPartial(Boolean(data.translation && data.translation.partial))
          setLoaded(true)
          loadedRef.current = true
        } catch (error) {
          if (!mounted.current) return
          const message = error && error.message || String(error)
          if (loadedRef.current) setNotice({ type: 'load', message })
          else setLoadError(message)
        } finally {
          if (mounted.current) setLoading(false)
        }
      }, [])

      React.useEffect(() => { load() }, [load])

      const toggleSkill = React.useCallback(async (skill) => {
        const next = !skill.enabled
        setNotice(null)
        setPendingSkills(current => Object.assign({}, current, { [skill.name]: true }))
        try {
          const data = await apiRequest('/toggle', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ name: skill.name, enabled: next }),
          })
          if (!mounted.current) return
          const confirmed = data.enabled === true
          setSkills(current => current.map(item => item.name === skill.name ? Object.assign({}, item, { enabled: confirmed }) : item))
          setLastResult({ type: 'skill', name: skill.title, enabled: confirmed, sequence: Date.now() })
        } catch (error) {
          if (!mounted.current) return
          setNotice({ type: 'skill', title: skill.title, message: error && error.message || String(error) })
        } finally {
          if (mounted.current) {
            setPendingSkills(current => {
              const updated = Object.assign({}, current)
              delete updated[skill.name]
              return updated
            })
          }
        }
      }, [])

      const toggleGroup = React.useCallback(async (group) => {
        const next = group.enabled < group.total
        setNotice(null)
        setPendingGroups(current => Object.assign({}, current, { [group.id]: true }))
        try {
          const data = await apiRequest('/toggle-group', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ groupId: group.id, enabled: next }),
          })
          if (!mounted.current) return
          const changed = new Set(Array.isArray(data.names) ? data.names : [])
          const confirmed = data.enabled === true
          setSkills(current => current.map(item => changed.has(item.name) ? Object.assign({}, item, { enabled: confirmed }) : item))
          setLastResult({ type: 'group', name: group.title, enabled: confirmed, sequence: Date.now() })
        } catch (error) {
          if (!mounted.current) return
          setNotice({ type: 'group', title: group.title, message: error && error.message || String(error) })
        } finally {
          if (mounted.current) {
            setPendingGroups(current => {
              const updated = Object.assign({}, current)
              delete updated[group.id]
              return updated
            })
          }
        }
      }, [])

      const toggleExpanded = React.useCallback((groupId) => {
        setExpandedGroups(current => {
          const next = new Set(current)
          if (next.has(groupId)) next.delete(groupId)
          else next.add(groupId)
          writeExpandedGroups(next)
          return next
        })
      }, [])

      const setAllExpanded = React.useCallback((open) => {
        const next = new Set(open ? groupsMeta.map(group => group.id) : [])
        writeExpandedGroups(next)
        setExpandedGroups(next)
      }, [groupsMeta])

      const total = skills.length
      const enabledCount = React.useMemo(() => skills.filter(skill => skill.enabled).length, [skills])
      const disabledCount = total - enabledCount
      const trimmedQuery = query.trim()
      const filtering = trimmedQuery.length > 0 || filter !== 'all'

      const grouped = React.useMemo(() => {
        const needle = trimmedQuery.toLowerCase()
        const groups = []
        let visibleTotal = 0
        for (const meta of groupsMeta) {
          const members = skills.filter(skill => skill.group === meta.id)
          if (members.length === 0) continue
          const enabled = members.filter(skill => skill.enabled).length
          const sections = []
          for (const section of meta.sections || []) {
            const sectionSkills = members
              .filter(skill => skill.section === section.id)
              .filter(skill => {
                if (filter === 'enabled' && !skill.enabled) return false
                if (filter === 'disabled' && skill.enabled) return false
                if (!needle) return true
                const haystack = [
                  skill.name, skill.title, skill.description, skill.source,
                  ...(skill.keyPoints || []), skill.descriptionOriginal || '',
                  ...(skill.keyPointsOriginal || []),
                ].join('\n').toLowerCase()
                return haystack.includes(needle)
              })
              .sort((a, b) => (a.title || a.name).localeCompare(b.title || b.name, lang === 'zh' ? 'zh-Hans-CN' : 'en'))
            if (sectionSkills.length > 0) {
              sections.push(Object.assign({}, section, { skills: sectionSkills }))
              visibleTotal += sectionSkills.length
            }
          }
          if (filtering && sections.length === 0) continue
          groups.push(Object.assign({}, meta, { sections, total: members.length, enabled, visibleCount: sections.reduce((sum, section) => sum + section.skills.length, 0) }))
        }
        return { groups, visibleTotal }
      }, [skills, groupsMeta, trimmedQuery, filter, filtering, lang])

      const allExpanded = groupsMeta.length > 0 && groupsMeta.every(group => expandedGroups.has(group.id))
      const clearFilters = () => {
        setQuery('')
        setFilter('all')
      }

      let announcement = ''
      if (lastResult) {
        if (lastResult.type === 'skill') {
          announcement = t(lastResult.enabled ? 'savedOn' : 'savedOff', { name: lastResult.name })
        } else {
          announcement = t(lastResult.enabled ? 'savedGroupOn' : 'savedGroupOff', { name: lastResult.name })
        }
      }

      const filterButton = (id, label, count) => h('button', {
        key: id,
        type: 'button',
        className: `ssb-filter${filter === id ? ' is-active' : ''}`,
        'aria-pressed': filter === id,
        onClick: () => setFilter(id),
      }, h('span', null, label), h('span', { className: 'ssb-filter-count' }, count))

      const header = h('header', { className: 'ssb-header' },
        h('div', { className: 'ssb-heading' },
          h('div', { className: 'ssb-mark' }, h(Icon, { kind: 'skill', size: 23 })),
          h('div', { className: 'ssb-heading-text' },
            h('div', { className: 'ssb-eyebrow' }, t('eyebrow')),
            h('h1', { className: 'ssb-title' }, t('title')),
            h('p', { className: 'ssb-subtitle' }, t('subtitle')))),
        h('button', {
          type: 'button',
          className: 'ssb-btn ssb-refresh',
          onClick: () => { if (!loading) load() },
          'aria-disabled': loading ? 'true' : 'false',
          'aria-label': t('refresh'),
        }, h(Icon, { kind: 'refresh', size: 15, className: loading ? 'ssb-spin' : undefined }), h('span', null, t(loading ? 'refreshing' : 'refresh'))))

      const toolbar = h('section', { className: 'ssb-toolbar', 'aria-label': t('toolbarLabel') },
        h('div', { className: 'ssb-toolbar-row ssb-controls' },
          h('div', { className: 'ssb-search' },
            h(Icon, { kind: 'search', size: 16 }),
            h('input', {
              type: 'search',
              value: query,
              placeholder: t('searchPlaceholder'),
              'aria-label': t('searchLabel'),
              autoComplete: 'off',
              spellCheck: false,
              onChange: event => setQuery(event.target.value),
              onKeyDown: event => { if (event.key === 'Escape' && query) setQuery('') },
            }),
            query
              ? h('button', { type: 'button', className: 'ssb-search-clear', onClick: () => setQuery('') }, t('clear'))
              : null),
          h('span', { className: 'ssb-shown-slot' },
            filtering
              ? h('span', { className: 'ssb-shown', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' },
                  t('shownCount', { shown: grouped.visibleTotal, total }))
              : null),
          h('div', { className: 'ssb-filters', role: 'group', 'aria-label': t('filtersLabel') },
            filterButton('all', t('filterAll'), total),
            filterButton('enabled', t('filterEnabled'), enabledCount),
            filterButton('disabled', t('filterDisabled'), disabledCount))))

      const libraryBar = h('div', { className: 'ssb-library-bar' },
        h('span', { className: 'ssb-library-stats' },
          filtering
            ? t('matchSummary', { matches: grouped.visibleTotal, groups: grouped.groups.length })
            : t('librarySummary', { groups: grouped.groups.length, total, enabled: enabledCount })),
        filtering
          ? null
          : h('button', {
              type: 'button',
              className: 'ssb-textbtn',
              onClick: () => setAllExpanded(!allExpanded),
            }, t(allExpanded ? 'collapseAll' : 'expandAll')))

      const renderGroup = (group) => {
        const open = filtering || expandedGroups.has(group.id)
        const pendingGroup = Boolean(pendingGroups[group.id])
        const state = group.enabled === group.total ? 'all' : group.enabled === 0 ? 'none' : 'some'
        const checked = state === 'all' ? true : state === 'none' ? false : 'mixed'
        const groupIcon = h('span', { className: 'ssb-bundle-icon' }, h(Icon, { kind: group.icon || 'skill', size: 20 }))
        const groupCopy = h('span', { className: 'ssb-bundle-copy' },
          h('span', { className: 'ssb-bundle-title', id: `ssb-group-${group.id}` }, group.title),
          h('span', { className: 'ssb-bundle-sub' }, group.subtitle),
          h('span', { className: 'ssb-bundle-desc' }, group.description))
        const groupMain = filtering
          ? h('div', { className: 'ssb-bundle-main ssb-bundle-main-static' }, groupIcon, groupCopy)
          : h('button', {
              type: 'button',
              className: 'ssb-bundle-main',
              'aria-expanded': open,
              'aria-controls': `ssb-bundle-${group.id}`,
              'aria-label': t(open ? 'collapseGroup' : 'expandGroup', { title: group.title }),
              onClick: () => toggleExpanded(group.id),
            },
              h('span', { className: 'ssb-chevron', 'data-open': open ? 'true' : 'false' }, h(Icon, { kind: 'chevron', size: 16 })),
              groupIcon,
              groupCopy)
        return h('section', {
          key: group.id,
          className: 'ssb-bundle',
          'data-group-state': state,
          'data-open': open ? 'true' : 'false',
          'aria-labelledby': `ssb-group-${group.id}`,
          },
          h('div', { className: 'ssb-bundle-head' },
            h('h2', { className: 'ssb-bundle-heading' },
              groupMain),
            h('div', { className: 'ssb-bundle-side' },
              h('span', { className: 'ssb-group-count', id: `ssb-group-count-${group.id}` },
                h('span', { className: 'ssb-group-dot', 'aria-hidden': true }),
                t('groupEnabledCount', { enabled: group.enabled, total: group.total })),
              h('button', {
                type: 'button',
                role: 'checkbox',
                className: 'ssb-switch ssb-group-switch',
                'aria-checked': checked,
                'aria-label': t('groupSwitchLabel', { title: group.title }),
                'aria-describedby': `ssb-group-count-${group.id}`,
                'aria-disabled': pendingGroup ? 'true' : 'false',
                'aria-busy': pendingGroup ? 'true' : 'false',
                title: pendingGroup ? t('savingLabel') : state === 'all'
                  ? t('groupSwitchOffTitle', { count: group.total })
                  : t('groupSwitchOnTitle', { count: group.total }),
                onClick: () => { if (!pendingGroup) toggleGroup(group) },
              }, h('span', { className: 'ssb-thumb', 'aria-hidden': true })))),
          h('div', {
            className: 'ssb-bundle-body',
            id: `ssb-bundle-${group.id}`,
            hidden: !open,
          }, open
            ? group.sections.map(section => h('section', { className: 'ssb-subgroup', key: section.id },
                h('div', { className: 'ssb-subgroup-head' },
                  h('h3', { className: 'ssb-subgroup-title' }, section.title),
                  h('span', { className: 'ssb-subgroup-line', 'aria-hidden': true }),
                  h('span', { className: 'ssb-subgroup-count' }, t('skillCount', { count: section.skills.length }))),
                h('div', { className: 'ssb-grid' },
                  section.skills.map(skill => h(Card, {
                    key: skill.name,
                    skill,
                    lang,
                    pending: Boolean(pendingSkills[skill.name]),
                    onToggle: toggleSkill,
                  })))))
            : null))
      }

      let content
      if (!loaded && loading) {
        content = h('div', { className: 'ssb-statebox', role: 'status', 'aria-live': 'polite' },
          h('span', { className: 'ssb-spinner', 'aria-hidden': true }),
          h('div', { className: 'ssb-state-title' }, t('loading')))
      } else if (!loaded && loadError) {
        content = h('div', { className: 'ssb-statebox', role: 'alert' },
          h('div', { className: 'ssb-empty-icon' }, h(Icon, { kind: 'skill', size: 21 })),
          h('h2', { className: 'ssb-error' }, t('loadError', { message: loadError })),
          h('button', { type: 'button', className: 'ssb-btn', onClick: load }, t('retry')))
      } else if (skills.length === 0) {
        content = h('div', { className: 'ssb-statebox' },
          h('div', { className: 'ssb-empty-icon' }, h(Icon, { kind: 'skill', size: 21 })),
          h('h2', null, t('empty')),
          h('p', null, t('emptyHint')))
      } else if (grouped.groups.length === 0) {
        const statusOnly = !trimmedQuery && (filter === 'disabled' || filter === 'enabled')
        const emptyTitle = statusOnly
          ? t(filter === 'disabled' ? 'emptyDisabled' : 'emptyEnabled')
          : t('noMatches')
        const emptyHint = statusOnly
          ? t(filter === 'disabled' ? 'emptyDisabledHint' : 'emptyEnabledHint')
          : t('noMatchesHint')
        content = h('div', { className: 'ssb-statebox' },
          h('div', { className: 'ssb-empty-icon' }, h(Icon, { kind: statusOnly ? 'skill' : 'search', size: 21 })),
          h('h2', null, emptyTitle),
          h('p', null, emptyHint),
          h('button', { type: 'button', className: 'ssb-btn', onClick: clearFilters }, t('clearFilters')))
      } else {
        content = h('div', { className: 'ssb-bundles' }, grouped.groups.map(renderGroup))
      }

      const noticeBar = notice
        ? h('div', { className: 'ssb-notice', role: 'alert' },
            h('span', null, notice.type === 'skill'
              ? t('toggleError', { title: notice.title, message: notice.message })
              : notice.type === 'group'
                ? t('groupToggleError', { title: notice.title, message: notice.message })
                : t('loadError', { message: notice.message })),
            h('button', {
              type: 'button',
              className: 'ssb-notice-close',
              'aria-label': t('dismiss'),
              onClick: () => setNotice(null),
            }, h(Icon, { kind: 'close', size: 14 })))
        : null

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', { className: 'ssb-page' },
          h('span', { className: 'ssb-sr-only', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, announcement),
          h('div', { className: 'ssb-scroll' },
            h('div', { className: 'ssb-inner' },
              header,
              loaded ? toolbar : null,
              loading && loaded ? h('div', { className: 'ssb-loadbar', role: 'progressbar', 'aria-label': t('refreshing') }) : null,
              noticeBar,
              loaded && skills.length > 0 && grouped.groups.length > 0 ? libraryBar : null,
              translationPartial ? h('div', { className: 'ssb-translation-note', role: 'status' }, t('translationPartial')) : null,
              content))))
    }

    function apply(ctx) {
      const slots = ctx && ctx.slots
      if (!slots || typeof slots.inject !== 'function' || typeof slots.register !== 'function') {
        if (typeof console !== 'undefined' && typeof console.warn === 'function') {
          console.warn('[skill-compass] This DSH client does not expose compatible slots; panel registration skipped.')
        }
        return
      }
      try {
        slots.inject('sidebar.panellist', () => {
          try {
            return slots.register({
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 4,
              label: () => getNavLabel(),
            }, PanelIcon)
          } catch (error) {
            if (typeof console !== 'undefined' && typeof console.warn === 'function') {
              console.warn('[skill-compass] Could not register sidebar entry:', error)
            }
            return () => {}
          }
        })
        slots.inject('main', () => {
          try {
            return slots.register({ name: 'main', key: PANEL_ID }, SkillPanel)
          } catch (error) {
            if (typeof console !== 'undefined' && typeof console.warn === 'function') {
              console.warn('[skill-compass] Could not register main panel:', error)
            }
            return () => {}
          }
        })
      } catch (error) {
        if (typeof console !== 'undefined' && typeof console.warn === 'function') {
          console.warn('[skill-compass] Composable slot registration API is unavailable:', error)
        }
      }
    }

    const CSS = `
.ssb-page, .ssb-page * { box-sizing: border-box; }
.ssb-page {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
}
.ssb-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 0 26px 40px;
  background: var(--dsw-alias-bg-base);
}
.ssb-inner { width: 100%; max-width: 1480px; margin: 0 auto; }
.ssb-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0 14px;
}
.ssb-heading { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ssb-mark {
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-1));
  border: 1px solid var(--dsw-alias-border-l1);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l1));
}
.ssb-heading-text { min-width: 0; }
.ssb-eyebrow {
  margin: 0 0 2px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
}
.ssb-title { margin: 0; font-size: 22px; line-height: 1.25; font-weight: 600; letter-spacing: -0.015em; }
.ssb-subtitle {
  margin: 6px 0 0;
  max-width: 860px;
  font-size: 13px;
  line-height: 1.62;
  color: var(--dsw-alias-label-secondary);
}
.ssb-btn {
  height: 34px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease, opacity 120ms ease;
}
.ssb-btn:hover:not([aria-disabled='true']) { background: var(--dsw-alias-bg-layer-2); }
.ssb-btn[aria-disabled='true'] { cursor: default; opacity: 0.6; }
.ssb-refresh { flex: 0 0 auto; margin-top: 2px; }
.ssb-btn:focus-visible, .ssb-switch:focus-visible, .ssb-filter:focus-visible, .ssb-search-clear:focus-visible, .ssb-more:focus-visible, .ssb-notice-close:focus-visible, .ssb-textbtn:focus-visible, .ssb-bundle-main:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.ssb-toolbar {
  position: sticky;
  top: 0;
  z-index: 4;
  margin-bottom: 6px;
  padding: 10px 0 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.ssb-toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.ssb-controls { gap: 10px; flex-wrap: nowrap; }
.ssb-search {
  position: relative;
  flex: 1 1 280px;
  min-width: 200px;
  height: 36px;
  padding: 0 10px 0 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.ssb-search:focus-within {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px rgba(127, 127, 127, 0.22);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
}
.ssb-search input {
  appearance: none;
  width: 100%;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
}
.ssb-search input::-webkit-search-cancel-button { display: none; }
.ssb-search input::placeholder { color: var(--dsw-alias-label-secondary); }
.ssb-search-clear {
  border: 0;
  border-radius: 6px;
  padding: 4px 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}
.ssb-search-clear:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.ssb-shown-slot { flex: 0 0 122px; display: flex; justify-content: flex-end; }
.ssb-shown { font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ssb-filters {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 11px;
  background: var(--dsw-alias-bg-layer-2);
}
.ssb-filter {
  height: 30px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}
.ssb-filter:hover:not(.is-active) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
.ssb-filter.is-active { color: var(--dsw-alias-bg-layer-1); background: var(--dsw-alias-brand-primary); }
.ssb-filter-count { font-size: 11.5px; font-weight: 600; opacity: 0.9; font-variant-numeric: tabular-nums; }
.ssb-library-bar {
  min-height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 2px 9px;
}
.ssb-library-stats { font-size: 12px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ssb-textbtn {
  border: 0;
  border-radius: 6px;
  padding: 3px 5px;
  background: transparent;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}
.ssb-textbtn:hover { text-decoration: underline; }
.ssb-loadbar {
  position: relative;
  height: 2px;
  margin: -4px 0 12px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--dsw-alias-bg-layer-2);
}
.ssb-loadbar::after {
  content: '';
  position: absolute;
  top: 0;
  left: -35%;
  width: 35%;
  height: 100%;
  background: var(--dsw-alias-brand-primary);
  animation: ssb-slide 1.05s ease-in-out infinite;
}
.ssb-notice {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding: 10px 12px;
  border-radius: 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, var(--dsw-alias-border-l1));
  background: var(--dsw-alias-bg-layer-1);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-state-error-primary);
  font-size: 12.5px;
  line-height: 1.5;
}
.ssb-notice-close {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.ssb-notice-close:hover { background: var(--dsw-alias-bg-layer-2); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent); }
.ssb-translation-note {
  margin: 0 0 12px;
  padding: 8px 11px;
  border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l1);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 38%, var(--dsw-alias-border-l1));
  background: var(--dsw-alias-bg-layer-1);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px;
  line-height: 1.5;
}
.ssb-bundles { display: flex; flex-direction: column; gap: 12px; }
.ssb-bundle {
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color 130ms ease, box-shadow 130ms ease;
}
.ssb-bundle:hover {
  border-color: var(--dsw-alias-border-l2);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  box-shadow: 0 6px 18px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.ssb-bundle[data-open='true'] {
  border-color: var(--dsw-alias-border-l2);
}
.ssb-bundle-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
}
.ssb-bundle-heading { flex: 1 1 auto; min-width: 0; margin: 0; font: inherit; }
.ssb-bundle-main {
  width: 100%;
  border: 0;
  border-radius: 10px;
  padding: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  font: inherit;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  cursor: pointer;
}
.ssb-bundle-main-static { cursor: default; }
.ssb-chevron {
  flex: 0 0 auto;
  width: 20px;
  height: 24px;
  display: grid;
  place-items: center;
  color: var(--dsw-alias-label-secondary);
  transition: transform 150ms ease;
}
.ssb-chevron[data-open='true'] { transform: rotate(90deg); }
.ssb-bundle-icon {
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  margin-top: 1px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
  background: var(--dsw-alias-bg-layer-2);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.ssb-bundle-copy { min-width: 0; display: flex; flex-direction: column; }
.ssb-bundle-title { color: var(--dsw-alias-label-primary); font-size: 16px; line-height: 1.4; font-weight: 650; letter-spacing: -0.005em; }
.ssb-bundle-sub { margin-top: 1px; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.45; font-weight: 600; }
.ssb-bundle-desc { margin-top: 4px; color: var(--dsw-alias-label-secondary); font-size: 12.8px; line-height: 1.55; }
.ssb-bundle-side { flex: 0 0 auto; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; padding-top: 2px; }
.ssb-group-count {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.4;
  font-weight: 600;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.ssb-group-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-success-primary); flex: 0 0 auto; }
.ssb-bundle[data-group-state='none'] .ssb-group-dot { background: var(--dsw-alias-state-idle-primary); }
.ssb-bundle-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 16px 18px 18px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.ssb-bundle-body[hidden] { display: none; }
.ssb-subgroup { display: flex; flex-direction: column; gap: 10px; }
.ssb-subgroup-head { display: flex; align-items: center; gap: 10px; }
.ssb-subgroup-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 1.4; font-weight: 650; letter-spacing: 0.01em; white-space: nowrap; }
.ssb-subgroup-line { flex: 1 1 auto; height: 1px; background: var(--dsw-alias-border-l1); }
.ssb-subgroup-count { color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.4; white-space: nowrap; font-variant-numeric: tabular-nums; }
.ssb-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
  gap: 10px;
  align-items: stretch;
}
.ssb-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 13px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color 130ms ease, box-shadow 130ms ease;
}
.ssb-card:hover {
  border-color: var(--dsw-alias-border-l2);
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.06);
  box-shadow: 0 5px 14px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.ssb-card[data-enabled='false'] {
  border-style: dashed;
  background: var(--dsw-alias-bg-layer-2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, var(--dsw-alias-bg-base));
}
.ssb-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.ssb-card-id { display: flex; align-items: flex-start; gap: 8px; min-width: 0; flex: 1 1 auto; }
.ssb-card-glyph {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  margin-top: 1px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l1);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, var(--dsw-alias-border-l1));
  background: var(--dsw-alias-bg-layer-2);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-brand-primary);
}
.ssb-card-titles { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.ssb-card-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 13.5px;
  line-height: 1.4;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.ssb-name {
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace;
  font-size: 11px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.ssb-switch {
  position: relative;
  flex: 0 0 auto;
  width: 38px;
  height: 22px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background 140ms ease, opacity 140ms ease;
}
.ssb-switch[aria-checked='true'] { background: var(--dsw-alias-brand-primary); }
.ssb-switch[aria-checked='mixed'] {
  background: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-label-secondary));
}
.ssb-switch[aria-disabled='true'] { cursor: wait; opacity: 0.56; }
.ssb-thumb {
  display: block;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--dsw-alias-label-primary) 26%, transparent);
  transition: transform 140ms ease;
}
.ssb-switch[aria-checked='true'] .ssb-thumb { transform: translateX(16px); }
.ssb-switch[aria-checked='mixed'] .ssb-thumb { transform: translateX(8px); }
.ssb-desc {
  margin: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12.8px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.ssb-desc.is-expanded { display: block; overflow: visible; }
.ssb-more {
  align-self: flex-start;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
}
.ssb-more:hover { text-decoration: underline; }
.ssb-keys {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.ssb-keys-label {
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.05em;
}
.ssb-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.ssb-chip {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 2px 7px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.ssb-card-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: auto;
  padding-top: 2px;
}
.ssb-state {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.ssb-state-dot { width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto; background: var(--dsw-alias-state-idle-primary); }
.ssb-state[data-on='true'] .ssb-state-dot { background: var(--dsw-alias-state-success-primary); }
.ssb-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.ssb-statebox {
  min-height: 300px;
  padding: 38px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
}
.ssb-statebox h2, .ssb-statebox p { margin: 0; }
.ssb-statebox h2 { color: var(--dsw-alias-label-primary); font-size: 16px; line-height: 1.4; font-weight: 650; }
.ssb-statebox p { max-width: 460px; font-size: 13px; line-height: 1.6; }
.ssb-state-title { font-size: 13px; line-height: 1.5; }
.ssb-error { color: var(--dsw-alias-state-error-primary); }
.ssb-empty-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.ssb-spinner {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  border: 2px solid var(--dsw-alias-border-l2);
  border-top-color: var(--dsw-alias-brand-primary);
  animation: ssb-rotate 0.8s linear infinite;
}
.ssb-spin { animation: ssb-rotate 0.8s linear infinite; }
@keyframes ssb-rotate { to { transform: rotate(360deg); } }
@keyframes ssb-slide { to { left: 100%; } }
@media (max-width: 900px) {
  .ssb-scroll { padding: 0 18px 30px; }
  .ssb-header { flex-direction: column; gap: 12px; padding-top: 16px; }
  .ssb-title { font-size: 21px; }
  .ssb-controls { flex-wrap: wrap; }
  .ssb-search { flex-basis: 100%; }
  .ssb-shown-slot { flex: 1 1 auto; justify-content: flex-start; }
  .ssb-bundle-head { flex-direction: column; gap: 10px; }
  .ssb-bundle-side { width: 100%; flex-direction: row; align-items: center; justify-content: space-between; padding-left: 31px; }
}
@media (max-width: 560px) {
  .ssb-scroll { padding: 0 14px 26px; }
  .ssb-grid { grid-template-columns: 1fr; }
  .ssb-filters { width: 100%; }
  .ssb-filter { flex: 1 1 0; justify-content: center; padding: 0 6px; }
  .ssb-shown-slot { display: none; }
  .ssb-bundle-head { padding: 14px; }
  .ssb-bundle-body { padding: 14px; }
  .ssb-library-bar { align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) {
  .ssb-page *, .ssb-page *::before, .ssb-page *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
}
`

    exports.isPlugin = true
    exports.inject = ['slots']
    exports.apply = apply
    return module.exports
  },
})
