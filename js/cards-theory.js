/* 乐理课共享状态，以及示范控件、图示和两架钢琴的同步反馈。 */
let state = { root: 0, mode: 'ionian' };

function initTheoryCards(){
  const body = $('#cardBody'), piano = $('#piano'), stop = $('#pianoStop');
  const control = 'button, tr.click, .scene, #progStrip > div, #cadStrip > div, #progLoop';
  let trigger = null, beforeClick, release, lastOnset, position;
  $('#kb').setAttribute('data-concert', '');
  initTheory();
  const loop = $('#progLoop');
  loop.setAttribute('aria-label', '循环播放');
  loop.classList.toggle('on', progLoop);
  loop.setAttribute('aria-pressed', progLoop);
  loop.addEventListener('click', () => loop.setAttribute('aria-pressed', progLoop));

  // 原课里相隔一段说明或表格的图和播放键，优先组成不可分的示范单元。
  const demos = [
    ['#progStrip', '#progPlay'], ['#cadStrip', '#cadPlay'], ['#minor3row', '#minor3note'],
    ['#tempoChips', '#tempoBeats'], ['#grooveChips', '#grooveGrid', '#groovePlay'],
    ['#bluesFig', '#bluesPlay'], ['#shuffleFig', '#shuffleChips', '#shufflePlay'],
    ['#lyricFit', '#lyricFig'], ['#stressChips', '#stressFig'], ['#phraseSpeech', '#phraseFig'],
    ['#cantonErr', '#cantonFig'], ['#ensChips', '#ensMel', '#ensPlay'],
    ['#motifFig', '#motifChips', '#motifPlay'], ['#motifGenChips', '#motifGenFig', '#motifGenPlay'],
    ['#sevStrip', '#sevPlay'], ['#modLadder', '#modPlay'],
  ];
  for (const ids of demos) {
    const group = document.createElement('div');
    const nodes = ids.map(id => $(id)).map(el => el.matches('button') ? el.closest('.row') : el);
    group.className = 'card-demo';
    nodes[0].before(group);
    group.append(...nodes);
  }

  function reset(){
    clearTimeout(release);
    if (trigger) trigger.classList.remove('playing');
    trigger = null;
    stop.disabled = true;
    body.querySelectorAll('.card-note-lit').forEach(el => {
      clearTimeout(el._noteOff);
      el.classList.remove('card-note-lit');
    });
  }

  function light(el, ms){
    el.classList.add('card-note-lit');
    clearTimeout(el._noteOff);
    el._noteOff = setTimeout(() => el.classList.remove('card-note-lit'), ms);
  }

  /* 同一时刻的多声部共用一个音头。拍点图按格循环，歌词按字走，拖腔停在末字。 */
  function lightTimeline(at, ms){
    if (!trigger || lastOnset === at) return;
    lastOnset = at;
    position++;
    let target;
    if (trigger.id === 'groovePlay' || trigger.id === 'shufflePlay') {
      const shuffle = trigger.id === 'shufflePlay';
      const hits = body.querySelectorAll(shuffle ? '#shuffleFig [data-hit]' : '#grooveGrid [data-hit]');
      target = hits[shuffle ? shufIdx * 4 + position % 4 : position % hits.length];
    } else {
      const row = trigger.parentElement;
      const i = Array.from(row.children).indexOf(trigger);
      const line = row.id === 'stressChips' ? $('#stressFig').querySelectorAll('.lyr-tl')[i]
        : row.id === 'breathChips' ? $('#breathFig').querySelectorAll('.lyr-tl')[i]
        : trigger.id === 'phraseSpeech' || trigger.id === 'phraseSing' ? $('#phraseFig').querySelectorAll('.lyr-tl')[i] : null;
      if (line) target = line.children[Math.min(position, line.children.length - 1)];
    }
    if (target) light(target, Math.min(ms, 260));
  }

  function annotate(){
    if (!body.closest('[data-course="theory"]')) return;
    if (body.querySelector('#kb')) renderKB();
    body.querySelectorAll(control).forEach(el => {
      if (!el.closest('.block')) return;
      el.classList.add('card-action');
      if (el.tagName !== 'BUTTON') {
        el.setAttribute('role', 'button');
        el.tabIndex = 0;
      }
    });
  }

  /* 章节控件原有的 onclick 先执行，只有真正启动排程的那一次点击才标为播放中。 */
  body.addEventListener('click', e => {
    if (!body.closest('[data-course="theory"]') || !e.target.closest('.block') || !e.target.closest(control)) return;
    beforeClick = TOKEN;
    if (e.target.closest('#metPlay')) stopAll();
    if (!window.AudioContext && !window.webkitAudioContext) {
      e.stopPropagation();
      toast('当前浏览器无法播放声音');
    }
  }, true);
  body.addEventListener('click', e => {
    if (!body.closest('[data-course="theory"]')) return;
    const btn = e.target.closest(control);
    if (!btn) return;
    if (btn.id === 'metStop') reset();
    if ((beforeClick !== TOKEN && kbAuto) || btn.id === 'metPlay') {
      trigger = btn;
      position = -1;
      lastOnset = null;
      btn.classList.add('playing');
      stop.disabled = false;
      /* 打断上一段的回弹，首音即使在视窗外也能跟上。 */
      if (piano._ka) kbAnimTo(piano, piano.scrollLeft, 0);
    }
    if (btn.closest('#dimBar')) {
      window.dispatchEvent(new CustomEvent('cards:resize-content', { detail: { target: $('#sceneGrid') } }));
    }
  });
  body.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card-action:not(button)')) {
      e.preventDefault(); e.target.click();
    }
  });

  window.addEventListener('mt:note', ({ detail }) => {
    const { midi, ms, litKey, scope } = detail;
    stop.disabled = false;
    clearTimeout(release);
    release = setTimeout(() => { if (!kbAuto && !MET.timer) stop.disabled = true; }, ms + 60);
    // 和弦对比只亮选中一侧；重复音按方块序号亮，不按音名全亮。
    const root = scope ? document.getElementById(scope) : body;
    if (!detail.manual) lightTimeline(detail.at, ms);
    if (root && body.contains(root) && (scope !== '' || litKey)) {
      const sel = litKey ? `[data-lit="${litKey}"]` : `[data-note="${midi}"]`;
      root.querySelectorAll(sel).forEach(el => light(el, ms));
    }
    body.querySelectorAll(`.kb [data-m="${midi}"]`).forEach(el => light(el, ms));
    if (trigger) light(trigger, Math.min(ms, 180));
    window.dispatchEvent(new CustomEvent('cards:note', { detail }));
  });
  stop.onclick = stopAll;
  window.addEventListener('mt:stop', reset);
  window.addEventListener('mt:end', reset);
  window.addEventListener('cards:page', annotate);
  window.addEventListener('cards:page-before', stopAll);
  window.addEventListener('cards:stop', stopAll);
  window.addEventListener('pagehide', stopAll);
}
