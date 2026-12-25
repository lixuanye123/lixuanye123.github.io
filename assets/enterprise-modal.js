/**
 * EqpKit 标准企业级 B2B 转化弹窗引擎（全部连接真实可打通微信、邮箱、下载直链与担保渠道）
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
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function copyClip(text, msg) {
    var ok = function () { showToast(msg || (isEn() ? "Copied to clipboard" : "已复制到剪贴板")); };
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

  /* ── Inject Modals Once ─────────────────────────────────────────────── */
  function ensureModals() {
    if (document.getElementById("eqp-lead-modal")) return;

    var wrap = document.createElement("div");
    wrap.innerHTML = [
      /* 1. Enterprise Demo & Formal Quote Lead Modal (100% Real Contact Channels) */
      '<div class="modal-backdrop" id="eqp-lead-modal" hidden role="dialog" aria-modal="true" aria-labelledby="elm-title">',
      '  <div class="contact-box ent-modal-box">',
      '    <div class="contact-head">',
      '      <div>',
      '        <span class="ent-modal-kicker" id="elm-kicker">选型顾问与商务报价</span>',
      '        <h3 id="elm-title">预约技术演示 / 获取正式报价单</h3>',
      '        <p id="elm-sub">填写现场需求后自动生成询价单并直达工程师邮箱，也可直接复制微信号即时沟通。</p>',
      '      </div>',
      '      <button type="button" class="close-btn" data-close-ent-modal aria-label="Close">',
      '        <svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '      </button>',
      '    </div>',
      '    <form class="ent-lead-form" id="ent-lead-form" novalidate>',
      '      <div class="elf-grid">',
      '        <label class="elf-field">',
      '          <span>企业 / 团队名称 *</span>',
      '          <input type="text" id="elf-company" required placeholder="例如：某半导体设备公司 / 自动化团队">',
      '        </label>',
      '        <label class="elf-field">',
      '          <span>您的称呼与岗位 *</span>',
      '          <input type="text" id="elf-name" required placeholder="例如：张工 · 上位机研发 / 采购">',
      '        </label>',
      '      </div>',
      '      <div class="elf-grid">',
      '        <label class="elf-field">',
      '          <span>回访微信或接收邮箱 *</span>',
      '          <input type="text" id="elf-contact" required placeholder="用于接收正式报价单、评估包与合同样本">',
      '        </label>',
      '        <label class="elf-field">',
      '          <span>意向产品与授权版本</span>',
      '          <select id="elf-sku"></select>',
      '        </label>',
      '      </div>',
      '      <label class="elf-field">',
      '        <span>现场 PLC / 运行环境与交付需求（选填）</span>',
      '        <textarea id="elf-note" rows="2" placeholder="例如：西门子 S7-1500 + Win7 .NET 4.8 工控机，下月进 12 寸厂验收，需开具电子普票"></textarea>',
      '      </label>',
      '      <div class="elf-error" id="elf-error" hidden>请填写企业/团队名称、称呼及回访微信或邮箱，或直接添加下方微信沟通。</div>',
      '      <div class="elf-actions">',
      '        <button type="submit" class="btn btn-primary" id="elf-submit-btn">生成询价单并发送邮件</button>',
      '        <button type="button" class="btn btn-secondary" id="elf-copy-direct">复制需求并加微信对接</button>',
      '        <a class="btn btn-secondary" id="elf-xianyu-direct" href="#" target="_blank" rel="noopener noreferrer" hidden>平台担保拍单 ↗</a>',
      '      </div>',
      '    </form>',
      '    <div class="elf-success" id="elf-success" hidden>',
      '      <div class="elf-succ-badge" id="elf-ticket-id">询价单号：EQP-20260001 · 已复制</div>',
      '      <p id="elf-succ-msg">询价单已自动复制到剪贴板，并正在调起邮件客户端发送至 1224846840@qq.com。如需最快响应，请直接添加下方微信号粘贴发送：</p>',
      '      <pre class="order-tpl-pre" id="elf-summary-pre"></pre>',
      '      <div class="elf-actions" style="margin-top:10px;">',
      '        <a class="btn btn-primary btn-sm" id="elf-mailto-btn" href="#">打开邮件发送</a>',
      '        <button type="button" class="btn btn-secondary btn-sm" id="elf-copy-wx-after">复制微信号：' + ENT.identity.wechatId + '</button>',
      '        <button type="button" class="btn btn-secondary btn-sm" id="elf-reset-btn">返回修改</button>',
      '      </div>',
      '    </div>',
      '    <div class="ent-direct-bar">',
      '      <div>',
      '        <span class="edb-lbl">商务与技术微信（最快响应）</span>',
      '        <strong id="edb-wx">' + ENT.identity.wechatId + '</strong>',
      '      </div>',
      '      <div>',
      '        <span class="edb-lbl">商务与收货邮箱（国内 / 海外）</span>',
      '        <strong id="edb-email">' + ENT.identity.salesEmail + ' / ' + ENT.identity.salesEmailEn + '</strong>',
      '      </div>',
      '      <div style="display:flex;gap:6px;flex-wrap:wrap;">',
      '        <button type="button" class="btn btn-primary btn-sm" id="edb-copy-wx">复制微信号</button>',
      '        <button type="button" class="btn btn-secondary btn-sm" id="edb-copy-mail">复制邮箱</button>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>',

      /* 2. Enterprise Download Center Modal (100% Real Reachable Download & Fulfillment Links) */
      '<div class="modal-backdrop" id="eqp-download-modal" hidden role="dialog" aria-modal="true" aria-labelledby="edm-title">',
      '  <div class="contact-box ent-modal-box">',
      '    <div class="contact-head">',
      '      <div>',
      '        <span class="ent-modal-kicker" id="edm-kicker">官方评估发行版下载中心</span>',
      '        <h3 id="edm-title">免费下载本机评估包（免安装环境）</h3>',
      '        <p id="edm-sub">支持国内高速直链、GitHub 官方发布源或微信/邮件即时获取离线测试包。</p>',
      '      </div>',
      '      <button type="button" class="close-btn" data-close-ent-modal aria-label="Close">',
      '        <svg class="ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '      </button>',
      '    </div>',
      '    <div class="edm-tabs" id="edm-tabs" role="tablist"></div>',
      '    <div class="edm-card" id="edm-card"></div>',
      '    <div class="ent-direct-bar">',
      '      <div>',
      '        <span class="edb-lbl">技术支持微信 / 公众号</span>',
      '        <strong>' + ENT.identity.wechatId + ' · ' + ENT.identity.officialAccount + '</strong>',
      '      </div>',
      '      <div style="display:flex;gap:6px;flex-wrap:wrap;">',
      '        <button type="button" class="btn btn-secondary btn-sm" id="edm-copy-wx">复制微信号</button>',
      '        <button type="button" class="btn btn-primary btn-sm" id="edm-to-quote">实测后申请报价单 →</button>',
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
    html.push('<option value="service:fat">' + (en ? "Vendor Service — Fab FAT Acceptance Escort (From ¥1,500)" : "原厂工程服务 — 晶圆厂 SECS/GEM 验收专项陪跑（¥1,500 起）") + "</option>");
    html.push('<option value="service:custom">' + (en ? "Vendor Service — Turnkey Equipment HMI / MES Custom" : "原厂工程服务 — 设备上位机与产线联网交钥匙定制（里程碑）") + "</option>");
    html.push('<option value="service:debug">' + (en ? "Vendor Service — Urgent Remote Troubleshooting" : "原厂工程服务 — 工业通信与 SECS 紧急远程排障（¥99 / ¥299）") + "</option>");
    sel.innerHTML = html.join("");
  }

  function syncXianyuButton() {
    var sel = document.getElementById("elf-sku");
    var xBtn = document.getElementById("elf-xianyu-direct");
    if (!sel || !xBtn) return;
    var xUrl = resolveXianyuUrl(sel.value);
    xBtn.hidden = !xUrl;
    if (xUrl) xBtn.setAttribute("href", xUrl);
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
      btnsHtml.push('<a class="btn btn-primary btn-sm" href="' + dl.cdnUrl + '" target="_blank" rel="noopener noreferrer">' + (en ? "Direct Enterprise CDN ↗" : "官方域名高速直下 ↗") + "</a>");
    }
    if (dl.quarkUrl) {
      btnsHtml.push('<a class="btn ' + (dl.cdnUrl ? "btn-secondary" : "btn-primary") + ' btn-sm" href="' + dl.quarkUrl + '" target="_blank" rel="noopener noreferrer">' + (en ? "China High-Speed Mirror (Quark) ↗" : "国内高速直下（夸克免提取码） ↗") + "</a>");
    }
    if (dl.githubUrl) {
      btnsHtml.push('<a class="btn btn-secondary btn-sm" href="' + dl.githubUrl + '" target="_blank" rel="noopener noreferrer">GitHub Releases 官方源 ↗</a>');
    }
    if (dl.baiduUrl) {
      btnsHtml.push('<a class="btn btn-secondary btn-sm" href="' + dl.baiduUrl + '" target="_blank" rel="noopener noreferrer">' + (en ? ("Baidu Cloud (Code: " + dl.baiduCode + ") ↗") : ("百度网盘（提取码 " + dl.baiduCode + "） ↗")) + "</a>");
    }

    /* When package has no public mirror yet, provide real working WeChat + Email + OA triggers */
    if (!btnsHtml.length) {
      var mailSubj = encodeURIComponent("申请获取免费评估安装包 - " + prod.name);
      var mailBody = encodeURIComponent("您好，申请获取 " + prod.name + " (" + dl.pkgName + ") 免装评估包。\n\n现场 PLC / 运行环境：\n单位或称呼：");
      btnsHtml.push('<button type="button" class="btn btn-primary btn-sm" data-dl-copy-wx="1">' + (en ? ("Copy WeChat for Instant Package (" + ENT.identity.wechatId + ")") : ("复制微信号秒领安装包 (" + ENT.identity.wechatId + ")")) + "</button>");
      btnsHtml.push('<a class="btn btn-secondary btn-sm" href="mailto:' + activeMail + "?subject=" + mailSubj + "&body=" + mailBody + '">' + (en ? ("Request via Email (" + activeMail + ")") : "发邮件获取评估包直链") + "</a>");
      btnsHtml.push('<button type="button" class="btn btn-secondary btn-sm" data-dl-copy-oa="1">' + (en ? "Copy WeChat Official Account" : "复制公众号：半导体自动化笔记") + "</button>");
    }

    card.innerHTML = [
      '<div class="edm-pkg-head">',
      '  <div>',
      '    <strong>' + dl.pkgName + '</strong>',
      '    <span>' + dl.size + "</span>",
      '  </div>',
      '  <span class="edm-verified-badge">WIN-X64 PORTABLE</span>',
      '</div>',
      '<p class="edm-env">' + (en ? dl.envEn : dl.envZh) + "</p>",
      '<div class="edm-dl-btns">' + btnsHtml.join("") + "</div>",
      '<div class="edm-sha-box">',
      '  <span>' + (en ? "Verify / Self-Test: " : "本地校验与自检命令：") + "<code>" + dl.verifyCmd + "</code></span>",
      '  <button type="button" class="copy-btn" data-copy-cmd="1">' + (en ? "Copy Command" : "复制命令") + "</button>",
      '</div>'
    ].join("");

    var wxBtn = card.querySelector("[data-dl-copy-wx]");
    if (wxBtn) {
      wxBtn.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制微信号：" + ENT.identity.wechatId + "（添加备注 " + prod.name + " 即刻发包）");
      });
    }

    var oaBtn = card.querySelector("[data-dl-copy-oa]");
    if (oaBtn) {
      oaBtn.addEventListener("click", function () {
        copyClip(ENT.identity.officialAccount, "已复制公众号：" + ENT.identity.officialAccount);
      });
    }

    var cmdBtn = card.querySelector("[data-copy-cmd]");
    if (cmdBtn) {
      cmdBtn.addEventListener("click", function () {
        copyClip(dl.verifyCmd, isEn() ? "Command copied" : "校验命令已复制");
      });
    }
  }

  function buildLeadSummary(ticketId) {
    var comp = (document.getElementById("elf-company").value || "").trim() || "（未填写单位）";
    var name = (document.getElementById("elf-name").value || "").trim() || "（未填写称呼）";
    var contact = (document.getElementById("elf-contact").value || "").trim() || "（未填写回访方式）";
    var skuSel = document.getElementById("elf-sku");
    var skuText = skuSel && skuSel.options[skuSel.selectedIndex] ? skuSel.options[skuSel.selectedIndex].text : "";
    var note = (document.getElementById("elf-note").value || "").trim() || "申请获取评估建议、正式报价单与商业授权协议样本";

    return [
      "【EqpKit 演示与商业报价申请单】",
      "询价单号：" + ticketId,
      "申请单位：" + comp,
      "联 系 人：" + name,
      "回访方式：" + contact,
      "意向方案：" + skuText,
      "现场环境：" + note
    ].join("\n");
  }

  function closeAllModals() {
    var m1 = document.getElementById("eqp-lead-modal");
    var m2 = document.getElementById("eqp-download-modal");
    if (m1) m1.hidden = true;
    if (m2) m2.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function openLeadModal(spec) {
    ensureModals();
    populateSkuSelect();
    var m = document.getElementById("eqp-lead-modal");
    var form = document.getElementById("ent-lead-form");
    var succ = document.getElementById("elf-success");
    var err = document.getElementById("elf-error");
    var sel = document.getElementById("elf-sku");

    if (form) form.hidden = false;
    if (succ) succ.hidden = true;
    if (err) err.hidden = true;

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

    syncXianyuButton();
    if (m) {
      m.hidden = false;
      document.body.classList.add("modal-open");
    }
  }

  function openDownloadModal(pKey) {
    ensureModals();
    renderDownloadProduct(pKey || "secsgemkit");
    var m = document.getElementById("eqp-download-modal");
    if (m) {
      m.hidden = false;
      document.body.classList.add("modal-open");
    }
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
    if (skuSel) skuSel.addEventListener("change", syncXianyuButton);

    var form = document.getElementById("ent-lead-form");
    var err = document.getElementById("elf-error");
    var succ = document.getElementById("elf-success");
    var lastSummary = "";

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
        lastSummary = buildLeadSummary(ticket);
        var targetEmail = getActiveEmail();

        if (ENT.identity.leadWebhookUrl) {
          try {
            fetch(ENT.identity.leadWebhookUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ticket: ticket, company: comp, name: name, contact: contact, summary: lastSummary })
            });
          } catch (_) {}
        }

        var mailHref = "mailto:" + targetEmail
          + "?subject=" + encodeURIComponent("[" + ticket + "] EqpKit 报价与技术演示申请 - " + comp)
          + "&body=" + encodeURIComponent(lastSummary);

        var ticketEl = document.getElementById("elf-ticket-id");
        var succMsg = document.getElementById("elf-succ-msg");
        var preEl = document.getElementById("elf-summary-pre");
        var mailBtn = document.getElementById("elf-mailto-btn");
        if (ticketEl) ticketEl.textContent = "正式询价单号：" + ticket + " · 已生成并复制";
        if (succMsg) {
          succMsg.textContent = "询价单已自动复制，您可点击「打开邮件发送」直达 " + targetEmail + "，或直接添加微信 " + ENT.identity.wechatId + " 粘贴发送：";
        }
        if (preEl) preEl.textContent = lastSummary;
        if (mailBtn) mailBtn.setAttribute("href", mailHref);

        form.hidden = true;
        if (succ) succ.hidden = false;
        copyClip(lastSummary, "询价单 " + ticket + " 已复制，可发邮件或加微信 " + ENT.identity.wechatId);
      });
    }

    var copyDirectBtn = document.getElementById("elf-copy-direct");
    if (copyDirectBtn) {
      copyDirectBtn.addEventListener("click", function () {
        var ticket = "EQP-" + new Date().getFullYear() + String(Math.floor(1000 + Math.random() * 9000));
        var txt = buildLeadSummary(ticket);
        copyClip(txt + "\n对接微信号：" + ENT.identity.wechatId, "需求单已复制！请打开微信搜索添加：" + ENT.identity.wechatId);
      });
    }

    var copyWxAfter = document.getElementById("elf-copy-wx-after");
    if (copyWxAfter) {
      copyWxAfter.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制微信号：" + ENT.identity.wechatId);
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
        copyClip(ENT.identity.wechatId, "已复制商务微信号：" + ENT.identity.wechatId);
      });
    }

    var copyMailBtn = document.getElementById("edb-copy-mail");
    if (copyMailBtn) {
      copyMailBtn.addEventListener("click", function () {
        var m = getActiveEmail();
        copyClip(m, "已复制商务邮箱：" + m);
      });
    }

    var dlCopyWx = document.getElementById("edm-copy-wx");
    if (dlCopyWx) {
      dlCopyWx.addEventListener("click", function () {
        copyClip(ENT.identity.wechatId, "已复制技术支持微信号：" + ENT.identity.wechatId);
      });
    }

    var toQuoteBtn = document.getElementById("edm-to-quote");
    if (toQuoteBtn) {
      toQuoteBtn.addEventListener("click", function () {
        closeAllModals();
        openLeadModal(currentDlProduct);
      });
    }
  }

  document.addEventListener("click", function (e) {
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

  window.EQPKIT_MODALS = {
    openQuote: openLeadModal,
    openDownload: openDownloadModal
  };
})();
