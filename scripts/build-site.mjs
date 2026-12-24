#!/usr/bin/env node
/**
 * Zero-CDN academic split-workbench (Reader + Live Companion DAG + Full Graph + 35 Lectures)
 * for MIT 18.06 Linear Algebra (Gilbert Strang).
 * Default theme: unified dark charcoal (#111317). Default UI language: English (manual ZH toggle).
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const katex = require('katex');
const { marked } = require('marked');

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const CONCEPTS_DIR = join(ROOT, 'concepts');
const outArgIdx = process.argv.indexOf('--out');
const OUT_DIR = resolve(ROOT, outArgIdx !== -1 && process.argv[outArgIdx + 1] ? process.argv[outArgIdx + 1] : '_site');

const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const section = (doc, heading) => doc.split(`\n## ${heading}\n`)[1]?.split('\n## ')[0]?.trim() ?? '';
const mdLinks = (text) => [...text.matchAll(/\[([^\]\n]+)\]\(([^)\n]+)\)/g)].map((m) => ({ label: m[1], href: m[2] }));

const EN_META = {
  'geometry-of-linear-equations': { en: 'Geometry of Linear Equations', short: 'Geometry of Ax=b' },
  'gaussian-elimination': { en: 'Gaussian Elimination', short: 'Elimination' },
  'matrix-multiplication-and-inverses': { en: 'Matrix Multiplication & Inverses', short: 'Mult. & Inverses' },
  'lu-decomposition': { en: 'LU Decomposition', short: 'A = LU' },
  'transposes-and-permutations': { en: 'Transposes & Permutations', short: 'Transposes & P' },
  'vector-spaces-and-subspaces': { en: 'Vector Spaces & Subspaces', short: 'Vector Spaces' },
  'column-space-and-nullspace': { en: 'Column Space & Nullspace', short: 'C(A) & N(A)' },
  'complete-solution-and-rank': { en: 'Complete Solution & Rank', short: 'Rank & Solutions' },
  'independence-basis-and-dimension': { en: 'Independence, Basis & Dimension', short: 'Basis & Dimension' },
  'four-fundamental-subspaces': { en: 'Four Fundamental Subspaces', short: '4 Subspaces' },
  'matrix-spaces-and-rank-one': { en: 'Matrix Spaces & Rank-1 Matrices', short: 'Rank-1 Matrices' },
  'graphs-and-networks': { en: 'Graphs & Networks', short: 'Graphs & Networks' },
  'orthogonality': { en: 'Orthogonality', short: 'Orthogonality' },
  'projections': { en: 'Projections', short: 'Projections' },
  'least-squares': { en: 'Least Squares', short: 'Least Squares' },
  'gram-schmidt-and-qr': { en: 'Gram-Schmidt & QR Decomposition', short: 'Gram-Schmidt / QR' },
  'determinants': { en: 'Determinants', short: 'Determinants' },
  'eigenvalues-and-eigenvectors': { en: 'Eigenvalues & Eigenvectors', short: 'Eigenvalues' },
  'diagonalization': { en: 'Diagonalization', short: 'Diagonalization' },
  'differential-equations-and-exp-at': { en: 'Differential Equations & exp(At)', short: 'exp(At) & ODEs' },
  'markov-matrices-and-steady-state': { en: 'Markov Matrices & Steady State', short: 'Markov Matrices' },
  'fourier-series-and-orthogonal-bases': { en: 'Fourier Series & Orthogonal Bases', short: 'Fourier Series' },
  'symmetric-matrices-and-spectral-theorem': { en: 'Symmetric Matrices & Spectral Theorem', short: 'Spectral Theorem' },
  'positive-definite-matrices': { en: 'Positive Definite Matrices', short: 'Positive Definite' },
  'complex-matrices-and-fft': { en: 'Complex Matrices & FFT', short: 'Complex & FFT' },
  'similar-matrices-and-jordan-form': { en: 'Similar Matrices & Jordan Form', short: 'Jordan Form' },
  'singular-value-decomposition': { en: 'Singular Value Decomposition (SVD)', short: 'SVD' },
  'linear-transformations': { en: 'Linear Transformations', short: 'Linear Maps' },
  'change-of-basis': { en: 'Change of Basis', short: 'Change of Basis' },
  'left-right-and-pseudoinverse': { en: 'Left/Right Inverses & Pseudoinverse', short: 'Pseudoinverse' },
};

const ZH_TRACK_TITLES = [
  '解方程与基本子空间',
  '正交、投影与最小二乘',
  '特征值、矩阵幂与演化',
  '矩阵分解与低秩近似',
  '线性变换与基变换',
];

function preRenderMd(md, validIds) {
  const tokens = [];
  const put = (h) => { const k = `@@K${tokens.length}@@`; tokens.push(h); return k; };

  let s = md.replace(/\$\$\n([\s\S]*?)\n\$\$/g, (_, tex) => {
    const clean = tex.trim().replace(/\\cr\b/g, '\\\\');
    const html = katex.renderToString(clean, { displayMode: true, throwOnError: false, strict: false });
    return put(`<div class="math-display">${html}</div>`);
  });
  s = s.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, tex) => {
    const html = katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false, strict: false });
    return put(html);
  });

  let html = marked.parse(s, { gfm: true });
  html = html.replace(/@@K(\d+)@@/g, (_, idx) => tokens[Number(idx)] ?? '');

  html = html.replace(/href="([^"]+)"/g, (full, href) => {
    if (href.startsWith('http://') || href.startsWith('https://')) {
      return `href="${href}" target="_blank" rel="noopener"`;
    }
    const target = decodeURIComponent(href.split('#')[0]).replace(/^concepts\//, '').replace(/\.md$/, '');
    if (validIds.has(target)) return `href="#/concept/${encodeURIComponent(target)}"`;
    return full;
  });

  return html;
}

function parseConcepts() {
  const files = readdirSync(CONCEPTS_DIR).filter((f) => f.endsWith('.md')).sort();
  const validIds = new Set(files.map((f) => f.slice(0, -3)));
  const conceptMap = new Map();

  for (const file of files) {
    const id = file.slice(0, -3);
    const doc = read(join(CONCEPTS_DIR, file));
    const nameZh = doc.match(/^# ([^\n]+)/)?.[1]?.trim() || id;
    const meta = EN_META[id] || { en: id, short: id };
    const depSection = section(doc, '逻辑依赖');
    const succSection = section(doc, '后续概念');
    const resSection = section(doc, '课程资料');

    const prereqs = [];
    for (const line of depSection.split('\n')) {
      const isPrimary = line.includes('主要前置');
      for (const link of mdLinks(line)) {
        const target = decodeURIComponent(link.href.split('#')[0]).replace(/^concepts\//, '').replace(/\.md$/, '');
        if (!target.startsWith('http') && validIds.has(target)) {
          prereqs.push({ id: target, primary: isPrimary });
        }
      }
    }

    const successors = mdLinks(succSection)
      .map((l) => decodeURIComponent(l.href.split('#')[0]).replace(/^concepts\//, '').replace(/\.md$/, ''))
      .filter((t) => validIds.has(t));

    const lectures = mdLinks(resSection)
      .filter((l) => l.href.startsWith('http'))
      .map((l) => ({ label: l.label, url: l.href }));

    conceptMap.set(id, {
      id,
      name: nameZh,
      nameEn: meta.en,
      shortEn: meta.short,
      file: `concepts/${file}`,
      definitionHtml: preRenderMd(section(doc, '一句话定义'), validIds),
      formulasHtml: preRenderMd(section(doc, '核心公式'), validIds),
      derivationHtml: preRenderMd(section(doc, '推导与说明'), validIds),
      exampleHtml: preRenderMd(section(doc, '例题与检验'), validIds),
      summaryHtml: preRenderMd(section(doc, '简要总结'), validIds),
      searchText: `${id} ${nameZh} ${meta.en} ${section(doc, '一句话定义')}`,
      prereqs,
      successors,
      lectures,
    });
  }

  const depths = new Map();
  const visiting = new Set();
  function getDepth(id) {
    if (depths.has(id)) return depths.get(id);
    if (visiting.has(id)) throw new Error(`Cycle detected involving ${id}`);
    visiting.add(id);
    const pDepths = (conceptMap.get(id)?.prereqs || []).map((p) => getDepth(p.id));
    const d = pDepths.length ? 1 + Math.max(...pDepths) : 0;
    visiting.delete(id);
    depths.set(id, d);
    return d;
  }

  const nodes = [];
  const edges = [];
  for (const [id, c] of conceptMap) {
    c.depth = getDepth(id);
    nodes.push(c);
    for (const p of c.prereqs) edges.push({ from: p.id, to: id, primary: p.primary });
  }
  nodes.sort((a, b) => a.depth - b.depth || a.nameEn.localeCompare(b.nameEn));
  return { nodes, edges };
}

function parseReadmeMetadata() {
  const readmeEn = read(join(ROOT, 'README.md'));
  const readmeZhPath = join(ROOT, 'README.zh-CN.md');
  const readmeZh = existsSync(readmeZhPath) ? read(readmeZhPath) : '';

  const tracks = [];
  let idx = 0;
  for (const row of section(readmeEn, 'Study Tracks').split('\n')) {
    if (!row.startsWith('|') || row.includes('---') || row.includes('| Goal |')) continue;
    const cols = row.split('|').map((s) => s.trim()).filter(Boolean);
    if (cols.length < 2) continue;
    const nodes = mdLinks(cols[1]).map((l) => decodeURIComponent(l.href).replace(/^concepts\//, '').replace(/\.md$/, ''));
    tracks.push({
      id: `track-${idx + 1}`,
      titleEn: cols[0],
      titleZh: ZH_TRACK_TITLES[idx] || cols[0],
      nodes,
    });
    idx++;
  }

  const zhLectureTitles = new Map();
  if (readmeZh) {
    for (const row of section(readmeZh, '课程视频索引').split('\n')) {
      const m = row.match(/^\| (\d+b?) \| \[([^\]]+)\]\(([^)]+)\)/);
      if (m) zhLectureTitles.set(m[1], m[2]);
    }
  }

  const lectures = [];
  for (const row of section(readmeEn, 'Lecture Video Index').split('\n')) {
    const m = row.match(/^\| (\d+b?) \| \[([^\]]+)\]\(([^)]+)\) \| (.+) \|$/);
    if (!m) continue;
    const conceptIds = mdLinks(m[4]).map((l) => decodeURIComponent(l.href).replace(/^concepts\//, '').replace(/\.md$/, ''));
    lectures.push({
      id: m[1],
      titleEn: m[2],
      titleZh: zhLectureTitles.get(m[1]) || m[2],
      url: m[3],
      concepts: conceptIds,
    });
  }
  return { tracks, lectures };
}

function copyKatexVendor(outDir) {
  const katexDist = dirname(require.resolve('katex/dist/katex.min.css'));
  const dst = join(outDir, 'vendor', 'katex');
  const fontsDst = join(dst, 'fonts');
  mkdirSync(fontsDst, { recursive: true });
  copyFileSync(join(katexDist, 'katex.min.css'), join(dst, 'katex.min.css'));
  for (const f of readdirSync(join(katexDist, 'fonts'))) {
    if (f.endsWith('.woff2')) copyFileSync(join(katexDist, 'fonts', f), join(fontsDst, f));
  }
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="2" y="2" width="60" height="60" rx="12" fill="#1b365d"/>
  <text x="32" y="45" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="38" fill="#e6e4de">λ</text>
</svg>
`;

const INDEX_HTML = `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <title>MIT 18.06 · Linear Algebra Knowledge Graph</title>
  <meta name="description" content="MIT 18.06 Linear Algebra (Gilbert Strang): 30 structured concept notes paired with a live interactive 66-edge prerequisite DAG and 35 OCW lecture links." />
  <link rel="canonical" href="https://yuze-li2026.github.io/linear-algebra-map/" />
  <link rel="stylesheet" href="./vendor/katex/katex.min.css" />
  <link rel="stylesheet" href="./styles.css?v=3" />
</head>
<body>
  <header class="topbar">
    <div class="topbar-left">
      <button id="menu-btn" class="icon-btn" type="button" aria-label="Toggle concepts sidebar" title="Toggle Index">☰</button>
      <a class="book-title" href="#/">
        <span class="book-num">MIT 18.06</span>
        <span class="book-sep">·</span>
        <span class="book-sub" data-i18n="bookName">Linear Algebra</span>
      </a>
    </div>

    <nav class="topbar-nav" aria-label="View mode">
      <button id="tab-split" class="nav-tab active" type="button" data-i18n="tabSplit">Workbench</button>
      <button id="tab-graph" class="nav-tab" type="button" data-i18n="tabGraph">Full Graph</button>
      <button id="tab-lectures" class="nav-tab" type="button" data-i18n="tabLectures">35 Lectures</button>
    </nav>

    <div class="topbar-right">
      <button id="toggle-dag-btn" class="text-btn" type="button" data-i18n="hideGraph">Hide Graph</button>
      <span id="toggle-dag-dot" class="dot">·</span>
      <button id="lang-btn" class="text-btn" type="button">中文</button>
      <span class="dot">·</span>
      <button id="theme-btn" class="text-btn" type="button" aria-label="Toggle color theme" title="Toggle theme">◐</button>
      <span class="dot">·</span>
      <a class="text-link" href="https://github.com/Yuze-Li2026/linear-algebra-map" target="_blank" rel="noopener">GitHub</a>
    </div>
  </header>

  <div id="workspace" class="workspace mode-split">
    <aside id="sidebar" class="sidebar" aria-label="Concept index">
      <div class="side-search">
        <input id="search-input" type="search" autocomplete="off" placeholder="Filter 30 concepts…" />
      </div>
      <nav id="concept-nav" class="concept-nav"></nav>
    </aside>

    <main id="reader-pane" class="reader-pane" tabindex="-1"></main>

    <div id="resizer" class="resizer" role="separator" aria-orientation="vertical" aria-label="Resize reader and graph panes" title="Drag to resize"></div>

    <section id="dag-pane" class="dag-pane" aria-label="Prerequisite Dependency Graph">
      <div class="dag-bar">
        <div class="dag-bar-left">
          <select id="track-select" class="track-select" aria-label="Learning Track"></select>
        </div>
        <div class="dag-bar-right">
          <button id="dag-focus" class="dag-btn" type="button" data-i18n="focus">Focus</button>
          <button id="dag-fit" class="dag-btn" type="button" data-i18n="fit">Fit</button>
          <button id="dag-zoom-out" class="dag-btn mono" type="button" aria-label="Zoom out">−</button>
          <button id="dag-zoom-in" class="dag-btn mono" type="button" aria-label="Zoom in">+</button>
          <button id="dag-expand" class="dag-btn" type="button" title="Expand Full Graph">⤢</button>
        </div>
      </div>

      <div id="dag-viewport" class="dag-viewport">
        <svg id="dag-svg" class="dag-svg" aria-label="MIT 18.06 Prerequisite Graph"></svg>
        <div id="dag-floating" class="dag-floating" hidden></div>
      </div>

      <div class="dag-legend">
        <span><i class="swatch sw-active"></i><em data-i18n="legActive">Active</em></span>
        <span><i class="swatch sw-pre"></i><em data-i18n="legPre">Prerequisites</em></span>
        <span><i class="swatch sw-succ"></i><em data-i18n="legSucc">Unlocked</em></span>
        <span><i class="swatch sw-done"></i><em data-i18n="legDone">Mastered</em></span>
        <span class="dag-hint" data-i18n="legHint">Drag to pan · Click node to read</span>
      </div>
    </section>

    <section id="lectures-pane" class="lectures-pane" hidden></section>
  </div>

  <script type="module" src="./app.js?v=3"></script>
</body>
</html>
`;

const STYLES_CSS = `:root {
  color-scheme: light;
  --bg: #faf9f5;
  --surface: #ffffff;
  --canvas: #f4f2eb;
  --tint: #f1eee6;
  --rule: #e3ded2;
  --ink: #1b1917;
  --ink-2: #57534e;
  --ink-3: #857f76;
  --accent: #1b3b6f;
  --accent-soft: rgba(27, 59, 111, 0.10);
  --gold: #b45309;
  --gold-soft: rgba(180, 83, 9, 0.12);
  --emerald: #047857;
  --emerald-soft: rgba(4, 120, 87, 0.12);
  --font-serif: "Iowan Old Style", "Palatino Linotype", Georgia, "Songti SC", "Noto Serif SC", serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --dag-w: 40%;
}

[data-theme="dark"] {
  color-scheme: dark;
  --bg: #111317;
  --surface: #161920;
  --canvas: #0e1014;
  --tint: #1b202a;
  --rule: #252b36;
  --ink: #e6e4de;
  --ink-2: #9ca3af;
  --ink-3: #6b7280;
  --accent: #7ea8e8;
  --accent-soft: rgba(126, 168, 232, 0.13);
  --gold: #d4a259;
  --gold-soft: rgba(212, 162, 89, 0.16);
  --emerald: #34d399;
  --emerald-soft: rgba(52, 211, 153, 0.14);
}

*, *::before, *::after {
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: var(--rule) transparent;
}
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--rule); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: var(--ink-3); }

html, body {
  height: 100%;
  margin: 0;
  overflow: hidden;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}

a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, currentColor 35%, transparent);
}
a:hover { text-decoration-color: currentColor; }
.mono { font-family: var(--font-mono); }

/* Topbar: guaranteed zero horizontal overflow */
.topbar {
  height: 50px;
  width: 100%;
  max-width: 100%;
  background: var(--bg);
  border-bottom: 1px solid var(--rule);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  overflow: hidden;
}
.topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  overflow: hidden;
}
.book-title {
  display: flex;
  align-items: baseline;
  gap: 7px;
  color: var(--ink);
  text-decoration: none;
  font-size: 14px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.book-num { font-family: var(--font-serif); font-weight: 700; font-size: 15px; flex-shrink: 0; }
.book-sep { color: var(--ink-3); flex-shrink: 0; }
.book-sub { color: var(--ink-2); overflow: hidden; text-overflow: ellipsis; }

.topbar-nav {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 100%;
  flex-shrink: 0;
}
.nav-tab {
  height: 100%;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 0 2px;
  color: var(--ink-2);
  font: inherit;
  font-size: 13.5px;
  cursor: pointer;
  white-space: nowrap;
}
.nav-tab:hover { color: var(--ink); }
.nav-tab.active { color: var(--ink); font-weight: 600; border-bottom-color: var(--accent); }

.topbar-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 9px;
  font-size: 13px;
  white-space: nowrap;
  flex-shrink: 0;
}
.dot { color: var(--ink-3); opacity: 0.55; }
.icon-btn, .text-btn {
  background: none;
  border: none;
  padding: 2px 4px;
  color: var(--ink-2);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}
