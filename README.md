# My Journey — Yaşar Bilgi

> Every journey begins with a single step.

Yaşar Bilgi'nin kişisel portfolyosu: eğitimini, yeteneklerini ve projelerini bir yolculuk olarak anlatan tek sayfalık, sinematik bir web deneyimi.

- Sadece **HTML5, CSS3 ve Vanilla JavaScript**. npm, framework veya backend yok.
- `index.html` dosyasına çift tıklayarak doğrudan açılır.
- Türkçe ve İngilizce, koyu ve açık tema.

## Dosya yapısı ve görevleri

```
portfolio/
├── index.html            Sayfa iskeleti: bölümler, menü, panel. İçerik JS ile doldurulur.
├── README.md             Bu dosya
├── robots.txt            Arama motorlarına izin + sitemap adresi
├── sitemap.xml           Site haritası (TR ve EN adresleri)
├── CNAME                 GitHub Pages için özel alan adı
├── .nojekyll             GitHub Pages'in dosyaları Jekyll ile işlememesi için
│
├── css/
│   ├── variables.css     Tasarım sistemi: renkler, yazı tipleri, boşluklar, tema
│   ├── style.css         Düzen ve bileşenler
│   ├── animations.css    Giriş, hero, başlık ve zaman çizelgesi animasyonları
│   └── responsive.css    Tablet, telefon ve yazdırma uyarlamaları
│
├── js/
│   ├── content.js        ★ TÜM KİŞİSEL BİLGİLER BURADA ★
│   ├── i18n.js           Arayüz metinleri (TR/EN) ve dil değiştirme
│   ├── navigation.js     Yolculuk çizgisi, Keşfet paneli, aktif bölüm, ilerleme
│   ├── animations.js     Sinematik giriş ve kaydırmayla tetiklenen görünmeler
│   ├── projects.js       Öne çıkan proje, durum filtreleri, detay paneli
│   └── main.js           Başlangıç: bölümleri çizer, tema/dil düğmeleri
│
├── assets/
│   ├── images/og-image.png   Sosyal medya paylaşım görseli (1200×630)
│   ├── icons/favicon.svg     Tarayıcı sekmesi simgesi
│   ├── cv/yasar-bilgi-cv.pdf İndirilebilir CV
│   └── fonts/                (boş) Fontları yerelde barındırmak istersen
│
├── docs/ARASTIRMA.md     Faz 1 araştırma raporu ve bilgi envanteri
└── .claude/skills/       Proje için Claude Skills kuralları
```

## Bilgilerini güncellemek

Sadece **`js/content.js`** dosyasını düzenle. HTML'e dokunman gerekmez.

Örnek — yeni sertifika eklemek:

```js
certificates: [
  { title: { tr: "Bulut Bilişime Giriş", en: "Intro to Cloud" }, issuer: "BTK Akademi", date: "2026" },
  ...
]
```

Örnek — e-postayı göstermek: `profile.email: "ornek@alanadi.com"` yazman yeterli; "E-posta gönder" düğmesi kendiliğinden çıkar.

Yetenek seviyeleri: `learning` (Öğreniliyor), `basic` (Temel), `intermediate` (Orta), `advanced` (İleri).
Proje durumları: `live`, `soon`, `dev`, `idea`. `featured: true` olan proje büyük hikâye bloğu olarak gösterilir.

**CV:** `assets/cv/yasar-bilgi-cv.pdf` siteden doğrulanan bilgilerle üretildi. Kendi CV'n varsa aynı adla üzerine kaydet.

## Önemli fonksiyonlar

| Fonksiyon | Dosya | Ne yapar |
|---|---|---|
| `I18N.t(key)` | i18n.js | Arayüz metnini seçili dilde döndürür |
| `I18N.pick({tr,en})` | i18n.js | content.js'teki çok dilli alandan doğru dili seçer |
| `I18N.setLang(lang)` | i18n.js | Dili değiştirir, `langchange` olayı yayınlar; her şey yeniden çizilir |
| `Navigation.update()` | navigation.js | Kaydırma konumuna göre aktif bölümü ve ilerlemeyi günceller |
| `Animations.runIntro()` | animations.js | Giriş sahnesini oynatır (oturumda bir kez) |
| `Projects.open(id)` | projects.js | Proje detay panelini açar |
| `renderAll()` | main.js | Tüm içerik bölümlerini content.js'ten yeniden üretir |

