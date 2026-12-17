#!/usr/bin/env node
/* ============================================================================
 * 卡片课测试（tests/cards-tests.js）
 * ----------------------------------------------------------------------------
 * jsdom 不做真实布局，这里用确定性几何桩验证“分页状态机”而非像素；
 * 手机宽度下的真实溢出、手势与钢琴拖动另由浏览器回归验证。
 * ==========================================================================*/
'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const DATA = require(path.join(ROOT, 'js', 'cards-data.js'));
const HTML = fs.readFileSync(path.join(ROOT, 'cards.html'), 'utf8');
const CSS = fs.readFileSync(path.join(ROOT, 'css', 'cards.css'), 'utf8');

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

async function loadCards(options) {
  const opts = options || {};
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => {
    const msg = String(e && e.detail && e.detail.message || e && e.message || e);
    if (!/Not implemented/i.test(msg)) errors.push(msg);
  });
  const dom = await JSDOM.fromFile(path.join(ROOT, 'cards.html'), {
    runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(window) {
      const Stub = audioStub();
      window.AudioContext = Stub; window.webkitAudioContext = Stub;
      window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
      if (opts.noStorage) {
        Object.defineProperty(window, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
      } else if (opts.store) {
        const map = new Map([['mt.cards.v1', JSON.stringify(opts.store)]]);
        Object.defineProperty(window, 'localStorage', { configurable: true, value: {
          getItem: k => map.has(k) ? map.get(k) : null,
          setItem: (k, v) => map.set(k, String(v)),
          removeItem: k => map.delete(k), clear: () => map.clear(),
        } });
      }
      const width = el => el.id === 'cardBody' || el.id === 'stage' || el.id === 'piano' ? 360 : 0;
      const height = el => ({
        stage: 382, cardBody: 240, piano: 82, pianoDock: 118,
      }[el.id] || 0);
      Object.defineProperty(window.Element.prototype, 'clientWidth', { configurable: true, get() { return width(this); } });
      Object.defineProperty(window.Element.prototype, 'clientHeight', { configurable: true, get() { return height(this); } });
      Object.defineProperty(window.Element.prototype, 'scrollHeight', { configurable: true, get() { return height(this); } });
      Object.defineProperty(window.Element.prototype, 'scrollWidth', { configurable: true, get() { return width(this); } });
      Object.defineProperty(window.Element.prototype, 'offsetWidth', { configurable: true, get() {
        if (this.classList && this.classList.contains('wk')) return 20;
        if (this.classList && this.classList.contains('bk')) return 12;
        return width(this);
      } });
      Object.defineProperty(window.Element.prototype, 'offsetLeft', { configurable: true, get() {
        return parseFloat(this.style && this.style.left) || 0;
      } });
      window.Element.prototype.getBoundingClientRect = function () {
        let h = 20;
        if (this.id === 'measureBox') h = this.innerHTML.includes('card-heading') ? 52 : 28;
        if (this.id === 'pianoDock') h = 118;
        if (this.id === 'stage') h = 382;
        return { x: 0, y: 0, top: 0, left: 0, right: width(this), bottom: h,
          width: width(this), height: h, toJSON() {} };
      };
    },
  });
  await new Promise(resolve => {
    if (dom.window.document.readyState === 'complete') return resolve();
    dom.window.addEventListener('load', resolve, { once: true });
  });
  return { dom, errors };
}

async function withCards(fn, options) {
  const { dom, errors } = await loadCards(options);
  try {
    await fn(dom.window, dom.window.document);
    assert.deepEqual(errors, [], '卡片页执行期间不应有脚本错误');
  } finally { dom.window.close(); }
}

function pointer(window, target, type, x, y) {
  const e = new window.Event(type, { bubbles: true, cancelable: true });
  Object.defineProperties(e, {
    pointerId: { value: 1 }, button: { value: 0 }, clientX: { value: x }, clientY: { value: y },
  });
  target.dispatchEvent(e);
}

