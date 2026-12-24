/**
 * Indonesian copy. Same shape as en.ts; plain-language version approved by the owner on 2026-12-22.
 * Numbers, names and claims must match en.ts. Question weights are copied from en.ts, never typed here.
 */

import * as en from './en';
import { siteBase, type Service, type CaseStudy, type Question, type Image } from './shared';

export const site: typeof en.site = {
  ...siteBase,
  role: 'Product Engineer: produk digital & AI',
  location: 'Bandung, Indonesia',
  title: 'Iqbal Fauzi, product engineer produk digital dan AI di Bandung',
  description:
    'Saya membangun produk digital dan AI untuk bisnis di Indonesia, dari ide pertama sampai rilis, dan membantu tim engineering bekerja dengan AI. Membangun aplikasi Android sejak 2018.',
  availability: 'Menerima satu proyek baru mulai Januari 2027',
};

export const nav: typeof en.nav = [
  { href: '#services', label: 'Layanan' },
  // Same order as the sections on the page.
  { href: '#check', label: 'Cek kesiapan' },
  { href: '#work', label: 'Proyek' },
  { href: '#about', label: 'Tentang' },
  { href: '#faq', label: 'FAQ' },
];

export const hero: typeof en.hero = {
  ...en.hero,
  headlineBefore: 'Dari ide bisnis Anda, jadi produk digital dan AI yang ',
  headlineMark: 'benar-benar dipakai',
  headlineAfter: '.',
  sub: 'Saya membawa ide dari obrolan pertama sampai produk yang rilis di store atau web, dengan AI di bagian yang memang membantu. Saya membangun aplikasi Android sejak 2018, bekerja di Bobobox sejak 2020, dan membangun AI harness yang dipakai tim tech mereka untuk menulis kode.',
  primaryCta: { href: '#check', label: 'Coba cek kesiapan' },
  secondaryCta: {
    label: 'Chat saya di WhatsApp',
    text: 'Halo Iqbal, saya menemukan situs Anda dan ingin ngobrol soal produk kami.',
  },
};

export const proof: typeof en.proof = [
  {
    figure: '60K',
    label: 'pengguna aktif bulanan',
    text: 'Di aplikasi Android Bobobox, setelah saya memimpin perombakan struktur aplikasinya. Skor kepuasan pengguna (NPS) 8,5 dari 10.',
    source: 'Bobobox, 2020 sampai sekarang',
  },
  {
    figure: '99,9%',
    label: 'bebas crash',
    text: 'Pemakaian aplikasi Bobobox tanpa tertutup sendiri, menurut laporan Firebase Crashlytics. Angka ini dijaga dengan memperbaiki setiap crash begitu muncul.',
    source: 'Bobobox',
  },
  {
    figure: '50%',
    label: 'lebih hemat biaya peta',
    text: 'Untuk fitur tampilan Google Maps di aplikasi.',
    source: 'Bobobox',
  },
  {
    figure: '99%',
    label: 'lebih sedikit bug',
    text: 'Tiga bulan setelah saya merombak struktur aplikasinya. Aplikasinya mencapai 200 ribu pengguna aktif bulanan dalam setahun.',
    source: 'Quran Belajar Indonesia, konsultasi',
  },
];

export const problems: typeof en.problems = {
  heading: 'Biasanya saya masuk di sini',
  items: [
    {
      title: 'Anda punya ide produk, tapi belum punya tim untuk membangunnya.',
      body: 'Merekrut satu tim penuh sebelum tahu idenya jalan adalah taruhan besar. Versi pertama yang dibangun satu engineer senior jauh lebih kecil risikonya.',
    },
    {
      title: 'Karyawan Anda menghabiskan berjam-jam untuk pekerjaan yang bisa diambil alih AI.',
      body: 'Menjawab pertanyaan pelanggan yang itu-itu saja, membaca dokumen, menyalin data dari satu sistem ke sistem lain.',
    },
    {
      title: 'Engineer Anda sudah pakai AI, tapi masing-masing dengan caranya sendiri.',
      body: 'Ada yang pakai ChatGPT, ada yang pakai Claude atau Copilot, dan tidak ada aturan yang sama. Masalah di kode buatan AI baru ketahuan saat kodenya diperiksa.',
    },
    {
      title: 'Aplikasi mobile Anda tertinggal, rapuh, atau tanpa pemimpin.',
      body: 'Versi iOS rilis belakangan, setiap perbaikan merusak bagian lain, atau belum ada orang senior yang menentukan arah.',
    },
  ],
};

