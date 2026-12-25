<section id="s-start">
  <div class="sec-head"><span class="sec-num">00</span><h2>先弄响一架钢琴</h2></div>
  <p class="lead">先确认音箱开着。下面这架键盘是活的：点白键黑键都会出声；
    选好"调"和"调式"后，属于这个音阶的键会亮起来——你能直接看见哪些音被选中，这就是调式的全部秘密。</p>
  <div class="card">
    <div class="stretch" style="margin-bottom:10px">
      <div class="row">
        <label class="cap">调（主音）</label>
        <select id="rootSel"></select>
        <label class="cap" style="margin-left:10px">调式</label>
        <select id="modeSel"></select>
      </div>
      <div class="row">
        <button class="btn sm" id="playScaleBtn"><span class="tri">▶</span> 播放音阶</button>
        <button class="btn sm" id="playScaleDownBtn"><span class="tri">▶</span> 下行</button>
        <button class="btn sm" id="clearBtn">✕ 停止</button>
      </div>
    </div>
    <!-- 这一架固定只画 C4–B5 两个八度：没有溢出的键、不能拖动（data-fixed），单击照常弹奏；
         完整音域 C3–D7 在页面底部的常驻钢琴（#dockKb）上 -->
    <div class="kb" id="kb" data-lo="4" data-hi="5" data-top="11" data-fixed="1"></div>
    <div class="note" id="kbInfo"></div>
  </div>
</section>

<!-- ==================== 01 · 半音、全音与音程 ==================== -->
<section id="s-halfnote">
  <div class="sec-head"><span class="sec-num">01</span><h2>半音、全音与音程</h2></div>
  <p class="lead">音乐的最小单位是<b>半音</b>（钢琴上相邻的两个键，中间没有别的键）。
    两个半音是一个<b>全音</b>。所有"风格差异"都能还原成一串半音的排布——记住这句话，后面全部内容都是它的推论。</p>
  <div class="card">
    <h3>先量两个音之间有多远</h3>
    <div class="row" style="margin:8px 0">
      <label class="cap">起点</label><select id="ivRoot"></select>
      <label class="cap">终点</label><select id="ivTop"></select>
      <button class="btn sm" id="ivPlay"><span class="tri">▶</span> 听听这个音程</button>
    </div>
    <div class="grid2">
      <div class="card tight" style="margin:0;background:var(--gray-bg);border:none">
        <div class="mini">音程名称</div><div class="big" id="ivName">—</div>
      </div>
      <div class="card tight" style="margin:0;background:var(--gray-bg);border:none">
        <div class="mini">包含几个半音</div><div class="big" id="ivSemi">—</div>
      </div>
    </div>
    <div class="note" id="ivDesc"></div>
  </div>
  <div class="card">
    <h3>十三个音程的听感（点一行听一下）</h3>
    <table><thead><tr><th>音程</th><th>半音数</th><th>听感关键词</th><th></th></tr></thead>
    <tbody id="ivTable"></tbody></table>
  </div>
</section>

<!-- ==================== 02 · 大调与小调 ==================== -->
<section id="s-majmin">
  <div class="sec-head"><span class="sec-num">02</span><h2>大调与小调：差的就是一个半音</h2></div>
  <p class="lead">大调的排列规则是"<b>全 全 半 全 全 全 半</b>"，小调是"<b>全 半 全 全 半 全 全</b>"。
    两列唯一本质的区别是<b>第三级往下掉了半格</b>。那一格就是阳光和忧伤的分界线——小调听起来"暗"不是玄学，是物理。</p>
  <!-- 两幅图上下排列、各占全宽：左右分栏时每幅只有半屏宽，方块和字都缩到看不清 -->
  <div>
    <div class="card">
      <h3><span class="q maj">大调</span> 全 全 <b>半</b> 全 全 全 半</h3>
      <div id="ladderMajor"></div>
      <div class="row" style="margin-top:6px">
        <button class="btn sm" data-play="major"><span class="tri">▶</span> 播放大调音阶</button>
        <button class="btn sm" data-play="majorChord"><span class="tri">▶</span> 配个大三和弦</button>
      </div>
      <div class="note">第三级到主音是大三度（4 个半音）→ 敞亮。儿歌、节日、阳光几乎全在这。</div>
    </div>
    <div class="card">
      <h3><span class="q min">小调</span> 全 <b>半</b> 全 全 <b>半</b> 全 全</h3>
      <div id="ladderMinor"></div>
      <div class="row" style="margin-top:6px">
        <button class="btn sm" data-play="minor"><span class="tri">▶</span> 播放小调音阶</button>
        <button class="btn sm" data-play="minorChord"><span class="tri">▶</span> 配个小三和弦</button>
      </div>
      <div class="note">第三级掉半格，换成小三度（3 个半音）→ 一开口就是深夜。</div>
    </div>
  </div>
  <div class="card">
    <h3>同一条旋律，两副面孔</h3>
    <p class="mini" style="margin-bottom:10px">两句用的<b>级数完全一样</b>（都是 1 3 5 5 3 2 3 2 1），只是第一句按大调、第二句按小调。
      调式一换，同一串级数的脸色就变了——放一次你就能听出差别在哪。</p>
    <div class="row">
      <button class="btn" data-play="sameUp"><span class="tri">▶</span> 大调版：1 3 5 5 3 2 3 2 1</button>
      <button class="btn" data-play="sameDown"><span class="tri">▶</span> 小调版：1 3 5 5 3 2 3 2 1</button>
    </div>
  </div>
  <div class="card">
    <h3>小调的三种形态</h3>
    <p class="mini" style="margin-bottom:10px">自然小调就是上面那样。把第七级临时抬高半格，叫<b>和声小调</b>；
      上行把<b>第六、七级一起抬</b>、下行还原，叫<b>旋律小调</b>——两者只差第六级这一个音，
      听感却从"送别"变成"西化的甜"。
      那一下抬高的半格会产生强烈的"要回家"的拉力——《舒伯特小夜曲》里那种叹气就是它。</p>
    <div class="row" id="minor3row"></div>
    <div class="note" id="minor3note">点一个听。</div>
  </div>
</section>

<!-- ==================== 03 · 七个调式 ==================== -->
<section id="s-modes">
  <div class="sec-head"><span class="sec-num">03</span><h2>七个调式：同一串白键，换个音起步</h2></div>
  <p class="lead">钢琴上 C 到 B 是七个白键。<b>从不同的白键起步、只用白键上下行</b>，你会得到七种不同的味道——
    这就是教会调式。它们不是七个新音阶，而是<b>同一串音的七种落点</b>。</p>
  <div class="card">
    <h3>从哪个音起步？（点一下，键盘会亮，同时出声）</h3>
    <div class="row" id="startChips" style="margin:6px 0 8px"></div>
    <div class="note" id="startInfo">点一个音开始。</div>
  </div>
  <div class="card">
    <h3>七个调式的全貌</h3>
    <div id="modesLadder"></div>
    <div class="note">横轴是十二个半音格，纵向位置就是真实音高。橙色块的上下移动，就是这个调式的性格来源。</div>
  </div>
  <div class="card">
    <h3>逐个听、逐个认（点一行播放）</h3>
    <table><thead><tr><th>调式</th><th>怎么从大调改</th><th>性格</th><th>你大概听过的</th><th></th></tr></thead>
    <tbody id="modesTable"></tbody></table>
  </div>
</section>

