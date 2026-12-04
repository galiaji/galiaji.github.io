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
  'hero.roles': 'Pengembang Backend Junior <b>·</b> Full-Stack Developer <b>·</b> QA & Software Testing',
  'hero.description': 'Lulusan Informatika yang senang membangun aplikasi web praktis, merancang basis data yang andal, dan mengubah kebutuhan nyata menjadi solusi perangkat lunak yang mudah dipelihara.',
  'hero.explore': '<span>Jelajahi karya saya</span> <span>↗</span>',
  'hero.contact': '<span>Hubungi saya</span> <span>↗</span>',
  'hero.cv': '<span>Unduh CV</span> <span>↓</span>',
  'hero.profileRole': 'Lulusan Informatika · Developer',
  'hero.logic': 'Logika & API',
  'hero.structure': 'Struktur & data',
  'hero.scroll': 'GULIR UNTUK MENJELAJAHI',
  'about.kicker': '01 / TENTANG',
  'about.title': 'Mengubah kebutuhan nyata menjadi <span>perangkat lunak andal.</span>',
  'about.lead': 'Saya lulusan Informatika dari <strong>Universitas Diponegoro</strong> (IPK <strong>3,46 / 4,00</strong>) yang membangun aplikasi web praktis untuk menjawab permasalahan nyata.',
  'about.experience': 'Pengalaman saya mencakup sistem manajemen gudang berbasis Laravel dan layanan digital untuk masyarakat—mulai dari menggali kebutuhan dan merancang basis data hingga mengembangkan serta menguji fitur. Saya juga pernah mengoordinasikan tim proyek dan berkomunikasi langsung dengan pemangku kepentingan nonteknis agar setiap solusi benar-benar sesuai dengan kebutuhan penggunanya.',
  'about.goal': 'Saya terbuka untuk peran junior di bidang backend, full-stack, maupun software testing/QA. Proyek saya mencakup pengembangan aplikasi Laravel dan MySQL, implementasi antarmuka, serta pengujian otomatis menggunakan PHPUnit.',
  'about.github': '<span>Jelajahi GitHub saya</span> <span>↗</span>',
  'about.graduation': 'Tahun lulus',
  'about.gpa': 'Indeks prestasi kumulatif',
  'about.ageLabel': 'Usia',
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
  'projects.warehouseFeature1': 'Laravel 12 dan PHP digunakan untuk alur stok, pembelian, dan penjualan',
  'projects.warehouseFeature2': 'Basis data relasional MySQL disusun dalam 27 migration',
  'projects.warehouseFeature3': 'Kontrol akses berbasis peran, kuitansi PDF, dan pelaporan',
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
  'contact.description': 'Saya terbuka terhadap peluang kerja dan kolaborasi di bidang backend, full-stack, quality assurance, maupun software testing.',
  'contact.action': '<span>Mari berdiskusi</span> <span>↗</span>',
  'footer.credit': 'Dirancang dan dibuat dengan sepenuh hati. ©',
  'footer.top': 'KEMBALI KE ATAS ↑'
};

