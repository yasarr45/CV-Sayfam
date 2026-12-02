/* =====================================================================
   animations.js — SİNEMATİK GİRİŞ VE KAYDIRMA ANİMASYONLARI
   ---------------------------------------------------------------------
   1) Giriş: siyah sahnede slogan kelime kelime belirir, sonra perde
      yukarı kalkar ve hero açılır. Oturum başına bir kez gösterilir.
   2) Kaydırma: bölüm başlıkları ve zaman çizelgeleri ekrana girince
      .is-in sınıfı alır; asıl hareket animations.css'te tanımlı.
   ===================================================================== */

window.Animations = (function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var introTimers = [];
  var introDone = false;

  /* ---------- 1) Giriş sahnesi ---------- */
  function runIntro(onDone) {
    var intro = document.getElementById("intro");
    var seen = false;
    try { seen = sessionStorage.getItem("journey-intro") === "1"; } catch (e) {}

    // Hareket azaltılmışsa veya bu oturumda görüldüyse direkt geç
    if (reduceMotion || seen) {
      intro.hidden = true;
      onDone();
      return;
    }

    document.body.classList.add("is-locked");
    var lineEl = document.getElementById("intro-line");
    var words = window.CONTENT.profile.slogan.split(" ");
    lineEl.innerHTML = words.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");

    var spans = lineEl.querySelectorAll(".w");
    // Web Animations API: CSS keyframe'lerine JS'ten zaman vermenin kolay yolu
    spans.forEach(function (s, i) {
      s.animate(
        [{ opacity: 0, transform: "translateY(0.4em)", filter: "blur(6px)" },
         { opacity: 1, transform: "none", filter: "blur(0)" }],
        { duration: 700, delay: 250 + i * 170, easing: "cubic-bezier(0.16,1,0.3,1)", fill: "forwards" }
      );
    });
    var nameEl = intro.querySelector(".intro-name");
    nameEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 250 + words.length * 170 + 200, fill: "forwards" });

    var finish = function () { endIntro(intro, onDone); };
    introTimers.push(setTimeout(finish, 250 + words.length * 170 + 1500));

    document.getElementById("intro-skip").addEventListener("click", finish);
    document.addEventListener("keydown", function onKey(e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        document.removeEventListener("keydown", onKey);
        finish();
      }
    });
  }

  function endIntro(intro, onDone) {
    if (introDone) return;
    introDone = true;
    introTimers.forEach(clearTimeout);
    try { sessionStorage.setItem("journey-intro", "1"); } catch (e) {}

    // Perde yukarı kalkar
    var anim = intro.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
      { duration: 900, easing: "cubic-bezier(0.65,0,0.35,1)", fill: "forwards" }
    );
    setTimeout(onDone, 250); // hero, perde kalkarken açılmaya başlar
    anim.onfinish = function () {
      intro.hidden = true;
      document.body.classList.remove("is-locked");
    };
  }

  /* ---------- 2) Kaydırmayla tetiklenen görünme ---------- */
  function observeReveals() {
    var targets = document.querySelectorAll(".chapter-head, .timeline");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target); // sadece bir kez oynat
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });

    targets.forEach(function (el) { io.observe(el); });
  }

  function init() {
    observeReveals();
    runIntro(function () {
      document.getElementById("beginning").classList.add("is-in");
    });
  }

  return { init: init, observeReveals: observeReveals };
})();
