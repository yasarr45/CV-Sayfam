---
name: cinematic-motion
description: My Journey sitesinde animasyon ve geçiş kuralları. Giriş sahnesi, kaydırma animasyonu veya mikro etkileşim eklerken/değiştirirken kullan.
---

# Cinematic Motion

## Prensip
Sinematik = az ama yerinde. Sayfada tek büyük sahne var: giriş + hero açılışı. Geri kalan hareket ya bölüm başlığının belirmesi ya da kullanıcının bir eylemine verilen cevaptır.

## Mevcut hareketler
| Hareket | Nerede | Dosya |
|---|---|---|
| Slogan kelime kelime belirir, perde yukarı kalkar | Giriş (oturumda 1 kez) | animations.js `runIntro` |
| Başlık satırları maskeden yükselir, yol çizilir | Hero | animations.css `.hero.is-in` |
| Dev numara + başlık belirir, çizgi soldan çizilir | Her bölüm başlığı | `.chapter-head.is-in` |
| Dikey çizgi yukarıdan aşağı çizilir | Zaman çizelgesi | `.timeline.is-in` |
| Panel sağdan kayar | Proje detayı | `dialog-in` |
| Listeler sırayla gelir | Keşfet paneli | `explore-in` |

## Zamanlama
- Yumuşak çıkış: `--ease-out` cubic-bezier(0.16, 1, 0.3, 1)
- Hızlı geri bildirim 180ms, orta 420ms, sahne 900–1400ms.
- Gecikmeler arası ~120ms. 6'dan fazla elemanı sıralı animasyonla gösterme.

## Kurallar
- Her kartın tek tek "fade-up" ile gelmesi YASAK. Kaydırma animasyonu sadece `.chapter-head` ve `.timeline`.
- Animasyon sadece `transform` ve `opacity` ile (performans). `width/top/left` animasyonu yapma.
- `prefers-reduced-motion: reduce` aktifse her şey anında görünür; giriş atlanır.
- JS çalışmazsa içerik görünür kalmalı: başlangıç gizleme durumları `.js` sınıfına bağlı.
- Giriş her zaman atlanabilir: "Girişi atla" düğmesi, Esc, Enter, Space.

## Yeni animasyon eklerken
1. Başlangıç durumunu `.js .eleman { ... }` olarak yaz.
2. Bitiş durumunu `.eleman.is-in { ... transition }` olarak yaz.
3. Elemanı animations.js `observeReveals` içindeki seçiciye ekle.