.icon-btn { font-size: 15px; padding: 2px 5px; border-radius: 4px; }
.icon-btn:hover, .text-btn:hover { color: var(--ink); }
.text-link { color: var(--ink-2); text-decoration: none; font-size: 13px; white-space: nowrap; }
.text-link:hover { color: var(--ink); }

/* Main Workspace */
.workspace {
  height: calc(100vh - 50px);
  width: 100%;
  display: flex;
  overflow: hidden;
  position: relative;
}

/* Left Index Rail */
.sidebar {
  width: 224px;
  flex: 0 0 224px;
  height: 100%;
  border-right: 1px solid var(--rule);
  background: var(--bg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: width 0.16s ease, flex-basis 0.16s ease;
}
.workspace.sidebar-collapsed .sidebar {
  width: 0;
  flex-basis: 0;
  border-right: none;
}
.side-search {
  padding: 12px 12px 8px;
  flex-shrink: 0;
}
.side-search input {
  width: 100%;
  padding: 7px 10px;
  border-radius: 5px;
  border: 1px solid var(--rule);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 12.8px;
  outline: none;
}
.side-search input:focus { border-color: var(--accent); }
.concept-nav {
  flex: 1;
  overflow-y: auto;
  padding: 4px 10px 24px;
}
.depth-lbl {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.05em;
  color: var(--ink-3);
  padding: 10px 8px 4px;
}
.side-item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 8px;
  border-radius: 5px;
  font-size: 13px;
  line-height: 1.38;
  color: var(--ink-2);
  text-decoration: none;
  margin-bottom: 1px;
}
.side-item:hover { background: var(--tint); color: var(--ink); }
.side-item.active { background: var(--accent-soft); color: var(--ink); font-weight: 600; }
.side-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  background: transparent;
  border: 1px solid var(--rule);
}
.side-item.done .side-dot { background: var(--emerald); border-color: var(--emerald); }
.side-item.active .side-dot { background: var(--gold); border-color: var(--gold); }
.side-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Center Reader Pane */
.reader-pane {
  flex: 1 1 56%;
  min-width: 360px;
  height: 100%;
  overflow-y: auto;
  padding: 34px 40px 88px;
}
.article {
  max-width: 700px;
  margin: 0 auto;
}
.article-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink-3);
}
.article-actions { display: flex; gap: 12px; align-items: center; }
.article-actions button, .article-actions a {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  color: var(--ink-2);
  text-decoration: none;
  cursor: pointer;
}
.article-actions button:hover, .article-actions a:hover { color: var(--accent); }
.article-actions button.done { color: var(--emerald); font-weight: 600; }

