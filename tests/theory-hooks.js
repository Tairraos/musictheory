window.__MT__ = {
  get state(){ return state; },
  get live(){ return LIVE; },
  /* AudioContext 是否还没建。懒建设计的守卫：
     它必须等到用户第一次播放/点键才建——页面加载期就建，
     一是违背设计，二是浏览器通常也会拦掉加载期的自动播放。 */
  get acIsNull(){ return AC === null; },
  triad, chordLabel, noteName, midiOct, f, spellUp, M_OF,
  stopAll, seq, sceneEvents, sceneRate, texSpan, toneEvents,
  SCENES, DIMS, TEX, TONES, NOISES,
  /* 第 09 节 ④ 的织体总览表：15 行，每行覆盖 TEX 的一种织体。
     A9 断言要拿它跟 TEX 对账——必须恰好 15 行、一种不多一种不少。 */
  TEX_PICK,
  /* 第 10 节的歌词数据：D3 要拿它验证"倒字必须是把顺字翻过来"，
     这类守恒关系靠肉眼看不出来，只能靠断言 */
  RHYMES, TONE_SHAPE, LYRIC_LINES, LYRIC_STRESS, LYRIC_BREATH, ALBUM_RHYMES,
  /* 第 11 节 ⑨：人声舒适音区。L7 断言要拿它对账——
     五个分区必须连续无缝不留缝、换声点必须落在中音区那一档里。 */
  VOICE_RANGE, voiceRangeEvents,
  /* 第 10 节的曲式与第 11 节的计时法：G 组要验证 12 小节、AAB、重音位置这些守恒关系 */
  BLUES_FORM, FORM_TABLE, LANG_TIMING, CANTON, bluesEvents,
  /* 第 10 节 ②：G8 靠 offs 反推音长——两个版本的音高与条数必须完全一致，
     只有"第二下落哪儿"不同，所以变的是位置不是别的东西 */
  SHUFFLE, shuffleEvents,
  /* 第 09 节律动与第 14 节配器：G5/G6 要验证"表格里的密度不是手写的"、"
     主乐只有一条旋律、三层不能抢同一格"这几件事 */
  GROOVE, GROOVE_PICK, ENSEMBLE, ALBUM_CURVE, MOTIF, MOTIF_HANDLES,
  /* 第 14 节 ⑤：五种动机生成法 + 母动机。G9 断言拿它对账
     （节奏化不改音高、移位整体平移、逆行是倒序、移调是等音程平移、增减音只差一个音）。 */
  MOTIF_GEN, motifGenEvents,
  grooveEvents, grooveRate, ensembleEvents, motifEvents,
  /* ALL_MODES：合法调式 id 全集。必须导出——M_OF 查不到 id 时会**静默回落大调**，
     于是「小调演示」实际发大调还不报错。这份清单让测试能当场抓住非法 id。 */
  ALL_MODES, MODES,
  /* 速查两表：A8 要守"标题里写的条数 === 实际条数"——这一路已经错过三次 */
  TERMS, CHECKLIST
};
