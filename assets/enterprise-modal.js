/**
 * EqpKit Apple-Style Commercial Sheet Modal Engine (V2026J)
 * - Context-aware Product Configurator & Specialist Service Booking Sheets
 * - Smooth spring entrance/exit transitions, quick-tap scenario chips, live summary pill
 * - 100% real live channels: WeChat (ouoKami_Sama), Email (1224846840@qq.com / lixuanye777@gmail.com),
 *   Official Account, real Quark/GitHub/Baidu download mirrors & Goofish escrow links
 */
(function () {
  "use strict";

  var ENT = window.EQPKIT_ENTERPRISE;
  if (!ENT) return;

  function isEn() {
    return (document.documentElement.lang || "zh-CN").toLowerCase().indexOf("en") === 0;
  }

  function getActiveEmail() {
    return isEn()
      ? (ENT.identity.salesEmailEn || "lixuanye777@gmail.com")
      : (ENT.identity.salesEmail || "1224846840@qq.com");
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.innerHTML = '<svg class="toast-check" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>' + msg + "</span>";
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove("show"); }, 2800);
  }

  function flashButtonCopied(btn, copiedText) {
    if (!btn) return;
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    btn.classList.add("is-copied");
    btn.textContent = copiedText || (isEn() ? "✓ Copied" : "✓ 已复制");
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      btn.classList.remove("is-copied");
      btn.textContent = btn.dataset.origLabel;
    }, 1800);
  }

  function copyClip(text, msg, triggerBtn) {
    var ok = function () {
      showToast(msg || (isEn() ? "Copied to clipboard" : "已复制到剪贴板"));
      if (triggerBtn) flashButtonCopied(triggerBtn);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, function () { fallbackCopy(text, ok); });
    } else {
      fallbackCopy(text, ok);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    if (cb) cb();
  }

  function resolveXianyuUrl(skuValue) {
    var links = ENT.identity.xianyuLinks || {};
    if (!skuValue) return "";
    if (skuValue.indexOf("secsgemkit:") === 0) return links.secsgemkit || "";
    if (skuValue === "service:debug") return links.debug || "";
    if (skuValue === "service:custom") return links.custom || "";
    return "";
  }

  function resolveSelectionMeta(specValue) {
    var en = isEn();
    if (specValue && specValue.indexOf("service:") === 0) {
      var svcKey = specValue.split(":")[1];
      var svc = ENT.services && ENT.services[svcKey];
      if (svc) {
        return {
          isService: true,
          kicker: en ? svc.kickerEn : svc.kickerZh,
          title: en ? svc.nameEn : svc.nameZh,
          price: en ? svc.priceEn : svc.priceZh,
          sla: en ? svc.slaEn : svc.slaZh,
          steps: en ? svc.stepsEn : svc.stepsZh,
          chips: en ? svc.chipsEn : svc.chipsZh,
          ctaLabel: en ? "Generate Booking Brief & Email" : "生成服务预约单并发送邮件"
        };
      }
    }

    var parts = (specValue || "secsgemkit:secs-pro").split(":");
    var pKey = parts[0];
    var tId = parts[1];
    var prod = ENT.catalog[pKey] || ENT.catalog.secsgemkit;
    var tier = prod.tiers.find(function (t) { return t.id === tId; }) || prod.tiers.find(function (t) { return t.rec; }) || prod.tiers[0];
    var priceStr = tier.price === 0 ? (en ? "Free" : "¥0 免费") : ("¥" + tier.price.toLocaleString("en-US"));
    return {
      isService: false,
      kicker: en ? "Official Quote & Live Demo" : "企业商务报价与选型演示",
      title: prod.name + " · " + (en ? tier.nameEn : tier.nameZh),
      price: priceStr + " · " + (en ? tier.unitEn : tier.unitZh),
      sla: en ? ENT.identity.slaEn : ENT.identity.slaZh,
      steps: en
        ? ["01 Confirm Scenario", "02 Formal Quote & License PDF", "03 2-Hour Delivery"]
        : ["01 确认机型与运行环境", "02 出具正式报价单与协议", "03 款到 2 小时内签发"],
      chips: en ? (ENT.quickChipsProductEn || []) : (ENT.quickChipsProductZh || []),
      ctaLabel: en ? "Generate Official Quote & Email" : "生成正式询价单并发送邮件"
    };
  }

  /* ── Smooth Open / Close with Apple Spring Animation ───────────────── */
  function openBackdrop(el) {
    if (!el) return;
    clearTimeout(el._closeTimer);
    el.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(function () {
      el.classList.add("is-open");
    });
  }

  function closeBackdrop(el) {
    if (!el || el.hidden) return;
    el.classList.remove("is-open");
    clearTimeout(el._closeTimer);
    el._closeTimer = setTimeout(function () {
      el.hidden = true;
      var anyOpen = document.querySelector(".modal-backdrop.is-open");
      if (!anyOpen) document.body.classList.remove("modal-open");
    }, 220);
  }

  function closeAllModals() {
    closeBackdrop(document.getElementById("eqp-lead-modal"));
    closeBackdrop(document.getElementById("eqp-download-modal"));
  }

  /* ── Inject Modals Once ────────────────────────────────────────────── */
  function ensureModals() {
    if (document.getElementById("eqp-lead-modal")) return;

    var wrap = document.createElement("div");
    wrap.innerHTML = [
      /* 1. Apple Specialist & Formal Quote Sheet Modal */
      '<div class="modal-backdrop" id="eqp-lead-modal" hidden role="dialog" aria-modal="true" aria-labelledby="elm-title">',
      '  <div class="contact-box ent-modal-box apple-sheet">',
      '    <div class="contact-head">',
      '      <div>',
      '        <span class="ent-modal-kicker" id="elm-kicker">企业商务报价与选型演示</span>',
      '        <h3 id="elm-title">预约技术演示 / 获取正式报价单</h3>',
      '        <p id="elm-sub">选择意向方案或服务，点击一键生成规范询价单，支持微信秒连或邮件直达。</p>',
      '      </div>',
      '      <button type="button" class="close-btn contact-close" data-close-ent-modal aria-label="Close">',
      '        <svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '      </button>',
      '    </div>',

      /* Apple Selection Summary Banner + 3-Step Roadmap */
      '    <div class="apple-sel-banner" id="elm-sel-banner">',
      '      <div class="asb-top">',
      '        <div>',
      '          <strong id="asb-title">SecsGemKit 2.0 · 专业全兼容源码版</strong>',
      '          <span id="asb-sla">工作日 2 小时内响应 · 支持正规增值税电子普票</span>',
      '        </div>',
      '        <span class="asb-price" id="asb-price">¥999 · 主力推荐</span>',
      '      </div>',
      '      <div class="asb-steps" id="asb-steps"></div>',
      '    </div>',

      '    <form class="ent-lead-form" id="ent-lead-form" novalidate>',
      '      <div class="elf-grid">',
      '        <label class="elf-field">',
      '          <span id="lbl-elf-sku">意向方案 / 工程服务</span>',
      '          <select id="elf-sku"></select>',
      '        </label>',
      '        <label class="elf-field">',
      '          <span id="lbl-elf-contact">回访微信或接收邮箱 *</span>',
      '          <input type="text" id="elf-contact" required placeholder="用于接收正式报价单、评估包与合同">',
      '        </label>',
      '      </div>',
      '      <div class="elf-grid">',
      '        <label class="elf-field">',
      '          <span id="lbl-elf-company">企业 / 团队名称 *</span>',
      '          <input type="text" id="elf-company" required placeholder="例如：某半导体装备公司 / 自动化团队">',
      '        </label>',
      '        <label class="elf-field">',
      '          <span id="lbl-elf-name">您的称呼与岗位 *</span>',
      '          <input type="text" id="elf-name" required placeholder="例如：张工 · 上位机研发 / 采购">',
      '        </label>',
      '      </div>',
      '      <div class="elf-quick-wrap">',
      '        <span class="elf-quick-lbl" id="lbl-elf-chips">点选现场标签（自动填入备注）</span>',
      '        <div class="elf-chips" id="elf-chips"></div>',
      '      </div>',
      '      <label class="elf-field">',
      '        <span id="lbl-elf-note">补充需求说明（选填）</span>',
      '        <textarea id="elf-note" rows="2" placeholder="例如：西门子 S7-1500 + Win7 .NET 4.8 工控机，下月进 12 寸厂验收"></textarea>',
      '      </label>',
      '      <div class="elf-error" id="elf-error" hidden>请填写回访微信或邮箱、企业/团队名称与称呼，或直接复制下方微信号即时沟通。</div>',
      '      <div class="elf-actions">',
      '        <button type="submit" class="btn btn-primary" id="elf-submit-btn">生成正式询价单并发送邮件</button>',
      '        <button type="button" class="btn btn-secondary" id="elf-copy-direct">复制需求并加微信对接</button>',
      '        <a class="btn btn-secondary" id="elf-xianyu-direct" href="#" target="_blank" rel="noopener noreferrer" hidden>担保平台拍单 ↗</a>',
      '      </div>',
      '    </form>',

      '    <div class="elf-success" id="elf-success" hidden>',
      '      <div class="elf-succ-badge" id="elf-ticket-id">✓ 询价单号：EQP-20260001 · 已复制</div>',
      '      <p id="elf-succ-msg">询价单已自动复制到剪贴板，可一键发送至工程师邮箱，或直接添加微信号粘贴发送：</p>',
      '      <pre class="order-tpl-pre" id="elf-summary-pre"></pre>',
      '      <div class="elf-actions" style="margin-top:12px;">',
      '        <a class="btn btn-primary btn-sm" id="elf-mailto-btn" href="#">打开邮件发送</a>',
      '        <button type="button" class="btn btn-secondary btn-sm" id="elf-copy-wx-after">复制微信号：' + ENT.identity.wechatId + '</button>',
      '        <button type="button" class="btn btn-secondary btn-sm" id="elf-reset-btn">返回修改</button>',
      '      </div>',
      '    </div>',

      '    <div class="ent-direct-bar">',
      '      <div class="edb-info">',
      '        <span class="edb-lbl">原厂技术与商务微信（最快 10 分钟响应）</span>',
      '        <strong id="edb-wx">' + ENT.identity.wechatId + '</strong>',
      '        <span class="edb-sub-mail">邮箱：' + ENT.identity.salesEmail + ' / ' + ENT.identity.salesEmailEn + '</span>',
      '      </div>',
      '      <div class="edb-btns">',
      '        <button type="button" class="btn btn-primary btn-sm" id="edb-copy-wx">复制微信号</button>',
      '        <button type="button" class="btn btn-secondary btn-sm" id="edb-copy-mail">复制邮箱</button>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>',

      /* 2. Apple-Style Official Evaluation Download Center Sheet */
      '<div class="modal-backdrop" id="eqp-download-modal" hidden role="dialog" aria-modal="true" aria-labelledby="edm-title">',
      '  <div class="contact-box ent-modal-box apple-sheet">',
      '    <div class="contact-head">',
      '      <div>',
      '        <span class="ent-modal-kicker" id="edm-kicker">官方评估发行版下载中心</span>',
      '        <h3 id="edm-title">免费下载本机评估包（免安装环境）</h3>',
      '        <p id="edm-sub">支持国内高速直链、GitHub 官方源，或通过微信与邮箱即时获取离线评估包。</p>',
      '      </div>',
      '      <button type="button" class="close-btn contact-close" data-close-ent-modal aria-label="Close">',
      '        <svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '      </button>',
      '    </div>',
      '    <div class="edm-tabs" id="edm-tabs" role="tablist"></div>',
      '    <div class="edm-card" id="edm-card"></div>',
      '    <div class="ent-direct-bar">',
      '      <div class="edb-info">',
      '        <span class="edb-lbl">评估技术支持微信 / 公众号</span>',
      '        <strong>' + ENT.identity.wechatId + ' · ' + ENT.identity.officialAccount + '</strong>',
      '      </div>',
      '      <div class="edb-btns">',
      '        <button type="button" class="btn btn-secondary btn-sm" id="edm-copy-wx">复制微信号</button>',
      '        <button type="button" class="btn btn-primary btn-sm" id="edm-to-quote">实测后申请报价 →</button>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");

    document.body.appendChild(wrap);
    populateSkuSelect();
    populateDownloadTabs();
    bindModalEvents();
  }

  function populateSkuSelect() {
    var sel = document.getElementById("elf-sku");
    if (!sel) return;
    var en = isEn();
    var html = [];
    Object.keys(ENT.catalog).forEach(function (pKey) {
      var prod = ENT.catalog[pKey];
      prod.tiers.forEach(function (tier) {
        var priceTxt = tier.price === 0 ? (en ? "Free" : "¥0 免费") : ("¥" + tier.price.toLocaleString("en-US"));
        var label = prod.name + " — " + (en ? tier.nameEn : tier.nameZh) + " (" + priceTxt + ")";
        html.push('<option value="' + pKey + ":" + tier.id + '">' + label + "</option>");
      });
    });
    html.push('<option value="service:debug">' + (en ? "Specialist Service — Urgent PLC / SECS Remote Debug" : "原厂工程服务 — 工业通信与 SECS 紧急远程排障（¥99 / ¥299）") + "</option>");
    html.push('<option value="service:fat">' + (en ? "Specialist Service — Fab FAT Acceptance Escort (From ¥1,500)" : "原厂工程服务 — 晶圆厂 SECS/GEM 验收专项陪跑（¥1,500 起）") + "</option>");
    html.push('<option value="service:custom">' + (en ? "Specialist Service — Turnkey Equipment HMI / MES Custom" : "原厂工程服务 — 设备上位机与产线联网交钥匙定制（里程碑）") + "</option>");
    sel.innerHTML = html.join("");
  }

  function syncSelectionUI() {
    var sel = document.getElementById("elf-sku");
    if (!sel) return;
    var val = sel.value;
    var meta = resolveSelectionMeta(val);
    var en = isEn();

    var kicker = document.getElementById("elm-kicker");
    var title = document.getElementById("elm-title");
    var sub = document.getElementById("elm-sub");
    var asbTitle = document.getElementById("asb-title");
    var asbSla = document.getElementById("asb-sla");
    var asbPrice = document.getElementById("asb-price");
    var asbSteps = document.getElementById("asb-steps");
    var chipsBox = document.getElementById("elf-chips");
    var submitBtn = document.getElementById("elf-submit-btn");
    var xBtn = document.getElementById("elf-xianyu-direct");

    if (kicker) kicker.textContent = meta.kicker;
    if (title) {
      title.textContent = meta.isService
        ? (en ? ("Book Specialist · " + meta.title) : ("预约原厂服务 · " + meta.title))
        : (en ? "Request Official Quote / Live Demo" : "预约技术演示 / 获取正式报价单");
    }
    if (sub) {
      sub.textContent = meta.isService
        ? (en ? "Select your shop-floor symptoms below to generate a structured engineering brief immediately." : "点选现场特征标签即可快速生成服务预约单，直连原厂工程师排查或排期。")
        : (en ? "Generate an official quote request with contract & VAT invoice support, or copy WeChat for instant reply." : "点选运行环境标签即可一键生成规范询价单，支持微信即时沟通或邮件直达。");
    }
    if (asbTitle) asbTitle.textContent = meta.title;
    if (asbSla) asbSla.textContent = meta.sla;
    if (asbPrice) asbPrice.textContent = meta.price;
    if (asbSteps) {
      asbSteps.innerHTML = (meta.steps || []).map(function (st) {
        return '<span class="asb-step-pill">' + st + "</span>";
      }).join("");
    }
    if (submitBtn) submitBtn.textContent = meta.ctaLabel;

    if (chipsBox) {
      chipsBox.innerHTML = (meta.chips || []).map(function (c) {
        return '<button type="button" class="elf-chip" data-chip-val="' + c + '">' + c + "</button>";
      }).join("");
      chipsBox.querySelectorAll(".elf-chip").forEach(function (chipBtn) {
        chipBtn.addEventListener("click", function () {
          chipBtn.classList.toggle("active");
          var noteEl = document.getElementById("elf-note");
          if (!noteEl) return;
          var selected = Array.prototype.slice.call(chipsBox.querySelectorAll(".elf-chip.active")).map(function (b) {
            return b.getAttribute("data-chip-val");
          });
          var customPart = (noteEl.dataset.manualText || "").trim();
          var chipLine = selected.length ? ("[" + selected.join(" · ") + "]") : "";
          noteEl.value = [chipLine, customPart].filter(Boolean).join(" ");
        });
      });
    }

    if (xBtn) {
      var xUrl = resolveXianyuUrl(val);
      xBtn.hidden = !xUrl;
      if (xUrl) xBtn.setAttribute("href", xUrl);
    }
  }

  var currentDlProduct = "secsgemkit";

  function populateDownloadTabs() {
    var tabsEl = document.getElementById("edm-tabs");
    if (!tabsEl) return;
    var keys = ["secsgemkit", "plc2gem", "plcbridgekit", "plcbridgepro"];
    tabsEl.innerHTML = keys.map(function (k) {
      var p = ENT.catalog[k];
      return '<button type="button" class="edm-tab" data-dl-tab="' + k + '">' + p.name + "</button>";
    }).join("");
    tabsEl.querySelectorAll("[data-dl-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderDownloadProduct(btn.getAttribute("data-dl-tab"));
      });
    });
  }

  function renderDownloadProduct(pKey) {
    if (!ENT.catalog[pKey]) pKey = "secsgemkit";
    currentDlProduct = pKey;
    var prod = ENT.catalog[pKey];
    var dl = prod.download;
    var en = isEn();
    var activeMail = getActiveEmail();

    document.querySelectorAll("[data-dl-tab]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-dl-tab") === pKey);
    });

    var card = document.getElementById("edm-card");
    if (!card) return;

    var btnsHtml = [];
    if (dl.cdnUrl) {
      btnsHtml.push('<a class="btn btn-primary btn-sm" href="' + dl.cdnUrl + '" target="_blank" rel="noopener noreferrer">' + (en ? "Direct Enterprise CDN ↗" : "官方高速直下 ↗") + "</a>");
    }
    if (dl.quarkUrl) {
      btnsHtml.push('<a class="btn ' + (dl.cdnUrl ? "btn-secondary" : "btn-primary") + ' btn-sm" href="' + dl.quarkUrl + '" target="_blank" rel="noopener noreferrer">' + (en ? "China High-Speed Mirror ↗" : "国内高速直下（夸克免提取码） ↗") + "</a>");
    }
    if (dl.githubUrl) {
      btnsHtml.push('<a class="btn btn-secondary btn-sm" href="' + dl.githubUrl + '" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>');
    }
    if (dl.baiduUrl) {
      btnsHtml.push('<a class="btn btn-secondary btn-sm" href="' + dl.baiduUrl + '" target="_blank" rel="noopener noreferrer">' + (en ? ("Baidu Cloud (" + dl.baiduCode + ") ↗") : ("百度网盘（码 " + dl.baiduCode + "） ↗")) + "</a>");
    }

    if (!btnsHtml.length) {
      var mailSubj = encodeURIComponent("申请获取免费评估安装包 - " + prod.name);
      var mailBody = encodeURIComponent("您好，申请获取 " + prod.name + " (" + dl.pkgName + ") 免装评估包。\n\n现场 PLC / 运行环境：\n单位或称呼：");
      btnsHtml.push('<button type="button" class="btn btn-primary btn-sm" data-dl-copy-wx="1">' + (en ? ("Copy WeChat for Instant Package (" + ENT.identity.wechatId + ")") : ("复制微信号秒领安装包 (" + ENT.identity.wechatId + ")")) + "</button>");
      btnsHtml.push('<a class="btn btn-secondary btn-sm" href="mailto:' + activeMail + "?subject=" + mailSubj + "&body=" + mailBody + '">' + (en ? "Request via Email" : "发邮件获取下载直链") + "</a>");
      btnsHtml.push('<button type="button" class="btn btn-secondary btn-sm" data-dl-copy-oa="1">' + (en ? "Copy Official Account" : "复制公众号：半导体自动化笔记") + "</button>");
    }

    card.innerHTML = [
      '<div class="edm-pkg-head">',
      '  <div>',
      '    <strong>' + dl.pkgName + "</strong>",
      '    <span>' + dl.size + "</span>",
      '  </div>',
      '  <span class="edm-verified-badge">WIN-X64 免装便携</span>',
      '</div>',
      '<p class="edm-env">' + (en ? dl.envEn : dl.envZh) + "</p>",
      '<div class="edm-dl-btns">' + btnsHtml.join("") + "</div>",
      '<div class="edm-sha-box">',
      '  <span>' + (en ? "Verify: " : "本地校验命令：") + "<code>" + dl.verifyCmd + "</code></span>",
      '  <button type="button" class="copy-btn" data-copy-cmd="1">' + (en ? "Copy" : "复制") + "</button>",
      '</div>'
    ].join("");

    var wxBtn = card.querySelector("[data-dl-copy-wx]");
    if (wxBtn) {
      wxBtn.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制微信号：" + ENT.identity.wechatId + "（添加备注 " + prod.name + " 即刻发包）", wxBtn);
      });
    }

    var oaBtn = card.querySelector("[data-dl-copy-oa]");
    if (oaBtn) {
      oaBtn.addEventListener("click", function () {
        copyClip(ENT.identity.officialAccount, "已复制公众号：" + ENT.identity.officialAccount, oaBtn);
      });
    }

    var cmdBtn = card.querySelector("[data-copy-cmd]");
    if (cmdBtn) {
      cmdBtn.addEventListener("click", function () {
        copyClip(dl.verifyCmd, isEn() ? "Command copied" : "校验命令已复制", cmdBtn);
      });
    }
  }

  function buildLeadSummary(ticketId) {
    var comp = (document.getElementById("elf-company").value || "").trim() || "（未填写单位）";
    var name = (document.getElementById("elf-name").value || "").trim() || "（未填写称呼）";
    var contact = (document.getElementById("elf-contact").value || "").trim() || "（未填写回访方式）";
    var skuSel = document.getElementById("elf-sku");
    var skuText = skuSel && skuSel.options[skuSel.selectedIndex] ? skuSel.options[skuSel.selectedIndex].text : "";
    var note = (document.getElementById("elf-note").value || "").trim() || "申请获取选型建议、正式报价单与授权协议样本";

    return [
      "【EqpKit 演示预约与商业报价申请单】",
      "单    号：" + ticketId,
      "申请单位：" + comp,
      "联 系 人：" + name,
      "回访方式：" + contact,
      "意向方案：" + skuText,
      "现场需求：" + note
    ].join("\n");
  }

  function openLeadModal(spec) {
    ensureModals();
    populateSkuSelect();
    var m = document.getElementById("eqp-lead-modal");
    var form = document.getElementById("ent-lead-form");
    var succ = document.getElementById("elf-success");
    var err = document.getElementById("elf-error");
    var sel = document.getElementById("elf-sku");
    var noteEl = document.getElementById("elf-note");

    if (form) form.hidden = false;
    if (succ) succ.hidden = true;
    if (err) err.hidden = true;
    if (noteEl) {
      noteEl.value = "";
      noteEl.dataset.manualText = "";
    }

    if (sel && spec) {
      var matched = false;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === spec || sel.options[i].value.indexOf(spec + ":") === 0) {
          sel.selectedIndex = i;
          matched = true;
          break;
        }
      }
      if (!matched) {
        for (var j = 0; j < sel.options.length; j++) {
          if (sel.options[j].value.indexOf(":secs-pro") !== -1) {
            sel.selectedIndex = j;
            break;
          }
        }
      }
    }

    syncSelectionUI();
    openBackdrop(m);
  }

  function openDownloadModal(pKey) {
    ensureModals();
    renderDownloadProduct(pKey || "secsgemkit");
    openBackdrop(document.getElementById("eqp-download-modal"));
  }

  function bindModalEvents() {
    document.querySelectorAll("[data-close-ent-modal]").forEach(function (btn) {
      btn.addEventListener("click", closeAllModals);
    });

    ["eqp-lead-modal", "eqp-download-modal"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", function (e) {
          if (e.target === el) closeAllModals();
        });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllModals();
    });

    var skuSel = document.getElementById("elf-sku");
    if (skuSel) skuSel.addEventListener("change", syncSelectionUI);

    var noteEl = document.getElementById("elf-note");
    if (noteEl) {
      noteEl.addEventListener("input", function () {
        noteEl.dataset.manualText = noteEl.value.replace(/^\[[^\]]+\]\s*/, "");
      });
    }

    var form = document.getElementById("ent-lead-form");
    var err = document.getElementById("elf-error");
    var succ = document.getElementById("elf-success");

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var comp = (document.getElementById("elf-company").value || "").trim();
        var name = (document.getElementById("elf-name").value || "").trim();
        var contact = (document.getElementById("elf-contact").value || "").trim();
        if (!comp || !name || !contact) {
          if (err) err.hidden = false;
          return;
        }
        if (err) err.hidden = true;

        var ticket = "EQP-" + new Date().getFullYear() + String(Math.floor(1000 + Math.random() * 9000));
        var summary = buildLeadSummary(ticket);
        var targetEmail = getActiveEmail();

        if (ENT.identity.leadWebhookUrl) {
          try {
            fetch(ENT.identity.leadWebhookUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ticket: ticket, company: comp, name: name, contact: contact, summary: summary })
            });
          } catch (_) {}
        }

        var mailHref = "mailto:" + targetEmail
          + "?subject=" + encodeURIComponent("[" + ticket + "] EqpKit 预约与报价申请 - " + comp)
          + "&body=" + encodeURIComponent(summary);

        var ticketEl = document.getElementById("elf-ticket-id");
        var succMsg = document.getElementById("elf-succ-msg");
        var preEl = document.getElementById("elf-summary-pre");
        var mailBtn = document.getElementById("elf-mailto-btn");
        if (ticketEl) ticketEl.textContent = "✓ 正式申请单号：" + ticket + " · 已自动复制";
        if (succMsg) {
          succMsg.textContent = "申请单已复制到剪贴板，点击「打开邮件发送」直达 " + targetEmail + "，或直接添加微信 " + ENT.identity.wechatId + " 粘贴发送：";
        }
        if (preEl) preEl.textContent = summary;
        if (mailBtn) mailBtn.setAttribute("href", mailHref);

        form.hidden = true;
        if (succ) succ.hidden = false;
        copyClip(summary, "申请单 " + ticket + " 已复制，可发邮件或加微信 " + ENT.identity.wechatId);
      });
    }

    var copyDirectBtn = document.getElementById("elf-copy-direct");
    if (copyDirectBtn) {
      copyDirectBtn.addEventListener("click", function () {
        var ticket = "EQP-" + new Date().getFullYear() + String(Math.floor(1000 + Math.random() * 9000));
        var txt = buildLeadSummary(ticket);
        copyClip(txt + "\n对接微信号：" + ENT.identity.wechatId, "需求单已复制！微信搜索添加：" + ENT.identity.wechatId, copyDirectBtn);
      });
    }

    var copyWxAfter = document.getElementById("elf-copy-wx-after");
    if (copyWxAfter) {
      copyWxAfter.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制微信号：" + ENT.identity.wechatId, copyWxAfter);
      });
    }

    var resetBtn = document.getElementById("elf-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (succ) succ.hidden = true;
        if (form) form.hidden = false;
      });
    }

    var copyWxBtn = document.getElementById("edb-copy-wx");
    if (copyWxBtn) {
      copyWxBtn.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制商务微信号：" + ENT.identity.wechatId, copyWxBtn);
      });
    }

    var copyMailBtn = document.getElementById("edb-copy-mail");
    if (copyMailBtn) {
      copyMailBtn.addEventListener("click", function () {
        var m = getActiveEmail();
        copyClip(m, "已复制商务邮箱：" + m, copyMailBtn);
      });
    }

    var dlCopyWx = document.getElementById("edm-copy-wx");
    if (dlCopyWx) {
      dlCopyWx.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制技术支持微信号：" + ENT.identity.wechatId, dlCopyWx);
      });
    }

    var toQuoteBtn = document.getElementById("edm-to-quote");
    if (toQuoteBtn) {
      toQuoteBtn.addEventListener("click", function () {
        closeAllModals();
        setTimeout(function () { openLeadModal(currentDlProduct); }, 230);
      });
    }
  }

  document.addEventListener("click", function (e) {
    var copyTrigger = e.target.closest("[data-apple-copy]");
    if (copyTrigger) {
      e.preventDefault();
      var val = copyTrigger.getAttribute("data-apple-copy");
      var msg = copyTrigger.getAttribute("data-copy-msg") || ("已复制：" + val);
      copyClip(val, msg, copyTrigger);
      return;
    }

    var dlBtn = e.target.closest("[data-open-download]");
    if (dlBtn) {
      e.preventDefault();
      openDownloadModal(dlBtn.getAttribute("data-open-download") || "secsgemkit");
      return;
    }

    var quoteBtn = e.target.closest("[data-open-quote]");
    if (quoteBtn) {
      e.preventDefault();
      openLeadModal(quoteBtn.getAttribute("data-open-quote") || "secsgemkit:secs-pro");
      return;
    }

    var demoBtn = e.target.closest("[data-open-demo]");
    if (demoBtn) {
      e.preventDefault();
      openLeadModal(demoBtn.getAttribute("data-open-demo") || "secsgemkit:secs-pro");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest("[role='button'][data-open-quote]");
    if (card) {
      e.preventDefault();
      openLeadModal(card.getAttribute("data-open-quote") || "service:fat");
    }
  });

  window.EQPKIT_MODALS = {
    openQuote: openLeadModal,
    openDownload: openDownloadModal,
    copyWithToast: copyClip
  };
})();
