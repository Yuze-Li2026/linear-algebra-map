#!/usr/bin/env node
/**
 * Zero-CDN, reading-first academic monograph + full-width toggleable DAG builder
 * for MIT 18.06 Linear Algebra (Gilbert Strang).
 * Pre-renders all Markdown & KaTeX equations at build time and bundles KaTeX CSS/fonts locally.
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

const EN_NAMES = {
  '线性方程组的几何': 'Geometry of Linear Equations',
  '高斯消元': 'Gaussian Elimination',
  '矩阵乘法与逆矩阵': 'Matrix Multiplication & Inverses',
  'LU分解': 'LU Decomposition',
  '转置与置换矩阵': 'Transposes & Permutations',
  '向量空间与子空间': 'Vector Spaces & Subspaces',
  '列空间与零空间': 'Column Space & Nullspace',
  '解的结构与秩': 'Complete Solution & Rank',
  '线性无关、基与维数': 'Independence, Basis & Dimension',
  '四个基本子空间': 'Four Fundamental Subspaces',
  '矩阵空间与秩一矩阵': 'Matrix Spaces & Rank-1 Matrices',
  '图与网络': 'Graphs & Networks',
  '正交性': 'Orthogonality',
  '投影': 'Projections',
  '最小二乘': 'Least Squares',
  'Gram-Schmidt正交化与QR分解': 'Gram-Schmidt & QR Decomposition',
  '行列式': 'Determinants',
  '特征值与特征向量': 'Eigenvalues & Eigenvectors',
  '对角化': 'Diagonalization',
  '差分方程与矩阵指数': 'Differential Equations & exp(At)',
  'Markov矩阵与稳态': 'Markov Matrices & Steady State',
  '傅里叶级数与正交基': 'Fourier Series & Orthogonal Bases',
  '对称矩阵与谱定理': 'Symmetric Matrices & Spectral Theorem',
  '正定矩阵': 'Positive Definite Matrices',
  '复数矩阵与快速傅里叶变换': 'Complex Matrices & FFT',
  '相似矩阵与Jordan标准形': 'Similar Matrices & Jordan Form',
  '奇异值分解': 'Singular Value Decomposition (SVD)',
  '线性变换': 'Linear Transformations',
  '基变换': 'Change of Basis',
  '左逆、右逆与伪逆': 'Left/Right Inverses & Pseudoinverse',
};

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
    const depSection = section(doc, '逻辑依赖');
    const succSection = section(doc, '后续概念');
    const resSection = section(doc, '课程资料');

    const prereqs = [];
    for (const line of depSection.split('\n')) {
      const isPrimary = line.includes('主要前置');
      for (const link of mdLinks(line)) {
        const target = decodeURIComponent(link.href.split('#')[0]).replace(/\.md$/, '');
        if (!target.startsWith('http') && validIds.has(target)) {
          prereqs.push({ id: target, primary: isPrimary });
        }
      }
    }

    const successors = mdLinks(succSection)
      .map((l) => decodeURIComponent(l.href.split('#')[0]).replace(/\.md$/, ''))
      .filter((t) => validIds.has(t));

    const lectures = mdLinks(resSection)
      .filter((l) => l.href.startsWith('http'))
      .map((l) => ({ label: l.label, url: l.href }));

    conceptMap.set(id, {
      id,
      name: id,
      nameEn: EN_NAMES[id] || id,
      file: `concepts/${file}`,
      definitionHtml: preRenderMd(section(doc, '一句话定义'), validIds),
      formulasHtml: preRenderMd(section(doc, '核心公式'), validIds),
      derivationHtml: preRenderMd(section(doc, '推导与说明'), validIds),
      exampleHtml: preRenderMd(section(doc, '例题与检验'), validIds),
      summaryHtml: preRenderMd(section(doc, '简要总结'), validIds),
      searchText: `${id} ${EN_NAMES[id] || ''} ${section(doc, '一句话定义')}`,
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
  nodes.sort((a, b) => a.depth - b.depth || a.id.localeCompare(b.id, 'zh-CN'));
  return { nodes, edges };
}

function parseReadmeMetadata() {
  const readme = read(join(ROOT, 'README.md'));
  const tracks = [];
  for (const row of section(readme, '从这里开始').split('\n')) {
    const m = row.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!m || m[1].startsWith('---') || m[1] === '学习目标') continue;
    const steps = mdLinks(m[2]).map((l) => decodeURIComponent(l.href).replace(/^concepts\//, '').replace(/\.md$/, ''));
    if (steps.length) tracks.push({ title: m[1].trim(), steps });
  }

  const lectures = [];
  for (const row of section(readme, '课程视频索引').split('\n')) {
    const m = row.match(/^\|\s*(\d+b?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!m) continue;
    const vid = mdLinks(m[2])[0];
    const concepts = mdLinks(m[3]).map((l) => decodeURIComponent(l.href).replace(/^concepts\//, '').replace(/\.md$/, ''));
    lectures.push({ id: m[1], title: vid ? vid.label : m[2].trim(), url: vid ? vid.href : '', concepts });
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
  <text x="32" y="45" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="38" fill="#faf9f5">λ</text>
</svg>
`;

const INDEX_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <title>MIT 18.06 · Linear Algebra</title>
  <meta name="description" content="30 structured Chinese study notes and prerequisite DAG for Gilbert Strang's MIT 18.06 Linear Algebra (Spring 2010), pre-rendered with KaTeX." />
  <link rel="canonical" href="https://yuze-li2026.github.io/linear-algebra-map/" />
  <link rel="stylesheet" href="./vendor/katex/katex.min.css" />
  <link rel="stylesheet" href="./styles.css?v=2" />
</head>
<body>
  <header class="topbar">
    <div class="topbar-left">
      <button id="menu-btn" class="text-btn menu-btn" type="button">目录</button>
      <a class="book-title" href="#/concept/%E7%BA%BF%E6%80%A7%E6%96%B9%E7%A8%8B%E7%BB%84%E7%9A%84%E5%87%A0%E4%BD%95">
        <span class="book-num">MIT 18.06</span>
        <span class="book-sep">·</span>
        <span data-i18n="bookName">线性代数笔记</span>
      </a>
    </div>
    <nav class="topbar-nav">
      <button id="mode-notes" class="nav-tab active" type="button" data-i18n="tabNotes">正文阅读</button>
      <button id="mode-graph" class="nav-tab" type="button" data-i18n="tabGraph">依赖图谱</button>
      <button id="lectures-btn" class="nav-tab" type="button" data-i18n="tabVideos">35 讲视频</button>
    </nav>
    <div class="topbar-right">
      <button id="lang-btn" class="text-btn" type="button">EN</button>
      <span class="dot">·</span>
      <button id="theme-btn" class="text-btn" type="button" aria-label="Theme">◐</button>
      <span class="dot">·</span>
      <a class="text-link" href="https://github.com/Yuze-Li2026/linear-algebra-map" target="_blank" rel="noopener">GitHub</a>
    </div>
  </header>

  <div id="notes-view" class="shell">
    <aside id="sidebar" class="sidebar" aria-label="Concepts">
      <div class="side-search">
        <input id="search-input" type="search" autocomplete="off" placeholder="筛选 30 个概念…" />
      </div>
      <div class="side-meta">
        <span data-i18n="conceptsLabel">30 个概念</span>
        <span id="mastery-count" class="mono">0 / 30</span>
      </div>
      <nav id="concept-nav"></nav>
    </aside>

    <main id="reader" class="reader" tabindex="-1"></main>
  </div>

  <section id="graph-view" class="graph-view" hidden>
    <div class="graph-toolbar">
      <div id="track-links" class="track-links"></div>
      <div class="graph-controls">
        <button id="zoom-out" class="text-btn" type="button">−</button>
        <button id="zoom-fit" class="text-btn" type="button" data-i18n="fitBtn">重置</button>
        <button id="zoom-in" class="text-btn" type="button">+</button>
      </div>
    </div>
    <div id="graph-viewport" class="graph-viewport">
      <svg id="dag-svg" class="dag-svg"></svg>
    </div>
    <div id="graph-status" class="graph-status"></div>
  </section>

  <dialog id="lectures-dialog" class="modal">
    <div class="modal-head">
      <strong data-i18n="modalTitle">MIT 18.06 (Spring 2010) 课程视频索引</strong>
      <form method="dialog"><button class="text-btn" aria-label="Close">✕</button></form>
    </div>
    <div id="lectures-table-wrap" class="modal-body"></div>
  </dialog>

  <script type="module" src="./app.js?v=2"></script>
</body>
</html>
`;

const STYLES_CSS = `:root {
  --bg: #faf9f5;
  --surface: #ffffff;
  --tint: #f3f0e8;
  --rule: #e4dfd4;
  --ink: #1a1917;
  --ink-2: #57534e;
  --ink-3: #857f76;
  --accent: #1b365d;
  --teal: #1d5b54;
  --burgundy: #7c2d12;
  --edge: #d1cbc0;
  --font-serif: "Iowan Old Style", "Palatino Linotype", Georgia, "Songti SC", "Noto Serif SC", serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
[data-theme="dark"] {
  --bg: #121418;
  --surface: #181b21;
  --tint: #1b1f27;
  --rule: #282d37;
  --ink: #e7e5e0;
  --ink-2: #a8a39b;
  --ink-3: #78736b;
  --accent: #8fb4e8;
  --teal: #6cc5b8;
  --burgundy: #e09f6d;
  --edge: #353c48;
}

* { box-sizing: border-box; }
body {
  margin: 0;
  border-top: 2px solid var(--accent);
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 15.5px;
  line-height: 1.82;
  -webkit-font-smoothing: antialiased;
}
a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, currentColor 32%, transparent);
}
a:hover { text-decoration-color: currentColor; }
.mono { font-family: var(--font-mono); font-size: 12px; color: var(--ink-3); }

.topbar {
  position: sticky; top: 0; z-index: 30;
  height: 52px; padding: 0 24px;
  background: var(--bg); border-bottom: 1px solid var(--rule);
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
}
.topbar-left, .topbar-right, .topbar-nav { display: flex; align-items: center; gap: 12px; }
.book-title {
  font-family: var(--font-serif); font-size: 16px; color: var(--ink); text-decoration: none;
  display: inline-flex; align-items: baseline; gap: 7px;
}
.book-num { font-weight: 600; }
.book-sep, .dot { color: var(--ink-3); opacity: 0.6; }

.nav-tab {
  background: none; border: none; padding: 15px 4px; font: inherit; font-size: 13.8px;
  color: var(--ink-2); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px;
}
.nav-tab:hover { color: var(--ink); }
.nav-tab.active { color: var(--accent); font-weight: 600; border-bottom-color: var(--accent); }

.text-btn, .text-link {
  background: none; border: none; padding: 0; font: inherit; font-size: 13.5px;
  color: var(--ink-2); cursor: pointer; text-decoration: none;
}
.text-btn:hover, .text-link:hover { color: var(--ink); }
.menu-btn { display: none; }

/* Reading-First Monograph Layout */
.shell {
  max-width: 1180px; margin: 0 auto;
  display: grid; grid-template-columns: 256px minmax(0, 1fr);
  min-height: calc(100vh - 54px);
}
.sidebar {
  border-right: 1px solid var(--rule);
  padding: 18px 14px 40px;
  position: sticky; top: 52px; height: calc(100vh - 52px); overflow-y: auto;
}
.side-search input {
  width: 100%; padding: 6px 10px; border: 1px solid var(--rule); border-radius: 5px;
  background: var(--surface); color: var(--ink); font-size: 13px; outline: none; margin-bottom: 12px;
}
.side-search input:focus { border-color: var(--accent); }
.side-meta {
  display: flex; justify-content: space-between; align-items: baseline;
  padding: 0 6px 8px; margin-bottom: 10px; border-bottom: 1px solid var(--rule);
  font-size: 11.5px; color: var(--ink-3); letter-spacing: 0.04em; text-transform: uppercase;
}
.layer-group { margin-bottom: 12px; }
.layer-label {
  font-family: var(--font-mono); font-size: 11px; color: var(--ink-3); padding: 2px 6px;
}
.nav-item {
  display: flex; align-items: baseline; gap: 6px; padding: 5px 7px; border-radius: 5px;
  font-size: 13.4px; color: var(--ink-2); text-decoration: none; line-height: 1.4;
}
.nav-item:hover { color: var(--ink); background: var(--tint); }
.nav-item.active { color: var(--accent); font-weight: 600; background: var(--tint); }
.nav-check { margin-left: auto; color: var(--accent); font-size: 11.5px; }

