(function () {
  "use strict";

  function getLang() {
    return (document.documentElement.lang || "zh-CN").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
  }

  /* ── 1. Cinema Visual Signal Flow & Unplug-Cable Interactive Demo ──── */
  var flowStage = document.getElementById("visual-flow-stage");
  var cutBtn = document.getElementById("vf-cut-btn");
  var statusPill = document.getElementById("vf-status-pill");
  var bufferNote = document.getElementById("vf-buffer-note");
  var fabNote = document.getElementById("vf-fab-note");

  var faultActive = false;
  var bufferedCount = 0;
  var tickTimer = null;
  var recoverTimer = null;
  var flashTimer = null;

  function setFlowNormal(justRecoveredCount) {
    faultActive = false;
    clearInterval(tickTimer);
    clearTimeout(recoverTimer);
    clearTimeout(flashTimer);
    var en = getLang() === "en";

    if (flowStage) {
      flowStage.setAttribute("data-state", justRecoveredCount ? "recovered" : "online");
    }
    if (cutBtn) {
      cutBtn.textContent = en ? "Simulate Shop-Floor Network Cut" : "试一下：模拟车间断网";
    }

    if (justRecoveredCount) {
      if (statusPill) {
        statusPill.textContent = en
          ? ("Network Restored · All " + justRecoveredCount + " Buffered Records Synced in Order")
          : ("网络已恢复 · 暂存的 " + justRecoveredCount + " 条生产记录已严格按序补齐");
      }
      if (bufferNote) {
        bufferNote.textContent = en
          ? ("Synced " + justRecoveredCount + "/" + justRecoveredCount + " records · 0 lost")
          : ("已完整补传 " + justRecoveredCount + "/" + justRecoveredCount + " 条 · 0 丢失");
      }
      if (fabNote) {
        fabNote.textContent = en ? "100% batch integrity verified" : "批次过账完整衔接 · 0 漏单";
      }
      flashTimer = setTimeout(function () {
        if (!faultActive) setFlowNormal(0);
      }, 3200);
      return;
    }

    if (statusPill) {
      statusPill.textContent = en
        ? "Live Connected · Sub-millisecond Latency · 0 Data Loss"
        : "实时在线运行 · 毫秒级响应 · 生产数据 0 丢失";
    }
    if (bufferNote) {
      bufferNote.textContent = en
        ? "Protocol translation · Disk spooling · Read-only lock"
        : "标准协议转换 · 断网本地存盘 · 物理只读保护";
    }
    if (fabNote) {
      fabNote.textContent = en
        ? "Compliant Fab & MES acceptance · Live lot sync"
        : "合规通过厂端验收 · 批次过账实时同步";
    }
  }

  function triggerCableUnplug() {
    if (faultActive) {
      setFlowNormal(bufferedCount);
      return;
    }
    faultActive = true;
    bufferedCount = 1;
    clearInterval(tickTimer);
    clearTimeout(recoverTimer);
    clearTimeout(flashTimer);
    var en = getLang() === "en";

    if (flowStage) flowStage.setAttribute("data-state", "fault");
    if (cutBtn) {
      cutBtn.textContent = en ? "Restore Network Connection" : "立即恢复车间网络";
    }

    function updateFaultText() {
      var isEn = getLang() === "en";
      if (statusPill) {
        statusPill.textContent = isEn
          ? "Network Interrupted · Equipment Continues Running Without Freeze"
          : "车间网络中断保护中 · 机台照常生产不卡死、不停机";
      }
      if (bufferNote) {
        bufferNote.textContent = isEn
          ? ("Persisted to local disk queue: " + bufferedCount + " records (0 lost)")
          : ("正在持久化暂存生产数据：第 " + bufferedCount + " 条（0 丢失）");
      }
      if (fabNote) {
        fabNote.textContent = isEn
          ? "Awaiting reconnect · Strict-FIFO replay ready"
          : "等待链路恢复 · 重连后自动按序补传";
      }
    }

    updateFaultText();
    tickTimer = setInterval(function () {
      if (!faultActive) return;
      bufferedCount++;
      updateFaultText();
    }, 950);

    recoverTimer = setTimeout(function () {
      if (faultActive) setFlowNormal(bufferedCount);
    }, 4100);
  }

  if (cutBtn) {
    cutBtn.addEventListener("click", triggerCableUnplug);
  }

  /* ── 2. Storefront Scenario Filter ─────────────────────────────────── */
  var catBtns = document.querySelectorAll("[data-cat-filter]");
  var scenarioCards = document.querySelectorAll(".scenario-card[data-cat]");

  catBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-cat-filter");
      catBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      scenarioCards.forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        var show = target === "all" || cats.indexOf(target) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ── 3. Compact Scenario Card Expand Toggle & Quote Tier Binding ───── */
  function syncExpandBtnText(btn, isOpen) {
    if (!btn) return;
    var en = getLang() === "en";
    btn.textContent = isOpen
      ? (en ? "Hide ▴" : "收起档位 ▴")
      : (en ? "Editions ▾" : "版本档位 ▾");
  }

  document.querySelectorAll(".scenario-card").forEach(function (card) {
    var prodKey = card.getAttribute("data-prod-key") || "secsgemkit";
    var edBtns = card.querySelectorAll(".ed-pill");
    var priceEl = card.querySelector(".sku-live-price");
    var quoteBtn = card.querySelector("[data-card-quote]");
    var expBtn = card.querySelector("[data-toggle-expand]");
    var expBox = card.querySelector(".sc-expand-box");

    if (expBtn && expBox) {
      expBtn.addEventListener("click", function () {
        var willOpen = expBox.hidden;
        expBox.hidden = !willOpen;
        expBtn.setAttribute("aria-expanded", String(willOpen));
        expBtn.classList.toggle("is-open", willOpen);
        syncExpandBtnText(expBtn, willOpen);
      });
    }

    function applyEdition(btn) {
      edBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      var price = Number(btn.getAttribute("data-price") || 0);
      var unitZh = btn.getAttribute("data-unit-zh") || "";
      var unitEn = btn.getAttribute("data-unit-en") || "";
      var skuId = btn.getAttribute("data-sku-id") || "";
      var en = getLang() === "en";

      if (priceEl) {
        var unit = en ? unitEn : unitZh;
        priceEl.innerHTML = (price === 0 ? "¥0" : "¥" + price.toLocaleString("en-US"))
          + (unit ? "<small>" + unit + "</small>" : "");
      }
      if (quoteBtn) {
        quoteBtn.setAttribute("data-open-quote", prodKey + ":" + skuId);
      }
    }

    edBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { applyEdition(btn); });
    });
    var initBtn = card.querySelector(".ed-pill.active") || edBtns[0];
    if (initBtn) applyEdition(initBtn);
  });

  /* ── 4. Progressive Technical Deep-Dive Drawer & 5-Tab Workbench ───── */
  var techDrawerToggle = document.getElementById("tech-drawer-toggle");
  var techDrawerBody = document.getElementById("tech-drawer-body");
  var techToggleIcon = document.getElementById("tech-toggle-sign");
  var techTabBtns = document.querySelectorAll("[data-tech-tab]");
  var techPanes = document.querySelectorAll("[data-tech-pane]");

  function updateDrawerBtnLabel(isOpen) {
    var lbl = document.getElementById("tech-toggle-lbl");
    var en = getLang() === "en";
    if (lbl) {
      lbl.textContent = isOpen
        ? (en ? "Hide Technical Specs" : "收起技术档案")
        : (en ? "Expand Technical Specs" : "展开技术档案");
    }
    if (techToggleIcon) {
      techToggleIcon.textContent = isOpen ? "−" : "+";
    }
  }

  if (techDrawerToggle && techDrawerBody) {
    techDrawerToggle.addEventListener("click", function () {
      var willOpen = techDrawerBody.hidden;
      techDrawerBody.hidden = !willOpen;
      techDrawerToggle.setAttribute("aria-expanded", String(willOpen));
      updateDrawerBtnLabel(willOpen);
    });
  }

  techTabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-tech-tab");
      techTabBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      techPanes.forEach(function (pane) {
        pane.hidden = pane.getAttribute("data-tech-pane") !== key;
      });
    });
  });

  document.querySelectorAll("[data-expand-tech]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (techDrawerBody && techDrawerBody.hidden && techDrawerToggle) {
        techDrawerToggle.click();
      }
    });
  });

  var langBtn = document.getElementById("lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setTimeout(function () {
        setFlowNormal(0);
        if (techDrawerBody) updateDrawerBtnLabel(!techDrawerBody.hidden);
        document.querySelectorAll(".scenario-card").forEach(function (card) {
          var act = card.querySelector(".ed-pill.active");
          if (act) act.click();
          var expBtn = card.querySelector("[data-toggle-expand]");
          var expBox = card.querySelector(".sc-expand-box");
          if (expBtn && expBox) syncExpandBtnText(expBtn, !expBox.hidden);
        });
      }, 20);
    });
  }

  setFlowNormal(0);
})();