export const services: Service[] = [
  {
    id: 'ai-product',
    name: 'Membangun produk AI untuk bisnis Anda',
    tile: { name: 'Produk AI untuk bisnis Anda', line: 'Menjawab pelanggan, membaca dokumen, atau menambah AI di aplikasi yang sudah berjalan' },
    summary:
      'Ide yang intinya AI, dibangun jadi sesuatu yang bisa dipakai pelanggan atau karyawan Anda: asisten yang menjawab pertanyaan pelanggan, tool yang membaca dokumen untuk tim Anda, atau fitur AI di aplikasi yang sudah berjalan. Saya mulai dari masalah bisnisnya, memilih model AI yang cocok, menjaga biaya operasionalnya, dan merilis versi pertama yang bisa langsung dicoba.',
    includes: [
      'Obrolan pertama soal masalah bisnisnya, sebelum memilih AI apa pun',
      'Versi kecil yang sudah berjalan dan bisa dicoba pengguna sungguhan sejak awal',
      'AI yang terhubung ke data dan dokumen Anda sendiri',
      'Batas pemakaian dan pemantauan biaya, supaya tagihan bulanan tidak mengejutkan',
      'Serah terima: kode, pengaturan, dan cara menjalankannya',
    ],
    fit: 'Anda sudah tahu masalah bisnisnya dan ingin produk yang berjalan, bukan kajian panjang dulu.',
    proof: 'Bobobox: AI harness yang saya bangun untuk tim tech pada 2025. CoPrompt, Robithoh, dan Talangraga Umroh: produk yang saya bawa sendiri dari ide sampai rilis.',
    ask: 'Halo Iqbal, saya ingin ngobrol soal membangun produk AI untuk bisnis kami.',
    cta: 'Tanya soal produk AI',
  },
  {
    id: 'product',
    name: 'Membangun produk digital, dari ide sampai rilis',
    tile: { name: 'Produk digital, dari ide sampai rilis', line: 'Web, Android, dan iOS, sampai bisa diunduh orang' },
    summary:
      'Produk web atau mobile yang dibawa dari ide Anda sampai rilis dan bisa dibuka atau diunduh orang: apa yang masuk ke versi pertama, tampilannya, aplikasinya, sampai rilisnya. Android dan iOS bisa berbagi satu kode, jadi Anda membayar satu aplikasi, bukan dua.',
    includes: [
      'Menentukan bersama apa yang masuk ke rilis pertama, dan apa yang menyusul',
      'Web, Android, dan iOS, dengan Android dan iOS berbagi satu kode (Kotlin Multiplatform)',
      'Rilis ke Google Play, App Store, atau web',
      'Laporan crash dan hal dasar supaya produknya tetap berjalan setelah rilis',
    ],
    fit: 'Anda punya ide bisnis atau proses internal yang butuh aplikasi sendiri, dan belum punya tim engineering untuk itu.',
    proof: 'CoPrompt, Robithoh, dan Talangraga Umroh, dibangun dan dirilis sendiri. Bobobox, tempat saya mengerjakan aplikasinya sejak 2020.',
    ask: 'Halo Iqbal, saya ingin membangun produk digital untuk bisnis kami.',
    cta: 'Tanya soal membangun produk',
  },
  {
    id: 'ai',
    name: 'Menyiapkan AI untuk tim engineering Anda',
    tile: { name: 'AI untuk tim engineering Anda', line: 'AI yang membaca aturan tim sebelum menulis kode' },
    summary:
      'Saya menyiapkan AI harness untuk tim Anda: aturan dan konteks proyek yang dibaca AI sebelum menulis kode, ditulis supaya tidak terikat ke satu tool. AI juga dihubungkan ke dokumentasi internal Anda, dan tim dibiasakan menulis spesifikasi sebelum AI menulis kodenya. Dengan begitu, kode buatan AI sudah mengikuti standar tim sebelum diperiksa.',
    includes: [
      'AI harness: aturan tim dan konteks proyek yang dibaca AI setiap engineer',
      'Aturan yang tidak terikat ke satu tool, jadi tim bisa mengganti atau menambah AI agent tanpa menulis ulang aturannya',
      'Menghubungkan AI ke dokumentasi, sistem, dan tiket kerja yang sudah dipakai tim Anda',
      'Alur kerja di mana spesifikasi ditulis dulu, baru AI menulis kodenya',
      'Panduan untuk memeriksa kode yang ditulis AI',
    ],
    fit: 'Engineer Anda sudah memakai AI atau mau mulai memakainya, dan Anda ingin hasilnya konsisten.',
    proof: 'Bobobox: AI harness yang saya bangun sendiri pada 2025, dengan standar yang saya susun bersama CTO. Tim memakainya dengan Claude Code.',
    ask: 'Halo Iqbal, saya ingin ngobrol soal menyiapkan AI untuk tim engineering kami.',
    cta: 'Tanya soal AI untuk tim Anda',
  },
  {
    id: 'mobile',
    name: 'Pekerjaan aplikasi mobile: berbagi kode, aplikasi lama, lead paruh waktu',
    tile: { name: 'Aplikasi mobile yang sudah ada', line: 'Satu kode untuk Android dan iOS, aplikasi lama dibenahi, lead paruh waktu' },
    summary:
      'Untuk perusahaan yang sudah punya aplikasi mobile: membuat Android dan iOS berbagi satu kode, membenahi aplikasi Android lama bagian demi bagian, atau menghadirkan orang senior yang memimpin tim mobile beberapa hari dalam seminggu.',
    includes: [
      'Android dan iOS berbagi satu kode (Kotlin Multiplatform), dipindahkan bertahap',
      'Aplikasi Android lama dibenahi bagian demi bagian, supaya perbaikan di satu tempat tidak merusak bagian lain',
      'Pemantauan crash, dan test otomatis untuk alur utama aplikasi',
      'Lead paruh waktu: keputusan teknis, review kode, interview rekrutmen, dan mentoring',
    ],
    fit: 'Anda sudah punya aplikasi mobile dan timnya, tapi versi iOS tertinggal, kodenya rapuh, atau belum ada orang senior yang menentukan arah.',
    proof: 'Bobobox (perombakan struktur aplikasi, Android dan iOS berbagi kode), Jasamedika (kode Java dipindah ke Kotlin), Quran Belajar Indonesia.',
    ask: 'Halo Iqbal, saya ingin ngobrol soal aplikasi mobile kami.',
    cta: 'Tanya soal aplikasi mobile Anda',
  },
];

