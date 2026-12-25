# 上架检查表 · Publishing dsh-skill-compass

本包已按社区插件市场要求整理并发布到 `suoxin0809-hub/dsh-skill-compass`。

## 1. 创建公开仓库

仓库名：`dsh-skill-compass`（公开仓库：https://github.com/suoxin0809-hub/dsh-skill-compass ）。

将本目录作为仓库根目录推到 `main`，并确认：

- [x] 仓库公开（创建于 2026-12-25）。
- [x] Topics 包含 `dsh-plugin`。
- [x] 根目录 `package.json` 保留 `dsh.bundle.patch` 与 `dsh.client`。
- [x] 不再改动 `name: dsh-skill-compass`（避免与已有 `dsh-skill-switchboard` 冲突）。

```bash
git init -b main
git add .
git commit -m "release: dsh-skill-compass 1.0.0"
git remote add origin https://github.com/suoxin0809-hub/dsh-skill-compass.git
git push -u origin main
```

## 2. 提交到精选列表

市场不是直接在这个插件仓库里上架；它从
[awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 收录。

1. Fork `awesome-dsh-plugin/awesome-dsh-plugin`。
2. 使用已填好的 [awesome-dsh-plugin-entry.yml](awesome-dsh-plugin-entry.yml)。
3. 以 `data/plugins/suoxin0809-hub__dsh-skill-compass.yml` 为文件名添加到 fork。
4. 发起 Pull Request；合并后通常一天内在 dshmarket 中出现。

替代方式：在 GitHub 网页上新建文件同名路径并粘贴内容，然后直接创建 PR。

## 3. 可选：发布 npm 包与 GitHub Release

```bash
npm publish --access public
git tag v1.0.0
git push origin v1.0.0
```

在 GitHub Release 附上本仓库的 `dist/dsh-skill-compass-1.0.0.tgz` 与
`dist/dsh-skill-compass-1.0.0.tgz.sha256`，并在 `awesome-dsh-plugin-entry.yml`
增加：

```yaml
tarball: https://github.com/suoxin0809-hub/dsh-skill-compass/releases/download/v1.0.0/dsh-skill-compass-1.0.0.tgz
```

本插件无第三方依赖、无构建步骤：即使不上 npm，市场也能从 GitHub 源码直接安装。