const japaneseTranslations = {
  'nav.about': '概要',
  'nav.skills': 'スキル',
  'nav.projects': 'プロジェクト',
  'nav.experience': '職務経歴',
  'nav.education': '学歴',
  'nav.contact': '<span>お問い合わせ</span> <span>↗</span>',
  'hero.status': '仕事の機会を探しています',
  'hero.greeting': 'こんにちは。',
  'hero.roles': 'ジュニアバックエンド開発 <b>·</b> フルスタック開発 <b>·</b> QA・ソフトウェアテスト',
  'hero.description': '実用的なWebアプリケーションの開発、信頼性の高いデータベースの設計、現場のニーズに応える保守しやすいソフトウェアづくりに取り組む、情報学専攻の卒業生です。',
  'hero.explore': '<span>制作実績を見る</span> <span>↗</span>',
  'hero.contact': '<span>お問い合わせ</span> <span>↗</span>',
  'hero.cv': '<span>履歴書をダウンロード</span> <span>↓</span>',
  'hero.profileRole': '情報学専攻卒業 · 開発者',
  'hero.logic': 'ロジックとAPI',
  'hero.structure': '構造とデータ',
  'hero.scroll': 'スクロールして見る',
  'about.kicker': '01 / 概要',
  'about.title': '現場のニーズを、信頼できる<span>ソフトウェアへ。</span>',
  'about.lead': '<strong>ディポネゴロ大学</strong>で情報学を専攻した卒業生です（GPA <strong>3.46 / 4.00</strong>）。現実の課題を解決する実用的なWebアプリケーションを開発しています。',
  'about.experience': 'Laravelを用いた倉庫管理システムや地域向けデジタルサービスの開発に携わり、要件の整理やデータベース設計から、機能の実装・テストまで経験しました。また、プロジェクトチームをまとめ、技術に詳しくない関係者とも直接連携し、利用者のニーズに沿った解決策を形にしてきました。',
  'about.goal': 'バックエンド、フルスタック、ソフトウェアテスト／QA分野のジュニア職を希望しています。Laravel・MySQLによるアプリケーション開発、画面実装、PHPUnitによる自動テストの経験があります。',
  'about.github': '<span>GitHubを見る</span> <span>↗</span>',
  'about.graduation': '卒業年',
  'about.gpa': '成績評価（GPA）',
  'about.ageLabel': '年齢',
  'about.interestsLabel': '関心分野',
  'about.interests': 'バックエンド開発 · Webアプリケーション · データベース設計 · 品質保証（QA）／ソフトウェアテスト · プログラミング教育',
  'skills.kicker': '02 / 技術',
  'skills.title': '技術的な<span>スキル。</span>',
  'skills.subtitle': '学業、組織活動、プロジェクトを通じて培った技術と能力です。',
  'skills.programming': 'プログラミング',
  'skills.python': 'Python（基礎）',
  'skills.scratch': 'Scratch（基礎）',
  'skills.frameworks': 'フレームワーク・Web',
  'skills.database': 'データベース',
  'skills.databaseDesign': 'リレーショナルデータベース設計',
  'skills.tools': 'ツール・開発環境',
  'skills.strengths': '主な強み',
  'skills.strengthList': 'プログラミング論理 · アルゴリズム · デバッグ · テスト · コミュニケーション · プロジェクト管理 · チームワーク · 時間管理',
  'projects.kicker': '03 / 主なプロジェクト',
  'projects.title': '課題を解決する<span>プロジェクト。</span>',
  'projects.subtitle': '学業、組織活動、インターンシップ、個人開発で取り組んだプロジェクトです。',
  'projects.warehouseCaption': '倉庫管理ダッシュボード / 01',
  'projects.finalProject': '卒業研究 · 2026',
  'projects.warehouseTitle': '倉庫管理システム',
  'projects.warehouseDescription': 'UD. Tiga Putra Karya Sentosaの木材在庫を記録し、仕入れと販売の取引を管理するWebアプリケーションです。',
  'projects.warehouseFeature1': 'Laravel 12とPHPを用いて、在庫・仕入れ・販売の処理を実装',
  'projects.warehouseFeature2': '27件のマイグレーションで構成したMySQLリレーショナルデータベース',
  'projects.warehouseFeature3': 'ロールベースのアクセス制御、PDF領収書、レポート',
  'projects.warehouseFeature4': 'データベーストランザクションとPHPUnitによる自動テスト',
  'projects.repository': '<span>リポジトリを見る</span> <span>↗</span>',
  'projects.communityWebsite': '地域コミュニティサイト',
  'projects.discoverVillage': '村の魅力を発見',
  'projects.villageHighlights': '観光 · 地元の商店 · 文化',
  'projects.villageCaption': '村の紹介サイト / 02',
  'projects.freelance': 'フリーランス · 2024',
  'projects.mundingTitle': 'ムンディン村の紹介サイト',
  'projects.mundingDescription': '村の観光資源、地元の事業者、文化を紹介するWebサイトです。',
  'projects.mundingFeature1': 'プロジェクト計画とチーム調整を主導',
  'projects.mundingFeature2': '要件と納期を管理',
  'projects.mundingFeature3': 'データベースを設計し、管理画面を開発',
  'projects.mundingFeature4': '技術に詳しくない管理者でもコンテンツを更新できる仕組みを構築',
  'projects.webDevelopment': 'Web開発',
  'projects.database': 'データベース',
  'projects.projectManagement': 'プロジェクト管理',
  'projects.villageWebsite': '村の公式サイト',
  'projects.internshipCaption': 'インターンシップ / 03',
  'projects.internship': 'インターンシップ · 2024',
  'projects.wedomartaniTitle': 'ウェドマルタニ村の紹介サイト',
  'projects.wedomartaniDescription': 'スレマン県ウェドマルタニ村とチャンディ・グバン地区を紹介するWebサイトの開発に参加しました。',
  'projects.wedomartaniFeature1': 'Laravelを使用したWeb機能の開発',
  'projects.wedomartaniFeature2': 'MySQLを使用したデータ管理',
  'projects.onlineServices': 'オンラインサービス',
  'projects.communityCaption': '地域貢献プロジェクト / 04',
  'projects.kkn': 'KKNプロジェクト · 2024',
  'projects.correspondenceTitle': '村の行政文書申請サイト',
  'projects.correspondenceDescription': 'ペカロンガン県スラギ郡テガロントル村の住民が、行政手続きや各種証明書をオンラインで申請できるWebサイトです。',
  'projects.correspondenceFeature1': '行政文書のオンライン申請窓口を開発',
  'projects.correspondenceFeature2': '住民が村の行政サービスを利用しやすい環境を整備',
  'projects.villageSystem': '村情報システム',
  'projects.posCaption': '小売店向けPOSレジ画面',
  'projects.retailPos': '小売店向けPOS · UI',
  'projects.posTitle': '小売店向けPOSレジ画面',
  'projects.posDescription': '商品検索と取引管理を分かりやすくし、会計をスムーズに行えるよう設計した小売店向けPOS画面です。',
  'projects.posFeature1': 'バーコード読み取りと検索可能な商品カタログ',
  'projects.posFeature2': '顧客選択、カート管理、決済フロー',
  'experience.kicker': '04 / 職務経歴',
  'experience.title': '人と協力して<span>取り組む。</span>',
  'experience.projectDate': '2024年7月 — 8月',
  'experience.freelance': 'フリーランス',
  'experience.projectRole': 'プロジェクトマネージャー・バックエンド開発者',
  'experience.projectFeature1': 'ムンディン村の紹介サイト開発を主導しました。',
  'experience.projectFeature2': 'チームと村役場の間で要件、スケジュール、連絡を調整しました。',
  'experience.projectFeature3': 'データベースを設計し、非技術者向けのコンテンツ管理画面を開発しました。',
  'experience.projectFeature4': '2か月以内にサイトを完成させ、公開しました。',
  'experience.internship': 'インターンシップ',
  'experience.webDeveloper': 'Web開発者',
  'experience.internshipFeature': 'LaravelとMySQLを使用し、チャンディ・グバン地区を紹介するウェドマルタニ村のWebサイトを開発しました。',
  'experience.community': 'KKNプロジェクト',
  'experience.communityFeature': '住民の行政手続きを支援する村の文書申請サイトを開発しました。',
  'education.kicker': '05 / 学歴',
  'education.title': '学術的な<span>経歴。</span>',
  'education.degree': '情報学学士 · スマラン',
  'education.gpa': 'GPA 3.46 / 4.00',
  'education.thesis': '卒業研究：UD TPKSの木材在庫と取引を記録する倉庫管理システム（WMS）。',
  'credentials.kicker': '06 / 資格',
  'credentials.title': '学び、<span>成長し続ける。</span>',
  'credentials.certification': '認定資格',
  'credentials.languages': '<strong>語学：</strong>インドネシア語（母語） · 英語（TOEFL予測スコア 503）',
  'github.kicker': '07 / GITHUB',
  'github.title': 'コードを書き、commitし、<span>学び続ける。</span>',
  'github.subtitle': 'リポジトリと開発活動をご覧ください。',
  'github.profile': 'GitHubプロフィール',
  'github.browse': 'リポジトリを見る ↗',
  'github.backend': 'バックエンド開発',
  'github.backendDescription': '実用的なアプリケーションと信頼できるデータ処理。',
  'github.web': 'Webプロジェクト',
  'github.webDescription': '地域の実際のニーズに基づいたソリューション。',
  'github.learning': '継続的な学習',
  'github.learningDescription': '制作実績を見て、GitHubで開発の様子をご覧ください。',
  'contact.kicker': '08 / お問い合わせ',
  'contact.title': '価値あるものを<br><span>一緒に作りましょう。</span>',
  'contact.description': 'バックエンド、フルスタック、品質保証、ソフトウェアテスト分野での仕事やコラボレーションの機会を歓迎します。',
  'contact.action': '<span>お問い合わせ</span> <span>↗</span>',
  'footer.credit': '心を込めてデザイン・開発しました。©',
  'footer.top': 'トップへ戻る ↑'
};

