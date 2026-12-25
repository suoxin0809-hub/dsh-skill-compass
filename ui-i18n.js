/** Built-in UI copy and locale helpers. Unsupported locales are translated on demand. */

export const UI_EN = {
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
  emptyHint: 'Installed skills will appear here automatically, grouped by their source bundle.',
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
}

export const UI_ZH = {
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
}

export function normalizeLocaleTag(input) {
  const raw = String(input || '').trim().replace(/_/g, '-')
  if (!raw) return 'en'
  const match = raw.match(/^[a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{1,8})*$/)
  return match ? raw.slice(0, 35) : 'en'
}

export function isZhHans(locale) {
  const value = normalizeLocaleTag(locale).toLowerCase()
  return value === 'zh' || value === 'zh-cn' || value === 'zh-sg' || value === 'zh-hans' || value === 'zh-hans-cn'
}

export function isEnglish(locale) {
  return normalizeLocaleTag(locale).toLowerCase().startsWith('en')
}

export function isMostlyChinese(text) {
  const value = String(text || '')
  const han = (value.match(/[\u3400-\u9fff]/g) || []).length
  const latin = (value.match(/[A-Za-z]/g) || []).length
  return han >= 2 && han * 3 >= latin
}

export function isMostlyEnglish(text) {
  const value = String(text || '')
  const han = (value.match(/[\u3400-\u9fff]/g) || []).length
  const latin = (value.match(/[A-Za-z]/g) || []).length
  return latin >= 3 && han * 4 < latin
}

export function localizedBuiltinUi(locale) {
  if (isZhHans(locale)) return UI_ZH
  if (isEnglish(locale)) return UI_EN
  return UI_EN
}
