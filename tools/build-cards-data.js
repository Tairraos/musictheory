#!/usr/bin/env node
/* ============================================================================
 * 卡片课数据生成器（tools/build-cards-data.js）
 * ----------------------------------------------------------------------------
 * 从三个原始单页课程抽取**渲染完成后**的教学内容，生成 js/cards-data.js。
 * 必须先让原页脚本跑完：表格、SVG、乐器卡、场景卡都是 JS 装配的，
 * 直接解析 HTML 会抽出一堆只有标题的空页。
 *
 * 输出是结构化 blocks，不保存事件处理器：
 *   - table：表头 + 行数组，运行时按视口高度分组，长表不会撑爆一页。
 *   - html ：已渲染的 SVG / 卡片 / 段落等静态片段。
 * 原页的复杂参数联动仍留在原页；卡片页只保留阅读内容和底部钢琴。
 * ==========================================================================*/
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'js', 'cards-data.js');

const COURSES = [
  { id: 'theory', title: '乐理课', file: 'index.html', source: 'index.html',
    subtitle: '把声音的规则，一页页弄明白', accent: '#6D5BD0' },
  { id: 'instrument', title: '乐器课', file: 'instrument.html', source: 'instrument.html',
    subtitle: '谁在发这个声，谁该退后一步', accent: '#C66A3D' },
  { id: 'lyric', title: '作词课', file: 'lyric.html', source: 'lyric.html',
    subtitle: '先查判据，再动笔', accent: '#2E8B7B' },
];

/* jsdom 没有 Web Audio；生成器只需要页面装配完成，不需要真的发声。 */
function audioStub() {
  const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {} });
  const node = () => ({ connect() {}, disconnect() {} });
  return class StubAudioContext {
    constructor() {
      this.currentTime = 0; this.state = 'running'; this.sampleRate = 44100;
      this.destination = node();
    }
    resume() { return Promise.resolve(); }
    createGain() { return Object.assign(node(), { gain: param() }); }
    createBiquadFilter() { return Object.assign(node(), { type: '', frequency: param(), Q: param() }); }
    createDynamicsCompressor() { return Object.assign(node(), {
      threshold: param(), ratio: param(), knee: param(), attack: param(), release: param() }); }
    createOscillator() { return Object.assign(node(), {
      type: '', frequency: param(), detune: param(), start() {}, stop() {} }); }
    createBufferSource() { return Object.assign(node(), { buffer: null, loop: false, start() {}, stop() {} }); }
    createBuffer(ch, len) { return { getChannelData: () => new Float32Array(len) }; }
  };
}

async function loadRendered(file) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => {
    const msg = String(e && e.detail && e.detail.message || e && e.message || e);
    if (!/Not implemented/i.test(msg)) errors.push(msg);
  });
  const dom = await JSDOM.fromFile(path.join(ROOT, file), {
    runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(window) {
      const Stub = audioStub();
      window.AudioContext = Stub; window.webkitAudioContext = Stub;
      for (const prop of ['offsetLeft', 'offsetTop', 'offsetWidth', 'offsetHeight']) {
        if (!Object.getOwnPropertyDescriptor(window.HTMLElement.prototype, prop)) {
          Object.defineProperty(window.HTMLElement.prototype, prop, { get() { return 0; }, configurable: true });
        }
      }
    },
  });
  await new Promise(resolve => {
    if (dom.window.document.readyState === 'complete') return resolve();
    dom.window.addEventListener('load', resolve, { once: true });
  });
  if (errors.length) throw new Error(`${file} 装配失败：\n${errors.join('\n')}`);
  return dom;
}

const REPEAT_SELECTOR = '#sceneGrid, #schoolGrid, [data-fam-cards], .scene-grid, .schools';