const indonesianAltText = {
  'alt.profile': 'Potret Galih Aji Syafaat',
  'alt.warehouse': 'Dasbor sistem manajemen gudang UD. Tiga Putra Karya Sentosa',
  'alt.pos': 'Antarmuka kasir ritel dengan pencarian produk, pemindaian barcode, dan keranjang belanja'
};

const japaneseAltText = {
  'alt.profile': 'ガリ・アジ・シャファアトのポートレート',
  'alt.warehouse': 'UD. Tiga Putra Karya Sentosaの倉庫管理システムのダッシュボード',
  'alt.pos': '商品検索、バーコード読み取り、ショッピングカートを備えた小売店向けPOS画面'
};

const i18nElements = [...document.querySelectorAll('[data-i18n]')];
const originalMarkup = new Map(i18nElements.map((element) => [element, element.innerHTML]));
const i18nAltElements = [...document.querySelectorAll('[data-i18n-alt]')];
const originalAltText = new Map(i18nAltElements.map((element) => [element, element.alt]));
const translationsByLanguage = {
  id: indonesianTranslations
};
const altTextByLanguage = {
  id: indonesianAltText
};
const originalTitle = document.title;
const originalDescription = descriptionMeta?.content;
const originalOgDescription = ogDescriptionMeta?.content;
let currentLanguage = 'en';

