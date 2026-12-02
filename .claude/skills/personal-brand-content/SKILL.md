---
name: personal-brand-content
description: Yaşar Bilgi'nin kişisel marka içerik kuralları. content.js'e metin, proje, yetenek, deneyim veya sertifika eklerken ya da metin yazarken kullan.
---

# Personal Brand Content

## Kimlik
Yaşar Bilgi: yazılım ve bulut bilişim öğrencisi. Burdur MAKÜ Teknik Bilimler MYO, Bulut Bilişim Operatörlüğü (2025–, 3+1). Lise: Alaşehir Şehit Evren Kara MTAL, Bilişim Teknolojileri / Yazılım.

## Doğruluk kuralları (en önemli)
- Sahip olunmayan unvan YOK: "Senior", "Uzman", "Profesyonel AI Engineer", "Cloud Architect" yazma.
- Gerçek olmayan iş deneyimi, sertifika, e-posta veya sosyal hesap ekleme.
- Bilinmeyen tarih boş kalır (`date: ""`), uydurulmaz.
- Projenin durumu dürüst: `live` sadece çalışan bağlantı varsa. Fikirler `idea`.
- Yetenek seviyesi doğrulanmadan `advanced` yapılmaz. Bilinenler:
  React/Next.js temel, PHP temel, SQL temel, Python gelişmekte (learning), HTML/CSS/JS projelerde kullanılıyor, Git temel, İngilizce A2.
- Doğrulanmamış bilgi `verified: false` ile işaretlenir.

## Ses tonu
- Birinci tekil şahıs, sade, samimi ama profesyonel.
- Abartılı sıfat yok ("devrim niteliğinde", "en iyi"). Somut bilgi: ne yaptı, hangi teknoloji, sonuç ne.
- Öğrenci olmayı saklamaz: "Hâlâ öğreniyorum" bir güçtür.
- Düğme metinleri eylemi söyler: "CV'yi indir (PDF)", "Uygulamayı aç".

## Çok dillilik
Her metin `{ tr: "...", en: "..." }`. İngilizce çeviri birebir değil, doğal olsun. Sayılarda yerel biçim: TR 22.935 / EN 22,935.

## Proje hikâyesi şablonu (story)
Problem → Veri → Model/Çözüm → Servis/Ürün → Sonuç ve mevcut durum. Her adım tek cümle.
