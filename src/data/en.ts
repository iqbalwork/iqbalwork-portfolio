/**
 * All site copy and content lives here.
 *
 * Sources: the CV data from the old Compose site (LocalData.kt) and the owner's
 * answers on 2026-12-19 and 2026-12-25. Metrics below were approved by the owner for publication.
 * Do not add numbers, names, quotes or prices that are not in one of those sources.
 *
 * Audience (owner, 2026-12-25): CTOs and engineering leads. The page presents a person and his work;
 * the offer to work together lives in `contact` only.
 */

import { siteBase, type CaseStudy, type OwnApp, type SharedApp, type Talk, type TextPart, type Video } from './shared';

export const site = {
  ...siteBase,
  role: 'Senior Android Engineer · Kotlin Multiplatform',
  location: 'Bandung, Indonesia',
  title: 'Iqbal Fauzi, Senior Android Engineer and Kotlin Multiplatform developer',
  description:
    'Senior Android Engineer at Bobobox in Bandung, Indonesia. I build Android and iOS apps with Kotlin Multiplatform, and built the AI harness our tech team writes code with.',
};

// Same order as the sections on the page.
export const nav = [
  { href: '#shared-code', label: 'Shared code' },
  { href: '#work', label: 'Work' },
  { href: '#ai', label: 'AI' },
  { href: '#experience', label: 'Experience' },
  { href: '#speaking', label: 'Speaking' },
  { href: '#social', label: 'Social media' },
  { href: '#contact', label: 'Work with me' },
];

export const intro = {
  // The phrase in `mark` gets the lime highlighter.
  before: 'I\'m a Senior Android Engineer at Bobobox, where I\'ve worked on the app since 2020. Guests use it to book a room, open the door and change the lights. I\'m moving it to Kotlin Multiplatform so Android and iOS ',
  mark: 'share the same logic',
  after: '. That code already runs in the released Android app, and the new iOS app is in progress.',
  second: 'In 2025 I built the AI harness our tech team writes code with, and wrote the team\'s AI standard with our CTO. The team now delivers faster, with better code than when we wrote it all by hand.',
};