/* 把不可交互控件变成静态展示，避免卡片页出现“假按钮”。 */
function staticFragment(doc, node) {
  const wrap = doc.createElement('div');
  wrap.appendChild(node.cloneNode(true));
  wrap.querySelectorAll('button').forEach(el => {
    const span = doc.createElement('span');
    span.className = el.className + ' is-static';
    span.setAttribute('aria-disabled', 'true');
    span.innerHTML = el.innerHTML;
    el.replaceWith(span);
  });
  wrap.querySelectorAll('select').forEach(el => {
    const selected = el.options && el.options[el.selectedIndex];
    const span = doc.createElement('span');
    span.className = 'static-select';
    span.textContent = selected ? selected.textContent : '选项';
    el.replaceWith(span);
  });
  wrap.querySelectorAll('input, textarea').forEach(el => {
    const span = doc.createElement('span');
    span.className = 'static-input';
    span.textContent = el.value || el.getAttribute('placeholder') || '输入区';
    el.replaceWith(span);
  });
  /* 原页键盘按桌面宽度渲染；卡片页按百分比重排，避免 360px 下只看见前五个键。 */
  wrap.querySelectorAll('.kb').forEach(kb => {
    kb.insertAdjacentHTML('beforebegin', '<div class="static-figure-note">静态示意 · 请用页面底部钢琴弹奏</div>');
    const inner = kb.firstElementChild;
    if (!inner) return;
    const total = parseFloat(inner.style.width) || 900;
    inner.style.width = '100%';
    Array.from(inner.children).forEach(key => {
      key.style.left = (parseFloat(key.style.left) / total * 100) + '%';
      key.style.width = (parseFloat(key.style.width) / total * 100) + '%';
    });
  });
  wrap.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  return wrap.innerHTML;
}

function tableBlock(doc, table) {
  const wide = table.querySelectorAll('thead th').length >= 4;
  const head = table.querySelector('thead') ? table.querySelector('thead').innerHTML : '';
  const rows = Array.from(table.querySelectorAll('tbody tr')).map(tr => tr.innerHTML);
  const caption = table.caption ? table.caption.outerHTML : '';
  return { type: 'table', head, rows, wide, caption,
    className: table.className, source: 'table' };
}

/* 高图按纵向视口切片：每片仍保留完整横轴，片与片之间有少量重叠，避免切掉行标签。 */
function splitTallFigures(doc, node) {
  const out = [];
  const pushHTML = html => out.push({ type: 'html', html, kind: 'html' });

  function figurePieces(fig) {
    const svg = fig.querySelector('svg');
    if (!svg) return null;
    const box = svg.getAttribute('viewBox');
    if (!box) return null;
    const [, , width, height] = box.split(/\s+/).map(Number);
    if (height <= 300) return null;
    const chunk = 220, step = 190;
    const offsets = [];
    for (let y = 0; y < height; y += step) offsets.push(Math.min(y, Math.max(0, height - chunk)));
    return Array.from(new Set(offsets)).map((y, index) => {
      const piece = fig.cloneNode(true);
      const pieceSvg = piece.querySelector('svg');
      pieceSvg.setAttribute('viewBox', `0 ${y} ${width} ${chunk}`);
      pieceSvg.setAttribute('data-card-slice', String(index + 1));
      return { type: 'html', html: piece.outerHTML, kind: 'figure' };
    });
  }

  function walk(el) {
    if (el.classList && el.classList.contains('rchart-wrap')) {
      const pieces = figurePieces(el);
      if (pieces) { out.push(...pieces); return; }
    }
    const hasTall = Array.from(el.querySelectorAll('.rchart-wrap')).some(fig => figurePieces(fig));
    if (hasTall && el.children.length > 1) {
      Array.from(el.children).forEach(walk);
      return;
    }
    pushHTML(staticFragment(doc, el));
  }

  walk(node);
  return out;
}

