(function () {
  "use strict";

  /* ==================== Analytics (Clarity + ?from=) ==================== */
  var srcTag = "direct";
  try {
    var sp = new URLSearchParams(window.location.search);
    srcTag = (sp.get("from") || sp.get("utm_source") || "direct").toLowerCase();
  } catch (_) {}

  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", "zsqbba0ifo");
  try {
    window.clarity("set", "product", "eqpkit_tools");
    window.clarity("set", "source", srcTag);
  } catch (_) {}

  function track(ev, detail) {
    try {
      if (typeof window.clarity === "function") {
        window.clarity("event", "tools:" + ev + ":" + (detail || srcTag));
      }
    } catch (_) {}
  }

  /* ==================== Helpers ==================== */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2000);
  }

  function copyStr(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { showToast("已复制到剪贴板"); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
      showToast("已复制到剪贴板");
    }
  }

  function parseHexBytes(str) {
    var cleaned = (str || "").replace(/0x/gi, " ").replace(/[^0-9a-fA-F]/g, " ").trim();
    if (!cleaned) return [];
    var parts = cleaned.split(/\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var tok = parts[i];
      if (tok.length <= 2) {
        out.push(parseInt(tok, 16) & 0xFF);
      } else {
        if (tok.length % 2 === 1) tok = "0" + tok;
        for (var j = 0; j < tok.length; j += 2) {
          out.push(parseInt(tok.slice(j, j + 2), 16) & 0xFF);
        }
      }
    }
    return out;
  }

  function toHexByte(b) {
    return (b & 0xFF).toString(16).toUpperCase().padStart(2, "0");
  }

  function bytesToHex(arr) {
    return arr.map(toHexByte).join(" ");
  }

  function crc16Modbus(bytes) {
    var crc = 0xFFFF;
    for (var i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (var bit = 0; bit < 8; bit++) {
        crc = (crc & 1) ? ((crc >>> 1) ^ 0xA001) : (crc >>> 1);
      }
    }
    return crc & 0xFFFF;
  }

  /* ==================== Tabs ==================== */
  var tabBtns = document.querySelectorAll("[data-tab]");
  var panels = document.querySelectorAll("[data-panel]");
  function activateTab(key) {
    tabBtns.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-tab") === key); });
    panels.forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-panel") === key); });
    track("tab_switch", key);
  }
  tabBtns.forEach(function (b) {
    b.addEventListener("click", function () { activateTab(b.getAttribute("data-tab")); });
  });
  try {
    var initTab = (new URLSearchParams(window.location.search).get("tab") || "").toLowerCase();
    if (initTab === "byteorder" || initTab === "crc" || initTab === "secs") activateTab(initTab);
  } catch (_) {}

  /* ==================== TOOL 1: 4-Byte-Order & S7 String ==================== */
  var hex4Input = document.getElementById("hex4-input");
  var hex4Tbody = document.getElementById("hex4-tbody");
  var decFloatInput = document.getElementById("dec-float-input");
  var encTbody = document.getElementById("enc-tbody");
  var s7Input = document.getElementById("s7-hex-input");
  var s7Out = document.getElementById("s7-out");

  function decode4Orders() {
    var bytes = parseHexBytes(hex4Input.value);
    if (bytes.length < 4) {
      hex4Tbody.innerHTML = '<tr><td colspan="5">请输入至少 4 字节十六进制（例如：<code>41 CB 33 33</code>）</td></tr>';
      return;
    }
    var a = bytes[0], b = bytes[1], c = bytes[2], d = bytes[3];
    var orders = [
      { name: "ABCD", label: "Big-Endian（西门子 S7 / 欧姆龙 / 标准 Modbus）", arr: [a, b, c, d] },
      { name: "CDAB", label: "Word-Swapped（国产仪表 / 施耐德 / 三菱高频）", arr: [c, d, a, b] },
      { name: "BADC", label: "Byte-Swapped（部分日系温控器）", arr: [b, a, d, c] },
      { name: "DCBA", label: "Little-Endian（STM32/ESP32/x86 直接 memcpy）", arr: [d, c, b, a] }
    ];
    hex4Tbody.innerHTML = orders.map(function (o) {
      var u8 = new Uint8Array(o.arr);
      var dv = new DataView(u8.buffer);
      var f32 = dv.getFloat32(0, false);
      var i32 = dv.getInt32(0, false);
      var u32 = dv.getUint32(0, false);
      var fStr = Number.isFinite(f32)
        ? (Math.abs(f32) > 0 && (Math.abs(f32) < 1e-4 || Math.abs(f32) >= 1e7) ? f32.toExponential(4) : f32.toFixed(4).replace(/\.?0+$/, ""))
        : String(f32);
      var badge = Number.isFinite(f32) && Math.abs(f32) >= 0.001 && Math.abs(f32) <= 100000
        ? '<span class="badge b-ok">常见物理量范围</span>'
        : '<span class="badge b-warn">异常/极值</span>';
      return "<tr>" +
        '<td class="mono-val">' + o.name + "</td>" +
        "<td>" + o.label + "</td>" +
        '<td class="mono-val">' + fStr + " " + badge + "</td>" +
        '<td class="mono-val">' + i32 + "</td>" +
        '<td class="mono-val">' + u32 + "</td>" +
        "</tr>";
    }).join("");
  }

  function encodeFloat4() {
    var val = parseFloat(decFloatInput.value);
    if (Number.isNaN(val)) {
      encTbody.innerHTML = '<tr><td colspan="3">请输入合法十进制浮点数（例如：<code>25.4</code>）</td></tr>';
      return;
    }
    var buf = new ArrayBuffer(4);
    var dv = new DataView(buf);
    dv.setFloat32(0, val, false);
    var a = dv.getUint8(0), b = dv.getUint8(1), c = dv.getUint8(2), d = dv.getUint8(3);
    var rows = [
      { k: "ABCD (Big-Endian)", bytes: [a, b, c, d] },
      { k: "CDAB (Word-Swap)", bytes: [c, d, a, b] },
      { k: "BADC (Byte-Swap)", bytes: [b, a, d, c] },
      { k: "DCBA (Little-Endian)", bytes: [d, c, b, a] }
    ];
    encTbody.innerHTML = rows.map(function (r) {
      var h = bytesToHex(r.bytes);
      var reg1 = toHexByte(r.bytes[0]) + toHexByte(r.bytes[1]);
      var reg2 = toHexByte(r.bytes[2]) + toHexByte(r.bytes[3]);
      return "<tr>" +
        '<td class="mono-val">' + r.k + "</td>" +
        '<td class="mono-val">' + h + ' <span style="color:#6b7280">(0x' + reg1 + ", 0x" + reg2 + ")</span></td>" +
        '<td><button type="button" class="btn btn-xs" data-copy="' + h + '">复制</button></td>' +
        "</tr>";
    }).join("");
  }

  function decodeS7String() {
    var bytes = parseHexBytes(s7Input.value);
    if (bytes.length < 2) {
      s7Out.innerHTML = '<div class="alert is-warn">西门子 S7 STRING 至少需要 2 字节头：[MaxLen][ActualLen][Chars...]</div>';
      return;
    }
    var maxLen = bytes[0];
    var actLen = bytes[1];
    var dataBytes = bytes.slice(2);
    var usableLen = Math.min(actLen, dataBytes.length);
    var cleanText = "";
    for (var i = 0; i < usableLen; i++) {
      cleanText += (dataBytes[i] >= 32 && dataBytes[i] <= 126) ? String.fromCharCode(dataBytes[i]) : ".";
    }
    var rawText = "";
    var dirtyTail = [];
    for (var j = 0; j < dataBytes.length; j++) {
      var ch = dataBytes[j];
      rawText += (ch >= 32 && ch <= 126) ? String.fromCharCode(ch) : ".";
      if (j >= actLen && ch !== 0) dirtyTail.push(toHexByte(ch));
    }
    var alertClass = dirtyTail.length > 0 ? "is-warn" : (actLen > maxLen ? "is-err" : "is-ok");
    var msg = dirtyTail.length > 0
      ? "⚠️ 检测到 " + dirtyTail.length + " 个脏尾字节（" + dirtyTail.join(" ") + "）！若未按 ActualLen=" + actLen + " 截断，直接读满字节会得到错码 \"" + rawText + "\"（极易导致 MES 条码串料）。"
      : (actLen > maxLen
        ? "❌ 异常：ActualLen(" + actLen + ") > MaxLen(" + maxLen + ")，偏移地址可能未对准 S7 STRING 头部！"
        : "✅ 合法 S7 STRING，尾部干净无残留字节。");

    s7Out.innerHTML =
      '<div class="out-box">MaxLen = <span class="hl-g">' + maxLen + "</span>  |  ActualLen = <span class=\"hl-g\">" + actLen +
      '</span>  |  可用载荷 = ' + dataBytes.length + ' B<br>正确截断结果：<span class="hl-g">"' + cleanText + '"</span>' +
      (dirtyTail.length > 0 ? '<br>未截断原始读出：<span class="hl-r">"' + rawText + '"</span>' : "") +
      "</div>" +
      '<div class="alert ' + alertClass + '">' + msg + "</div>";
  }

  hex4Input.addEventListener("input", decode4Orders);
  decFloatInput.addEventListener("input", encodeFloat4);
  s7Input.addEventListener("input", decodeS7String);
  document.querySelectorAll("[data-hex4-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      hex4Input.value = btn.getAttribute("data-hex4-preset");
      decode4Orders();
    });
  });
  document.querySelectorAll("[data-s7-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      s7Input.value = btn.getAttribute("data-s7-preset");
      decodeS7String();
    });
  });

  /* ==================== TOOL 2: CRC-16 + Sticky Frame Parser ==================== */
  var crcInput = document.getElementById("crc-input");
  var crcOut = document.getElementById("crc-out");
  var mbSlave = document.getElementById("mb-slave");
  var mbFunc = document.getElementById("mb-func");
  var mbAddr = document.getElementById("mb-addr");
  var mbVal = document.getElementById("mb-val");
  var mbBuildBtn = document.getElementById("mb-build-btn");
  var streamInput = document.getElementById("stream-input");
  var streamOut = document.getElementById("stream-out");

  function calcCrcView() {
    var bytes = parseHexBytes(crcInput.value);
    if (!bytes.length) {
      crcOut.innerHTML = '<div class="out-box">等待输入十六进制报文...</div>';
      return;
    }
    var crc = crc16Modbus(bytes);
    var lo = crc & 0xFF;
    var hi = (crc >>> 8) & 0xFF;
    var full = bytes.concat([lo, hi]);
    var fullHex = bytesToHex(full);
    crcOut.innerHTML =
      '<div class="out-box">' +
      '输入长度：' + bytes.length + ' 字节<br>' +
      'CRC-16 (Modbus 0xA001)：<span class="hl-g">0x' + crc.toString(16).toUpperCase().padStart(4, "0") + "</span>" +
      '  |  发送顺序 [CRC_L CRC_H]：<span class="hl-y">' + toHexByte(lo) + " " + toHexByte(hi) + "</span><br>" +
      '完整带校验帧：<span class="hl-g">' + fullHex + "</span>" +
      '</div>' +
      '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-xs" data-copy="' + fullHex + '">复制完整帧</button>' +
      '<button type="button" class="btn btn-xs" data-copy="' + toHexByte(lo) + " " + toHexByte(hi) + '">仅复制 CRC_L CRC_H</button>' +
      "</div>";
  }

  mbBuildBtn.addEventListener("click", function () {
    var s = parseInt(mbSlave.value, 10) & 0xFF;
    var f = parseInt(mbFunc.value, 16) & 0xFF;
    var a = parseInt(mbAddr.value, 10) & 0xFFFF;
    var v = parseInt(mbVal.value, 10) & 0xFFFF;
    var raw = [s, f, (a >>> 8) & 0xFF, a & 0xFF, (v >>> 8) & 0xFF, v & 0xFF];
    crcInput.value = bytesToHex(raw);
    calcCrcView();
    track("modbus_build", "0x" + toHexByte(f));
  });

  function buildDemoMcuFrame(seq, cmd, payload) {
    var head = [0xAA, 0x55, seq & 0xFF, cmd & 0xFF, payload.length & 0xFF].concat(payload);
    var crc = crc16Modbus(head);
    return head.concat([crc & 0xFF, (crc >>> 8) & 0xFF]);
  }

  function parseStickyStream() {
    var buf = parseHexBytes(streamInput.value);
    var idx = 0, dropped = 0, crcErr = 0, frames = [];
    while (buf.length - idx >= 7) {
      if (buf[idx] !== 0xAA || buf[idx + 1] !== 0x55) {
        idx++; dropped++; continue;
      }
      var seq = buf[idx + 2], cmd = buf[idx + 3], payLen = buf[idx + 4];
      if (payLen > 240) { idx++; dropped++; continue; }
      var total = payLen + 7;
      if (buf.length - idx < total) break;
      var exp = crc16Modbus(buf.slice(idx, idx + 5 + payLen));
      var act = buf[idx + 5 + payLen] | (buf[idx + 6 + payLen] << 8);
      if (exp !== act) {
        crcErr++; idx++; continue; // Slide 1 byte only!
      }
      frames.push({ seq: seq, cmd: cmd, pay: buf.slice(idx + 5, idx + 5 + payLen), crc: act });
      idx += total;
    }
    var rem = buf.slice(idx);
    var html = '<div class="out-box">' +
      '总输入：<span class="hl-g">' + buf.length + ' B</span>  |  成功解出合法帧：<span class="hl-g">' + frames.length +
      '</span>  |  跳过杂波字节：<span class="hl-y">' + dropped + '</span>  |  假头/CRC 错滑窗次数：<span class="hl-r">' + crcErr +
      '</span>  |  保留半包尾部：<span class="hl-y">' + rem.length + ' B</span>' +
      (rem.length ? " (" + bytesToHex(rem) + ")" : "") +
      "</div>";

    if (frames.length) {
      html += '<table class="res-table"><thead><tr><th>#</th><th>Seq</th><th>Cmd</th><th>Payload (HEX)</th><th>语义预览（Cmd=0x01 温湿度）</th></tr></thead><tbody>' +
        frames.map(function (f, i) {
          var note = "—";
          if (f.cmd === 0x01 && f.pay.length >= 5) {
            var tRaw = f.pay[0] | (f.pay[1] << 8);
            if (tRaw & 0x8000) tRaw -= 0x10000;
            var hRaw = f.pay[2] | (f.pay[3] << 8);
            note = "温度 " + (tRaw / 10).toFixed(1) + "℃ / 湿度 " + (hRaw / 10).toFixed(1) + "% / Relay=0x" + toHexByte(f.pay[4]);
          }
          return "<tr><td>" + (i + 1) + '</td><td class="mono-val">' + f.seq + '</td><td class="mono-val">0x' + toHexByte(f.cmd) +
            '</td><td class="mono-val">' + bytesToHex(f.pay) + "</td><td>" + note + "</td></tr>";
        }).join("") + "</tbody></table>";
    } else {
      html += '<div class="alert is-warn">暂未解析出完整的 [0xAA 0x55][Seq][Cmd][Len][Payload][CRC16_L][CRC16_H] 帧，可点下方示例一键体验滑窗拆包！</div>';
    }
    streamOut.innerHTML = html;
  }

  crcInput.addEventListener("input", calcCrcView);
  streamInput.addEventListener("input", parseStickyStream);
  document.getElementById("stream-demo-btn").addEventListener("click", function () {
    // Garbage + fake AA 55 header + 2 sticky valid frames + trailing half frame
    var f1 = buildDemoMcuFrame(1, 0x01, [0xFE, 0x00, 0xE0, 0x01, 0x01]); // 25.4C, 48.0%, Relay 0x01
    var f2 = buildDemoMcuFrame(2, 0x01, [0x09, 0x01, 0xEA, 0x01, 0x03]); // 26.5C, 49.0%, Relay 0x03
    var mixed = [0x0D, 0x0A, 0xAA, 0x55, 0x99, 0x01, 0x02, 0xFF, 0xEE].concat(f1).concat(f2).concat([0xAA, 0x55, 0x03, 0x01]);
    streamInput.value = bytesToHex(mixed);
    parseStickyStream();
    track("sticky_demo_run", "mixed");
  });

  /* ==================== TOOL 3: SECS/GEM Reject Codes & Timers ==================== */
  var SECS_DB = [
    { cat: "HSMS", code: "T3 Timeout (Reply Timeout)", badge: "b-err", title: "主报文发出后未在 T3（默认 45s）内收到次报文回复", cause: "常见原因：1) 设备端处理线程里同步阻塞读写 PLC/数据库卡死；2) SystemBytes 未原样回传导致 EAP 无法配对；3) 漏回次报文或 Function 奇偶写错。", fix: "修法：采用三通道解耦，HSMS 回调内 O(1) 秒回，耗时动作丢后台队列；抓 SML 核对 Primary/Secondary SystemBytes 完全一致。" },
    { cat: "HSMS", code: "T5 / T6 / T7 / T8 定时器", badge: "b-info", title: "HSMS-SS 链路建链与分包保护定时器", cause: "T5（默认 10s）：TCP 断开后重连间隔；T6（默认 5s）：Select.req/Linktest.req 控制报文超时；T7（默认 10s）：TCP 连上后未发 Select.req 即断链；T8（默认 5s）：同一报文相邻字节间隔超时。", fix: "修法：被动端连上后若 10s 断链查 T7（主动端是否发了 Select.req）；半包截断报 T8 查是否把 4 字节长度头与正文拆太碎发送。" },
    { cat: "S9Fx", code: "S9F1 (Unrecognized Device ID)", badge: "b-err", title: "设备 ID（SessionID / DeviceID）不匹配", cause: "HSMS 10 字节头中第 0~1 字节 DeviceID 与对端配置不一致（例如一端配 0，另一端配 1）。", fix: "修法：核对厂方 Spec 指定 DeviceID；SECS 数据报文用业务 DeviceID，控制报文（Select/Linktest）按 E37 常用 0xFFFF 或对端协商值。" },
    { cat: "S9Fx", code: "S9F3 / S9F5 (Unrecognized Stream / Function)", badge: "b-warn", title: "对端不支持该 Stream 或 Function", cause: "EAP 下发了机台未实现的报文（或 GEM300 选配接口如 S14F1 / S16F21）。", fix: "修法：核对厂方 Spec 必选清单；未实现功能按 SEMI E5 规范返回 S9F3/S9F5（或 F0 Abort），切忌静默吞掉导致对端死等 T3！" },
    { cat: "S9Fx", code: "S9F7 (Illegal Data)", badge: "b-err", title: "报文数据结构或字段类型与标准/Spec 不符（进厂最高频坑！）", cause: "1) S2F33/35 里 DATAID/RPTID/VID 整型宽度不符（如设备端只认 U4，EAP 发了 U2）；2) S7F3 PPBODY 强写死 <B> 但 EAP 发了 <A>；3) 空列表长度与元素类型越界。", fix: "修法：解析 ID 类整型时宽容兼容 U1/U2/U4/I4；PPBODY 同时兼容 <B>/<A>/<U1>；用 28 步预检导出 8 表 Spec 比对提前抓错。" },
    { cat: "S9Fx", code: "S9F9 (Transaction Timer Timeout)", badge: "b-err", title: "事务超时通知（T3 超时后由对端发来）", cause: "己方未能及时回复 Primary 报文，触发了对方 T3 定时器的告警上报。", fix: "修法：排查对应 SystemBytes 的历史请求，消除接收回调中的 UI 同步 Invoke 或 PLC 同步等待。" },
    { cat: "HCACK", code: "HCACK = 0 / 4 (Accepted / Will Perform)", badge: "b-ok", title: "S2F42 / S2F50 远程指令接受（0=已执行完成，4=已受理稍后异步完成）", cause: "设备处于 Online Remote 且互锁就绪，成功接收 START/STOP/PP-SELECT。", fix: "工程最佳实践：需写 PLC 启动动作的指令建议先 O(1) 校验状态与参数，立即回 HCACK=4，执行完成后上报对应 S6F11 事件。" },
    { cat: "HCACK", code: "HCACK = 2 (Cannot Perform Now)", badge: "b-warn", title: "当前状态下禁止执行远程指令", cause: "1) 设备处于 Offline 或 Online Local 模式；2) 机台报警未清除或正在加工中；3) 老旧机台外挂软网关处于 Mode A 只读安全写锁模式。", fix: "修法：检查 ControlState（E30 五态必须为 OnlineRemote）及 PLC ReadyForRemoteCmd 互锁位。" },
    { cat: "HCACK", code: "HCACK = 1 / 3 / 5 (Cmd/Param/Rejected)", badge: "b-err", title: "1=指令名不存在；3=至少一个参数非法；5=已在目标状态被拒", cause: "RCMD 大小写不匹配（如 PP-SELECT vs PP_SELECT）或 CPNAME/CPVAL 配方名不存在。", fix: "修法：对照 Spec 核查 RCMD 精确字符串，并在返回 S2F42 列表里按规范带回出错的 [CPNAME, CPACK] 明细。" },
    { cat: "S7", code: "PPGNT (S7F2): 0=OK / 1=已有 / 2=无空间 / 3=PPID非法 / 4=忙", badge: "b-info", title: "S7F1 下发配方许可询问应答码", cause: "RMS 下发新配方前先问 S7F1；若机台正在跑该配方应返回 4(Busy)，PPID 含非法路径字符返回 3。", fix: "修法：禁止无脑回 0！务必做白名单正则、运行态配方锁与最大长度校验。" },
    { cat: "S7", code: "ACKC7 (S7F4/F18): 0=OK / 1=无权限 / 2=长度错 / 4=未找到 / 5=格式非法", badge: "b-warn", title: "S7F3 下发 / S7F17 删除配方结果码", cause: "覆盖正在执行的配方应拒回 1；S7F17 删不存在的配方回 4；工艺参数校验不通过回 5。", fix: "修法：S7F3 必须走 .tmp -> Flush(true) -> File.Replace 原子落盘并附 SHA-256；S7F5 查不到配方回空列表 S7F6 L[0]（勿回空 <B>）！" },
    { cat: "E30", code: "S2F34 / S2F36 / S2F38 (DRACK / LRACK / ERACK != 0)", badge: "b-warn", title: "动态事件报告定义/绑定/启用被拒", cause: "DRACK=4（至少一个 VID 不存在）；LRACK=4（CEID 不存在）或 LRACK=5（RPTID 未定义）；未按 S2F33→S2F35→S2F37 顺序先清空再重建。", fix: "修法：严格支持空列表清空历史绑定（S2F33 L[0] 清报告、S2F35 L[0] 清关联），确保 VID/CEID 字典与 Spec 完全一致。" }
  ];

  var secsSearch = document.getElementById("secs-search");
  var secsList = document.getElementById("secs-list");
  var secsCat = "ALL";

  function renderSecs() {
    var q = (secsSearch.value || "").trim().toLowerCase();
    var filtered = SECS_DB.filter(function (item) {
      if (secsCat !== "ALL" && item.cat !== secsCat) return false;
      if (!q) return true;
      return (item.code + " " + item.title + " " + item.cause + " " + item.fix + " " + item.cat).toLowerCase().indexOf(q) !== -1;
    });
    if (!filtered.length) {
      secsList.innerHTML = '<div class="alert is-warn">没有匹配条目，可尝试搜 <code>T3</code>、<code>S9F7</code>、<code>HCACK</code>、<code>ACKC7</code>、<code>S2F33</code>。</div>';
      return;
    }
    secsList.innerHTML = filtered.map(function (it) {
      return '<article class="secs-item">' +
        '<div class="secs-item-top"><span class="secs-code">' + it.code + '</span><span class="badge ' + it.badge + '">' + it.cat + "</span></div>" +
        "<p><strong>含义：</strong>" + it.title + "</p>" +
        "<p><strong>高频根因：</strong>" + it.cause + "</p>" +
        '<p class="secs-fix"><strong>工程修法：</strong>' + it.fix + "</p>" +
        "</article>";
    }).join("");
  }

  secsSearch.addEventListener("input", renderSecs);
  document.querySelectorAll("[data-secs-cat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      secsCat = btn.getAttribute("data-secs-cat");
      document.querySelectorAll("[data-secs-cat]").forEach(function (b) {
        b.classList.toggle("btn-primary", b === btn);
      });
      renderSecs();
      track("secs_filter", secsCat);
    });
  });

  /* ==================== Global Copy Delegation ==================== */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    copyStr(btn.getAttribute("data-copy"));
    track("copy_value", "btn");
  });

  /* ==================== Initial Render ==================== */
  decode4Orders();
  encodeFloat4();
  decodeS7String();
  calcCrcView();
  parseStickyStream();
  renderSecs();
})();