.article h1 {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.24;
  letter-spacing: -0.012em;
  margin: 0 0 4px;
}
.article-sub {
  font-size: 14px;
  color: var(--ink-3);
  margin: 0 0 20px;
}
.def-box {
  padding: 13px 17px;
  background: var(--tint);
  border-left: 2.5px solid var(--accent);
  border-radius: 0 5px 5px 0;
  margin-bottom: 20px;
  font-size: 15px;
}
.def-box p { margin: 0; }

.dep-strip {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 13px 0;
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
  margin-bottom: 26px;
  font-size: 13.5px;
}
.dep-head {
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-3);
  margin-bottom: 6px;
}
.dep-links { display: flex; flex-wrap: wrap; gap: 6px 12px; }
.dep-links a { font-size: 13.5px; }
.dep-links a.primary { font-weight: 600; }
.dep-none { color: var(--ink-3); font-size: 13px; }

.sec-block { margin: 26px 0; }
.sec-block h2 {
  font-family: var(--font-serif);
  font-size: 17.5px;
  font-weight: 600;
  margin: 0 0 11px;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--rule);
}
.prose p { margin: 0 0 12px; }
.prose ul, .prose ol { margin: 0 0 12px; padding-left: 22px; }
.prose li { margin: 4px 0; }
.math-display {
  margin: 14px 0;
  padding: 4px 0;
  overflow-x: auto;
  overflow-y: hidden;
  text-align: center;
}
.katex-display { margin: 0.25em 0 !important; }
.prose table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 14px; }
.prose thead th {
  text-align: left;
  padding: 7px 10px;
  border-top: 1.5px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  font-weight: 600;
}
.prose td { padding: 7px 10px; border-bottom: 1px solid var(--rule); }
.lec-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
.lec-list a { font-size: 14px; }