const enWork = Object.fromEntries(en.work.map((c) => [c.id, c]));
// Same screenshots as en.ts, described in Indonesian.
const withAlt = (shots: Image[], alts: string[]): Image[] => shots.map((s, i) => ({ ...s, alt: alts[i] }));

export const work: CaseStudy[] = [
  {
    ...enWork['bobobox-ai'],
    cover: { name: 'AI harness Bobobox', category: 'AI untuk tim engineering', facts: ['Standar tim tech sejak 2025', 'Disusun bersama CTO'] },
    name: 'Bobobox: AI harness untuk tim tech',
    context: 'Standar pemakaian AI untuk tim engineering',
    role: 'Senior Android Engineer, menyusun standar bersama CTO',
    problem:
      'Tim tech belum banyak memakai AI untuk menulis kode, dan belum ada aturan soal cara memakainya.',
    work: [
      'Membangun AI harness sendiri: aturan dan konteks proyek yang dibaca AI sebelum menulis kode',
      'Menyusun standar pemakaian AI untuk tim tech bersama CTO',
      'Menyiapkan harness untuk Claude Code, tool yang dipakai tim',
      'Menulis aturannya supaya bisa dibaca AI agent lain juga, jadi tim tidak terikat ke satu tool',
    ],
    results: ['Standar AI tim tech sejak 2025', 'Disusun bersama CTO', 'Tidak terikat ke satu AI tool'],
  },
  {
    ...enWork.bobobox,
    cover: { name: 'Bobobox', category: 'Aplikasi hotel dan kontrol kamar', facts: ['60 ribu pengguna aktif bulanan', '99,9% bebas crash'] },
    context: 'Aplikasi hotel kapsul dan kabin, dengan kamar yang dikendalikan dari aplikasi',
    role: 'Android Engineer, sekarang Senior Android Engineer (karyawan tetap)',
    period: 'Maret 2020 sampai sekarang',
    problem:
      'Aplikasi Android yang semua kodenya bertumpuk di satu tempat, padahal harus menangani booking sekaligus mengendalikan kamar fisik. Aplikasi iOS-nya dibuat terpisah.',
    work: [
      'Memimpin perombakan struktur aplikasi, dari satu tumpukan kode menjadi bagian-bagian yang terpisah',
      'Membangun kontrol kamar: tamu membuka pintu dan mengatur lampu dari aplikasi',
      'Memasang laporan crash dan memperbaiki masalah begitu muncul',
      'Memangkas biaya fitur peta (Google Maps) sampai setengahnya',
      'Membuat aplikasi Android dan iOS berbagi kode, plus satu sistem pengaturan fitur untuk Android, iOS, dan web',
      'Melatih tim QA membuat test otomatis',
    ],
    results: ['60 ribu pengguna aktif bulanan', 'NPS 8,5 / 10', '99,9% bebas crash', 'Biaya peta turun 50%'],
    diagram: {
      label: 'Dulu: satu modul app, pemesanan, kontrol kamar, dan peta saling bergantung. Sekarang: app dipecah jadi satu modul per fitur.',
      before: 'Dulu: satu modul app',
      after: 'Sekarang: satu modul per fitur',
      app: 'app',
      features: ['Pemesanan', 'Kontrol kamar', 'Peta'],
      more: '+ fitur lain',
    },
    link: { href: enWork.bobobox.link!.href, label: 'Bobobox di Google Play' },
    demo: { href: enWork.bobobox.demo!.href, label: 'Coba demo pengendali pod' },
    shots: withAlt(enWork.bobobox.shots!, [
      'Layar beranda aplikasi Bobobox: Bobopod, Bobocabin dan layanan lain, promo Bobocabin, dan cabang per provinsi.',
      'Halaman Bobocabin Signature Sukawana di Bandung pada aplikasi Bobobox, dengan rating, fasilitas, harga, dan tombol Select cabin.',
    ]),
  },
  {
    ...enWork.qbi,
    cover: { name: 'Quran Belajar Indonesia', category: 'Aplikasi baca dan belajar Al-Qur\'an', facts: ['Bug turun 99%', '200 ribu pengguna aktif bulanan'] },
    context: 'Aplikasi membaca dan belajar Al-Qur\'an',
    role: 'Senior Android Engineer, konsultan paruh waktu untuk PT Al Qosbah Inovasi Digital',
    period: 'Oktober 2021 sampai November 2023',
    problem:
      'Bug sering muncul, rilis lambat, dan penanda ayat harus pas persis dengan halaman Mushaf hasil scan di semua ukuran layar.',
    work: [
      'Merencanakan dan mengerjakan perombakan struktur yang menghilangkan sebagian besar bug berulang',
      'Membuat penanda ayat yang tetap pas di halaman Mushaf, di layar ukuran berapa pun',
      'Membuat pengingat waktu salat yang dirancang supaya hemat baterai',
    ],
    results: ['Bug turun 99% dalam 3 bulan', '200 ribu pengguna aktif bulanan dalam setahun'],
    link: { href: enWork.qbi.link!.href, label: 'Quran Belajar Indonesia di Google Play' },
    demo: { href: enWork.qbi.demo!.href, label: 'Coba demo penanda ayat' },
    shots: withAlt(enWork.qbi.shots!, [
      'Layar beranda Quran Belajar Indonesia: jadwal salat Bandung, pencarian ayat dan hadis, dan rak berbagai edisi Al-Qur\'an.',
    ]),
  },
  {
    ...enWork.psc119,
    cover: { name: 'PSC 119', category: 'Panggilan ambulans darurat', facts: ['Dibangun dari nol', 'Navigasi ambulans langsung'] },
    name: 'PSC 119 dan Buku Dokter',
    context: 'Aplikasi layanan gawat darurat dan kesehatan',
    period: 'Februari 2019 sampai Maret 2020',
    problem:
      'Dua aplikasi kesehatan yang dibangun dari nol, salah satunya memandu sopir ambulans ke lokasi pasien secara real time.',
    work: [
      'Membangun kedua aplikasi dari nol',
      'Memasang navigasi peta untuk mengarahkan ambulans secara langsung di PSC 119',
      'Memindahkan kode lama perusahaan dari Java ke Kotlin',
    ],
    results: ['PSC 119 diluncurkan', 'Kode Java dipindah ke Kotlin'],
  },
];