.reader {
  max-width: 780px; width: 100%; margin: 0 auto;
  padding: 36px 46px 84px; min-width: 0;
}
.concept-head {
  padding-bottom: 18px; margin-bottom: 24px; border-bottom: 1px solid var(--rule);
  display: flex; justify-content: space-between; align-items: flex-start; gap: 16px;
}
.concept-meta { font-family: var(--font-mono); font-size: 12px; color: var(--ink-3); margin-bottom: 4px; }
.concept-head h1 { font-family: var(--font-serif); font-size: 29px; font-weight: 600; margin: 0 0 3px; line-height: 1.25; }
.concept-en { font-size: 14px; color: var(--ink-3); }
.head-actions { display: flex; gap: 14px; font-size: 13px; flex-shrink: 0; padding-top: 6px; }
.head-actions button, .head-actions a {
  background: none; border: none; padding: 0; font: inherit; color: var(--ink-2); cursor: pointer; text-decoration: none;
}
.head-actions button:hover, .head-actions a:hover { color: var(--accent); }
.head-actions button.done { color: var(--accent); font-weight: 600; }

.def-lead {
  border-left: 2.5px solid var(--accent); background: var(--tint);
  padding: 12px 18px; margin: 0 0 24px; font-size: 15.5px;
}
.def-lead p:last-child { margin-bottom: 0; }