/* Draggable Resizer */
.resizer {
  width: 5px;
  flex: 0 0 5px;
  cursor: col-resize;
  background: transparent;
  border-left: 1px solid var(--rule);
  transition: background 0.15s ease;
}
.resizer:hover, .resizer.dragging {
  background: color-mix(in srgb, var(--accent) 40%, transparent);
}

/* Right Companion DAG Pane */
.dag-pane {
  width: var(--dag-w);
  flex: 0 0 var(--dag-w);
  min-width: 320px;
  height: 100%;
  background: var(--canvas);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.workspace.dag-hidden .resizer,
.workspace.dag-hidden .dag-pane { display: none; }

/* Full Graph Mode */
.workspace.mode-graph .sidebar,
.workspace.mode-graph .reader-pane,
.workspace.mode-graph .resizer { display: none; }
.workspace.mode-graph .dag-pane {
  width: 100%;
  flex: 1 1 100%;
  min-width: 0;
}

/* Lectures Mode */
.workspace.mode-lectures .sidebar,
.workspace.mode-lectures .reader-pane,
.workspace.mode-lectures .resizer,
.workspace.mode-lectures .dag-pane { display: none; }

.dag-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--rule);
  background: var(--bg);
  flex-shrink: 0;
}
.dag-bar-left { min-width: 0; flex: 1; }
.track-select {
  width: 100%;
  max-width: 260px;
  padding: 5px 8px;
  border-radius: 5px;
  border: 1px solid var(--rule);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  cursor: pointer;
}
.track-select:focus { border-color: var(--accent); }
.dag-bar-right { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
.dag-btn {
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid var(--rule);
  background: var(--surface);
  color: var(--ink-2);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  line-height: 1.2;
}
.dag-btn:hover { color: var(--ink); border-color: var(--ink-3); }

.dag-viewport {
  flex: 1;
  position: relative;
  overflow: hidden;
  cursor: grab;
  user-select: none;
}
.dag-viewport:active { cursor: grabbing; }
.dag-svg { width: 100%; height: 100%; display: block; }

.dag-node { cursor: pointer; }
.dag-node rect.node-card {
  fill: var(--surface);
  stroke: var(--rule);
  stroke-width: 1.1;
  transition: stroke 0.14s ease, fill 0.14s ease;
}
.dag-node:hover rect.node-card { stroke: var(--accent); }
.dag-node.is-active rect.node-card {
  fill: color-mix(in srgb, var(--gold) 15%, var(--surface));
  stroke: var(--gold);
  stroke-width: 2;
}
.dag-node.is-pre rect.node-card {
  fill: color-mix(in srgb, var(--accent) 12%, var(--surface));
  stroke: var(--accent);
  stroke-width: 1.5;
}
.dag-node.is-succ rect.node-card {
  fill: color-mix(in srgb, var(--emerald) 10%, var(--surface));
  stroke: var(--emerald);
  stroke-width: 1.5;
}
.dag-node.dimmed { opacity: 0.28; }

.dag-edge {
  fill: none;
  stroke: var(--rule);
  stroke-width: 1.15;
  opacity: 0.72;
}
.dag-edge.e-pre { stroke: var(--accent); stroke-width: 1.85; opacity: 0.95; }
.dag-edge.e-succ { stroke: var(--emerald); stroke-width: 1.75; opacity: 0.9; }
.dag-edge.e-track { stroke: var(--gold); stroke-width: 1.8; opacity: 0.9; }
.dag-edge.dimmed { opacity: 0.14; }

.dag-legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  padding: 7px 12px;
  border-top: 1px solid var(--rule);
  background: var(--bg);
  font-size: 11.5px;
  color: var(--ink-3);
  flex-shrink: 0;
}
.dag-legend span { display: inline-flex; align-items: center; gap: 5px; }
.dag-legend em { font-style: normal; }
.dag-hint { margin-left: auto; font-family: var(--font-mono); font-size: 11px; }
.swatch { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }
.sw-active { background: var(--gold); }
.sw-pre { background: var(--accent); }
.sw-succ { background: var(--emerald); }
.sw-done { background: var(--emerald); border-radius: 50%; }

