#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { OFFICIAL_AUTHOR_KEYS } from './readme-renderer.mjs';

function readArgValue(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && idx + 1 < process.argv.length) return process.argv[idx + 1];
  const prefix = `${flag}=`;
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : '';
}

function parseSemVer(raw) {
  const clean = String(raw || '').trim().replace(/^v/i, '');
  const m = clean.match(/^(\d+)\.(\d+)(?:\.(\d+))?(?:-([0-9a-zA-Z.-]+))?$/);
  if (!m) return null;
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3] || 0),
    pre: m[4] || '',
    raw: clean,
  };
}

export function compareSemVer(aRaw, bRaw) {
  const a = parseSemVer(aRaw);
  const b = parseSemVer(bRaw);
  if (!a || !b) return 0;
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;
  if (a.pre === b.pre) return 0;
  if (!a.pre) return 1;
  if (!b.pre) return -1;
  return a.pre.localeCompare(b.pre);
}

function readGitFile(repoRoot, ref, relPath) {
  try {
    return execFileSync('git', ['show', `${ref}:${relPath}`], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return null;
  }
}

function stripJsoncComments(text) {
  return String(text || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1')
    .replace(/,\s*([}\]])/g, '$1');
}

function parseJsonSafe(raw) {
  try {
    return JSON.parse(stripJsoncComments(raw));
  } catch {
    return null;
  }
}

