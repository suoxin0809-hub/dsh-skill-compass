# Skill Compass · 技能管理

**Automatic skill discovery, analysis, bundle grouping, localization and switches for DeepSeek Harness.**

把任意用户已安装的 DSH 技能自动读取、分析、总结、归类，在左侧栏以可折叠的复合菜单管理；界面与技能文本跟随电脑当前语言自动本地化。没有预置的技能清单也能工作。

![中文总览](docs/screenshots/overview-zh.png)

## 功能

- **自动发现与解析**：通过 `ctx.skills` 读取全局注册与活动 Agent 作用域里的所有技能，读取原始 `SKILL.md` 正文，不要求技能来自某个固定仓库。
- **自动总结**：从描述与正文提取简介、核心要点或章节要点；长简介在卡片上截断时自动提供「展开/收起」。
- **自动归类**：按技能来源识别为作者合集（frontmatter 的 `author` / `version`）、独立技能、插件技能包、内置系统技能等，再按主题关键词分成建模、角色、场景、材质灯光、美术世界观、写作、系统等二级分类。
- **复合菜单**：按来源技能包折叠展示，支持单组展开、全部展开/收起；展开状态保存在浏览器本地。
- **两层开关**：每个来源技能包有整组开关（全开 / 半选 / 全关），每张技能卡有单技能开关。停用后会从模型技能目录、`skill` 工具和 `/技能名` 显式调用中排除。
- **自动本地化**：读取电脑/浏览器当前语言（`navigator.languages[0]` / `navigator.language`），界面文案与技能标题、简介、要点全部按目标语言显示：
  - 中文、英文：内置高质量界面文案。
  - 其他语言：通过 DSH 可选 `translator` 服务或 Bing / Google 匿名翻译协议自动翻译。
  - 当前版本附带常见技能包的简体中文译文种子，中文用户开箱即得高质量译文；其他技能和其他语言自动处理。
- **缓存**：译文按「目标语言 + 原文 SHA-256」缓存在 `$DSH_HOME/skill-compass-cache.json`，第二次打开无需重复请求。
- **搜索与筛选**：按标题、简介、要点、英文技能 ID 搜索；按启用状态筛选；筛选时只显示命中项并自动展开对应技能包。

![日文界面（自动翻译）](docs/screenshots/overview-ja.png)

## 安装

### 从插件市场安装

在 DeepSeek Harness 的 **插件市场** 搜索 `dsh-skill-compass`，点击安装并启用，然后新开一个会话或刷新页面，在左侧栏点击「技能 / Skills」。

市场条目提交文件见 [docs/publishing/awesome-dsh-plugin-entry.yml](docs/publishing/awesome-dsh-plugin-entry.yml)。

### 从本地目录安装

```bash
dsh plugin add /absolute/path/to/dsh-skill-compass
```

或在 DSH **插件 → 添加插件** 选择本目录 / 预构建 `.tgz`。

### 环境要求

- DSH `^0.3.0-rc.4`（Web 或 Desktop 界面）。
- 自动翻译首次使用需访问 `edge.microsoft.com` / `translate.googleapis.com`；若宿主提供 `translator` 服务会优先使用它。
- 不依赖第三方 npm 包，无构建步骤，安装即用。

## 使用

1. 点击左侧栏的技能图标。
2. 默认只显示来源技能包；点击技能包主体展开二级分类与技能卡片，点击右侧整组开关一次停用/启用整组。
3. 每张卡片显示本地化标题、原技能 ID、本地化简介、关键内容与单卡开关。
4. 搜索或筛选时命中的技能包会自动展开；清除后恢复原来的折叠状态。
5. 所有开关状态写入 `$DSH_HOME/skill-compass.json`，对所有会话和子代理生效。

### 已验证的语言

| 语言 | 验证内容 |
|---|---|
| 简体中文 | 完整界面、138 个技能的人工种子译文、整组/单卡开关、搜索、展开 |
| 日本語 | 将浏览器语言设为 `ja-JP` 后，界面、技能包标题、简介与要点自动翻译并缓存（717 条译文），可正常展开卡片 |
| 英文 | 内置界面文案；中文来源技能会按需翻译为英文 |

> 机器翻译质量因服务而异，专有名词可能被改写；译文可在 `skill-compass-cache.json` 中核对，删除对应缓存即可重新翻译。

## 隐私与网络

- 中文/英文内置文案以及命中中文种子的技能**不会**发送到翻译服务。
- 其他技能或其他语言首次展示时，为生成标题、简介、要点和界面文案，文本会通过 DSH `translator` 服务或直接匿名请求提交给 **Microsoft Bing / Google Translate** 的公开翻译端点；不携带 cookie、凭据或 DSH 会话内容。
- 译文缓存在本机，不用于分析或跟踪。
- 插件不会调用付费模型路由，也不会修改磁盘上的技能文件。

## 自动分组规则

| 来源特征 | 归入 |
|---|---|
| frontmatter `metadata.author` 相同 | `<作者> 合集`，`version` 写入副标题 |
| 无作者、安装在用户技能目录的单技能 | 独立技能包 |
| `provider` 为非 `filesystem/runtime/dsh-*` 的插件提供方 | 插件技能包 |
| `source=bundled/runtime` 或 `provider=dsh-*` | DSH 内置与系统 |
| 自定义/项目技能目录 | 自定义合集 / 项目技能 |

目录中的 6 个已知来源包在中文模式下还会使用 `catalog-zh.js` 中的人工词组（标题、描述、二级分类）以获得更稳定的中文展示；若某个包新增或缺少成员，则自动退回通用分析规则。

## 文件结构

| 文件 | 作用 |
|---|---|
| `index.js` | Host 插件：技能过滤、动态分组、本地化、翻译缓存、HTTP API |
| `catalog-engine.js` | 自动摘要、frontmatter 读取、来源分组与主题分类 |
| `translation.js` | 分批翻译、占位符保护、Microsoft/Google 匿名端点与缓存 |
| `ui-i18n.js` | 中英文界面基础文案与语言工具 |
| `catalog-zh.js` | 138 个已知技能的简体中文译文种子与人工分类 |
| `client.js` | 浏览器端 React 面板（不使用 Harness Client 私有模块） |

## 开发与测试

```bash
# 语法检查（使用 DSH 自带 Node/Electron）
node --check index.js
node --check client.js

# 本地 mock 宿主回归（不依赖真实 DSH）
# 验证：自动分组、中文种子、日语自动翻译、UI 占位符、单卡/整组开关与注册表过滤
```

本版本已通过 mock 宿主回归与真实 DSH 0.3.0-rc.4 界面验证。

## 已知边界

- 已载入当前会话上下文的技能正文不会因事后停用而被撤回。
- 机器翻译不保证术语与语序完美；需要更高质量时可在 `catalog-zh.js` 添加种子，或配置 DSH 翻译服务。
- 尚未为每个语言内置手写 UI，其他语言依赖自动翻译；翻译不可用时会保留原文并显示提示。
- 关闭本插件后，所有技能恢复可调用；插件自身不会删除或改写技能文件。

## 许可

[MIT](LICENSE)。`catalog-zh.js` 中的中文译文为对已安装公开技能描述的翻译整理，原技能各自保留其 MIT / Apache-2.0 等许可。
