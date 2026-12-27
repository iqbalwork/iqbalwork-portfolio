// Copy that only the AI page uses. Harness facts, videos, talks and contact details come from src/data.
// Both languages must say the same things.
//
// SAMPLE: the `pending` entries are empty slots waiting for the owner's material. Replace them with real
// classes and talks, or delete them, before this page is published. Never fill them with made-up ones.

export const home = 'https://iqbalwork.com';

// The owner's Gamma decks about AI, including the Bobobox ones the owner has cleared for public use.
export const decks = [
  { title: 'Harness Engineering for Autonomous AI Agents in Kotlin Multiplatform', href: 'https://gamma.app/docs/Harness-Engineering-for-Autonomous-AI-Agents-in-Kotlin-Multiplatf-serkv8zx3zeq6s9' },
  { title: 'AI-Driven Engineering: The Future of Bobobox Digital', href: 'https://gamma.app/docs/AI-Driven-Engineering-The-Future-of-Bobobox-Digital-lqhx71b840w0ntl' },
  { title: 'AI-Assisted Development: ROI and Workflow Analysis', href: 'https://gamma.app/docs/AI-Assisted-Development-ROI-Workflow-Analysis-88n6dz8fscm5cei' },
];

export const en = {
  title: 'Teaching and building with AI, by Iqbal Fauzi',
  description: 'Iqbal Fauzi explains AI to people who do not code, gives talks about it, and built the AI harness the Bobobox tech team writes code with.',
  skip: 'Skip to content',
  brand: 'AI by Iqbal Fauzi',
  navLabel: 'Page sections',
  nav: { teaching: 'Teaching', talks: 'Talks', harness: 'Harness' },
  lang: { href: '/id/', label: 'ID', long: 'Baca dalam bahasa Indonesia', hreflang: 'id' },
  invite: 'Invite me',
  hero: {
    title: 'AI answers better when it knows your situation',
    lead: 'I explain that to people who do not code, give talks about it, and built the harness our tech team writes code with.',
    cta: 'Invite me to teach or speak',
    more: 'See how I teach it',
    choose: 'Sheets on the projector',
    steps: ['Request only', 'Who reads it', 'What sells', 'How to talk'],
    askLabel: 'The request',
    ask: 'Write a caption for my coffee shop.',
    sheets: [
      { label: 'Who reads it', text: 'Students, from the campus next door.' },
      { label: 'What sells', text: 'Iced coffee with palm sugar.' },
      { label: 'How to talk', text: 'Like a friend, not like an advert.' },
    ],
    answerLabel: 'AI writes',
    answers: [
      'Start your day with our delicious coffee. Quality you can taste. Visit us today!',
      'Looking for a place to study between classes? Our coffee shop is right next to your campus.',
      'Studying late? Our palm sugar iced coffee, the house favourite, is right next to your campus.',
      'Buried in assignments? Come work on them with a palm sugar iced coffee. We are right next to your campus.',
    ],
    example: 'An example written to show the idea, not a recorded chat.',
  },
  teaching: {
    title: 'Teaching AI in everyday words',
    watch: 'Short videos, in Indonesian',
    classes: 'Classes and workshops',
    pending: ['Class or workshop title', 'Who joined, where, when, and one photo'],
    waiting: 'Waiting for material',
  },
  talks: {
    title: 'Talks and presentations',
    intro: 'Slides and stage time about AI.',
    deck: 'Open the slides',
    deckOnly: 'Slide deck',
  },
  harness: {
    did: 'What I did',
    example: 'The rules themselves stay private.',
    link: 'Read the Bobobox harness project',
  },
  contact: {
    title: 'Want AI explained to your team or audience?',
    body: 'Tell me who will be listening and what they already use. That is the context I need.',
    whatsapp: 'Message me on WhatsApp',
    email: 'Email me',
    message: 'Hi Iqbal, I saw your AI page and want to invite you to teach or speak.',
    subject: 'Invitation to teach or speak about AI',
    who: 'Iqbal Fauzi, Senior Android Engineer, Bandung',
  },
  footer: 'More about my work: iqbalwork.com',
};

