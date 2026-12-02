/* =====================================================================
   content.js — SİTENİN TÜM İÇERİĞİ BURADA
   ---------------------------------------------------------------------
   Bilgilerini güncellemek için sadece bu dosyayı düzenlemen yeterli.
   HTML'e dokunmana gerek yok; diğer JS dosyaları içeriği buradan okur.

   Çok dilli metinler şu biçimde yazılır:  { tr: "Türkçe", en: "English" }
   Tek dilli (çevrilmeyen) metinler düz string olabilir: "FastAPI"

   Yetenek seviyeleri (level):
     "learning"     → Öğreniliyor
     "basic"        → Temel
     "intermediate" → Orta
     "advanced"     → İleri

   Proje durumları (status):
     "live"  → Yayında        (çalışan demo bağlantısı var)
     "soon"  → Yakında        (sitede duyurulmuş, henüz açılmamış)
     "dev"   → Geliştiriliyor (aktif geliştirme / araştırma)
     "idea"  → Fikir / Planlama

   "verified": false olan kayıtlar, mevcut sitede doğrulanamamış ve
   yalnızca senin verdiğin bilgiye dayanan içeriklerdir. Sitede küçük bir
   "doğrulanmadı" notu ile gösterilmezler; bu alan senin takibin içindir.
   ===================================================================== */

