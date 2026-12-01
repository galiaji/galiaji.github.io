const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const languageToggle = document.getElementById('languageToggle');
const languageLabel = document.getElementById('languageLabel');
const mainNavigation = document.getElementById('mainNavigation');
const themeColor = document.querySelector('meta[name="theme-color"]');
const profileImage = document.querySelector('.profile-image');
const profilePlaceholder = document.querySelector('.profile-placeholder');
const imageLightbox = document.getElementById('imageLightbox');
const lightboxClose = document.getElementById('lightboxClose');
const descriptionMeta = document.querySelector('meta[name="description"]');
const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');

const indonesianTranslations = {
  'nav.about': 'Tentang',
  'nav.skills': 'Keahlian',
  'nav.projects': 'Proyek',
  'nav.experience': 'Pengalaman',
  'nav.education': 'Pendidikan',
  'nav.contact': '<span>Kontak</span> <span>↗</span>',
  'hero.status': 'TERBUKA UNTUK PELUANG KERJA',
  'hero.greeting': 'Halo, saya',
  'hero.description': 'Lulusan Informatika yang senang membangun aplikasi web praktis, merancang basis data yang andal, dan mengubah kebutuhan nyata menjadi solusi perangkat lunak yang mudah dipelihara.',
  'hero.explore': '<span>Jelajahi karya saya</span> <span>↗</span>',
  'hero.contact': '<span>Hubungi saya</span> <span>↗</span>',
  'hero.profileRole': 'Lulusan Informatika · Developer',
  'hero.logic': 'Logika & API',
  'hero.structure': 'Struktur & data',
  'hero.scroll': 'GULIR UNTUK MENJELAJAHI',
  'about.kicker': '01 / TENTANG',
  'about.title': 'Mengubah kebutuhan nyata menjadi <span>perangkat lunak andal.</span>',
  'about.lead': 'Saya lulusan Informatika dari <strong>Universitas Diponegoro</strong> (IPK <strong>3,46 / 4,00</strong>) yang membangun aplikasi web praktis untuk menjawab permasalahan nyata.',
  'about.experience': 'Pengalaman saya mencakup sistem manajemen gudang berbasis Laravel dan layanan digital untuk masyarakat—mulai dari menggali kebutuhan dan merancang basis data hingga mengembangkan serta menguji fitur. Saya juga pernah mengoordinasikan tim proyek dan berkomunikasi langsung dengan pemangku kepentingan nonteknis agar setiap solusi benar-benar sesuai dengan kebutuhan penggunanya.',
  'about.goal': 'Saya ingin berkontribusi sebagai junior backend developer atau web developer dengan mengandalkan pemecahan masalah yang cermat, komunikasi yang jelas, serta minat yang terus berkembang di bidang quality assurance dan software testing.',
  'about.github': '<span>Jelajahi GitHub saya</span> <span>↗</span>',
  'about.graduation': 'Tahun lulus',
  'about.gpa': 'Indeks prestasi kumulatif',
  'about.interestsLabel': 'BIDANG MINAT',
  'about.interests': 'Pengembangan backend · Aplikasi web · Perancangan basis data · Quality assurance / pengujian perangkat lunak · Edukasi pemrograman',
  'skills.kicker': '02 / PERANGKAT',
  'skills.title': 'Keahlian <span>teknis.</span>',
  'skills.subtitle': 'Teknologi dan kemampuan yang dikembangkan melalui pengalaman akademik, organisasi, dan proyek.',
  'skills.programming': 'Pemrograman',
  'skills.python': 'Python (Dasar)',
  'skills.scratch': 'Scratch (Dasar)',
  'skills.frameworks': 'Framework & Web',
  'skills.database': 'Basis Data',
  'skills.databaseDesign': 'Perancangan Basis Data Relasional',
  'skills.tools': 'Alat & Alur Kerja',
  'skills.strengths': 'KOMPETENSI UTAMA',
  'skills.strengthList': 'Logika pemrograman · Algoritma · Debugging · Pengujian · Komunikasi · Manajemen proyek · Kerja tim · Manajemen waktu',
  'projects.kicker': '03 / PROYEK PILIHAN',
  'projects.title': 'Proyek yang menjawab <span>permasalahan nyata.</span>',
  'projects.subtitle': 'Pilihan proyek akademik, organisasi, magang, dan personal.',
  'projects.warehouseCaption': 'DASHBOARD GUDANG / 01',
  'projects.finalProject': 'TUGAS AKHIR · 2026',
  'projects.warehouseTitle': 'Sistem Manajemen Gudang',
  'projects.warehouseDescription': 'Aplikasi web untuk mencatat stok kayu dan mengelola transaksi pembelian serta penjualan di UD. Tiga Putra Karya Sentosa.',
  'projects.warehouseFeature1': 'Pengelolaan stok, pembelian, penjualan, dan stok opname',
  'projects.warehouseFeature2': 'Perancangan basis data relasional dengan 27 migration',
  'projects.warehouseFeature3': 'Akses berbasis peran, kuitansi PDF, dan laporan',
  'projects.warehouseFeature4': 'Transaksi basis data dan pengujian otomatis PHPUnit',
  'projects.repository': '<span>Lihat repositori</span> <span>↗</span>',
  'projects.communityWebsite': 'SITUS KOMUNITAS',
  'projects.discoverVillage': 'JELAJAHI DESA',
  'projects.villageHighlights': 'Pariwisata · Usaha Lokal · Budaya',
  'projects.villageCaption': 'PROMOSI DESA / 02',
  'projects.freelance': 'PROYEK LEPAS · 2024',
  'projects.mundingTitle': 'Situs Promosi Desa Munding',
  'projects.mundingDescription': 'Situs promosi yang memperkenalkan potensi wisata, usaha lokal, dan budaya desa.',
  'projects.mundingFeature1': 'Memimpin perencanaan proyek dan koordinasi tim',
  'projects.mundingFeature2': 'Mengelola kebutuhan proyek dan jadwal penyelesaian',
  'projects.mundingFeature3': 'Merancang basis data dan membangun panel admin',
  'projects.mundingFeature4': 'Memudahkan admin nonteknis untuk mengelola konten',
  'projects.webDevelopment': 'Pengembangan Web',
  'projects.database': 'Basis Data',
  'projects.projectManagement': 'Manajemen Proyek',
  'projects.villageWebsite': 'SITUS DESA',
  'projects.internshipCaption': 'MAGANG / 03',
  'projects.internship': 'MAGANG · 2024',
  'projects.wedomartaniTitle': 'Situs Promosi Desa Wedomartani',
  'projects.wedomartaniDescription': 'Berkontribusi dalam pengembangan situs promosi Desa Wedomartani, Sleman, yang menampilkan kawasan Candi Gebang.',
  'projects.wedomartaniFeature1': 'Mengembangkan fitur situs menggunakan Laravel',
  'projects.wedomartaniFeature2': 'Mengelola data menggunakan MySQL',
  'projects.onlineServices': 'LAYANAN DARING',
  'projects.communityCaption': 'PENGABDIAN MASYARAKAT / 04',
  'projects.kkn': 'PROYEK KKN · 2024',
  'projects.correspondenceTitle': 'Situs Layanan Surat-Menyurat Desa',
  'projects.correspondenceDescription': 'Situs layanan desa untuk mempermudah pengajuan administrasi dan surat-menyurat bagi warga Desa Tegalontar, Sragi, Pekalongan.',
  'projects.correspondenceFeature1': 'Membangun layanan daring untuk pengajuan surat',
  'projects.correspondenceFeature2': 'Mempermudah akses warga ke layanan administrasi desa',
  'projects.villageSystem': 'Sistem Informasi Desa',
  'projects.posCaption': 'ANTARMUKA KASIR RITEL / POS',
  'projects.retailPos': 'POINT OF SALE RITEL · UI',
  'projects.posTitle': 'Antarmuka Kasir POS Ritel',
  'projects.posDescription': 'Antarmuka point-of-sale untuk ritel lokal yang dirancang untuk mempercepat checkout melalui pencarian produk dan pengelolaan transaksi yang jelas.',
  'projects.posFeature1': 'Pemindaian barcode dan katalog produk yang dapat dicari',
  'projects.posFeature2': 'Pemilihan pelanggan, pengelolaan keranjang, dan alur pembayaran',
  'experience.kicker': '04 / PENGALAMAN',
  'experience.title': 'Berkolaborasi dengan <span>orang lain.</span>',
  'experience.projectDate': 'JUL — AGU 2024',
  'experience.freelance': 'PROYEK LEPAS',
  'experience.projectRole': 'Manajer Proyek & Pengembang Back-End',
  'experience.projectFeature1': 'Memimpin pengembangan situs promosi Desa Munding.',
  'experience.projectFeature2': 'Mengoordinasikan kebutuhan, jadwal, dan komunikasi antara tim dengan perangkat desa.',
  'experience.projectFeature3': 'Merancang basis data dan mengembangkan panel admin untuk pengelola konten nonteknis.',
  'experience.projectFeature4': 'Menyelesaikan dan meluncurkan situs dalam dua bulan.',
  'experience.internship': 'MAGANG',
  'experience.webDeveloper': 'Pengembang Web',
  'experience.internshipFeature': 'Mengembangkan situs promosi Desa Wedomartani yang menampilkan kawasan Candi Gebang menggunakan Laravel dan MySQL.',
  'experience.community': 'PROYEK KKN',
  'experience.communityFeature': 'Membangun situs layanan surat-menyurat desa untuk mendukung kebutuhan administrasi warga.',
  'education.kicker': '05 / PENDIDIKAN',
  'education.title': 'Latar belakang <span>akademik.</span>',
  'education.degree': 'Sarjana Informatika · Semarang',
  'education.gpa': 'IPK 3,46 / 4,00',
  'education.thesis': 'Tugas akhir: Sistem Manajemen Gudang (WMS) untuk pencatatan stok kayu dan transaksi di UD TPKS.',
  'credentials.kicker': '06 / SERTIFIKASI',
  'credentials.title': 'Terus belajar dan <span>berkembang.</span>',
  'credentials.certification': 'SERTIFIKASI',
  'credentials.languages': '<strong>Bahasa:</strong> Indonesia (Penutur asli) · Inggris (Prediksi TOEFL 503)',
  'github.kicker': '07 / GITHUB',
  'github.title': 'Menulis kode, commit, <span>terus belajar.</span>',
  'github.subtitle': 'Jelajahi repositori dan aktivitas pengembangan saya.',
  'github.profile': 'Profil GitHub',
  'github.browse': 'Jelajahi repositori ↗',
  'github.backend': 'Pengembangan Backend',
  'github.backendDescription': 'Aplikasi praktis dan alur data yang andal.',
  'github.web': 'Proyek Web',
  'github.webDescription': 'Solusi yang dibangun berdasarkan kebutuhan nyata masyarakat.',
  'github.learning': 'Belajar berkelanjutan',
  'github.learningDescription': 'Jelajahi karya saya dan ikuti perkembangannya di GitHub.',
  'contact.kicker': '08 / HUBUNGI SAYA',
  'contact.title': 'Mari membangun sesuatu<br><span>yang bermakna.</span>',
  'contact.description': 'Saya terbuka terhadap peluang kerja, kolaborasi, dan diskusi seputar pengembangan web, rekayasa backend, serta edukasi pemrograman.',
  'contact.action': '<span>Mari berdiskusi</span> <span>↗</span>',
  'footer.credit': 'Dirancang dan dibuat dengan sepenuh hati. ©',
  'footer.top': 'KEMBALI KE ATAS ↑'
};