/* Compact Local Dependency Matrix inside Reader */
.dep-strip {
  display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
  padding: 14px 0; margin-bottom: 26px;
  border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule);
  font-size: 13.8px;
}
.dep-col-label {
  font-size: 11.5px; color: var(--ink-3); letter-spacing: 0.03em; margin-bottom: 6px;
}
.dep-links { display: flex; flex-wrap: wrap; gap: 6px 14px; }
.dep-links a { text-decoration: underline; }
.dep-links .primary-dep { font-weight: 600; }

.sec { margin-bottom: 28px; }
.sec h2 {
  font-family: var(--font-serif); font-size: 18.5px; font-weight: 600;
  margin: 0 0 12px; color: var(--ink);
}
.md p { margin: 0 0 14px; }
.md ul, .md ol { padding-left: 22px; margin: 0 0 14px; }
.math-display { overflow-x: auto; padding: 8px 0; margin: 12px 0; text-align: center; }
.katex { font-size: 1.04em; }

.lec-row { display: flex; flex-wrap: wrap; gap: 8px 16px; font-size: 14px; }

/* Full-Width Clean Paper DAG View */
.graph-view {
  display: flex; flex-direction: column; height: calc(100vh - 54px); background: var(--bg);
}
.graph-view[hidden] { display: none; }
.graph-toolbar {
  padding: 10px 24px; border-bottom: 1px solid var(--rule);
  display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;
}
.track-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 13.2px; }
.track-btn {
  background: none; border: none; padding: 0 0 2px; font: inherit; color: var(--ink-2);
  cursor: pointer; border-bottom: 1.5px solid transparent;
}
.track-btn:hover { color: var(--ink); }
.track-btn.active { color: var(--accent); font-weight: 600; border-bottom-color: var(--accent); }
.graph-controls { display: flex; gap: 12px; }