<!-- ==================== 04 · 五声音阶 ==================== -->
<section id="s-penta">
  <div class="sec-head"><span class="sec-num">04</span><h2>五声音阶：砍掉两个音，就有了中国味</h2></div>
  <p class="lead">把大调的 <b>fa（第4级）</b>和 <b>si（第7级）</b> 拿掉，剩下 do、re、mi、sol、la 五个音。
    五个音之间<b>没有任何半音</b>，所以它不会咬你、不会紧张，只会稳稳托着你——这就是"东方味"的物理来源。</p>
  <div class="card">
    <div id="ladderPenta"></div>
    <div class="row" style="margin-top:6px">
      <button class="btn sm" data-play="penta"><span class="tri">▶</span> 播放五声</button>
      <button class="btn sm" data-play="pentaAdd"><span class="tri">▶</span> 借个偏音 fa</button>
      <button class="btn sm" data-play="pentaAdd7"><span class="tri">▶</span> 借个偏音 si</button>
    </div>
    <div class="note">纯五声太顺滑，容易听过就忘。<b>偶尔借一个偏音进来</b>，那一下摩擦就是记忆点——《东风破》比纯民歌多出的惆怅就在这。</div>
  </div>
  <div class="card">
    <h3>五个音，五种调（换个主音就换味道）</h3>
    <div class="row" id="pentaChips" style="margin-bottom:8px"></div>
    <div class="note" id="pentaInfo">宫=do、商=re、角=mi、徵=sol、羽=la。哪个音当主音，就叫什么调。</div>
    <div class="card" style="margin-top:14px;background:var(--card)">
      <h3>国风与和风：两套音阶的"家规"</h3>
      <p class="mini" style="line-height:1.7;margin-bottom:10px">
        第 13 节讲「文化与风格」时要用到。它们不是七个教会调式里的任何一个，而是各有地域与流派身份的调式——
        <b>调式选择几乎就是风格选择</b>。点一下听听。</p>

      <p class="mini" style="line-height:1.75;margin-bottom:12px">
        <b>中国</b>：五声（宫商角徵羽）是同一组五个音换起点，所以你会了宫调，另外四个免费；
        要更丰富的色彩就请两个「偏音」进屋——清角与变徵（第 4 级）、变宫与闰（第 7 级），
        请哪两位决定气质：<b>雅乐</b>（变徵+变宫）庄重、<b>清乐</b>（清角+变宫）明快、<b>燕乐</b>（清角+闰）悲怆。
        秦腔把这套用到了极致：<b>欢音</b>徵调、<b>苦音</b>把本位 si 压成闰并用清角。</p>

      <p class="mini" style="line-height:1.75;margin-bottom:10px">
        <b>日本</b>：音乐学家小泉文夫发现，邦乐音阶都符合<b>同一个公式</b>——
        两段「完全四度」骨架叠起来，每段里各放一个中间音；中间音放低一点或高一点，就成了不同的调式。
        所以 Japanese 的四种基本调式只是<b>同一个滑杆的四个位置</b>：律（小二）、都节（更低）、
        民谣（小三度）、琉球（最高）。都节把中间音放得最低，两个半音因此挨得最近，
        那就是"一耳朵听出日本"的原因。</p>

      <div class="row" id="exoticChips" style="flex-wrap:wrap"></div>
      <div class="note" id="exoticInfo" style="margin-top:10px"></div>
    </div>
  </div>
</section>

<!-- ==================== 05 · 和弦与和声 ==================== -->
<section id="s-chord">
  <div class="sec-head"><span class="sec-num">05</span><h2>和弦与和声：把音叠起来</h2></div>
  <p class="lead">旋律是横着走的线，和弦是竖着堆的块。最常见的叠法是<b>隔一个音取一个</b>（三度叠置）。
    大小调的全部差别，压缩到和弦上就一句话：<b>中间那个音离根音是 4 个半音还是 3 个半音</b>。</p>
  <div class="card">
    <div class="stretch">
      <h3 style="margin:0"><span class="q maj">大三</span> vs <span class="q min">小三</span>：根音五音对齐，只有中间那根动了</h3>
      <div class="row">
        <button class="btn sm" data-play="triadMaj"><span class="tri">▶</span> 弹大三</button>
        <button class="btn sm" data-play="triadMin"><span class="tri">▶</span> 弹小三</button>
        <button class="btn sm" data-play="thirdOnly"><span class="tri">▶</span> 只弹那个三音</button>
      </div>
    </div>
    <div id="chordCmp"></div>
    <div class="note">横虚线跨过两列的位置就是<b>根音</b>和<b>五音</b>——它们完全没动。只有<b>三音</b>往下挪了半格（图里那根 1 格高的双向箭头）。
      <b>这 1 个半音，就是"亮"与"暗"的全部分界线。</b>跟着上面选的主音走，图会一起变。</div>
  </div>
  <div class="card">
    <div class="stretch">
      <h3 style="margin:0">音级上的和弦：级数与功能</h3>
      <div class="row"><label class="cap">调性</label><select id="chordKey"></select></div>
    </div>
    <p class="mini" style="margin:6px 0 12px">在调式音阶上，每一级都能叠出一个三和弦。
      写歌时你只需要说"来一个 6 级"，全世界吉他手都知道该弹什么。</p>
    <table><thead><tr><th>级数</th><th>和弦</th><th>性质</th><th>功能角色</th><th></th></tr></thead>
    <tbody id="degTable"></tbody></table>
  </div>
  <div class="card">
    <h3>和弦进行：让和弦一个接一个"走"起来</h3>
    <p class="mini" style="margin-bottom:10px">和弦单独听只是"颜色"，接起来才有情绪走向。下面六个进行覆盖了流行乐一大半的歌，
      每个和弦块可以点开单独听，也能整条播放、调速、循环。</p>
    <div class="stretch" style="margin-bottom:12px">
      <div class="row" id="progChips"></div>
      <div class="row">
        <label class="cap">速度</label>
        <input type="range" id="progBpm" min="50" max="140" value="88" style="width:110px">
        <span class="mono mini" id="progBpmVal">88</span>
        <div class="sw on" id="progLoop"></div><span class="mini">循环</span>
      </div>
    </div>
    <div id="progStrip" style="display:flex;gap:8px;margin-bottom:10px"></div>
    <div class="row">
      <button class="btn pri" id="progPlay"><span class="tri">▶</span> 播放这个进行</button>
      <button class="btn" id="progStop">■ 停止</button>
    </div>
    <div class="note" id="progInfo"></div>
  </div>
</section>

<!-- ==================== 06 · 终止式与副歌抬升 ==================== -->
<section id="s-cadence">
  <div class="sec-head"><span class="sec-num">06</span><h2>乐句怎么落点：终止式</h2></div>
  <p class="lead">和弦进行是"句子"，<b>终止式</b>就是"句号"。同样一串和弦，收尾方式不同，听感能从"踏实落地"变成"悬在半空"。
    副歌最后两拍怎么放，基本由这一条决定。</p>
  <div class="card">
    <h3>五种收尾方式（点一下听）</h3>
    <div class="row" id="cadChips" style="margin:6px 0 12px"></div>
    <div id="cadStrip" style="display:flex;gap:8px"></div>
    <div class="row" style="margin-top:12px">
      <button class="btn pri" id="cadPlay"><span class="tri">▶</span> 播放这个终止</button>
      <button class="btn" id="cadLoopStop">■ 停止</button>
    </div>
    <div class="note" id="cadInfo"></div>
  </div>
  <div class="card">
    <div class="stretch">
      <h3 style="margin:0">副歌怎么把情绪"抬"起来</h3>
      <div class="row">
        <button class="btn sm" id="hookVerse"><span class="tri">▶</span> 主歌版（低）</button>
        <button class="btn sm" id="hookHigh"><span class="tri">▶</span> 副歌版（高八度）</button>
        <button class="btn sm" id="hookBoth"><span class="tri">▶</span> 连起来听</button>
      </div>
    </div>
    <div id="hookFig" style="margin-top:8px"></div>
    <div class="note">最省力的一招：<b>同一段旋律，主歌放在中低音区"说"，副歌原样搬到高音区"喊"</b>。
      写的时候不用另写一条新旋律，情绪却直接翻倍。除了抬八度，还有四招同样有效——加快节奏密度、力度推强、配器加厚、以及减少休止。</div>
  </div>
</section>