test('K1 卡片数据完整：三门课章节齐全且没有空页', () => {
  assert.deepEqual(DATA.courses.map(c => [c.id, c.sections.length]), [
    ['theory', 17], ['instrument', 16], ['lyric', 16],
  ]);
  const expected = {
    theory: ['s-start', 's-halfnote', 's-majmin', 's-modes', 's-penta', 's-chord', 's-cadence', 's-tempo', 's-meter', 's-groove', 's-form', 's-lyric', 's-key', 's-emotion', 's-ensemble', 's-advance', 's-cheat'],
    instrument: ['s-read', 's-all', 's-key', 's-strings', 's-guitar', 's-pluck', 's-wood', 's-sax', 's-brass', 's-perc', 's-voice', 's-folk', 's-elec', 's-terms', 's-arrange', 's-speed'],
    lyric: ['s-rule', 's-genre', 's-rhyme', 's-cn', 's-en', 's-image', 's-parts', 's-hook', 's-school', 's-guofeng', 's-guofeng-craft', 's-frame', 's-ban', 's-fix', 's-album', 's-check'],
  };
  const htmlOf = id => DATA.courses.find(c => c.id === id).sections
    .flatMap(s => s.blocks).filter(b => b.type === 'html').map(b => b.html).join('');
  assert.equal((htmlOf('theory').match(/class="scene"/g) || []).length, 91, '91 张场景卡不能丢');
  assert.equal((htmlOf('instrument').match(/class="inst"/g) || []).length, 46, '46 件乐器卡不能丢');
  assert.equal((htmlOf('lyric').match(/class="school"/g) || []).length, 8, '八派卡不能丢');
  DATA.courses.forEach(c => {
    assert.deepEqual(c.sections.map(s => s.id), expected[c.id]);
    c.sections.forEach(s => {
      assert.ok(s.title.trim(), `${c.id}/${s.id} 缺标题`);
      assert.ok(s.blocks.length > 0, `${c.id}/${s.id} 是空章节`);
      s.blocks.forEach(b => {
        if (b.type === 'table') assert.ok(b.rows.length > 0, `${c.id}/${s.id} 有空表`);
        else assert.ok(b.html && b.html.trim(), `${c.id}/${s.id} 有空块`);
      });
    });
  });
});

test('K2 页面装配：资源顺序、版本副本与固定视口样式', () => {
  assert.match(HTML, /<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">/);
  assert.deepEqual([...HTML.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)].map(m => m[1]), [
    'js/data.js', 'js/utils.js', 'js/audio.js', 'js/cards-data.js', 'js/cards-app.js',
  ]);
  assert.match(HTML, /css\/cards\.css/);
  assert.equal((HTML.match(/class="[^"]*\bver\b[^"]*" data-ver/g) || []).length, 2);
  assert.match(CSS, /html,body\{[^}]*overflow:hidden/);
  assert.match(CSS, /\.card-body\{[^}]*overflow:hidden/);
  assert.match(CSS, /\.piano\{[^}]*overflow-x:auto/);
});

test('K3 内容控件已静态化，不把假按钮带进卡片页', () => {
  DATA.courses.forEach(c => c.sections.forEach(s => s.blocks.forEach(b => {
    if (b.type === 'html') {
      assert.doesNotMatch(b.html, /<button\b/i, `${c.id}/${s.id} 残留按钮`);
      assert.doesNotMatch(b.html, /<rect[^>]*width="-/i, `${c.id}/${s.id} 残留负宽度矩形`);
    }
  })));
});

test('K4 导航状态机：翻页、边界与章节跳转', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    assert.equal(api.courseId, 'theory');
    assert.equal(api.pageIndex, 0);
    assert.equal(window.document.getElementById('prevBtn').disabled, true);
    api.nextPage();
    assert.equal(api.pageIndex, 1);
    api.prevPage();
    assert.equal(api.pageIndex, 0);
    api.jumpToSection('s-modes');
    assert.equal(api.layout.pages[api.pageIndex].sectionId, 's-modes');
    assert.match(window.document.getElementById('crumbs').textContent, /七个调式/);
    api.goToPage(api.layout.pages.length - 1);
    assert.equal(window.document.getElementById('nextBtn').disabled, true);
  });
});

test('K5 三课进度独立，切课与目录跳转不串线', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    api.jumpToSection('s-modes');
    const theoryPage = api.pageIndex;
    api.switchCourse('lyric');
    api.jumpToSection('s-guofeng');
    const lyricPage = api.pageIndex;
    assert.notEqual(theoryPage, lyricPage);
    api.switchCourse('instrument');
    assert.equal(api.pageIndex, 0);
    api.switchCourse('theory');
    assert.equal(api.pageIndex, theoryPage);
    api.switchCourse('lyric');
    assert.equal(api.pageIndex, lyricPage);
    assert.equal(api.progress.lyric.sectionId, 's-guofeng');
  });
});

