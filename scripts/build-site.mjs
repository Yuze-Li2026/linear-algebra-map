#!/usr/bin/env node
/**
 * Zero-dependency static site builder for MIT 18.06 Linear Algebra Knowledge Graph.
 * Parses `concepts/*.md` & `README.md` dynamically — adding Concept 31+ updates
 * the interactive prerequisite DAG & KaTeX reader automatically.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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

function parseConcepts() {
  const files = readdirSync(CONCEPTS_DIR).filter((f) => f.endsWith('.md')).sort();
  const conceptMap = new Map();

  for (const file of files) {
    const id = file.slice(0, -3);
    const full = join(CONCEPTS_DIR, file);
    const doc = read(full);

    const depSection = section(doc, '逻辑依赖');
    const succSection = section(doc, '后续概念');
    const resSection = section(doc, '课程资料');

    const prereqs = [];
    for (const line of depSection.split('\n')) {
      const isPrimary = line.includes('主要前置');
      for (const link of mdLinks(line)) {
        const target = decodeURIComponent(link.href.split('#')[0]).replace(/\.md$/, '');
        if (!target.startsWith('http')) {
          prereqs.push({ id: target, primary: isPrimary });
        }
      }
    }

    const successors = mdLinks(succSection)
      .map((l) => decodeURIComponent(l.href.split('#')[0]).replace(/\.md$/, ''))
      .filter((t) => !t.startsWith('http'));

    const lectures = mdLinks(resSection)
      .filter((l) => l.href.startsWith('http'))
      .map((l) => ({ label: l.label, url: l.href }));

    conceptMap.set(id, {
      id,
      name: id,
      nameEn: EN_NAMES[id] || id,
      file: `concepts/${file}`,
      definition: section(doc, '一句话定义'),
      formulas: section(doc, '核心公式'),
      derivation: section(doc, '推导与说明'),
      example: section(doc, '例题与检验'),
      summary: section(doc, '简要总结'),
      prereqs,
      successors,
      lectures,
      body: doc,
    });
  }

  // Compute topological depth (longest path from roots)
  const depths = new Map();
  const visiting = new Set();
  function getDepth(id) {
    if (depths.has(id)) return depths.get(id);
    if (visiting.has(id)) throw new Error(`Cycle detected involving ${id}`);
    visiting.add(id);
    const node = conceptMap.get(id);
    const pDepths = (node?.prereqs || [])
      .filter((p) => conceptMap.has(p.id))
      .map((p) => getDepth(p.id));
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
    for (const p of c.prereqs) {
      if (conceptMap.has(p.id)) {
        edges.push({ from: p.id, to: id, primary: p.primary });
      }
    }
  }
  nodes.sort((a, b) => a.depth - b.depth || a.id.localeCompare(b.id, 'zh-CN'));
  return { nodes, edges };
}

function parseReadmeMetadata() {
  const readme = read(join(ROOT, 'README.md'));
  const tracks = [];
  const startSec = section(readme, '从这里开始');
  for (const row of startSec.split('\n')) {
    const m = row.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!m || m[1].startsWith('---') || m[1] === '学习目标') continue;
    const steps = mdLinks(m[2]).map((l) => decodeURIComponent(l.href).replace(/^concepts\//, '').replace(/\.md$/, ''));
    if (steps.length) tracks.push({ title: m[1].trim(), steps });
  }

  const lectures = [];
  const lecSec = section(readme, '课程视频索引');
  for (const row of lecSec.split('\n')) {
    const m = row.match(/^\|\s*(\d+b?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/);
    if (!m) continue;
    const vid = mdLinks(m[2])[0];
    const concepts = mdLinks(m[3]).map((l) => decodeURIComponent(l.href).replace(/^concepts\//, '').replace(/\.md$/, ''));
    lectures.push({
      id: m[1],
      title: vid ? vid.label : m[2].trim(),
      url: vid ? vid.href : '',
      concepts,
    });
  }
  return { tracks, lectures };
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="2" y="2" width="60" height="60" rx="12" fill="#1b3b6f"/>
  <text x="32" y="46" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="40" fill="#fcfbf9">λ</text>
</svg>
`;

const INDEX_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <title>MIT 18.06 Linear Algebra — Interactive Knowledge Graph &amp; DAG Reader</title>
  <meta name="description" content="Interactive prerequisite DAG and 30-concept KaTeX reader for Gilbert Strang's MIT 18.06 Linear Algebra (Spring 2010), with 66 verified dependency edges and 35 MIT OCW video links." />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="MIT 18.06 Linear Algebra — Interactive Knowledge Graph" />
  <meta property="og:description" content="Explore Gilbert Strang's MIT 18.06 as an interactive 30-node prerequisite DAG with live ancestor/descendant highlighting, KaTeX derivations, and MIT OCW lectures." />
  <meta property="og:url" content="https://yuze-li2026.github.io/linear-algebra-map/" />
  <link rel="canonical" href="https://yuze-li2026.github.io/linear-algebra-map/" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css" crossorigin="anonymous" />
  <link rel="stylesheet" href="./styles.css" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "MIT 18.06 Linear Algebra Knowledge Graph (Gilbert Strang)",
    "description": "Interactive 30-concept prerequisite DAG and self-contained Chinese study notes with derivations, worked examples, and 35 MIT OCW Spring 2010 lecture links.",
    "url": "https://yuze-li2026.github.io/linear-algebra-map/",
    "isAccessibleForFree": true,
    "inLanguage": ["zh-CN", "en"],
    "license": "https://opensource.org/licenses/MIT",
    "provider": { "@type": "Person", "name": "Yuze Li", "url": "https://yuze-li2026.github.io/" },
    "codeRepository": "https://github.com/Yuze-Li2026/linear-algebra-map"
  }
  </script>
</head>
<body>
  <header class="topbar">
    <div class="topbar-left">
      <a class="brand" href="#/">
        <span class="brand-mark">λ</span>
        <span class="brand-text">
          <strong>MIT 18.06</strong>
          <small data-i18n="subtitle">线性代数知识图谱</small>
        </span>
      </a>
      <nav class="eco-crumbs" aria-label="Curriculum ecosystem">
        <a href="https://yuze-li2026.github.io/" target="_blank" rel="noopener">Yuze Li Hub</a>
        <span>/</span>
        <a href="https://yuze-li2026.github.io/discrete-mathematics/" target="_blank" rel="noopener">6.042J Discrete Math</a>
        <span>/</span>
        <a href="https://yuze-li2026.github.io/machine-learning-dojo/" target="_blank" rel="noopener">ML Dojo</a>
      </nav>
    </div>
    <div class="topbar-right">
      <input id="search-input" class="search-input" type="search" autocomplete="off" placeholder="搜索 30 个线性代数概念… (/)" />
      <button id="lectures-btn" class="pill-btn" type="button" data-i18n="lecturesBtn">35 讲视频索引</button>
      <button id="lang-btn" class="pill-btn" type="button">EN</button>
      <button id="theme-btn" class="icon-btn" type="button" title="Toggle theme">◐</button>
      <a class="pill-btn" href="https://github.com/Yuze-Li2026/linear-algebra-map" target="_blank" rel="noopener">GitHub</a>
    </div>
  </header>

  <div class="tracks-bar">
    <span class="tracks-label" data-i18n="tracksLabel">学习路径高亮</span>
    <div id="tracks-pills" class="tracks-pills"></div>
    <div class="mastery-stat">
      <span data-i18n="mastered">已掌握</span>
      <strong id="mastery-count">0 / 30</strong>
    </div>
  </div>

  <div class="workspace">
    <section class="graph-pane" aria-label="Interactive prerequisite DAG">
      <div class="graph-hud">
        <div class="legend">
          <span class="leg"><i class="dot sel"></i><span data-i18n="legSel">当前选中</span></span>
          <span class="leg"><i class="dot pre"></i><span data-i18n="legPre">前置依赖链</span></span>
          <span class="leg"><i class="dot suc"></i><span data-i18n="legSuc">解锁后续概念</span></span>
          <span class="leg"><i class="dot done"></i><span data-i18n="legDone">已掌握</span></span>
        </div>
        <div class="zoom-controls">
          <button id="zoom-out" class="icon-btn" type="button" title="Zoom out">−</button>
          <button id="zoom-fit" class="pill-btn" type="button" data-i18n="fitBtn">重置视图</button>
          <button id="zoom-in" class="icon-btn" type="button" title="Zoom in">+</button>
        </div>
      </div>
      <div id="graph-viewport" class="graph-viewport">
        <svg id="dag-svg" class="dag-svg"></svg>
      </div>
    </section>

    <aside id="reader-pane" class="reader-pane" aria-label="Concept reader">
      <div id="reader-content" class="reader-content"></div>
    </aside>
  </div>

  <dialog id="lectures-dialog" class="modal">
    <div class="modal-head">
      <h2 data-i18n="modalTitle">MIT 18.06 (Spring 2010) 35 讲课程视频索引</h2>
      <form method="dialog"><button class="icon-btn" aria-label="Close">✕</button></form>
    </div>
    <div id="lectures-table-wrap" class="modal-body"></div>
  </dialog>

  <script src="https://cdn.jsdelivr.net/npm/marked@15.0.7/marked.min.js" crossorigin="anonymous"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js" crossorigin="anonymous"></script>
  <script type="module" src="./app.js"></script>
</body>
</html>
`;

const STYLES_CSS = `:root {
  --bg: #fcfbf9;
  --surface: #ffffff;
  --subtle: #f4f1ea;
  --border: #e4dfd5;
  --ink: #14181f;
  --ink-2: #4b5563;
  --ink-3: #6b7280;
  --accent: #1b3b6f;
  --accent-soft: #eaf0f8;
  --teal: #0f766e;
  --teal-soft: #e6f4f1;
  --terra: #9a3412;
  --terra-soft: #fdf0eb;
  --edge: #cbd5e1;
  --font-serif: Georgia, 'Noto Serif SC', 'Songti SC', serif;
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
[data-theme="dark"] {
  --bg: #0d1117;
  --surface: #161b22;
  --subtle: #1c222b;
  --border: #30363d;
  --ink: #e6edf3;
  --ink-2: #9da7b3;
  --ink-3: #7d8590;
  --accent: #6ba3ff;
  --accent-soft: rgba(107, 163, 255, 0.16);
  --teal: #34d399;
  --teal-soft: rgba(52, 211, 153, 0.15);
  --terra: #f59e0b;
  --terra-soft: rgba(245, 158, 11, 0.16);
  --edge: #3b4452;
}

* { box-sizing: border-box; }
body {
  margin: 0; height: 100vh; display: flex; flex-direction: column;
  background: var(--bg); color: var(--ink);
  font-family: var(--font-sans); font-size: 14.5px; line-height: 1.7;
  overflow: hidden;
}
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }

.topbar {
  height: 54px; padding: 0 16px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  background: var(--surface); border-bottom: 1px solid var(--border);
}
.topbar-left, .topbar-right { display: flex; align-items: center; gap: 10px; min-width: 0; }
.brand { display: flex; align-items: center; gap: 10px; color: var(--ink); text-decoration: none !important; }
.brand-mark {
  width: 32px; height: 32px; border-radius: 8px;
  background: var(--accent); color: #fcfbf9;
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-serif); font-style: italic; font-weight: 700; font-size: 20px;
}
[data-theme="dark"] .brand-mark { color: #0d1117; }
.brand-text { display: flex; flex-direction: column; line-height: 1.15; }
.brand-text strong { font-size: 14.5px; }
.brand-text small { font-size: 11.5px; color: var(--ink-3); }

.eco-crumbs {
  display: flex; align-items: center; gap: 6px; margin-left: 10px; padding-left: 10px;
  border-left: 1px solid var(--border); font-size: 12.2px; color: var(--ink-3); white-space: nowrap;
}
.eco-crumbs a { color: var(--ink-2); }

.search-input {
  width: 220px; padding: 6px 11px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--subtle); color: var(--ink); font-size: 13px; outline: none;
}
.search-input:focus { border-color: var(--accent); background: var(--surface); }

.icon-btn, .pill-btn {
  border: 1px solid var(--border); background: var(--surface); color: var(--ink);
  border-radius: 7px; cursor: pointer; font-size: 12.8px; height: 31px;
  display: inline-flex; align-items: center; justify-content: center; padding: 0 10px;
  text-decoration: none !important; white-space: nowrap;
}
.icon-btn { width: 31px; padding: 0; font-size: 15px; }
.icon-btn:hover, .pill-btn:hover { background: var(--subtle); border-color: var(--accent); color: var(--accent); }

.tracks-bar {
  flex-shrink: 0; padding: 7px 16px; background: var(--subtle); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; gap: 10px; overflow-x: auto;
}
.tracks-label { font-size: 11.5px; font-weight: 700; color: var(--ink-3); text-transform: uppercase; white-space: nowrap; }
.tracks-pills { display: flex; gap: 6px; flex-wrap: nowrap; }
.track-pill {
  border: 1px solid var(--border); background: var(--surface); color: var(--ink-2);
  border-radius: 99px; padding: 3px 11px; font-size: 12.2px; cursor: pointer; white-space: nowrap;
}
.track-pill:hover { border-color: var(--accent); color: var(--accent); }
.track-pill.active { background: var(--accent); border-color: var(--accent); color: #fcfbf9; }
[data-theme="dark"] .track-pill.active { color: #0d1117; }
.mastery-stat { margin-left: auto; font-size: 12.2px; color: var(--ink-2); white-space: nowrap; padding-left: 12px; }
.mastery-stat strong { color: var(--teal); font-family: var(--font-mono); margin-left: 4px; }

.workspace {
  flex: 1; min-height: 0;
  display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(360px, 0.95fr);
}

.graph-pane {
  position: relative; display: flex; flex-direction: column;
  border-right: 1px solid var(--border); background: var(--bg); min-width: 0; min-height: 0;
}
.graph-hud {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 8px 14px; border-bottom: 1px solid var(--border); background: var(--surface);
  flex-wrap: wrap;
}
.legend { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-size: 12px; color: var(--ink-2); }
.leg { display: inline-flex; align-items: center; gap: 5px; }
.dot { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
.dot.sel { background: var(--terra); }
.dot.pre { background: var(--accent); }
.dot.suc { background: var(--teal); }
.dot.done { background: #16a34a; border-radius: 50%; }
.zoom-controls { display: flex; gap: 6px; }

.graph-viewport {
  flex: 1; min-height: 0; overflow: hidden; cursor: grab; position: relative;
  background-image: radial-gradient(var(--border) 1px, transparent 1px);
  background-size: 22px 22px;
}
.graph-viewport:active { cursor: grabbing; }
.dag-svg { width: 100%; height: 100%; display: block; user-select: none; }

.dag-edge { fill: none; stroke: var(--edge); stroke-width: 1.5; transition: opacity 0.18s, stroke 0.18s; }
.dag-edge.secondary { stroke-dasharray: 4 3; }
.dag-edge.dim { opacity: 0.14; }
.dag-edge.pre { stroke: var(--accent); stroke-width: 2.3; opacity: 0.95; }
.dag-edge.suc { stroke: var(--teal); stroke-width: 2.3; opacity: 0.95; }
.dag-edge.track { stroke: var(--terra); stroke-width: 2.6; opacity: 0.95; }

.dag-node { cursor: pointer; transition: opacity 0.18s; }
.dag-node.dim { opacity: 0.25; }
.dag-node rect.card {
  fill: var(--surface); stroke: var(--border); stroke-width: 1.4; rx: 8;
}
.dag-node:hover rect.card { stroke: var(--accent); stroke-width: 2; }
.dag-node.selected rect.card { fill: var(--terra-soft); stroke: var(--terra); stroke-width: 2.4; }
.dag-node.pre rect.card { fill: var(--accent-soft); stroke: var(--accent); stroke-width: 2; }
.dag-node.suc rect.card { fill: var(--teal-soft); stroke: var(--teal); stroke-width: 2; }
.dag-node.track rect.card { fill: var(--terra-soft); stroke: var(--terra); stroke-width: 2; }
.dag-node text.title { fill: var(--ink); font-size: 12.5px; font-weight: 600; }
.dag-node text.sub { fill: var(--ink-3); font-size: 10px; font-family: var(--font-mono); }

.reader-pane {
  background: var(--surface); overflow-y: auto; min-width: 0; min-height: 0;
}
.reader-content { padding: 22px 26px 48px; }
.concept-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  padding-bottom: 14px; margin-bottom: 16px; border-bottom: 1px solid var(--border);
}
.concept-kicker { font-family: var(--font-mono); font-size: 11.5px; color: var(--teal); margin-bottom: 3px; }
.concept-head h1 { font-family: var(--font-serif); font-size: 24px; margin: 0 0 2px; line-height: 1.25; }
.concept-en { font-size: 13px; color: var(--ink-3); }

.mastery-btn {
  border: 1px solid var(--border); background: var(--subtle); color: var(--ink);
  border-radius: 8px; padding: 6px 12px; font-size: 12.5px; cursor: pointer; flex-shrink: 0;
}
.mastery-btn.done { background: var(--teal-soft); border-color: var(--teal); color: var(--teal); font-weight: 600; }

.sec-block { margin-bottom: 20px; }
.sec-label {
  font-size: 11.5px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
  color: var(--accent); margin-bottom: 8px; padding-bottom: 4px; border-bottom: 1px solid var(--border);
}
.def-box {
  background: var(--subtle); border-left: 3px solid var(--accent); border-radius: 0 8px 8px 0;
  padding: 11px 14px; font-size: 14.8px;
}
.math-block { overflow-x: auto; padding: 6px 0; margin: 10px 0; text-align: center; }

.chip-row { display: flex; flex-wrap: wrap; gap: 7px; }
.concept-chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 10px; border-radius: 99px; font-size: 12.6px; cursor: pointer;
  border: 1px solid var(--border); background: var(--subtle); color: var(--ink);
}
.concept-chip.pre { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
.concept-chip.suc { background: var(--teal-soft); border-color: var(--teal); color: var(--teal); }
.concept-chip.lec { background: var(--surface); border-color: var(--border); color: var(--ink); }
.concept-chip:hover { filter: brightness(0.95); text-decoration: none; }

.md-body p { margin: 0 0 11px; }
.md-body ul, .md-body ol { padding-left: 20px; margin: 0 0 11px; }

.modal {
  border: 1px solid var(--border); border-radius: 12px; padding: 0;
  background: var(--surface); color: var(--ink);
  width: min(820px, 94vw); max-height: 82vh; overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.35);
}
.modal::backdrop { background: rgba(0,0,0,0.45); }
.modal-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 18px; border-bottom: 1px solid var(--border);
}
.modal-head h2 { margin: 0; font-size: 16.5px; font-family: var(--font-serif); }
.modal-body { padding: 14px 18px 22px; overflow-y: auto; max-height: calc(82vh - 60px); }
.lec-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.lec-table th, .lec-table td { border-bottom: 1px solid var(--border); padding: 8px 10px; text-align: left; }
.lec-table th { background: var(--subtle); font-size: 12px; color: var(--ink-2); }

@media (max-width: 980px) {
  body { height: auto; overflow: auto; }
  .eco-crumbs { display: none; }
  .workspace { grid-template-columns: 1fr; }
  .graph-pane { height: 54vh; border-right: none; border-bottom: 1px solid var(--border); }
  .reader-pane { overflow: visible; }
  .search-input { width: 145px; }
}
`;

const APP_JS = `const STORAGE_DONE = 'la1806_done_v1';
const STORAGE_THEME = 'la1806_theme_v1';
const STORAGE_LANG = 'la1806_lang_v1';

const I18N = {
  zh: {
    subtitle: '线性代数知识图谱',
    lecturesBtn: '35 讲视频索引',
    tracksLabel: '学习路径',
    allTrack: '全部概念',
    mastered: '已掌握',
    legSel: '当前选中',
    legPre: '前置依赖链',
    legSuc: '后续解锁',
    legDone: '已掌握',
    fitBtn: '重置视图',
    modalTitle: 'MIT 18.06 (Spring 2010) 35 讲课程视频索引',
    searchPlaceholder: '搜索 30 个线性代数概念… (/)',
    secDef: '一句话定义',
    secFormulas: '核心公式',
    secDeriv: '推导与说明',
    secEx: '例题与检验',
    secPre: '直接前置依赖',
    secSuc: '后续解锁概念',
    secSum: '简要总结',
    secLec: 'MIT OCW 课程资料',
    markDone: '标记已掌握',
    markedDone: '✓ 已掌握',
    depthPrefix: '依赖深度 L',
    none: '无（起点概念）',
    noSuc: '终极综合概念',
    sourceBtn: 'GitHub 源码',
  },
  en: {
    subtitle: 'Linear Algebra Knowledge Graph',
    lecturesBtn: '35 OCW Lectures',
    tracksLabel: 'Study Tracks',
    allTrack: 'All Concepts',
    mastered: 'Mastered',
    legSel: 'Selected',
    legPre: 'Prerequisites',
    legSuc: 'Unlocked Next',
    legDone: 'Mastered',
    fitBtn: 'Reset View',
    modalTitle: 'MIT 18.06 (Spring 2010) — 35 Lecture Video Index',
    searchPlaceholder: 'Search 30 linear algebra concepts… (/)',
    secDef: 'One-Sentence Definition',
    secFormulas: 'Canonical Formulas',
    secDeriv: 'Derivation & Notes',
    secEx: 'Worked Example',
    secPre: 'Direct Prerequisites',
    secSuc: 'Unlocked Concepts',
    secSum: 'Key Takeaway',
    secLec: 'MIT OCW Resources',
    markDone: 'Mark Mastered',
    markedDone: '✓ Mastered',
    depthPrefix: 'Depth Layer L',
    none: 'None (Root Concept)',
    noSuc: 'Capstone Concept',
    sourceBtn: 'View Source',
  },
};

let data = null;
let byId = new Map();
let adjPre = new Map();
let adjSuc = new Map();
let selectedId = '奇异值分解';
let activeTrackIdx = -1;
let searchQuery = '';
let doneSet = new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]'));
let lang = localStorage.getItem(STORAGE_LANG) || 'zh';
let theme = localStorage.getItem(STORAGE_THEME) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

// Pan / zoom state
let vb = { x: -20, y: -20, w: 1500, h: 860 };
let initVb = { ...vb };
let dragState = null;

function t(k) { return (I18N[lang] || I18N.zh)[k] || k; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_THEME, theme);
}
function applyLang() {
  localStorage.setItem(STORAGE_LANG, lang);
  document.getElementById('lang-btn').textContent = lang === 'zh' ? 'EN' : '中';
  document.getElementById('search-input').placeholder = t('searchPlaceholder');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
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

function renderMarkdownMath(md) {
  const tokens = [];
  const put = (h) => { const k = \`@@M\${tokens.length}@@\`; tokens.push(h); return k; };

  let s = md.replace(/\\$\\$\\n([\\s\\S]*?)\\n\\$\\$/g, (_, tex) => {
    const clean = tex.trim().replace(/\\\\cr\\b/g, '\\\\\\\\');
    return put(\`<div class="math-block">\${katex.renderToString(clean, { displayMode: true, throwOnError: false })}</div>\`);
  });
  s = s.replace(/(?<!\\\\)\\$([^$\\n]+?)\\$/g, (_, tex) => {
    return put(katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false }));
  });

  let html = marked.parse(s, { gfm: true });
  html = html.replace(/@@M(\\d+)@@/g, (_, idx) => tokens[Number(idx)] ?? '');

  const div = document.createElement('div');
  div.innerHTML = html;
  div.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; return; }
    const target = decodeURIComponent(href.split('#')[0]).replace(/^concepts\\//, '').replace(/\\.md$/, '');
    if (byId.has(target)) {
      a.setAttribute('href', \`#/concept/\${encodeURIComponent(target)}\`);
    }
  });
  return div.innerHTML;
}

function layoutAndDrawDAG() {
  const svg = document.getElementById('dag-svg');
  const layers = new Map();
  for (const n of data.nodes) {
    if (!layers.has(n.depth)) layers.set(n.depth, []);
    layers.get(n.depth).push(n);
  }

  const colW = 195;
  const nodeW = 152;
  const nodeH = 48;
  const rowGap = 24;
  const maxRows = Math.max(...[...layers.values()].map((arr) => arr.length));
  const totalH = Math.max(540, maxRows * (nodeH + rowGap) + 80);
  const totalW = layers.size * colW + 80;

  const pos = new Map();
  const sortedDepths = [...layers.keys()].sort((a, b) => a - b);
  sortedDepths.forEach((depth, colIdx) => {
    const items = layers.get(depth);
    const colH = items.length * nodeH + (items.length - 1) * rowGap;
    const startY = (totalH - colH) / 2 + 16;
    items.forEach((node, rowIdx) => {
      pos.set(node.id, {
        x: 40 + colIdx * colW,
        y: startY + rowIdx * (nodeH + rowGap),
      });
    });
  });

  initVb = { x: 0, y: 0, w: totalW, h: totalH + 30 };
  if (!svg.dataset.laidOut) {
    vb = { ...initVb };
    svg.dataset.laidOut = '1';
  }
  svg.setAttribute('viewBox', \`\${vb.x} \${vb.y} \${vb.w} \${vb.h}\`);

  const preSet = ancestorsOf(selectedId);
  const sucSet = descendantsOf(selectedId);
  const trackSet = activeTrackIdx >= 0 ? new Set(data.tracks[activeTrackIdx].steps) : null;
  const q = searchQuery.trim().toLowerCase();

  const matchesSearch = (n) => !q || n.name.toLowerCase().includes(q) || n.nameEn.toLowerCase().includes(q) || n.definition.toLowerCase().includes(q);

  let out = \`<defs>
    <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" />
    </marker>
  </defs>\`;

  // Depth layer headers
  sortedDepths.forEach((depth, colIdx) => {
    const x = 40 + colIdx * colW + nodeW / 2;
    out += \`<text x="\${x}" y="22" text-anchor="middle" fill="var(--ink-3)" font-size="11" font-family="var(--font-mono)">L\${depth}</text>\`;
  });

  // Edges
  for (const e of data.edges) {
    const p1 = pos.get(e.from);
    const p2 = pos.get(e.to);
    if (!p1 || !p2) continue;
    const x1 = p1.x + nodeW;
    const y1 = p1.y + nodeH / 2;
    const x2 = p2.x;
    const y2 = p2.y + nodeH / 2;
    const dx = Math.max(36, (x2 - x1) * 0.48);

    let cls = 'dag-edge' + (e.primary ? '' : ' secondary');
    if (trackSet) {
      cls += (trackSet.has(e.from) && trackSet.has(e.to)) ? ' track' : ' dim';
    } else if (q) {
      cls += ' dim';
    } else if ((e.to === selectedId || preSet.has(e.to)) && (preSet.has(e.from) || e.from === selectedId)) {
      cls += ' pre';
    } else if ((e.from === selectedId || sucSet.has(e.from)) && (sucSet.has(e.to) || e.to === selectedId)) {
      cls += ' suc';
    } else {
      cls += ' dim';
    }

    out += \`<path class="\${cls}" d="M \${x1} \${y1} C \${x1 + dx} \${y1}, \${x2 - dx} \${y2}, \${x2} \${y2}" />\`;
  }

  // Nodes
  for (const n of data.nodes) {
    const p = pos.get(n.id);
    let cls = 'dag-node';
    if (q) {
      cls += matchesSearch(n) ? (n.id === selectedId ? ' selected' : ' pre') : ' dim';
    } else if (trackSet) {
      if (n.id === selectedId) cls += ' selected';
      else if (trackSet.has(n.id)) cls += ' track';
      else cls += ' dim';
    } else {
      if (n.id === selectedId) cls += ' selected';
      else if (preSet.has(n.id)) cls += ' pre';
      else if (sucSet.has(n.id)) cls += ' suc';
      else cls += ' dim';
    }

    const label = lang === 'en' ? n.nameEn : n.name;
    const shortLabel = label.length > 16 ? label.slice(0, 15) + '…' : label;
    const sub = lang === 'en' ? n.name : \`L\${n.depth} · \${n.prereqs.length}→\${n.successors.length}\`;
    const isDone = doneSet.has(n.id);

    out += \`<g class="\${cls}" data-id="\${esc(n.id)}" transform="translate(\${p.x}, \${p.y})">
      <rect class="card" width="\${nodeW}" height="\${nodeH}" />
      <text class="title" x="11" y="21">\${esc(shortLabel)}</text>
      <text class="sub" x="11" y="38">\${esc(sub.slice(0, 22))}</text>
      \${isDone ? \`<circle cx="\${nodeW - 12}" cy="13" r="5" fill="#16a34a" />\` : ''}
    </g>\`;
  }

  svg.innerHTML = out;
  svg.querySelectorAll('.dag-node').forEach((g) => {
    g.addEventListener('click', (ev) => {
      ev.stopPropagation();
      location.hash = \`#/concept/\${encodeURIComponent(g.dataset.id)}\`;
    });
  });
}

function renderReader() {
  const c = byId.get(selectedId) || data.nodes[0];
  if (!c) return;
  const isDone = doneSet.has(c.id);
  const ghUrl = \`https://github.com/Yuze-Li2026/linear-algebra-map/blob/main/\${encodeURI(c.file)}\`;

  const preChips = c.prereqs.length
    ? c.prereqs.map((p) => \`<a class="concept-chip pre" href="#/concept/\${encodeURIComponent(p.id)}">\${p.primary ? '★ ' : ''}\${esc(lang === 'en' ? (byId.get(p.id)?.nameEn || p.id) : p.id)}</a>\`).join('')
    : \`<span style="color:var(--ink-3);font-size:13px;">\${t('none')}</span>\`;

  const sucChips = c.successors.length
    ? c.successors.map((sid) => \`<a class="concept-chip suc" href="#/concept/\${encodeURIComponent(sid)}">\${esc(lang === 'en' ? (byId.get(sid)?.nameEn || sid) : sid)} →</a>\`).join('')
    : \`<span style="color:var(--ink-3);font-size:13px;">\${t('noSuc')}</span>\`;

  const lecChips = c.lectures
    .map((l) => \`<a class="concept-chip lec" href="\${esc(l.url)}" target="_blank" rel="noopener">▶ \${esc(l.label)}</a>\`)
    .join('');

  document.getElementById('reader-content').innerHTML = \`
    <div class="concept-head">
      <div>
        <div class="concept-kicker">\${t('depthPrefix')}\${c.depth} · MIT 18.06</div>
        <h1>\${esc(c.name)}</h1>
        <div class="concept-en">\${esc(c.nameEn)}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button id="mastery-btn" class="mastery-btn \${isDone ? 'done' : ''}" type="button">\${isDone ? t('markedDone') : t('markDone')}</button>
        <a class="pill-btn" href="\${ghUrl}" target="_blank" rel="noopener">\${t('sourceBtn')}</a>
      </div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secDef')}</div>
      <div class="def-box md-body">\${renderMarkdownMath(c.definition)}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secPre')}</div>
      <div class="chip-row">\${preChips}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secSuc')}</div>
      <div class="chip-row">\${sucChips}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secFormulas')}</div>
      <div class="md-body">\${renderMarkdownMath(c.formulas)}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secDeriv')}</div>
      <div class="md-body">\${renderMarkdownMath(c.derivation)}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secEx')}</div>
      <div class="md-body">\${renderMarkdownMath(c.example)}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secSum')}</div>
      <div class="def-box md-body">\${renderMarkdownMath(c.summary)}</div>
    </div>

    <div class="sec-block">
      <div class="sec-label">\${t('secLec')}</div>
      <div class="chip-row">\${lecChips}</div>
    </div>
  \`;

  document.getElementById('mastery-btn').addEventListener('click', () => {
    if (doneSet.has(c.id)) doneSet.delete(c.id);
    else doneSet.add(c.id);
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...doneSet]));
    updateMasteryCount();
    renderReader();
    layoutAndDrawDAG();
  });

  document.title = \`\${c.name} · MIT 18.06 Knowledge Graph\`;
}

function renderTracks() {
  const wrap = document.getElementById('tracks-pills');
  let html = \`<button class="track-pill \${activeTrackIdx === -1 ? 'active' : ''}" data-idx="-1">\${t('allTrack')}</button>\`;
  data.tracks.forEach((tr, i) => {
    html += \`<button class="track-pill \${activeTrackIdx === i ? 'active' : ''}" data-idx="\${i}">\${esc(tr.title)}</button>\`;
  });
  wrap.innerHTML = html;
  wrap.querySelectorAll('.track-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTrackIdx = Number(btn.dataset.idx);
      if (activeTrackIdx >= 0 && data.tracks[activeTrackIdx].steps.length) {
        selectedId = data.tracks[activeTrackIdx].steps[0];
      }
      renderTracks();
      layoutAndDrawDAG();
      renderReader();
    });
  });
}

function updateMasteryCount() {
  const done = data.nodes.filter((n) => doneSet.has(n.id)).length;
  document.getElementById('mastery-count').textContent = \`\${done} / \${data.nodes.length}\`;
}

function setupPanZoom() {
  const vp = document.getElementById('graph-viewport');
  const svg = document.getElementById('dag-svg');
  const applyVb = () => svg.setAttribute('viewBox', \`\${vb.x} \${vb.y} \${vb.w} \${vb.h}\`);

  vp.addEventListener('mousedown', (e) => {
    if (e.target.closest('.dag-node')) return;
    dragState = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y };
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragState) return;
    const rect = svg.getBoundingClientRect();
    const sx = vb.w / rect.width;
    const sy = vb.h / rect.height;
    vb.x = dragState.vx - (e.clientX - dragState.x) * sx;
    vb.y = dragState.vy - (e.clientY - dragState.y) * sy;
    applyVb();
  });
  window.addEventListener('mouseup', () => { dragState = null; });

  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.1 : 0.9;
    const cx = vb.x + vb.w / 2;
    const cy = vb.y + vb.h / 2;
    vb.w = Math.min(3200, Math.max(450, vb.w * factor));
    vb.h = Math.min(2000, Math.max(280, vb.h * factor));
    vb.x = cx - vb.w / 2;
    vb.y = cy - vb.h / 2;
    applyVb();
  }, { passive: false });

  document.getElementById('zoom-in').addEventListener('click', () => {
    const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2;
    vb.w *= 0.85; vb.h *= 0.85; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; applyVb();
  });
  document.getElementById('zoom-out').addEventListener('click', () => {
    const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2;
    vb.w *= 1.18; vb.h *= 1.18; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; applyVb();
  });
  document.getElementById('zoom-fit').addEventListener('click', () => {
    vb = { ...initVb }; applyVb();
  });
}

function renderLecturesModal() {
  const wrap = document.getElementById('lectures-table-wrap');
  wrap.innerHTML = \`<table class="lec-table">
    <thead><tr><th>#</th><th>MIT OCW Lecture</th><th>Concepts</th></tr></thead>
    <tbody>
      \${data.lectures.map((l) => \`<tr>
        <td style="font-family:var(--font-mono);">\${esc(l.id)}</td>
        <td><a href="\${esc(l.url)}" target="_blank" rel="noopener">\${esc(l.title)}</a></td>
        <td>\${l.concepts.length ? l.concepts.map((cid) => \`<a class="concept-chip" href="#/concept/\${encodeURIComponent(cid)}" data-close-modal="1">\${esc(cid)}</a>\`).join(' ') : '<span style="color:var(--ink-3)">Review</span>'}</td>
      </tr>\`).join('')}
    </tbody>
  </table>\`;
  wrap.querySelectorAll('[data-close-modal]').forEach((a) => {
    a.addEventListener('click', () => document.getElementById('lectures-dialog').close());
  });
}

function handleRoute() {
  const m = location.hash.match(/^#\\/concept\\/(.+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    if (byId.has(id)) selectedId = id;
  }
  layoutAndDrawDAG();
  renderReader();
}

async function init() {
  applyTheme();
  applyLang();

  const res = await fetch('./data/graph.json');
  data = await res.json();
  for (const n of data.nodes) {
    byId.set(n.id, n);
    adjPre.set(n.id, []);
    adjSuc.set(n.id, []);
  }
  for (const e of data.edges) {
    adjPre.get(e.to)?.push(e.from);
    adjSuc.get(e.from)?.push(e.to);
  }

  updateMasteryCount();
  renderTracks();
  renderLecturesModal();
  setupPanZoom();

  const search = document.getElementById('search-input');
  search.addEventListener('input', () => {
    searchQuery = search.value;
    const hit = data.nodes.find((n) => n.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) || n.nameEn.toLowerCase().includes(searchQuery.trim().toLowerCase()));
    if (hit && searchQuery.trim()) selectedId = hit.id;
    layoutAndDrawDAG();
    renderReader();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== search) { e.preventDefault(); search.focus(); }
  });

  document.getElementById('lectures-btn').addEventListener('click', () => document.getElementById('lectures-dialog').showModal());
  document.getElementById('theme-btn').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); });
  document.getElementById('lang-btn').addEventListener('click', () => { lang = lang === 'zh' ? 'en' : 'zh'; applyLang(); renderTracks(); layoutAndDrawDAG(); renderReader(); });

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

init();
`;

function buildLlmsTxt(nodes, edges) {
  const lines = [
    '# MIT 18.06 Linear Algebra Knowledge Graph (Gilbert Strang)',
    '',
    `> Interactive ${nodes.length}-concept prerequisite DAG (${edges.length} verified dependency edges) and self-contained Chinese study notes for MIT 18.06 Linear Algebra (Spring 2010), with KaTeX derivations, worked examples, and 35 MIT OCW lecture links.`,
    '',
    '- Interactive DAG Explorer (GitHub Pages): https://yuze-li2026.github.io/linear-algebra-map/',
    '- GitHub Repository: https://github.com/Yuze-Li2026/linear-algebra-map',
    '- Portfolio Hub: https://yuze-li2026.github.io/',
    '- License: MIT',
    '',
    '## Concepts by Topological Depth',
  ];
  for (const n of nodes) {
    lines.push(`- [L${n.depth}] ${n.name} (${n.nameEn}): https://yuze-li2026.github.io/linear-algebra-map/#/concept/${encodeURIComponent(n.id)}`);
  }
  return lines.join('\n') + '\n';
}

const { nodes, edges } = parseConcepts();
const { tracks, lectures } = parseReadmeMetadata();

if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(join(OUT_DIR, 'data'), { recursive: true });

writeFileSync(join(OUT_DIR, 'data', 'graph.json'), JSON.stringify({ nodes, edges, tracks, lectures }));
writeFileSync(join(OUT_DIR, 'index.html'), INDEX_HTML);
writeFileSync(join(OUT_DIR, 'styles.css'), STYLES_CSS);
writeFileSync(join(OUT_DIR, 'app.js'), APP_JS);
writeFileSync(join(OUT_DIR, 'favicon.svg'), FAVICON_SVG);
writeFileSync(join(OUT_DIR, 'llms.txt'), buildLlmsTxt(nodes, edges));
writeFileSync(join(OUT_DIR, '.nojekyll'), '');

console.log(`[build-site] Built ${OUT_DIR} | concepts=${nodes.length} | edges=${edges.length} | tracks=${tracks.length} | lectures=${lectures.length}`);