<!-- ==================== 07 · 速度（行板在这） ==================== -->
<section id="s-tempo">
  <div class="sec-head"><span class="sec-num">07</span><h2>速度：行板就在这一节</h2></div>
  <p class="lead">乐谱左上角那些意大利语词是<b>速度指令</b>，本质是"每分钟几拍"的粗略规定。
    最常搞错的是<b>行板（Andante）不等于慢</b>——它是"从容地走"，约 76～108 BPM，和你散步的速度差不多。</p>
  <div class="card">
    <h3>点一个术语：同一段旋律，只换速度（点两次可以对比）</h3>
    <div class="row" id="tempoChips" style="margin:6px 0 12px"></div>
    <div class="beats" id="tempoBeats"></div>
    <div class="note" id="tempoInfo"></div>
  </div>
  <div class="card">
    <div class="stretch">
      <h3 style="margin:0">节拍器</h3>
      <div class="row">
        <label class="cap">每小节</label>
        <select id="metBeats"><option value="2">2 拍</option><option value="3">3 拍</option><option value="4" selected>4 拍</option><option value="6">6 拍</option></select>
        <label class="cap">速度</label>
        <input type="range" id="metBpm" min="40" max="200" value="90" style="width:120px">
        <span class="mono mini" id="metBpmVal">90</span>
        <button class="btn pri sm" id="metPlay"><span class="tri">▶</span> 开始</button>
        <button class="btn sm" id="metStop">■</button>
      </div>
    </div>
    <div class="beats" id="metBeatsDots" style="margin-top:12px"></div>
    <div class="note">第一拍重，其余轻。觉得"行板"抽象的话，把它调到 80～90 拍——那就是行板的走路感。</div>
  </div>
</section>

<!-- ==================== 08 · 拍号与节奏 ==================== -->
<section id="s-meter">
  <div class="sec-head"><span class="sec-num">08</span><h2>拍号与节奏：音乐怎么"摆"</h2></div>
  <p class="lead">上面数字＝每小节几拍，下面＝几分音符算一拍。<b>4/4</b> 是流行乐标配（一二三四），
    <b>3/4</b> 是圆舞曲的荡动感，<b>6/8</b> 是两个三拍组（一二三 二二三），慢歌用它特别抒情。</p>
  <div class="card">
    <div class="row" id="meterChips" style="margin-bottom:6px"></div>
    <div class="beats" id="meterBeats"></div>
    <div class="note" id="meterInfo"></div>
  </div>
  <div class="card">
    <h3>两种让节奏"活"起来的办法</h3>
    <p class="mini" style="margin-bottom:10px">下面每组都会全程打着拍点（"嗒、嗒、嗒…"），你再听旋律是<b>踩在点上</b>还是<b>抢在点前</b>——单听旋律两者几乎一样，有节拍器才分得出来。</p>
    <div class="grid2">
      <div>
        <div class="mini"><b>弱起</b>：抢在正拍前进来 1/5 拍，一句立刻有了"冲出去"的劲。</div>
        <div class="row" style="margin-top:8px">
          <button class="btn sm" data-play="anacrusisNo"><span class="tri">▶</span> 正拍进（踩点）</button>
          <button class="btn sm" data-play="anacrusis"><span class="tri">▶</span> 弱起进（抢拍）</button>
        </div>
      </div>
      <div>
        <div class="mini"><b>切分</b>：把重音挪到反拍，节奏就从"走路"变成"歪着想走"。</div>
        <div class="row" style="margin-top:8px">
          <button class="btn sm" data-play="straight"><span class="tri">▶</span> 正拍（踩点）</button>
          <button class="btn sm" data-play="sync"><span class="tri">▶</span> 切分（落在两点之间）</button>
        </div>
      </div>
    </div>
    <div class="beats" id="rhythmDots" style="margin:12px 0 0"></div>
    <div class="note">圆点＝节拍器的"嗒"，会一路陪到旋律结束。盯住圆点看：旋律的第一个音是<b>正好落在圆点上</b>，还是<b>抢在圆点前面</b>。</div>
  </div>
</section>

<!-- ==================== 09 · 律动：节奏型怎么设计 ==================== -->
<section id="s-groove">
  <div class="sec-head"><span class="sec-num">09</span><h2>律动：节奏型怎么设计</h2></div>
  <p class="lead">上一节解决的是"一拍里有几个单位"（4/4 还是 3/4，第 08 节）。这一节解决<b>这些单位上怎么打</b>。
    同一段和声、同一个速度，只把打法换一换，听感能从"宣誓"变成"赶路"。
    节奏型看着花样很多，其实只由三个决定构成——<b>一拍里打几下、哪一下最响、两下之间留多久</b>。
    三个都定了，性格就定了，剩下的只是挑哪个。</p>

  <div class="card">
    <h3>① 三个决定：密度、重音、音长</h3>
    <p class="mini" style="margin-bottom:12px">看到一段节奏觉得"好听但说不清为什么"，就把它拆成这三栏。三栏一念出来，它是什么性格就清楚了。</p>
    <div class="grid3">
      <div class="card tight" style="margin:0;background:var(--purple-bg);border-color:#AFA9EC">
        <div class="mini" style="color:var(--purple)">决定一 · 密度</div>
        <div style="font-weight:600;margin:4px 0">一拍打几下</div>
        <div class="mini">这就是"听感快慢"的来源：<b>每拍一个音头</b>是走路，<b>每拍四个</b>是跑起来。
          速度（BPM）只管时钟走多快，密度才决定耳朵觉得快不快。</div>
      </div>
      <div class="card tight" style="margin:0;background:var(--teal-bg);border-color:#5DCAA5">
        <div class="mini" style="color:var(--teal)">决定二 · 重音</div>
        <div style="font-weight:600;margin:4px 0">哪一下最响</div>
        <div class="mini">重音是"让人点头"的那一下。它落在正拍，人跟着踩；落在反拍，人会晃。
          <b>重音换了位置，同一个节奏型就换了一种身体动作。</b></div>
      </div>
      <div class="card tight" style="margin:0;background:var(--amber-bg);border-color:#EF9F27">
        <div class="mini" style="color:var(--amber)">决定三 · 音长</div>
        <div style="font-weight:600;margin:4px 0">两下之间留多久</div>
        <div class="mini">音长越短越"颗粒"，越长越"连成片"。同样四个音头，
          <b>0.35 拍是紧张，0.85 拍是流水</b>——差别不在打了几下，在每一一下能拖多远。</div>
      </div>
    </div>
    <div class="note">这三条不是新东西：第 13 节会把"音头密度＝每秒几个音头"单独讲透，
      而织体表 `TEX` 记的就是"音头落在第几拍 + 音多长"。这一节要做的只是<b>把它当设计工具用</b>——
      不是"有哪些节奏型"，而是"我这一段该选哪个"。</div>
  </div>

  <div class="card">
    <h3>② 听一遍：同一段和声，五种打法</h3>
    <p class="mini" style="margin-bottom:10px">五张卡用的是<b>同一段和声、同一个速度（104 BPM）</b>，
      只有节奏型不同。所以听到的所有差别，都只能来自"怎么打"。
      图上八个小格＝两拍（十六分一格）：实心块是重音，浅色是弱拍音头，方块右边那条尾巴是音长。</p>
    <div class="row" id="grooveChips" style="margin-bottom:10px"></div>
    <div id="grooveGrid"></div>
    <div id="grooveInfo" class="mini" style="margin:8px 0 10px"></div>
    <div class="row">
      <button class="btn pri" id="groovePlay"><span class="tri">▶</span> 播这一段</button>
    </div>
    <div class="note">注意"碎音"和"琶音"的格子长得一模一样——<b>音头位置完全相同，只有音长不同</b>。
      碎音听起来紧、琶音听起来流，差别就在那条尾巴上。这就是"决定三"最直接的证据。</div>
  </div>

  <div class="card">
    <h3>③ 选型表：不问哪个好听，问这一段要它干什么</h3>
    <p class="mini" style="margin-bottom:8px">写歌时纠结"配什么节奏"，通常是因为在问审美问题。改问功能问题就有答案了：
      这一段要它<b>干什么活</b>？左列是场合，右列是被逼出来的唯一选择。顺序就是优先级。</p>
    <table><thead><tr><th style="width:32%">这一段需要它</th><th style="width:16%">织体</th><th style="width:16%">密度</th><th>为什么是它</th></tr></thead>
    <tbody id="grooveTable"></tbody></table>
    <div class="note">最后一条"留白"用的不是节奏型，是<b>不安排节奏型</b>——pad 一个和弦拖 6 拍（响 4 拍、留 2 拍），整段听下来几乎没有节奏。
      很多歌听起来累，不是节奏不够花，是<b>一句空隙都没留</b>。</div>
  </div>

  <div class="card">
    <h3>④ 织体总览：15 种织体各管哪一段</h3>
    <p class="mini" style="margin-bottom:8px">上面那张表只讲了最常用的几种。整个项目里一共做了 <b>15 种织体</b>——
      每一行都是一种"这套节奏型怎么打"的完整配方（音头落在哪几拍、音能拖多长、用什么音色）。
      这张表把 15 种一次摊开，让你能<b>按功能查</b>，而不是靠试。</p>
    <table><thead><tr>
      <th style="width:13%">织体</th>
      <th style="width:9%">音头数</th>
      <th style="width:11%">和弦周期</th>
      <th style="width:14%">密度</th>
      <th style="width:26%">听感</th>
      <th>什么时候用</th>
    </tr></thead>
    <tbody id="texTable"></tbody></table>
    <div class="note">读这张表先看<b>密度</b>那一列——它才是耳朵判断快慢的依据，
      而<b>和弦周期</b>决定了一个音能拖多久、两个和弦之间隔多久。
      长音织体（铺底 6 拍、空五度 7 拍、钟鸣 3 拍）的周期比普通织体长得多，
      所以同样"一个音头"，听感密度只有普通织体的三分之一。
      密度列是按 <span class="mono">100 BPM</span> 折算的<span class="mono">（每和弦音头数 ÷ 和弦周期秒数）</span>，
      这样 15 行才能横向比较——真实卡片的密度还要按它自己的 BPM 算。</div>
  </div>
