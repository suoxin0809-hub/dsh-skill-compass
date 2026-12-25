**EN** | [中文](README.md)

# Skill Compass · Skill Manager

**Automatic skill discovery, analysis, bundle grouping, localization and switches for DeepSeek Harness.**

Skill Compass automatically reads, analyzes, summarizes, and groups any skills installed in DeepSeek Harness, then presents them in a collapsible multi-level menu in the sidebar. The interface and skill text follow the computer's current language. No preconfigured skill list is required.

## Features

- **Automatic discovery and parsing**: reads every skill from the global registry and active Agent scopes through `ctx.skills`, then reads the original `SKILL.md` content. Skills do not need to come from a fixed repository.
- **Automatic summaries**: extracts a description, core points, or section highlights from the metadata and skill body. Truncated previews provide an expand/collapse control.
- **Automatic grouping**: recognizes author collections from `metadata.author` / `metadata.version`, standalone skills, plugin-provided skill bundles, and built-in system skills. Skills are then classified by topic keywords into categories such as modeling, characters, environments, materials and lighting, art direction and worlds, writing and design, and system tools.
- **Multi-level menu**: bundle cards expand to show topic sections and skill cards; expanded state is stored locally in the browser.
- **Two levels of switches**: each bundle has a tri-state master switch (all on / partial / all off), and each skill card has its own switch. Disabled skills are excluded from future model catalogs, the `skill` tool, and explicit `/skill-name` invocation.
- **Automatic localization**: reads the computer/browser language (`navigator.languages[0]` / `navigator.language`) and renders interface copy, skill titles, descriptions, and key points in that language:
  - Chinese and English have built-in interface copy.
  - Skill content and other languages are translated through DSH's optional `translator` service or the public anonymous Bing / Google translation protocols.
  - The plugin package contains **no bundled skill catalog, local translation seed, or user data**. Every skill is discovered after installation from the user's own DSH environment.
- **Cache**: translations are cached by target language and source SHA-256 in `$DSH_HOME/skill-compass-cache.json`, so later opens do not repeat the requests.
- **Search and filters**: search titles, descriptions, key points, and skill IDs; filter by enabled state. Matching bundles expand automatically.

## Installation

### From the plugin marketplace

Search for `dsh-skill-compass` in the DeepSeek Harness **Plugin Marketplace**, install and enable it, then start a new session or refresh the page and open **Skills** in the left sidebar.

The marketplace submission entry is in [docs/publishing/awesome-dsh-plugin-entry.yml](docs/publishing/awesome-dsh-plugin-entry.yml).

### From a local directory

```bash
dsh plugin add /absolute/path/to/dsh-skill-compass
```

Or use **Plugins → Add plugin** in DSH and choose this directory or the prebuilt `.tgz` package.

### Requirements

- DSH with the Web or Desktop interface. No DSH version range is pinned: DSH 0.3.x is verified, and runtime adapters handle API differences in older and future versions.
- The first translation of uncached content needs access to `edge.microsoft.com` / `translate.googleapis.com`. If the host provides the `translator` service, it is used first.
- No third-party npm dependencies and no build step.

## Version and runtime compatibility

- **Past and future DSH versions**: `package.json` sets no `engines.dsh` lower or upper bound, so it does not block installation on older or future DSH builds. The only hard dependency is the Web HTTP host. `skills`, `agents`, `workingDirectory`, and `translator` are optional capabilities resolved at runtime, with graceful fallbacks: older list-only skill registries work without `snapshot()`; when no skill service exists, the plugin reads user skill directories directly; alternate Web route registration shapes and a Node `server` event fallback are attempted; missing or future client slot APIs are skipped safely instead of crashing the host.
- **Host runtime**: targets Node.js `>=16` (the runtime bundled with DSH) with no third-party dependencies. It does not require global `fetch`, `AbortSignal.timeout()`, or `AbortSignal.any()`; when absent, it uses `node:http(s)` and `AbortController` fallbacks.
- **Front-end runtime**: uses ES2018 syntax and long-stable React 16.8+ hooks; targets Chromium/Edge 84+, Firefox 78+, and Safari 14.1+. Modern CSS such as `color-mix()` always has a plain-color or standard-shadow fallback, and `ResizeObserver` is capability-checked. This covers the large majority of supported desktop browsers and Electron WebViews (well above 75% of common devices).
- **Verified through**: the live DSH 0.3.0-rc.4 interface, plus regressions with a simulated list-only skill registry, hosts missing `agents`/`workingDirectory`/`logger`, a Node environment without global `fetch`, and the legacy HTTP server event model.