## Yerelde çalıştırma

`index.html` dosyasına çift tıkla. Ya da VS Code'da **Live Server** eklentisiyle aç.

## GitHub'a yükleme

> Talimatta depo `yasarbilgii/my-journey` olarak geçiyor; GitHub kullanıcı adın `yasarr45` olduğu için komutlar onunla yazıldı. Farklı bir hesap kullanıyorsan adresi değiştir.

1. GitHub'da **New repository** → ad: `my-journey` → Public → README ekleme → Create.
2. Proje klasöründe terminal aç:

```bash
git init
git add .
git commit -m "My Journey portfolyosunun ilk sürümü"
git branch -M main
git remote add origin https://github.com/yasarr45/my-journey.git
git push -u origin main
```

Sonraki güncellemeler için:

```bash
git add .
git commit -m "Yeni proje eklendi"
git push
```

## Yayınlama

### A) GitHub Pages (ücretsiz)

1. Depo → **Settings → Pages**.
2. Source: **Deploy from a branch** → Branch: `main` / `/(root)` → Save.
3. 1–2 dakika sonra site `https://yasarr45.github.io/my-journey/` adresinde açılır.
4. **Özel alan adı:** Pages ayarında *Custom domain* alanına `yasarbilgii.com.tr` yaz (depodaki `CNAME` dosyası bunu zaten içeriyor).
5. Alan adı panelinde (DNS) şu kayıtları ekle:

| Tür | Ad | Değer |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | yasarr45.github.io |

6. DNS yayılınca (birkaç saat sürebilir) **Enforce HTTPS** kutusunu işaretle.

### B) Vercel

1. vercel.com → GitHub ile giriş → **Add New → Project** → `my-journey` deposunu seç.
2. Framework Preset: **Other**. Build Command: boş. Output Directory: `./` (kök).
3. **Deploy**. Site `my-journey-xxx.vercel.app` adresinde açılır.
4. Project → **Settings → Domains** → `yasarbilgii.com.tr` ekle. Vercel'in gösterdiği A / CNAME kayıtlarını DNS paneline gir.
5. Her `git push` sonrası otomatik yeniden yayınlanır. GitHub Pages kullanıyorsan `CNAME` dosyası Vercel'i etkilemez.

### C) Cloudflare Pages

1. dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git** → depoyu seç.
2. Framework preset: **None**. Build command: boş. Build output directory: `/`.
3. **Save and Deploy** → `my-journey.pages.dev`.
4. **Custom domains** → `yasarbilgii.com.tr`. Alan adı Cloudflare'de ise DNS otomatik ayarlanır; değilse gösterilen CNAME kaydını ekle.

> Alan adını aynı anda yalnızca bir servise yönlendir. Şu an yasarbilgii.com.tr mevcut PHP siten tarafından kullanılıyor; yeni siteyi oraya taşımadan önce eski siteyi yedekle. Eski araçları (DosyaKutusu, HazırBelge vb.) korumak istiyorsan yeni portfolyoyu bir alt alan adına (ör. `journey.yasarbilgii.com.tr`) koyabilirsin; bu durumda `CNAME` dosyasını, `index.html` içindeki canonical/og adreslerini ve `sitemap.xml`'i güncelle.

## Test kontrol listesi

`.claude/skills/frontend-quality/SKILL.md` içinde. İlk sürümde test edilenler: masaüstü (1440px) ve mobil (390px) görünüm, konsol hataları (yok), Keşfet paneli, proje filtreleri ve detay paneli, yetenek filtresi, tema/dil değişimi, başa dön, CV bağlantısı, yatay taşma (yok).
