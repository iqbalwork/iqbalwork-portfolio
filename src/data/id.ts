/**
 * Indonesian copy. Same shape as en.ts; plain-language version approved by the owner on 2026-12-22.
 * Numbers, names and claims must match en.ts. Question weights are copied from en.ts, never typed here.
 */

import * as en from './en';
import { siteBase, type Service, type CaseStudy, type Question } from './shared';

export const site: typeof en.site = {
  ...siteBase,
  role: 'Konsultan AI & Mobile Engineering',
  location: 'Bandung, Indonesia',
  title: 'Iqbal Fauzi, konsultan AI engineering dan Android di Bandung',
  description:
    'Saya menyiapkan AI untuk tim engineering di Indonesia, membuat aplikasi Android dan iOS berbagi kode, membenahi aplikasi Android lama, dan memimpin tim mobile paruh waktu.',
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
  headlineBefore: 'AI bisa menulis kodenya. Saya pastikan ',
  headlineMark: 'kodenya sesuai standar tim Anda',
  headlineAfter: '.',
  sub: 'Saya membangun AI harness yang dipakai tim tech Bobobox untuk menulis kode. Sejak 2020 saya juga mengembangkan aplikasi Android mereka, jadi saya bisa membantu aplikasi Anda: Android dan iOS dari satu kode, aplikasi lama dibenahi, dan tim mobile dipimpin paruh waktu.',
  primaryCta: { href: '#check', label: 'Coba cek kesiapan' },
  secondaryCta: {
    label: 'Chat saya di WhatsApp',
    text: 'Halo Iqbal, saya menemukan situs Anda dan ingin ngobrol soal aplikasi mobile kami.',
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
  heading: 'Masalah yang pernah saya bereskan',
  items: [
    {
      title: 'Engineer Anda sudah pakai AI, tapi masing-masing dengan caranya sendiri.',
      body: 'Ada yang pakai ChatGPT, ada yang pakai Claude atau Copilot, dan tidak ada aturan yang sama. Masalah di kode buatan AI baru ketahuan saat kodenya diperiksa.',
    },
    {
      title: 'Aplikasi iOS selalu ketinggalan dari Android.',
      body: 'Android dan iOS dibuat terpisah, jadi setiap fitur dikerjakan dua kali, dan versi iOS selalu rilis belakangan.',
    },
    {
      title: 'Bagian aplikasi yang paling lama tidak berani disentuh tim.',
      body: 'Kodenya sudah bertahun-tahun ditambal. Setiap perbaikan di sana merusak fitur lain, jadi tim memilih menghindarinya.',
    },
    {
      title: 'Tim mobile tidak punya orang senior yang memimpin.',
      body: 'Keputusan teknis ditunda, atau diambil oleh siapa saja yang duluan mengerjakan. Engineer junior meniru apa saja yang terakhir mereka lihat.',
    },
  ],
};

export const services: Service[] = [
  {
    id: 'ai',
    name: 'Menyiapkan AI untuk tim engineering Anda',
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
    id: 'kmp',
    name: 'Berbagi kode Android dan iOS',
    summary:
      'Logika aplikasi seperti booking, login, dan penyimpanan data cukup ditulis sekali, lalu dipakai oleh Android dan iOS. Teknologinya bernama Kotlin Multiplatform. Tampilan tetap dibuat khusus untuk masing-masing platform, dan aplikasi Android tetap rilis seperti biasa selama pemindahannya berjalan bertahap.',
    includes: [
      'Rencana tertulis: bagian mana yang dipindah duluan, mana yang tetap terpisah, dan berapa biayanya',
      'Koneksi ke server dan penyimpanan data yang dipakai bersama oleh kedua aplikasi',
      'Menyiapkan sisi iOS, supaya tim iOS Anda bisa langsung memakai kode bersama itu',
      'Bekerja berdampingan dengan engineer Anda, supaya mereka bisa melanjutkan sendiri setelah saya selesai',
    ],
    fit: 'Anda punya aplikasi Android dan ingin punya aplikasi iOS, atau sudah punya keduanya dan setiap fitur dikerjakan dua kali.',
    proof: 'Bobobox (Android dan iOS berbagi kode), Robithoh, Talangraga Umroh.',
    ask: 'Halo Iqbal, kami ingin aplikasi Android dan iOS kami berbagi kode.',
    cta: 'Tanya soal berbagi kode Android dan iOS',
  },
  {
    id: 'legacy',
    name: 'Membenahi aplikasi Android lama',
    summary:
      'Aplikasi yang sudah bertahun-tahun ditambal saya benahi bagian demi bagian: kode lama ditulis ulang dengan cara yang sekarang jadi standar Android, dan bagian yang saling bergantung dipisahkan. Setiap bagian ikut rilis rutin Anda, jadi fitur baru tetap jalan selama perbaikan berlangsung.',
    includes: [
      'Membaca kodenya, lalu membuat daftar tertulis: apa yang dibenahi duluan, dan apa yang dibiarkan saja',
      'Memisahkan bagian-bagian aplikasi, supaya perbaikan di satu bagian tidak merusak bagian lain',
      'Memantau crash dan memperbaikinya',
      'Test otomatis untuk alur utama aplikasi, plus pelatihan untuk tim QA yang menjalankannya',
    ],
    fit: 'Aplikasi Anda sudah berumur beberapa tahun, masih menghasilkan uang, dan setiap rilis terasa berisiko.',
    proof: 'Bobobox (perombakan struktur aplikasi), Jasamedika (kode Java dipindah ke Kotlin), Quran Belajar Indonesia.',
    ask: 'Halo Iqbal, aplikasi Android kami perlu dibenahi dan saya ingin membahasnya.',
    cta: 'Tanya soal membenahi aplikasi',
  },
  {
    id: 'lead',
    name: 'Pemimpin tim mobile paruh waktu',
    summary:
      'Orang senior untuk beberapa hari dalam seminggu: mengambil keputusan teknis, memeriksa kode, membantu merekrut engineer, dan membimbing tim, dengan alat kerja yang sudah dipakai tim Anda.',
    includes: [
      'Keputusan teknis yang ditulis, supaya tim bisa merujuknya kapan saja',
      'Pemeriksaan kode yang menjelaskan alasan di balik setiap perubahan yang diminta',
      'Interview teknis untuk merekrut engineer mobile',
      'Mentoring dan aturan kerja tertulis untuk tim mobile',
    ],
    fit: 'Anda punya engineer mobile, tapi belum ada yang cukup senior untuk menentukan arah.',
    proof: 'Mentoring dan aturan kerja tim di Bobobox, pelatihan test otomatis untuk tim QA.',
    ask: 'Halo Iqbal, kami sedang mencari pemimpin tim mobile paruh waktu.',
    cta: 'Tanya soal pemimpin tim paruh waktu',
  },
];

const enWork = Object.fromEntries(en.work.map((c) => [c.id, c]));

export const work: CaseStudy[] = [
  {
    ...enWork['bobobox-ai'],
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
    image: {
      ...enWork.bobobox.image!,
      alt: 'Screenshot aplikasi Bobobox dari halaman Google Play-nya: layar beranda, kode promo, cabang Bobopod, dan kamar Bobocabin.',
    },
  },
  {
    ...enWork.qbi,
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
    image: {
      ...enWork.qbi.image!,
      alt: 'Quran Belajar Indonesia di dua ponsel: layar beranda dengan jadwal salat, dan surah Al-Fatihah dengan terjemahan di bawah setiap ayat.',
    },
  },
  {
    ...enWork.psc119,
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

const [coprompt, robithoh, talangraga, demos] = en.lab.items;

export const lab: typeof en.lab = {
  heading: 'Yang saya bangun di waktu luang',
  intro:
    'Tiga aplikasi yang saya bangun sendiri dan masih saya rawat, plus dua demo di browser dari masalah yang pernah saya selesaikan di tempat kerja.',
  items: [
    {
      ...coprompt,
      body: 'Teleprompter untuk merekam video dan latihan pidato. Naskah tetap di HP: tanpa izin internet, tanpa akun, tanpa iklan. Catatan isyarat di dalam [kurung siku] tampil dengan warna lain tanpa dihitung ke waktu baca, dan teks bisa dicerminkan untuk kaca beam-splitter.',
    },
    {
      ...robithoh,
      body: 'Aplikasi pendamping ibadah offline untuk jamaah TQN Suryalaya. Dibuat dengan Kotlin Multiplatform, berisi Mushaf Kemenag RI 604 halaman, jadwal salat, kompas kiblat, dan 8 widget layar utama, dan tanpa iklan.',
      image: {
        ...robithoh.image!,
        alt: 'Robithoh di dua ponsel: jadwal salat dan layar beranda dengan menu amaliyah.',
      },
    },
    {
      ...talangraga,
      body: 'Buku kas bersama untuk program tabungan umrah berkelompok, menggantikan pencatatan manual di buku. Dibuat dengan Kotlin Multiplatform, dan datanya tetap bisa dibuka tanpa internet.',
    },
    {
      ...demos,
      body: 'Dua simulasi yang berjalan di browser: pengendali smart pod yang mengirim perintah untuk pintu dan lampu, dan perhitungan penanda ayat dari Quran Belajar Indonesia dengan slider ukuran layar. Tidak ada perangkat sungguhan yang terlibat. Ukuran unduhannya sekitar 13 MB.',
      links: [
        { href: demos.links[0].href, label: 'Demo pengendali pod' },
        { href: demos.links[1].href, label: 'Demo penanda ayat' },
      ],
    },
  ],
};

export const process: typeof en.process = {
  heading: 'Bagaimana proyek dimulai',
  steps: [
    {
      title: 'Kita bahas aplikasinya',
      body: 'Lewat call atau WhatsApp. Anda cerita apa yang bermasalah atau apa yang ingin dirilis, lalu saya bertanya soal tim dan aplikasinya.',
    },
    {
      title: 'Saya membaca kodenya',
      body: 'Dengan akses baca ke kode aplikasi Anda, saya menuliskan apa yang akan saya ubah duluan, apa yang saya biarkan, dan perkiraan waktu untuk setiap bagian.',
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
    { when: '2018', where: 'Kinest', what: 'Aplikasi HR internal' },
    { when: '2019–2020', where: 'Jasamedika', what: 'Aplikasi kesehatan dan panggilan ambulans' },
    { when: '2020–sekarang', where: 'Bobobox', what: 'Android Engineer, sekarang Senior Android Engineer', current: true },
    { when: '2021–2023', where: 'Quran Belajar Indonesia', what: 'Konsultan paruh waktu untuk Al Qosbah' },
    { when: '2025', where: 'Bobobox', what: 'Membangun AI harness untuk tim tech' },
  ],
  education: 'Teknik Informatika, Universitas Siliwangi, Tasikmalaya',
  paragraphs: [
    'Saya Iqbal Fauzi, Android engineer di Bandung. Saya mulai pada 2018 dengan aplikasi HR internal di Kinest, lalu membangun aplikasi kesehatan dan gawat darurat di Jasamedika. Sejak Maret 2020 saya bekerja di Bobobox, sekarang sebagai Senior Android Engineer. Pada 2025 saya juga membangun AI harness untuk tim tech Bobobox.',
    'Dari 2021 sampai 2023 saya juga menjadi konsultan paruh waktu untuk Al Qosbah di Quran Belajar Indonesia.',
    'Saya kuliah Teknik Informatika di Universitas Siliwangi, Tasikmalaya.',
  ],
  photo: en.about.photo && {
    ...en.about.photo,
    alt: 'Iqbal Fauzi di meja kerja, dengan laptop dan monitor di belakangnya.',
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
  platforms: {
    text: 'Aplikasi Anda sekarang tersedia di mana?',
    options: {
      'android-only': 'Baru di Android, iOS direncanakan',
      'two-native': 'Android dan iOS, dibuat terpisah',
      cross: 'Android dan iOS dari satu kode, misalnya Flutter atau React Native',
      unsure: 'Android dan iOS, tapi saya tidak tahu cara pembuatannya',
      none: 'Belum punya aplikasi',
    },
  },
  age: {
    text: 'Sudah berapa lama aplikasi Android-nya berjalan?',
    options: {
      new: 'Kurang dari 2 tahun',
      mid: '2 sampai 5 tahun',
      old: 'Lebih dari 5 tahun',
      unsure: 'Tidak tahu',
    },
  },
  change: {
    text: 'Kalau tim menambah fitur kecil, apa yang biasanya terjadi?',
    options: {
      smooth: 'Selesai sesuai rencana',
      slow: 'Sering molor, tapi tidak merusak yang lain',
      breaks: 'Sering ada fitur lain yang ikut rusak',
      unsure: 'Tidak tahu',
    },
  },
  team: {
    text: 'Siapa yang mengerjakan aplikasinya?',
    options: {
      solo: 'Satu atau dua engineer',
      small: 'Tim kecil tanpa orang senior yang memimpin',
      led: 'Tim dengan orang senior yang memimpin',
      vendor: 'Agensi atau vendor dari luar',
    },
  },
  ai: {
    text: 'Apakah engineer Anda memakai AI (misalnya ChatGPT, Claude, atau Copilot) untuk menulis kode?',
    options: {
      none: 'Tidak',
      adhoc: 'Ya, masing-masing dengan caranya sendiri',
      shared: 'Ya, dengan aturan yang sama untuk semua',
      unsure: 'Tidak tahu',
    },
  },
  pain: {
    text: 'Apa yang paling ingin Anda bereskan duluan?',
    options: {
      ios: 'Punya aplikasi iOS tanpa membuat setiap fitur dua kali',
      stability: 'Aplikasi sering crash atau error',
      speed: 'Fitur baru lama selesainya',
      lead: 'Tidak ada orang senior untuk keputusan teknis',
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
    'Enam pertanyaan singkat tentang aplikasi dan tim Anda, tanpa istilah teknis. Kalau tidak yakin, pilih "Tidak tahu". Anda akan mendapat dua skor, layanan yang saya sarankan, dan pesan berisi jawaban Anda yang siap dikirim ke saya.',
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
  noscriptMessage: 'Halo Iqbal, saya ingin ngobrol soal aplikasi mobile kami.',
  kmpLabel: 'Kesiapan berbagi kode',
  aiLabel: 'Pemakaian AI di tim',
  noscript:
    'Cek kesiapan membutuhkan JavaScript. Anda bisa mengirim informasi yang sama lewat WhatsApp.',
};

export const readinessText: typeof en.readinessText = {
  kmpBands: ['Perlu dibenahi dulu', 'Bisa, setelah sedikit dirapikan', 'Sudah siap'],
  aiBands: ['Masih per orang', 'Sebagian sudah seragam', 'Sudah seragam di seluruh tim'],
  reasons: {
    cross: 'Aplikasi Anda sudah memakai satu kode untuk Android dan iOS (Flutter atau React Native), jadi keputusan untuk pindah terlalu besar untuk dijawab cek ini. Lebih aman diputuskan setelah beberapa minggu saya bekerja sebagai pemimpin tim.',
    none: 'Karena aplikasinya belum ada, yang dibutuhkan pertama adalah orang senior yang mengambil keputusan teknis di awal, bukan pemindahan kode.',
    iosLegacy: 'Anda ingin aplikasi iOS, tapi kode Android-nya perlu dirapikan dulu sebelum bisa dipakai bersama. Perapian itu dikerjakan duluan, dan aplikasi Android langsung ikut merasakan manfaatnya.',
    iosReady: 'Aplikasi Android Anda sudah cukup rapi untuk mulai berbagi kode dengan iOS, satu bagian demi satu bagian.',
    stability: 'Crash dan bug berulang biasanya berasal dari bagian-bagian aplikasi yang saling kusut. Saya akan mulai dengan memisahkan bagian itu, memasang laporan crash, dan menulis test otomatis.',
    speedAi: 'Engineer Anda memakai AI tanpa aturan yang sama. Aturan bersama, dan AI yang terhubung ke dokumentasi Anda, membuat hasilnya cukup konsisten untuk diperiksa dengan cepat.',
    speedCode: 'Tim Anda sudah memakai AI dengan cukup teratur, jadi lambatnya lebih mungkin berasal dari kode aplikasinya sendiri.',
    lead: 'Anda bilang yang kurang adalah orang senior untuk mengambil keputusan. Pemimpin tim paruh waktu menangani keputusan teknis, pemeriksaan kode, dan mentoring tanpa perlu merekrut karyawan penuh waktu.',
    noLead: 'Tim Anda belum punya orang senior yang memimpin, jadi saya akan menambahkan waktu untuk memeriksa kode dan membimbing tim di pekerjaan apa pun yang kita mulai.',
    kmpHigh: 'Skor kesiapan berbagi kode Anda {n}/100, jadi membuat Android dan iOS berbagi kode layak dibahas setelahnya.',
    aiLow: 'Skor pemakaian AI Anda {n}/100. Menyiapkan aturan AI untuk tim adalah pekerjaan kecil yang terpisah, kapan pun Anda siap.',
    unsure: 'Beberapa jawaban Anda "Tidak tahu", jadi saya perlu melihat kodenya dulu sebelum memastikan saran ini.',
  },
  message: {
    intro: 'Halo Iqbal, saya sudah mencoba cek kesiapan di situs Anda.',
    scores: 'Kesiapan berbagi kode: {kmp}/100. Pemakaian AI di tim: {ai}/100.',
    suggested: 'Saran untuk mulai: {rec}.',
    answers: 'Jawaban saya:',
    outro: 'Tentang aplikasi dan tim kami: ',
  },
};

export const ui: typeof en.ui = {
  skip: 'Langsung ke konten',
  navLabel: 'Utama',
  navLabelMobile: 'Utama, mobile',
  openMenu: 'Buka menu',
  closeMenu: 'Tutup menu',
  langSwitch: { href: '/en/', label: 'EN', srLabel: 'Read in English', lang: 'en' },
  proofHeading: 'Hasil yang tercatat',
  servicesHeading: 'Empat jenis pekerjaan',
  servicesIntro: 'Keempatnya pernah saya kerjakan di aplikasi yang sudah dipakai pengguna sungguhan. Pilih salah satu, atau coba cek kesiapan di bawah supaya saya bisa menyarankan titik mulainya.',
  fitLabel: 'Cocok kalau',
  proofLabel: 'Pernah saya kerjakan di',
  ctaSuffix: ' lewat WhatsApp',
  workHeading: 'Aplikasi yang pernah saya kerjakan',
  workIntro: 'AI harness untuk tim tech Bobobox, aplikasi hotel kapsul yang pintunya dibuka lewat aplikasi, aplikasi Al-Qur\'an yang penanda ayatnya harus pas dengan halaman hasil scan, dan aplikasi panggilan ambulans yang saya bangun dari nol.',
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
  readMore: 'Baca penjelasan lengkap',
  educationLabel: 'Pendidikan',
  contactRows: { email: 'Email', location: 'Lokasi', availability: 'Ketersediaan', elsewhere: 'Di tempat lain' },
  workDetail: 'Lihat titik awal dan apa yang saya kerjakan',
  prompt: {
    label: 'Ceritakan soal aplikasi Anda',
    examples: [
      'Aplikasi iOS kami selalu tertinggal dari Android…',
      'Tim kami pakai AI, tapi hasilnya beda-beda…',
      'Setiap perbaikan di aplikasi lama kami merusak fitur lain…',
      'Kami butuh senior untuk me-review kode mobile kami…',
    ],
    chips: [
      { label: 'AI untuk tim', text: 'Kami ingin engineer kami memakai AI dengan aturan yang sama. ' },
      { label: 'Android + iOS', text: 'Kami punya aplikasi Android dan ingin punya iOS juga. ' },
      { label: 'Aplikasi lama', text: 'Aplikasi Android kami sudah lama dan setiap perbaikan merusak bagian lain. ' },
      { label: 'Lead paruh waktu', text: 'Kami butuh senior untuk memimpin tim mobile secara paruh waktu. ' },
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
