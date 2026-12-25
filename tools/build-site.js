#!/usr/bin/env node
/* 只发布卡片入口使用的资源，课程片段和构建脚本不进 dist。 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const { document } = new JSDOM(html).window;

fs.mkdirSync(out, { recursive: true });
// 旧版部署目录可能还留有独立课程和旧入口，不能再被访问。
for (const file of ['cards.html', 'instrument.html', 'lyric.html', 'js/app.js', 'js/lyric-app.js',
  'js/instrument-data.js', 'js/instrument-render.js', 'js/term-data.js', 'js/term-render.js']) {
  fs.rmSync(path.join(out, file), { force: true });
}
for (const asset of document.querySelectorAll('script[src], link[rel="stylesheet"]')) {
  const file = (asset.src || asset.href).split('?')[0];
  fs.mkdirSync(path.join(out, path.dirname(file)), { recursive: true });
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
