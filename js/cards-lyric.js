/* 作词卡片：章节挂载后只绑定一次，翻页时按钮和输入框随原节点移动。 */
function initLyricCards() {
  const resize = target => window.dispatchEvent(new CustomEvent('cards:resize-content', { detail: { target } }));

  bindLyricChips('genre', renderGenre, resize);
  bindLyricChips('guofeng', renderGuofengType, resize);

  const output = $('#scanOut');
  if (!output) return;
  const nav = document.createElement('div');
  nav.className = 'scan-pager';
  nav.innerHTML = '<button type="button" class="btn sm">上一项</button>'
    + '<span class="mini" aria-live="polite"></span><button type="button" class="btn sm">下一项</button>';
  const [prev, count, next] = nav.children;
  let rows = [], index = 0, part = 0, parts = 1;

  /* 单项超长时，原文字与高亮在等宽的 CSS 分栏中继续，不截断、不纵滚。
     等当前项真正可见再量宽，输入时不强制整页同步布局。 */
  function updatePager() {
    const value = rows[index]?.querySelector('.scan-val');
    if (!value || (observer && !value.clientWidth)) return;
    const width = value.scrollWidth;
    parts = Math.round(width / value.clientWidth) || 1;
    part = Math.min(part, parts - 1);
    value.scrollLeft = part * width / parts;
    count.textContent = `${index + 1} / ${rows.length}` + (parts > 1 ? ` · ${part + 1}/${parts}` : '');
    prev.disabled = !index && !part;
    next.disabled = index === rows.length - 1 && part === parts - 1;
  }
  const observer = window.ResizeObserver && new ResizeObserver(updatePager);
  function show(i, page = 0) {
    if (!rows[i]) return;
    index = i;
    part = page;
    rows.forEach((row, j) => { row.hidden = j !== i; });
    if (observer) {
      observer.disconnect();
      observer.observe(rows[i].querySelector('.scan-val'));
    } else updatePager();
  }
  prev.onclick = () => part ? show(index, part - 1) : show(index - 1, Infinity);
  next.onclick = () => part + 1 < parts ? show(index, part + 1) : show(index + 1);

  bindLyricScan(target => {
    rows = Array.from(output.querySelectorAll('.scan-row'));
    if (rows.length) {
      output.append(nav);
      show(target ? 0 : index);
    } else {
      observer?.disconnect();
      index = 0;
    }
    if (target) resize(target);
  });
}
