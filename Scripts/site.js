/* Kaue King portfolio — progressive enhancement only.
   Without this file every page still reads: code is plain and scrollable,
   videos fall back to a link, the contact page lists the email address. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Syntax highlighting (C#, C++) ---------- */
  var KEYWORDS = new Set((
    "abstract as auto base bool break byte case catch char class const continue default delegate do double else enum event " +
    "explicit extern false finally float for foreach get if in int interface internal is long namespace new null nullptr object " +
    "operator out override params private protected public readonly ref return sealed set short sizeof static string struct " +
    "switch this throw true try typeof uint unsigned using var virtual void volatile while yield async await nameof value"
  ).split(" "));

  var TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(\$?@?"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')|(^[ \t]*#[a-z]+[^\n]*)|(\b\d+(?:\.\d+)?f?\b)|(\b[A-Za-z_]\w*\b)/gm;

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(src) {
    var out = "";
    var last = 0;
    var m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
      out += escapeHtml(src.slice(last, m.index));
      var t = m[0];
      var cls = null;
      if (m[1]) cls = "com";
      else if (m[2]) cls = "str";
      else if (m[3]) cls = "pre";
      else if (m[4]) cls = "num";
      else if (m[5]) {
        if (KEYWORDS.has(t)) cls = "kw";
        else if (/^\s*\(/.test(src.slice(TOKEN.lastIndex, TOKEN.lastIndex + 8))) cls = "fn";
        else if (/^[A-Z]/.test(t) && !/^[A-Z0-9_]+$/.test(t)) cls = "ty";
      }
      out += cls ? '<span class="tok-' + cls + '">' + escapeHtml(t) + "</span>" : escapeHtml(t);
      last = TOKEN.lastIndex;
    }
    return out + escapeHtml(src.slice(last));
  }

  document.querySelectorAll("pre code[class*='language-']").forEach(function (code) {
    code.innerHTML = highlight(code.textContent);
  });

  /* ---------- Code blocks: tabs, copy, collapse ---------- */
  var COLLAPSE_AFTER = 24; // lines

  document.querySelectorAll(".code").forEach(function (block) {
    var tabs = Array.prototype.slice.call(block.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(block.querySelectorAll(".code__panel"));
    var copyBtn = block.querySelector(".code__copy");
    var moreBtn = block.querySelector(".code__more");
    var langEl = block.querySelector(".code__lang");

    function activePanel() {
      return panels.filter(function (p) { return !p.hidden; })[0] || panels[0];
    }

    function lineCount(panel) {
      var code = panel.querySelector("pre code");
      return code ? code.textContent.replace(/\n$/, "").split("\n").length : 0;
    }

    function syncTools() {
      var panel = activePanel();
      var hasCode = !!panel.querySelector("pre code");
      if (copyBtn) copyBtn.hidden = !hasCode;
      if (langEl) langEl.textContent = panel.getAttribute("data-lang") || "";
      if (moreBtn) {
        var n = lineCount(panel);
        var long = n > COLLAPSE_AFTER;
        block.classList.toggle("is-collapsible", long);
        moreBtn.hidden = !long;
        if (long) {
          var open = block.classList.contains("is-open");
          moreBtn.querySelector("span").textContent = open ? "Collapse" : "Show all " + n + " lines";
          moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
        }
      }
    }

    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      block.classList.remove("is-open");
      if (focus) tabs[i].focus();
      syncTools();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (e) {
        var k = e.key;
        var next = null;
        if (k === "ArrowRight") next = (i + 1) % tabs.length;
        else if (k === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (k === "Home") next = 0;
        else if (k === "End") next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });

    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        var opening = !block.classList.contains("is-open");
        block.classList.toggle("is-open", opening);
        syncTools();
        if (!opening) {
          var top = block.getBoundingClientRect().top;
          if (top < 0) block.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
        }
      });
    }

    if (copyBtn) {
      var resetTimer;
      copyBtn.addEventListener("click", function () {
        var code = activePanel().querySelector("pre code");
        if (!code || !navigator.clipboard) return;
        navigator.clipboard.writeText(code.textContent).then(function () {
          copyBtn.classList.add("is-copied");
          copyBtn.setAttribute("aria-label", "Copied");
          clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            copyBtn.classList.remove("is-copied");
            copyBtn.setAttribute("aria-label", "Copy code");
          }, 1600);
        });
      });
    }

    var tabList = block.querySelector(".code__tabs");
    if (tabList) {
      var syncFade = function () {
        var more = tabList.scrollWidth - tabList.clientWidth - tabList.scrollLeft > 2;
        tabList.classList.toggle("is-overflowing", more);
      };
      tabList.addEventListener("scroll", syncFade, { passive: true });
      window.addEventListener("resize", syncFade);
      tabs.forEach(function (t) {
        t.addEventListener("focus", function () { t.scrollIntoView({ block: "nearest", inline: "nearest" }); });
      });
      syncFade();
    }

    syncTools();
  });

  /* ---------- Lazy video sources ---------- */
  var lazyVideos = document.querySelectorAll("video[data-src]");
  function loadVideo(v) {
    v.src = v.getAttribute("data-src");
    v.removeAttribute("data-src");
  }
  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          loadVideo(entry.target);
          vio.unobserve(entry.target);
        }
      });
    }, { rootMargin: "400px 0px" });
    lazyVideos.forEach(function (v) { vio.observe(v); });
  } else {
    lazyVideos.forEach(loadVideo);
  }

  /* ---------- YouTube click-to-load facade ---------- */
  document.querySelectorAll(".yt").forEach(function (box) {
    var btn = box.querySelector(".yt__button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var id = box.getAttribute("data-yt");
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      iframe.title = box.getAttribute("data-title") || "YouTube video";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });

  /* ---------- Copy-to-clipboard for plain values (email) ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.textContent;
    var t;
    btn.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(function () {
        btn.textContent = "Copied";
        clearTimeout(t);
        t = setTimeout(function () { btn.textContent = label; }, 1600);
      });
    });
  });

  /* ---------- Contact form: compose an email in the visitor's mail app ---------- */
  var form = document.querySelector("[data-mailto-form]");
  if (form) {
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;
      form.querySelectorAll(".field").forEach(function (field) {
        var input = field.querySelector("input, textarea");
        var valid = input.checkValidity() && input.value.trim() !== "";
        field.classList.toggle("is-invalid", !valid);
        input.setAttribute("aria-invalid", valid ? "false" : "true");
        if (!valid) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (!ok) { firstBad.focus(); return; }
      var get = function (n) { return form.elements[n].value.trim(); };
      var body = get("message") + "\n\n" + get("name") + "\n" + get("email");
      var href = "mailto:" + form.getAttribute("data-to") +
        "?subject=" + encodeURIComponent(get("subject")) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
    });
    form.querySelectorAll("input, textarea").forEach(function (input) {
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field.classList.contains("is-invalid") && input.checkValidity() && input.value.trim() !== "") {
          field.classList.remove("is-invalid");
          input.setAttribute("aria-invalid", "false");
        }
      });
    });
  }
})();