const updateControlLabels = () => {
  const isIndonesian = currentLanguage === 'id';
  const isDark = document.documentElement.dataset.theme === 'dark';

  if (mainNavigation) {
    const label = isIndonesian
      ? 'Navigasi utama'
      : 'Main navigation';
    mainNavigation.setAttribute('aria-label', label);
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
    const nextLanguageLabel = isIndonesian ? 'Inggris' : 'Indonesian';
    const label = isIndonesian
      ? `Ganti bahasa ke ${nextLanguageLabel}`
      : `Switch language to ${nextLanguageLabel}`;
    languageToggle.setAttribute('aria-label', label);
    languageToggle.title = label;
    if (languageLabel) {
      languageLabel.textContent = currentLanguage === 'en' ? 'ID' : 'EN';
    }
  }
  if (menuToggle) {
    const isOpen = navLinks?.classList.contains('open');
    menuToggle.setAttribute('aria-label', isIndonesian
      ? (isOpen ? 'Tutup navigasi' : 'Buka navigasi')
      : (isOpen ? 'Close navigation' : 'Open navigation'));
  }
  if (imageLightbox) {
    imageLightbox.setAttribute('aria-label', isIndonesian
      ? 'Pratinjau gambar ukuran penuh'
      : 'Full-size image preview');
  }
  if (lightboxClose) {
    lightboxClose.setAttribute('aria-label', isIndonesian
      ? 'Tutup pratinjau gambar'
      : 'Close image preview');
  }

  document.querySelectorAll('.zoomable-image').forEach((image) => {
    const prefix = isIndonesian
      ? 'Lihat gambar ukuran penuh: '
      : 'View full-size image: ';
    image.setAttribute('aria-label', `${prefix}${image.alt}`);
  });
};

