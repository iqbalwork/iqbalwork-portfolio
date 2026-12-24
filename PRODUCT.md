# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 + Tailwind CSS v4 + @astrojs/sitemap, static output, deployed to Cloudflare Workers as static files. Fonts self-hosted through Fontsource. No client-side framework runtime; small inline scripts only where a feature needs them (readiness check, mobile menu, scroll reveal).

## Users

Founders and business owners (primary, owner decision 2026-12-22), plus the engineering leads and CTOs they bring in to check, at Indonesian companies and scale-ups that already run an Android app (often several years old) and now need one of: an iOS version without a second native team, a cleanup of a legacy codebase, a team that uses AI coding tools with guardrails, or a senior mobile lead for a few days a week. They read the site to decide whether Iqbal is worth a call. Copy is bilingual since 2026-12-22 (owner decision): English is the default at `/`, Indonesian at `/id/` (owner decision 2026-12-24; before that Indonesian was the default). Both live in `src/data/id.ts` and `src/data/en.ts` and must carry the same facts and numbers. Copy is written for non-engineers: describe what the reader sees or gets, name a technology once in brackets; stack lists in case studies and About stay technical as proof for technical readers.

## Product Purpose

Portfolio and lead source for Iqbal Fauzi's freelance/consulting work as a "Mobile & AI Engineering Consultant". Success: a qualified visitor finishes the readiness check or opens WhatsApp/email with a concrete problem.

## Positioning

A working senior Android/KMP engineer (Bobobox, since 2020) who has done the migrations himself: MVP to multi-module MVVM, Android + iOS unified with KMP, a cross-platform Remote Config, an AI harness standard written with a CTO. Not an agency and not a generalist.

## Capabilities and Constraints

- Services, in page order since 2026-12-22 (owner: AI is what sells now): AI-assisted engineering enablement (AI harness, MCP, contract-first workflow), KMP migration, legacy Android modernization, fractional mobile lead. Bobobox AI harness facts (owner, 2026-12-22): built by Iqbal in 2025, standard written with the CTO, team uses Claude Code, rules written to be portable across agents (only Claude Code in daily use), team barely used AI before. General detail only, no internal numbers or rule contents (NDA).
- Readiness check: 6 questions, client-side only, produces a KMP-fit score and an AI-maturity score, recommends a service, builds a prefilled WhatsApp/mailto message. Nothing stored.
- No prices on the site (owner decision, 2026-12-19). Services lead to a call or the readiness check.
- Contact: WhatsApp (primary for Indonesian clients), email.
- Availability (2026-12-19): one new project from January 2027. Signs NDAs before seeing code. Consulting rules next to the Bobobox job are not published, by choice. No CV link for now.
- Undecided: booking URL, custom domain, analytics.

## Brand Commitments

Name: Iqbal Fauzi. Location Bandung, GMT+7. Design tokens named paper / ink / forest / lime / night. Fonts: Bricolage Grotesque, Inter, JetBrains Mono (owner-specified).

## Evidence on Hand

Source: old site data, `~/Projects/iqbalwork/iqbalwork.github.io/composeApp/src/commonMain/kotlin/com/uziro/portfolio/data/repository/LocalData.kt`.

Owner approved for publication (2026-12-19):
- Quran Belajar Indonesia (consulting, Oct 2021 to Nov 2023; owner confirmed permission to name the client and PT Al Qosbah, 2026-12-19): bugs down 99% within 3 months, 200K MAU within a year, spatial verse highlighting, WorkManager/AlarmManager prayer scheduling.
- Bobobox (Mar 2020 to present; Senior Android Engineer since 2025, owner 2026-12-24): MVP to multi-module MVVM, 60K MAU, 8.5/10 NPS, 99.9% crash-free (Crashlytics), Google Maps display cost cut 50%, MQTT smart-pod control (doors, lights), KMP unification Android + iOS, Remote Config across Android/iOS/Web, Maestro training for QA, AI harness standard with the CTO.
- Robithoh (own KMP app, Play Store + web), Talangraga Umroh (KMP, GitHub), PSC 119 / Buku Dokter (Jasamedika, Mapbox ambulance routing), Java to Kotlin migration.

App screenshots (2026-12-24): Bobobox and Quran Belajar Indonesia from the owner's phone; Robithoh and CoPrompt from those apps' own screenshot sets.

Absent, must not be fabricated: testimonials, client logos, prices, PSC 119 screenshots.

## Product Principles

1. Every claim maps to a project he actually did, with the source above.
2. Write for a technical buyer: name the mechanism (multi-module, MQTT, WorkManager), not adjectives.
3. Lead to one concrete next step: the readiness check or a WhatsApp message with context.
4. Light page: real text, indexable, fast on a mid-range Android phone on Indonesian mobile data.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard use of the readiness check, content visible without JS, reduced-motion respected.
