(function () {
  "use strict";

  var CFG = window.SUITE_CONFIG || {};

  function getLang() {
    return (document.documentElement.lang || "zh-CN").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
  }

  /* ── 1. Hero Interactive Showcase Switcher ─────────────────────────── */
  var HERO_ITEMS = {
    secsgemkit: {
      img: "../secsgemkit/assets/demo-fat28-spec.png",
      url: "../secsgemkit/",
      titleZh: "SecsGemKit 2.0",
      titleEn: "SecsGemKit 2.0",
      priceZh: "¥0 试用 · ¥249 起",
      priceEn: "Free Trial · From ¥249",
      descZh: "设备端零第三方 SECS/GEM + Full GEM300 协议栈源码，含 28 步自动预检与 8 表 Excel。",
      descEn: "Zero-dependency C# SECS/GEM + Full GEM300 source stack with 28-step Pre-FAT & 8-sheet Excel.",
      sku: { id: "secsgemkit-pro", prod: "SecsGemKit 2.0", edZh: "专业源码版 (Native)", edEn: "Pro Source (Native)", price: 999, xianyuKey: "secsgemkit" },
    },
    plc2gem: {
      img: "../plc2gem/assets/hero-16x9.jpg",
      url: "../plc2gem/",
      titleZh: "Plc2Gem v1.0",
      titleEn: "Plc2Gem v1.0",
      priceZh: "¥0 体验 · ¥3,800 起",
      priceEn: "Free Eval · From ¥3,800",
      descZh: "老旧 PLC 免改一行代码外挂 SECS/GEM 软网关，Mode A 物理 0 写锁 + 7 页 Excel 映射。",
      descEn: "Zero-PLC-code retrofit SECS/GEM soft gateway with Mode A 0-byte write lock & 7-sheet Excel.",
      sku: { id: "plc2gem-single", prod: "Plc2Gem v1.0", edZh: "单机台离线授权版", edEn: "Single-Machine License", price: 3800, xianyuKey: "" },
    },
    plcbridgepro: {
      img: "../plcbridgepro/assets/arch-blueprint.jpg",
      url: "../plcbridgepro/",
      titleZh: "PlcBridgePro v2.0",
      titleEn: "PlcBridgePro v2.0",
      priceZh: "¥399 起 · 企业源码",
      priceEn: "From ¥399 · Enterprise",
      descZh: "西门子 S7 / 倍福 ADS / 三菱 MC / 欧姆龙 FINS / Modbus 五大原生驱动与抗断网 MES 底座。",
      descEn: "5 native zero-GPL PLC drivers (S7/ADS/MC/FINS/Modbus) with SQLite WAL FIFO & recipe rollback.",
      sku: { id: "plcbridgepro-std", prod: "PlcBridgePro v2.0", edZh: "单机运行授权版", edEn: "Single-Machine Runtime", price: 1800, xianyuKey: "" },
    },
    plcbridgekit: {
      img: "../plcbridgekit/assets/tool-tab1-sim.png",
      url: "../plcbridgekit/",
      titleZh: "PlcBridgeKit v1.0",
      titleEn: "PlcBridgeKit v1.0",
      priceZh: "¥0 永久免费",
      priceEn: "¥0 Free Forever",
      descZh: "41.75 MB 免装绿色 Modbus 故障注入仿真与 ABCD/CDAB 四字节序 5 秒解码工具。",
      descEn: "41.75 MB portable Modbus fault-injection simulator & 4-byte-order parallel codec utility.",
      sku: { id: "plcbridgekit-free", prod: "PlcBridgeKit v1.0", edZh: "免费绿色免装包 (41.75MB)", edEn: "Free Portable Utility (41.75MB)", price: 0, xianyuKey: "" },
    },
  };

  var activeHeroKey = "secsgemkit";
  var hpTabs = document.querySelectorAll("[data-hp-tab]");
  var hpImg = document.getElementById("hp-img");
  var hpLink = document.getElementById("hp-link");
  var hpTitle = document.getElementById("hp-title");
  var hpPrice = document.getElementById("hp-price");
  var hpDesc = document.getElementById("hp-desc");
  var hpDetail = document.getElementById("hp-detail");
  var hpAdd = document.getElementById("hp-add");

  function renderHeroPreview(key) {
    if (!HERO_ITEMS[key]) return;
    activeHeroKey = key;
    var item = HERO_ITEMS[key];
    var en = getLang() === "en";
    if (hpImg) { hpImg.src = item.img; hpImg.alt = en ? item.titleEn : item.titleZh; }
    if (hpLink) hpLink.setAttribute("href", item.url);
    if (hpDetail) hpDetail.setAttribute("href", item.url);
    if (hpTitle) hpTitle.textContent = en ? item.titleEn : item.titleZh;
    if (hpPrice) hpPrice.textContent = en ? item.priceEn : item.priceZh;
    if (hpDesc) hpDesc.textContent = en ? item.descEn : item.descZh;
    hpTabs.forEach(function (b) {
      var on = b.getAttribute("data-hp-tab") === key;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }

  hpTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderHeroPreview(btn.getAttribute("data-hp-tab"));
    });
  });

  if (hpAdd) {
    hpAdd.addEventListener("click", function () {
      var item = HERO_ITEMS[activeHeroKey];
      if (item && item.sku) addToCart(item.sku, true);
    });
  }

  /* ── 2. Storefront Category Filter ─────────────────────────────────── */
  var catBtns = document.querySelectorAll("[data-cat-filter]");
  var skuCards = document.querySelectorAll(".sku-card[data-cat]");

  catBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-cat-filter");
      catBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      skuCards.forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        var show = target === "all" || cats.indexOf(target) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
      if (typeof window.SUITE_TRACK === "function") {
        window.SUITE_TRACK("catalog_filter", { detail: target });
      }
    });
  });

  /* ── 3. On-Card Edition Price Picker ───────────────────────────────── */
  document.querySelectorAll(".sku-card").forEach(function (card) {
    var edBtns = card.querySelectorAll(".ed-pill");
    var priceEl = card.querySelector(".sku-live-price");
    var addBtn = card.querySelector("[data-add-selected]");

    function applyEdition(btn) {
      edBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      var price = Number(btn.getAttribute("data-price") || 0);
      var unitZh = btn.getAttribute("data-unit-zh") || "";
      var unitEn = btn.getAttribute("data-unit-en") || "";
      var en = getLang() === "en";
      if (priceEl) {
        var unit = en ? unitEn : unitZh;
        priceEl.innerHTML = (price === 0 ? "¥0" : "¥" + price.toLocaleString("en-US"))
          + (unit ? "<small>" + unit + "</small>" : "");
      }
      if (addBtn) {
        addBtn.setAttribute("data-sku-id", btn.getAttribute("data-sku-id") || "");
        addBtn.setAttribute("data-sku-prod", card.getAttribute("data-prod-name") || "");
        addBtn.setAttribute("data-sku-ed-zh", btn.getAttribute("data-ed-zh") || btn.textContent.trim());
        addBtn.setAttribute("data-sku-ed-en", btn.getAttribute("data-ed-en") || btn.textContent.trim());
        addBtn.setAttribute("data-sku-price", String(price));
        addBtn.setAttribute("data-sku-xianyu", btn.getAttribute("data-xianyu") || "");
      }
    }

    edBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { applyEdition(btn); });
    });
    var initBtn = card.querySelector(".ed-pill.active") || edBtns[0];
    if (initBtn) applyEdition(initBtn);
  });

  /* ── 4. Real Interactive Procurement & Quote Cart Drawer ───────────── */
  var cart = [];
  var drawer = document.getElementById("cart-drawer");
  var cartBadge = document.getElementById("cart-badge");
  var cartListEl = document.getElementById("cart-list");
  var cartEmptyEl = document.getElementById("cart-empty");
  var cartTotalEl = document.getElementById("cart-total");
  var cartOrderPre = document.getElementById("cart-order-pre");
  var cartOrderWrap = document.getElementById("cart-order-wrap");
  var cartCopyBtn = document.getElementById("cart-copy-btn");
  var cartWechatBtn = document.getElementById("cart-wechat-btn");
  var cartXianyuBtn = document.getElementById("cart-xianyu-btn");
  var cartMailBtn = document.getElementById("cart-mail-btn");
  var toastEl = document.getElementById("toast");

  function showMiniToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showMiniToast._t);
    showMiniToast._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  function copyStr(str, okMsg) {
    var done = function () { showMiniToast(okMsg || (getLang() === "en" ? "Copied to clipboard" : "已复制到剪贴板")); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(done, function () { fallback(str, done); });
    } else {
      fallback(str, done);
    }
  }

  function fallback(str, done) {
    var ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    done();
  }

  function formatOrderSheet() {
    var en = getLang() === "en";
    var total = cart.reduce(function (s, x) { return s + (Number(x.price) || 0); }, 0);
    var lines = [];
    if (en) {
      lines.push("=== EqpKit Procurement / Evaluation Sheet ===");
      cart.forEach(function (it, idx) {
        lines.push((idx + 1) + ". " + it.prod + " — " + (it.edEn || it.edZh) + " (" + (it.price === 0 ? "Free" : "¥" + it.price.toLocaleString("en-US")) + ")");
      });
      lines.push("Estimated Total: ¥" + total.toLocaleString("en-US"));
      lines.push("Target PLC / Runtime: (e.g. Siemens S7 / .NET 4.8)");
      lines.push("Licensee Name: (Personal or Company)");
      lines.push("Delivery Email: ");
      lines.push("Need VAT E-Invoice: (Yes / No)");
    } else {
      lines.push("【EqpKit 工业软件采购 / 试用清单】");
      cart.forEach(function (it, idx) {
        lines.push((idx + 1) + ". " + it.prod + " · " + it.edZh + "（" + (it.price === 0 ? "¥0 免费" : "¥" + it.price.toLocaleString("en-US")) + "）");
      });
      lines.push("预估合计：¥" + total.toLocaleString("en-US"));
      lines.push("目标 PLC / 运行时：（如 西门子 S7 / Modbus / .NET 4.8）");
      lines.push("授权抬头：（个人姓名或公司全称）");
      lines.push("收货邮箱：");
      lines.push("是否需要电子普票 / 闲鱼担保：（是 / 否）");
    }
    return lines.join("\n");
  }

  function renderCart() {
    var en = getLang() === "en";
    if (cartBadge) {
      cartBadge.textContent = String(cart.length);
      cartBadge.setAttribute("data-count", String(cart.length));
    }
    var total = cart.reduce(function (s, x) { return s + (Number(x.price) || 0); }, 0);
    if (cartTotalEl) {
      cartTotalEl.textContent = "¥" + total.toLocaleString("en-US");
    }
    if (cartEmptyEl) cartEmptyEl.hidden = cart.length > 0;
    if (cartOrderWrap) cartOrderWrap.hidden = cart.length === 0;

    if (cartListEl) {
      cartListEl.innerHTML = cart.map(function (it, idx) {
        var priceTxt = it.price === 0 ? (en ? "Free" : "¥0 免费") : "¥" + Number(it.price).toLocaleString("en-US");
        var edTxt = en ? (it.edEn || it.edZh) : it.edZh;
        return '<div class="cart-item">'
          + '<div class="cart-item-info"><strong>' + it.prod + '</strong><span>' + edTxt + '</span></div>'
          + '<div class="cart-item-right">'
          + '<span class="cart-item-price">' + priceTxt + '</span>'
          + '<button type="button" class="cart-rm" data-cart-rm="' + idx + '" aria-label="Remove">×</button>'
          + '</div></div>';
      }).join("");

      cartListEl.querySelectorAll("[data-cart-rm]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-cart-rm"));
          cart.splice(i, 1);
          renderCart();
        });
      });
    }

    var sheet = cart.length ? formatOrderSheet() : "";
    if (cartOrderPre) cartOrderPre.textContent = sheet;

    // Match direct Xianyu escrow URL if single or matched item exists
    var xLinks = CFG.xianyuLinks || {};
    var matchedUrl = "";
    for (var i = cart.length - 1; i >= 0; i--) {
      if (cart[i].xianyuKey && xLinks[cart[i].xianyuKey]) {
        matchedUrl = xLinks[cart[i].xianyuKey];
        break;
      }
    }
    if (cartXianyuBtn) {
      cartXianyuBtn.hidden = !matchedUrl;
      if (matchedUrl) cartXianyuBtn.setAttribute("href", matchedUrl);
    }

    if (cartMailBtn) {
      var email = en ? (CFG.contactEmailEn || "lixuanye777@gmail.com") : (CFG.contactEmail || "1224846840@qq.com");
      var subj = encodeURIComponent(en ? "EqpKit Software Order / Quote Inquiry" : "EqpKit 工业软件采购/试用清单");
      cartMailBtn.setAttribute("href", "mailto:" + email + "?subject=" + subj + "&body=" + encodeURIComponent(sheet || ""));
    }
  }

  function openDrawer() {
    if (!drawer) return;
    renderCart();
    drawer.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
    var cm = document.getElementById("contact-modal");
    if (!cm || cm.hidden) document.body.classList.remove("modal-open");
  }

  function addToCart(sku, openNow) {
    var exists = cart.findIndex(function (x) { return x.id === sku.id; });
    if (exists === -1) {
      cart.push(sku);
    }
    renderCart();
    if (typeof window.SUITE_TRACK === "function") {
      window.SUITE_TRACK("cart_add", { detail: sku.id });
    }
    if (openNow) {
      openDrawer();
    } else {
      showMiniToast(getLang() === "en" ? "Added to Quote List" : "已加入采购清单");
    }
  }

  document.querySelectorAll("[data-add-selected]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      addToCart({
        id: btn.getAttribute("data-sku-id") || ("sku-" + Date.now()),
        prod: btn.getAttribute("data-sku-prod") || "EqpKit",
        edZh: btn.getAttribute("data-sku-ed-zh") || "",
        edEn: btn.getAttribute("data-sku-ed-en") || "",
        price: Number(btn.getAttribute("data-sku-price") || 0),
        xianyuKey: btn.getAttribute("data-sku-xianyu") || "",
      }, true);
    });
  });

  document.querySelectorAll("[data-open-cart]").forEach(function (btn) {
    btn.addEventListener("click", openDrawer);
  });

  var drawerClose = document.getElementById("drawer-close");
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) closeDrawer();
    });
  }

  if (cartCopyBtn) {
    cartCopyBtn.addEventListener("click", function () {
      if (!cart.length) return;
      copyStr(formatOrderSheet(), getLang() === "en" ? "Order sheet copied — paste to WeChat / Email" : "采购清单已复制，可直接发微信或邮件");
    });
  }

  if (cartWechatBtn) {
    cartWechatBtn.addEventListener("click", function () {
      var wx = (CFG.wechatId || "ouoKami_Sama").trim();
      copyStr(wx, getLang() === "en" ? "WeChat ID copied: " + wx : "已复制商务微信号：" + wx);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && !drawer.hidden) closeDrawer();
  });

  // Re-sync dynamic prices & hero preview when CN/EN toggles
  var langBtn = document.getElementById("lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setTimeout(function () {
        renderHeroPreview(activeHeroKey);
        document.querySelectorAll(".sku-card").forEach(function (card) {
          var act = card.querySelector(".ed-pill.active");
          if (act) act.click();
        });
        renderCart();
      }, 20);
    });
  }

  renderHeroPreview(activeHeroKey);
  renderCart();
})();