.graph-viewport { flex: 1; min-height: 0; overflow: hidden; cursor: grab; }
.graph-viewport:active { cursor: grabbing; }
.dag-svg { width: 100%; height: 100%; display: block; user-select: none; }

.dag-edge { fill: none; stroke: var(--edge); stroke-width: 1.3; transition: opacity 0.15s; }
.dag-edge.secondary { stroke-dasharray: 4 3; }
.dag-edge.dim { opacity: 0.16; }
.dag-edge.pre { stroke: var(--accent); stroke-width: 2; opacity: 0.95; }
.dag-edge.suc { stroke: var(--teal); stroke-width: 2; opacity: 0.95; }
.dag-edge.track { stroke: var(--burgundy); stroke-width: 2.2; opacity: 0.95; }

.dag-node { cursor: pointer; transition: opacity 0.15s; }
.dag-node.dim { opacity: 0.28; }
.dag-node rect.card { fill: var(--surface); stroke: var(--rule); stroke-width: 1.2; rx: 6; }
.dag-node:hover rect.card { stroke: var(--accent); stroke-width: 1.8; }
.dag-node.selected rect.card { fill: var(--tint); stroke: var(--burgundy); stroke-width: 2; }
.dag-node.pre rect.card { fill: var(--tint); stroke: var(--accent); stroke-width: 1.6; }
.dag-node.suc rect.card { fill: var(--tint); stroke: var(--teal); stroke-width: 1.6; }
.dag-node.track rect.card { fill: var(--tint); stroke: var(--burgundy); stroke-width: 1.8; }
.dag-node text.title { fill: var(--ink); font-size: 12.5px; font-weight: 500; }
.dag-node text.sub { fill: var(--ink-3); font-size: 10.5px; font-family: var(--font-mono); }

.graph-status {
  padding: 10px 24px; border-top: 1px solid var(--rule); background: var(--surface);
  display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: 13.8px;
}

/* Modal */
.modal {
  border: 1px solid var(--rule); border-radius: 8px; padding: 0;
  background: var(--surface); color: var(--ink);
  width: min(760px, 92vw); max-height: 80vh; overflow: hidden;
}
.modal::backdrop { background: rgba(15, 18, 24, 0.5); }
.modal-head { display: flex; justify-content: space-between; align-items: center; padding: 12px 18px; border-bottom: 1px solid var(--rule); }
.modal-body { padding: 12px 18px 20px; overflow-y: auto; max-height: calc(80vh - 52px); }
.lec-table { width: 100%; border-collapse: collapse; font-size: 13.6px; }
.lec-table th, .lec-table td { border-bottom: 1px solid var(--rule); padding: 8px 10px; text-align: left; }
.lec-table th { font-weight: 600; color: var(--ink-2); }

@media (max-width: 860px) {
  .menu-btn { display: inline; }
  .shell { grid-template-columns: 1fr; }
  .sidebar {
    position: fixed; left: 0; top: 52px; bottom: 0; width: 268px; z-index: 40;
    background: var(--bg); transform: translateX(-100%); transition: transform 0.2s ease;
  }
  .sidebar.open { transform: translateX(0); }
  .reader { padding: 24px 20px 64px; }
  .dep-strip { grid-template-columns: 1fr; }
}
`;

const APP_JS = `const K_DONE = 'la1806_done_v1';
const K_THEME = 'la1806_theme_v1';
const K_LANG = 'la1806_lang_v1';