export const id: typeof en = {
  title: 'Mengajar dan membangun dengan AI, oleh Iqbal Fauzi',
  description: 'Iqbal Fauzi menjelaskan AI ke orang yang tidak ngoding, membawakan materinya, dan membangun AI harness yang dipakai tim tech Bobobox untuk menulis kode.',
  skip: 'Langsung ke isi',
  brand: 'AI oleh Iqbal Fauzi',
  navLabel: 'Bagian halaman',
  nav: { teaching: 'Mengajar', talks: 'Presentasi', harness: 'Harness' },
  lang: { href: '/', label: 'EN', long: 'Read in English', hreflang: 'en' },
  invite: 'Undang saya',
  hero: {
    title: 'Jawaban AI lebih pas kalau dia tahu kondisimu',
    lead: 'Saya menjelaskan itu ke orang yang tidak ngoding, membawakannya di acara, dan membangun harness yang dipakai tim tech kami untuk menulis kode.',
    cta: 'Undang saya mengajar atau bicara',
    more: 'Lihat cara saya mengajar',
    choose: 'Lembar di proyektor',
    steps: ['Permintaan saja', 'Siapa pembaca', 'Yang laris', 'Gaya bicara'],
    askLabel: 'Permintaannya',
    ask: 'Buatkan caption untuk kedai kopi saya.',
    sheets: [
      { label: 'Siapa pembaca', text: 'Mahasiswa, dari kampus sebelah.' },
      { label: 'Yang laris', text: 'Es kopi gula aren.' },
      { label: 'Gaya bicara', text: 'Seperti teman, jangan seperti iklan.' },
    ],
    answerLabel: 'AI menulis',
    answers: [
      'Awali harimu dengan kopi nikmat kami. Kualitas yang terasa. Kunjungi kami hari ini!',
      'Cari tempat nugas di sela kuliah? Kedai kopi kami ada di sebelah kampus Anda.',
      'Nugas sampai sore? Es kopi gula aren, menu andalan kami, ada di sebelah kampus.',
      'Tugas lagi numpuk? Mampir, ngerjainnya ditemani es kopi gula aren. Kita sebelahan sama kampus, kok.',
    ],
    example: 'Contoh yang ditulis untuk menjelaskan idenya, bukan rekaman percakapan.',
  },
  teaching: {
    title: 'Mengajar AI dengan bahasa sehari-hari',
    watch: 'Video pendek',
    classes: 'Kelas dan workshop',
    pending: ['Judul kelas atau workshop', 'Pesertanya siapa, di mana, kapan, dan satu foto'],
    waiting: 'Menunggu bahan',
  },
  talks: {
    title: 'Presentasi dan acara',
    intro: 'Slide dan sesi bicara soal AI.',
    deck: 'Buka slide',
    deckOnly: 'Materi slide',
  },
  harness: {
    did: 'Yang saya kerjakan',
    example: 'Isi aturannya tidak dipublikasikan.',
    link: 'Baca proyek harness Bobobox',
  },
  contact: {
    title: 'Mau AI dijelaskan ke tim atau audiensmu?',
    body: 'Ceritakan siapa pendengarnya dan apa yang sudah mereka pakai. Itu konteks yang saya perlukan.',
    whatsapp: 'Chat lewat WhatsApp',
    email: 'Kirim email',
    message: 'Halo Iqbal, saya lihat halaman AI kamu dan mau mengundang untuk mengajar atau bicara.',
    subject: 'Undangan mengajar atau bicara soal AI',
    who: 'Iqbal Fauzi, Senior Android Engineer, Bandung',
  },
  footer: 'Pekerjaan saya yang lain: iqbalwork.com',
};