const [enRobithoh, enCoprompt] = en.apps;

export const apps: typeof en.apps = [
  {
    ...enRobithoh,
    cover: { name: 'Robithoh', category: 'Aplikasi ibadah buatan sendiri', facts: ['Jalan tanpa internet', '8 widget layar utama'] },
    shots: withAlt(enRobithoh.shots, ['Layar beranda Robithoh: waktu salat berikutnya, maklumat, dan menu amaliyah.']),
  },
  {
    ...enCoprompt,
    cover: { name: 'CoPrompt', category: 'Teleprompter buatan sendiri', facts: ['Tanpa akun, tanpa iklan', 'Tanpa izin internet'] },
    // The app itself is translated, so these are the Indonesian screens.
    shots: [
      { ...enCoprompt.shots[0], src: '/img/app-coprompt-editor-id.webp', alt: 'Editor CoPrompt berisi naskah dengan catatan isyarat di dalam kurung siku.' },
      { ...enCoprompt.shots[1], src: '/img/app-coprompt-play-id.webp', alt: 'CoPrompt menggulir naskah dengan huruf besar, isyaratnya berwarna oranye.' },
    ],
  },
];

const [talangraga, robithohWeb, podDemo, verseDemo] = en.alsoTry.items;

export const alsoTry: typeof en.alsoTry = {
  heading: 'Lainnya yang bisa langsung dibuka',
  items: [
    { ...talangraga, body: 'Buku kas bersama untuk program tabungan umrah berkelompok, menggantikan pencatatan manual di buku.' },
    { ...robithohWeb, name: 'Robithoh versi web', body: 'Aplikasi pendamping ibadahnya, di browser.' },
    { ...podDemo, name: 'Demo pengendali pod', body: 'Simulasi yang mengirim perintah pintu dan lampu ke smart pod. Tanpa perangkat sungguhan, sekitar 13 MB.' },
    { ...verseDemo, name: 'Demo penanda ayat', body: 'Perhitungan penanda ayat dari Quran Belajar Indonesia, dengan slider ukuran layar. Sekitar 13 MB.' },
  ],
};

