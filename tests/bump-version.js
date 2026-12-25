#!/usr/bin/env node
/* 单入口版号：脚本、页签、右上角、目录和静态资源使用同一版号。 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const page = path.join(root, 'index.html');
const app = path.join(root, 'js', 'cards-app.js');
const read = file => fs.readFileSync(file, 'utf8');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const title = '姐弟厨师团 --- 卡片课';
const version = /const VERSION = \{ v: '(\d+\.\d+)', date: '(\d{2}\.\d{2}\.\d{2})' \};/;
const markers = /(<span [^>]*data-ver>)<b>V[\d.]+<\/b> \[[\d.]+\]/g;
const assets = /((?:src|href)="(?:js|css)\/[^"?]+\.(?:js|css))(?:\?v=[\d.]+)?"/g;

function fail(message) {
  console.error('✗ ' + message);
  process.exit(1);
}

function stamp(html, v, date) {
  if (!/<title>[^<]*<\/title>/.test(html) || html.match(markers)?.length !== 2) {
    fail('index.html 应有标题、右上角及目录两处 data-ver');
  }
  return html.replace(/<title>[^<]*<\/title>/, `<title>${title} V${v} [${date}]</title>`)
    .replace(markers, (_, start) => `${start}<b>V${v}</b> [${date}]`)
    .replace(assets, (_, file) => `${file}?v=${v}"`);
}

const write = process.argv.indexOf('--write');
if (!version.test(read(app))) fail('js/cards-app.js 中找不到合法的 VERSION 常量');
if (write !== -1) {
  const v = process.argv[write + 1];
  if (!/^\d+\.\d+$/.test(v)) fail('用法：npm run bump -- 1.44');
  const today = new Date();
  const date = [today.getFullYear() % 100, today.getMonth() + 1, today.getDate()]
    .map(n => String(n).padStart(2, '0')).join('.');
  const html = stamp(read(page), v, date);
  fs.writeFileSync(app, read(app).replace(version, `const VERSION = { v: '${v}', date: '${date}' };`));
  fs.writeFileSync(page, html);
}

const [, v, date] = read(app).match(version);
const html = read(page);
if (stamp(html, v, date) !== html) fail(`首页版本与脚本不一致，请执行 npm run bump -- ${v}`);
console.log(`✓ 首页、目录与资源版本一致：V${v} [${date}]`);

// 从首页标题读上一次提交，首次从三页迁到单页时也能比较。
if (write === -1 && process.env.SKIP_VERSION_BUMP !== '1') {
  let previous;
  try {
    if (git('status', '--porcelain').trim()) {
      previous = git('show', 'HEAD:index.html').match(/<title>[^<]*V(\d+\.\d+)/)?.[1];
    }
  } catch { /* 不依赖 git 的源码副本也能独立构建和测试。 */ }
  if (previous) {
    const [major, minor] = previous.split('.').map(Number);
    const [a, b] = v.split('.').map(Number);
    if (a < major || (a === major && b <= minor)) {
      fail(`工作区有改动，版本未超过 V${previous}。请执行 npm run bump -- ${major}.${minor + 1}`);
    }
    console.log(`✓ 相对上次提交（V${previous}）已递增`);
  }
}
