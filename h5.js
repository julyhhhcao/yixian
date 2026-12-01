/* 一线 · H5 逻辑 —— 一般不用改；改文案去 content.js */
(function () {
  "use strict";
  var D = window.H5DATA;
  if (!D) { document.body.innerHTML = "<p style='color:#f88;padding:40px'>content.js 没有加载</p>"; return; }

  /* ---------- 首屏 ---------- */
  var hero = document.getElementById("hero");
  hero.innerHTML =
    '<div class="t">' + D.hero.title + '</div>' +
    '<div class="n">' + D.hero.name + '</div>' +
    '<div class="y">' + D.hero.years + '</div>' +
    '<div class="r">' + D.hero.role + '</div>' +
    '<button id="play"><span class="dot"></span>' + D.hero.btn + '</button>' +
    '<div id="player"><video id="vid" src="' + D.hero.video + '" poster="' + D.hero.poster +
      '" playsinline preload="none" controls></video>' +
      (D.hero.cap ? '<div class="cap">' + D.hero.cap + '</div>' : '') + '</div>' +
    '<div class="note">' + D.hero.note.replace(/\n/g, "<br>") + '</div>' +
    '<div class="hint">' + D.hero.hint + '</div>';

  /* ---------- 叙事段 ---------- */
  var anchor = document.getElementById("end");
  D.sections.forEach(function (s) {
    var cls = "sec";
    if (s.effect === "break") cls += " break";
    if (s.effect === "scatter") cls += " scatter";

    var html = '<div class="rail"></div>' +
      '<div class="knot' + (s.card ? " fill" : "") + '"></div>' +
      '<div class="yr">' + s.year + '</div>' +
      '<h2>' + s.title + '</h2>';
    (s.paras || []).forEach(function (p) { html += "<p>" + p + "</p>"; });
    if (s.quote) html += '<div class="q">' + s.quote + '</div>';
    if (s.src) html += '<div class="src">' + s.src + '</div>';

    var el = document.createElement("section");
    el.className = cls;
    el.innerHTML = html;
    if (s.card) el.setAttribute("data-card", s.card);
    anchor.parentNode.insertBefore(el, anchor);
  });

  /* ---------- 结尾 ---------- */
  document.getElementById("end").innerHTML =
    '<div class="k1">' + D.end.k1 + '</div>' +
    '<div class="k2">' + D.end.k2 + '</div>' +
    '<svg id="net" viewBox="0 0 320 120">' +
      '<path d="M20 100 L80 40 L150 70 L220 30 L300 90" />' +
      '<line x1="80" y1="40" x2="150" y2="70" />' +
      '<line x1="80" y1="40" x2="220" y2="30" />' +
      '<line x1="150" y1="70" x2="300" y2="90" />' +
      '<line x1="20" y1="100" x2="150" y2="70" />' +
      '<line x1="20" y1="100" x2="80" y2="40" />' +
      '<line x1="150" y1="70" x2="220" y2="30" />' +
      '<line x1="220" y1="30" x2="300" y2="90" />' +
      '<line x1="20" y1="100" x2="300" y2="90" />' +
      '<line x1="80" y1="40" x2="300" y2="90" />' +
      '<line x1="150" y1="70" x2="220" y2="30" />' +
      '<circle cx="20" cy="100" r="3" /><circle cx="80" cy="40" r="3" />' +
      '<circle cx="150" cy="70" r="3" /><circle cx="220" cy="30" r="3" />' +
      '<circle cx="300" cy="90" r="3" />' +
    '</svg>' +
    '<div class="cards">' + D.end.cards.map(function (c) {
      return '<div class="card"><div class="z">' + c.z + '</div><div class="n">' + c.n + '</div></div>';
    }).join("") + '</div>' +
    '<div class="tip">' + D.end.tip.replace(/\n/g, "<br>") + '</div>' +
    '<div class="by">' + D.end.by + '</div>';

  /* ---------- 观察器 ---------- */
  var kc = document.getElementById("kc");
  var seen = 0;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (el.classList.contains("sec")) {
        if (!el.classList.contains("on")) {
          el.classList.add("on");
          if (el.getAttribute("data-card")) {
            seen++;
            if (kc) kc.textContent = String(Math.min(seen, 5));
          }
        }
      } else if (el.id === "end") {
        el.classList.add("on");
        if (kc) kc.textContent = "5";   /* 走到结尾一律算集齐 */
      }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll(".sec, #end").forEach(function (el) { io.observe(el); });

  /* ---------- 进度 ---------- */
  var prog = document.getElementById("prog");
  var badge = document.getElementById("badge");
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = ((h > 0 ? window.scrollY / h : 0) * 100).toFixed(2) + "%";
    badge.style.opacity = window.scrollY > 40 ? "1" : "0";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 播放 ---------- */
  var btn = document.getElementById("play");
  var player = document.getElementById("player");
  var vid = document.getElementById("vid");
  btn.addEventListener("click", function () {
    player.classList.add("on");
    btn.style.display = "none";
    var p = vid.play();
    if (p && p.catch) p.catch(function () {});
    setTimeout(function () {
      player.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
  });
})();
