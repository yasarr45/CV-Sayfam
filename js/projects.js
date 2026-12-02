/* =====================================================================
   projects.js — PROJELER BÖLÜMÜ
   ---------------------------------------------------------------------
   - Öne çıkan projeyi (featured: true) büyük hikâye bloğu olarak çizer
   - Durum filtrelerini (Yayında / Yakında / Geliştiriliyor / Fikir) kurar
   - Proje satırına tıklanınca sağdan açılan detay panelini doldurur
   ===================================================================== */

window.Projects = (function () {
  var STATUS_ORDER = ["live", "soon", "dev", "idea"];
  var currentFilter = "all";
  var dialog, lastTrigger;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function statusTag(status) {
    return '<span class="status status--' + status + '">' + esc(window.I18N.t("status." + status)) + "</span>";
  }

  function metricsHtml(metrics) {
    var p = window.I18N.pick;
    return '<div class="metric-grid">' + metrics.map(function (m) {
      return '<div class="metric"><b>' + esc(p(m.value)) + "</b><span>" + esc(p(m.label)) + "</span></div>";
    }).join("") + "</div>";
  }

  /* ---------- Öne çıkan proje ---------- */
  function renderFeatured() {
    var t = window.I18N.t, p = window.I18N.pick;
    var project = window.CONTENT.projects.filter(function (x) { return x.featured; })[0];
    var box = document.getElementById("featured-project");
    if (!project) { box.innerHTML = ""; return; }

    box.innerHTML =
      '<article class="featured">' +
        "<div>" +
          '<p class="featured-kicker">' + esc(t("projects.featured")) + (project.year ? " — " + esc(project.year) : "") + "</p>" +
          "<h3>" + esc(project.name) + "</h3>" +
          '<p class="featured-summary">' + esc(p(project.summary)) + "</p>" +
          '<button class="btn btn-primary" type="button" data-project="' + project.id + '">' + esc(t("projects.readStory")) + "</button>" +
        "</div>" +
        (project.metrics ? metricsHtml(project.metrics) : "") +
      "</article>";
  }

  /* ---------- Filtreler ---------- */
  function renderFilters() {
    var t = window.I18N.t;
    var list = window.CONTENT.projects.filter(function (x) { return !x.featured; });
    var counts = { all: list.length };
    list.forEach(function (x) { counts[x.status] = (counts[x.status] || 0) + 1; });

    var keys = ["all"].concat(STATUS_ORDER.filter(function (s) { return counts[s]; }));
    document.getElementById("project-filters").innerHTML = keys.map(function (k) {
      var label = k === "all" ? t("projects.all") : t("status." + k);
      return '<button type="button" class="filter" data-filter="' + k + '" aria-pressed="' + (k === currentFilter) + '">' +
        esc(label) + '<span class="count">' + counts[k] + "</span></button>";
    }).join("");
  }

  /* ---------- Proje listesi ---------- */
  function renderList() {
    var p = window.I18N.pick;
    var list = window.CONTENT.projects
      .filter(function (x) { return !x.featured; })
      .sort(function (a, b) { return STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status); });

    document.getElementById("project-list").innerHTML = list.map(function (x) {
      return '<li data-status="' + x.status + '">' +
        '<button type="button" class="project-row" data-project="' + x.id + '" aria-haspopup="dialog">' +
          '<span class="project-name">' + esc(x.name) + "</span>" +
          '<span class="project-summary">' + esc(p(x.summary)) + "</span>" +
          statusTag(x.status) +
          '<span class="project-tech">' + esc(x.tech.join(", ")) + "</span>" +
        "</button></li>";
    }).join("") + '<li class="project-empty" hidden>' + esc(window.I18N.t("projects.empty")) + "</li>";

    applyFilter();
  }

  function applyFilter() {
    var items = document.querySelectorAll("#project-list li[data-status]");
    var visible = 0;
    items.forEach(function (li) {
      var show = currentFilter === "all" || li.getAttribute("data-status") === currentFilter;
      li.hidden = !show;
      if (show) visible++;
    });
    document.querySelector("#project-list .project-empty").hidden = visible > 0;
    document.querySelectorAll("#project-filters .filter").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === currentFilter));
    });
  }

  /* ---------- Detay paneli ---------- */
  function openProject(id, trigger) {
    var t = window.I18N.t, p = window.I18N.pick;
    var x = window.CONTENT.projects.filter(function (pr) { return pr.id === id; })[0];
    if (!x) return;
    lastTrigger = trigger;

    var html = '<p class="dialog-status">' + statusTag(x.status) + "</p>" +
      '<h2 id="dialog-title">' + esc(x.name) + "</h2>" +
      '<p class="dialog-summary">' + esc(p(x.summary)) + "</p>";

    if (x.metrics) html += metricsHtml(x.metrics);

    if (x.story) {
      html += "<h3>" + esc(t("projects.readStory")) + '</h3><ol class="story">' +
        p(x.story).map(function (s) { return "<li><span>" + esc(s) + "</span></li>"; }).join("") + "</ol>";
    } else if (x.details) {
      html += "<h3>" + esc(t("projects.details")) + '</h3><ul class="dialog-points">' +
        p(x.details).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
    }

    html += "<h3>" + esc(t("projects.tech")) + '</h3><ul class="tech-list">' +
      x.tech.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";

    if (x.links && x.links.length) {
      html += '<div class="dialog-links">' + x.links.map(function (l, i) {
        return '<a class="btn ' + (i === 0 ? "btn-primary" : "btn-ghost") + '" href="' + esc(l.url) +
          '" target="_blank" rel="noopener">' + esc(p(l.label)) + "</a>";
      }).join("") + "</div>";
    } else {
      html += '<p class="dialog-links dialog-nolink">' + esc(t("projects.noLink")) + "</p>";
    }

    document.getElementById("dialog-content").innerHTML = html;
    document.getElementById("dialog-content").scrollTop = 0;
    dialog.showModal();
    document.body.classList.add("is-locked");
  }

  function init() {
    dialog = document.getElementById("project-dialog");

    // Tek bir dinleyici: hem öne çıkan düğmesi hem de satırlar için
    document.getElementById("projects").addEventListener("click", function (e) {
      var opener = e.target.closest("[data-project]");
      if (opener) { openProject(opener.getAttribute("data-project"), opener); return; }
      var filter = e.target.closest("[data-filter]");
      if (filter) { currentFilter = filter.getAttribute("data-filter"); applyFilter(); }
    });

    document.getElementById("dialog-close").addEventListener("click", function () { dialog.close(); });
    // Karanlık alana tıklanınca kapat
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () {
      document.body.classList.remove("is-locked");
      if (lastTrigger) lastTrigger.focus();
    });

    render();
    document.addEventListener("langchange", render);
  }

  function render() {
    renderFeatured();
    renderFilters();
    renderList();
  }

  return { init: init, open: openProject };
})();