## Usage

1. Click the skills icon in the left sidebar.
2. Bundles are collapsed by default. Click a bundle to show its topic sections and skill cards; use the master switch on the right to toggle the entire bundle.
3. Each card shows the localized title, original skill ID, localized description, key points, and an individual switch.
4. Search or filtering automatically expands matching bundles; clearing the filters restores the previous state.
5. Switch state is stored in `$DSH_HOME/skill-compass.json` and applies to all sessions and subagents.

### Verified languages

| Language | Verified behavior |
|---|---|
| Simplified Chinese | Built-in interface copy; English/other-language skill content translated automatically; bundle and individual switches, search, and expansion |
| Japanese | Interface, bundle titles, descriptions, and key points automatically translated and cached for the target language; cards expand normally |
| English | Built-in interface copy; Chinese-origin skill content translated to English on demand |

> Machine translation quality varies by provider, and proper nouns may be rewritten. Translations can be inspected in `skill-compass-cache.json`; remove an entry there to translate it again.

## Privacy and network

- Built-in Chinese/English interface copy is never sent to a translation service; skill text already in the target language is skipped.
- When skill content or interface copy needs translation, the first display sends that text through the DSH `translator` service or a direct anonymous request to the public **Microsoft Bing / Google Translate** endpoints. No cookies, credentials, or DSH session content are sent.
- Translations are cached locally and are not used for analytics or tracking.
- The plugin does not call paid model routes and does not modify skill files on disk.

## Automatic grouping rules

| Source characteristic | Bundle |
|---|---|
| Same frontmatter `metadata.author` | `<Author> collection`, with `version` in the subtitle |
| Single skill with no author in a user skill directory | Standalone skill |
| `provider` is a plugin provider other than `filesystem/runtime/dsh-*` | Plugin skill bundle |
| `source=bundled/runtime` or `provider=dsh-*` | DSH built-in & system |
| Custom or project skill directories | Custom collection / project skills |

Grouping and topic classification are derived dynamically from skill source, frontmatter, and content. There are no built-in names or manual categories for particular skill packs.

## File structure

| File | Purpose |
|---|---|
| `index.js` | Host plugin: skill filtering, dynamic grouping, localization, translation cache, HTTP API |
| `catalog-engine.js` | Automatic summaries, frontmatter reader, source grouping, topic classification |
| `translation.js` | Batch translation, placeholder protection, Microsoft/Google anonymous endpoints, cache |
| `runtime-compat.js` | Node 16+ compatibility: timeout/abort signal composition and HTTP(S) JSON fallback without global fetch |
| `ui-i18n.js` | Built-in Chinese/English interface copy and language helpers |
| `client.js` | Browser React panel (does not use private Harness Client modules) |

## Development and testing

```bash
# Syntax checks with the Node/Electron runtime bundled with DSH
node --check index.js
node --check client.js

# Local mock-host regression (does not require a live DSH)
# Covers automatic grouping, summaries, Japanese/Chinese auto-translation,
# UI placeholders, individual/bundle switches, and registry filtering.
```

This release was verified by mock-host regression and in the real DSH 0.3.0-rc.4 interface.

## Known boundaries

- Disabling a skill does not retract skill text that was already loaded into the current conversation context.
- Machine translation does not guarantee perfect terminology or word order; configure the DSH translation service for better results.
- Not every interface language has hand-written copy; other languages rely on automatic translation. If translation is unavailable, original text is kept and a notice is shown.
- Disabling this plugin makes all skills available again; the plugin never deletes or rewrites skill files.

## License

[MIT](LICENSE).