export const process: typeof en.process = {
  heading: 'Bagaimana proyek dimulai',
  steps: [
    {
      title: 'Kita bahas masalahnya',
      body: 'Lewat call atau WhatsApp. Anda cerita idenya, atau apa yang bermasalah, lalu saya bertanya soal bisnisnya, penggunanya, dan aplikasi yang sudah ada kalau ada.',
    },
    {
      title: 'Saya tuliskan rencananya',
      body: 'Untuk produk baru: apa yang masuk ke versi pertama dan apa yang menyusul. Untuk aplikasi yang sudah ada: saya baca kodenya dulu. Apa pun kasusnya, Anda mendapat apa yang akan saya bangun duluan dan perkiraan waktu tiap bagiannya.',
    },
    {
      title: 'Kita sepakati ruang lingkupnya',
      body: 'Bisa berupa pekerjaan dengan batas yang jelas, misalnya satu bagian aplikasi dipindah ke kode bersama, atau sejumlah hari tetap per minggu untuk memimpin tim.',
    },
    {
      title: 'Saya bekerja di dalam tim Anda',
      body: 'Saya bekerja langsung di kode dan pemeriksaan kode tim Anda, dan ikut rapat harian kalau diminta. Yang saya bangun saya dokumentasikan, supaya tim Anda bisa merawatnya setelah saya selesai.',
    },
  ],
};

export const about: typeof en.about = {
  ...en.about,
  heading: 'Tentang saya',
  timeline: [
    { when: '2025–sekarang', where: 'Bobobox', what: 'Senior Android Engineer, sekaligus membangun AI harness untuk tim tech', current: true },
    { when: '2020–2025', where: 'Bobobox', what: 'Android Engineer' },
    { when: '2021–2023', where: 'Quran Belajar Indonesia', what: 'Konsultan paruh waktu untuk Al Qosbah' },
    { when: '2019–2020', where: 'Jasamedika', what: 'Aplikasi kesehatan dan panggilan ambulans' },
    { when: '2018', where: 'Kinest', what: 'Aplikasi HR internal' },
  ],
  education: 'Teknik Informatika, Universitas Siliwangi, Tasikmalaya',
  paragraphs: [
    'Saya Iqbal Fauzi, Android engineer di Bandung. Saya mulai pada 2018 dengan aplikasi HR internal di Kinest, lalu membangun aplikasi kesehatan dan gawat darurat di Jasamedika. Sejak Maret 2020 saya bekerja di Bobobox, sekarang sebagai Senior Android Engineer. Pada 2025 saya juga membangun AI harness untuk tim tech Bobobox.',
    'Dari 2021 sampai 2023 saya juga menjadi konsultan paruh waktu untuk Al Qosbah di Quran Belajar Indonesia.',
    'Saya kuliah Teknik Informatika di Universitas Siliwangi, Tasikmalaya.',
  ],
  photo: en.about.photo && {
    ...en.about.photo,
    alt: 'Iqbal Fauzi, berkacamata dan berkaus hitam, dengan latar abu-abu polos.',
  },
  stack: en.about.stack.map((t) => (t === 'Swift (working level)' ? 'Swift (level kerja)' : t)),
};

export const testimonials: typeof en.testimonials = [];

/** "Can we work in Bahasa Indonesia?" is left out here on purpose: the reader is already reading Indonesian. */
export const faq: typeof en.faq = [
  {
    q: 'Tim kami belum banyak memakai AI. Apakah tetap bisa?',
    a: 'Bisa. Tim tech Bobobox juga belum banyak memakai AI waktu saya membangun harness-nya pada 2025. Saya mulai dari aturan dan konteks proyek, lalu tim memakainya dengan Claude Code.',
  },
  {
    q: 'Apakah aplikasinya harus dibuat ulang dari awal supaya Android dan iOS bisa berbagi kode?',
    a: 'Tidak. Kodenya dipindah sedikit demi sedikit, dan aplikasi Android tetap rilis selama itu. Bagian pertama yang dipindah biasanya koneksi ke server atau penyimpanan data, karena tidak punya tampilan dan mudah dites di kedua platform.',
  },
  {
    q: 'Apakah tim iOS kami harus belajar bahasa pemrograman baru?',
    a: 'Tidak banyak. Mereka tetap membuat tampilan iOS dengan cara yang biasa, dan memakai kode bersama seperti memakai library lain. Sebaiknya ada satu orang di tim iOS yang bisa membaca Kotlin untuk memeriksa kode, dan saya bantu soal itu selama proyek berjalan.',
  },
  {
    q: 'Apakah Anda bersedia menandatangani NDA?',
    a: 'Ya. Saya menandatangani NDA Anda sebelum melihat kode apa pun, dan saya tidak menyebut nama klien di situs ini tanpa izin.',
  },
  {
    q: 'Jawaban saya di cek kesiapan disimpan ke mana?',
    a: 'Tidak ada yang keluar dari browser Anda. Skornya dihitung di halaman ini. Pesan yang dibuatnya baru terkirim ke WhatsApp atau email saya kalau Anda menekan tombol kirim.',
  },
];

