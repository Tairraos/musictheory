/* 只读取章节片段，不依赖首页或 dist。构建和课程测试共用相同的装配顺序。 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');
const ROOT = path.join(__dirname, '..');

function runScript(dom, file) {
  const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
  return vm.runInContext(source, dom.getInternalVMContext(), { filename: file });
}

async function loadCourse(id, { beforeParse, virtualConsole } = {}) {
  const markup = fs.readFileSync(path.join(ROOT, 'courses', id + '.inc'), 'utf8');
  const dom = new JSDOM(markup, { runScripts: 'outside-only', pretendToBeVisual: true, beforeParse, virtualConsole });
  try {
    const { document } = dom.window;
    if (document.readyState === 'loading') {
      await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
    }
    if (id === 'instrument') {
      for (const file of ['instrument-data', 'instrument-render', 'term-data', 'term-render']) {
        runScript(dom, `js/${file}.js`);
      }
    } else if (id === 'lyric') {
      for (const file of ['utils', 'lyric-data', 'lyric-render']) runScript(dom, `js/${file}.js`);
      const toast = document.createElement('div');
      toast.id = 'toast';
      document.body.append(toast);
      dom.window.buildLyricSections();
    }
    // 乐理保留空控件，浏览器内只运行一次 initTheory，避免重复生成和丢失事件。
    return dom;
  } catch (error) {
    dom.window.close();
    throw error;
  }
}

module.exports = { loadCourse, runScript };