/* Floating Preview Card (only in Full Graph mode) */
.dag-floating {
  position: absolute;
  left: 16px;
  bottom: 16px;
  max-width: 400px;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: 8px;
  padding: 13px 16px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
}
.dag-floating h3 { font-family: var(--font-serif); font-size: 16px; margin: 0 0 4px; }
.dag-floating .fl-def { font-size: 13px; color: var(--ink-2); margin: 0 0 10px; line-height: 1.55; }
.dag-floating .fl-def p { margin: 0; }
.dag-floating .fl-act { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; }
.fl-open {
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  font: inherit;
  cursor: pointer;
}
.fl-open:hover { background: var(--accent); color: #111317; }

/* Lectures Table */
.lectures-pane {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: 34px 36px 84px;
}
.lec-wrap { max-width: 860px; margin: 0 auto; }
.lec-wrap h1 { font-family: var(--font-serif); font-size: 26px; margin: 0 0 6px; }
.lec-wrap .sub { color: var(--ink-2); margin: 0 0 22px; font-size: 14.5px; }
.lec-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.lec-table th {
  text-align: left;
  padding: 8px 10px;
  border-top: 1.5px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  font-size: 13px;
}
.lec-table td { padding: 8px 10px; border-bottom: 1px solid var(--rule); vertical-align: top; }
.lec-table tbody tr:last-child td { border-bottom: 1.5px solid var(--ink); }
.lec-num { font-family: var(--font-mono); color: var(--ink-3); width: 52px; }

@media (max-width: 1080px) {
  .workspace.mode-split .resizer,
  .workspace.mode-split .dag-pane { display: none; }
  #toggle-dag-btn, #toggle-dag-dot { display: none; }
  .reader-pane { padding: 24px 20px 72px; min-width: 0; }
}
@media (max-width: 720px) {
  .book-sub, .book-sep, .dag-hint { display: none; }
  .topbar { padding: 0 12px; gap: 8px; }
  .topbar-nav { gap: 12px; }
  .sidebar {
    position: fixed;
    top: 50px;
    bottom: 0;
    left: 0;
    z-index: 40;
    box-shadow: 8px 0 24px rgba(0, 0, 0, 0.35);
    transform: translateX(-100%);
    transition: transform 0.16s ease;
  }
  .sidebar.mobile-open { transform: translateX(0); width: 250px; flex-basis: 250px; }
  .dep-strip { grid-template-columns: 1fr; }
}
`;

const APP_JS = `const STORAGE_LANG = 'la1806_lang_v3';
const STORAGE_THEME = 'la1806_theme_v3';
const STORAGE_DONE = 'la1806_done_v3';

const I18N = {
  en: {
    bookName: 'Linear Algebra',
    tabSplit: 'Workbench',
    tabGraph: 'Full Graph',
    tabLectures: '35 Lectures',
    hideGraph: 'Hide Graph',
    showGraph: 'Show Graph',
    filterPh: 'Filter 30 concepts…',
    focus: 'Focus',
    fit: 'Fit',
    allConcepts: 'All 30 Concepts',
    legActive: 'Active',
    legPre: 'Prerequisites',
    legSucc: 'Unlocked',
    legDone: 'Mastered',
    legHint: 'Drag to pan · Click node',
    prereqs: 'Prerequisites',
    successors: 'Unlocked Next',
    noneRoot: 'Starting concept',
    noneLeaf: 'Terminal concept',
    formulas: 'Core Formulas',
    derivation: 'Derivation & Notes',
    example: 'Worked Example',
    summary: 'Summary',
    ocw: 'MIT OCW Lectures',
    markDone: 'Mark Mastered',
    markedDone: '✓ Mastered',
    readNote: 'Read Note →',
    lecTitle: 'MIT 18.06 Lecture Video Index',
    lecSub: '35 MIT OCW Spring 2010 lectures mapped directly to the 30 concept notes.',
    colLec: '#',
    colTopic: 'Lecture',
    colConcepts: 'Concepts',
    review: 'Review session',
  },
  zh: {
    bookName: '线性代数笔记',
    tabSplit: '正文与图谱',
    tabGraph: '全屏图谱',
    tabLectures: '35 讲视频',
    hideGraph: '隐藏图谱',
    showGraph: '显示图谱',
    filterPh: '筛选 30 个概念…',
    focus: '定位当前',
    fit: '适应全图',
    allConcepts: '全部 30 个概念',
    legActive: '当前概念',
    legPre: '前置依赖链',
    legSucc: '后续解锁',
    legDone: '已掌握',
    legHint: '拖拽平移 · 点击节点阅读',
    prereqs: '直接前置',
    successors: '后续概念',
    noneRoot: '起始概念',
    noneLeaf: '终点概念',
    formulas: '核心公式',
    derivation: '推导与说明',
    example: '例题与检验',
    summary: '简要总结',
    ocw: 'MIT OCW 课程视频',
    markDone: '标记已掌握',
    markedDone: '✓ 已掌握',
    readNote: '阅读笔记 →',
    lecTitle: 'MIT 18.06 课程视频索引',
    lecSub: '对应 MIT OCW Spring 2010 共 35 讲视频与 30 篇概念笔记。',
    colLec: '讲次',
    colTopic: '视频主题',
    colConcepts: '关联概念',
    review: '复习课',
  },
};

let graph = null;
const byId = new Map();
let activeId = 'eigenvalues-and-eigenvectors';
let mode = 'split';
let activeTrack = 'all';
let dagHidden = false;
let lang = localStorage.getItem(STORAGE_LANG) || 'en';
let theme = localStorage.getItem(STORAGE_THEME) || 'dark';
const mastered = new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]'));

// DAG viewport transform state
let posMap = new Map();
let graphBounds = { w: 1800, h: 900 };
let view = { x: 0, y: 0, s: 1 };
let dragging = false;
let dragMoved = false;
let dragStart = { x: 0, y: 0, vx: 0, vy: 0 };

const t = (k) => (I18N[lang] || I18N.en)[k] || k;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nodeTitle = (n) => lang === 'en' ? n.nameEn : n.name;
const nodeShort = (n) => lang === 'en' ? (n.shortEn || n.nameEn) : n.name;

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_THEME, theme);
}

function applyLang() {
  localStorage.setItem(STORAGE_LANG, lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('lang-btn').textContent = lang === 'en' ? '中文' : 'EN';
  document.getElementById('search-input').placeholder = t('filterPh');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'hideGraph') el.textContent = dagHidden ? t('showGraph') : t('hideGraph');
    else el.textContent = t(key);
  });
}

