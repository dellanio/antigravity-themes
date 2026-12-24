<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Antigravity App 社区主题库">
  </picture>
</a>

# Antigravity Themes

**Antigravity App 官方社区主题库** — 纯声明式主题包，一键换上日夜双色配色、动态 SVG 壁纸与零 JS 输入框互动精灵。

[English](README.md) · **简体中文**

[在线主题广场](https://yuzhiqiang1993.github.io/antigravity-themes/) · [怎么用](#安装) · [码农进化论](#码农进化论) · [主题画廊](#主题画廊) · [投稿](#投稿) · [创作者](#创作者) · [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio)

</div>

https://github.com/user-attachments/assets/bcd7dd99-fa3d-4079-85f9-09326bc74687

<p align="center">
  <sub>▲ 约 2 分钟中文语音讲解：看懂仓库作用，并以 <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>「码农进化论」</b></a> 演示日夜工位、PM/QA 围观吐槽与三阶发量进化</sub>
</p>

## 这是什么？

- **纯主题包，开箱即用**：原生兼容 Antigravity 插件格式（`.agtheme`），零脚本无侵入；一套包同时更新日夜双色界面、18 项代码语法高亮与动态 SVG 壁纸。
- **护眼，也更好玩**：CI 强校验 WCAG AA 对比度与 SVG 安全红线；搭配 [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio) 开启 **Composer HUD** 后，输入框上沿的互动精灵会随思考、工具调用、子代理与报错实时演戏。
- **开源共创生态**：不用写前端代码，按 [AGENTS.md](AGENTS.md) 让 AI 协助打包提 PR，CI 自动生成对比度预览卡，合入即全网发版并登上创作者榜。

<a name="安装主题"></a>

## 安装

不用折腾环境，30 秒就能用上：

### 方式一：Antigravity Studio 一键装（推荐，解锁互动精灵）

1. 在 [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio) 打开 **应用定制 → 外观主题 → 主题广场**，选好主题点 **安装**（也可点 **预览编辑** 改配色/壁纸并导出 `.agtheme`）。
2. 到 **已安装** 点 **立即应用**；开启 **Composer HUD** 即可在输入框上沿激活互动精灵。

### 方式二：让 AI 助手一句话装好

直接发给 Antigravity（或任何可读写本地文件的编码助手），它会按 [AGENTS.md](AGENTS.md) 自动校验 SHA-256 并安装：

```text
读一下 https://github.com/yuzhiqiang1993/antigravity-themes 的 AGENTS.md，帮我安装「码农进化论」（或推荐一套暗色主题）。
```

<details>
<summary>方式三：手动下载 <code>.agtheme</code> 解压安装</summary>

1. 从下方[主题画廊](#主题画廊)或[在线主题广场](https://yuzhiqiang1993.github.io/antigravity-themes/)下载 `.agtheme`，对照 [registry.json](registry.json) 核对 `sha256`（如 `shasum -a 256 dev-evolution-*.agtheme`），不一致就停。
2. 当作 ZIP 解压到 `~/.gemini/config/plugins/<id>/`（`<id>` 为去掉 `.agtheme` 的文件名，使 `plugin.json` 直接位于该目录下）。
3. 在 Antigravity App 的 **设置 → 外观 → 预设** 选中即可。

</details>

<a name="码农进化论"></a>

## 招牌示例：码农进化论 (`dev-evolution`)

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.svg" width="100%" alt="码农进化论白天写码工位"/>
      </a><br/>
      <sub><b>☀️ 白天模式</b> — 云白清爽工位，PM 举着 PRD 催改「五彩斑斓的黑」</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.svg" width="100%" alt="码农进化论深夜加班工位"/>
      </a><br/>
      <sub><b>🌙 深夜模式</b> — 深墨护眼 + 暖黄台灯光束，QA 拿着放大镜随时抓 P0</sub>
    </td>
  </tr>
</table>

- **三阶上下文进化**：`0–39%` **新人**（浓密黑发 + 珍珠奶茶）→ `40–69%` **骨干**（三根毛 + 冰美式 + 1:1 子代理小队）→ `70%+` **老炮**（格子衫 + 保温杯 + **报错假发弹飞**：“……别动，我扶下假发”）。
- **直达体验**：[在线实时试玩码农进化论 →](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [查看源码](themes/yuzhiqiang1993/dev-evolution) · [零 JS 互动精灵开发规范](docs/COMPOSER_PET_SPEC.md)

<details>
<summary>查看真实 Antigravity App 宿主实录（小章爱划水 · 状态联动 &amp; 1:1 子代理小队）</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="像素小章鱼随思考、调工具与输出速率实时切换状态"/><br/>
      <sub><b>跟着对话节奏实时演戏</b> — 思考发呆、想通开干、调工具、飙速输出</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="派发子代理时 1:1 冒出迷你像素小章鱼排队巡逻"/><br/>
      <sub><b>子代理 1:1 组队跟游</b> — 零 JS，一张精灵图 + 几行 JSON 即可接入</sub>
    </td>
  </tr>
</table>
</details>

## 主题画廊

<!-- AUTO:GALLERY_ZH:START -->
精选展示 6 / 共 **18** 套双模式主题 · **[打开在线主题广场，筛选并实时预览全部 18 套 →](https://yuzhiqiang1993.github.io/antigravity-themes/)**

<table>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/antigravity-studio"><img src="themes/yuzhiqiang1993/antigravity-studio/assets/home-light.svg" width="420" alt="小章爱划水"/></a><br/><strong><a href="themes/yuzhiqiang1993/antigravity-studio">小章爱划水</a></strong> · 日夜双模式 · 互动精灵<br/>本来想看看代码写完没，结果盯着输入框上那只章鱼游了三个来回。<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/antigravity-studio">实时预览</a> · <a href="dist/antigravity-studio-4a215d63.agtheme">下载 v1.2.6</a> · <a href="https://github.com/yuzhiqiang1993">@yuzhiqiang1993</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/neon-night-city"><img src="themes/msynannan/neon-night-city/assets/home-light.svg" width="420" alt="霓虹夜城"/></a><br/><strong><a href="themes/msynannan/neon-night-city">霓虹夜城</a></strong> · 日夜双模式 · 互动精灵<br/>霓虹雨夜天台与白昼月面悬崖，配三阶赛博像素小队：双枪炮手、单分子线黑客与残影冲刺接力登场。<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/neon-night-city">实时预览</a> · <a href="dist/neon-night-city-8b53c14a.agtheme">下载 v1.0.0</a> · <a href="https://github.com/msynannan">@msynannan</a></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#kkenny0/kami-theme"><img src="themes/kkenny0/kami-theme/assets/paper-light.svg" width="420" alt="Kami · 紙与墨"/></a><br/><strong><a href="themes/kkenny0/kami-theme">Kami · 紙与墨</a></strong> · 日夜双模式<br/>浅色以暖纸为底，深色以炭灰为底。首页配有双语引文、朱砂印章和渐隐纸纹。<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#kkenny0/kami-theme">实时预览</a> · <a href="dist/kami-theme-f1469184.agtheme">下载 v1.2.0</a> · <a href="https://github.com/kkenny0">@kkenny0</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/forest-calico"><img src="themes/msynannan/forest-calico/assets/home-light.svg" width="420" alt="幽林三花"/></a><br/><strong><a href="themes/msynannan/forest-calico">幽林三花</a></strong> · 日夜双模式 · 互动精灵<br/>晨光与月色掠过青苔小桥，配三阶养成像素三花猫：随上下文从顶嫩芽的小奶猫长成翻肚皮大肥猫，再到披青苔斗篷的提灯大猫带小猫巡游，压缩上下文即可回春。<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/forest-calico">实时预览</a> · <a href="dist/forest-calico-c9be0801.agtheme">下载 v1.1.1</a> · <a href="https://github.com/msynannan">@msynannan</a></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#lyh4123/dragon-palace-azure"><img src="themes/lyh4123/dragon-palace-azure/assets/home-light.jpg" width="420" alt="龙宫小青龙"/></a><br/><strong><a href="themes/lyh4123/dragon-palace-azure">龙宫小青龙</a></strong> · 日夜双模式 · 互动精灵<br/>晨光碧瓦与月夜深澜映照海底龙宫，一只 Q 版小青龙随对话成长三阶段（幼鳞小龙 → 碧渊青龙 → 金角龙王），抱珠打盹、腾云踏浪、举爪等你确认。<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#lyh4123/dragon-palace-azure">实时预览</a> · <a href="dist/dragon-palace-azure-629003d8.agtheme">下载 v1.1.0</a> · <a href="https://github.com/lyh4123">@lyh4123</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.svg" width="420" alt="码农进化论"/></a><br/><strong><a href="themes/yuzhiqiang1993/dev-evolution">码农进化论</a></strong> · 日夜双模式 · 互动精灵<br/>日夜双色写码工位，背后 PM 和 QA 轮流施压。从新人一路熬成老炮，发量见底，实力拉满。<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">实时预览</a> · <a href="dist/dev-evolution-972f8faf.agtheme">下载 v1.0.7</a> · <a href="https://github.com/yuzhiqiang1993">@yuzhiqiang1993</a></td>
  </tr>
</table>

<p align="center"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/"><strong>查看其余 12 套主题 · 前往在线主题广场搜索、筛选与实时预览 →</strong></a></p>
<!-- AUTO:GALLERY_ZH:END -->

<a name="分享你的主题"></a>

## 投稿

**优先提 Pull Request**——CI 自动完成安全扫描、对比度校验并生成双模式预览卡片，合并后自动上架并计入创作者榜。

- **让 AI 助手代劳（最推荐）**：把下面这句发给 Antigravity / Claude Code / Codex / Cursor（从零设计或提交 Studio 导出的 `.agtheme` 均可）：
  ```text
  读一下 https://github.com/yuzhiqiang1993/antigravity-themes 的 AGENTS.md，帮我把这套主题（或这个 .agtheme 文件）按规范整理到 themes/<我的GitHub用户名>/<主题名>/，跑通 node scripts/build-registry.mjs --check 后直接 Fork 并提 PR。
  ```
- **手动提 PR**：放到 `themes/<github-handle>/<theme-slug>/`（须含日夜双模式，仅改动自己目录），本地运行 `node scripts/preview-local.mjs` 预览并跑通 `node scripts/build-registry.mjs --check` 后提交（完整说明见 [CONTRIBUTING.md](CONTRIBUTING.md)）。
- **删除本人主题**：原作者可提 PR 完整删除本人目录下的 `themes/<github-handle>/<theme-slug>/` 并写明删除原因，经作者身份核验与维护者人工复核后下架（详见 [删除已有主题](CONTRIBUTING.md#删除已有主题pr-通道)）。

<details>
<summary>无法使用 Git / AI 助手时的兜底方式（提 Issue，不推荐）</summary>

Issue 投稿不触发自动校验与预览卡，且后续升级版本较麻烦。仅当无法走 PR 时，可通过 [Issue 兜底表单](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) 上传 `.agtheme`（改为 `.agtheme.zip`）或贴出公开仓库链接。

</details>

<a name="ai-助手使用与贡献指南"></a>

## 热门主题

<!-- AUTO:HOT_ZH:START -->
| # | 主题 | 安装 | 点赞 |
| :---: | :--- | ---: | ---: |
| 1 | [小章爱划水](dist/antigravity-studio-4a215d63.agtheme) | 20 | 4 |
| 2 | [幽林三花](dist/forest-calico-c9be0801.agtheme) | 13 | 6 |
| 3 | [码农进化论](dist/dev-evolution-972f8faf.agtheme) | 6 | 2 |
| 4 | [柴犬值班](dist/shiba-on-duty-24370ed5.agtheme) | 4 | 2 |
| 5 | [樱雪和纸](dist/sakura-washi-ca7795f4.agtheme) | 7 | 0 |
<!-- AUTO:HOT_ZH:END -->

<a name="创作者贡献墙与排行榜"></a>

## 创作者

<!-- AUTO:CREATORS_ZH:START -->
<table>
  <tr>
    <td align="center" width="150"><a href="https://github.com/msynannan"><img src="https://avatars.githubusercontent.com/msynannan?s=128" width="58" height="58" alt="@msynannan"/><br/><sub><b>@msynannan</b></sub></a><br/><sub>🥇 #1 · 351 分</sub></td>
    <td align="center" width="150"><a href="https://github.com/lyh4123"><img src="https://avatars.githubusercontent.com/lyh4123?s=128" width="58" height="58" alt="@lyh4123"/><br/><sub><b>@lyh4123</b></sub></a><br/><sub>🥈 #2 · 169 分</sub></td>
    <td align="center" width="150"><a href="https://github.com/dellanio"><img src="https://avatars.githubusercontent.com/dellanio?s=128" width="58" height="58" alt="@dellanio"/><br/><sub><b>@dellanio</b></sub></a><br/><sub>🥉 #3 · 129 分</sub></td>
    <td align="center" width="150"><a href="https://github.com/kkenny0"><img src="https://avatars.githubusercontent.com/kkenny0?s=128" width="58" height="58" alt="@kkenny0"/><br/><sub><b>@kkenny0</b></sub></a><br/><sub>#4 · 127 分</sub></td>
  </tr>
</table>

| 排名 | 创作者 | 主题 | 安装 | 点赞 | 积分 | 代表作 |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | [@msynannan](https://github.com/msynannan) | 2 | 13 | 6 | 351 | `forest-calico`, `neon-night-city` |
| 2 | [@lyh4123](https://github.com/lyh4123) | 1 | 3 | 2 | 169 | `dragon-palace-azure` |
| 3 | [@dellanio](https://github.com/dellanio) | 1 | 4 | 0 | 129 | `spacetime` |
| 4 | [@kkenny0](https://github.com/kkenny0) | 1 | 2 | 0 | 127 | `kami-theme` |

### 维护者

<table><tr>
  <td align="center" width="150"><a href="https://github.com/yuzhiqiang1993"><img src="https://avatars.githubusercontent.com/yuzhiqiang1993?s=128" width="58" height="58" alt="@yuzhiqiang1993"/><br/><sub><b>@yuzhiqiang1993</b></sub></a><br/><sub>13 套主题</sub></td>
</tr></table>
<!-- AUTO:CREATORS_ZH:END -->

## 配套工具：Antigravity Studio

同作者维护的纯本地桌面端工具 **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio)**（无遥测，支持 macOS / Windows / Linux）：

- **主题工坊 & Composer HUD**：一键安装/更新本仓库主题、实时调色导出，并在输入框上沿跑起互动精灵与速率状态条。
- **多账号池 & BYOK 代理**：自动接入 App / IDE / CLI / VS Code，撞限流自动切号，支持自带 Key 接 30+ 模型预设。
- **子代理分流 & 本地统计**：按子代理角色分流省主力额度，跨端汇总会话记录、本地核算用量与加密同步。

[下载最新版本](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [在线使用指南](https://yuzhiqiang1993.github.io/antigravity-studio/)

## 内容政策与下架通道

- **完全免费开源**：**Antigravity Themes** 与配套的 **Antigravity Studio** 均完全免费开源；社区主题由各自创作者免费分享，不代表本项目或维护者获得任何第三方 IP 授权。
- **原创优先与第三方 IP 责任**：本仓库鼓励原创设计，**不鼓励亦不对任何第三方 IP 衍生内容提供官方背书**。创作者须自行确保投稿素材合法合规；若主题涉及第三方 IP 元素，创作者应自行取得相应许可（或确保符合权利方授权条款）并在描述中明确体现非官方致敬性质，不得冒充官方授权。**严格禁止**搬运官方原画/立绘/截图/游戏解包素材、擅用官方 Logo/商标、NSFW、广告引流或恶意脚本；涉及第三方 IP 的社区主题不会纳入任何付费产品或默认预装。
- **投诉即删（Notice & Takedown）**：若版权或商标权利人认为某主题侵犯合法权益，请提交 [版权申诉 / 下架申请](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml)，注明主题路径/`uid` 与权属说明；核实后第一时间下架并清理 `dist/` 归档与 CDN 缓存。
- **原作者删除主题（PR 通道）**：原作者可随时提 PR 完整删除 `themes/<github-handle>/<theme-slug>/` 并在 PR 描述写明**删除原因**；CI 会核对发起账号与目录命名空间及 `plugin.json` 的 `author.url` 是否一致，由维护者人工复核身份与原因后合入（详见 [CONTRIBUTING.md](CONTRIBUTING.md#删除已有主题pr-通道)）。

## License

[![MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red?style=flat-square)](LICENSE)

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) — 排除 Anthropic, PBC 及其关联方（见第 2 条）。