test('K6 本地进度可恢复，损坏数据安全回落', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    api.switchCourse('lyric');
    api.jumpToSection('s-check');
    const saved = JSON.parse(window.localStorage.getItem('mt.cards.v1'));
    assert.equal(saved.lyric.sectionId, 's-check');
    assert.ok(saved.lyric.page > 0);
  }, { store: { lyric: { page: 3, sectionId: 's-rhyme', updatedAt: 1 } } });
  await withCards(window => {
    assert.equal(window.__CARDS__.courseId, 'theory');
    window.__CARDS__.switchCourse('lyric');
    assert.equal(window.__CARDS__.pageIndex, 3);
  }, { store: { lyric: { page: 3, sectionId: 's-rhyme', updatedAt: 1 }, theory: { page: -9 } } });
});

test('K7 目录：全章节、课程切换、跳转后关闭', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    api.openToc();
    const overlay = window.document.getElementById('tocOverlay');
    assert.equal(overlay.hidden, false);
    assert.equal(window.document.querySelectorAll('#tocList .toc-item').length, 17);
    window.document.querySelector('#tocCourses [data-course="instrument"]').click();
    assert.equal(window.document.querySelectorAll('#tocList .toc-item').length, 16);
    window.document.querySelector('#tocList [data-section="s-strings"]').click();
    assert.equal(overlay.hidden, true);
    assert.equal(api.courseId, 'instrument');
    assert.equal(api.layout.pages[api.pageIndex].sectionId, 's-strings');
  });
});

test('K8 钢琴：C3–D7 全音域、14 白键视口、发声闪键', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    assert.equal(window.document.querySelectorAll('#piano .wk').length, 30);
    assert.equal(window.document.querySelectorAll('#piano .bk').length, 21);
    assert.deepEqual(JSON.parse(JSON.stringify(api.pianoRange)), { lo: 48, hi: 98, visibleWhites: 14 });
    api.playPiano(98);
    assert.equal(window.document.getElementById('noteReadout').textContent, 'D7');
    assert.ok(window.document.querySelector('#piano [data-m="98"]').classList.contains('flash'));
    api.switchCourse('lyric');
    assert.equal(window.document.getElementById('pianoDock').hidden, true);
  });
});

test('K9 手势：上滑下一页、下滑上一页、横向不翻页', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    const stage = window.document.getElementById('stage');
    pointer(window, stage, 'pointerdown', 180, 300);
    pointer(window, stage, 'pointerup', 180, 180);
    assert.equal(api.pageIndex, 1);
    pointer(window, stage, 'pointerdown', 180, 300);
    pointer(window, stage, 'pointerup', 180, 380);
    assert.equal(api.pageIndex, 0);
    pointer(window, stage, 'pointerdown', 100, 300);
    pointer(window, stage, 'pointerup', 260, 305);
    assert.equal(api.pageIndex, 0);
  });
});

test('K10 深链与 localStorage 不可用时的降级', async () => {
  await withCards(window => {
    window.location.hash = '#c=instrument&p=2';
    window.dispatchEvent(new window.HashChangeEvent('hashchange'));
    assert.equal(window.__CARDS__.courseId, 'instrument');
    assert.equal(window.__CARDS__.pageIndex, 1);
  });
  await withCards(window => {
    assert.equal(window.__CARDS__.storageOK, false);
    window.__CARDS__.nextPage();
    assert.equal(window.__CARDS__.pageIndex, 1);
  }, { noStorage: true });
});

test('K11 全课程所有分页都能渲染，且每页非空', async () => {
  await withCards(window => {
    const api = window.__CARDS__;
    DATA.courses.forEach(c => {
      api.switchCourse(c.id);
      const total = api.layout.pages.length;
      assert.ok(total >= c.sections.length, `${c.id} 页数不应少于章节数`);
      for (let i = 0; i < total; i++) {
        api.goToPage(i, { save: false });
        assert.equal(window.document.querySelectorAll('#cardBody .block').length > 0, true,
          `${c.id} 第 ${i + 1} 页为空`);
        assert.match(window.document.getElementById('sectionTitle').textContent, /\S/);
      }
    });
  });
});
