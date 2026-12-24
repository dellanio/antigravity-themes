<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Community Theme Registry for Antigravity App">
  </picture>
</a>

# Antigravity Themes

**Official community theme registry for Antigravity App** — pure declarative packs with Light & Dark palettes, animated SVG wallpapers, and zero-JS interactive Composer Sprites.

**English** · [简体中文](README.zh-CN.md)

[Theme Showcase](https://yuzhiqiang1993.github.io/antigravity-themes/) · [How to Use](#install) · [Dev Evolution](#dev-evolution) · [Gallery](#theme-gallery) · [Contribute](#contribute) · [Creators](#creators) · [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/README.en.md)

</div>

https://github.com/user-attachments/assets/adf1aef3-bc00-415b-bb73-827fc4805a6a

<p align="center">
  <sub>▲ 2-minute narrated tour featuring <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution</b></a>: day/night desk wipe, PM &amp; QA hecklers, and 3-stage hairline evolution</sub>
</p>

## What is this?

- **Pure native packs, zero scripts**: Standard Antigravity plugin archives (`.agtheme`) containing Light & Dark UI colors, 18 Prism syntax tokens, and animated SVG wallpapers—validated by CI for WCAG AA contrast and SVG safety.
- **Interactive Composer Sprites (zero JS)**: Pair with [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/README.en.md) to bring interactive sprites (creatures or humanoids) above your prompt bar that react live to thinking, tools, subagents, and errors.
- **Open creator ecosystem**: No frontend code needed. Let an AI agent package and open a PR via [AGENTS.md](AGENTS.md)—CI posts a contrast preview card, publishes on merge, and ranks you on the creator wall.

<a name="install-a-theme"></a>

## Install

Ready in 30 seconds:

### 1. With Antigravity Studio (recommended, unlocks Composer Sprites)

1. Open [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/README.en.md) → **Customize → Themes → Discover**, pick a theme, and click **Install** (or **Preview & Tune** to remix and export `.agtheme`).
2. Click **Apply Now** under **Installed**, then turn on **Composer HUD** to activate bundled interactive sprites.

### 2. Let an AI agent install it

Send this to Antigravity (or any coding agent with local file access); it follows [AGENTS.md](AGENTS.md) to verify SHA-256 and install:

```text
Read AGENTS.md in https://github.com/yuzhiqiang1993/antigravity-themes and install Dev Evolution (or recommend a dark theme first).
```

<details>
<summary>3. Manual install (<code>.agtheme</code>)</summary>

1. Download a `.agtheme` from the [gallery](#theme-gallery) or [Theme Showcase](https://yuzhiqiang1993.github.io/antigravity-themes/) and verify its `sha256` against [registry.json](registry.json) (e.g. `shasum -a 256 dev-evolution-*.agtheme`). Stop on mismatch.
2. Extract the ZIP to `~/.gemini/config/plugins/<id>/` (`<id>` is the filename without `.agtheme`, with `plugin.json` directly inside).
3. Select it in Antigravity App under **Settings → Appearance → Preset**.

</details>

<a name="dev-evolution"></a>

## Featured: Dev Evolution (`dev-evolution`)

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.svg" width="100%" alt="Dev Evolution Light Mode Desk"/>
      </a><br/>
      <sub><b>☀️ Light Mode</b> — Crisp paper desk while PM waves a PRD asking for “colorful black”</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.svg" width="100%" alt="Dev Evolution Dark Mode Late-Night Desk"/>
      </a><br/>
      <sub><b>🌙 Dark Mode</b> — Deep slate + warm desk lamp while QA hunts for P0 bugs</sub>
    </td>
  </tr>
</table>

- **3-stage context evolution**: `0–39%` **Junior** (full hair + bubble tea) → `40–69%` **Mid** (3 strands + iced coffee + 1:1 subagent squad) → `70%+` **Senior** (plaid shirt + thermos + **wig pops off on error**: *“…Freeze, catch my wig”*).
- **Explore**: [Try Dev Evolution live →](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [View source](themes/yuzhiqiang1993/dev-evolution) · [Composer Sprite Spec](docs/COMPOSER_PET_SPEC.en.md)

<details>
<summary>See real Antigravity App recordings (Octo’s on Break · Live states &amp; 1:1 subagent squad)</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Pixel octopus reacting live to thinking, tools, and streaming"/><br/>
      <sub><b>Reacts live to every coding turn</b> — thinking, idea spark, tool calls, and turbo streaming</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Mini pixel octopus squad following active subagents"/><br/>
      <sub><b>1:1 subagent squad</b> — spawns mini companions whenever subagents launch (zero JS, pure JSON + sprite)</sub>
    </td>
  </tr>
</table>
</details>

## Theme gallery

<!-- AUTO:GALLERY_EN:START -->
Featuring 6 of **18** dual-mode themes · **[Browse, filter & live-preview all 18 themes →](https://yuzhiqiang1993.github.io/antigravity-themes/)**

<table>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/antigravity-studio"><img src="themes/yuzhiqiang1993/antigravity-studio/assets/home-light.svg" width="420" alt="Octo’s on Break"/></a><br/><strong><a href="themes/yuzhiqiang1993/antigravity-studio">Octo’s on Break</a></strong> · Light & Dark · Sprite<br/>I went to check on the build and ended up watching Octo swim three laps.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/antigravity-studio">Live preview</a> · <a href="dist/antigravity-studio-4a215d63.agtheme">Download v1.2.6</a> · <a href="https://github.com/yuzhiqiang1993">@yuzhiqiang1993</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/neon-night-city"><img src="themes/msynannan/neon-night-city/assets/home-light.svg" width="420" alt="Neon Night City"/></a><br/><strong><a href="themes/msynannan/neon-night-city">Neon Night City</a></strong> · Light & Dark · Sprite<br/>Neon rainy rooftops and lunar cliffs with a 3-stage pixel crew: dual-gunner, monowire netrunner, and cyber sprinter.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/neon-night-city">Live preview</a> · <a href="dist/neon-night-city-8b53c14a.agtheme">Download v1.0.0</a> · <a href="https://github.com/msynannan">@msynannan</a></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#kkenny0/kami-theme"><img src="themes/kkenny0/kami-theme/assets/paper-light.svg" width="420" alt="Kami"/></a><br/><strong><a href="themes/kkenny0/kami-theme">Kami</a></strong> · Light & Dark<br/>Warm paper and charcoal palettes with a bilingual quotation, a vermilion seal and subtle paper grain on the home screen.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#kkenny0/kami-theme">Live preview</a> · <a href="dist/kami-theme-f1469184.agtheme">Download v1.2.0</a> · <a href="https://github.com/kkenny0">@kkenny0</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/forest-calico"><img src="themes/msynannan/forest-calico/assets/home-light.svg" width="420" alt="Forest Calico"/></a><br/><strong><a href="themes/msynannan/forest-calico">Forest Calico</a></strong> · Light & Dark · Sprite<br/>Morning sun and moonlight drift across a mossy bridge with a 3-stage pixel calico—evolving from a sprout-topped kitten to a chubby belly-rolling cat and a cloaked lantern elder who leads kitten subagents and resets after compacting.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#msynannan/forest-calico">Live preview</a> · <a href="dist/forest-calico-c9be0801.agtheme">Download v1.1.1</a> · <a href="https://github.com/msynannan">@msynannan</a></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#lyh4123/dragon-palace-azure"><img src="themes/lyh4123/dragon-palace-azure/assets/home-light.jpg" width="420" alt="Dragon Palace Azure"/></a><br/><strong><a href="themes/lyh4123/dragon-palace-azure">Dragon Palace Azure</a></strong> · Light & Dark · Sprite<br/>Sunlit jade eaves and moonlit abyss frame a serene undersea dragon palace while a chubby chibi azure dragon evolves through three stages—from hatchling to royal dragon lord—as your conversation grows.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#lyh4123/dragon-palace-azure">Live preview</a> · <a href="dist/dragon-palace-azure-629003d8.agtheme">Download v1.1.0</a> · <a href="https://github.com/lyh4123">@lyh4123</a></td>
    <td width="50%" valign="top"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.svg" width="420" alt="Dev Evolution"/></a><br/><strong><a href="themes/yuzhiqiang1993/dev-evolution">Dev Evolution</a></strong> · Light & Dark · Sprite<br/>Day &amp; night coding desk with PM and QA hovering behind. Grind from rookie to veteran: hairline gone, skills maxed.<br/><a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">Live preview</a> · <a href="dist/dev-evolution-972f8faf.agtheme">Download v1.0.7</a> · <a href="https://github.com/yuzhiqiang1993">@yuzhiqiang1993</a></td>
  </tr>
</table>

<p align="center"><a href="https://yuzhiqiang1993.github.io/antigravity-themes/"><strong>Explore 12 more themes on the interactive Theme Showcase →</strong></a></p>
<!-- AUTO:GALLERY_EN:END -->

<a name="share-a-theme"></a>

## Contribute

**Open a Pull Request first**—CI runs safety and WCAG contrast checks, posts a side-by-side preview card, and auto-publishes on merge.

- **Let an AI agent handle it (recommended)**: Send this to Antigravity / Claude Code / Codex / Cursor (works from scratch or with an exported `.agtheme`):
  ```text
  Read AGENTS.md in https://github.com/yuzhiqiang1993/antigravity-themes, put this theme (or my exported .agtheme) under themes/<my-github-handle>/<theme-slug>/, make sure `node scripts/build-registry.mjs --check` passes, then fork and open a PR.
  ```
- **Manual PR**: Place both Light and Dark variants under `themes/<github-handle>/<theme-slug>/`, preview with `node scripts/preview-local.mjs`, validate with `node scripts/build-registry.mjs --check`, and open a PR (see [CONTRIBUTING.en.md](CONTRIBUTING.en.md)).
- **Remove your own theme**: Original authors can delete `themes/<github-handle>/<theme-slug>/` via a PR with a **Removal Reason** (CI verifies authorship and the maintainer reviews before merge; see [Removing a Theme](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)).

<details>
<summary>Fallback: Issue submission (only if you cannot use Git or an AI agent)</summary>

Issue submissions skip automated CI checks and preview cards. Only if you cannot open a PR, use the [fallback issue form](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) to upload an exported `.agtheme` (rename to `.agtheme.zip`) or link a public repo.

</details>

## Popular themes

<!-- AUTO:HOT_EN:START -->
| # | Theme | Installs | Likes |
| :---: | :--- | ---: | ---: |
| 1 | [Octo’s on Break](dist/antigravity-studio-4a215d63.agtheme) | 20 | 4 |
| 2 | [Forest Calico](dist/forest-calico-c9be0801.agtheme) | 13 | 6 |
| 3 | [Dev Evolution](dist/dev-evolution-972f8faf.agtheme) | 6 | 2 |
| 4 | [Shiba on Duty](dist/shiba-on-duty-24370ed5.agtheme) | 4 | 2 |
| 5 | [Sakura Washi](dist/sakura-washi-ca7795f4.agtheme) | 7 | 0 |
<!-- AUTO:HOT_EN:END -->

## Creators

<!-- AUTO:CREATORS_EN:START -->
<table>
  <tr>
    <td align="center" width="150"><a href="https://github.com/msynannan"><img src="https://avatars.githubusercontent.com/msynannan?s=128" width="58" height="58" alt="@msynannan"/><br/><sub><b>@msynannan</b></sub></a><br/><sub>🥇 #1 · 351 pts</sub></td>
    <td align="center" width="150"><a href="https://github.com/lyh4123"><img src="https://avatars.githubusercontent.com/lyh4123?s=128" width="58" height="58" alt="@lyh4123"/><br/><sub><b>@lyh4123</b></sub></a><br/><sub>🥈 #2 · 169 pts</sub></td>
    <td align="center" width="150"><a href="https://github.com/dellanio"><img src="https://avatars.githubusercontent.com/dellanio?s=128" width="58" height="58" alt="@dellanio"/><br/><sub><b>@dellanio</b></sub></a><br/><sub>🥉 #3 · 129 pts</sub></td>
    <td align="center" width="150"><a href="https://github.com/kkenny0"><img src="https://avatars.githubusercontent.com/kkenny0?s=128" width="58" height="58" alt="@kkenny0"/><br/><sub><b>@kkenny0</b></sub></a><br/><sub>#4 · 127 pts</sub></td>
  </tr>
</table>

| Rank | Creator | Themes | Installs | Likes | Score | Highlights |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | [@msynannan](https://github.com/msynannan) | 2 | 13 | 6 | 351 | `forest-calico`, `neon-night-city` |
| 2 | [@lyh4123](https://github.com/lyh4123) | 1 | 3 | 2 | 169 | `dragon-palace-azure` |
| 3 | [@dellanio](https://github.com/dellanio) | 1 | 4 | 0 | 129 | `spacetime` |
| 4 | [@kkenny0](https://github.com/kkenny0) | 1 | 2 | 0 | 127 | `kami-theme` |

### Maintainers

<table><tr>
  <td align="center" width="150"><a href="https://github.com/yuzhiqiang1993"><img src="https://avatars.githubusercontent.com/yuzhiqiang1993?s=128" width="58" height="58" alt="@yuzhiqiang1993"/><br/><sub><b>@yuzhiqiang1993</b></sub></a><br/><sub>13 themes</sub></td>
</tr></table>
<!-- AUTO:CREATORS_EN:END -->

## Companion App: Antigravity Studio

Local desktop companion by the same author **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/README.en.md)** (zero telemetry, macOS / Windows / Linux):

- **Theme workshop & Composer HUD**: One-click installs/updates, visual palette/wallpaper editing, and live interactive Composer Sprites above your prompt bar.
- **Multi-account pool & BYOK proxy**: Auto-connects App / IDE / CLI / VS Code, rotates accounts on rate limits, and routes 30+ custom/local model presets.
- **Subagent routing & local analytics**: Route subagents to lighter models, browse cross-client history, track local token spend, and sync encrypted configs.

[Download latest release](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [User Guide](https://yuzhiqiang1993.github.io/antigravity-studio/)

## Content Policy & Takedown

- **Free & open source**: Both **Antigravity Themes** and **Antigravity Studio** are free and open source; community themes are shared at no cost by their respective creators and do not imply endorsement or licensing from third-party IP holders.
- **Original work & third-party IP responsibility**: Original artwork is encouraged. This registry neither encourages nor endorses unauthorized use of third-party intellectual property. Contributors are solely responsible for the legality of their submissions: if a theme references third-party IP elements, the contributor must obtain appropriate permission (or comply with the rights holder's licensing terms) and clearly present it as an unofficial tribute without implying official affiliation. Directly redistributing official artwork, screenshots, ripped game assets, or official logos/trademarks, as well as NSFW content, ads, or scripts, is strictly prohibited. Community themes involving third-party IP will never be bundled into any paid offering or default pre-install.
- **Notice & Takedown**: If you are a rights holder and believe a theme infringes your rights, open a [Takedown Request](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml) with the theme UID/path and ownership details. Verified requests are removed promptly along with `dist/` packages and CDN caches.
- **Author self-removal (PR workflow)**: Theme authors can remove their own themes at any time by opening a PR that deletes `themes/<github-handle>/<theme-slug>/` and states a **Removal Reason**; CI verifies GitHub authorship against the namespace and `plugin.json` `author.url`, and a maintainer confirms before merging (see [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow)).

## License

[![MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red?style=flat-square)](LICENSE)

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) — excludes Anthropic, PBC and its affiliates (see Section 2).