export const work: CaseStudy[] = [
  {
    id: 'bobobox-ai',
    slug: 'bobobox-ai-harness',
    cover: { name: 'Bobobox AI harness', category: 'AI for engineering teams', facts: ['Tech team standard since 2025', 'Written with the CTO'] },
    name: 'Bobobox: an AI harness for the tech team',
    context: 'A standard for how the engineering team uses AI',
    role: 'Senior Android Engineer, wrote the standard with the CTO',
    period: '2025',
    problem:
      'The tech team barely used AI to write code yet, and there were no rules for how to use it.',
    work: [
      'Built the AI harness myself: the rules and project context an AI tool reads before it writes code',
      'Wrote the tech team\'s standard for using AI, together with the CTO',
      'Set the harness up for Claude Code, the tool the team uses',
      'Wrote the rules so other AI agents can read them too, so the team isn\'t tied to one tool',
    ],
    results: ['Faster delivery than manual coding', 'Tech team AI standard since 2025', 'Written with the CTO'],
    stack: ['Claude Code', 'AI harness'],
  },
  {
    id: 'bobobox',
    slug: 'bobobox',
    cover: { name: 'Bobobox', category: 'Hotel app and room control', facts: ['Shared Kotlin in the live app', '60K monthly active users', '99.9% crash-free'] },
    name: 'Bobobox',
    context: 'Capsule hotel and cabin app, with rooms controlled from the app',
    role: 'Android Engineer, now Senior Android Engineer (full-time employee)',
    period: 'March 2020 to now',
    problem:
      'An Android app with all its code piled in one place, which had to handle bookings and control physical rooms. The iOS app was built separately.',
    work: [
      'Led the restructuring of the app, from one pile of code into separate parts',
      'Built room control: guests open doors and change the lights from the app',
      'Set up crash reports and fixed problems as they appeared',
      'Cut the cost of the map feature (Google Maps) by half',
      'Moved app logic into shared Kotlin for Android and iOS: live in the released Android app, with the new iOS app in progress',
      'Set up one feature-settings system for Android, iOS and web',
      'Trained the QA team to write automated tests',
    ],
    results: ['60K monthly active users', 'NPS 8.5 / 10', '99.9% crash-free', 'Map cost down 50%'],
    diagram: {
      label: 'Before: one app module with bookings, room control and the map all tangled together. After: the app split into one module per feature.',
      before: 'Before: one app module',
      after: 'After: one module per feature',
      app: 'app',
      features: ['Booking', 'Room control', 'Map'],
      more: '+ more',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'MQTT', 'Firebase', 'Maestro'],
    link: { href: 'https://play.google.com/store/apps/details?id=com.bobobox.bobobox', label: 'Bobobox on Google Play' },
    demo: { href: '/lab/compose/?demo=pod', label: 'Try the pod controller demo' },
    // From the owner's phone, 2026-12-24.
    shots: [
      { src: '/img/app-bobobox-home.webp', alt: 'Bobobox app home screen: Bobopod, Bobocabin and other services, a Bobocabin promo, and branches by province.', width: 560, height: 1247 },
      { src: '/img/app-bobobox-cabin.webp', alt: 'Bobobox app page for Bobocabin Signature Sukawana in Bandung, with its rating, facilities, price and the Select cabin button.', width: 560, height: 1247 },
    ],
  },
  {
    id: 'qbi',
    slug: 'quran-belajar-indonesia',
    cover: { name: 'Quran Belajar Indonesia', category: 'Quran reading and learning app', facts: ['99% fewer bugs', '200K monthly active users'] },
    name: 'Quran Belajar Indonesia',
    context: 'Quran reading and learning app',
    role: 'Senior Android Engineer, part-time consultant for PT Al Qosbah Inovasi Digital',
    period: 'October 2021 to November 2023',
    problem:
      'Frequent bugs, slow releases, and verse highlighting that had to line up exactly with scanned Mushaf pages on every screen size.',
    work: [
      'Planned and carried out the restructuring that removed most of the recurring bugs',
      'Built verse highlighting that stays lined up with the Mushaf page on any screen size',
      'Built prayer-time reminders, designed to stay light on battery',
    ],
    results: ['99% fewer bugs in 3 months', '200K monthly active users within a year'],
    stack: ['Kotlin', 'Multi-module', 'WorkManager', 'AlarmManager'],
    link: { href: 'https://play.google.com/store/apps/details?id=id.quranbelajar.app', label: 'Quran Belajar Indonesia on Google Play' },
    demo: { href: '/lab/compose/?demo=verse', label: 'Try the verse highlighting demo' },
    // From the owner's phone, 2026-12-24.
    shots: [
      { src: '/img/app-qbi-home.webp', alt: 'Quran Belajar Indonesia home screen: prayer times for Bandung, verse and hadith search, and a shelf of Quran editions.', width: 560, height: 1247 },
    ],
  },
  {
    id: 'psc119',
    slug: 'psc-119',
    cover: { name: 'PSC 119', category: 'Emergency ambulance dispatch', facts: ['Built from scratch', 'Live ambulance navigation'] },
    name: 'PSC 119 and Buku Dokter',
    context: 'Emergency dispatch and healthcare apps',
    role: 'Android Engineer, PT Jasamedika Saranatama',
    period: 'February 2019 to March 2020',
    problem:
      'Two healthcare apps to build from nothing, one of them guiding ambulance drivers to patients in real time.',
    work: [
      'Built both apps from scratch',
      'Added map navigation that guides ambulances live in PSC 119',
      'Moved the company\'s older code from Java to Kotlin',
    ],
    results: ['PSC 119 launched', 'Java code moved to Kotlin'],
    stack: ['Kotlin', 'Java', 'Mapbox', 'Koin'],
  },
];


export const apps: OwnApp[] = [
  {
    id: 'robithoh',
    cover: { name: 'Robithoh', category: 'Worship app I built myself', facts: ['Works offline', '8 home-screen widgets'] },
    // From the app's own screenshot set (Robithoh/screenshots).
    shots: [
      { src: '/img/app-robithoh-home.webp', alt: 'Robithoh home screen: the next prayer time, announcements and the amaliyah menu.', width: 560, height: 1247 },
    ],
    href: 'https://play.google.com/store/apps/details?id=com.iqbalwork.robithoh',
  },
  {
    // Newest, first release December 2026.
    id: 'coprompt',
    cover: { name: 'CoPrompt', category: 'Teleprompter I built myself', facts: ['No account, no ads', 'No internet permission'] },
    // From the app's own Play Store set (CoPrompt/store/screenshots).
    shots: [
      { src: '/img/app-coprompt-editor-en.webp', alt: 'CoPrompt editor with a script and its cue notes in brackets.', width: 560, height: 1244 },
      { src: '/img/app-coprompt-play-en.webp', alt: 'CoPrompt scrolling a script in large type, with the cues in orange.', width: 560, height: 1244 },
    ],
    href: 'https://play.google.com/store/apps/details?id=com.iqbalwork.coprompt',
  },
];