function blocksFrom(doc, section) {
  const blocks = [];
  const push = node => {
    if (!node || node.nodeType === 3) {
      if (node && node.textContent.trim()) blocks.push({ type: 'html', html: `<p>${node.textContent.trim()}</p>`, kind: 'text' });
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (['script', 'style', 'noscript'].includes(tag)) return;
    if (node.classList.contains('sec-head')) return;
    if (node.classList.contains('lead')) {
      blocks.push({ type: 'html', html: staticFragment(doc, node), kind: 'lead' });
      return;
    }
    if (tag === 'table') { blocks.push(tableBlock(doc, node)); return; }
    if (node.classList.contains('tscroll') && node.querySelector('table')) {
      blocks.push(tableBlock(doc, node.querySelector('table'))); return;
    }
    if (tag === 'ul' || tag === 'ol') {
      const items = Array.from(node.children);
      for (let i = 0; i < items.length; i += 4) {
        const list = doc.createElement(tag);
        list.className = node.className;
        items.slice(i, i + 4).forEach(li => list.appendChild(li.cloneNode(true)));
        blocks.push({ type: 'html', html: staticFragment(doc, list), kind: 'list' });
      }
      return;
    }
    if (node.matches(REPEAT_SELECTOR) && node.children.length > 3) {
      Array.from(node.children).forEach(child => blocks.push({ type: 'html', html: staticFragment(doc, child), kind: 'repeat' }));
      return;
    }
    /* 91 张场景卡、八派卡等重复容器可能还套了一层 div。 */
    const repeatChild = node.querySelector(REPEAT_SELECTOR);
    if (repeatChild && repeatChild !== node && repeatChild.children.length > 3 && node.children.length === 1) {
      Array.from(repeatChild.children).forEach(child => blocks.push({ type: 'html', html: staticFragment(doc, child), kind: 'repeat' }));
      return;
    }
    /* 表格可能还套在 #speedTable / .card 等容器里。遇到容器先拆到直接子项，
       让每张表都能进入 table 分行机制；否则整张 46 行速查表会撑爆一页。 */
    if (node.querySelector('table')) {
      const kids = Array.from(node.children);
      if (kids.length > 1) {
        kids.forEach(child => blocksFrom(doc, child).forEach(b => blocks.push(b)));
        return;
      }
      const table = node.querySelector('table');
      if (table) { blocks.push(tableBlock(doc, table)); return; }
    }
    splitTallFigures(doc, node).forEach(b => blocks.push(b));
  };
  Array.from(section.childNodes).forEach(push);
  return blocks;
}

async function buildCourse(course) {
  const dom = await loadRendered(course.file);
  const doc = dom.window.document;
  const intro = doc.querySelector('.hero .intro');
  const sections = Array.from(doc.querySelectorAll('section')).map(section => {
    const head = section.querySelector('.sec-head');
    const num = head && head.querySelector('.sec-num') ? head.querySelector('.sec-num').textContent.trim() : '';
    const title = head && head.querySelector('h2') ? head.querySelector('h2').textContent.trim() : section.id;
    const leadEl = section.querySelector('.lead');
    return { id: section.id, num, title,
      lead: leadEl ? leadEl.textContent.replace(/\s+/g, ' ').trim() : '',
      blocks: blocksFrom(doc, section) };
  });
  dom.window.close();
  return { id: course.id, title: course.title, subtitle: course.subtitle,
    source: course.source, accent: course.accent,
    intro: intro ? intro.textContent.replace(/\s+/g, ' ').trim() : '', sections };
}

(async () => {
  const courses = [];
  for (const course of COURSES) courses.push(await buildCourse(course));
  const payload = { version: 1, courses };
  const json = JSON.stringify(payload, null, 2);
  const banner = '/* 由 tools/build-cards-data.js 生成，请勿手改。内容真源是三个原始单页课程。 */\n';
  const umd = `${banner}(function (root, factory) {\n  if (typeof module === 'object' && module.exports) module.exports = factory();\n  else root.MT_CARDS = factory();\n})(typeof globalThis !== 'undefined' ? globalThis : this, function () {\n  return ${json};\n});\n`;
  fs.writeFileSync(OUT, umd);
  const counts = courses.map(c => `${c.title} ${c.sections.length} 节 / ${c.sections.reduce((n, s) => n + s.blocks.length, 0)} 块`).join('；');
  console.log(`✓ 已生成 js/cards-data.js：${counts}`);
})().catch(err => { console.error(err.stack || err); process.exit(1); });