const indonesianAltText = {
  'alt.profile': 'Potret Galih Aji Syafaat',
  'alt.warehouse': 'Dasbor sistem manajemen gudang UD. Tiga Putra Karya Sentosa',
  'alt.pos': 'Antarmuka kasir ritel dengan pencarian produk, pemindaian barcode, dan keranjang belanja'
};

const i18nElements = [...document.querySelectorAll('[data-i18n]')];
const originalMarkup = new Map(i18nElements.map((element) => [element, element.innerHTML]));
const i18nAltElements = [...document.querySelectorAll('[data-i18n-alt]')];
const originalAltText = new Map(i18nAltElements.map((element) => [element, element.alt]));
const originalTitle = document.title;
const originalDescription = descriptionMeta?.content;
const originalOgDescription = ogDescriptionMeta?.content;
let currentLanguage = 'en';

const updateControlLabels = () => {
  const isIndonesian = currentLanguage === 'id';
  const isDark = document.documentElement.dataset.theme === 'dark';

  if (mainNavigation) {
    mainNavigation.setAttribute('aria-label', isIndonesian ? 'Navigasi utama' : 'Main navigation');
  }
  if (themeToggle) {
    const label = isIndonesian
      ? `Ganti ke tema ${isDark ? 'terang' : 'gelap'}`
      : `Switch to ${isDark ? 'light' : 'dark'} theme`;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
    if (themeLabel) {
      themeLabel.textContent = isIndonesian
        ? (isDark ? 'Terang' : 'Gelap')
        : (isDark ? 'Light' : 'Dark');
    }
  }
  if (languageToggle) {
    const label = isIndonesian ? 'Ganti bahasa ke English' : 'Switch language to Indonesian';
    languageToggle.setAttribute('aria-label', label);
    languageToggle.title = label;
    if (languageLabel) {
      languageLabel.textContent = isIndonesian ? 'EN' : 'ID';
    }
  }
  if (menuToggle) {
    const isOpen = navLinks?.classList.contains('open');
    menuToggle.setAttribute('aria-label', isIndonesian
      ? (isOpen ? 'Tutup navigasi' : 'Buka navigasi')
      : (isOpen ? 'Close navigation' : 'Open navigation'));
  }
  if (imageLightbox) {
    imageLightbox.setAttribute('aria-label', isIndonesian ? 'Pratinjau gambar ukuran penuh' : 'Full-size image preview');
  }
  if (lightboxClose) {
    lightboxClose.setAttribute('aria-label', isIndonesian ? 'Tutup pratinjau gambar' : 'Close image preview');
  }

  document.querySelectorAll('.zoomable-image').forEach((image) => {
    const prefix = isIndonesian ? 'Lihat gambar ukuran penuh: ' : 'View full-size image: ';
    image.setAttribute('aria-label', `${prefix}${image.alt}`);
  });
};