</section>

<!-- ==================== 10 · 曲式：12 小节布鲁斯 ==================== -->
<section id="s-form">
  <div class="sec-head"><span class="sec-num">10</span><h2>曲式：12 小节布鲁斯</h2></div>
  <p class="lead">前面都在讲"一句话怎么落点"（第 06 节终止式）。这一节讲<b>几句怎么拼成一首</b>。
    最小的完整曲式是 12 小节布鲁斯：三个和弦、十二格。它值得单独一节，是因为这里有一件反直觉的事——
    <b>歌词的三行结构不是歌手约好的，是被和声逼出来的</b>。
    另外这里还有一张卡专门讲<b>布鲁斯的律动</b>：它不在和弦里，在两个八分音符的间距里。</p>

  <div class="card">
    <h3>① 十二格：前八格在原地打转，第九格才离开家</h3>
    <p class="mini" style="margin-bottom:10px">按播放，格子会一格一格亮过去。别看词，先看<b>颜色什么时候变</b>：
      前四格是同一条 I7，第五格转到 IV7，<b>第九格才第一次出现 V7</b>。</p>
    <div id="bluesFig"></div>
    <div class="row" style="margin-top:8px">
      <button class="btn pri" id="bluesPlay"><span class="tri">▶</span> 和声 + 词</button>
      <button class="btn" id="bluesHarm"><span class="tri">▶</span> 只听和声</button>
    </div>
    <div class="note">布鲁斯的三个和弦全是<b>属七</b>。大调里只有 V 级是属七，它把 I 和 IV 也做成了属七——
      每个和弦都带一个小七度，永远不干净，永远想往前走。这是"布鲁斯味"的<b>第一个</b>来源：和声。
      第二个来源在下一卡——它不在和弦里，在两个八分音符的<b>间距</b>里。</div>
  </div>

  <div class="card">
    <h3>② 布鲁斯的另一半：两个八分音符不是均分的</h3>
    <p class="mini" style="margin-bottom:10px">谱子上写"每拍两个八分"，可它没写<b>第二个到底落在哪儿</b>。
      古典的默认是均分：落在一半。布鲁斯把后半往后拖到 <b>⅔</b>——这个位置正好是三连音的第三格，
      于是每一拍变成"长—短、长—短"，像拖着一条腿走路。底下两行是同一段两拍，
      音高一个没改，只有第二下的位置不同：上下对比着看，注意<b>块有没有踩在虚线上</b>。</p>
    <div id="shuffleFig"></div>
    <div class="row" id="shuffleChips" style="margin:10px 0"></div>
    <div class="row" style="margin-bottom:10px">
      <button class="btn pri" id="shufflePlay"><span class="tri">▶</span> 听这一版</button>
    </div>
    <div class="note" id="shuffleInfo"></div>
    <div class="note">别小看这 1/6 拍。它不改速度、不改重音、不改音头数——每拍还是两下，
      <b>变的只是两下之间的距离</b>。所以"快"和"晃"是两件事：把 BPM 拉到 160 也不会晃，
      把后半挪到 ⅔ 立刻就晃了。<br>
      这也是为什么谱子上写不出它：五线谱没有"一半偏后"的记号，只能标一个 <span class="mono">shuffle</span>
      或 <span class="mono">swing</span> 的字样，或者干脆改写成 12/8。<b>写不出来，就只能听。</b><br>
      爵士里的 swing 是同一件事，只是"拖多少"更自由（⅔ 到 ¾ 都有人用）；而鼓和贝斯要是<b>一个直一个 shuffle</b>，
      整首歌会听起来打架——那不是演奏不准，是两套网格没对齐。</div>
  </div>

  <div class="card">
    <h3>③ 为什么前两句必须一模一样</h3>
    <p class="mini" style="margin-bottom:12px">三行词各占四格。把"和声有没有动"和"词有没有动"两件事并排看，
      就会发现它们是同一件事：</p>
    <div class="grid3">
      <div class="card tight" style="margin:0;background:var(--purple-bg);border-color:#AFA9EC">
        <div class="mini" style="color:var(--purple)">第 1–4 格 · A 行</div>
        <div style="font-weight:600;margin:4px 0">I7 一动不动</div>
        <div class="mini">和声原地踏步，词也只能原地踏步——<b>重复是被允许的，因为它本来就没走</b>。</div>
      </div>
      <div class="card tight" style="margin:0;background:var(--teal-bg);border-color:#5DCAA5">
        <div class="mini" style="color:var(--teal)">第 5–8 格 · A 行再来一次</div>
        <div style="font-weight:600;margin:4px 0">出去两格又回来了</div>
        <div class="mini">IV7 只待两格就回 I7——它还是"家"。</div>
      </div>
      <div class="card tight" style="margin:0;background:var(--amber-bg);border-color:#EF9F27">
        <div class="mini" style="color:var(--amber)">第 9–12 格 · B 行</div>
        <div style="font-weight:600;margin:4px 0">V7 第一次出现</div>
        <div class="mini">全曲唯一一次真正离开主和弦。<b>词必须在这里给新东西</b>，否则这一下白费。</div>
      </div>
    </div>
    <div class="note">所以"重复"在这里的功能不是偷懒，是<b>把不动的和声填满</b>；B 行之所以是全曲最重的一句，
      因为它是唯一有新和声的地方。<b>写不出 B 行，往往不是词的问题，是那一段和声本来就没给你新东西。</b></div>
  </div>

  <div class="card">
    <h3>④ 四种曲式：词的行数不是习惯，是除法</h3>
    <p class="mini" style="margin-bottom:8px">曲式＝段落怎么排。段落长度定下来，词要写几行、哪几行要重复，
      基本就被算出来了——所以"这一首写几行"不该拍脑袋定。</p>
    <table><thead><tr><th style="width:20%">曲式</th><th style="width:16%">词的行数</th><th style="width:26%">和声怎么走</th><th>怎么一眼认出它</th></tr></thead>
    <tbody id="formTable"></tbody></table>
  </div>
</section>