function getAncestors(id) {
  const seen = new Set();
  const stack = [...(byId.get(id)?.prereqs || []).map((p) => p.id)];
  while (stack.length) {
    const cur = stack.pop();
    if (seen.has(cur)) continue;
    seen.add(cur);
    for (const p of byId.get(cur)?.prereqs || []) stack.push(p.id);
  }
  return seen;
}

function computeLayout() {
  const byDepth = new Map();
  for (const n of graph.nodes) {
    if (!byDepth.has(n.depth)) byDepth.set(n.depth, []);
    byDepth.get(n.depth).push(n);
  }
  const depths = [...byDepth.keys()].sort((a, b) => a - b);
  const colW = 205;
  const rowH = 74;
  const nodeW = 166;
  const nodeH = 44;
  const maxRows = Math.max(...depths.map((d) => byDepth.get(d).length));
  const totalH = maxRows * rowH + 80;
  posMap = new Map();

  for (const d of depths) {
    const list = byDepth.get(d);
    const colH = list.length * rowH;
    const startY = (totalH - colH) / 2 + 24;
    list.forEach((n, idx) => {
      posMap.set(n.id, {
        x: 44 + d * colW,
        y: startY + idx * rowH,
        w: nodeW,
        h: nodeH,
      });
    });
  }
  graphBounds = {
    w: 44 * 2 + (depths[depths.length - 1] + 1) * colW,
    h: totalH + 40,
  };
}

function renderSidebar(filter = '') {
  const q = filter.trim().toLowerCase();
  const byDepth = new Map();
  for (const n of graph.nodes) {
    if (q && !n.searchText.toLowerCase().includes(q)) continue;
    if (!byDepth.has(n.depth)) byDepth.set(n.depth, []);
    byDepth.get(n.depth).push(n);
  }
  const html = [...byDepth.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([d, list]) => `
      <div class="depth-lbl">L${d}</div>
      ${list.map((n) => `
        <a class="side-item${n.id === activeId ? ' active' : ''}${mastered.has(n.id) ? ' done' : ''}" href="#/concept/${encodeURIComponent(n.id)}" title="${esc(nodeTitle(n))}">
          <span class="side-dot"></span>
          <span class="side-label">${esc(nodeTitle(n))}</span>
        </a>
      `).join('')}
    `).join('');
  document.getElementById('concept-nav').innerHTML = html;
}

