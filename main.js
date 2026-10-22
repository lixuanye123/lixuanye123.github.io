(function () {
  var root = document.documentElement;
  root.classList.remove("no-js");

  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelectorAll(".nav-links a, .jump a");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  links.forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeNav();
  });

  var filterButtons = document.querySelectorAll("[data-filter]");
  var cases = document.querySelectorAll(".case");

  function setFilter(name) {
    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === name ? "true" : "false");
    });
    cases.forEach(function (item) {
      var show = name === "all" || item.getAttribute("data-cat") === name;
      item.hidden = !show;
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setFilter(button.getAttribute("data-filter"));
    });
  });

  document.querySelectorAll(".jump a").forEach(function (link) {
    link.addEventListener("click", function () {
      setFilter("all");
    });
  });

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");
      var state = button.querySelector("[data-state]");
      var original = state ? state.textContent : "";

      function done(text) {
        if (!state) return;
        state.textContent = text;
        window.setTimeout(function () {
          state.textContent = original;
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          done("已复制");
        }).catch(function () {
          done("请长按复制");
        });
      } else {
        done("请长按复制");
      }
    });
  });
})();