<!-- ==================== 11 · 词曲咬合 ==================== -->
<section id="s-lyric">
  <div class="sec-head"><span class="sec-num">11</span><h2>词曲咬合：歌词怎么长在旋律上</h2></div>
  <p class="lead">歌词不是"写完再配曲"。汉语每个字自带一条<b>音高曲线</b>——四声就是四条不同的曲线，
    旋律要是拧着它走，字就<b>倒</b>了：听众听到的是另一个字。这一节只讲一件事：
    <b>词和旋律接在哪、怎么接才不打架</b>。押韵只是其中一个接口，而且是最不吃音乐的那一个——
    押错了顶多不够顺耳；重音和字调错了，意思直接变。⑦⑧ 两张卡会把这套规则搬到英文和粤语：
    <b>三种语言，三套计时法</b>——同一条旋律换种语言就不成立。
    最后还有一条更基础的约束：<b>旋律不能高到唱不上去</b>——第九张卡讲人声的舒适音区。</p>

  <div class="card">
    <h3>① 倒字：旋律拧着字调走</h3>
    <p class="mini" style="margin-bottom:10px">普通话四个声调各是一条曲线：阴平平着走（55）、阳平往上挑（35）、
      上声压到最低再起（214）、去声高起直落（51）。旋律的每一次滑动都应该和这条曲线同向。
      把线翻过来听一遍——这就是"倒字"。</p>
    <div class="row" id="lyricChips" style="margin-bottom:10px"></div>
    <div class="row" style="margin-bottom:10px">
      <button class="btn pri" id="lyricFit"><span class="tri">▶</span> 顺字版</button>
      <button class="btn" id="lyricFlip"><span class="tri">▶</span> 倒字版</button>
    </div>
    <div id="lyricFig"></div>
    <div class="note" id="lyricInfo"></div>
  </div>

  <div class="card">
    <h3>② 重音给谁：关键词落在第几拍</h3>
    <p class="mini" style="margin-bottom:10px">同一句词，<b>音高一个都不改</b>，只改每个字占多长、落在第几拍。
      底下一直打着拍点（4/4，第 1 拍最重）——你听的是"实词有没有落在强位上"。</p>
    <div class="row" id="stressChips" style="margin-bottom:12px"></div>
    <div id="stressFig"></div>
    <div class="note" id="stressInfo"></div>
  </div>

  <div class="card">
    <h3>③ 一字一音，还是一字多音</h3>
    <p class="mini" style="margin-bottom:10px">同样八个字、同样四拍。一个字配几个音符，
      是"说话"和"唱"最直接的分界。</p>
    <div class="row" style="margin-bottom:12px">
      <button class="btn" id="phraseSpeech"><span class="tri">▶</span> 说话版</button>
      <button class="btn" id="phraseSing"><span class="tri">▶</span> 抒情版</button>
    </div>
    <div id="phraseFig"></div>
    <div class="note" id="phraseInfo"></div>
  </div>

  <div class="card">
    <h3>④ 气口：一口气能唱几个字</h3>
    <p class="mini" style="margin-bottom:10px">同样一口气，字数越多，每个字分到的时间越少。
      方块越窄，唱的人越没地方换气——这是"词写得太满"唯一能被听出来的证据。</p>
    <div class="row" id="breathChips" style="margin-bottom:12px"></div>
    <div id="breathFig"></div>
    <div class="note" id="breathInfo"></div>
  </div>

  <div class="card">
    <h3>⑤ 十三辙：押韵的单位是"辙"，不是韵母</h3>
    <p class="mini" style="margin-bottom:10px">十三辙把汉语韵母归成十三类。<b>an / ian / uan / üan 是同一个辙</b>——
      所以"天"能押"年"，虽然它们不是同一个韵母。这条最反直觉，也最实用。
      下表按<b>响度</b>排：越往上开口越大、越亮，越往下越暗、越紧。</p>
    <table><thead><tr><th>辙</th><th>收哪些韵母</th><th>响度</th><th>情绪底色</th><th>例字</th></tr></thead>
    <tbody id="rhymeTable"></tbody></table>
    <div class="note">响度不是审美排序，是声学事实：韵腹开口度越大，第一共振峰越高，听着就越响。
      所以<b>副歌高潮用江阳、发花，呢喃段用一七、姑苏</b>——不是"这样更好听"，
      是闭口韵在长高音上根本撑不住。</div>
  </div>

  <div class="card">
    <h3>⑥ 一张专辑怎么分配辙口</h3>
    <p class="mini" style="margin-bottom:10px">了解了十三辙，就能把它当工具用：一张多首歌的专辑，
      让每首落在不同的辙上，听感自然会分开。下面是《水慢慢流》十首的分配——</p>
    <table><thead><tr><th style="width:26%">曲目</th><th style="width:12%">辙</th><th>为什么是这个辙</th></tr></thead>
    <tbody id="albumTable"></tbody></table>
    <div class="note">十首歌用了九个辙：<b>言前用了两次</b>（#2 与 #4）。这不是疏忽——
      言前是十三辙里最宽的，能押的字最多，最不容易写坏；<b>宽辙适合高频使用，窄辙留给必须出彩的那首</b>。
      而 #2 是 an、#4 是 ian，听起来像两个韵，其实同一个辙。</div>
  </div>

  <div class="card">
    <h3>⑦ 计时法：中文数「字」，英文数「重音」</h3>
    <p class="mini" style="margin-bottom:10px">上面全在讲汉语。换一种语言，最先失效的不是押韵，是<b>计时</b>。
      三条时间轴都是 <b>8 拍</b>——时间一样长，装进去的字数却完全不同。先看宽度，再听。</p>
    <div id="langFig"></div>
    <div class="row" style="margin-top:8px" id="langChips"></div>
    <div class="note" id="langInfo"></div>
  </div>

  <div class="card">
    <h3>⑧ 粤语：九声六调，而且入声不许落长音</h3>
    <p class="mini" style="margin-bottom:10px">粤语不是"另一种普通话"。它有 <b>9 个声调</b>，其中三个是<b>入声</b>——
      韵尾 -p / -t / -k，发音时口腔先"塞住"。塞音自带一个长度：<b>入声字在语言里就是短的</b>。
      所以给粤语写词，第一关不是押韵，是协音；协音里最硬的一条是<b>别把入声拖长</b>。</p>
    <table><thead><tr><th>调</th><th>调值</th><th>例字</th><th>能不能拖长</th></tr></thead>
    <tbody id="cantonTable"></tbody></table>
    <div class="row" style="margin-top:12px">
      <button class="btn" id="cantonErr"><span class="tri">▶</span> 硬拖两拍（错）</button>
      <button class="btn pri" id="cantonOk"><span class="tri">▶</span> 一拍断开（对）</button>
    </div>
    <div id="cantonFig"></div>
    <div class="note">听的不是发音，是<b>时值</b>：两次都是同一个字——<b>十</b>（sap6，阳入，-p 收尾），
      同一个音高，只有长度不同。
      合成器发不出 -p，所以"对"的那一版用一个极短的收尾示意"收住"。
      <b>入声被拖长时，听到的不再是那个字，是一声堵住的气。</b></div>
  </div>

  <div class="card">
    <h3>⑨ 人声舒适音区：有些音根本唱不上去</h3>
    <p class="mini" style="margin-bottom:10px">前面八张卡讲的都是<b>字与旋律怎么对齐</b>。
      但还有一条更基础的约束没讲：<b>这个音你根本唱不上去</b>。
      词写得再好，旋律要一个高八度的 C，多数人张嘴就是破音——
      那不是"咬合"的问题，是这条旋律压根不该这么写。
      所以先看人声能待在哪儿：</p>
    <div id="voiceFig"></div>
    <table style="margin-top:12px"><thead><tr>
      <th style="width:17%">分区</th><th style="width:13%">音高</th><th style="width:13%">共鸣</th>
      <th style="width:12%">听感</th><th style="width:20%">什么时候用</th><th>要注意</th>
    </tr></thead>
    <tbody id="voiceTable"></tbody></table>
    <div class="note" id="voiceBreak" style="margin-top:10px"></div>
    <div class="row" id="voiceChips" style="margin-top:12px"></div>
    <div class="mini" id="voiceInfo" style="margin:8px 0 10px"></div>
    <div class="note">上面三个按钮是<b>同一串音高关系</b>（do-re-mi-sol-mi-re）落在三个不同的音区——
      音程一个都没改，变的只是绝对高度。所以你听到的差别一定来自<b>音区</b>，不是"换了条旋律"。
      这就是本节的全部用法：<b>写完旋律先问一句"这句落在哪个区"</b>。
      顺带记住一件事：<b>音域</b>是极限（偶尔够得着），<b>舒适区</b>是能连续唱很久还不累的那一段——
      两者的差别，就是专业歌手和普通人的差别。</div>
  </div>
