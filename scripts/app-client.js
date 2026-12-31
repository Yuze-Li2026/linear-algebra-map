const STORAGE_LANG = 'la1806_lang_v3';
const STORAGE_THEME = 'la1806_theme_v4';
const STORAGE_DONE = 'la1806_done_v3';

function safeGet(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

const I18N = {
  en: {
    licenseNotice: "Sources & licenses",
    indexHeading: "Concept index",
    studyGuide: "Start / Exercises",
    independent: "Independent AI-assisted notes",
    bookName: 'Linear Algebra',
    conceptsLabel: 'Read',
    tabSplit: 'Workbench',
    tabGraph: 'Full Graph',
    tabLectures: '35 Lectures',
    hideGraph: 'Hide Graph',
    showGraph: 'Show Graph',
    filterPh: 'Filter 30 concepts… (/)',
    focus: 'Focus',
    fit: 'Fit',
    allConcepts: 'All 30 Concepts',
    legActive: 'Active',
    legPre: 'Prerequisites',
    legSucc: 'Successors',
    legDone: 'Read',
    legHint: 'Drag to pan · Click node',
    prereqs: 'Prerequisites',
    successors: 'Next Concepts',
    noneRoot: 'Starting concept',
    noneLeaf: 'Terminal concept',
    formulas: 'Core Formulas',
    derivation: 'Derivation & Notes',
    example: 'Worked Example',
    summary: 'Summary',
    ocw: 'MIT OCW Lectures',
    markDone: 'Mark Read',
    markedDone: '✓ Read',
    readNote: 'Read Note →',
    lecTitle: 'MIT 18.06 Lecture Video Index',
    lecSub: '35 MIT OCW Spring 2010 lectures mapped directly to the 30 concept notes.',
    colLec: '#',
    colTopic: 'Lecture',
    colConcepts: 'Concepts',
    review: 'Review session',
  },
  zh: {
    licenseNotice: "来源与许可",
    indexHeading: "概念目录",
    studyGuide: "学习与自测",
    independent: "独立 AI 辅助资料 · 非官方",
    bookName: '线性代数笔记',
    conceptsLabel: '已读',
    tabSplit: '正文与图谱',
    tabGraph: '全屏图谱',
    tabLectures: '35 讲视频',
    hideGraph: '隐藏图谱',
    showGraph: '显示图谱',
    filterPh: '筛选 30 个概念… (/)',
    focus: '定位当前',
    fit: '适应全图',
    allConcepts: '全部 30 个概念',
    legActive: '当前概念',
    legPre: '前置依赖链',
    legSucc: '后续概念',
    legDone: '已读',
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
    markDone: '标记已读',
    markedDone: '✓ 已读',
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
let activeId = 'geometry-of-linear-equations';
let mode = 'split';
let activeTrack = 'all';
let dagHidden = window.innerWidth < 1360;
let lang = safeGet(STORAGE_LANG, 'en');
let theme = safeGet(STORAGE_THEME, 'light');
let mastered;
try { mastered = new Set(JSON.parse(safeGet(STORAGE_DONE, '[]'))); } catch { mastered = new Set(); }

let posMap = new Map();
let graphBounds = { w: 1800, h: 900 };
let view = { x: 0, y: 0, s: 1 };
let dragging = false;
let dragMoved = false;
let dragStart = { x: 0, y: 0, vx: 0, vy: 0 };

const t = (k) => (I18N[lang] || I18N.en)[k] || k;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nodeTitle = (n) => (lang === 'en' ? n.nameEn : n.name);
const nodeShort = (n) => (lang === 'en' ? (n.shortEn || n.nameEn) : n.name);

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  safeSet(STORAGE_THEME, theme);
}

function applyLang() {
  safeSet(STORAGE_LANG, lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('lang-btn').textContent = lang === 'en' ? '中文' : 'EN';
  document.getElementById('search-input').placeholder = t('filterPh');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'hideGraph') el.textContent = dagHidden ? t('showGraph') : t('hideGraph');
    else el.textContent = t(key);
  });
}

