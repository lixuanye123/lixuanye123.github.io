(function () {
  "use strict";

  var CFG = window.SUITE_CONFIG || {};
  var PAGE = window.SUITE_PAGE || {};
  var I18N = PAGE.i18n || { zh: {}, en: {} };
  var SHOTS = PAGE.shots || [];
  var CODE_SAMPLES = PAGE.codes || {};
  var PKG_TREES = PAGE.pkgTrees || {};
  var SHEETS = PAGE.sheets || {};

  var state = {
    lang: "zh",
    shotIdx: 0,
    codeTab: Object.keys(CODE_SAMPLES)[0] || "",
    pkgTab: Object.keys(PKG_TREES)[0] || "",
    sheetTab: Object.keys(SHEETS)[0] || "",
    contactContext: "general",
  };

  var attribution = {
    source: "direct",
    medium: "",
    campaign: "",
    referrer: "",
  };

  /* ==================== Helpers ==================== */
  function t(key) {
    var dict = I18N[state.lang] || I18N.zh || {};
    if (key in dict) return dict[key];
    if (I18N.zh && key in I18N.zh) return I18N.zh[key];
    return "";
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightCode(raw, langMode) {
    var escaped = escapeHtml(raw);
    if (langMode === "ps" || langMode === "cli") {
      var psRe = /(#[^\n]*)|("(?:[^"\\]|\\.)*")|\b(Plc2Gem\.Service\.exe|Plc2Gem\.Monitor\.exe|PlcBridge\.FreeTool\.exe|dotnet|powershell|git)\b|(--[a-z0-9-]+|-[A-Za-z][A-Za-z0-9]*)/g;
      return escaped.replace(psRe, function (m, cm, str, kw, flag) {
        if (cm) return '<span class="cm">' + cm + "</span>";
        if (str) return '<span class="str">' + str + "</span>";
        if (kw) return '<span class="kw">' + kw + "</span>";
        if (flag) return '<span class="ty">' + flag + "</span>";
        return m;
      });
    }
    var csRe = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|\b(using|var|new|await|async|public|private|sealed|class|struct|return|if|else|try|catch|true|false|null|int|string|bool|double|float|void|FUNCTION_BLOCK|VAR_INPUT|VAR_OUTPUT|BEGIN|END_FUNCTION_BLOCK|IF|THEN|END_IF)\b|\b(PlcBridgeEngine|PlcBridgeOptions|ModbusTcpPlcClient|SiemensS7Driver|BeckhoffAdsDriver|MitsubishiMcDriver|OmronFinsDriver|ExcelTagWorkbook|RecipeManager|MultiPlcCoordinator|SqliteOutboxStore|FourStepHandshakeChannel|AlarmBitmapTracker|HeartbeatWatchdog|IndustrialByteOrderCodec|ByteOrder|Plc2GemHost|GatewayConfigWorkbook|SecsEquipment|SecsGemOptions|Dictionary|TimeSpan|CancellationToken|Task)\b/g;
    return escaped.replace(csRe, function (m, cm, str, kw, ty) {
      if (cm) return '<span class="cm">' + cm + "</span>";
      if (str) return '<span class="str">' + str + "</span>";
      if (kw) return '<span class="kw">' + kw + "</span>";
      if (ty) return '<span class="ty">' + ty + "</span>";
      return m;
    });
  }

  function highlightTree(raw) {
    var escaped = escapeHtml(raw);
    var treeRe = /(#[^\n]*)|(\b[A-Za-z0-9_.-]+\.(?:cs|csproj|sln|ps1|bat|xlsx|csv|lic|exe|dll|txt|md|zip|sha256|scl|st)\b)|(\b[A-Za-z0-9_.-]+\/)/g;
    return escaped.replace(treeRe, function (m, cm, file, dir) {
      if (cm) return '<span class="cm">' + cm + "</span>";
      if (file) return '<span class="str">' + file + "</span>";
      if (dir) return '<span class="ty">' + dir + "</span>";
      return m;
    });
  }

  /* ==================== DOM Refs ==================== */
  var langBtn = document.getElementById("lang-btn");
  var demoStage = document.getElementById("demo-stage");
  var demoImg = document.getElementById("demo-img");
  var demoCapTitle = document.getElementById("demo-cap-title");
  var demoCapBadge = document.getElementById("demo-cap-badge");
  var demoCapDesc = document.getElementById("demo-cap-desc");
  var shotBtns = document.querySelectorAll("[data-shot]");

  var codeDisplay = document.getElementById("code-display");
  var codeTfm = document.getElementById("code-tfm");
  var codeBtns = document.querySelectorAll("[data-code]");
  var copyCodeBtn = document.getElementById("copy-code-btn");

  var pkgTree = document.getElementById("pkg-tree");
  var pkgBadge = document.getElementById("pkg-badge");
  var pkgVerifyCmd = document.getElementById("pkg-verify-cmd");
  var pkgBtns = document.querySelectorAll("[data-pkg]");

  var sheetBtns = document.querySelectorAll("[data-sheet]");
  var sheetDesc = document.getElementById("sheet-desc");
  var sheetBadge = document.getElementById("sheet-badge");
  var sheetHead = document.getElementById("sheet-head");
  var sheetBody = document.getElementById("sheet-body");

  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbTitle = document.getElementById("lb-title");
  var lbDesc = document.getElementById("lb-desc");
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");

  var contactModal = document.getElementById("contact-modal");
  var cmClose = document.getElementById("cm-close");
  var cmContext = document.getElementById("cm-context");
  var cmTplText = document.getElementById("cm-tpl-text");
  var cmCopyTpl = document.getElementById("cm-copy-tpl");
  var cmWechatVal = document.getElementById("cm-wechat-val");
  var cmWechatHint = document.getElementById("cm-wechat-hint");
  var cmCopyWechat = document.getElementById("cm-copy-wechat");
  var cmXianyuHint = document.getElementById("cm-xianyu-hint");
  var cmXianyuLink = document.getElementById("cm-xianyu-link");
  var cmXianyuBtnTxt = document.getElementById("cm-xianyu-btn-txt");
  var cmEmailVal = document.getElementById("cm-email-val");
  var cmEmailHint = document.getElementById("cm-email-hint");
  var cmCopyEmail = document.getElementById("cm-copy-email");
  var cmMailto = document.getElementById("cm-mailto");
  var cmOaRow = document.getElementById("cm-oa-row");
  var cmOaVal = document.getElementById("cm-oa-val");
  var cmCopyOa = document.getElementById("cm-copy-oa");

  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function copyText(text, onDone) {
    var done = function () {
      showToast(state.lang === "en" ? "Copied to clipboard" : "已复制到剪贴板");
      if (onDone) onDone();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    if (onDone) onDone();
  }

  /* ==================== Analytics & Attribution ==================== */
  function detectAttribution() {
    var key = "suite_attr";
    var stored = null;
    try {
      var raw = window.sessionStorage.getItem(key);
      if (raw) stored = JSON.parse(raw);
    } catch (_) {}

    var fromParam = "";
    var utmSource = "";
    var utmMedium = "";
    var utmCampaign = "";
    try {
      var p = new URLSearchParams(window.location.search);
      fromParam = (p.get("from") || "").trim();
      utmSource = (p.get("utm_source") || "").trim();
      utmMedium = (p.get("utm_medium") || "").trim();
      utmCampaign = (p.get("utm_campaign") || "").trim();
    } catch (_) {}

    var refHost = "";
    try {
      if (document.referrer) refHost = new URL(document.referrer).hostname;
    } catch (_) {}

    if (fromParam || utmSource) {
      attribution = {
        source: (fromParam || utmSource).toLowerCase(),
        medium: utmMedium || (fromParam ? "content" : ""),
        campaign: utmCampaign || "",
        referrer: refHost,
      };
    } else if (stored && stored.source) {
      attribution = stored;
    } else if (refHost && refHost !== window.location.hostname) {
      attribution = { source: refHost, medium: "referral", campaign: "", referrer: refHost };
    }

    try {
      window.sessionStorage.setItem(key, JSON.stringify(attribution));
    } catch (_) {}
  }

  function initAnalytics() {
    detectAttribution();
    var a = CFG.analytics || {};
    var prod = CFG.productKey || "suite";

    if (a.clarityProjectId && a.clarityProjectId.trim()) {
      var cid = a.clarityProjectId.trim();
      (function (c, l, a0, r, i, t0, y) {
        c[a0] = c[a0] || function () { (c[a0].q = c[a0].q || []).push(arguments); };
        t0 = l.createElement(r); t0.async = 1; t0.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t0, y);
      })(window, document, "clarity", "script", cid);
      try {
        window.clarity("set", "product", prod);
        window.clarity("set", "source", attribution.source);
        if (attribution.campaign) window.clarity("set", "campaign", attribution.campaign);
      } catch (_) {}
    }
  }

  function trackEvent(eventName, props) {
    var prod = CFG.productKey || "suite";
    var payload = Object.assign({ product: prod, source: attribution.source, lang: state.lang }, props || {});
    try {
      if (typeof window.clarity === "function") {
        window.clarity("event", prod + ":" + eventName + ":" + (payload.detail || payload.source));
      }
      if (window.location.search.indexOf("debug_track=1") !== -1 && window.console && console.info) {
        console.info("[Suite Track]", prod, eventName, payload);
      }
    } catch (_) {}
  }

  window.SUITE_TRACK = trackEvent;

  /* ==================== Contact & Config ==================== */
  function getActiveEmail() {
    if (state.lang === "en" && CFG.contactEmailEn && CFG.contactEmailEn.trim()) {
      return CFG.contactEmailEn.trim();
    }
    return (CFG.contactEmail && CFG.contactEmail.trim()) || "1224846840@qq.com";
  }

  function buildOrderTemplate(ctx) {
    if (typeof PAGE.orderTemplate === "function") {
      return PAGE.orderTemplate(ctx, state.lang, CFG, t);
    }
    var prodName = CFG.productName || "Industrial Suite";
    var ctxLabel = (ctx && ctx !== "general" && t("ctx." + ctx)) ? t("ctx." + ctx) : (state.lang === "en" ? "Evaluation / Purchase" : "选型咨询 / 采购");
    if (state.lang === "en") {
      return [
        "Product: " + prodName,
        "Selected Tier / Topic: " + ctxLabel,
        "Target PLC / Runtime: (e.g. Siemens S7 / Modbus / .NET 4.8)",
        "Licensee Name: (Personal or Company)",
        "Delivery Email: ",
        "Need Invoice / Remote Support: (Yes / No)",
      ].join("\n");
    }
    return [
      "咨询产品：" + prodName,
      "意向档位/服务：" + ctxLabel,
      "现场 PLC / 运行时：（如 西门子S7 / 三菱MC / Modbus / .NET 4.8）",
      "授权抬头：（个人姓名或公司全称）",
      "收货邮箱：",
      "是否需开具电子普票 / 远程联调：（是 / 否）",
    ].join("\n");
  }

  function refreshContactDynamic() {
    var wechat = (CFG.wechatId && CFG.wechatId.trim()) || "ouoKami_Sama";
    var slaText = state.lang === "en" ? (CFG.deliverySlaEn || "") : (CFG.deliverySlaCn || "");
    if (cmWechatVal) cmWechatVal.textContent = wechat;
    if (cmWechatHint) {
      var remark = state.lang === "en" ? (CFG.wechatRemarkEn || "") : (CFG.wechatRemarkCn || "");
      cmWechatHint.textContent = slaText ? (remark + " · " + slaText) : remark;
    }
    if (cmCopyWechat) cmCopyWechat.hidden = !wechat;

    var ctx = state.contactContext || "general";
    var xMap = CFG.xianyuLinks || {};
    var xUrl = (xMap[ctx] || xMap.default || "").trim();
    if (cmXianyuHint) {
      cmXianyuHint.textContent = xUrl
        ? (t("cm.xianyuReady") || (state.lang === "en" ? "Escrow checkout available on Xianyu." : "支持闲鱼担保拍单，验包无误后确认收货。"))
        : (t("cm.xianyuWait") || (state.lang === "en" ? "Direct WeChat / Email confirmation & fulfillment (Xianyu link optional upon request)." : "微信或邮件核对需求/抬头后直付发货，也可按需开闲鱼专属担保链接。"));
    }
    if (cmXianyuBtnTxt) {
      cmXianyuBtnTxt.textContent = t("cm.xianyuBtn") || (state.lang === "en" ? "Checkout on Xianyu" : "闲鱼担保拍单");
    }
    if (cmXianyuLink) {
      cmXianyuLink.hidden = !xUrl;
      if (xUrl) cmXianyuLink.setAttribute("href", xUrl);
    }

    var activeEmail = getActiveEmail();
    if (cmEmailVal) cmEmailVal.textContent = activeEmail;
    if (cmEmailHint) {
      cmEmailHint.textContent = state.lang === "en"
        ? (t("cm.emailHintEn") || "Delivery archive, licensing & technical specs")
        : (t("cm.emailHintZh") || "接收专属交付包、SHA-256 校验、开票信息与点表/Spec 评估");
    }
    if (cmMailto) {
      var tpl = buildOrderTemplate(ctx);
      var subj = encodeURIComponent((CFG.productName || "Suite") + " - " + (t("ctx." + ctx) || "Inquiry"));
      cmMailto.setAttribute("href", "mailto:" + activeEmail + "?subject=" + subj + "&body=" + encodeURIComponent(tpl));
    }

    var oaName = (CFG.wechatOfficialAccount && CFG.wechatOfficialAccount.trim()) || "半导体自动化笔记";
    if (cmOaRow) cmOaRow.hidden = !oaName;
    if (cmOaVal && oaName) cmOaVal.textContent = oaName;

    if (cmTplText) cmTplText.textContent = buildOrderTemplate(ctx);

    if (cmContext) {
      if (ctx && ctx !== "general" && t("ctx." + ctx)) {
        cmContext.hidden = false;
        cmContext.textContent = (state.lang === "en" ? "Selected: " : "当前意向：") + t("ctx." + ctx);
      } else {
        cmContext.hidden = true;
      }
    }
  }

  function applyConfigLinks() {
    var mirrors = CFG.downloadMirrors || {};
    var primaryDl = state.lang === "en"
      ? (mirrors.github || mirrors.quark || "")
      : (mirrors.quark || mirrors.github || "");

    document.querySelectorAll('[data-cfg="downloadLink"]').forEach(function (el) {
      if (primaryDl) {
        el.setAttribute("href", primaryDl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("data-open-contact-fallback");
      } else {
        el.setAttribute("href", "#contact");
        el.removeAttribute("target");
        el.setAttribute("data-open-contact-fallback", "trial");
      }
    });
    document.querySelectorAll('[data-cfg="repoLink"]').forEach(function (el) {
      if (CFG.githubRepoUrl) el.setAttribute("href", CFG.githubRepoUrl);
    });
  }

  /* ==================== Interactive Renderers ==================== */
  function renderShot(idx) {
    if (!SHOTS.length) return;
    state.shotIdx = (idx + SHOTS.length) % SHOTS.length;
    var s = SHOTS[state.shotIdx];
    var title = state.lang === "en" ? (s.enTitle || s.zhTitle) : s.zhTitle;
    var desc = state.lang === "en" ? (s.enDesc || s.zhDesc) : s.zhDesc;
    if (demoImg) {
      demoImg.src = s.src;
      demoImg.alt = title;
    }
    if (demoCapTitle) demoCapTitle.textContent = title;
    if (demoCapBadge) demoCapBadge.textContent = s.badge || "";
    if (demoCapDesc) demoCapDesc.textContent = desc;
    shotBtns.forEach(function (b, i) {
      var active = i === state.shotIdx;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    if (lightbox && !lightbox.hidden) {
      if (lbImg) { lbImg.src = s.src; lbImg.alt = title; }
      if (lbTitle) lbTitle.textContent = title + " (" + (state.shotIdx + 1) + "/" + SHOTS.length + ")";
      if (lbDesc) lbDesc.textContent = desc;
    }
  }

  function renderCode(tabKey) {
    if (!state.codeTab && !tabKey) return;
    if (tabKey && tabKey in CODE_SAMPLES) state.codeTab = tabKey;
    var sample = CODE_SAMPLES[state.codeTab];
    if (!sample) return;
    var raw = state.lang === "en" ? (sample.rawEn || sample.rawZh) : sample.rawZh;
    if (codeDisplay) codeDisplay.innerHTML = highlightCode(raw, sample.lang || "cs");
    if (codeTfm) codeTfm.textContent = sample.tfm || "";
    codeBtns.forEach(function (b) {
      var active = b.getAttribute("data-code") === state.codeTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function renderPkgTree(tabKey) {
    if (!state.pkgTab && !tabKey) return;
    if (tabKey && tabKey in PKG_TREES) state.pkgTab = tabKey;
    var item = PKG_TREES[state.pkgTab];
    if (!item) return;
    var raw = state.lang === "en" ? (item.en || item.zh) : item.zh;
    if (pkgTree) pkgTree.innerHTML = highlightTree(raw);
    if (pkgBadge) pkgBadge.textContent = item.badge || "";
    if (pkgVerifyCmd) pkgVerifyCmd.textContent = item.cmd || "";
    pkgBtns.forEach(function (b) {
      var active = b.getAttribute("data-pkg") === state.pkgTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function renderSheet(tabKey) {
    if (!state.sheetTab && !tabKey) return;
    if (tabKey && tabKey in SHEETS) state.sheetTab = tabKey;
    var sh = SHEETS[state.sheetTab];
    if (!sh) return;
    if (sheetDesc) sheetDesc.textContent = state.lang === "en" ? (sh.enDesc || sh.zhDesc) : sh.zhDesc;
    if (sheetBadge) sheetBadge.textContent = sh.badge || "";
    if (sheetHead) {
      sheetHead.innerHTML = "<tr>" + sh.cols.map(function (c) { return "<th>" + escapeHtml(c) + "</th>"; }).join("") + "</tr>";
    }
    if (sheetBody) {
      sheetBody.innerHTML = sh.rows.map(function (r) {
        return "<tr>" + r.map(function (cell) { return "<td>" + escapeHtml(cell) + "</td>"; }).join("") + "</tr>";
      }).join("");
    }
    sheetBtns.forEach(function (b) {
      var active = b.getAttribute("data-sheet") === state.sheetTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  /* ==================== Language Switcher ==================== */
  function setLanguage(lang, syncUrl) {
    state.lang = lang === "en" ? "en" : "zh";
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    var titleTxt = t("metaTitle");
    if (titleTxt) document.title = titleTxt;
    if (langBtn) langBtn.setAttribute("data-lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = key ? t(key) : "";
      if (val) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var val = key ? t(key) : "";
      if (val) el.innerHTML = val;
    });

    renderShot(state.shotIdx);
    renderCode(state.codeTab);
    renderPkgTree(state.pkgTab);
    renderSheet(state.sheetTab);
    applyConfigLinks();
    refreshContactDynamic();

    if (syncUrl) {
      try {
        var url = new URL(window.location.href);
        if (state.lang === "en") url.searchParams.set("lang", "en");
        else url.searchParams.delete("lang");
        window.history.replaceState({}, "", url.toString());
      } catch (_) {}
    }
  }

  /* ==================== Modals ==================== */
  function openLightbox() {
    if (!lightbox || !SHOTS.length) return;
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    renderShot(state.shotIdx);
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (!contactModal || contactModal.hidden) document.body.classList.remove("modal-open");
  }

  function openContact(ctx) {
    if (!contactModal) return;
    state.contactContext = ctx || "general";
    refreshContactDynamic();
    contactModal.hidden = false;
    document.body.classList.add("modal-open");
    if (cmClose) cmClose.focus();
  }

  function closeContact() {
    if (!contactModal) return;
    contactModal.hidden = true;
    if (!lightbox || lightbox.hidden) document.body.classList.remove("modal-open");
  }

  /* ==================== Event Bindings ==================== */
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var nextLang = state.lang === "zh" ? "en" : "zh";
      setLanguage(nextLang, true);
      trackEvent("lang_switch", { detail: nextLang });
    });
  }

  shotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderShot(Number(btn.getAttribute("data-shot")));
    });
  });

  if (demoStage) {
    demoStage.addEventListener("click", openLightbox);
    demoStage.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { renderShot(state.shotIdx - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { renderShot(state.shotIdx + 1); });
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  codeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderCode(btn.getAttribute("data-code"));
    });
  });

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", function () {
      var sample = CODE_SAMPLES[state.codeTab];
      if (!sample) return;
      var raw = state.lang === "en" ? (sample.rawEn || sample.rawZh) : sample.rawZh;
      copyText(raw, function () {
        trackEvent("code_copy", { detail: state.codeTab });
        copyCodeBtn.classList.add("copied");
        var lbl = copyCodeBtn.querySelector("span");
        var prev = lbl ? lbl.textContent : "";
        if (lbl) lbl.textContent = state.lang === "en" ? "Copied" : "已复制";
        setTimeout(function () {
          copyCodeBtn.classList.remove("copied");
          if (lbl) lbl.textContent = t("code.copy") || prev;
        }, 1600);
      });
    });
  }

  pkgBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderPkgTree(btn.getAttribute("data-pkg"));
    });
  });

  sheetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderSheet(btn.getAttribute("data-sheet"));
      trackEvent("sheet_inspect", { detail: btn.getAttribute("data-sheet") });
    });
  });

  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.querySelectorAll("[data-open-contact]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var ctx = btn.getAttribute("data-open-contact") || "general";
      openContact(ctx);
      trackEvent("contact_modal_open", { detail: ctx });
    });
  });

  document.addEventListener("click", function (e) {
    var fallbackBtn = e.target.closest("[data-open-contact-fallback]");
    if (fallbackBtn) {
      e.preventDefault();
      var ctx = fallbackBtn.getAttribute("data-open-contact-fallback") || "trial";
      openContact(ctx);
      trackEvent("download_contact_open", { detail: ctx });
    }
  });

  if (cmClose) cmClose.addEventListener("click", closeContact);
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  if (cmCopyWechat) {
    cmCopyWechat.addEventListener("click", function () {
      copyText((CFG.wechatId || "ouoKami_Sama").trim());
      trackEvent("wechat_copy", { detail: state.contactContext || "general" });
    });
  }

  if (cmCopyEmail) {
    cmCopyEmail.addEventListener("click", function () {
      copyText(getActiveEmail());
      trackEvent("email_copy", { detail: state.contactContext || "general" });
    });
  }

  if (cmCopyOa) {
    cmCopyOa.addEventListener("click", function () {
      copyText((CFG.wechatOfficialAccount || "半导体自动化笔记").trim());
      trackEvent("oa_copy", { detail: state.contactContext || "general" });
    });
  }

  if (cmCopyTpl) {
    cmCopyTpl.addEventListener("click", function () {
      var text = buildOrderTemplate(state.contactContext || "general");
      copyText(text, function () {
        trackEvent("order_template_copy", { detail: state.contactContext || "general" });
        cmCopyTpl.classList.add("copied");
        var lbl = cmCopyTpl.querySelector("span");
        var prev = lbl ? lbl.textContent : "";
        if (lbl) lbl.textContent = state.lang === "en" ? "Copied" : "已复制";
        setTimeout(function () {
          cmCopyTpl.classList.remove("copied");
          if (lbl) lbl.textContent = t("cm.copyTpl") || prev;
        }, 1600);
      });
    });
  }

  // Optional Scenario Recommender on /products/ Hub
  var scenarioBtns = document.querySelectorAll("[data-scenario]");
  var suiteCards = document.querySelectorAll("[data-product-id]");
  if (scenarioBtns.length && suiteCards.length) {
    scenarioBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-scenario");
        scenarioBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        suiteCards.forEach(function (card) {
          var pid = card.getAttribute("data-product-id");
          if (target === "all") {
            card.classList.remove("is-highlighted", "is-dimmed");
          } else if (pid === target) {
            card.classList.add("is-highlighted");
            card.classList.remove("is-dimmed");
          } else {
            card.classList.remove("is-highlighted");
            card.classList.add("is-dimmed");
          }
        });
        trackEvent("scenario_filter", { detail: target });
      });
    });
  }

  // Subtle scroll reveal
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (contactModal && !contactModal.hidden) closeContact();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") renderShot(state.shotIdx - 1);
      else if (e.key === "ArrowRight") renderShot(state.shotIdx + 1);
    }
  });

  /* ==================== Boot ==================== */
  initAnalytics();
  var initLang = "zh";
  try {
    var params = new URLSearchParams(window.location.search);
    if ((params.get("lang") || "").toLowerCase() === "en") initLang = "en";
  } catch (_) {}
  setLanguage(initLang, false);
  trackEvent("page_view", { detail: attribution.source });
})();