function renderReader() {
  const n = byId.get(activeId) || graph.nodes[0];
  activeId = n.id;
  const isDone = mastered.has(n.id);

  const prereqHtml = n.prereqs.length
    ? n.prereqs.map((p) => {
        const pn = byId.get(p.id);
        return pn ? `<a class="${p.primary ? 'primary' : ''}" href="#/concept/${encodeURIComponent(pn.id)}">${esc(nodeTitle(pn))}</a>` : '';
      }).join('')
    : `<span class="dep-none">${t('noneRoot')}</span>`;

  const succHtml = n.successors.length
    ? n.successors.map((sid) => {
        const sn = byId.get(sid);
        return sn ? `<a href="#/concept/${encodeURIComponent(sn.id)}">${esc(nodeTitle(sn))}</a>` : '';
      }).join('')
    : `<span class="dep-none">${t('noneLeaf')}</span>`;

  const mainTitle = lang === 'en' ? n.nameEn : n.name;
  const subTitle = lang === 'en' ? n.name : n.nameEn;

  document.getElementById('reader-pane').innerHTML = `
    <article class="article">
      <div class="article-top">
        <span>MIT 18.06 · DEPTH L${n.depth}</span>
        <div class="article-actions">
          <button id="done-btn" class="${isDone ? 'done' : ''}" type="button">${isDone ? t('markedDone') : t('markDone')}</button>
          <a href="https://github.com/Yuze-Li2026/linear-algebra-map/blob/main/${encodeURI(n.file)}" target="_blank" rel="noopener">Markdown ↗</a>
        </div>
      </div>

      <h1>${esc(mainTitle)}</h1>
      <p class="article-sub">${esc(subTitle)}</p>

      <div class="def-box">${n.definitionHtml}</div>

      <div class="dep-strip">
        <div>
          <div class="dep-head">← ${t('prereqs')}</div>
          <div class="dep-links">${prereqHtml}</div>
        </div>
        <div>
          <div class="dep-head">${t('successors')} →</div>
          <div class="dep-links">${succHtml}</div>
        </div>
      </div>

      <section class="sec-block"><h2>${t('formulas')}</h2><div class="prose">${n.formulasHtml}</div></section>
      <section class="sec-block"><h2>${t('derivation')}</h2><div class="prose">${n.derivationHtml}</div></section>
      <section class="sec-block"><h2>${t('example')}</h2><div class="prose">${n.exampleHtml}</div></section>
      <section class="sec-block"><h2>${t('summary')}</h2><div class="prose">${n.summaryHtml}</div></section>
      <section class="sec-block">
        <h2>${t('ocw')}</h2>
        <ul class="lec-list">
          ${n.lectures.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`).join('')}
        </ul>
      </section>
    </article>
  `;

  document.getElementById('done-btn').addEventListener('click', () => {
    if (mastered.has(n.id)) mastered.delete(n.id);
    else mastered.add(n.id);
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...mastered]));
    renderSidebar(document.getElementById('search-input').value);
    renderReader();
    renderDag();
  });

  document.getElementById('reader-pane').scrollTop = 0;
  document.title = `${mainTitle} · MIT 18.06`;
}

function renderTrackSelect() {
  const sel = document.getElementById('track-select');
  sel.innerHTML = `<option value="all">${esc(t('allConcepts'))}</option>` +
    graph.tracks.map((tr) => `<option value="${esc(tr.id)}">${esc(lang === 'en' ? tr.titleEn : tr.titleZh)}</option>`).join('');
  sel.value = activeTrack;
}

function applyTransform() {
  const g = document.getElementById('dag-stage');
  if (g) g.setAttribute('transform', \`translate(\${view.x.toFixed(1)}, \${view.y.toFixed(1)}) scale(\${view.s.toFixed(3)})\`);
}

function fitGraph() {
  const vp = document.getElementById('dag-viewport');
  const rect = vp.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const pad = 28;
  const s = Math.min((rect.width - pad * 2) / graphBounds.w, (rect.height - pad * 2) / graphBounds.h, 1.15);
  view.s = Math.max(0.28, s);
  view.x = (rect.width - graphBounds.w * view.s) / 2;
  view.y = (rect.height - graphBounds.h * view.s) / 2;
  applyTransform();
}

function focusActiveNode() {
  const vp = document.getElementById('dag-viewport');
  const rect = vp.getBoundingClientRect();
  const p = posMap.get(activeId);
  if (!rect.width || !rect.height || !p) return;
  const targetScale = mode === 'graph' ? 0.92 : 0.86;
  view.s = targetScale;
  const cx = p.x + p.w / 2;
  const cy = p.y + p.h / 2;
  view.x = rect.width / 2 - cx * view.s;
  view.y = rect.height / 2 - cy * view.s;
  applyTransform();
}

function renderDag(autoCamera = false) {
  const svg = document.getElementById('dag-svg');
  const anc = getAncestors(activeId);
  const cur = byId.get(activeId);
  const succ = new Set(cur?.successors || []);
  const trackObj = activeTrack === 'all' ? null : graph.tracks.find((tr) => tr.id === activeTrack);
  const trackSet = trackObj ? new Set(trackObj.nodes) : null;

  const depths = [...new Set(graph.nodes.map((n) => n.depth))].sort((a, b) => a - b);
  const depthGuides = depths.map((d) => {
    const x = 44 + d * 205 + 83;
    return \`<text x="\${x}" y="22" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="var(--ink-3)" opacity="0.65">L\${d}</text>\`;
  }).join('');

  const edgesHtml = graph.edges.map((e) => {
    const a = posMap.get(e.from);
    const b = posMap.get(e.to);
    if (!a || !b) return '';
    const x1 = a.x + a.w;
    const y1 = a.y + a.h / 2;
    const x2 = b.x;
    const y2 = b.y + b.h / 2;
    const dx = Math.max(36, (x2 - x1) * 0.45);
    const d = \`M\${x1},\${y1} C\${x1 + dx},\${y1} \${x2 - dx},\${y2} \${x2},\${y2}\`;

    let cls = 'dag-edge';
    if (trackSet) {
      cls += (trackSet.has(e.from) && trackSet.has(e.to)) ? ' e-track' : ' dimmed';
    } else {
      const inPre = (e.to === activeId || anc.has(e.to)) && anc.has(e.from);
      const inSucc = e.from === activeId && succ.has(e.to);
      if (inPre) cls += ' e-pre';
      else if (inSucc) cls += ' e-succ';
      else cls += ' dimmed';
    }
    return \`<path class="\${cls}" d="\${d}"/>\`;
  }).join('');

  const nodesHtml = graph.nodes.map((n) => {
    const p = posMap.get(n.id);
    if (!p) return '';
    let cls = 'dag-node';
    if (n.id === activeId) cls += ' is-active';
    else if (anc.has(n.id)) cls += ' is-pre';
    else if (succ.has(n.id)) cls += ' is-succ';

    if (trackSet) {
      if (!trackSet.has(n.id) && n.id !== activeId) cls += ' dimmed';
    } else if (n.id !== activeId && !anc.has(n.id) && !succ.has(n.id)) {
      cls += ' dimmed';
    }

    const lbl = nodeShort(n);
    const clipped = lbl.length > 20 ? lbl.slice(0, 19) + '…' : lbl;
    const doneMark = mastered.has(n.id)
      ? \`<circle cx="\${p.w - 11}" cy="11" r="3.2" fill="var(--emerald)"/>\`
      : '';

    return \`<g class="\${cls}" data-id="\${esc(n.id)}" transform="translate(\${p.x}, \${p.y})">
      <rect class="node-card" width="\${p.w}" height="\${p.h}" rx="6"/>
      \${doneMark}
      <text x="11" y="20" font-size="12" font-weight="600" fill="var(--ink)">\${esc(clipped)}</text>
      <text x="11" y="35" font-family="ui-monospace, monospace" font-size="10" fill="var(--ink-3)">L\${n.depth} · \${n.prereqs.length}→\${n.successors.length}</text>
    </g>\`;
  }).join('');

  svg.innerHTML = \`<g id="dag-stage">\${depthGuides}\${edgesHtml}\${nodesHtml}</g>\`;
  svg.querySelectorAll('.dag-node').forEach((g) => {
    g.addEventListener('click', (ev) => {
      if (dragMoved) return;
      ev.stopPropagation();
      const id = g.dataset.id;
      if (mode === 'graph') {
        activeId = id;
        renderDag(false);
        renderFloatingCard();
      } else {
        location.hash = \`#/concept/\${encodeURIComponent(id)}\`;
      }
    });
  });

  if (autoCamera) {
    if (mode === 'graph' || activeTrack !== 'all') fitGraph();
    else focusActiveNode();
  } else {
    applyTransform();
  }
  renderFloatingCard();
}

function renderFloatingCard() {
  const box = document.getElementById('dag-floating');
  if (mode !== 'graph') { box.hidden = true; return; }
  const n = byId.get(activeId);
  if (!n) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = \`
    <h3>\${esc(nodeTitle(n))}</h3>
    <div class="fl-def">\${n.definitionHtml}</div>
    <div class="fl-act">
      <span class="mono" style="color:var(--ink-3)">L\${n.depth} · \${n.prereqs.length} pre · \${n.successors.length} next</span>
      <button id="fl-open-btn" class="fl-open" type="button">\${t('readNote')}</button>
    </div>
  \`;
  document.getElementById('fl-open-btn').addEventListener('click', () => {
    setMode('split');
    location.hash = \`#/concept/\${encodeURIComponent(n.id)}\`;
  });
}

function renderLectures() {
  document.getElementById('lectures-pane').innerHTML = \`
    <div class="lec-wrap">
      <h1>\${t('lecTitle')}</h1>
      <p class="sub">\${t('lecSub')}</p>
      <table class="lec-table">
        <thead><tr><th>\${t('colLec')}</th><th>\${t('colTopic')}</th><th>\${t('colConcepts')}</th></tr></thead>
        <tbody>
          \${graph.lectures.map((l) => \`
            <tr>
              <td class="lec-num">\${esc(l.id)}</td>
              <td><a href="\${esc(l.url)}" target="_blank" rel="noopener">\${esc(lang === 'en' ? l.titleEn : l.titleZh)} ↗</a></td>
              <td>\${l.concepts.length
                ? l.concepts.map((cid) => {
                    const cn = byId.get(cid);
                    return cn ? \`<a href="#/concept/\${encodeURIComponent(cid)}">\${esc(nodeTitle(cn))}</a>\` : '';
                  }).join(' · ')
                : \`<span class="dep-none">\${t('review')}</span>\`}
              </td>
            </tr>
          \`).join('')}
        </tbody>
      </table>
    </div>
  \`;
}

function setMode(nextMode) {
  mode = nextMode;
  const ws = document.getElementById('workspace');
  ws.classList.remove('mode-split', 'mode-graph', 'mode-lectures');
  ws.classList.add(\`mode-\${mode}\`);
  document.getElementById('lectures-pane').hidden = mode !== 'lectures';
  document.getElementById('tab-split').classList.toggle('active', mode === 'split');
  document.getElementById('tab-graph').classList.toggle('active', mode === 'graph');
  document.getElementById('tab-lectures').classList.toggle('active', mode === 'lectures');

  const showToggle = mode === 'split';
  document.getElementById('toggle-dag-btn').style.display = showToggle ? '' : 'none';
  document.getElementById('toggle-dag-dot').style.display = showToggle ? '' : 'none';

  if (mode === 'lectures') {
    renderLectures();
  } else {
    renderDag(true);
  }
}

function setupDagInteractions() {
  const vp = document.getElementById('dag-viewport');
  vp.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.dag-floating')) return;
    dragging = true;
    dragMoved = false;
    dragStart = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 4) dragMoved = true;
    view.x = dragStart.vx + dx;
    view.y = dragStart.vy + dy;
    applyTransform();
  });
  window.addEventListener('pointerup', () => {
    dragging = false;
    setTimeout(() => { dragMoved = false; }, 20);
  });
  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = vp.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    const next = Math.min(2.2, Math.max(0.25, view.s * factor));
    view.x = mx - (mx - view.x) * (next / view.s);
    view.y = my - (my - view.y) * (next / view.s);
    view.s = next;
    applyTransform();
  }, { passive: false });

  document.getElementById('dag-zoom-in').addEventListener('click', () => { view.s = Math.min(2.2, view.s * 1.18); applyTransform(); });
  document.getElementById('dag-zoom-out').addEventListener('click', () => { view.s = Math.max(0.25, view.s / 1.18); applyTransform(); });
  document.getElementById('dag-fit').addEventListener('click', fitGraph);
  document.getElementById('dag-focus').addEventListener('click', focusActiveNode);
  document.getElementById('dag-expand').addEventListener('click', () => {
    if (mode === 'graph') setMode('split');
    else setMode('graph');
  });
  document.getElementById('track-select').addEventListener('change', (e) => {
    activeTrack = e.target.value;
    renderDag(true);
  });

  // Draggable split resizer
  const resizer = document.getElementById('resizer');
  let resizing = false;
  resizer.addEventListener('pointerdown', (e) => {
    resizing = true;
    resizer.classList.add('dragging');
    e.preventDefault();
  });
  window.addEventListener('pointermove', (e) => {
    if (!resizing) return;
    const w = window.innerWidth;
    const dagPx = Math.min(Math.max(320, w - e.clientX), w * 0.56);
    document.documentElement.style.setProperty('--dag-w', \`\${dagPx}px\`);
  });
  window.addEventListener('pointerup', () => {
    if (!resizing) return;
    resizing = false;
    resizer.classList.remove('dragging');
    focusActiveNode();
  });
}

function route() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  const h = location.hash || '';
  if (h === '#/graph') { setMode('graph'); return; }
  if (h === '#/lectures') { setMode('lectures'); return; }
  const m = h.match(/^#\\/concept\\/(.+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    if (byId.has(id)) activeId = id;
  }
  if (mode !== 'split') setMode('split');
  renderSidebar(document.getElementById('search-input').value);
  renderReader();
  renderDag(true);
}

async function init() {
  applyTheme();
  applyLang();
  const res = await fetch('./data/graph.json?v=3');
  graph = await res.json();
  for (const n of graph.nodes) byId.set(n.id, n);
  computeLayout();
  renderTrackSelect();
  setupDagInteractions();

  document.getElementById('search-input').addEventListener('input', (e) => renderSidebar(e.target.value));
  document.getElementById('menu-btn').addEventListener('click', () => {
    if (window.innerWidth <= 720) {
      document.getElementById('sidebar').classList.toggle('mobile-open');
    } else {
      document.getElementById('workspace').classList.toggle('sidebar-collapsed');
      setTimeout(() => { if (mode !== 'lectures') focusActiveNode(); }, 180);
    }
  });
  document.getElementById('toggle-dag-btn').addEventListener('click', () => {
    dagHidden = !dagHidden;
    document.getElementById('workspace').classList.toggle('dag-hidden', dagHidden);
    applyLang();
    if (!dagHidden) setTimeout(focusActiveNode, 40);
  });
  document.getElementById('tab-split').addEventListener('click', () => { location.hash = \`#/concept/\${encodeURIComponent(activeId)}\`; });
  document.getElementById('tab-graph').addEventListener('click', () => { location.hash = '#/graph'; });
  document.getElementById('tab-lectures').addEventListener('click', () => { location.hash = '#/lectures'; });
  document.getElementById('lang-btn').addEventListener('click', () => {
    lang = lang === 'en' ? 'zh' : 'en';
    applyLang();
    renderTrackSelect();
    renderSidebar(document.getElementById('search-input').value);
    renderReader();
    if (mode === 'lectures') renderLectures();
    else renderDag(false);
  });
  document.getElementById('theme-btn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    if (mode !== 'lectures') renderDag(false);
  });

  window.addEventListener('hashchange', route);
  route();
}

init();
`;