/** Smaller things you can open right away, listed under the work grid. */
export const alsoTry = {
  heading: 'More you can open',
  items: [
    { name: 'Talangraga Umroh', body: 'A shared ledger for a group Umrah savings program, replacing a hand-kept book.', href: 'https://talangragaumroh.vercel.app/' },
    { name: 'Robithoh on the web', body: 'The worship companion, in the browser.', href: 'https://robithoh.vercel.app/' },
    { name: 'Pod controller demo', body: 'A simulation that sends door and light commands to a smart pod. No real device involved, about 13 MB.', href: '/lab/compose/?demo=pod' },
    { name: 'Verse highlighting demo', body: 'The highlighting math from Quran Belajar Indonesia, with a slider for screen size. About 13 MB.', href: '/lab/compose/?demo=verse' },
  ],
};

/**
 * Kotlin Multiplatform section. `shared` is the percentage of Kotlin and Swift lines in commonMain, counted from
 * the committed code of each repo on 2026-12-25, without tests and without Robithoh's Quran text files.
 * Bobobox has no figure on purpose (owner, 2026-12-26): it shares logic only, so a percentage beside the other two misleads.
 * `proof` names companies that are not clients, as context for the technology: text with a source link, never a logo.
 * Sources: Duolingo's KotlinConf 2025 talk, and Q42, the agency that works on the McDonald's app (12 January 2026).
 */
export const sharedCode = {
  heading: 'One codebase for Android and iOS',
  intro: 'With Kotlin Multiplatform, I write an app\'s logic once and run it on both platforms. In my own apps, the screens are shared too.',
  proof: [
    { text: 'Duolingo', href: 'https://speakerdeck.com/jrodbx/duolingo-plus-kmp-a-case-study-in-developer-productivity-kotlinconf-2025' },
    { text: ' has shipped features like Video Call and Math with it on Android, iOS and web. ' },
    { text: 'The McDonald\'s app', href: 'https://engineering.q42.nl/multiplatform/' },
    { text: ' uses it the way Bobobox does: shared logic, native screens.' },
  ] as TextPart[],
  apps: [
    {
      name: 'Bobobox',
      platforms: ['Android', 'iOS'],
      body: 'The Android and iOS apps were built separately. I\'m moving their logic into shared Kotlin, with native screens on each. It already runs in the released Android app, and the new iOS app is in progress. One Remote Config setup already covers Android, iOS and web.',
    },
    {
      name: 'Talangraga Umroh',
      platforms: ['Android', 'iOS'],
      body: 'A savings ledger for a group Umrah program, in beta.',
      shared: 96,
    },
    {
      name: 'Robithoh',
      platforms: ['Android', 'Web'],
      body: 'A worship companion that works offline, on Google Play and in the browser.',
      shared: 87,
    },
  ] as SharedApp[],
  sharedLabel: '{n}% shared code',
  // The KMP page is a second site in this repo (kmp/). Publish it before this link goes live.
  more: { label: 'Planning a move to KMP? Read the full page', href: 'https://kmp.iqbalwork.com/' },
  method: 'Share of Kotlin and Swift lines that sit in shared code, counted in December 2026 without tests or Quran text.',
  drawing: { label: 'One shared Kotlin codebase in the middle, running the same app on an Android phone and an iPhone.', hub: 'Shared Kotlin' },
};

/** Impact as the owner described it on 2026-12-25; no measured figure exists yet, so none is given. */
export const ai = {
  heading: 'How our team writes code with AI',
  paragraphs: [
    'Before 2025, the Bobobox tech team barely used AI to write code, and there were no rules for it. I built a harness: the team rules and project context an AI tool reads before it writes anything.',
    'Work now ships faster, and the quality is better than it was with manual coding.',
  ],
  link: 'See what went into the harness',
};

