---
name: frontend-quality
description: My Journey için kod kalitesi, erişilebilirlik, SEO, performans ve test kontrol listesi. Bir değişikliği bitirmeden veya yayınlamadan önce kullan.
---

# Frontend Quality

## Teknoloji sınırları
- Sadece HTML5, CSS3, Vanilla JavaScript. npm, framework, backend yok.
- `index.html` doğrudan çift tıkla açılabilmeli (file://). Bu yüzden ES module (`type="module"`) KULLANMA; dosyalar sırayla `<script>` ile yüklenir ve `window.X` üzerinden konuşur.
- Yükleme sırası: content.js → i18n.js → navigation.js → animations.js → projects.js → main.js.

## Kod
- Her dosyanın başında görevini anlatan yorum bloğu.
- HTML'e veri yazarken `esc()` ile kaçış yap.
- localStorage/sessionStorage her zaman try/catch içinde.
- Kaydırma dinleyicisi `passive: true` + requestAnimationFrame ile.

## Erişilebilirlik (WCAG)
- Tüm etkileşimler `<button>` veya `<a>`; div'e tıklama olayı bağlama.
- Görünür odak halkası (`:focus-visible`) kaldırılmaz.
- Modal/panel: Esc ile kapanır, odak içeride kalır, kapanınca açan düğmeye döner.
- Filtre düğmeleri `aria-pressed`, aktif bölüm `aria-current`.
- Kontrast: metin en az 4.5:1. Vurgu mavisi açık temada #1F5FBF.
- `prefers-reduced-motion` desteklenir.
- "İçeriğe geç" bağlantısı ilk odaklanan eleman.

## SEO
- Tek `<h1>` (hero sloganı), her bölüm `<h2>`.
- title, description, canonical, hreflang, Open Graph, Twitter card, JSON-LD Person.
- robots.txt ve sitemap.xml alan adıyla güncel.

## Test kontrol listesi
- [ ] Konsolda hata yok (Chrome DevTools → Console)
- [ ] 1440px, 1024px, 768px, 390px genişlikte yatay kaydırma yok
- [ ] Keşfet paneli: aç, bölüme git, Esc ile kapat
- [ ] Proje filtreleri ve detay paneli çalışıyor
- [ ] Yetenek filtresi ve ayrıntı satırı çalışıyor
- [ ] Tema ve dil değişimi, sayfa yenilenince hatırlanıyor
- [ ] CV indirme bağlantısı dosyayı indiriyor
- [ ] Başa dön düğmesi çalışıyor
- [ ] Klavye ile (Tab) tüm sayfa gezilebiliyor
- [ ] Lighthouse: Performance, Accessibility, SEO ≥ 90

## Performans
- Görseller WebP/PNG, `loading="lazy"` (hero dışındakiler).
- Yazı tipleri `display=swap`.
- Animasyon sadece transform/opacity.
