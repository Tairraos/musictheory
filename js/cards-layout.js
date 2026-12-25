/* 分页只移动原节点。每个章节只有一份 DOM，量高、翻页都不复制 id 和事件处理器。
 * 长卡按子模块切，表格按行切；同一大块的连续几页只改变显示范围。 */
function createCardLayout(courses) {
  const body = $('#cardBody'), library = $('#courseLibrary'), measure = $('#measureBox');
  const blocks = new Map(), cache = new Map();
  const height = el => el.getBoundingClientRect().height;
  const pad = (el, edge) => parseFloat(getComputedStyle(el)['padding' + edge]) || 0;
  const gap = 10;

  courses.forEach(course => course.sections.forEach(section => {
    blocks.set(section, section.blocks.map(html => {
      const el = document.createElement('div');
      el.className = 'block';
      el.innerHTML = html;
      library.append(el);
      return el;
    }));
  }));

  function release() {
    body.querySelectorAll('.off-page').forEach(el => el.classList.remove('off-page'));
    for (const el of Array.from(body.children)) {
      if (!el.classList.contains('block')) { el.remove(); continue; }
      el.style.zoom = '';
      library.append(el);
    }
  }

  function display(page) {
    release();
    for (const item of page.items) {
      item.hide.forEach(el => el.classList.add('off-page'));
      if (item.zoom < 1) item.el.style.zoom = item.zoom;
      body.append(item.el);
    }
    body.scrollTop = 0;
  }

  /* 两三列及短音名表保留对照关系。长字段表转为纵向的「列名 / 值」，
     不复制行或重绑播放事件。切换配器等操作会重建 tbody，因此按行补标。 */
  function fitTables(node, available) {
    for (const table of node.querySelectorAll('table')) {
      const head = table.tHead?.rows[0];
      if (!head) continue;
      const rows = table.tBodies[0].rows;
      const compact = table.tBodies[0].matches('#ivTable,#degTable,#keyTable,#cantonTable');
      if (head.cells.length <= 3 || compact) {
        table.classList.remove('field-table');
        const room = available - height(head) - 32 - heightOfTitle(table);
        if (!Array.from(rows).some(row => height(row) > room)) continue;
      }
      table.classList.add('field-table');
      const labels = Array.from(head.cells, th => th.textContent.trim());
      for (const row of rows) {
        if (row.hasAttribute('data-fields')) continue;
        row.setAttribute('data-fields', '');
        Array.from(row.cells).forEach((cell, i) => {
          const label = document.createElement('span');
          label.className = 'field-label';
          label.textContent = labels[i] || '试听';
          const value = document.createElement('div');
          value.className = 'field-value';
          value.append(...cell.childNodes);
          cell.append(label, value);
        });
      }
    }
  }

  function heightOfTitle(table) {
    const title = table.closest('.card')?.querySelector(':scope > h3');
    return title ? height(title) + 10 : 0;
  }

  /* 表头和过长记录的首字段在续页重现，正文和按钮始终使用原节点。 */
  function partsOf(block, available) {
    const ranges = [], leaves = [];
    function walk(el, allowance) {
      const first = leaves.length;
      const table = el.matches('.tscroll') && el.querySelector(':scope > table');
      const children = table ? Array.from(table.querySelectorAll(':scope > tbody > tr')) : Array.from(el.children);
      const inline = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
      const atomic = (el.tagName === 'TR' && !el.closest('.field-table'))
        || el.matches('svg, td, p, li, h3, h4, .row, .kb, .scene, .stretch, .rchart-wrap, .scan-out, .gpanel, .lyr-row, .beats, .note, .termnote, #progStrip, #cadStrip, #sevStrip');
      if (!children.length || inline || atomic || (!table && height(el) <= allowance)) {
        leaves.push(el);
      } else {
        const repeated = children[0].matches('.inst-h') || el.matches('.field-table tr')
          || (children[0].matches('h3') && el.querySelector('.tscroll')) ? children[0] : null;
        // 计算可放一条记录的净高，给表格外边距、卡片边框和重复标题留出位置。
        const tableGap = table ? parseFloat(getComputedStyle(table).marginTop) || 0 : 0;
        const inner = Math.max(90, allowance - pad(el, 'Top') - pad(el, 'Bottom')
          - (repeated ? height(repeated) + 10 : 0) - tableGap - (table ? 2 : 0));
        for (const child of children) if (child !== repeated) walk(child, inner);
      }
      if (el !== block) ranges.push({ el, first, end: leaves.length });
    }
    walk(block, available);
    return { leaves, ranges };
  }

  function splitBlock(el, blockIndex, available) {
    fitTables(el, available);
    const full = height(el);
    if (full <= available) return [{ el, blockIndex, start: 0, height: full, hide: [], zoom: 1 }];
    const { leaves, ranges } = partsOf(el, available);
    const heights = leaves.map(height);
    const slices = [];
    let start = 0;
    while (start < leaves.length) {
      // 先用原行高估算，再用实际列宽、表头、间距和自动换行校正。
      let end = start + 1, estimate = heights[start];
      while (end < leaves.length && estimate + heights[end] < available) estimate += heights[end++];
      function measureThrough(to) {
        ranges.forEach(r => r.el.classList.toggle('off-page', r.first >= to || r.end <= start));
        return height(el);
      }
      let h = measureThrough(end);
      while (h > available && end > start + 1) h = measureThrough(--end);
      while (end < leaves.length && h < available) {
        const next = measureThrough(end + 1);
        if (next > available) break;
        end++; h = next;
      }
      const hide = ranges.filter(r => r.first >= end || r.end <= start).map(r => r.el);
      const zoom = h > available ? Math.max(0.82, available / h) : 1;
      if (h > 0) slices.push({ el, blockIndex, start, hide, zoom, height: h * zoom });
      start = end;
    }
    ranges.forEach(r => r.el.classList.remove('off-page'));
    return slices;
  }

  function layout(course) {
    if (cache.has(course.id)) return cache.get(course.id);
    const stage = $('#stage'), piano = $('#pianoDock');
    const pianoH = parseFloat(getComputedStyle($('#cardsApp')).getPropertyValue('--cards-piano')) || 118;
    const area = stage.clientHeight - pad(stage, 'Top') - pad(stage, 'Bottom')
      + (piano.hidden ? 0 : height(piano)) - (course.id === 'theory' ? pianoH : 0)
      - pad(body, 'Top') - pad(body, 'Bottom') - 5;
    const width = body.clientWidth;
    const pages = [{ kind: 'cover', sectionId: '__cover__', items: [], sectionPageIndex: 0, sectionPageCount: 1 }];
    const chapters = new Map();
    // 标题与正文的有效宽度不同；长标题换行时单独扣除它的高度。
    measure.style.width = width + 'px';
    const heading = $('#cardHeading').cloneNode(true);
    heading.hidden = false;
    heading.removeAttribute('id');
    heading.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    heading.querySelector('.section-no').textContent = '00';
    heading.querySelector('.heading-kicker').textContent = '第 00 节 · 本章 1/1';
    measure.append(heading);
    const limits = course.sections.map(section => {
      heading.querySelector('h1').textContent = section.title;
      return Math.max(100, Math.floor(area - height(heading)));
    });
    heading.remove();
    measure.style.width = (width - pad(body, 'Left') - pad(body, 'Right')) + 'px';
    course.sections.forEach((section, i) => {
      const nodes = blocks.get(section), available = limits[i];
      measure.append(...nodes);
      const start = pages.length;
      let page, used = 0;
      nodes.forEach((el, blockIndex) => {
        for (const part of splitBlock(el, blockIndex, available)) {
          if (!page || used + gap + part.height > available || page.items.at(-1).el === el) {
            page = { section, sectionId: section.id, sectionPageIndex: pages.length - start, items: [] };
            pages.push(page); used = 0;
          }
          used += (page.items.length ? gap : 0) + part.height;
          page.items.push(part);
        }
      });
      library.append(...nodes);
      const count = pages.length - start;
      chapters.set(section.id, { start, count });
      for (let j = start; j < pages.length; j++) pages[j].sectionPageCount = count;
    });
    const result = { pages, chapters, width };
    cache.set(course.id, result);
    return result;
  }

  function pageOf(layout, node) {
    return layout.pages.findIndex(page => page.items.some(item => item.el.contains(node)
      && !item.hide.some(el => el.contains(node))));
  }

  return { layout, release, display, pageOf, clear: () => cache.clear(), invalidate: id => cache.delete(id) };
}