function updateProgress() {
  const el = document.getElementById('progress-text');
  if (el && graph) el.textContent = `${mastered.size} / ${graph.nodes.length}`;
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
      <div class="article-intro">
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
      </div>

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
    safeSet(STORAGE_DONE, JSON.stringify([...mastered]));
    updateProgress();
    renderSidebar(document.getElementById('search-input').value);
    renderReader();
    renderDag(false);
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
  if (g) g.setAttribute('transform', `translate(${view.x.toFixed(1)}, ${view.y.toFixed(1)}) scale(${view.s.toFixed(3)})`);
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
  // Show the local prerequisite/successor neighborhood, not an isolated node.
  // On narrow displays center the selected concept at legible scale; pan or fit all remains available.
  const active = byId.get(activeId);
  const neighborhood = [p, ...(active?.prereqs || []).map(q => posMap.get(q.id)),
    ...(active?.successors || []).map(id => posMap.get(id))].filter(Boolean);
  const x0 = Math.min(...neighborhood.map(q => q.x));
  const x1 = Math.max(...neighborhood.map(q => q.x + q.w));
  const y0 = Math.min(...neighborhood.map(q => q.y));
  const y1 = Math.max(...neighborhood.map(q => q.y + q.h));
  const fit = Math.min(1.05, (rect.width - 44) / (x1 - x0), (rect.height - 70) / (y1 - y0));
  const useNeighborhood = rect.width >= 480 && fit >= 0.68;
  view.s = useNeighborhood ? fit : (mode === 'graph' ? 0.96 : 0.90);
  const cx = useNeighborhood ? (x0 + x1) / 2 : p.x + p.w / 2;
  const cy = useNeighborhood ? (y0 + y1) / 2 : p.y + p.h / 2;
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
    return `<text x="${x}" y="22" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="var(--ink-3)" opacity="0.65">L${d}</text>`;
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
    const d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;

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
    return `<path class="${cls}" d="${d}"/>`;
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
    const clipped = lbl.length > 20 ? `${lbl.slice(0, 19)}…` : lbl;
    const doneMark = mastered.has(n.id)
      ? `<circle cx="${p.w - 11}" cy="11" r="3.2" fill="var(--emerald)"/>`
      : '';

    return `<g class="${cls}" data-id="${esc(n.id)}" tabindex="0" role="button" aria-label="${esc(nodeTitle(n))}" transform="translate(${p.x}, ${p.y})">
      <rect class="node-card" width="${p.w}" height="${p.h}" rx="6"/>
      ${doneMark}
      <text x="11" y="20" font-size="13" font-weight="600" fill="var(--ink)">${esc(clipped)}</text>
      <text x="11" y="35" font-family="ui-monospace, monospace" font-size="10" fill="var(--ink-3)">L${n.depth} · ${n.prereqs.length}→${n.successors.length}</text>
    </g>`;
  }).join('');

  svg.innerHTML = `<g id="dag-stage">${depthGuides}${edgesHtml}${nodesHtml}</g>`;
  svg.querySelectorAll('.dag-node').forEach((g) => {
    g.addEventListener('keydown', (ev) => { if (['Enter', ' '].includes(ev.key)) { ev.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles:true })); } });
    g.addEventListener('click', (ev) => {
      if (dragMoved) return;
      ev.stopPropagation();
      const id = g.dataset.id;
      if (mode === 'graph') {
        activeId = id;
        renderDag(false);
        renderFloatingCard();
      } else {
        location.hash = `#/concept/${encodeURIComponent(id)}`;
      }
    });
  });

  if (autoCamera) {
    if (activeTrack !== 'all' || (mode === 'graph' && window.innerWidth > 720)) fitGraph();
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
  box.innerHTML = `
    <h3>${esc(nodeTitle(n))}</h3>
    <div class="fl-def">${n.definitionHtml}</div>
    <div class="fl-act">
      <span class="mono" style="color:var(--ink-3)">L${n.depth} · ${n.prereqs.length} pre · ${n.successors.length} next</span>
      <button id="fl-open-btn" class="fl-open" type="button">${t('readNote')}</button>
    </div>
  `;
  document.getElementById('fl-open-btn').addEventListener('click', () => {
    setMode('split');
    location.hash = `#/concept/${encodeURIComponent(n.id)}`;
  });
}

function renderLectures() {
  document.getElementById('lectures-pane').innerHTML = `
    <div class="lec-wrap">
      <h1>${t('lecTitle')}</h1>
      <p class="sub">${t('lecSub')}</p>
      <table class="lec-table">
        <thead><tr><th>${t('colLec')}</th><th>${t('colTopic')}</th><th>${t('colConcepts')}</th></tr></thead>
        <tbody>
          ${graph.lectures.map((l) => `
            <tr>
              <td class="lec-num">${esc(l.id)}</td>
              <td><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(lang === 'en' ? l.titleEn : l.titleZh)} ↗</a></td>
              <td>${l.concepts.length
                ? l.concepts.map((cid) => {
                    const cn = byId.get(cid);
                    return cn ? `<a href="#/concept/${encodeURIComponent(cid)}">${esc(nodeTitle(cn))}</a>` : '';
                  }).join(' · ')
                : `<span class="dep-none">${t('review')}</span>`}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function setMode(nextMode) {
  mode = nextMode;
  const ws = document.getElementById('workspace');
  ws.classList.remove('mode-split', 'mode-graph', 'mode-lectures');
  ws.classList.add(`mode-${mode}`);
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
    document.documentElement.style.setProperty('--dag-w', `${dagPx}px`);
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
  const m = h.match(/^#\/concept\/(.+)$/);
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
  document.getElementById("workspace").classList.toggle("dag-hidden", dagHidden);
  applyLang();
  const res = await fetch('./data/graph.json?v=7');
  if (!res.ok) throw new Error("Study data could not load");
  graph = await res.json();
  for (const n of graph.nodes) byId.set(n.id, n);
  computeLayout();
  updateProgress();
  renderTrackSelect();
  setupDagInteractions();

  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => renderSidebar(e.target.value));
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')) {
      e.preventDefault();
      document.getElementById('workspace').classList.remove('sidebar-collapsed');
      searchInput.focus();
      searchInput.select();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      renderSidebar('');
      searchInput.blur();
    }
  });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (mode === 'graph') { if (window.innerWidth <= 720) focusActiveNode(); else fitGraph(); }
      else if (mode === 'split' && !dagHidden) focusActiveNode();
    }, 120);
  });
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
  document.getElementById('tab-split').addEventListener('click', () => { location.hash = `#/concept/${encodeURIComponent(activeId)}`; });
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

init().catch(() => {
  const main = document.getElementById("reader-pane");
  main.innerHTML = '<section role="alert"><h1>暂时无法载入 / Unable to load notes</h1><p>请刷新页面重试。Try reloading, or open the repository links above.</p><button class="text-btn" type="button" id="retry-load">重新加载 / Reload</button></section>';
  document.getElementById("retry-load").addEventListener("click", () => location.reload());
});