const I18N = {
  zh: {
    bookName: '线性代数笔记',
    tabNotes: '正文阅读',
    tabGraph: '依赖图谱',
    tabVideos: '35 讲视频',
    conceptsLabel: '30 个概念',
    fitBtn: '重置视图',
    modalTitle: 'MIT 18.06 (Spring 2010) 35 讲视频索引',
    searchPh: '筛选 30 个概念…',
    allTrack: '全部',
    prereq: '前置依赖',
    next: '后续概念',
    none: '起点概念',
    endCap: '综合收束概念',
    formulas: '核心公式',
    derivation: '推导与说明',
    example: '例题与检验',
    summary: '简要总结',
    ocw: 'MIT OCW 课程资料',
    markDone: '标记已掌握',
    markedDone: '✓ 已掌握',
    openNote: '阅读该篇笔记 →',
    viewInDag: '在图谱中定位',
    source: 'GitHub',
  },
  en: {
    bookName: 'Linear Algebra',
    tabNotes: 'Notes',
    tabGraph: 'DAG Graph',
    tabVideos: '35 Lectures',
    conceptsLabel: '30 Concepts',
    fitBtn: 'Reset View',
    modalTitle: 'MIT 18.06 (Spring 2010) — 35 OCW Lectures',
    searchPh: 'Filter 30 concepts…',
    allTrack: 'All',
    prereq: 'Prerequisites',
    next: 'Unlocks Next',
    none: 'Root concept',
    endCap: 'Capstone concept',
    formulas: 'Canonical Equations',
    derivation: 'Derivation & Notes',
    example: 'Worked Example',
    summary: 'Summary',
    ocw: 'MIT OCW Lectures',
    markDone: 'Mark Mastered',
    markedDone: '✓ Mastered',
    openNote: 'Open Concept Note →',
    viewInDag: 'Locate in DAG',
    source: 'GitHub',
  },
};

let data = null;
let byId = new Map();
let adjPre = new Map();
let adjSuc = new Map();
let selectedId = '奇异值分解';
let mode = 'notes';
let activeTrackIdx = -1;
let filterQuery = '';
let doneSet = new Set(JSON.parse(localStorage.getItem(K_DONE) || '[]'));
let lang = localStorage.getItem(K_LANG) || 'zh';
let theme = localStorage.getItem(K_THEME) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

let vb = { x: 0, y: 0, w: 2200, h: 720 };
let initVb = { ...vb };
let drag = null;

const t = (k) => (I18N[lang] || I18N.zh)[k] || k;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function applyTheme() { document.documentElement.setAttribute('data-theme', theme); localStorage.setItem(K_THEME, theme); }
function applyLang() {
  localStorage.setItem(K_LANG, lang);
  document.getElementById('lang-btn').textContent = lang === 'zh' ? 'EN' : '中文';
  document.getElementById('search-input').placeholder = t('searchPh');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
}