</section>

<!-- ==================== 12 · 移调与调号 ==================== -->
<section id="s-key">
  <div class="sec-head"><span class="sec-num">12</span><h2>移调与调号</h2></div>
  <p class="lead">把一首歌整体抬高或压低，旋律一个音都没改，但情绪会变——唱不上去是实际问题，听起来"更亮更开阔"是审美问题。
    "<b>调号</b>"就是记这件事的记号：升号降号越多，离 C 大调越远。</p>
  <div class="card">
    <div class="stretch">
      <div><h3 style="margin:0">抬升或降低</h3><div class="mini" id="keyNow"></div></div>
      <button class="btn sm" id="keyPlay"><span class="tri">▶</span> 播放这句旋律</button>
    </div>
    <input type="range" id="keyShift" min="-6" max="6" value="0" step="1" style="width:100%;margin:14px 0 4px">
    <div class="row" style="justify-content:space-between"><span class="mini">低 6 个半音</span><span class="mini">原位 C</span><span class="mini">高 6 个半音</span></div>
    <div id="keyLadder" style="margin-top:6px"></div>
    <div class="note">横轴是<b>第几个音</b>，纵轴是<b>音高</b>——图里就是即将播放的 9 个音。拖动滑杆再听：
      旋律的相对起伏一个都没变，只是整体搬了家，这就是移调。</div>
  </div>
  <div class="card">
    <h3>常用调的调号（点一下切过去）</h3>
    <div class="row" id="keyChips" style="margin-bottom:10px"></div>
    <table><thead><tr><th>调</th><th>升降号</th><th>几个</th><th>适合什么</th></tr></thead>
    <tbody id="keyTable"></tbody></table>
  </div>
</section>

<!-- ==================== 13 · 音乐的十三种表达维度 ==================== -->
<section id="s-emotion">
  <div class="sec-head"><span class="sec-num">13</span><h2>音乐能表达什么：十三个维度</h2></div>
  <p class="lead">前面所有参数，最终都是为这个服务的。音乐不只表达心情——它还能表达天气、冷热、时间、空间、
    重量、材质、运动、事件、身体状态，甚至文化风格。<b>因为音乐模拟的不是情绪，是物理量</b>：
    音高听起来像高低和大小，响度像重量和距离，时值像开阔还是逼仄。</p>

  <div class="card">
    <h3>为什么"速度"这件事，方块常在说谎</h3>
    <p class="mini" style="line-height:1.7">耳朵判断快慢，靠的是<b>每秒敲出多少个音头</b>，不是方块上印的那个 BPM 数字。
      同样是 92 BPM，一个织体一拍敲一下、另一个织体敲四下，听起来能差出好几倍。所以每张卡片上现在同时标了两个数：
      <b>标称 BPM</b>（和弦周期有多快）和 <b>听感速度</b>（音头密度，个/秒）——后者才是耳朵真正在意的那个。</p>
    <div class="note">卡片的音头密度按这个公式算：<span class="mono">密度 = 每和弦音头数 × BPM ÷（和弦周期拍数 × 60）</span>。
      分母里的"和弦周期"就是那个织体一个和弦真正占几拍——普通织体是 2 拍，
      而<b>长音织体要长得多</b>（铺底 6 拍、空五度 7 拍、钟鸣 3 拍），
      因为一个音得拖满、还得留出空隙。分子分母都算对了，
      这个数字才真的等于耳朵听到的快慢。自动化测试会拿每一张卡片的实测值跟它自报的数字对账，对不上就构建失败。</div>
  </div>

  <div class="card">
    <h3>第十三个维度：文化与风格——调式就是文化的载体</h3>
    <p class="mini" style="line-height:1.75">
      前十二个维度回答"这是什么感觉"，这一个回答"这是哪里的音乐"。它由三层叠成：
      <b>调式定地域</b>（五声=中国，都节=日本）、<b>偏音定流派</b>（秦腔的苦音）、<b>音色定腔调</b>（竹笛还是尺八）。</p>
    <p class="mini" style="line-height:1.75">
      最能说明问题的一组对照是<b>秦腔的苦音与欢音</b>：苦音是燕乐七声（把本位 si 压成闰、用清角），
      欢音是干净的徵调式——只差两个偏音，一个听起来是泣，一个听起来是喜。
      <b>这不是"像不像中国风"的问题，而是物理上的差异</b>：五声族相邻音最小音程是全音（无摩擦，含蓄），
      七声族与都节族有半音（有摩擦，有张力）。测试会拿这个数值对账。</p>
    <p class="mini" style="line-height:1.75">
      日本那边也有自己的"家规"：律、都节、民谣、琉球其实只是<b>同一个滑杆的四个位置</b>，
      音乐学家<b>小泉文夫</b>把它总结成了同一个公式。其中都节把中间音放得最低，
      两个半音挨得最近——所以它最像"日本"。公式怎么来的，见<a href="#s-penta">第 04 节</a>。</p>
  </div>

  <div class="card">
    <h3>一个具体例子：《沧海一声笑》到底用了几个音？</h3>
    <p class="mini" style="line-height:1.75">
      很多人知道《沧海一声笑》（黄霑词曲、顾嘉辉编曲，1990 年电影《笑傲江湖》主题曲）简单得出奇，
      常见说法是"<b>七个键就能弹</b>"。实际查证下来，这个说法站不住：它用的是<b>纯五声音阶</b>，
      而黄霑自己说过主旋律是「<b>宫商角徵羽反过来用</b>」——也就是 la–sol–mi–re–do 这一串下行，
      <b>五个音</b>就够了。首句级数大致是 <span class="mono">6 5 3 2 1 | 3 2 1 6 5 | …</span>，
      通篇不出现 fa 与 si（清角、变宫），所以既没有导音的急切，也没有小二度摩擦。</p>
    <p class="mini" style="line-height:1.75">
      至于它算宫调式还是羽调式，<b>学界有两种记法</b>。这里有个容易搞混的地方值得说清：
      <b>宫调式与羽调式的音集其实不同</b>（宫是 do-re-mi-sol-la，羽是 la-si-do-mi-re），
      所以"同一串音既是宫又是羽"字面上并不成立。真正的差别是——
      <b>同一串物理音高，你把哪个音当"家"</b>：底下铺 do，落音恰是主音，听感明亮开阔；
      底下换成 la，落音变成徵音，立刻暗下来、沉思起来。
      学界归到"羽调式色彩"，说的正是后一种"以 la 为支点"的感觉。
      下面两个按钮就是这两种框法，旋律一个音都没改：</p>

    <div class="row" id="canghaiChips" style="margin-top:12px;flex-wrap:wrap"></div>
    <div class="note" id="canghaiInfo" style="margin-top:8px"></div>
  </div>

  <div class="card">
    <h3>它到底表达的是什么情绪？——不是一种，是一条弧线</h3>
    <p class="mini" style="line-height:1.75">
      《沧海一声笑》最妙的地方在于：全词只用了一个字——<b>「笑」</b>，却写了五次。
      而每一次"笑"的情绪都不一样，五次连起来是一条完整的弧线：</p>
    <div style="margin:12px 0;font-size:13px;line-height:2.1">
      <div><b>① 沧海笑</b>，滔滔两岸潮　<span style="color:var(--muted)">格局拉到最大。天地、沧海、浪潮。豪迈、开阔、没有边界。</span></div>
      <div><b>② 苍天笑</b>，纷纷世上潮　<span style="color:var(--muted)">看破世人的输赢执念。超脱、淡然——不是高兴，是"想开了"。</span></div>
      <div><b>③ 江山笑</b>，烟雨遥　　　　<span style="color:var(--muted)">大浪淘沙，名利皆是泡影。苍茫、沧桑，有宋词气象。</span></div>
      <div><b>④ 清风笑</b>，竟惹寂寥　　　<span style="color:var(--muted)">★ 全词最苍凉的一笔：前面都看开了，还是逃不过知音难觅的寂寥。</span></div>
      <div><b>⑤ 苍生笑</b>，不再寂寥　　　<span style="color:var(--muted)">若世人都释然，孤独便不复存在。历经沧桑仍保留一腔赤诚——豁达。</span></div>
    </div>
    <p class="mini" style="line-height:1.75">
      所以答案不是"豪迈"或"怅惘"这种单一情绪，而是：
      <b>豪放的外壳里包着孤独的内核，最后一秒从苍凉翻成豁达。</b>
      那个转折点就是第④句「<b>豪情还剩了一襟晚照</b>」——被誉为全词神句：
      壮美还在，怅惘已经漫上来，因为年华向晚。</p>
    <p class="mini" style="line-height:1.75">
      这条弧线正好对应本节第 10 部分的<b>五张场景卡</b>（在「心情」维度里，标题带「·」的那几张）。
      它们刻意用了五声族——因为这首歌本身就是纯五声写的：
      「清风·寂寥」降到羽调式（忧郁）、压到最低音区、拉成十二秒一声的长音；
      「苍生·豁达」回到宫调式（明亮）、音区回到中段、旋律开始上行。
      <b>不是回到天真，是回到"想清楚了还能笑"。</b></p>
  </div>

  <div class="row" id="dimBar" style="margin:16px 0 10px;flex-wrap:wrap"></div>
  <div class="mini" id="dimCount" style="margin-bottom:10px"></div>
  <div class="grid3" id="sceneGrid"></div>

  <div class="card" style="margin-top:16px">
    <h3>十三个维度分别靠什么承载</h3>
    <table><thead><tr><th style="width:15%">维度</th><th style="width:22%">它在问什么</th><th>靠什么承载</th><th style="width:6%">卡片</th></tr></thead>
    <tbody id="dimTable"></tbody></table>
    <div class="note">拆解的结论：一个维度通常由 3–5 个参数联合承载，任何一个单独拧到底都会失真。
      比如「闷热」不是"快"，是"慢而黏"——低音区 + 偏属和弦 + 带风噪 + 中等密度，四件事一起才是闷热。</div>
  </div>

  <div class="card" style="margin-top:16px">
    <h3>写东西时的通用配方</h3>
    <table><thead><tr><th>你想要的</th><th>调式</th><th>速度</th><th>音区</th><th>织体</th><th>力度</th></tr></thead>
    <tbody id="recipeTable"></tbody></table>
    <div class="note">音区：低＝胸口发闷，中＝说话，高＝飘。织体：块状和弦＝宣誓，琶音＝流水，碎音＝心动。</div>
  </div>