window.CONTENT = {

  /* ---------------- KİŞİSEL BİLGİLER ---------------- */
  profile: {
    name: "Yaşar Bilgi",
    domain: "yasarbilgii.com.tr",
    url: "https://yasarbilgii.com.tr",
    role: {
      tr: "Yazılım ve bulut bilişim öğrencisi",
      en: "Software and cloud computing student"
    },
    slogan: "Every journey begins with a single step.",
    // E-posta mevcut sitede bulunamadı. Eklemek istersen tırnak içine yaz.
    email: "",
    cv: "assets/cv/yasar-bilgi-cv.pdf",
    socials: [
      { name: "GitHub",    handle: "yasarr45",     url: "https://github.com/yasarr45" },
      { name: "LinkedIn",  handle: "Yaşar Bilgi",  url: "https://www.linkedin.com/in/ya%C5%9Far-bilgi-7b0564419" },
      { name: "Instagram", handle: "@yasar.bilgii", url: "https://www.instagram.com/yasar.bilgii/" },
      { name: "Web",       handle: "yasarbilgii.com.tr", url: "https://yasarbilgii.com.tr" }
    ]
  },

  /* ---------------- 01 — HAKKIMDA ---------------- */
  about: {
    lead: {
      tr: "Bilgisayarla tanışmam merakla başladı; bugün bu merakı gerçek insanların kullanabileceği ürünlere dönüştürmeye çalışıyorum.",
      en: "It started with curiosity about computers. Today I try to turn that curiosity into products real people can use."
    },
    paragraphs: {
      tr: [
        "Lisede Bilişim Teknolojileri alanının yazılım dalında ilk kodlarımı yazdım. 12. sınıfta Sarıgöl Belediyesi Bilgi İşlem biriminde yaptığım staj, teknolojinin günlük işleri nasıl taşıdığını ilk kez yakından görmemi sağladı.",
        "2025'ten beri Burdur Mehmet Akif Ersoy Üniversitesi'nde Bulut Bilişim Operatörlüğü okuyorum. Okulla paralel olarak web araçları, belge çözümleri ve yapay zekâ destekli görüntü işleme üzerine kişisel projeler geliştiriyorum.",
        "Hâlâ öğreniyorum ve bunu saklamıyorum: her proje, bir sonraki adım için öğrendiğim bir şey."
      ],
      en: [
        "I wrote my first code in high school, in the software branch of the Information Technologies programme. An internship at the IT department of Sarıgöl Municipality in 12th grade was my first close look at how technology carries everyday work.",
        "Since 2025 I have been studying Cloud Computing Operation at Burdur Mehmet Akif Ersoy University. Alongside school I build personal projects: web tools, document utilities and AI-based image analysis.",
        "I am still learning, and I say so openly: every project teaches me something for the next step."
      ]
    },
    interests: {
      tr: ["Yazılım geliştirme", "Bulut bilişim", "Yapay zekâ", "Web teknolojileri", "Veritabanı sistemleri", "Bilgisayar sistemleri", "Otomasyon", "Nesnelerin interneti", "Dijital ürün geliştirme"],
      en: ["Software development", "Cloud computing", "Artificial intelligence", "Web technologies", "Database systems", "Computer systems", "Automation", "Internet of Things", "Digital product development"]
    },
    goals: {
      tr: [
        "Yazılım ve bulut bilişim alanlarında uzmanlaşmak",
        "Yapay zekâ destekli yazılımlar geliştirmek",
        "Gerçek problemlere çözüm sunan projeler üretmek",
        "Yazılım mimarisi ve modern teknolojilerde derinleşmek",
        "İlerleyen süreçte yapay zekâ mühendisliği alanında çalışmak"
      ],
      en: [
        "Specialise in software and cloud computing",
        "Build AI-assisted software",
        "Ship projects that solve real problems",
        "Go deeper into software architecture and modern technologies",
        "Work in AI engineering in the long run"
      ]
    }
  },

  /* ---------------- 02 — EĞİTİM (eskiden yeniye) ---------------- */
  education: [
    {
      period: { tr: "Lise", en: "High school" },
      title: { tr: "Bilişim Teknolojileri — Yazılım Dalı", en: "Information Technologies — Software Branch" },
      place: "Alaşehir Şehit Evren Kara Mesleki ve Teknik Anadolu Lisesi",
      text: {
        tr: "Programlamanın temellerini, web teknolojilerini ve bilgisayar sistemlerini öğrendiğim; yazılımı meslek olarak seçtiğim yer.",
        en: "Where I learned programming basics, web technologies and computer systems, and chose software as a career."
      }
    },
    {
      period: { tr: "2025 — devam ediyor", en: "2025 — present" },
      title: { tr: "Bulut Bilişim Operatörlüğü (Ön lisans)", en: "Cloud Computing Operation (Associate degree)" },
      place: "Burdur Mehmet Akif Ersoy Üniversitesi — Teknik Bilimler MYO",
      text: {
        tr: "2 yıllık, 3+1 modelinde bir program: son dönemi işletmede uygulamalı eğitimle geçecek. Bulut sistemleri, ağ ve sistem yönetimi üzerine çalışıyorum.",
        en: "A two-year programme in the 3+1 model, with the final term spent in workplace training. I focus on cloud systems, networking and system administration."
      }
    }
  ],

  /* ---------------- 03 — YETENEKLER ---------------- */
  // group: frontend | backend | database | tools | technology | language
  skills: [
    { name: "HTML",        group: "frontend",   level: "intermediate", note: { tr: "Kişisel sitem ve tüm web araçlarımda kullanıyorum.", en: "Used in my website and all my web tools." } },
    { name: "CSS",         group: "frontend",   level: "intermediate", note: { tr: "Arayüzlerimin tamamı; responsive düzenler dahil.", en: "All my interfaces, including responsive layouts." } },
    { name: "JavaScript",  group: "frontend",   level: "intermediate", note: { tr: "DosyaKutusu, Sırada ve HazırBelge gibi araçlarda Vanilla JS.", en: "Vanilla JS in tools like DosyaKutusu, Sırada and HazırBelge." } },
    { name: "React",       group: "frontend",   level: "basic",        note: { tr: "Kariyo CV ve QR Menu Pro arayüzleri.", en: "Kariyo CV and QR Menu Pro interfaces." } },
    { name: "Next.js",     group: "frontend",   level: "basic",        note: { tr: "Temel düzeyde deneyim.", en: "Basic experience." } },
    { name: "TypeScript",  group: "frontend",   level: "learning",     note: { tr: "React projelerimle birlikte öğreniyorum.", en: "Learning it alongside my React projects." } },
    { name: "PHP",         group: "backend",    level: "basic",        note: { tr: "Kişisel sitem ve PHP tabanlı araçlarım.", en: "My website and PHP-based tools." } },
    { name: "Python",      group: "backend",    level: "learning",     note: { tr: "Gelişmekte. LeafTech model eğitimi ve servis tarafı.", en: "Growing. LeafTech model training and service side." } },
    { name: "FastAPI",     group: "backend",    level: "learning",     note: { tr: "LeafTech /predict tahmin servisi.", en: "LeafTech /predict inference service." } },
    { name: "Laravel",     group: "backend",    level: "learning",     note: { tr: "Yönetim paneli projesinde öğreniyorum.", en: "Learning it on an admin panel project." } },
    { name: "SQL",         group: "database",   level: "basic",        note: { tr: "Temel sorgular ve tablo işlemleri.", en: "Basic queries and table operations." } },
    { name: "MySQL",       group: "database",   level: "basic",        note: { tr: "Temel işlemler.", en: "Basic operations." } },
    { name: "Git",         group: "tools",      level: "basic",        note: { tr: "Temel kullanım: commit, branch, push.", en: "Basic use: commit, branch, push." } },
    { name: "GitHub",      group: "tools",      level: "basic",        note: { tr: "Depolarım: github.com/yasarr45", en: "My repos: github.com/yasarr45" } },
    { name: "VS Code",     group: "tools",      level: "basic", note: { tr: "Günlük geliştirme ortamım.", en: "My daily editor." } },
    { name: "Canva",       group: "tools",      level: "basic", note: { tr: "Sunum ve görsel hazırlığı.", en: "Presentations and visuals." } },
    { name: "Roboflow",    group: "tools",      level: "basic",        note: { tr: "LeafTech veri kümesi hazırlığı.", en: "LeafTech dataset preparation." } },
    { name: "Computer Vision", group: "technology", level: "learning", note: { tr: "YOLOv8 ile nesne tespiti (LeafTech).", en: "Object detection with YOLOv8 (LeafTech)." } },
    { name: "Machine Learning", group: "technology", level: "learning", note: { tr: "Model eğitimi ve değerlendirme temelleri.", en: "Model training and evaluation basics." } },
    { name: "Cloud Computing", group: "technology", level: "learning", note: { tr: "Üniversite bölümüm; öğrenme sürecinde.", en: "My university field; in progress." } },
    { name: "Linux",       group: "technology", level: "learning",     note: { tr: "Komut satırı ve sistem temelleri.", en: "Command line and system basics." } },
    { name: "Docker",      group: "technology", level: "learning",     note: { tr: "Öğrenme listemde.", en: "On my learning list." } },
    { name: "ESP32",       group: "technology", level: "learning",     note: { tr: "DevreKutusu için pinout ve kod şablonları.", en: "Pinouts and code templates for DevreKutusu." } },
    { name: "Android Studio", group: "technology", level: "learning",  note: { tr: "Mobil geliştirmeye giriş.", en: "Intro to mobile development." } },
    { name: "Godot",       group: "technology", level: "learning",     note: { tr: "Oyun geliştirmeye giriş.", en: "Intro to game development." } },
    { name: "English",     group: "language",   level: "basic",        note: { tr: "A2 seviyesi.", en: "A2 level." } }
  ],

  /* ---------------- 04 — PROJELER ---------------- */
  // featured: true → Projeler bölümünün başında büyük anlatımla gösterilir.
  projects: [
    {
      id: "leaftech",
      name: "LeafTech",
      featured: true,
      status: "dev",
      verified: true,
      year: "TEKNOFEST 2026",
      summary: {
        tr: "Yaprak görüntülerinden bitki hastalığı tespit eden, YOLOv8 tabanlı yapay zekâ projesi.",
        en: "A YOLOv8-based AI project that detects plant diseases from leaf images."
      },
      story: {
        tr: [
          "Problem: Bir çiftçinin yapraktaki hastalığı erken fark etmesi, ürünün kaderini değiştirebilir. Ama her tarlada bir uzman yok.",
          "Veri: Roboflow üzerinde 29 sınıflı bir veri kümesi hazırladık. 22.935 görüntü eğitim, 2.705 görüntü doğrulama için ayrıldı.",
          "Model: YOLOv8m nesne tespit modelini 640 piksel görüntü boyutunda, 50 epoch boyunca eğittik.",
          "Servis: Eğitilen modeli FastAPI ile bir /predict tahmin servisine dönüştürdük ve yerel ağda test ettik.",
          "Sonuç: TEKNOFEST değerlendirmesinde ÖDR puanımız 77 oldu. Proje geliştirme ve araştırma aşamasında devam ediyor."
        ],
        en: [
          "Problem: Spotting a leaf disease early can change a farmer's harvest, but there isn't an expert in every field.",
          "Data: We prepared a 29-class dataset on Roboflow: 22,935 images for training and 2,705 for validation.",
          "Model: We trained a YOLOv8m object detection model at 640 px image size for 50 epochs.",
          "Service: We wrapped the trained model in a FastAPI /predict service and tested it on a local network.",
          "Result: Our ÖDR score in the TEKNOFEST evaluation was 77. The project continues in development and research."
        ]
      },
      metrics: [
        { value: "29",     label: { tr: "sınıf", en: "classes" } },
        { value: { tr: "22.935", en: "22,935" }, label: { tr: "eğitim görüntüsü", en: "training images" } },
        { value: { tr: "2.705", en: "2,705" },  label: { tr: "doğrulama görüntüsü", en: "validation images" } },
        { value: "50",     label: { tr: "epoch", en: "epochs" } },
        { value: "640",    label: { tr: "px görüntü boyutu", en: "px image size" } },
        { value: "77",     label: { tr: "ÖDR puanı", en: "ÖDR score" } }
      ],
      tech: ["Python", "YOLOv8m", "Roboflow", "FastAPI"],
      links: [
        { label: { tr: "TARMEK web sitesi deposu", en: "TARMEK website repo" }, url: "https://github.com/yasarr45/Tarmek-Teknofest-Projesi-Web-Sitesi" }
      ]
    },
    {
      id: "devrekutusu", name: "DevreKutusu", status: "live", verified: true,
      summary: { tr: "ESP32 ve Arduino için pinout rehberi, hesaplayıcılar, kod şablonları ve BOM maliyet aracı.", en: "Pinout guides, calculators, code templates and a BOM cost tool for ESP32 and Arduino." },
      details: { tr: ["Sensör bağlantı eşleştirici ve direnç hesaplayıcı", "İndirilebilir .ino kod şablonları", "SVG devre şemaları"], en: ["Sensor wiring matcher and resistor calculator", "Downloadable .ino code templates", "SVG circuit diagrams"] },
      tech: ["PHP 8.2", "C++/Arduino", "SVG", "Vanilla JS", "localStorage"],
      links: [{ label: { tr: "Uygulamayı aç", en: "Open app" }, url: "https://www.yasarbilgii.com.tr/devrekutusu/index.php" }]
    },
    {
      id: "dosyakutusu", name: "DosyaKutusu", status: "live", verified: true,
      summary: { tr: "Tarayıcıda PDF ve görsel işleme: bölme, birleştirme, sıkıştırma, format dönüştürme.", en: "PDF and image processing in the browser: split, merge, compress, convert." },
      details: { tr: ["Görsel boyutlandırma ve kırpma", "PPTX ⇄ PDF dönüştürme", "Dosya imzası ve SHA-256 doğrulama"], en: ["Image resize and crop", "PPTX ⇄ PDF conversion", "File signature and SHA-256 checks"] },
      tech: ["PHP 8.2", "Canvas", "PDF-Lib", "JSZip", "Web Crypto API"],
      links: [{ label: { tr: "Uygulamayı aç", en: "Open app" }, url: "https://www.yasarbilgii.com.tr/dosyakutusu/index.php" }]
    },
    {
      id: "hazirbelge", name: "HazırBelge", status: "live", verified: true,
      summary: { tr: "ATS uyumlu CV, dilekçe, staj formu ve rapor oluşturucu; canlı A4 önizleme ve Türkçe PDF çıktısı.", en: "ATS-friendly CVs, petitions, internship forms and reports with live A4 preview and Turkish PDF export." },
      details: { tr: ["Canlı A4 önizleme", "mPDF ile sunucu tarafı PDF", "Tarayıcıda kayıtlı taslaklar"], en: ["Live A4 preview", "Server-side PDF with mPDF", "Drafts saved in the browser"] },
      tech: ["PHP 8.2", "mPDF", "Vanilla JS", "Canvas API"],
      links: [{ label: { tr: "Uygulamayı aç", en: "Open app" }, url: "https://www.yasarbilgii.com.tr/hazirbelge/index.php" }]
    },
    {
      id: "sirada", name: "Sırada", status: "live", verified: true,
      summary: { tr: "Kafeler için QR ile gel-al sipariş ve canlı sıra numarası sistemi.", en: "QR pickup ordering with live queue numbers for cafés." },
      details: { tr: ["Mutfak/kasa paneli", "Sesli anonslu TV ekranı", "Yazdırılabilir QR afişleri"], en: ["Kitchen/cashier panel", "TV display with voice announcements", "Printable QR posters"] },
      tech: ["PHP 8", "Vanilla JS", "Web Speech API", "Wake Lock API"],
      links: [{ label: { tr: "Uygulamayı aç", en: "Open app" }, url: "https://www.yasarbilgii.com.tr/sirada/index.php" }]
    },
    {
      id: "kariyo", name: "Kariyo CV", status: "live", verified: true,
      summary: { tr: "12 şablonlu çevrimiçi CV oluşturucu; fotoğraf kırpma, dijital imza, PNG/PDF çıktısı.", en: "Online CV builder with 12 templates, photo cropping, digital signature and PNG/PDF export." },
      details: { tr: ["Türkçe tipografi ayarları", "İmza çizim alanı", "PNG ve PDF dışa aktarma"], en: ["Turkish typography controls", "Signature pad", "PNG and PDF export"] },
      tech: ["React 19", "TypeScript", "Tailwind CSS", "Zustand", "jsPDF"],
      links: [{ label: { tr: "Uygulamayı aç", en: "Open app" }, url: "https://www.yasarbilgii.com.tr/cv-olusturucu.php" }]
    },
    {
      id: "qrmenu", name: "QR Menu Pro", status: "live", verified: true,
      summary: { tr: "Çok şubeli restoranlar için QR menü, canlı sipariş ve mutfak ekranı sunan SaaS denemesi.", en: "A multi-tenant restaurant SaaS with QR menus, live orders and a kitchen display." },
      details: { tr: ["Mutfak ekranı (KDS)", "Şube bazlı fiyat ve stok", "Platform yönetici paneli"], en: ["Kitchen display system", "Branch-level pricing and stock", "Platform admin panel"] },
      tech: ["React 19", "TypeScript", "Node.js", "SQLite", "SSE"],
      links: [{ label: { tr: "Proje sayfası", en: "Project page" }, url: "https://www.yasarbilgii.com.tr/qr-menu-pro.php" }]
    },
    {
      id: "makupix", name: "MAKÜpix2d", status: "live", verified: true,
      summary: { tr: "Burdur ve MAKÜ kampüsünde geçen, tarayıcıda oynanan 2D piksel açık dünya oyunu.", en: "A 2D pixel open-world browser game set in Burdur and the MAKÜ campus." },
      details: { tr: ["PWA olarak yüklenebilir", "Bağımsız bir projedir; MAKÜ'nün resmi ürünü değildir"], en: ["Installable as a PWA", "Independent project, not an official MAKÜ product"] },
      tech: ["HTML5", "JavaScript", "PWA"],
      links: [{ label: { tr: "Oyna", en: "Play" }, url: "https://www.yasarbilgii.com.tr/MAKUpix2d_web/index.html" }]
    },
    {
      id: "dokuman", name: "Doküman Yorumlayıcı", status: "soon", verified: true,
      summary: { tr: "Öğrencilerin yüklediği PDF'e sayfa referanslı cevaplar veren yapay zekâ asistanı.", en: "An AI assistant that answers questions about a student's PDF with page references." },
      details: { tr: ["Yalnızca yüklenen belgeden cevap", "Özet, çalışma kartı ve quiz üretimi"], en: ["Answers only from the uploaded document", "Summaries, study cards and quizzes"] },
      tech: ["PHP 8.2", "Gemini / Claude API", "RAG", "OCR"],
      links: [{ label: { tr: "Duyuru sayfası", en: "Announcement" }, url: "https://www.yasarbilgii.com.tr/dokuman-yorumlayici.php" }]
    },
    {
      id: "nayar", name: "NAYAR", status: "idea", verified: false,
      summary: { tr: "Windows için yerel öncelikli, gizlilik odaklı kişisel yapay zekâ asistanı.", en: "A local-first, privacy-focused personal AI assistant for Windows." },
      details: { tr: ["Yerel çalışma, kullanıcı kontrollü internet erişimi", "Türkçe ve İngilizce arayüz", "Planlama ve geliştirme aşamasında"], en: ["Runs locally, user-controlled internet access", "Turkish and English interface", "In planning and early development"] },
      tech: ["Electron", "FastAPI", "Python", "Vite"],
      links: []
    },
    {
      id: "yada", name: "YADA AI", status: "idea", verified: false,
      summary: { tr: "Kullanıcının kendi DeepSeek API anahtarıyla çalışan masaüstü sohbet asistanı fikri.", en: "A desktop chat assistant idea that runs on the user's own DeepSeek API key." },
      details: { tr: ["API anahtarı girişi", "Yerel kullanıcı ayarları"], en: ["Bring-your-own API key", "Local user settings"] },
      tech: ["DeepSeek API"],
      links: []
    },
    {
      id: "nexus", name: "Nexus", status: "dev", verified: true,
      summary: { tr: "Topluluk ve ekip sohbetine odaklanan sosyal forum arayüzü.", en: "A social forum interface focused on community and team chat." },
      details: { tr: ["GitHub'da açık kaynak depo"], en: ["Open-source repo on GitHub"] },
      tech: ["HTML", "CSS", "JavaScript"],
      links: [{ label: { tr: "GitHub deposu", en: "GitHub repo" }, url: "https://github.com/yasarr45/nexus-social-forum" }]
    },
    {
      id: "notemax", name: "NoteMax", status: "dev", verified: true,
      summary: { tr: "Not alma ve bilgi düzenleme uygulaması.", en: "A note-taking and knowledge organising app." },
      details: { tr: ["Supabase altyapısı"], en: ["Built on Supabase"] },
      tech: ["Supabase"],
      links: []
    }
  ],

  /* ---------------- 05 — DENEYİM ---------------- */
  experience: [
    {
      period: { tr: "12. sınıf", en: "12th grade" },
      title: { tr: "Bilgi İşlem Stajyeri", en: "IT Department Intern" },
      place: "Sarıgöl Belediyesi",
      text: {
        tr: "İlk profesyonel bilişim deneyimim. Bir kurumun teknik altyapısının günlük işleyişini ve kullanıcı desteğini yerinde gözlemledim.",
        en: "My first professional IT experience. I saw first-hand how an institution's technical infrastructure and user support run day to day."
      }
    }
  ],

  /* ---------------- 06 — SERTİFİKALAR ---------------- */
  // Tarih bilgisi mevcut sitede yok; eklemek için date: "2025" gibi yaz.
  certificates: [
    { title: { tr: "Temel Bilgisayar Kullanımı", en: "Basic Computer Use" }, issuer: "Boğaziçi Üniversitesi", date: "" },
    { title: { tr: "Siber Güvenliğe Giriş", en: "Introduction to Cybersecurity" }, issuer: "BTK Akademi", date: "" }
  ]
};