function updateMastery() {
  const n = data.nodes.filter((x) => doneSet.has(x.id)).length;
  document.getElementById('mastery-count').textContent = \`\${n} / \${data.nodes.length}\`;
}

function renderSidebar() {
  const q = filterQuery.trim().toLowerCase();
  const layers = new Map();
  for (const n of data.nodes) {
    if (q && !n.searchText.toLowerCase().includes(q)) continue;
    if (!layers.has(n.depth)) layers.set(n.depth, []);
    layers.get(n.depth).push(n);
  }
  let html = '';
  for (const [depth, items] of layers) {
    html += \`<div class="layer-group"><div class="layer-label">L\${depth}</div>\`;
    for (const n of items) {
      html += \`<a class="nav-item \${n.id === selectedId ? 'active' : ''}" href="#/concept/\${encodeURIComponent(n.id)}">
        <span>\${esc(lang === 'en' ? n.nameEn : n.name)}</span>
        \${doneSet.has(n.id) ? '<span class="nav-check">✓</span>' : ''}
      </a>\`;
    }
    html += '</div>';
  }
  document.getElementById('concept-nav').innerHTML = html;
}

function renderReader() {
  const c = byId.get(selectedId) || data.nodes[0];
  if (!c) return;
  const isDone = doneSet.has(c.id);
  const ghUrl = \`https://github.com/Yuze-Li2026/linear-algebra-map/blob/main/\${encodeURI(c.file)}\`;

  const preHtml = c.prereqs.length
    ? c.prereqs.map((p) => \`<a class="\${p.primary ? 'primary-dep' : ''}" href="#/concept/\${encodeURIComponent(p.id)}">\${esc(lang === 'en' ? (byId.get(p.id)?.nameEn || p.id) : p.id)}</a>\`).join('')
    : \`<span style="color:var(--ink-3)">\${t('none')}</span>\`;

  const sucHtml = c.successors.length
    ? c.successors.map((sid) => \`<a href="#/concept/\${encodeURIComponent(sid)}">\${esc(lang === 'en' ? (byId.get(sid)?.nameEn || sid) : sid)}</a>\`).join('')
    : \`<span style="color:var(--ink-3)">\${t('endCap')}</span>\`;

  document.getElementById('reader').innerHTML = \`
    <header class="concept-head">
      <div>
        <div class="concept-meta">MIT 18.06 · L\${c.depth}</div>
        <h1>\${esc(c.name)}</h1>
        <div class="concept-en">\${esc(c.nameEn)}</div>
      </div>
      <div class="head-actions">
        <button id="loc-dag-btn" type="button">\${t('viewInDag')}</button>
        <button id="done-btn" class="\${isDone ? 'done' : ''}" type="button">\${isDone ? t('markedDone') : t('markDone')}</button>
        <a href="\${ghUrl}" target="_blank" rel="noopener">\${t('source')} ↗</a>
      </div>
    </header>

    <div class="def-lead md">\${c.definitionHtml}</div>

    <div class="dep-strip">
      <div>
        <div class="dep-col-label">← \${t('prereq')}</div>
        <div class="dep-links">\${preHtml}</div>
      </div>
      <div>
        <div class="dep-col-label">\${t('next')} →</div>
        <div class="dep-links">\${sucHtml}</div>
      </div>
    </div>

    <section class="sec"><h2>\${t('formulas')}</h2><div class="md">\${c.formulasHtml}</div></section>
    <section class="sec"><h2>\${t('derivation')}</h2><div class="md">\${c.derivationHtml}</div></section>
    <section class="sec"><h2>\${t('example')}</h2><div class="md">\${c.exampleHtml}</div></section>
    <section class="sec"><h2>\${t('summary')}</h2><div class="def-lead md">\${c.summaryHtml}</div></section>
    <section class="sec">
      <h2>\${t('ocw')}</h2>
      <div class="lec-row">\${c.lectures.map((l) => \`<a href="\${esc(l.url)}" target="_blank" rel="noopener">\${esc(l.label)} ↗</a>\`).join('')}</div>
    </section>
  \`;

  document.getElementById('done-btn').addEventListener('click', () => {
    if (doneSet.has(c.id)) doneSet.delete(c.id);
    else doneSet.add(c.id);
    localStorage.setItem(K_DONE, JSON.stringify([...doneSet]));
    updateMastery();
    renderSidebar();
    renderReader();
  });
  document.getElementById('loc-dag-btn').addEventListener('click', () => setMode('graph'));
  document.title = \`\${c.name} · MIT 18.06\`;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function ancestorsOf(id) {
  const seen = new Set();
  const stack = [...(adjPre.get(id) || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (seen.has(cur)) continue;
    seen.add(cur);
    for (const p of adjPre.get(cur) || []) stack.push(p);
  }
  return seen;
}
function descendantsOf(id) {
  const seen = new Set();
  const stack = [...(adjSuc.get(id) || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (seen.has(cur)) continue;
    seen.add(cur);
    for (const n of adjSuc.get(cur) || []) stack.push(n);
  }
  return seen;
}

function drawDAG() {
  const svg = document.getElementById('dag-svg');
  const layers = new Map();
  for (const n of data.nodes) {
    if (!layers.has(n.depth)) layers.set(n.depth, []);
    layers.get(n.depth).push(n);
  }
  const colW = 225, nodeW = 182, nodeH = 48, rowGap = 24;
  const maxRows = Math.max(...[...layers.values()].map((a) => a.length));
  const totalH = Math.max(540, maxRows * (nodeH + rowGap) + 84);
  const totalW = layers.size * colW + 80;

  const pos = new Map();
  const depths = [...layers.keys()].sort((a, b) => a - b);
  depths.forEach((d, ci) => {
    const arr = layers.get(d);
    const colH = arr.length * nodeH + (arr.length - 1) * rowGap;
    const startY = (totalH - colH) / 2 + 16;
    arr.forEach((n, ri) => pos.set(n.id, { x: 40 + ci * colW, y: startY + ri * (nodeH + rowGap) }));
  });

  initVb = { x: 0, y: 0, w: totalW, h: totalH + 24 };
  if (!svg.dataset.ready) { vb = { ...initVb }; svg.dataset.ready = '1'; }
  svg.setAttribute('viewBox', \`\${vb.x} \${vb.y} \${vb.w} \${vb.h}\`);

  const preSet = ancestorsOf(selectedId);
  const sucSet = descendantsOf(selectedId);
  const trackSet = activeTrackIdx >= 0 ? new Set(data.tracks[activeTrackIdx].steps) : null;

  let out = '';
  depths.forEach((d, ci) => {
    out += \`<text x="\${40 + ci * colW + nodeW / 2}" y="22" text-anchor="middle" fill="var(--ink-3)" font-size="11" font-family="var(--font-mono)">L\${d}</text>\`;
  });

  for (const e of data.edges) {
    const p1 = pos.get(e.from), p2 = pos.get(e.to);
    if (!p1 || !p2) continue;
    const x1 = p1.x + nodeW, y1 = p1.y + nodeH / 2, x2 = p2.x, y2 = p2.y + nodeH / 2;
    const dx = Math.max(36, (x2 - x1) * 0.48);
    let cls = 'dag-edge' + (e.primary ? '' : ' secondary');
    if (trackSet) cls += (trackSet.has(e.from) && trackSet.has(e.to)) ? ' track' : ' dim';
    else if ((e.to === selectedId || preSet.has(e.to)) && (preSet.has(e.from) || e.from === selectedId)) cls += ' pre';
    else if ((e.from === selectedId || sucSet.has(e.from)) && (sucSet.has(e.to) || e.to === selectedId)) cls += ' suc';
    else cls += ' dim';
    out += \`<path class="\${cls}" d="M \${x1} \${y1} C \${x1 + dx} \${y1}, \${x2 - dx} \${y2}, \${x2} \${y2}" />\`;
  }

  for (const n of data.nodes) {
    const p = pos.get(n.id);
    let cls = 'dag-node';
    if (trackSet) cls += n.id === selectedId ? ' selected' : trackSet.has(n.id) ? ' track' : ' dim';
    else if (n.id === selectedId) cls += ' selected';
    else if (preSet.has(n.id)) cls += ' pre';
    else if (sucSet.has(n.id)) cls += ' suc';
    else cls += ' dim';

    const label = lang === 'en' ? n.nameEn : n.name;
    const shortL = label.length > 21 ? label.slice(0, 20) + '…' : label;
    out += \`<g class="\${cls}" data-id="\${esc(n.id)}" transform="translate(\${p.x}, \${p.y})">
      <rect class="card" width="\${nodeW}" height="\${nodeH}" />
      <text class="title" x="11" y="21">\${esc(shortL)}</text>
      <text class="sub" x="11" y="38">L\${n.depth} · \${n.prereqs.length}→\${n.successors.length}\${doneSet.has(n.id) ? ' · ✓' : ''}</text>
    </g>\`;
  }

  svg.innerHTML = out;
  svg.querySelectorAll('.dag-node').forEach((g) => {
    g.addEventListener('click', (ev) => {
      ev.stopPropagation();
      selectedId = g.dataset.id;
      drawDAG();
      renderGraphStatus();
    });
    g.addEventListener('dblclick', (ev) => {
      ev.stopPropagation();
      location.hash = \`#/concept/\${encodeURIComponent(g.dataset.id)}\`;
      setMode('notes');
    });
  });
  renderGraphStatus();
}

function renderGraphStatus() {
  const c = byId.get(selectedId);
  if (!c) return;
  document.getElementById('graph-status').innerHTML = \`
    <div><strong>\${esc(lang === 'en' ? c.nameEn : c.name)}</strong> <span class="mono" style="margin-left:8px;">L\${c.depth} · \${c.prereqs.length} prereqs · \${c.successors.length} next</span></div>
    <a href="#/concept/\${encodeURIComponent(c.id)}" id="open-note-link">\${t('openNote')}</a>
  \`;
  document.getElementById('open-note-link').addEventListener('click', () => setMode('notes'));
}

function renderTracks() {
  const wrap = document.getElementById('track-links');
  let html = \`<button class="track-btn \${activeTrackIdx === -1 ? 'active' : ''}" data-i="-1">\${t('allTrack')}</button>\`;
  data.tracks.forEach((tr, i) => {
    html += \`<button class="track-btn \${activeTrackIdx === i ? 'active' : ''}" data-i="\${i}">\${esc(tr.title)}</button>\`;
  });
  wrap.innerHTML = html;
  wrap.querySelectorAll('.track-btn').forEach((b) => {
    b.addEventListener('click', () => {
      activeTrackIdx = Number(b.dataset.i);
      if (activeTrackIdx >= 0 && data.tracks[activeTrackIdx].steps.length) selectedId = data.tracks[activeTrackIdx].steps[0];
      renderTracks();
      drawDAG();
    });
  });
}

function setMode(nextMode) {
  mode = nextMode;
  document.getElementById('notes-view').hidden = (mode !== 'notes');
  document.getElementById('graph-view').hidden = (mode !== 'graph');
  document.getElementById('mode-notes').classList.toggle('active', mode === 'notes');
  document.getElementById('mode-graph').classList.toggle('active', mode === 'graph');
  if (mode === 'graph') drawDAG();
  else { renderSidebar(); renderReader(); }
}

function setupPanZoom() {
  const vp = document.getElementById('graph-viewport');
  const svg = document.getElementById('dag-svg');
  const applyVb = () => svg.setAttribute('viewBox', \`\${vb.x} \${vb.y} \${vb.w} \${vb.h}\`);
  vp.addEventListener('mousedown', (e) => { if (!e.target.closest('.dag-node')) drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y }; });
  window.addEventListener('mousemove', (e) => {
    if (!drag) return;
    const rect = svg.getBoundingClientRect();
    vb.x = drag.vx - (e.clientX - drag.x) * (vb.w / rect.width);
    vb.y = drag.vy - (e.clientY - drag.y) * (vb.h / rect.height);
    applyVb();
  });
  window.addEventListener('mouseup', () => { drag = null; });
  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    const f = e.deltaY > 0 ? 1.1 : 0.9;
    const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2;
    vb.w = Math.min(3400, Math.max(520, vb.w * f));
    vb.h = Math.min(2000, Math.max(300, vb.h * f));
    vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; applyVb();
  }, { passive: false });
  document.getElementById('zoom-in').addEventListener('click', () => { const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2; vb.w *= 0.85; vb.h *= 0.85; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; applyVb(); });
  document.getElementById('zoom-out').addEventListener('click', () => { const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2; vb.w *= 1.18; vb.h *= 1.18; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; applyVb(); });
  document.getElementById('zoom-fit').addEventListener('click', () => { vb = { ...initVb }; applyVb(); });
}

function renderLecturesModal() {
  const wrap = document.getElementById('lectures-table-wrap');
  wrap.innerHTML = \`<table class="lec-table">
    <thead><tr><th>#</th><th>Lecture</th><th>Concepts</th></tr></thead>
    <tbody>
      \${data.lectures.map((l) => \`<tr>
        <td class="mono">\${esc(l.id)}</td>
        <td><a href="\${esc(l.url)}" target="_blank" rel="noopener">\${esc(l.title)}</a></td>
        <td>\${l.concepts.length ? l.concepts.map((cid) => \`<a href="#/concept/\${encodeURIComponent(cid)}" data-close="1">\${esc(cid)}</a>\`).join(' · ') : '<span style="color:var(--ink-3)">Review</span>'}</td>
      </tr>\`).join('')}
    </tbody>
  </table>\`;
  wrap.querySelectorAll('[data-close]').forEach((a) => a.addEventListener('click', () => { document.getElementById('lectures-dialog').close(); setMode('notes'); }));
}

function route() {
  document.getElementById('sidebar').classList.remove('open');
  const m = location.hash.match(/^#\\/concept\\/(.+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    if (byId.has(id)) selectedId = id;
  }
  if (mode === 'graph') drawDAG();
  else { renderSidebar(); renderReader(); }
}

async function init() {
  applyTheme();
  applyLang();
  const res = await fetch('./data/graph.json?v=2');
  data = await res.json();
  for (const n of data.nodes) { byId.set(n.id, n); adjPre.set(n.id, []); adjSuc.set(n.id, []); }
  for (const e of data.edges) { adjPre.get(e.to)?.push(e.from); adjSuc.get(e.from)?.push(e.to); }

  updateMastery();
  renderTracks();
  renderLecturesModal();
  setupPanZoom();

  document.getElementById('search-input').addEventListener('input', (e) => { filterQuery = e.target.value; renderSidebar(); });
  document.getElementById('mode-notes').addEventListener('click', () => setMode('notes'));
  document.getElementById('mode-graph').addEventListener('click', () => setMode('graph'));
  document.getElementById('lectures-btn').addEventListener('click', () => document.getElementById('lectures-dialog').showModal());
  document.getElementById('menu-btn').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
  document.getElementById('theme-btn').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); });
  document.getElementById('lang-btn').addEventListener('click', () => { lang = lang === 'zh' ? 'en' : 'zh'; applyLang(); renderTracks(); route(); });

  window.addEventListener('hashchange', route);
  route();
}

init();
`;

function buildLlmsTxt(nodes, edges) {
  return [
    '# MIT 18.06 Linear Algebra Knowledge Graph (Gilbert Strang)',
    '',
    `- Online Reader & DAG: https://yuze-li2026.github.io/linear-algebra-map/`,
    `- Repository: https://github.com/Yuze-Li2026/linear-algebra-map`,
    `- Concepts: ${nodes.length} (${edges.length} verified edges)`,
    '',
    ...nodes.map((n) => `- [L${n.depth}] ${n.name} (${n.nameEn})`),
  ].join('\n') + '\n';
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
writeFileSync(join(OUT_DIR, 'llms.txt'), buildLlmsTxt(nodes, edges));
writeFileSync(join(OUT_DIR, '.nojekyll'), '');

const katexHits = nodes.reduce((s, n) => s + ((n.formulasHtml + n.derivationHtml).match(/class="katex"/g) || []).length, 0);
console.log(`[build-site] Zero-CDN 18.06 monograph built -> ${OUT_DIR} | concepts=${nodes.length} | edges=${edges.length} | pre-rendered KaTeX=${katexHits}`);
