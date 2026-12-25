'use strict';

const MAX_ROWS = 12;

/*
 * 在原课由 jsdom 完成初始化后，将乐器课总览拆成多张短图。
 * 每页仍由原课 rangeChart 绘制；axisItems 固定用完整总表，令各页共用原横轴。
 */
module.exports = function paginateInstrumentChart(window) {
  if (!window || !window.document) throw new TypeError('需要已初始化的 jsdom window');

  const host = window.document.getElementById('chartAll');
  if (!host) return 0;
  if (host.hasAttribute('data-cards-chart-pages')) {
    return host.querySelectorAll('.range-chart-page').length;
  }

  const chart = window.__IC__;
  if (!chart || typeof chart.all !== 'function' || typeof chart.rangeChart !== 'function') {
    throw new Error('乐器课尚未初始化：请在 instrument-render.js 完成装配后调用');
  }

  const items = chart.all();
  if (!items.length) return 0;

  const oldSwipe = host.querySelector('.swipe-top');
  const fragment = window.document.createDocumentFragment();
  if (oldSwipe) fragment.appendChild(oldSwipe);

  const options = {
    rowH: 19,
    barH: 9,
    showInBar: false,
    labelW: 122,
    highlight: ['C3', 'C5'],
    title: '全部乐器音域总览',
    axisItems: items,
  };

  let pageCount = 0;
  for (let start = 0; start < items.length; start += MAX_ROWS) {
    const pageItems = items.slice(start, start + MAX_ROWS);
    const page = window.document.createElement('div');
    page.className = 'range-chart-page';
    page.setAttribute('data-page', String(pageCount + 1));
    page.setAttribute('data-rows', String(pageItems.length));
    page.innerHTML = chart.rangeChart(pageItems, options);
    fragment.appendChild(page);
    pageCount += 1;
  }

  host.replaceChildren(fragment);
  host.setAttribute('data-cards-chart-pages', String(pageCount));
  return pageCount;
};