export const about = {
  heading: 'Experience',
  // Dates from the work entries. Newest first, as the owner asked: ongoing work, then by end year.
  timeline: [
    { when: '2025–now', where: 'Bobobox', what: 'Senior Android Engineer, and built the AI harness for the tech team', current: true },
    { when: '2020–2025', where: 'Bobobox', what: 'Android Engineer' },
    { when: '2021–2023', where: 'Quran Belajar Indonesia', what: 'Part-time consultant for Al Qosbah' },
    { when: '2019–2020', where: 'Jasamedika', what: 'Healthcare and ambulance dispatch apps' },
    { when: '2018', where: 'Kinest', what: 'Internal HR app' },
  ] as { when: string; where: string; what: string; current?: boolean }[],
  education: 'Informatics Engineering, Universitas Siliwangi, Tasikmalaya',
  /** Shown in the hero since 2026-12-22, and used as the Person image in JSON-LD. */
  photo: {
    src: '/img/iqbal-fauzi-2026.webp',
    alt: 'Iqbal Fauzi, wearing glasses and a black T-shirt, against a plain grey background.',
    width: 800,
    height: 1000,
  } as null | { src: string; alt: string; width: number; height: number },
  stack: [
    'Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'Compose Multiplatform', 'Coroutines and Flow',
    'Ktor', 'SQLDelight', 'Room', 'Koin', 'Hilt', 'WorkManager', 'MQTT', 'Firebase', 'GraphQL',
    'Maestro', 'JUnit', 'Swift (working level)', 'Gradle',
  ],
};

export const speaking = {
  heading: 'Speaking',
  talks: [
    {
      title: 'Mobile Programming in Digitalization Era',
      place: 'Seminar at Universitas Bakti Tunas Husada, Tasikmalaya',
      when: 'August 2024',
      photo: { src: '/img/speaking-ubth-2024.webp', alt: 'Iqbal Fauzi speaking into a microphone beside a projected slide that asks "Which weapon?"', width: 1200, height: 1000 },
    },
    {
      title: 'Digital Quran',
      place: 'Tech talk at Kajian Keislaman, Masjid At-Taqwa KPAD',
      when: 'October 2022',
      photo: { src: '/img/speaking-kpad-2022.webp', alt: 'Iqbal Fauzi speaking into a microphone in a mosque, in front of the event banner and a camera on a tripod.', width: 960, height: 1200 },
    },
  ] as Talk[],
  online: {
    heading: 'Online talks',
    // KMP = Kotlin Multiplatform. The owner started the Uziro community; member count from August 2026.
    community: 'I started the Uziro KMP Community, where Indonesian developers learn Kotlin Multiplatform together. It had about 160 members in August 2026.',
    talks: [
      { title: 'Kotlin Multiplatform Basic', place: 'Uziro KMP Community', when: 'September 2026' },
      { title: 'From Zero to Your First Kotlin Multiplatform App', place: 'Uziro KMP Community', when: 'August 2026' },
      { title: 'From Native to KMP', place: 'Mobile Dev Generalist', when: 'July 2026' },
      { title: 'Ramadhan Camp: building a Quran app with Kotlin Multiplatform', place: 'Mini bootcamp for the community', when: 'Ramadan 2026' },
      { title: 'Introduction to Kotlin Multiplatform', place: 'My own free webinar', when: 'December 2025' },
      { title: 'Getting Fun with Jetpack Compose + Gemini', place: 'SIGMATECH Webinar Vol. 37', when: 'July 2024' },
    ],
  },
  slides: { text: 'I also write slide decks about Kotlin Multiplatform, in Indonesian.', label: 'Open the decks on GitHub', href: 'https://github.com/iqbalwork/iqbalwork-talks' },
};

// Videos the owner published on Instagram as @uziro.id. Titles and descriptions follow the captions.
// No follower or view counts: they go stale.
export const social = {
  heading: 'Explaining AI on social media',
  body: 'As @uziro.id, I explain AI in everyday language to people outside tech. The videos are in Indonesian.',
  accounts: [
    { name: 'Instagram', href: siteBase.links.instagram },
    { name: 'TikTok', href: siteBase.links.tiktok },
    { name: 'Threads', href: siteBase.links.threads },
  ],
  videos: [
    {
      title: 'Tired of repeating the same prompt?',
      body: 'Context engineering, explained as writing a handbook for an intern.',
      href: 'https://www.instagram.com/reel/DhUZwCxhoqf/',
      cover: { src: '/img/social-context-engineering.webp', alt: 'Video cover: Iqbal Fauzi under the Indonesian title "Capek ngulang prompt yang sama?"', width: 640, height: 800 },
    },
    {
      title: 'Antigravity is now on your phone',
      body: 'Giving an AI agent work from Android or iOS while the laptop is off.',
      href: 'https://www.instagram.com/reel/DhQA4mCJbV7/',
      cover: { src: '/img/social-antigravity-mobile.webp', alt: 'Video cover: Iqbal Fauzi under the Indonesian title "Antigravity sekarang di HP"', width: 640, height: 800 },
    },
    {
      title: 'One formula for better AI answers',
      body: 'Role, context, instruction, output, tried live in ChatGPT.',
      href: 'https://www.instagram.com/reel/DhIEBYDS4Gv/',
      cover: { src: '/img/social-prompt-formula.webp', alt: 'Video cover: Iqbal Fauzi under the Indonesian title "1 rumus biar AI lu makin pinter"', width: 640, height: 800 },
    },
    {
      title: 'Editing a video with AI',
      body: 'A one-minute video cut and animated by an AI agent, without CapCut or Premiere.',
      href: 'https://www.instagram.com/reel/Dg7eBiMJB_N/',
      cover: { src: '/img/social-ai-video-editing.webp', alt: 'Video cover: Iqbal Fauzi above the Indonesian title "Ngedit video full pake AI"', width: 640, height: 800 },
    },
  ] as Video[],
};

