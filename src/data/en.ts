/**
 * All site copy and content lives here.
 *
 * Sources: the CV data from the old Compose site (LocalData.kt) and the owner's
 * answers on 2026-12-19. Metrics below were approved by the owner for publication.
 * Do not add numbers, names, quotes or prices that are not in one of those sources.
 *
 * Audience (owner, 2026-12-22): founders and business owners who are not engineers.
 * Say what the reader sees or gets; name a technology once, in brackets, where a
 * technical reader needs it. Stack lists in case studies and About stay technical.
 */

import { siteBase, type Service, type CaseStudy, type Question, type OwnApp } from './shared';

export const site = {
  ...siteBase,
  role: 'Product Engineer for digital & AI products',
  location: 'Bandung, Indonesia',
  title: 'Iqbal Fauzi, product engineer for digital and AI products in Bandung',
  description:
    'I build digital and AI products for businesses in Indonesia, from the first idea to release, and help engineering teams work with AI. Building Android apps since 2018.',

  availability: 'Taking one new project from January 2027',
};

export const nav = [
  { href: '#services', label: 'Services' },
  // Same order as the sections on the page.
  { href: '#check', label: 'Readiness check' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export const hero = {
  // The phrase in `mark` gets the lime highlighter.
  headlineBefore: 'From your business idea to a digital or AI product people ',
  headlineMark: 'actually use',
  headlineAfter: '.',
  sub: 'I take an idea from the first conversation to a product on the store or the web, with AI where it actually helps. I\'ve built Android apps since 2018, worked on Bobobox since 2020, and built the AI harness their tech team writes code with.',
  primaryCta: { href: '#check', label: 'Run the readiness check' },
  secondaryCta: {
    label: 'Message me on WhatsApp',
    text: 'Hi Iqbal, I found your site and want to talk about our product.',
  },
};

/** Proof ledger. Every row names where the number comes from. */
export const proof = [
  {
    figure: '60K',
    label: 'monthly active users',
    text: 'On the Bobobox Android app, after I led its restructuring. User satisfaction score (NPS) of 8.5 out of 10.',
    source: 'Bobobox, 2020 to now',
  },
  {
    figure: '99.9%',
    label: 'crash-free',
    text: 'Bobobox app use without the app closing on its own, according to Firebase Crashlytics. I keep it there by fixing each crash as it shows up.',
    source: 'Bobobox',
  },
  {
    figure: '50%',
    label: 'lower map cost',
    text: 'For the Google Maps display feature in the app.',
    source: 'Bobobox',
  },
  {
    figure: '99%',
    label: 'fewer bugs',
    text: 'Three months after I restructured the app. It reached 200,000 monthly active users within a year.',
    source: 'Quran Belajar Indonesia, consulting',
  },
];

export const problems = {
  heading: 'Where I usually come in',
  items: [
    {
      title: 'You have an idea for a product, but no team to build it.',
      body: 'Hiring a whole team before you know the idea works is a big bet. A first version built by one senior engineer is a smaller one.',
    },
    {
      title: 'Your staff spend hours on work an AI tool could take over.',
      body: 'Answering the same customer questions, reading documents, copying data from one system to another.',
    },
    {
      title: 'Your engineers use AI tools, each in their own way.',
      body: 'Some use ChatGPT, some use Claude or Copilot, and nobody shares rules. Problems in AI-written code only show up when someone reviews it.',
    },
    {
      title: 'Your mobile app is behind, fragile, or without a lead.',
      body: 'The iOS app ships late, every fix breaks something else, or nobody senior sets direction.',
    },
  ],
};

export const services: Service[] = [
  {
    id: 'ai-product',
    name: 'Building an AI product for your business',
    tile: { name: 'An AI product for your business', line: 'Answers customers, reads documents, or adds AI to an app you already run' },
    summary:
      'An idea with AI at its core, built into something your customers or staff can use: an assistant that answers customer questions, a tool that reads documents for your team, or an AI feature in an app you already run. I start from the business problem, pick the AI model that fits, keep the running cost in check, and ship a first version real people can try.',
    includes: [
      'A first conversation about the business problem, before any AI is chosen',
      'A small working version that real users can try early',
      'AI connected to your own data and documents',
      'Usage limits and cost tracking, so the monthly bill holds no surprises',
      'Handover: the code, the setup and how to run it',
    ],
    fit: 'You know the business problem and want a working product, not a long study first.',
    proof: 'Bobobox: the AI harness I built for the tech team in 2025. CoPrompt, Robithoh and Talangraga Umroh: products I took from idea to release on my own.',
    ask: 'Hi Iqbal, I want to talk about building an AI product for our business.',
    cta: 'Ask about an AI product',
  },
  {
    id: 'product',
    name: 'Building a digital product, from idea to release',
    tile: { name: 'A digital product, from idea to release', line: 'Web, Android and iOS, up to the day people can download it' },
    summary:
      'A web or mobile product taken from your idea to a release people can open or download: what goes into the first version, the screens, the app itself, and the release. Android and iOS can share one codebase, so you pay for one app instead of two.',
    includes: [
      'Deciding together what goes into the first release, and what waits',
      'Web, Android and iOS, with Android and iOS sharing one codebase (Kotlin Multiplatform)',
      'Release to Google Play, the App Store or the web',
      'Crash reports and the basics that keep it running after launch',
    ],
    fit: 'You have a business idea or an internal process that needs its own app, and no engineering team for it yet.',
    proof: 'CoPrompt, Robithoh and Talangraga Umroh, built and released on my own. Bobobox, where I\'ve worked on the app since 2020.',
    ask: 'Hi Iqbal, I want to build a digital product for our business.',
    cta: 'Ask about building a product',
  },
  {
    id: 'ai',
    name: 'Setting up AI for your engineering team',
    tile: { name: 'AI for your engineering team', line: 'AI that reads your team\'s rules before it writes code' },
    summary:
      'I set up an AI harness for your team: the rules and project context an AI tool reads before it writes code, written so they aren\'t tied to one tool. I also connect the AI to your internal docs and get the team writing a spec before the AI writes code. AI-written code then follows your team\'s standards before anyone reviews it.',
    includes: [
      'An AI harness: team rules and project context that every engineer\'s AI tool reads',
      'Rules that aren\'t tied to one tool, so the team can switch or add AI agents without rewriting them',
      'AI tools connected to the docs, systems and tickets your team already uses',
      'A way of working where the spec comes first and the AI writes the code second',
      'A guide for reviewing AI-written code',
    ],
    fit: 'Your engineers already use AI tools or want to start, and you want the output to be consistent.',
    proof: 'Bobobox: the AI harness I built myself in 2025, with the standard I wrote with the CTO. The team uses it with Claude Code.',
    ask: 'Hi Iqbal, I want to talk about setting up AI tools for our engineering team.',
    cta: 'Ask about AI tools for your team',
  },
  {
    id: 'mobile',
    name: 'Mobile app work: shared code, older apps, part-time lead',
    tile: { name: 'The mobile app you already have', line: 'Shared code for Android and iOS, older apps fixed, a part-time lead' },
    summary:
      'For a company that already has a mobile app: get Android and iOS sharing one codebase, fix up an older Android app part by part, or have someone senior lead the mobile team a few days a week.',
    includes: [
      'Android and iOS sharing one codebase (Kotlin Multiplatform), moved over step by step',
      'An older Android app fixed part by part, so a fix in one place stops breaking another',
      'Crash monitoring, and automated tests for the app\'s main flows',
      'Part-time lead: technical decisions, code reviews, hiring interviews and mentoring',
    ],
    fit: 'You already have a mobile app and team, and the iOS app lags, the code is fragile, or nobody senior sets direction.',
    proof: 'Bobobox (restructured the app, Android and iOS sharing one codebase), Jasamedika (Java code moved to Kotlin), Quran Belajar Indonesia.',
    ask: 'Hi Iqbal, I want to talk about our mobile app.',
    cta: 'Ask about your mobile app',
  },
];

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
    results: ['Tech team AI standard since 2025', 'Written with the CTO', 'Not tied to one AI tool'],
    stack: ['Claude Code', 'AI harness'],
  },
  {
    id: 'bobobox',
    slug: 'bobobox',
    cover: { name: 'Bobobox', category: 'Hotel app and room control', facts: ['60K monthly active users', '99.9% crash-free'] },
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
      'Got the Android and iOS apps sharing one codebase, plus one feature-settings system for Android, iOS and web',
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

/** Process steps, confirmed by the owner on 2026-12-19. */
export const process = {
  heading: 'How a project starts',
  steps: [
    {
      title: 'We talk about the problem',
      body: 'On a call or over WhatsApp. You tell me the idea, or what\'s breaking, and I ask about the business, the users and any app you already have.',
    },
    {
      title: 'I write up a plan',
      body: 'For a new product: what goes into the first version and what waits. For an existing app: I read the code first. Either way you get what I\'d build first and roughly how long each part takes.',
    },
    {
      title: 'We agree on scope',
      body: 'A fixed piece of work, like one part of the app moved to shared code, or a set number of days per week for lead work.',
    },
    {
      title: 'I work inside your team',
      body: 'I work directly in your team\'s code and code reviews, and join daily meetings if you want me there. I document what I build so your team can maintain it after I leave.',
    },
  ],
};

export const about = {
  heading: 'About me',
  paragraphs: [
    'I\'m Iqbal Fauzi, an Android engineer in Bandung. I started in 2018 on an internal HR app at Kinest, then built healthcare and emergency apps at Jasamedika. Since March 2020 I\'ve worked at Bobobox, where I\'m now a Senior Android Engineer. In 2025 I also built the AI harness for the Bobobox tech team.',
    'From 2021 to 2023 I also consulted part-time for Al Qosbah on Quran Belajar Indonesia.',
    'I studied Informatics Engineering at Universitas Siliwangi in Tasikmalaya.',
  ],
  // Shown instead of the paragraphs since 2026-12-22 (owner asked for a presentation-style page). Dates from the work entries.
  // Newest first, as the owner asked: ongoing work, then by end year.
  timeline: [
    { when: '2025–now', where: 'Bobobox', what: 'Senior Android Engineer, and built the AI harness for the tech team', current: true },
    { when: '2020–2025', where: 'Bobobox', what: 'Android Engineer' },
    { when: '2021–2023', where: 'Quran Belajar Indonesia', what: 'Part-time consultant for Al Qosbah' },
    { when: '2019–2020', where: 'Jasamedika', what: 'Healthcare and ambulance dispatch apps' },
    { when: '2018', where: 'Kinest', what: 'Internal HR app' },
  ] as { when: string; where: string; what: string; current?: boolean }[],
  education: 'Informatics Engineering, Universitas Siliwangi, Tasikmalaya',
  // Owner chose not to publish consulting rules next to the Bobobox job (2026-12-19).
  consultingNote: '',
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

/** Empty on purpose: no real testimonials yet. The section renders only when this has entries. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

/**
 * FAQ. Questions a founder or business owner is likely to ask.
 * A question with an empty answer is hidden.
 */
export const faq: { q: string; a: string }[] = [
  {
    q: 'Our team barely uses AI yet. Can we still do this?',
    a: 'Yes. The Bobobox tech team barely used AI either when I built its harness in 2025. I started with the rules and project context, and the team then used it with Claude Code.',
  },
  {
    q: 'Do we have to rebuild the app from scratch so Android and iOS can share code?',
    a: 'No. The code moves over a little at a time, and the Android app keeps shipping meanwhile. The first part to move is usually the server connection or data storage, because it has no screens and is easy to test on both platforms.',
  },
  {
    q: 'Does our iOS team have to learn a new programming language?',
    a: 'Not much. They keep building the iOS screens the way they do now, and use the shared code like any other library. Someone on the iOS side should be able to read Kotlin to review code, and I help with that while I\'m on the project.',
  },
  {
    q: 'Can we work in Bahasa Indonesia?',
    a: 'Yes. Calls, written plans and review comments can be in Indonesian or English, whichever your team uses.',
  },
  {
    q: 'Will you sign an NDA?',
    a: 'Yes. I sign your NDA before I see any code, and I don\'t name clients on this site without permission.',
  },
  {
    q: 'What happens to my answers in the readiness check?',
    a: 'Nothing leaves your browser. The scores are calculated on this page. The message it writes goes to my WhatsApp or email only if you press send.',
  },
];

/* ---------------- Readiness check ---------------- */

/**
 * Rewritten 2026-12-22 for the digital and AI product positioning.
 * Weights: `product` adds to the ready-to-build score, `ai` to the room-for-AI score.
 * Each score is normalised to 0-100 against its maximum possible total.
 * Questions describe what a business owner can see, with no technical terms.
 */
export const questions: Question[] = [
  {
    id: 'stage',
    text: 'Where is your product today?',
    options: [
      { id: 'idea', label: 'Still an idea', product: 1, ai: 0 },
      { id: 'manual', label: 'Done by hand today, in spreadsheets, chat or paper', product: 3, ai: 3 },
      { id: 'live', label: 'A web or mobile product that people already use', product: 4, ai: 1 },
      { id: 'unsure', label: 'I\'m not sure how to describe it', product: 1, ai: 1 },
    ],
  },
  {
    id: 'goal',
    text: 'What do you want to get done first?',
    options: [
      { id: 'launch', label: 'Launch a new app or website', product: 2, ai: 0 },
      { id: 'automate', label: 'Hand repetitive work to AI, like answering customers or reading documents', product: 2, ai: 4 },
      { id: 'ai-feature', label: 'Add an AI feature to a product we already have', product: 3, ai: 3 },
      { id: 'team-ai', label: 'Get our engineers using AI tools the same way', product: 2, ai: 2 },
      { id: 'mobile', label: 'Fix or grow the mobile app we already have', product: 3, ai: 0 },
    ],
  },
  {
    id: 'users',
    text: 'Who will use it?',
    options: [
      { id: 'customers', label: 'Our customers', product: 3, ai: 2 },
      { id: 'staff', label: 'Our own staff', product: 3, ai: 3 },
      { id: 'both', label: 'Both', product: 2, ai: 2 },
      { id: 'unsure', label: 'Not decided yet', product: 0, ai: 0 },
    ],
  },
  {
    id: 'data',
    text: 'What information does the work rely on?',
    options: [
      { id: 'organised', label: 'Documents, FAQs or records that are fairly organised', product: 2, ai: 4 },
      { id: 'scattered', label: 'Scattered across spreadsheets, chats and people\'s heads', product: 1, ai: 2, tag: 'scattered' },
      { id: 'system', label: 'Already in a system or database', product: 3, ai: 3 },
      { id: 'little', label: 'Not much yet', product: 1, ai: 0, tag: 'little' },
      { id: 'unsure', label: 'I don\'t know', product: 0, ai: 1 },
    ],
  },
  {
    id: 'team',
    text: 'Who will look after it once it\'s built?',
    options: [
      { id: 'none', label: 'We have no engineers', product: 2, ai: 1, tag: 'noteam' },
      { id: 'small', label: 'One or two engineers', product: 3, ai: 1 },
      { id: 'nolead', label: 'An engineering team with nobody senior leading it', product: 2, ai: 1, tag: 'nolead' },
      { id: 'led', label: 'An engineering team with someone senior leading it', product: 4, ai: 2 },
      { id: 'vendor', label: 'An outside agency or vendor', product: 2, ai: 1 },
    ],
  },
  {
    id: 'timeline',
    text: 'When should a first version be in people\'s hands?',
    options: [
      { id: 'soon', label: 'Within 2 months', product: 4, ai: 0 },
      { id: 'quarter', label: 'In 3 to 6 months', product: 3, ai: 0 },
      { id: 'open', label: 'No date yet', product: 1, ai: 0 },
    ],
  },
];

export const checkCopy = {
  heading: 'Readiness check',
  intro:
    'Six short questions about your business and idea, with no technical terms. If you\'re not sure, pick "I don\'t know". You get two scores, the service I\'d suggest, and a message you can send me with your answers already in it.',
  privacy: 'Calculated in your browser. Nothing is stored or sent until you press send.',
  submit: 'Show my result',
  back: 'Back',
  next: 'Next',
  stepOf: 'Question {n} of {total}',
  reset: 'Start over',
  incompleteOne: 'Answer 1 more question to see your result.',
  incompleteMany: 'Answer {n} more questions to see your result.',
  progress: '{n} of {total} answered',
  pickOne: 'Pick one answer for this question.',
  resultLead: 'I\'d start with',
  messageLabel: 'Your message. Edit it before you send.',
  sendWa: 'Send on WhatsApp',
  sendMail: 'Send by email',
  mailSubject: 'Readiness check result',
  meterAria: '{label}: {n} out of 100',
  noscriptLink: 'Open WhatsApp',
  noscriptMessage: 'Hi Iqbal, I want to talk about a product for our business.',
  productLabel: 'Ready to build',
  aiLabel: 'Room for AI',
  noscript:
    'The readiness check needs JavaScript. You can send me the same information on WhatsApp instead.',
};


/** Text used by the readiness logic in the browser. `{n}` is replaced with a score. */
export const readinessText = {
  productBands: ['Needs shaping first', 'Clear enough to start small', 'Ready to build'],
  aiBands: ['Not much yet', 'In some parts of the work', 'A lot'],
  reasons: {
    launch: 'You want a new app or website. I\'d start by agreeing what goes into the first release, then build that and put it in front of real users.',
    idea: 'It\'s still an idea, so the first step is a short conversation to pin down who it\'s for and the smallest version worth building.',
    automate: 'Repetitive work like answering customers or reading documents is where an AI product pays off fastest. I\'d start with one task, measured against how it\'s done today.',
    aiFeature: 'You already have a product, so the AI feature can be built into it and tried by a small group of users first.',
    teamAi: 'Your engineers want to use AI tools. Shared rules and AI connected to your docs make the output consistent enough to review quickly.',
    mobile: 'You already have a mobile app. Depending on what\'s holding it back, that means sharing code between Android and iOS, fixing up older code, or a part-time senior lead.',
    scattered: 'The information is scattered, so part of the first step is gathering it into one place the AI can read. That alone often saves your team time.',
    little: 'There isn\'t much information to work from yet, so the first version would lean less on AI and more on collecting the right data as people use it.',
    noTeam: 'You have no engineers, so I\'d build it, hand over everything it needs to run, and stay on for maintenance if you want.',
    noLead: 'Nobody senior leads your team yet, so I\'d add some time for code reviews and mentoring to whatever we start with.',
    aiHigh: 'Your room-for-AI score is {n}/100, so it\'s worth putting an AI feature in the first version rather than later.',
    productLow: 'Your ready-to-build score is {n}/100. A short call to shape the idea comes before any building.',
    unsure: 'Several of your answers were "I don\'t know" or "not decided", so I\'d need a short call before I can confirm this suggestion.',
  },
  message: {
    intro: 'Hi Iqbal, I ran the readiness check on your site.',
    scores: 'Ready to build: {product}/100. Room for AI: {ai}/100.',
    suggested: 'Suggested start: {rec}.',
    answers: 'My answers:',
    outro: 'About our business and idea: ',
  },
};

/** Labels that live in components rather than in a content block. */
export const ui = {
  skip: 'Skip to content',
  navLabel: 'Main',
  navLabelMobile: 'Main, mobile',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  langSwitch: { label: 'ID', srLabel: 'Baca dalam bahasa Indonesia', lang: 'id' },
  proofHeading: 'Results on record',
  servicesHeading: 'What I build',
  servicesIntro: 'Two ways to build something new, two ways to improve what you already have. Open one to see what it includes, or tell me the idea in the box at the top.',
  fitLabel: 'Good fit when',
  proofLabel: 'Where I\'ve done it',
  ctaSuffix: ' on WhatsApp',
  workHeading: 'Apps I\'ve worked on',
  workIntro: 'Four work projects and two apps I built myself. Open a work project to see where it started and what I did.',
  role: 'Role',
  period: 'Period',
  stack: 'Technology',
  problem: 'Starting point',
  whatIDid: 'What I did',
  results: 'Results',
  linkFor: 'for',
  step: 'Step',
  workWith: 'What I work with',
  cv: 'Full CV (Google Docs)',
  testimonialsHeading: 'What clients said',
  faqHeading: 'Before you hire me',
  contactHeading: 'Tell me what\'s breaking, or what you want to ship.',
  harness: {
    kicker: 'How the harness works',
    label: 'How the AI harness works: team rules, project context and internal docs go into the AI tool, and out comes code that follows your standards, the same rules for every engineer, and quicker reviews.',
    inputs: [
      { tag: 'Rules', text: 'Team rules' },
      { tag: 'Context', text: 'Project context' },
      { tag: 'Docs', text: 'Internal docs' },
    ],
    hub: 'AI tool',
    hubSub: 'Claude Code or any agent',
    steps: ['read', 'write', 'check'],
    outputs: ['Code to your standards', 'Same rules for everyone', 'Quicker reviews'],
  },
  heroCard: {
    title: 'AI harness',
    live: 'on',
    steps: ['Reading team rules', 'Loading project context', 'Writing code', 'Checked against standards'],
  },
  marqueeLabel: 'Projects and stack',
  serviceOpen: 'See details',
  serviceClose: 'Close',
  includesLabel: 'What it includes',
  // Words inside the service drawings: an example conversation and labels, not a real product.
  serviceArt: {
    data: 'Your data',
    ask: 'Where is my order?',
    answer: 'Shipped this morning.',
    idea: 'Your idea',
    release: 'Released',
    aiCode: 'Code from AI',
    shared: 'One codebase',
  },
  educationLabel: 'Education',
  contactRows: { email: 'Email', location: 'Location', availability: 'Availability', elsewhere: 'Elsewhere' },
  project: {
    back: 'All projects',
    opensPage: 'project page',
    opensStore: 'on Google Play',
    others: 'Other work projects',
    ctaHeading: 'Have something similar?',
    cta: 'Tell me on WhatsApp',
    ctaText: 'Hi Iqbal, I read about {name} on your site. We have something similar: ',
    titleSuffix: 'a project by Iqbal Fauzi',
  },
  notFound: {
    title: 'Page not found, Iqbal Fauzi',
    heading: 'This page does not exist',
    text: 'The address may have a typo, or the page has moved. Start again from the home page, or open one of the projects below.',
    home: 'Go to the home page',
    projects: 'Work projects',
  },
  prompt: {
    label: 'Tell me about your idea or your app',
    examples: [
      'We want an assistant that answers our customers on WhatsApp…',
      'Our staff spend hours reading the same kind of documents…',
      'We have an idea for an app, but no engineering team yet…',
      'Our iOS app is always behind Android…',
    ],
    chips: [
      { label: 'AI product', text: 'We want to build an AI product for our business. ' },
      { label: 'New app', text: 'We have an idea for a digital product and want it built. ' },
      { label: 'AI for my team', text: 'We want our engineers to use AI with shared rules. ' },
      { label: 'Mobile app', text: 'We already have a mobile app and need help with it. ' },
    ],
    send: 'Send on WhatsApp',
    intro: 'Hi Iqbal, I found your site.',
    note: 'Opens WhatsApp with your message. Nothing is sent until you press send there.',
    or: 'Not sure yet?',
  },
  contactBody: 'WhatsApp is the fastest way to reach me, and email works too. I\'m in Bandung, {tz}.',
  emailCta: 'Email',
  mailSubject: 'Mobile project',
  mailBody: 'Hi Iqbal,\n\n',
  bookCall: 'Book a call',
  footer: 'Built with Astro, without analytics or tracking scripts.',
  backToTop: 'Back to top',
  ogAlt: 'Iqbal Fauzi: AI can write the code. I make sure it meets your team\'s standards.',
};