</section>

<!-- ==================== 14 · 配器与专辑 ==================== -->
<section id="s-ensemble">
  <div class="sec-head"><span class="sec-num">14</span><h2>配器：谁唱主、谁铺底</h2></div>
  <p class="lead">上一节把"一个声音"拆成十三个维度（明暗、空间、材质……）。这一节把<b>几个声音放在一起</b>。
    配器不是"再加一件乐器"，是<b>分工</b>：任何一件乐器在编曲里只占三格——<b>音区、密度、起音</b>。
    三格里撞了两格，两件乐器就开始打架，这就是"配器冲突"的真身。最后三块留给整张专辑：
    <b>曲序是一条能听见的曲线</b>，叙事专辑还得让<b>第 8 首把第 1 首重新唱一次</b>，
    而<b>动机本身怎么造</b>——只会变形的人，写到第三首就没招了。</p>

  <div class="card">
    <h3>① 三格定位：任何乐器都在其中一格</h3>
    <p class="mini" style="margin-bottom:12px">问"这里该加什么乐器"之前，先问"这里缺哪一格"。缺低音就补低音，
      缺亮就补亮——<b>不是缺"更好听的乐器"</b>。</p>
    <div class="grid3">
      <div class="card tight" style="margin:0">
        <div class="mini" style="color:var(--purple)">格一 · 音区</div>
        <div style="font-weight:600;margin:4px 0">它在多高</div>
        <div class="mini">低音垫底（听得见但听不清是什么乐器）、中音说话（人声和主乐都抢这里）、
          高音发亮（一加就"通"）。<b>两个乐器抢同一个音区，就一定要有一个让。</b></div>
      </div>
      <div class="card tight" style="margin:0">
        <div class="mini" style="color:var(--teal)">格二 · 密度</div>
        <div style="font-weight:600;margin:4px 0">它多忙</div>
        <div class="mini">同一时刻只能有<b>一个东西在动</b>。主乐密、副乐就得疏；
          副乐在跑琶音，主乐就该唱长音。<b>两件乐器都很忙，等于谁都没在说。</b></div>
      </div>
      <div class="card tight" style="margin:0">
        <div class="mini" style="color:var(--amber)">格三 · 起音</div>
        <div style="font-weight:600;margin:4px 0">它多快出来</div>
        <div class="mini">2 毫秒是"敲"，200 毫秒是"吹"。起音快的排在拍点上，
          起音慢的就别塞进密集节奏里——<b>慢起音＋十六分音符＝一团糊</b>。</div>
      </div>
    </div>
  </div>

  <div class="card">
    <h3>② 听三遍：同一条旋律，换三次主乐</h3>
    <p class="mini" style="margin-bottom:10px">下面三种编制，<b>旋律一个音都没改</b>（都是同一条 8 拍），
      只有"谁来唱"和"其余两层怎么让"不同。听的时候盯住一个问题：<b>哪一层在你的耳朵前面</b>。</p>
    <div class="row" id="ensChips" style="margin-bottom:12px"></div>
    <div id="ensMel"></div>
    <table style="margin-top:12px"><thead><tr><th style="width:14%">角色</th><th style="width:22%">乐器</th><th style="width:18%">音区</th><th style="width:20%">密度</th><th>起音</th></tr></thead>
      <tbody id="ensTable"></tbody></table>
    <div id="ensInfo" class="mini" style="margin:10px 0"></div>
    <div class="row">
      <button class="btn pri" id="ensPlay"><span class="tri">▶</span> 播这一版</button>
    </div>
    <div class="note">盯住"密度"那一列：主乐永远是 <b>1.8 音头/秒</b>（十个旋律音摊在 8 拍里，三版都一样），
      副乐依次是 <b>1.4 / 1.4 / 0.7</b>——<b>没有一版让副乐忙过主乐</b>。三版各演示一件事：
      A 版主乐与副乐<b>同音色</b>，只能靠音区区分，所以最容易糊；B 版<b>只换音色不换密度</b>，
      唯一的变量就是乐器；C 版<b>换音区、并把中频让出来</b>。<b>主乐不动，副乐让位</b>——这就是配器的全部动作。</div>
  </div>

  <div class="card">
    <h3>③ 再往上一步：整张专辑就是一条能量曲线</h3>
    <p class="mini" style="margin-bottom:10px">一首歌好不好听是词曲的事，<b>一张专辑好不好听是排序的事</b>。
      八首歌、同样的内容，只换顺序，听感完全不同。下面是同一批歌的两种排法：
      点的高度是听感密度（音头/秒），点下面是调。</p>
    <div id="albumFig"></div>
    <div class="mini" id="albumWhy" style="margin:8px 0 10px"></div>
    <div class="grid3">
      <div class="card tight" style="margin:0">
        <div class="mini" style="color:var(--purple)">判据一 · 要有起伏</div>
        <div class="mini" style="margin-top:4px">一路往上＝听一半就累，一路平＝听不出哪首是主打。
          <b>两起两落最稳</b>：第一座小山定调性，第二座大山放最好的那首。</div>
      </div>
      <div class="card tight" style="margin:0">
        <div class="mini" style="color:var(--coral)">判据二 · 相邻别同调</div>
        <div class="mini" style="margin-top:4px">连着两首同一个调，第二首会被听成第一首的"重播"。
          <b>同调的隔开两首以上</b>，这是排序里最便宜也最有效的一刀。</div>
      </div>
      <div class="card tight" style="margin:0">
        <div class="mini" style="color:var(--teal)">判据三 · 收尾要落</div>
        <div class="mini" style="margin-top:4px">最后一句决定"听完记得什么"。<b>落到最低那一格</b>（慢、疏、暗），
          人才会有"完了"的感觉；用最高能量收尾，等于没有结尾。</div>
      </div>
    </div>
    <div class="note">专辑的另一半——<b>辙口怎么分布、题材怎么分配、标题怎么排</b>——属于文字，不看耳朵，
      在<a href="#c=lyric&amp;s=s-album">作词课第 14 节</a>。两页合起来才是一张完整的专辑：
      这一页管"听起来怎么起落"，那一页管"读起来怎么起落"。</div>
  </div>

  <div class="card">
    <h3>④ 最后一条线：第 8 首必须让第 1 首重新响一次</h3>
    <p class="mini" style="margin-bottom:10px">③ 管的是<b>横向</b>——首与首之间的能量曲线。叙事专辑还多一条<b>纵向</b>的线：
      听众要觉得"合上了"，靠的不是词里写一句"我又回到这里"，是<b>同一段音乐真的又响了一次</b>。
      手段只有三个把手，而这三个都不是文字能做到的。</p>
    <div id="motifFig"></div>
    <div class="row" id="motifChips" style="margin:12px 0"></div>
    <div id="motifInfo" class="mini" style="margin:0 0 10px"></div>
    <div class="row"><button class="btn pri" id="motifPlay"><span class="tri">▶</span> 听这一版</button></div>
    <table style="margin-top:12px"><thead><tr><th style="width:15%">把手</th><th style="width:27%">怎么动</th><th style="width:25%">听出来的意思</th><th>做错了会怎样</th></tr></thead>
      <tbody id="motifTable"></tbody></table>
    <div class="note">上面两条线<b>纵向完全重合</b>：四个音一个都没改（根 → 全音 → 小三度 → 五度），
      只把时值全部加倍、配器从一层加到四层。听完再问自己一句：
      <b>这一段如果换成文字说，还成立吗？</b>不成立——"回去了"从来不是一句话，是一个形状又出现了一次。
      这正是叙事专辑必须两页合写的原因：词决定讲什么，乐决定它<b>在第几分钟真的响起来</b>。</div>
  </div>

  <div class="card">
    <h3>⑤ 再往前一步：动机本身怎么生成</h3>
    <p class="mini" style="margin-bottom:10px">④ 讲的是<b>变形</b>——轮廓一个音都不改，只改时值与配器。
      但只会变形的人，写到第三首就没招了：同一个形状换四种速度，还是那一句。
      这一节讲另一半：<b>动机本身从哪儿来</b>。母动机是四个音——根、全音、小三度、五度，
      一步一级往上爬。下面五种手法，各从这个母动机派生出一个新的：</p>
    <div class="row" id="motifGenChips" style="margin-bottom:10px"></div>
    <div id="motifGenFig"></div>
    <div id="motifGenInfo" class="mini" style="margin:8px 0 10px"></div>
    <div class="row">
      <button class="btn" id="motifGenPlayBase"><span class="tri">▶</span> 先听母动机</button>
      <button class="btn pri" id="motifGenPlay"><span class="tri">▶</span> 再听生成结果</button>
    </div>
    <table style="margin-top:12px"><thead><tr>
      <th style="width:11%">手法</th><th style="width:29%">怎么动</th>
      <th style="width:28%">听出来是</th><th>做错了会怎样</th>
    </tr></thead>
    <tbody id="motifGenTable"></tbody></table>
    <div class="note"><b>先听母动机、再听生成结果</b>——这才是这一节的用法。
      图上两条线，浅色虚线是母动机、深色实线是生成结果：
      <b>节奏化</b>两条线在音高上完全重合（只有点错开了），
      <b>移位</b>整条平移，<b>逆行</b>左右翻转，<b>移调</b>平行上移，
      <b>增减音</b>多一个点。<b>改的是哪一样，图上一眼就看得出来</b>，不用背。
      顺序上也有讲究：<b>先用节奏化</b>（最安全）、<b>再用移位与移调</b>（换位置换高度），
      <b>逆行与增减音留到最后</b>——这两样最容易被听腻，用多了整首歌会显得刻意。</div>
  </div>