function extractGitHubHandle(url, fallback = '') {
  const cleanFallback = String(fallback || '').trim().replace(/^@/, '');
  if (/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(cleanFallback)) {
    return cleanFallback.toLowerCase();
  }
  const raw = String(url || '').trim();
  if (!raw) return '';
  const m = raw.match(/^https?:\/\/(?:www\.)?github\.com\/([a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?)(?:\/|$|\?|#)/i);
  return m ? m[1].toLowerCase() : '';
}

function listRemainingFiles(dirAbs) {
  if (!fs.existsSync(dirAbs)) return [];
  const results = [];
  const walk = (cur) => {
    for (const ent of fs.readdirSync(cur, { withFileTypes: true })) {
      const full = path.join(cur, ent.name);
      if (ent.isDirectory()) walk(full);
      else results.push(full);
    }
  };
  walk(dirAbs);
  return results;
}

const PLACEHOLDER_REASON_RE = /^(?:n\/a|na|none|null|tbd|todo|无|暂无|略|空|-+|\.+)$/i;

export function extractRemovalReason(prBody) {
  const withoutComments = String(prBody || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\r\n/g, '\n')
    .trim();
  if (!withoutComments) return '';

  const normalizeCandidate = (raw) => {
    const cleaned = String(raw || '')
      .replace(/^[-*>\s]+/gm, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned || PLACEHOLDER_REASON_RE.test(cleaned)) return '';
    // 至少包含 4 个有效字母/数字/汉字，避免纯标点或空白占位
    const meaningful = cleaned.replace(/[^\p{L}\p{N}]/gu, '');
    if (meaningful.length < 4) return '';
    return cleaned.length > 400 ? `${cleaned.slice(0, 400)}…` : cleaned;
  };

  // 1. 优先提取显式标注的「删除原因 / Removal Reason」字段（同行或下一行段落）
  const lines = withoutComments.split('\n');
  const labelRe = /^(?:[-*>\s]*)(?:\*{1,2})?(?:删除原因|下架原因|removal\s*reason|reason\s*for\s*(?:removal|deletion))(?:\s*\([^)]*\))?(?:\*{1,2})?\s*[:：]\s*(.*)$/i;
  let sawReasonLabel = false;
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(labelRe);
    if (!m) continue;
    sawReasonLabel = true;
    const inlineVal = normalizeCandidate(m[1]);
    if (inlineVal) return inlineVal;
    const buf = [];
    for (let j = i + 1; j < lines.length; j += 1) {
      const next = lines[j].trim();
      if (!next) {
        if (buf.length > 0) break;
        continue;
      }
      if (/^#{1,6}\s/.test(next) || /^[-*]\s*\[[ xX]\]/.test(next) || /^---+$/.test(next)) break;
      if (/^[-*]\s*\*\*/.test(next)) break;
      buf.push(next);
    }
    const blockVal = normalizeCandidate(buf.join(' '));
    if (blockVal) return blockVal;
  }

  // 2. 若已显式出现删除原因字段但内容无效，或包含默认 PR 模板骨架但未填写原因，拒绝把模板/标签套话误认为原因
  if (sawReasonLabel || /##\s*(?:主题信息|Theme Info|自检清单|Checklist|删除已有主题|Theme Removal)/i.test(withoutComments)) {
    return '';
  }

  // 3. 非模板自由正文（例如 `gh pr create --body "..."`）：剔除标题与复选框后提取实质说明
  const freeLines = lines
    .map((l) => l.trim())
    .filter((l) => l && !/^#{1,6}\s/.test(l) && !/^[-*]\s*\[[ xX]\]/.test(l) && !/^---+$/.test(l));
  return normalizeCandidate(freeLines.join(' '));
}

const AUTO_GENERATED_PREFIXES = ['dist/', 'i18n/'];
const AUTO_GENERATED_FILES = new Set(['registry.json', 'README.md', 'README.zh-CN.md']);
const INFRA_PREFIXES = ['scripts/', '.github/', 'site/'];

export function evaluatePrGuard({ actor, changedFiles, repoRoot, baseRef, prBody = '' }) {
  const actorClean = String(actor || '').trim();
  const actorLower = actorClean.toLowerCase();
  const files = changedFiles
    .map((f) => String(f || '').replace(/\\/g, '/').replace(/^\.\//, '').trim())
    .filter(Boolean);

  if (!actorLower) {
    return {
      ok: false,
      isMaintainer: false,
      actor: '',
      violations: ['Missing PR author (--actor)'],
      touchedThemes: [],
      removedThemes: [],
    };
  }

  const isMaintainer = OFFICIAL_AUTHOR_KEYS.has(actorLower);
  const touchedThemes = new Set();
  for (const f of files) {
    const parts = f.split('/');
    if (parts[0] === 'themes' && parts.length >= 4) {
      touchedThemes.add(`themes/${parts[1]}/${parts[2]}`);
    }
  }

  const violations = [];
  const removedThemes = [];
  const removalReason = extractRemovalReason(prBody);

  // 识别被删除的已有主题（用于作者身份核验、删除原因检查与审查卡片渲染）
  const inspectThemeRemovals = (themeDirs) => {
    if (!baseRef || !repoRoot) return;
    for (const themeDir of themeDirs) {
      const parts = themeDir.split('/');
      if (parts.length !== 3) continue;
      const dirAuthor = parts[1].toLowerCase();
      const slug = parts[2];
      const manifestRel = `${themeDir}/plugin.json`;
      const baseRaw = readGitFile(repoRoot, baseRef, manifestRel);
      if (!baseRaw) continue; // 新主题投稿
      const headManifestAbs = path.join(repoRoot, manifestRel);
      if (fs.existsSync(headManifestAbs)) continue; // 非删除

      const baseManifest = parseJsonSafe(baseRaw);
      const baseMetaRaw = readGitFile(repoRoot, baseRef, `${themeDir}/meta.json`);
      const baseMeta = baseMetaRaw ? parseJsonSafe(baseMetaRaw) : null;
      const baseAuthorGithub = extractGitHubHandle(
        baseManifest?.author?.url || baseMeta?.author_url,
        baseManifest?.author?.github || baseMeta?.author_github,
      );
      const remaining = listRemainingFiles(path.join(repoRoot, themeDir));
      if (!isMaintainer && remaining.length > 0) {
        violations.push(
          `\`${themeDir}/\`：删除主题须完整删除整个目录（当前仍残留 ${remaining.length} 个文件）/ Remove the entire \`${themeDir}/\` directory instead of leaving partial files.`,
        );
      }

      const authorMatched =
        dirAuthor === actorLower && (!baseAuthorGithub || baseAuthorGithub === actorLower);
      if (!isMaintainer && baseAuthorGithub && baseAuthorGithub !== actorLower) {
        violations.push(
          `\`${themeDir}/\`：无法核验删除者身份——PR 发起人 \`@${actorClean}\` 与原 \`plugin.json\` 登记作者 \`@${baseAuthorGithub}\` 不一致，请由原作者本人提交或走下架 Issue / PR author \`@${actorClean}\` does not match original \`author.url\` (\`@${baseAuthorGithub}\`).`,
        );
      }

      const displayName =
        baseManifest?.i18n?.en?.displayName ||
        baseMeta?.i18n?.en?.displayName ||
        baseManifest?.displayName ||
        slug;
      const displayNameZh =
        baseManifest?.i18n?.['zh-CN']?.displayName ||
        baseMeta?.i18n?.['zh-CN']?.displayName ||
        '';

      removedThemes.push({
        dir: themeDir,
        uid: `${dirAuthor}/${slug}`,
        slug,
        dirAuthor,
        displayName,
        displayNameZh,
        version: String(baseManifest?.version || '1.0.0'),
        baseAuthorGithub,
        actor: actorClean,
        authorMatched,
        isMaintainerAction: isMaintainer && !authorMatched,
        removalReason,
      });
    }
  };

  if (isMaintainer) {
    inspectThemeRemovals(Array.from(touchedThemes).sort());
    return {
      ok: true,
      isMaintainer: true,
      actor: actorClean,
      violations: [],
      touchedThemes: Array.from(touchedThemes).sort(),
      removedThemes,
    };
  }

  if (files.length === 0) {
    violations.push('PR 未包含任何文件改动 / PR contains no changed files.');
  }

  const expectedPrefix = `themes/${actorLower}/`;
  const slugRe = /^[a-z0-9][a-z0-9-]{1,62}$/;

  for (const f of files) {
    if (AUTO_GENERATED_FILES.has(f) || AUTO_GENERATED_PREFIXES.some((p) => f.startsWith(p))) {
      violations.push(
        `\`${f}\`：自动生成产物禁止在 PR 中修改（合并后由 GitHub Actions 自动重建）/ Do not edit auto-generated files.`,
      );
      continue;
    }
    if (INFRA_PREFIXES.some((p) => f.startsWith(p))) {
      violations.push(
        `\`${f}\`：社区主题 PR 禁止修改脚本或工作流 / Community theme PRs cannot modify scripts or workflows.`,
      );
      continue;
    }
    if (!f.startsWith(expectedPrefix)) {
      if (f.startsWith('themes/')) {
        violations.push(
          `\`${f}\`：越权修改——仅允许改动或删除你本人命名空间 \`${expectedPrefix}<theme-slug>/\` 下的主题，禁止操作他人或官方主题 / You may only modify or remove files under \`${expectedPrefix}<theme-slug>/\`.`,
        );
      } else {
        violations.push(
          `\`${f}\`：社区主题 PR 仅允许改动 \`${expectedPrefix}<theme-slug>/\` 下的文件 / Only files under \`${expectedPrefix}<theme-slug>/\` are allowed.`,
        );
      }
      continue;
    }
    const rest = f.slice(expectedPrefix.length).split('/');
    if (rest.length < 2 || !slugRe.test(rest[0])) {
      violations.push(
        `\`${f}\`：主题目录名需为小写 kebab-case（2..63 字符），格式 \`${expectedPrefix}<theme-slug>/<file>\`.`,
      );
    }
  }

  const ownTouchedThemes = Array.from(touchedThemes)
    .filter((d) => d.startsWith(expectedPrefix))
    .sort();

  // 检查已有主题更新时的版本号递增，以及删除主题时的作者身份与删除原因
  inspectThemeRemovals(ownTouchedThemes);
  if (removedThemes.length > 0 && !removalReason) {
    violations.push(
      '删除主题必须在 PR 正文中写明「删除原因 / Removal Reason」（例如：不再维护、迁移至新主题、自愿撤回等），补充保存 PR 描述后 CI 会自动重跑 / Please state your Removal Reason in the PR description (editing the PR description re-runs CI automatically).',
    );
  }

  if (baseRef && repoRoot) {
    for (const themeDir of ownTouchedThemes) {
      const manifestRel = `${themeDir}/plugin.json`;
      const baseRaw = readGitFile(repoRoot, baseRef, manifestRel);
      if (!baseRaw) continue; // 新主题投稿，无需递增校验
      const headAbs = path.join(repoRoot, manifestRel);
      if (!fs.existsSync(headAbs)) continue; // 删除主题场景已在 inspectThemeRemovals 处理
      const baseManifest = parseJsonSafe(baseRaw);
      const headManifest = parseJsonSafe(fs.readFileSync(headAbs, 'utf8'));
      const prevVer = baseManifest?.version;
      const nextVer = headManifest?.version;
      if (prevVer && nextVer && compareSemVer(nextVer, prevVer) <= 0) {
        violations.push(
          `\`${manifestRel}\`：更新已有主题必须调高 \`version\`（当前 \`${nextVer}\` 未高于主分支 \`${prevVer}\`），否则 Studio 用户收不到升级提醒 / Bump \`version\` above \`${prevVer}\`.`,
        );
      }
    }
  }

  return {
    ok: violations.length === 0,
    isMaintainer: false,
    actor: actorClean,
    violations,
    touchedThemes: Array.from(touchedThemes).sort(),
    removedThemes,
  };
}

export function formatGuardMarkdown(result) {
  if (result.ok) {
    const removed = Array.isArray(result.removedThemes) ? result.removedThemes : [];
    if (result.isMaintainer) {
      if (removed.length > 0) {
        const list = removed.map((r) => `\`${r.dir}/\``).join(', ');
        return `> 🛡️ **Guard Passed / 权限与边界检查通过** (Maintainer \`@${result.actor}\` · Theme Removal: ${list})`;
      }
      return `> 🛡️ **Guard Passed / 权限与边界检查通过** (Maintainer \`@${result.actor}\`)`;
    }
    const scope = result.touchedThemes.map((d) => `\`${d}/\``).join(', ');
    if (removed.length > 0) {
      return `> 🛡️ **Guard Passed / 作者身份与删除原因核验通过**: Verified \`@${result.actor}\` as the author of ${scope} with removal reason provided (requires maintainer confirmation before merge).`;
    }
    return `> 🛡️ **Guard Passed / 权限与边界检查通过**: Scoped to ${scope} only (no other themes or repo scripts modified).`;
  }
  const lines = [
    `> ⛔ **Guard Failed / 权限与边界检查未通过** (\`@${result.actor || 'unknown'}\`)`,
    '',
    ...result.violations.map((v) => `- ${v}`),
  ];
  return lines.join('\n');
}

function main() {
  const actor = readArgValue('--actor');
  const baseRef = readArgValue('--base-ref') || 'origin/main';
  const repoRoot = path.resolve(
    readArgValue('--repo-root') || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'),
  );
  const changedFilesArg = readArgValue('--changed-files');
  const changedFilesFile = readArgValue('--changed-files-file');
  const prBodyFile = readArgValue('--pr-body-file');
  const reportPath = readArgValue('--report');
  const jsonOutPath = readArgValue('--json-out');

  let changedFiles = [];
  if (changedFilesFile && fs.existsSync(changedFilesFile)) {
    changedFiles = fs
      .readFileSync(changedFilesFile, 'utf8')
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  } else if (changedFilesArg) {
    changedFiles = changedFilesArg
      .split(/[\n,]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  const prBody = prBodyFile && fs.existsSync(prBodyFile) ? fs.readFileSync(prBodyFile, 'utf8') : '';
  const result = evaluatePrGuard({ actor, changedFiles, repoRoot, baseRef, prBody });
  const md = formatGuardMarkdown(result);
  if (reportPath) {
    fs.mkdirSync(path.dirname(path.resolve(reportPath)), { recursive: true });
    fs.writeFileSync(path.resolve(reportPath), `${md}\n`, 'utf8');
  }
  if (jsonOutPath) {
    fs.mkdirSync(path.dirname(path.resolve(jsonOutPath)), { recursive: true });
    fs.writeFileSync(path.resolve(jsonOutPath), `${JSON.stringify(result, null, 2)}\n`, 'utf8');
  }

  if (result.ok) {
    const rmNote = result.removedThemes.length > 0 ? `, removing ${result.removedThemes.length} theme(s)` : '';
    console.log(`✓ PR guard passed for @${result.actor} (${result.touchedThemes.length} theme dir(s)${rmNote})`);
  } else {
    console.error(`✗ PR guard failed for @${result.actor}:`);
    for (const v of result.violations) console.error(`  - ${v}`);
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main();
}
