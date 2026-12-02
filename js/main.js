/* =====================================================================
   main.js — SİTENİN BAŞLANGIÇ NOKTASI
   ---------------------------------------------------------------------
   - content.js'teki verilerle Hakkımda, Eğitim, Yetenekler, Deneyim,
     Sertifikalar ve İletişim bölümlerini doldurur
   - Tema (koyu/açık) ve dil (TR/EN) düğmelerini çalıştırır
   - Diğer modülleri (Navigation, Animations, Projects) başlatır
   ===================================================================== */

(function () {
  var C = window.CONTENT;
  var I = window.I18N;

  // HTML'e güvenli metin yazmak için kaçış fonksiyonu
  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  /* ---------- Hero ---------- */
  function renderHero() {
    $("hero-role").textContent = I.pick(C.profile.role);
  }

  /* ---------- 01 Hakkımda ---------- */
  function renderAbout() {
    var a = C.about;
    $("about-body").innerHTML =
      '<div class="about-text">' +
        '<p class="about-lead">' + esc(I.pick(a.lead)) + "</p>" +
        I.pick(a.paragraphs).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "</div>" +
      '<div class="about-side">' +
        "<section><h3>" + esc(I.t("about.goals")) + '</h3><ol class="goal-list">' +
          I.pick(a.goals).map(function (g) { return "<li><span>" + esc(g) + "</span></li>"; }).join("") +
        "</ol></section>" +
        "<section><h3>" + esc(I.t("about.interests")) + '</h3><ul class="interest-list">' +
          I.pick(a.interests).map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") +
        "</ul></section>" +
      "</div>";
  }

  /* ---------- Zaman çizelgesi (Eğitim + Deneyim ortak) ---------- */
  function renderTimeline(id, items) {
    $(id).innerHTML = items.map(function (x) {
      return "<li>" +
        '<p class="tl-period">' + esc(I.pick(x.period)) + "</p>" +
        '<h3 class="tl-title">' + esc(I.pick(x.title)) + "</h3>" +
        '<p class="tl-place">' + esc(x.place) + "</p>" +
        '<p class="tl-text">' + esc(I.pick(x.text)) + "</p>" +
      "</li>";
    }).join("");
  }

  /* ---------- 03 Yetenekler ---------- */
  var LEVELS = ["learning", "basic", "intermediate", "advanced"];
  var GROUPS = ["frontend", "backend", "database", "tools", "technology", "language"];
  var skillFilter = "all";

  function renderSkills() {
    var counts = { all: C.skills.length };
    C.skills.forEach(function (s) { counts[s.level] = (counts[s.level] || 0) + 1; });

    // Seviye filtreleri (sadece kullanılan seviyeler gösterilir)
    var keys = ["all"].concat(LEVELS.filter(function (l) { return counts[l]; }));
    $("skill-filters").innerHTML = keys.map(function (k) {
      var label = k === "all" ? I.t("skills.all") : I.t("level." + k);
      return '<button type="button" class="filter" data-level="' + k + '" aria-pressed="' + (k === skillFilter) + '">' +
        esc(label) + '<span class="count">' + counts[k] + "</span></button>";
    }).join("");

    // Gruplara ayrılmış yetenek listeleri
    $("skills-grid").innerHTML = GROUPS.map(function (g) {
      var items = C.skills.filter(function (s) { return s.group === g; });
      if (!items.length) return "";
      return '<div class="skill-group" data-group="' + g + '"><h3>' + esc(I.t("group." + g)) + "</h3>" +
        items.map(function (s) {
          var idx = C.skills.indexOf(s);
          var lvl = LEVELS.indexOf(s.level) + 1;
          var meter = "";
          for (var i = 1; i <= 4; i++) meter += '<i class="' + (i <= lvl ? "on" : "") + '"></i>';
          return '<button type="button" class="skill" data-skill="' + idx + '" data-level="' + s.level + '" aria-pressed="false">' +
            '<span class="skill-name">' + esc(s.name) + "</span>" +
            '<span class="meter" aria-hidden="true">' + meter + "</span>" +
            '<span class="skill-level">' + esc(I.t("level." + s.level)) + "</span>" +
          "</button>";
        }).join("") + "</div>";
    }).join("");

    $("skill-detail").textContent = I.t("skills.hint");
    applySkillFilter();
  }

  function applySkillFilter() {
    document.querySelectorAll("#skills-grid .skill").forEach(function (b) {
      b.hidden = !(skillFilter === "all" || b.getAttribute("data-level") === skillFilter);
    });
    // Tüm yetenekleri gizlenen grup başlığını da gizle
    document.querySelectorAll("#skills-grid .skill-group").forEach(function (g) {
      g.hidden = !g.querySelector(".skill:not([hidden])");
    });
    document.querySelectorAll("#skill-filters .filter").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-level") === skillFilter));
    });
  }

  function bindSkills() {
    $("skill-filters").addEventListener("click", function (e) {
      var b = e.target.closest("[data-level]");
      if (!b) return;
      skillFilter = b.getAttribute("data-level");
      applySkillFilter();
    });
    $("skills-grid").addEventListener("click", function (e) {
      var b = e.target.closest(".skill");
      if (!b) return;
      var wasOn = b.getAttribute("aria-pressed") === "true";
      document.querySelectorAll("#skills-grid .skill").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      if (wasOn) { $("skill-detail").textContent = I.t("skills.hint"); return; }
      b.setAttribute("aria-pressed", "true");
      var s = C.skills[+b.getAttribute("data-skill")];
      $("skill-detail").innerHTML = "<strong>" + esc(s.name) + "</strong> — " +
        esc(I.t("level." + s.level)) + ". " + esc(I.pick(s.note));
    });
  }

  /* ---------- 06 Sertifikalar ---------- */
  function renderCertificates() {
    $("cert-list").innerHTML = C.certificates.map(function (c) {
      return '<li class="cert">' +
        '<p class="cert-title">' + esc(I.pick(c.title)) + "</p>" +
        '<p class="cert-issuer">' + esc(c.issuer) + "</p>" +
        '<p class="cert-date">' + esc(c.date || I.t("certificates.nodate")) + "</p>" +
      "</li>";
    }).join("");
  }

  /* ---------- 07 İletişim ---------- */
  function renderContact() {
    var html = '<a class="btn btn-primary" href="' + esc(C.profile.cv) + '" download>' + esc(I.t("contact.cv")) + "</a>";
    // E-posta sadece content.js'te doldurulmuşsa gösterilir
    if (C.profile.email) {
      html += '<a class="btn btn-ghost" href="mailto:' + esc(C.profile.email) + '">' + esc(I.t("contact.email")) + "</a>";
    }
    $("contact-actions").innerHTML = html;

    $("social-list").innerHTML = C.profile.socials.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="me noopener">' +
        '<span class="s-name">' + esc(s.name) + "</span>" +
        '<span class="s-handle">' + esc(s.handle) + "</span></a></li>";
    }).join("");
  }

  /* ---------- Tema ---------- */
  function bindTheme() {
    $("theme-toggle").addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      document.querySelector('meta[name="theme-color"]').setAttribute("content", next === "light" ? "#F4F7FB" : "#071226");
      try { localStorage.setItem("journey-theme", next); } catch (e) {}
    });
  }

  /* ---------- Dil ---------- */
  function bindLang() {
    $("lang-toggle").addEventListener("click", function () {
      I.setLang(I.lang === "tr" ? "en" : "tr");
    });
  }

  // Dil değişince tüm içerik bölümlerini yeniden çiz
  function renderAll() {
    I.apply();
    $("lang-label").textContent = I.lang === "tr" ? "EN" : "TR";
    renderHero();
    renderAbout();
    renderTimeline("education-list", C.education);
    renderSkills();
    renderTimeline("experience-list", C.experience);
    renderCertificates();
    renderContact();
  }

  /* ---------- Başlat ---------- */
  function init() {
    document.documentElement.classList.add("js");

    // ?lang=en adresiyle gelen ziyaretçiye İngilizce göster
    var param = new URLSearchParams(location.search).get("lang");
    if (param === "en" || param === "tr") I.setLang(param);

    $("year").textContent = new Date().getFullYear();
    renderAll();
    bindSkills();
    bindTheme();
    bindLang();
    document.addEventListener("langchange", renderAll);

    window.Projects.init();
    window.Navigation.init();
    window.Animations.init();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
