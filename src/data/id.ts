/**
 * Indonesian copy. Same shape as en.ts. Numbers, names and claims must match en.ts.
 */

import * as en from './en';
import { siteBase, type CaseStudy, type Image } from './shared';

export const site: typeof en.site = {
  ...siteBase,
  role: 'Senior Android Engineer · Kotlin Multiplatform',
  location: 'Bandung, Indonesia',
  title: 'Iqbal Fauzi, Senior Android Engineer dan pengembang Kotlin Multiplatform',
  description:
    'Senior Android Engineer di Bobobox, Bandung. Saya membangun aplikasi Android dan iOS dengan Kotlin Multiplatform, dan membuat AI harness yang dipakai tim tech kami untuk menulis kode.',
};

// Same order as the sections on the page.
export const nav: typeof en.nav = [
  { href: '#shared-code', label: 'Satu kode' },
  { href: '#work', label: 'Proyek' },
  { href: '#ai', label: 'AI' },
  { href: '#experience', label: 'Pengalaman' },
  { href: '#speaking', label: 'Pembicara' },
  { href: '#social', label: 'Media sosial' },
  { href: '#contact', label: 'Kerja sama' },
];

export const intro: typeof en.intro = {
  before: 'Saya Senior Android Engineer di Bobobox dan mengerjakan aplikasinya sejak 2020. Tamu memakainya untuk memesan kamar, membuka pintu, dan mengatur lampu. Saya sedang memindahkannya ke Kotlin Multiplatform supaya Android dan iOS ',
  mark: 'memakai logika yang sama',
  after: '. Kode itu sudah jalan di aplikasi Android yang rilis, dan aplikasi iOS barunya masih dikerjakan.',
  second: 'Pada 2025 saya membangun AI harness yang dipakai tim tech kami untuk menulis kode, dan menyusun standar AI tim bersama CTO. Sekarang tim menyelesaikan pekerjaan lebih cepat, dengan kode yang lebih baik daripada saat semuanya ditulis manual.',
};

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
    results: ['Lebih cepat daripada coding manual', 'Standar AI tim tech sejak 2025', 'Disusun bersama CTO'],
  },
  {
    ...enWork.bobobox,
    cover: { name: 'Bobobox', category: 'Aplikasi hotel dan kontrol kamar', facts: ['Kotlin bersama sudah rilis', '60 ribu pengguna aktif bulanan', '99,9% bebas crash'] },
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
      'Memindahkan logika aplikasi ke kode Kotlin bersama untuk Android dan iOS: sudah jalan di aplikasi Android yang rilis, aplikasi iOS barunya masih dikerjakan',
      'Membuat satu sistem pengaturan fitur untuk Android, iOS, dan web',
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

const [bobobox, talangragaApp, robithohApp] = en.sharedCode.apps;
const [duolingo, , mcdonalds] = en.sharedCode.proof;

export const sharedCode: typeof en.sharedCode = {
  heading: 'Satu kode untuk Android dan iOS',
  intro: 'Dengan Kotlin Multiplatform, logika aplikasi saya tulis sekali lalu jalan di kedua platform. Di aplikasi buatan saya sendiri, tampilannya juga dipakai bersama.',
  proof: [
    { ...duolingo, text: 'Duolingo' },
    { text: ' merilis fitur seperti Video Call dan Math dengan teknologi ini di Android, iOS, dan web. ' },
    { ...mcdonalds, text: 'Aplikasi McDonald\'s' },
    { text: ' memakainya dengan cara yang sama seperti Bobobox: logikanya satu, tampilannya tetap native.' },
  ],
  apps: [
    { ...bobobox, body: 'Aplikasi Android dan iOS-nya dibuat terpisah. Saya sedang memindahkan logikanya ke kode Kotlin bersama, dengan tampilan native di masing-masing. Kode itu sudah jalan di aplikasi Android yang rilis, dan aplikasi iOS barunya masih dikerjakan. Satu pengaturan Remote Config sudah berlaku untuk Android, iOS, dan web.' },
    { ...talangragaApp, body: 'Buku tabungan untuk program umrah berkelompok, masih versi beta.' },
    { ...robithohApp, body: 'Aplikasi pendamping ibadah yang jalan tanpa internet, di Google Play dan di browser.' },
  ],
  sharedLabel: '{n}% kode bersama',
  more: { label: 'Mau pindah ke KMP? Baca halaman lengkapnya', href: 'https://kmp.iqbalwork.com/id/' },
  method: 'Porsi baris Kotlin dan Swift yang ada di kode bersama, dihitung Desember 2026 tanpa test dan teks Al-Qur\'an.',
  drawing: { label: 'Satu kode Kotlin bersama di tengah, menjalankan aplikasi yang sama di ponsel Android dan iPhone.', hub: 'Kotlin bersama' },
};

export const ai: typeof en.ai = {
  heading: 'Cara tim kami menulis kode dengan AI',
  paragraphs: [
    'Sebelum 2025, tim tech Bobobox belum banyak memakai AI untuk menulis kode, dan belum ada aturannya. Saya membangun harness: rules tim dan konteks proyek yang dibaca tool AI sebelum menulis apa pun.',
    'Sekarang pekerjaan selesai lebih cepat, dan kualitasnya lebih baik daripada saat kodenya ditulis manual.',
  ],
  link: 'Lihat isi harness-nya',
};

export const about: typeof en.about = {
  ...en.about,
  heading: 'Pengalaman',
  timeline: [
    { when: '2025–sekarang', where: 'Bobobox', what: 'Senior Android Engineer, sekaligus membangun AI harness untuk tim tech', current: true },
    { when: '2020–2025', where: 'Bobobox', what: 'Android Engineer' },
    { when: '2021–2023', where: 'Quran Belajar Indonesia', what: 'Konsultan paruh waktu untuk Al Qosbah' },
    { when: '2019–2020', where: 'Jasamedika', what: 'Aplikasi kesehatan dan panggilan ambulans' },
    { when: '2018', where: 'Kinest', what: 'Aplikasi HR internal' },
  ],
  education: 'Teknik Informatika, Universitas Siliwangi, Tasikmalaya',
  photo: en.about.photo && {
    ...en.about.photo,
    alt: 'Iqbal Fauzi, berkacamata dan berkaus hitam, dengan latar abu-abu polos.',
  },
  stack: en.about.stack.map((t) => (t === 'Swift (working level)' ? 'Swift (level kerja)' : t)),
};

const [ubth, kpad] = en.speaking.talks;

export const speaking: typeof en.speaking = {
  heading: 'Jadi pembicara',
  talks: [
    { ...ubth, place: 'Seminar di Universitas Bakti Tunas Husada, Tasikmalaya', when: 'Agustus 2024', photo: { ...ubth.photo, alt: 'Iqbal Fauzi berbicara dengan mikrofon di samping slide bertuliskan "Which weapon?"' } },
    { ...kpad, title: 'Quran Digital', place: 'Materi teknologi di Kajian Keislaman, Masjid At-Taqwa KPAD', when: 'Oktober 2022', photo: { ...kpad.photo, alt: 'Iqbal Fauzi berbicara dengan mikrofon di masjid, di depan banner acara dan kamera di atas tripod.' } },
  ],
  online: {
    heading: 'Acara online',
    community: 'Saya mendirikan Uziro KMP Community, tempat developer Indonesia belajar Kotlin Multiplatform bersama. Anggotanya sekitar 160 orang per Agustus 2026.',
    talks: [
      { ...en.speaking.online.talks[0], when: 'September 2026' },
      { ...en.speaking.online.talks[1], when: 'Agustus 2026' },
      { ...en.speaking.online.talks[2], when: 'Juli 2026' },
      { ...en.speaking.online.talks[3], title: 'Ramadhan Camp: membuat aplikasi Quran dengan Kotlin Multiplatform', place: 'Mini bootcamp untuk komunitas', when: 'Ramadan 2026' },
      { ...en.speaking.online.talks[4], place: 'Webinar gratis yang saya adakan sendiri', when: 'Desember 2025' },
      { ...en.speaking.online.talks[5], when: 'Juli 2024' },
    ],
  },
  slides: { ...en.speaking.slides, text: 'Saya juga menulis materi presentasi tentang Kotlin Multiplatform.', label: 'Buka slidenya di GitHub' },
};

const [ctx, antigravity, formula, editing] = en.social.videos;

export const social: typeof en.social = {
  heading: 'Menjelaskan AI di media sosial',
  body: 'Lewat @uziro.id, saya menjelaskan AI dengan bahasa sehari-hari untuk orang di luar dunia IT.',
  accounts: en.social.accounts,
  videos: [
    { ...ctx, title: 'Capek mengulang prompt yang sama?', body: 'Context engineering, dijelaskan seperti membuat buku panduan untuk anak magang.', cover: { ...ctx.cover, alt: 'Cover video: Iqbal Fauzi di bawah judul "Capek ngulang prompt yang sama?"' } },
    { ...antigravity, title: 'Antigravity sekarang ada di HP', body: 'Memberi tugas ke AI agent dari Android atau iOS, sementara laptop mati.', cover: { ...antigravity.cover, alt: 'Cover video: Iqbal Fauzi di bawah judul "Antigravity sekarang di HP"' } },
    { ...formula, title: 'Satu rumus supaya jawaban AI lebih bagus', body: 'Role, context, instruksi, output, langsung dicoba di ChatGPT.', cover: { ...formula.cover, alt: 'Cover video: Iqbal Fauzi di bawah judul "1 rumus biar AI lu makin pinter"' } },
    { ...editing, title: 'Mengedit video dengan AI', body: 'Video satu menit yang dipotong dan dianimasikan AI agent, tanpa CapCut atau Premiere.', cover: { ...editing.cover, alt: 'Cover video: Iqbal Fauzi di atas judul "Ngedit video full pake AI"' } },
  ],
};

export const testimonials: typeof en.testimonials = [];

export const contact: typeof en.contact = {
  heading: 'Kerja sama',
  body: 'Hubungi saya kalau:',
  reasons: [
    'Engineer Anda sudah memakai AI dan butuh aturan bersama.',
    'Struktur aplikasi Android Anda perlu dibenahi, atau Anda ingin Android dan iOS memakai satu kode.',
    'Anda mencari pembicara soal Android atau AI di engineering.',
  ],
  whatsapp: { label: 'Chat saya di WhatsApp', text: 'Halo Iqbal, saya menemukan situs Anda dan ingin membahas kerja sama.' },
  email: { label: 'Kirim email', subject: 'Kerja sama', body: 'Halo Iqbal,\n\n' },
};

export const ui: typeof en.ui = {
  skip: 'Langsung ke konten',
  navLabel: 'Utama',
  navLabelMobile: 'Utama, mobile',
  openMenu: 'Buka menu',
  closeMenu: 'Tutup menu',
  langSwitch: { label: 'EN', srLabel: 'Read in English', lang: 'en' },
  findMe: { before: 'Temukan saya di', and: 'dan', or: ', atau', email: 'kirim email' },
  workHeading: 'Aplikasi yang pernah saya kerjakan',
  workIntro: 'Empat proyek kerja dan dua aplikasi yang saya bangun sendiri. Buka proyek kerjanya untuk melihat kondisi awal dan apa yang saya kerjakan.',
  role: 'Peran',
  period: 'Periode',
  stack: 'Teknologi',
  problem: 'Kondisi awal',
  whatIDid: 'Yang saya kerjakan',
  results: 'Hasil',
  workWith: 'Teknologi yang saya pakai',
  cv: 'CV lengkap (Google Docs)',
  testimonialsHeading: 'Kata klien',
  harness: {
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
  educationLabel: 'Pendidikan',
  project: {
    back: 'Semua proyek',
    opensPage: 'halaman proyek',
    opensStore: 'di Google Play',
    others: 'Proyek kerja lainnya',
    titleSuffix: 'proyek Iqbal Fauzi',
  },
  notFound: {
    title: 'Halaman tidak ditemukan, Iqbal Fauzi',
    heading: 'Halaman ini tidak ada',
    text: 'Alamatnya mungkin salah ketik, atau halamannya sudah dipindah. Mulai lagi dari halaman utama, atau buka salah satu proyek di bawah.',
    home: 'Ke halaman utama',
    projects: 'Proyek kerja',
  },
  footer: 'Dibuat dengan Astro, tanpa skrip analitik atau pelacak.',
  backToTop: 'Kembali ke atas',
  ogAlt: 'Iqbal Fauzi, Senior Android Engineer: aplikasi Android dan iOS dari satu kode.',
};

export const story: typeof en.story = {
  seeWork: 'Lihat proyek saya',
  bobobox: [
    { title: 'Tamu membuka pintu dari aplikasi', body: 'Aplikasi mengirim perintah lewat MQTT, lalu pintu pod terbuka.' },
    { title: 'Lampunya juga diatur dari sana', body: 'Saya membangun kontrol kamarnya: pintu, lampu, dan perintah antara aplikasi dan pod.' },
    { title: 'Di baliknya, aplikasi yang terbagi rapi', body: 'Saya memimpin perombakan dari satu tumpukan kode menjadi bagian-bagian terpisah, dan memangkas biaya peta sampai setengahnya.' },
  ],
  script: ['Tanpa akun.', 'Tanpa iklan.', '[SENYUM]', 'Tanpa izin internet.', '[JEDA]', 'Cukup naskah Anda.'],
  readMore: 'Baca proyek lengkapnya',
  since: 'Membuat aplikasi sejak 2018',
};
