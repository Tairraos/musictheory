/* 手机卡片课：分页见 cards-layout.js，交互控件在启动时装配一次。 */
(function () {
  'use strict';
  const VERSION = { v: '1.45', date: '26.12.25' };
  const STORE_KEY = 'mt.cards.v2';
  const data = window.MT_CARDS;
  const courses = new Map(data.courses.map(course => [course.id, course]));
  const app = $('#cardsApp'), stage = $('#stage'), body = $('#cardBody');
  const pianoDock = $('#pianoDock'), overlay = $('#tocOverlay');
  const pager = createCardLayout(data.courses);
  const progress = Object.create(null);
  let currentId = 'theory', tocId, index = 0, storageOK = true;
  let resizeTimer, lastSize;

  function esc(text) {
    return String(text).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]));
  }

  function loadProgress() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORE_KEY) || localStorage.getItem('mt.cards.v1') || '{}') || {};
    } catch (error) {
      // 损坏的记录可用下一次有效写入修复；禁用存储时仍可在当前页面切课。
      if (!(error instanceof SyntaxError)) storageOK = false;
    }
    if (courses.has(saved.currentId)) currentId = saved.currentId;
    courses.forEach(({ id }) => {
      const p = saved[id] || {};
      progress[id] = {
        page: Number.isInteger(p.page) ? p.page : 0,
        sectionId: typeof p.sectionId === 'string' ? p.sectionId : '',
        block: Number.isInteger(p.block) ? p.block : null,
        offset: Number.isInteger(p.offset) ? p.offset : 0,
        completed: Array.isArray(p.completed) ? p.completed : [],
        updatedAt: Number(p.updatedAt) || 0,
      };
    });
  }

  function saveProgress(page) {
    const p = progress[currentId], first = page.items[0];
    p.page = index;
    p.sectionId = page.sectionId;
    p.block = first ? first.blockIndex : null;
    p.offset = first ? first.start : 0;
    p.updatedAt = Date.now();
    if (page.section && page.sectionPageIndex + 1 === page.sectionPageCount && !p.completed.includes(page.sectionId)) {
      p.completed.push(page.sectionId);
    }
    if (storageOK) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify({ ...progress, currentId })); }
      catch (error) { storageOK = false; toast('无法保存进度，本次仍可正常学习'); }
    }
    try { history.replaceState(null, '', `#c=${currentId}&p=${index + 1}`); }
    catch (error) { /* 部分浏览器禁止在本地文件上改写地址 */ }
  }

  const layout = id => pager.layout(courses.get(id));
  const clamp = (n, pages) => Math.max(0, Math.min(n, pages.length - 1));

  /* 换机或地址栏伸缩会改变页数，用章节、内容块和块内位置恢复阅读点。 */
  function resume(id) {
    const p = progress[id], { pages, chapters } = layout(id);
    const chapter = chapters.get(p.sectionId);
    if (!chapter) return clamp(p.page, pages);
    if (p.block == null) return pages[p.page]?.sectionId === p.sectionId ? p.page : chapter.start;
    let best = chapter.start;
    for (let i = chapter.start; i < chapter.start + chapter.count; i++) {
      const first = pages[i].items[0];
      if (first.blockIndex > p.block || (first.blockIndex === p.block && first.start > p.offset)) break;
      best = i;
    }
    return best;
  }

  function coverHTML(course, count) {
    return `<div class="course-cover" data-cover>
      <div class="cover-art"><img src="${esc(course.cover)}" alt="${esc(course.title)}封面插画" draggable="false"></div>
      <div class="cover-copy">
        <p class="cover-kicker">姐弟厨师团 · ${course.sections.length} 节 · ${count - 1} 页</p>
        <h1>${esc(course.title)}</h1>
        <p class="cover-subtitle">${esc(course.subtitle)}</p>
        <p class="cover-intro">${esc(course.intro)}</p>
        <button class="cover-start" type="button" data-cover-start>开始学习 <span aria-hidden="true">↑</span></button>
      </div>
    </div>`;
  }

  function renderPage(options = {}) {
    const course = courses.get(currentId);
    if (!options.preserveAudio) window.dispatchEvent(new Event('cards:page-before'));
    const switching = app.dataset.course !== currentId;
    app.dataset.course = currentId;
    app.style.setProperty('--cards-accent', course.accent);
    pianoDock.hidden = currentId !== 'theory';
    const { pages } = layout(currentId);
    index = Number.isInteger(options.page) ? clamp(options.page, pages) : resume(currentId);
    const page = pages[index], section = page.section;
    $('#cardHeading').hidden = !section;
    pager.display(page);
    if (section) {
      $('#sectionNo').textContent = section.num;
      $('#sectionTitle').textContent = section.title;
      $('#headingKicker').textContent = `第 ${section.num} 节 · 本章 ${page.sectionPageIndex + 1} / ${page.sectionPageCount}`;
    } else {
      body.innerHTML = coverHTML(course, pages.length);
    }
    $('#crumbs').innerHTML = `<b>${esc(course.title)}</b><i>/</i><span>${section ? esc(section.title) : '课程封面'}</span>`;
    $('#pageCount').textContent = `${index + 1} / ${pages.length}`;
    $('#courseProgress').style.width = `${(index + 1) / pages.length * 100}%`;
    $('#prevBtn').disabled = index === 0;
    $('#nextBtn').disabled = index === pages.length - 1;
    $$('#courseTabs button').forEach(el => {
      const current = el.dataset.course === currentId;
      el.setAttribute('aria-pressed', current);
      el.classList.toggle('on', current);
    });
    if (switching && !pianoDock.hidden) renderKB();
    if (options.save !== false) saveProgress(page);
    window.dispatchEvent(new CustomEvent('cards:page', { detail: { course: currentId, page: index + 1 } }));
  }

  function goToPage(page, options) { renderPage({ ...options, page }); }
  function prevPage() { if (index > 0) goToPage(index - 1); }
  function nextPage() { if (index + 1 < layout(currentId).pages.length) goToPage(index + 1); }
  function switchCourse(id) {
    if (!courses.has(id) || id === currentId) return;
    currentId = id;
    renderPage();
  }

  function jumpToSection(sectionId, id = currentId) {
    const n = sectionId === '__cover__' ? 0 : layout(id).chapters.get(sectionId)?.start;
    if (n == null) return;
    closeToc();
    currentId = id;
    goToPage(n);
  }

  function renderToc() {
    const course = courses.get(tocId), p = progress[tocId];
    const { chapters } = layout(tocId);
    $('#tocCourses').innerHTML = data.courses.map(c => {
      const pct = Math.round(100 * resume(c.id) / Math.max(1, layout(c.id).pages.length - 1));
      return `<button type="button" data-course="${c.id}" aria-pressed="${c.id === tocId}" class="toc-course${c.id === tocId ? ' on' : ''}">${c.title} · ${pct}%</button>`;
    }).join('');
    const cover = { id: '__cover__', title: course.title + '封面', num: '封面' };
    $('#tocList').innerHTML = [cover, ...course.sections].map(section => {
      const current = (p.sectionId || '__cover__') === section.id;
      const done = p.completed.includes(section.id);
      const label = current ? (currentId === tocId ? '正在学' : '上次读到') : done ? '已读至末页' : '';
      const count = chapters.get(section.id)?.count || 1;
      return `<button type="button" class="toc-item${current ? ' current' : done ? ' done' : ''}" data-section="${esc(section.id)}"${current ? ' aria-current="location"' : ''}>
        <span class="n">${section.num}</span><span class="t">${esc(section.title)}<small>${count} 页${label ? ' · ' + label : ''}</small></span>
        <span class="s" aria-hidden="true"></span></button>`;
    }).join('');
    const list = $('#tocList');
    list.scrollTop = 0;
    const current = list.querySelector('.current');
    if (current) list.scrollTop = current.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 3;
  }

  function openToc() {
    window.dispatchEvent(new Event('cards:stop'));
    tocId = currentId;
    overlay.hidden = false;
    app.inert = true;
    renderToc();
    $('#tocClose').focus({ preventScroll: true });
  }
  function closeToc() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    app.inert = false;
    $('#tocBtn').focus({ preventScroll: true });
  }

  /* 跟踪到窗口级的 pointerup，手指滑出舞台也不会丢失下一次手势。 */
  function bindSwipe() {
    let start = null;
    stage.addEventListener('pointerdown', e => {
      if (start || e.button !== 0 || e.isPrimary === false) return;
      if (e.target.closest('button,a,select,input,label,textarea,.rchart-wrap,.kb,.card-action:not(.scene,tr),[contenteditable]')) return;
      start = e;
    });
    window.addEventListener('pointercancel', e => { if (start?.pointerId === e.pointerId) start = null; });
    window.addEventListener('blur', () => { start = null; });
    window.addEventListener('pointerup', e => {
      if (!start || start.pointerId !== e.pointerId) return;
      const dx = e.clientX - start.clientX, dy = e.clientY - start.clientY;
      start = null;
      if (!overlay.hidden || Math.abs(dy) < 48 || Math.abs(dy) < Math.abs(dx) * 1.25) return;
      if (dy < 0) nextPage(); else prevPage();
    });
  }

  function handleLink(e) {
    if (e.target.closest('[data-cover-start]')) { nextPage(); return; }
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    const anchor = link.hash.slice(1);
    if (anchor.startsWith('t-')) {
      const term = document.getElementById(anchor);
      const n = term ? pager.pageOf(layout(currentId), term) : -1;
      if (n < 0) return;
      goToPage(n);
      term.classList.add('term-target');
      setTimeout(() => term.classList.remove('term-target'), 2200);
    } else if (anchor.startsWith('s-')) {
      jumpToSection(anchor);
    } else {
      openLocation(link.hash);
    }
  }

  function openLocation(hash = location.hash) {
    const params = new URLSearchParams(hash.slice(1));
    const id = params.get('c'), page = Number(params.get('p')) - 1;
    if (courses.has(id)) currentId = id;
    const section = params.get('s');
    if (section && courses.get(currentId).sections.some(s => s.id === section)) {
      jumpToSection(section);
      return;
    }
    // 同一地址刷新优先恢复语义位置；显式分享的不同页码仍然可以直接打开。
    const explicit = courses.has(id) && Number.isInteger(page) && page >= 0 && page !== progress[id].page;
    renderPage({ page: explicit ? page : undefined });
  }

  function reflow(target) {
    const editing = document.activeElement === $('#scanIn') ? document.activeElement : null;
    const selection = editing && [editing.selectionStart, editing.selectionEnd];
    pager.release();
    if (target) pager.invalidate(currentId); else pager.clear();
    const focus = target || editing;
    const n = focus ? pager.pageOf(layout(currentId), focus) : -1;
    renderPage({ page: n >= 0 ? n : undefined, preserveAudio: !!target });
    if (editing && !target) {
      editing.focus({ preventScroll: true });
      editing.setSelectionRange(...selection);
    }
    if (!target && !pianoDock.hidden) renderKB();
    if (!overlay.hidden) renderToc();
  }

  function resize() {
    const landscape = window.matchMedia?.('(max-height: 520px) and (orientation: landscape)').matches;
    $('#rotateMask').hidden = !landscape;
    clearTimeout(resizeTimer);
    if (landscape) return;
    const size = app.clientWidth + ':' + app.clientHeight;
    if (size !== lastSize) resizeTimer = setTimeout(() => { lastSize = size; reflow(); }, 100);
  }

  function bindEvents() {
    $('#courseTabs').innerHTML = data.courses.map(c => `<button class="course-tab" type="button" data-course="${c.id}">${c.title}</button>`).join('');
    $('#courseTabs').onclick = e => switchCourse(e.target.closest('button')?.dataset.course);
    $('#prevBtn').onclick = prevPage;
    $('#nextBtn').onclick = nextPage;
    $('#tocBtn').onclick = openToc;
    $('#tocClose').onclick = closeToc;
    overlay.onclick = e => { if (e.target === overlay) closeToc(); };
    $('#tocCourses').onclick = e => {
      const btn = e.target.closest('button');
      if (btn) { tocId = btn.dataset.course; renderToc(); }
    };
    $('#tocList').onclick = e => {
      const btn = e.target.closest('[data-section]');
      if (btn) jumpToSection(btn.dataset.section, tocId);
    };
    body.addEventListener('click', handleLink);
    bindSwipe();
    document.addEventListener('keydown', e => {
      if (!overlay.hidden) { if (e.key === 'Escape') closeToc(); return; }
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
      if (['ArrowRight', 'ArrowDown'].includes(e.key)) { e.preventDefault(); nextPage(); return; }
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); prevPage(); return; }
      if (currentId !== 'theory' || e.repeat) return;
      if (e.code === 'Space' && !e.target.closest('button,a,[role="button"]')) { e.preventDefault(); stopAll(); return; }
      const key = 'awsedftgyhujk'.indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && key >= 0) playPiano(60 + key);
    });
    window.addEventListener('hashchange', () => openLocation());
    window.addEventListener('resize', resize);
    window.addEventListener('cards:resize-content', e => reflow(e.detail.target));
    // 换调、换配器会直接替换表格行，旧的行范围即使暂时不可见也要作废。
    for (const type of ['change', 'click']) body.addEventListener(type, e => {
      if (currentId !== 'theory' || !body.contains(e.target)) return;
      const control = e.target.closest('button,select,input');
      if (!control || control.closest('#dimBar')) return;
      const replaced = (type === 'change' && control.matches('select')) || control.closest('#ensChips');
      if (replaced || body.scrollHeight > body.clientHeight + 1) reflow(control);
    });
  }

  function playPiano(midi) {
    if (currentId === 'theory') kbTap($('#piano'), $(`#piano [data-m="${midi}"]`));
  }

  document.title = `姐弟厨师团 --- 卡片课 V${VERSION.v} [${VERSION.date}]`;
  $$('[data-ver]').forEach(el => { el.innerHTML = `<b>V${VERSION.v}</b> [${VERSION.date}]`; });
  loadProgress();
  initTheoryCards();
  initLyricCards();
  bindEvents();
  lastSize = app.clientWidth + ':' + app.clientHeight;
  resize();
  openLocation();
  if (!storageOK) toast('无法保存进度，本次仍可正常学习');

  window.__CARDS__ = {
    data,
    get courseId() { return currentId; },
    get progress() { return JSON.parse(JSON.stringify(progress)); },
    get layout() { return layout(currentId); },
    get pageIndex() { return index; },
    get storageOK() { return storageOK; },
    goToPage, nextPage, prevPage, switchCourse, jumpToSection, openToc, closeToc, renderPage, playPiano,
  };
})();