</section>

<!-- ==================== 15 · 转调与七和弦 ==================== -->
<section id="s-advance">
  <div class="sec-head"><span class="sec-num">15</span><h2>再往上一步：转调与七和弦</h2></div>
  <p class="lead">这两个是"从顺口到动人"最关键的两级台阶。转调负责<b>把情绪炸开</b>，七和弦负责<b>让色彩从三原色变成水彩</b>。</p>

  <div class="card">
    <h3>七和弦：在三和弦上再叠一个三度</h3>
    <p class="mini" style="margin:4px 0 12px">本来三个音，现在四个音。多出来的那个音决定了味道：梦幻、想回家、顺滑、还是悬着。
      方块按音高排列，最后一个就是新叠上去的那个。</p>
    <div class="row" id="sevChips" style="margin-bottom:10px"></div>
    <div id="sevStrip" style="display:flex;gap:8px;margin-bottom:10px"></div>
    <div class="row">
      <button class="btn pri" id="sevPlay"><span class="tri">▶</span> 弹响这个七和弦</button>
      <button class="btn sm" id="sevArp"><span class="tri">▶</span> 琶音</button>
    </div>
    <div class="note" id="sevInfo"></div>
  </div>

  <div class="card">
    <h3>转调：同一段旋律，换一套音阶</h3>
    <p class="mini" style="margin:4px 0 12px">旋律的音高关系一个都不改，只把整套音阶搬家。<b>副歌最后升高全音或半音</b>是华语流行最常用的"炸开"手法，
      听一次你就认出这个感觉。</p>
    <div class="row" id="modChips" style="margin-bottom:10px"></div>
    <div id="modLadder" style="margin:6px 0"></div>
    <div class="row">
      <button class="btn pri" id="modPlay"><span class="tri">▶</span> 播放这一句</button>
      <button class="btn sm" id="modBoth"><span class="tri">▶</span> 连起来听：C → D（副歌升全音）</button>
    </div>
    <div class="note" id="modInfo"></div>
  </div>
</section>

<!-- ==================== 16 · 速查表 ==================== -->
<section id="s-cheat">
  <div class="sec-head"><span class="sec-num">16</span><h2>全部速查</h2></div>
  <div class="grid2">
    <div class="card">
      <h3>术语速查</h3>
      <table><tbody id="termTable"></tbody></table>
    </div>
    <div class="card">
      <h3>顺口溜</h3>
      <ul class="plain" style="margin-top:6px">
        <li>大调亮，小调暗，差别只在第三间</li>
        <li>行板是走路，柔板是叹气，快板是小跑，急板是冲刺</li>
        <li>多利亚 = 小调抬六，暗里透光</li>
        <li>利底亚 = 大调升四，亮得上天</li>
        <li>混合利底亚 = 大调降七，痞且不服</li>
        <li>五声无半音，所以不咬人；借个偏音，才咬得住</li>
        <li>大和弦宣誓，小和弦诉说，减和弦卡住</li>
        <li>4/4 走路，3/4 荡秋千，6/8 划船</li>
        <li>低音区沉，中音区真，高音区仙</li>
        <li>想学会写歌，先学会"用音区说话"</li>
      </ul>
    </div>
  </div>
  <div class="card">
    <h3>写完一首歌的自查清单</h3>
    <table><thead><tr><th>检查项</th><th>达标感觉</th></tr></thead><tbody id="checkList"></tbody></table>
    <div class="note">按这张表过一遍，比再学十个新概念都管用。</div>
  </div>
</section>
