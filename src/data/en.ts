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

import { siteBase, type Service, type CaseStudy, type Question } from './shared';

export const site = {
  ...siteBase,
  role: 'AI & Mobile Engineering Consultant',
  location: 'Bandung, Indonesia',
  title: 'Iqbal Fauzi, AI engineering and Android consultant in Bandung',
  description:
    'I set up AI for engineering teams at Indonesian companies, get Android and iOS apps sharing one codebase, fix up older Android apps, and lead mobile teams part-time.',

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
  headlineBefore: 'AI can write the code. I\u00a0make sure ',
  headlineMark: 'it meets your team\'s standards',
  headlineAfter: '.',
  sub: 'I built the AI harness the Bobobox tech team writes code with. I\'ve also built their Android app since 2020, so I can help with yours: Android and iOS from one codebase, older apps fixed up, and mobile teams led part-time.',
  primaryCta: { href: '#check', label: 'Run the readiness check' },
  secondaryCta: {
    label: 'Message me on WhatsApp',
    text: 'Hi Iqbal, I found your site and want to talk about our mobile app.',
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
  heading: 'Problems I\'ve fixed before',
  items: [
    {
      title: 'Your engineers use AI tools, each in their own way.',
      body: 'Some use ChatGPT, some use Claude or Copilot, and nobody shares rules. Problems in AI-written code only show up when someone reviews it.',
    },
    {
      title: 'The iOS app is always behind Android.',
      body: 'Android and iOS are built separately, so every feature gets built twice and the iOS version always ships late.',
    },
    {
      title: 'Your team avoids the oldest part of the app.',
      body: 'It has been patched for years. Every fix there breaks another feature, so people stay away from it.',
    },
    {
      title: 'Nobody senior leads the mobile team.',
      body: 'Technical decisions get postponed or made by whoever gets there first, and junior engineers copy whatever they saw last.',
    },
  ],
};

export const services: Service[] = [
  {
    id: 'ai',
    name: 'Setting up AI for your engineering team',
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
    id: 'kmp',
    name: 'Android and iOS from one codebase',
    summary:
      'The app\'s logic, like bookings, login and saved data, is written once and used by both Android and iOS. The technology is called Kotlin Multiplatform. Each platform keeps its own screens, and the Android app keeps shipping as usual while the move happens step by step.',
    includes: [
      'A written plan: which parts move first, which stay separate, and what it costs',
      'Server connections and data storage shared by both apps',
      'The iOS side set up so your iOS team can use the shared code straight away',
      'Working alongside your engineers so they can carry on after I leave',
    ],
    fit: 'You have an Android app and want an iOS one, or you have both and build every feature twice.',
    proof: 'Bobobox (Android and iOS sharing one codebase), Robithoh, Talangraga Umroh.',
    ask: 'Hi Iqbal, we want our Android and iOS apps to share one codebase.',
    cta: 'Ask about sharing code between Android and iOS',
  },
  {
    id: 'legacy',
    name: 'Fixing up an older Android app',
    summary:
      'An app that has been patched for years gets fixed part by part: old code is rewritten the way Android apps are built today, and parts that depend on each other are pulled apart. Each part ships with your normal releases, so new features keep coming while the work happens.',
    includes: [
      'Reading the code, then a written list of what to fix first and what to leave alone',
      'Separating parts of the app, so a fix in one part stops breaking another',
      'Crash monitoring and fixes',
      'Automated tests for the app\'s main flows, with training for the QA team that runs them',
    ],
    fit: 'Your app is a few years old, still earns money, and every release feels risky.',
    proof: 'Bobobox (restructured the app), Jasamedika (Java code moved to Kotlin), Quran Belajar Indonesia.',
    ask: 'Hi Iqbal, our Android app needs fixing up and I want to talk about it.',
    cta: 'Ask about fixing up your app',
  },
  {
    id: 'lead',
    name: 'A part-time senior lead for your mobile team',
    summary:
      'Someone senior for a few days a week: technical decisions, code reviews, help hiring engineers, and mentoring, using the tools your team already has.',
    includes: [
      'Technical decisions written down, so the team can refer back to them',
      'Code reviews that explain the reason behind each requested change',
      'Technical interviews for mobile hires',
      'Mentoring and written working rules for the mobile team',
    ],
    fit: 'You have mobile engineers but nobody senior enough to set direction.',
    proof: 'Mentoring and team working rules at Bobobox, automated-testing training for the QA team.',
    ask: 'Hi Iqbal, we\'re looking for a part-time mobile lead.',
    cta: 'Ask about a part-time lead',
  },
];

export const work: CaseStudy[] = [
  {
    id: 'bobobox-ai',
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
    image: {
      src: '/img/work-bobobox.webp',
      alt: 'Bobobox app screenshots from its Google Play listing: the home screen, promo codes, a Bobopod branch and a Bobocabin room.',
      width: 755,
      height: 310,
    },
  },
  {
    id: 'qbi',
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
    image: {
      src: '/img/work-qbi.webp',
      alt: 'Quran Belajar Indonesia on two phones: the home screen with prayer times, and Al-Fatihah with a translation under each verse.',
      width: 540,
      height: 460,
    },
  },
  {
    id: 'psc119',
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

export const lab = {
  heading: 'Things I build on my own time',
  intro:
    'Three apps I built myself and still maintain, and two browser demos of problems I solved at work.',
  items: [
    {
      // Newest, first release December 2026.
      name: 'CoPrompt',
      body: 'A teleprompter for recording video and rehearsing speeches. Scripts stay on the phone: no internet permission, no account, no ads. Cue notes in [brackets] show in another colour without counting toward reading time, and the text can be mirrored for beam-splitter glass.',
      links: [{ href: 'https://play.google.com/store/apps/details?id=com.iqbalwork.coprompt', label: 'Google Play' }],
    },
    {
      name: 'Robithoh',
      body: 'An offline worship companion for the TQN Suryalaya community. Built with Kotlin Multiplatform, with the 604-page Kemenag RI Mushaf, prayer times, a Qibla compass and 8 home-screen widgets, and no ads.',
      links: [
        { href: 'https://play.google.com/store/apps/details?id=com.iqbalwork.robithoh', label: 'Google Play' },
        { href: 'https://robithoh.vercel.app/', label: 'Web app' },
      ],
      image: {
        src: '/img/lab-robithoh.webp',
        alt: 'Robithoh on two phones: the prayer schedule and the home screen with the amaliyah menu.',
        width: 392,
        height: 396,
      },
    },
    {
      name: 'Talangraga Umroh',
      body: 'A shared ledger for a group Umrah savings program, replacing a hand-kept book. Built with Kotlin Multiplatform, and the data stays available without an internet connection.',
      links: [{ href: 'https://talangragaumroh.vercel.app/', label: 'Web app' }],
    },
    {
      name: 'Compose Multiplatform demos',
      body: 'Two simulations running in the browser: a smart pod controller that sends commands for the door and lights, and the verse-highlighting math from Quran Belajar Indonesia, with a slider for screen size. No real device is involved. The download is about 13 MB.',
      links: [
        { href: '/lab/compose/?demo=pod', label: 'Pod controller demo' },
        { href: '/lab/compose/?demo=verse', label: 'Verse highlighting demo' },
      ],
    },
  ],
};

/** Process steps, confirmed by the owner on 2026-12-19. */
export const process = {
  heading: 'How a project starts',
  steps: [
    {
      title: 'We talk about the app',
      body: 'On a call or over WhatsApp. You tell me what\'s breaking or what you want to ship, and I ask about the team and the app.',
    },
    {
      title: 'I read the code',
      body: 'With read access to your app\'s code, I write up what I\'d change first, what I\'d leave alone, and roughly how long each part takes.',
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
  timeline: [
    { when: '2018', where: 'Kinest', what: 'Internal HR app' },
    { when: '2019–2020', where: 'Jasamedika', what: 'Healthcare and ambulance dispatch apps' },
    { when: '2020–now', where: 'Bobobox', what: 'Android Engineer, now Senior Android Engineer', current: true },
    { when: '2021–2023', where: 'Quran Belajar Indonesia', what: 'Part-time consultant for Al Qosbah' },
    { when: '2025', where: 'Bobobox', what: 'Built the AI harness for the tech team' },
  ] as { when: string; where: string; what: string; current?: boolean }[],
  education: 'Informatics Engineering, Universitas Siliwangi, Tasikmalaya',
  // Owner chose not to publish consulting rules next to the Bobobox job (2026-12-19).
  consultingNote: '',
  /** Shown in the hero since 2026-12-22, and used as the Person image in JSON-LD. */
  photo: {
    src: '/img/iqbal-fauzi.webp',
    alt: 'Iqbal Fauzi at a desk, with a laptop and a monitor in the background.',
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
 * Weights: `kmp` adds to the code-sharing score, `ai` to the AI-use score.
 * Each score is normalised to 0-100 against its maximum possible total.
 * Questions describe what a non-engineer can see (age of the app, what happens on a
 * small change) instead of the code itself. Option id `unsure` counts towards the
 * "I need to see the code first" note in the result.
 */
export const questions: Question[] = [
  {
    id: 'platforms',
    text: 'Where is your app available today?',
    options: [
      { id: 'android-only', label: 'Android only, iOS is planned', kmp: 3, ai: 0 },
      { id: 'two-native', label: 'Android and iOS, built separately', kmp: 4, ai: 0 },
      { id: 'cross', label: 'Android and iOS from one codebase, like Flutter or React Native', kmp: 1, ai: 0 },
      { id: 'unsure', label: 'Android and iOS, but I don\'t know how they\'re built', kmp: 2, ai: 0 },
      { id: 'none', label: 'No app yet', kmp: 1, ai: 0 },
    ],
  },
  {
    id: 'age',
    text: 'How long has the Android app been running?',
    options: [
      { id: 'new', label: 'Less than 2 years', kmp: 4, ai: 0 },
      { id: 'mid', label: '2 to 5 years', kmp: 3, ai: 0 },
      { id: 'old', label: 'More than 5 years', kmp: 1, ai: 0, tag: 'legacy' },
      { id: 'unsure', label: 'I don\'t know', kmp: 2, ai: 0 },
    ],
  },
  {
    id: 'change',
    text: 'When the team adds a small feature, what usually happens?',
    options: [
      { id: 'smooth', label: 'It ships as planned', kmp: 4, ai: 0 },
      { id: 'slow', label: 'It often runs late, but nothing else breaks', kmp: 2, ai: 0 },
      { id: 'breaks', label: 'Something else in the app often breaks', kmp: 0, ai: 0, tag: 'legacy' },
      { id: 'unsure', label: 'I don\'t know', kmp: 1, ai: 0 },
    ],
  },
  {
    id: 'team',
    text: 'Who works on the app?',
    options: [
      { id: 'solo', label: 'One or two engineers', kmp: 2, ai: 0, tag: 'nolead' },
      { id: 'small', label: 'A small team with nobody senior leading it', kmp: 2, ai: 0, tag: 'nolead' },
      { id: 'led', label: 'A team with someone senior leading it', kmp: 3, ai: 1 },
      { id: 'vendor', label: 'An outside agency or vendor', kmp: 1, ai: 0 },
    ],
  },
  {
    id: 'ai',
    text: 'Do your engineers use AI tools (like ChatGPT, Claude or Copilot) to write code?',
    options: [
      { id: 'none', label: 'No', kmp: 0, ai: 0 },
      { id: 'adhoc', label: 'Yes, each in their own way', kmp: 0, ai: 1 },
      { id: 'shared', label: 'Yes, with the same rules for everyone', kmp: 0, ai: 4 },
      { id: 'unsure', label: 'I don\'t know', kmp: 0, ai: 0 },
    ],
  },
  {
    id: 'pain',
    text: 'What would you fix first?',
    options: [
      { id: 'ios', label: 'Getting an iOS app without building every feature twice', kmp: 3, ai: 0, tag: 'kmp' },
      { id: 'stability', label: 'The app crashes or shows errors too often', kmp: 1, ai: 0, tag: 'legacy' },
      { id: 'speed', label: 'New features take too long', kmp: 1, ai: 1, tag: 'ai' },
      { id: 'lead', label: 'Nobody senior to make technical decisions', kmp: 1, ai: 0, tag: 'nolead' },
    ],
  },
];

export const checkCopy = {
  heading: 'Readiness check',
  intro:
    'Six short questions about your app and team, with no technical terms. If you\'re not sure, pick "I don\'t know". You get two scores, the service I\'d suggest, and a message you can send me with your answers already in it.',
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
  noscriptMessage: 'Hi Iqbal, I want to talk about our mobile app.',
  kmpLabel: 'Ready to share code',
  aiLabel: 'AI use in your team',
  noscript:
    'The readiness check needs JavaScript. You can send me the same information on WhatsApp instead.',
};


/** Text used by the readiness logic in the browser. `{n}` is replaced with a score. */
export const readinessText = {
  kmpBands: ['Needs fixing up first', 'Possible after some cleanup', 'Ready now'],
  aiBands: ['Each person on their own', 'Partly the same across the team', 'The same across the whole team'],
  reasons: {
    cross: 'Your app already uses one codebase for Android and iOS (Flutter or React Native), so the decision to switch is bigger than this check can make. It\'s safer to decide after a few weeks of me working as your lead.',
    none: 'Without an app yet, the first need is someone senior to make the early technical decisions, not a move of existing code.',
    iosLegacy: 'You want an iOS app, but the Android code needs tidying before it can be shared. That cleanup comes first, and the Android app benefits from it straight away.',
    iosReady: 'Your Android app is tidy enough to start sharing code with iOS, one part at a time.',
    stability: 'Crashes and recurring bugs usually come from parts of the app that are tangled together. I\'d start by separating them, adding crash reports and writing automated tests.',
    speedAi: 'Your engineers use AI tools without shared rules. Shared rules, and AI tools connected to your docs, make the output consistent enough to review quickly.',
    speedCode: 'Your team already uses AI tools with some structure, so the slowdown is more likely in the app\'s code itself.',
    lead: 'You told me the gap is someone senior to make decisions. A part-time lead covers technical decisions, code reviews and mentoring without a full-time hire.',
    noLead: 'Nobody senior leads your team yet, so I\'d add some time for code reviews and mentoring to whatever we start with.',
    kmpHigh: 'Your code-sharing score is {n}/100, so getting Android and iOS to share code is worth a conversation afterwards.',
    aiLow: 'Your AI-use score is {n}/100. Setting up shared AI rules for the team is a small, separate piece of work when you\'re ready.',
    unsure: 'Several of your answers were "I don\'t know", so I\'d need to look at the code before I can confirm this suggestion.',
  },
  message: {
    intro: 'Hi Iqbal, I ran the readiness check on your site.',
    scores: 'Ready to share code: {kmp}/100. AI use in the team: {ai}/100.',
    suggested: 'Suggested start: {rec}.',
    answers: 'My answers:',
    outro: 'About our app and team: ',
  },
};

/** Labels that live in components rather than in a content block. */
export const ui = {
  skip: 'Skip to content',
  navLabel: 'Main',
  navLabelMobile: 'Main, mobile',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  langSwitch: { href: '/', label: 'ID', srLabel: 'Baca dalam bahasa Indonesia', lang: 'id' },
  proofHeading: 'Results on record',
  servicesHeading: 'Four kinds of work',
  servicesIntro: 'Each one I\'ve done on apps real people use. Pick one, or run the readiness check below and I\'ll suggest where to start.',
  fitLabel: 'Good fit when',
  proofLabel: 'Where I\'ve done it',
  ctaSuffix: ' on WhatsApp',
  workHeading: 'Apps I\'ve worked on',
  workIntro: 'The AI harness behind the Bobobox tech team, a capsule hotel app whose doors open from the app, a Quran app whose verse highlighting has to line up with scanned pages, and an ambulance dispatch app I built from scratch.',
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
  readMore: 'Read the full explanation',
  educationLabel: 'Education',
  contactRows: { email: 'Email', location: 'Location', availability: 'Availability', elsewhere: 'Elsewhere' },
  workDetail: 'See the starting point and what I did',
  prompt: {
    label: 'Tell me about your app',
    examples: [
      'Our iOS app is always behind Android…',
      'Our engineers use AI, but every result looks different…',
      'Every fix in our old app breaks another feature…',
      'We need someone senior to review our mobile code…',
    ],
    chips: [
      { label: 'AI for my team', text: 'We want our engineers to use AI with shared rules. ' },
      { label: 'Android + iOS', text: 'We have an Android app and want iOS too. ' },
      { label: 'Older app', text: 'Our Android app is old and every fix breaks something. ' },
      { label: 'Part-time lead', text: 'We need someone senior to lead our mobile team part-time. ' },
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