/* ---------------- Readiness check ---------------- */

const questionText: Record<string, { text: string; options: Record<string, string> }> = {
  stage: {
    text: 'Di tahap mana produk Anda sekarang?',
    options: {
      idea: 'Masih berupa ide',
      manual: 'Sekarang dikerjakan manual, lewat spreadsheet, chat, atau kertas',
      live: 'Produk web atau mobile yang sudah dipakai orang',
      unsure: 'Saya kurang yakin cara menjelaskannya',
    },
  },
  goal: {
    text: 'Apa yang ingin Anda selesaikan duluan?',
    options: {
      launch: 'Meluncurkan aplikasi atau website baru',
      automate: 'Menyerahkan pekerjaan berulang ke AI, seperti menjawab pelanggan atau membaca dokumen',
      'ai-feature': 'Menambahkan fitur AI ke produk yang sudah ada',
      'team-ai': 'Membuat engineer kami memakai AI dengan cara yang sama',
      mobile: 'Membenahi atau mengembangkan aplikasi mobile yang sudah ada',
    },
  },
  users: {
    text: 'Siapa yang akan memakainya?',
    options: {
      customers: 'Pelanggan kami',
      staff: 'Karyawan kami sendiri',
      both: 'Keduanya',
      unsure: 'Belum diputuskan',
    },
  },
  data: {
    text: 'Pekerjaannya bergantung pada informasi apa?',
    options: {
      organised: 'Dokumen, FAQ, atau catatan yang cukup rapi',
      scattered: 'Tersebar di spreadsheet, chat, dan ingatan orang',
      system: 'Sudah ada di sistem atau database',
      little: 'Belum banyak',
      unsure: 'Tidak tahu',
    },
  },
  team: {
    text: 'Siapa yang akan merawatnya setelah jadi?',
    options: {
      none: 'Kami tidak punya engineer',
      small: 'Satu atau dua engineer',
      nolead: 'Tim engineering tanpa orang senior yang memimpin',
      led: 'Tim engineering dengan orang senior yang memimpin',
      vendor: 'Agensi atau vendor luar',
    },
  },
  timeline: {
    text: 'Kapan versi pertama sebaiknya sudah dipakai orang?',
    options: {
      soon: 'Dalam 2 bulan',
      quarter: 'Dalam 3 sampai 6 bulan',
      open: 'Belum ada target',
    },
  },
};

/** Same ids and weights as en.ts; only the text changes. Throws at build time if a translation is missing. */
export const questions: Question[] = en.questions.map((q) => {
  const t = questionText[q.id];
  if (!t) throw new Error(`Missing Indonesian text for question ${q.id}`);
  return {
    ...q,
    text: t.text,
    options: q.options.map((o) => {
      const label = t.options[o.id];
      if (!label) throw new Error(`Missing Indonesian text for option ${q.id}/${o.id}`);
      return { ...o, label };
    }),
  };
});

export const checkCopy: typeof en.checkCopy = {
  heading: 'Cek kesiapan',
  intro:
    'Enam pertanyaan singkat tentang bisnis dan ide Anda, tanpa istilah teknis. Kalau tidak yakin, pilih "Tidak tahu". Anda akan mendapat dua skor, layanan yang saya sarankan, dan pesan berisi jawaban Anda yang siap dikirim ke saya.',
  privacy: 'Dihitung di browser Anda. Tidak ada yang disimpan atau dikirim sebelum Anda menekan tombol kirim.',
  submit: 'Lihat hasil saya',
  back: 'Kembali',
  next: 'Lanjut',
  stepOf: 'Pertanyaan {n} dari {total}',
  reset: 'Ulangi dari awal',
  incompleteOne: 'Jawab 1 pertanyaan lagi untuk melihat hasilnya.',
  incompleteMany: 'Jawab {n} pertanyaan lagi untuk melihat hasilnya.',
  progress: '{n} dari {total} terjawab',
  pickOne: 'Pilih satu jawaban untuk pertanyaan ini.',
  resultLead: 'Saya akan mulai dengan',
  messageLabel: 'Pesan Anda. Silakan ubah sebelum dikirim.',
  sendWa: 'Kirim lewat WhatsApp',
  sendMail: 'Kirim lewat email',
  mailSubject: 'Hasil cek kesiapan',
  meterAria: '{label}: {n} dari 100',
  noscriptLink: 'Buka WhatsApp',
  noscriptMessage: 'Halo Iqbal, saya ingin ngobrol soal produk untuk bisnis kami.',
  productLabel: 'Kesiapan membangun',
  aiLabel: 'Peluang AI',
  noscript:
    'Cek kesiapan membutuhkan JavaScript. Anda bisa mengirim informasi yang sama lewat WhatsApp.',
};

