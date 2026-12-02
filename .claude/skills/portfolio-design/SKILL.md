---
name: portfolio-design
description: My Journey portfolyosunun görsel tasarım kuralları. Yeni bölüm, bileşen veya stil eklerken ya da mevcut görünümü değiştirirken kullan.
---

# Portfolio Design — My Journey

## Kimlik
- Tarz: minimal, sinematik, "yolculuk" metaforu. Tek akılda kalan öğe: sol kenardaki yolculuk çizgisi ve elmas duraklar.
- Ziyaretçi bir haritada ilerliyor gibi hissetmeli: her bölüm bir durak (00–07).

## Renkler (css/variables.css)
| Token | Hex | Kullanım |
|---|---|---|
| --midnight | #071226 | Koyu tema zemini |
| --deep | #0D1E3A | Yüzeyler (öne çıkan proje bloğu) |
| --black | #000000 | Sadece giriş sahnesi |
| --white | #F4F7FB | Metin / açık tema zemini |
| --glacier | #8EC5FF | Tek vurgu rengi (açık temada #1F5FBF) |
| --fog | #8A9BB8 | İkincil metin |

Kurallar:
- Vurgu rengi tek: açık mavi. İkinci bir vurgu rengi ekleme.
- Neon parıltı, gradyan buton, glow gölge yok.
- Renkleri asla doğrudan yazma; her zaman `var(--...)` kullan.

## Tipografi
- Başlık: Bricolage Grotesque (300 hafif, 500 orta). Büyük boyutlarda negatif harf aralığı.
- Metin: Instrument Sans 400/500/600.
- Bölüm numaraları: dış çizgili (stroke) dev rakamlar, tabular-nums.
- Büyük harfli (ALL CAPS) etiket kullanma. Başlıkta tek kelimeyi farklı renge boyama.
- Satır uzunluğu en fazla ~70 karakter (`--measure`).

## Yapısal öğeler
- Elmas (45° döndürülmüş kare) = durak. Sadece yolculuk çizgisi, başlık çizgisi sonu ve zaman çizelgesinde.
- Numara (01, 02…) sadece gerçekten sıralı içerikte: bölümler, hedefler, proje hikâyesi adımları.
- Proje durum şekli anlam taşır: dolu kare = yayında, yuvarlak = yakında, yarım kare = geliştiriliyor, kesik çizgili = fikir.
- Kart yığını yerine satır listeleri ve ince çizgiler tercih et.

## Boşluk
8px tabanlı ölçek: `--s-1` (8px) … `--s-8` (160px). Bölümler arası `--s-7`.

## Yeni bölüm eklerken
1. index.html'e `<section class="chapter" id="..." data-num="08" data-key="ch.xxx">` ekle.
2. i18n.js'e `ch.xxx` ve `ch.xxx.d` metinlerini iki dilde ekle.
3. Navigasyon otomatik güncellenir (navigation.js bölümleri kendisi bulur).
