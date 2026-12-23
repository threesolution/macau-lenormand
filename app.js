(function () {
  "use strict";

  const CONFIG = window.SITE_CONFIG;
  const SUITS = window.LENORMAND_SUITS;
  const CARDS = window.LENORMAND_CARDS;
  const T2S = window.T2S_MAP || {};
  const PHRASE_MAP = window.T2S_PHRASES || [];

  // 預設語系：優先讀取記憶，其次依瀏覽器語系自動判斷（大陸訪客自動簡體）
  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("macau_lenormand_lang");
      if (saved === "tc" || saved === "sc") return saved;
    } catch (_) {}
    const navLang = (navigator.language || "").toLowerCase();
    if (navLang.includes("zh-cn") || navLang.includes("zh-sg") || navLang.includes("zh-hans")) {
      return "sc";
    }
    return "tc";
  }

  let currentLang = detectInitialLang();
  let currentSuit = "all";
  let searchQuery = "";
  let filteredCards = CARDS.slice();
  let activeModalIndex = -1;
  let currentDailyCard = null;
  let toastTimer = null;

  function toDisplay(text) {
    if (!text || currentLang === "tc") return text;
    let out = String(text);
    for (let i = 0; i < PHRASE_MAP.length; i++) {
      out = out.split(PHRASE_MAP[i][0]).join(PHRASE_MAP[i][1]);
    }
    let result = "";
    for (let i = 0; i < out.length; i++) {
      const ch = out[i];
      result += T2S[ch] || ch;
    }
    return result;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = toDisplay(msg);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (_) {
      showToast("請長按手動複製：" + text);
    }
  }

  // 快取靜態 [data-t] 原文，支援繁簡無損切換
  const staticNodes = [];
  function initStaticTextCache() {
    document.querySelectorAll("[data-t]").forEach((el) => {
      staticNodes.push({ el, tc: el.textContent });
    });
  }

  function applyStaticLang() {
    document.documentElement.lang = currentLang === "sc" ? "zh-Hans" : "zh-Hant";
    document.title = toDisplay(CONFIG.brand.siteTitle);

    staticNodes.forEach(({ el, tc }) => {
      if (tc) el.textContent = toDisplay(tc);
    });

    const searchInput = document.getElementById("cardSearch");
    searchInput.placeholder = toDisplay("搜尋牌名、關鍵詞或地標（如：大三巴、BoBo、龍華）");

    document.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === currentLang);
    });
  }

  function renderHeroAndConfig() {
    document.getElementById("heroTitle").textContent = toDisplay(CONFIG.brand.deckTitle);
    document.getElementById("heroSubtitle").textContent = toDisplay(CONFIG.brand.deckSubtitle);
    document.getElementById("heroLead").textContent = toDisplay(CONFIG.brand.heroLead);
    document.getElementById("heroMeta").textContent = toDisplay(
      `${CONFIG.brand.edition} ｜ 作者／${CONFIG.brand.authorName}`
    );

    // 作者故事
    const storyWrap = document.getElementById("authorStory");
    storyWrap.innerHTML = CONFIG.brand.authorStory
      .map((p) => `<p>${toDisplay(p)}</p>`)
      .join("");

    // 四花色卡片
    const suitsGrid = document.getElementById("suitsGrid");
    suitsGrid.innerHTML = Object.keys(SUITS)
      .map((key) => {
        const s = SUITS[key];
        return `
          <article class="suit-card ${key}">
            <h3>${s.symbol} ${toDisplay(s.name)}｜${toDisplay(s.frameName)}</h3>
            <p>${toDisplay(s.desc)}</p>
          </article>
        `;
      })
      .join("");

    // 服務項目
    const servicesGrid = document.getElementById("servicesGrid");
    servicesGrid.innerHTML = CONFIG.services
      .map(
        (srv) => `
          <article class="service-card ${srv.suit}">
            <span class="service-tag">${toDisplay(srv.tag)}</span>
            <h3>${toDisplay(srv.title)}</h3>
            <p>${toDisplay(srv.desc)}</p>
          </article>
        `
      )
      .join("");

    // 合作流程
    const processGrid = document.getElementById("processGrid");
    processGrid.innerHTML = CONFIG.process
      .map(
        (step) => `
          <div class="process-step">
            <span class="process-num">${step.step}</span>
            <h4>${toDisplay(step.title)}</h4>
            <p>${toDisplay(step.desc)}</p>
          </div>
        `
      )
      .join("");

    // 聯繫資訊
    document.getElementById("inquiryNote").textContent = toDisplay(CONFIG.contact.inquiryNote);
    document.getElementById("wechatIdText").textContent = CONFIG.contact.wechatId;
    document.getElementById("lineIdText").textContent = CONFIG.contact.lineId;
    document.getElementById("lineAddLink").href = CONFIG.contact.lineUrl;
    document.getElementById("emailText").textContent = CONFIG.contact.email;
    document.getElementById("mailtoLink").href = `mailto:${CONFIG.contact.email}`;
    document.getElementById("footerDisclaimer").textContent = toDisplay(CONFIG.disclaimer);

    const socialsRow = document.getElementById("socialsRow");
    socialsRow.innerHTML = CONFIG.contact.socials
      .map(
        (s) =>
          `<a class="social-pill" href="${s.url}" ${s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            <strong>${toDisplay(s.name)}</strong>
            <span>${toDisplay(s.handle)}</span>
          </a>`
      )
      .join("");
  }

  function filterCards() {
    const q = searchQuery.trim().toLowerCase();
    filteredCards = CARDS.filter((card) => {
      if (currentSuit !== "all" && card.suit !== currentSuit) return false;
      if (!q) return true;
      const hayTc = `${card.code} ${card.name} ${card.en} ${card.keywords.join(" ")} ${card.reading} ${card.macau}`.toLowerCase();
      const haySc = toDisplay(hayTc).toLowerCase();
      return hayTc.includes(q) || haySc.includes(q);
    });
  }

  function renderGallery() {
    filterCards();
    const grid = document.getElementById("cardsGrid");
    const empty = document.getElementById("emptyState");

    if (filteredCards.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = filteredCards
      .map((card, idx) => {
        const kwPreview = card.keywords.slice(0, 3).map(toDisplay).join(" · ");
        return `
          <button type="button" class="card-tile ${card.suit}" data-idx="${idx}">
            <div class="card-thumb-wrap">
              <img
                src="assets/images/thumbs/${card.code}.webp"
                alt="${card.code} ${toDisplay(card.name)}"
                loading="lazy"
                decoding="async"
                width="340"
                height="531"
              />
            </div>
            <div class="card-tile-head">
              <span class="card-tile-title">${card.code} ${toDisplay(card.name)}</span>
              <span class="card-tile-inset ${card.suit}">${card.inset}</span>
            </div>
            <span class="card-tile-kw">${kwPreview}</span>
          </button>
        `;
      })
      .join("");
  }

  // 每日一牌抽卡
  function renderDailyDetail() {
    if (!currentDailyCard) return;
    const card = currentDailyCard;
    const suit = SUITS[card.suit];

    document.getElementById("dailyPlaceholder").hidden = true;
    document.getElementById("dailyDetail").hidden = false;

    const badge = document.getElementById("dailySuitBadge");
    badge.className = `suit-badge ${card.suit}`;
    badge.textContent = `${suit.symbol} ${toDisplay(suit.name)} · ${toDisplay(suit.frameName)}`;

    const inset = document.getElementById("dailyInset");
    inset.className = `card-inset ${card.suit}`;
    inset.textContent = card.inset;

    document.getElementById("dailyCardTitle").textContent = `${card.code} ${toDisplay(card.name)} ${card.en}`;
    document.getElementById("dailyKeywords").innerHTML = card.keywords
      .map((k) => `<span class="keyword-chip">${toDisplay(k)}</span>`)
      .join("");
    document.getElementById("dailyReading").textContent = toDisplay(card.reading);
    document.getElementById("dailyMacau").textContent = toDisplay(card.macau);
  }

  function drawDailyCard() {
    const flipEl = document.getElementById("dailyFlipCard");
    const imgEl = document.getElementById("dailyCardImg");

    // 避開連續抽到同一張
    let nextCard = CARDS[Math.floor(Math.random() * CARDS.length)];
    if (currentDailyCard && CARDS.length > 1) {
      while (nextCard.code === currentDailyCard.code) {
        nextCard = CARDS[Math.floor(Math.random() * CARDS.length)];
      }
    }

    const wasFlipped = flipEl.classList.contains("is-flipped");
    if (wasFlipped) {
      flipEl.classList.remove("is-flipped");
      setTimeout(() => {
        currentDailyCard = nextCard;
        imgEl.src = `assets/images/cards/${nextCard.code}.webp`;
        imgEl.alt = `${nextCard.code} ${toDisplay(nextCard.name)}`;
        renderDailyDetail();
        flipEl.classList.add("is-flipped");
      }, 360);
    } else {
      currentDailyCard = nextCard;
      imgEl.src = `assets/images/cards/${nextCard.code}.webp`;
      imgEl.alt = `${nextCard.code} ${toDisplay(nextCard.name)}`;
      renderDailyDetail();
      flipEl.classList.add("is-flipped");
    }
  }

  // 牌張燈箱 Modal
  function openCardModalByCode(code) {
    let idx = filteredCards.findIndex((c) => c.code === code);
    if (idx === -1) {
      currentSuit = "all";
      searchQuery = "";
      document.getElementById("cardSearch").value = "";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.suit === "all");
      });
      renderGallery();
      idx = filteredCards.findIndex((c) => c.code === code);
    }
    openCardModal(idx);
  }

  function openCardModal(idx) {
    if (idx < 0 || idx >= filteredCards.length) return;
    activeModalIndex = idx;
    renderCardModal();
    document.getElementById("cardModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderCardModal() {
    if (activeModalIndex < 0 || activeModalIndex >= filteredCards.length) return;
    const card = filteredCards[activeModalIndex];
    const suit = SUITS[card.suit];

    const img = document.getElementById("modalCardImg");
    img.src = `assets/images/cards/${card.code}.webp`;
    img.alt = `${card.code} ${toDisplay(card.name)}`;

    const badge = document.getElementById("modalSuitBadge");
    badge.className = `suit-badge ${card.suit}`;
    badge.textContent = `${suit.symbol} ${toDisplay(suit.name)} · ${toDisplay(suit.frameName)}`;

    const inset = document.getElementById("modalCardInset");
    inset.className = `card-inset ${card.suit}`;
    inset.textContent = card.inset;

    document.getElementById("modalCardTitle").textContent = `${card.code} ${toDisplay(card.name)}`;
    document.getElementById("modalCardEn").textContent = card.en;
    document.getElementById("modalKeywords").innerHTML = card.keywords
      .map((k) => `<span class="keyword-chip">${toDisplay(k)}</span>`)
      .join("");
    document.getElementById("modalReading").textContent = toDisplay(card.reading);
    document.getElementById("modalMacau").textContent = toDisplay(card.macau);
    document.getElementById("modalCounter").textContent = `${activeModalIndex + 1} / ${filteredCards.length}`;
  }

  function closeCardModal() {
    document.getElementById("cardModal").hidden = true;
    document.body.style.overflow = "";
    activeModalIndex = -1;
  }

  function stepModal(delta) {
    if (activeModalIndex === -1 || filteredCards.length === 0) return;
    activeModalIndex = (activeModalIndex + delta + filteredCards.length) % filteredCards.length;
    renderCardModal();
  }

  function renderAll() {
    applyStaticLang();
    renderHeroAndConfig();
    renderGallery();
    if (currentDailyCard) renderDailyDetail();
    if (activeModalIndex !== -1) renderCardModal();
  }

  function bindEvents() {
    // 繁簡切換
    document.getElementById("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "tc" ? "sc" : "tc";
      try {
        localStorage.setItem("macau_lenormand_lang", currentLang);
      } catch (_) {}
      renderAll();
      showToast(currentLang === "sc" ? "已切换为简体中文" : "已切換為繁體中文");
    });

    // 手機選單
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    menuToggle.addEventListener("click", () => {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      menuToggle.setAttribute("aria-expanded", String(willOpen));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // 每日一牌
    document.getElementById("dailyFlipCard").addEventListener("click", drawDailyCard);
    document.getElementById("drawBtn").addEventListener("click", drawDailyCard);
    document.getElementById("redrawBtn").addEventListener("click", drawDailyCard);
    document.getElementById("dailyOpenModalBtn").addEventListener("click", () => {
      if (currentDailyCard) openCardModalByCode(currentDailyCard.code);
    });

    // 四花色篩選
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentSuit = btn.dataset.suit;
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery();
      });
    });

    // 搜尋
    document.getElementById("cardSearch").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderGallery();
    });

    // 點擊牌卡開啟燈箱
    document.getElementById("cardsGrid").addEventListener("click", (e) => {
      const tile = e.target.closest(".card-tile");
      if (!tile) return;
      openCardModal(Number(tile.dataset.idx));
    });

    // 燈箱控制
    document.getElementById("closeCardModal").addEventListener("click", closeCardModal);
    document.getElementById("prevCardBtn").addEventListener("click", () => stepModal(-1));
    document.getElementById("nextCardBtn").addEventListener("click", () => stepModal(1));
    document.getElementById("cardModal").addEventListener("click", (e) => {
      if (e.target.id === "cardModal") closeCardModal();
    });

    // 觸控左右滑動換牌
    let touchStartX = 0;
    const modalEl = document.getElementById("cardModal");
    modalEl.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    modalEl.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 55) stepModal(dx > 0 ? -1 : 1);
    }, { passive: true });

    // 鍵盤導覽
    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("cardModal").hidden) {
        if (e.key === "Escape") closeCardModal();
        if (e.key === "ArrowLeft") stepModal(-1);
        if (e.key === "ArrowRight") stepModal(1);
      }
    });

    // 聯繫按鈕
    document.getElementById("copyWechatBtn").addEventListener("click", () => {
      copyText(CONFIG.contact.wechatId, "已複製微信號！打開微信貼上搜尋即可");
    });
    document.getElementById("copyLineBtn").addEventListener("click", () => {
      copyText(CONFIG.contact.lineId, "已複製 LINE ID！打開 LINE 加入好友即可");
    });
    document.getElementById("copyEmailBtn").addEventListener("click", () => {
      copyText(CONFIG.contact.email, "已複製電子信箱");
    });
  }

  initStaticTextCache();
  renderAll();
  bindEvents();
})();