export const readinessText: typeof en.readinessText = {
  productBands: ['Perlu dirumuskan dulu', 'Cukup jelas untuk mulai kecil', 'Siap dibangun'],
  aiBands: ['Belum banyak', 'Ada di sebagian pekerjaan', 'Besar'],
  reasons: {
    launch: 'Anda ingin aplikasi atau website baru. Saya akan mulai dengan menyepakati apa yang masuk ke rilis pertama, lalu membangunnya dan mencobakannya ke pengguna sungguhan.',
    idea: 'Ini masih berupa ide, jadi langkah pertamanya obrolan singkat untuk memastikan produknya untuk siapa dan versi terkecil yang layak dibangun.',
    automate: 'Pekerjaan berulang seperti menjawab pelanggan atau membaca dokumen adalah tempat produk AI paling cepat terasa hasilnya. Saya akan mulai dari satu tugas, dibandingkan dengan cara mengerjakannya sekarang.',
    aiFeature: 'Anda sudah punya produk, jadi fitur AI-nya bisa dibangun di dalamnya dan dicoba dulu oleh sekelompok kecil pengguna.',
    teamAi: 'Engineer Anda ingin memakai AI. Aturan bersama dan AI yang terhubung ke dokumentasi Anda membuat hasilnya cukup konsisten untuk diperiksa dengan cepat.',
    mobile: 'Anda sudah punya aplikasi mobile. Tergantung apa yang menghambatnya, itu bisa berarti berbagi kode Android dan iOS, membenahi kode lama, atau lead senior paruh waktu.',
    scattered: 'Informasinya masih tersebar, jadi sebagian langkah pertama adalah mengumpulkannya ke satu tempat yang bisa dibaca AI. Itu saja sering sudah menghemat waktu tim Anda.',
    little: 'Informasinya belum banyak, jadi versi pertama tidak terlalu bergantung pada AI, dan lebih fokus mengumpulkan data yang tepat selama produknya dipakai.',
    noTeam: 'Anda belum punya engineer, jadi saya yang membangunnya, menyerahkan semua yang dibutuhkan untuk menjalankannya, dan tetap bisa merawatnya kalau Anda mau.',
    noLead: 'Belum ada orang senior yang memimpin tim Anda, jadi saya akan menambahkan waktu untuk review kode dan mentoring ke pekerjaan apa pun yang kita mulai.',
    aiHigh: 'Skor peluang AI Anda {n}/100, jadi fitur AI layak masuk ke versi pertama, bukan belakangan.',
    productLow: 'Skor kesiapan membangun Anda {n}/100. Obrolan singkat untuk merumuskan idenya perlu dilakukan sebelum mulai membangun.',
    unsure: 'Beberapa jawaban Anda "Tidak tahu" atau "Belum diputuskan", jadi saya perlu ngobrol singkat dulu sebelum bisa memastikan saran ini.',
  },
  message: {
    intro: 'Halo Iqbal, saya sudah mencoba cek kesiapan di situs Anda.',
    scores: 'Kesiapan membangun: {product}/100. Peluang AI: {ai}/100.',
    suggested: 'Saran langkah awal: {rec}.',
    answers: 'Jawaban saya:',
    outro: 'Tentang bisnis dan ide kami: ',
  },
};

