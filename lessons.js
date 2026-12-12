// 練習プレーヤーのレッスンデータ。
// s と e は秒（開始と終了）。name はステップ名、desc は説明。
// 区切りがずれていたら、プレーヤーの「区切りを編集」で直せる。
const one = (sec, name, desc) => [{ s: 0, e: sec, name, desc }];
// 解説動画のチャプター（説明→カウントの順）から、ステップを作る
const fromChapters = (list, end) => list.map(([s, name], i) => ({
  s, e: i + 1 < list.length ? list[i + 1][0] : end, name,
  desc: /カウント/.test(name) ? "カウントに合わせて通す。ここをループして体に入れる" : /説明/.test(name) ? "動きの説明。0.5倍で見ながら形をまねる" : ""
}));

window.LESSONS = [
  // ── 基礎（上から順に） ──
  {
    id: "g0dYn2Grxbc",
    title: "基礎1 ダウン（キッズダンスチャンネル）",
    video: "g0dYn2Grxbc",
    note: "区切りは動画内の字幕から付けた目安です（前後2秒ほどずれることがあります）。",
    steps: [
      { s: 20, e: 31, name: "ダウン", desc: "拍に合わせて膝を曲げて沈む。字幕「大きくヒザを曲げよう」。かかとは床につけたまま。" },
      { s: 36, e: 53, name: "ステップタッチしながらダウン", desc: "横に一歩踏んで、反対の足を寄せる。踏むたびにダウンで沈む。" },
      { s: 58, e: 80, name: "3回ダウンしたらクラップ", desc: "その場でダウンを3回したら、手をたたく（クラップ）。これをくり返す。" }
    ]
  },
  { id: "UpYH_IcB2T0", title: "基礎2 アップ（キッズダンスチャンネル）", video: "UpYH_IcB2T0",
    note: "区切りはまだ付けていません。", steps: one(157, "アップ", "拍で伸び上がるリズム。ダウンの逆") },
  { id: "8LjLor3_HlQ", title: "基礎3 アイソレーション（ゆいトレ）", video: "8LjLor3_HlQ",
    note: "区切りはまだ付けていません。", steps: one(305, "アイソレーション", "首・胸・腰などを1か所ずつ動かす。K-POPの振付の土台") },
  { id: "k-4apQ2FsDA", title: "基礎4 アイソレ＆ウェーブ（じゅりっこダンス部）", video: "k-4apQ2FsDA",
    note: "区切りはまだ付けていません。", steps: one(427, "アイソレ＆ウェーブ", "アイソレーションをつなげて波のように動かす") },
  { id: "ElB9S6X93bs", title: "基礎5 ウェーブ攻略（じゅりっこダンス部）", video: "ElB9S6X93bs",
    note: "区切りはまだ付けていません。", steps: one(512, "ウェーブ", "体のウェーブを分解して練習する") },
  { id: "KtdoC1Ym62c", title: "基礎6 ボックスステップ（キッズダンスチャンネル）", video: "KtdoC1Ym62c",
    note: "区切りはまだ付けていません。", steps: one(201, "ボックスステップ", "四角を描くように足を運ぶ") },

  // ── BTS「血、汗、涙」 ──
  {
    id: "pfdSiv-M4Ko",
    title: "血、汗、涙 1 解説（まゆころちん。初心者向け）",
    video: "pfdSiv-M4Ko",
    note: "区切りは動画の目次（チャプター）どおりです。各パートは「説明」で形を覚え、「カウント」で通します。",
    steps: fromChapters([
      [0, "はじめに"],
      [38, "頭サビ・説明"], [345, "頭サビ・カウント"],
      [399, "間奏・説明"], [685, "間奏・カウント"],
      [722, "1番-1・説明"], [927, "1番-1・カウント"],
      [984, "1番-2・説明"], [1140, "1番-2・カウント"],
      [1177, "1番-3・説明"], [1504, "1番-3・カウント"],
      [1563, "1サビ前半・説明"], [1860, "1サビ前半・カウント"],
      [1897, "1サビ後半・説明"], [2231, "1サビ後半・カウント"],
      [2267, "2番・説明"], [2441, "2番・カウント"],
      [2502, "ラストパート・説明"], [2843, "ラストパート・カウント"],
      [2950, "はじめから通してつなげる"]
    ], 3254)
  },
  { id: "2YIYvz6HB9I", title: "血、汗、涙 2 練習用（まゆころちん。フル・スロー）", video: "2YIYvz6HB9I",
    note: "解説で覚えたパートを、カウントだけで通して練習する動画です。区切りはまだ付けていません。", steps: one(297, "フル・スロー", "通しとスローで練習") },
  { id: "v8z1TtlY1no", title: "血、汗、涙 3 公式ダンス練習（BANGTANTV）", video: "v8z1TtlY1no",
    note: "BTS公式のダンス練習動画です。最後はこれに合わせて踊ります。鏡モードで左右反転できます。区切りはまだ付けていません。", steps: one(217, "通し", "公式の振付を最初から最後まで") },

  // ── Lady Gaga「Applause」（振付：Richy Jackson、公式MVのダンス部分） ──
  {
    id: "KIBEsxCgE60",
    title: "Applause 1 解説（Andrea Wilson・英語）",
    video: "KIBEsxCgE60",
    premirrored: true,
    note: "公式MV（2:03〜）の振付を教える英語の解説です。この動画は最初から左右反転して撮られているので、鏡ボタンの効き方を自動で合わせています。区切りは YouTube の自動チャプターです。",
    steps: [
      { s: 0, e: 75.7, name: "導入", desc: "Introduction and overview" },
      { s: 75.7, e: 240.1, name: "出だしの振付", desc: "Opening dance choreography" },
      { s: 240.1, e: 434.7, name: "中盤の振付", desc: "Mid-section choreography" },
      { s: 434.7, e: 542.5, name: "上半身とポーズ", desc: "Upper body and pose sequence" },
      { s: 542.5, e: 749.3, name: "クラップとターン", desc: "Clapping and turning steps" },
      { s: 749.3, e: 959, name: "最後の振付", desc: "Final sequence and outro" },
      { s: 959, e: 1024, name: "通しで復習", desc: "Full routine recap" }
    ]
  },
  { id: "pco91kroVgQ", title: "Applause 2 公式MV（Lady Gaga）", video: "pco91kroVgQ",
    note: "公式のミュージックビデオです。振付は 2:03 ごろからのダンス部分です。",
    steps: [
      { s: 0, e: 123, name: "MVの前半", desc: "ダンス以外の場面が中心" },
      { s: 123, e: 215, name: "ダンス部分", desc: "公式の振付（Richy Jackson）。解説で覚えたらここに合わせる" }
    ] }
];
