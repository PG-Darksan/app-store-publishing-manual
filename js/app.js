/* ==========================================================================
   アプリストア公開・審査突破の完全マニュアル — Interactive Application Logic
   ========================================================================== */
(function () {
  "use strict";

  const ALL_STORES = [
    ...(window.STORE_MANUAL_APPS || []),
    ...(window.STORE_MANUAL_EXTS || [])
  ];

  const CHECKLIST_STORAGE_KEY = "store-manual.checklist.v1";
  const THEME_STORAGE_KEY = "store-manual.theme.v1";

  let activeStoreId = ALL_STORES[0] ? ALL_STORES[0].id : "google-play";
  let activeStageIdx = 0;
  let activeSpotId = "1";
  let matrixFilter = "all";
  let rejectionFilter = "all";
  let rejectionQuery = "";
  let checklistFilter = "all";
  let checkedState = loadChecklistState();

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = "コピー済 ✓";
      btn.classList.add("is-copied");
      window.setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("is-copied");
      }, 1600);
    }
    showToast("クリップボードにコピーしました");
  }

  function loadChecklistState() {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveChecklistState() {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedState));
    } catch (_) {}
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    const saved = (() => {
      try {
        return window.localStorage.getItem(THEME_STORAGE_KEY);
      } catch (_) {
        return null;
      }
    })();

    const apply = (theme) => {
      document.documentElement.setAttribute("data-theme", theme);
      if (btn) {
        btn.setAttribute("aria-label", theme === "dark" ? "ライトモードに切替" : "ダークモードに切替");
        btn.textContent = theme === "dark" ? "☀" : "☾";
      }
    };

    apply(saved === "dark" ? "dark" : "light");

    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {}
      });
    }
  }

  /* ---------- Mobile Nav ---------- */
  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 1. Comparison Matrix ---------- */
  function renderMatrix() {
    const tbody = document.getElementById("matrix-tbody");
    if (!tbody) return;

    const rows = (window.STORE_MATRIX || []).filter((item) => {
      if (matrixFilter === "all") return true;
      return item.category === matrixFilter;
    });

    tbody.innerHTML = rows
      .map(
        (item) => `
      <tr>
        <td>
          <div class="matrix-store-cell">
            <span class="matrix-store-name">
              <span class="store-dot" style="background:${item.dot}"></span>
              ${escapeHtml(item.name)}
            </span>
            <span class="matrix-store-cat">${escapeHtml(item.platform)}</span>
            <button type="button" class="matrix-jump-link" data-jump-store="${item.id}">
              手順・最新画面を見る →
            </button>
          </div>
        </td>
        <td>
          ${
            item.feeFree
              ? `<span class="fee-free">${escapeHtml(item.fee)}</span>`
              : `<span class="fee-paid">${escapeHtml(item.fee)}</span>`
          }
        </td>
        <td>${escapeHtml(item.reviewTime)}</td>
        <td><span class="mono" style="font-size:0.78rem;">${escapeHtml(item.packageFmt)}</span></td>
        <td>${escapeHtml(item.minReq)}</td>
        <td>${escapeHtml(item.commission)}</td>
        <td>${escapeHtml(item.special)}</td>
      </tr>
    `
      )
      .join("");

    tbody.querySelectorAll("[data-jump-store]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectStore(btn.getAttribute("data-jump-store"), true);
      });
    });
  }

  function initMatrixFilters() {
    document.querySelectorAll("[data-matrix-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        matrixFilter = btn.getAttribute("data-matrix-filter");
        document.querySelectorAll("[data-matrix-filter]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderMatrix();
      });
    });
  }

  /* ---------- 2. Store Guide Workspace (Tabs + Stages + Latest UI Mockup) ---------- */
  function renderStoreTabs() {
    const wrap = document.getElementById("store-tabs");
    if (!wrap) return;

    wrap.innerHTML = ALL_STORES.map((s) => {
      const isActive = s.id === activeStoreId;
      return `
        <button
          type="button"
          class="store-tab ${isActive ? "is-active" : ""}"
          data-store-tab="${s.id}"
          aria-selected="${isActive}"
          role="tab"
        >
          <span class="store-tab-top">
            <span class="store-dot" style="background:${s.dotColor}"></span>
            <span class="store-tab-type">${s.category === "app" ? "APP STORE" : "EXTENSION"}</span>
          </span>
          <span class="store-tab-title">${escapeHtml(s.shortName)}</span>
          <span class="store-tab-fee">${escapeHtml(s.feeBadge)}</span>
        </button>
      `;
    }).join("");

    wrap.querySelectorAll("[data-store-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectStore(btn.getAttribute("data-store-tab"), false);
      });
    });
  }

  function selectStore(storeId, shouldScroll) {
    const found = ALL_STORES.find((s) => s.id === storeId);
    if (!found) return;
    activeStoreId = found.id;
    activeStageIdx = 0;
    activeSpotId = "1";
    renderStoreTabs();
    renderStorePanel();
    if (shouldScroll) {
      const sec = document.getElementById("store-guides");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderStorePanel() {
    const panel = document.getElementById("store-panel");
    const store = ALL_STORES.find((s) => s.id === activeStoreId);
    if (!panel || !store) return;

    const stage = store.stages[activeStageIdx] || store.stages[0];
    const spots = (stage.screen && stage.screen.spots) || [];
    if (!spots.find((sp) => sp.id === activeSpotId) && spots[0]) {
      activeSpotId = spots[0].id;
    }

    const activeSpot = spots.find((sp) => sp.id === activeSpotId) || spots[0];

    panel.innerHTML = `
      <div class="store-panel-head">
        <div class="store-panel-title-wrap">
          <div class="store-panel-badges">
            <span class="update-tag ${store.tagClass}">${store.category === "app" ? "アプリストア" : "ブラウザ拡張ストア"}</span>
            ${store.badges.map((b) => `<span class="spec-badge">${escapeHtml(b)}</span>`).join("")}
          </div>
          <h3 class="store-panel-title">${escapeHtml(store.name)}</h3>
          <p class="store-panel-summary">${escapeHtml(store.summary)}</p>
        </div>
        <div class="store-quick-facts">
          ${store.quickFacts
            .map(
              (f) => `
            <div class="quick-fact">
              <span class="quick-fact-label">${escapeHtml(f.label)}</span>
              <span class="quick-fact-val">${escapeHtml(f.value)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="stage-nav" role="tablist" aria-label="${escapeHtml(store.shortName)} ステップ選択">
        ${store.stages
          .map(
            (st, idx) => `
          <button
            type="button"
            class="stage-btn ${idx === activeStageIdx ? "is-active" : ""}"
            data-stage-idx="${idx}"
            role="tab"
            aria-selected="${idx === activeStageIdx}"
          >
            <span class="stage-num">${idx + 1}</span>
            <span>${escapeHtml(st.label)}</span>
          </button>
        `
          )
          .join("")}
      </div>

      <div class="stage-body">
        <div class="stage-split">
          <div>
            <h4 class="stage-heading">${escapeHtml(stage.heading)}</h4>
            <p class="stage-intro">${escapeHtml(stage.intro)}</p>

            <ol class="step-list">
              ${stage.steps
                .map(
                  (step, i) => `
                <li class="step-item">
                  <span class="step-badge">${i + 1}</span>
                  <div>
                    <p class="step-title">${escapeHtml(step.title)}</p>
                    <p class="step-desc">${escapeHtml(step.desc)}</p>
                  </div>
                </li>
              `
                )
                .join("")}
            </ol>

            ${
              stage.callout
                ? `
              <div class="callout-box callout-${stage.callout.type}">
                <span class="callout-title">${escapeHtml(stage.callout.title)}</span>
                <div>${escapeHtml(stage.callout.body)}</div>
              </div>
            `
                : ""
            }

            ${
              stage.code
                ? `
              <div class="code-card">
                <div class="code-card-head">
                  <span>${escapeHtml(stage.code.title)}</span>
                  <button type="button" class="copy-btn" data-copy-stage-code>コピー</button>
                </div>
                <pre><code>${escapeHtml(stage.code.content)}</code></pre>
              </div>
            `
                : ""
            }
          </div>

          <div class="screen-frame-wrap">
            <div class="screen-window" id="active-screen-window">
              <div class="screen-chrome">
                <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <div class="chrome-url" title="${escapeHtml(stage.screen.url)}">${escapeHtml(stage.screen.url)}</div>
                <button type="button" class="chrome-zoom-btn" id="screen-zoom-btn">拡大表示 ⤢</button>
              </div>
              <div id="active-screen-content">
                ${stage.screen.html}
              </div>
            </div>

            <div class="spot-inspector" aria-live="polite">
              <div class="spot-tabs">
                ${spots
                  .map(
                    (sp) => `
                  <button
                    type="button"
                    class="spot-tab-btn ${sp.id === activeSpotId ? "is-active" : ""}"
                    data-select-spot="${sp.id}"
                  >
                    <span>ポイント ${sp.id}</span>
                  </button>
                `
                  )
                  .join("")}
              </div>
              <p class="spot-detail-title" id="spot-detail-title">
                ${activeSpot ? `①②③`.charAt(Number(activeSpot.id) - 1) || `(${activeSpot.id})` : ""}
                ${activeSpot ? escapeHtml(activeSpot.title) : ""}
              </p>
              <p class="spot-detail-body" id="spot-detail-body">
                ${activeSpot ? escapeHtml(activeSpot.body) : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    `;

    // Stage switching
    panel.querySelectorAll("[data-stage-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStageIdx = Number(btn.getAttribute("data-stage-idx")) || 0;
        activeSpotId = "1";
        renderStorePanel();
      });
    });

    // Copy stage code
    const copyBtn = panel.querySelector("[data-copy-stage-code]");
    if (copyBtn && stage.code) {
      copyBtn.addEventListener("click", () => copyText(stage.code.content, copyBtn));
    }

    // Hotspot synchronization inside mockup & inspector
    const syncSpots = (spotId) => {
      activeSpotId = spotId;
      const spot = spots.find((sp) => sp.id === spotId);
      panel.querySelectorAll(".ui-block[data-spot]").forEach((blk) => {
        blk.classList.toggle("is-focused", blk.getAttribute("data-spot") === spotId);
      });
      panel.querySelectorAll("[data-select-spot]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-select-spot") === spotId);
      });
      if (spot) {
        const numChar = ["①", "②", "③", "④"][Number(spot.id) - 1] || `(${spot.id})`;
        const tEl = document.getElementById("spot-detail-title");
        const bEl = document.getElementById("spot-detail-body");
        if (tEl) tEl.textContent = `${numChar} ${spot.title}`;
        if (bEl) bEl.textContent = spot.body;
      }
    };

    panel.querySelectorAll(".ui-block[data-spot]").forEach((blk) => {
      blk.addEventListener("click", () => syncSpots(blk.getAttribute("data-spot")));
    });

    panel.querySelectorAll("[data-select-spot]").forEach((btn) => {
      btn.addEventListener("click", () => syncSpots(btn.getAttribute("data-select-spot")));
    });

    syncSpots(activeSpotId);

    // Lightbox modal zoom
    const zoomBtn = document.getElementById("screen-zoom-btn");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => openScreenModal(stage.screen, store.name));
    }
  }

  /* ---------- Screen Lightbox Modal ---------- */
  function openScreenModal(screen, storeName) {
    const backdrop = document.getElementById("screen-modal");
    const titleEl = document.getElementById("modal-screen-title");
    const subEl = document.getElementById("modal-screen-sub");
    const bodyEl = document.getElementById("modal-screen-body");
    if (!backdrop || !bodyEl) return;

    if (titleEl) titleEl.textContent = screen.title;
    if (subEl) subEl.textContent = `${storeName} · ${screen.url}`;

    const spotsHtml = (screen.spots || [])
      .map(
        (sp) => `
      <div class="step-item" style="margin-top:8px;">
        <span class="step-badge">${escapeHtml(sp.id)}</span>
        <div>
          <p class="step-title">${escapeHtml(sp.title)}</p>
          <p class="step-desc">${escapeHtml(sp.body)}</p>
        </div>
      </div>
    `
      )
      .join("");

    bodyEl.innerHTML = `
      <div class="screen-window" style="margin-bottom:16px;">
        <div class="screen-chrome">
          <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="chrome-url">${escapeHtml(screen.url)}</div>
        </div>
        ${screen.html}
      </div>
      <div>${spotsHtml}</div>
    `;

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function initModal() {
    const backdrop = document.getElementById("screen-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!backdrop) return;

    const close = () => {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    };

    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) close();
    });
  }

  /* ---------- 3. Google Play Closed Test 14-Day Simulator ---------- */
  function initClosedTestSimulator() {
    const dateInput = document.getElementById("sim-start-date");
    const testersInput = document.getElementById("sim-testers");
    const dropoutInput = document.getElementById("sim-dropout");
    if (!dateInput || !testersInput || !dropoutInput) return;

    // Default to today
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    dateInput.value = `${yyyy}-${mm}-${dd}`;

    const formatJpDate = (d) =>
      `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;

    const recalc = () => {
      const startVal = dateInput.value ? new Date(dateInput.value + "T00:00:00") : new Date();
      const testers = Math.max(0, parseInt(testersInput.value, 10) || 0);
      const dropout = Math.max(0, parseInt(dropoutInput.value, 10) || 0);
      const effective = Math.max(0, testers - dropout);

      const applyDate = new Date(startVal.getTime() + 14 * 24 * 60 * 60 * 1000);
      const releaseEstDate = new Date(startVal.getTime() + 19 * 24 * 60 * 60 * 1000);

      const elApply = document.getElementById("sim-apply-date");
      const elRelease = document.getElementById("sim-release-date");
      const elEffective = document.getElementById("sim-effective-count");
      const elVerdict = document.getElementById("sim-verdict");

      if (elApply) elApply.textContent = formatJpDate(applyDate);
      if (elRelease) elRelease.textContent = `${formatJpDate(releaseEstDate)} 頃`;
      if (elEffective) elEffective.textContent = `${effective} 名（基準12名）`;

      if (elVerdict) {
        elVerdict.classList.remove("is-ok", "is-warn", "is-danger");
        if (effective >= 15) {
          elVerdict.classList.add("is-ok");
          elVerdict.textContent = `安全圏（余裕 +${effective - 12}名）：途中離脱が出ても12名を下回りにくい理想的な人数です。期間中の7日目あたりで1回アップデートを挟んでおくと、${formatJpDate(applyDate)}の本番アクセス申請が一発通過しやすくなります。`;
        } else if (effective >= 12) {
          elVerdict.classList.add("is-warn");
          elVerdict.textContent = `ギリギリ合格ライン（余裕 +${effective - 12}名）：1〜2名がアンインストールまたはオプトアウトすると14日連続カウントが途切れるリスクがあります。可能ならあと${16 - effective}名ほど追加募集して16名以上にしておくと安心です。`;
        } else {
          elVerdict.classList.add("is-danger");
          elVerdict.textContent = `人数不足（あと ${12 - effective}名 必要）：オプトイン済みテスターが12名未満のため14日カウントが進行しません。Googleグループ連携と参加URL（play.google.com/apps/testing/...）を使って最低16名以上の確保を目指しましょう。`;
        }
      }
    };

    [dateInput, testersInput, dropoutInput].forEach((el) => {
      el.addEventListener("input", recalc);
      el.addEventListener("change", recalc);
    });
    recalc();
  }

  /* ---------- 4. Rejection Encyclopedia ---------- */
  function renderRejections() {
    const grid = document.getElementById("rejection-grid");
    const countEl = document.getElementById("rejection-count");
    if (!grid) return;

    const q = rejectionQuery.trim().toLowerCase();
    const list = (window.REJECTION_CASES || []).filter((item) => {
      if (rejectionFilter !== "all" && item.store !== rejectionFilter) return false;
      if (!q) return true;
      const hay = `${item.storeLabel} ${item.code} ${item.title} ${item.cause} ${item.fix} ${item.appeal}`.toLowerCase();
      return hay.includes(q);
    });

    if (countEl) {
      countEl.textContent = `表示中：${list.length} / ${(window.REJECTION_CASES || []).length} 事例`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="rejection-card" style="grid-column:1 / -1; text-align:center; padding:32px;">
          <p style="margin:0;color:var(--ink-muted);font-weight:700;">条件に一致するリジェクト事例が見つかりませんでした。検索キーワードを短くしてお試しください。</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map(
        (item) => `
      <article class="rejection-card">
        <div class="rejection-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-tag ${item.tagClass}">${escapeHtml(item.storeLabel)}</span>
            <span class="rejection-code">${escapeHtml(item.code)}</span>
          </div>
          <span class="severity-badge ${item.severity === "high" ? "sev-high" : "sev-med"}">
            ${item.severity === "high" ? "頻発・即却下" : "要注意"}
          </span>
        </div>

        <h3 class="rejection-title">${escapeHtml(item.title)}</h3>

        <div class="rejection-cause">
          <span class="rejection-label">NGパターン・主な原因</span>
          ${escapeHtml(item.cause)}
        </div>

        <div class="rejection-fix">
          <span class="rejection-label">通過するための具体的対策</span>
          ${escapeHtml(item.fix)}
        </div>

        <div class="appeal-box">
          <div class="appeal-head">
            <span class="appeal-label">審査返信 / 審査メモ テンプレート（英語）</span>
            <button type="button" class="copy-btn" data-copy-appeal="${item.id}">テンプレをコピー</button>
          </div>
          <p class="appeal-text">${escapeHtml(item.appeal)}</p>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-copy-appeal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-copy-appeal");
        const found = (window.REJECTION_CASES || []).find((x) => x.id === id);
        if (found) copyText(found.appeal, btn);
      });
    });
  }

  function initRejections() {
    document.querySelectorAll("[data-rej-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rejectionFilter = btn.getAttribute("data-rej-filter");
        document.querySelectorAll("[data-rej-filter]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderRejections();
      });
    });

    const searchInput = document.getElementById("rejection-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        rejectionQuery = searchInput.value;
        renderRejections();
      });
    }

    renderRejections();
  }

  /* ---------- 5. Pre-Submission Interactive Checklist ---------- */
  const STORE_LABELS_SHORT = {
    common: "全ストア共通",
    "google-play": "Google Play",
    "app-store": "App Store",
    "microsoft-store": "Microsoft Store",
    "chrome-store": "Chrome 拡張",
    "edge-addons": "Edge 拡張",
    "firefox-amo": "Firefox AMO"
  };

  function renderChecklist() {
    const grid = document.getElementById("checklist-grid");
    const fill = document.getElementById("checklist-progress-fill");
    const statusText = document.getElementById("checklist-progress-text");
    if (!grid) return;

    const items = (window.CHECKLIST_ITEMS || []).filter((item) => {
      if (checklistFilter === "all") return true;
      return item.store === "common" || item.store === checklistFilter;
    });

    const doneCount = items.filter((item) => Boolean(checkedState[item.id])).length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

    if (fill) fill.style.width = `${pct}%`;
    if (statusText) {
      statusText.textContent =
        pct === 100
          ? `完了 ${doneCount} / ${items.length}（100% — 提出準備OK!）`
          : `完了 ${doneCount} / ${items.length}（${pct}%）`;
    }

    grid.innerHTML = items
      .map((item) => {
        const checked = Boolean(checkedState[item.id]);
        return `
        <label class="check-row ${checked ? "is-checked" : ""}">
          <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
          <span>
            <span class="check-text">${escapeHtml(item.label)}</span>
            <span class="check-store-meta">${escapeHtml(STORE_LABELS_SHORT[item.store] || item.store)}</span>
          </span>
        </label>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-check-id]").forEach((input) => {
      input.addEventListener("change", () => {
        const id = input.getAttribute("data-check-id");
        checkedState[id] = input.checked;
        saveChecklistState();
        renderChecklist();
      });
    });
  }

  function initChecklist() {
    document.querySelectorAll("[data-chk-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        checklistFilter = btn.getAttribute("data-chk-filter");
        document.querySelectorAll("[data-chk-filter]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderChecklist();
      });
    });

    const resetBtn = document.getElementById("checklist-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checkedState = {};
        saveChecklistState();
        renderChecklist();
        showToast("チェックリストをリセットしました");
      });
    }

    renderChecklist();
  }

  /* ---------- Hero Jump Buttons & Static Copy Buttons ---------- */
  function initHeroJumps() {
    document.querySelectorAll("[data-hero-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectStore(btn.getAttribute("data-hero-jump"), true);
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-copy-target");
        const el = document.getElementById(targetId);
        if (el) copyText(el.textContent, btn);
      });
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    initMatrixFilters();
    renderMatrix();
    renderStoreTabs();
    renderStorePanel();
    initModal();
    initClosedTestSimulator();
    initRejections();
    initChecklist();
    initHeroJumps();

    if (window.StoreManualCounter && typeof window.StoreManualCounter.init === "function") {
      window.StoreManualCounter.init();
    }
  });
})();
