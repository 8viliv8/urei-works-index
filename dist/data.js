window.UREI_INDEX = {
  // 版表示に使う更新情報。内容を更新したらここを手で書き換える（閲覧日ではない）。
  meta: {
    updated: "2026-12-09"
  },
  // ジャンルタブ。works の genres にここの id を入れる（複数可）。空なら UNSORTED に入る。
  genres: [
    { id: "photo", label: "PHOTO", note: "写真編集" },
    { id: "music", label: "MUSIC", note: "楽器・録音・VSTプラグイン・DTMツール" },
    { id: "web", label: "WEB", note: "インタラクティブなWebアプリ・Webページ" },
    { id: "share", label: "SHARE", note: "ファイル共有" },
    { id: "save", label: "SAVE", note: "サイト保存" },
    { id: "type", label: "TYPE", note: "フォント・文字" }
  ],
  // tags: 自由なタグ。MUSIC では INSTRUMENT / RECORDING / PLUGIN / DTM TOOL を使う。
  // status: "live" | "development" | "seeking" | "archived"
  // no: 索引番号。一度付けたら変えない（フィルターや並び替えで振り直さない）。
  works: [
    {
      id: "noir-lens",
      no: 1,
      title: "NOIR / LENS",
      description: "写真を切り、重ね、空間へ展開するカメラ／3D実験。",
      status: "live",
      statusLabel: "LIVE",
      origin: "GITHUB PAGES",
      url: "https://8viliv8.github.io/Lens/noir-camera-v7/?v=75",
      genres: ["photo"],
      ink: "#254762"
    },
    {
      id: "letterpress",
      no: 2,
      title: "LETTERPRESS",
      description: "文字、紙、印圧、かすれを自分の手で組み直す活版印刷体験。",
      status: "live",
      statusLabel: "LIVE",
      origin: "CLAUDE ARTIFACT",
      url: "https://claude.ai/artifact/FBF1arhU1RAFNV9D5MqymL",
      genres: ["type", "web"],
      ink: "#27342f"
    },
    {
      id: "urei-share",
      no: 3,
      title: "ŪRĒI SHARE",
      description: "さまざまな人と、さまざまなものを共有するページ。友達とファイルをやり取りするための自作共有サイト。",
      status: "live",
      statusLabel: "LIVE",
      origin: "CLOUDFLARE WORKERS",
      url: "https://urei-share.urei.workers.dev/",
      genres: ["share"],
      ink: "#6d5369"
    },
    {
      id: "tech-radar",
      no: 4,
      title: "CREATIVE TECH RADAR",
      description: "過去の参照作品と現在の技術を結び、次のアプリに使うための制作索引。",
      status: "development",
      statusLabel: "IN DEVELOPMENT",
      origin: "THIS INDEX",
      url: "#references",
      genres: [],
      ink: "#a34533"
    },
    {
      id: "luxury-1912",
      no: 5,
      title: "LUXURY 1912",
      description: "",
      status: "live",
      statusLabel: "LIVE",
      origin: "GITHUB PAGES",
      url: "https://8viliv8.github.io/observation-console/luxury1912/",
      genres: ["music"],
      added: "2026-11-24",
      ink: "#c99a1e"
    },
    {
      id: "meigyoku",
      no: 6,
      title: "Gyokuren & Romaku",
      description: "Depth Pro 2 の深度で名玉レンズのボケを再現し、名膜フィルター・グレーディング・動画書き出しまで完結するスマホ用アプリ。",
      status: "live",
      statusLabel: "LIVE",
      origin: "GITHUB PAGES",
      url: "https://8viliv8.github.io/urei-works-index/meigyoku/",
      genres: ["photo"],
      added: "2026-12-03",
      ink: "#254762"
    },
    {
      id: "stone",
      no: 7,
      title: "STONE✝︎",
      description: "LETTERPRESS から派生した石版。大理石・黒曜石・墓石・琥珀・ガーネット・虹色の石に、打った文字を彫り込む。",
      status: "live",
      statusLabel: "LIVE",
      origin: "GITHUB PAGES",
      url: "https://8viliv8.github.io/urei-works-index/stone/",
      genres: ["type", "web"],
      added: "2026-12-09",
      ink: "#5d5f63"
    }
    // @@WORKS_END — 管理画面はこの行の直前に作品を追加する。この行は消さない。
  ],
  references: [
    {title:"LETTERPRESS EXPERIENCE",source:"CLAUDE ARTIFACT",note:"紙、インク、文字組み、浮遊操作パネル。母艦の視覚言語の起点。",tags:["PAPER","TYPE","INTERACTION"],url:"https://claude.ai/artifact/FBF1arhU1RAFNV9D5MqymL",color:"#27342f"},
    {title:"DEPTHIO",source:"APP STORE",note:"写真から深度を推定し、レイヤーと点群へ展開するiPhoneアプリ。",tags:["DEPTH","POINT CLOUD","ON-DEVICE"],url:"https://apps.apple.com/jp/app/depthio-%E6%B7%B1%E5%BA%A6%E3%83%9E%E3%83%83%E3%83%97/id6817095964",color:"#254762"},
    {title:"LAKE MAGGIORE",source:"SUPERSPLOT",note:"360動画から実在空間を再構成するGaussian Splattingの参照作品。",tags:["GAUSSIAN SPLATTING","SPACE"],url:"https://superspl.at/scene/cf199d86",color:"#2f5e4c"},
    {title:"BOLADÃO",source:"GITHUB",note:"実用アプリの静かなUIと、状態に反応するWebGL背景の共存。",tags:["GLSL","TAURI","REACTIVE UI"],url:"https://github.com/aekasota/BOLADAO",color:"#a34533"},
    {title:"DAWN",source:"DAWNAV",note:"音楽をコードとして扱い、制作工程と品質確認をつなぐ設計。",tags:["MUSIC","WORKFLOW","AGENTS"],url:"https://dawnav.com/",color:"#c99a1e"},
    {title:"ICONIC LLC",source:"WEB",note:"情報設計を壊さず、音と入口体験で世界観を立ち上げるサイト。",tags:["SOUND","ENTRY","NAVIGATION"],url:"https://iconicllc.jp/",color:"#6d5369"}
  ]
};