const setLanguage = (language) => {
  currentLanguage = language;
  document.documentElement.lang = language;

  i18nElements.forEach((element) => {
    const markup = language === 'id'
      ? indonesianTranslations[element.dataset.i18n]
      : originalMarkup.get(element);
    if (markup === undefined) {
      throw new Error(`Missing ${language} translation for "${element.dataset.i18n}"`);
    }
    element.innerHTML = markup;
  });

  i18nAltElements.forEach((element) => {
    const altText = language === 'id'
      ? indonesianAltText[element.dataset.i18nAlt]
      : originalAltText.get(element);
    if (altText === undefined) {
      throw new Error(`Missing ${language} alt text for "${element.dataset.i18nAlt}"`);
    }
    element.alt = altText;
  });

  if (language === 'id') {
    document.title = 'Galih Aji Syafaat | Portofolio Pengembang';
    if (descriptionMeta) {
      descriptionMeta.content = 'Galih Aji Syafaat — Lulusan Informatika, backend dan web developer. Lihat proyek, pengalaman, keahlian, dan informasi kontak.';
    }
    if (ogDescriptionMeta) {
      ogDescriptionMeta.content = 'Pengembangan backend, aplikasi web, dan rekayasa basis data.';
    }
  } else {
    document.title = originalTitle;
    if (descriptionMeta && originalDescription !== undefined) {
      descriptionMeta.content = originalDescription;
    }
    if (ogDescriptionMeta && originalOgDescription !== undefined) {
      ogDescriptionMeta.content = originalOgDescription;
    }
  }

  updateControlLabels();
};

