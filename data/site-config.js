/**
 * 網站核心設定檔（方便你日後直接修改個人資料、聯繫方式與服務項目）
 * 只需要修改繁體中文內容，網站內建的「繁／簡切換」會自動轉換成簡體中文。
 */
window.SITE_CONFIG = {
  brand: {
    siteTitle: "澳門雷諾曼｜梁榮恩原創設計典藏",
    deckTitle: "《澳門雷諾曼》",
    deckSubtitle: "MACAU LENORMAND · 三十八張中葡雙主角豪華版",
    authorName: "梁榮恩",
    authorEn: "William Leung",
    location: "澳門 · MACAU",
    edition: "2026 初版 · 57 × 89 mm · 傳統 Blue Owl 朝向",
    heroLead:
      "把傳統雷諾曼體系安放進澳門四百多年的街巷記憶裡。從新馬路郵政總局、福隆新街與鄭家大屋，到二龍喉黑熊 BoBo、松山纜車、路氹黑臉琵鷺，最後在大三巴頂端古銅十字架前收筆。",
    authorStory: [
      "做這副《澳門雷諾曼》的起心動念很簡單：我想把用了多年的傳統雷諾曼體系，安放進我最熟悉的澳門街巷裡。每一張牌，都是小城四百多年來真實呼吸過的片段。",
      "全套共三十八張，除了傳統三十六張，我額外繪製了一對葡籍／土生葡人版的 28 紳士與 29 女士。因為澳門的故事從來不只屬於單一血脈；開牌時你可以按問卜者氣質擇一配成三十六張，也方便在同性或跨文化伴侶牌陣中並用。",
      "牌面上我刻意不印四行詩與地名，讓你在桌面快讀時眼神不被字句打斷；想細品每一處澳門彩蛋，點開每一張牌的手記便好。"
    ]
  },

  // 聯繫方式
  contact: {
    wechatId: "astrologicalwilliam",
    lineId: "astrologicalwilliam",
    lineUrl: "https://line.me/ti/p/~astrologicalwilliam",
    email: "astrologicalwilliam@hotmail.com",
    socials: [
      { name: "小紅書", handle: "@梁榮恩的占星工房", url: "#" },
      { name: "Instagram", handle: "@liangrongenastrology", url: "https://www.instagram.com/liangrongenastrology/" },
      { name: "Threads", handle: "@william_leungwingen", url: "https://www.threads.net/@william_leungwingen" }
    ],
    inquiryNote: "不公開標價，所有平面設計、原創牌卡開發與合作專案皆依需求量身評估報價。歡迎直接透過微信、LINE 或寄信聯繫。"
  },

  // 服務項目（3B：展示項目與流程，不公開標價）
  services: [
    {
      suit: "hearts",
      tag: "牌卡與文創",
      title: "原創牌卡與出版視覺全案",
      desc: "從世界觀企劃、全套插畫視覺統籌、四花色系統設計、牌盒刀模到隨牌手記排版與商業印前完稿（含出血與工藝設定）。"
    },
    {
      suit: "diamonds",
      tag: "品牌平面設計",
      title: "品牌識別與在地文化視覺",
      desc: "揉合中西美學與復古印刷質感，打造具記憶點的品牌標誌、海報主視覺、活動文宣與包裝設計。"
    },
    {
      suit: "clubs",
      tag: "商業合作",
      title: "授權聯名與實體牌卡洽詢",
      desc: "歡迎文創選物店、展覽單位、出版商洽談《澳門雷諾曼》實體批發、聯名展覽或客製化禮盒合作。"
    },
    {
      suit: "spades",
      tag: "實戰諮詢",
      title: "雷諾曼與占星顧問預約",
      desc: "提供一對一深度牌陣解讀、星盤分析與雷諾曼實戰教學，協助你在關鍵轉折看清局勢。"
    }
  ],

  // 合作流程
  process: [
    { step: "01", title: "需求溝通", desc: "加微信或來信說明專案背景、預期用途與時程，安排初步交流。" },
    { step: "02", title: "方向與報價", desc: "梳理視覺定位、交付清單與階段排程，提供透明的客製化報價方案。" },
    { step: "03", title: "視覺創作與修訂", desc: "確立風格樣稿後展開完整製作，分階段對焦細節確保風格一致。" },
    { step: "04", title: "印前完稿交付", desc: "交付高解析印刷檔（CMYK／出血／刀模）或數位展示素材，順利落地。" }
  ],

  disclaimer:
    "文化致敬聲明：本網站與牌面所描繪之澳門歷史地標、傳統老店與城市集體記憶，純屬對本地文化之原創藝術致敬，與任何相關商號或機構均無商業聯名關係。"
};
