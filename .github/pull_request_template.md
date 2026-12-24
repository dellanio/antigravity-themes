## 主题信息 / Theme Info

- **主题目录路径 (Theme Path)**: `themes/<your-github-handle>/<theme-slug>/`
- **创作者 GitHub (Author GitHub)**: `@your-handle`（用于创作者贡献墙头像与主页链接）
- **模式 (Mode)**: `[x] Light & Dark（必须同时提供浅色和暗色双模式）`
- **壁纸槽位 (Wallpapers)**: `[ ] Home` / `[ ] Chat` / `[ ] ChatColumn` / `[ ] None`
- **创作方式 (Created With)**: `[ ] 手写` / `[ ] Studio 主题工坊` / `[ ] AI 协作`

## 预览截图 / Preview Screenshots

请贴上在 Antigravity App 或 Antigravity Studio 主题工坊里的预览截图（可拖入图片）：

## 自检清单 / Checklist

- [ ] 目录位于本人命名空间 `themes/<your-github-handle>/<theme-slug>/`，未改动他人主题、`scripts/`、`dist/`、`registry.json` 或 `README.md`
- [ ] 同时提供 `light` 和 `dark` 双模式变体
- [ ] `plugin.json` 已填合法 SemVer 版本号（更新已有主题需调高版本）与本人的 `author.url`（GitHub 主页地址）
- [ ] `label` 未与 Antigravity 内置预设重名，正文/按钮对比度 `>= 4.5:1`，注释对比度 `>= 3.0:1`
- [ ] 确认全部素材权属合法（原创，或若涉及第三方 IP 元素已自行取得相应许可并明确体现非官方致敬性质，未搬运官方原画/解包素材或冒充官方授权/商标）；SVG 不包含 `<script>`、`on*=` 或外链资源
- [ ] 已本地运行 `node scripts/build-registry.mjs --check` 且全部通过

---

## 删除已有主题（仅删主题时填写）/ Theme Removal (Only When Removing a Theme)

<!-- 仅在通过 PR 删除本人已上架主题时填写以下两项；新增/更新主题可忽略此区块。 -->
<!-- Fill in ONLY when deleting your own published theme; ignore for new themes or updates. -->

- [ ] 我确认当前发起 PR 的 GitHub 账号与目标目录 `themes/<your-github-handle>/` 及原 `plugin.json` 中 `author.url` 一致（确为原作者本人）
- [ ] 已完整删除整个主题目录 `themes/<your-github-handle>/<theme-slug>/`（未残留部分文件，也未手动修改 `dist/`、`registry.json` 或 `README*.md`）
- **删除原因 (Removal Reason)**: <!-- 请写明删除原因，例如：不再维护、迁移至新主题、自愿撤回等 / State why you are removing this theme (required by CI). -->
