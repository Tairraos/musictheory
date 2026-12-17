/* 由 tools/build-cards-data.js 生成，请勿手改。内容真源是三个原始单页课程。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MT_CARDS = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  return {
  "version": 1,
  "courses": [
    {
      "id": "theory",
      "title": "乐理课",
      "subtitle": "把声音的规则，一页页弄明白",
      "source": "index.html",
      "accent": "#6D5BD0",
      "intro": "没有枯燥的符号，这里是一个可以自由调味的声音工坊。不背公式、不看天书，每一个模块内容都能点、能听 —— 大调小调、七个调式、五声、和弦进行、行板、拍号、词曲咬合、移调、听感配方，主流的音乐语言一次玩透。一路玩到最后你会发现：雨天的清冷、午后的松弛、某刻的心事，原来都可以用音乐说出来。我们一起创作吧，用音乐表达生活，让世界更鲜活。",
      "sections": [
        {
          "id": "s-start",
          "num": "00",
          "title": "先弄响一架钢琴",
          "lead": "先确认音箱开着。下面这架键盘是活的：点白键黑键都会出声； 选好\"调\"和\"调式\"后，属于这个音阶的键会亮起来——你能直接看见哪些音被选中，这就是调式的全部秘密。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">先确认音箱开着。下面这架键盘是活的：点白键黑键都会出声；\n    选好\"调\"和\"调式\"后，属于这个音阶的键会亮起来——你能直接看见哪些音被选中，这就是调式的全部秘密。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"stretch\" style=\"margin-bottom:10px\">\n      <div class=\"row\">\n        <label class=\"cap\">调（主音）</label>\n        <span class=\"static-select\">C</span>\n        <label class=\"cap\" style=\"margin-left:10px\">调式</label>\n        <span class=\"static-select\">大调 · Ionian</span>\n      </div>\n      <div class=\"row\">\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放音阶</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 下行</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\">✕ 停止</span>\n      </div>\n    </div>\n    <!-- 这一架固定只画 C4–B5 两个八度：没有溢出的键、不能拖动（data-fixed），单击照常弹奏；\n         完整音域 C3–D7 在页面底部的常驻钢琴（#dockKb）上 -->\n    <div class=\"static-figure-note\">静态示意 · 请用页面底部钢琴弹奏</div><div class=\"kb\" data-lo=\"4\" data-hi=\"5\" data-top=\"11\" data-fixed=\"1\"><div style=\"position: relative; height: 100%; width: 100%;\"><div class=\"wk on\" style=\"left: 0%; width: 7.031746031746032%;\" data-m=\"60\"><span class=\"s\">1</span><span class=\"n\">C4</span></div><div class=\"wk on\" style=\"left: 7.142857142857142%; width: 7.031746031746032%;\" data-m=\"62\"><span class=\"s\">2</span><span class=\"n\">D4</span></div><div class=\"wk on\" style=\"left: 14.285714285714285%; width: 7.031746031746032%;\" data-m=\"64\"><span class=\"s\">3</span><span class=\"n\">E4</span></div><div class=\"wk on\" style=\"left: 21.42857142857143%; width: 7.031746031746032%;\" data-m=\"65\"><span class=\"s\">4</span><span class=\"n\">F4</span></div><div class=\"wk on\" style=\"left: 28.57142857142857%; width: 7.031746031746032%;\" data-m=\"67\"><span class=\"s\">5</span><span class=\"n\">G4</span></div><div class=\"wk on\" style=\"left: 35.71428571428571%; width: 7.031746031746032%;\" data-m=\"69\"><span class=\"s\">6</span><span class=\"n\">A4</span></div><div class=\"wk on\" style=\"left: 42.85714285714286%; width: 7.031746031746032%;\" data-m=\"71\"><span class=\"s\">7</span><span class=\"n\">B4</span></div><div class=\"wk on\" style=\"left: 50%; width: 7.031746031746032%;\" data-m=\"72\"><span class=\"s\">1</span><span class=\"n\">C5</span></div><div class=\"wk on\" style=\"left: 57.14285714285714%; width: 7.031746031746032%;\" data-m=\"74\"><span class=\"s\">2</span><span class=\"n\">D5</span></div><div class=\"wk on\" style=\"left: 64.28571428571429%; width: 7.031746031746032%;\" data-m=\"76\"><span class=\"s\">3</span><span class=\"n\">E5</span></div><div class=\"wk on\" style=\"left: 71.42857142857142%; width: 7.031746031746032%;\" data-m=\"77\"><span class=\"s\">4</span><span class=\"n\">F5</span></div><div class=\"wk on\" style=\"left: 78.57142857142857%; width: 7.031746031746032%;\" data-m=\"79\"><span class=\"s\">5</span><span class=\"n\">G5</span></div><div class=\"wk on\" style=\"left: 85.71428571428572%; width: 7.031746031746032%;\" data-m=\"81\"><span class=\"s\">6</span><span class=\"n\">A5</span></div><div class=\"wk on\" style=\"left: 92.85714285714285%; width: 7.031746031746032%;\" data-m=\"83\"><span class=\"s\">7</span><span class=\"n\">B5</span></div><div class=\"bk\" style=\"left: 4.928571428571429%; width: 4.428571428571428%;\" data-m=\"61\"><span class=\"n\"><span class=\"p\">C♯</span><span class=\"o\">4</span></span></div><div class=\"bk\" style=\"left: 12.071428571428571%; width: 4.428571428571428%;\" data-m=\"63\"><span class=\"n\"><span class=\"p\">D♯</span><span class=\"o\">4</span></span></div><div class=\"bk\" style=\"left: 26.357142857142858%; width: 4.428571428571428%;\" data-m=\"66\"><span class=\"n\"><span class=\"p\">F♯</span><span class=\"o\">4</span></span></div><div class=\"bk\" style=\"left: 33.5%; width: 4.428571428571428%;\" data-m=\"68\"><span class=\"n\"><span class=\"p\">G♯</span><span class=\"o\">4</span></span></div><div class=\"bk\" style=\"left: 40.64285714285714%; width: 4.428571428571428%;\" data-m=\"70\"><span class=\"n\"><span class=\"p\">A♯</span><span class=\"o\">4</span></span></div><div class=\"bk\" style=\"left: 54.92857142857142%; width: 4.428571428571428%;\" data-m=\"73\"><span class=\"n\"><span class=\"p\">C♯</span><span class=\"o\">5</span></span></div><div class=\"bk\" style=\"left: 62.07142857142858%; width: 4.428571428571428%;\" data-m=\"75\"><span class=\"n\"><span class=\"p\">D♯</span><span class=\"o\">5</span></span></div><div class=\"bk\" style=\"left: 76.35714285714286%; width: 4.428571428571428%;\" data-m=\"78\"><span class=\"n\"><span class=\"p\">F♯</span><span class=\"o\">5</span></span></div><div class=\"bk\" style=\"left: 83.50000000000001%; width: 4.428571428571428%;\" data-m=\"80\"><span class=\"n\"><span class=\"p\">G♯</span><span class=\"o\">5</span></span></div><div class=\"bk\" style=\"left: 90.64285714285714%; width: 4.428571428571428%;\" data-m=\"82\"><span class=\"n\"><span class=\"p\">A♯</span><span class=\"o\">5</span></span></div></div></div>\n    <div class=\"note\">当前：<b>C 大调</b>（Ionian）　规则：<b>2 2 1 2 2 2</b>　明亮 · 稳定</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-halfnote",
          "num": "01",
          "title": "半音、全音与音程",
          "lead": "音乐的最小单位是半音（钢琴上相邻的两个键，中间没有别的键）。 两个半音是一个全音。所有\"风格差异\"都能还原成一串半音的排布——记住这句话，后面全部内容都是它的推论。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">音乐的最小单位是<b>半音</b>（钢琴上相邻的两个键，中间没有别的键）。\n    两个半音是一个<b>全音</b>。所有\"风格差异\"都能还原成一串半音的排布——记住这句话，后面全部内容都是它的推论。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>先量两个音之间有多远</h3>\n    <div class=\"row\" style=\"margin:8px 0\">\n      <label class=\"cap\">起点</label><span class=\"static-select\">C4</span>\n      <label class=\"cap\">终点</label><span class=\"static-select\">C4</span>\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 听听这个音程</span>\n    </div>\n    <div class=\"grid2\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\">音程名称</div><div class=\"big\">大三度</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\">包含几个半音</div><div class=\"big\">4 个</div>\n      </div>\n    </div>\n    <div class=\"note\"><b>C4 → E4</b>：亮、宽。大调的味道就在这。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>十三个音程的听感（点一行听一下）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>音程</th><th>半音数</th><th>听感关键词</th><th></th></tr>",
              "rows": [
                "<td><b>纯一度</b></td><td class=\"mono\">0</td><td class=\"mini\">同一个音。静止、不动</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>小二度</b></td><td class=\"mono\">1</td><td class=\"mini\">刺耳、悬着、想解决（恐怖片最爱）</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>大二度</b></td><td class=\"mono\">2</td><td class=\"mini\">全音。走两步，叙事感</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>小三度</b></td><td class=\"mono\">3</td><td class=\"mini\">暗、柔。小调的味道就在这</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>大三度</b></td><td class=\"mono\">4</td><td class=\"mini\">亮、宽。大调的味道就在这</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>纯四度</b></td><td class=\"mono\">5</td><td class=\"mini\">开阔、踏实（婚礼进行曲开头）</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>三全音</b></td><td class=\"mono\">6</td><td class=\"mini\">极不安。中世纪叫\"音乐里的魔鬼\"</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>纯五度</b></td><td class=\"mono\">7</td><td class=\"mini\">最稳。空，像在高原上</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>小六度</b></td><td class=\"mono\">8</td><td class=\"mini\">怀旧、有点酸</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>大六度</b></td><td class=\"mono\">9</td><td class=\"mini\">温柔、舒展</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>小七度</b></td><td class=\"mono\">10</td><td class=\"mini\">爵士味、未解决的渴望</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>大七度</b></td><td class=\"mono\">11</td><td class=\"mini\">差一点就到家了，最揪心</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>纯八度</b></td><td class=\"mono\">12</td><td class=\"mini\">回到同一个音，只是更高</td><td class=\"mini\"><span class=\"tri\">▶</span></td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-majmin",
          "num": "02",
          "title": "大调与小调：差的就是一个半音",
          "lead": "大调的排列规则是\"全 全 半 全 全 全 半\"，小调是\"全 半 全 全 半 全 全\"。 两列唯一本质的区别是第三级往下掉了半格。那一格就是阳光和忧伤的分界线——小调听起来\"暗\"不是玄学，是物理。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">大调的排列规则是\"<b>全 全 半 全 全 全 半</b>\"，小调是\"<b>全 半 全 全 半 全 全</b>\"。\n    两列唯一本质的区别是<b>第三级往下掉了半格</b>。那一格就是阳光和忧伤的分界线——小调听起来\"暗\"不是玄学，是物理。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div>\n    <div class=\"card\">\n      <h3><span class=\"q maj\">大调</span> 全 全 <b>半</b> 全 全 全 半</h3>\n      <div><svg viewBox=\"0 0 680 272\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"63.07692307692308\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"109.23076923076924\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C♯</text><text x=\"155.3846153846154\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D</text><text x=\"201.53846153846152\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D♯</text><text x=\"247.69230769230768\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">E</text><text x=\"293.84615384615387\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"340\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F♯</text><text x=\"386.1538461538462\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G</text><text x=\"432.3076923076923\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G♯</text><text x=\"478.46153846153845\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A</text><text x=\"524.6153846153846\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A♯</text><text x=\"570.7692307692307\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">B</text><line x1=\"40\" y1=\"242\" x2=\"640\" y2=\"242\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><rect data-note=\"60\" x=\"41.07692307692308\" y=\"208\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"63.07692307692308\" y=\"220\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"63.07692307692308\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">1</text><rect data-note=\"62\" x=\"133.3846153846154\" y=\"178\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"155.3846153846154\" y=\"190\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">D4</text><text x=\"155.3846153846154\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2</text><rect data-note=\"64\" x=\"225.69230769230768\" y=\"148\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"247.69230769230768\" y=\"160\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">E4</text><text x=\"247.69230769230768\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">3</text><rect data-note=\"65\" x=\"271.84615384615387\" y=\"133\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"293.84615384615387\" y=\"145\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">F4</text><text x=\"293.84615384615387\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-note=\"67\" x=\"364.1538461538462\" y=\"103\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"386.1538461538462\" y=\"115\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">G4</text><text x=\"386.1538461538462\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">5</text><rect data-note=\"69\" x=\"456.46153846153845\" y=\"73\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"478.46153846153845\" y=\"85\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">A4</text><text x=\"478.46153846153845\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">6</text><rect data-note=\"71\" x=\"548.7692307692307\" y=\"43\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"570.7692307692307\" y=\"55\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">B4</text><text x=\"570.7692307692307\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">7</text><rect data-note=\"72\" x=\"87.23076923076924\" y=\"28\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"109.23076923076924\" y=\"40\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C5</text><text x=\"109.23076923076924\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">1</text></svg></div>\n      <div class=\"row\" style=\"margin-top:6px\">\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放大调音阶</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 配个大三和弦</span>\n      </div>\n      <div class=\"note\">第三级到主音是大三度（4 个半音）→ 敞亮。儿歌、节日、阳光几乎全在这。</div>\n    </div>\n    <div class=\"card\">\n      <h3><span class=\"q min\">小调</span> 全 <b>半</b> 全 全 <b>半</b> 全 全</h3>\n      <div><svg viewBox=\"0 0 680 272\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"63.07692307692308\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"109.23076923076924\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C♯</text><text x=\"155.3846153846154\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D</text><text x=\"201.53846153846152\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D♯</text><text x=\"247.69230769230768\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">E</text><text x=\"293.84615384615387\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"340\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F♯</text><text x=\"386.1538461538462\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G</text><text x=\"432.3076923076923\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G♯</text><text x=\"478.46153846153845\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A</text><text x=\"524.6153846153846\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A♯</text><text x=\"570.7692307692307\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">B</text><line x1=\"40\" y1=\"242\" x2=\"640\" y2=\"242\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><rect data-note=\"60\" x=\"41.07692307692308\" y=\"208\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#185FA5\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"63.07692307692308\" y=\"220\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"63.07692307692308\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#185FA5\">1</text><rect data-note=\"62\" x=\"133.3846153846154\" y=\"178\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"155.3846153846154\" y=\"190\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">D4</text><text x=\"155.3846153846154\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2</text><rect data-note=\"63\" x=\"179.53846153846152\" y=\"163\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"201.53846153846152\" y=\"175\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">D♯4</text><text x=\"201.53846153846152\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">3</text><rect data-note=\"65\" x=\"271.84615384615387\" y=\"133\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"293.84615384615387\" y=\"145\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">F4</text><text x=\"293.84615384615387\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-note=\"67\" x=\"364.1538461538462\" y=\"103\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"386.1538461538462\" y=\"115\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">G4</text><text x=\"386.1538461538462\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">5</text><rect data-note=\"68\" x=\"410.3076923076923\" y=\"88\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"432.3076923076923\" y=\"100\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">G♯4</text><text x=\"432.3076923076923\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">6</text><rect data-note=\"70\" x=\"502.61538461538464\" y=\"58\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"524.6153846153846\" y=\"70\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">A♯4</text><text x=\"524.6153846153846\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">7</text><rect data-note=\"72\" x=\"87.23076923076924\" y=\"28\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#185FA5\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"109.23076923076924\" y=\"40\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C5</text><text x=\"109.23076923076924\" y=\"258\" font-size=\"10\" text-anchor=\"middle\" fill=\"#185FA5\">1</text></svg></div>\n      <div class=\"row\" style=\"margin-top:6px\">\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放小调音阶</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 配个小三和弦</span>\n      </div>\n      <div class=\"note\">第三级掉半格，换成小三度（3 个半音）→ 一开口就是深夜。</div>\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>同一条旋律，两副面孔</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">两句用的<b>级数完全一样</b>（都是 1 3 5 5 3 2 3 2 1），只是第一句按大调、第二句按小调。\n      调式一换，同一串级数的脸色就变了——放一次你就能听出差别在哪。</p>\n    <div class=\"row\">\n      <span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 大调版：1 3 5 5 3 2 3 2 1</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 小调版：1 3 5 5 3 2 3 2 1</span>\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>小调的三种形态</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">自然小调就是上面那样。把第七级临时抬高半格，叫<b>和声小调</b>；\n      上行把<b>第六、七级一起抬</b>、下行还原，叫<b>旋律小调</b>——两者只差第六级这一个音，\n      听感却从\"送别\"变成\"西化的甜\"。\n      那一下抬高的半格会产生强烈的\"要回家\"的拉力——《舒伯特小夜曲》里那种叹气就是它。</p>\n    <div class=\"row\"><span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 自然小调</span><span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 和声小调</span><span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 旋律小调</span></div>\n    <div class=\"note\">点一个听。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-modes",
          "num": "03",
          "title": "七个调式：同一串白键，换个音起步",
          "lead": "钢琴上 C 到 B 是七个白键。从不同的白键起步、只用白键上下行，你会得到七种不同的味道—— 这就是教会调式。它们不是七个新音阶，而是同一串音的七种落点。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">钢琴上 C 到 B 是七个白键。<b>从不同的白键起步、只用白键上下行</b>，你会得到七种不同的味道——\n    这就是教会调式。它们不是七个新音阶，而是<b>同一串音的七种落点</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>从哪个音起步？（点一下，键盘会亮，同时出声）</h3>\n    <div class=\"row\" style=\"margin:6px 0 8px\"><span class=\"chip is-static\" aria-disabled=\"true\">从 C 开始</span><span class=\"chip is-static\" aria-disabled=\"true\">从 D 开始</span><span class=\"chip is-static\" aria-disabled=\"true\">从 E 开始</span><span class=\"chip is-static\" aria-disabled=\"true\">从 F 开始</span><span class=\"chip is-static\" aria-disabled=\"true\">从 G 开始</span><span class=\"chip is-static\" aria-disabled=\"true\">从 A 开始</span><span class=\"chip is-static\" aria-disabled=\"true\">从 B 开始</span></div>\n    <div class=\"note\">点一个音开始。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>七个调式的全貌</h3>\n    <div><svg viewBox=\"0 0 680 442\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"26\" font-size=\"14\" font-weight=\"600\" fill=\"#2C2C2A\">同一串白键，七种起点（紫 = 相对大调改动过的音，红 = 正在发声）</text><text x=\"40\" y=\"64\" font-size=\"10\" fill=\"#6F6C62\">调式 ↓</text><text x=\"180\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"220\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">C♯</text><text x=\"260\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">D</text><text x=\"300\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">D♯</text><text x=\"340\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">E</text><text x=\"380\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"420\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">F♯</text><text x=\"460\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">G</text><text x=\"500\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">G♯</text><text x=\"540\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">A</text><text x=\"580\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">A♯</text><text x=\"620\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" fill=\"#6F6C62\">B</text><text x=\"40\" y=\"102\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">大调</text><text x=\"40\" y=\"118\" font-size=\"10\" fill=\"#6F6C62\">Ionian</text><line x1=\"160\" y1=\"129\" x2=\"640\" y2=\"129\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"114\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"121\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"62\" x=\"244\" y=\"109.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"260\" y=\"116.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">2</text><rect data-note=\"64\" x=\"324\" y=\"104.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"340\" y=\"111.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">3</text><rect data-note=\"65\" x=\"364\" y=\"102\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"380\" y=\"109\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">4</text><rect data-note=\"67\" x=\"444\" y=\"97.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"460\" y=\"104.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">5</text><rect data-note=\"69\" x=\"524\" y=\"92.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"540\" y=\"99.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">6</text><rect data-note=\"71\" x=\"604\" y=\"87.6\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"620\" y=\"94.6\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">7</text></g><text x=\"40\" y=\"148\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">多利亚</text><text x=\"40\" y=\"164\" font-size=\"10\" fill=\"#6F6C62\">Dorian</text><line x1=\"160\" y1=\"175\" x2=\"640\" y2=\"175\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"160\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"167\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"62\" x=\"244\" y=\"155.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"260\" y=\"162.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">2</text><rect data-note=\"63\" x=\"284\" y=\"152.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"300\" y=\"159.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">3</text><rect data-note=\"65\" x=\"364\" y=\"148\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"380\" y=\"155\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">4</text><rect data-note=\"67\" x=\"444\" y=\"143.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"460\" y=\"150.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">5</text><rect data-note=\"69\" x=\"524\" y=\"138.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"540\" y=\"145.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">6</text><rect data-note=\"70\" x=\"564\" y=\"136\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"580\" y=\"143\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">7</text></g><text x=\"40\" y=\"194\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">弗里几亚</text><text x=\"40\" y=\"210\" font-size=\"10\" fill=\"#6F6C62\">Phrygian</text><line x1=\"160\" y1=\"221\" x2=\"640\" y2=\"221\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"206\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"213\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"61\" x=\"204\" y=\"203.6\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"220\" y=\"210.6\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">2</text><rect data-note=\"63\" x=\"284\" y=\"198.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"300\" y=\"205.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">3</text><rect data-note=\"65\" x=\"364\" y=\"194\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"380\" y=\"201\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">4</text><rect data-note=\"67\" x=\"444\" y=\"189.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"460\" y=\"196.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">5</text><rect data-note=\"68\" x=\"484\" y=\"186.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"500\" y=\"193.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">6</text><rect data-note=\"70\" x=\"564\" y=\"182\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"580\" y=\"189\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">7</text></g><text x=\"40\" y=\"240\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">利底亚</text><text x=\"40\" y=\"256\" font-size=\"10\" fill=\"#6F6C62\">Lydian</text><line x1=\"160\" y1=\"267\" x2=\"640\" y2=\"267\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"252\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"259\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"62\" x=\"244\" y=\"247.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"260\" y=\"254.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">2</text><rect data-note=\"64\" x=\"324\" y=\"242.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"340\" y=\"249.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">3</text><rect data-note=\"66\" x=\"404\" y=\"237.6\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"420\" y=\"244.6\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">4</text><rect data-note=\"67\" x=\"444\" y=\"235.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"460\" y=\"242.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">5</text><rect data-note=\"69\" x=\"524\" y=\"230.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"540\" y=\"237.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">6</text><rect data-note=\"71\" x=\"604\" y=\"225.6\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"620\" y=\"232.6\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">7</text></g><text x=\"40\" y=\"286\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">混合利底亚</text><text x=\"40\" y=\"302\" font-size=\"10\" fill=\"#6F6C62\">Mixolydian</text><line x1=\"160\" y1=\"313\" x2=\"640\" y2=\"313\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"298\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"305\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"62\" x=\"244\" y=\"293.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"260\" y=\"300.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">2</text><rect data-note=\"64\" x=\"324\" y=\"288.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"340\" y=\"295.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">3</text><rect data-note=\"65\" x=\"364\" y=\"286\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"380\" y=\"293\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">4</text><rect data-note=\"67\" x=\"444\" y=\"281.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"460\" y=\"288.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">5</text><rect data-note=\"69\" x=\"524\" y=\"276.4\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"540\" y=\"283.4\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">6</text><rect data-note=\"70\" x=\"564\" y=\"274\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"580\" y=\"281\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">7</text></g><text x=\"40\" y=\"332\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">自然小调</text><text x=\"40\" y=\"348\" font-size=\"10\" fill=\"#6F6C62\">Aeolian</text><line x1=\"160\" y1=\"359\" x2=\"640\" y2=\"359\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"344\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"351\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"62\" x=\"244\" y=\"339.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"260\" y=\"346.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">2</text><rect data-note=\"63\" x=\"284\" y=\"336.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"300\" y=\"343.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">3</text><rect data-note=\"65\" x=\"364\" y=\"332\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"380\" y=\"339\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">4</text><rect data-note=\"67\" x=\"444\" y=\"327.2\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"460\" y=\"334.2\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">5</text><rect data-note=\"68\" x=\"484\" y=\"324.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"500\" y=\"331.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">6</text><rect data-note=\"70\" x=\"564\" y=\"320\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"580\" y=\"327\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">7</text></g><text x=\"40\" y=\"378\" font-size=\"12\" font-weight=\"500\" fill=\"#444441\">洛克里亚</text><text x=\"40\" y=\"394\" font-size=\"10\" fill=\"#6F6C62\">Locrian</text><line x1=\"160\" y1=\"405\" x2=\"640\" y2=\"405\" stroke=\"#EDEBE4\" stroke-width=\"1\"></line><g><rect data-note=\"60\" x=\"164\" y=\"390\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"180\" y=\"397\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">1</text><rect data-note=\"61\" x=\"204\" y=\"387.6\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"220\" y=\"394.6\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">2</text><rect data-note=\"63\" x=\"284\" y=\"382.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"300\" y=\"389.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">3</text><rect data-note=\"65\" x=\"364\" y=\"378\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.7\"></rect><text x=\"380\" y=\"385\" font-size=\"10\" font-weight=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#444441\">4</text><rect data-note=\"66\" x=\"404\" y=\"375.6\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"420\" y=\"382.6\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">5</text><rect data-note=\"68\" x=\"484\" y=\"370.8\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"500\" y=\"377.8\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">6</text><rect data-note=\"70\" x=\"564\" y=\"366\" width=\"32\" height=\"14\" rx=\"4\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"1.1\"></rect><text x=\"580\" y=\"373\" font-size=\"10\" font-weight=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">7</text></g><rect x=\"40\" y=\"418\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#D3D1C7\" stroke=\"#6F6C62\" stroke-width=\"0.6\"></rect><text x=\"62\" y=\"427\" font-size=\"11\" fill=\"#57554E\">与大调相同</text><rect x=\"160\" y=\"418\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#E4E1F7\" stroke=\"#7F77DD\" stroke-width=\"0.9\"></rect><text x=\"182\" y=\"427\" font-size=\"11\" fill=\"#57554E\">相对大调改动过的音（调式的性格就在这）　纵轴即音高</text><g transform=\"translate(0,0)\"><rect x=\"452\" y=\"418\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#D85A30\" stroke=\"#993C1D\" stroke-width=\"0.6\"></rect><text x=\"474\" y=\"427\" font-size=\"11\" fill=\"#57554E\">正在发声</text></g></svg></div>\n    <div class=\"note\">横轴是十二个半音格，纵向位置就是真实音高。橙色块的上下移动，就是这个调式的性格来源。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>逐个听、逐个认（点一行播放）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>调式</th><th>怎么从大调改</th><th>性格</th><th>你大概听过的</th><th></th></tr>",
              "rows": [
                "<td><b>大调</b><div class=\"mini\">Ionian</div></td><td class=\"mini\">基准，无改动</td><td class=\"mini\">明亮 · 稳定</td><td class=\"mini\">小星星、欢乐颂、儿歌</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>多利亚</b><div class=\"mini\">Dorian</div></td><td class=\"mini\">第6级升高</td><td class=\"mini\">暗，但透光</td><td class=\"mini\">Scarborough Fair、爱的罗曼史、很多民谣</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>弗里几亚</b><div class=\"mini\">Phrygian</div></td><td class=\"mini\">第2级降低</td><td class=\"mini\">暗 · 异域 · 危险</td><td class=\"mini\">佛拉明戈、金属riff</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>利底亚</b><div class=\"mini\">Lydian</div></td><td class=\"mini\">第4级升高</td><td class=\"mini\">极亮 · 梦幻 · 飘</td><td class=\"mini\">《辛普森一家》主题、《海绵宝宝》片头</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>混合利底亚</b><div class=\"mini\">Mixolydian</div></td><td class=\"mini\">第7级降低</td><td class=\"mini\">痞 · 不服输</td><td class=\"mini\">Sweet Home Alabama、布鲁斯摇滚</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>自然小调</b><div class=\"mini\">Aeolian</div></td><td class=\"mini\">第3、6、7级降低</td><td class=\"mini\">忧郁 · 影视标配</td><td class=\"mini\">大量苦情歌、史诗配乐</td><td class=\"mini\"><span class=\"tri\">▶</span></td>",
                "<td><b>洛克里亚</b><div class=\"mini\">Locrian</div></td><td class=\"mini\">第2、3、5、6、7级降低</td><td class=\"mini\">极不稳定</td><td class=\"mini\">少用整曲，多见于金属riff和音效</td><td class=\"mini\"><span class=\"tri\">▶</span></td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-penta",
          "num": "04",
          "title": "五声音阶：砍掉两个音，就有了中国味",
          "lead": "把大调的 fa（第4级）和 si（第7级） 拿掉，剩下 do、re、mi、sol、la 五个音。 五个音之间没有任何半音，所以它不会咬你、不会紧张，只会稳稳托着你——这就是\"东方味\"的物理来源。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">把大调的 <b>fa（第4级）</b>和 <b>si（第7级）</b> 拿掉，剩下 do、re、mi、sol、la 五个音。\n    五个音之间<b>没有任何半音</b>，所以它不会咬你、不会紧张，只会稳稳托着你——这就是\"东方味\"的物理来源。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div><svg viewBox=\"0 0 680 286\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"63.07692307692308\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"109.23076923076924\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C♯</text><text x=\"155.3846153846154\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D</text><text x=\"201.53846153846152\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D♯</text><text x=\"247.69230769230768\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">E</text><text x=\"293.84615384615387\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"340\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F♯</text><text x=\"386.1538461538462\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G</text><text x=\"432.3076923076923\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G♯</text><text x=\"478.46153846153845\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A</text><text x=\"524.6153846153846\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A♯</text><text x=\"570.7692307692307\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">B</text><line x1=\"40\" y1=\"254\" x2=\"640\" y2=\"254\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><rect data-note=\"60\" x=\"41.07692307692308\" y=\"219\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#0F6E56\" stroke=\"#0F6E56\" stroke-width=\"0.7\"></rect><text x=\"63.07692307692308\" y=\"231\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"63.07692307692308\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#0F6E56\">1</text><rect data-note=\"62\" x=\"133.3846153846154\" y=\"187\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E1F5EE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"155.3846153846154\" y=\"199\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#085041\">D4</text><text x=\"155.3846153846154\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2</text><rect data-note=\"64\" x=\"225.69230769230768\" y=\"155\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E1F5EE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"247.69230769230768\" y=\"167\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#085041\">E4</text><text x=\"247.69230769230768\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">3</text><rect data-note=\"67\" x=\"364.1538461538462\" y=\"107\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E1F5EE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"386.1538461538462\" y=\"119\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#085041\">G4</text><text x=\"386.1538461538462\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-note=\"69\" x=\"456.46153846153845\" y=\"75\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#E1F5EE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"478.46153846153845\" y=\"87\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#085041\">A4</text><text x=\"478.46153846153845\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">5</text><rect data-note=\"72\" x=\"87.23076923076924\" y=\"27\" width=\"44\" height=\"22\" rx=\"5\" fill=\"#0F6E56\" stroke=\"#0F6E56\" stroke-width=\"0.7\"></rect><text x=\"109.23076923076924\" y=\"39\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C5</text><text x=\"109.23076923076924\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#0F6E56\">1</text></svg></div>\n    <div class=\"row\" style=\"margin-top:6px\">\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放五声</span>\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 借个偏音 fa</span>\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 借个偏音 si</span>\n    </div>\n    <div class=\"note\">纯五声太顺滑，容易听过就忘。<b>偶尔借一个偏音进来</b>，那一下摩擦就是记忆点——《东风破》比纯民歌多出的惆怅就在这。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>五个音，五种调（换个主音就换味道）</h3>\n    <div class=\"row\" style=\"margin-bottom:8px\"><span class=\"chip is-static\" aria-disabled=\"true\">宫调（do 起）</span><span class=\"chip is-static\" aria-disabled=\"true\">商调（re 起）</span><span class=\"chip is-static\" aria-disabled=\"true\">角调（mi 起）</span><span class=\"chip is-static\" aria-disabled=\"true\">徵调（sol 起）</span><span class=\"chip is-static\" aria-disabled=\"true\">羽调（la 起）</span></div>\n    <div class=\"note\">宫=do、商=re、角=mi、徵=sol、羽=la。哪个音当主音，就叫什么调。</div>\n    <div class=\"card\" style=\"margin-top:14px;background:var(--card)\">\n      <h3>国风与和风：两套音阶的\"家规\"</h3>\n      <p class=\"mini\" style=\"line-height:1.7;margin-bottom:10px\">\n        第 13 节讲「文化与风格」时要用到。它们不是七个教会调式里的任何一个，而是各有地域与流派身份的调式——\n        <b>调式选择几乎就是风格选择</b>。点一下听听。</p>\n\n      <p class=\"mini\" style=\"line-height:1.75;margin-bottom:12px\">\n        <b>中国</b>：五声（宫商角徵羽）是同一组五个音换起点，所以你会了宫调，另外四个免费；\n        要更丰富的色彩就请两个「偏音」进屋——清角与变徵（第 4 级）、变宫与闰（第 7 级），\n        请哪两位决定气质：<b>雅乐</b>（变徵+变宫）庄重、<b>清乐</b>（清角+变宫）明快、<b>燕乐</b>（清角+闰）悲怆。\n        秦腔把这套用到了极致：<b>欢音</b>徵调、<b>苦音</b>把本位 si 压成闰并用清角。</p>\n\n      <p class=\"mini\" style=\"line-height:1.75;margin-bottom:10px\">\n        <b>日本</b>：音乐学家小泉文夫发现，邦乐音阶都符合<b>同一个公式</b>——\n        两段「完全四度」骨架叠起来，每段里各放一个中间音；中间音放低一点或高一点，就成了不同的调式。\n        所以 Japanese 的四种基本调式只是<b>同一个滑杆的四个位置</b>：律（小二）、都节（更低）、\n        民谣（小三度）、琉球（最高）。都节把中间音放得最低，两个半音因此挨得最近，\n        那就是\"一耳朵听出日本\"的原因。</p>\n\n      <div class=\"row\" style=\"flex-wrap:wrap\"><span class=\"chip on is-static\" aria-disabled=\"true\">都节音阶</span><span class=\"chip is-static\" aria-disabled=\"true\">云井调子</span><span class=\"chip is-static\" aria-disabled=\"true\">阴音阶</span><span class=\"chip is-static\" aria-disabled=\"true\">琉球音阶</span><span class=\"chip is-static\" aria-disabled=\"true\">徵调式</span><span class=\"chip is-static\" aria-disabled=\"true\">羽调式</span><span class=\"chip is-static\" aria-disabled=\"true\">清乐七声</span><span class=\"chip is-static\" aria-disabled=\"true\">燕乐七声</span><span class=\"chip is-static\" aria-disabled=\"true\">布鲁斯音阶</span></div>\n      <div class=\"note\" style=\"margin-top:10px\"><b>都节音阶</b>　日本 · 都节<br>都节（平调子）= 1 2 ♭3 5 ♭6。小泉文夫发现：日本音阶都是「两个四度骨架 + 一个中间音」，都节把中间音放得最低，所以两个半音挨得最近——这就是一耳朵听出\"日本\"的原因。《樱花》就是它。</div>\n    </div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-chord",
          "num": "05",
          "title": "和弦与和声：把音叠起来",
          "lead": "旋律是横着走的线，和弦是竖着堆的块。最常见的叠法是隔一个音取一个（三度叠置）。 大小调的全部差别，压缩到和弦上就一句话：中间那个音离根音是 4 个半音还是 3 个半音。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">旋律是横着走的线，和弦是竖着堆的块。最常见的叠法是<b>隔一个音取一个</b>（三度叠置）。\n    大小调的全部差别，压缩到和弦上就一句话：<b>中间那个音离根音是 4 个半音还是 3 个半音</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"stretch\">\n      <h3 style=\"margin:0\"><span class=\"q maj\">大三</span> vs <span class=\"q min\">小三</span>：根音五音对齐，只有中间那根动了</h3>\n      <div class=\"row\">\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 弹大三</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 弹小三</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 只弹那个三音</span>\n      </div>\n    </div>\n    <div><svg viewBox=\"0 0 680 262\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"48\" y=\"30\" font-size=\"14\" font-weight=\"600\" fill=\"#0F6E56\">大三和弦（三音距根音 4 个半音）</text><text x=\"394\" y=\"30\" font-size=\"14\" font-weight=\"600\" fill=\"#185FA5\">小三和弦（三音距根音 3 个半音）</text><line x1=\"48\" y1=\"200\" x2=\"632\" y2=\"200\" stroke=\"#E5E2D9\" stroke-width=\"1\" stroke-dasharray=\"4 4\"></line><line x1=\"48\" y1=\"81\" x2=\"632\" y2=\"81\" stroke=\"#E5E2D9\" stroke-width=\"1\" stroke-dasharray=\"4 4\"></line><g><rect data-note=\"60\" x=\"48\" y=\"187\" width=\"238\" height=\"26\" rx=\"8\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-width=\"0.7\"></rect><text x=\"62\" y=\"200\" font-size=\"12\" font-weight=\"500\" dominant-baseline=\"central\" fill=\"#04342C\">根音</text><text x=\"167\" y=\"200\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0F6E56\">距根音 0 个半音</text><text x=\"272\" y=\"200\" font-size=\"12\" font-weight=\"500\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#04342C\">C</text><rect data-note=\"64\" x=\"48\" y=\"119\" width=\"238\" height=\"26\" rx=\"8\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-width=\"1.4\"></rect><text x=\"62\" y=\"132\" font-size=\"12\" font-weight=\"500\" dominant-baseline=\"central\" fill=\"#04342C\">三音</text><text x=\"167\" y=\"132\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0F6E56\">距根音 4 个半音</text><text x=\"272\" y=\"132\" font-size=\"12\" font-weight=\"500\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#04342C\">E</text><rect data-note=\"67\" x=\"48\" y=\"68\" width=\"238\" height=\"26\" rx=\"8\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-width=\"0.7\"></rect><text x=\"62\" y=\"81\" font-size=\"12\" font-weight=\"500\" dominant-baseline=\"central\" fill=\"#04342C\">五音</text><text x=\"167\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0F6E56\">距根音 7 个半音</text><text x=\"272\" y=\"81\" font-size=\"12\" font-weight=\"500\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#04342C\">G</text></g><g><rect data-note=\"60\" x=\"394\" y=\"187\" width=\"238\" height=\"26\" rx=\"8\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"408\" y=\"200\" font-size=\"12\" font-weight=\"500\" dominant-baseline=\"central\" fill=\"#042C53\">根音</text><text x=\"513\" y=\"200\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#185FA5\">距根音 0 个半音</text><text x=\"618\" y=\"200\" font-size=\"12\" font-weight=\"500\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#042C53\">C</text><rect data-note=\"63\" x=\"394\" y=\"136\" width=\"238\" height=\"26\" rx=\"8\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"1.4\"></rect><text x=\"408\" y=\"149\" font-size=\"12\" font-weight=\"500\" dominant-baseline=\"central\" fill=\"#042C53\">三音</text><text x=\"513\" y=\"149\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#185FA5\">距根音 3 个半音</text><text x=\"618\" y=\"149\" font-size=\"12\" font-weight=\"500\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#042C53\">E♭</text><rect data-note=\"67\" x=\"394\" y=\"68\" width=\"238\" height=\"26\" rx=\"8\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"408\" y=\"81\" font-size=\"12\" font-weight=\"500\" dominant-baseline=\"central\" fill=\"#042C53\">五音</text><text x=\"513\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#185FA5\">距根音 7 个半音</text><text x=\"618\" y=\"81\" font-size=\"12\" font-weight=\"500\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#042C53\">G</text></g><line x1=\"286\" y1=\"132\" x2=\"394\" y2=\"149\" stroke=\"#BA7517\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></line><line x1=\"341\" y1=\"123\" x2=\"341\" y2=\"158\" stroke=\"#BA7517\" stroke-width=\"1.2\"></line><path d=\"M341 121 l-4 6 h8 z\" fill=\"#BA7517\"></path><path d=\"M341 160 l-4 -6 h8 z\" fill=\"#BA7517\"></path><text x=\"341\" y=\"114\" font-size=\"11\" text-anchor=\"middle\" fill=\"#854F0B\">只低 1 个半音</text><text x=\"40\" y=\"204\" font-size=\"10\" text-anchor=\"end\" fill=\"#6F6C62\">0</text><text x=\"40\" y=\"136\" font-size=\"10\" text-anchor=\"end\" fill=\"#6F6C62\">4</text><text x=\"40\" y=\"153\" font-size=\"10\" text-anchor=\"end\" fill=\"#6F6C62\">3</text><text x=\"40\" y=\"85\" font-size=\"10\" text-anchor=\"end\" fill=\"#6F6C62\">7</text><text x=\"40\" y=\"190\" font-size=\"10\" text-anchor=\"end\" fill=\"#6F6C62\">半音↓</text><text x=\"48\" y=\"248\" font-size=\"11\" fill=\"#57554E\">虚线横贯两列的地方，就是\"根音\"和\"五音\"的位置——它们一模一样，只有三音那根条动了。</text></svg></div>\n    <div class=\"note\">横虚线跨过两列的位置就是<b>根音</b>和<b>五音</b>——它们完全没动。只有<b>三音</b>往下挪了半格（图里那根 1 格高的双向箭头）。\n      <b>这 1 个半音，就是\"亮\"与\"暗\"的全部分界线。</b>跟着上面选的主音走，图会一起变。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<h3 style=\"margin:0\">音级上的和弦：级数与功能</h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"row\"><label class=\"cap\">调性</label><span class=\"static-select\">大调（Ionian）</span></div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>在调式音阶上，每一级都能叠出一个三和弦。\n      写歌时你只需要说\"来一个 6 级\"，全世界吉他手都知道该弹什么。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>级数</th><th>和弦</th><th>性质</th><th>功能角色</th><th></th></tr>",
              "rows": [
                "<td class=\"mono\"><b>I</b></td><td><b>C4</b></td>\n      <td><span class=\"q maj\">大三</span></td><td class=\"mini\">主</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>",
                "<td class=\"mono\"><b>ii</b></td><td><b>D4m</b></td>\n      <td><span class=\"q min\">小三</span></td><td class=\"mini\">下属</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>",
                "<td class=\"mono\"><b>iii</b></td><td><b>E4m</b></td>\n      <td><span class=\"q min\">小三</span></td><td class=\"mini\">色彩</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>",
                "<td class=\"mono\"><b>IV</b></td><td><b>F4</b></td>\n      <td><span class=\"q maj\">大三</span></td><td class=\"mini\">下属</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>",
                "<td class=\"mono\"><b>V</b></td><td><b>G4</b></td>\n      <td><span class=\"q maj\">大三</span></td><td class=\"mini\">属</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>",
                "<td class=\"mono\"><b>vi</b></td><td><b>A4m</b></td>\n      <td><span class=\"q min\">小三</span></td><td class=\"mini\">色彩</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>",
                "<td class=\"mono\"><b>vii°</b></td><td><b>B4dim</b></td>\n      <td><span class=\"q dim\">减</span></td><td class=\"mini\">属</td><td class=\"mini\"><span class=\"tri\">▶</span> 弹</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>和弦进行：让和弦一个接一个\"走\"起来</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">和弦单独听只是\"颜色\"，接起来才有情绪走向。下面六个进行覆盖了流行乐一大半的歌，\n      每个和弦块可以点开单独听，也能整条播放、调速、循环。</p>\n    <div class=\"stretch\" style=\"margin-bottom:12px\">\n      <div class=\"row\"><span class=\"chip on amber is-static\" aria-disabled=\"true\">I – V – vi – IV</span><span class=\"chip is-static\" aria-disabled=\"true\">I – vi – IV – V</span><span class=\"chip is-static\" aria-disabled=\"true\">IV – V – iii – vi</span><span class=\"chip is-static\" aria-disabled=\"true\">4536251</span><span class=\"chip is-static\" aria-disabled=\"true\">ii – V – I</span><span class=\"chip is-static\" aria-disabled=\"true\">I – IV – V – I</span></div>\n      <div class=\"row\">\n        <label class=\"cap\">速度</label>\n        <span class=\"static-input\">88</span>\n        <span class=\"mono mini\">88</span>\n        <div class=\"sw on\"></div><span class=\"mini\">循环</span>\n      </div>\n    </div>\n    <div style=\"display:flex;gap:8px;margin-bottom:10px\"><div style=\"flex: 1 1 0%; background: rgb(255, 255, 255); border: 1px solid var(--line); border-radius: 10px; padding: 10px 4px; text-align: center; cursor: pointer;\"><div class=\"mini mono\">I</div>\n      <div style=\"font-size:15px;font-weight:600;margin:2px 0\">C4</div>\n      <span class=\"q maj\">大</span></div><div style=\"flex: 1 1 0%; background: rgb(255, 255, 255); border: 1px solid var(--line); border-radius: 10px; padding: 10px 4px; text-align: center; cursor: pointer;\"><div class=\"mini mono\">V</div>\n      <div style=\"font-size:15px;font-weight:600;margin:2px 0\">G4</div>\n      <span class=\"q maj\">大</span></div><div style=\"flex: 1 1 0%; background: rgb(255, 255, 255); border: 1px solid var(--line); border-radius: 10px; padding: 10px 4px; text-align: center; cursor: pointer;\"><div class=\"mini mono\">vi</div>\n      <div style=\"font-size:15px;font-weight:600;margin:2px 0\">A4m</div>\n      <span class=\"q min\">小</span></div><div style=\"flex: 1 1 0%; background: rgb(255, 255, 255); border: 1px solid var(--line); border-radius: 10px; padding: 10px 4px; text-align: center; cursor: pointer;\"><div class=\"mini mono\">IV</div>\n      <div style=\"font-size:15px;font-weight:600;margin:2px 0\">F4</div>\n      <span class=\"q maj\">大</span></div></div>\n    <div class=\"row\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放这个进行</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\">■ 停止</span>\n    </div>\n    <div class=\"note\"><b>I – V – vi – IV</b> — 万能流行，最安全的一挂</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-cadence",
          "num": "06",
          "title": "乐句怎么落点：终止式",
          "lead": "和弦进行是\"句子\"，终止式就是\"句号\"。同样一串和弦，收尾方式不同，听感能从\"踏实落地\"变成\"悬在半空\"。 副歌最后两拍怎么放，基本由这一条决定。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">和弦进行是\"句子\"，<b>终止式</b>就是\"句号\"。同样一串和弦，收尾方式不同，听感能从\"踏实落地\"变成\"悬在半空\"。\n    副歌最后两拍怎么放，基本由这一条决定。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>五种收尾方式（点一下听）</h3>\n    <div class=\"row\" style=\"margin:6px 0 12px\"><span class=\"chip on amber is-static\" aria-disabled=\"true\">正格终止 V → I</span><span class=\"chip is-static\" aria-disabled=\"true\">变格终止 IV → I</span><span class=\"chip is-static\" aria-disabled=\"true\">半终止 … → V</span><span class=\"chip is-static\" aria-disabled=\"true\">阻碍终止 V → vi</span><span class=\"chip is-static\" aria-disabled=\"true\">完全终止 ii → V → I</span></div>\n    <div style=\"display:flex;gap:8px\"><div style=\"flex: 1 1 0%; background: rgb(255, 255, 255); border: 1px solid var(--line); border-radius: 10px; padding: 10px 4px; text-align: center; cursor: pointer;\"><div class=\"mini mono\">V</div>\n      <div style=\"font-size:15px;font-weight:600;margin:2px 0\">G4</div>\n      <span class=\"q maj\">大</span></div><div style=\"flex: 1 1 0%; background: rgb(255, 255, 255); border: 1px solid var(--line); border-radius: 10px; padding: 10px 4px; text-align: center; cursor: pointer;\"><div class=\"mini mono\">I</div>\n      <div style=\"font-size:15px;font-weight:600;margin:2px 0\">C4</div>\n      <span class=\"q maj\">大</span></div></div>\n    <div class=\"row\" style=\"margin-top:12px\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放这个终止</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\">■ 停止</span>\n    </div>\n    <div class=\"note\"><b>正格终止 V → I</b> — 最硬的回家。属和弦把耳朵一把拽到主和弦上，\"噔——定\"。流行副歌结尾九成用它。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"stretch\">\n      <h3 style=\"margin:0\">副歌怎么把情绪\"抬\"起来</h3>\n      <div class=\"row\">\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 主歌版（低）</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 副歌版（高八度）</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 连起来听</span>\n      </div>\n    </div>\n    <div style=\"margin-top:8px\"><svg viewBox=\"0 0 680 300\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"26\" font-size=\"12\" font-weight=\"500\" fill=\"#534AB7\">副歌 · 高八度</text><text x=\"40\" y=\"170\" font-size=\"12\" font-weight=\"500\" fill=\"#185FA5\">主歌 · 中低音区</text><rect data-note=\"72\" data-lit=\"h0h\" x=\"191.125\" y=\"131\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"218.125\" y=\"143\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">C5</text><rect data-note=\"48\" data-lit=\"h0v\" x=\"191.125\" y=\"239\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"218.125\" y=\"251\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">C3</text><rect data-note=\"74\" data-lit=\"h1h\" x=\"247.375\" y=\"113\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"274.375\" y=\"125\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">D5</text><rect data-note=\"50\" data-lit=\"h1v\" x=\"247.375\" y=\"221\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"274.375\" y=\"233\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">D3</text><rect data-note=\"76\" data-lit=\"h2h\" x=\"303.625\" y=\"95\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"330.625\" y=\"107\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">E5</text><rect data-note=\"52\" data-lit=\"h2v\" x=\"303.625\" y=\"203\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"330.625\" y=\"215\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">E3</text><rect data-note=\"77\" data-lit=\"h3h\" x=\"359.875\" y=\"86\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"386.875\" y=\"98\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">F5</text><rect data-note=\"53\" data-lit=\"h3v\" x=\"359.875\" y=\"194\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"386.875\" y=\"206\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">F3</text><rect data-note=\"79\" data-lit=\"h4h\" x=\"416.125\" y=\"68\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"443.125\" y=\"80\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">G5</text><rect data-note=\"55\" data-lit=\"h4v\" x=\"416.125\" y=\"176\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"443.125\" y=\"188\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">G3</text><rect data-note=\"77\" data-lit=\"h5h\" x=\"472.375\" y=\"86\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"499.375\" y=\"98\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">F5</text><rect data-note=\"53\" data-lit=\"h5v\" x=\"472.375\" y=\"194\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"499.375\" y=\"206\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">F3</text><rect data-note=\"76\" data-lit=\"h6h\" x=\"528.625\" y=\"95\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"555.625\" y=\"107\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">E5</text><rect data-note=\"52\" data-lit=\"h6v\" x=\"528.625\" y=\"203\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"555.625\" y=\"215\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">E3</text><rect data-note=\"74\" data-lit=\"h7h\" x=\"584.875\" y=\"113\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"611.875\" y=\"125\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">D5</text><rect data-note=\"50\" data-lit=\"h7v\" x=\"584.875\" y=\"221\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-width=\"0.7\"></rect><text x=\"611.875\" y=\"233\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0C447C\">D3</text><line x1=\"218.125\" y1=\"239\" x2=\"218.125\" y2=\"153\" stroke=\"#BA7517\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></line><path d=\"M218.125 155 l-4 6 h8 z\" fill=\"#BA7517\"></path><text x=\"228.125\" y=\"170\" font-size=\"10\" fill=\"#854F0B\">↑八度</text><text x=\"40\" y=\"288\" font-size=\"11\" fill=\"#57554E\">两行形状一模一样——同一段旋律搬到高音区，情绪就\"扬\"起来了。</text></svg></div>\n    <div class=\"note\">最省力的一招：<b>同一段旋律，主歌放在中低音区\"说\"，副歌原样搬到高音区\"喊\"</b>。\n      写的时候不用另写一条新旋律，情绪却直接翻倍。除了抬八度，还有四招同样有效——加快节奏密度、力度推强、配器加厚、以及减少休止。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-tempo",
          "num": "07",
          "title": "速度：行板就在这一节",
          "lead": "乐谱左上角那些意大利语词是速度指令，本质是\"每分钟几拍\"的粗略规定。 最常搞错的是行板（Andante）不等于慢——它是\"从容地走\"，约 76～108 BPM，和你散步的速度差不多。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">乐谱左上角那些意大利语词是<b>速度指令</b>，本质是\"每分钟几拍\"的粗略规定。\n    最常搞错的是<b>行板（Andante）不等于慢</b>——它是\"从容地走\"，约 76～108 BPM，和你散步的速度差不多。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>点一个术语：同一段旋律，只换速度（点两次可以对比）</h3>\n    <div class=\"row\" style=\"margin:6px 0 12px\"><span class=\"chip is-static\" aria-disabled=\"true\">广板 Largo</span><span class=\"chip is-static\" aria-disabled=\"true\">柔板 Adagio</span><span class=\"chip on amber is-static\" aria-disabled=\"true\">行板 Andante</span><span class=\"chip is-static\" aria-disabled=\"true\">中板 Moderato</span><span class=\"chip is-static\" aria-disabled=\"true\">快板 Allegro</span><span class=\"chip is-static\" aria-disabled=\"true\">急板 Presto</span></div>\n    <div class=\"beats\"><div class=\"beat strong\">1</div><div class=\"beat\">2</div><div class=\"beat\">3</div><div class=\"beat\">4</div></div>\n    <div class=\"note\"><b>行板 Andante</b> · 约 88 BPM · 像散步，抒情歌最常用</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"stretch\">\n      <h3 style=\"margin:0\">节拍器</h3>\n      <div class=\"row\">\n        <label class=\"cap\">每小节</label>\n        <span class=\"static-select\">4 拍</span>\n        <label class=\"cap\">速度</label>\n        <span class=\"static-input\">90</span>\n        <span class=\"mono mini\">90</span>\n        <span class=\"btn pri sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 开始</span>\n        <span class=\"btn sm is-static\" aria-disabled=\"true\">■</span>\n      </div>\n    </div>\n    <div class=\"beats\" style=\"margin-top:12px\"><div class=\"beat strong\">1</div><div class=\"beat\">2</div><div class=\"beat strong\">3</div><div class=\"beat\">4</div></div>\n    <div class=\"note\">第一拍重，其余轻。觉得\"行板\"抽象的话，把它调到 80～90 拍——那就是行板的走路感。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-meter",
          "num": "08",
          "title": "拍号与节奏：音乐怎么\"摆\"",
          "lead": "上面数字＝每小节几拍，下面＝几分音符算一拍。4/4 是流行乐标配（一二三四）， 3/4 是圆舞曲的荡动感，6/8 是两个三拍组（一二三 二二三），慢歌用它特别抒情。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">上面数字＝每小节几拍，下面＝几分音符算一拍。<b>4/4</b> 是流行乐标配（一二三四），\n    <b>3/4</b> 是圆舞曲的荡动感，<b>6/8</b> 是两个三拍组（一二三 二二三），慢歌用它特别抒情。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"row\" style=\"margin-bottom:6px\"><span class=\"chip on is-static\" aria-disabled=\"true\">4/4</span><span class=\"chip is-static\" aria-disabled=\"true\">3/4</span><span class=\"chip is-static\" aria-disabled=\"true\">2/4</span><span class=\"chip is-static\" aria-disabled=\"true\">6/8</span></div>\n    <div class=\"beats\"><div class=\"beat strong\">强</div><div class=\"beat\"></div><div class=\"beat\">·</div><div class=\"beat\"></div></div>\n    <div class=\"note\"><b>4/4</b> · 流行标配 · 四拍一循环<br>第1拍最重、第3拍次重。一二三四，人的心跳和走路都在这上面。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>两种让节奏\"活\"起来的办法</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">下面每组都会全程打着拍点（\"嗒、嗒、嗒…\"），你再听旋律是<b>踩在点上</b>还是<b>抢在点前</b>——单听旋律两者几乎一样，有节拍器才分得出来。</p>\n    <div class=\"grid2\">\n      <div>\n        <div class=\"mini\"><b>弱起</b>：抢在正拍前进来 1/5 拍，一句立刻有了\"冲出去\"的劲。</div>\n        <div class=\"row\" style=\"margin-top:8px\">\n          <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 正拍进（踩点）</span>\n          <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 弱起进（抢拍）</span>\n        </div>\n      </div>\n      <div>\n        <div class=\"mini\"><b>切分</b>：把重音挪到反拍，节奏就从\"走路\"变成\"歪着想走\"。</div>\n        <div class=\"row\" style=\"margin-top:8px\">\n          <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 正拍（踩点）</span>\n          <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 切分（落在两点之间）</span>\n        </div>\n      </div>\n    </div>\n    <div class=\"beats\" style=\"margin:12px 0 0\"><div class=\"beat strong\">1</div><div class=\"beat\">2</div><div class=\"beat strong\">3</div><div class=\"beat\">4</div><div class=\"beat strong\">5</div><div class=\"beat\">6</div><div class=\"beat strong\">7</div><div class=\"beat\">8</div></div>\n    <div class=\"note\">圆点＝节拍器的\"嗒\"，会一路陪到旋律结束。盯住圆点看：旋律的第一个音是<b>正好落在圆点上</b>，还是<b>抢在圆点前面</b>。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-groove",
          "num": "09",
          "title": "律动：节奏型怎么设计",
          "lead": "上一节解决的是\"一拍里有几个单位\"（4/4 还是 3/4，第 08 节）。这一节解决这些单位上怎么打。 同一段和声、同一个速度，只把打法换一换，听感能从\"宣誓\"变成\"赶路\"。 节奏型看着花样很多，其实只由三个决定构成——一拍里打几下、哪一下最响、两下之间留多久。 三个都定了，性格就定了，剩下的只是挑哪个。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">上一节解决的是\"一拍里有几个单位\"（4/4 还是 3/4，第 08 节）。这一节解决<b>这些单位上怎么打</b>。\n    同一段和声、同一个速度，只把打法换一换，听感能从\"宣誓\"变成\"赶路\"。\n    节奏型看着花样很多，其实只由三个决定构成——<b>一拍里打几下、哪一下最响、两下之间留多久</b>。\n    三个都定了，性格就定了，剩下的只是挑哪个。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>① 三个决定：密度、重音、音长</h3>\n    <p class=\"mini\" style=\"margin-bottom:12px\">看到一段节奏觉得\"好听但说不清为什么\"，就把它拆成这三栏。三栏一念出来，它是什么性格就清楚了。</p>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--purple-bg);border-color:#AFA9EC\">\n        <div class=\"mini\" style=\"color:var(--purple)\">决定一 · 密度</div>\n        <div style=\"font-weight:600;margin:4px 0\">一拍打几下</div>\n        <div class=\"mini\">这就是\"听感快慢\"的来源：<b>每拍一个音头</b>是走路，<b>每拍四个</b>是跑起来。\n          速度（BPM）只管时钟走多快，密度才决定耳朵觉得快不快。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--teal-bg);border-color:#5DCAA5\">\n        <div class=\"mini\" style=\"color:var(--teal)\">决定二 · 重音</div>\n        <div style=\"font-weight:600;margin:4px 0\">哪一下最响</div>\n        <div class=\"mini\">重音是\"让人点头\"的那一下。它落在正拍，人跟着踩；落在反拍，人会晃。\n          <b>重音换了位置，同一个节奏型就换了一种身体动作。</b></div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--amber-bg);border-color:#EF9F27\">\n        <div class=\"mini\" style=\"color:var(--amber)\">决定三 · 音长</div>\n        <div style=\"font-weight:600;margin:4px 0\">两下之间留多久</div>\n        <div class=\"mini\">音长越短越\"颗粒\"，越长越\"连成片\"。同样四个音头，\n          <b>0.35 拍是紧张，0.85 拍是流水</b>——差别不在打了几下，在每一一下能拖多远。</div>\n      </div>\n    </div>\n    <div class=\"note\">这三条不是新东西：第 13 节会把\"音头密度＝每秒几个音头\"单独讲透，\n      而织体表 `TEX` 记的就是\"音头落在第几拍 + 音多长\"。这一节要做的只是<b>把它当设计工具用</b>——\n      不是\"有哪些节奏型\"，而是\"我这一段该选哪个\"。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>② 听一遍：同一段和声，五种打法</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">五张卡用的是<b>同一段和声、同一个速度（104 BPM）</b>，\n      只有节奏型不同。所以听到的所有差别，都只能来自\"怎么打\"。\n      图上八个小格＝两拍（十六分一格）：实心块是重音，浅色是弱拍音头，方块右边那条尾巴是音长。</p>\n    <div class=\"row\" style=\"margin-bottom:10px\"><span class=\"chip on is-static\" aria-disabled=\"true\">块状 · block</span><span class=\"chip is-static\" aria-disabled=\"true\">进行 · march</span><span class=\"chip is-static\" aria-disabled=\"true\">琶音 · arp</span><span class=\"chip is-static\" aria-disabled=\"true\">碎音 · pulse</span><span class=\"chip is-static\" aria-disabled=\"true\">驱动 · drive</span></div>\n    <div><svg viewBox=\"0 0 680 104\" width=\"100%\" class=\"ladder\" role=\"img\"><rect x=\"40\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#F1EFE8\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"115\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#FAF9F5\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"190\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#FAF9F5\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"265\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#FAF9F5\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"340\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#F1EFE8\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"415\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#FAF9F5\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"490\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#FAF9F5\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><rect x=\"565\" y=\"20\" width=\"74\" height=\"32\" rx=\"4\" fill=\"#FAF9F5\" stroke=\"#D6D2C6\" stroke-width=\"1\"></rect><line x1=\"340\" y1=\"15\" x2=\"340\" y2=\"57\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><rect data-hit=\"1\" x=\"47\" y=\"28\" width=\"26\" height=\"16\" rx=\"4\" fill=\"#534AB7\"></rect><rect x=\"47\" y=\"58\" width=\"584\" height=\"4\" rx=\"2\" fill=\"#7F77DD\"></rect><text x=\"190\" y=\"78\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#6F6C62\">拍 1</text><text x=\"490\" y=\"78\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#6F6C62\">拍 2</text><text x=\"40\" y=\"94\" font-size=\"10\" fill=\"#6F6C62\">一格＝十六分 · 实心块＝音头（深色那下是重音）· 格下细条＝音长（2.00 拍）</text></svg></div>\n    <div class=\"mini\" style=\"margin:8px 0 10px\"><b>块状</b>（织体 <span class=\"mono\">block</span>）· 每拍 <b>0.5</b> 个音头 · 听感 <b>0.87</b> 音头/秒 · 每个音长 <b>2</b> 拍<br><span class=\"mini\">重音落在：每个和弦的第一下，其余都是弱拍</span><br><span class=\"mini\">性格：沉、稳、有分量 · 什么时候用：一句话一锤：宣言、仪式、开场第一下</span></div>\n    <div class=\"row\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播这一段</span>\n    </div>\n    <div class=\"note\">注意\"碎音\"和\"琶音\"的格子长得一模一样——<b>音头位置完全相同，只有音长不同</b>。\n      碎音听起来紧、琶音听起来流，差别就在那条尾巴上。这就是\"决定三\"最直接的证据。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>③ 选型表：不问哪个好听，问这一段要它干什么</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>写歌时纠结\"配什么节奏\"，通常是因为在问审美问题。改问功能问题就有答案了：\n      这一段要它</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>干什么活</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>？左列是场合，右列是被逼出来的唯一选择。顺序就是优先级。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:32%\">这一段需要它</th><th style=\"width:16%\">织体</th><th style=\"width:16%\">密度</th><th>为什么是它</th></tr>",
              "rows": [
                "\n      <td class=\"mini\">一句话要一锤定音，中间不能有人插嘴</td>\n      <td><b>块状</b><br><span class=\"pill mono\">block</span></td>\n      <td class=\"mini mono\">1 / 2 拍<br><span style=\"color:#6F6C62\">0.87 音头/秒</span></td>\n      <td class=\"mini\">音头少＝留白多，重音自然落在字上</td>",
                "\n      <td class=\"mini\">要人跟着走，脚步不能乱</td>\n      <td><b>进行</b><br><span class=\"pill mono\">march</span></td>\n      <td class=\"mini mono\">2 / 2 拍<br><span style=\"color:#6F6C62\">1.73 音头/秒</span></td>\n      <td class=\"mini\">八分一步，密度刚好是走路的心跳</td>",
                "\n      <td class=\"mini\">要流动、不停下来、把人往前带</td>\n      <td><b>琶音</b><br><span class=\"pill mono\">arp</span></td>\n      <td class=\"mini mono\">4 / 2 拍<br><span style=\"color:#6F6C62\">3.47 音头/秒</span></td>\n      <td class=\"mini\">每半拍一个音，缝隙被填满，听感是\"在走\"</td>",
                "\n      <td class=\"mini\">要绷着——紧张、机械、数着拍子等</td>\n      <td><b>碎音</b><br><span class=\"pill mono\">pulse</span></td>\n      <td class=\"mini mono\">4 / 2 拍<br><span style=\"color:#6F6C62\">3.47 音头/秒</span></td>\n      <td class=\"mini\">极短音＋全重音，耳朵听到的是颗粒不是旋律</td>",
                "\n      <td class=\"mini\">要抬起来：副歌、冲刺、最后一段</td>\n      <td><b>驱动</b><br><span class=\"pill mono\">drive</span></td>\n      <td class=\"mini mono\">4 / 2 拍<br><span style=\"color:#6F6C62\">3.47 音头/秒</span></td>\n      <td class=\"mini\">正拍反拍对着推，密度和力度同时到顶</td>",
                "\n      <td class=\"mini\">要空——长音、留白、让声音自己在空气里散</td>\n      <td><b>铺底</b><br><span class=\"pill mono\">pad</span></td>\n      <td class=\"mini mono\">1 / 6 拍<br><span style=\"color:#6F6C62\">0.29 音头/秒</span></td>\n      <td class=\"mini\">一个和弦占 6 拍、响 4 拍留 2 拍，密度低到没有节奏，只剩空间</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>最后一条\"留白\"用的不是节奏型，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>不安排节奏型</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——pad 一个和弦拖 6 拍（响 4 拍、留 2 拍），整段听下来几乎没有节奏。\n      很多歌听起来累，不是节奏不够花，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>一句空隙都没留</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>④ 织体总览：15 种织体各管哪一段</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>上面那张表只讲了最常用的几种。整个项目里一共做了</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>15 种织体</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——\n      每一行都是一种\"这套节奏型怎么打\"的完整配方（音头落在哪几拍、音能拖多长、用什么音色）。\n      这张表把 15 种一次摊开，让你能</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>按功能查</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，而不是靠试。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr>\n      <th style=\"width:13%\">织体</th>\n      <th style=\"width:9%\">音头数</th>\n      <th style=\"width:11%\">和弦周期</th>\n      <th style=\"width:14%\">密度</th>\n      <th style=\"width:26%\">听感</th>\n      <th>什么时候用</th>\n    </tr>",
              "rows": [
                "\n      <td><b>铺底</b><br><span class=\"pill mono\">pad</span></td>\n      <td class=\"mini mono\">1</td>\n      <td class=\"mini mono\">6 拍</td>\n      <td class=\"mini mono\">0.28<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">一个音拖满，没有节奏——密度低到几乎没有</td>\n      <td class=\"mini\">留白、静止、让声音自己在空气里散</td>",
                "\n      <td><b>空五度</b><br><span class=\"pill mono\">openair</span></td>\n      <td class=\"mini mono\">1</td>\n      <td class=\"mini mono\">7 拍</td>\n      <td class=\"mini mono\">0.24<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">只有纯五和纯八，听着没有一点毛刺</td>\n      <td class=\"mini\">要\"干净\"：冰冷、空旷、纯净、一点摩擦都不能有</td>",
                "\n      <td><b>长音</b><br><span class=\"pill mono\">drone</span></td>\n      <td class=\"mini mono\">1</td>\n      <td class=\"mini mono\">6 拍</td>\n      <td class=\"mini mono\">0.28<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">低到胸腔里，音符之间留着空</td>\n      <td class=\"mini\">要\"大\"：巨大、压迫、死亡的底子</td>",
                "\n      <td><b>块状</b><br><span class=\"pill mono\">block</span></td>\n      <td class=\"mini mono\">1</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">0.83<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">每个和弦敲一下，重音自然落在字上</td>\n      <td class=\"mini\">一句话要一锤定音，中间不能有人插嘴</td>",
                "\n      <td><b>粗粝</b><br><span class=\"pill mono\">stone</span></td>\n      <td class=\"mini mono\">1</td>\n      <td class=\"mini mono\">2.4 拍</td>\n      <td class=\"mini mono\">0.69<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">块状但音色发闷发石，像堵着</td>\n      <td class=\"mini\">要闷：逼仄、压抑、喘不过气</td>",
                "\n      <td><b>进行</b><br><span class=\"pill mono\">march</span></td>\n      <td class=\"mini mono\">2</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">1.67<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">八分音符，一步一下</td>\n      <td class=\"mini\">要人跟着走，脚步不能乱</td>",
                "\n      <td><b>钟鸣</b><br><span class=\"pill mono\">bell</span></td>\n      <td class=\"mini mono\">2</td>\n      <td class=\"mini mono\">3 拍</td>\n      <td class=\"mini mono\">1.11<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">敲一下，余音拖很久</td>\n      <td class=\"mini\">敲一下、余音很长：仪式、幽深、钟</td>",
                "\n      <td><b>丝绸</b><br><span class=\"pill mono\">silk</span></td>\n      <td class=\"mini mono\">2</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">1.67<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">软起音，音拖得长，贴着人</td>\n      <td class=\"mini\">要贴身：温柔、缠绵、不想惊动谁</td>",
                "\n      <td><b>琶音</b><br><span class=\"pill mono\">arp</span></td>\n      <td class=\"mini mono\">4</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">3.33<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">四个音往上爬，缝隙被填满</td>\n      <td class=\"mini\">要流动、不停下来、把人往前带</td>",
                "\n      <td><b>碎音</b><br><span class=\"pill mono\">pulse</span></td>\n      <td class=\"mini mono\">4</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">3.33<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">极短音，颗粒感，耳朵听到的是颗粒不是旋律</td>\n      <td class=\"mini\">要绷着：紧张、机械、数着拍子等</td>",
                "\n      <td><b>驱动</b><br><span class=\"pill mono\">drive</span></td>\n      <td class=\"mini mono\">4</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">3.33<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">八分踩到底，音区推着走</td>\n      <td class=\"mini\">要抬起来：副歌、冲刺、最后一段</td>",
                "\n      <td><b>微光</b><br><span class=\"pill mono\">shimmer</span></td>\n      <td class=\"mini mono\">8</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">6.67<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">十六分，但音量极轻——密而轻</td>\n      <td class=\"mini\">要\"闪\"：微光、梦境、亮而稀</td>",
                "\n      <td><b>颤音</b><br><span class=\"pill mono\">trem</span></td>\n      <td class=\"mini mono\">8</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">6.67<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">十六分，密而干</td>\n      <td class=\"mini\">要焦：压迫、焦虑、癫狂</td>",
                "\n      <td><b>碾压</b><br><span class=\"pill mono\">grind</span></td>\n      <td class=\"mini mono\">16</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">13.33<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">三十二分的低音墙，密度到耳朵只剩压力</td>\n      <td class=\"mini\">要闷到顶：热浪、窒息、闷</td>",
                "\n      <td><b>旋转</b><br><span class=\"pill mono\">swirl</span></td>\n      <td class=\"mini mono\">6</td>\n      <td class=\"mini mono\">2 拍</td>\n      <td class=\"mini mono\">5.00<br><span style=\"color:#6F6C62\">音头/秒</span></td>\n      <td class=\"mini\">三连音，转圈</td>\n      <td class=\"mini\">要转：不稳定、循环、眩晕</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>读这张表先看</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>密度</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>那一列——它才是耳朵判断快慢的依据，\n      而</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>和弦周期</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>决定了一个音能拖多久、两个和弦之间隔多久。\n      长音织体（铺底 6 拍、空五度 7 拍、钟鸣 3 拍）的周期比普通织体长得多，\n      所以同样\"一个音头\"，听感密度只有普通织体的三分之一。\n      密度列是按</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"mono\">100 BPM</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>折算的</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"mono\">（每和弦音头数 ÷ 和弦周期秒数）</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，\n      这样 15 行才能横向比较——真实卡片的密度还要按它自己的 BPM 算。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-form",
          "num": "10",
          "title": "曲式：12 小节布鲁斯",
          "lead": "前面都在讲\"一句话怎么落点\"（第 06 节终止式）。这一节讲几句怎么拼成一首。 最小的完整曲式是 12 小节布鲁斯：三个和弦、十二格。它值得单独一节，是因为这里有一件反直觉的事—— 歌词的三行结构不是歌手约好的，是被和声逼出来的。 另外这里还有一张卡专门讲布鲁斯的律动：它不在和弦里，在两个八分音符的间距里。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">前面都在讲\"一句话怎么落点\"（第 06 节终止式）。这一节讲<b>几句怎么拼成一首</b>。\n    最小的完整曲式是 12 小节布鲁斯：三个和弦、十二格。它值得单独一节，是因为这里有一件反直觉的事——\n    <b>歌词的三行结构不是歌手约好的，是被和声逼出来的</b>。\n    另外这里还有一张卡专门讲<b>布鲁斯的律动</b>：它不在和弦里，在两个八分音符的间距里。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>① 十二格：前八格在原地打转，第九格才离开家</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">按播放，格子会一格一格亮过去。别看词，先看<b>颜色什么时候变</b>：\n      前四格是同一条 I7，第五格转到 IV7，<b>第九格才第一次出现 V7</b>。</p>\n    <div><svg viewBox=\"0 0 680 240\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"14\" font-size=\"11\" fill=\"#57554E\">十二格 · 三行词：前八格和声在原地打转，第九格才第一次离开家</text><text x=\"65\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">1</text><rect data-lit=\"bar0\" x=\"41\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"65\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"115\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">2</text><rect data-lit=\"bar1\" x=\"91\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"115\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"165\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">3</text><rect data-lit=\"bar2\" x=\"141\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"165\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"215\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-lit=\"bar3\" x=\"191\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"215\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"265\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">5</text><rect data-lit=\"bar4\" x=\"241\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-width=\"1\"></rect><text x=\"265\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#04342C\">IV7</text><text x=\"315\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">6</text><rect data-lit=\"bar5\" x=\"291\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-width=\"1\"></rect><text x=\"315\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#04342C\">IV7</text><text x=\"365\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">7</text><rect data-lit=\"bar6\" x=\"341\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"365\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"415\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">8</text><rect data-lit=\"bar7\" x=\"391\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"415\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"465\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">9</text><rect data-lit=\"bar8\" x=\"441\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-width=\"1\"></rect><text x=\"465\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#412402\">V7</text><text x=\"515\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">10</text><rect data-lit=\"bar9\" x=\"491\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-width=\"1\"></rect><text x=\"515\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#04342C\">IV7</text><text x=\"565\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">11</text><rect data-lit=\"bar10\" x=\"541\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"565\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#3C3489\">I7</text><text x=\"615\" y=\"34\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">12</text><rect data-lit=\"bar11\" x=\"591\" y=\"40\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-width=\"1\"></rect><text x=\"615\" y=\"57\" font-size=\"10.5\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#412402\">V7</text><text x=\"26\" y=\"103\" font-size=\"12\" font-weight=\"700\" fill=\"#2C2C2A\">A</text><rect data-lit=\"ln0\" x=\"41\" y=\"82\" width=\"198\" height=\"32\" rx=\"5\" fill=\"#FBFAF6\" stroke=\"#E5E2D9\" stroke-width=\"1\"></rect><rect x=\"47\" y=\"105\" width=\"75\" height=\"3\" rx=\"1.5\" fill=\"#534AB7\"></rect><text x=\"48\" y=\"98\" font-size=\"12\" fill=\"#2C2C2A\">天没亮就出门</text><text x=\"127\" y=\"98\" font-size=\"9.5\" fill=\"#6F6C62\">乐器接话</text><text x=\"230\" y=\"98\" font-size=\"9\" text-anchor=\"end\" fill=\"#6F6C62\">6 字</text><text x=\"26\" y=\"145\" font-size=\"12\" font-weight=\"700\" fill=\"#2C2C2A\">A</text><rect data-lit=\"ln1\" x=\"241\" y=\"124\" width=\"198\" height=\"32\" rx=\"5\" fill=\"#FBFAF6\" stroke=\"#E5E2D9\" stroke-width=\"1\"></rect><rect x=\"247\" y=\"147\" width=\"75\" height=\"3\" rx=\"1.5\" fill=\"#534AB7\"></rect><text x=\"248\" y=\"140\" font-size=\"12\" fill=\"#2C2C2A\">天没亮就出门</text><text x=\"327\" y=\"140\" font-size=\"9.5\" fill=\"#6F6C62\">乐器接话</text><text x=\"430\" y=\"140\" font-size=\"9\" text-anchor=\"end\" fill=\"#6F6C62\">6 字</text><text x=\"26\" y=\"187\" font-size=\"12\" font-weight=\"700\" fill=\"#2C2C2A\">B</text><rect data-lit=\"ln2\" x=\"441\" y=\"166\" width=\"198\" height=\"32\" rx=\"5\" fill=\"#FBFAF6\" stroke=\"#E5E2D9\" stroke-width=\"1\"></rect><rect x=\"447\" y=\"189\" width=\"112.5\" height=\"3\" rx=\"1.5\" fill=\"#D85A30\"></rect><text x=\"448\" y=\"182\" font-size=\"12\" fill=\"#2C2C2A\">等我回身灯已经灭了</text><text x=\"564.5\" y=\"182\" font-size=\"9.5\" fill=\"#6F6C62\">乐器接话</text><text x=\"630\" y=\"182\" font-size=\"9\" text-anchor=\"end\" fill=\"#6F6C62\">9 字</text><text x=\"40\" y=\"232\" font-size=\"10.5\" fill=\"#57554E\">下划线＝真正唱出来的长度（一字一拍）；剩下的空档是留给乐器的。B 行多三个字，所以会挤进第三格。</text></svg></div>\n    <div class=\"row\" style=\"margin-top:8px\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 和声 + 词</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 只听和声</span>\n    </div>\n    <div class=\"note\">布鲁斯的三个和弦全是<b>属七</b>。大调里只有 V 级是属七，它把 I 和 IV 也做成了属七——\n      每个和弦都带一个小七度，永远不干净，永远想往前走。这是\"布鲁斯味\"的<b>第一个</b>来源：和声。\n      第二个来源在下一卡——它不在和弦里，在两个八分音符的<b>间距</b>里。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>② 布鲁斯的另一半：两个八分音符不是均分的</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">谱子上写\"每拍两个八分\"，可它没写<b>第二个到底落在哪儿</b>。\n      古典的默认是均分：落在一半。布鲁斯把后半往后拖到 <b>⅔</b>——这个位置正好是三连音的第三格，\n      于是每一拍变成\"长—短、长—短\"，像拖着一条腿走路。底下两行是同一段两拍，\n      音高一个没改，只有第二下的位置不同：上下对比着看，注意<b>块有没有踩在虚线上</b>。</p>\n    <div><svg viewBox=\"0 0 680 202\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"31\" font-size=\"11.5\" font-weight=\"600\" fill=\"#8A8880\">直的八分</text><text x=\"128\" y=\"31\" font-size=\"10.5\" fill=\"#8A8880\">后半悬在 ½ 处，两根格线之间</text><line x1=\"40\" y1=\"37\" x2=\"40\" y2=\"80\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><line x1=\"140\" y1=\"37\" x2=\"140\" y2=\"80\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"240\" y1=\"37\" x2=\"240\" y2=\"80\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"340\" y1=\"37\" x2=\"340\" y2=\"80\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><line x1=\"440\" y1=\"37\" x2=\"440\" y2=\"80\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"540\" y1=\"37\" x2=\"540\" y2=\"80\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"640\" y1=\"37\" x2=\"640\" y2=\"80\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><rect data-hit=\"1\" x=\"25\" y=\"40\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#8A8880\"></rect><rect x=\"25\" y=\"76\" width=\"144\" height=\"4\" rx=\"2\" fill=\"#8A8880\"></rect><rect data-hit=\"1\" x=\"175\" y=\"40\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#C8C4B8\"></rect><rect x=\"175\" y=\"76\" width=\"144\" height=\"4\" rx=\"2\" fill=\"#C8C4B8\"></rect><rect data-hit=\"1\" x=\"325\" y=\"40\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#8A8880\"></rect><rect x=\"325\" y=\"76\" width=\"144\" height=\"4\" rx=\"2\" fill=\"#8A8880\"></rect><rect data-hit=\"1\" x=\"475\" y=\"40\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#C8C4B8\"></rect><rect x=\"475\" y=\"76\" width=\"144\" height=\"4\" rx=\"2\" fill=\"#C8C4B8\"></rect><text x=\"190\" y=\"94\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#6F6C62\">拍 1</text><text x=\"490\" y=\"94\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#6F6C62\">拍 2</text><text x=\"40\" y=\"109\" font-size=\"11.5\" font-weight=\"600\" fill=\"#534AB7\">shuffle</text><text x=\"128\" y=\"109\" font-size=\"10.5\" fill=\"#8A8880\">后半正好踩在 ⅔ 那根格线上</text><line x1=\"40\" y1=\"115\" x2=\"40\" y2=\"158\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><line x1=\"140\" y1=\"115\" x2=\"140\" y2=\"158\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"240\" y1=\"115\" x2=\"240\" y2=\"158\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"340\" y1=\"115\" x2=\"340\" y2=\"158\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><line x1=\"440\" y1=\"115\" x2=\"440\" y2=\"158\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"540\" y1=\"115\" x2=\"540\" y2=\"158\" stroke=\"#E3E0D6\" stroke-width=\"1\" stroke-dasharray=\"3 3\"></line><line x1=\"640\" y1=\"115\" x2=\"640\" y2=\"158\" stroke=\"#B4B2A9\" stroke-width=\"1\"></line><rect data-hit=\"1\" x=\"25\" y=\"118\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#534AB7\"></rect><rect x=\"25\" y=\"154\" width=\"194\" height=\"4\" rx=\"2\" fill=\"#534AB7\"></rect><rect data-hit=\"1\" x=\"225\" y=\"118\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#CECBF6\"></rect><rect x=\"225\" y=\"154\" width=\"94\" height=\"4\" rx=\"2\" fill=\"#CECBF6\"></rect><rect data-hit=\"1\" x=\"325\" y=\"118\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#534AB7\"></rect><rect x=\"325\" y=\"154\" width=\"194\" height=\"4\" rx=\"2\" fill=\"#534AB7\"></rect><rect data-hit=\"1\" x=\"525\" y=\"118\" width=\"30\" height=\"30\" rx=\"5\" fill=\"#CECBF6\"></rect><rect x=\"525\" y=\"154\" width=\"94\" height=\"4\" rx=\"2\" fill=\"#CECBF6\"></rect><text x=\"190\" y=\"172\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#6F6C62\">拍 1</text><text x=\"490\" y=\"172\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#6F6C62\">拍 2</text><text x=\"40\" y=\"192\" font-size=\"10\" fill=\"#6F6C62\">虚线＝三连音的格线（每拍三格）· 格下细条＝这个音多长 · 音高一模一样，只有位置和长短不同</text></svg></div>\n    <div class=\"row\" style=\"margin:10px 0\"><span class=\"chip on is-static\" aria-disabled=\"true\">直的：落 ½</span><span class=\"chip is-static\" aria-disabled=\"true\">shuffle：落 ⅔</span></div>\n    <div class=\"row\" style=\"margin-bottom:10px\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 听这一版</span>\n    </div>\n    <div class=\"note\"><b>直的八分</b>：每拍两下等分，后半正好在一半的位置。听起来是进行曲、是正步——干净，但一步也不晃。<br><span class=\"mini\">第 1 下 <b>0.50</b> 拍 · 第 2 下 <b>0.50</b> 拍 · 第 2 下落在一拍的 <b>50%</b> 处（正好均分）</span></div>\n    <div class=\"note\">别小看这 1/6 拍。它不改速度、不改重音、不改音头数——每拍还是两下，\n      <b>变的只是两下之间的距离</b>。所以\"快\"和\"晃\"是两件事：把 BPM 拉到 160 也不会晃，\n      把后半挪到 ⅔ 立刻就晃了。<br>\n      这也是为什么谱子上写不出它：五线谱没有\"一半偏后\"的记号，只能标一个 <span class=\"mono\">shuffle</span>\n      或 <span class=\"mono\">swing</span> 的字样，或者干脆改写成 12/8。<b>写不出来，就只能听。</b><br>\n      爵士里的 swing 是同一件事，只是\"拖多少\"更自由（⅔ 到 ¾ 都有人用）；而鼓和贝斯要是<b>一个直一个 shuffle</b>，\n      整首歌会听起来打架——那不是演奏不准，是两套网格没对齐。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>③ 为什么前两句必须一模一样</h3>\n    <p class=\"mini\" style=\"margin-bottom:12px\">三行词各占四格。把\"和声有没有动\"和\"词有没有动\"两件事并排看，\n      就会发现它们是同一件事：</p>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--purple-bg);border-color:#AFA9EC\">\n        <div class=\"mini\" style=\"color:var(--purple)\">第 1–4 格 · A 行</div>\n        <div style=\"font-weight:600;margin:4px 0\">I7 一动不动</div>\n        <div class=\"mini\">和声原地踏步，词也只能原地踏步——<b>重复是被允许的，因为它本来就没走</b>。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--teal-bg);border-color:#5DCAA5\">\n        <div class=\"mini\" style=\"color:var(--teal)\">第 5–8 格 · A 行再来一次</div>\n        <div style=\"font-weight:600;margin:4px 0\">出去两格又回来了</div>\n        <div class=\"mini\">IV7 只待两格就回 I7——它还是\"家\"。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--amber-bg);border-color:#EF9F27\">\n        <div class=\"mini\" style=\"color:var(--amber)\">第 9–12 格 · B 行</div>\n        <div style=\"font-weight:600;margin:4px 0\">V7 第一次出现</div>\n        <div class=\"mini\">全曲唯一一次真正离开主和弦。<b>词必须在这里给新东西</b>，否则这一下白费。</div>\n      </div>\n    </div>\n    <div class=\"note\">所以\"重复\"在这里的功能不是偷懒，是<b>把不动的和声填满</b>；B 行之所以是全曲最重的一句，\n      因为它是唯一有新和声的地方。<b>写不出 B 行，往往不是词的问题，是那一段和声本来就没给你新东西。</b></div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>④ 四种曲式：词的行数不是习惯，是除法</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>曲式＝段落怎么排。段落长度定下来，词要写几行、哪几行要重复，\n      基本就被算出来了——所以\"这一首写几行\"不该拍脑袋定。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:20%\">曲式</th><th style=\"width:16%\">词的行数</th><th style=\"width:26%\">和声怎么走</th><th>怎么一眼认出它</th></tr>",
              "rows": [
                "\n    <td><b>12 小节布鲁斯</b><br><span class=\"pill\">AAB</span></td>\n    <td class=\"mini\">3 行（A 重复一次）</td>\n    <td class=\"mini mono\" style=\"font-size:11px\">I7 ×4 → IV7 ×2 → I7 ×2 → V7 · IV7 · I7 · V7</td>\n    <td class=\"mini\">第 9 小节第一次出现 V7，词也恰好在那换——<b>重复由和声决定，不由心情决定</b></td>",
                "\n    <td><b>32 小节标准曲</b><br><span class=\"pill\">AABA</span></td>\n    <td class=\"mini\">4 段 × 8 小节（A 出现两次）</td>\n    <td class=\"mini mono\" style=\"font-size:11px\">A 段一个调 · B 段（bridge）换到远关系调再回来</td>\n    <td class=\"mini\">B 段是\"离家\"，回来那一次 A 才有\"回家\"的意思；爵士标准曲的默认形状</td>",
                "\n    <td><b>民谣四行</b><br><span class=\"pill\">ABCB</span></td>\n    <td class=\"mini\">4 行，2/4 押</td>\n    <td class=\"mini mono\" style=\"font-size:11px\">四句一循环，和声换得不快</td>\n    <td class=\"mini\">第 2、4 行押韵、第 1、3 行不押——叙述在前，落点在后</td>",
                "\n    <td><b>流行主副歌</b><br><span class=\"pill\">ABAB</span></td>\n    <td class=\"mini\">主歌 4 行 · 副歌 4 行</td>\n    <td class=\"mini mono\" style=\"font-size:11px\">主歌换和弦、副歌钉在同一组上</td>\n    <td class=\"mini\">副歌重复的是<b>和声</b>，所以副歌的词也必须重复得让人能跟着唱</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-lyric",
          "num": "11",
          "title": "词曲咬合：歌词怎么长在旋律上",
          "lead": "歌词不是\"写完再配曲\"。汉语每个字自带一条音高曲线——四声就是四条不同的曲线， 旋律要是拧着它走，字就倒了：听众听到的是另一个字。这一节只讲一件事： 词和旋律接在哪、怎么接才不打架。押韵只是其中一个接口，而且是最不吃音乐的那一个—— 押错了顶多不够顺耳；重音和字调错了，意思直接变。⑦⑧ 两张卡会把这套规则搬到英文和粤语： 三种语言，三套计时法——同一条旋律换种语言就不成立。 最后还有一条更基础的约束：旋律不能高到唱不上去——第九张卡讲人声的舒适音区。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">歌词不是\"写完再配曲\"。汉语每个字自带一条<b>音高曲线</b>——四声就是四条不同的曲线，\n    旋律要是拧着它走，字就<b>倒</b>了：听众听到的是另一个字。这一节只讲一件事：\n    <b>词和旋律接在哪、怎么接才不打架</b>。押韵只是其中一个接口，而且是最不吃音乐的那一个——\n    押错了顶多不够顺耳；重音和字调错了，意思直接变。⑦⑧ 两张卡会把这套规则搬到英文和粤语：\n    <b>三种语言，三套计时法</b>——同一条旋律换种语言就不成立。\n    最后还有一条更基础的约束：<b>旋律不能高到唱不上去</b>——第九张卡讲人声的舒适音区。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>① 倒字：旋律拧着字调走</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">普通话四个声调各是一条曲线：阴平平着走（55）、阳平往上挑（35）、\n      上声压到最低再起（214）、去声高起直落（51）。旋律的每一次滑动都应该和这条曲线同向。\n      把线翻过来听一遍——这就是\"倒字\"。</p>\n    <div class=\"row\" style=\"margin-bottom:10px\"><span class=\"chip on is-static\" aria-disabled=\"true\">慢板岁月</span><span class=\"chip is-static\" aria-disabled=\"true\">让一步给风</span><span class=\"chip is-static\" aria-disabled=\"true\">灯先亮夜随后</span></div>\n    <div class=\"row\" style=\"margin-bottom:10px\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 顺字版</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 倒字版</span>\n    </div>\n    <div><svg viewBox=\"0 0 680 292\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"24\" font-size=\"12\" font-weight=\"600\" fill=\"#534AB7\">顺字 · 旋律跟着字调走</text><text x=\"40\" y=\"176\" font-size=\"12\" font-weight=\"600\" fill=\"#D85A30\">倒字 · 旋律拧着字调走</text><line x1=\"77.5\" y1=\"54\" x2=\"77.5\" y2=\"86\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"77.5\" cy=\"54\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"77.5\" cy=\"86\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"77.5\" y1=\"86\" x2=\"152.5\" y2=\"86\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"152.5\" y1=\"86\" x2=\"152.5\" y2=\"102\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"152.5\" cy=\"86\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"152.5\" cy=\"102\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"152.5\" y1=\"102\" x2=\"227.5\" y2=\"54\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"227.5\" y1=\"54\" x2=\"227.5\" y2=\"86\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"227.5\" cy=\"54\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"227.5\" cy=\"86\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"227.5\" y1=\"86\" x2=\"302.5\" y2=\"54\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"302.5\" y1=\"54\" x2=\"302.5\" y2=\"86\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"302.5\" cy=\"54\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"302.5\" cy=\"86\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"302.5\" y1=\"86\" x2=\"377.5\" y2=\"70\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"368.5\" y1=\"70\" x2=\"386.5\" y2=\"70\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"377.5\" cy=\"70\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"377.5\" cy=\"70\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"377.5\" y1=\"70\" x2=\"452.5\" y2=\"78\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"452.5\" y1=\"78\" x2=\"452.5\" y2=\"62\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"452.5\" cy=\"78\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"452.5\" cy=\"62\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"452.5\" y1=\"62\" x2=\"527.5\" y2=\"70\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"518.5\" y1=\"70\" x2=\"536.5\" y2=\"70\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"527.5\" cy=\"70\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"527.5\" cy=\"70\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"527.5\" y1=\"70\" x2=\"602.5\" y2=\"78\" stroke=\"#534AB7\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"602.5\" y1=\"78\" x2=\"602.5\" y2=\"62\" stroke=\"#534AB7\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"602.5\" cy=\"78\" r=\"3.4\" fill=\"#534AB7\"></circle><circle cx=\"602.5\" cy=\"62\" r=\"2.6\" fill=\"#534AB7\" opacity=\".5\"></circle><line x1=\"77.5\" y1=\"232\" x2=\"77.5\" y2=\"200\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"77.5\" cy=\"232\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"77.5\" cy=\"200\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"77.5\" y1=\"200\" x2=\"152.5\" y2=\"248\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"152.5\" y1=\"248\" x2=\"152.5\" y2=\"232\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"152.5\" cy=\"248\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"152.5\" cy=\"232\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"152.5\" y1=\"232\" x2=\"227.5\" y2=\"232\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"227.5\" y1=\"232\" x2=\"227.5\" y2=\"200\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"227.5\" cy=\"232\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"227.5\" cy=\"200\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"227.5\" y1=\"200\" x2=\"302.5\" y2=\"232\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"302.5\" y1=\"232\" x2=\"302.5\" y2=\"200\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"302.5\" cy=\"232\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"302.5\" cy=\"200\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"302.5\" y1=\"200\" x2=\"377.5\" y2=\"224\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"377.5\" y1=\"224\" x2=\"377.5\" y2=\"208\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"377.5\" cy=\"224\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"377.5\" cy=\"208\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"377.5\" y1=\"208\" x2=\"452.5\" y2=\"208\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"452.5\" y1=\"208\" x2=\"452.5\" y2=\"224\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"452.5\" cy=\"208\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"452.5\" cy=\"224\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"452.5\" y1=\"224\" x2=\"527.5\" y2=\"224\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"527.5\" y1=\"224\" x2=\"527.5\" y2=\"208\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"527.5\" cy=\"224\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"527.5\" cy=\"208\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><line x1=\"527.5\" y1=\"208\" x2=\"602.5\" y2=\"208\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\".45\"></line><line x1=\"602.5\" y1=\"208\" x2=\"602.5\" y2=\"224\" stroke=\"#D85A30\" stroke-width=\"3\" stroke-linecap=\"round\"></line><circle cx=\"602.5\" cy=\"208\" r=\"3.4\" fill=\"#D85A30\"></circle><circle cx=\"602.5\" cy=\"224\" r=\"2.6\" fill=\"#D85A30\" opacity=\".5\"></circle><text x=\"77.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">慢</text><text x=\"77.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4声</text><text x=\"152.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">板</text><text x=\"152.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">3声</text><text x=\"227.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">岁</text><text x=\"227.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4声</text><text x=\"302.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">月</text><text x=\"302.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4声</text><text x=\"377.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">一</text><text x=\"377.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">1声</text><text x=\"452.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">摇</text><text x=\"452.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2声</text><text x=\"527.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">一</text><text x=\"527.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">1声</text><text x=\"602.5\" y=\"134\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\" fill=\"#2C2C2A\">摇</text><text x=\"602.5\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2声</text><text x=\"40\" y=\"282\" font-size=\"11\" fill=\"#57554E\">竖线＝一个字内部的音高滑动，虚线＝整句轮廓。两行平均音高相同，只有滑动方向相反——差别全部来自\"字\"，不是\"调\"。</text></svg></div>\n    <div class=\"note\">例句取自 <b>#3《慢板岁月》副歌首句</b>。声调序列 <span class=\"mono\">4-3-4-4-1-2-1-2</span>（去声、上声、去声、去声、阴平、阳平、阴平、阳平）。上半是顺字版——旋律的每一次滑动都和字的调值同向，唱出来就是这句话；下半把每一根线翻过来，字就\"倒\"了，听到的很可能是别的字。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>② 重音给谁：关键词落在第几拍</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">同一句词，<b>音高一个都不改</b>，只改每个字占多长、落在第几拍。\n      底下一直打着拍点（4/4，第 1 拍最重）——你听的是\"实词有没有落在强位上\"。</p>\n    <div class=\"row\" style=\"margin-bottom:12px\"><span class=\"chip on is-static\" aria-disabled=\"true\">重心在「秋天」</span><span class=\"chip is-static\" aria-disabled=\"true\">平铺（谁也不重）</span><span class=\"chip is-static\" aria-disabled=\"true\">重心错给「的」</span></div>\n    <div>\n    <div class=\"lyr-row\">\n      <div class=\"lyr-lab\">重心在「秋天」</div>\n      <div class=\"lyr-tl\" style=\"--beats:5\"><div class=\"lyr-b good\" style=\"left:0%;width:10%\">口</div><div class=\"lyr-b good\" style=\"left:10%;width:10%\">袋</div><div class=\"lyr-b good\" style=\"left:20%;width:10%\">里</div><div class=\"lyr-b good\" style=\"left:30%;width:5%\">的</div><div class=\"lyr-b good\" style=\"left:40%;width:20%\">秋</div><div class=\"lyr-b good\" style=\"left:60%;width:40%\">天</div></div>\n    </div>\n    <div class=\"lyr-row\">\n      <div class=\"lyr-lab\">平铺（谁也不重）</div>\n      <div class=\"lyr-tl\" style=\"--beats:5\"><div class=\"lyr-b\" style=\"left:0%;width:13.999999999999998%\">口</div><div class=\"lyr-b\" style=\"left:16%;width:13.999999999999998%\">袋</div><div class=\"lyr-b\" style=\"left:32%;width:13.999999999999998%\">里</div><div class=\"lyr-b\" style=\"left:48%;width:13.999999999999998%\">的</div><div class=\"lyr-b\" style=\"left:64%;width:13.999999999999998%\">秋</div><div class=\"lyr-b\" style=\"left:80%;width:18%\">天</div></div>\n    </div>\n    <div class=\"lyr-row\">\n      <div class=\"lyr-lab\">重心错给「的」</div>\n      <div class=\"lyr-tl\" style=\"--beats:5\"><div class=\"lyr-b bad\" style=\"left:0%;width:10%\">口</div><div class=\"lyr-b bad\" style=\"left:10%;width:10%\">袋</div><div class=\"lyr-b bad\" style=\"left:20%;width:10%\">里</div><div class=\"lyr-b bad\" style=\"left:30%;width:40%\">的</div><div class=\"lyr-b bad\" style=\"left:72%;width:10%\">秋</div><div class=\"lyr-b bad\" style=\"left:84.00000000000001%;width:12%\">天</div></div>\n    </div></div>\n    <div class=\"note\"><b>重心在「秋天」</b> · #7《口袋里的秋天》副歌首句<br>实词吃满后三拍。\"秋天\"两个字一出口，这句就是在说秋天。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>③ 一字一音，还是一字多音</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">同样八个字、同样四拍。一个字配几个音符，\n      是\"说话\"和\"唱\"最直接的分界。</p>\n    <div class=\"row\" style=\"margin-bottom:12px\">\n      <span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 说话版</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 抒情版</span>\n    </div>\n    <div>\n    <div class=\"lyr-row\"><div class=\"lyr-lab\">说话版 · 一字一音</div><div class=\"lyr-tl\" style=\"--beats:4\"><div class=\"lyr-b\" style=\"left:0%;width:12.5%\">慢</div><div class=\"lyr-b\" style=\"left:12.5%;width:12.5%\">板</div><div class=\"lyr-b\" style=\"left:25%;width:12.5%\">岁</div><div class=\"lyr-b\" style=\"left:37.5%;width:12.5%\">月</div><div class=\"lyr-b\" style=\"left:50%;width:12.5%\">一</div><div class=\"lyr-b\" style=\"left:62.5%;width:12.5%\">摇</div><div class=\"lyr-b\" style=\"left:75%;width:12.5%\">一</div><div class=\"lyr-b\" style=\"left:87.5%;width:12.5%\">摇</div></div></div>\n    <div class=\"lyr-row\"><div class=\"lyr-lab\">抒情版 · 末字拖腔</div><div class=\"lyr-tl\" style=\"--beats:4\"><div class=\"lyr-b\" style=\"left:0%;width:5.5%\">慢</div><div class=\"lyr-b\" style=\"left:5.5%;width:5.5%\">板</div><div class=\"lyr-b\" style=\"left:11%;width:5.5%\">岁</div><div class=\"lyr-b\" style=\"left:16.5%;width:5.5%\">月</div><div class=\"lyr-b\" style=\"left:22%;width:5.5%\">一</div><div class=\"lyr-b\" style=\"left:27.500000000000004%;width:5.5%\">摇</div><div class=\"lyr-b\" style=\"left:33%;width:5.5%\">一</div><div class=\"lyr-b long\" style=\"left:38.5%;width:61.5%\">摇</div></div></div></div>\n    <div class=\"note\">同样八个字、同样四拍。上面每字半拍，密度和说话一样，所以听着像念词；下面把七个字挤进不到一拍半，\"摇\"字一个人吃掉两拍半，还拐了三个音——<b>一个字配几个音符，本身就是一种表情</b>。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>④ 气口：一口气能唱几个字</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">同样一口气，字数越多，每个字分到的时间越少。\n      方块越窄，唱的人越没地方换气——这是\"词写得太满\"唯一能被听出来的证据。</p>\n    <div class=\"row\" style=\"margin-bottom:12px\"><span class=\"chip is-static\" aria-disabled=\"true\">6 字</span><span class=\"chip is-static\" aria-disabled=\"true\">9 字</span><span class=\"chip is-static\" aria-disabled=\"true\">12 字</span></div>\n    <div><div class=\"lyr-row\">\n      <div class=\"lyr-lab\">六个字　<span class=\"mini\">1.33 拍/字</span></div>\n      <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b\" style=\"left:0%;width:16.666666666666664%\">灯</div><div class=\"lyr-b\" style=\"left:16.666666666666664%;width:16.666666666666664%\">先</div><div class=\"lyr-b\" style=\"left:33.33333333333333%;width:16.666666666666664%\">亮</div><div class=\"lyr-b\" style=\"left:50%;width:16.666666666666664%\">夜</div><div class=\"lyr-b\" style=\"left:66.66666666666666%;width:16.666666666666664%\">随</div><div class=\"lyr-b\" style=\"left:83.33333333333333%;width:16.666666666666664%\">后</div></div>\n      <div class=\"lyr-verdict good\">从容</div>\n    </div>\n    <div class=\"mini\" style=\"margin:-2px 0 8px 132px\">灯先亮 夜随后　<span style=\"color:var(--faint)\">#8 钩子</span></div><div class=\"lyr-row\">\n      <div class=\"lyr-lab\">九个字　<span class=\"mini\">0.89 拍/字</span></div>\n      <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b\" style=\"left:0%;width:11.11111111111111%\">一</div><div class=\"lyr-b\" style=\"left:11.11111111111111%;width:11.11111111111111%\">江</div><div class=\"lyr-b\" style=\"left:22.22222222222222%;width:11.11111111111111%\">晨</div><div class=\"lyr-b\" style=\"left:33.33333333333333%;width:11.11111111111111%\">光</div><div class=\"lyr-b\" style=\"left:44.44444444444444%;width:11.11111111111111%\">淌</div><div class=\"lyr-b\" style=\"left:55.55555555555556%;width:11.11111111111111%\">得</div><div class=\"lyr-b\" style=\"left:66.66666666666666%;width:11.11111111111111%\">多</div><div class=\"lyr-b\" style=\"left:77.77777777777777%;width:11.11111111111111%\">宽</div><div class=\"lyr-b\" style=\"left:88.88888888888889%;width:11.11111111111111%\">敞</div></div>\n      <div class=\"lyr-verdict mid\">正常</div>\n    </div>\n    <div class=\"mini\" style=\"margin:-2px 0 8px 132px\">一江晨光 淌得多宽敞　<span style=\"color:var(--faint)\">#1 副歌</span></div><div class=\"lyr-row\">\n      <div class=\"lyr-lab\">十二个字　<span class=\"mini\">0.67 拍/字</span></div>\n      <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b\" style=\"left:0%;width:8.333333333333332%\">回</div><div class=\"lyr-b\" style=\"left:8.333333333333332%;width:8.333333333333332%\">头</div><div class=\"lyr-b\" style=\"left:16.666666666666664%;width:8.333333333333332%\">望</div><div class=\"lyr-b\" style=\"left:25%;width:8.333333333333332%\">了</div><div class=\"lyr-b\" style=\"left:33.33333333333333%;width:8.333333333333332%\">一</div><div class=\"lyr-b\" style=\"left:41.666666666666664%;width:8.333333333333332%\">眼</div><div class=\"lyr-b\" style=\"left:50%;width:8.333333333333332%\">城</div><div class=\"lyr-b\" style=\"left:58.33333333333333%;width:8.333333333333332%\">市</div><div class=\"lyr-b\" style=\"left:66.66666666666666%;width:8.333333333333332%\">里</div><div class=\"lyr-b\" style=\"left:75%;width:8.333333333333332%\">的</div><div class=\"lyr-b\" style=\"left:83.33333333333333%;width:8.333333333333332%\">屋</div><div class=\"lyr-b\" style=\"left:91.66666666666666%;width:8.333333333333332%\">顶</div></div>\n      <div class=\"lyr-verdict bad\">赶</div>\n    </div>\n    <div class=\"mini\" style=\"margin:-2px 0 8px 132px\">回头望了一眼 城市里的屋顶　<span style=\"color:var(--faint)\">#8 主歌</span></div></div>\n    <div class=\"note\">同样一口气（8 拍，76 BPM ≈ 6.3 秒），字数越多每个字分到的时间越少。<b>低于 0.75 拍/字</b>（约 0.6 秒/字）就开始赶，后半句换不上气——这时删字永远比加气有效：把\"城市里的屋顶\"删成\"城市屋顶\"，一句话立刻顺了。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>⑤ 十三辙：押韵的单位是\"辙\"，不是韵母</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>十三辙把汉语韵母归成十三类。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>an / ian / uan / üan 是同一个辙</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——\n      所以\"天\"能押\"年\"，虽然它们不是同一个韵母。这条最反直觉，也最实用。\n      下表按</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>响度</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>排：越往上开口越大、越亮，越往下越暗、越紧。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>辙</th><th>收哪些韵母</th><th>响度</th><th>情绪底色</th><th>例字</th></tr>",
              "rows": [
                "\n    <td><b>江阳</b></td>\n    <td class=\"mini mono\">ang / iang / uang</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●●●</span><span class=\"ld off\"></span></td>\n    <td class=\"mini\">开阔 · 昂扬 · 收尾最稳</td>\n    <td class=\"mini\">江 光 长 上</td>",
                "\n    <td><b>发花</b></td>\n    <td class=\"mini mono\">a / ia / ua</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●●●</span><span class=\"ld off\"></span></td>\n    <td class=\"mini\">呼喊 · 明亮 · 最外放</td>\n    <td class=\"mini\">花 家 话 沙</td>",
                "\n    <td><b>言前</b></td>\n    <td class=\"mini mono\">an / ian / uan / üan</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●●</span><span class=\"ld off\">●</span></td>\n    <td class=\"mini\">舒展 · 叙事 · 能押的字最多</td>\n    <td class=\"mini\">前 天 远 年</td>",
                "\n    <td><b>遥条</b></td>\n    <td class=\"mini mono\">ao / iao</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●●</span><span class=\"ld off\">●</span></td>\n    <td class=\"mini\">悠远 · 摇曳 · 有余味</td>\n    <td class=\"mini\">好 少 遥 笑</td>",
                "\n    <td><b>中东</b></td>\n    <td class=\"mini mono\">eng / ing / ong / iong</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●●</span><span class=\"ld off\">●</span></td>\n    <td class=\"mini\">轰鸣 · 穿透 · 适合叠和声</td>\n    <td class=\"mini\">风 中 情 声</td>",
                "\n    <td><b>怀来</b></td>\n    <td class=\"mini mono\">ai / uai</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●</span><span class=\"ld off\">●●</span></td>\n    <td class=\"mini\">爽利 · 轻快 · 收得干脆</td>\n    <td class=\"mini\">来 开 白 外</td>",
                "\n    <td><b>梭波</b></td>\n    <td class=\"mini mono\">o / e / uo</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●</span><span class=\"ld off\">●●</span></td>\n    <td class=\"mini\">平和 · 陈述 · 不抢戏</td>\n    <td class=\"mini\">河 多 说 过</td>",
                "\n    <td><b>人辰</b></td>\n    <td class=\"mini mono\">en / in / un / ün</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●</span><span class=\"ld off\">●●</span></td>\n    <td class=\"mini\">内敛 · 沉吟 · 收得住</td>\n    <td class=\"mini\">人 心 春 深</td>",
                "\n    <td><b>由求</b></td>\n    <td class=\"mini mono\">ou / iou(iu)</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●●</span><span class=\"ld off\">●●</span></td>\n    <td class=\"mini\">柔软 · 缠绵 · 略带倦</td>\n    <td class=\"mini\">秋 流 后 头</td>",
                "\n    <td><b>灰堆</b></td>\n    <td class=\"mini mono\">ei / uei(ui)</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●</span><span class=\"ld off\">●●●</span></td>\n    <td class=\"mini\">呢喃 · 疲惫 · 私语感</td>\n    <td class=\"mini\">谁 回 泪 醉</td>",
                "\n    <td><b>乜斜</b></td>\n    <td class=\"mini mono\">ie / üe</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●●</span><span class=\"ld off\">●●●</span></td>\n    <td class=\"mini\">清冷 · 夜晚 · 略带涩</td>\n    <td class=\"mini\">夜 别 雪 月</td>",
                "\n    <td><b>一七</b></td>\n    <td class=\"mini mono\">i / ü / er</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●</span><span class=\"ld off\">●●●●</span></td>\n    <td class=\"mini\">细 · 紧 · 最考验气息</td>\n    <td class=\"mini\">一 你 雨 事</td>",
                "\n    <td><b>姑苏</b></td>\n    <td class=\"mini mono\">u</td>\n    <td class=\"dots-cell\"><span class=\"ld\">●</span><span class=\"ld off\">●●●●</span></td>\n    <td class=\"mini\">最暗 · 最沉 · 像呜咽</td>\n    <td class=\"mini\">路 苦 书 湖</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>响度不是审美排序，是声学事实：韵腹开口度越大，第一共振峰越高，听着就越响。\n      所以</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>副歌高潮用江阳、发花，呢喃段用一七、姑苏</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——不是\"这样更好听\"，\n      是闭口韵在长高音上根本撑不住。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>⑥ 一张专辑怎么分配辙口</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>了解了十三辙，就能把它当工具用：一张多首歌的专辑，\n      让每首落在不同的辙上，听感自然会分开。下面是《水慢慢流》十首的分配——</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">曲目</th><th style=\"width:12%\">辙</th><th>为什么是这个辙</th></tr>",
              "rows": [
                "\n    <td><b>早安，江水</b></td><td><span class=\"pill\">江阳</span></td>\n    <td class=\"mini\">ang 一开口就是开阔，配江面</td>",
                "\n    <td><b>露水未干</b></td><td><span class=\"pill\">言前</span></td>\n    <td class=\"mini\">an 舒展，像清早说话</td>",
                "\n    <td><b>慢板岁月</b></td><td><span class=\"pill\">遥条</span></td>\n    <td class=\"mini\">ao 有余味，适合\"一晃一晃\"这个词</td>",
                "\n    <td><b>阳光偏了偏</b></td><td><span class=\"pill\">言前</span></td>\n    <td class=\"mini\">ian 比 an 细一点，正好配\"偏\"这个动作</td>",
                "\n    <td><b>乘水旅行的叶子</b></td><td><span class=\"pill\">梭波</span></td>\n    <td class=\"mini\">e/o 平和，不抢\"旅行\"的叙事</td>",
                "\n    <td><b>让一步给风</b></td><td><span class=\"pill\">中东</span></td>\n    <td class=\"mini\">eng 有鼻音穿透，配\"风\"这个字的天性</td>",
                "\n    <td><b>口袋里的秋天</b></td><td><span class=\"pill\">由求</span></td>\n    <td class=\"mini\">ou 柔软，配\"攒\"和\"熬\"的粘稠感</td>",
                "\n    <td><b>灯先亮，夜随后</b></td><td><span class=\"pill\">姑苏</span></td>\n    <td class=\"mini\">u 最暗最沉，正好是入夜</td>",
                "\n    <td><b>晚风给我斟一杯</b></td><td><span class=\"pill\">灰堆</span></td>\n    <td class=\"mini\">ei 有点微醺的懒，像喝到第三杯</td>",
                "\n    <td><b>枕一片蓝色的夜</b></td><td><span class=\"pill\">乜斜</span></td>\n    <td class=\"mini\">ie/üe 收得窄，像闭眼</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>十首歌用了九个辙：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>言前用了两次</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（#2 与 #4）。这不是疏忽——\n      言前是十三辙里最宽的，能押的字最多，最不容易写坏；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>宽辙适合高频使用，窄辙留给必须出彩的那首</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      而 #2 是 an、#4 是 ian，听起来像两个韵，其实同一个辙。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>⑦ 计时法：中文数「字」，英文数「重音」</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">上面全在讲汉语。换一种语言，最先失效的不是押韵，是<b>计时</b>。\n      三条时间轴都是 <b>8 拍</b>——时间一样长，装进去的字数却完全不同。先看宽度，再听。</p>\n    <div><div class=\"lyr-row\">\n        <div class=\"lyr-lab\">普通话 · 按字计时</div>\n        <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b \" style=\"left:0%;width:12.5%\" title=\"灯\">灯</div><div class=\"lyr-b \" style=\"left:12.5%;width:12.5%\" title=\"亮\">亮</div><div class=\"lyr-b \" style=\"left:25%;width:12.5%\" title=\"着\">着</div><div class=\"lyr-b \" style=\"left:37.5%;width:12.5%\" title=\"人\">人</div><div class=\"lyr-b \" style=\"left:50%;width:12.5%\" title=\"已\">已</div><div class=\"lyr-b \" style=\"left:62.5%;width:12.5%\" title=\"经\">经</div><div class=\"lyr-b \" style=\"left:75%;width:12.5%\" title=\"走\">走</div><div class=\"lyr-b \" style=\"left:87.5%;width:12.5%\" title=\"了\">了</div></div>\n      </div>\n      <div class=\"mini\" style=\"margin:-4px 0 10px 140px;color:var(--faint)\">8 个字，每个字一样长</div><div class=\"lyr-row\">\n        <div class=\"lyr-lab\">英文 · 8 音节</div>\n        <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b wk\" style=\"left:0%;width:5%\" title=\"I\">I</div><div class=\"lyr-b str\" style=\"left:12.5%;width:18.75%\" title=\"left\">left</div><div class=\"lyr-b wk\" style=\"left:32.5%;width:4.375%\" title=\"your\">your</div><div class=\"lyr-b str\" style=\"left:37.5%;width:18.75%\" title=\"coat\">coat</div><div class=\"lyr-b str\" style=\"left:62.5%;width:15%\" title=\"out\">out</div><div class=\"lyr-b wk\" style=\"left:77.5%;width:6.25%\" title=\"side\">side</div><div class=\"lyr-b wk sq\" style=\"left:83.75%;width:3.125%\" title=\"the\"></div><div class=\"lyr-b str\" style=\"left:87.5%;width:12.5%\" title=\"door\">door</div></div>\n      </div>\n      <div class=\"mini\" style=\"margin:-4px 0 10px 140px;color:var(--faint)\">I left your coat outside　·　4 个重音</div><div class=\"lyr-row\">\n        <div class=\"lyr-lab\">英文 · 11 音节</div>\n        <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b wk sq\" style=\"left:1.875%;width:2.75%\" title=\"I\"></div><div class=\"lyr-b wk sq\" style=\"left:5%;width:2.5%\" title=\"was\"></div><div class=\"lyr-b wk sq\" style=\"left:7.75%;width:2.25%\" title=\"gon\"></div><div class=\"lyr-b wk sq\" style=\"left:10.25%;width:2%\" title=\"na\"></div><div class=\"lyr-b str\" style=\"left:12.5%;width:17.5%\" title=\"leave\">leave</div><div class=\"lyr-b wk\" style=\"left:31.25%;width:5%\" title=\"your\">your</div><div class=\"lyr-b str\" style=\"left:37.5%;width:17.5%\" title=\"coat\">coat</div><div class=\"lyr-b str\" style=\"left:62.5%;width:15%\" title=\"out\">out</div><div class=\"lyr-b wk\" style=\"left:77.5%;width:5%\" title=\"side\">side</div><div class=\"lyr-b wk\" style=\"left:83.125%;width:3.75%\" title=\"the\">the</div><div class=\"lyr-b str\" style=\"left:87.5%;width:12.5%\" title=\"door\">door</div></div>\n      </div>\n      <div class=\"mini\" style=\"margin:-4px 0 10px 140px;color:var(--faint)\">I was gonna leave your coat outside the door　·　还是那 4 个重音</div><div class=\"mini\" style=\"margin:2px 0 10px 140px;color:var(--faint)\">↕ 窄到写不进字的音节画成细条，悬停可查是哪个词——第二行 1 条，第三行 4 条，拍数完全一样。</div></div>\n    <div class=\"row\" style=\"margin-top:8px\"><span class=\"chip on is-static\" aria-disabled=\"true\">普通话 · 8 字</span><span class=\"chip is-static\" aria-disabled=\"true\">英文 · 8 音节</span><span class=\"chip is-static\" aria-disabled=\"true\">英文 · 11 音节</span></div>\n    <div class=\"note\">8 拍，8 个字，每个字正好一格。中文里<b>一个字就是时间的一个单位</b>——字数定了，句子的长度基本就定了。所以写中文词的第一件事是数<b>字数</b>。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>⑧ 粤语：九声六调，而且入声不许落长音</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>粤语不是\"另一种普通话\"。它有</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>9 个声调</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，其中三个是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>入声</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——\n      韵尾 -p / -t / -k，发音时口腔先\"塞住\"。塞音自带一个长度：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>入声字在语言里就是短的</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      所以给粤语写词，第一关不是押韵，是协音；协音里最硬的一条是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>别把入声拖长</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>调</th><th>调值</th><th>例字</th><th>能不能拖长</th></tr>",
              "rows": [
                "\n    <td><b>阴平</b></td>\n    <td class=\"mini mono\">55</td>\n    <td>分</td>\n    <td><span class=\"q maj\">可以</span></td>",
                "\n    <td><b>阴上</b></td>\n    <td class=\"mini mono\">35</td>\n    <td>粉</td>\n    <td><span class=\"q maj\">可以</span></td>",
                "\n    <td><b>阴去</b></td>\n    <td class=\"mini mono\">33</td>\n    <td>训</td>\n    <td><span class=\"q maj\">可以</span></td>",
                "\n    <td><b>阳平</b></td>\n    <td class=\"mini mono\">21</td>\n    <td>焚</td>\n    <td><span class=\"q maj\">可以</span></td>",
                "\n    <td><b>阳上</b></td>\n    <td class=\"mini mono\">13</td>\n    <td>奋</td>\n    <td><span class=\"q maj\">可以</span></td>",
                "\n    <td><b>阳去</b></td>\n    <td class=\"mini mono\">22</td>\n    <td>份</td>\n    <td><span class=\"q maj\">可以</span></td>",
                "\n    <td><b>阴入</b></td>\n    <td class=\"mini mono\">55 · 短</td>\n    <td>忽</td>\n    <td><span class=\"q dim\">不可以</span></td>",
                "\n    <td><b>中入</b></td>\n    <td class=\"mini mono\">33 · 短</td>\n    <td>发</td>\n    <td><span class=\"q dim\">不可以</span></td>",
                "\n    <td><b>阳入</b></td>\n    <td class=\"mini mono\">22 · 短</td>\n    <td>佛</td>\n    <td><span class=\"q dim\">不可以</span></td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 硬拖两拍（错）</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 一拍断开（对）</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"lyr-row\">\n      <div class=\"lyr-lab\">硬拖满两拍</div>\n      <div class=\"lyr-tl\" style=\"--beats:4\">\n        <div class=\"lyr-b bad\" style=\"left:0;width:50%\">十</div>\n        <div class=\"lyr-b wk\" style=\"left:50%;width:50%\">停住</div>\n      </div>\n    </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"lyr-row\">\n      <div class=\"lyr-lab\">一拍就断开</div>\n      <div class=\"lyr-tl\" style=\"--beats:4\">\n        <div class=\"lyr-b good\" style=\"left:0;width:25%\">十</div>\n        <div class=\"lyr-b wk\" style=\"left:25%;width:75%\">停住</div>\n      </div>\n    </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>听的不是发音，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>时值</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：两次都是同一个字——</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>十</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（sap6，阳入，-p 收尾），\n      同一个音高，只有长度不同。\n      合成器发不出 -p，所以\"对\"的那一版用一个极短的收尾示意\"收住\"。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>入声被拖长时，听到的不再是那个字，是一声堵住的气。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>⑨ 人声舒适音区：有些音根本唱不上去</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>前面八张卡讲的都是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>字与旋律怎么对齐</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      但还有一条更基础的约束没讲：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>这个音你根本唱不上去</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      词写得再好，旋律要一个高八度的 C，多数人张嘴就是破音——\n      那不是\"咬合\"的问题，是这条旋律压根不该这么写。\n      所以先看人声能待在哪儿：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<svg viewBox=\"0 0 680 190\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"44\" font-size=\"12\" font-weight=\"600\" fill=\"#2C2C2A\">人声舒适音区（以中央 C 为基准）</text><rect x=\"517.5\" y=\"60\" width=\"122.5\" height=\"34\" fill=\"#185FA5\" opacity=\"0.16\"></rect><rect x=\"517.5\" y=\"60\" width=\"122.5\" height=\"34\" fill=\"none\" stroke=\"#185FA5\" stroke-width=\"1.4\"></rect><text x=\"578.75\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" fill=\"#185FA5\" font-weight=\"600\">高音区</text><rect x=\"422.22222222222223\" y=\"60\" width=\"81.66666666666663\" height=\"34\" fill=\"#2E7D6F\" opacity=\"0.16\"></rect><rect x=\"422.22222222222223\" y=\"60\" width=\"81.66666666666663\" height=\"34\" fill=\"none\" stroke=\"#2E7D6F\" stroke-width=\"1.4\"></rect><text x=\"463.05555555555554\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" fill=\"#2E7D6F\" font-weight=\"600\">中高音区</text><rect x=\"367.77777777777777\" y=\"60\" width=\"40.83333333333337\" height=\"34\" fill=\"#534AB7\" opacity=\"0.16\"></rect><rect x=\"367.77777777777777\" y=\"60\" width=\"40.83333333333337\" height=\"34\" fill=\"none\" stroke=\"#534AB7\" stroke-width=\"1.4\"></rect><text x=\"388.19444444444446\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" fill=\"#534AB7\" font-weight=\"600\">中音区</text><rect x=\"313.3333333333333\" y=\"60\" width=\"40.83333333333337\" height=\"34\" fill=\"#BA7517\" opacity=\"0.16\"></rect><rect x=\"313.3333333333333\" y=\"60\" width=\"40.83333333333337\" height=\"34\" fill=\"none\" stroke=\"#BA7517\" stroke-width=\"1.4\"></rect><text x=\"333.75\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" fill=\"#BA7517\" font-weight=\"600\">中低音区</text><rect x=\"150\" y=\"60\" width=\"149.72222222222223\" height=\"34\" fill=\"#D85A30\" opacity=\"0.16\"></rect><rect x=\"150\" y=\"60\" width=\"149.72222222222223\" height=\"34\" fill=\"none\" stroke=\"#D85A30\" stroke-width=\"1.4\"></rect><text x=\"224.86111111111111\" y=\"81\" font-size=\"11\" text-anchor=\"middle\" fill=\"#D85A30\" font-weight=\"600\">低音区</text><rect x=\"367.77777777777777\" y=\"48\" width=\"40.83333333333337\" height=\"58\" fill=\"none\" stroke=\"#D85A30\" stroke-width=\"1.6\" stroke-dasharray=\"5 3\"></rect><line x1=\"367.77777777777777\" y1=\"48\" x2=\"367.77777777777777\" y2=\"106\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></line><line x1=\"408.61111111111114\" y1=\"48\" x2=\"408.61111111111114\" y2=\"106\" stroke=\"#D85A30\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></line><text x=\"388.19444444444446\" y=\"122\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"#D85A30\" font-weight=\"600\">换声点</text><line x1=\"313.3333333333333\" y1=\"94\" x2=\"313.3333333333333\" y2=\"100\" stroke=\"#C4C0B4\" stroke-width=\"1\"></line><text x=\"313.3333333333333\" y=\"114\" font-size=\"10\" text-anchor=\"middle\" fill=\"#8B877C\">C4</text><line x1=\"476.66666666666663\" y1=\"94\" x2=\"476.66666666666663\" y2=\"100\" stroke=\"#C4C0B4\" stroke-width=\"1\"></line><text x=\"476.66666666666663\" y=\"114\" font-size=\"10\" text-anchor=\"middle\" fill=\"#8B877C\">C5</text><line x1=\"150\" y1=\"94\" x2=\"150\" y2=\"100\" stroke=\"#C4C0B4\" stroke-width=\"1\"></line><text x=\"150\" y=\"114\" font-size=\"10\" text-anchor=\"middle\" fill=\"#8B877C\">C3</text><line x1=\"640\" y1=\"94\" x2=\"640\" y2=\"100\" stroke=\"#C4C0B4\" stroke-width=\"1\"></line><text x=\"640\" y=\"114\" font-size=\"10\" text-anchor=\"middle\" fill=\"#8B877C\">C6</text><text x=\"150\" y=\"134\" font-size=\"10.5\" fill=\"#6F6C62\">低 ← 音高 → 高</text><text x=\"640\" y=\"134\" font-size=\"10.5\" text-anchor=\"end\" fill=\"#6F6C62\">（半音数为相对中央 C 的偏移）</text><circle cx=\"46\" cy=\"156\" r=\"9\" fill=\"#534AB7\"></circle><text x=\"46\" y=\"160\" font-size=\"10\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">1</text><text x=\"62\" y=\"160\" font-size=\"11\" fill=\"#4A4844\">规则一 · 主歌待在舒适区</text><circle cx=\"46\" cy=\"176\" r=\"9\" fill=\"#534AB7\"></circle><text x=\"46\" y=\"180\" font-size=\"10\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">2</text><text x=\"62\" y=\"180\" font-size=\"11\" fill=\"#4A4844\">规则二 · 副歌高一个八度以内</text><circle cx=\"46\" cy=\"196\" r=\"9\" fill=\"#534AB7\"></circle><text x=\"46\" y=\"200\" font-size=\"10\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">3</text><text x=\"62\" y=\"200\" font-size=\"11\" fill=\"#4A4844\">规则三 · 极限音只用一次</text></svg>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr>\n      <th style=\"width:17%\">分区</th><th style=\"width:13%\">音高</th><th style=\"width:13%\">共鸣</th>\n      <th style=\"width:12%\">听感</th><th style=\"width:20%\">什么时候用</th><th>要注意</th>\n    </tr>",
              "rows": [
                "\n        <td><b>低音区（胸声）</b></td>\n        <td class=\"mini mono\">C3 – B3</td>\n        <td class=\"mini\">胸腔共鸣</td>\n        <td class=\"mini\">厚、沉、有重量</td>\n        <td class=\"mini\">叙事歌的主歌、安静段落、男声低音线</td>\n        <td class=\"mini\">低音需要气息托着，音越高越容易\"挤\"——写低音时旋律要少往上冲</td>",
                "\n        <td><b>中低音区（换声点下）</b></td>\n        <td class=\"mini mono\">C4 – D♯4</td>\n        <td class=\"mini\">喉部半开</td>\n        <td class=\"mini\">厚实、贴着说话</td>\n        <td class=\"mini\">绝大多数华语流行歌的主音区——副歌之前的叙述段</td>\n        <td class=\"mini\">紧挨换声点，声音会突然变薄或发紧</td>",
                "\n        <td><b>中音区（换声点）</b></td>\n        <td class=\"mini mono\">E4 – G4</td>\n        <td class=\"mini\">头腔与胸腔混合</td>\n        <td class=\"mini\">最亮、最有穿透力</td>\n        <td class=\"mini\">副歌高潮、需要\"喊出来\"的那一句</td>\n        <td class=\"mini\">**换声点就在这里**（最常见的一档约 E4–G4，钢琴上中央 C 上方四五个键）。硬冲这个高度多数人会破音，绕开它就没问题</td>",
                "\n        <td><b>中高音区</b></td>\n        <td class=\"mini mono\">G♯4 – D5</td>\n        <td class=\"mini\">头腔共鸣为主</td>\n        <td class=\"mini\">轻、亮、飘</td>\n        <td class=\"mini\">情绪抬升后的副歌、bridge 的高音段</td>\n        <td class=\"mini\">连续唱会很累，而且字容易糊——长句别都放这儿</td>",
                "\n        <td><b>高音区（极限区）</b></td>\n        <td class=\"mini mono\">D♯5 – C6</td>\n        <td class=\"mini\">几乎全靠头腔</td>\n        <td class=\"mini\">有张力、也脆弱</td>\n        <td class=\"mini\">**用一次就够**——爆点、最后一句的长音</td>\n        <td class=\"mini\">这是效果不是常态。整首歌都在这里唱＝全程在喊，听众三分钟就累了</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>换声点（约 E4–G4）</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：这个高度上，喉部的闭合方式会从\"厚\"切换到\"薄\"，多数人没经过训练，一冲上去就挤嗓或破音。所以写旋律时，要么让它待在胸声区，要么干脆越过去落到头声区，**最难受的是刚好卡在这个高度上**。（这里取的是最常见的一档：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>男声感觉到的换声点更低</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（约 E3），</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>女声更高</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（约 A4）——同一首歌给不同声部唱，换声点的位置不一样。）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"chip on is-static\" aria-disabled=\"true\">落在低音区</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">落在中音区</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">落在中高音区</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>落在低音区</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（厚、暗，像贴着耳朵说）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"mini\">叙事歌的主歌常在这儿。字咬得最清楚，情绪往里收。</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>上面三个按钮是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>同一串音高关系</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（do-re-mi-sol-mi-re）落在三个不同的音区——\n      音程一个都没改，变的只是绝对高度。所以你听到的差别一定来自</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>音区</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，不是\"换了条旋律\"。\n      这就是本节的全部用法：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>写完旋律先问一句\"这句落在哪个区\"</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      顺带记住一件事：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>音域</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>是极限（偶尔够得着），</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>舒适区</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>是能连续唱很久还不累的那一段——\n      两者的差别，就是专业歌手和普通人的差别。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-key",
          "num": "12",
          "title": "移调与调号",
          "lead": "把一首歌整体抬高或压低，旋律一个音都没改，但情绪会变——唱不上去是实际问题，听起来\"更亮更开阔\"是审美问题。 \"调号\"就是记这件事的记号：升号降号越多，离 C 大调越远。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">把一首歌整体抬高或压低，旋律一个音都没改，但情绪会变——唱不上去是实际问题，听起来\"更亮更开阔\"是审美问题。\n    \"<b>调号</b>\"就是记这件事的记号：升号降号越多，离 C 大调越远。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"stretch\">\n      <div><h3 style=\"margin:0\">抬升或降低</h3><div class=\"mini\"><b>C 大调</b>（相对 C 移了 0 半音） <span class=\"pill\">无升降号</span></div></div>\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放这句旋律</span>\n    </div>\n    <span class=\"static-input\">0</span>\n    <div class=\"row\" style=\"justify-content:space-between\"><span class=\"mini\">低 6 个半音</span><span class=\"mini\">原位 C</span><span class=\"mini\">高 6 个半音</span></div>\n    <div style=\"margin-top:6px\"><svg viewBox=\"0 0 680 272\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"73.33333333333334\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">1</text><text x=\"140\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2</text><text x=\"206.66666666666669\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">3</text><text x=\"273.3333333333333\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><text x=\"340\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">5</text><text x=\"406.6666666666667\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">6</text><text x=\"473.3333333333333\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">7</text><text x=\"540\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">8</text><text x=\"606.6666666666667\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">9</text><line x1=\"40\" y1=\"230\" x2=\"640\" y2=\"230\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><rect data-note=\"60\" data-lit=\"mel0\" x=\"46.33333333333334\" y=\"197\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"73.33333333333334\" y=\"209\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"73.33333333333334\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">1</text><rect data-note=\"62\" data-lit=\"mel1\" x=\"113\" y=\"169\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"140\" y=\"181\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">D4</text><text x=\"140\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">2</text><rect data-note=\"64\" data-lit=\"mel2\" x=\"179.66666666666669\" y=\"141\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"206.66666666666669\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">E4</text><text x=\"206.66666666666669\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">3</text><rect data-note=\"65\" data-lit=\"mel3\" x=\"246.33333333333331\" y=\"127\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"273.3333333333333\" y=\"139\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">F4</text><text x=\"273.3333333333333\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">4</text><rect data-note=\"67\" data-lit=\"mel4\" x=\"313\" y=\"99\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"340\" y=\"111\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">G4</text><text x=\"340\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">5</text><rect data-note=\"65\" data-lit=\"mel5\" x=\"379.6666666666667\" y=\"127\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"406.6666666666667\" y=\"139\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">F4</text><text x=\"406.6666666666667\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">4</text><rect data-note=\"64\" data-lit=\"mel6\" x=\"446.3333333333333\" y=\"141\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"473.3333333333333\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">E4</text><text x=\"473.3333333333333\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">3</text><rect data-note=\"62\" data-lit=\"mel7\" x=\"513\" y=\"169\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"540\" y=\"181\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">D4</text><text x=\"540\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">2</text><rect data-note=\"60\" data-lit=\"mel8\" x=\"579.6666666666667\" y=\"197\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"606.6666666666667\" y=\"209\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"606.6666666666667\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">1</text></svg></div>\n    <div class=\"note\">横轴是<b>第几个音</b>，纵轴是<b>音高</b>——图里就是即将播放的 9 个音。拖动滑杆再听：\n      旋律的相对起伏一个都没变，只是整体搬了家，这就是移调。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>常用调的调号（点一下切过去）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">C 大调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">G 大调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">D 大调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">A 大调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">F 大调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">B♭ 大调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">E♭ 大调</span>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>调</th><th>升降号</th><th>几个</th><th>适合什么</th></tr>",
              "rows": [
                "<td class=\"mono\"><b>C</b></td><td class=\"mono\">—</td><td class=\"mono\">0</td><td class=\"mini\">最白、入门</td>",
                "<td class=\"mono\"><b>G</b></td><td class=\"mono\">F♯</td><td class=\"mono\">1</td><td class=\"mini\">民谣吉他默认</td>",
                "<td class=\"mono\"><b>D</b></td><td class=\"mono\">F♯ C♯</td><td class=\"mono\">2</td><td class=\"mini\">小提琴、吉他常用</td>",
                "<td class=\"mono\"><b>A</b></td><td class=\"mono\">F♯ C♯ G♯</td><td class=\"mono\">3</td><td class=\"mini\">古典、明亮</td>",
                "<td class=\"mono\"><b>F</b></td><td class=\"mono\">B♭</td><td class=\"mono\">1</td><td class=\"mini\">铜管、稍暗</td>",
                "<td class=\"mono\"><b>B♭</b></td><td class=\"mono\">B♭ E♭</td><td class=\"mono\">2</td><td class=\"mini\">爵士乐队常见</td>",
                "<td class=\"mono\"><b>E♭</b></td><td class=\"mono\">B♭ E♭ A♭</td><td class=\"mono\">3</td><td class=\"mini\">蓝调、爵士</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-emotion",
          "num": "13",
          "title": "音乐能表达什么：十三个维度",
          "lead": "前面所有参数，最终都是为这个服务的。音乐不只表达心情——它还能表达天气、冷热、时间、空间、 重量、材质、运动、事件、身体状态，甚至文化风格。因为音乐模拟的不是情绪，是物理量： 音高听起来像高低和大小，响度像重量和距离，时值像开阔还是逼仄。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">前面所有参数，最终都是为这个服务的。音乐不只表达心情——它还能表达天气、冷热、时间、空间、\n    重量、材质、运动、事件、身体状态，甚至文化风格。<b>因为音乐模拟的不是情绪，是物理量</b>：\n    音高听起来像高低和大小，响度像重量和距离，时值像开阔还是逼仄。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>为什么\"速度\"这件事，方块常在说谎</h3>\n    <p class=\"mini\" style=\"line-height:1.7\">耳朵判断快慢，靠的是<b>每秒敲出多少个音头</b>，不是方块上印的那个 BPM 数字。\n      同样是 92 BPM，一个织体一拍敲一下、另一个织体敲四下，听起来能差出好几倍。所以每张卡片上现在同时标了两个数：\n      <b>标称 BPM</b>（和弦周期有多快）和 <b>听感速度</b>（音头密度，个/秒）——后者才是耳朵真正在意的那个。</p>\n    <div class=\"note\">卡片的音头密度按这个公式算：<span class=\"mono\">密度 = 每和弦音头数 × BPM ÷（和弦周期拍数 × 60）</span>。\n      分母里的\"和弦周期\"就是那个织体一个和弦真正占几拍——普通织体是 2 拍，\n      而<b>长音织体要长得多</b>（铺底 6 拍、空五度 7 拍、钟鸣 3 拍），\n      因为一个音得拖满、还得留出空隙。分子分母都算对了，\n      这个数字才真的等于耳朵听到的快慢。自动化测试会拿每一张卡片的实测值跟它自报的数字对账，对不上就构建失败。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>第十三个维度：文化与风格——调式就是文化的载体</h3>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      前十二个维度回答\"这是什么感觉\"，这一个回答\"这是哪里的音乐\"。它由三层叠成：\n      <b>调式定地域</b>（五声=中国，都节=日本）、<b>偏音定流派</b>（秦腔的苦音）、<b>音色定腔调</b>（竹笛还是尺八）。</p>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      最能说明问题的一组对照是<b>秦腔的苦音与欢音</b>：苦音是燕乐七声（把本位 si 压成闰、用清角），\n      欢音是干净的徵调式——只差两个偏音，一个听起来是泣，一个听起来是喜。\n      <b>这不是\"像不像中国风\"的问题，而是物理上的差异</b>：五声族相邻音最小音程是全音（无摩擦，含蓄），\n      七声族与都节族有半音（有摩擦，有张力）。测试会拿这个数值对账。</p>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      日本那边也有自己的\"家规\"：律、都节、民谣、琉球其实只是<b>同一个滑杆的四个位置</b>，\n      音乐学家<b>小泉文夫</b>把它总结成了同一个公式。其中都节把中间音放得最低，\n      两个半音挨得最近——所以它最像\"日本\"。公式怎么来的，见<a href=\"#s-penta\">第 04 节</a>。</p>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>一个具体例子：《沧海一声笑》到底用了几个音？</h3>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      很多人知道《沧海一声笑》（黄霑词曲、顾嘉辉编曲，1990 年电影《笑傲江湖》主题曲）简单得出奇，\n      常见说法是\"<b>七个键就能弹</b>\"。实际查证下来，这个说法站不住：它用的是<b>纯五声音阶</b>，\n      而黄霑自己说过主旋律是「<b>宫商角徵羽反过来用</b>」——也就是 la–sol–mi–re–do 这一串下行，\n      <b>五个音</b>就够了。首句级数大致是 <span class=\"mono\">6 5 3 2 1 | 3 2 1 6 5 | …</span>，\n      通篇不出现 fa 与 si（清角、变宫），所以既没有导音的急切，也没有小二度摩擦。</p>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      至于它算宫调式还是羽调式，<b>学界有两种记法</b>。这里有个容易搞混的地方值得说清：\n      <b>宫调式与羽调式的音集其实不同</b>（宫是 do-re-mi-sol-la，羽是 la-si-do-mi-re），\n      所以\"同一串音既是宫又是羽\"字面上并不成立。真正的差别是——\n      <b>同一串物理音高，你把哪个音当\"家\"</b>：底下铺 do，落音恰是主音，听感明亮开阔；\n      底下换成 la，落音变成徵音，立刻暗下来、沉思起来。\n      学界归到\"羽调式色彩\"，说的正是后一种\"以 la 为支点\"的感觉。\n      下面两个按钮就是这两种框法，旋律一个音都没改：</p>\n\n    <div class=\"row\" style=\"margin-top:12px;flex-wrap:wrap\"><span class=\"chip on is-static\" aria-disabled=\"true\">重心在 do · 宫调式</span><span class=\"chip is-static\" aria-disabled=\"true\">重心在 la · 徵调式</span></div>\n    <div class=\"note\" style=\"margin-top:8px\"><b>宫调式（重心在 do）</b>　同一条 la–sol–mi–re–do，下面铺 do。落音是主音 do，听感明亮、正、开阔——这是「宫」的说法。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>它到底表达的是什么情绪？——不是一种，是一条弧线</h3>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      《沧海一声笑》最妙的地方在于：全词只用了一个字——<b>「笑」</b>，却写了五次。\n      而每一次\"笑\"的情绪都不一样，五次连起来是一条完整的弧线：</p>\n    <div style=\"margin:12px 0;font-size:13px;line-height:2.1\">\n      <div><b>① 沧海笑</b>，滔滔两岸潮　<span style=\"color:var(--muted)\">格局拉到最大。天地、沧海、浪潮。豪迈、开阔、没有边界。</span></div>\n      <div><b>② 苍天笑</b>，纷纷世上潮　<span style=\"color:var(--muted)\">看破世人的输赢执念。超脱、淡然——不是高兴，是\"想开了\"。</span></div>\n      <div><b>③ 江山笑</b>，烟雨遥　　　　<span style=\"color:var(--muted)\">大浪淘沙，名利皆是泡影。苍茫、沧桑，有宋词气象。</span></div>\n      <div><b>④ 清风笑</b>，竟惹寂寥　　　<span style=\"color:var(--muted)\">★ 全词最苍凉的一笔：前面都看开了，还是逃不过知音难觅的寂寥。</span></div>\n      <div><b>⑤ 苍生笑</b>，不再寂寥　　　<span style=\"color:var(--muted)\">若世人都释然，孤独便不复存在。历经沧桑仍保留一腔赤诚——豁达。</span></div>\n    </div>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      所以答案不是\"豪迈\"或\"怅惘\"这种单一情绪，而是：\n      <b>豪放的外壳里包着孤独的内核，最后一秒从苍凉翻成豁达。</b>\n      那个转折点就是第④句「<b>豪情还剩了一襟晚照</b>」——被誉为全词神句：\n      壮美还在，怅惘已经漫上来，因为年华向晚。</p>\n    <p class=\"mini\" style=\"line-height:1.75\">\n      这条弧线正好对应本节第 10 部分的<b>五张场景卡</b>（在「心情」维度里，标题带「·」的那几张）。\n      它们刻意用了五声族——因为这首歌本身就是纯五声写的：\n      「清风·寂寥」降到羽调式（忧郁）、压到最低音区、拉成十二秒一声的长音；\n      「苍生·豁达」回到宫调式（明亮）、音区回到中段、旋律开始上行。\n      <b>不是回到天真，是回到\"想清楚了还能笑\"。</b></p>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"row\" style=\"margin:16px 0 10px;flex-wrap:wrap\"><span class=\"chip on is-static\" aria-disabled=\"true\">全部</span><span class=\"chip is-static\" aria-disabled=\"true\">心情<span class=\"mini\"> 14</span></span><span class=\"chip is-static\" aria-disabled=\"true\">态度与性格<span class=\"mini\"> 6</span></span><span class=\"chip is-static\" aria-disabled=\"true\">天气<span class=\"mini\"> 7</span></span><span class=\"chip is-static\" aria-disabled=\"true\">温度<span class=\"mini\"> 5</span></span><span class=\"chip is-static\" aria-disabled=\"true\">时间<span class=\"mini\"> 5</span></span><span class=\"chip is-static\" aria-disabled=\"true\">光与色<span class=\"mini\"> 5</span></span><span class=\"chip is-static\" aria-disabled=\"true\">空间<span class=\"mini\"> 6</span></span><span class=\"chip is-static\" aria-disabled=\"true\">大小与重量<span class=\"mini\"> 5</span></span><span class=\"chip is-static\" aria-disabled=\"true\">材质与触感<span class=\"mini\"> 5</span></span><span class=\"chip is-static\" aria-disabled=\"true\">运动状态<span class=\"mini\"> 6</span></span><span class=\"chip is-static\" aria-disabled=\"true\">叙事与事件<span class=\"mini\"> 6</span></span><span class=\"chip is-static\" aria-disabled=\"true\">身体与生理<span class=\"mini\"> 6</span></span><span class=\"chip is-static\" aria-disabled=\"true\">文化与风格<span class=\"mini\"> 15</span></span></div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"mini\" style=\"margin-bottom:10px\">91 张卡片 · 13 个维度</div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>开心的</h4><p>明亮大调 + 八分驱动踩到底。像把窗帘全部拉开。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">112 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>温柔的</h4><p>慢速琶音往上爬，力度轻、音区收窄。像有人在旁边小声说话。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">76 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>忧伤的</h4><p>小调、慢、琶音从低往上爬。像翻旧照片。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">66 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>孤独的</h4><p>低音区、极慢、一个和弦拖满四拍。只有两个和弦反复。像深夜的楼道灯。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">56 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>紧张的</h4><p>降二级制造小二度碰撞、十六分密集、音区拉高。像身后的门开了。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 8.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">颤音</span>\n    <span class=\"tag\">132 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>梦幻的</h4><p>利底亚升四级 + 高音区十六分碎光，音量压到最轻——每一闪之间都隔着空，所以是飘，不是快。像在水底看天。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">微光</span>\n    <span class=\"tag\">62 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">微光噪</span>\n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>热血 / 昂扬</h4><p>混合利底亚 + 八分驱动踩到底 + 力度推满。越野车冲坡那一秒。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 5.0 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">150 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>悬疑的</h4><p>洛克里亚 + 低音区 + 短促碎音 + 几乎听不见的力度。密度刻意压到\"比热血慢\"。像镜头在推进。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">92 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>释然的</h4><p>小调琶音从低处慢慢爬，尾音落得极轻。雨停了。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">84 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>晴天</h4><p>升四级的高亮 + 高音区密集琶音。像阳光在地砖上跳。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.9 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">118 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>小雨</h4><p>雨声带通 + 稀疏小调长音。伞面上的滴答。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">62 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">雨噪</span>\n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>暴雨</h4><p>噪声全开 + 三十二分低音墙 + 降二级的压迫。分不清是雨还是耳鸣。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 18.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碾压</span>\n    <span class=\"tag\">138 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    <span class=\"tag\">暴雨噪</span>\n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>雪</h4><p>极轻的高音微光。雪落下的声音就是\"几乎没有声音\"。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.6 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">微光</span>\n    <span class=\"tag\">54 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">微光噪</span>\n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>大风</h4><p>狂风低通扫频 + 余音很长的钟状和弦。衣角被掀起来那两秒。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">钟鸣</span>\n    <span class=\"tag\">70 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">狂风噪</span>\n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>雾</h4><p>几乎无旋律，只留一层雾。天亮前三十分钟。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">50 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">雾噪</span>\n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>黄昏</h4><p>多利亚的暖暗 + 中速。一天里最柔软的光。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">74 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--coral)\"></span>冰冷 2°C</h4><p>纯五度 + 高八度，一个摩擦音程都没有 + 极慢 + 最高音区。像指尖碰铁栏杆。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">空五度</span>\n    <span class=\"tag\">52 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">微光噪</span>\n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--coral)\"></span>微凉 12°C</h4><p>多利亚的\"清爽的暗\"。风衣刚好的温度。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">72 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--coral)\"></span>温暖 24°C</h4><p>大调 + 琶音 + 微快。是\"什么都不想干也可以\"的温度。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">92 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--coral)\"></span>闷热 31°C</h4><p>低音区厚、带风噪、慢而黏。汗贴在后背的感觉。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">进行</span>\n    <span class=\"tag\">104 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    <span class=\"tag\">风噪</span>\n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--coral)\"></span>灼热 39°C</h4><p>小二度摩擦 + 高音区 + 电流般的嘶声。柏油路上扭曲的空气。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.9 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">146 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">电流噪</span>\n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--pink)\"></span>傲慢的</h4><p>大调 + 切分抢拍 + 音区往上顶。用的是\"我比你高\"，不是\"我比你快\"。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">104 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--pink)\"></span>谦卑的</h4><p>音区压在中低、力度轻、级数下行。听着比它实际速度还慢半拍。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">66 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--pink)\"></span>傲娇的</h4><p>快八分配别扭的进行——想往前冲又总停在半路。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">132 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--pink)\"></span>慵懒的</h4><p>软起音、长时值、级数绕着走。每个音都懒得抬起来。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">丝绸</span>\n    <span class=\"tag\">84 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--pink)\"></span>不耐烦的</h4><p>十六分密集但强弱不均——一直在催，一直在不等。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 9.3 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">颤音</span>\n    <span class=\"tag\">140 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--pink)\"></span>虔诚的</h4><p>两拍敲一下，余音拖很久。大调在这里不是明亮，是庄严。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">钟鸣</span>\n    <span class=\"tag\">60 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>黎明</h4><p>从低音区慢慢爬上去。升四级让天亮得不彻底。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">66 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">雾噪</span>\n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>正午</h4><p>大调最高音区 + 八分驱动。时间被压得最短。太阳在头顶。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">132 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>黄昏</h4><p>同款调式，速度放慢一档。就是这一档的区别。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">74 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>深夜</h4><p>一个低音拖满八拍。时间几乎不走。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">50 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>永恒 / 时间凝住</h4><p>比深夜还慢一截，慢到听不出拍子在哪。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">44 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>刺眼</h4><p>高音区 + 密集琶音 + 高频微光。眯着眼睛看白墙的那种亮。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.3 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">130 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">微光噪</span>\n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>昏暗</h4><p>低音区 + 一个和弦拖四拍 + 几乎不换。灯没全开。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">60 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>烛光</h4><p>两拍敲一下、余音拖长、带一层火的细碎噪声。烛火是会抖的。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.6 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">钟鸣</span>\n    <span class=\"tag\">58 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">火噪</span>\n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>月光</h4><p>高音区但音量极轻、时值很长。冷的光就该这么远。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">丝绸</span>\n    <span class=\"tag\">66 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--amber)\"></span>霓虹</h4><p>十六分密集 + 电流高频 + 不稳定的降七。闪得刺眼但不暖。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 8.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">颤音</span>\n    <span class=\"tag\">126 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">电流噪</span>\n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>空旷</h4><p>一个低音拖满八拍，中间什么都没有。声音之间留的空就是地。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">52 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>辽阔</h4><p>大调 + 四拍长音 + 大跨度音区。地平线很长。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">58 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>逼仄</h4><p>降二级 + 闷石音色 + 密集八分。墙在往里挤。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.9 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">粗粝</span>\n    <span class=\"tag\">128 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>拥挤</h4><p>密八分 + 人声嘈杂噪声 + 降二级反复。所有人都在你旁边说话。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">140 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">人声噪</span>\n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>幽深</h4><p>极慢 + 极低音 + 洛克里亚的不稳定。井底往上看的角度。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">56 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>遥远</h4><p>钟状长音 + 音量压到最低 + 一层雾。听不清是哪来的。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">钟鸣</span>\n    <span class=\"tag\">60 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">雾噪</span>\n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>巨大</h4><p>最低音区 + 八拍长音 + 力度拉满。慢，但压着你。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">54 BPM</span>\n    <span class=\"tag\">音区 低</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>渺小</h4><p>最高音区 + 十六分密而轻。密是\"碎\"，不是\"快\"——所以还是小。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 8.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">微光</span>\n    <span class=\"tag\">132 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>沉重</h4><p>低到胸腔 + 慢起音 + 几乎不换和弦。像自己在往下沉。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">48 BPM</span>\n    <span class=\"tag\">音区 低</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>轻盈</h4><p>高音区 + 软起音 + 力度轻。飘着落不下来。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.3 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">丝绸</span>\n    <span class=\"tag\">140 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--blue)\"></span>压迫</h4><p>低音区 + 洛克里亚 + 闷石音色 + 密集节奏。四面都在。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">粗粝</span>\n    <span class=\"tag\">120 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--gray)\"></span>金属</h4><p>2ms 起音 + 强十二度泛音 = 敲在钢板上。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">132 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">电流噪</span>\n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--gray)\"></span>木头</h4><p>9ms 起音 + 几乎没有高频泛音 = 敲在桌面上。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">进行</span>\n    <span class=\"tag\">84 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--gray)\"></span>玻璃</h4><p>2ms 起音 + 极亮低通 + 十六分。每一下都干净到有点危险。</p>\n    <div class=\"pills\"><span class=\"tag\">利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 6.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">微光</span>\n    <span class=\"tag\">100 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--gray)\"></span>丝绸</h4><p>180ms 慢起音。声音不是\"响起来\"的，是\"化开\"的。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.0 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">丝绸</span>\n    <span class=\"tag\">62 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--gray)\"></span>砂石</h4><p>闷到 900Hz 的低通 + 密集短音。脚踩在碎石上的粗粝。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 7.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">颤音</span>\n    <span class=\"tag\">112 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    <span class=\"tag\">电流噪</span>\n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>静止</h4><p>一个和弦八拍不变。连\"时间在流\"这件事都被撤掉了。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">48 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>漂流</h4><p>琶音从低往高再回来，水声垫底。没有落点。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">72 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">水噪</span>\n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>坠落</h4><p>级数一路下行 + 每个音再滑低一个八度。速度没变，但方向一直在掉。</p>\n    <div class=\"pills\"><span class=\"tag\">弗里几亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">112 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>旋转</h4><p>三连音 + 每圈回到同一个和弦。停不下来但也没前进。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">旋转</span>\n    <span class=\"tag\">96 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>奔跑</h4><p>八分踩到底 + 进行一直在推。跑步时哼的调就是这个密度。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 5.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">152 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>爆炸</h4><p>全场最高密度 + 低音墙 + 雷声。来不及听完就结束了。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 21.3 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碾压</span>\n    <span class=\"tag\">160 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">雷噪</span>\n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>追逐</h4><p>十六分不给你喘气 + 反复回到降二级。跑不掉。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 9.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">颤音</span>\n    <span class=\"tag\">146 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>战斗</h4><p>三十二分低音墙 + 机械噪声。金属对金属。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 20.0 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碾压</span>\n    <span class=\"tag\">150 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    <span class=\"tag\">机械噪</span>\n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>告别</h4><p>停在属和弦上不解决。话说一半就走了。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">62 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>诞生</h4><p>大调从最低处一级一级往上铺。终止式终于肯回家了。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">80 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>仪式</h4><p>重步 + 钟状长音。等距、无变化、不看你。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.6 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">进行</span>\n    <span class=\"tag\">96 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--green)\"></span>死亡</h4><p>一个音，十六拍。比深夜更慢，慢到节拍消失。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">40 BPM</span>\n    <span class=\"tag\">音区 低</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--red)\"></span>平静心跳</h4><p>64 BPM = 人类静息心率。音乐的速度就是身体的速度。</p>\n    <div class=\"pills\"><span class=\"tag\">大调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">进行</span>\n    <span class=\"tag\">64 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--red)\"></span>心跳加速</h4><p>140 BPM 逼近运动心率上限。八分跟着心跳走。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">140 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--red)\"></span>平静呼吸</h4><p>一个长音拖满 9 秒——正好是一个完整的呼吸周期。</p>\n    <div class=\"pills\"><span class=\"tag\">多利亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">44 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--red)\"></span>疲惫</h4><p>低于静息心率。每个音都拖到没力气。</p>\n    <div class=\"pills\"><span class=\"tag\">自然小调</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">52 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--red)\"></span>病痛</h4><p>密集 + 小二度持续摩擦 + 电流嘶声。找不到哪里疼但哪都疼。</p>\n    <div class=\"pills\"><span class=\"tag\">洛克里亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 14.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碾压</span>\n    <span class=\"tag\">108 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">电流噪</span>\n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--red)\"></span>高潮</h4><p>最高音区 + 十六分密集 + 力度压满。三条线同时到顶。</p>\n    <div class=\"pills\"><span class=\"tag\">混合利底亚</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 8.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">颤音</span>\n    <span class=\"tag\">128 BPM</span>\n    <span class=\"tag\">音区 很高</span>\n    <span class=\"tag\">微光噪</span>\n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>江南 · 烟雨</h4><p>宫调式（=大调五声）+ 竹笛 + 雨声。中低音区的琶音慢慢铺开，像雨丝落在水面上——《茉莉花》《彩云追月》就是这个底子。</p>\n    <div class=\"pills\"><span class=\"tag\">宫调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">72 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    <span class=\"tag\">雨噪</span>\n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>江南 · 丝竹</h4><p>徵调式（民歌里出现率最高）+ 古筝。比宫调低半个调位，听着更\"贴着地面\"——江南丝竹的底味。</p>\n    <div class=\"pills\"><span class=\"tag\">徵调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">66 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>北方 · 苍茫</h4><p>徵调 + 唢呐（用竹笛音色近似）+ 进行织体。北方民歌的\"宽\"来自音区压低、节奏方整，不是靠音量堆。</p>\n    <div class=\"pills\"><span class=\"tag\">徵调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">进行</span>\n    <span class=\"tag\">84 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>秦腔 · 苦音</h4><p>燕乐七声（清角+闰）——把本位 si 压成闰、用清角，就是秦腔的\"苦音\"。二胡拉出来，那种委屈感全靠这两个偏音撑着。</p>\n    <div class=\"pills\"><span class=\"tag\">燕乐七声</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.5 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">104 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>秦腔 · 欢音</h4><p>同一支秦腔，换成欢音（干净的徵调）就明亮欢快。苦乐之别只差两个偏音——这是国风里最直观的\"调式即性格\"。</p>\n    <div class=\"pills\"><span class=\"tag\">欢音</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 4.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">126 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>古琴 · 空山</h4><p>羽调式 + 古琴（衰减极慢，余韵拖长）+ 极慢速度。留白比音符多——古人说的\"大音希声\"就是这个比例。</p>\n    <div class=\"pills\"><span class=\"tag\">羽调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">44 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>清乐 · 丝竹</h4><p>清乐七声（清角+变宫）+ 竹笛 + 碎音。江南丝竹的\"清\"是相对的——加了两个偏音，比纯五声多一分亮度与热闹。</p>\n    <div class=\"pills\"><span class=\"tag\">清乐七声</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">碎音</span>\n    <span class=\"tag\">96 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>敦煌 · 盛世</h4><p>雅乐七声（变徵+变宫，最庄重的一组）+ 古筝 + 钟鸣织体。变徵那个 ♯fa 带着一丝紧绷的古代感——盛唐燕乐就是这个味道。</p>\n    <div class=\"pills\"><span class=\"tag\">雅乐七声</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.8 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">钟鸣</span>\n    <span class=\"tag\">68 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>樱花 · 都节</h4><p>都节音阶（1 2 ♭3 5 ♭6）+ 尺八。两个半音挨得最近，所以它听起来\"怪\"而幽——小泉文夫说这就是日本味的来源。《樱花》的骨架。</p>\n    <div class=\"pills\"><span class=\"tag\">都节音阶</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">58 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>幽玄 · 阴旋</h4><p>阴旋（1 ♭2 4 5 ♭7）+ 尺八 + 长音。低小二度贴着主音，气息声重——禅意、空灵、留白极多。</p>\n    <div class=\"pills\"><span class=\"tag\">阴音阶</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">46 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>京都 · 雅趣</h4><p>云井调子（都节把 ♭6 换成自然 6）+ 邦乐筝。只差半个音，但都节的幽深立刻变成清朗——筝曲里换个调子，情绪就整个翻转。</p>\n    <div class=\"pills\"><span class=\"tag\">云井调子</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">62 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>冲绳 · 琉球</h4><p>琉球音阶（中间音放最高，最明亮）+ 三味线。阳光、热烈、带着海风的快——和都节只差\"中间音放哪儿\"。</p>\n    <div class=\"pills\"><span class=\"tag\">琉球音阶</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 3.7 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">112 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>三味线 · 津轻</h4><p>民谣音阶（两个小三度中间音）+ 三味线快奏。津轻三味线被称为\"日本的爵士乐\"——极快、近乎打击，爪音的沙沙声是它的签名。</p>\n    <div class=\"pills\"><span class=\"tag\">民谣音阶</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 5.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">驱动</span>\n    <span class=\"tag\">152 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">中强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>太鼓 · 邦乐</h4><p>都节 + 太鼓 + 进行织体。太鼓瞬时冲击配低频下扫，是和风里最有\"身体感\"的一层——三味线和太鼓一起才是完整的邦乐。</p>\n    <div class=\"pills\"><span class=\"tag\">都节音阶</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">进行</span>\n    <span class=\"tag\">128 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">强</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--teal)\"></span>邦乐 · 渐慢</h4><p>律音阶（两个大二度中间音，无半音）+ 邦乐琵琶 + 丝绸织体。曲子的尾巴会越来越慢、越来越慢，直到停住——邦乐最动人的那一下。</p>\n    <div class=\"pills\"><span class=\"tag\">律音阶</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 1.3 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">丝绸</span>\n    <span class=\"tag\">76 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>沧海 · 开阔</h4><p>「沧海一声笑，滔滔两岸潮」——格局拉到最大。宫调式 + 竹笛 + 长音铺底，音区压到最低。八度下面那片空，就是海。</p>\n    <div class=\"pills\"><span class=\"tag\">宫调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">60 BPM</span>\n    <span class=\"tag\">音区 中</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>苍天 · 释然</h4><p>「浮沉随浪只记今朝」——看透世事无常。宫调式但速度很慢、力度很轻：不是高兴，是\"想开了\"。古筝的余韵拖在后面，像话说完之后的沉默。</p>\n    <div class=\"pills\"><span class=\"tag\">宫调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.2 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">铺底</span>\n    <span class=\"tag\">68 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>清风 · 寂寥</h4><p>「清风笑，竟惹寂寥」——全词最苍凉的一笔。前面都看开了，这里还是逃不过知音稀少。羽调式 + 古琴 + 十二秒一声长音，余音拖在后面。豪情褪尽，只剩空山。</p>\n    <div class=\"pills\"><span class=\"tag\">羽调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.1 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">长音</span>\n    <span class=\"tag\">30 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">极轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>晚照 · 怅惘</h4><p>「豪情还剩了一襟晚照」——被誉为全词神句。壮美之中带着淡淡怅惘：音区比寂寥那一首抬高半个八度，但力度压得更轻、旋律更密——听得见美，也听得见美正在逝去。用的是低音区最暗的那种音色：不是辉煌，是回光。</p>\n    <div class=\"pills\"><span class=\"tag\">羽调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 0.9 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">丝绸</span>\n    <span class=\"tag\">52 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"scene\"><h4><span class=\"dot\" style=\"background:var(--purple)\"></span>苍生 · 豁达</h4><p>「豪情仍在痴痴笑笑」——最终升华。历经沧桑仍保留一腔赤诚。回到宫调式、音区回到中段、旋律开始上行：不是回到天真，是回到\"想清楚了还能笑\"。</p>\n    <div class=\"pills\"><span class=\"tag\">宫调式</span>\n    <span class=\"tag\" title=\"每秒敲出多少个音头——这才是耳朵判断快慢的依据\">听感 2.4 音头/秒</span>\n    <span class=\"tag\" title=\"和弦周期内的音头位置决定了密度\">琶音</span>\n    <span class=\"tag\">72 BPM</span>\n    <span class=\"tag\">音区 高</span>\n    \n    <span class=\"tag\">轻</span></div></div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<p>十三个维度分别靠什么承载</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:15%\">维度</th><th style=\"width:22%\">它在问什么</th><th>靠什么承载</th><th style=\"width:6%\">卡片</th></tr>",
              "rows": [
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--purple)\"></span> <b>心情</b></td>\n    <td class=\"mini\">我现在的感受是什么？</td>\n    <td class=\"mini\">调式给底色 · 音头密度给唤醒度 · 音区给姿态 · 协和度给稳定性</td>\n    <td class=\"mono\">14</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--pink)\"></span> <b>态度与性格</b></td>\n    <td class=\"mini\">这个声音是什么性格的人？</td>\n    <td class=\"mini\">装饰音密度定\"端着还是随意\" · 切分定\"皮还是乖\" · 音域跨度定张开还是收拢</td>\n    <td class=\"mono\">6</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--teal)\"></span> <b>天气</b></td>\n    <td class=\"mini\">外面是什么天气？</td>\n    <td class=\"mini\">噪声层是主角 · 噪声与旋律的音量比决定它是背景还是前景</td>\n    <td class=\"mono\">7</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--coral)\"></span> <b>温度</b></td>\n    <td class=\"mini\">现在多少度？</td>\n    <td class=\"mini\">协和度是主轴（冷=纯五，热=小二度摩擦）· 低通截止定通透还是黏</td>\n    <td class=\"mono\">5</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--amber)\"></span> <b>时间</b></td>\n    <td class=\"mini\">这是几点？时间在怎么流？</td>\n    <td class=\"mini\">速度=流速 · 音区=时间的高度 · 音头密度=心跳感</td>\n    <td class=\"mono\">5</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--amber)\"></span> <b>光与色</b></td>\n    <td class=\"mini\">这里亮不亮？什么颜色？</td>\n    <td class=\"mini\">泛音数量=亮度 · 低通截止=通透度 · 高频噪声=刺眼程度</td>\n    <td class=\"mono\">5</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--blue)\"></span> <b>空间</b></td>\n    <td class=\"mini\">这地方有多空旷？离我多远？</td>\n    <td class=\"mini\">时值长度=空间大小（最可靠的一条）· 织体密度=远近 · 长音=纵深</td>\n    <td class=\"mono\">6</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--blue)\"></span> <b>大小与重量</b></td>\n    <td class=\"mini\">这声音有多重？有多大？</td>\n    <td class=\"mini\">音区主导（低音=重/大，高音=轻/小）· 力度加固 · 起音时间决定有无撞击质量</td>\n    <td class=\"mono\">5</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--gray)\"></span> <b>材质与触感</b></td>\n    <td class=\"mini\">我碰到的是什么？</td>\n    <td class=\"mini\">包络形状=材质（6ms 脆响=玻璃/金属，180ms 慢起=丝绸）· 噪声颗粒度=粗糙度</td>\n    <td class=\"mono\">5</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--green)\"></span> <b>运动状态</b></td>\n    <td class=\"mini\">它在往哪动？动得多快？</td>\n    <td class=\"mini\">速度曲线=加速度 · 音高走向=方向 · 节拍规则性=是否打滑</td>\n    <td class=\"mono\">6</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--green)\"></span> <b>叙事与事件</b></td>\n    <td class=\"mini\">正在发生什么事？</td>\n    <td class=\"mini\">和声张力—释放=戏剧结构 · 力度包络=事件强度 · 密度对比=场面调度</td>\n    <td class=\"mono\">6</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--red)\"></span> <b>身体与生理</b></td>\n    <td class=\"mini\">我的身体怎么了？</td>\n    <td class=\"mini\">节拍可直接对齐生理值（心跳 60–100，呼吸 12–20）· 低频脉冲=体腔共振</td>\n    <td class=\"mono\">6</td>",
                "\n    <td class=\"mini\"><span class=\"dot\" style=\"background:var(--teal)\"></span> <b>文化与风格</b></td>\n    <td class=\"mini\">这是哪里的音乐？</td>\n    <td class=\"mini\">调式定地域（五声=中国，都节=日本）· 偏音定流派（苦音=秦腔）· 音色定乐器与腔调</td>\n    <td class=\"mono\">15</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>拆解的结论：一个维度通常由 3–5 个参数联合承载，任何一个单独拧到底都会失真。\n      比如「闷热」不是\"快\"，是\"慢而黏\"——低音区 + 偏属和弦 + 带风噪 + 中等密度，四件事一起才是闷热。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>写东西时的通用配方</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>你想要的</th><th>调式</th><th>速度</th><th>音区</th><th>织体</th><th>力度</th></tr>",
              "rows": [
                "<td class=\"mini\">阳光 / 欢快</td><td class=\"mini\">大调 或 利底亚</td><td class=\"mini\">快板</td><td class=\"mini\">中高</td><td class=\"mini\">琶音 / 碎音</td><td class=\"mini\">中强</td>",
                "<td class=\"mini\">温柔 / 睡前</td><td class=\"mini\">大调</td><td class=\"mini\">行板</td><td class=\"mini\">中</td><td class=\"mini\">琶音</td><td class=\"mini\">轻</td>",
                "<td class=\"mini\">忧伤 / 回忆</td><td class=\"mini\">小调、多利亚</td><td class=\"mini\">柔板</td><td class=\"mini\">中低</td><td class=\"mini\">琶音</td><td class=\"mini\">轻</td>",
                "<td class=\"mini\">孤独 / 深夜</td><td class=\"mini\">弗里几亚、小调</td><td class=\"mini\">广板</td><td class=\"mini\">低</td><td class=\"mini\">块状（极简）</td><td class=\"mini\">极轻</td>",
                "<td class=\"mini\">紧张 / 危险</td><td class=\"mini\">弗里几亚、洛克里亚</td><td class=\"mini\">急板</td><td class=\"mini\">高</td><td class=\"mini\">碎音、小二度</td><td class=\"mini\">强</td>",
                "<td class=\"mini\">烂漫 / 梦</td><td class=\"mini\">利底亚</td><td class=\"mini\">行板</td><td class=\"mini\">高</td><td class=\"mini\">微光琶音</td><td class=\"mini\">极轻</td>",
                "<td class=\"mini\">史诗 / 燃</td><td class=\"mini\">混合利底亚、大调</td><td class=\"mini\">快板</td><td class=\"mini\">全音域</td><td class=\"mini\">块状</td><td class=\"mini\">强</td>",
                "<td class=\"mini\">东方 / 古典</td><td class=\"mini\">五声（羽调、宫调）</td><td class=\"mini\">行板</td><td class=\"mini\">中</td><td class=\"mini\">散板琶音</td><td class=\"mini\">中</td>",
                "<td class=\"mini\">雨 / 雪 / 雾</td><td class=\"mini\">小调、五声</td><td class=\"mini\">柔板、广板</td><td class=\"mini\">中</td><td class=\"mini\">长音、雨噪</td><td class=\"mini\">极轻</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>音区：低＝胸口发闷，中＝说话，高＝飘。织体：块状和弦＝宣誓，琶音＝流水，碎音＝心动。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-ensemble",
          "num": "14",
          "title": "配器：谁唱主、谁铺底",
          "lead": "上一节把\"一个声音\"拆成十三个维度（明暗、空间、材质……）。这一节把几个声音放在一起。 配器不是\"再加一件乐器\"，是分工：任何一件乐器在编曲里只占三格——音区、密度、起音。 三格里撞了两格，两件乐器就开始打架，这就是\"配器冲突\"的真身。最后三块留给整张专辑： 曲序是一条能听见的曲线，叙事专辑还得让第 8 首把第 1 首重新唱一次， 而动机本身怎么造——只会变形的人，写到第三首就没招了。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">上一节把\"一个声音\"拆成十三个维度（明暗、空间、材质……）。这一节把<b>几个声音放在一起</b>。\n    配器不是\"再加一件乐器\"，是<b>分工</b>：任何一件乐器在编曲里只占三格——<b>音区、密度、起音</b>。\n    三格里撞了两格，两件乐器就开始打架，这就是\"配器冲突\"的真身。最后三块留给整张专辑：\n    <b>曲序是一条能听见的曲线</b>，叙事专辑还得让<b>第 8 首把第 1 首重新唱一次</b>，\n    而<b>动机本身怎么造</b>——只会变形的人，写到第三首就没招了。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>① 三格定位：任何乐器都在其中一格</h3>\n    <p class=\"mini\" style=\"margin-bottom:12px\">问\"这里该加什么乐器\"之前，先问\"这里缺哪一格\"。缺低音就补低音，\n      缺亮就补亮——<b>不是缺\"更好听的乐器\"</b>。</p>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--purple)\">格一 · 音区</div>\n        <div style=\"font-weight:600;margin:4px 0\">它在多高</div>\n        <div class=\"mini\">低音垫底（听得见但听不清是什么乐器）、中音说话（人声和主乐都抢这里）、\n          高音发亮（一加就\"通\"）。<b>两个乐器抢同一个音区，就一定要有一个让。</b></div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--teal)\">格二 · 密度</div>\n        <div style=\"font-weight:600;margin:4px 0\">它多忙</div>\n        <div class=\"mini\">同一时刻只能有<b>一个东西在动</b>。主乐密、副乐就得疏；\n          副乐在跑琶音，主乐就该唱长音。<b>两件乐器都很忙，等于谁都没在说。</b></div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--amber)\">格三 · 起音</div>\n        <div style=\"font-weight:600;margin:4px 0\">它多快出来</div>\n        <div class=\"mini\">2 毫秒是\"敲\"，200 毫秒是\"吹\"。起音快的排在拍点上，\n          起音慢的就别塞进密集节奏里——<b>慢起音＋十六分音符＝一团糊</b>。</div>\n      </div>\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>② 听三遍：同一条旋律，换三次主乐</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>下面三种编制，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>旋律一个音都没改</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（都是同一条 8 拍），\n      只有\"谁来唱\"和\"其余两层怎么让\"不同。听的时候盯住一个问题：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>哪一层在你的耳朵前面</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"chip on is-static\" aria-disabled=\"true\">钢琴 + 低音</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">竹笛 + 古筝 + 二胡</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">钟琴 + 古筝 + 铺底</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"lyr-row\">\n      <div class=\"lyr-lab\">旋律 · 8 拍</div>\n      <div class=\"lyr-tl\" style=\"--beats:8\"><div class=\"lyr-b str\" style=\"left:0%;width:12.5%\">C5</div><div class=\"lyr-b str\" style=\"left:12.5%;width:6.25%\">D♯5</div><div class=\"lyr-b str\" style=\"left:18.75%;width:6.25%\">G5</div><div class=\"lyr-b str\" style=\"left:25%;width:12.5%\">G♯5</div><div class=\"lyr-b str\" style=\"left:37.5%;width:12.5%\">C6</div><div class=\"lyr-b str\" style=\"left:50%;width:12.5%\">A♯5</div><div class=\"lyr-b str\" style=\"left:62.5%;width:6.25%\">G5</div><div class=\"lyr-b str\" style=\"left:68.75%;width:6.25%\">D♯5</div><div class=\"lyr-b str\" style=\"left:75%;width:12.5%\">D6</div><div class=\"lyr-b str\" style=\"left:87.5%;width:12.5%\">A♯5</div></div></div>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">角色</th><th style=\"width:22%\">乐器</th><th style=\"width:18%\">音区</th><th style=\"width:20%\">密度</th><th>起音</th></tr>",
              "rows": [
                "\n      <td><b>主乐</b></td>\n      <td>钢琴 <span class=\"pill mono\">piano</span></td>\n      <td class=\"mini mono\">C5 起</td>\n      <td class=\"mini mono\">1.8 音头/秒</td>\n      <td class=\"mini mono\">12 ms</td>",
                "\n      <td><b>和声</b></td>\n      <td>钢琴 <span class=\"pill mono\">piano</span></td>\n      <td class=\"mini mono\">C4 起</td>\n      <td class=\"mini mono\">1.4 音头/秒</td>\n      <td class=\"mini mono\">12 ms</td>",
                "\n      <td><b>铺底</b></td>\n      <td>低音 <span class=\"pill mono\">bass</span></td>\n      <td class=\"mini mono\">C2 起</td>\n      <td class=\"mini mono\">0.7 音头/秒</td>\n      <td class=\"mini mono\">20 ms</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>钢琴一个人包办</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（钢琴 + 低音）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"mini\">主乐和副乐是同一件乐器：音色一样，只能靠音区区分（右手旋律、左手和声）。它最省，也最容易糊——两条线同一个音色，听众只能靠\"谁在动\"去猜谁在说。</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播这一版</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>盯住\"密度\"那一列：主乐永远是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>1.8 音头/秒</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（十个旋律音摊在 8 拍里，三版都一样），\n      副乐依次是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>1.4 / 1.4 / 0.7</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>没有一版让副乐忙过主乐</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。三版各演示一件事：\n      A 版主乐与副乐</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>同音色</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，只能靠音区区分，所以最容易糊；B 版</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>只换音色不换密度</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，\n      唯一的变量就是乐器；C 版</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>换音区、并把中频让出来</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>主乐不动，副乐让位</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——这就是配器的全部动作。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>③ 再往上一步：整张专辑就是一条能量曲线</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">一首歌好不好听是词曲的事，<b>一张专辑好不好听是排序的事</b>。\n      八首歌、同样的内容，只换顺序，听感完全不同。下面是同一批歌的两种排法：\n      点的高度是听感密度（音头/秒），点下面是调。</p>\n    <div><svg viewBox=\"0 0 680 316\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"40\" y=\"26\" font-size=\"11\" font-weight=\"600\" fill=\"#888780\">按写出来的顺序</text><rect x=\"40\" y=\"34\" width=\"600\" height=\"76\" rx=\"8\" fill=\"#F1EFE8\" stroke=\"#E5E2D9\" stroke-width=\"1\"></rect><polyline fill=\"none\" stroke=\"#888780\" stroke-width=\"1.6\" points=\"77.5,90.36 152.5,66.80000000000001 227.5,51.919999999999995 302.5,76.72 377.5,59.36 452.5,84.16 527.5,46.96000000000001 602.5,87.88\"></polyline><circle cx=\"77.5\" cy=\"90.36\" r=\"4\" fill=\"#888780\"></circle><text x=\"77.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">Am</text><text x=\"77.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">1.1</text><circle cx=\"152.5\" cy=\"66.80000000000001\" r=\"4\" fill=\"#D85A30\"></circle><text x=\"152.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#D85A30\">Am</text><text x=\"152.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">3</text><circle cx=\"227.5\" cy=\"51.919999999999995\" r=\"4\" fill=\"#888780\"></circle><text x=\"227.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">Em</text><text x=\"227.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">4.2</text><circle cx=\"302.5\" cy=\"76.72\" r=\"4\" fill=\"#888780\"></circle><text x=\"302.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"302.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">2.2</text><circle cx=\"377.5\" cy=\"59.36\" r=\"4\" fill=\"#D85A30\"></circle><text x=\"377.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#D85A30\">C</text><text x=\"377.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">3.6</text><circle cx=\"452.5\" cy=\"84.16\" r=\"4\" fill=\"#888780\"></circle><text x=\"452.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"452.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">1.6</text><circle cx=\"527.5\" cy=\"46.96000000000001\" r=\"4\" fill=\"#888780\"></circle><text x=\"527.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">Am</text><text x=\"527.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">4.6</text><circle cx=\"602.5\" cy=\"87.88\" r=\"4\" fill=\"#D85A30\"></circle><text x=\"602.5\" y=\"122\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#D85A30\">Am</text><text x=\"602.5\" y=\"135\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">1.3</text><text x=\"40\" y=\"168\" font-size=\"11\" font-weight=\"600\" fill=\"#534AB7\">按能量曲线重排</text><rect x=\"40\" y=\"176\" width=\"600\" height=\"76\" rx=\"8\" fill=\"#EEEDFE\" stroke=\"#E5E2D9\" stroke-width=\"1\"></rect><polyline fill=\"none\" stroke=\"#534AB7\" stroke-width=\"1.6\" points=\"77.5,232.35999999999999 152.5,208.8 227.5,218.72 302.5,193.92 377.5,226.16 452.5,201.36 527.5,188.96 602.5,229.88\"></polyline><circle cx=\"77.5\" cy=\"232.35999999999999\" r=\"4\" fill=\"#534AB7\"></circle><text x=\"77.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">Am</text><text x=\"77.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">1.1</text><circle cx=\"152.5\" cy=\"208.8\" r=\"4\" fill=\"#D85A30\"></circle><text x=\"152.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#D85A30\">Am</text><text x=\"152.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">3</text><circle cx=\"227.5\" cy=\"218.72\" r=\"4\" fill=\"#534AB7\"></circle><text x=\"227.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"227.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">2.2</text><circle cx=\"302.5\" cy=\"193.92\" r=\"4\" fill=\"#534AB7\"></circle><text x=\"302.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">Em</text><text x=\"302.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">4.2</text><circle cx=\"377.5\" cy=\"226.16\" r=\"4\" fill=\"#534AB7\"></circle><text x=\"377.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"377.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">1.6</text><circle cx=\"452.5\" cy=\"201.36\" r=\"4\" fill=\"#534AB7\"></circle><text x=\"452.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"452.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">3.6</text><circle cx=\"527.5\" cy=\"188.96\" r=\"4\" fill=\"#534AB7\"></circle><text x=\"527.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#6F6C62\">Am</text><text x=\"527.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">4.6</text><circle cx=\"602.5\" cy=\"229.88\" r=\"4\" fill=\"#D85A30\"></circle><text x=\"602.5\" y=\"264\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"#D85A30\">Am</text><text x=\"602.5\" y=\"277\" font-size=\"9\" text-anchor=\"middle\" fill=\"#A8A59B\">1.3</text><text x=\"40\" y=\"300\" font-size=\"10\" fill=\"#6F6C62\">纵轴＝听感密度（音头/秒）· 珊瑚红的点＝与上一首同调（连续同调最容易疲）</text></svg></div>\n    <div class=\"mini\" style=\"margin:8px 0 10px\">同样的八首，只换了顺序：原序第 2、3 首都是高能量，第 4、5 首都是 C 调——连着听两首就疲。重排把它们隔开，曲线起了两座山（4.2 与 4.6），收尾回到最低的那一格。</div>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--purple)\">判据一 · 要有起伏</div>\n        <div class=\"mini\" style=\"margin-top:4px\">一路往上＝听一半就累，一路平＝听不出哪首是主打。\n          <b>两起两落最稳</b>：第一座小山定调性，第二座大山放最好的那首。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--coral)\">判据二 · 相邻别同调</div>\n        <div class=\"mini\" style=\"margin-top:4px\">连着两首同一个调，第二首会被听成第一首的\"重播\"。\n          <b>同调的隔开两首以上</b>，这是排序里最便宜也最有效的一刀。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--teal)\">判据三 · 收尾要落</div>\n        <div class=\"mini\" style=\"margin-top:4px\">最后一句决定\"听完记得什么\"。<b>落到最低那一格</b>（慢、疏、暗），\n          人才会有\"完了\"的感觉；用最高能量收尾，等于没有结尾。</div>\n      </div>\n    </div>\n    <div class=\"note\">专辑的另一半——<b>辙口怎么分布、题材怎么分配、标题怎么排</b>——属于文字，不看耳朵，\n      在<a href=\"lyric.html#s-album\">作词课第 14 节</a>。两页合起来才是一张完整的专辑：\n      这一页管\"听起来怎么起落\"，那一页管\"读起来怎么起落\"。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>④ 最后一条线：第 8 首必须让第 1 首重新响一次</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>③ 管的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>横向</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——首与首之间的能量曲线。叙事专辑还多一条</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>纵向</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>的线：\n      听众要觉得\"合上了\"，靠的不是词里写一句\"我又回到这里\"，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>同一段音乐真的又响了一次</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      手段只有三个把手，而这三个都不是文字能做到的。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<svg viewBox=\"0 0 680 200\" width=\"100%\" class=\"ladder\" role=\"img\"><line x1=\"70\" y1=\"30\" x2=\"70\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"105\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">1</text><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"175\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">2</text><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"245\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">3</text><line x1=\"280\" y1=\"30\" x2=\"280\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"315\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">4</text><line x1=\"350\" y1=\"30\" x2=\"350\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"385\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">5</text><line x1=\"420\" y1=\"30\" x2=\"420\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"455\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">6</text><line x1=\"490\" y1=\"30\" x2=\"490\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"525\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">7</text><line x1=\"560\" y1=\"30\" x2=\"560\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"595\" y=\"166\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">8</text><line x1=\"630\" y1=\"30\" x2=\"630\" y2=\"150\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"40\" y=\"166\" font-size=\"11\" fill=\"#A8A59B\">拍</text><line x1=\"70\" y1=\"140\" x2=\"630\" y2=\"140\" stroke=\"#DDD9CD\" stroke-width=\"1\"></line><polyline fill=\"none\" stroke=\"#AFA9EC\" stroke-width=\"3\" points=\"70,140 140,124 210,116 280,84\"></polyline><polyline fill=\"none\" stroke=\"#534AB7\" stroke-width=\"3\" points=\"70,140 210,124 350,116 490,84\"></polyline><circle cx=\"70\" cy=\"140\" r=\"4.5\" fill=\"#AFA9EC\"></circle><circle cx=\"140\" cy=\"124\" r=\"4.5\" fill=\"#AFA9EC\"></circle><circle cx=\"210\" cy=\"116\" r=\"4.5\" fill=\"#AFA9EC\"></circle><circle cx=\"280\" cy=\"84\" r=\"4.5\" fill=\"#AFA9EC\"></circle><circle cx=\"70\" cy=\"140\" r=\"4.5\" fill=\"#534AB7\"></circle><circle cx=\"210\" cy=\"124\" r=\"4.5\" fill=\"#534AB7\"></circle><circle cx=\"350\" cy=\"116\" r=\"4.5\" fill=\"#534AB7\"></circle><circle cx=\"490\" cy=\"84\" r=\"4.5\" fill=\"#534AB7\"></circle><rect x=\"70\" y=\"186\" width=\"26\" height=\"3\" rx=\"1.5\" fill=\"#AFA9EC\"></rect><text x=\"104\" y=\"192\" font-size=\"11\" fill=\"#6F6C62\">动机原形：4 拍走完，只有一层长垫</text><rect x=\"330\" y=\"186\" width=\"26\" height=\"3\" rx=\"1.5\" fill=\"#534AB7\"></rect><text x=\"364\" y=\"192\" font-size=\"11\" fill=\"#6F6C62\">第 8 首：同一个轮廓，8 拍才走完</text></svg>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip on is-static\" aria-disabled=\"true\">原形：4 拍走完</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">回来：8 拍走完</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>第 1 首 · 动机原形</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（原形：4 拍走完，1 层）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"mini\">四个音，一步一级往上爬，走完四拍就停在五度上——话没说完。配器只有一条旋律加一层长垫，世界的规模还很小。</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 听这一版</span>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:15%\">把手</th><th style=\"width:27%\">怎么动</th><th style=\"width:25%\">听出来的意思</th><th>做错了会怎样</th></tr>",
              "rows": [
                "\n      <td><b>动机变形</b></td>\n      <td class=\"mini\">轮廓不动，只改<b>时值</b>、<b>音区</b>或<b>配器</b></td>\n      <td class=\"mini\">\"又是它\"——不需要任何提示，听众自己认出来</td>\n      <td class=\"mini\" style=\"color:var(--coral)\">轮廓跟着改了 → 那是新歌，不是呼应。改轮廓是最常见的假呼应</td>",
                "\n      <td><b>调性闭环</b></td>\n      <td class=\"mini\">末曲回到首曲的调；或者，故意换一个远关系调</td>\n      <td class=\"mini\">\"回去了\" / \"回不去\"——一个字都不用写</td>\n      <td class=\"mini\" style=\"color:var(--coral)\">一直停在同一个调里 → 从头到尾一个世界，等于没有旅程</td>",
                "\n      <td><b>配器收放</b></td>\n      <td class=\"mini\">层数从 1 走到 5（或者反过来）</td>\n      <td class=\"mini\">世界的规模变了：独处 → 有人 → 一群人 → 只剩自己</td>\n      <td class=\"mini\" style=\"color:var(--coral)\">全程同一个厚度 → 十首歌听起来像同一首的十个版本</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>上面两条线</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>纵向完全重合</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：四个音一个都没改（根 → 全音 → 小三度 → 五度），\n      只把时值全部加倍、配器从一层加到四层。听完再问自己一句：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>这一段如果换成文字说，还成立吗？</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>不成立——\"回去了\"从来不是一句话，是一个形状又出现了一次。\n      这正是叙事专辑必须两页合写的原因：词决定讲什么，乐决定它</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>在第几分钟真的响起来</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>⑤ 再往前一步：动机本身怎么生成</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>④ 讲的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>变形</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——轮廓一个音都不改，只改时值与配器。\n      但只会变形的人，写到第三首就没招了：同一个形状换四种速度，还是那一句。\n      这一节讲另一半：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>动机本身从哪儿来</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。母动机是四个音——根、全音、小三度、五度，\n      一步一级往上爬。下面五种手法，各从这个母动机派生出一个新的：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"chip on is-static\" aria-disabled=\"true\">节奏化</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">移位</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">逆行</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">移调</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"chip is-static\" aria-disabled=\"true\">增减音</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<svg viewBox=\"0 0 680 210\" width=\"100%\" class=\"ladder\" role=\"img\"><line x1=\"70\" y1=\"34\" x2=\"70\" y2=\"160\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"70\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">0</text><line x1=\"132\" y1=\"34\" x2=\"132\" y2=\"160\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"132\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">1</text><line x1=\"194\" y1=\"34\" x2=\"194\" y2=\"160\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"194\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">2</text><line x1=\"256\" y1=\"34\" x2=\"256\" y2=\"160\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"256\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">3</text><line x1=\"318\" y1=\"34\" x2=\"318\" y2=\"160\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"318\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">4</text><line x1=\"380\" y1=\"34\" x2=\"380\" y2=\"160\" stroke=\"#EAE7DC\" stroke-width=\"1\"></line><text x=\"380\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"#A8A59B\">5</text><text x=\"40\" y=\"176\" font-size=\"11\" fill=\"#A8A59B\">拍</text><line x1=\"70\" y1=\"150\" x2=\"380\" y2=\"150\" stroke=\"#F0EDE4\" stroke-width=\"1\"></line><text x=\"60\" y=\"154\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#A8A59B\">0</text><line x1=\"70\" y1=\"126\" x2=\"380\" y2=\"126\" stroke=\"#F0EDE4\" stroke-width=\"1\"></line><text x=\"60\" y=\"130\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#A8A59B\">3</text><line x1=\"70\" y1=\"102\" x2=\"380\" y2=\"102\" stroke=\"#F0EDE4\" stroke-width=\"1\"></line><text x=\"60\" y=\"106\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#A8A59B\">6</text><line x1=\"70\" y1=\"78\" x2=\"380\" y2=\"78\" stroke=\"#F0EDE4\" stroke-width=\"1\"></line><text x=\"60\" y=\"82\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#A8A59B\">9</text><line x1=\"70\" y1=\"54\" x2=\"380\" y2=\"54\" stroke=\"#F0EDE4\" stroke-width=\"1\"></line><text x=\"60\" y=\"58\" font-size=\"9.5\" text-anchor=\"end\" fill=\"#A8A59B\">12</text><text x=\"36\" y=\"34\" font-size=\"9.5\" fill=\"#A8A59B\">半音</text><polyline fill=\"none\" stroke=\"#CFCABE\" stroke-width=\"2\" stroke-dasharray=\"4 3\" points=\"70,150 132,134 194,126 256,94\"></polyline><circle cx=\"70\" cy=\"150\" r=\"4\" fill=\"#fff\" stroke=\"#CFCABE\" stroke-width=\"2\"></circle><circle cx=\"132\" cy=\"134\" r=\"4\" fill=\"#fff\" stroke=\"#CFCABE\" stroke-width=\"2\"></circle><circle cx=\"194\" cy=\"126\" r=\"4\" fill=\"#fff\" stroke=\"#CFCABE\" stroke-width=\"2\"></circle><circle cx=\"256\" cy=\"94\" r=\"4\" fill=\"#fff\" stroke=\"#CFCABE\" stroke-width=\"2\"></circle><polyline fill=\"none\" stroke=\"#D85A30\" stroke-width=\"3\" points=\"70,150 101,134 132,126 256,94\"></polyline><circle cx=\"70\" cy=\"150\" r=\"4.5\" fill=\"#D85A30\"></circle><circle cx=\"101\" cy=\"134\" r=\"4.5\" fill=\"#D85A30\"></circle><circle cx=\"132\" cy=\"126\" r=\"4.5\" fill=\"#D85A30\"></circle><circle cx=\"256\" cy=\"94\" r=\"4.5\" fill=\"#D85A30\"></circle><rect x=\"70\" y=\"192\" width=\"24\" height=\"3\" rx=\"1.5\" fill=\"#CFCABE\"></rect><text x=\"102\" y=\"197\" font-size=\"11\" fill=\"#6F6C62\">母动机</text><rect x=\"180\" y=\"192\" width=\"24\" height=\"3\" rx=\"1.5\" fill=\"#D85A30\"></rect><text x=\"212\" y=\"197\" font-size=\"11\" fill=\"#6F6C62\">节奏化（生成结果）</text></svg>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>节奏化</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>音高一个都不改</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，只把四个音重新分配时长与位置</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"mini\">听出来是：还是那几个音，但\"说话的方式\"变了——同一句话换个语气</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"mini\">同样的四个音，但前两个挤成半拍、后两个拉长——还是那句话，语速和停顿改了。</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"btn is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 先听母动机</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 再听生成结果</span>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr>\n      <th style=\"width:11%\">手法</th><th style=\"width:29%\">怎么动</th>\n      <th style=\"width:28%\">听出来是</th><th>做错了会怎样</th>\n    </tr>",
              "rows": [
                "\n      <td><b>节奏化</b></td>\n      <td class=\"mini\"><b>音高一个都不改</b>，只把四个音重新分配时长与位置</td>\n      <td class=\"mini\">还是那几个音，但\"说话的方式\"变了——同一句话换个语气</td>\n      <td class=\"mini\">音高改了就不再是同一句了；只改节奏时也可能听着像节奏没变</td>",
                "\n      <td><b>移位</b></td>\n      <td class=\"mini\"><b>音高与节奏都不改</b>，整条挪到别的拍上</td>\n      <td class=\"mini\">同一句素材，只是换了出场的时间点——像同一句话说第二遍</td>\n      <td class=\"mini\">挪得太远就听不出是它；挪一点点又像没挪</td>",
                "\n      <td><b>逆行</b></td>\n      <td class=\"mini\"><b>音高顺序整个倒过来</b>（7 3 2 0），节奏不变</td>\n      <td class=\"mini\">认得出是它，但方向反了——像把一句话倒着念</td>\n      <td class=\"mini\">倒过来之后往往不像原来那么\"顺\"，用多了会显得刻意</td>",
                "\n      <td><b>移调</b></td>\n      <td class=\"mini\"><b>整条挪到另一个音高</b>（升纯四度），音程关系一个不改</td>\n      <td class=\"mini\">还是那条旋律，但情绪换了——同一首歌换了调</td>\n      <td class=\"mini\">移得太远就换了调性；移调不能替代\"重新写一条\"</td>",
                "\n      <td><b>增减音</b></td>\n      <td class=\"mini\"><b>加一个音或减一个音</b>，其余不动——唯一会改变音头数量的手法</td>\n      <td class=\"mini\">还是那条旋律，但多了一口气（长音）或少了一口气（切分）</td>\n      <td class=\"mini\">加的音放错位置会突兀；减掉了骨干音就散架了</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>先听母动机、再听生成结果</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——这才是这一节的用法。\n      图上两条线，浅色虚线是母动机、深色实线是生成结果：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>节奏化</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>两条线在音高上完全重合（只有点错开了），</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>移位</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>整条平移，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>逆行</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>左右翻转，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>移调</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>平行上移，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>增减音</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>多一个点。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>改的是哪一样，图上一眼就看得出来</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，不用背。\n      顺序上也有讲究：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>先用节奏化</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（最安全）、</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>再用移位与移调</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（换位置换高度），</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>逆行与增减音留到最后</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——这两样最容易被听腻，用多了整首歌会显得刻意。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-advance",
          "num": "15",
          "title": "再往上一步：转调与七和弦",
          "lead": "这两个是\"从顺口到动人\"最关键的两级台阶。转调负责把情绪炸开，七和弦负责让色彩从三原色变成水彩。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">这两个是\"从顺口到动人\"最关键的两级台阶。转调负责<b>把情绪炸开</b>，七和弦负责<b>让色彩从三原色变成水彩</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>七和弦：在三和弦上再叠一个三度</h3>\n    <p class=\"mini\" style=\"margin:4px 0 12px\">本来三个音，现在四个音。多出来的那个音决定了味道：梦幻、想回家、顺滑、还是悬着。\n      方块按音高排列，最后一个就是新叠上去的那个。</p>\n    <div class=\"row\" style=\"margin-bottom:10px\"><span class=\"chip on is-static\" aria-disabled=\"true\">大七 maj7</span><span class=\"chip is-static\" aria-disabled=\"true\">属七 7</span><span class=\"chip is-static\" aria-disabled=\"true\">小七 m7</span><span class=\"chip is-static\" aria-disabled=\"true\">半减七 m7♭5</span><span class=\"chip is-static\" aria-disabled=\"true\">减七 dim7</span></div>\n    <div style=\"display:flex;gap:8px;margin-bottom:10px\"><svg viewBox=\"0 0 680 272\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"63\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C</text><text x=\"109.15384615384616\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">C♯</text><text x=\"155.30769230769232\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D</text><text x=\"201.46153846153845\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">D♯</text><text x=\"247.6153846153846\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">E</text><text x=\"293.7692307692308\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F</text><text x=\"339.9230769230769\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">F♯</text><text x=\"386.0769230769231\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G</text><text x=\"432.2307692307692\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">G♯</text><text x=\"478.38461538461536\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A</text><text x=\"524.5384615384615\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">A♯</text><text x=\"570.6923076923076\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">B</text><line x1=\"40\" y1=\"254\" x2=\"640\" y2=\"254\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><rect data-note=\"60\" data-lit=\"sv0\" x=\"35.07692307692308\" y=\"219\" width=\"56\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"63.07692307692308\" y=\"231\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">C4</text><text x=\"63.07692307692308\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-note=\"64\" data-lit=\"sv1\" x=\"219.69230769230768\" y=\"155\" width=\"56\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"247.69230769230768\" y=\"167\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">E4</text><text x=\"247.69230769230768\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-note=\"67\" data-lit=\"sv2\" x=\"358.1538461538462\" y=\"107\" width=\"56\" height=\"22\" rx=\"5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-width=\"1\"></rect><text x=\"386.1538461538462\" y=\"119\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#3C3489\">G4</text><text x=\"386.1538461538462\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><rect data-note=\"71\" data-lit=\"sv3\" x=\"542.7692307692307\" y=\"43\" width=\"56\" height=\"22\" rx=\"5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-width=\"1\"></rect><text x=\"570.7692307692307\" y=\"55\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#72243E\">B4</text><text x=\"570.7692307692307\" y=\"270\" font-size=\"10\" text-anchor=\"middle\" fill=\"#993556\">4</text></svg></div>\n    <div class=\"row\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 弹响这个七和弦</span>\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 琶音</span>\n    </div>\n    <div class=\"note\"><b>大七 maj7</b>　拼：根 三 五 七　最梦幻、最慵懒。像午后阳光里慢慢飘的灰尘，久石让常用。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>转调：同一段旋律，换一套音阶</h3>\n    <p class=\"mini\" style=\"margin:4px 0 12px\">旋律的音高关系一个都不改，只把整套音阶搬家。<b>副歌最后升高全音或半音</b>是华语流行最常用的\"炸开\"手法，\n      听一次你就认出这个感觉。</p>\n    <div class=\"row\" style=\"margin-bottom:10px\"><span class=\"chip on amber is-static\" aria-disabled=\"true\">C 大调（原位）</span><span class=\"chip is-static\" aria-disabled=\"true\">上五度 → G 大调</span><span class=\"chip is-static\" aria-disabled=\"true\">上四度 → F 大调</span><span class=\"chip is-static\" aria-disabled=\"true\">关系小调 → a 小调</span><span class=\"chip is-static\" aria-disabled=\"true\">副歌升全音 → D 大调</span><span class=\"chip is-static\" aria-disabled=\"true\">副歌升半音 → D♭ 大调</span></div>\n    <div style=\"margin:6px 0\"><svg viewBox=\"0 0 680 272\" width=\"100%\" class=\"ladder\" role=\"img\"><text x=\"73.33333333333334\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">1</text><text x=\"140\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">2</text><text x=\"206.66666666666669\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">3</text><text x=\"273.3333333333333\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">4</text><text x=\"340\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">5</text><text x=\"406.6666666666667\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">6</text><text x=\"473.3333333333333\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">7</text><text x=\"540\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">8</text><text x=\"606.6666666666667\" y=\"24\" font-size=\"10\" text-anchor=\"middle\" fill=\"#6F6C62\">9</text><line x1=\"40\" y1=\"230\" x2=\"640\" y2=\"230\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><rect data-note=\"60\" data-lit=\"mel0\" x=\"46.33333333333334\" y=\"197\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"73.33333333333334\" y=\"209\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"73.33333333333334\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">1</text><rect data-note=\"62\" data-lit=\"mel1\" x=\"113\" y=\"169\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"140\" y=\"181\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">D4</text><text x=\"140\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">2</text><rect data-note=\"64\" data-lit=\"mel2\" x=\"179.66666666666669\" y=\"141\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"206.66666666666669\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">E4</text><text x=\"206.66666666666669\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">3</text><rect data-note=\"65\" data-lit=\"mel3\" x=\"246.33333333333331\" y=\"127\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"273.3333333333333\" y=\"139\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">F4</text><text x=\"273.3333333333333\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">4</text><rect data-note=\"67\" data-lit=\"mel4\" x=\"313\" y=\"99\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"340\" y=\"111\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">G4</text><text x=\"340\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">5</text><rect data-note=\"65\" data-lit=\"mel5\" x=\"379.6666666666667\" y=\"127\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"406.6666666666667\" y=\"139\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">F4</text><text x=\"406.6666666666667\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">4</text><rect data-note=\"64\" data-lit=\"mel6\" x=\"446.3333333333333\" y=\"141\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"473.3333333333333\" y=\"153\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">E4</text><text x=\"473.3333333333333\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">3</text><rect data-note=\"62\" data-lit=\"mel7\" x=\"513\" y=\"169\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"540\" y=\"181\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">D4</text><text x=\"540\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">2</text><rect data-note=\"60\" data-lit=\"mel8\" x=\"579.6666666666667\" y=\"197\" width=\"54\" height=\"22\" rx=\"5\" fill=\"#534AB7\" stroke=\"#534AB7\" stroke-width=\"0.7\"></rect><text x=\"606.6666666666667\" y=\"209\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#fff\">C4</text><text x=\"606.6666666666667\" y=\"246\" font-size=\"10\" text-anchor=\"middle\" fill=\"#534AB7\">1</text></svg></div>\n    <div class=\"row\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 播放这一句</span>\n      <span class=\"btn sm is-static\" aria-disabled=\"true\"><span class=\"tri\">▶</span> 连起来听：C → D（副歌升全音）</span>\n    </div>\n    <div class=\"note\"><b>C 大调（原位）</b>　基准，最平稳。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-cheat",
          "num": "16",
          "title": "全部速查",
          "lead": "",
          "blocks": [
            {
              "type": "html",
              "html": "<h3>术语速查</h3>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "",
              "rows": [
                "<td style=\"width:172px\"><b>半音 Half step</b></td><td class=\"mini\">钢琴相邻两键。音乐的最小单位</td>",
                "<td style=\"width:172px\"><b>全音 Whole step</b></td><td class=\"mini\">两个半音</td>",
                "<td style=\"width:172px\"><b>音程 Interval</b></td><td class=\"mini\">两个音之间的距离，按半音数命名</td>",
                "<td style=\"width:172px\"><b>调 Key</b></td><td class=\"mini\">主音 + 调式。例如\"C 大调\"</td>",
                "<td style=\"width:172px\"><b>调号 Key signature</b></td><td class=\"mini\">谱上的升降号，告诉你哪些音要动</td>",
                "<td style=\"width:172px\"><b>调式 Mode</b></td><td class=\"mini\">从不同音起步得到的七种音阶性格</td>",
                "<td style=\"width:172px\"><b>和弦 Chord</b></td><td class=\"mini\">三个以上音同时响</td>",
                "<td style=\"width:172px\"><b>三和弦 Triad</b></td><td class=\"mini\">三个音、隔一个音叠起来的和弦</td>",
                "<td style=\"width:172px\"><b>三度 Third</b></td><td class=\"mini\">跨过一级的距离。大=亮，小=暗</td>",
                "<td style=\"width:172px\"><b>和声进行 Progression</b></td><td class=\"mini\">和弦一个接一个走，像句子</td>",
                "<td style=\"width:172px\"><b>终止式 Cadence</b></td><td class=\"mini\">乐句怎么停下/回家。V→I 最满足</td>",
                "<td style=\"width:172px\"><b>强弱 Dynamics</b></td><td class=\"mini\">p 轻、f 强、crescendo 渐强</td>",
                "<td style=\"width:172px\"><b>织体 Texture</b></td><td class=\"mini\">音符是堆成块、拆成琶音、还是散着</td>",
                "<td style=\"width:172px\"><b>弱起 Anacrusis</b></td><td class=\"mini\">抢在正拍前进来的那半拍</td>",
                "<td style=\"width:172px\"><b>切分 Syncopation</b></td><td class=\"mini\">重音挪到反拍</td>",
                "<td style=\"width:172px\"><b>转调 Modulation</b></td><td class=\"mini\">中途换调，情绪炸开的常用手段</td>",
                "<td style=\"width:172px\"><b>七和弦 Seventh chord</b></td><td class=\"mini\">四个音、隔一个音叠三层的和弦</td>",
                "<td style=\"width:172px\"><b>属七 Dominant 7th</b></td><td class=\"mini\">大三和弦 + 小七度，天生\"想解决\"</td>",
                "<td style=\"width:172px\"><b>琶音 Arpeggio</b></td><td class=\"mini\">和弦音依次快速奏出</td>",
                "<td style=\"width:172px\"><b>主音 Tonic</b></td><td class=\"mini\">音阶第一个音，也就是\"家\"</td>",
                "<td style=\"width:172px\"><b>偏音</b></td><td class=\"mini\">五声之外借进来的音，制造苦味</td>",
                "<td style=\"width:172px\"><b>挂留 Sus2 / Sus4</b></td><td class=\"mini\">把三度换成二度/四度，悬着不落，制造期待</td>",
                "<td style=\"width:172px\"><b>辙口</b></td><td class=\"mini\">十三辙。按韵母归类的押韵单位，不是韵母本身</td>",
                "<td style=\"width:172px\"><b>倒字</b></td><td class=\"mini\">旋律走向和字调打架，\"想\"被唱成了\"像\"</td>",
                "<td style=\"width:172px\"><b>气口</b></td><td class=\"mini\">一句话留出的换气点。逗号必须落在这</td>",
                "<td style=\"width:172px\"><b>开口音 / 闭口音</b></td><td class=\"mini\">a 最响、i/u 最暗。长高音优先开口韵</td>",
                "<td style=\"width:172px\"><b>一字多音</b></td><td class=\"mini\">一个字配好几个音符，拖腔就是它</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3>顺口溜</h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<ul class=\"plain\"><li>大调亮，小调暗，差别只在第三间</li><li>行板是走路，柔板是叹气，快板是小跑，急板是冲刺</li><li>多利亚 = 小调抬六，暗里透光</li><li>利底亚 = 大调升四，亮得上天</li></ul>",
              "kind": "list"
            },
            {
              "type": "html",
              "html": "<ul class=\"plain\"><li>混合利底亚 = 大调降七，痞且不服</li><li>五声无半音，所以不咬人；借个偏音，才咬得住</li><li>大和弦宣誓，小和弦诉说，减和弦卡住</li><li>4/4 走路，3/4 荡秋千，6/8 划船</li></ul>",
              "kind": "list"
            },
            {
              "type": "html",
              "html": "<ul class=\"plain\"><li>低音区沉，中音区真，高音区仙</li><li>想学会写歌，先学会\"用音区说话\"</li></ul>",
              "kind": "list"
            },
            {
              "type": "html",
              "html": "<p>写完一首歌的自查清单</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>检查项</th><th>达标感觉</th></tr>",
              "rows": [
                "<td style=\"width:230px\"><b>主歌是否比副歌低？</b></td><td class=\"mini\">同一段旋律，主歌中低音、副歌高八度，情绪自然分层</td>",
                "<td style=\"width:230px\"><b>副歌结尾有没有清楚的\"回家\"？</b></td><td class=\"mini\">用 V→I 正格终止，别停在悬着的和弦上</td>",
                "<td style=\"width:230px\"><b>和弦进行是否只在安全区打转？</b></td><td class=\"mini\">试试 IV–V–iii–vi 或 ii–V–I，再回 1645</td>",
                "<td style=\"width:230px\"><b>有没有一处\"意外\"？</b></td><td class=\"mini\">阻碍终止 V→vi、借一个偏音、或突然转调，三选一</td>",
                "<td style=\"width:230px\"><b>情绪有没有被推高一次？</b></td><td class=\"mini\">副歌升全音/半音，或整体加厚配器</td>",
                "<td style=\"width:230px\"><b>有没有留白？</b></td><td class=\"mini\">最长的一句之后接一个空拍，比继续填满更有力</td>",
                "<td style=\"width:230px\"><b>弱起/切分用了吗？</b></td><td class=\"mini\">至少一处，节奏立刻从\"走路\"变成\"说话\"</td>",
                "<td style=\"width:230px\"><b>力度曲线是什么形状？</b></td><td class=\"mini\">轻起→渐强→收，别从头到尾一个音量</td>",
                "<td style=\"width:230px\"><b>念一遍，有没有字听着别扭？</b></td><td class=\"mini\">不唱只念。哪个字念着不顺，唱出来一定倒字</td>",
                "<td style=\"width:230px\"><b>最高音落在哪个字上？</b></td><td class=\"mini\">那个字就是主题词。若是\"的\"\"了\"，说明重音给错了人</td>",
                "<td style=\"width:230px\"><b>一口气能唱完一句吗？</b></td><td class=\"mini\">唱不顺就是字太密。删字比加气更有效</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>按这张表过一遍，比再学十个新概念都管用。</p>",
              "kind": "text"
            }
          ]
        }
      ]
    },
    {
      "id": "instrument",
      "title": "乐器课",
      "subtitle": "谁在发这个声，谁该退后一步",
      "source": "instrument.html",
      "accent": "#C66A3D",
      "intro": "乐理课回答\"声音怎么组织\"，作词课回答\"词怎么写才成立\"，这一页回答最后一个问题：这些声音由谁来发。 同一段旋律，交给大提琴是有人在忍，交给短笛是有人在笑——不是比喻，是频率、起音和谐波在起作用。 所以这一页不写\"音色温暖\"这种话：每件乐器都给一条音域条、一条织密条、五个可以拿去跟人吵架的参数， 外加一句它到底适合说什么。看完你应该能回答一件事：我这句旋律，该给谁。",
      "sections": [
        {
          "id": "s-read",
          "num": "00",
          "title": "先学会读这张图",
          "lead": "整页只有一种图，读法三种：条有多长＝它能到多高多低；深色的那一段＝它待着最舒服的地方； 六个格子＝它的重心落在哪个八度。第三样最有用，因为配器吵架吵的从来不是音域，是重心。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">整页只有一种图，读法三种：<b>条有多长＝它能到多高多低</b>；<b>深色的那一段＝它待着最舒服的地方</b>；\n    <b>六个格子＝它的重心落在哪个八度</b>。第三样最有用，因为配器吵架吵的从来不是音域，是重心。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三个量，一次说清</h3>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--purple)\">量一 · 音域</div>\n        <div style=\"font-weight:600;margin:4px 0\">能到哪</div>\n        <div class=\"mini\">浅色那截是<b>够得着</b>，不代表好听、不代表常用。钢琴能到 A0，\n          但没人拿 A0 写旋律。音域是<b>物理极限</b>，不是工作范围。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--teal)\">量二 · 常用区</div>\n        <div style=\"font-weight:600;margin:4px 0\">在哪舒服</div>\n        <div class=\"mini\">深色那截才是它真正的工作区。两件乐器的<b>深色段重叠</b>，就是它们要打架的地方；\n          浅色段重叠无所谓——反正谁都不会去。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--amber)\">量三 · 织密</div>\n        <div style=\"font-weight:600;margin:4px 0\">多忙</div>\n        <div class=\"mini\">每秒能出几个音头（音头/秒）。<b>同一时刻只能有一个东西在动</b>——\n          这条判据比音域更能决定一段编曲会不会糊。</div>\n      </div>\n    </div>\n    <div class=\"note\">三个量里，<b>前两个是乐器自带的，只有织密是你写出来的</b>。\n      这就是为什么\"换一件乐器\"经常救不了一首烂编曲——音域和常用区都换了，织密没换。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>为什么不用\"音色温暖 / 明亮\"来选乐器</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>因为这三个词没有刻度，说的人和听的人对不上。换成可量的说法，同一件事立刻能验证：</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">你本来想说</th><th style=\"width:34%\">其实是哪个参数</th><th>怎么验</th></tr>",
              "rows": [
                "<td>「这个音色很暖」</td><td>高次谐波少 + 起音慢</td><td>把高音区砍掉、起音拖到 150ms，任何乐器都会\"变暖\"</td>",
                "<td>「这个很亮 / 很尖」</td><td>2、3 次泛音强 + 起音 &lt; 5ms</td><td>钢片琴、短笛、唢呐都是这个配方</td>",
                "<td>「这个很空、很远」</td><td>基频强、泛音少 + 混响多</td><td>长笛与箫：几乎没有\"鼻音\"的共振峰</td>",
                "<td>「这个有厚度」</td><td>低频在 100–250Hz 有能量</td><td>不是音量，是<b>频段</b>；加音量只会更吵，不会更厚</td>",
                "<td>「这个很脏 / 很糙」</td><td>非谐波泛音 + 噪声成分</td><td>二胡的蛇皮、唢呐的簧、失真吉他的削波</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>这张表的用法：下次你想说\"换个更暖的乐器\"，先问自己是要</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>砍高频</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>还是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>拖起音</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      两个都要，才叫暖；只做一个，听起来是\"闷\"或者\"拖\"。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-all",
          "num": "01",
          "title": "全部乐器一张图：谁和谁在抢",
          "lead": "先把 46 件乐器叠在一张图上，你会看到一件比任何配器教材都直观的事： 低音区是空的，高音区是空的，中间挤满了人。所有\"编曲听着糊\"的问题，几乎都发生在那条浅红色的带子里。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">先把 46 件乐器叠在一张图上，你会看到一件比任何配器教材都直观的事：\n    <b>低音区是空的，高音区是空的，中间挤满了人</b>。所有\"编曲听着糊\"的问题，几乎都发生在那条浅红色的带子里。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<h3>音域总览（按族排序）</h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"swipe-top\">← 左右滑动看完整音域 →</div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 220\" role=\"img\" aria-label=\"全部乐器音域总览\" data-card-slice=\"1\"><rect x=\"358.25\" y=\"28\" width=\"153.5\" height=\"880\" fill=\"#D85A30\" opacity=\".055\"></rect><text x=\"435\" y=\"20\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#B4502C\">主奏与人声最挤的一段</text><line x1=\"128\" y1=\"30\" x2=\"128\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"204.75\" y1=\"30\" x2=\"204.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"281.5\" y1=\"30\" x2=\"281.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"358.25\" y1=\"30\" x2=\"358.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"435\" y1=\"30\" x2=\"435\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"511.75\" y1=\"30\" x2=\"511.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"588.5\" y1=\"30\" x2=\"588.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"665.25\" y1=\"30\" x2=\"665.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"30\" x2=\"742\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"122\" y=\"47.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢琴</text><rect x=\"185.6\" y=\"39\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"39\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"66.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电钢琴</text><rect x=\"185.6\" y=\"58\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"58\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"85.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢片琴</text><rect x=\"358.3\" y=\"77\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"77\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"104.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大键琴</text><rect x=\"236.7\" y=\"96\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"96\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"123.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">管风琴</text><rect x=\"281.5\" y=\"115\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"115\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"142.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">手风琴</text><rect x=\"390.2\" y=\"134\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"134\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"161.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小提琴</text><rect x=\"403.0\" y=\"153\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"153\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"180.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中提琴</text><rect x=\"358.3\" y=\"172\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"172\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"199.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大提琴</text><rect x=\"281.5\" y=\"191\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"191\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"218.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">低音提琴</text><rect x=\"230.3\" y=\"210\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"210\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"237.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古典 / 民谣吉他</text><rect x=\"307.1\" y=\"229\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"229\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"256.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电吉他</text><rect x=\"307.1\" y=\"248\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"248\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"275.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">尤克里里</text><rect x=\"435.0\" y=\"267\" width=\"134.3\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"267\" width=\"102.3\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"294.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电贝斯</text><rect x=\"230.3\" y=\"286\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"286\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"313.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竖琴</text><rect x=\"204.8\" y=\"305\" width=\"505.3\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"305\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"332.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">曼陀林</text><rect x=\"403.0\" y=\"324\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"324\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"351.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">短笛</text><rect x=\"524.5\" y=\"343\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"524.5\" y=\"343\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"370.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长笛</text><rect x=\"435.0\" y=\"362\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"362\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"389.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">双簧管</text><rect x=\"422.2\" y=\"381\" width=\"223.9\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"422.2\" y=\"381\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"408.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">单簧管</text><rect x=\"371.0\" y=\"400\" width=\"281.4\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"371.0\" y=\"400\" width=\"185.5\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"427.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">巴松</text><rect x=\"268.7\" y=\"419\" width=\"268.6\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"268.7\" y=\"419\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"446.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">高音萨克斯</text><rect x=\"409.4\" y=\"438\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"409.4\" y=\"438\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"465.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中音萨克斯</text><rect x=\"364.6\" y=\"457\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"364.6\" y=\"457\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"484.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">次中音萨克斯</text><rect x=\"332.7\" y=\"476\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"332.7\" y=\"476\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"503.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">上低音萨克斯</text><rect x=\"287.9\" y=\"495\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"287.9\" y=\"495\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"522.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小号</text><rect x=\"383.8\" y=\"514\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"514\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"541.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">圆号</text><rect x=\"351.9\" y=\"533\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"533\" width=\"172.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"560.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长号</text><rect x=\"307.1\" y=\"552\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"552\" width=\"159.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"579.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大号</text><rect x=\"217.5\" y=\"571\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"217.5\" y=\"571\" width=\"127.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"598.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">定音鼓</text><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"617.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">马林巴</text><rect x=\"281.5\" y=\"609\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"609\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"636.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">颤音琴</text><rect x=\"390.2\" y=\"628\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"390.2\" y=\"628\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"655.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男低音</text><rect x=\"307.1\" y=\"647\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"326.3\" y=\"647\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"674.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男中音</text><rect x=\"339.1\" y=\"666\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"666\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"693.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男高音</text><rect x=\"358.3\" y=\"685\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"685\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"712.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女低音</text><rect x=\"390.2\" y=\"704\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"415.8\" y=\"704\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"731.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女中音</text><rect x=\"415.8\" y=\"723\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"428.6\" y=\"723\" width=\"115.1\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"750.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女高音</text><rect x=\"435.0\" y=\"742\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"460.6\" y=\"742\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"769.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">二胡</text><rect x=\"447.8\" y=\"761\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"761\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"788.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">琵琶</text><rect x=\"339.1\" y=\"780\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"339.1\" y=\"780\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"807.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古筝</text><rect x=\"294.3\" y=\"799\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"799\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"826.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竹笛</text><rect x=\"447.8\" y=\"818\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"818\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"845.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">箫</text><rect x=\"447.8\" y=\"837\" width=\"166.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"837\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"864.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">唢呐</text><rect x=\"422.2\" y=\"856\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"856\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"883.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">合成器</text><rect x=\"128.0\" y=\"875\" width=\"614.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"875\" width=\"460.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"902.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">808 低音</text><rect x=\"204.8\" y=\"894\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"894\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><line x1=\"128\" y1=\"914\" x2=\"742\" y2=\"914\" stroke=\"#D6D2C6\"></line><text x=\"128\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"204.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"281.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"358.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"435\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"511.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"588.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"665.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div>",
              "kind": "figure"
            },
            {
              "type": "html",
              "html": "<div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 190 760 220\" role=\"img\" aria-label=\"全部乐器音域总览\" data-card-slice=\"2\"><rect x=\"358.25\" y=\"28\" width=\"153.5\" height=\"880\" fill=\"#D85A30\" opacity=\".055\"></rect><text x=\"435\" y=\"20\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#B4502C\">主奏与人声最挤的一段</text><line x1=\"128\" y1=\"30\" x2=\"128\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"204.75\" y1=\"30\" x2=\"204.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"281.5\" y1=\"30\" x2=\"281.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"358.25\" y1=\"30\" x2=\"358.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"435\" y1=\"30\" x2=\"435\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"511.75\" y1=\"30\" x2=\"511.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"588.5\" y1=\"30\" x2=\"588.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"665.25\" y1=\"30\" x2=\"665.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"30\" x2=\"742\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"122\" y=\"47.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢琴</text><rect x=\"185.6\" y=\"39\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"39\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"66.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电钢琴</text><rect x=\"185.6\" y=\"58\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"58\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"85.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢片琴</text><rect x=\"358.3\" y=\"77\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"77\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"104.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大键琴</text><rect x=\"236.7\" y=\"96\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"96\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"123.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">管风琴</text><rect x=\"281.5\" y=\"115\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"115\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"142.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">手风琴</text><rect x=\"390.2\" y=\"134\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"134\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"161.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小提琴</text><rect x=\"403.0\" y=\"153\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"153\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"180.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中提琴</text><rect x=\"358.3\" y=\"172\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"172\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"199.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大提琴</text><rect x=\"281.5\" y=\"191\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"191\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"218.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">低音提琴</text><rect x=\"230.3\" y=\"210\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"210\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"237.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古典 / 民谣吉他</text><rect x=\"307.1\" y=\"229\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"229\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"256.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电吉他</text><rect x=\"307.1\" y=\"248\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"248\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"275.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">尤克里里</text><rect x=\"435.0\" y=\"267\" width=\"134.3\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"267\" width=\"102.3\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"294.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电贝斯</text><rect x=\"230.3\" y=\"286\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"286\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"313.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竖琴</text><rect x=\"204.8\" y=\"305\" width=\"505.3\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"305\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"332.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">曼陀林</text><rect x=\"403.0\" y=\"324\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"324\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"351.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">短笛</text><rect x=\"524.5\" y=\"343\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"524.5\" y=\"343\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"370.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长笛</text><rect x=\"435.0\" y=\"362\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"362\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"389.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">双簧管</text><rect x=\"422.2\" y=\"381\" width=\"223.9\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"422.2\" y=\"381\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"408.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">单簧管</text><rect x=\"371.0\" y=\"400\" width=\"281.4\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"371.0\" y=\"400\" width=\"185.5\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"427.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">巴松</text><rect x=\"268.7\" y=\"419\" width=\"268.6\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"268.7\" y=\"419\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"446.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">高音萨克斯</text><rect x=\"409.4\" y=\"438\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"409.4\" y=\"438\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"465.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中音萨克斯</text><rect x=\"364.6\" y=\"457\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"364.6\" y=\"457\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"484.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">次中音萨克斯</text><rect x=\"332.7\" y=\"476\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"332.7\" y=\"476\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"503.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">上低音萨克斯</text><rect x=\"287.9\" y=\"495\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"287.9\" y=\"495\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"522.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小号</text><rect x=\"383.8\" y=\"514\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"514\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"541.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">圆号</text><rect x=\"351.9\" y=\"533\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"533\" width=\"172.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"560.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长号</text><rect x=\"307.1\" y=\"552\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"552\" width=\"159.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"579.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大号</text><rect x=\"217.5\" y=\"571\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"217.5\" y=\"571\" width=\"127.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"598.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">定音鼓</text><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"617.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">马林巴</text><rect x=\"281.5\" y=\"609\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"609\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"636.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">颤音琴</text><rect x=\"390.2\" y=\"628\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"390.2\" y=\"628\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"655.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男低音</text><rect x=\"307.1\" y=\"647\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"326.3\" y=\"647\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"674.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男中音</text><rect x=\"339.1\" y=\"666\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"666\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"693.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男高音</text><rect x=\"358.3\" y=\"685\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"685\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"712.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女低音</text><rect x=\"390.2\" y=\"704\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"415.8\" y=\"704\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"731.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女中音</text><rect x=\"415.8\" y=\"723\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"428.6\" y=\"723\" width=\"115.1\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"750.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女高音</text><rect x=\"435.0\" y=\"742\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"460.6\" y=\"742\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"769.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">二胡</text><rect x=\"447.8\" y=\"761\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"761\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"788.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">琵琶</text><rect x=\"339.1\" y=\"780\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"339.1\" y=\"780\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"807.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古筝</text><rect x=\"294.3\" y=\"799\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"799\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"826.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竹笛</text><rect x=\"447.8\" y=\"818\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"818\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"845.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">箫</text><rect x=\"447.8\" y=\"837\" width=\"166.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"837\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"864.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">唢呐</text><rect x=\"422.2\" y=\"856\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"856\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"883.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">合成器</text><rect x=\"128.0\" y=\"875\" width=\"614.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"875\" width=\"460.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"902.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">808 低音</text><rect x=\"204.8\" y=\"894\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"894\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><line x1=\"128\" y1=\"914\" x2=\"742\" y2=\"914\" stroke=\"#D6D2C6\"></line><text x=\"128\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"204.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"281.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"358.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"435\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"511.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"588.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"665.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div>",
              "kind": "figure"
            },
            {
              "type": "html",
              "html": "<div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 380 760 220\" role=\"img\" aria-label=\"全部乐器音域总览\" data-card-slice=\"3\"><rect x=\"358.25\" y=\"28\" width=\"153.5\" height=\"880\" fill=\"#D85A30\" opacity=\".055\"></rect><text x=\"435\" y=\"20\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#B4502C\">主奏与人声最挤的一段</text><line x1=\"128\" y1=\"30\" x2=\"128\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"204.75\" y1=\"30\" x2=\"204.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"281.5\" y1=\"30\" x2=\"281.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"358.25\" y1=\"30\" x2=\"358.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"435\" y1=\"30\" x2=\"435\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"511.75\" y1=\"30\" x2=\"511.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"588.5\" y1=\"30\" x2=\"588.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"665.25\" y1=\"30\" x2=\"665.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"30\" x2=\"742\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"122\" y=\"47.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢琴</text><rect x=\"185.6\" y=\"39\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"39\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"66.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电钢琴</text><rect x=\"185.6\" y=\"58\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"58\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"85.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢片琴</text><rect x=\"358.3\" y=\"77\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"77\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"104.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大键琴</text><rect x=\"236.7\" y=\"96\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"96\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"123.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">管风琴</text><rect x=\"281.5\" y=\"115\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"115\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"142.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">手风琴</text><rect x=\"390.2\" y=\"134\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"134\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"161.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小提琴</text><rect x=\"403.0\" y=\"153\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"153\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"180.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中提琴</text><rect x=\"358.3\" y=\"172\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"172\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"199.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大提琴</text><rect x=\"281.5\" y=\"191\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"191\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"218.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">低音提琴</text><rect x=\"230.3\" y=\"210\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"210\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"237.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古典 / 民谣吉他</text><rect x=\"307.1\" y=\"229\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"229\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"256.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电吉他</text><rect x=\"307.1\" y=\"248\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"248\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"275.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">尤克里里</text><rect x=\"435.0\" y=\"267\" width=\"134.3\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"267\" width=\"102.3\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"294.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电贝斯</text><rect x=\"230.3\" y=\"286\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"286\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"313.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竖琴</text><rect x=\"204.8\" y=\"305\" width=\"505.3\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"305\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"332.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">曼陀林</text><rect x=\"403.0\" y=\"324\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"324\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"351.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">短笛</text><rect x=\"524.5\" y=\"343\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"524.5\" y=\"343\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"370.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长笛</text><rect x=\"435.0\" y=\"362\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"362\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"389.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">双簧管</text><rect x=\"422.2\" y=\"381\" width=\"223.9\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"422.2\" y=\"381\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"408.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">单簧管</text><rect x=\"371.0\" y=\"400\" width=\"281.4\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"371.0\" y=\"400\" width=\"185.5\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"427.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">巴松</text><rect x=\"268.7\" y=\"419\" width=\"268.6\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"268.7\" y=\"419\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"446.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">高音萨克斯</text><rect x=\"409.4\" y=\"438\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"409.4\" y=\"438\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"465.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中音萨克斯</text><rect x=\"364.6\" y=\"457\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"364.6\" y=\"457\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"484.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">次中音萨克斯</text><rect x=\"332.7\" y=\"476\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"332.7\" y=\"476\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"503.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">上低音萨克斯</text><rect x=\"287.9\" y=\"495\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"287.9\" y=\"495\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"522.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小号</text><rect x=\"383.8\" y=\"514\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"514\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"541.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">圆号</text><rect x=\"351.9\" y=\"533\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"533\" width=\"172.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"560.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长号</text><rect x=\"307.1\" y=\"552\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"552\" width=\"159.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"579.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大号</text><rect x=\"217.5\" y=\"571\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"217.5\" y=\"571\" width=\"127.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"598.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">定音鼓</text><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"617.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">马林巴</text><rect x=\"281.5\" y=\"609\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"609\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"636.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">颤音琴</text><rect x=\"390.2\" y=\"628\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"390.2\" y=\"628\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"655.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男低音</text><rect x=\"307.1\" y=\"647\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"326.3\" y=\"647\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"674.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男中音</text><rect x=\"339.1\" y=\"666\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"666\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"693.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男高音</text><rect x=\"358.3\" y=\"685\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"685\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"712.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女低音</text><rect x=\"390.2\" y=\"704\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"415.8\" y=\"704\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"731.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女中音</text><rect x=\"415.8\" y=\"723\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"428.6\" y=\"723\" width=\"115.1\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"750.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女高音</text><rect x=\"435.0\" y=\"742\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"460.6\" y=\"742\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"769.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">二胡</text><rect x=\"447.8\" y=\"761\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"761\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"788.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">琵琶</text><rect x=\"339.1\" y=\"780\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"339.1\" y=\"780\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"807.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古筝</text><rect x=\"294.3\" y=\"799\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"799\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"826.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竹笛</text><rect x=\"447.8\" y=\"818\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"818\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"845.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">箫</text><rect x=\"447.8\" y=\"837\" width=\"166.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"837\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"864.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">唢呐</text><rect x=\"422.2\" y=\"856\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"856\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"883.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">合成器</text><rect x=\"128.0\" y=\"875\" width=\"614.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"875\" width=\"460.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"902.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">808 低音</text><rect x=\"204.8\" y=\"894\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"894\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><line x1=\"128\" y1=\"914\" x2=\"742\" y2=\"914\" stroke=\"#D6D2C6\"></line><text x=\"128\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"204.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"281.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"358.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"435\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"511.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"588.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"665.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div>",
              "kind": "figure"
            },
            {
              "type": "html",
              "html": "<div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 570 760 220\" role=\"img\" aria-label=\"全部乐器音域总览\" data-card-slice=\"4\"><rect x=\"358.25\" y=\"28\" width=\"153.5\" height=\"880\" fill=\"#D85A30\" opacity=\".055\"></rect><text x=\"435\" y=\"20\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#B4502C\">主奏与人声最挤的一段</text><line x1=\"128\" y1=\"30\" x2=\"128\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"204.75\" y1=\"30\" x2=\"204.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"281.5\" y1=\"30\" x2=\"281.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"358.25\" y1=\"30\" x2=\"358.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"435\" y1=\"30\" x2=\"435\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"511.75\" y1=\"30\" x2=\"511.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"588.5\" y1=\"30\" x2=\"588.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"665.25\" y1=\"30\" x2=\"665.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"30\" x2=\"742\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"122\" y=\"47.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢琴</text><rect x=\"185.6\" y=\"39\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"39\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"66.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电钢琴</text><rect x=\"185.6\" y=\"58\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"58\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"85.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢片琴</text><rect x=\"358.3\" y=\"77\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"77\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"104.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大键琴</text><rect x=\"236.7\" y=\"96\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"96\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"123.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">管风琴</text><rect x=\"281.5\" y=\"115\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"115\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"142.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">手风琴</text><rect x=\"390.2\" y=\"134\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"134\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"161.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小提琴</text><rect x=\"403.0\" y=\"153\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"153\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"180.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中提琴</text><rect x=\"358.3\" y=\"172\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"172\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"199.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大提琴</text><rect x=\"281.5\" y=\"191\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"191\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"218.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">低音提琴</text><rect x=\"230.3\" y=\"210\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"210\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"237.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古典 / 民谣吉他</text><rect x=\"307.1\" y=\"229\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"229\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"256.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电吉他</text><rect x=\"307.1\" y=\"248\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"248\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"275.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">尤克里里</text><rect x=\"435.0\" y=\"267\" width=\"134.3\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"267\" width=\"102.3\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"294.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电贝斯</text><rect x=\"230.3\" y=\"286\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"286\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"313.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竖琴</text><rect x=\"204.8\" y=\"305\" width=\"505.3\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"305\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"332.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">曼陀林</text><rect x=\"403.0\" y=\"324\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"324\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"351.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">短笛</text><rect x=\"524.5\" y=\"343\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"524.5\" y=\"343\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"370.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长笛</text><rect x=\"435.0\" y=\"362\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"362\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"389.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">双簧管</text><rect x=\"422.2\" y=\"381\" width=\"223.9\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"422.2\" y=\"381\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"408.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">单簧管</text><rect x=\"371.0\" y=\"400\" width=\"281.4\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"371.0\" y=\"400\" width=\"185.5\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"427.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">巴松</text><rect x=\"268.7\" y=\"419\" width=\"268.6\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"268.7\" y=\"419\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"446.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">高音萨克斯</text><rect x=\"409.4\" y=\"438\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"409.4\" y=\"438\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"465.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中音萨克斯</text><rect x=\"364.6\" y=\"457\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"364.6\" y=\"457\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"484.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">次中音萨克斯</text><rect x=\"332.7\" y=\"476\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"332.7\" y=\"476\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"503.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">上低音萨克斯</text><rect x=\"287.9\" y=\"495\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"287.9\" y=\"495\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"522.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小号</text><rect x=\"383.8\" y=\"514\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"514\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"541.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">圆号</text><rect x=\"351.9\" y=\"533\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"533\" width=\"172.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"560.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长号</text><rect x=\"307.1\" y=\"552\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"552\" width=\"159.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"579.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大号</text><rect x=\"217.5\" y=\"571\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"217.5\" y=\"571\" width=\"127.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"598.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">定音鼓</text><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"617.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">马林巴</text><rect x=\"281.5\" y=\"609\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"609\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"636.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">颤音琴</text><rect x=\"390.2\" y=\"628\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"390.2\" y=\"628\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"655.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男低音</text><rect x=\"307.1\" y=\"647\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"326.3\" y=\"647\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"674.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男中音</text><rect x=\"339.1\" y=\"666\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"666\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"693.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男高音</text><rect x=\"358.3\" y=\"685\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"685\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"712.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女低音</text><rect x=\"390.2\" y=\"704\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"415.8\" y=\"704\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"731.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女中音</text><rect x=\"415.8\" y=\"723\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"428.6\" y=\"723\" width=\"115.1\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"750.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女高音</text><rect x=\"435.0\" y=\"742\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"460.6\" y=\"742\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"769.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">二胡</text><rect x=\"447.8\" y=\"761\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"761\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"788.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">琵琶</text><rect x=\"339.1\" y=\"780\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"339.1\" y=\"780\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"807.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古筝</text><rect x=\"294.3\" y=\"799\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"799\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"826.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竹笛</text><rect x=\"447.8\" y=\"818\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"818\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"845.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">箫</text><rect x=\"447.8\" y=\"837\" width=\"166.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"837\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"864.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">唢呐</text><rect x=\"422.2\" y=\"856\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"856\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"883.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">合成器</text><rect x=\"128.0\" y=\"875\" width=\"614.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"875\" width=\"460.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"902.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">808 低音</text><rect x=\"204.8\" y=\"894\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"894\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><line x1=\"128\" y1=\"914\" x2=\"742\" y2=\"914\" stroke=\"#D6D2C6\"></line><text x=\"128\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"204.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"281.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"358.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"435\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"511.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"588.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"665.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div>",
              "kind": "figure"
            },
            {
              "type": "html",
              "html": "<div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 716 760 220\" role=\"img\" aria-label=\"全部乐器音域总览\" data-card-slice=\"5\"><rect x=\"358.25\" y=\"28\" width=\"153.5\" height=\"880\" fill=\"#D85A30\" opacity=\".055\"></rect><text x=\"435\" y=\"20\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#B4502C\">主奏与人声最挤的一段</text><line x1=\"128\" y1=\"30\" x2=\"128\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"204.75\" y1=\"30\" x2=\"204.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"281.5\" y1=\"30\" x2=\"281.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"358.25\" y1=\"30\" x2=\"358.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"435\" y1=\"30\" x2=\"435\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"511.75\" y1=\"30\" x2=\"511.75\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"588.5\" y1=\"30\" x2=\"588.5\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"665.25\" y1=\"30\" x2=\"665.25\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"30\" x2=\"742\" y2=\"910\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"122\" y=\"47.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢琴</text><rect x=\"185.6\" y=\"39\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"39\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"66.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电钢琴</text><rect x=\"185.6\" y=\"58\" width=\"556.4\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"58\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"85.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢片琴</text><rect x=\"358.3\" y=\"77\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"77\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"104.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大键琴</text><rect x=\"236.7\" y=\"96\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"96\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"123.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">管风琴</text><rect x=\"281.5\" y=\"115\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"115\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"142.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">手风琴</text><rect x=\"390.2\" y=\"134\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"134\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#534AB7\"></rect><text x=\"122\" y=\"161.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小提琴</text><rect x=\"403.0\" y=\"153\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"153\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"180.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中提琴</text><rect x=\"358.3\" y=\"172\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"172\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"199.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大提琴</text><rect x=\"281.5\" y=\"191\" width=\"287.8\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"191\" width=\"255.8\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"218.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">低音提琴</text><rect x=\"230.3\" y=\"210\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"210\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#0F6E56\"></rect><text x=\"122\" y=\"237.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古典 / 民谣吉他</text><rect x=\"307.1\" y=\"229\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"229\" width=\"262.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"256.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电吉他</text><rect x=\"307.1\" y=\"248\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"248\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"275.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">尤克里里</text><rect x=\"435.0\" y=\"267\" width=\"134.3\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"267\" width=\"102.3\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"294.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电贝斯</text><rect x=\"230.3\" y=\"286\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"230.3\" y=\"286\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#BA7517\"></rect><text x=\"122\" y=\"313.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竖琴</text><rect x=\"204.8\" y=\"305\" width=\"505.3\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"281.5\" y=\"305\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"332.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">曼陀林</text><rect x=\"403.0\" y=\"324\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"403.0\" y=\"324\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"351.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">短笛</text><rect x=\"524.5\" y=\"343\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"524.5\" y=\"343\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"370.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长笛</text><rect x=\"435.0\" y=\"362\" width=\"243.0\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"362\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"389.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">双簧管</text><rect x=\"422.2\" y=\"381\" width=\"223.9\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"422.2\" y=\"381\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"408.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">单簧管</text><rect x=\"371.0\" y=\"400\" width=\"281.4\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"371.0\" y=\"400\" width=\"185.5\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"427.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">巴松</text><rect x=\"268.7\" y=\"419\" width=\"268.6\" height=\"9\" rx=\"4.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"268.7\" y=\"419\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#993556\"></rect><text x=\"122\" y=\"446.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">高音萨克斯</text><rect x=\"409.4\" y=\"438\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"409.4\" y=\"438\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"465.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中音萨克斯</text><rect x=\"364.6\" y=\"457\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"364.6\" y=\"457\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"484.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">次中音萨克斯</text><rect x=\"332.7\" y=\"476\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"332.7\" y=\"476\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"503.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">上低音萨克斯</text><rect x=\"287.9\" y=\"495\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"287.9\" y=\"495\" width=\"179.1\" height=\"9\" rx=\"4.5\" fill=\"#D85A30\"></rect><text x=\"122\" y=\"522.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小号</text><rect x=\"383.8\" y=\"514\" width=\"217.5\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"514\" width=\"204.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"541.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">圆号</text><rect x=\"351.9\" y=\"533\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"533\" width=\"172.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"560.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长号</text><rect x=\"307.1\" y=\"552\" width=\"191.9\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"307.1\" y=\"552\" width=\"159.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"579.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大号</text><rect x=\"217.5\" y=\"571\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"217.5\" y=\"571\" width=\"127.9\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"598.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">定音鼓</text><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"590\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"617.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">马林巴</text><rect x=\"281.5\" y=\"609\" width=\"383.8\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"358.3\" y=\"609\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"636.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">颤音琴</text><rect x=\"390.2\" y=\"628\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"390.2\" y=\"628\" width=\"211.1\" height=\"9\" rx=\"4.5\" fill=\"#3B6D11\"></rect><text x=\"122\" y=\"655.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男低音</text><rect x=\"307.1\" y=\"647\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"326.3\" y=\"647\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"674.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男中音</text><rect x=\"339.1\" y=\"666\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"351.9\" y=\"666\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"693.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男高音</text><rect x=\"358.3\" y=\"685\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"383.8\" y=\"685\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"712.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女低音</text><rect x=\"390.2\" y=\"704\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"415.8\" y=\"704\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"731.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女中音</text><rect x=\"415.8\" y=\"723\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"428.6\" y=\"723\" width=\"115.1\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"750.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女高音</text><rect x=\"435.0\" y=\"742\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"460.6\" y=\"742\" width=\"108.7\" height=\"9\" rx=\"4.5\" fill=\"#3D5A80\"></rect><text x=\"122\" y=\"769.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">二胡</text><rect x=\"447.8\" y=\"761\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"761\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"788.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">琵琶</text><rect x=\"339.1\" y=\"780\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"339.1\" y=\"780\" width=\"249.4\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"807.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古筝</text><rect x=\"294.3\" y=\"799\" width=\"307.0\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"294.3\" y=\"799\" width=\"275.0\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"826.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竹笛</text><rect x=\"447.8\" y=\"818\" width=\"230.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"818\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"845.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">箫</text><rect x=\"447.8\" y=\"837\" width=\"166.3\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"447.8\" y=\"837\" width=\"140.7\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"864.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">唢呐</text><rect x=\"422.2\" y=\"856\" width=\"230.2\" height=\"9\" rx=\"4.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"435.0\" y=\"856\" width=\"198.3\" height=\"9\" rx=\"4.5\" fill=\"#A32D2D\"></rect><text x=\"122\" y=\"883.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">合成器</text><rect x=\"128.0\" y=\"875\" width=\"614.0\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"875\" width=\"460.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><text x=\"122\" y=\"902.5\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">808 低音</text><rect x=\"204.8\" y=\"894\" width=\"153.5\" height=\"9\" rx=\"4.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.8\" y=\"894\" width=\"121.5\" height=\"9\" rx=\"4.5\" fill=\"#185FA5\"></rect><line x1=\"128\" y1=\"914\" x2=\"742\" y2=\"914\" stroke=\"#D6D2C6\"></line><text x=\"128\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"204.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"281.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"358.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"435\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"511.75\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"588.5\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"665.25\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"930\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div>",
              "kind": "figure"
            },
            {
              "type": "html",
              "html": "<div class=\"note\">颜色＝族，从上到下按族排。浅红色那条带是 <b>C3–C5</b>——人声、提琴、木管、吉他、钢琴右手全都在这儿。\n      数一下就知道：<b>C1–C2 只有 10 件乐器够得着，C3–C5 有 43 件的常用区压在这儿。</b>\n      所以配器不是\"再加一件乐器\"，是\"从最挤的地方挪一个人出去\"。</div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三条从图上直接读出来的结论</h3>\n    <ul class=\"plain\">\n      <li><b>低频是稀缺资源，不是\"低音太多了\"。</b>46 件里只有 10 件够得着 C1–C2，\n        而常用区真正常驻在那儿的只有<b>四件</b>：低音提琴、电贝斯、大号、808。\n        钢琴、竖琴、合成器也下得去，但那是它们的边角，不是工作区。\n        你听到的\"低频糊\"，通常是<b>两三件低频乐器叠在同一个八度</b>，不是低频太多。</li>\n      <li><b>中频是战场，而且没人愿意让。</b>46 件里有 <b>43 件</b>的常用区落在 C3–C5——\n        不是它们\"想\"挤，是那一带确实是绝大多数乐器的舒适区。\n        解决方式只有两个：<b>换八度</b>，或者<b>换织密</b>。</li>\n      <li><b>高音是装饰，不是主体。</b>能到 C6 以上的有 27 件，但<b>常用区能摸到 C7 的只有六件</b>：\n        短笛、钢片琴、竖琴、小提琴、长笛、合成器。所以高音一响就被听见——这既是优势也是陷阱：<b>高音重复超过两小节就开始刺耳</b>。</li>\n    </ul>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-key",
          "num": "02",
          "title": "键盘族：同一排键，里面完全不是一回事",
          "lead": "键盘不是一种乐器，是一排\"控制器\"：同样 88 个键，里面可以是钢丝、簧片、气流或纯振荡器。所以这一族真正要比的不是音域，是按下键之后发生了什么。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"key\">键盘不是一种乐器，是一排\"控制器\"：同样 88 个键，里面可以是钢丝、簧片、气流或纯振荡器。所以这一族真正要比的不是音域，是<b>按下键之后发生了什么</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>六件琴的音域覆盖</h3>\n    <div data-fam-chart=\"key\" style=\"--c: #534AB7; --cl: #EEEDFE;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 234\" role=\"img\" aria-label=\"键盘族音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"199.5\" y1=\"10\" x2=\"199.5\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"277\" y1=\"10\" x2=\"277\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"354.5\" y1=\"10\" x2=\"354.5\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"432\" y1=\"10\" x2=\"432\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"509.5\" y1=\"10\" x2=\"509.5\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"587\" y1=\"10\" x2=\"587\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"664.5\" y1=\"10\" x2=\"664.5\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢琴</text><rect x=\"180.1\" y=\"22.5\" width=\"561.9\" height=\"15\" rx=\"7.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"277.0\" y=\"22.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#534AB7\"></rect><text x=\"432.0\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C2–C6</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电钢琴</text><rect x=\"180.1\" y=\"54.5\" width=\"561.9\" height=\"15\" rx=\"7.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"354.5\" y=\"54.5\" width=\"232.5\" height=\"15\" rx=\"7.5\" fill=\"#534AB7\"></rect><text x=\"470.8\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C3–C6</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">钢片琴</text><rect x=\"354.5\" y=\"86.5\" width=\"387.5\" height=\"15\" rx=\"7.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"432.0\" y=\"86.5\" width=\"232.5\" height=\"15\" rx=\"7.5\" fill=\"#534AB7\"></rect><text x=\"548.3\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C4–C7</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大键琴</text><rect x=\"231.8\" y=\"118.5\" width=\"387.5\" height=\"15\" rx=\"7.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"277.0\" y=\"118.5\" width=\"232.5\" height=\"15\" rx=\"7.5\" fill=\"#534AB7\"></rect><text x=\"393.3\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C2–C5</text><text x=\"116\" y=\"162\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">管风琴</text><rect x=\"277.0\" y=\"150.5\" width=\"387.5\" height=\"15\" rx=\"7.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"354.5\" y=\"150.5\" width=\"232.5\" height=\"15\" rx=\"7.5\" fill=\"#534AB7\"></rect><text x=\"470.8\" y=\"161.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C3–C6</text><text x=\"116\" y=\"194\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">手风琴</text><rect x=\"386.8\" y=\"182.5\" width=\"258.3\" height=\"15\" rx=\"7.5\" fill=\"#EEEDFE\" stroke=\"#534AB7\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"399.7\" y=\"182.5\" width=\"213.1\" height=\"15\" rx=\"7.5\" fill=\"#534AB7\"></rect><text x=\"506.3\" y=\"193.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">G3–E6</text><line x1=\"122\" y1=\"212\" x2=\"742\" y2=\"212\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"199.5\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"277\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"354.5\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"432\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"509.5\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"587\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"664.5\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">看两条：<b>钢琴 A0–C8 几乎覆盖所有乐器</b>（所以它是唯一\"不挑曲子\"的主奏）；\n      <b>钢片琴常用区只有 C4–C7 三个八度，而且全在高处</b>（所以它只能点缀，不能唱主角）。\n      另外四件（电钢琴、大键琴、管风琴、手风琴）音域都落在钢琴的中段，真正的差别不在能弹多高，\n      而在<b>按下键之后，声音是怎么来的、又是怎么消失的</b>。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"piano\" style=\"--c:#534AB7;--cl:#EEEDFE\">\n      <header class=\"inst-h\">\n        <b>钢琴</b><span class=\"en\">Piano</span>\n        <span class=\"pill mono\">A0–C8</span>\n        <span class=\"pill\">7.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"tch\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:71.9%\"></i></span>\n      <b>0.5–12</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>钢丝 + 木槌 + 铸铁框</dd></div><div><dt>起音</dt><dd>2–4 ms（低音弦约 20 ms）</dd></div><div><dt>谐波</dt><dd>全谐波；低音区谐波不齐，靠\"拉伸调音\"校正</dd></div><div><dt>物理</dt><dd>88 键；低音弦长 2 m，总张力约 20 吨</dd></div><div><dt>限制</dt><dd>一只手 5 个音、双手 10 个；真正的第二乐器是踏板</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>雨、空房间、电影里的时间</span></p>\n          <p><i>特点</i><span>唯一能同时给出旋律、和声、低音三层的独奏乐器，而且音量随触键连续可变——\"情绪\"可以直接用手指推。</span></p>\n          <p><i>用它</i><span>主奏首选，尤其\"清澈、能跑动、能同时说两件事\"的曲子。</span></p>\n          <p class=\"neg\"><i>别用</i><span>左手别一直蹲在低音区：那是贝斯的活，钢琴下去只会糊。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-sustainPedal\">延音踏板</a><a href=\"#t-dampedKey\">压弦止音</a><a href=\"#t-arpeggio\">琶音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"epiano\" style=\"--c:#534AB7;--cl:#EEEDFE\">\n      <header class=\"inst-h\">\n        <b>电钢琴</b><span class=\"en\">Rhodes / E-Piano</span>\n        <span class=\"pill mono\">A0–C8</span>\n        <span class=\"pill\">7.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"tch\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"tch\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:46.9%\"></i></span>\n      <b>0.5–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>金属簧片（tine）+ 电磁拾音</dd></div><div><dt>起音</dt><dd>5 ms</dd></div><div><dt>谐波</dt><dd>近正弦 + 钟声泛音，击后带轻微颤音</dd></div><div><dt>物理</dt><dd>88 键（73 键的老型号从 F1 起）；靠拾音器与音箱出声</dd></div><div><dt>限制</dt><dd>力度同时改音量与音色，轻弹就很\"哑\"</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>夜车、旧磁带、咖啡馆的角落</span></p>\n          <p><i>特点</i><span>比钢琴软一档：击弦后有一个钟声尾巴，高音还带一点不稳的抖动，人味来自\"不完美\"。</span></p>\n          <p><i>用它</i><span>要温暖但不想抢戏的和声铺底，流行与 R&amp;B 的默认键位。</span></p>\n          <p class=\"neg\"><i>别用</i><span>低音没有钢琴的实体感，别指望它扛低频。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-sustainPedal\">延音踏板</a><a href=\"#t-blockChord\">和弦块</a><a href=\"#t-detune\">偏音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"celesta\" style=\"--c:#534AB7;--cl:#EEEDFE\">\n      <header class=\"inst-h\">\n        <b>钢片琴</b><span class=\"en\">Celesta</span>\n        <span class=\"pill mono\">C3–C8</span>\n        <span class=\"pill\">5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"tch\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:35.6%\"></i></span>\n      <b>0.3–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>钢片 + 木共鸣箱 + 毡槌</dd></div><div><dt>起音</dt><dd>1 ms</dd></div><div><dt>谐波</dt><dd>非谐波（金属），泛音不成整数倍</dd></div><div><dt>物理</dt><dd>5 个八度的琴（C3–C8）；记谱比实际低八度，总谱里基本只用 C4–C7</dd></div><div><dt>限制</dt><dd>没有延音，音一出来就开始掉</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>星星、糖、回忆闪回、魔法出现的那一下</span></p>\n          <p><i>特点</i><span>每个音都带\"叮\"的金属尾，短、亮、干净，绝不浑浊——所以它能在最满的段落里插进去还不脏。</span></p>\n          <p><i>用它</i><span>高音区点缀，一拍一颗，位置随机。</span></p>\n          <p class=\"neg\"><i>别用</i><span>中低音区基本没用，别让它唱旋律主体。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-keyStacc\">键上跳音</a><a href=\"#t-dampedKey\">压弦止音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"harpsichord\" style=\"--c:#534AB7;--cl:#EEEDFE\">\n      <header class=\"inst-h\">\n        <b>大键琴</b><span class=\"en\">Harpsichord</span>\n        <span class=\"pill mono\">F1–F6</span>\n        <span class=\"pill\">5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"tch\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"tch\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>羽毛 / 塑料拨子拨弦</dd></div><div><dt>起音</dt><dd>0.5 ms</dd></div><div><dt>谐波</dt><dd>明亮但极不均匀，每个音都有\"毛刺\"</dd></div><div><dt>物理</dt><dd>61 键；拨弦点固定</dd></div><div><dt>限制</dt><dd>力度不影响音量——按多重都一样响</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>宫廷、旧画、机关、整齐的时间</span></p>\n          <p><i>特点</i><span>音量恒定，\"表情\"只能靠节奏与装饰音，这正是它听起来\"机械\"的物理原因。</span></p>\n          <p><i>用它</i><span>巴洛克、复古、需要\"没有起伏的时间感\"。</span></p>\n          <p class=\"neg\"><i>别用</i><span>现代抒情曲里会显得冷、硬、不留情面。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-keyStacc\">键上跳音</a><a href=\"#t-ornament\">装饰音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"organ\" style=\"--c:#534AB7;--cl:#EEEDFE\">\n      <header class=\"inst-h\">\n        <b>管风琴</b><span class=\"en\">Pipe Organ</span>\n        <span class=\"pill mono\">C2–C7</span>\n        <span class=\"pill\">5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"tch\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.3%;width:36.3%\"></i></span>\n      <b>0.2–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>气流 + 金属/木音管</dd></div><div><dt>起音</dt><dd>30–80 ms</dd></div><div><dt>谐波</dt><dd>可叠加：8′ / 4′ / 2′ 音栓就是加法合成</dd></div><div><dt>物理</dt><dd>音管 1 cm 到 10 m；一台琴几千根</dd></div><div><dt>限制</dt><dd>没有力度，只有开与关</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>教堂、光柱、庄严、不会结束的东西</span></p>\n          <p><i>特点</i><span>按住就一直响、永不衰减——原声乐器里只有它和手风琴做得到，而它能靠音栓把泛音一层层堆上去。</span></p>\n          <p><i>用它</i><span>需要持续不落的和声、宏大、仪式感。</span></p>\n          <p class=\"neg\"><i>别用</i><span>一响就占满全频，别的乐器全被埋。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-organDrawbar\">音栓配比</a><a href=\"#t-legato\">连奏</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"accordion\" style=\"--c:#534AB7;--cl:#EEEDFE\">\n      <header class=\"inst-h\">\n        <b>手风琴</b><span class=\"en\">Accordion</span>\n        <span class=\"pill mono\">F3–A6</span>\n        <span class=\"pill\">3.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:46.9%\"></i></span>\n      <b>0.5–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>自由簧片 + 风箱</dd></div><div><dt>起音</dt><dd>40 ms（等风箱推起来）</dd></div><div><dt>谐波</dt><dd>簧片成对微失谐 → 天然颤音</dd></div><div><dt>物理</dt><dd>右手 41 键；左手贝斯键</dd></div><div><dt>限制</dt><dd>音长受气量限制，必须呼吸</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>街头、酒馆、东欧、流浪</span></p>\n          <p><i>特点</i><span>自带呼吸：推拉风箱有微小音高与音量起伏，所以它听起来比钢琴\"更像活人\"。</span></p>\n          <p><i>用它</i><span>市井、怀旧、需要一点不精致的温暖。</span></p>\n          <p class=\"neg\"><i>别用</i><span>中频极密，和吉他、人声抢得最凶。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-bellows\">风箱压力</a><a href=\"#t-blockChord\">和弦块</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<p>键盘族的选琴判据（一句话版）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>你要的</th><th>选它</th><th>因为</th></tr>",
              "rows": [
                "<td>一个人讲完整个故事</td><td>钢琴</td><td>唯一能同时给旋律 + 和声 + 低音，音量还连续可变</td>",
                "<td>温暖但不抢戏</td><td>电钢琴</td><td>起音 5ms、有钟声尾，力度轻就自动退到后面</td>",
                "<td>一闪而过的光</td><td>钢片琴</td><td>衰减快、无延音，插进最满的段落也不脏</td>",
                "<td>没有起伏的时间</td><td>大键琴</td><td>力度不影响音量，情绪只能靠节奏——这正是巴洛克的味道</td>",
                "<td>铺满、不落</td><td>管风琴</td><td>按住就一直响，音栓就是加法合成</td>",
                "<td>街头、有人味</td><td>手风琴</td><td>风箱自带呼吸，音高会轻微游移</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-strings",
          "num": "03",
          "title": "弦乐：一条从 E1 到 E7 的链子",
          "lead": "四件琴共用同一套设计——弓、无品、四根弦——只把尺寸放大四次：弦越长，音越低，起音越慢，谐波越少。所以它们的音域是首尾相接的一条链（E1 → E7），而不是四个各自为政的乐器。唯一的例外是低音提琴：它太大，按五度定弦手指够不着，只好改成四度。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"strings\">四件琴共用同一套设计——弓、无品、四根弦——只把尺寸放大四次：<b>弦越长，音越低，起音越慢，谐波越少</b>。所以它们的音域是首尾相接的一条链（E1 → E7），而不是四个各自为政的乐器。唯一的例外是低音提琴：它太大，按五度定弦手指够不着，只好改成四度。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>提琴一家：四件琴的音域首尾相接</h3>\n    <div data-fam-chart=\"strings\" style=\"--c: #0F6E56; --cl: #E1F5EE;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 170\" role=\"img\" aria-label=\"弦乐 · 提琴一家音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"210.57142857142856\" y1=\"10\" x2=\"210.57142857142856\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"299.1428571428571\" y1=\"10\" x2=\"299.1428571428571\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"387.7142857142857\" y1=\"10\" x2=\"387.7142857142857\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"476.2857142857143\" y1=\"10\" x2=\"476.2857142857143\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"564.8571428571429\" y1=\"10\" x2=\"564.8571428571429\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"653.4285714285714\" y1=\"10\" x2=\"653.4285714285714\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小提琴</text><rect x=\"350.8\" y=\"22.5\" width=\"332.1\" height=\"15\" rx=\"7.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"350.8\" y=\"22.5\" width=\"302.6\" height=\"15\" rx=\"7.5\" fill=\"#0F6E56\"></rect><text x=\"502.1\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">G3–C7</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中提琴</text><rect x=\"299.1\" y=\"54.5\" width=\"295.2\" height=\"15\" rx=\"7.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"299.1\" y=\"54.5\" width=\"243.6\" height=\"15\" rx=\"7.5\" fill=\"#0F6E56\"></rect><text x=\"420.9\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C3–A5</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大提琴</text><rect x=\"210.6\" y=\"86.5\" width=\"332.1\" height=\"15\" rx=\"7.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"210.6\" y=\"86.5\" width=\"295.2\" height=\"15\" rx=\"7.5\" fill=\"#0F6E56\"></rect><text x=\"358.2\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C2–E5</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">低音提琴</text><rect x=\"151.5\" y=\"118.5\" width=\"287.9\" height=\"15\" rx=\"7.5\" fill=\"#E1F5EE\" stroke=\"#0F6E56\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"151.5\" y=\"118.5\" width=\"162.4\" height=\"15\" rx=\"7.5\" fill=\"#0F6E56\"></rect><text x=\"232.7\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E1–D3</text><line x1=\"122\" y1=\"148\" x2=\"742\" y2=\"148\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"210.57142857142856\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"299.1428571428571\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"387.7142857142857\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"476.2857142857143\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"564.8571428571429\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"653.4285714285714\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">注意它们是<b>接龙</b>，不是并列：低音提琴 E1–G4，大提琴 C2–A5，中提琴 C3–E6，小提琴 G3–E7。\n      每一件的低音都落进上一件的常用区——这是刻意的设计，为的是<b>齐奏时没有缝</b>。\n      但也正因为如此，<b>两件琴同度齐奏＝互相抵消</b>，不是\"变厚\"。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"violin\" style=\"--c:#0F6E56;--cl:#E1F5EE\">\n      <header class=\"inst-h\">\n        <b>小提琴</b><span class=\"en\">Violin</span>\n        <span class=\"pill mono\">G3–E7</span>\n        <span class=\"pill\">3.8 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.3%;width:61.3%\"></i></span>\n      <b>0.2–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>弓毛摩擦钢弦 + 云杉面板</dd></div><div><dt>起音</dt><dd>80–150 ms（弓要先\"抓\"住弦）</dd></div><div><dt>谐波</dt><dd>全谐波；弓压改变亮度</dd></div><div><dt>物理</dt><dd>弦长 32.5 cm，琴身 36 cm</dd></div><div><dt>限制</dt><dd>单声部为主（可双音）；换弦留痕</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>刀、哭、寒、一个人站在最前面</span></p>\n          <p><i>特点</i><span>最接近人声高音区，滑音与揉弦能把\"犹豫\"直接做出来——提琴组里只有它能\"边说边颤\"。</span></p>\n          <p><i>用它</i><span>主旋律，尤其需要\"一个人在前面\"的段落。</span></p>\n          <p class=\"neg\"><i>别用</i><span>E7 附近极细极尖，别整段停在那儿。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-spiccato\">跳弓</a><a href=\"#t-vibStr\">揉弦</a><a href=\"#t-doubleStop\">双音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"viola\" style=\"--c:#0F6E56;--cl:#E1F5EE\">\n      <header class=\"inst-h\">\n        <b>中提琴</b><span class=\"en\">Viola</span>\n        <span class=\"pill mono\">C3–E6</span>\n        <span class=\"pill\">3.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"tch\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.3%;width:48.8%\"></i></span>\n      <b>0.2–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>同上，弦更粗、琴身更大</dd></div><div><dt>起音</dt><dd>100–180 ms</dd></div><div><dt>谐波</dt><dd>中频厚，缺高频亮度</dd></div><div><dt>物理</dt><dd>弦长 37 cm，琴身 42 cm</dd></div><div><dt>限制</dt><dd>高把位反应慢，快速乐句吃亏</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>雾、迟疑、内声部、旧毛衣</span></p>\n          <p><i>特点</i><span>比小提琴低五度，音色闷而厚；独奏时像男中音在说话，不是\"小一号的小提琴\"。</span></p>\n          <p><i>用它</i><span>内声部填充、和声中间的\"肉\"；独奏写慢的。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别和小提琴同度齐奏——两个音会互相抵消，听起来反而更小。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-legatoBow\">连弓</a><a href=\"#t-martele\">顿弓</a><a href=\"#t-sordino\">弦乐弱音器</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"cello\" style=\"--c:#0F6E56;--cl:#E1F5EE\">\n      <header class=\"inst-h\">\n        <b>大提琴</b><span class=\"en\">Cello</span>\n        <span class=\"pill mono\">C2–A5</span>\n        <span class=\"pill\">3.8 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.3%;width:48.8%\"></i></span>\n      <b>0.2–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>弓毛 + 钢弦 + 大共鸣箱</dd></div><div><dt>起音</dt><dd>120–200 ms</dd></div><div><dt>谐波</dt><dd>低中频饱满，高次谐波少 → \"暖\"</dd></div><div><dt>物理</dt><dd>弦长 69 cm，琴身 76 cm</dd></div><div><dt>限制</dt><dd>一次一个音；运弓需要距离</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>胸腔、离别、母亲、忍着不说的那句</span></p>\n          <p><i>特点</i><span>音域正好覆盖男声到女中的整个说话区，所以它\"像人在叹气\"，不是像乐器。</span></p>\n          <p><i>用它</i><span>低音线 + 长音铺底，C2–C3 是它的黄金位置。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别让它同时做低音和旋律——会累，而且中频立刻糊。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-vibStr\">揉弦</a><a href=\"#t-portamento\">弦上滑音</a><a href=\"#t-sordino\">弦乐弱音器</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"dbass\" style=\"--c:#0F6E56;--cl:#E1F5EE\">\n      <header class=\"inst-h\">\n        <b>低音提琴</b><span class=\"en\">Double Bass</span>\n        <span class=\"pill mono\">E1–G4</span>\n        <span class=\"pill\">3.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"hot\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"tch\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.6%;width:35.9%\"></i></span>\n      <b>0.25–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>弓毛 / 手指 + 粗钢弦</dd></div><div><dt>起音</dt><dd>150–300 ms（弦太粗）</dd></div><div><dt>谐波</dt><dd>基频弱，人靠 2、3 次泛音辨认音高</dd></div><div><dt>物理</dt><dd>弦长 105 cm，琴身 115 cm</dd></div><div><dt>限制</dt><dd>记谱比实际高八度；把位跨度大</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>地基、脚步、心跳、夜里的地板</span></p>\n          <p><i>特点</i><span>低频的物理感：你是\"感到\"它，不是\"听到\"它。爵士里它走路，古典里它托举。</span></p>\n          <p><i>用它</i><span>只做低音根音，或者 4/4 走路低音。</span></p>\n          <p class=\"neg\"><i>别用</i><span>两把琴齐奏同度/八度＝低频糊成一团，这是配器里最容易犯的错。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-pizz\">拨奏</a><a href=\"#t-colLegno\">弓杆击弦</a><a href=\"#t-sordino\">弦乐弱音器</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>弦乐最容易被写坏的三处</h3>\n    <ul class=\"plain\">\n      <li><b>起音慢，却被塞进密集节奏。</b>弓要先\"抓住\"弦，起音 80–200ms。十六分音符的连续跳弓是专业技巧，\n        写成\"每个音都要清楚\"的密集段落，实际会糊成一片噪声。</li>\n      <li><b>把中提琴当\"小一号小提琴\"。</b>它低五度、反应更慢、高把位更吃力。写成小提琴的替代品，它会又闷又赶不上。</li>\n      <li><b>让大提琴同时做低音和旋律。</b>它可以，但两者会互相拖累：低音要稳、旋律要动，同一把琴在同一时刻只能选一个。</li>\n    </ul>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-guitar",
          "num": "04",
          "title": "吉他一家：弦长定音域，弦数定能省多少",
          "lead": "这一族共用一套逻辑：弦长决定音域，弦数决定和声能省多少。同一首曲子换一把琴，音域没差多少，能同时说几件事差很多。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"guitar\">这一族共用一套逻辑：<b>弦长决定音域，弦数决定和声能省多少</b>。同一首曲子换一把琴，音域没差多少，能同时说几件事差很多。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>四件琴的音域覆盖</h3>\n    <div data-fam-chart=\"guitar\" style=\"--c: #BA7517; --cl: #FAEEDA;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 170\" role=\"img\" aria-label=\"吉他一家音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"225.33333333333331\" y1=\"10\" x2=\"225.33333333333331\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"328.66666666666663\" y1=\"10\" x2=\"328.66666666666663\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"432\" y1=\"10\" x2=\"432\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"535.3333333333333\" y1=\"10\" x2=\"535.3333333333333\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"638.6666666666667\" y1=\"10\" x2=\"638.6666666666667\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古典 / 民谣吉他</text><rect x=\"259.8\" y=\"22.5\" width=\"370.3\" height=\"15\" rx=\"7.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"259.8\" y=\"22.5\" width=\"353.1\" height=\"15\" rx=\"7.5\" fill=\"#BA7517\"></rect><text x=\"436.3\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E2–A5</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电吉他</text><rect x=\"259.8\" y=\"54.5\" width=\"413.3\" height=\"15\" rx=\"7.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"259.8\" y=\"54.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#BA7517\"></rect><text x=\"414.8\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E2–E5</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">尤克里里</text><rect x=\"432.0\" y=\"86.5\" width=\"180.8\" height=\"15\" rx=\"7.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"432.0\" y=\"86.5\" width=\"137.8\" height=\"15\" rx=\"7.5\" fill=\"#BA7517\"></rect><text x=\"500.9\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C4–E5</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">电贝斯</text><rect x=\"156.4\" y=\"118.5\" width=\"335.8\" height=\"15\" rx=\"7.5\" fill=\"#FAEEDA\" stroke=\"#BA7517\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"156.4\" y=\"118.5\" width=\"189.4\" height=\"15\" rx=\"7.5\" fill=\"#BA7517\"></rect><text x=\"251.2\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E1–D3</text><line x1=\"122\" y1=\"148\" x2=\"742\" y2=\"148\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"225.33333333333331\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"328.66666666666663\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"432\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"535.3333333333333\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"638.6666666666667\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"742\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">古典吉他 19 品到 B5，电吉他 24 品到 E6——同样的定弦，<b>只差在最上面那几个品</b>；\n      电贝斯低一个八度、而且音域更短（E1–G4）；\n      <b>尤克里里整个身子都在 C4 以上</b>，最高只到 A5。所以\"尤克里里听起来可爱\"不是音色问题，是<b>它根本发不出低频</b>——\n      人耳把\"没有低频\"直接读成\"轻、小、无害\"。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"guitar\" style=\"--c:#BA7517;--cl:#FAEEDA\">\n      <header class=\"inst-h\">\n        <b>古典 / 民谣吉他</b><span class=\"en\">Guitar</span>\n        <span class=\"pill mono\">E2–B5</span>\n        <span class=\"pill\">3.6 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>尼龙或钢弦 + 云杉面板</dd></div><div><dt>起音</dt><dd>3 ms</dd></div><div><dt>谐波</dt><dd>全谐波；钢弦更亮更\"扎\"</dd></div><div><dt>物理</dt><dd>弦长 65 cm，19 品（民谣 20 品）；记谱比实际高八度</dd></div><div><dt>限制</dt><dd>指法决定和声排列，很多和弦按不出来</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>宿舍、夏天、一个人的下午</span></p>\n          <p><i>特点</i><span>唯一\"自己给自己伴奏\"的平民乐器：低音、和声、旋律一只手全包，所以它能独自讲完一个故事。</span></p>\n          <p><i>用它</i><span>叙事、弹唱、民谣底子。</span></p>\n          <p class=\"neg\"><i>别用</i><span>E2–A2 会和贝斯打架，弹唱时低音要收。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-cut\">切音</a><a href=\"#t-palmMute\">闷音（手掌）</a><a href=\"#t-finger\">分解和弦</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"eguitar\" style=\"--c:#BA7517;--cl:#FAEEDA\">\n      <header class=\"inst-h\">\n        <b>电吉他</b><span class=\"en\">Electric Guitar</span>\n        <span class=\"pill mono\">E2–E6</span>\n        <span class=\"pill\">4 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"tch\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:96.9%\"></i></span>\n      <b>0.5–16</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>钢弦 + 磁拾音器 + 音箱（一半音色在音箱）</dd></div><div><dt>起音</dt><dd>1 ms</dd></div><div><dt>谐波</dt><dd>拾音器位置决定哪段泛音被听见</dd></div><div><dt>物理</dt><dd>弦长 64.8 cm，24 品</dd></div><div><dt>限制</dt><dd>延音靠压缩与反馈，不靠琴体</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>墙、反抗、霓虹、雨夜的街</span></p>\n          <p><i>特点</i><span>音色不是琴自带的，是\"信号链\"造出来的：失真＝给信号加谐波，所以它能造出原声乐器根本不存在的音色。</span></p>\n          <p><i>用它</i><span>要\"体积\"和\"攻击性\"的地方；干净时也能很轻。</span></p>\n          <p class=\"neg\"><i>别用</i><span>失真一开就占满中频，人声会被埋；这时人声必须让路或加厚。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-palmMute\">闷音（手掌）</a><a href=\"#t-feedback\">回授</a><a href=\"#t-whammy\">摇把</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"uke\" style=\"--c:#BA7517;--cl:#FAEEDA\">\n      <header class=\"inst-h\">\n        <b>尤克里里</b><span class=\"en\">Ukulele</span>\n        <span class=\"pill mono\">C4–A5</span>\n        <span class=\"pill\">1.8 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:6.3%;width:56.3%\"></i></span>\n      <b>1–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>桃花心木 + 尼龙弦 4 根</dd></div><div><dt>起音</dt><dd>3 ms</dd></div><div><dt>谐波</dt><dd>少、衰减快，几乎无低频</dd></div><div><dt>物理</dt><dd>弦长 35 cm；第四弦是高音 G（re-entrant），比第三弦还高</dd></div><div><dt>限制</dt><dd>只有 4 弦，和弦必须省略音</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>阳光、天真、假装不难过</span></p>\n          <p><i>特点</i><span>音域只有一个半八度，比一个人声还窄——所以它天生只能\"陪唱\"，不能\"讲故事\"。这是它的限制，也是它可爱的原因。</span></p>\n          <p><i>用它</i><span>轻快、可爱、反讽式的快乐（越甜越像在掩饰）。</span></p>\n          <p class=\"neg\"><i>别用</i><span>完全没有低音：需要低频的曲子必须补贝斯，否则整首飘着。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-cut\">切音</a><a href=\"#t-strum\">扫弦</a><a href=\"#t-fretMute\">左手闷音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"ebass\" style=\"--c:#BA7517;--cl:#FAEEDA\">\n      <header class=\"inst-h\">\n        <b>电贝斯</b><span class=\"en\">Electric Bass</span>\n        <span class=\"pill mono\">E1–G4</span>\n        <span class=\"pill\">3.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"hot\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"tch\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:46.9%\"></i></span>\n      <b>0.5–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>钢弦 + 拾音器 + 音箱</dd></div><div><dt>起音</dt><dd>2 ms</dd></div><div><dt>谐波</dt><dd>基频强；指弹与拨片差一个\"硬度\"</dd></div><div><dt>物理</dt><dd>弦长 86 cm（34 英寸），4 弦</dd></div><div><dt>限制</dt><dd>低把位把位跨度大，快速走句难</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>脊椎、走路、心跳、律动本身</span></p>\n          <p><i>特点</i><span>它不发\"音\"，它发\"时间\"：和鼓一起定义律动。音高只要对就行，节奏错一点全错。</span></p>\n          <p><i>用它</i><span>所有有鼓的音乐；根音 + 经过音是它的母语。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别让它弹复杂旋律，除非这一段就是它的独奏。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-slap\">击弦（贝斯）</a><a href=\"#t-ghostNote\">幽灵音</a><a href=\"#t-bassMute\">贝斯止音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<p>电吉他的音色为什么不是\"琴\"决定的</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>同一把电吉他，换一个音箱就是另一件乐器。原因是它</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>不靠琴体共鸣</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，靠拾音器把弦的振动变成电信号，\n      后面每一级都在改这个信号：</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>环节</th><th>它干了什么</th><th>听感</th></tr>",
              "rows": [
                "<td>拾音器位置</td><td>靠近琴桥 → 拾到更多高次谐波</td><td>靠桥＝亮、硬；靠颈＝圆、软</td>",
                "<td>失真 / 过载</td><td>把波形削平 → 凭空长出大量谐波</td><td>体积变大、延音变长、颗粒变粗</td>",
                "<td>音箱与箱体</td><td>喇叭的频响与纸盆的物理限制</td><td>同一台头，接 1×12 和 4×12 是两个世界</td>",
                "<td>混响 / 延迟</td><td>给信号加尾巴</td><td>\"空间\"不是录出来的，是加上去的</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>结论：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>电声乐器的音域写在琴上，音色写在后级里。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>所以\"给电吉他写谱\"意义有限——\n      真正要写的是这一串参数。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-pluck",
          "num": "05",
          "title": "竖琴与曼陀林：两个极端",
          "lead": "两件都不是\"吉他变体\"：竖琴是音域的极端（C1–G7，六格半八度，原声乐器里只输给钢琴），曼陀林是衰减的极端（一响就掉，所以只能滚）。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"pluck\">两件都不是\"吉他变体\"：竖琴是<b>音域的极端</b>（C1–G7，六格半八度，原声乐器里只输给钢琴），曼陀林是<b>衰减的极端</b>（一响就掉，所以只能滚）。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>一个最宽，一个最短</h3>\n    <div data-fam-chart=\"pluck\" style=\"--c: #185FA5; --cl: #E6F1FB;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 106\" role=\"img\" aria-label=\"拨弦 · 竖琴与曼陀林音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"210.57142857142856\" y1=\"10\" x2=\"210.57142857142856\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"299.1428571428571\" y1=\"10\" x2=\"299.1428571428571\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"387.7142857142857\" y1=\"10\" x2=\"387.7142857142857\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"476.2857142857143\" y1=\"10\" x2=\"476.2857142857143\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"564.8571428571429\" y1=\"10\" x2=\"564.8571428571429\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"653.4285714285714\" y1=\"10\" x2=\"653.4285714285714\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竖琴</text><rect x=\"122.0\" y=\"22.5\" width=\"583.1\" height=\"15\" rx=\"7.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"210.6\" y=\"22.5\" width=\"442.9\" height=\"15\" rx=\"7.5\" fill=\"#185FA5\"></rect><text x=\"432.0\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C2–C7</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">曼陀林</text><rect x=\"350.8\" y=\"54.5\" width=\"280.5\" height=\"15\" rx=\"7.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"350.8\" y=\"54.5\" width=\"243.6\" height=\"15\" rx=\"7.5\" fill=\"#185FA5\"></rect><text x=\"472.6\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">G3–E6</text><line x1=\"122\" y1=\"84\" x2=\"742\" y2=\"84\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"210.57142857142856\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"299.1428571428571\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"387.7142857142857\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"476.2857142857143\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"564.8571428571429\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"653.4285714285714\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">竖琴 C1–G7 有六格半八度，<b>原声乐器里只输给钢琴</b>；曼陀林 G3–A6 看着不窄，但它的<b>每个音只活半秒</b>。\n      这两件事没有画在图上——<b>音域图不表达衰减</b>，这是它唯一的盲区，得靠参数表补。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div data-fam-cards=\"pluck\"><article class=\"inst\" data-inst=\"harp\" style=\"--c:#185FA5;--cl:#E6F1FB\">\n      <header class=\"inst-h\">\n        <b>竖琴</b><span class=\"en\">Concert Harp</span>\n        <span class=\"pill mono\">C1–G7</span>\n        <span class=\"pill\">6.6 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"tch\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:6.3%;width:68.8%\"></i></span>\n      <b>1–12</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>羊肠 / 尼龙弦 + 云杉共鸣箱</dd></div><div><dt>起音</dt><dd>4 ms</dd></div><div><dt>谐波</dt><dd>干净，几乎只有整数倍</dd></div><div><dt>物理</dt><dd>47 弦；最高弦 7 cm，最低弦 150 cm</dd></div><div><dt>限制</dt><dd>七个踏板控制升降号，转调要提前踩</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>天堂、水、光、梦的开场</span></p>\n          <p><i>特点</i><span>音域只输给钢琴（六格半八度）；琶音是它的母语，滑奏（glissando）是它独有的、别的乐器做不到的动作。</span></p>\n          <p><i>用它</i><span>开场、转场、梦境、把一段和声\"扫\"过去。</span></p>\n          <p class=\"neg\"><i>别用</i><span>半音阶很笨（全靠踏板），别写复杂转调。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-harpGliss\">竖琴刮奏</a><a href=\"#t-harpHarm\">竖琴泛音</a><a href=\"#t-harpArp\">琶音扫奏</a></p></article><article class=\"inst\" data-inst=\"mandolin\" style=\"--c:#185FA5;--cl:#E6F1FB\">\n      <header class=\"inst-h\">\n        <b>曼陀林</b><span class=\"en\">Mandolin</span>\n        <span class=\"pill mono\">G3–A6</span>\n        <span class=\"pill\">3.2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:6.3%;width:68.8%\"></i></span>\n      <b>1–12</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>8 弦成对（同音双弦）+ 拨片</dd></div><div><dt>起音</dt><dd>1 ms</dd></div><div><dt>谐波</dt><dd>亮、衰减极快</dd></div><div><dt>物理</dt><dd>弦长 35 cm；定弦与提琴相同（G D A E）</dd></div><div><dt>限制</dt><dd>延音几乎没有</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>意大利、乡村、奔跑、珠子落地</span></p>\n          <p><i>特点</i><span>双弦微失谐产生\"颤\"，加上极快衰减，听起来像滚动的珠子——所以它只能滚，不能唱。</span></p>\n          <p><i>用它</i><span>快速分解、乡村与民谣的节奏层。</span></p>\n          <p class=\"neg\"><i>别用</i><span>长音写不了；需要持续的地方请换乐器。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-mandTrem\">轮拨</a><a href=\"#t-mandDouble\">双弦齐奏</a></p></article></div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-wood",
          "num": "06",
          "title": "木管族：管长与簧决定一切",
          "lead": "木管比的是管长与簧：管越短音越高，簧越硬音越\"窄\"。它们的共同弱点是必须换气，所以木管写的句子天然是\"一句一句\"的，不是连绵的。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"wood\">木管比的是<b>管长与簧</b>：管越短音越高，簧越硬音越\"窄\"。它们的共同弱点是<b>必须换气</b>，所以木管写的句子天然是\"一句一句\"的，不是连绵的。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>五支管的音域覆盖</h3>\n    <div data-fam-chart=\"wood\" style=\"--c: #993556; --cl: #FBEAF0;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 202\" role=\"img\" aria-label=\"木管族音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"210.57142857142856\" y1=\"10\" x2=\"210.57142857142856\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"299.1428571428571\" y1=\"10\" x2=\"299.1428571428571\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"387.7142857142857\" y1=\"10\" x2=\"387.7142857142857\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"476.2857142857143\" y1=\"10\" x2=\"476.2857142857143\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"564.8571428571429\" y1=\"10\" x2=\"564.8571428571429\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"653.4285714285714\" y1=\"10\" x2=\"653.4285714285714\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"176\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">短笛</text><rect x=\"491.0\" y=\"22.5\" width=\"251.0\" height=\"15\" rx=\"7.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"491.0\" y=\"22.5\" width=\"228.8\" height=\"15\" rx=\"7.5\" fill=\"#993556\"></rect><text x=\"605.5\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D5–A7</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长笛</text><rect x=\"387.7\" y=\"54.5\" width=\"280.5\" height=\"15\" rx=\"7.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"387.7\" y=\"54.5\" width=\"265.7\" height=\"15\" rx=\"7.5\" fill=\"#993556\"></rect><text x=\"520.6\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C4–C7</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">双簧管</text><rect x=\"373.0\" y=\"86.5\" width=\"258.3\" height=\"15\" rx=\"7.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"373.0\" y=\"86.5\" width=\"221.4\" height=\"15\" rx=\"7.5\" fill=\"#993556\"></rect><text x=\"483.7\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">B♭3–E6</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">单簧管</text><rect x=\"313.9\" y=\"118.5\" width=\"324.8\" height=\"15\" rx=\"7.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"313.9\" y=\"118.5\" width=\"214.0\" height=\"15\" rx=\"7.5\" fill=\"#993556\"></rect><text x=\"420.9\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D3–G5</text><text x=\"116\" y=\"162\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">巴松</text><rect x=\"195.8\" y=\"150.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#FBEAF0\" stroke=\"#993556\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"195.8\" y=\"150.5\" width=\"265.7\" height=\"15\" rx=\"7.5\" fill=\"#993556\"></rect><text x=\"328.7\" y=\"161.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">B♭1–B♭4</text><line x1=\"122\" y1=\"180\" x2=\"742\" y2=\"180\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"210.57142857142856\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"299.1428571428571\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"387.7142857142857\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"476.2857142857143\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"564.8571428571429\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"653.4285714285714\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"196\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">木管族是<b>唯一音域连续不断档</b>的一组：巴松 Bb1 起，双簧管、单簧管、长笛、短笛一路接到 C8。\n      所以写木管和声几乎不会\"缺声部\"——但也因此，五个声部一起响会非常吵，因为它们全在中频。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"piccolo\" style=\"--c:#993556;--cl:#FBEAF0\">\n      <header class=\"inst-h\">\n        <b>短笛</b><span class=\"en\">Piccolo</span>\n        <span class=\"pill mono\">D5–C8</span>\n        <span class=\"pill\">2.8 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>木 / 树脂管，无簧（边棱吹奏）</dd></div><div><dt>起音</dt><dd>30 ms</dd></div><div><dt>谐波</dt><dd>二次泛音极强</dd></div><div><dt>物理</dt><dd>管长 32 cm，是全乐队最短的管</dd></div><div><dt>限制</dt><dd>记谱比实际低八度；低音区最弱</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>鸟、闪电、穿透、军营</span></p>\n          <p><i>特点</i><span>全乐队最高，穿透力可怕：它一响，所有东西自动退后一格。</span></p>\n          <p><i>用它</i><span>高八度叠主题、点缀、给一段加\"亮\"。</span></p>\n          <p class=\"neg\"><i>别用</i><span>长时间独奏会刺耳；别让它一个人待超过四小节。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-doubleTongue\">双吐</a><a href=\"#t-overblow\">超吹</a><a href=\"#t-flutter\">花舌</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"flute\" style=\"--c:#993556;--cl:#FBEAF0\">\n      <header class=\"inst-h\">\n        <b>长笛</b><span class=\"en\">Flute</span>\n        <span class=\"pill mono\">C4–D7</span>\n        <span class=\"pill\">3.2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>银 / 木管，边棱吹奏（无簧）</dd></div><div><dt>起音</dt><dd>40 ms</dd></div><div><dt>谐波</dt><dd>基频强、泛音少 → 听起来\"空\"</dd></div><div><dt>物理</dt><dd>管长 67 cm</dd></div><div><dt>限制</dt><dd>必须换气；低音区费气</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>天光、风、透明的河</span></p>\n          <p><i>特点</i><span>没有簧片的鼻音，所以最干净、最没有人味；它的表情是气声，不是颤音。</span></p>\n          <p><i>用它</i><span>长句、高八度叠主题、田园。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别加装饰音——它立刻变轻，压不住沉的东西。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-woodAiry\">气声长笛</a><a href=\"#t-circular\">循环换气</a><a href=\"#t-flutter\">花舌</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"oboe\" style=\"--c:#993556;--cl:#FBEAF0\">\n      <header class=\"inst-h\">\n        <b>双簧管</b><span class=\"en\">Oboe</span>\n        <span class=\"pill mono\">B♭3–A6</span>\n        <span class=\"pill\">2.9 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:46.9%\"></i></span>\n      <b>0.5–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>双簧片 + 木管</dd></div><div><dt>起音</dt><dd>50 ms</dd></div><div><dt>谐波</dt><dd>泛音丰富，带明显鼻音共振峰</dd></div><div><dt>物理</dt><dd>管长 65 cm；簧片手工削，很娇气</dd></div><div><dt>限制</dt><dd>换气紧；簧片一坏整场没法演</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>乡愁、田园、芦苇、带鼻音的哀</span></p>\n          <p><i>特点</i><span>音准最稳（所以乐队用它定音），音色窄而尖，合奏里永远听得见。</span></p>\n          <p><i>用它</i><span>独奏哀歌、田园、木管组的\"领唱\"。</span></p>\n          <p class=\"neg\"><i>别用</i><span>密集快速音型会显得聒噪。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-singleTongue\">单吐</a><a href=\"#t-multiphonic\">和音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"clarinet\" style=\"--c:#993556;--cl:#FBEAF0\">\n      <header class=\"inst-h\">\n        <b>单簧管</b><span class=\"en\">Clarinet</span>\n        <span class=\"pill mono\">D3–B♭6</span>\n        <span class=\"pill\">3.7 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"tch\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>单簧片 + 圆柱木管</dd></div><div><dt>起音</dt><dd>40 ms</dd></div><div><dt>谐波</dt><dd>奇次泛音为主 → 空腔感</dd></div><div><dt>物理</dt><dd>管长 66 cm；降 B 调，记谱比实际高大二度</dd></div><div><dt>限制</dt><dd>三个音区音色不连续</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>猫、夜色、爵士、滑音里的笑</span></p>\n          <p><i>特点</i><span>全音域音量不均：低音（chalumeau）厚、中音（clarion）亮、超高音尖——等于三个乐器装在一根管里。</span></p>\n          <p><i>用它</i><span>低音区铺底（很难得）、滑音、爵士。</span></p>\n          <p class=\"neg\"><i>别用</i><span>跨音区的连续跑动会有\"断层\"，听着像换了个乐器。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-overblow\">超吹</a><a href=\"#t-woodGliss\">管上滑音</a><a href=\"#t-slapTongue\">弹舌</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"bassoon\" style=\"--c:#993556;--cl:#FBEAF0\">\n      <header class=\"inst-h\">\n        <b>巴松</b><span class=\"en\">Bassoon</span>\n        <span class=\"pill mono\">B♭1–E5</span>\n        <span class=\"pill\">3.5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"hot\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"tch\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:35.6%\"></i></span>\n      <b>0.3–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>双簧片 + 2.5 m 折叠木管</dd></div><div><dt>起音</dt><dd>60 ms</dd></div><div><dt>谐波</dt><dd>低中频厚，带木头味</dd></div><div><dt>物理</dt><dd>管长 2.5 m，折成两截</dd></div><div><dt>限制</dt><dd>记谱比实际高八度；高音区紧张</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>老人、笨拙的温柔、喜剧、森林</span></p>\n          <p><i>特点</i><span>木管组的地基，鼻音里带木头味；断奏时有天然的滑稽感——它一个人就能演喜剧。</span></p>\n          <p><i>用它</i><span>低音线、喜剧角色、笨拙的温柔。</span></p>\n          <p class=\"neg\"><i>别用</i><span>C5 以上紧张，别久留。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-singleTongue\">单吐</a><a href=\"#t-multiphonic\">和音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>换气这件事，决定了木管的句子形状</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">所有管乐（包括人声）都必须换气，这在本页的图上是看不见的，但它比音域更影响写法：</p>\n    <ul class=\"plain\">\n      <li><b>句子的长度 = 一口气的长度。</b>中速下大约 8–12 秒。写成 20 秒不换气的长句，演奏者只能偷偷断，断在哪里你控制不了。</li>\n      <li><b>换气口是天然的\"标点\"。</b>想让一句听起来\"说完了\"，就在那里留半拍；想让它\"没说完\"，就别留。</li>\n      <li><b>弦乐没有这个问题</b>（弓可以换，声音不断），所以弦乐能写连绵的长线，木管不能——这是两组最本质的差别。</li>\n    </ul>\n    <div class=\"note\">一个可操作的检查：把你写的木管旋律<b>唱一遍</b>。唱不下去的地方，就是它换气的地方，也是听众听到\"断句\"的地方。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-sax",
          "num": "07",
          "title": "萨克斯：铜管的身子，木管的心",
          "lead": "萨克斯用铜做管、用单簧片发声，所以它是\"铜管的音量 + 木管的连奏\"。这一族内部只差音高，四件是同一件乐器放大四次。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"sax\">萨克斯用<b>铜</b>做管、用<b>单簧片</b>发声，所以它是\"铜管的音量 + 木管的连奏\"。这一族内部只差音高，四件是同一件乐器放大四次。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>四支萨克斯的音域覆盖</h3>\n    <div data-fam-chart=\"sax\" style=\"--c: #D85A30; --cl: #FAECE7;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 170\" role=\"img\" aria-label=\"萨克斯 · 铜管的身子木管的心音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"246\" y1=\"10\" x2=\"246\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"370\" y1=\"10\" x2=\"370\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"494\" y1=\"10\" x2=\"494\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"618\" y1=\"10\" x2=\"618\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">高音萨克斯</text><rect x=\"328.7\" y=\"22.5\" width=\"330.7\" height=\"15\" rx=\"7.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"328.7\" y=\"22.5\" width=\"289.3\" height=\"15\" rx=\"7.5\" fill=\"#D85A30\"></rect><text x=\"473.3\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">A♭3–C6</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">中音萨克斯</text><rect x=\"256.3\" y=\"54.5\" width=\"330.7\" height=\"15\" rx=\"7.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"256.3\" y=\"54.5\" width=\"289.3\" height=\"15\" rx=\"7.5\" fill=\"#D85A30\"></rect><text x=\"401.0\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D♭3–F5</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">次中音萨克斯</text><rect x=\"204.7\" y=\"86.5\" width=\"330.7\" height=\"15\" rx=\"7.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"204.7\" y=\"86.5\" width=\"289.3\" height=\"15\" rx=\"7.5\" fill=\"#D85A30\"></rect><text x=\"349.3\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">A♭2–C5</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">上低音萨克斯</text><rect x=\"132.3\" y=\"118.5\" width=\"330.7\" height=\"15\" rx=\"7.5\" fill=\"#FAECE7\" stroke=\"#D85A30\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"132.3\" y=\"118.5\" width=\"289.3\" height=\"15\" rx=\"7.5\" fill=\"#D85A30\"></rect><text x=\"277.0\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D♭2–F4</text><line x1=\"122\" y1=\"148\" x2=\"742\" y2=\"148\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"246\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"370\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"494\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"618\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"742\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">四支是同一件乐器放大四次：高音 → 中音 → 次中音 → 上低音，每级低四度左右。\n      所以\"换一支萨克斯\"本质上是<b>换八度</b>，音色逻辑完全一样——这一点和提琴一家正好相反。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"sopsax\" style=\"--c:#D85A30;--cl:#FAECE7\">\n      <header class=\"inst-h\">\n        <b>高音萨克斯</b><span class=\"en\">Soprano Sax</span>\n        <span class=\"pill mono\">A♭3–E6</span>\n        <span class=\"pill\">2.7 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>单簧片 + 锥形铜管</dd></div><div><dt>起音</dt><dd>25 ms</dd></div><div><dt>谐波</dt><dd>富、带金属亮，略像双簧管</dd></div><div><dt>物理</dt><dd>直管，展开管长约 0.7 m；降 B 调，记谱比实际高大二度</dd></div><div><dt>限制</dt><dd>音准难控，容易\"飘\"</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>孤独的领奏、教堂、远处的哭</span></p>\n          <p><i>特点</i><span>四件里最像人声高音的一支，也最难吹准——所以它一出来就有\"紧张感\"。</span></p>\n          <p><i>用它</i><span>独奏、需要\"绷着\"的旋律。</span></p>\n          <p class=\"neg\"><i>别用</i><span>长音容易偏高，垫底和声不要用它。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-altissimo\">超高音</a><a href=\"#t-saxBend\">弯音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"altosax\" style=\"--c:#D85A30;--cl:#FAECE7\">\n      <header class=\"inst-h\">\n        <b>中音萨克斯</b><span class=\"en\">Alto Sax</span>\n        <span class=\"pill mono\">D♭3–A5</span>\n        <span class=\"pill\">2.7 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>单簧片 + 锥形铜管</dd></div><div><dt>起音</dt><dd>25 ms</dd></div><div><dt>谐波</dt><dd>富、带金属亮</dd></div><div><dt>物理</dt><dd>展开管长约 1.2 m；降 E 调，记谱比实际高小六度</dd></div><div><dt>限制</dt><dd>中频极满，容易盖住人声</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>夜、雨、霓虹、欲言又止</span></p>\n          <p><i>特点</i><span>铜管的音量 + 木管的连奏，是\"最像人声的管乐\"——所以它天然适合替人声回答问题。</span></p>\n          <p><i>用它</i><span>独奏、副歌对答、Solo 段。</span></p>\n          <p class=\"neg\"><i>别用</i><span>和人声同区会打架，要么让开，要么就让它当主角。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-subtone\">气声低音</a><a href=\"#t-slapTongue\">弹舌</a><a href=\"#t-saxBend\">弯音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"tenorsax\" style=\"--c:#D85A30;--cl:#FAECE7\">\n      <header class=\"inst-h\">\n        <b>次中音萨克斯</b><span class=\"en\">Tenor Sax</span>\n        <span class=\"pill mono\">A♭2–E5</span>\n        <span class=\"pill\">2.7 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:46.9%\"></i></span>\n      <b>0.5–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>单簧片 + 锥形铜管</dd></div><div><dt>起音</dt><dd>25 ms</dd></div><div><dt>谐波</dt><dd>比中音更\"沙\"，气声更多</dd></div><div><dt>物理</dt><dd>展开管长约 1.5 m；降 B 调，记谱比实际高大九度</dd></div><div><dt>限制</dt><dd>低音区气息消耗大</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>老电影、深夜电台、一个人的吧台</span></p>\n          <p><i>特点</i><span>比中音低四度，音色更粗、更有\"沙\"，是流行与 R&amp;B 里最常听见的那支。</span></p>\n          <p><i>用它</i><span>抒情独奏、副歌加厚。</span></p>\n          <p class=\"neg\"><i>别用</i><span>低音区（Ab2–Db3）声音发散，别用来扛低音。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-subtone\">气声低音</a><a href=\"#t-growl\">咆哮</a><a href=\"#t-saxBend\">弯音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"barisax\" style=\"--c:#D85A30;--cl:#FAECE7\">\n      <header class=\"inst-h\">\n        <b>上低音萨克斯</b><span class=\"en\">Baritone Sax</span>\n        <span class=\"pill mono\">D♭2–A4</span>\n        <span class=\"pill\">2.7 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:2.5%;width:35.0%\"></i></span>\n      <b>0.4–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>单簧片 + 更粗的锥形管</dd></div><div><dt>起音</dt><dd>35 ms</dd></div><div><dt>谐波</dt><dd>低频厚，带\"吼\"</dd></div><div><dt>物理</dt><dd>展开管长约 2 m，盘绕成一个大 U；降 E 调，记谱比实际高大十三度</dd></div><div><dt>限制</dt><dd>重、费气，快速乐句吃力</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>低频的咆哮、街头、走路的重量</span></p>\n          <p><i>特点</i><span>能当低音用（和贝斯同区），所以它是\"低音 + 咆哮\"的合体，Motown 的招牌。</span></p>\n          <p><i>用它</i><span>低音 riff、和贝斯叠、给副歌加重量。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别写快速琶音，它跑不动。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-growl\">咆哮</a><a href=\"#t-subtone\">气声低音</a></p></article>",
              "kind": "repeat"
            }
          ]
        },
        {
          "id": "s-brass",
          "num": "08",
          "title": "铜管族：嘴唇就是簧片",
          "lead": "铜管全部靠嘴唇振动发声，所以它们的音域严格由管长决定：管长翻倍低一个八度，这四件的高低关系几乎是物理定律。起音跨度很大——小号 20 ms，大号 80 ms，越低的管子越慢。这一族的共同优势是音量，共同短板是跑不快、停不下。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"brass\">铜管全部靠<b>嘴唇振动</b>发声，所以它们的音域严格由<b>管长</b>决定：管长翻倍低一个八度，这四件的高低关系几乎是物理定律。起音跨度很大——小号 20 ms，大号 80 ms，<b>越低的管子越慢</b>。这一族的共同优势是<b>音量</b>，共同短板是<b>跑不快、停不下</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>四件铜管的音域覆盖</h3>\n    <div data-fam-chart=\"brass\" style=\"--c: #A32D2D; --cl: #FCEBEB;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 170\" role=\"img\" aria-label=\"铜管族音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"225.33333333333331\" y1=\"10\" x2=\"225.33333333333331\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"328.66666666666663\" y1=\"10\" x2=\"328.66666666666663\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"432\" y1=\"10\" x2=\"432\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"535.3333333333333\" y1=\"10\" x2=\"535.3333333333333\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"638.6666666666667\" y1=\"10\" x2=\"638.6666666666667\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"144\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">小号</text><rect x=\"363.1\" y=\"22.5\" width=\"292.8\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"363.1\" y=\"22.5\" width=\"275.6\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"500.9\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E3–C6</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">圆号</text><rect x=\"320.1\" y=\"54.5\" width=\"258.3\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"320.1\" y=\"54.5\" width=\"232.5\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"436.3\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">B2–D5</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">长号</text><rect x=\"259.8\" y=\"86.5\" width=\"258.3\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"259.8\" y=\"86.5\" width=\"215.3\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"367.4\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E2–F4</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">大号</text><rect x=\"139.2\" y=\"118.5\" width=\"335.8\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"139.2\" y=\"118.5\" width=\"172.2\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"225.3\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D1–B♭2</text><line x1=\"122\" y1=\"148\" x2=\"742\" y2=\"148\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"225.33333333333331\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"328.66666666666663\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"432\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"535.3333333333333\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"638.6666666666667\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"742\" y=\"164\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">铜管的音域由<b>管长</b>死锁：小号 1.48m、圆号 3.7m、长号 2.7m、大号 5.5m。\n      管长翻倍低一个八度，所以这四件的高低关系几乎是物理定律，不是传统。\n      另一件看不见的事：<b>起音 20–80 ms，而且越低的管子越慢</b>——圆号与长号永远\"晚半拍\"到，\n      写快了就只剩一片\"噗\"。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"trumpet\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>小号</b><span class=\"en\">Trumpet</span>\n        <span class=\"pill mono\">E3–D6</span>\n        <span class=\"pill\">2.8 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:46.9%\"></i></span>\n      <b>0.5–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>唇振 + 1.48 m 铜管</dd></div><div><dt>起音</dt><dd>20 ms</dd></div><div><dt>谐波</dt><dd>强 2、3 次泛音，亮而硬</dd></div><div><dt>物理</dt><dd>管长 1.48 m；降 B 调，记谱比实际高大二度</dd></div><div><dt>限制</dt><dd>高音全靠体力，连续吹会垮</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>宣告、太阳、军号、胜利那一下</span></p>\n          <p><i>特点</i><span>铜管里最亮的一支，起音快、指向性强——它一响就是\"注意我\"，没有中间态。</span></p>\n          <p><i>用它</i><span>主题宣告、副歌提亮、拉丁与放克的短句。</span></p>\n          <p class=\"neg\"><i>别用</i><span>C6 以上靠硬顶，别写成连续长句。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-harmonMute\">哈蒙弱音器</a><a href=\"#t-straightMute\">直筒弱音器</a><a href=\"#t-rip\">冲高音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"horn\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>圆号</b><span class=\"en\">French Horn</span>\n        <span class=\"pill mono\">B2–F5</span>\n        <span class=\"pill\">2.5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:35.6%\"></i></span>\n      <b>0.3–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>唇振 + 3.7 m 盘管</dd></div><div><dt>起音</dt><dd>60 ms</dd></div><div><dt>谐波</dt><dd>柔和、少高频，能融进任何组</dd></div><div><dt>物理</dt><dd>管长 3.7 m；F 调，记谱比实际高纯五度</dd></div><div><dt>限制</dt><dd>起音慢，快速音型糊</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>森林、远山、呼唤、雾里的号角</span></p>\n          <p><i>特点</i><span>音色圆、能融进任何组，所以它是\"胶水\"不是主角：它让别人的声音听起来更厚。</span></p>\n          <p><i>用它</i><span>中声部连接、远景、庄严的铺底。</span></p>\n          <p class=\"neg\"><i>别用</i><span>起音慢，别写快速音型。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-stopped\">手塞喇叭口</a><a href=\"#t-lipGliss\">号嘴滑音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"trombone\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>长号</b><span class=\"en\">Trombone</span>\n        <span class=\"pill mono\">E2–B♭4</span>\n        <span class=\"pill\">2.5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:35.6%\"></i></span>\n      <b>0.3–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>唇振 + 滑管</dd></div><div><dt>起音</dt><dd>40 ms</dd></div><div><dt>谐波</dt><dd>饱满，中低频厚</dd></div><div><dt>物理</dt><dd>滑管全长 2.7 m；次中音长号</dd></div><div><dt>限制</dt><dd>没有按键，音准全靠耳朵</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>庄严、神的低音、滑稽的滑音</span></p>\n          <p><i>特点</i><span>铜管里唯一天生能连续滑音的（滑管无品），所以它既能\"哭\"也能\"摔一跤\"。</span></p>\n          <p><i>用它</i><span>低音和声、圣咏、爵士的滑稽滑音。</span></p>\n          <p class=\"neg\"><i>别用</i><span>快速半音阶很难，别写。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-lipGliss\">号嘴滑音</a><a href=\"#t-plunger\">塞子弱音器</a><a href=\"#t-fall\">下坠音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"tuba\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>大号</b><span class=\"en\">Tuba</span>\n        <span class=\"pill mono\">D1–F4</span>\n        <span class=\"pill\">3.3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"hot\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"tch\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"tch\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.6%;width:23.4%\"></i></span>\n      <b>0.25–4</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>唇振 + 5.5 m 管</dd></div><div><dt>起音</dt><dd>80 ms</dd></div><div><dt>谐波</dt><dd>基频强，泛音少 → 只听得见\"低\"</dd></div><div><dt>物理</dt><dd>管长 5.5 m；最低音比四弦贝斯还低一个大二度</dd></div><div><dt>限制</dt><dd>极费气，慢</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>重量、地板、笨重的温柔</span></p>\n          <p><i>特点</i><span>铜管的地基，能低到 D1；它一响，整个和声\"落地\"。</span></p>\n          <p><i>用它</i><span>低音根音、幽默、给庄严加重量。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别指望它跑动，也别让它单独扛旋律。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-fall\">下坠音</a><a href=\"#t-tripleTongue\">三吐</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>铜管写作的三条硬约束</h3>\n    <ul class=\"plain\">\n      <li><b>不能无限长。</b>高音区靠唇部肌肉硬顶，连续四小节以上的高音，职业乐手也要掉。</li>\n      <li><b>快起来代价大。</b>起音 20–80 ms，而且每个音都要嘴唇重新起振——越低的管子越难快。\n        所以铜管写密集音型，实际听到的是\"一片噗\"而不是\"一串音\"。这也是它听起来庄严的物理原因：<b>它跑不动</b>。</li>\n      <li><b>音量不可细调。</b>铜管的弱奏仍然很响，所以\"让铜管轻一点\"往往只能<b>减人</b>（少一支），不能减力。</li>\n    </ul>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-perc",
          "num": "09",
          "title": "打击：有音高的那一半",
          "lead": "打击乐分成两个世界：有音高（能写旋律、能写和声）与无音高（只能写时间）。这一节只收有音高的——无音高的部分归乐理课的节奏与律动。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"perc\">打击乐分成两个世界：<b>有音高</b>（能写旋律、能写和声）与<b>无音高</b>（只能写时间）。这一节只收有音高的——无音高的部分归乐理课的节奏与律动。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三件有音高打击的音域</h3>\n    <div data-fam-chart=\"perc\" style=\"--c: #3B6D11; --cl: #EAF3DE;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 138\" role=\"img\" aria-label=\"打击 · 有音高的那些音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"112\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"246\" y1=\"10\" x2=\"246\" y2=\"112\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"370\" y1=\"10\" x2=\"370\" y2=\"112\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"494\" y1=\"10\" x2=\"494\" y2=\"112\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"618\" y1=\"10\" x2=\"618\" y2=\"112\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"112\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">定音鼓</text><rect x=\"142.7\" y=\"22.5\" width=\"196.3\" height=\"15\" rx=\"7.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"142.7\" y=\"22.5\" width=\"196.3\" height=\"15\" rx=\"7.5\" fill=\"#3B6D11\"></rect><text x=\"240.8\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D2–A3</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">马林巴</text><rect x=\"122.0\" y=\"54.5\" width=\"620.0\" height=\"15\" rx=\"7.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"246.0\" y=\"54.5\" width=\"372.0\" height=\"15\" rx=\"7.5\" fill=\"#3B6D11\"></rect><text x=\"432.0\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C3–C6</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">颤音琴</text><rect x=\"297.7\" y=\"86.5\" width=\"372.0\" height=\"15\" rx=\"7.5\" fill=\"#EAF3DE\" stroke=\"#3B6D11\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"297.7\" y=\"86.5\" width=\"341.0\" height=\"15\" rx=\"7.5\" fill=\"#3B6D11\"></rect><text x=\"468.2\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">F3–D6</text><line x1=\"122\" y1=\"116\" x2=\"742\" y2=\"116\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"246\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"370\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"494\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"618\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"742\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">定音鼓四只鼓合起来只有 D2–A3（<b>一个八度加纯五度</b>），单只鼓能拧的范围约一个小六度——\n      它是<b>和声的工具</b>，不是旋律的。\n      马林巴 C2–C7 才是这一组里真正能\"写旋律\"的那件，颤音琴则是\"写气氛\"的那件。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div data-fam-cards=\"perc\"><article class=\"inst\" data-inst=\"timpani\" style=\"--c:#3B6D11;--cl:#EAF3DE\">\n      <header class=\"inst-h\">\n        <b>定音鼓</b><span class=\"en\">Timpani</span>\n        <span class=\"pill mono\">D2–A3</span>\n        <span class=\"pill\">1.6 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.6%;width:35.9%\"></i></span>\n      <b>0.25–6</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>铜碗 + 小牛皮 / 塑皮 + 毡槌</dd></div><div><dt>起音</dt><dd>3 ms</dd></div><div><dt>谐波</dt><dd>非谐波，靠鼓面张力定音</dd></div><div><dt>物理</dt><dd>鼓面 60–80 cm；一套 4 只约 D2–A3</dd></div><div><dt>限制</dt><dd>一只鼓只有一个音，换音要拧</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>雷、命运、心跳突然加速</span></p>\n          <p><i>特点</i><span>有明确音高的鼓，还带滚奏（roll）——它是\"持续的威胁\"，不是一下子的响。</span></p>\n          <p><i>用它</i><span>强调、转折、渐强、给和声钉一个低音。</span></p>\n          <p class=\"neg\"><i>别用</i><span>调音之外别指望它写旋律，音与音之间没有级进感。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-roll\">滚奏</a><a href=\"#t-timpaniGliss\">定音鼓滑音</a><a href=\"#t-muffledHit\">闷击</a></p></article><article class=\"inst\" data-inst=\"marimba\" style=\"--c:#3B6D11;--cl:#EAF3DE\">\n      <header class=\"inst-h\">\n        <b>马林巴</b><span class=\"en\">Marimba</span>\n        <span class=\"pill mono\">C2–C7</span>\n        <span class=\"pill\">5 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"tch\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>红木 / 合成音条 + 管状共鸣器</dd></div><div><dt>起音</dt><dd>2 ms</dd></div><div><dt>谐波</dt><dd>基频强；四次泛音被刻意调准</dd></div><div><dt>物理</dt><dd>5 个八度；最低音条长 60 cm</dd></div><div><dt>限制</dt><dd>四槌才能弹和声，跨度有限</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>木头的雨、客厅、温柔的攻击</span></p>\n          <p><i>特点</i><span>有音高、有颗粒、衰减中等——打击组里唯一能\"写旋律\"又不刺耳的。</span></p>\n          <p><i>用它</i><span>旋律、分解和弦、给安静段落加一点动。</span></p>\n          <p class=\"neg\"><i>别用</i><span>低音区衰减太快，撑不住和声底。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-fourMallet\">四槌</a><a href=\"#t-edgeStrike\">边缘击键</a><a href=\"#t-malletHard\">硬槌</a></p></article><article class=\"inst\" data-inst=\"vibes\" style=\"--c:#3B6D11;--cl:#EAF3DE\">\n      <header class=\"inst-h\">\n        <b>颤音琴</b><span class=\"en\">Vibraphone</span>\n        <span class=\"pill mono\">F3–F6</span>\n        <span class=\"pill\">3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:2.5%;width:47.5%\"></i></span>\n      <b>0.4–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>铝音条 + 金属共鸣管 + 马达扇</dd></div><div><dt>起音</dt><dd>2 ms</dd></div><div><dt>谐波</dt><dd>纯，几乎只有基频</dd></div><div><dt>物理</dt><dd>3 个八度；马达让共鸣管周期性开合</dd></div><div><dt>限制</dt><dd>延音长，密集音符会糊</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>冷光、悬置、回忆、医院走廊</span></p>\n          <p><i>特点</i><span>马达让音\"抖\"，加上长延音，是\"会呼吸的金属\"——它最适合表现\"时间停住了\"。</span></p>\n          <p><i>用它</i><span>氛围、悬置、爵士的慢速和声。</span></p>\n          <p class=\"neg\"><i>别用</i><span>快曲子会糊成一片，踏板要一直踩放。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-vibesMotor\">颤音琴马达</a><a href=\"#t-bowedVibes\">弓拉金属键</a></p></article></div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>没有音高的那些，一样要算参数</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>它们不进音域图（因为没有\"音高\"这个维度），但在编曲里占的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>频段</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>和</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>时间</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>乐器</th><th>频段</th><th>它在编曲里干什么</th><th>一句话</th></tr>",
              "rows": [
                "<td><b>架子鼓</b> <span class=\"mini\">Drum Kit</span></td>\n        <td class=\"mono\">20 Hz – 15 kHz</td><td>定义律动与段落边界</td><td class=\"mini\">踩镲的密度就是\"这首歌多急\"的直接读数</td>",
                "<td><b>手鼓 / 箱鼓</b> <span class=\"mini\">Cajon</span></td>\n        <td class=\"mono\">60 Hz – 8 kHz</td><td>不插电的鼓</td><td class=\"mini\">一个箱子里同时有\"低音\"和\"响弦\"，是本页最便宜的编制</td>",
                "<td><b>铃鼓 / 沙锤</b> <span class=\"mini\">Tambourine</span></td>\n        <td class=\"mono\">2 kHz – 16 kHz</td><td>高频的时间感</td><td class=\"mini\">它不增加音量，只让节奏\"变清楚\"</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>一个实用判据：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>鼓决定\"多急\"，镲决定\"多亮\"，贝斯决定\"多重\"。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>三件事各归各的乐器，别指望一件乐器同时给三样。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-voice",
          "num": "10",
          "title": "人声：六把尺子",
          "lead": "人声是所有乐器的参照物：其他乐器\"像人声\"才动人。所以这一族要单独量一遍——写旋律时先想\"这句谁唱得了\"，再去分配乐器。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"voice\">人声是所有乐器的参照物：<b>其他乐器\"像人声\"才动人</b>。所以这一族要单独量一遍——写旋律时先想\"这句谁唱得了\"，再去分配乐器。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>六种声部的音域覆盖</h3>\n    <div data-fam-chart=\"voice\" style=\"--c: #3D5A80; --cl: #E7EDF4;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 234\" role=\"img\" aria-label=\"人声 · 六把尺子音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"277\" y1=\"10\" x2=\"277\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"432\" y1=\"10\" x2=\"432\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"587\" y1=\"10\" x2=\"587\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男低音</text><rect x=\"173.7\" y=\"22.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"212.4\" y=\"22.5\" width=\"219.6\" height=\"15\" rx=\"7.5\" fill=\"#3D5A80\"></rect><text x=\"322.2\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">G2–C4</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男中音</text><rect x=\"238.3\" y=\"54.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"264.1\" y=\"54.5\" width=\"219.6\" height=\"15\" rx=\"7.5\" fill=\"#3D5A80\"></rect><text x=\"373.9\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">B2–E4</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">男高音</text><rect x=\"277.0\" y=\"86.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"328.7\" y=\"86.5\" width=\"219.6\" height=\"15\" rx=\"7.5\" fill=\"#3D5A80\"></rect><text x=\"438.5\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E3–A4</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女低音</text><rect x=\"341.6\" y=\"118.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"393.3\" y=\"118.5\" width=\"219.6\" height=\"15\" rx=\"7.5\" fill=\"#3D5A80\"></rect><text x=\"503.0\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">A3–D5</text><text x=\"116\" y=\"162\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女中音</text><rect x=\"393.3\" y=\"150.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"419.1\" y=\"150.5\" width=\"232.5\" height=\"15\" rx=\"7.5\" fill=\"#3D5A80\"></rect><text x=\"535.3\" y=\"161.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">B3–F5</text><text x=\"116\" y=\"194\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">女高音</text><rect x=\"432.0\" y=\"182.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#E7EDF4\" stroke=\"#3D5A80\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"483.7\" y=\"182.5\" width=\"219.6\" height=\"15\" rx=\"7.5\" fill=\"#3D5A80\"></rect><text x=\"593.5\" y=\"193.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">E4–A5</text><line x1=\"122\" y1=\"212\" x2=\"742\" y2=\"212\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"277\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"432\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"587\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"742\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">六条几乎首尾相接地从男低的 E2 铺到女高的 C6——<b>人声整体只有三个半八度</b>，比钢琴窄一倍还多。\n      但所有乐器都在模仿它。原因不在音域，在<b>共振峰</b>：只有人声能靠改变口腔形状，在同一个音高上换元音。\n      乐器做不到这件事，所以\"像人声\"永远是最高评价。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"bass\" style=\"--c:#3D5A80;--cl:#E7EDF4\">\n      <header class=\"inst-h\">\n        <b>男低音</b><span class=\"en\">Bass</span>\n        <span class=\"pill mono\">E2–E4</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:29.4%\"></i></span>\n      <b>0.3–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>声带 + 胸腔共鸣</dd></div><div><dt>起音</dt><dd>50 ms</dd></div><div><dt>谐波</dt><dd>低共振峰强，元音偏暗</dd></div><div><dt>物理</dt><dd>声带 1.5–2 cm；靠气息与共鸣腔</dd></div><div><dt>限制</dt><dd>换气；高音靠训练，不是靠喊</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>稳、父辈、地基、说话不用大声</span></p>\n          <p><i>特点</i><span>音域只有两个八度，但低频的\"信任感\"没人能替。</span></p>\n          <p><i>用它</i><span>低音铺底、念白、合唱的根。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别写连续高音，那不是他的活。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-chest\">胸声</a><a href=\"#t-hum\">哼鸣</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"baritone\" style=\"--c:#3D5A80;--cl:#E7EDF4\">\n      <header class=\"inst-h\">\n        <b>男中音</b><span class=\"en\">Baritone</span>\n        <span class=\"pill mono\">A2–A4</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:29.4%\"></i></span>\n      <b>0.3–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>声带 + 胸腔与口腔共鸣</dd></div><div><dt>起音</dt><dd>45 ms</dd></div><div><dt>谐波</dt><dd>共振峰居中，最\"像说话\"</dd></div><div><dt>物理</dt><dd>声带 1.5–2 cm</dd></div><div><dt>限制</dt><dd>换气</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>叙述者、讲故事的人、普通人的心事</span></p>\n          <p><i>特点</i><span>流行男声的默认档位：说话区与歌唱区几乎重合，所以\"像在说\"是最自然的唱法。</span></p>\n          <p><i>用它</i><span>主歌叙述、需要可信度的段落。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别硬写 C5 以上的持续音——那是男高音的领地。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-chest\">胸声</a><a href=\"#t-vocalGrowl\">嘶吼与喊嗓</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"tenor\" style=\"--c:#3D5A80;--cl:#E7EDF4\">\n      <header class=\"inst-h\">\n        <b>男高音</b><span class=\"en\">Tenor</span>\n        <span class=\"pill mono\">C3–C5</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"tch\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:29.4%\"></i></span>\n      <b>0.3–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>声带 + 头腔共鸣为主</dd></div><div><dt>起音</dt><dd>40 ms</dd></div><div><dt>谐波</dt><dd>高共振峰被强化，\"亮\"</dd></div><div><dt>物理</dt><dd>声带 1.5–2 cm</dd></div><div><dt>限制</dt><dd>高音靠换声区过渡，硬顶会破</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>燃烧、告白、把话喊出来</span></p>\n          <p><i>特点</i><span>从 C4 往上才开始\"发光\"，所以写他的旋律要敢往上走，停在低音区等于浪费。</span></p>\n          <p><i>用它</i><span>副歌、需要\"顶上去\"的地方。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别让他一路在 E3–G3 徘徊，那是男中音的位置。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-headMix\">头声与混声</a><a href=\"#t-vocalGliss\">人声滑音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"alto\" style=\"--c:#3D5A80;--cl:#E7EDF4\">\n      <header class=\"inst-h\">\n        <b>女低音</b><span class=\"en\">Alto</span>\n        <span class=\"pill mono\">F3–F5</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:29.4%\"></i></span>\n      <b>0.3–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>声带 + 胸腔与口腔共鸣</dd></div><div><dt>起音</dt><dd>45 ms</dd></div><div><dt>谐波</dt><dd>中低共振峰厚，暗而稳</dd></div><div><dt>物理</dt><dd>声带 1.2–1.6 cm</dd></div><div><dt>限制</dt><dd>换气</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>厚、稳、母亲、不张扬的暖</span></p>\n          <p><i>特点</i><span>女声里的\"低音提琴\"：不抢，但一撤走整段就空。</span></p>\n          <p><i>用它</i><span>和声的中低层、对唱里的\"稳\"那一边。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别把它当女高音用，高音会紧。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-chest\">胸声</a><a href=\"#t-spoken\">念白</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"mezzo\" style=\"--c:#3D5A80;--cl:#E7EDF4\">\n      <header class=\"inst-h\">\n        <b>女中音</b><span class=\"en\">Mezzo</span>\n        <span class=\"pill mono\">A3–A5</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:29.4%\"></i></span>\n      <b>0.3–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>声带 + 混合共鸣</dd></div><div><dt>起音</dt><dd>45 ms</dd></div><div><dt>谐波</dt><dd>共振峰可调范围大，音色最多变</dd></div><div><dt>物理</dt><dd>声带 1.2–1.6 cm</dd></div><div><dt>限制</dt><dd>换气</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>欲言又止、暧昧、说了一半的话</span></p>\n          <p><i>特点</i><span>音色最多变的一档：能压暗当女低，也能提亮当女高，所以它最适合\"转身\"。</span></p>\n          <p><i>用它</i><span>主歌的叙述、副歌前的抬升。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别让它一直在极限高音，会失去那份\"中间感\"。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-headMix\">头声与混声</a><a href=\"#t-stacked\">叠录和声</a><a href=\"#t-vocalGliss\">人声滑音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"soprano\" style=\"--c:#3D5A80;--cl:#E7EDF4\">\n      <header class=\"inst-h\">\n        <b>女高音</b><span class=\"en\">Soprano</span>\n        <span class=\"pill mono\">C4–C6</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"tch\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:29.4%\"></i></span>\n      <b>0.3–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>声带 + 头腔共鸣为主</dd></div><div><dt>起音</dt><dd>35 ms</dd></div><div><dt>谐波</dt><dd>高共振峰极强，穿透一切</dd></div><div><dt>物理</dt><dd>声带 1.2–1.6 cm</dd></div><div><dt>限制</dt><dd>高音耗气，长句要留换气口</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>光、穿破、祈祷、不需要扩音</span></p>\n          <p><i>特点</i><span>天然能\"穿过\"整个乐队，所以它一开口，编曲必须让路。</span></p>\n          <p><i>用它</i><span>副歌最高点、结尾的升华。</span></p>\n          <p class=\"neg\"><i>别用</i><span>整首停在高区会疲劳，高音要\"省着用\"。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-falsetto\">假声</a><a href=\"#t-vocalVibrato\">人声颤音</a><a href=\"#t-runs\">转音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<p>写旋律前先问：这句谁唱得了</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>症状</th><th>真正的原因</th><th>改法</th></tr>",
              "rows": [
                "<td>副歌\"喊不上去\"</td><td>整首的舒适区压在说话音高，副歌突然跳五度</td><td>主歌就往上挪两度，把落差摊平</td>",
                "<td>歌手唱两句就要断</td><td>句子长过一口气（8–12 秒）</td><td>在句中留半拍，让它成为\"标点\"而不是\"喘\"</td>",
                "<td>听着像在念，不像在唱</td><td>全曲音高都在 E3–A3 之间来回</td><td>至少让一句碰到高八度附近，给耳朵一个\"高点\"</td>",
                "<td>高音很紧、很挤</td><td>换声区（约 E4–A4）附近连续停留</td><td>快速通过那一段，别在那里写长音</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-folk",
          "num": "11",
          "title": "民族乐器：特别的是动作，不是音色",
          "lead": "民族乐器真正特别的地方不是音色，是它允许你做的动作：二胡没有指板所以能任意滑，古筝能按出五声之外的音，笛子靠一层膜改变泛音。学它们的音域只是入门，学它们的\"动作\"才是关键。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"folk\">民族乐器真正特别的地方不是音色，是<b>它允许你做的动作</b>：二胡没有指板所以能任意滑，古筝能按出五声之外的音，笛子靠一层膜改变泛音。学它们的音域只是入门，学它们的\"动作\"才是关键。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>六件民族乐器的音域覆盖</h3>\n    <div data-fam-chart=\"folk\" style=\"--c: #A32D2D; --cl: #FCEBEB;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 234\" role=\"img\" aria-label=\"民族乐器音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"225.33333333333331\" y1=\"10\" x2=\"225.33333333333331\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"328.66666666666663\" y1=\"10\" x2=\"328.66666666666663\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"432\" y1=\"10\" x2=\"432\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"535.3333333333333\" y1=\"10\" x2=\"535.3333333333333\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"638.6666666666667\" y1=\"10\" x2=\"638.6666666666667\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"208\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">二胡</text><rect x=\"345.9\" y=\"22.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"345.9\" y=\"22.5\" width=\"266.9\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"479.4\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D4–A6</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">琵琶</text><rect x=\"199.5\" y=\"54.5\" width=\"370.3\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"199.5\" y=\"54.5\" width=\"335.8\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"367.4\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">A2–C6</text><text x=\"116\" y=\"98\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">古筝</text><rect x=\"139.2\" y=\"86.5\" width=\"413.3\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"139.2\" y=\"86.5\" width=\"370.3\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"324.4\" y=\"97.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D2–A5</text><text x=\"116\" y=\"130\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">竹笛</text><rect x=\"345.9\" y=\"118.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"345.9\" y=\"118.5\" width=\"266.9\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"479.4\" y=\"129.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D4–A6</text><text x=\"116\" y=\"162\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">箫</text><rect x=\"345.9\" y=\"150.5\" width=\"223.9\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"345.9\" y=\"150.5\" width=\"189.4\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"440.6\" y=\"161.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">D4–C6</text><text x=\"116\" y=\"194\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">唢呐</text><rect x=\"311.4\" y=\"182.5\" width=\"310.0\" height=\"15\" rx=\"7.5\" fill=\"#FCEBEB\" stroke=\"#A32D2D\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"328.7\" y=\"182.5\" width=\"266.9\" height=\"15\" rx=\"7.5\" fill=\"#A32D2D\"></rect><text x=\"462.1\" y=\"193.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C4–G6</text><line x1=\"122\" y1=\"212\" x2=\"742\" y2=\"212\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"225.33333333333331\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"328.66666666666663\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"432\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"535.3333333333333\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"638.6666666666667\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"228\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">单看音域，它们和西洋乐器高度重合：二胡 ≈ 小提琴的中高段，竹笛 ≈ 长笛，唢呐 ≈ 小号。\n      所以\"民族乐器听起来不一样\"<b>不是音域的事</b>，是三件图上没有的事：\n      二胡<b>无指板</b>（能任意滑）、古筝<b>左手按音</b>（五声里做出半音）、笛子<b>贴膜</b>（多一层高频毛刺）。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"erhu\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>二胡</b><span class=\"en\">Erhu</span>\n        <span class=\"pill mono\">D4–D7</span>\n        <span class=\"pill\">3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.9%;width:48.1%\"></i></span>\n      <b>0.3–8</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>蛇皮琴筒 + 马尾弓 + 两根弦</dd></div><div><dt>起音</dt><dd>70 ms</dd></div><div><dt>谐波</dt><dd>近人声，鼻音重，缺高频</dd></div><div><dt>物理</dt><dd>琴筒 13 cm；无指板，弦悬空</dd></div><div><dt>限制</dt><dd>只有两根弦，音域靠换把</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>哭腔、北风、说书、一个人</span></p>\n          <p><i>特点</i><span>弦悬空、无指板，所以滑音与压揉最自由——它模仿人声比小提琴更彻底，连\"破音\"都能学。</span></p>\n          <p><i>用它</i><span>叙事、悲、说书式的长句。</span></p>\n          <p class=\"neg\"><i>别用</i><span>快速双音与和弦基本没有，别写。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-erhuVib\">二胡揉弦</a><a href=\"#t-erhuSlide\">二胡滑音</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"pipa\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>琵琶</b><span class=\"en\">Pipa</span>\n        <span class=\"pill mono\">A2–E6</span>\n        <span class=\"pill\">3.6 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:6.3%;width:81.3%\"></i></span>\n      <b>1–14</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>木背板 + 四弦 + 假甲</dd></div><div><dt>起音</dt><dd>1 ms</dd></div><div><dt>谐波</dt><dd>极亮、颗粒硬，衰减快</dd></div><div><dt>物理</dt><dd>四弦，24 品；抱奏</dd></div><div><dt>限制</dt><dd>和声靠扫弦，不能像吉他那样按</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>珠落玉盘、急促叙事、刀光</span></p>\n          <p><i>特点</i><span>轮指（tremolo）是它的招牌：一个音能被\"拉长成一条线\"，所以它能唱长句，也能砸。</span></p>\n          <p><i>用它</i><span>快速叙事、武曲、给安静段落一记\"脆\"。</span></p>\n          <p class=\"neg\"><i>别用</i><span>延音短，别指望它铺底。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-pipaTrem\">琵琶轮指</a><a href=\"#t-pipaSweep\">琵琶扫拂</a><a href=\"#t-pipaBend\">琵琶推拉弦</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"guzheng\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>古筝</b><span class=\"en\">Guzheng</span>\n        <span class=\"pill mono\">D2–D6</span>\n        <span class=\"pill\">4 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"tch\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:71.9%\"></i></span>\n      <b>0.5–12</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>桐木面板 + 钢丝尼龙弦 + 义甲</dd></div><div><dt>起音</dt><dd>1 ms</dd></div><div><dt>谐波</dt><dd>亮而厚，低音有\"嗡\"</dd></div><div><dt>物理</dt><dd>21 弦，五声定弦；每弦一个雁柱</dd></div><div><dt>限制</dt><dd>左手按音才能出半音，幅度有限</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>水、风、山、刀光</span></p>\n          <p><i>特点</i><span>五声定弦 + 左手按音，让它在\"五声的骨架\"上做出七声与滑音——这是它比钢琴更\"活\"的地方。</span></p>\n          <p><i>用它</i><span>刮奏（glissando）、流水、大段的\"扫\"</span></p>\n          <p class=\"neg\"><i>别用</i><span>复杂转调很麻烦，要重新定弦。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-guzhengTrem\">古筝摇指</a><a href=\"#t-guzhengPress\">古筝按滑音</a><a href=\"#t-guzhengGliss\">古筝刮奏</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"dizi\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>竹笛</b><span class=\"en\">Dizi</span>\n        <span class=\"pill mono\">D4–D7</span>\n        <span class=\"pill\">3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>竹管 + 笛膜</dd></div><div><dt>起音</dt><dd>30 ms</dd></div><div><dt>谐波</dt><dd>笛膜让高频带\"沙亮\"的毛刺</dd></div><div><dt>物理</dt><dd>管长 60 cm（曲笛）；膜孔贴芦苇膜</dd></div><div><dt>限制</dt><dd>必须换气；半音靠按孔与气息</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>田野、清晨、少年、风穿过竹林</span></p>\n          <p><i>特点</i><span>笛膜是它唯一的秘密：那层膜让声音带一层高频\"嗡\"，别的笛子都没有。</span></p>\n          <p><i>用它</i><span>明亮的长句、田园、给国风加\"透气感\"。</span></p>\n          <p class=\"neg\"><i>别用</i><span>低音区（D4–G4）费气且弱，别久留。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-diziTongue\">笛子吐音</a><a href=\"#t-diziGliss\">笛子历音</a><a href=\"#t-circular\">循环换气</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"xiao\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>箫</b><span class=\"en\">Xiao</span>\n        <span class=\"pill mono\">D4–E6</span>\n        <span class=\"pill\">2.2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:1.3%;width:30.0%\"></i></span>\n      <b>0.2–5</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>竹管（竖吹，无膜）</dd></div><div><dt>起音</dt><dd>60 ms</dd></div><div><dt>谐波</dt><dd>几乎全是气声，高频极弱</dd></div><div><dt>物理</dt><dd>管长 70 cm；U 型吹口</dd></div><div><dt>限制</dt><dd>音量小，必须安静才听得见</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>夜、月、独处、气声</span></p>\n          <p><i>特点</i><span>它的音量小到是一种\"姿态\"：箫一出来，整段音乐必须静下来，否则它就消失了。</span></p>\n          <p><i>用它</i><span>夜、独处、极安静的段落。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别放在满编的段落里，听不见。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-xiaoAiry\">箫气声</a><a href=\"#t-vibrato\">颤音（音高抖动）</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<article class=\"inst\" data-inst=\"suona\" style=\"--c:#A32D2D;--cl:#FCEBEB\">\n      <header class=\"inst-h\">\n        <b>唢呐</b><span class=\"en\">Suona</span>\n        <span class=\"pill mono\">B♭3–B♭6</span>\n        <span class=\"pill\">3 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"tch\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:3.1%;width:59.4%\"></i></span>\n      <b>0.5–10</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>木管 + 双簧 + 铜碗</dd></div><div><dt>起音</dt><dd>20 ms</dd></div><div><dt>谐波</dt><dd>极强、极亮，带金属\"炸\"</dd></div><div><dt>物理</dt><dd>管长 45 cm；铜碗扩声</dd></div><div><dt>限制</dt><dd>音量过大，室内必须控制</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>红白喜事、穿透、乡土、生猛</span></p>\n          <p><i>特点</i><span>音量最大的一件民族管乐，能压过整个乐队——它根本不需要扩音，这在今天反而成了特色。</span></p>\n          <p><i>用它</i><span>大红大悲、需要\"压过一切\"的瞬间。</span></p>\n          <p class=\"neg\"><i>别用</i><span>别整段用，它的存在感会盖掉所有细节。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-suonaKa\">咔腔</a><a href=\"#t-flutter\">花舌</a></p></article>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>写国风最容易犯的错：把民族乐器当\"音色插件\"</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">最常见的做法是：写一段完全西洋的旋律，然后把长笛换成竹笛、把小提琴换成二胡，以为就\"国风\"了。\n      结果听起来像\"外国人穿汉服\"——衣服对了，动作不对。</p>\n    <ul class=\"plain\">\n      <li><b>二胡的滑音是语法，不是装饰。</b>它没有指板，音与音之间可以连续过渡。写成跳进，等于放弃了它唯一的优势。</li>\n      <li><b>古筝的按音能造出五声之外的音。</b>这是它在五声定弦上做七声、做转调的唯一手段。只弹五声，就只是一台\"五声钢琴\"。</li>\n      <li><b>笛膜的高频毛刺是它的身份证。</b>去掉这层膜（比如用西洋长笛代替），最特征的那一点就没了。</li>\n      <li><b>留白比音符重要。</b>这些乐器的传统写法里，音与音之间的空白和音本身一样是内容。填满就变成\"民乐合奏曲\"。</li>\n    </ul>\n    <div class=\"note\">这条和作词课的古风两节是同一件事：<b>体裁是外套，手艺才是身子。</b>\n      换乐器＝换外套；换动作（滑音、按音、留白）才是换身子。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-elec",
          "num": "12",
          "title": "电声与合成：音域是设计出来的",
          "lead": "这一类没有\"物理尺寸\"，所以音域是设计出来的，不是造出来的。它们的真正参数不是音域，是包络（起音/衰减/延音/释放）——四个数字就能定义一件\"乐器\"。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\" data-fam-lead=\"elec\">这一类没有\"物理尺寸\"，所以音域是<b>设计出来的</b>，不是造出来的。它们的真正参数不是音域，是<b>包络</b>（起音/衰减/延音/释放）——四个数字就能定义一件\"乐器\"。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>两件\"没有物理尺寸\"的乐器</h3>\n    <div data-fam-chart=\"elec\" style=\"--c: #185FA5; --cl: #E6F1FB;\"><div class=\"swipe-top\">← 左右滑动看完整音域 →</div><div class=\"rchart-wrap\"><svg class=\"rchart\" viewBox=\"0 0 760 106\" role=\"img\" aria-label=\"电声与合成音域覆盖\"><line x1=\"122\" y1=\"10\" x2=\"122\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"199.5\" y1=\"10\" x2=\"199.5\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"277\" y1=\"10\" x2=\"277\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"354.5\" y1=\"10\" x2=\"354.5\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"432\" y1=\"10\" x2=\"432\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"509.5\" y1=\"10\" x2=\"509.5\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"587\" y1=\"10\" x2=\"587\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"664.5\" y1=\"10\" x2=\"664.5\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><line x1=\"742\" y1=\"10\" x2=\"742\" y2=\"80\" stroke=\"#E5E2D9\" stroke-width=\"1\"></line><text x=\"116\" y=\"34\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">合成器</text><rect x=\"122.0\" y=\"22.5\" width=\"620.0\" height=\"15\" rx=\"7.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"199.5\" y=\"22.5\" width=\"465.0\" height=\"15\" rx=\"7.5\" fill=\"#185FA5\"></rect><text x=\"432.0\" y=\"33.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C1–C7</text><text x=\"116\" y=\"66\" text-anchor=\"end\" font-size=\"12.5\" fill=\"#2C2C2A\">808 低音</text><rect x=\"199.5\" y=\"54.5\" width=\"155.0\" height=\"15\" rx=\"7.5\" fill=\"#E6F1FB\" stroke=\"#185FA5\" stroke-opacity=\".38\" stroke-width=\"1\"></rect><rect x=\"199.5\" y=\"54.5\" width=\"122.7\" height=\"15\" rx=\"7.5\" fill=\"#185FA5\"></rect><text x=\"260.9\" y=\"65.5\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#fff\" font-family=\"ui-monospace,monospace\">C1–G2</text><line x1=\"122\" y1=\"84\" x2=\"742\" y2=\"84\" stroke=\"#D6D2C6\"></line><text x=\"122\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C0</text><text x=\"199.5\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C1</text><text x=\"277\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C2</text><text x=\"354.5\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C3</text><text x=\"432\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C4</text><text x=\"509.5\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C5</text><text x=\"587\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C6</text><text x=\"664.5\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C7</text><text x=\"742\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#6F6C62\" font-family=\"ui-monospace,monospace\">C8</text></svg></div><div class=\"rchart-cap\"><span><i class=\"sw-l\"></i>够得着（全音域）</span>\n          <span><i class=\"sw-d\"></i>常用 / 舒适区</span>\n          <span class=\"mini\">横轴每格一个八度，刻度落在 C 上</span></div></div>\n    <div class=\"note\">合成器的条几乎横贯全图——因为它没有琴体、没有管长、没有弦，<b>音域只受键盘和采样率限制</b>。\n      808 则相反：它只有 C1–C3 两个八度，出了这个范围就不叫 808 了。这是\"设计出来的限制\"，比物理限制更硬。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div data-fam-cards=\"elec\"><article class=\"inst\" data-inst=\"synth\" style=\"--c:#185FA5;--cl:#E6F1FB\">\n      <header class=\"inst-h\">\n        <b>合成器</b><span class=\"en\">Synthesizer</span>\n        <span class=\"pill mono\">C0–C8</span>\n        <span class=\"pill\">8 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"hot\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"hot\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"hot\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"hot\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"hot\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:0.0%;width:100.0%\"></i></span>\n      <b>0–16</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>振荡器 + 滤波器 + 包络（没有物理实体）</dd></div><div><dt>起音</dt><dd>0.5 ms – 5 s 可调</dd></div><div><dt>谐波</dt><dd>任意：正弦到锯齿，可随时改</dd></div><div><dt>物理</dt><dd>无；音域由键盘与采样率决定</dd></div><div><dt>限制</dt><dd>音色要\"设计\"，不能\"选\"</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>未来、无来源、空间、机器的心跳</span></p>\n          <p><i>特点</i><span>没有音域限制，只有设计限制：同一台琴，包络一改就从\"钢琴\"变成\"弦乐\"再变成\"鼓\"。</span></p>\n          <p><i>用它</i><span>做原声乐器做不到的音色：无限延音、反向包络、会呼吸的噪声。</span></p>\n          <p class=\"neg\"><i>别用</i><span>太容易\"什么都有\"——没有限制的音色通常没有性格。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-filterSweep\">滤波扫频</a><a href=\"#t-arp\">琶音器</a><a href=\"#t-synthGlide\">滑音（合成）</a></p></article><article class=\"inst\" data-inst=\"tr808\" style=\"--c:#185FA5;--cl:#E6F1FB\">\n      <header class=\"inst-h\">\n        <b>808 低音</b><span class=\"en\">808 Bass</span>\n        <span class=\"pill mono\">C1–C3</span>\n        <span class=\"pill\">2 个八度</span>\n      </header>\n      <div class=\"inst-body\">\n        <div class=\"inst-left\">\n          <div class=\"octs\"><span class=\"ok\">重心</span><i class=\"hot\" title=\"C1–B1\">\n        <u>C1</u></i><i class=\"hot\" title=\"C2–B2\">\n        <u>C2</u></i><i class=\"tch\" title=\"C3–B3\">\n        <u>C3</u></i><i class=\"\" title=\"C4–B4\">\n        <u>C4</u></i><i class=\"\" title=\"C5–B5\">\n        <u>C5</u></i><i class=\"\" title=\"C6–B6\">\n        <u>C6</u></i></div>\n          <div class=\"dens\">\n      <span class=\"dens-k\">织密</span>\n      <span class=\"dens-track\"><i style=\"left:0.0%;width:25.0%\"></i></span>\n      <b>0–4</b><span class=\"dens-u\">音头/秒</span>\n    </div>\n          <dl class=\"facts\"><div><dt>材质</dt><dd>正弦波 + 音高包络 + 失真</dd></div><div><dt>起音</dt><dd>1 ms</dd></div><div><dt>谐波</dt><dd>几乎没有，靠失真\"造\"出泛音</dd></div><div><dt>物理</dt><dd>无；一个音高从高滑到低</dd></div><div><dt>限制</dt><dd>只在 C1–C3 有效，再高就不\"808\"了</dd></div></dl>\n        </div>\n        <div class=\"inst-right\">\n          <p><i>意象</i><span>低频的墙、街头、心跳</span></p>\n          <p><i>特点</i><span>它是\"低音\"和\"节奏\"的合体：音高滑落的那一下，同时给了音高与冲击。</span></p>\n          <p><i>用它</i><span>嘻哈、Trap、需要\"胸腔被推一下\"的地方。</span></p>\n          <p class=\"neg\"><i>别用</i><span>和贝斯同时用会互相吃掉，二选一。</span></p>\n        </div>\n      </div>\n    <p class=\"inst-terms\"><i>术语</i><a href=\"#t-subBass\">超低频</a><a href=\"#t-synthGlide\">滑音（合成）</a></p></article></div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>包络：用四个数字定义一件乐器</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>合成器里最像\"乐器\"的部分不是振荡器，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>ADSR</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。同一段旋律，只改这四个数，听感就从钢琴变成弦乐再变成鼓：</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>参数</th><th>管什么</th><th>拉长的效果</th></tr>",
              "rows": [
                "<td class=\"mono\">A · Attack</td><td>从按下到最响要多久</td><td>&lt; 5ms＝敲击；&gt; 200ms＝弓弦、气息</td>",
                "<td class=\"mono\">D · Decay</td><td>最响之后掉多快</td><td>短＝颗粒（拨弦）；长＝持续的铺底</td>",
                "<td class=\"mono\">S · Sustain</td><td>按住不放时停在多响</td><td>0＝一响就没（马林巴）；1＝按住一直在（管风琴）</td>",
                "<td class=\"mono\">R · Release</td><td>松手之后还要响多久</td><td>长＝有余韵、有空间；短＝干净、贴身</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>这四个数就是本页所有\"起音 / 衰减\"参数的总开关。\n      理解了它们，前十一节里那些\"为什么它听起来是这样\"就不用背了——</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>都是同一组数字的不同取值</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-terms",
          "num": "13",
          "title": "术语：写提示词时抄这一张",
          "lead": "前面的图回答\"这句旋律该给谁\"，这一节回答让它怎么发声。 同一件乐器，切音和闷音是两个动作、两种声音——写错，得到的就是别的东西。 在 AI 里写歌真正缺的往往不是\"用大提琴\"，而是\"大提琴用顿弓拉到 C2\"这一级的具体。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">前面的图回答\"这句旋律该给谁\"，这一节回答<b>让它怎么发声</b>。\n    同一件乐器，<b>切音</b>和<b>闷音</b>是两个动作、两种声音——写错，得到的就是别的东西。\n    在 AI 里写歌真正缺的往往不是\"用大提琴\"，而是\"大提琴用顿弓拉到 C2\"这一级的具体。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>四列怎么读</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:16%\">列</th><th>它回答什么</th><th>怎么用</th></tr>",
              "rows": [
                "<td><b>术语</b></td><td>这个动作叫什么</td><td>和人沟通、查资料时用它；中文名懂了，英文名才查得动</td>",
                "<td><b>形式表现</b></td><td>手做了什么，声音变成什么样</td><td>判断\"这是不是我要的那个声音\"；也是自己练琴时的动作说明</td>",
                "<td><b>作用</b></td><td>它解决了什么表达问题</td><td>从\"我想要什么感觉\"反查术语——写提示词时多半是从这一列进来的</td>",
                "<td><b>英文提示词</b></td><td>直接粘进提示词框的那串词</td><td>照抄，<b>但必须带乐器前缀</b>：<span class=\"mono\">palm-muted guitar</span>，不是 <span class=\"mono\">muted</span></td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三条要提前认账的</h3>\n    <ul class=\"plain\">\n      <li><b>英文必须带乐器或动作前缀。</b>单写 <span class=\"mono\">muted</span> 会被理解成\"整体音色暗淡\"，\n        写成 <span class=\"mono\">palm-muted guitar</span> 才是\"手掌闷音\"。同理 <span class=\"mono\">brushed drums</span>、\n        <span class=\"mono\">pizzicato strings</span>——<b>形容词得挂在一个具体乐器上</b>。</li>\n      <li><b>演奏法在提示词里的权重，低于曲风和结构标签。</b>它只会让结果\"往那个方向偏\"，不是开关。\n        真想换一种演奏法，改曲风词、改段落标签、减配器，比堆术语有效得多。</li>\n      <li><b>同一个中文词在不同族不是一回事。</b>吉他的\"切音\"是刷完立刻止音；铜管的\"弱音器\"是往喇叭口塞金属；\n        人声的\"气声\"和萨克斯的\"气声低音\"也不是同一种混气比例。看到眼熟的词别直接套。</li>\n    </ul>\n    <div class=\"note\">还有一条是这一节的规矩：<b>同一种动作只定义一次。</b>\n      花舌、循环换气、弹舌同时属于木管、萨克斯、铜管、唢呐，它们只出现在下面的<b>通用表</b>里，\n      族表只放这一族真正独有的东西。所以在\"木管\"那张表里找不到花舌——去通用表，那里写着哪些族用它。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>通用：跨乐器的发音法</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>这些是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>动作</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，不是乐器。任何一件乐器学会滑音、泛音、弱音，表达力就多一档；\n      反过来，同一段旋律换乐器但动作不变，听起来仍然像\"换了个人在说同一句话\"。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th>\n        <th>英文提示词</th><th>会用到它的族</th></tr>",
              "rows": [
                "<td class=\"tz\">连奏</td><td>音与音之间不留缝，靠弓、气或手指换接</td><td>让旋律像说话，连成一条线</td><td class=\"ten\">legato</td><td class=\"reuse\">弓弦族、木管族、铜管族、萨克斯、人声、民族乐器、键盘族</td>",
                "<td class=\"tz\">断奏</td><td>每个音只占约一半时值，音与音之间留空</td><td>轻快、颗粒感、有推进力</td><td class=\"ten\">staccato</td><td class=\"reuse\">弓弦族、木管族、铜管族、键盘族、吉他族（含电贝斯）、电声与合成</td>",
                "<td class=\"tz\">滑音</td><td>从一音连续滑到另一音，中间的音高全部经过</td><td>强调方向，带腔调；民乐与人声最靠它</td><td class=\"ten\">glissando, slide</td><td class=\"reuse\">弓弦族、吉他族（含电贝斯）、竖琴与曼陀林、木管族、萨克斯、铜管族、人声、民族乐器、电声与合成</td>",
                "<td class=\"tz\">颤音（音高抖动）</td><td>音高每秒小幅波动五到七次</td><td>让长音活起来；没有它长音会发直</td><td class=\"ten\">vibrato</td><td class=\"reuse\">弓弦族、木管族、铜管族、人声、民族乐器、键盘族</td>",
                "<td class=\"tz\">震音</td><td>同一个音或两个音快速反复，密到成片</td><td>紧张、不安、爆发前的蓄势</td><td class=\"ten\">tremolo</td><td class=\"reuse\">弓弦族、打击（有音高）、竖琴与曼陀林、电声与合成</td>",
                "<td class=\"tz\">泛音</td><td>手指轻触弦或管的节点，只让某一个分音发响</td><td>透明、金属感、非人间；飘在上方</td><td class=\"ten\">harmonics</td><td class=\"reuse\">弓弦族、吉他族（含电贝斯）、竖琴与曼陀林、民族乐器、打击（有音高）</td>",
                "<td class=\"tz\">弱音（减振）</td><td>加弱音器，或用布、手、毡把振动压下去</td><td>压低音量与亮度，像在耳边叙述</td><td class=\"ten\">muted</td><td class=\"reuse\">弓弦族、打击（有音高）、吉他族（含电贝斯）</td>",
                "<td class=\"tz\">重音</td><td>单音或单拍突然加强，其余不变</td><td>把拍点钉住，打出节奏骨架</td><td class=\"ten\">accented, punchy</td><td class=\"reuse\">弓弦族、铜管族、打击（有音高）、吉他族（含电贝斯）、人声</td>",
                "<td class=\"tz\">装饰音</td><td>主音之前或之后加一个短小花音（倚音、回音、颤音）</td><td>加古味、加精细；一秒的路过</td><td class=\"ten\">ornamented, grace notes</td><td class=\"reuse\">弓弦族、键盘族、民族乐器、人声</td>",
                "<td class=\"tz\">气声</td><td>声音里混入明显的气流噪声</td><td>亲密、贴耳、私语</td><td class=\"ten\">breathy, airy</td><td class=\"reuse\">人声、木管族、萨克斯、民族乐器</td>",
                "<td class=\"tz\">花舌</td><td>舌头卷起来快速滚，声音碎成颤</td><td>野、躁、打破庄重</td><td class=\"ten\">flutter tongue</td><td class=\"reuse\">木管族、萨克斯、铜管族、民族乐器</td>",
                "<td class=\"tz\">循环换气</td><td>鼻子吸气的同时用脸颊把存气挤出去，声音不断</td><td>一口气吹完整段，长音不换气</td><td class=\"ten\">circular breathing</td><td class=\"reuse\">木管族、民族乐器</td>",
                "<td class=\"tz\">弹舌</td><td>舌头弹开簧片，出一个\"哒\"的爆音</td><td>打击感的音头，节奏能站住</td><td class=\"ten\">slap tongue</td><td class=\"reuse\">木管族、萨克斯</td>",
                "<td class=\"tz\">偏音</td><td>故意不走标准音高，偏高或偏低一点</td><td>老旧、民间、不安；制造\"活人\"感</td><td class=\"ten\">slightly detuned</td><td class=\"reuse\">键盘族、吉他族（含电贝斯）、民族乐器、电声与合成</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms gen",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>键盘族\n        <span class=\"terms-n\">10 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">钢琴、电钢琴、钢片琴、大键琴、管风琴、手风琴</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">延音踏板</td><td>钢琴上踩下后音不断，前后音叠在一起</td><td>粘连、朦胧，糊成一片和声</td><td class=\"ten\">sustained piano with pedal</td>",
                "<td class=\"tz\">弱音踏板</td><td>钢琴弦槌整体移位，少敲一根弦，音量降、音色变软</td><td>私语；不必大声也能靠近</td><td class=\"ten\">soft pedal, una corda</td>",
                "<td class=\"tz\">半踏板</td><td>踏板只踩一半，音只延一部分就被换掉</td><td>干净但不干，适合快速和声</td><td class=\"ten\">half-pedaled piano</td>",
                "<td class=\"tz\">键上跳音</td><td>手指快速离键，音极短</td><td>轻快、玩具感、机械感</td><td class=\"ten\">staccato piano</td>",
                "<td class=\"tz\">预备钢琴</td><td>弦上夹螺丝、橡皮、纸片</td><td>变成打击乐，音高变模糊</td><td class=\"ten\">prepared piano</td>",
                "<td class=\"tz\">压弦止音</td><td>手直接按在弦上止住振动</td><td>干脆的打击点，像给钢琴配了个鼓</td><td class=\"ten\">damped piano, muted piano</td>",
                "<td class=\"tz\">和弦块</td><td>整组和弦一起按下，不拆成琶音</td><td>厚、稳，像铜管合奏</td><td class=\"ten\">block chords</td>",
                "<td class=\"tz\">琶音</td><td>和弦拆成一个个音，上下滚过去</td><td>流动、铺底、水一样</td><td class=\"ten\">arpeggiated piano</td>",
                "<td class=\"tz\">音栓配比</td><td>管风琴靠音栓叠不同八度的分音</td><td>从空心长笛到厚重全奏，一台琴顶一个乐队</td><td class=\"ten\">drawbar organ</td>",
                "<td class=\"tz\">风箱压力</td><td>手风琴靠风箱的松紧控制音量与音头</td><td>不用换气也能做出渐强渐弱</td><td class=\"ten\">bellows swell</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>弓弦族\n        <span class=\"terms-n\">16 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">小提琴、中提琴、大提琴、低音提琴</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">分弓</td><td>每个音一弓，换弓时不断开</td><td>清楚、平稳的基本盘</td><td class=\"ten\">detached bowing</td>",
                "<td class=\"tz\">连弓</td><td>一弓拉过好几个音</td><td>一条不断的线，最像人声</td><td class=\"ten\">legato bowing</td>",
                "<td class=\"tz\">跳弓</td><td>弓在中段弹跳，每个音一下</td><td>轻快、颗粒、机灵</td><td class=\"ten\">spiccato</td>",
                "<td class=\"tz\">顿弓</td><td>带音头的断奏，弓要停一下再走</td><td>有棱角，像说话的重音</td><td class=\"ten\">martele, accented detache</td>",
                "<td class=\"tz\">抛弓</td><td>一弓抛下，连跳好几个音</td><td>一串碎珠，轻盈</td><td class=\"ten\">ricochet bowing</td>",
                "<td class=\"tz\">双音</td><td>同时拉两根弦</td><td>加厚，或故意制造摩擦感</td><td class=\"ten\">double stops</td>",
                "<td class=\"tz\">自然泛音</td><td>手指虚按弦的节点（八度、五度、四度位）</td><td>透明哨音，飘在上面</td><td class=\"ten\">natural harmonics</td>",
                "<td class=\"tz\">人工泛音</td><td>一指实按、另一指虚按四度</td><td>又高又薄，悬空</td><td class=\"ten\">artificial harmonics</td>",
                "<td class=\"tz\">近琴桥</td><td>弓靠近琴桥，音色变薄变刺</td><td>冷、紧张、异样</td><td class=\"ten\">sul ponticello</td>",
                "<td class=\"tz\">靠指板</td><td>弓移到指板上方，音色变虚</td><td>蒙一层雾，退到背景</td><td class=\"ten\">sul tasto</td>",
                "<td class=\"tz\">弦乐弱音器</td><td>琴码上加橡皮或木夹</td><td>暗、遥远、电影感</td><td class=\"ten\">muted strings, con sordino</td>",
                "<td class=\"tz\">弓杆击弦</td><td>用弓的木杆敲弦</td><td>干、脆，像木头鼓</td><td class=\"ten\">col legno</td>",
                "<td class=\"tz\">弦上滑音</td><td>手指按着弦滑过去，不换弓</td><td>带哭腔，情绪滑动</td><td class=\"ten\">portamento, sliding strings</td>",
                "<td class=\"tz\">揉弦</td><td>左手按弦前后滚动</td><td>弦乐的\"嗓子\"，长音的生命</td><td class=\"ten\">expressive vibrato</td>",
                "<td class=\"tz\">拨奏</td><td>放下弓，用手指拨弦</td><td>短、有弹性、俏皮</td><td class=\"ten\">pizzicato strings</td>",
                "<td class=\"tz\">回弓奏</td><td>从拨奏回到用弓拉</td><td>段落切换的明确信号</td><td class=\"ten\">arco</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>吉他族（含电贝斯）\n        <span class=\"terms-n\">19 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">古典/民谣吉他、电吉他、尤克里里、电贝斯</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">切音</td><td>刷弦的同一瞬间用掌侧或指根压弦止音，出\"恰\"一声</td><td>给弹唱补一个鼓点，律动立刻起来</td><td class=\"ten\">muted strums, chucking guitar</td>",
                "<td class=\"tz\">闷音（手掌）</td><td>手掌一直轻靠琴桥再拨，音短而厚，但仍有音高</td><td>压低能量，主歌常见的\"憋着\"</td><td class=\"ten\">palm-muted guitar</td>",
                "<td class=\"tz\">左手闷音</td><td>左手松按不压实，刷出\"嚓\"的无音高声</td><td>干、无音高，铺节奏底</td><td class=\"ten\">fret-hand muted strum</td>",
                "<td class=\"tz\">自然泛音（吉他）</td><td>在 12、7、5 品轻触琴弦</td><td>钟一样，透明</td><td class=\"ten\">chiming guitar harmonics</td>",
                "<td class=\"tz\">拍泛音</td><td>右手直接拍在泛音点上</td><td>亮一下，惊一下</td><td class=\"ten\">tapped harmonics</td>",
                "<td class=\"tz\">推弦</td><td>左手把弦往上推，音高升上去</td><td>人声哭腔，蓝调的灵魂</td><td class=\"ten\">string bends, bent notes</td>",
                "<td class=\"tz\">滑音（吉他）</td><td>手指按在品上滑过去</td><td>把两个音连起来，带拖腔</td><td class=\"ten\">slide guitar, sliding notes</td>",
                "<td class=\"tz\">击勾弦</td><td>手指砸下或勾起发声，不用拨片</td><td>连贯、快，不换拨</td><td class=\"ten\">hammer-ons and pull-offs</td>",
                "<td class=\"tz\">点弦</td><td>右手直接敲品发声</td><td>两只手都能出音，像键盘</td><td class=\"ten\">guitar tapping</td>",
                "<td class=\"tz\">扫弦</td><td>拨片一下扫过多根弦</td><td>铺满，节奏型的主体</td><td class=\"ten\">strummed acoustic guitar</td>",
                "<td class=\"tz\">分解和弦</td><td>手指一根一根挑弦</td><td>分开的线，安静</td><td class=\"ten\">fingerpicked guitar</td>",
                "<td class=\"tz\">打板</td><td>手掌敲面板或琴身当鼓</td><td>自带鼓，一个人像一套编制</td><td class=\"ten\">percussive acoustic guitar, body hits</td>",
                "<td class=\"tz\">摇把</td><td>摇动摇把改变弦的张力</td><td>俯冲、失重、夸张收尾</td><td class=\"ten\">whammy bar dive bomb</td>",
                "<td class=\"tz\">回授</td><td>琴靠近音箱，声音自己叫起来</td><td>失控的长音，噪音张力</td><td class=\"ten\">guitar feedback</td>",
                "<td class=\"tz\">击弦（贝斯）</td><td>拇指敲弦加手指勾起，两下交替</td><td>弹跳、放克，节奏即旋律</td><td class=\"ten\">slapped bass</td>",
                "<td class=\"tz\">幽灵音</td><td>极轻、几乎不占时值的一个过门音</td><td>把空隙填满，律动不至于死</td><td class=\"ten\">ghost notes</td>",
                "<td class=\"tz\">指弹贝斯</td><td>食指中指交替拨，音色圆</td><td>稳、厚、不抢</td><td class=\"ten\">fingerstyle bass</td>",
                "<td class=\"tz\">拨片贝斯</td><td>用拨片拨弦，音头更硬</td><td>摇滚的棱角，穿透吉他</td><td class=\"ten\">picked bass</td>",
                "<td class=\"tz\">贝斯止音</td><td>手掌压弦，音只留很短</td><td>紧、不糊，低音干净</td><td class=\"ten\">muted bass</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>竖琴与曼陀林\n        <span class=\"terms-n\">7 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">竖琴、曼陀林</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">琶音扫奏</td><td>一串音顺着弦位滚上去或滚下来</td><td>流动的底色，梦幻</td><td class=\"ten\">arpeggiated harp</td>",
                "<td class=\"tz\">竖琴刮奏</td><td>手指划过整排弦，靠踏板先选好音阶</td><td>华丽过渡，一下把场景铺开</td><td class=\"ten\">harp glissando</td>",
                "<td class=\"tz\">竖琴泛音</td><td>指腹轻触弦的节点</td><td>比竖琴本身更轻、更远</td><td class=\"ten\">harp harmonics</td>",
                "<td class=\"tz\">竖琴止音</td><td>手掌贴住弦让音立刻收掉</td><td>干净、果断，不让音拖尾</td><td class=\"ten\">damped harp</td>",
                "<td class=\"tz\">轮拨</td><td>拨片在同一音上高速来回</td><td>曼陀林的招牌，长音靠它撑</td><td class=\"ten\">mandolin tremolo</td>",
                "<td class=\"tz\">双弦齐奏</td><td>每两个一组同音弦一起响</td><td>自带一层金属颤动的亮</td><td class=\"ten\">double-course mandolin</td>",
                "<td class=\"tz\">指甲与指腹</td><td>指甲拨出亮，指腹拨出闷</td><td>同一件乐器，两种表情</td><td class=\"ten\">nail vs flesh plucking</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>木管族\n        <span class=\"terms-n\">6 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">短笛、长笛、双簧管、单簧管、巴松、竹笛、箫</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">单吐</td><td>舌头一下一下点，每个音一个音头</td><td>清楚的重复音，快起来有上限</td><td class=\"ten\">single tonguing</td>",
                "<td class=\"tz\">双吐</td><td>舌头前后交替（tu-ku），速度翻倍</td><td>极快的连续音</td><td class=\"ten\">double tonguing</td>",
                "<td class=\"tz\">超吹</td><td>加大气压冲上更高的分音</td><td>挤出高处，紧张或炫技</td><td class=\"ten\">altissimo, overblown</td>",
                "<td class=\"tz\">和音</td><td>一个管同时响两三个音</td><td>异样、不安、现代音乐</td><td class=\"ten\">multiphonics</td>",
                "<td class=\"tz\">气声长笛</td><td>保留大量气流声，不完全按实</td><td>空、远、像风吹过</td><td class=\"ten\">airy flute</td>",
                "<td class=\"tz\">管上滑音</td><td>靠半孔或唇位移滑过去</td><td>滑进下一个音，带腔</td><td class=\"ten\">sliding woodwind</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>萨克斯\n        <span class=\"terms-n\">4 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">高音、中音、次中音、上低音萨克斯</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">气声低音</td><td>低音区松唇少压，气多过音</td><td>沙哑、私密，像老唱片</td><td class=\"ten\">subtone saxophone</td>",
                "<td class=\"tz\">咆哮</td><td>喉咙同时发声，混进嘴里</td><td>粗、狠、脏</td><td class=\"ten\">growling saxophone</td>",
                "<td class=\"tz\">超高音</td><td>特殊指法挤到记谱音域之外</td><td>尖叫，情绪顶到边</td><td class=\"ten\">altissimo saxophone</td>",
                "<td class=\"tz\">弯音</td><td>下巴放松改变音高，滑上去或掉下来</td><td>哭、笑、叹气</td><td class=\"ten\">sax bends</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>铜管族\n        <span class=\"terms-n\">9 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">小号、圆号、长号、大号</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">直筒弱音器</td><td>金属直筒塞进喇叭口</td><td>亮而窄，像从纸筒里出来</td><td class=\"ten\">straight-muted trumpet</td>",
                "<td class=\"tz\">杯形弱音器</td><td>带杯沿的弱音器</td><td>柔、圆、像老舞厅</td><td class=\"ten\">cup-muted trumpet</td>",
                "<td class=\"tz\">哈蒙弱音器</td><td>细长金属罩，出鼻音般的嗡</td><td>神秘、都市、夜里的独白</td><td class=\"ten\">harmon-muted trumpet</td>",
                "<td class=\"tz\">塞子弱音器</td><td>手拿橡皮塞挡在喇叭口前开合</td><td>\"哇哇\"叫，滑稽或威胁</td><td class=\"ten\">plunger-muted brass</td>",
                "<td class=\"tz\">手塞喇叭口</td><td>圆号把手塞进喇叭口</td><td>远、闷、带金属味</td><td class=\"ten\">stopped horn</td>",
                "<td class=\"tz\">三吐</td><td>tu-tu-ku 三下一组</td><td>极快的三连音</td><td class=\"ten\">triple tonguing</td>",
                "<td class=\"tz\">号嘴滑音</td><td>靠唇与阀（长号用拉管）连续滑</td><td>夸张的滑，滑稽或霸道</td><td class=\"ten\">brass glissando</td>",
                "<td class=\"tz\">下坠音</td><td>吹完主音再往下掉一段</td><td>叹气、泄气、收尾</td><td class=\"ten\">brass fall, doit</td>",
                "<td class=\"tz\">冲高音</td><td>从低音一路冲上去</td><td>把段落掀起来</td><td class=\"ten\">brass rip</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>打击（有音高）\n        <span class=\"terms-n\">8 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">定音鼓、马林巴、颤音琴</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">滚奏</td><td>左右手快速交替，密成一条线</td><td>把长音做出来，蓄势或铺底</td><td class=\"ten\">drum roll, timpani roll</td>",
                "<td class=\"tz\">定音鼓滑音</td><td>一边滚奏一边踩踏板改音高</td><td>下坠、塌陷、不祥</td><td class=\"ten\">timpani glissando</td>",
                "<td class=\"tz\">闷击</td><td>手掌压在鼓面上再敲，或敲完立刻压</td><td>短、干、不留余音</td><td class=\"ten\">muffled timpani</td>",
                "<td class=\"tz\">硬槌</td><td>换更硬的槌头（木、橡胶、毛线）</td><td>硬度决定亮与钝，硬槌更清楚</td><td class=\"ten\">hard mallets</td>",
                "<td class=\"tz\">四槌</td><td>一手两槌，可以同时弹和弦</td><td>和声铺开，像钢琴</td><td class=\"ten\">four-mallet marimba</td>",
                "<td class=\"tz\">颤音琴马达</td><td>管内扇叶转动，音自己抖起来</td><td>迷离、梦、上世纪六十年代</td><td class=\"ten\">vibraphone with motor</td>",
                "<td class=\"tz\">弓拉金属键</td><td>用弓拉琴键边缘，长音不断</td><td>冷、长、像电子音</td><td class=\"ten\">bowed vibraphone</td>",
                "<td class=\"tz\">边缘击键</td><td>敲琴键边缘而不是中间</td><td>更薄、更硬，木头味</td><td class=\"ten\">edge-struck marimba</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>人声\n        <span class=\"terms-n\">10 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">男低、男中、男高、女低、女中、女高</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">假声</td><td>只用声带边缘振动，虚而高</td><td>轻、飘、疏离</td><td class=\"ten\">falsetto</td>",
                "<td class=\"tz\">头声与混声</td><td>共鸣位置往头部移，混声介于真假之间</td><td>高音不破，还能有力量</td><td class=\"ten\">head voice, mixed voice</td>",
                "<td class=\"tz\">胸声</td><td>共鸣压在胸腔，厚而实</td><td>笃定、近、能压住伴奏</td><td class=\"ten\">chest voice</td>",
                "<td class=\"tz\">嘶吼与喊嗓</td><td>喉部挤压加气，声带边缘摩擦</td><td>爆、痛、极端情绪</td><td class=\"ten\">growled vocals, screamed vocals</td>",
                "<td class=\"tz\">人声颤音</td><td>长音末尾自然波动</td><td>收住一个音，让它在空气里活着</td><td class=\"ten\">vocal vibrato</td>",
                "<td class=\"tz\">转音</td><td>一串快速上下跑动的音</td><td>炫技，也是黑人音乐的灵魂</td><td class=\"ten\">vocal runs, riffing</td>",
                "<td class=\"tz\">念白</td><td>不唱，按说话的节奏念出词</td><td>贴近、叙事、突然把人拉近</td><td class=\"ten\">spoken word</td>",
                "<td class=\"tz\">哼鸣</td><td>闭口哼，只有鼻音共鸣</td><td>温柔、摇篮、回忆</td><td class=\"ten\">humming</td>",
                "<td class=\"tz\">叠录和声</td><td>同一人录多轨，合成一片</td><td>厚、教堂、群体感</td><td class=\"ten\">stacked harmonies</td>",
                "<td class=\"tz\">人声滑音</td><td>从一个音滑到下一个，不跳</td><td>口语化，像叹息</td><td class=\"ten\">vocal slides</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>民族乐器\n        <span class=\"terms-n\">13 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">二胡、琵琶、古筝、竹笛、箫、唢呐</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">二胡揉弦</td><td>左手按弦上下滚动，幅度可大可小</td><td>人声一样的哭腔，二胡的命门</td><td class=\"ten\">erhu vibrato</td>",
                "<td class=\"tz\">二胡滑音</td><td>同一指在弦上滑，常带换把</td><td>腔调，一句里的语气起伏</td><td class=\"ten\">erhu glissando</td>",
                "<td class=\"tz\">琵琶轮指</td><td>五指轮流快速弹同一点</td><td>长音靠它撑，珠子落盘</td><td class=\"ten\">pipa tremolo</td>",
                "<td class=\"tz\">琵琶扫拂</td><td>四弦一扫而过</td><td>爆发、武将、气势</td><td class=\"ten\">pipa sweep</td>",
                "<td class=\"tz\">琵琶推拉弦</td><td>按弦后推拉改变张力</td><td>柔中带拗，句尾一挑</td><td class=\"ten\">pipa bending</td>",
                "<td class=\"tz\">古筝摇指</td><td>拇指快速来回摇</td><td>长音连绵，水与风</td><td class=\"ten\">guzheng tremolo</td>",
                "<td class=\"tz\">古筝按滑音</td><td>左手在码左侧按弦改音高</td><td>五声之外的音，全靠它借</td><td class=\"ten\">guzheng pitch bend</td>",
                "<td class=\"tz\">古筝刮奏</td><td>手指顺弦一扫而过</td><td>开门、转场、水声</td><td class=\"ten\">guzheng glissando</td>",
                "<td class=\"tz\">笛子吐音</td><td>舌头轻点，音头清楚</td><td>轻快、跳跃、民歌骨架</td><td class=\"ten\">dizi double tonguing</td>",
                "<td class=\"tz\">笛子历音</td><td>手指快速依次抬起，滑过去</td><td>花哨上行，喜气</td><td class=\"ten\">dizi glissando</td>",
                "<td class=\"tz\">箫气声</td><td>保持大量气流，音色虚</td><td>幽、远、月下</td><td class=\"ten\">airy xiao flute</td>",
                "<td class=\"tz\">咔腔</td><td>嗓子发声经哨片放大，像人在说话</td><td>戏腔、谐趣，唢呐最像人声的一招</td><td class=\"ten\">suona mouthpiece vocalization</td>",
                "<td class=\"tz\">大滑音</td><td>跨三四度的滑，不做遮拦</td><td>民间味，粗、直接</td><td class=\"ten\">wide pitch bending</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<h3><span class=\"tmark\"></span>电声与合成\n        <span class=\"terms-n\">9 条</span></h3>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p class=\"mini\">合成器、808 低音</p>",
              "kind": "html"
            },
            {
              "type": "table",
              "head": "<tr><th>术语</th><th>形式表现</th><th>作用</th><th>英文提示词</th></tr>",
              "rows": [
                "<td class=\"tz\">失真与过载</td><td>信号超出线性范围被削平，泛音激增</td><td>厚度与攻击性，摇滚的墙</td><td class=\"ten\">distorted, overdriven</td>",
                "<td class=\"tz\">滤波扫频</td><td>低通滤波器的截止频率慢慢移动</td><td>明暗过渡，把段落推上去</td><td class=\"ten\">filter sweep</td>",
                "<td class=\"tz\">琶音器</td><td>按住和弦，机器自动一个个弹</td><td>机械的流动，电子舞曲骨架</td><td class=\"ten\">arpeggiator</td>",
                "<td class=\"tz\">侧链压缩</td><td>底鼓一响，其他声部被压下去</td><td>呼吸一样的泵动感</td><td class=\"ten\">sidechained</td>",
                "<td class=\"tz\">滑音（合成）</td><td>音符之间连续过渡而不是跳</td><td>人味、酸、303 的味道</td><td class=\"ten\">synth glide, portamento</td>",
                "<td class=\"tz\">LFO 颤音</td><td>低频振荡器周期性改变音高或音量</td><td>机械抖、迷幻</td><td class=\"ten\">lfo-modulated vibrato</td>",
                "<td class=\"tz\">噪声纹理</td><td>把白噪声当音色来用</td><td>风、海、空间、脏底</td><td class=\"ten\">noise texture</td>",
                "<td class=\"tz\">超低频</td><td>四十到六十赫兹的正弦长音</td><td>身体感，靠胸腔听</td><td class=\"ten\">808 sub bass</td>",
                "<td class=\"tz\">降采样</td><td>降低位深或采样率，出数字毛刺</td><td>复古游戏、破裂、故障</td><td class=\"ten\">bitcrushed</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "terms",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>怎么把术语写进一句提示词</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>顺序照\"谁、怎么发声、在什么场景\"排。四列各取一点，一句就够：</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:30%\">想要的</th><th>写出来的</th></tr>",
              "rows": [
                "<td>主歌压住，副歌放开</td><td class=\"mono\">palm-muted guitar in verses, open strums in chorus</td>",
                "<td>一个人在山里，风很大</td><td class=\"mono\">airy xiao flute, breathy tone, sparse</td>",
                "<td>告别，但还笑着</td><td class=\"mono\">pizzicato strings, staccato, light</td>",
                "<td>悬着、不敢落地的结尾</td><td class=\"mono\">bowed vibraphone, harmonics, no resolve</td>",
                "<td>老唱片里的一段独白</td><td class=\"mono\">subtone saxophone, slightly detuned, warm</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>看出来了吗：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>起作用的从来不是术语本身，是\"术语 + 场景\"。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>只写</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"mono\">pizzicato</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>会得到一段拨弦；加上\"告别、还笑着\"，才知道该往哪儿偏。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-arrange",
          "num": "14",
          "title": "配器：怎么让它们不打架",
          "lead": "前面的图告诉你每件乐器在哪儿。这一节讲放几件、怎么放。 规则只有三条，但每一条都能直接否掉一个听起来\"还行\"的编曲。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">前面的图告诉你每件乐器在哪儿。这一节讲<b>放几件、怎么放</b>。\n    规则只有三条，但每一条都能直接否掉一个听起来\"还行\"的编曲。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三条铁律</h3>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--purple)\">铁律一 · 音区</div>\n        <div style=\"font-weight:600;margin:4px 0\">常用区不许重叠</div>\n        <div class=\"mini\">两件乐器的<b>深色段</b>叠在一起，就一定要有一个让。让的方式只有换八度——\n          换音色没用，因为冲突发生在频段上，不在音色上。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--teal)\">铁律二 · 密度</div>\n        <div style=\"font-weight:600;margin:4px 0\">同时只有一个在动</div>\n        <div class=\"mini\">主乐 4 音头/秒，副乐就不能也 4。<b>两件都很忙＝谁都没在说。</b>\n          想加一件乐器，先问它能不能用 1 音头/秒完成任务。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div class=\"mini\" style=\"color:var(--amber)\">铁律三 · 起音</div>\n        <div style=\"font-weight:600;margin:4px 0\">快的站拍点</div>\n        <div class=\"mini\">起音 2ms 的（钢琴、拨弦、打击）可以放在拍点上；起音 200ms 的（大提琴、低音提琴）放上去会\"迟到\"。\n          <b>慢起音 + 密集节奏＝一团糊。</b></div>\n      </div>\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>五套可以直接用的编制</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>每一套都按\"谁让谁\"排好了，不用再想。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>编制</th><th>主奏</th><th>怎么分工</th><th>最容易错的地方</th></tr>",
              "rows": [
                "<td><b>钢琴 + 大提琴</b><br><span class=\"mini\">最稳</span></td><td>钢琴</td>\n          <td>钢琴占 C3 以上，右手点状伴奏；大提琴只做 C2–C3 的长音铺底</td>\n          <td>让大提琴去拉旋律、钢琴去弹低音——正好把两件乐器都放进了对方的位置</td>",
                "<td><b>吉他 + 贝斯 + 鼓</b><br><span class=\"mini\">民谣三层</span></td><td>人声</td>\n          <td>吉他走 E3 以上的中高段扫弦（1–4 音头/秒）；贝斯只走根音；鼓定段落</td>\n          <td>吉他扫到 E2–A2 和贝斯撞——低音要收，或者干脆不弹那两根弦</td>",
                "<td><b>弦乐四重</b><br><span class=\"mini\">古典</span></td><td>小提琴</td>\n          <td>一提旋律、二提内声部、中提填中频、大提低音，四件不重叠</td>\n          <td>四件全写长音＝一块厚布，没有层次；必须有一件在动</td>",
                "<td><b>电吉他 + 贝斯 + 808</b><br><span class=\"mini\">现代</span></td><td>人声</td>\n          <td>失真吉他占中频，贝斯与 808 <b>二选一</b>（不能同时），高频交给踩镲</td>\n          <td>贝斯和 808 同时用：两个都在 C1–C3，低频互相吃掉，听起来反而更小</td>",
                "<td><b>长笛 + 竖琴</b><br><span class=\"mini\">梦境</span></td><td>长笛</td>\n          <td>竖琴琶音铺满 C2–C6，长笛在高八度走长句；谁也不做低音</td>\n          <td>加了贝斯就毁了——这一套的力量来自\"没有地基\"</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "plan",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>必须避开的五种搭配</h3>\n    <ul class=\"plain\">\n      <li><b>大提琴 + 低音提琴同度 / 八度。</b>低频叠成一块，人耳分不出是两件，只觉得\"糊\"。</li>\n      <li><b>两把大提琴音区没拉开三度以上。</b>同族同音色同频段，等于一件乐器加了 6dB 音量。</li>\n      <li><b>大提琴 + 手风琴 + 低音萨克斯。</b>三个中低频同时在场，谁的轮廓都听不清。</li>\n      <li><b>贝斯 + 808 同时出现。</b>都占 C1–C3，且都是\"没有泛音的低频\"，互相抵消。</li>\n      <li><b>短笛 + 小提琴高把位 + 钢片琴同时在高音。</b>三个都在 C6 以上，听起来像报警器。</li>\n    </ul>\n    <div class=\"note\">共同点：<b>它们都是\"两件乐器抢同一格\"。</b>避开的方法从来不是\"换一件更好听的\"，\n      而是<b>把其中一件挪到它的第二舒适区</b>，或者让它闭嘴。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>谁能当主奏：三个条件，缺一不可</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:22%\">条件</th><th>为什么</th><th>不满足会怎样</th></tr>",
              "rows": [
                "<td><b>音域够宽</b>（≥ 2 个八度）</td><td>旋律要起伏，窄音域的乐器只能来回走</td><td>尤克里里、定音鼓当主奏：旋律听着像在原地踏步</td>",
                "<td><b>能同时发多个音</b>，或能被和声托住</td><td>主奏通常是单声部，需要别人给它和声</td><td>单旋律乐器独自开场会非常\"空\"，除非这就是你要的效果</td>",
                "<td><b>织密上限够高</b>（≥ 6 音头/秒）</td><td>主奏要能在副歌\"动起来\"</td><td>圆号、大号当主奏：副歌提不上去，整首平</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>按这三条筛，能当主奏的其实很多，但分成两类：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>自带伴奏</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>的——钢琴、吉他、电吉他、合成器、管风琴，它们一个人就能交代和声；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>需要别人托举</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>的——小提琴、长笛、双簧管、单簧管、萨克斯、小号、二胡、竹笛、琵琶。\n      真正当不了主奏的只有窄音域或跑不动的：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>尤克里里、定音鼓、808、大号</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      不过反过来说也对：让大提琴当主奏不是不行，代价是整首的速度和密度都得降下来。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-speed",
          "num": "15",
          "title": "速查表",
          "lead": "写东西时最常查的四列：音域、频率、织密、它的意象。频率那一列是给\"要和别人解释\"准备的—— \"大提琴最低 65Hz\"比\"大提琴很低\"有用得多。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">写东西时最常查的四列：<b>音域、频率、织密、它的意象</b>。频率那一列是给\"要和别人解释\"准备的——\n    \"大提琴最低 65Hz\"比\"大提琴很低\"有用得多。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>全部乐器</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th>乐器</th><th>族</th><th>音域</th><th>频率</th><th>织密</th><th>它的意象</th></tr>",
              "rows": [
                "\n        <td><b>钢琴</b></td>\n        <td>键盘族</td>\n        <td class=\"mono\">A0–C8</td>\n        <td class=\"mono\">27.5 Hz – 4.2 kHz</td>\n        <td class=\"mono\">0.5–12</td>\n        <td class=\"mini\">雨、空房间、电影里的时间</td>\n      ",
                "\n        <td><b>电钢琴</b></td>\n        <td>键盘族</td>\n        <td class=\"mono\">A0–C8</td>\n        <td class=\"mono\">27.5 Hz – 4.2 kHz</td>\n        <td class=\"mono\">0.5–8</td>\n        <td class=\"mini\">夜车、旧磁带、咖啡馆的角落</td>\n      ",
                "\n        <td><b>钢片琴</b></td>\n        <td>键盘族</td>\n        <td class=\"mono\">C3–C8</td>\n        <td class=\"mono\">131 Hz – 4.2 kHz</td>\n        <td class=\"mono\">0.3–6</td>\n        <td class=\"mini\">星星、糖、回忆闪回、魔法出现的那一下</td>\n      ",
                "\n        <td><b>大键琴</b></td>\n        <td>键盘族</td>\n        <td class=\"mono\">F1–F6</td>\n        <td class=\"mono\">43.7 Hz – 1.4 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">宫廷、旧画、机关、整齐的时间</td>\n      ",
                "\n        <td><b>管风琴</b></td>\n        <td>键盘族</td>\n        <td class=\"mono\">C2–C7</td>\n        <td class=\"mono\">65.4 Hz – 2.1 kHz</td>\n        <td class=\"mono\">0.2–6</td>\n        <td class=\"mini\">教堂、光柱、庄严、不会结束的东西</td>\n      ",
                "\n        <td><b>手风琴</b></td>\n        <td>键盘族</td>\n        <td class=\"mono\">F3–A6</td>\n        <td class=\"mono\">175 Hz – 1.8 kHz</td>\n        <td class=\"mono\">0.5–8</td>\n        <td class=\"mini\">街头、酒馆、东欧、流浪</td>\n      ",
                "\n        <td><b>小提琴</b></td>\n        <td>弦乐 · 提琴一家</td>\n        <td class=\"mono\">G3–E7</td>\n        <td class=\"mono\">196 Hz – 2.6 kHz</td>\n        <td class=\"mono\">0.2–10</td>\n        <td class=\"mini\">刀、哭、寒、一个人站在最前面</td>\n      ",
                "\n        <td><b>中提琴</b></td>\n        <td>弦乐 · 提琴一家</td>\n        <td class=\"mono\">C3–E6</td>\n        <td class=\"mono\">131 Hz – 1.3 kHz</td>\n        <td class=\"mono\">0.2–8</td>\n        <td class=\"mini\">雾、迟疑、内声部、旧毛衣</td>\n      ",
                "\n        <td><b>大提琴</b></td>\n        <td>弦乐 · 提琴一家</td>\n        <td class=\"mono\">C2–A5</td>\n        <td class=\"mono\">65.4 Hz – 880 Hz</td>\n        <td class=\"mono\">0.2–8</td>\n        <td class=\"mini\">胸腔、离别、母亲、忍着不说的那句</td>\n      ",
                "\n        <td><b>低音提琴</b></td>\n        <td>弦乐 · 提琴一家</td>\n        <td class=\"mono\">E1–G4</td>\n        <td class=\"mono\">41.2 Hz – 392 Hz</td>\n        <td class=\"mono\">0.25–6</td>\n        <td class=\"mini\">地基、脚步、心跳、夜里的地板</td>\n      ",
                "\n        <td><b>古典 / 民谣吉他</b></td>\n        <td>吉他一家</td>\n        <td class=\"mono\">E2–B5</td>\n        <td class=\"mono\">82.4 Hz – 988 Hz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">宿舍、夏天、一个人的下午</td>\n      ",
                "\n        <td><b>电吉他</b></td>\n        <td>吉他一家</td>\n        <td class=\"mono\">E2–E6</td>\n        <td class=\"mono\">82.4 Hz – 1.3 kHz</td>\n        <td class=\"mono\">0.5–16</td>\n        <td class=\"mini\">墙、反抗、霓虹、雨夜的街</td>\n      ",
                "\n        <td><b>尤克里里</b></td>\n        <td>吉他一家</td>\n        <td class=\"mono\">C4–A5</td>\n        <td class=\"mono\">262 Hz – 880 Hz</td>\n        <td class=\"mono\">1–10</td>\n        <td class=\"mini\">阳光、天真、假装不难过</td>\n      ",
                "\n        <td><b>电贝斯</b></td>\n        <td>吉他一家</td>\n        <td class=\"mono\">E1–G4</td>\n        <td class=\"mono\">41.2 Hz – 392 Hz</td>\n        <td class=\"mono\">0.5–8</td>\n        <td class=\"mini\">脊椎、走路、心跳、律动本身</td>\n      ",
                "\n        <td><b>竖琴</b></td>\n        <td>拨弦 · 竖琴与曼陀林</td>\n        <td class=\"mono\">C1–G7</td>\n        <td class=\"mono\">32.7 Hz – 3.1 kHz</td>\n        <td class=\"mono\">1–12</td>\n        <td class=\"mini\">天堂、水、光、梦的开场</td>\n      ",
                "\n        <td><b>曼陀林</b></td>\n        <td>拨弦 · 竖琴与曼陀林</td>\n        <td class=\"mono\">G3–A6</td>\n        <td class=\"mono\">196 Hz – 1.8 kHz</td>\n        <td class=\"mono\">1–12</td>\n        <td class=\"mini\">意大利、乡村、奔跑、珠子落地</td>\n      ",
                "\n        <td><b>短笛</b></td>\n        <td>木管族</td>\n        <td class=\"mono\">D5–C8</td>\n        <td class=\"mono\">587 Hz – 4.2 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">鸟、闪电、穿透、军营</td>\n      ",
                "\n        <td><b>长笛</b></td>\n        <td>木管族</td>\n        <td class=\"mono\">C4–D7</td>\n        <td class=\"mono\">262 Hz – 2.3 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">天光、风、透明的河</td>\n      ",
                "\n        <td><b>双簧管</b></td>\n        <td>木管族</td>\n        <td class=\"mono\">B♭3–A6</td>\n        <td class=\"mono\">233 Hz – 1.8 kHz</td>\n        <td class=\"mono\">0.5–8</td>\n        <td class=\"mini\">乡愁、田园、芦苇、带鼻音的哀</td>\n      ",
                "\n        <td><b>单簧管</b></td>\n        <td>木管族</td>\n        <td class=\"mono\">D3–B♭6</td>\n        <td class=\"mono\">147 Hz – 1.9 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">猫、夜色、爵士、滑音里的笑</td>\n      ",
                "\n        <td><b>巴松</b></td>\n        <td>木管族</td>\n        <td class=\"mono\">B♭1–E5</td>\n        <td class=\"mono\">58.3 Hz – 659 Hz</td>\n        <td class=\"mono\">0.3–6</td>\n        <td class=\"mini\">老人、笨拙的温柔、喜剧、森林</td>\n      ",
                "\n        <td><b>高音萨克斯</b></td>\n        <td>萨克斯 · 铜管的身子木管的心</td>\n        <td class=\"mono\">A♭3–E6</td>\n        <td class=\"mono\">208 Hz – 1.3 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">孤独的领奏、教堂、远处的哭</td>\n      ",
                "\n        <td><b>中音萨克斯</b></td>\n        <td>萨克斯 · 铜管的身子木管的心</td>\n        <td class=\"mono\">D♭3–A5</td>\n        <td class=\"mono\">139 Hz – 880 Hz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">夜、雨、霓虹、欲言又止</td>\n      ",
                "\n        <td><b>次中音萨克斯</b></td>\n        <td>萨克斯 · 铜管的身子木管的心</td>\n        <td class=\"mono\">A♭2–E5</td>\n        <td class=\"mono\">104 Hz – 659 Hz</td>\n        <td class=\"mono\">0.5–8</td>\n        <td class=\"mini\">老电影、深夜电台、一个人的吧台</td>\n      ",
                "\n        <td><b>上低音萨克斯</b></td>\n        <td>萨克斯 · 铜管的身子木管的心</td>\n        <td class=\"mono\">D♭2–A4</td>\n        <td class=\"mono\">69.3 Hz – 440 Hz</td>\n        <td class=\"mono\">0.4–6</td>\n        <td class=\"mini\">低频的咆哮、街头、走路的重量</td>\n      ",
                "\n        <td><b>小号</b></td>\n        <td>铜管族</td>\n        <td class=\"mono\">E3–D6</td>\n        <td class=\"mono\">165 Hz – 1.2 kHz</td>\n        <td class=\"mono\">0.5–8</td>\n        <td class=\"mini\">宣告、太阳、军号、胜利那一下</td>\n      ",
                "\n        <td><b>圆号</b></td>\n        <td>铜管族</td>\n        <td class=\"mono\">B2–F5</td>\n        <td class=\"mono\">123 Hz – 698 Hz</td>\n        <td class=\"mono\">0.3–6</td>\n        <td class=\"mini\">森林、远山、呼唤、雾里的号角</td>\n      ",
                "\n        <td><b>长号</b></td>\n        <td>铜管族</td>\n        <td class=\"mono\">E2–B♭4</td>\n        <td class=\"mono\">82.4 Hz – 466 Hz</td>\n        <td class=\"mono\">0.3–6</td>\n        <td class=\"mini\">庄严、神的低音、滑稽的滑音</td>\n      ",
                "\n        <td><b>大号</b></td>\n        <td>铜管族</td>\n        <td class=\"mono\">D1–F4</td>\n        <td class=\"mono\">36.7 Hz – 349 Hz</td>\n        <td class=\"mono\">0.25–4</td>\n        <td class=\"mini\">重量、地板、笨重的温柔</td>\n      ",
                "\n        <td><b>定音鼓</b></td>\n        <td>打击 · 有音高的那些</td>\n        <td class=\"mono\">D2–A3</td>\n        <td class=\"mono\">73.4 Hz – 220 Hz</td>\n        <td class=\"mono\">0.25–6</td>\n        <td class=\"mini\">雷、命运、心跳突然加速</td>\n      ",
                "\n        <td><b>马林巴</b></td>\n        <td>打击 · 有音高的那些</td>\n        <td class=\"mono\">C2–C7</td>\n        <td class=\"mono\">65.4 Hz – 2.1 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">木头的雨、客厅、温柔的攻击</td>\n      ",
                "\n        <td><b>颤音琴</b></td>\n        <td>打击 · 有音高的那些</td>\n        <td class=\"mono\">F3–F6</td>\n        <td class=\"mono\">175 Hz – 1.4 kHz</td>\n        <td class=\"mono\">0.4–8</td>\n        <td class=\"mini\">冷光、悬置、回忆、医院走廊</td>\n      ",
                "\n        <td><b>男低音</b></td>\n        <td>人声 · 六把尺子</td>\n        <td class=\"mono\">E2–E4</td>\n        <td class=\"mono\">82.4 Hz – 330 Hz</td>\n        <td class=\"mono\">0.3–5</td>\n        <td class=\"mini\">稳、父辈、地基、说话不用大声</td>\n      ",
                "\n        <td><b>男中音</b></td>\n        <td>人声 · 六把尺子</td>\n        <td class=\"mono\">A2–A4</td>\n        <td class=\"mono\">110 Hz – 440 Hz</td>\n        <td class=\"mono\">0.3–5</td>\n        <td class=\"mini\">叙述者、讲故事的人、普通人的心事</td>\n      ",
                "\n        <td><b>男高音</b></td>\n        <td>人声 · 六把尺子</td>\n        <td class=\"mono\">C3–C5</td>\n        <td class=\"mono\">131 Hz – 523 Hz</td>\n        <td class=\"mono\">0.3–5</td>\n        <td class=\"mini\">燃烧、告白、把话喊出来</td>\n      ",
                "\n        <td><b>女低音</b></td>\n        <td>人声 · 六把尺子</td>\n        <td class=\"mono\">F3–F5</td>\n        <td class=\"mono\">175 Hz – 698 Hz</td>\n        <td class=\"mono\">0.3–5</td>\n        <td class=\"mini\">厚、稳、母亲、不张扬的暖</td>\n      ",
                "\n        <td><b>女中音</b></td>\n        <td>人声 · 六把尺子</td>\n        <td class=\"mono\">A3–A5</td>\n        <td class=\"mono\">220 Hz – 880 Hz</td>\n        <td class=\"mono\">0.3–5</td>\n        <td class=\"mini\">欲言又止、暧昧、说了一半的话</td>\n      ",
                "\n        <td><b>女高音</b></td>\n        <td>人声 · 六把尺子</td>\n        <td class=\"mono\">C4–C6</td>\n        <td class=\"mono\">262 Hz – 1.0 kHz</td>\n        <td class=\"mono\">0.3–5</td>\n        <td class=\"mini\">光、穿破、祈祷、不需要扩音</td>\n      ",
                "\n        <td><b>二胡</b></td>\n        <td>民族乐器</td>\n        <td class=\"mono\">D4–D7</td>\n        <td class=\"mono\">294 Hz – 2.3 kHz</td>\n        <td class=\"mono\">0.3–8</td>\n        <td class=\"mini\">哭腔、北风、说书、一个人</td>\n      ",
                "\n        <td><b>琵琶</b></td>\n        <td>民族乐器</td>\n        <td class=\"mono\">A2–E6</td>\n        <td class=\"mono\">110 Hz – 1.3 kHz</td>\n        <td class=\"mono\">1–14</td>\n        <td class=\"mini\">珠落玉盘、急促叙事、刀光</td>\n      ",
                "\n        <td><b>古筝</b></td>\n        <td>民族乐器</td>\n        <td class=\"mono\">D2–D6</td>\n        <td class=\"mono\">73.4 Hz – 1.2 kHz</td>\n        <td class=\"mono\">0.5–12</td>\n        <td class=\"mini\">水、风、山、刀光</td>\n      ",
                "\n        <td><b>竹笛</b></td>\n        <td>民族乐器</td>\n        <td class=\"mono\">D4–D7</td>\n        <td class=\"mono\">294 Hz – 2.3 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">田野、清晨、少年、风穿过竹林</td>\n      ",
                "\n        <td><b>箫</b></td>\n        <td>民族乐器</td>\n        <td class=\"mono\">D4–E6</td>\n        <td class=\"mono\">294 Hz – 1.3 kHz</td>\n        <td class=\"mono\">0.2–5</td>\n        <td class=\"mini\">夜、月、独处、气声</td>\n      ",
                "\n        <td><b>唢呐</b></td>\n        <td>民族乐器</td>\n        <td class=\"mono\">B♭3–B♭6</td>\n        <td class=\"mono\">233 Hz – 1.9 kHz</td>\n        <td class=\"mono\">0.5–10</td>\n        <td class=\"mini\">红白喜事、穿透、乡土、生猛</td>\n      ",
                "\n        <td><b>合成器</b></td>\n        <td>电声与合成</td>\n        <td class=\"mono\">C0–C8</td>\n        <td class=\"mono\">16.4 Hz – 4.2 kHz</td>\n        <td class=\"mono\">0–16</td>\n        <td class=\"mini\">未来、无来源、空间、机器的心跳</td>\n      ",
                "\n        <td><b>808 低音</b></td>\n        <td>电声与合成</td>\n        <td class=\"mono\">C1–C3</td>\n        <td class=\"mono\">32.7 Hz – 131 Hz</td>\n        <td class=\"mono\">0–4</td>\n        <td class=\"mini\">低频的墙、街头、心跳</td>\n      "
              ],
              "wide": true,
              "caption": "",
              "className": "speed",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>织密单位是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>音头/秒</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，与乐理课第 09 节律动用的是同一个口径：\n      实际演奏的音头数 ÷ 时长。所以这里的数字可以直接和那边的节奏型对账。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三句话带走</h3>\n    <ul class=\"plain\">\n      <li><b>音域决定\"能不能\"，常用区决定\"好不好\"，织密决定\"糊不糊\"。</b>配器冲突多数发生在第二、第三条上。</li>\n      <li><b>低音是稀缺资源，中频是战场，高音是装饰。</b>所有\"再加一件乐器\"的冲动，先问它加在哪一格。</li>\n      <li><b>选乐器不是选音色，是选它允许你做的动作。</b>滑音、按音、贴膜、失真——这些才是乐器真正的身份证。</li>\n    </ul>\n  </div>",
              "kind": "html"
            }
          ]
        }
      ]
    },
    {
      "id": "lyric",
      "title": "作词课",
      "subtitle": "先查判据，再动笔",
      "source": "lyric.html",
      "accent": "#2E8B7B",
      "intro": "这是乐理课的姊妹篇。乐理课回答\"声音怎么组织\"，这一页回答\"词怎么写才成立\"。 两者的分界线很清楚：凡是能变成一次发声、能听出差别的事，都归乐理课； 凡是只能人读、只看\"这样写是不是更好\"的事，都归这里。 所以这一页没有播放键——不是省事，是这些判据本来就不长在耳朵上。 从体裁表开始，一路到专辑规划与自检器，把\"凭感觉写\"变成\"照着判据改\"。",
      "sections": [
        {
          "id": "s-rule",
          "num": "00",
          "title": "先分清：词不是诗",
          "lead": "写词和写诗共享材料，不共享判据。诗靠读，词靠唱—— 每一句都要塞得进旋律，还要在旋律上不露破绽。更麻烦的是，词的毛病分两种： 一种能数出来，一种只能读出来。分不清这两层，就会拿\"读着还行\"糊弄自己。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">写词和写诗共享材料，不共享判据。诗靠<b>读</b>，词靠<b>唱</b>——\n    每一句都要塞得进旋律，还要在旋律上不露破绽。更麻烦的是，词的毛病分两种：\n    一种能数出来，一种只能读出来。<b>分不清这两层，就会拿\"读着还行\"糊弄自己。</b></p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>两层判据：能数的 / 只能人读的</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:22%\">层级</th><th style=\"width:40%\">判据</th><th>判法</th></tr>",
              "rows": [
                "<td><b class=\"v-ok\">能数</b></td>\n        <td>抽象名词 ≤2 个；连续全韵 ≤2 行；一段形容词 ≤3 个；句长方差；钩子 3–10 字</td>\n        <td class=\"mini\">手动按阈值数。本页末尾的自检器能替你数掉一半</td>",
                "<td><b class=\"v-warn\">只能人读</b></td>\n        <td>画面是否成立（删掉情绪词还剩下什么）；主歌二是否真的发展了；\n          语义有没有被韵脚破坏；念着顺不顺</td>\n        <td class=\"mini\"><b>朗读</b>。这四条没有替代品，脚本碰不了</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>下面每一节都会标出它属于哪一层。凡标「人读」的，\n      本页不会假装能自动检查——说查过而没查，比不查更糟。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>一条贯穿全页的换算：中文字数 ≈ 英文重音数</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">维度</th><th style=\"width:37%\">中文（普通话）</th><th>英文</th></tr>",
              "rows": [
                "<td>计时方式</td><td>按<b>字</b>计时：每个字约等长</td><td>按<b>重音</b>计时：重音等距，虚词被压缩</td>",
                "<td>数什么</td><td>字数</td><td><b>重音数</b>（音节数是次要的）</td>",
                "<td>一句话的直觉</td><td>8 字一句</td><td>一行 3–5 个重音（音节可以 8–12 个）</td>",
                "<td>第一硬门</td><td>押韵方案（按体裁定）</td><td><b>prosody</b>：重音必须落强拍</td>",
                "<td>成熟标志</td><td>敢用近韵</td><td>敢用<b>斜韵</b></td>",
                "<td>最大俗气</td><td>霓虹 / 破碎 / 永恒</td><td>love / forever / destiny</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>这张表是第 03、04 两节的索引。它和乐理课第 11 节的「计时法」是同一件事的两种说法：\n      那边用三条时间轴把它播出来听，这边用它决定\"一句该写几个字\"。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-genre",
          "num": "01",
          "title": "体裁决定押韵：先查表，再动笔",
          "lead": "没有普适默认。每种体裁有自己的押韵约定——给民谣 ballad 用 AABB 密集尾韵、 给说唱用\"押韵少一点\"，都会立刻露出外行感。你最该改掉的坏习惯， 是拿\"我记得的流行歌怎么押\"去套所有歌。点体裁看它的约定：",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\"><b>没有普适默认。</b>每种体裁有自己的押韵约定——给民谣 ballad 用 AABB 密集尾韵、\n    给说唱用\"押韵少一点\"，都会立刻露出外行感。你最该改掉的坏习惯，\n    是拿\"我记得的流行歌怎么押\"去套所有歌。点体裁看它的约定：</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <div class=\"row\"><span class=\"chip on is-static\" aria-disabled=\"true\">流行</span><span class=\"chip is-static\" aria-disabled=\"true\">民谣</span><span class=\"chip is-static\" aria-disabled=\"true\">叙事歌</span><span class=\"chip is-static\" aria-disabled=\"true\">摇滚</span><span class=\"chip is-static\" aria-disabled=\"true\">朋克</span><span class=\"chip is-static\" aria-disabled=\"true\">说唱</span><span class=\"chip is-static\" aria-disabled=\"true\">R&amp;B</span><span class=\"chip is-static\" aria-disabled=\"true\">电子</span><span class=\"chip is-static\" aria-disabled=\"true\">氛围</span><span class=\"chip is-static\" aria-disabled=\"true\">爵士</span><span class=\"chip is-static\" aria-disabled=\"true\">布鲁斯</span><span class=\"chip is-static\" aria-disabled=\"true\">乡村</span><span class=\"chip is-static\" aria-disabled=\"true\">古风</span></div>\n    <div class=\"gpanel\">\n    <div class=\"gname\">流行 Pop <span class=\"mini mono\">Pop</span></div>\n    <div class=\"grow\">\n      <div>\n        <div class=\"mini\" style=\"margin-bottom:6px\">默认押韵方案</div>\n        <div class=\"schg\"><div class=\"sch x\">X</div><div class=\"sch a\">A</div><div class=\"sch x\">X</div><div class=\"sch a\">A</div></div>\n        <div class=\"mini\" style=\"margin-top:6px\">第 1–4 行（X ＝ 不押）</div>\n      </div>\n      <div class=\"gmeta\">\n        <div>严格度 <b>低</b></div>\n        <div>句式 <b>7–11 字/句，对仗不严</b></div>\n        <div style=\"margin-top:8px\">副歌用开口韵；近韵优于硬全韵</div>\n      </div>\n    </div></div>\n    <div class=\"note\">严格度不是\"好不好\"，是<b>这套体裁对\"预期被满足\"的容忍度</b>：\n      说唱要塞满韵脚才撑得住 flow，R&amp;B 押松了才不打断转音。同一段词换个体裁，可能完全不合格。</div>\n    <div class=\"termnote\">\n      <b>三个词要解释，因为中文里常被混着用：</b>\n      <b>ballad</b> 是\"民谣叙事曲\"——它靠讲故事推进，所以押韵可以疏（ABCB），\n      不等于中文口语里的\"抒情慢歌\"（后者更接近 <span class=\"mono\">power ballad</span>）。\n      <b>flow</b> 是说唱里字落在拍子上的流动感：韵脚越密、句内韵越多，flow 越站得住；\n      词写得再漂亮，落不到拍子上就没有 flow。\n      <b>R&amp;B</b> 是节奏布鲁斯，唱腔转音多，所以词必须松——每个字都咬死就没法转了。\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>三种典型翻车</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">翻车</th><th style=\"width:37%\">表现</th><th>修法</th></tr>",
              "rows": [
                "<td>给民谣用密集全韵</td><td class=\"mini\">每句都在喊，像儿歌</td><td class=\"mini\">改 ABCB，只押 2/4 行</td>",
                "<td>给说唱用抒情式散押</td><td class=\"mini\">词写得好，但唱不出 flow</td><td class=\"mini\">改严格 AABB + 补句内韵</td>",
                "<td>给古风堆辞藻</td><td class=\"mini\">通篇意象，没有情绪落点</td><td class=\"mini\">每个意象必须指向同一种情绪，砍掉无用的</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-rhyme",
          "num": "02",
          "title": "韵脚五型与方案字母表",
          "lead": "押韵不是\"押上\"或\"没押上\"两档。押得准、押得偏、押在句子里——是三种不同的工具， 混着用才不会腻。而\"哪几行押\"这件事有字母表，写之前先选一种，一段之内不许中途换方案。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">押韵不是\"押上\"或\"没押上\"两档。<b>押得准、押得偏、押在句子里</b>——是三种不同的工具，\n    混着用才不会腻。而\"哪几行押\"这件事有字母表，写之前先选一种，<b>一段之内不许中途换方案</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>韵脚五型</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:13%\">类型</th><th style=\"width:30%\">英文（为什么叫这个）</th><th style=\"width:21%\">定义</th><th style=\"width:15%\">例</th><th>怎么用</th></tr>",
              "rows": [
                "\n    <td><b>全韵</b></td>\n    <td class=\"mini\"><span class=\"mono\">perfect rhyme</span><br><span style=\"color:var(--faint)\">\"完全的\"韵：韵母一模一样，严丝合缝</span></td>\n    <td class=\"mini\">韵母完全相同</td><td class=\"mini\">冷 / 静</td>\n    <td class=\"mini\">只留给情绪转折那一次</td>",
                "\n    <td><b>斜韵</b></td>\n    <td class=\"mini\"><span class=\"mono\">slant rhyme</span><br><span style=\"color:var(--faint)\">\"斜的\"韵：擦着边、没对准，也叫 near rhyme</span></td>\n    <td class=\"mini\">韵腹近、韵尾不同</td><td class=\"mini\">丢 / 走</td>\n    <td class=\"mini\">主力。留一点\"没解决\"的张力</td>",
                "\n    <td><b>元音韵</b></td>\n    <td class=\"mini\"><span class=\"mono\">assonance</span><br><span style=\"color:var(--faint)\">assonance 管元音：只元音相同，韵尾不管（A 记元音）</span></td>\n    <td class=\"mini\">只元音相同，韵尾可以不同</td><td class=\"mini\">湖 / 路 / 苦（都是 u）</td>\n    <td class=\"mini\">句中、行内</td>",
                "\n    <td><b>辅音韵</b></td>\n    <td class=\"mini\"><span class=\"mono\">consonance</span><br><span style=\"color:var(--faint)\">consonance 管辅音：只收尾辅音相同（C 记辅音）</span></td>\n    <td class=\"mini\">韵尾辅音相同</td><td class=\"mini\">心 / 深（-n 收尾）</td>\n    <td class=\"mini\">句中</td>",
                "\n    <td><b>句内韵</b></td>\n    <td class=\"mini\"><span class=\"mono\">internal rhyme</span><br><span style=\"color:var(--faint)\">\"内部的\"韵：不跨行，一行里自己跟自己押</span></td>\n    <td class=\"mini\"><b>一行之内</b>就押上</td><td class=\"mini\">火烧眉毛，才想起水</td>\n    <td class=\"mini\">说唱与 Trap 的主力，流行一段 1–2 处</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>全韵密集会像儿歌，全是斜韵会显得懒。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>全韵留在一两个关键位置</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，\n      其余用斜韵托着——那个\"没解决\"的张力才是成熟的听感。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>两个英文词要拆开看：</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>perfect</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>是\"完全的\"——韵母一模一样，严丝合缝；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>slant</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>是\"斜的\"——擦着边、没对准。所以全韵／斜韵不是\"好／坏\"两档，\n      是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>对准与没对准</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。同理</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>assonance 管元音、consonance 管辅音</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（首字母 A / C 就是记法）。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>一个术语要纠正：</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>有些资料把 assonance 叫「头韵」，那是笔误。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>头韵（alliteration）</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>指词首辅音相同，如</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"mono\">helplessly hoping</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>元音韵（assonance）</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>才是韵母相同，如</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"mono\">lake / fate</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      叫混了会在跟人讨论时露怯。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>八种押韵方案</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:16%\">方案</th><th style=\"width:22%\">结构</th><th style=\"width:32%\">听感</th><th>风险</th></tr>",
              "rows": [
                "\n    <td><b class=\"mono\">AABB</b></td><td class=\"mini\">两行一押</td>\n    <td class=\"mini\">稳、当场解决</td><td class=\"mini\">连续用＝童谣感</td>",
                "\n    <td><b class=\"mono\">ABAB</b></td><td class=\"mini\">隔行押</td>\n    <td class=\"mini\">经典、延迟解决</td><td class=\"mini\">太整齐会假</td>",
                "\n    <td><b class=\"mono\">ABCB</b></td><td class=\"mini\">偶数行押</td>\n    <td class=\"mini\">松、叙事感强（民谣-ballad 标准）</td><td class=\"mini\">太平，需要 hook 撑</td>",
                "\n    <td><b class=\"mono\">AAB</b></td><td class=\"mini\">三行式</td>\n    <td class=\"mini\">布鲁斯标志（第三行应答第一行）</td><td class=\"mini\">只在布鲁斯里成立</td>",
                "\n    <td><b class=\"mono\">AAAAX</b></td><td class=\"mini\">四行同韵 + 意外收尾</td>\n    <td class=\"mini\">强铺垫、反转收尾</td><td class=\"mini\">收尾必须真的意外</td>",
                "\n    <td><b class=\"mono\">XAXA</b></td><td class=\"mini\">松散</td>\n    <td class=\"mini\">口语感（流行/摇滚常用）</td><td class=\"mini\">松过头就没记忆点</td>",
                "\n    <td><b class=\"mono\">AABA</b></td><td class=\"mini\">三行同 + 变奏</td>\n    <td class=\"mini\">爵士标准（32 小节）</td><td class=\"mini\">要唱功撑</td>",
                "\n    <td><b class=\"mono\">ABBA</b></td><td class=\"mini\">抱韵</td>\n    <td class=\"mini\">首尾同韵、环形呼应（中文韵文传统）</td><td class=\"mini\">中间两行容易被忘</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>不押的行写</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b class=\"mono\">X</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。同一字母＝同一组韵。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三条纪律</h3>\n    <ul class=\"plain\">\n      <li><b>主歌低密度，副歌转折处放一个全韵。</b>全韵是重音，不是常态。</li>\n      <li><b>连续全韵不超过 2 行</b>（民谣 AABB 例外，但它靠旋律区分）。</li>\n      <li><b>一段之内不许中途换方案</b>，换段可以。</li>\n    </ul>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-cn",
          "num": "03",
          "title": "中文：字数、顿点、开口度",
          "lead": "中文按字计时，所以中文写词的第一件事是数。 但字数只是下限——同样七个字，切分不同就是两句话。切分（顿点）决定旋律在哪里呼吸。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">中文按字计时，所以中文写词的第一件事是<b>数</b>。\n    但字数只是下限——同样七个字，切分不同就是两句话。切分（顿点）决定旋律在哪里呼吸。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>句式与切分</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:12%\">句式</th><th style=\"width:26%\">常见切分</th><th style=\"width:30%\">适配</th><th>例</th></tr>",
              "rows": [
                "\n    <td><b>四言</b></td><td class=\"mini mono\">2+2</td>\n    <td class=\"mini\">短促、好记</td><td class=\"mini\">意味 / 阑珊</td>",
                "\n    <td><b>五言</b></td><td class=\"mini mono\">2+3（沉稳）</td>\n    <td class=\"mini\">国风、叙事</td><td class=\"mini\">明月 / 几时有</td>",
                "\n    <td><b>五言</b></td><td class=\"mini mono\">3+2（灵动）</td>\n    <td class=\"mini\">轻快的叙述</td><td class=\"mini\">把酒 / 问青天</td>",
                "\n    <td><b>七言</b></td><td class=\"mini mono\">4+3（最稳）</td>\n    <td class=\"mini\"><b>华语流行主力</b></td><td class=\"mini\">想你时 / 你在天边</td>",
                "\n    <td><b>七言</b></td><td class=\"mini mono\">2+2+3</td>\n    <td class=\"mini\">R&amp;B、中快板</td><td class=\"mini\">开了灯 / 眼前 / 的模样</td>",
                "\n    <td><b>八言</b></td><td class=\"mini mono\">4+4</td>\n    <td class=\"mini\">副歌大段抒情</td><td class=\"mini\">开了灯 / 眼前的模样</td>",
                "\n    <td><b>长句</b></td><td class=\"mini mono\">不强求工整</td>\n    <td class=\"mini\">叙事、抓逻辑重音</td><td class=\"mini\">靠<b>换气口</b>断句，不靠字数</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>同一段素材，把两种切分都试读一遍</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，选最贴合旋律呼吸的那个。\n      同一段内交错切分比通篇一种更鲜活；长短句穿插，层次立刻拉开。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>破格只给情绪需要的那一句。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>字数参考（不是规定，是安全区）</h3>\n    <div class=\"grid2\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\">主歌</div><div class=\"big\">5–9 字</div>\n        <div class=\"mini\" style=\"margin-top:4px\">古风可长句化；民谣可口语化放宽</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\">副歌</div><div class=\"big\">7–11 字</div>\n        <div class=\"mini\" style=\"margin-top:4px\">超了就得靠拖腔或删字，别硬塞</div>\n      </div>\n    </div>\n    <div class=\"note\">字数超了怎么办：<b>删字永远比加气有效</b>。这一条在乐理课第 11 节「气口」那张卡上\n      是能被听出来的（低于 0.75 拍/字就开始赶），这里只给结论。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>开口度：副歌为什么偏爱江阳、发花</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">十三辙按响度排下来，最响的是 <b>江阳（ang）</b> 与 <b>发花（a）</b>，\n      最暗最沉的是 <b>一七（i / ü）</b> 与 <b>姑苏（u）</b>。这不是审美排序，是声学事实：\n      韵腹开口度越大，第一共振峰越高，听着就越响。</p>\n    <div class=\"grid2\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--amber-bg);border-color:#EF9F27\">\n        <div style=\"font-weight:600;color:#412402\">副歌高潮 → 开口辙</div>\n        <div class=\"mini\" style=\"margin-top:4px\">江阳 · 发花 · 言前 · 遥条。闭口韵在长高音上<b>根本撑不住</b>。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--blue-bg);border-color:#85B7EB\">\n        <div style=\"font-weight:600;color:#042C53\">呢喃段 → 闭口辙</div>\n        <div class=\"mini\" style=\"margin-top:4px\">一七 · 姑苏 · 由求 · 中东。细、紧、私语感。</div>\n      </div>\n    </div>\n    <div class=\"note\">完整十三辙表（含每辙收哪些韵母、响度几颗点）在<b>乐理课第 11 节</b>——\n      那边是表格加声学解释，这边不重复造一遍。</div>\n    <div class=\"termnote\">\n      <b>两个声学术语，一句话讲完：</b>一个音节分成<b>韵头 + 韵腹 + 韵尾</b>，\n      <b>韵腹</b>是中间最响的那个元音（\"江\"<span class=\"mono\">jiang</span> 里是 <span class=\"mono\">a</span>），\n      <b>韵尾</b>是它后面的收音（<span class=\"mono\">ng</span>）。\n      开口度说的就是韵腹：<span class=\"mono\">a</span> 嘴张得最大，<span class=\"mono\">i / u</span> 几乎闭着。\n      押韵押的是<b>韵腹 + 韵尾</b>这一整段，所以\"江 / 光\"能押，\"江 / 机\"不能。\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>「念」比「读」重要</h3>\n    <p class=\"mini\">写完<b>大声念出来</b>。念着顺，唱才会顺；念着卡，是句子太长或重音不对。\n      「读」是看字，「念」是让嘴唇和肺替你检查——这是人读层最便宜的一次验证，也是最容易被跳过的一次。</p>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-en",
          "num": "04",
          "title": "英文：数重音，不数字节",
          "lead": "中文那套「字数 / 十三辙 / 开口韵」在英文里全部失效——不是不好用，是量错了东西。 英文的第一硬门是 prosody（词曲贴合）：词的自然重音必须落在旋律的强拍或长音上。 这一条比押韵重要得多。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">中文那套「字数 / 十三辙 / 开口韵」在英文里<b>全部失效</b>——不是不好用，是量错了东西。\n    英文的第一硬门是 <b>prosody（词曲贴合）</b>：词的自然重音必须落在旋律的强拍或长音上。\n    这一条比押韵重要得多。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>为什么重音比押韵要紧</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">我们说 <span class=\"mono\">to-GE-ther</span>，不说 <span class=\"mono\">TO-ge-ther</span>。\n      把重音唱错位置，母语听众会立刻觉得「这歌手不会唱英文」——\n      这是英文版的「倒字」，但后果更重：中文倒字只是别扭，英文 misstress 直接毁掉可信度。</p>\n    <ul class=\"plain\">\n      <li>按<b>正常说话语速</b>念这一行；</li>\n      <li>用笔标出重读音节（大写）；</li>\n      <li>回头看旋律：<b>这些大写音节有没有落在强拍或长音上</b>。</li>\n    </ul>\n    <div class=\"note\">改法只有两条：<b>换词序，或换词</b>。不许靠改旋律迁就词——词是来服务旋律的。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>优雅五条（全是动作，不是形容词）</h3>\n    <div class=\"grid2\">\n      <div class=\"card tight\" style=\"margin:0\">\n        <div style=\"font-weight:600;margin-bottom:4px\">克制</div>\n        <div class=\"mini\" style=\"line-height:1.65\">不出现 love，让事实说话。优雅来自<b>说得比感受少</b>。</div>\n        <div class=\"mini\" style=\"margin-top:8px;color:var(--red)\">✗ I love you more than anything</div>\n        <div class=\"mini\" style=\"color:var(--teal)\">✓ If you're ever in the city, the key's still under the mat</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div style=\"font-weight:600;margin-bottom:4px\">具体</div>\n        <div class=\"mini\" style=\"line-height:1.65\">给真实的时间、地点、物件。<b>具体名词是可信度的证据。</b></div>\n        <div class=\"mini\" style=\"margin-top:8px;color:var(--red)\">✗ your beautiful eyes</div>\n        <div class=\"mini\" style=\"color:var(--teal)\">✓ the way you check the stove twice before we leave</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div style=\"font-weight:600;margin-bottom:4px\">斜韵优于全韵</div>\n        <div class=\"mini\" style=\"line-height:1.65\">连续 4 行全韵 = 儿歌。敢用斜韵才是成熟的标志。</div>\n        <div class=\"mini\" style=\"margin-top:8px;color:var(--red)\">✗ heart / apart / start / part</div>\n        <div class=\"mini\" style=\"color:var(--teal)\">✓ heart / hard · home / gone</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div style=\"font-weight:600;margin-bottom:4px\">动词优于形容词</div>\n        <div class=\"mini\" style=\"line-height:1.65\"><b>形容词是主张，动词是证据。</b>一段形容词超过 3 个，回去改动词。</div>\n        <div class=\"mini\" style=\"margin-top:8px;color:var(--red)\">✗ She was beautiful.</div>\n        <div class=\"mini\" style=\"color:var(--teal)\">✓ She tucked her hair behind her ear before every hard sentence.</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0\">\n        <div style=\"font-weight:600;margin-bottom:4px\">留白</div>\n        <div class=\"mini\" style=\"line-height:1.65\">省掉宾语，让听众自己填。省掉的必须是最重的那一个词。一首最多两处。</div>\n        <div class=\"mini\" style=\"margin-top:8px;color:var(--red)\">✗ I will always remember everything about that night</div>\n        <div class=\"mini\" style=\"color:var(--teal)\">✓ And if you ever…</div>\n      </div></div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>两条传统：选一条，别混着走</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:16%\"></th><th style=\"width:42%\">wit 传统</th><th>plain 传统</th></tr>",
              "rows": [
                "<td class=\"mini\"><b>来源</b></td><td class=\"mini\">爵士标准曲 / 音乐剧</td><td class=\"mini\">民谣 / 现代独立</td>",
                "<td class=\"mini\"><b>优雅来自</b></td><td class=\"mini\">聪明：巧妙的韵、双关、都市感</td><td class=\"mini\">诚实：极简、克制、不解释</td>",
                "<td class=\"mini\"><b>手法</b></td><td class=\"mini\">多音节韵、行内韵、反转句——一句话里塞两个意思</td><td class=\"mini\">短句、白描、一个物件走到底——一句话只说一件事</td>",
                "<td class=\"mini\"><b>风险</b></td><td class=\"mini\">炫技、油腻、听不懂</td><td class=\"mini\">平淡、没钩子</td>",
                "<td class=\"mini\"><b>中文对照</b></td><td class=\"mini\">对应中文的「金句派」</td><td class=\"mini\">对应中文的「口语派」</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>先定一条，整首不换。副歌想燃 → 走 wit；想戳心 → 走 plain。\n      混用的结果是两头不讨好：既不够聪明，也不够诚实。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>改英文词的五动作（按顺序做）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:8%\">#</th><th style=\"width:32%\">动作</th><th>判据</th></tr>",
              "rows": [
                "<td class=\"mono\">1</td>\n      <td><b>删抽象名词到 ≤2</b></td><td class=\"mini\">逐个问：这个词能拍下来吗？不能就换</td>",
                "<td class=\"mono\">2</td>\n      <td><b>形容词换动词</b></td><td class=\"mini\">一段形容词 &gt;3 个，必改</td>",
                "<td class=\"mono\">3</td>\n      <td><b>全韵换斜韵（除转折那句）</b></td><td class=\"mini\">连续 3 行全韵 → 换中间一行</td>",
                "<td class=\"mono\">4</td>\n      <td><b>长句拆两句</b></td><td class=\"mini\">一行超过 12 音节 → 拆</td>",
                "<td class=\"mono\">5</td>\n      <td><b>念一遍找 misstress</b></td><td class=\"mini\">重音落不到强拍 → 换词序，别改旋律</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            }
          ]
        },
        {
          "id": "s-image",
          "num": "05",
          "title": "意象：把情绪挂到物件上",
          "lead": "抽象情绪直接写出来是空的。把它挂到一个具体物件上，就有了画面。 只有一条判据：名词负责可信，动词负责意外——两样里至少要有一处不按常理。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">抽象情绪直接写出来是空的。<b>把它挂到一个具体物件上，就有了画面。</b>\n    只有一条判据：<b>名词负责可信，动词负责意外</b>——两样里至少要有一处不按常理。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>四条路：让名动错位，或者整个换掉</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">原词</th><th style=\"width:44%\">改造后</th><th>错位在哪</th></tr>",
              "rows": [
                "<td>思念</td><td>思念<b>生锈</b></td><td class=\"mini\">抽象名词 + 具体动作</td>",
                "<td>街</td><td>这条街<b>认生</b>了</td><td class=\"mini\">具体名词 + 抽象动作（拟人就是这一路）</td>",
                "<td>时间</td><td>旧 T 恤晒得发白 / 六楼的灯亮了又灭</td><td class=\"mini\">全换成物件，抽象词不出现</td>",
                "<td>释然</td><td>把伞留在门口</td><td class=\"mini\">全换成动作，抽象词不出现</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>四条路选一条。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>名词和动词都各就各位，就是白描，不是意象</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——\"我很孤独\"不叫画面，\n      \"孤独\"配上一个它不该有的动作（生锈、发霉、被叠好塞进抽屉）才有画面。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>判据：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>删掉全部情绪词，画面还在吗？</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>在 → 成立。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>五类可用素材（按最不容易撞车排序）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">类别</th><th style=\"width:46%\">例</th><th style=\"width:16%\">可靠度</th><th>为什么</th></tr>",
              "rows": [
                "\n    <td><b>声音</b></td><td class=\"mini\">锅铲刮锅底、电梯到站的叮、楼下电动车刹车</td>\n    <td class=\"mini\">●●●<span style=\"color:#D6D2C6\"></span></td><td class=\"mini\">最不易撞车</td>",
                "\n    <td><b>温度</b></td><td class=\"mini\">凉掉的粥、贴脸的手、结霜的窗</td>\n    <td class=\"mini\">●●●<span style=\"color:#D6D2C6\"></span></td><td class=\"mini\">身体先于情绪</td>",
                "\n    <td><b>触感</b></td><td class=\"mini\">起球的毛衣、硌手的扶手</td>\n    <td class=\"mini\">●●●<span style=\"color:#D6D2C6\"></span></td><td class=\"mini\">写磨损就有人</td>",
                "\n    <td><b>光</b></td><td class=\"mini\">路灯下的雨、反光条、窗帘缝的光</td>\n    <td class=\"mini\">●●<span style=\"color:#D6D2C6\">●</span></td><td class=\"mini\">略常见，要加细节</td>",
                "\n    <td><b>大词</b></td><td class=\"mini\">星星 / 月亮 / 大海</td>\n    <td class=\"mini\">●<span style=\"color:#D6D2C6\">●●</span></td><td class=\"mini\">空泛——换成你身边能摸到的东西</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>大词（星星、月亮、大海）不是不能用，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>用之前先问：我能不能换成一个我摸得到的东西</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>七种修辞：五种管一句，两种管一段</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>只讲通感和矛盾是不够的——那是两种\"听起来聪明\"的技法，\n      用多了整首词像同一个人在同一个展厅来回走。下面七种按</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>责任范围</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>分两层：\n      句内的用错了废一句，跨句的用错了废一段。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:13%\">修辞</th><th style=\"width:9%\">层级</th><th style=\"width:28%\">怎么用</th><th style=\"width:22%\">例</th><th>踩雷点</th></tr>",
              "rows": [
                "\n    <td><b>比喻</b><br><span class=\"mono mini\">metaphor</span></td>\n    <td class=\"mini\"><span class=\"pill\">句内</span></td>\n    <td class=\"mini\">把一个东西说成另一个。带\"像/如\"是明喻，不带是暗喻。<b>两个东西差得越远，越有效</b>——这叫\"远取譬\"。</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">我的思念是一场慢性的雨</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">喻体和本体必须有一个能被指出来的共同点。\"你的眼睛像眼睛\"不是比喻，是废话</td>",
                "\n    <td><b>借代</b><br><span class=\"mono mini\">metonymy</span></td>\n    <td class=\"mini\"><span class=\"pill\">句内</span></td>\n    <td class=\"mini\">不写人，写与他绑定的那件物；不写整体，写局部。一个物件顶一个人。（用局部代整体叫<b>提喻</b> synecdoche，是它的一个特例）</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">门口那双鞋，我一直没收</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">借来的物必须<b>全曲只指一个人</b>；出现第三件同类物，听众就对不上号了</td>",
                "\n    <td><b>移就</b><br><span class=\"mono mini\">transferred epithet</span></td>\n    <td class=\"mini\"><span class=\"pill\">句内</span></td>\n    <td class=\"mini\">把修饰 A 的词挪去修饰 B。\"潮湿\"本是天气的，给了\"沉默\"。</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">潮湿的沉默 / 失眠的路灯</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">挪完必须还读得通；<b>一句只挪一次</b>，挪两次就是病句</td>",
                "\n    <td><b>通感</b><br><span class=\"mono mini\">synesthesia</span></td>\n    <td class=\"mini\"><span class=\"pill\">句内</span></td>\n    <td class=\"mini\">把一种感官写成另一种感官——其实是移就的特例，但值得单列，因为它最难做假。</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">心跳声像秒针敲打玻璃（听 → 触）</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">一首歌 1–2 处即够，第三处开始像在炫技</td>",
                "\n    <td><b>矛盾</b><br><span class=\"mono mini\">oxymoron</span></td>\n    <td class=\"mini\"><span class=\"pill\">句内</span></td>\n    <td class=\"mini\">两个打架的词放在一起，让它们互相拉扯。副歌张力的主要来源。</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">拥挤的孤独 / 最温柔的伤口</td>\n    <td class=\"mini\" style=\"color:var(--faint)\"><b>只准在副歌或桥段</b>。主歌里用，会因为还没铺垫而显得用力过猛</td>",
                "\n    <td><b>顶真</b><br><span class=\"mono mini\">anadiplosis</span></td>\n    <td class=\"mini\"><span class=\"pill\">跨句</span></td>\n    <td class=\"mini\">上一句的结尾，做下一句的开头。句子像接力一样往前传，不给换气的机会。</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">雨落在屋檐／屋檐下那盏灯／灯我去年就关了</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">两句有推进感，<b>三句以上变绕口令</b>；说唱可以连四个，抒情最多两个</td>",
                "\n    <td><b>反讽</b><br><span class=\"mono mini\">irony</span></td>\n    <td class=\"mini\"><span class=\"pill\">跨句</span></td>\n    <td class=\"mini\">说的字面和真实的意思是反的，靠上下文翻面。听众得先知道真相，才听得出来。</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">我很好，真的好／好到听见你名字要先扶住墙</td>\n    <td class=\"mini\" style=\"color:var(--faint)\"><b>全曲只能用一次</b>，且真相必须在前一段交出来，否则听众会当成真话</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>选哪几个不是口味问题。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>一首词里句内修辞 2–3 种就够，\n      跨句修辞最多一种——顶真和反讽同时用，整段会变成\"作者在表演修辞\"。\n      而比喻是唯一可以反复用的（人话里本来就有），但每次都要</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>远取譬</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：\n      喻体和本体差得越远越好，前提是那个共同点能被指出来。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>国风意象库：48 个词，按情绪分成六组</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">国风真正的坑不是词少，是<b>四个意象服务四种情绪，一句也没立住</b>。\n      所以这张表不按\"山水 / 人事 / 器物\"分（那是词性分类，帮不上忙），\n      而是按<b>这一组只服务哪一种情绪</b>分，每组配一组只属于它的动词。\n      <b>拿错了组，立刻就变成堆辞藻。</b></p>\n    <div>\n    <div class=\"gu-row\">\n      <div class=\"gu-emo\">思念</div>\n      <div class=\"gu-items\">江月 · 孤雁 · 夜雨 · 梧桐 · 残烛 · 锦书 · 旧梦 · 归期</div>\n      <div class=\"gu-act\"><b>配这些动作：</b>等、数、写信、推窗<br><span style=\"color:var(--faint)\">这一组全是\"还没发生\"的东西，动作必须停在等与数上</span></div>\n    </div>\n    <div class=\"gu-row\">\n      <div class=\"gu-emo\">离别</div>\n      <div class=\"gu-items\">长亭 · 渡口 · 驿路 · 柳枝 · 阳关 · 暮雪 · 兰舟 · 关山</div>\n      <div class=\"gu-act\"><b>配这些动作：</b>折、送、回头、解缆<br><span style=\"color:var(--faint)\">动作必须是一次性的——送走就是送走了，加\"再等等\"就废</span></div>\n    </div>\n    <div class=\"gu-row\">\n      <div class=\"gu-emo\">江湖</div>\n      <div class=\"gu-items\">青锋 · 浊酒 · 马蹄 · 风霜 · 故人 · 柴门 · 十年 · 天涯</div>\n      <div class=\"gu-act\"><b>配这些动作：</b>饮、仗剑、敲门、上路<br><span style=\"color:var(--faint)\">这一组要\"在路上\"，动作不准停下来；一停就成乡愁</span></div>\n    </div>\n    <div class=\"gu-row\">\n      <div class=\"gu-emo\">岁月</div>\n      <div class=\"gu-items\">流年 · 铜镜 · 白发 · 旧檐 · 青苔 · 故纸 · 西窗 · 更漏</div>\n      <div class=\"gu-act\"><b>配这些动作：</b>照、数、拂、吹<br><span style=\"color:var(--faint)\">全部是\"慢慢发生的\"，配一个急动作就露馅</span></div>\n    </div>\n    <div class=\"gu-row\">\n      <div class=\"gu-emo\">孤寂</div>\n      <div class=\"gu-items\">空庭 · 寒砧 · 疏帘 · 断弦 · 深雪 · 独酌 · 余烬 · 冷灶</div>\n      <div class=\"gu-act\"><b>配这些动作：</b>坐、听、拨、添<br><span style=\"color:var(--faint)\">这一组的动作幅度必须极小；一有声响，孤寂就散了</span></div>\n    </div>\n    <div class=\"gu-row\">\n      <div class=\"gu-emo\">重逢</div>\n      <div class=\"gu-items\">灯花 · 长街 · 朱门 · 半阙 · 青梅 · 薄酒 · 旧疾 · 旧钥匙</div>\n      <div class=\"gu-act\"><b>配这些动作：</b>认、唤、递、怔<br><span style=\"color:var(--faint)\">落点必须是\"认出\"或\"认不出\"——没有这一下，重逢就不算发生</span></div>\n    </div></div>\n    <div class=\"note\">⚠ 库里的词只是<b>可信的名词</b>。情绪不由名词给，由动词给——\n      \"江月\"本身没有情绪，\"江月照着我喝了第三杯\"才有。\n      <b>一次只选一组</b>：思念的词配到江湖里，前半句还端着，后半句就散了。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-parts",
          "num": "06",
          "title": "段落：主歌铺、副歌砸、桥段翻",
          "lead": "一首歌不是\"一段词重复几遍\"。它是几个职责不同、长度不同的段落拼起来的， 每一段只干一件事。写词之前先画这张表，比先想句子有用得多—— 因为\"这一句放哪儿\"决定它该写成什么样。同样一句\"我一个人吃饭\"， 放在主歌一是交代处境，放在副歌是自怜，放在桥段是对照。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">一首歌不是\"一段词重复几遍\"。它是<b>几个职责不同、长度不同的段落拼起来的</b>，\n    每一段只干一件事。写词之前先画这张表，比先想句子有用得多——\n    因为<b>\"这一句放哪儿\"决定它该写成什么样</b>。同样一句\"我一个人吃饭\"，\n    放在主歌一是交代处境，放在副歌是自怜，放在桥段是对照。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>九段：每一段只干一件事</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>下面按</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>实际出现的顺序</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>排，不是按重要性排——\n      你可以拿它对着一首你熟的歌逐段核对。第四列是判据，答不出来就说明这一段没干自己的活。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:16%\">段</th><th style=\"width:26%\">这一段干什么</th><th style=\"width:28%\">词要交什么</th><th>判据</th></tr>",
              "rows": [
                "\n    <td><b>前奏</b><br><span class=\"mono mini\">intro</span><br><span class=\"mini\" style=\"color:var(--faint)\">4–8 小节</span></td>\n    <td class=\"mini\">定速度、定音色、定空间。<b>不承担信息</b></td>\n    <td class=\"mini\">不写词。要写也只留一声气口或一句残句</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">把前奏里的词删掉，歌有没有变差？没变就差</td>",
                "\n    <td><b>主歌一</b><br><span class=\"mono mini\">verse 1</span><br><span class=\"mini\" style=\"color:var(--faint)\">8–16 小节</span></td>\n    <td class=\"mini\">建立\"谁、在哪儿、缺什么\"</td>\n    <td class=\"mini\">只给处境，不给结论；<b>不许出现情绪词</b></td>\n    <td class=\"mini\" style=\"color:var(--purple)\">读完前四句，能不能指出一件具体的东西？</td>",
                "\n    <td><b>预副歌</b><br><span class=\"mono mini\">pre-chorus</span><br><span class=\"mini\" style=\"color:var(--faint)\">4–8 小节</span></td>\n    <td class=\"mini\">加速：和声往上抬、密度变大，把副歌\"顶\"出来</td>\n    <td class=\"mini\">只做一件事——把副歌的第一句提前预告（可以不给全）</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">把它删掉，副歌还会不会\"砸\"下来？会就没必要留</td>",
                "\n    <td><b>副歌</b><br><span class=\"mono mini\">chorus</span><br><span class=\"mini\" style=\"color:var(--faint)\">8–16 小节</span></td>\n    <td class=\"mini\">每遍词都一样，<b>听众会跟着唱的那一段</b></td>\n    <td class=\"mini\">钩子住这里（3–10 字）；一句只说一件事；<b>只有这一段允许整段停在抽象上</b></td>\n    <td class=\"mini\" style=\"color:var(--purple)\">离开主歌单独听，它还站得住吗？</td>",
                "\n    <td><b>主歌二</b><br><span class=\"mono mini\">verse 2</span><br><span class=\"mini\" style=\"color:var(--faint)\">同主歌一</span></td>\n    <td class=\"mini\">换证据，不换形容词</td>\n    <td class=\"mini\">必须发生一件<b>新的事</b>，而不是把主歌一再说一遍</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">和主歌一比，多了哪一件具体的事？答不出就是重复</td>",
                "\n    <td><b>桥段</b><br><span class=\"mono mini\">bridge</span><br><span class=\"mini\" style=\"color:var(--faint)\">4–8 小节（2 或 4 行）</span></td>\n    <td class=\"mini\">全曲唯一能换视角、换时态、换地点的地方</td>\n    <td class=\"mini\"><b>只准换一样</b>；换完必须回得来</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">桥段之后接回副歌，听众会不会跟丢？</td>",
                "\n    <td><b>间奏</b><br><span class=\"mono mini\">solo / interlude</span><br><span class=\"mini\" style=\"color:var(--faint)\">8–16 小节</span></td>\n    <td class=\"mini\">喘口气，通常在这里升调或转调</td>\n    <td class=\"mini\">不写词。要写就是一段念白，且只能一次</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">这段里人声停下来的理由是什么？</td>",
                "\n    <td><b>尾副歌</b><br><span class=\"mono mini\">final chorus</span><br><span class=\"mini\" style=\"color:var(--faint)\">同副歌</span></td>\n    <td class=\"mini\">最后一次砸，也是全曲的落点</td>\n    <td class=\"mini\"><b>至少改一句</b>，通常改末句（改一个词也算）</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">末句改了，整首的意思有没有跟着翻？</td>",
                "\n    <td><b>尾奏</b><br><span class=\"mono mini\">outro</span><br><span class=\"mini\" style=\"color:var(--faint)\">2–8 小节</span></td>\n    <td class=\"mini\">收。把听众放回现实</td>\n    <td class=\"mini\">留一句没说完的话，或者干脆没有词</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">最后 3 秒，听众带走的是哪一句？</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>中文流行最常见的拼法是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b class=\"mono\">V-C-V-C-B-C</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（主歌–副歌各两遍，桥段，尾副歌）。\n      布鲁斯是另一套：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>12 小节一轮，AAB 三句</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，没有副歌也没有桥段——\n      所以它的\"重复\"由和声管，不由段落管（那套在</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<a href=\"index.html#s-form\">乐理课第 10 节</a>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>）。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>四条纪律：按顺序错都不会错</h3>\n    <div class=\"grid2\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--purple-bg);border-color:#AFA9EC\">\n        <div style=\"font-weight:600;margin-bottom:4px\">① 主歌二换证据，不换形容词</div>\n        <div class=\"mini\">\"更孤独了\"不是发展，\"他开始把两只杯子都洗了\"才是。\n          主歌二的唯一任务，是发生<b>一件主歌一没有的具体的事</b>。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--teal-bg);border-color:#5DCAA5\">\n        <div style=\"font-weight:600;margin-bottom:4px\">② 预副歌只做预告，不做总结</div>\n        <div class=\"mini\">把副歌第一句提前说一半，让听众在副歌真到的时候\"认出它\"。\n          写成\"所以啊人生就是这样\"就废了——那是总结，不是预告。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--amber-bg);border-color:#EF9F27\">\n        <div style=\"font-weight:600;margin-bottom:4px\">③ 桥段只准换一样</div>\n        <div class=\"mini\">换人、换时间、换地点——三样里挑一样。<b>换两样听众就跟丢</b>，\n          而且桥段之后必须回得来：它的功能是\"翻一下\"，不是\"另起一首\"。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border-color:var(--line)\">\n        <div style=\"font-weight:600;margin-bottom:4px\">④ 尾副歌必须改一句</div>\n        <div class=\"mini\">一个字也算。原样重复第三遍＝把前面攒的全扔掉。\n          通常改末句，因为末句是全曲的落点——改完要让前面某一句<b>回头变成另一个意思</b>。</div>\n      </div>\n    </div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>术语：这几个词写歌的人天天挂在嘴上</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:22%\">英文</th><th style=\"width:20%\">中文</th><th>一句人话</th></tr>",
              "rows": [
                "<td class=\"mono\">verse</td><td>主歌</td><td class=\"mini\">\"叙事段\"：每遍词都不一样，负责推进。缩写 <span class=\"mono\">V</span></td>",
                "<td class=\"mono\">chorus</td><td>副歌</td><td class=\"mini\">\"重复段\"：每遍词一样，负责被记住。<b>hook 就住在这一段里</b></td>",
                "<td class=\"mono\">pre-chorus</td><td>预副歌</td><td class=\"mini\">副歌前面那段\"爬坡\"，缩写 <span class=\"mono\">PC</span>；中文也写作\"导歌\"</td>",
                "<td class=\"mono\">bridge</td><td>桥段</td><td class=\"mini\">\"桥\"是从副歌走回副歌的那一截，所以它两头都得接得上。缩写 <span class=\"mono\">B</span></td>",
                "<td class=\"mono\">hook</td><td>钩子</td><td class=\"mini\">全曲最容易被记住的那一下（可以是一句、一个词、一个音型）。<b>不等于副歌</b>：钩子是副歌里最尖的那一点</td>",
                "<td class=\"mono\">outro</td><td>尾奏</td><td class=\"mini\">\"出口\"。相对的 <span class=\"mono\">intro</span> 是入口</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>这些词不是黑话，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>但用错会露怯</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：最常见的是把 hook 当成\"副歌\"的同义词说——\n      副歌可以没有钩子（那样的歌通常记不住），钩子也可以提前出现在主歌里。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>这一节讲的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>一首歌内部</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>怎么分段；几张歌之间怎么排（序章 / 分组 / 收尾、叙事专辑的八个阶段）\n      是另一层的事，在</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<a href=\"#s-album\">第 14 节</a>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-hook",
          "num": "07",
          "title": "钩子七型",
          "lead": "副歌是钩子的载体。先定钩子，再写副歌——反过来做，副歌会变成\"把主歌的话再说一遍\"。 七型里前四型通用，后三型各挂一个派别：选了哪一派，就优先从该派对应的那一型里找。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">副歌是钩子的载体。<b>先定钩子，再写副歌</b>——反过来做，副歌会变成\"把主歌的话再说一遍\"。\n    七型里前四型通用，后三型各挂一个派别：选了哪一派，就优先从该派对应的那一型里找。</p>",
              "kind": "lead"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:16%\">型</th><th style=\"width:26%\">怎么造</th><th style=\"width:32%\">例</th><th>踩雷点</th></tr>",
              "rows": [
                "\n    <td><b>① 环形句</b></td><td class=\"mini\">首尾用同一句短语，给\"完成感\"</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">不要叫我 ← → 不要叫我</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">首尾那句必须真的同字，改一个词就不算环形</td>",
                "\n    <td><b>② 列表升级</b></td><td class=\"mini\">给三样递进的东西，第三样最狠</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">我留了你的外套、你的马克杯、和你说要删掉的那个号码</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">三样必须同属一类，否则是杂货单</td>",
                "\n    <td><b>③ 金句</b></td><td class=\"mini\">一个带矛盾的判断句</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">我走进去像付了钱要被看见 / 我的笑有收据</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">一段只留一句，多了就是格言腔</td>",
                "\n    <td><b>④ 回扣句</b></td><td class=\"mini\">把主歌的意象拧一下再出现</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">植物还朝着窗户倾斜 → 植物现在朝着门倾斜</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">主歌必须真的先出现过那个物</td>",
                "\n    <td><b>⑤ 反向定义型</b></td><td class=\"mini\">先立一个通行标准，再用一句掀翻它</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">谁说站在光里的才算英雄</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">一首先行标准只能掀一次，掀两次就变抱怨</td>",
                "\n    <td><b>⑥ 物态变化型</b></td><td class=\"mini\">不写判断，靠同一件物在两个时间点的状态差</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">伞立在门口 → 伞在柜顶落了灰</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">后一次必须带新的修饰，否则听众不知道你在说哪把伞</td>",
                "\n    <td><b>⑦ 概念贯穿型</b></td><td class=\"mini\">把一个系统术语落到最日常的一句上</td>\n    <td class=\"mini\" style=\"color:var(--purple)\">我们只是熵增到某一刻</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">术语只准出现这一个，两个就没人记得住</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三条硬指标（七型同时生效）</h3>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"big\">3–10 字</div><div class=\"mini\">能独立站住，脱离上下文也成立</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"big\">落强拍 / 长音</div><div class=\"mini\">埋在密集小字里＝记不住</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"big\">开口元音多</div><div class=\"mini\">好唱、好记、能拖</div>\n      </div>\n    </div>\n    <div class=\"note\">第三条是声学的：开口元音的第一共振峰高，唱到高音时不用挤嗓子。\n      这条和乐理课第 11 节的十三辙响度是同一个道理。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>歌名：钩子的最短版本</h3>\n    <p class=\"mini\" style=\"margin-bottom:10px\">歌名不属于正文，却决定别人点不点开——它几乎总是<b>从钩子里掐出来的那一截</b>。\n      写完之后再做这一步，别一开始就取名字：先取名字会逼着你往那个词上凑。</p>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--purple-bg);border-color:#AFA9EC\">\n        <div style=\"font-weight:600;margin-bottom:4px\">从钩子里剪</div>\n        <div class=\"mini\">副歌里最能独立站住的那 2–5 个字。剪完要还读得通——\n          \"说好不哭的人哭了\"→《说好不哭》，剪掉的正是解释部分。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--teal-bg);border-color:#5DCAA5\">\n        <div style=\"font-weight:600;margin-bottom:4px\">用物件，不用情绪</div>\n        <div class=\"mini\">《外套》《六楼的灯》比《思念》《遗憾》好——\n          <b>歌名是搜索结果，不是心情标签</b>：情绪词重名率极高，物件不会。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--amber-bg);border-color:#EF9F27\">\n        <div style=\"font-weight:600;margin-bottom:4px\">不许剧透结尾</div>\n        <div class=\"mini\">名字要把人勾进来，不能替他把话说完。桥段才交出去的真相，\n          别写进标题——那是把门票和结局一起卖了。</div>\n      </div>\n    </div>\n    <div class=\"note\"><b>一条检验：</b>把歌名单独发给一个没听过这首歌的人，问他\"你觉得这是讲什么的\"。\n      答得出方向、但答不出结局，就是对的；答\"不知道\"太虚，答得太准就剧透了。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-school",
          "num": "08",
          "title": "八派：这一句靠什么成立",
          "lead": "词写得没毛病，但不动人——问题几乎总在\"用力用错了路\"。 打动人只有三条路：被看见、被说破、被抬高。认错路，再努力也白费。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">词写得没毛病，但不动人——问题几乎总在\"用力用错了路\"。\n    打动人只有三条路：<b>被看见、被说破、被抬高</b>。认错路，再努力也白费。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>三种力</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">力</th><th style=\"width:26%\">听众的感受</th><th style=\"width:36%\">靠什么实现</th><th>对应派别</th></tr>",
              "rows": [
                "<td><b class=\"v-ok\">被看见</b></td><td>「这说的就是我」</td>\n        <td>准确的具体——具体到他自己都没说出口</td><td class=\"mini\">物证派 · 私语派 · 意象派</td>",
                "<td><b>被说破</b></td><td>「原来是这样」</td>\n        <td>一句判断——把说不清的东西一次说清</td><td class=\"mini\">金句派 · 口语派 · 概念派</td>",
                "<td><b class=\"v-warn\">被抬高</b></td><td>「原来我也可以」</td>\n        <td>把个人接到更大的东西上</td><td class=\"mini\">时代派 · 宣言派</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>用法：先定主派（决定整首骨架），最多再加一个辅派</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（只用在副歌或桥段）。一首歌最多两派——三派以上必然互相打架，最后什么都不是。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>物证派<span class=\"force seen\">被看见</span></h4>\n      <div class=\"core\">不写关系，写关系留下的那件东西。情绪不直接出场，靠一件物的状态替它说话。</div>\n      <ol><li>选一件<b>有履历</b>的物——被使用过、身上有时间</li><li>让物的状态在歌里<b>改变</b>（在位 → 不在）</li><li>写磨损，不写物件</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 流行 · ballad · 民谣 · 乡村<br>\n        <span class=\"no\">不适合</span> 说唱 · 宣言派场合\n      </div>\n      <div class=\"judge\">可量化判据：该物名词全篇 ≥2 次；后一次带状态修饰（前后缀不同）</div>\n      <div class=\"bad\">会写坏成：写成说明书 / 物人脱钩 / 四件物各出现一次没有一件留下来</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>私语派<span class=\"force seen\">被看见</span></h4>\n      <div class=\"core\">亲密感来自<b>不该说出口的用词</b>。不是小声说话，是用了只有一个人听得懂的词。</div>\n      <ol><li>非常规搭配：语义距离远的两个词硬接</li><li>身体部位具体化（虎口 / 锁骨 / 后颈）</li><li>句尾不说完，省掉最重的那一个词</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 独立流行 · Lo-Fi · R&amp;B · 电子<br>\n        <span class=\"no\">不适合</span> 宣言派 · 说唱\n      </div>\n      <div class=\"judge\">可量化判据：非常规搭配每段 ≤2 处；以 ≤7 字短句为主</div>\n      <div class=\"bad\">会写坏成：为奇而奇（读不通了）/ 拗口唱不出 / 通篇私语没有对比</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>金句派<span class=\"force told\">被说破</span></h4>\n      <div class=\"core\">一句<b>脱离上下文也能被单独引用</b>的话。靠悖论与反向定义，不靠形容词堆。</div>\n      <ol><li>悖论句：越 X 越 Y / X 是 Y 的 Z</li><li>反向定义：先立标准再掀翻</li><li>把抽象写成物理量（时间会偷、遗憾有重量）</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 流行 · 粤语流行 · 爵士<br>\n        <span class=\"no\">不适合</span> 电子 · 氛围\n      </div>\n      <div class=\"judge\">可量化判据：每段「可独立成句的判断句」≤1，超出报「金句过载」</div>\n      <div class=\"bad\">会写坏成：金句过载（每句都想被记住＝每句都记不住）/ 假悖论 / 格言腔</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>口语派<span class=\"force told\">被说破</span></h4>\n      <div class=\"core\">拒绝修辞，用一句大实话把事说清。力来自<b>这人真的经历过</b>，不是这人真会写。</div>\n      <ol><li>第二人称说话体（一段最多一个话头）</li><li>具体刻度：年龄、金额、年份、次数</li><li>长句破格，靠逗号推进</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 民谣 · ballad · 城市流行 · 乡村<br>\n        <span class=\"no\">不适合</span> 古风 · 宣言派\n      </div>\n      <div class=\"judge\">可量化判据：句长方差允许放大到 2 倍（<b>本派与句长规则的唯一例外</b>）；抽象名词（人生 / 命运 / 世界 / 永远）≤1</div>\n      <div class=\"bad\">会写坏成：口水化（大白话≠啰嗦）/ 滑成说教 / 通篇口语一句都记不住</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>意象派<span class=\"force seen\">被看见</span></h4>\n      <div class=\"core\">用公共文化符号造画面。<b>关键不是词藻，是工序</b>——一句里走完\"材料＋工艺＋时间\"。</div>\n      <ol><li>工序本身就带时间感（拉坯 → 施釉 → 入窑 → 开片）</li><li>名词作主语，动词省主语（釉色在窑里转深）</li><li>镜头切换：一句特写 → 一句空镜 → 情绪落在空镜上</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 古风 / 国风 · ballad · 独立流行<br>\n        <span class=\"no\">不适合</span> 说唱 · 电子\n      </div>\n      <div class=\"judge\">可量化判据：古典意象词每段 ≤3；生僻字 / 文言虚词占比设上限</div>\n      <div class=\"bad\">会写坏成：堆辞藻（四个意象服务四种情绪＝空洞）/ 只有材料没有工序 / 用典要注释</div>\n      <div class=\"extra\">⚠ <b>古风是体裁外套，不是本派专属</b>——同一层古风外套还能套在物证派或宣言派上。本派是「写文化物件」时最贴的一副骨架；语体选型、文言浓度与物候时序见<a href=\"#s-guofeng\">第 09 节</a>。</div>\n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>时代派<span class=\"force raise\">被抬高</span></h4>\n      <div class=\"core\">把一个小人物接到一段公共记忆上。<b>个人获得重量的方式，是被放进更大的东西里。</b></div>\n      <ol><li>公共锚点：真实地名 / 年份 / 全民共有的物件（必须能被指认）</li><li>小人物 × 大词的反差</li><li>收尾给一个群像动作，不给一句总结</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 民谣 · 摇滚 · 影视/晚会主题曲<br>\n        <span class=\"no\">不适合</span> 私语场合 · R&amp;B\n      </div>\n      <div class=\"judge\">可量化判据：抽象大词（时代 / 命运 / 岁月 / 远方 / 梦想）≤2；须有 ≥1 个可指认锚点（人工核）</div>\n      <div class=\"bad\">会写坏成：口号化 / 大词空转（时代命运远方连着出现，没有一个人）/ 编一个不存在的地名</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>宣言派<span class=\"force raise\">被抬高</span></h4>\n      <div class=\"core\">用极简字喊出一句能合唱的话。力来自<b>字少、动作大、可重复</b>。</div>\n      <ol><li>四言/五言骨架，几乎不用虚词</li><li>一句一个动作，动词必须是身体能做的</li><li>副歌靠重复立义（第二次靠音量，第三次靠和声）</li></ol>\n      <div class=\"img\"><b>意象库</b>：江 · 海 · 风 · 刀 · 酒 · 马 · 山 · 路 · 火 · 旗（<b>单字或双字，一律不加修饰语——加了就散</b>）</div>\n      <div class=\"io\">\n        <span class=\"yes\">适合</span> 摇滚 · 朋克 · 金属 · 晚会/体育主题曲<br>\n        <span class=\"no\">不适合</span> 私语 · R&amp;B · Lo-Fi\n      </div>\n      <div class=\"judge\">可量化判据：≤6 字单句占比；虚词密度（的 / 了 / 着 每句 ≤1）；重复句出现 ≥2 次</div>\n      <div class=\"bad\">会写坏成：空喊（只有豪情没有动作）/ 假古文 / 全篇都喊（必须先有一段低声）</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<div class=\"school\">\n      <h4>概念派<span class=\"force told\">被说破</span></h4>\n      <div class=\"core\">借一套知识系统当整首的骨架。情绪不是被描述，是<b>被解释</b>的。</div>\n      <ol><li>选一个有自己因果逻辑的系统（进化/物理/医学/天文）</li><li>用系统规则<b>推演出</b>一个结论，不是拿术语装饰</li><li>概念至少贯穿三处：开头立 → 中段解 → 结尾反转</li></ol>\n      \n      <div class=\"io\">\n        <span class=\"yes\">适合</span> R&amp;B · 独立流行 · 概念专辑 · 电子<br>\n        <span class=\"no\">不适合</span> 晚会主题曲 · 古风\n      </div>\n      <div class=\"judge\">可量化判据：同一系统术语跨段出现 ≥3 处；术语总数 ≤6</div>\n      <div class=\"bad\">会写坏成：炫技（术语堆三行）/ 概念只用一次 / 系统不匹配（用量子力学讲暗恋）</div>\n      \n    </div>",
              "kind": "repeat"
            },
            {
              "type": "html",
              "html": "<p>组合纪律（比选派对更容易翻车的地方）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>能配的</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "",
              "rows": [
                "<td><b>物证 + 口语</b></td><td class=\"mini\">民谣标配：物证做骨架，口语做对话感</td>",
                "<td><b>意象 + 时代</b></td><td class=\"mini\">影视主题曲：意象做画面，时代做收尾拉远</td>",
                "<td><b>金句 + 概念</b></td><td class=\"mini\">R&amp;B / 独立：概念做骨架，金句做钩子</td>",
                "<td><b>私语 + 金句</b></td><td class=\"mini\">都市情歌：私语写主歌，金句只留副歌一句</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>不许同时用的</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "",
              "rows": [
                "<td><b class=\"v-bad\">宣言 × 私语</b></td><td class=\"mini\">音量冲突：一个在喊，一个在耳语</td>",
                "<td><b class=\"v-bad\">意象 × 概念</b></td><td class=\"mini\">两套符号系统打架：一个靠工序，一个靠因果</td>",
                "<td><b class=\"v-bad\">口语 × 意象</b></td><td class=\"mini\">语体冲突：一个要像说话，一个要像文物</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>三条总纪律：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>主派只能一个</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（副歌换派＝换了一首歌）；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>辅派只准出现在副歌或桥段</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（主歌里出现辅派＝骨架被拆）；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>派别不写进交付正文</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——只说\"这一段用了哪种手法\"，不贴派名当标签。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>症状 → 该调哪一派</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">你的说法</th><th style=\"width:40%\">真实问题</th><th>该调</th></tr>",
              "rows": [
                "\n      <td class=\"mini\">「太飘了 / 不落地」</td><td class=\"mini\">只有情绪没有物</td>\n      <td><b>物证派</b></td>",
                "\n      <td class=\"mini\">「太直白 / 像日记」</td><td class=\"mini\">什么都说了，没留缝</td>\n      <td><b>私语派</b></td>",
                "\n      <td class=\"mini\">「记不住 / 没金句」</td><td class=\"mini\">没有能被引用的一句</td>\n      <td><b>金句派</b></td>",
                "\n      <td class=\"mini\">「太 AI / 太文艺」</td><td class=\"mini\">修辞过载，没人味</td>\n      <td><b>口语派</b></td>",
                "\n      <td class=\"mini\">「古风好空 / 堆词」</td><td class=\"mini\">只有材料没有工序</td>\n      <td><b>意象派</b></td>",
                "\n      <td class=\"mini\">「格局小 / 只讲自己」</td><td class=\"mini\">个人没接到更大的东西</td>\n      <td><b>时代派</b></td>",
                "\n      <td class=\"mini\">「副歌不够燃」</td><td class=\"mini\">字太多、动作太少</td>\n      <td><b>宣言派</b></td>",
                "\n      <td class=\"mini\">「没深度 / 听完就忘」</td><td class=\"mini\">没有骨架，只有情绪</td>\n      <td><b>概念派</b></td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>一次最多调两派。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>用户说「都不对」时不要八派全上——\n      先回去确认</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>主题</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>和</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>框景</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，八成是那两处没锁住。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-guofeng",
          "num": "09",
          "title": "古风 / 国风：先选一种，再动笔",
          "lead": "古风不是一种写法，是三种。动笔前先选一种，它决定文言浓度、句长与人称—— 不是「写得文一点就行」。型选错了，后面每一句都在跟自己的型较劲。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">古风不是一种写法，是<b>三种</b>。动笔前先选一种，它决定文言浓度、句长与人称——\n    不是「写得文一点就行」。型选错了，后面每一句都在跟自己的型较劲。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>三种型：点一下看它长什么样</h3>\n    <div class=\"row\"><span class=\"chip is-static\" aria-disabled=\"true\">甲 · 文言工整型</span><span class=\"chip on is-static\" aria-disabled=\"true\">乙 · 文白间杂型</span><span class=\"chip is-static\" aria-disabled=\"true\">丙 · 剧情人物型</span></div>\n    <div class=\"gpanel\">\n    <div class=\"gname\">乙 · 文白间杂型 <span class=\"pill\">默认</span></div>\n    <div class=\"grow\">\n      <div style=\"flex:1;min-width:250px\">\n        <div class=\"mini\" style=\"line-height:1.85\">\n          <b>语体</b>：白话为骨架，古典意象与文言词点缀<br>\n          <b>特征</b>：主歌偏文，副歌偏白；好唱、好懂<br>\n          <b>适合谁</b>：商业古风、影视插曲、大多数场合<br>\n          <b>怎么认出这一型</b>：对方说「要周杰伦那种」——或者<b>什么都没说</b>\n        </div>\n      </div>\n      <div class=\"gmeta\"><div style=\"margin-top:2px\"><b>默认选这一型</b>：可唱性最好，主副歌配比也最不容易翻车。</div></div>\n    </div></div>\n    <div class=\"note\">⚠ <b>三型不许混。</b>主歌甲、副歌乙还勉强成立（文言浓度的配比见\n      <a href=\"#s-guofeng-craft\">第 10 节</a>）；主歌丙、副歌甲基本必败——\n      语体跳档，听众会觉得「换了个人在唱」。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>古风是体裁外套，不是第九派</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>八派解决「这一句凭什么打动人」，古风解决「用什么词汇系统和押韵方案」。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>同一件古风外套，可以套在四派上</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——所以别把古风当成第八派之外多出来的一派，\n      它是横着穿过去的一层。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:13%\">套在哪派</th><th style=\"width:8%\">适配</th><th style=\"width:44%\">长什么样</th><th>备注</th></tr>",
              "rows": [
                "\n    <td><b>物证派</b></td>\n    <td class=\"mini\">●●●<span style=\"color:#D6D2C6\"></span></td>\n    <td class=\"mini\">一件旧物（琴 / 镜 / 钗 / 灯）从用到停，人不在物还在</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">古风最稳的骨架</td>",
                "\n    <td><b>意象派</b></td>\n    <td class=\"mini\">●●●<span style=\"color:#D6D2C6\"></span></td>\n    <td class=\"mini\">一句里走完「材料 + 工艺 + 时间」（制墨、烧瓷、斫琴）</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">最「文化」的一路</td>",
                "\n    <td><b>宣言派</b></td>\n    <td class=\"mini\">●●<span style=\"color:#D6D2C6\">●</span></td>\n    <td class=\"mini\">四言五言、实词密、可合唱（刀、酒、马、山）</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">国风豪放支</td>",
                "\n    <td><b>金句派</b></td>\n    <td class=\"mini\">●●<span style=\"color:#D6D2C6\">●</span></td>\n    <td class=\"mini\">反向定义、抽象写成物理量</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">当辅派，每段 ≤1 句</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>两对不许同时用的</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "",
              "rows": [
                "\n    <td class=\"mini\"><b class=\"v-bad\">古风 + 口语派</b></td>\n    <td class=\"mini\">语体打架：「手机」「加班」一进来就破功</td>",
                "\n    <td class=\"mini\"><b class=\"v-bad\">古风 + 概念派</b></td>\n    <td class=\"mini\">系统冲突：用「熵」讲离别，神仙难救</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<div>\n        <div style=\"font-weight:600;margin-bottom:6px\">最常走的一条路</div>\n        <div class=\"mini\" style=\"line-height:1.8\">物证派撑骨架（人退场、物留在原位）＋ 金句派点一次题。\n          这条路能撑住「有故事、有物、有一句能被记住」三个要求——古风最常见的组合，不是唯一正确的组合。</div>\n      </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>四条硬纪律（比辞藻重要得多）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:11%\">编号</th><th style=\"width:18%\">纪律</th><th style=\"width:35%\">怎么做</th><th>典型错</th></tr>",
              "rows": [
                "\n    <td><b>纪律 1</b></td>\n    <td><b>每个意象都要「干活」</b></td>\n    <td class=\"mini\">意象不是装饰，是<b>替一种情绪值岗</b>。写完逐个问：<b>它替哪种情绪说话？</b>指不出来的，删——不管它多美。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 「梅雨初歇饮一杯春酒闲卧杏花前」——梅雨是六七月，杏花是三四月，后面又出现蝉声（夏）。<b>三个意象各自都美，凑在一起是错的。</b></td>",
                "\n    <td><b>纪律 2</b></td>\n    <td><b>物候与时序不许错配</b></td>\n    <td class=\"mini\">古风的「古意」有一半来自季节感。<b>时序一乱，整段作废</b>——听众未必说得出哪里错，但会觉得「不对劲」。这是最隐蔽也最致命的错。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 查下一节的<b>物候时序表</b>，锁定一季再动笔。</td>",
                "\n    <td><b>纪律 3</b></td>\n    <td><b>语义不许冗余或自相矛盾</b></td>\n    <td class=\"mini\">自检很简单：把一句念给自己听，问「这句话如果换成白话，说得通吗？」说不通就是语法断了。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 「白了华发」——「华发」本就是白发；「清平闲事」里把「渊明」拆成「渊」——<b>名词不许随便省略</b>；一句里塞「孤雁、残阳、古道、西风、瘦马」五个意象，谁也没空干活。</td>",
                "\n    <td><b>纪律 4</b></td>\n    <td><b>不许套公式化句式</b></td>\n    <td class=\"mini\">古风最出名的笑柄，就是几套句式被反复套用。<b>套了就是「AI 味」的古风版</b>——它们共同的毛病是全部由抽象词收尾，看着对仗，读完什么都没留下。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 查下一节的<b>五套禁用句式</b>。</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>四条里最容易忽略的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>纪律 3</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：把一句念给自己听，问「这句话如果换成白话，说得通吗？」\n      说不通就是语法断了。古风最常见的病不是词不好，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>句子本身不成立</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>八类意象：它们为什么管用</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>这张表和第 05 节的「48 词库」</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>分工不同，两套并存</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：\n      第 05 节那六组是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>挑词工具</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（按情绪挑，每组配专属动词），\n      这里八类是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>控密度工具</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（这一类为什么管用）。挑词去 05 节，控密度看这里。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">类别</th><th style=\"width:46%\">可用意象</th><th>为什么它管用</th></tr>",
              "rows": [
                "\n    <td><b>送别</b></td>\n    <td class=\"mini\">长亭 · 渡口 · 柳 · 折柳 · 帆 · 酒盏 · 阳关 · 马 · 驿路</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">这些物都自带「到此为止」的空间感</td>",
                "\n    <td><b>思念</b></td>\n    <td class=\"mini\">月 · 雁 · 灯 · 尺素 / 锦书 · 更漏 · 砧声 · 窗 · 镜</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">都是「单向传递」的——送得出去，回不来</td>",
                "\n    <td><b>时间流逝</b></td>\n    <td class=\"mini\">流水 · 落花 · 青苔 · 铜镜 · 旧衣 · 木纹 · 蛛网 · 阶前草</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">都是「会留下痕迹」的物，痕迹即时间</td>",
                "\n    <td><b>江湖</b></td>\n    <td class=\"mini\">剑 · 马 · 酒 · 关山 · 风沙 · 孤城 · 长河 · 篝火 · 刀</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">空间大、人小，落差自己会生豪气</td>",
                "\n    <td><b>文人雅事</b></td>\n    <td class=\"mini\">琴 · 棋 · 书 · 画 · 砚 · 墨 · 茶 · 香 · 印 · 笺</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">都是「需要坐下来做」的，自带静的质地</td>",
                "\n    <td><b>建筑空间</b></td>\n    <td class=\"mini\">檐 · 廊 · 阶 · 窗 · 院 · 门 · 栏 · 井 · 墙 · 瓦</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">限定「人在哪」，一句话就把场景钉住</td>",
                "\n    <td><b>天象</b></td>\n    <td class=\"mini\">月 · 星 · 霜 · 露 · 云 · 雨 · 雪 · 风 · 烟</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">用来做「空镜」，收尾最好用</td>",
                "\n    <td><b>闺阁器物</b></td>\n    <td class=\"mini\">梳 · 镜 · 钗 · 灯 · 扇 · 伞 · 舟 · 剪 · 线 · 香囊</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">都是「被手反复摸过」的，最适合写磨损</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>三条取用纪律</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，比「词够不够」重要：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span>1. 一句最多两个意象。三个以上就开始互相稀释——这是「堆词」最直接的成因。<br>2. 一个意象全篇不超过 2 次，第二次必须带<b>新状态</b>（见物证派第三条动作）。<br>3. 同一个情绪，只选同一类里的意象。送别段里突然出现「铜镜」，是跨类串味。</span>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-guofeng-craft",
          "num": "10",
          "title": "古风手艺：物候、句法、禁用清单",
          "lead": "古风的「古意」有一半来自季节感，另一半来自句子本身怎么搭。 这一节全是可以照着做的：先锁一季，再选骨架，最后查禁用清单。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">古风的「古意」有一半来自季节感，另一半来自句子本身怎么搭。\n    这一节全是可以照着做的：<b>先锁一季，再选骨架，最后查禁用清单</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>物候时序表：动笔前查一次</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>按公历记。写词时按你设定的季节取一组，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>不许跨季混取</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      时序一乱，整段作废——听众未必说得出哪里错，但会觉得「不对劲」。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:8%\">季</th><th style=\"width:10%\">月份</th><th style=\"width:36%\">花木</th><th style=\"width:26%\">天象物候</th><th>节日时点</th></tr>",
              "rows": [
                "\n    <td><b>春</b></td>\n    <td class=\"mini mono\">2–4 月</td>\n    <td class=\"mini\">梅（春梅，早春）· 杏（3–4 月，早于桃）· 桃（3–4 月）· 梨 · 海棠 · 柳（抽芽）· 柳絮（4–5 月）</td>\n    <td class=\"mini\">东风 · 微雨 · 倒春寒 · 燕归来</td>\n    <td class=\"mini\">上元（正月十五）· 清明 · 上巳</td>",
                "\n    <td><b>夏</b></td>\n    <td class=\"mini mono\">5–7 月</td>\n    <td class=\"mini\">荷 / 莲（6–9 月）· 榴花（5–6 月）· 栀子 · 槐</td>\n    <td class=\"mini\"><b>梅雨（6 月中–7 月上，江南）</b> · 蝉（6–8 月）· 雷雨</td>\n    <td class=\"mini\">端午（五月初五）· 七夕（七月初七）</td>",
                "\n    <td><b>秋</b></td>\n    <td class=\"mini mono\">8–10 月</td>\n    <td class=\"mini\">桂（9–10 月）· 菊（9–11 月）· 枫 · 芦花 · 梧桐落叶</td>\n    <td class=\"mini\">霜（10–11 月）· <b>雁南飞（9–10 月）</b> · 西风 · 白露</td>\n    <td class=\"mini\">中秋 · 重阳（九月初九）</td>",
                "\n    <td><b>冬</b></td>\n    <td class=\"mini mono\">11–1 月</td>\n    <td class=\"mini\">腊梅 · 枯枝 · 松柏</td>\n    <td class=\"mini\">雪 · 冰 · 炉火 · 朔风</td>\n    <td class=\"mini\">冬至 · 腊八 · 除夕</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>三条最常踩的</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "",
              "rows": [
                "\n    <td class=\"mini\"><b>梅有两个季节</b></td>\n    <td class=\"mini\">腊梅是冬，春梅是早春。写「踏雪寻梅」是冬；写「梅子黄时雨」是夏（梅雨）。<b>别混。</b></td>",
                "\n    <td class=\"mini\"><b>梅雨 ≠ 春雨</b></td>\n    <td class=\"mini\">梅雨专指江南六七月，跟杏花桃花不同季。这一条被点名批评过。</td>",
                "\n    <td class=\"mini\"><b>雁南飞在秋，雁北归在春</b></td>\n    <td class=\"mini\">写「雁字回时」要确认是哪一个方向。</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>时辰（更漏钟鼓最容易写错）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "",
              "rows": [
                "\n    <td class=\"mini\"><b>三更</b></td>\n    <td class=\"mini\">23:00–01:00</td>",
                "\n    <td class=\"mini\"><b>五更</b></td>\n    <td class=\"mini\">03:00–05:00</td>",
                "\n    <td class=\"mini\"><b>月落</b></td>\n    <td class=\"mini\">多在后半夜到拂晓。写「三更月落」勉强可以，写「黄昏月落」是错的——黄昏月刚升。</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>文言浓度：主歌高、副歌低</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:18%\">段落</th><th style=\"width:16%\">文言词占比</th><th>理由</th></tr>",
              "rows": [
                "\n    <td><b>主歌</b></td>\n    <td class=\"mini mono\">30–50%</td>\n    <td class=\"mini\">意象密集，撑住「古意」</td>",
                "\n    <td><b>预副歌</b></td>\n    <td class=\"mini mono\">20–30%</td>\n    <td class=\"mini\">过渡，往白话走</td>",
                "\n    <td><b>副歌</b></td>\n    <td class=\"mini mono\"><b>0–10%</b></td>\n    <td class=\"mini\">要唱得响、记得住；文言词多则咬字难、记忆成本高</td>",
                "\n    <td><b>桥段 / 尾声</b></td>\n    <td class=\"mini mono\">10–30%</td>\n    <td class=\"mini\">可以再文一点收束</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>⚠</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>反过来（副歌文言、主歌白话）几乎必败。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>副歌是记忆点，文言词一多，\n      听众记不住词、歌手咬不住字，钩子白做。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>怎么数</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：抽副歌 20 个字，数其中文言词与古意词，超过 2 个（10%）就往下压。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>文言浓度要付三笔代价，第三笔最贵</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>浓度不是一个风格偏好，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>一笔账</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      写得越文，付得越多——而且第三笔不是「听着别扭」，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>这首歌没法传唱</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">代价</th><th style=\"width:44%\">为什么</th><th>怎么办</th></tr>",
              "rows": [
                "\n    <td><b>难读难懂</b></td>\n    <td class=\"mini\">听众的大脑在解码语义，<b>就没有余力去听别的东西了</b>。文言不是「高级」，它对听众来说就是外语——用得越多，听得越累。</td>\n    <td class=\"mini\">主歌可以文（那是「读」的位置）；副歌必须降到白话（那是「唱」的位置）。</td>",
                "\n    <td><b>韵脚被埋</b></td>\n    <td class=\"mini\"><b>韵脚只能落在分句的末字上</b>，而文言虚词（之乎者也矣焉兮）最爱占的就是这个位置——<b>那个字押不了韵</b>。写得越文，能押韵的地方越少。</td>\n    <td class=\"mini\">写完数一遍：几个分句里有几个末字是「之乎者也矣焉兮」？那些位置全都不是韵脚。</td>",
                "\n    <td><b>可押的字变少</b></td>\n    <td class=\"mini\">白话里同韵的字极多（麻 / 花 / 家 / 沙 / 他），文言用字范围窄得多，同一韵部能挑的字少。浓度一高，<b>可选的韵脚池直接缩水</b>。</td>\n    <td class=\"mini\">先定韵再写词：把这一段要用的韵列出来，看还剩哪些字能用。</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>第二笔是这一节最要紧的一句：韵脚只能落在分句的末字上。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>而文言虚词（之乎者也矣焉兮）最爱占的就是末字那个位置——</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>那个字押不了韵</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      写得越文，能押韵的地方越少；副歌尤其不能文，因为副歌全靠韵脚立住。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<br>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>这一条</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>能数</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>：第 15 节的自检器会告诉你「几个分句里有几个末字被文言虚词占了」，\n      那个数字就是你这首歌真正能押韵的位置数。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>六种句法骨架</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>⚠</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>给的是骨架，不是句子。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>照骨架填自己的内容才算写词；照句子改是抄。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:20%\">骨架</th><th style=\"width:30%\">句式</th><th style=\"width:26%\">为什么管用</th><th>雷点</th></tr>",
              "rows": [
                "\n    <td><b>名词并置（镜头剪辑）</b></td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[名词] [名词] [名词] —— 三个名词，不加动词、不加连接</td>\n    <td class=\"mini\">物自己站成一幅画，情绪由并置产生。这是「不解释」的最高效写法。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 只给<b>起手句</b>或<b>转句</b>用，通篇都这样就成词表。</td>",
                "\n    <td><b>物态 + 人事并置</b></td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[物] 在 [做某件慢事]，而 / 却 [人] 在 [做同一件事的对应动作]</td>\n    <td class=\"mini\">同一个动词，两处状态相反，<b>情绪落差自己就出来了</b>，不用写一个「难过」。<br><span style=\"color:var(--purple)\">茶烟自己在梁上散，而我还坐着等它散</span></td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 古风最好用的一招。</td>",
                "\n    <td><b>数量 + 动作 + 空间（副歌造境）</b></td>\n    <td class=\"mini mono\" style=\"font-size:12px\">一 [量词] [起 / 落 / 过]，[景物]；一 [量词] [起 / 落 / 过]，[另一景物]</td>\n    <td class=\"mini\">对仗造两个空镜，情绪交给第二个空镜收。副歌最稳的开法之一。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 上下句的景物要<b>同距离</b>（都是远景，或都是近景），一远一近会散。</td>",
                "\n    <td><b>让步转折（点题用）</b></td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[先认一个通行说法]，[再一句掀翻它]：不是 A，是 B ／ 最难 X 的从来不是 C，而是 D</td>\n    <td class=\"mini\">这是「金句派」的反向定义。一句就把整首的立场立住。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 一首先行标准<b>只能掀一次</b>，掀两次第二次就变成抱怨。</td>",
                "\n    <td><b>四字密集（炼字用）</b></td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[名词][动词][形容词 / 名词] —— 四字里塞进一个动作与一个通感</td>\n    <td class=\"mini\">省略全部逻辑连接，直抵画面——这是古典构词法的核心。<br><span style=\"color:var(--purple)\">砚底沉霜（砚 + 沉 + 霜：视觉、触觉、时间三层）</span></td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ <b>全曲 ≤2 处</b>。超过两处就成骈文，唱起来像念说明书，且听众记不住。</td>",
                "\n    <td><b>叠词起手</b></td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[叠词]，[叠词]，[一句实写]</td>\n    <td class=\"mini\">叠词给节奏，实写给画面。</td>\n    <td class=\"mini\" style=\"color:var(--red)\">✗ 只放在<b>段首或转入副歌那一句</b>，别句中乱插。</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>古风专用禁用清单</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>这一节和</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<a href=\"#s-ban\">第 12 节的黑名单</a>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>不是一回事：\n      黑名单管的是「AI 味」，这里管的是「古风味」——两种味道都不该有。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>① 万能高频词（不是全禁，是限次）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">天下</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">千年</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">倾城</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">旧人</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">奈何</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">断弦</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">陌路</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">笑靥</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">三生</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">落花</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">离殇</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">仓皇</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">陌上</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">墨香</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">微凉</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">断肠</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">未央</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">长安</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">烟雨</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">桃花</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">回眸</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">公子</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">红颜</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">青冢</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">白衣</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">情深缘浅</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<span class=\"pill\">似水流年</span>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<b>整首最多 3 个，且每个只能用一次。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>换法：不要「落花」，写「</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>它落了几瓣在你袖口</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>」；不要「断肠」，写「</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>我数到第七个夜才承认</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>」。\n      万能词是懒惰的抽象，换成具体就活了。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>② 五套公式化句式（直接禁）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:8%\">编号</th><th>句式</th></tr>",
              "rows": [
                "\n    <td class=\"mono\">✗ 1</td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[名词]，[名词]，[名词]了[名词]</td>",
                "\n    <td class=\"mono\">✗ 2</td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[四字]，[四字]，不过是一场[抽象词]</td>",
                "\n    <td class=\"mono\">✗ 3</td>\n    <td class=\"mini mono\" style=\"font-size:12px\">你说[××]，我说[××]，最后不过[××]</td>",
                "\n    <td class=\"mono\">✗ 4</td>\n    <td class=\"mini mono\" style=\"font-size:12px\">[名词]，[名词]，许我一场[抽象词]</td>",
                "\n    <td class=\"mono\">✗ 5</td>\n    <td class=\"mini mono\" style=\"font-size:12px\">你说[××][××]，后来[××][××]</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>这五套是「拼出来的古风」的指纹。\n      它们的共同毛病：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>全部由抽象词收尾</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，句子看着对仗，读完什么都没留下。\n      看到自己的句子长成这个样子，就重写。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>③ 现代词与明喻词</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:22%\">类别</th><th style=\"width:40%\">词</th><th>为什么</th></tr>",
              "rows": [
                "<td><b>现代词</b></td>\n      <td class=\"mini\">手机 · 网络 · 直播 · 地铁 · 加班 · 内卷 · 躺平 · 治愈 · 破防</td>\n      <td class=\"mini\">语体破功——一个现代词就能把整段古意的架子拆掉</td>",
                "<td><b>明喻词</b></td>\n      <td class=\"mini\">像 · 如同 · 仿佛</td>\n      <td class=\"mini\">古风用<b>暗喻与并置</b>，不用「像」<br>\n        <span style=\"color:var(--red)\">✗ 你的笑像春风</span><br>\n        <span style=\"color:var(--teal)\">✓ 你一笑，檐下那串冰就化了</span></td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>另有一条硬规矩：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>用典只当背景色，不当内容</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——\n      听众要查才知道你在说什么，就是失败。还有：生僻字一律换掉（古意不等于冷僻）；\n      不许化用他人词句的原句——那不叫致敬，叫抄。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>古风四诊：按症状开处方</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">症状</th><th style=\"width:28%\">真实问题</th><th>处置</th></tr>",
              "rows": [
                "\n    <td><b>古风好空 / 堆词</b></td>\n    <td class=\"mini\">意象不服务情绪</td>\n    <td class=\"mini\">逐个问「它替哪种情绪值岗」，指不出的删；一句留 ≤2 个意象</td>",
                "\n    <td><b>看着像古风，但读不懂</b></td>\n    <td class=\"mini\">句法断裂（缺主语的省略被滥用）</td>\n    <td class=\"mini\">每句补回一个可读的语法主干，删掉撑不住的省略</td>",
                "\n    <td><b>词很美，但不动人</b></td>\n    <td class=\"mini\">只有景，没有人</td>\n    <td class=\"mini\">加一个<b>身体能做的动作</b>或一个人的位置（倚、坐、数、收、系）</td>",
                "\n    <td><b>唱不出来 / 拗口</b></td>\n    <td class=\"mini\">文言密度过高、生僻字、四字连排</td>\n    <td class=\"mini\">副歌降到白话（0–10%）；四字短语 ≤2 处</td>",
                "\n    <td><b>时序混乱</b></td>\n    <td class=\"mini\">物候错配</td>\n    <td class=\"mini\">查物候时序表，锁定一季</td>",
                "\n    <td><b>像 AI 写的</b></td>\n    <td class=\"mini\">撞万能词 + 套公式句</td>\n    <td class=\"mini\">换具体物 + 换句法骨架（六种）</td>",
                "\n    <td><b>副歌不够燃</b></td>\n    <td class=\"mini\">字太多、动作太少</td>\n    <td class=\"mini\">缩句 + 加一个身体动词（起、落、断、收、回头）</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>能数的部分，第 15 节的</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>自检器</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>已经替你查了（万能词超限与重复、公式句指纹、物候互斥）；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>只报嫌疑，不判对错</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——文言浓度、四字短语数、单句意象数、用典是否需注释，\n      这四条脚本一律不查，只能人读。</p>",
              "kind": "text"
            }
          ]
        },
        {
          "id": "s-frame",
          "num": "11",
          "title": "五种框景：先定从哪儿切进去",
          "lead": "不要直接写词。先给五个切入角度，每个只出一句方向。 框景一旦定下，全篇不会飘——因为\"谁在什么处境里说话\"被锁住了。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">不要直接写词。先给<b>五个切入角度</b>，每个只出一句方向。\n    框景一旦定下，全篇不会飘——因为\"谁在什么处境里说话\"被锁住了。</p>",
              "kind": "lead"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:8%\">#</th><th style=\"width:26%\">框景</th><th>说明</th></tr>",
              "rows": [
                "\n    <td class=\"mono\">1</td><td><b>一封信</b></td>\n    <td class=\"mini\">写给某人或某物；口吻一旦定下，全篇不会飘</td>",
                "\n    <td class=\"mono\">2</td><td><b>一次通话</b></td>\n    <td class=\"mini\">对方说的最后一句话</td>",
                "\n    <td class=\"mono\">3</td><td><b>一个房间的某个时刻</b></td>\n    <td class=\"mini\">记忆里的具体空间</td>",
                "\n    <td class=\"mono\">4</td><td><b>一段独白</b></td>\n    <td class=\"mini\">没说出口的那段话</td>",
                "\n    <td class=\"mono\">5</td><td><b>一段没发生的对话</b></td>\n    <td class=\"mini\">如果那天说了会怎样</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>锁定纪律：</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>选定后锁死框景，主歌一必须在这里；主歌二换场景但</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>不换情绪核心</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>古风专用：另外三个框景</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>上面五个是通用的。写古风时，这三个更贴，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>优先从这三个里挑</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——它们共同的特点是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>自带时间刻度</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      古风最怕「没有时间的古意」：只有景没有年岁，就成了布景。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:26%\">框景</th><th>说明</th></tr>",
              "rows": [
                "\n    <td><b>一件旧物的视角</b></td>\n    <td class=\"mini\">物还在原位，人不在了。物是见证者，不是道具。</td>",
                "\n    <td><b>一页残稿</b></td>\n    <td class=\"mini\">旧谱、旧信、旧账本，只读到一半；「没写完」本身就是情节。</td>",
                "\n    <td><b>一处旧宅的门</b></td>\n    <td class=\"mini\">门换过、主人换过、院里草长起来了；人被时间推着走。</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>人称：决定了听众站在哪儿</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>框景管\"在哪个处境里\"，人称管\"离听众多远\"。\n      同样一件事，换成\"他\"就变成别人的故事，换成\"你\"就变成一次当面质问——</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>句子一个字都没改，听感全变了</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。所以人称必须在动笔前定，不能写着看。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">人称</th><th style=\"width:26%\">听感</th><th style=\"width:28%\">什么时候用</th><th>踩雷点</th></tr>",
              "rows": [
                "\n    <td><b>我</b><br><span class=\"mono mini\">first person</span></td>\n    <td class=\"mini\">最贴，像在耳边说</td>\n    <td class=\"mini\">私语派、口语派、物证派——一句话能说到耳朵里的都靠它</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">全篇\"我\"容易滑成自怜；副歌可以换成\"我们\"，人会松一格</td>",
                "\n    <td><b>你</b><br><span class=\"mono mini\">second person</span></td>\n    <td class=\"mini\">逼问感或倾诉感——取决于有没有\"我\"在场</td>\n    <td class=\"mini\">告别、指责、情书</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">只有\"你\"没有\"我\"，就是在跟空气说话；\"我—你\"必须搁在一个具体场景里</td>",
                "\n    <td><b>他 / 她</b><br><span class=\"mono mini\">third person</span></td>\n    <td class=\"mini\">有距离，像在看一部片</td>\n    <td class=\"mini\">叙事、时代派、群像</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">最容易写成人物简介；必须给一个<b>只有他会做</b>的动作</td>",
                "\n    <td><b>我们</b><br><span class=\"mono mini\">first person plural</span></td>\n    <td class=\"mini\">拉人入伙，假设有共同记忆</td>\n    <td class=\"mini\">副歌、时代派、宣言派</td>\n    <td class=\"mini\" style=\"color:var(--faint)\">一开口就\"我们\"，等于替听众先同意了一次；主歌里慎用</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<b>一段之内不许换人称</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（换人称＝换说话人，等同换视角，那是桥段的特权）。\n      要换就在段落边界换，且只换一样——第 06 节第③条纪律管的就是这个。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>多视角写作（进阶，也最容易翻车）</h3>\n    <p class=\"mini\" style=\"margin-bottom:8px\">主歌一＝叙述者，主歌二＝被说的人，桥段＝两个声音之间的空隙。\n      危险在于<b>让\"感觉\"决定何时换视角</b>——必须逐段指定谁在说话，否则听众会跟丢。</p>\n    <div class=\"note\">判据：把每一段前面标上「谁在说」，标不出来就是没锁住。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-ban",
          "num": "12",
          "title": "黑名单：这些词一出现，就像机器写的",
          "lead": "黑名单不是为了\"禁止\"，是为了逼出具体。 只禁用会把词逼进剩下的空地说套话，所以它必须和必需物清单配对使用。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">黑名单不是为了\"禁止\"，是为了<b>逼出具体</b>。\n    只禁用会把词逼进剩下的空地说套话，所以它必须和<b>必需物清单</b>配对使用。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>中文</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:18%\">类别</th><th>词与意象</th></tr>",
              "rows": [
                "<td><b>光污染</b></td>\n      <td class=\"mini\">霓虹 · 灯光 · 城市光 · 烟花</td>",
                "<td><b>破碎类</b></td>\n      <td class=\"mini\">破碎 · 崩塌 · 碎裂 · 支离破碎</td>",
                "<td><b>时间占位</b></td>\n      <td class=\"mini\">永恒 · 永远 · 今晚 · 某一天</td>",
                "<td><b>眼神类</b></td>\n      <td class=\"mini\">迷失在你眼里 · 倒映在瞳孔</td>",
                "<td><b>陈词</b></td>\n      <td class=\"mini\">心如刀割 · 如鲠在喉 · 泪如雨下 · 撕心裂肺</td>",
                "<td><b>万能句式</b></td>\n      <td class=\"mini\">你和我一起 · 你终于明白 · 我还在原地</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>英文</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:18%\">类别</th><th>词与意象</th></tr>",
              "rows": [
                "<td><b>抽象名词</b></td>\n      <td class=\"mini mono\" style=\"font-size:12px\">love · heart · soul · forever · destiny · fate · eternity · dreams · angel</td>",
                "<td><b>烂意象</b></td>\n      <td class=\"mini mono\" style=\"font-size:12px\">stars in your eyes · heart on fire · lost in your smile · ocean 代表感情深 · light 代表希望</td>",
                "<td><b>烂句式</b></td>\n      <td class=\"mini mono\" style=\"font-size:12px\">you complete me · I can't live without you · you're my everything · together forever · meant to be · more than words</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>纪律：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>整首歌的抽象名词 ≤2 个。</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>超了就删到 2 个，其余全部换成物件、动作或地点。\n      这一条比改十遍旋律都管用。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>配对使用：禁用 + 必需</h3>\n    <div class=\"grid2\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--red-bg);border-color:#F09595\">\n        <div style=\"font-weight:600;color:#501313\">只禁用 → 继续偷懒</div>\n        <div class=\"mini\" style=\"margin-top:4px\">模型（和人）会在剩下的空间里换一批同样空的词，比如把「霓虹」换成「街灯」。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--teal-bg);border-color:#5DCAA5\">\n        <div style=\"font-weight:600;color:#04342C\">禁用 + 必需物 → 逼出具体</div>\n        <div class=\"mini\" style=\"margin-top:4px\">例：禁用上表全部 <b>+ 这首必须出现：一杯凉掉的咖啡、一个航班号、一颗松掉的衣扣</b>。</div>\n      </div>\n    </div>\n    <div class=\"note\">用户给了禁忌清单时，<b>以用户的为准</b>，这份默认清单退为参考。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-fix",
          "num": "13",
          "title": "怎么改词：五个动作，按顺序做",
          "lead": "改词不是重写。重写的代价是前面调好的也要重调。 五个动作按优先级排，能靠第 1 个解决就别动第 2 个。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">改词不是重写。重写的代价是前面调好的也要重调。\n    五个动作按优先级排，<b>能靠第 1 个解决就别动第 2 个</b>。</p>",
              "kind": "lead"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:8%\">#</th><th style=\"width:16%\">动作</th><th style=\"width:36%\">做法</th><th>例</th></tr>",
              "rows": [
                "\n    <td class=\"mono\">1</td><td><b>换框景</b></td>\n    <td class=\"mini\">抽象 → 具体。整句换掉，不是换词</td><td class=\"mini\" style=\"color:var(--purple)\">「很孤单」→「把伞留在门口」</td>",
                "\n    <td class=\"mono\">2</td><td><b>换动词</b></td>\n    <td class=\"mini\">形容词是主张，动词是证据</td><td class=\"mini\" style=\"color:var(--purple)\">「她很好看」→「她说狠话前先把头发别到耳后」</td>",
                "\n    <td class=\"mono\">3</td><td><b>调句长</b></td>\n    <td class=\"mini\">只为情绪需要爆发的那一句加长</td><td class=\"mini\" style=\"color:var(--purple)\">副歌最后一句突然变长，前面都别动</td>",
                "\n    <td class=\"mono\">4</td><td><b>挪韵脚</b></td>\n    <td class=\"mini\">硬押的那句移出押韵位置——<b>不必改词，改位置</b></td><td class=\"mini\" style=\"color:var(--purple)\">把凑韵的那行换到第 3 行（不押的位置）</td>",
                "\n    <td class=\"mono\">5</td><td><b>换韵不改词</b></td>\n    <td class=\"mini\">用近韵收尾，而不是掰语法</td><td class=\"mini\" style=\"color:var(--purple)\">「心」押不上就找「人 / 深 / 春」，别硬造词</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>第 4 条最容易被忽略：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>硬押的那句移出不押韵的位置</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，一个词都不用改，\n      硬押感就消失了。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>改词交付格式（必须带\"为什么\"）</h3>\n    <pre class=\"mono\" style=\"background:var(--gray-bg);border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:12.5px;line-height:1.9;overflow-x:auto\">改前：&lt;原文&gt;\n改后：&lt;新文&gt;\n理由：&lt;为什么这么改 —— 指向具体判据&gt;\n影响：&lt;只动了第几段，别处未改&gt;</pre>\n    <div class=\"note\">只改对应段落，不整首重写；改完<b>重跑校验</b>（改韵脚可能引入新的硬押）；\n      用户说「整首推翻」时，<b>先问清他嫌的是哪一部分</b>再动手。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-album",
          "num": "14",
          "title": "专辑规划：从\"写一首\"到\"做一张\"",
          "lead": "先回答一个该问的问题：专辑规划算作词范畴吗？ 答案是一半。它属于「专辑策划」，比作词大一圈——但它和词直接相关的四件事 （主题分工、辙口分布、钩子密度、命名）确实是作词的延伸。 另一半（BPM、拍号、调式、编制）属于乐理，不由词决定。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">先回答一个该问的问题：<b>专辑规划算作词范畴吗？</b>\n    答案是<b>一半</b>。它属于「专辑策划」，比作词大一圈——但它和词直接相关的四件事\n    （主题分工、辙口分布、钩子密度、命名）确实是作词的延伸。\n    另一半（BPM、拍号、调式、编制）属于乐理，不由词决定。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<p>最常见的失败：跳过专辑层</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:14%\">层</th><th style=\"width:48%\">是什么</th><th>作用</th></tr>",
              "rows": [
                "\n      <td><b>专辑层</b></td><td class=\"mini\">音色锚点、结构分配、差异矩阵、拍号与调式口径</td>\n      <td class=\"mini\">保证 N 首是一张专辑，不是 N 首的拼盘</td>",
                "\n      <td><b>单曲层</b></td><td class=\"mini\">每首的风格栏、歌词标签、意象与结构</td>\n      <td class=\"mini\">保证每首能直接用</td>",
                "\n      <td><b>文本层</b></td><td class=\"mini\">结构化数据（曲目表就是唯一真源）</td>\n      <td class=\"mini\">两份交付物都由它渲染，改一处全篇重算</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>专辑层没做，直接写 N 个独立的东西——结果每个都能用，</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>放在一起像同一台机器出的货</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。第二常见：文档和清单各写一遍，改了一处忘了另一处。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>九项必问（一轮列完，每项带默认值）</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:6%\">#</th><th style=\"width:16%\">项</th><th style=\"width:46%\">问法</th><th>不答就用</th></tr>",
              "rows": [
                "\n      <td class=\"mono\">1</td><td><b>专辑名</b></td>\n      <td class=\"mini\">这张专辑叫什么？不确定我先给候选</td><td class=\"mini\" style=\"color:var(--faint)\">先出候选</td>",
                "\n      <td class=\"mono\">2</td><td><b>用途</b></td>\n      <td class=\"mini\">个人发行 / 影视配乐 / 播客片头 / 其他</td><td class=\"mini\" style=\"color:var(--faint)\">个人发行</td>",
                "\n      <td class=\"mono\">3</td><td><b>集数 N</b></td>\n      <td class=\"mini\">一共几首？</td><td class=\"mini\" style=\"color:var(--faint)\">6（3–12 最稳）</td>",
                "\n      <td class=\"mono\">4</td><td><b>主题</b></td>\n      <td class=\"mini\">整张在讲什么？一句话</td><td class=\"mini\" style=\"color:var(--faint)\">从歌词主题里提炼</td>",
                "\n      <td class=\"mono\">5</td><td><b>歌词主题</b></td>\n      <td class=\"mini\">每首分别写什么？</td><td class=\"mini\" style=\"color:var(--faint)\">拆成 N 个不重叠的生活切片</td>",
                "\n      <td class=\"mono\">6</td><td><b>歌词风格</b></td>\n      <td class=\"mini\">治愈 / 冷峻 / 叙事 / 口语 / 古风 / 不写词</td><td class=\"mini\" style=\"color:var(--faint)\">治愈、有画面感</td>",
                "\n      <td class=\"mono\">7</td><td><b>风格锚点</b></td>\n      <td class=\"mini\">想靠近哪位作曲家或作品？</td><td class=\"mini\" style=\"color:var(--faint)\">必须落成一句可执行的话</td>",
                "\n      <td class=\"mono\">8</td><td><b>听感</b></td>\n      <td class=\"mini\">一句话说清整体听感</td><td class=\"mini\" style=\"color:var(--faint)\">安静、留白多、不煽情</td>",
                "\n      <td class=\"mono\">9</td><td><b>曲目名</b></td>\n      <td class=\"mini\">曲名定了吗？</td><td class=\"mini\" style=\"color:var(--faint)\">未定 → 先出候选清单</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>纪律：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>只问一轮</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，用户能答几条答几条；每项都带默认值不是为了省事，\n      是为了他不答时也能开工；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>补全项必须留痕</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——写进「假设与待替换」，不能当成用户说的。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>词这边要定的四件事</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:16%\">事</th><th style=\"width:42%\">怎么做</th><th>例</th></tr>",
              "rows": [
                "\n      <td><b>主题分工</b></td><td class=\"mini\">N 首必须切成 <b>N 个不重叠的生活切片</b>，不是同一个主题写 N 遍。</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">十首分别对应：出门 / 露水 / 慢 / 午后 / 叶子 / 让步 / 口袋 / 入夜 / 微醺 / 闭眼</td>",
                "\n      <td><b>辙口分布</b></td><td class=\"mini\">把十三辙当工具用：让每首落在不同的辙上，听感自然分开。</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">《水慢慢流》十首用了九个辙；言前最宽所以用了两次（an / ian 是同一个辙）</td>",
                "\n      <td><b>钩子密度</b></td><td class=\"mini\">不是每首都要\"金句\"，但每首必须有一句<b>能独立站住的 3–10 字</b>。</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">《让一步给风》标题本身就是钩子</td>",
                "\n      <td><b>命名策略</b></td><td class=\"mini\">曲名未定时给三组 × 五个，不是直接编 N 个名字就跑。</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">A 意象直取 / B 时间地点 / C 动作或短句，每个候选注明意象来源</td>"
              ],
              "wide": false,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>结构：序章 + 分组 + 收尾</h3>\n    <div class=\"grid3\">\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\" style=\"color:var(--purple)\">编制最薄</div>\n        <div style=\"font-weight:600;margin:3px 0\">序章 1 首</div>\n        <div class=\"mini\" style=\"line-height:1.6\">最短、最少编制、只留 1–2 件乐器。主题是\"把门打开\"。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\" style=\"color:var(--purple)\">组内变、组间换</div>\n        <div style=\"font-weight:600;margin:3px 0\">主体 2–3 组</div>\n        <div class=\"mini\" style=\"line-height:1.6\">每组一个共同基底（同一编制家族或同一调式家族），组内靠拍号与音区变化。</div>\n      </div>\n      <div class=\"card tight\" style=\"margin:0;background:var(--gray-bg);border:none\">\n        <div class=\"mini\" style=\"color:var(--purple)\">首尾呼应</div>\n        <div style=\"font-weight:600;margin:3px 0\">收尾 1 首</div>\n        <div class=\"mini\" style=\"line-height:1.6\">回到序章的编制，但情绪已变（同一件乐器 + 不同和声）。这是\"专辑感\"的主要来源。</div>\n      </div></div>\n    <div class=\"note\">收尾回到序章的编制、但情绪已变（同一件乐器 + 不同和声）——\n      <b>这是\"专辑感\"的主要来源</b>。但 BPM 数字必须不同：连速度都一样，就听不出是两个极端了。</div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>叙事专辑：八首各自分担故事的一段（串行，挪一步就断）</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>上面那块骨架是\"三块\"，管的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>厚薄</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>；这张表是\"八个阶段\"，管的是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>先后</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      两者不能互相顶替：骨架可以换组，阶段一步也挪不得——第 6 首的崩塌必须发生在第 5 首的真相</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>之后</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，\n      挪到第 4 首就没人看得懂。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>先有这张表，再动笔写词</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>；反过来一定是八首各自漂亮、放在一起没有故事。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:12%\">位置</th><th style=\"width:9%\">功能</th><th style=\"width:38%\">这一首该发生什么</th><th>交稿前问自己一句</th></tr>",
              "rows": [
                "\n      <td class=\"mono\">第 1 首</td>\n      <td><b class=\"v-ok\">起</b></td>\n      <td class=\"mini\">交出世界与处境：他在哪儿、缺的是什么</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">听完这一首，听众知道\"坏在哪儿\"了吗？</td>",
                "\n      <td class=\"mono\">第 2 首</td>\n      <td><b class=\"v-ok\">起</b></td>\n      <td class=\"mini\">交出诱因：一件事发生，日常被打破</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">这件事能不能一句话说清，且不用解释前情？</td>",
                "\n      <td class=\"mono\">第 3 首</td>\n      <td><b class=\"v-ok\">承</b></td>\n      <td class=\"mini\">试探：他第一次动手，用的还是旧办法</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">这次没成的原因，和开头那个\"缺\"对得上吗？</td>",
                "\n      <td class=\"mono\">第 4 首</td>\n      <td><b class=\"v-ok\">承</b></td>\n      <td class=\"mini\">代价：第一次真的损失了一样东西</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">损失是具体物件还是关系？具体才听得见</td>",
                "\n      <td class=\"mono\">第 5 首</td>\n      <td><b class=\"v-ok\">转</b></td>\n      <td class=\"mini\">真相：他知道了自己一直不知道的那件事</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">这条信息在前四首埋过伏笔吗？</td>",
                "\n      <td class=\"mono\">第 6 首</td>\n      <td><b class=\"v-ok\">转</b></td>\n      <td class=\"mini\">崩塌：旧办法全部失效，必须换一个</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">这一首是全专辑最安静或最吵的那首吗？</td>",
                "\n      <td class=\"mono\">第 7 首</td>\n      <td><b class=\"v-ok\">合</b></td>\n      <td class=\"mini\">选择：他自己决定，而不是被推着走</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">这个决定能不能只用动作说，不用台词？</td>",
                "\n      <td class=\"mono\">第 8 首</td>\n      <td><b class=\"v-ok\">合</b></td>\n      <td class=\"mini\">回望：回到第 1 首的地方，但那句话的意思变了</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">第 1 首的意象在这一首翻面了吗？</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>功能只有四个字：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>起、承、转、合</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，每个用两次。\n      这不是格式，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>顺序约束</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——同样八件事，把\"选择\"放在\"崩塌\"之前，故事就散了。\n      数量的下限由故事定（几段就几首），上限由注意力定：</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>叙事专辑压住 8–12 首</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，\n      多出来的段并进相邻的曲子，而不是再加一轨。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>意象系统：同一个词，第二次出现必须变了意思</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<p>叙事专辑靠的不是新词，是</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>旧词换了意思</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。\n      同一套意象要横穿全专辑，每次复现都往前挪一格；</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>原样复述不是呼应，是无能</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "table",
              "head": "<tr><th style=\"width:10%\">意象</th><th style=\"width:31%\">第一次出现</th><th style=\"width:31%\">后来再次出现</th><th>翻的是哪一格</th></tr>",
              "rows": [
                "\n      <td><b>雨</b></td>\n      <td class=\"mini\">第 2 首：雨是留下来的<b>理由</b>——\"下雨了，所以我们没走\"</td>\n      <td class=\"mini\">第 7 首：雨是走不掉的<b>障碍</b>——\"雨停了，我还在等\"</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">翻的是<b>功能</b>：从借口变成拦路的东西</td>",
                "\n      <td><b>门</b></td>\n      <td class=\"mini\">第 1 首：门关着，他在<b>里面</b></td>\n      <td class=\"mini\">第 8 首：门开着，他已经<b>不在里面</b></td>\n      <td class=\"mini\" style=\"color:var(--faint)\">翻的是<b>哪一边</b>：门没变，人在哪儿变了</td>",
                "\n      <td><b>糖</b></td>\n      <td class=\"mini\">第 3 首：糖是奖励——\"给你一颗，别哭\"</td>\n      <td class=\"mini\">第 6 首：糖是敷衍——\"别再拿糖糊我\"</td>\n      <td class=\"mini\" style=\"color:var(--faint)\">翻的是<b>谁给谁</b>：同一颗糖，第二次成了打发</td>"
              ],
              "wide": true,
              "caption": "",
              "className": "",
              "source": "table"
            },
            {
              "type": "html",
              "html": "<p>三条纪律：① 每个核心意象</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>至少出现两次</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>，第二次必须带变化；\n      ② 一次</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>只翻一个维度</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>（温度 / 大小 / 方向 / 谁给谁），翻两个以上就不是同一样东西了；\n      ③ 最后一次出现要</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<b>回望改写第一次</b>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>——让前面那句在事后变成另一个意思。\n      这一层调不出声音，所以它归这里；而\"同一动机在第 8 首真的又响了一次\"，归</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<a href=\"index.html#s-ensemble\">乐理课第 14 节</a>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<p>。</p>",
              "kind": "text"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>词管不到、但必须一起定的四样</h3>\n    <div class=\"row\" style=\"margin-bottom:10px\">\n      <span class=\"pill\">BPM</span><span class=\"pill\">拍号</span><span class=\"pill\">调式</span><span class=\"pill\">主奏乐器与编制</span>\n    </div>\n    <ul class=\"plain\">\n      <li><b>N 首 BPM 必须全不同</b>，且分散在至少 3 个速度区（慢 ≤75 / 中 76–100 / 快 ≥101）。全是 88 会像同一首的 N 个段落。</li>\n      <li><b>任意两首最多 2 根轴相同</b>（拍号 / 调式 / 主奏乐器 / 编制 / 音区 / BPM 区间）。唯一例外：序章 × 收尾，那是<b>故意呼应</b>，上限放宽到 4 根。</li>\n      <li><b>靠名词区分，不靠形容词</b>。「比第 1 首更温暖」是废话，「D dorian, 7/8, 84 BPM, cello」才是区分。</li>\n    </ul>\n    <div class=\"note\">这四样的具体含义与配对纪律在<b>乐理课</b>：调式看第 03 节，拍号看第 08 节，\n      节奏型看第 09 节，曲式与段落长度看第 10 节，配器分工与整张的能量曲线看第 14 节。\n      本页只负责\"词这一侧\"。</div>\n  </div>",
              "kind": "html"
            }
          ]
        },
        {
          "id": "s-check",
          "num": "15",
          "title": "自检：把能数的先数掉",
          "lead": "下面这个框能替你数三件事：禁用词、抽象名词、句长与钩子； 写古风时还多查四项：万能词、公式句、物候错配，以及韵脚被文言虚词占了多少。 它不查押韵——押韵要拼音和韵母归并，而且人耳比脚本快。 也不查「画面成不成立」，那是人读层的事。",
          "blocks": [
            {
              "type": "html",
              "html": "<p class=\"lead\">下面这个框能替你数三件事：<b>禁用词、抽象名词、句长与钩子</b>；\n    写古风时还多查四项：<b>万能词、公式句、物候错配，以及韵脚被文言虚词占了多少</b>。\n    它<b>不查押韵</b>——押韵要拼音和韵母归并，而且人耳比脚本快。\n    也不查「画面成不成立」，那是人读层的事。</p>",
              "kind": "lead"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <span class=\"static-input\">把一段词粘进来（一行一句）。例如：\n霓虹亮着 我一个人走\n把伞留在门口\n永远到底有多远</span>\n    <div class=\"row\" style=\"margin-top:10px\">\n      <span class=\"btn pri is-static\" aria-disabled=\"true\">扫一遍</span>\n      <span class=\"btn is-static\" aria-disabled=\"true\">清空</span>\n      <span class=\"mini\">不联网、不上传，全部在本地算完</span>\n    </div>\n    <div class=\"scan-out\"><div class=\"mini\">还没有输入。粘一段词进来，能数的部分我替你数掉。</div></div>\n  </div>",
              "kind": "html"
            },
            {
              "type": "html",
              "html": "<div class=\"card\">\n    <h3>人读清单（脚本管不了这 11 条）</h3>\n    <ul class=\"plain\"><li>每个情绪都落到了具体画面或动作上？（删掉情绪词，画面还在吗）</li><li>有没有撞禁用清单里的词？</li><li>押韵方案查过体裁表，不是凭记忆？</li><li>主歌二换了场景，不是主歌一的逐句改写？</li><li>副歌有一句 3–10 字、能独立站住的钩子？</li><li>定过主派（八派之一），没叠到三派？</li><li>有没有为押韵掰语法、生造词？</li><li>同段句长规律，破格只有情绪需要的那一句？</li><li>大声念过，念着顺？</li><li>有没有编造具名实体、真实事件？</li><li>有没有承诺效果（\"这样写一定能火\"）？</li></ul>\n    <div class=\"note\">⚠ 上面那几项<b>只报嫌疑，不判对错</b>——它们把可能有问题的位置摆出来，\n      算不算问题得你判断。古风判据里真正决定好坏的那几条（文言浓度、四字短语数、单句意象数、\n      用典是否需注释、每个意象是否真在干活）<b>脚本一律不查</b>。<br>\n      这 11 条全部靠念、靠删、靠指认。<b>一条都跳不过去</b>——\n      能跳过的那些，自检器已经替你做完了。</div>\n  </div>",
              "kind": "html"
            }
          ]
        }
      ]
    }
  ]
};
});
