/* =====================================================================
   i18n.js — ARAYÜZ METİNLERİ (buton, başlık, etiket) ve dil yönetimi
   ---------------------------------------------------------------------
   HTML'de data-i18n="anahtar" yazan her elemanın metni buradan gelir.
   Yeni bir dil eklemek için STRINGS içine yeni bir anahtar (ör. de) ekle.
   ===================================================================== */

window.I18N = (function () {
  var STRINGS = {
    tr: {
      "skip": "İçeriğe geç",
      "intro.skip": "Girişi atla",
      "nav.explore": "Keşfet",
      "nav.close": "Kapat",
      "nav.theme": "Tema değiştir",
      "nav.lang": "Switch to English",
      "nav.top": "Başa dön",
      "ch.beginning": "Başlangıç",
      "ch.about": "Hakkımda",
      "ch.education": "Eğitim",
      "ch.skills": "Yetenekler",
      "ch.projects": "Projeler",
      "ch.experience": "Deneyim",
      "ch.certificates": "Sertifikalar",
      "ch.contact": "İletişim",
      "ch.about.d": "Teknolojiyle tanışmam ve hedeflerim",
      "ch.education.d": "Liseden üniversiteye",
      "ch.skills.d": "Öğrendiklerim ve öğrenmeye devam ettiklerim",
      "ch.projects.d": "Fikirden ürüne",
      "ch.experience.d": "Gerçek çalışma ortamı",
      "ch.certificates.d": "Tamamladığım eğitimler",
      "ch.contact.d": "Yeni fikirler ve iş birlikleri",
      "hero.start": "Yolculuğa başla",
      "hero.projects": "Projeleri gör",
      "hero.scroll": "Aşağı kaydır",
      "about.interests": "İlgi alanlarım",
      "about.goals": "Gittiğim yön",
      "skills.intro": "Her teknolojiyi aynı seviyede göstermiyorum. Bir yeteneğe dokun, nerede kullandığımı gör.",
      "skills.all": "Tümü",
      "skills.hint": "Ayrıntı için bir yeteneğe dokun.",
      "level.learning": "Öğreniliyor",
      "level.basic": "Temel",
      "level.intermediate": "Orta",
      "level.advanced": "İleri",
      "group.frontend": "Frontend",
      "group.backend": "Backend",
      "group.database": "Veritabanı",
      "group.tools": "Araçlar",
      "group.technology": "Teknoloji",
      "group.language": "Dil",
      "projects.intro": "Bazıları yayında, bazıları hâlâ yolda. Her projenin gerçek durumunu yanında yazdım.",
      "projects.featured": "Öne çıkan proje hikâyesi",
      "projects.readStory": "Hikâyeyi oku",
      "projects.details": "Ayrıntılar",
      "projects.all": "Tümü",
      "projects.empty": "Bu durumda proje yok. Başka bir filtre seç.",
      "projects.tech": "Teknolojiler",
      "projects.noLink": "Henüz herkese açık bağlantı yok.",
      "status.live": "Yayında",
      "status.soon": "Yakında",
      "status.dev": "Geliştiriliyor",
      "status.idea": "Fikir / Planlama",
      "experience.intro": "Kısa ama önemli: ilk gerçek çalışma ortamım.",
      "certificates.intro": "Tamamladığım eğitimler. Yeni belgeler eklendikçe bu liste büyüyecek.",
      "certificates.nodate": "Tarih eklenecek",
      "contact.title": "Bir fikrin varsa, birlikte ilk adımı atalım.",
      "contact.text": "Proje önerileri, staj fırsatları veya sadece tanışmak için aşağıdaki kanallardan bana ulaşabilirsin.",
      "contact.cv": "CV'yi indir (PDF)",
      "contact.email": "E-posta gönder",
      "footer.built": "HTML, CSS ve JavaScript ile elle yazıldı.",
      "dialog.close": "Kapat"
    },
    en: {
      "skip": "Skip to content",
      "intro.skip": "Skip intro",
      "nav.explore": "Explore",
      "nav.close": "Close",
      "nav.theme": "Toggle theme",
      "nav.lang": "Türkçeye geç",
      "nav.top": "Back to top",
      "ch.beginning": "The beginning",
      "ch.about": "About me",
      "ch.education": "Education",
      "ch.skills": "Skills",
      "ch.projects": "Projects",
      "ch.experience": "Experience",
      "ch.certificates": "Certificates",
      "ch.contact": "Contact",
      "ch.about.d": "How I met technology, and where I'm heading",
      "ch.education.d": "From high school to university",
      "ch.skills.d": "What I've learned and keep learning",
      "ch.projects.d": "From idea to product",
      "ch.experience.d": "A real working environment",
      "ch.certificates.d": "Courses I've completed",
      "ch.contact.d": "New ideas and collaborations",
      "hero.start": "Start the journey",
      "hero.projects": "See projects",
      "hero.scroll": "Scroll down",
      "about.interests": "Interests",
      "about.goals": "Where I'm heading",
      "skills.intro": "Not every technology is at the same level. Tap a skill to see where I've used it.",
      "skills.all": "All",
      "skills.hint": "Tap a skill for details.",
      "level.learning": "Learning",
      "level.basic": "Basic",
      "level.intermediate": "Intermediate",
      "level.advanced": "Advanced",
      "group.frontend": "Frontend",
      "group.backend": "Backend",
      "group.database": "Database",
      "group.tools": "Tools",
      "group.technology": "Technology",
      "group.language": "Language",
      "projects.intro": "Some are live, some are still on the way. Each project shows its real status.",
      "projects.featured": "Featured project story",
      "projects.readStory": "Read the story",
      "projects.details": "Details",
      "projects.all": "All",
      "projects.empty": "No projects with this status. Pick another filter.",
      "projects.tech": "Technologies",
      "projects.noLink": "No public link yet.",
      "status.live": "Live",
      "status.soon": "Coming soon",
      "status.dev": "In development",
      "status.idea": "Idea / Planning",
      "experience.intro": "Short but meaningful: my first real workplace.",
      "certificates.intro": "Courses I've completed. This list grows as I add new ones.",
      "certificates.nodate": "Date to be added",
      "contact.title": "If you have an idea, let's take the first step together.",
      "contact.text": "Reach me through the channels below for project ideas, internships or just to say hello.",
      "contact.cv": "Download CV (PDF)",
      "contact.email": "Send an email",
      "footer.built": "Hand-written in HTML, CSS and JavaScript.",
      "dialog.close": "Close"
    }
  };

  // Kayıtlı dil > tarayıcı dili > Türkçe
  var lang = "tr";
  try {
    var saved = localStorage.getItem("journey-lang");
    if (saved && STRINGS[saved]) lang = saved;
    else if ((navigator.language || "").toLowerCase().indexOf("tr") !== 0) lang = "en";
  } catch (e) { /* localStorage kapalı olabilir */ }

  // t("anahtar") → arayüz metni
  function t(key) {
    return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.tr[key] || key;
  }

  // pick({tr, en}) → içerik metni (content.js içindeki çok dilli alanlar)
  function pick(value) {
    if (value == null) return "";
    if (typeof value === "string" || Array.isArray(value)) return value;
    return value[lang] != null ? value[lang] : value.tr;
  }

  // Sayfadaki data-i18n / data-i18n-label elemanlarını günceller
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-label")));
    });
  }

  function setLang(next) {
    if (!STRINGS[next]) return;
    lang = next;
    try { localStorage.setItem("journey-lang", next); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent("langchange", { detail: next }));
  }

  return {
    t: t, pick: pick, apply: apply, setLang: setLang,
    get lang() { return lang; }
  };
})();
