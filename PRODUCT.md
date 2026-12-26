# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 + Tailwind CSS v4 + @astrojs/sitemap, static output, deployed to Cloudflare Workers as static files. Fonts self-hosted through Fontsource. No client-side framework runtime; small inline scripts only where a feature needs them (mobile menu, scroll reveal, language picker).

## Users

CTOs and engineering leads (primary, owner direction 2026-12-25), plus recruiters. They read the site to judge Iqbal as an engineer: what he built, how he works, where he has spoken. Copy is bilingual since 2026-12-22 (owner decision): English is the default at `/`, Indonesian at `/id/` (owner decision 2026-12-24). Both live in `src/data/id.ts` and `src/data/en.ts` and must carry the same facts and numbers. Technical terms are fine; still say what a thing does before naming the technology.

## Product Purpose

Personal portfolio of Iqbal Fauzi as a Senior Android Engineer. It presents a person and his work, not services or classes (owner decision 2026-12-25). Offers to work together live in one section only, "Work with me". Success: a technical reader understands what he has done and can reach him.

## Positioning

A working senior Android/KMP engineer (Bobobox, since 2020) who has done the migrations himself: MVP to multi-module MVVM, Android and iOS logic moving into shared KMP code, a cross-platform Remote Config, an AI harness standard written with a CTO. Kotlin Multiplatform, one codebase for Android and iOS, is the point to remember. "AI Consultant" was considered and left out (owner, 2026-12-25) until there is AI work outside Bobobox.

## Capabilities and Constraints

- Services, in page order since 2026-12-22 (owner: AI is what sells now): AI-assisted engineering enablement (AI harness, MCP, contract-first workflow), KMP migration, legacy Android modernization, fractional mobile lead. Bobobox AI harness facts (owner, 2026-12-22): built by Iqbal in 2025, standard written with the CTO, team uses Claude Code, rules written to be portable across agents (only Claude Code in daily use), team barely used AI before. General detail only, no internal numbers or rule contents (NDA).
- Readiness check: 6 questions, client-side only, produces a KMP-fit score and an AI-maturity score, recommends a service, builds a prefilled WhatsApp/mailto message. Nothing stored.
- No prices on the site (owner decision, 2026-12-19). Services lead to a call or the readiness check.
- Contact: WhatsApp (primary for Indonesian clients), email.
- Availability is not stated on the site (owner, 2026-12-25). Signs NDAs before seeing code. Consulting rules next to the Bobobox job are not published, by choice. No CV link for now.
- Undecided: analytics.

## Brand Commitments

Name: Iqbal Fauzi. Location Bandung, GMT+7. Design tokens named ground / panel / ink / pink / peach. Fonts: Bricolage Grotesque, Inter, JetBrains Mono (owner-specified).

## Evidence on Hand

Source: old site data, `~/Projects/iqbalwork/iqbalwork.github.io/composeApp/src/commonMain/kotlin/com/uziro/portfolio/data/repository/LocalData.kt`.

Owner approved for publication (2026-12-19):
- Quran Belajar Indonesia (consulting, Oct 2021 to Nov 2023; owner confirmed permission to name the client and PT Al Qosbah, 2026-12-19): bugs down 99% within 3 months, 200K MAU within a year, spatial verse highlighting, WorkManager/AlarmManager prayer scheduling.
- Bobobox (Mar 2020 to present; Senior Android Engineer since 2025, owner 2026-12-24): MVP to multi-module MVVM, 60K MAU, 8.5/10 NPS, 99.9% crash-free (Crashlytics), Google Maps display cost cut 50%, MQTT smart-pod control (doors, lights), KMP shared logic for Android + iOS (status below), Remote Config across Android/iOS/Web, Maestro training for QA, AI harness standard with the CTO.
- Robithoh (own KMP app, Play Store + web), Talangraga Umroh (KMP, GitHub), PSC 119 / Buku Dokter (Jasamedika, Mapbox ambulance routing), Java to Kotlin migration.

Owner answers of 2026-12-25:
- AI harness impact: work is faster and more practical, and quality is better than with manual coding. No measured figure; do not invent one.
- Speaking: seminar "Mobile Programming in Digitalization Era", Universitas Bakti Tunas Husada Tasikmalaya, 1 August 2024 (certificate names him as speaker); "Quran Digital" at Kajian Keislaman, Masjid At-Taqwa KPAD, October 2022. Photos from the owner, location data stripped.
- Social media (owner decision 2026-12-25): one section on this site, not a separate link page. Accounts are @uziro.id on Instagram, TikTok and Threads. Video links and captions were checked on Instagram on 2026-12-25; covers are the owner's own files from the Ngonten project. YouTube joins once it has about three videos on the same topics.
- Bobobox on Kotlin Multiplatform (owner, 2026-12-26; replaces the note of 2026-12-25): the shared Kotlin module already runs in the released Android app. It shares logic, network and data; screens are native on each platform. The new iOS app is in progress. The site says "share the same logic", never "one codebase", for Bobobox, and does not credit KMP for the 60K users or 99.9% crash-free figures.
- Other companies on KMP (owner, 2026-12-26): one sentence in the Shared code section, as context for the technology. Text with a source link, no logos, and nothing that suggests they are clients. Duolingo: its own KotlinConf 2025 talk (Video Call, Math, Adventures on Android, iOS and web). McDonald's: Q42, an agency that works on the app, 12 January 2026 (shared logic, native UI); McDonald's own blog post could not be opened. Netflix is left out: it uses KMP in internal studio apps, and the only dated source found is from 2020.
- Online talks, checked on the owner's LinkedIn on 2026-12-25 (each has a post written after the event): "From Zero to Your First Kotlin Multiplatform App", Uziro KMP Community, 21 August 2026; "From Native to KMP", Mobile Dev Generalist, 11 July 2026; "Introduction to Kotlin Multiplatform", own webinar, 27 December 2025; "Ramadhan Camp", mini bootcamp building a Quran app, Ramadan 2026.
- Online talks added at the owner's request (2026-12-25), seen on LinkedIn only as announcements: "Kotlin Multiplatform Basic", Uziro KMP Community, 12 September 2026; "Getting Fun with Jetpack Compose + Gemini", SIGMATECH Webinar Vol. 37, 19 July 2024.
- The owner started the Uziro KMP Community (Discord and WhatsApp): about 160 members, his own post of August 2026.
- Shared code, counted from the committed Kotlin and Swift lines on 2026-12-25, without tests and Robithoh's Quran text files: Talangraga Umroh 96% (16,063 of 16,720), Robithoh 87% (58,899 of 67,823, all targets). Bobobox: no figure on the site, by choice (owner, 2026-12-26), because it shares logic only.

App screenshots (2026-12-24): Bobobox and Quran Belajar Indonesia from the owner's phone; Robithoh and CoPrompt from those apps' own screenshot sets.

Absent, must not be fabricated: testimonials, client logos, prices, PSC 119 screenshots.

## Product Principles

1. Every claim maps to a project he actually did, with the source above. The one exception is the sentence about other companies on KMP.
2. Write for a technical buyer: name the mechanism (multi-module, MQTT, WorkManager), not adjectives.
3. Show first, offer last: no calls to action outside "Work with me".
4. Light page: real text, indexable, fast on a mid-range Android phone on Indonesian mobile data.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard use, content visible without JS, reduced-motion respected.