const savedLanguage = localStorage.getItem('portfolio-language');
setLanguage(savedLanguage === 'id' ? 'id' : 'en');

if (languageToggle) {
  languageToggle.addEventListener('click', () => {
    const nextLanguage = currentLanguage === 'en' ? 'id' : 'en';
    setLanguage(nextLanguage);
    localStorage.setItem('portfolio-language', nextLanguage);
  });
}

if (themeToggle) {
  const savedTheme = localStorage.getItem('portfolio-theme');

  const setTheme = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = theme;
    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀' : '☾';
    }
    if (themeColor) {
      themeColor.content = isDark ? '#0a182d' : '#f5f7fc';
    }
    updateControlLabels();
  };

  const initialTheme = savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : 'dark';
  setTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });
}

if (imageLightbox) {
  const lightboxImage = imageLightbox.querySelector('img');
  const closeButton = imageLightbox.querySelector('.lightbox-close');

  if (lightboxImage && closeButton) {
    let returnFocusTo = null;

    const closeLightbox = () => {
      if (imageLightbox.open) {
        imageLightbox.close();
      }
      returnFocusTo?.focus();
      returnFocusTo = null;
    };

    document.querySelectorAll('.zoomable-image').forEach((image) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      const labelPrefix = currentLanguage === 'id'
        ? 'Lihat gambar ukuran penuh: '
        : 'View full-size image: ';
      image.setAttribute('aria-label', `${labelPrefix}${image.alt}`);

      const openLightbox = () => {
        lightboxImage.src = image.currentSrc;
        lightboxImage.alt = image.alt;
        returnFocusTo = image;
        imageLightbox.showModal();
      };

      image.addEventListener('click', openLightbox);
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox();
        }
      });
    });

    closeButton.addEventListener('click', closeLightbox);
    imageLightbox.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      }
    });
    imageLightbox.addEventListener('cancel', closeLightbox);
    imageLightbox.addEventListener('click', (event) => {
      if (event.target === imageLightbox) {
        closeLightbox();
      }
    });
  }
}

if (profileImage && profilePlaceholder) {
  const showProfilePlaceholder = () => {
    profileImage.hidden = true;
    profilePlaceholder.classList.add('is-visible');
  };

  profileImage.addEventListener('error', showProfilePlaceholder, { once: true });
  if (profileImage.complete && profileImage.naturalWidth === 0) {
    showProfilePlaceholder();
  }
}

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    updateControlLabels();
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    updateControlLabels();
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealElements = document.querySelectorAll(
    '.section-heading, .about-main, .fact-card, .skill-card, .soft-skills, .project-card, .timeline-item, .education-card, .credential-card, .language-note, .github-panel, .contact-inner'
  );
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((element) => {
    element.classList.add('scroll-reveal');
    revealObserver.observe(element);
  });
}