const setLanguage = (language) => {
  if (language !== 'en' && language !== 'id') {
    throw new Error(`Unsupported language: "${language}"`);
  }

  currentLanguage = language;
  document.documentElement.lang = language;

  i18nElements.forEach((element) => {
    const markup = language === 'id'
      ? translationsByLanguage.id[element.dataset.i18n]
      : originalMarkup.get(element);
    if (markup === undefined) {
      throw new Error(`Missing ${language} translation for "${element.dataset.i18n}"`);
    }
    element.innerHTML = markup;
  });

  i18nAltElements.forEach((element) => {
    const altText = language === 'en'
      ? originalAltText.get(element)
      : altTextByLanguage[language][element.dataset.i18nAlt];
    if (altText === undefined) {
      throw new Error(`Missing ${language} alt text for "${element.dataset.i18nAlt}"`);
    }
    element.alt = altText;
  });

  if (language === 'id') {
    document.title = 'Galih Aji Syafaat | Portofolio Pengembang';
    if (descriptionMeta) {
      descriptionMeta.content = 'Galih Aji Syafaat — Lulusan Informatika dengan fokus backend, full-stack, QA, dan software testing. Lihat proyek, pengalaman, keahlian, dan kontak.';
    }
    if (ogDescriptionMeta) {
      ogDescriptionMeta.content = 'Pengembangan backend dan full-stack, quality assurance, software testing, dan rekayasa basis data.';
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
const initialLanguage = savedLanguage === 'id' ? 'id' : 'en';
if (savedLanguage !== initialLanguage) {
  localStorage.setItem('portfolio-language', initialLanguage);
}
setLanguage(initialLanguage);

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

const ageValue = document.getElementById('ageValue');
if (ageValue) {
  const updateAge = () => {
    const now = new Date();
    const age = now.getFullYear() - 2002 - (now.getMonth() < 3 ? 1 : 0);
    ageValue.textContent = String(age);
    const nextUpdate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    window.setTimeout(updateAge, nextUpdate.getTime() - now.getTime());
  };

  updateAge();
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

const pageFlowLine = document.querySelector('.page-flow-line');
const pageFlowPath = pageFlowLine?.querySelector('path');

if (pageFlowLine && pageFlowPath) {
  let drawFrame = 0;

  const drawPageFlowLine = () => {
    drawFrame = 0;

    const width = document.documentElement.clientWidth;
    const pageHeight = document.body.scrollHeight;
    const sections = [...document.querySelectorAll('main > section')];
    const header = document.querySelector('.site-header');
    const startX = width * 0.5;
    const startY = header ? header.offsetHeight + 8 : 8;
    const path = [`M ${startX} ${startY}`];

    pageFlowLine.setAttribute('viewBox', `0 0 ${width} ${pageHeight}`);

    const profileOrbit = document.querySelector('.orbit-a');
    if (profileOrbit) {
      const orbitBounds = profileOrbit.getBoundingClientRect();
      const orbitStyle = getComputedStyle(profileOrbit);
      const rx = parseFloat(orbitStyle.width) / 2;
      const ry = parseFloat(orbitStyle.height) / 2;
      const orbitCenterX = (orbitBounds.left + orbitBounds.right) / 2;
      const orbitCenterY = (orbitBounds.top + orbitBounds.bottom) / 2 + window.scrollY;
      const orbitAngle = -25 * Math.PI / 180;
      const cos = Math.cos(orbitAngle);
      const sin = Math.sin(orbitAngle);
      const toPage = ([x, y]) => [
        orbitCenterX + x * cos - y * sin,
        orbitCenterY + x * sin + y * cos
      ];
      const orbitStart = toPage([rx, 0]);
      const kappa = 0.55228475;
      const orbitCurves = [
        [[rx, kappa * ry], [kappa * rx, ry], [0, ry]],
        [[-kappa * rx, ry], [-rx, kappa * ry], [-rx, 0]],
        [[-rx, -kappa * ry], [-kappa * rx, -ry], [0, -ry]],
        [[kappa * rx, -ry], [rx, -kappa * ry], [rx, 0]]
      ];
      const approachMid = {
        x: width * 0.68,
        y: startY + (orbitStart[1] - startY) * 0.48
      };

      path.push(
        `C ${startX + width * 0.14} ${startY + 12}, ` +
        `${approachMid.x - width * 0.12} ${approachMid.y - 35}, ` +
        `${approachMid.x} ${approachMid.y} ` +
        `C ${approachMid.x + width * 0.12} ${approachMid.y + 35}, ` +
        `${orbitStart[0] - width * 0.08} ${orbitStart[1] - 46}, ` +
        `${orbitStart[0]} ${orbitStart[1]}`
      );

      orbitCurves.forEach(([controlOne, controlTwo, end]) => {
        const first = toPage(controlOne);
        const second = toPage(controlTwo);
        const target = toPage(end);
        path.push(`C ${first[0]} ${first[1]}, ${second[0]} ${second[1]}, ${target[0]} ${target[1]}`);
      });

      const home = sections[0];
      const homeBounds = home ? home.getBoundingClientRect() : null;
      const flowStart = {
        x: width * 0.5 + width * 0.06,
        y: homeBounds ? homeBounds.bottom + window.scrollY - 28 : orbitStart[1] + ry
      };
      const connectorOne = {
        x: width * 0.68,
        y: orbitStart[1] + Math.min(90, ry * 0.42)
      };
      const connectorTwo = {
        x: width * 0.36,
        y: flowStart.y - Math.min(110, ry * 0.5)
      };
      path.push(
        `C ${orbitStart[0] + 42} ${orbitStart[1] + 28}, ` +
        `${connectorOne.x + width * 0.1} ${connectorOne.y - 35}, ` +
        `${connectorOne.x} ${connectorOne.y} ` +
        `C ${connectorOne.x - width * 0.08} ${connectorOne.y + 110}, ` +
        `${connectorTwo.x + width * 0.14} ${connectorTwo.y - 100}, ` +
        `${connectorTwo.x} ${connectorTwo.y} ` +
        `C ${connectorTwo.x - width * 0.12} ${connectorTwo.y + 90}, ` +
        `${flowStart.x - width * 0.1} ${flowStart.y - 40}, ` +
        `${flowStart.x} ${flowStart.y}`
      );

      const points = [flowStart];
      sections.slice(1).forEach((section, sectionIndex) => {
        const bounds = section.getBoundingClientRect();
        const top = bounds.top + window.scrollY;
        const height = bounds.height;

        [0.16, 0.38, 0.62, 0.84].forEach((fraction, pointIndex) => {
          const phase = (sectionIndex + 1) * 1.7 + (pointIndex + 1) * 2.4;
          const offset = Math.sin(phase) * 0.24 + Math.cos(phase * 0.71) * 0.07;
          points.push({
            x: width * (0.5 + offset),
            y: top + height * fraction
          });
        });
      });

      const footer = document.querySelector('.footer');
      const footerBounds = footer?.getBoundingClientRect();
      points.push({
        x: width * 0.5 + Math.sin(sections.length * 1.7) * width * 0.18,
        y: footerBounds ? footerBounds.bottom + window.scrollY - 20 : pageHeight - 8
      });

      for (let index = 0; index < points.length - 1; index += 1) {
        const previous = points[Math.max(0, index - 1)];
        const current = points[index];
        const next = points[index + 1];
        const following = points[Math.min(points.length - 1, index + 2)];
        const controlOne = {
          x: current.x + (next.x - previous.x) / 6,
          y: current.y + (next.y - previous.y) / 6
        };
        const controlTwo = {
          x: next.x - (following.x - current.x) / 6,
          y: next.y - (following.y - current.y) / 6
        };
        path.push(
          `C ${controlOne.x} ${controlOne.y}, ${controlTwo.x} ${controlTwo.y}, ${next.x} ${next.y}`
        );
      }
    } else {
      const firstPoint = { x: startX + width * 0.12, y: startY + 120 };
      const endPoint = { x: width * 0.5, y: pageHeight - 8 };
      path.push(
        `C ${startX + width * 0.15} ${startY + 70}, ${firstPoint.x} ${firstPoint.y}, ${firstPoint.x} ${firstPoint.y}`
      );
      const points = [firstPoint, endPoint];
      points.forEach((point, index) => {
        if (index === points.length - 1) return;
        const next = points[index + 1];
        const span = next.y - point.y;
        path.push(
          `C ${point.x + width * 0.12} ${point.y + span * 0.32}, ` +
          `${next.x - width * 0.12} ${point.y + span * 0.68}, ${next.x} ${next.y}`
        );
      });
    }

    pageFlowPath.setAttribute('d', path.join(' '));
  };

  const schedulePageFlowLine = () => {
    if (!drawFrame) {
      drawFrame = window.requestAnimationFrame(drawPageFlowLine);
    }
  };

  drawPageFlowLine();
  window.addEventListener('resize', schedulePageFlowLine, { passive: true });
  window.addEventListener('load', schedulePageFlowLine, { once: true });
  languageToggle?.addEventListener('click', schedulePageFlowLine);

  if ('ResizeObserver' in window) {
    const flowResizeObserver = new ResizeObserver(schedulePageFlowLine);
    document.querySelectorAll('main > section, .footer').forEach((section) => {
      flowResizeObserver.observe(section);
    });
  }
}