export const ui: typeof en.ui = {
  skip: 'Langsung ke konten',
  navLabel: 'Utama',
  navLabelMobile: 'Utama, mobile',
  openMenu: 'Buka menu',
  closeMenu: 'Tutup menu',
  langSwitch: { label: 'EN', srLabel: 'Read in English', lang: 'en' },
  proofHeading: 'Hasil yang tercatat',
  servicesHeading: 'Yang saya bangun',
  servicesIntro: 'Dua cara membangun sesuatu yang baru, dua cara memperbaiki yang sudah ada. Buka salah satu untuk melihat isinya, atau ceritakan idenya di kotak paling atas.',
  fitLabel: 'Cocok kalau',
  proofLabel: 'Pernah saya kerjakan di',
  ctaSuffix: ' lewat WhatsApp',
  workHeading: 'Aplikasi yang pernah saya kerjakan',
  workIntro: 'Empat proyek kerja dan dua aplikasi yang saya bangun sendiri. Buka proyek kerjanya untuk melihat kondisi awal dan apa yang saya kerjakan.',
  role: 'Peran',
  period: 'Periode',
  stack: 'Teknologi',
  problem: 'Kondisi awal',
  whatIDid: 'Yang saya kerjakan',
  results: 'Hasil',
  linkFor: 'untuk',
  step: 'Langkah',
  workWith: 'Teknologi yang saya pakai',
  cv: 'CV lengkap (Google Docs)',
  testimonialsHeading: 'Kata klien',
  faqHeading: 'Sebelum Anda merekrut saya',
  contactHeading: 'Ceritakan apa yang bermasalah, atau apa yang ingin Anda rilis.',
  harness: {
    kicker: 'Cara kerja harness',
    label: 'Cara kerja AI harness: rules tim, konteks proyek, dan dokumentasi internal masuk ke tool AI, lalu keluar kode yang sesuai standar tim, aturan yang sama untuk semua engineer, dan review yang lebih cepat.',
    inputs: [
      { tag: 'Rules', text: 'Rules tim' },
      { tag: 'Konteks', text: 'Konteks proyek' },
      { tag: 'Dokumen', text: 'Dokumentasi internal' },
    ],
    hub: 'Tool AI',
    hubSub: 'Claude Code atau agent lain',
    steps: ['baca', 'tulis', 'cek'],
    outputs: ['Kode sesuai standar', 'Aturan sama untuk semua', 'Review lebih cepat'],
  },
  heroCard: {
    title: 'AI harness',
    live: 'aktif',
    steps: ['Membaca rules tim', 'Memuat konteks proyek', 'Menulis kode', 'Dicek sesuai standar'],
  },
  marqueeLabel: 'Proyek dan stack',
  serviceOpen: 'Lihat detail',
  serviceClose: 'Tutup',
  includesLabel: 'Yang termasuk',
  serviceArt: {
    data: 'Data Anda',
    ask: 'Pesanan saya di mana?',
    answer: 'Sudah dikirim pagi ini.',
    idea: 'Ide Anda',
    release: 'Rilis',
    aiCode: 'Kode dari AI',
    shared: 'Satu kode',
  },
  educationLabel: 'Pendidikan',
  contactRows: { email: 'Email', location: 'Lokasi', availability: 'Ketersediaan', elsewhere: 'Di tempat lain' },
  project: {
    back: 'Semua proyek',
    opensPage: 'halaman proyek',
    opensStore: 'di Google Play',
    others: 'Proyek kerja lainnya',
    ctaHeading: 'Punya kebutuhan serupa?',
    cta: 'Ceritakan lewat WhatsApp',
    ctaText: 'Halo Iqbal, saya membaca proyek {name} di situs Anda. Kami punya kebutuhan serupa: ',
    titleSuffix: 'proyek Iqbal Fauzi',
  },
  notFound: {
    title: 'Halaman tidak ditemukan, Iqbal Fauzi',
    heading: 'Halaman ini tidak ada',
    text: 'Alamatnya mungkin salah ketik, atau halamannya sudah dipindah. Mulai lagi dari halaman utama, atau buka salah satu proyek di bawah.',
    home: 'Ke halaman utama',
    projects: 'Proyek kerja',
  },
  prompt: {
    label: 'Ceritakan ide atau aplikasi Anda',
    examples: [
      'Kami ingin asisten yang menjawab pelanggan di WhatsApp…',
      'Karyawan kami berjam-jam membaca dokumen yang mirip-mirip…',
      'Kami punya ide aplikasi, tapi belum punya tim engineering…',
      'Aplikasi iOS kami selalu tertinggal dari Android…',
    ],
    chips: [
      { label: 'Produk AI', text: 'Kami ingin membangun produk AI untuk bisnis kami. ' },
      { label: 'Aplikasi baru', text: 'Kami punya ide produk digital dan ingin dibangun. ' },
      { label: 'AI untuk tim', text: 'Kami ingin engineer kami memakai AI dengan aturan yang sama. ' },
      { label: 'Aplikasi mobile', text: 'Kami sudah punya aplikasi mobile dan butuh bantuan. ' },
    ],
    send: 'Kirim lewat WhatsApp',
    intro: 'Halo Iqbal, saya menemukan situs Anda.',
    note: 'Membuka WhatsApp dengan pesan Anda. Belum ada yang terkirim sampai Anda menekan kirim di sana.',
    or: 'Belum yakin?',
  },
  contactBody: 'Cara tercepat menghubungi saya lewat WhatsApp, tapi email juga bisa. Saya di Bandung, {tz}.',
  emailCta: 'Email',
  mailSubject: 'Proyek mobile',
  mailBody: 'Halo Iqbal,\n\n',
  bookCall: 'Jadwalkan call',
  footer: 'Dibuat dengan Astro, tanpa skrip analitik atau pelacak.',
  backToTop: 'Kembali ke atas',
  ogAlt: 'Iqbal Fauzi: AI bisa menulis kodenya. Saya pastikan kodenya sesuai standar tim Anda.',
};