function buildLlms(nodes) {
  return [
    '# MIT 18.06 Linear Algebra Knowledge Graph (Gilbert Strang)',
    '',
    '- Interactive Workbench & DAG: https://yuze-li2026.github.io/linear-algebra-map/',
    '- Repository: https://github.com/Yuze-Li2026/linear-algebra-map',
    '',
    '## 30 Concepts (Ordered by Prerequisite Depth)',
    ...nodes.map((n) => `- [L${n.depth}] ${n.nameEn} (${n.name}) — ${n.file}`),
    '',
  ].join('\n');
}

const { nodes, edges } = parseConcepts();
const { tracks, lectures } = parseReadmeMetadata();

if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(join(OUT_DIR, 'data'), { recursive: true });
copyKatexVendor(OUT_DIR);
writeFileSync(join(OUT_DIR, 'data', 'graph.json'), JSON.stringify({ nodes, edges, tracks, lectures }));
writeFileSync(join(OUT_DIR, 'index.html'), INDEX_HTML);
writeFileSync(join(OUT_DIR, 'styles.css'), STYLES_CSS);
writeFileSync(join(OUT_DIR, 'app.js'), APP_JS);
writeFileSync(join(OUT_DIR, 'favicon.svg'), FAVICON_SVG);
writeFileSync(join(OUT_DIR, 'llms.txt'), buildLlms(nodes));
writeFileSync(join(OUT_DIR, '.nojekyll'), '');

const rawJson = JSON.stringify({ nodes, edges });
const katexCount = (rawJson.match(/katex-html/g) || []).length;
const katexErrs = (rawJson.match(/katex-error/g) || []).length;
if (katexErrs > 0) {
  console.error(`[build-site] Found ${katexErrs} KaTeX render errors!`);
  process.exit(1);
}
console.log(`[build-site] Zero-CDN 18.06 split workbench built -> ${OUT_DIR} | nodes=${nodes.length} | edges=${edges.length} | lectures=${lectures.length} | KaTeX=${katexCount} (0 errors)`);
