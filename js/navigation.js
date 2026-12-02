/* =====================================================================
   navigation.js — KEŞİF NAVİGASYONU
   ---------------------------------------------------------------------
   - Sol yolculuk çizgisini (rail) ve Keşfet panelini bölümlerden üretir
   - Kaydırırken aktif bölümü, ilerleme çubuğunu ve başa dön düğmesini
     günceller
   - Keşfet panelini açar/kapatır (Esc, odak tuzağı, odak geri dönüşü)
   ===================================================================== */

window.Navigation = (function () {
  var sections = [];          // [{ el, id, num, key }]
  var railLinks = [];
  var exploreLinks = [];
  var activeId = null;
  var lastFocus = null;

  var explore, exploreOpenBtn;

  // HTML'deki <section data-num data-key> elemanlarını okur
  function collectSections() {
    sections = Array.prototype.map.call(
      document.querySelectorAll("main > section[data-num]"),
      function (el) {
        return { el: el, id: el.id, num: el.getAttribute("data-num"), key: el.getAttribute("data-key") };
      }
    );
  }

  // Sol çizgi ve Keşfet listesini oluşturur (dil değişince yeniden çağrılır)
  function build() {
    var t = window.I18N.t;
    var rail = document.getElementById("rail-list");
    var list = document.getElementById("explore-list");

    rail.innerHTML = sections.map(function (s) {
      return '<li><a href="#' + s.id + '" data-target="' + s.id + '">' +
        '<span class="rail-label">' + s.num + "  " + t(s.key) + "</span></a></li>";
    }).join("");

    list.innerHTML = sections.map(function (s) {
      var desc = s.id === "beginning" ? "Every journey begins with a single step." : t(s.key + ".d");
      return '<li><a href="#' + s.id + '" data-target="' + s.id + '">' +
        '<span class="ex-num">' + s.num + "</span>" +
        '<span class="ex-title">' + t(s.key) + "</span>" +
        '<span class="ex-desc">' + desc + "</span></a></li>";
    }).join("");

    railLinks = Array.prototype.slice.call(rail.querySelectorAll("a"));
    exploreLinks = Array.prototype.slice.call(list.querySelectorAll("a"));

    // Panel içindeki bağlantıya tıklanınca paneli kapat, sonra kaydır
    exploreLinks.forEach(function (a) {
      a.addEventListener("click", function () { closeExplore(false); });
    });

    activeId = null;
    update();
  }

  // Kaydırma sırasında çalışan ana fonksiyon
  function update() {
    var scrollY = window.scrollY || window.pageYOffset;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;

    document.getElementById("progress-fill").style.transform = "scaleX(" + progress + ")";
    document.getElementById("rail-fill").style.transform = "scaleY(" + progress + ")";
    document.querySelector(".topbar").classList.toggle("is-scrolled", scrollY > 10);
    document.getElementById("to-top").hidden = scrollY < window.innerHeight * 0.8;

    // Ekranın üst üçte birini geçen son bölüm aktiftir
    var marker = window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.el.getBoundingClientRect().top - marker <= 0) current = s;
    });
    // Sayfanın sonundaysak son bölüm aktif olsun
    if (docH - scrollY < 4) current = sections[sections.length - 1];

    if (current && current.id !== activeId) setActive(current);
  }

  function setActive(s) {
    activeId = s.id;
    var index = sections.indexOf(s);
    railLinks.forEach(function (a, i) {
      a.classList.toggle("is-active", i === index);
      a.classList.toggle("is-passed", i < index);
      if (i === index) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    exploreLinks.forEach(function (a, i) { a.classList.toggle("is-active", i === index); });
    document.getElementById("current-num").textContent = s.num;
    document.getElementById("current-name").textContent = window.I18N.t(s.key);
  }

  /* ---------- Keşfet paneli ---------- */
  function openExplore() {
    lastFocus = document.activeElement;
    explore.hidden = false;
    document.body.classList.add("is-locked");
    exploreOpenBtn.setAttribute("aria-expanded", "true");
    // Bir sonraki karede sınıfı ekle ki animasyon çalışsın
    requestAnimationFrame(function () { explore.classList.add("is-open"); });
    var active = explore.querySelector("a.is-active") || explore.querySelector("a");
    if (active) active.focus();
  }

  function closeExplore(restoreFocus) {
    if (explore.hidden) return;
    explore.classList.remove("is-open");
    explore.hidden = true;
    document.body.classList.remove("is-locked");
    exploreOpenBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus !== false && lastFocus) lastFocus.focus();
  }

  // Panel açıkken Tab tuşu panelin dışına çıkmasın
  function trapFocus(e) {
    if (e.key === "Escape") { closeExplore(); return; }
    if (e.key !== "Tab") return;
    var items = explore.querySelectorAll("a, button");
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function init() {
    explore = document.getElementById("explore");
    exploreOpenBtn = document.getElementById("explore-open");

    collectSections();
    build();

    exploreOpenBtn.addEventListener("click", openExplore);
    document.getElementById("explore-close").addEventListener("click", function () { closeExplore(); });
    explore.addEventListener("keydown", trapFocus);

    document.getElementById("to-top").addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      document.querySelector(".brand").focus({ preventScroll: true });
    });

    // Kaydırma olayını kare başına bir kez işle (performans)
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("langchange", build);
  }

  return { init: init, update: update };
})();
