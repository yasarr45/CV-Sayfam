# Faz 1 — Araştırma Raporu ve Bilgi Envanteri

Tarih: 2 Aralık 2026

## Erişim durumu

| Kaynak | Durum |
|---|---|
| https://yasarbilgii.com.tr (ana sayfa) | Okundu |
| https://yasarbilgii.com.tr/hakkimda.php | Okundu |
| https://yasarbilgii.com.tr/projeler.php | Okundu |
| https://www.yasarbilgii.com/ | **Erişilemedi** (sunucu cevap vermedi / alan adı çözülemedi). Bu adresten bilgi alınmadı. |
| https://github.com/yasarr45 (profil sayfası) | **Okunamadı** (GitHub otomatik erişimi engelledi) |
| GitHub herkese açık API (`/users/yasarr45/repos`) | Okundu: 2 herkese açık depo |
| LinkedIn profil içeriği | Okunmadı; sadece bağlantı mevcut siteden doğrulandı |

## Doğrulanmış bilgiler (mevcut siteden)

**Kimlik**
- Ad: Yaşar Bilgi — Mevcut sitede unvan "Mobile & Software Developer".
- Yeni sitede talimat gereği "Yazılım ve bulut bilişim öğrencisi" kullanıldı.

**Eğitim**
- Burdur Mehmet Akif Ersoy Üniversitesi, Teknik Bilimler MYO, Bulut Bilişim Operatörlüğü (2 yıllık ön lisans, devam ediyor). Sitede başlangıç yılı yok; 2025 ve 3+1 bilgisi senin verdiğin bilgiden.
- Lise: sitede alan (bilişim/yazılım) var, okul adı yok. Okul adı senin verdiğin bilgiden.

**Deneyim**
- Sarıgöl Belediyesi Bilgi İşlem — 12. sınıf stajı.

**Sertifikalar / eğitimler** (tarihsiz)
- Temel Bilgisayar Kullanımı — Boğaziçi Üniversitesi
- Siber Güvenliğe Giriş — BTK Akademi

**Sosyal bağlantılar**
- GitHub: https://github.com/yasarr45 ✔
- LinkedIn: https://www.linkedin.com/in/yaşar-bilgi-7b0564419 ✔ (sitede bulundu)
- Instagram: https://www.instagram.com/yasar.bilgii/ ✔
- E-posta: **sitede bulunamadı** → boş bırakıldı. Telefon da yok.

**Yetenekler (sitede listelenen)**
HTML, CSS, JavaScript, PHP, Laravel, Python, React/TypeScript, SQL/MySQL, YOLOv8, FastAPI, Git/GitHub, Linux, Arduino, ESP32, WordPress, Tailwind CSS, Supabase, REST API, Gemini/Claude API, Roboflow, pandas, Canva. Site, Python/SQL/Git'in hâlâ öğrenme aşamasında olduğunu belirtiyor.

## Projeler — gerçek durum

| Proje | Durum | Kaynak | Not |
|---|---|---|---|
| DevreKutusu | Yayında | Site | Demo bağlantısı var |
| DosyaKutusu | Yayında | Site | Senin listende de var |
| HazırBelge | Yayında | Site | Senin listende "fikir" gibi anlatılmış, sitede çalışıyor |
| Sırada | Yayında | Site | |
| Kariyo CV (= CV Oluşturucu) | Yayında | Site | |
| QR Menu Pro | Yayında | Site | **Uyarı:** "Tam ekran" bağlantısı 127.0.0.1:4100'e gidiyor, ziyaretçiler açamaz |
| MAKÜpix2d | Yayında (v1.0) | Site | |
| Doküman Yorumlayıcı | Yakında | Site | |
| LeafTech | Geliştiriliyor | Site + sen | TEKNOFEST 2026; teknik detaylar ve ÖDR 77 senin verdiğin bilgiden |
| TARMEK web sitesi | — | GitHub | LeafTech ekibine ait TEKNOFEST web sitesi deposu; LeafTech'in bağlantısı olarak eklendi |
| Nexus | Geliştiriliyor | GitHub (`nexus-social-forum`) | Sitede "Nexus" detaysız. "Nexus Team Sohbet" adı doğrulanamadı |
| NoteMax | Durum belirtilmemiş | Site | Supabase |
| NAYAR | Fikir/Planlama | Sadece sen | Sitede yok. Sitede benzer bir "Jarvis" masaüstü asistanı var — aynı proje mi? |
| YADA AI | Fikir | Sadece sen | Sitede yok, durumu doğrulanamadı |
| Python Compainer / HTML Compainer | — | — | **Sitede ve GitHub'da bulunamadı.** Yeni siteye eklenmedi |
| Jarvis, Design Lab, Bilgi Aile Paneli, Tarım Platformu, Harita Sistemi, CodeOpen | Çeşitli | Site | Yeni siteye eklenmedi; istersen content.js'e eklenebilir |

## Eksik / çelişkili bilgiler

1. E-posta adresi yok — iletişim bölümünde sadece sosyal bağlantılar var.
2. Sertifika tarihleri yok.
3. Mevcut sitede unvan "Mobile & Software Developer"; senin talimatın "öğrenci". Yeni sitede öğrenci kimliği kullanıldı.
4. NAYAR ↔ Jarvis ilişkisi belirsiz.
5. Docker, Godot, Android Studio, Next.js sitede listelenmiyor; "öğreniliyor/temel" olarak eklendi.
6. Mevcut sitede kişisel CV PDF'i yok. Yeni sitede doğrulanmış bilgilerden üretilmiş bir CV PDF'i var: `assets/cv/yasar-bilgi-cv.pdf`. Kendi CV'n varsa aynı adla değiştir.
7. GitHub deposu: talimatta `yasarbilgii/my-journey` yazıyor ama GitHub kullanıcı adın `yasarr45`. README'deki komutlar `yasarr45` ile yazıldı.

## Mevcut site — tasarım analizi
- PHP + Apache, çok sayfalı yapı; emoji ikonlu proje kartları, üç CTA'lı hero.
- Geliştirilebilir: tek sayfalık hikâye akışı yok, proje durumları kart içinde dağınık, yetenek seviyeleri görünmüyor, İngilizce sürüm yok.
- Yeni sitede: tek sayfa keşif yapısı, durum filtreli proje listesi, seviye göstergeli yetenekler, TR/EN.
- Mevcut sitenin metinleri ve görselleri birebir kopyalanmadı; bilgiler yeniden yazıldı.