/** Empty on purpose: no real testimonials yet. The section renders only when this has entries. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

/** The one place on the site that offers work. */
export const contact = {
  heading: 'Work with me',
  body: 'Get in touch if:',
  reasons: [
    'Your engineers use AI tools and need shared rules for them.',
    'Your Android app needs restructuring, or you want Android and iOS on one codebase.',
    'You want a speaker on Android or on AI in engineering.',
  ],
  whatsapp: { label: 'Message me on WhatsApp', text: 'Hi Iqbal, I found your site and want to talk about working together.' },
  email: { label: 'Email me', subject: 'Working together', body: 'Hi Iqbal,\n\n' },
};

/** Labels that live in components rather than in a content block. */
export const ui = {
  skip: 'Skip to content',
  navLabel: 'Main',
  navLabelMobile: 'Main, mobile',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  langSwitch: { label: 'ID', srLabel: 'Baca dalam bahasa Indonesia', lang: 'id' },
  // Sentence around the profile links in the intro.
  findMe: { before: 'Find me on', and: 'and', or: ', or', email: 'email me' },
  workHeading: 'Apps I\'ve worked on',
  workIntro: 'Four work projects and two apps I built myself. Open a work project to see where it started and what I did.',
  role: 'Role',
  period: 'Period',
  stack: 'Technology',
  problem: 'Starting point',
  whatIDid: 'What I did',
  results: 'Results',
  workWith: 'What I work with',
  cv: 'Full CV (Google Docs)',
  testimonialsHeading: 'What clients said',
  harness: {
    label: 'How the AI harness works: team rules, project context and internal docs go into the AI tool, and out comes code that follows the team\'s standards, the same rules for every engineer, and quicker reviews.',
    inputs: [
      { tag: 'Rules', text: 'Team rules' },
      { tag: 'Context', text: 'Project context' },
      { tag: 'Docs', text: 'Internal docs' },
    ],
    hub: 'AI tool',
    hubSub: 'Claude Code or any agent',
    steps: ['read', 'write', 'check'],
    outputs: ['Code to our standards', 'Same rules for everyone', 'Quicker reviews'],
  },
  educationLabel: 'Education',
  project: {
    back: 'All projects',
    opensPage: 'project page',
    opensStore: 'on Google Play',
    others: 'Other work projects',
    titleSuffix: 'a project by Iqbal Fauzi',
  },
  notFound: {
    title: 'Page not found, Iqbal Fauzi',
    heading: 'This page does not exist',
    text: 'The address may have a typo, or the page has moved. Start again from the home page, or open one of the projects below.',
    home: 'Go to the home page',
    projects: 'Work projects',
  },
  footer: 'Built with Astro, without analytics or tracking scripts.',
  backToTop: 'Back to top',
  ogAlt: 'Iqbal Fauzi, Senior Android Engineer: Android and iOS apps from one codebase.',
};

/**
 * The home page story: each chapter is a picture (scene/Scene.astro) with one line of code (story/Code.astro) that
 * changes it. Facts in the steps come from `work` above.
 */
export const story = {
  seeWork: 'See my work',
  bobobox: [
    { title: 'Guests open the door from the app', body: 'The app sends the command over MQTT, and the door of the pod opens.' },
    { title: 'They change the lights there too', body: 'I built the room control: the door, the lights, and the commands between the app and the pod.' },
    { title: 'Behind it, an app in separate parts', body: 'I led the split from one pile of code into separate parts, and cut the cost of the map by half.' },
  ],
  // Read by the teleprompter in the CoPrompt chapter. Text in brackets is a cue, as in the app.
  script: ['No account.', 'No ads.', '[SMILE]', 'No internet permission.', '[PAUSE]', 'Just your script.'],
  readMore: 'Read the full project',
  since: 'Building apps since 2018',
};
