/* ============================================================================
 * 卡片课应用层（js/cards-app.js）
 * ----------------------------------------------------------------------------
 * 职责：
 *   1. 把 cards-data.js 的结构化知识点按当前视口高度分成“一屏一卡”；
 *   2. 课程 / 章节 / 页进度、目录跳转、手势与键盘导航；
 *   3. 三课独立 localStorage 续学；
 *   4. 乐理课底部两八度视口钢琴（完整 C3–D7，边缘自动跟随）。
 *
 * 分页必须同步量高，不能等 requestAnimationFrame：无头环境不产帧时，
 * 量高会停在上一次的值。所有页面只在渲染后做一次溢出校正。
 * ==========================================================================*/
(function () {
  'use strict';

  const DATA = window.MT_CARDS;
  const VERSION = { v: '1.43', date: '26.12.17' };
  const STORE_KEY = 'mt.cards.v1';
  const $ = id => document.getElementById(id);
  const app = $('cardsApp');
  const stage = $('stage');
  const cardBody = $('cardBody');
  const measureBox = $('measureBox');
  const piano = $('piano');
  const pianoDock = $('pianoDock');
  const tocOverlay = $('tocOverlay');

  if (!DATA || !Array.isArray(DATA.courses)) throw new Error('cards-data.js 未加载');
  const courses = new Map(DATA.courses.map(c => [c.id, c]));
  const layouts = new Map();
  const progress = Object.create(null);
  let currentId = 'theory';
  let tocCourseId = 'theory';
  let storageOK = true;
  let resizeTimer = null;
  let toastTimer = null;
  let pianoUserPanned = false;

  /* ---------- 本地进度 ---------- */
  function readProgress() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      DATA.courses.forEach(c => {
        const p = parsed[c.id];
        if (!p || typeof p !== 'object') return;
        progress[c.id] = {
          page: Number.isInteger(p.page) && p.page >= 0 ? p.page : 0,
          sectionId: typeof p.sectionId === 'string' ? p.sectionId : '',
          updatedAt: Number(p.updatedAt) || 0,
        };
      });
    } catch (err) { storageOK = false; }
  }

  function saveProgress() {
    if (!storageOK) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(progress));
    } catch (err) {
      storageOK = false;
      toast('浏览器未允许本地存储，本次仍可正常学习');
    }
  }

  function courseProgress(id) {
    if (!progress[id]) progress[id] = { page: 0, sectionId: '', updatedAt: 0 };
    return progress[id];
  }

  /* ---------- 通用渲染 ---------- */
  function esc(text) {
    return String(text).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]));
  }

  function toast(message) {
    const el = $('cardsToast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function blockHTML(block) {
    if (block.type === 'table') {
      const cls = 'tscroll' + (block.wide ? ' wide' : '');
      return `<div class="${cls}"><table${block.className ? ` class="${esc(block.className)}"` : ''}>`
        + (block.caption || '')
        + (block.head ? `<thead>${block.head}</thead>` : '')
        + `<tbody>${block.rows.map(row => `<tr>${row}</tr>`).join('')}</tbody></table></div>`;
    }
    return block.html || '';
  }

  function headingHTML(section) {
    return `<header class="card-heading"><span class="section-no">${esc(section.num)}</span>`
      + `<div class="heading-text"><p class="heading-kicker">第 ${esc(section.num)} 节</p>`
      + `<h1>${esc(section.title)}</h1></div></header>`;
  }

  function renderCourseTabs() {
    $('courseTabs').innerHTML = DATA.courses.map(c =>
      `<button type="button" class="course-tab${c.id === currentId ? ' on' : ''}" data-course="${c.id}" aria-pressed="${c.id === currentId}">${esc(c.title)}</button>`
    ).join('');
  }

  function renderTocCourses() {
    $('tocCourses').innerHTML = DATA.courses.map(c => {
      const p = courseProgress(c.id);
      const layout = layouts.get(c.id);
      const pct = layout && layout.pages.length ? Math.round((p.page + 1) / layout.pages.length * 100) : 0;
      return `<button type="button" class="toc-course${c.id === tocCourseId ? ' on' : ''}" data-course="${c.id}">${esc(c.title)} · ${pct}%</button>`;
    }).join('');
  }

  /* ---------- 同步量高与分页 ---------- */
  function stageContentHeight(courseId) {
    const cs = getComputedStyle(stage);
    const stageH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const bodyCS = getComputedStyle(cardBody);
    const bodyPad = parseFloat(bodyCS.paddingTop) + parseFloat(bodyCS.paddingBottom);
    const pianoH = pianoDock.getBoundingClientRect().height;
    const currentPianoH = pianoDock.hidden ? 0 : pianoH;
    const wantedPianoH = courseId === 'theory' ? pianoH : 0;
    return Math.max(120, stageH + currentPianoH - wantedPianoH - 2 - bodyPad);
  }

  function splitLargeHTML(block, avail, depth) {
    const level = depth || 0;
    const html = block.html || '';
    const rawH = measureHTML(`<div class="block">${html}</div>`);
    if (rawH <= avail * 1.35 || level >= 2) return [{ block, rawH }];
    const template = document.createElement('template');
    template.innerHTML = html;
    const root = template.content.firstElementChild;
    if (!root || root.childNodes.length < 2) return [{ block, rawH }];
    const units = [];
    Array.from(root.childNodes).forEach(child => {
      if (child.nodeType === 3 && !child.textContent.trim()) return;
      let piece;
      if (child.nodeType === 1) {
        const shell = root.cloneNode(false);
        shell.removeAttribute('id');
        shell.appendChild(child.cloneNode(true));
        piece = shell.outerHTML;
      } else piece = `<p>${esc(child.textContent.trim())}</p>`;
      units.push(...splitLargeHTML({ type: 'html', html: piece, kind: 'fragment' }, avail, level + 1));
    });
    return units.length ? units : [{ block, rawH }];
  }

  function unitsForSection(section, avail) {
    const units = [];
    section.blocks.forEach((block, blockIndex) => {
      if (block.type === 'table' && block.rows.length > 4) {
        for (let i = 0; i < block.rows.length; i += 4) {
          const part = Object.assign({}, block, { rows: block.rows.slice(i, i + 4) });
          units.push({ block: part, blockIndex, rawH: measureHTML(`<div class="block">${blockHTML(part)}</div>`) });
        }
      } else if (block.type === 'html') {
        splitLargeHTML(block, avail, 0).forEach(unit => units.push(Object.assign(unit, { blockIndex })));
      } else {
        units.push({ block, blockIndex, rawH: measureHTML(`<div class="block">${blockHTML(block)}</div>`) });
      }
    });
    return units;
  }

  function measureHTML(html) {
    measureBox.innerHTML = html;
    return measureBox.getBoundingClientRect().height;
  }

  function layoutCourse(course) {
    const width = cardBody.clientWidth;
    if (!width) return { pages: [] };
    measureBox.style.width = width + 'px';
    const baseAvail = stageContentHeight(course.id);
    const pages = [];

    course.sections.forEach((section, sectionIndex) => {
      const headingH = measureHTML(headingHTML(section));
      const avail = Math.max(90, baseAvail - headingH - 12);
      const units = unitsForSection(section, avail);
      let page = null;
      let used = 0;

      const newPage = () => {
        page = { sectionIndex, sectionId: section.id, section,
          blocks: [], anchor: '', sectionPageIndex: 0, sectionPageCount: 0 };
        pages.push(page);
        used = 0;
      };
      newPage();

      units.forEach((unit, unitIndex) => {
        const rawH = unit.rawH;
        const gap = page.blocks.length ? 9 : 0;
        const h = rawH + gap;
        if (page.blocks.length && used + h > avail + 0.5) {
          newPage();
          page.anchor = `${sectionIndex}:${unitIndex}`;
          used = 0;
        } else if (!page.blocks.length) {
          page.anchor = `${sectionIndex}:${unitIndex}`;
        }
        let zoom = 1;
        const actualH = rawH + (page.blocks.length ? 9 : 0);
        if (actualH > avail) zoom = Math.max(0.55, avail / actualH);
        page.blocks.push({ block: unit.block, zoom });
        used += actualH * zoom;
      });
    });

    const bySection = new Map();
    pages.forEach((p, index) => {
      if (!bySection.has(p.sectionIndex)) bySection.set(p.sectionIndex, []);
      bySection.get(p.sectionIndex).push(index);
    });
    bySection.forEach(indices => indices.forEach((pageIndex, i) => {
      pages[pageIndex].sectionPageIndex = i;
      pages[pageIndex].sectionPageCount = indices.length;
    }));
    const layout = { pages, width, avail: baseAvail };
    layouts.set(course.id, layout);
    return layout;
  }

  function ensureLayout(course) {
    const old = layouts.get(course.id);
    if (old && old.width === cardBody.clientWidth) return old;
    return layoutCourse(course);
  }

  function pageForSection(course, sectionId) {
    const layout = ensureLayout(course);
    return layout.pages.findIndex(p => p.sectionId === sectionId);
  }

  function clampPage(course, layout, wanted) {
    const p = courseProgress(course.id);
    let index = Number.isInteger(wanted) ? wanted : p.page;
    if (!Number.isInteger(index) && p.sectionId) index = pageForSection(course, p.sectionId);
    if (!Number.isInteger(index)) index = 0;
    return Math.max(0, Math.min(index, layout.pages.length - 1));
  }

  /* ---------- 当前页 ---------- */
  function currentCourse() { return courses.get(currentId); }
  function currentLayout() { return ensureLayout(currentCourse()); }
  function currentPageIndex() { return clampPage(currentCourse(), currentLayout(), courseProgress(currentId).page); }

  function renderPage(options) {
    const opts = options || {};
    const course = currentCourse();
    const layout = currentLayout();
    if (!layout.pages.length) return;
    const index = clampPage(course, layout, opts.page);
    const page = layout.pages[index];
    const p = courseProgress(course.id);

    app.dataset.course = course.id;
    pianoDock.hidden = course.id !== 'theory';
    $('sectionNo').textContent = page.section.num;
    $('sectionTitle').textContent = page.section.title;
    $('headingKicker').textContent = `第 ${page.section.num} 节 · 本章 ${page.sectionPageIndex + 1}/${page.sectionPageCount}`;
    cardBody.innerHTML = page.blocks.map(item => {
      const zoom = item.zoom && item.zoom < 1 ? ` style="zoom:${item.zoom}"` : '';
      return `<div class="block"${zoom}>${blockHTML(item.block)}</div>`;
    }).join('');

    /* 四舍五入或动态字体可能多出 1–2px：只做一次整体微缩，不裁内容。 */
    for (let pass = 0; pass < 3; pass++) {
      const over = cardBody.scrollHeight - cardBody.clientHeight;
      if (over <= 1) break;
      const ratio = Math.max(0.6, cardBody.clientHeight / cardBody.scrollHeight);
      Array.from(cardBody.children).forEach(el => {
        el.style.zoom = String((parseFloat(el.style.zoom) || 1) * ratio);
      });
    }

    p.page = index;
    p.sectionId = page.sectionId;
    p.updatedAt = Date.now();
    $('crumbs').innerHTML = `<b>${esc(course.title)}</b><i>/</i><span>${esc(page.section.num)} ${esc(page.section.title)}</span>`;
    $('pageCount').textContent = `${index + 1} / ${layout.pages.length}`;
    $('courseProgress').style.width = `${((index + 1) / layout.pages.length * 100).toFixed(2)}%`;
    $('prevBtn').disabled = index <= 0;
    $('nextBtn').disabled = index >= layout.pages.length - 1;
    $('sourceBtn').href = `${course.source}#${page.sectionId}`;
    renderCourseTabs();

    if (opts.save !== false) {
      saveProgress();
      try {
        history.replaceState(null, '', `#c=${course.id}&p=${index + 1}`);
      } catch (err) { /* file:// 或隐私模式可能禁用 history */ }
    }
    if (opts.focus) stage.focus({ preventScroll: true });
    window.dispatchEvent(new CustomEvent('cards:page', { detail: { course: course.id, page: index + 1 } }));
  }

  function goToPage(index, options) {
    renderPage(Object.assign({ page: index }, options || {}));
  }

  function nextPage() {
    const index = currentPageIndex();
    if (index < currentLayout().pages.length - 1) goToPage(index + 1);
  }

  function prevPage() {
    const index = currentPageIndex();
    if (index > 0) goToPage(index - 1);
  }

  function jumpToSection(sectionId) {
    const course = currentCourse();
    const index = pageForSection(course, sectionId);
    if (index < 0) return;
    closeToc();
    goToPage(index);
  }

  function switchCourse(id) {
    if (!courses.has(id) || id === currentId) return;
    currentId = id;
    renderPage({ save: true });
    if (!tocOverlay.hidden) renderToc();
  }

  /* ---------- 目录 ---------- */
  function ensureAllLayouts() {
    DATA.courses.forEach(c => ensureLayout(c));
  }

  function renderToc() {
    renderTocCourses();
    const course = courses.get(tocCourseId);
    const layout = ensureLayout(course);
    const p = courseProgress(course.id);
    $('tocList').innerHTML = course.sections.map(section => {
      const indices = layout.pages.map((pg, i) => pg.sectionId === section.id ? i : -1).filter(i => i >= 0);
      const start = indices[0] || 0;
      const end = indices[indices.length - 1] || 0;
      const done = p.page > end;
      const current = p.page >= start && p.page <= end && course.id === currentId;
      const status = done ? '已学' : current ? '正在学' : p.page >= start ? '进行中' : '未开始';
      return `<button type="button" class="toc-item${done ? ' done' : ''}${current ? ' current' : ''}" data-section="${esc(section.id)}">
        <span class="n">${esc(section.num)}</span>
        <span class="t">${esc(section.title)}<small>${indices.length} 页 · ${status}</small></span>
        <span class="s" aria-hidden="true"></span>
      </button>`;
    }).join('');
  }

  function openToc() {
    tocCourseId = currentId;
    ensureAllLayouts();
    renderToc();
    tocOverlay.hidden = false;
    $('tocClose').focus({ preventScroll: true });
  }

  function closeToc() {
    if (tocOverlay.hidden) return;
    tocOverlay.hidden = true;
    $('tocBtn').focus({ preventScroll: true });
  }

  /* ---------- 钢琴：完整 C3–D7，视口固定 14 白键 ---------- */
  const WHITE_PC = [0, 2, 4, 5, 7, 9, 11];
  const BLACK_PC = [1, 3, 6, 8, 10];
  const BLACK_AFTER = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 };

  function buildPiano() {
    const width = piano.clientWidth || 360;
    const wW = width / 14;
    const whites = [], blacks = [];
    for (let oct = 3; oct <= 7; oct++) {
      const top = oct === 7 ? 2 : 11;
      WHITE_PC.forEach(pc => { if (pc <= top) whites.push({ pc, oct, midi: (oct + 1) * 12 + pc }); });
      BLACK_PC.forEach(pc => { if (pc <= top) blacks.push({ pc, oct, midi: (oct + 1) * 12 + pc }); });
    }
    pianoInnerHTML(whites, blacks, wW);
    piano.scrollLeft = 7 * wW;
    piano._home = 7 * wW;
    pianoUserPanned = false;
  }

  function pianoInnerHTML(whites, blacks, wW) {
    const white = whites.map((k, i) => `<div class="wk" data-m="${k.midi}" role="button" aria-label="${noteName(k.midi)}" style="left:${i * wW}px;width:${wW - 0.6}px"><span class="n">${noteName(k.midi)}</span></div>`).join('');
    const black = blacks.map(k => {
      const left = ((k.oct - 3) * 7 + BLACK_AFTER[k.pc] + 1) * wW - wW * 0.31;
      return `<div class="bk" data-m="${k.midi}" role="button" aria-label="${noteName(k.midi)}" style="left:${left}px;width:${wW * 0.62}px"><span class="n">${noteName(k.midi)}</span></div>`;
    }).join('');
    $('pianoInner').style.width = (whites.length * wW) + 'px';
    $('pianoInner').innerHTML = white + black;
  }

  function pianoKey(midi) {
    return piano.querySelector(`[data-m="${midi}"]`);
  }

  function followPianoKey(el) {
    if (!el) return;
    const left = el.offsetLeft - piano.scrollLeft;
    const right = left + el.offsetWidth;
    if (left < 0) piano.scrollLeft = el.offsetLeft;
    else if (right > piano.clientWidth) piano.scrollLeft = el.offsetLeft + el.offsetWidth - piano.clientWidth;
  }

  function flashPianoKey(midi, at, ms) {
    const el = pianoKey(midi);
    if (!el) return;
    followPianoKey(el);
    el.classList.add('flash');
    clearTimeout(el._flashTimer);
    el._flashTimer = setTimeout(() => el.classList.remove('flash'), Math.max(180, ms || 420));
  }
  /* audio.js 的 voice() 会调用全局 flashKey；接到卡片钢琴上。 */
  window.flashKey = flashPianoKey;

  function playPiano(midi) {
    try {
      $('noteReadout').textContent = noteName(midi);
      voice(midi, ac().currentTime + 0.01, 1.45, 0.38, 'piano');
      flashPianoKey(midi, ac().currentTime + 0.01, 520);
    } catch (err) {
      toast('当前浏览器无法播放声音');
    }
  }

  function initPianoEvents() {
    let down = false, pid = null, sx = 0, sl = 0, moved = false, tapEl = null;
    piano.addEventListener('pointerdown', e => {
      if (e.button !== 0 || pid !== null) return;
      e.stopPropagation();
      pid = e.pointerId; down = true; sx = e.clientX; sl = piano.scrollLeft; moved = false;
      tapEl = e.target.closest('.wk,.bk');
      try { piano.setPointerCapture(e.pointerId); } catch (err) {}
    });
    piano.addEventListener('pointermove', e => {
      if (!down || e.pointerId !== pid) return;
      e.stopPropagation();
      const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 3) { moved = true; pianoUserPanned = true; }
      if (moved) { piano.scrollLeft = sl - dx; e.preventDefault(); }
    });
    const end = e => {
      if (e.pointerId !== undefined && e.pointerId !== pid) return;
      e.stopPropagation();
      if (down && !moved && tapEl) playPiano(+tapEl.dataset.m);
      down = false; pid = null; tapEl = null;
    };
    piano.addEventListener('pointerup', end);
    piano.addEventListener('pointercancel', e => {
      if (e.pointerId === pid) { down = false; pid = null; tapEl = null; }
    });
    piano.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); }, true);
  }

  /* ---------- 手势：纵向翻页，横向留给表格/图/钢琴 ---------- */
  function initSwipe() {
    let down = false, pid = null, sx = 0, sy = 0, ignored = false;
    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0 || pid !== null) return;
      down = true; pid = e.pointerId; sx = e.clientX; sy = e.clientY;
      ignored = !!e.target.closest('.tscroll,.rchart-wrap,.piano,button,a,input,select,textarea');
    });
    stage.addEventListener('pointerup', e => {
      if (!down || e.pointerId !== pid) return;
      down = false; pid = null;
      if (ignored) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dy) < 52 || Math.abs(dy) < Math.abs(dx) * 1.25) return;
      if (dy < 0) nextPage(); else prevPage();
    });
    stage.addEventListener('pointercancel', () => { down = false; pid = null; });
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    $('courseTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-course]');
      if (btn) switchCourse(btn.dataset.course);
    });
    $('prevBtn').addEventListener('click', prevPage);
    $('nextBtn').addEventListener('click', nextPage);
    $('tocBtn').addEventListener('click', openToc);
    $('tocClose').addEventListener('click', closeToc);
    tocOverlay.addEventListener('click', e => { if (e.target === tocOverlay) closeToc(); });
    $('tocCourses').addEventListener('click', e => {
      const btn = e.target.closest('[data-course]');
      if (!btn) return;
      tocCourseId = btn.dataset.course;
      renderToc();
    });
    $('tocList').addEventListener('click', e => {
      const btn = e.target.closest('[data-section]');
      if (!btn) return;
      if (tocCourseId !== currentId) switchCourse(tocCourseId);
      jumpToSection(btn.dataset.section);
    });
    cardBody.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#s-"]');
      if (!link) return;
      e.preventDefault();
      jumpToSection(link.getAttribute('href').slice(1));
    });

    document.addEventListener('keydown', e => {
      if (!tocOverlay.hidden) {
        if (e.key === 'Escape') closeToc();
        return;
      }
      if (e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); nextPage(); return; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prevPage(); return; }
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const map = { a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71, k: 72 };
      const midi = map[e.key.toLowerCase()];
      if (midi != null && currentId === 'theory') { e.preventDefault(); playPiano(midi); }
    });

    window.addEventListener('hashchange', () => {
      const h = readHash();
      if (h && courses.has(h.course)) {
        currentId = h.course;
        renderPage({ page: h.page - 1, save: false });
      }
    });

    const relayout = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const course = currentCourse();
        const oldLayout = layouts.get(course.id);
        const oldPage = oldLayout && oldLayout.pages[currentPageIndex()];
        const anchor = oldPage ? oldPage.anchor : '';
        layouts.clear();
        buildPiano();
        const layout = layoutCourse(course);
        let index = anchor ? layout.pages.findIndex(p => p.anchor === anchor) : -1;
        if (index < 0) index = courseProgress(course.id).page;
        renderPage({ page: index, save: true });
      }, 120);
    };
    window.addEventListener('resize', relayout);
    if (window.ResizeObserver) new ResizeObserver(relayout).observe(stage);

    const landscape = window.matchMedia ? window.matchMedia('(max-height:520px) and (orientation:landscape)') : null;
    const updateRotate = () => { $('rotateMask').hidden = !(landscape && landscape.matches); };
    if (landscape) {
      updateRotate();
      if (landscape.addEventListener) landscape.addEventListener('change', updateRotate);
      else landscape.addListener(updateRotate);
    }
  }

  function readHash() {
    const m = /^#c=([a-z]+)&p=(\d+)$/.exec(location.hash || '');
    return m ? { course: m[1], page: Math.max(1, parseInt(m[2], 10)) } : null;
  }

  /* ---------- 启动 ---------- */
  document.title = `姐弟厨师团 --- 卡片课 V${VERSION.v} [${VERSION.date}]`;
  document.querySelectorAll('[data-ver]').forEach(el => {
    el.innerHTML = `<b>V${VERSION.v}</b> [${VERSION.date}]`;
  });
  readProgress();
  const hash = readHash();
  if (hash && courses.has(hash.course)) currentId = hash.course;
  renderCourseTabs();
  buildPiano();
  initPianoEvents();
  initSwipe();
  bindEvents();
  renderPage({ page: hash ? hash.page - 1 : undefined, save: !hash });
  if (!storageOK) toast('浏览器未允许本地存储，进度只在本次保留');

  /* 测试钩子：只读观察 + 明确导航动作，便于验证状态机。 */
  window.__CARDS__ = {
    data: DATA,
    get courseId() { return currentId; },
    get progress() { return JSON.parse(JSON.stringify(progress)); },
    get layout() { return currentLayout(); },
    get pageIndex() { return currentPageIndex(); },
    get storageOK() { return storageOK; },
    goToPage, nextPage, prevPage, switchCourse, jumpToSection,
    openToc, closeToc, renderPage, layoutCourse,
    playPiano, buildPiano,
    get pianoRange() { return { lo: 48, hi: 98, visibleWhites: 14 }; },
  };
})();
