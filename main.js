(function () {
  var doc = document;

  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function clockText() {
    var d = new Date();
    return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  /* header clock */
  var clock = doc.querySelector("[data-clock]");
  if (clock) {
    clock.textContent = clockText();
    window.setInterval(function () {
      clock.textContent = clockText();
    }, 1000);
  }

  /* resume download menu: close on outside click or Escape */
  var dl = doc.querySelector("[data-dl]");
  if (dl) {
    doc.addEventListener("click", function (e) {
      if (dl.open && !dl.contains(e.target)) dl.open = false;
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dl.open) dl.open = false;
    });
    dl.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        dl.open = false;
      });
    });
  }

  /* copy buttons */
  doc.querySelectorAll("[data-copy]").forEach(function (button) {
    var label = button.textContent;
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");
      function done(text) {
        button.textContent = text;
        button.classList.add("ok");
        window.setTimeout(function () {
          button.textContent = label;
          button.classList.remove("ok");
        }, 1500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          done("已复制");
        }, function () {
          done("请长按复制");
        });
      } else {
        done("请长按复制");
      }
    });
  });

  /* wafer map: only dies that sit fully inside the wafer edge */
  var wafer = doc.querySelector("[data-wafer] g");
  if (wafer) {
    var C = 300, R = 288, S = 20, G = 3;
    var seed = 20260710;
    var rnd = function () {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    var inside = function (x, y) {
      var dx = x - C, dy = y - C;
      return dx * dx + dy * dy <= R * R;
    };
    var dies = "";
    for (var y = 0; y < 600; y += S) {
      for (var x = 0; x < 600; x += S) {
        if (!(inside(x, y) && inside(x + S, y) && inside(x, y + S) && inside(x + S, y + S))) continue;
        var r = rnd();
        var cls = r > 0.985 ? ' class="f"' : (r > 0.95 ? ' class="m"' : "");
        dies += '<rect x="' + (x + G / 2) + '" y="' + (y + G / 2) + '" width="' + (S - G) + '" height="' + (S - G) + '"' + cls + "/>";
      }
    }
    wafer.innerHTML = dies;
  }

  /* HSMS session console */
  var con = doc.querySelector("[data-console]");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!con || still || !window.Promise) return;

  var log = con.querySelector("[data-log]");
  var slotList = con.querySelector("[data-slots]");
  var slotEls = Array.prototype.slice.call(slotList.children);
  var tower = con.querySelector("[data-tower]");
  var st = {};
  con.querySelectorAll("[data-st]").forEach(function (el) {
    st[el.getAttribute("data-st")] = el;
  });

  var PRESENT = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 14, 15];
  var onScreen = true;

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
    }).observe(con);
  }

  function sleep(ms) {
    return new Promise(function (resolve) {
      (function wait() {
        if (doc.hidden || !onScreen) {
          window.setTimeout(wait, 400);
        } else {
          window.setTimeout(resolve, ms);
        }
      })();
    });
  }

  function slot(n) {
    return slotEls[25 - n];
  }

  function setSlot(n, state) {
    slot(n).className = state;
  }

  function state(key, text, tone) {
    st[key].textContent = text;
    st[key].setAttribute("data-tone", tone || "");
  }

  function light(color) {
    tower.setAttribute("data-tower", color);
  }

  function push(cls, html) {
    var li = doc.createElement("li");
    li.className = cls + " new";
    li.innerHTML = html;
    log.appendChild(li);
    while (log.children.length > 14) log.removeChild(log.firstChild);
    return li;
  }

  function note(text, tone) {
    push("sys " + (tone || ""), "<time>" + clockText() + '</time><span class="msg">' + text + "</span>");
  }

  /* one transaction: primary message, then its reply after a short wait */
  function send(dir, sf, msg, reply, opts) {
    opts = opts || {};
    var li = push((dir === "H→E" ? "tx" : "rx") + (opts.alarm ? " alarm" : ""),
      "<time>" + clockText() + '</time><span class="way">' + dir + "</span><b>" + sf +
      '</b><span class="msg">' + msg + '</span><span class="ack wait">···</span>');
    var ack = li.lastChild;
    return sleep(opts.wait || 240).then(function () {
      ack.className = opts.fail ? "ack fail" : "ack ok";
      ack.textContent = reply;
      return sleep(opts.gap || 400);
    });
  }

  function reset() {
    slotList.classList.add("void");
    slotEls.forEach(function (el) { el.className = ""; });
    state("conn", "NOT CONNECTED", "");
    state("comm", "NOT COMMUNICATING", "");
    state("control", "OFF-LINE", "");
    state("process", "IDLE", "");
    light("amber");
  }

  function dv(i) {
    var rf = 596 + ((i * 7) % 9);
    var p = (1.18 + ((i * 3) % 5) / 100).toFixed(2);
    return rf + " W · " + p + " Torr";
  }

  function wafers(i) {
    if (i >= PRESENT.length) return Promise.resolve();
    var n = PRESENT[i];
    setSlot(n, "run");
    var step = sleep(430).then(function () {
      return send("E→H", "S6F11", "WaferEnd #" + pad(n) + " · " + dv(i), "S6F12 ✓", { wait: 130, gap: 90 });
    }).then(function () {
      setSlot(n, "done");
    });
    if (i === 6) {
      step = step.then(function () {
        light("red");
        state("process", "PAUSED", "bad");
        return send("E→H", "S5F1", "ALID 2104 SET · ChamberPressureHigh", "S5F2 ✓", { alarm: true, gap: 900 });
      }).then(function () {
        return send("E→H", "S5F1", "ALID 2104 CLEAR", "S5F2 ✓", { gap: 300 });
      }).then(function () {
        light("green");
        state("process", "EXECUTING", "run");
      });
    }
    return step.then(function () {
      return wafers(i + 1);
    });
  }

  function mapSlots(i) {
    if (i >= PRESENT.length) return Promise.resolve();
    setSlot(PRESENT[i], "in");
    return sleep(45).then(function () {
      return mapSlots(i + 1);
    });
  }

  function session() {
    reset();
    note("TCP connect → ASHER-01:5000");
    return sleep(500).then(function () {
      return send("H→E", "Select", "HSMS Select.req", "rsp ✓");
    }).then(function () {
      state("conn", "HSMS SELECTED", "ok");
      return send("H→E", "S1F13", "Establish Communications", "T3 ✕", { wait: 1100, gap: 200, fail: true });
    }).then(function () {
      note("T3 超时 · CommDelay 后重发", "warn");
      return sleep(800);
    }).then(function () {
      return send("H→E", "S1F13", "Establish Communications", "S1F14 ✓");
    }).then(function () {
      state("comm", "COMMUNICATING", "ok");
      return send("H→E", "S1F17", "Request ON-LINE", "S1F18 ✓");
    }).then(function () {
      state("control", "ONLINE / REMOTE", "ok");
      return send("H→E", "S2F37", "Enable Event Reports", "S2F38 ✓");
    }).then(function () {
      slotList.classList.remove("void");
      return send("E→H", "S6F11", "CEID 3010 CarrierArrived · LP1", "S6F12 ✓");
    }).then(function () {
      return mapSlots(0);
    }).then(function () {
      return send("E→H", "S6F11", "CEID 3014 SlotMap · 13 / 25", "S6F12 ✓");
    }).then(function () {
      return send("H→E", "S7F3", "PP Send · ASH-O2-60S", "S7F4 ✓");
    }).then(function () {
      return send("H→E", "S2F41", "PP-SELECT · ASH-O2-60S", "S2F42 ✓");
    }).then(function () {
      state("process", "READY", "ok");
      return send("H→E", "S2F41", "START", "S2F42 ✓");
    }).then(function () {
      return send("E→H", "S6F11", "CEID 4001 ProcessStart", "S6F12 ✓", { gap: 200 });
    }).then(function () {
      state("process", "EXECUTING", "run");
      light("green");
      return wafers(0);
    }).then(function () {
      return send("E→H", "S6F11", "CEID 4002 ProcessEnd · 13 wafers", "S6F12 ✓");
    }).then(function () {
      state("process", "IDLE", "");
      light("amber");
      return sleep(700);
    }).then(function () {
      return send("E→H", "S6F11", "CEID 3020 CarrierRemoved · LP1", "S6F12 ✓");
    }).then(function () {
      slotEls.forEach(function (el) { el.className = ""; });
      slotList.classList.add("void");
      return send("H→E", "Linktest", "HSMS Linktest.req", "rsp ✓", { gap: 900 });
    }).then(function () {
      state("conn", "NOT CONNECTED", "bad");
      state("comm", "NOT COMMUNICATING", "");
      state("control", "OFF-LINE", "");
      light("red");
      note("连接断开 · NOT CONNECTED", "bad");
      return sleep(900);
    }).then(function () {
      note("T5 10s · 自动重连", "warn");
      return sleep(1500);
    }).then(function () {
      window.setTimeout(session, 0);
    });
  }

  log.innerHTML = "";
  session();
})();
