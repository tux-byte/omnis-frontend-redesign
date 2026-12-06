# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** young Brazilian and Latin American people who like philosophy, debate, critical thinking and games. They arrive from TikTok, Instagram, X or a friend's invite, usually on a phone, often at night. Their job: understand what OMNIS is in seconds, see that something is happening live, and join the Discord.
- **Evaluators of this demo:** the OMNIS leaders. They must recognize their brand instantly and see a site worth adopting (confirmed by the user, 2026-12-06).
- **Returning members:** check the debate schedule, the live stage, esports modalities, shorts and calls.

## Product Purpose

OMNIS is a digital culture brand built around a Discord community (`discord.gg/filosofia`): weekly live debates, philosophy, esports, competition, content creators and lifestyle. The site is the public front door. Success = a visitor joins the Discord, or a member finds the next debate / modality without effort.

## Positioning

Philosophy that talks to people who play. A Discord-born agora where two positions take the stage every week and the audience questions and votes. Its own symbol carries the idea: Φ (philosophia) read as the O of OMNIS, with Minerva's owl hidden inside.

## Operating Context

- Debates happen live on a Discord stage, weekly (Sunday 20:00 BRT; Saturday also appears on the real schedule). All times are Brasília time.
- Real site (Next.js + Supabase + LiveKit) has: home, comunidade, debates (calendar, BRT clock, filters, search, detail dialog), esports hub (Xadrez live, Valorant sign-ups, CS and Brawl Stars in maintenance), xadrez club, valorant line-up, curtos (vertical short-video feed), calls (voice rooms), public profiles, account dialog (email/@ + password, Discord OAuth), legal pages, 404.
- Ticker phrases are part of the community voice: "VEM PRA OMNIS", "CHANGE MY MIND", "NÃO LARPA", "MENTE ABERTA", "XADREZ DE MADRUGADA".

## Capabilities and Constraints

- This repository is a frontend-only demo. No real auth, no Supabase/LiveKit production calls, no official domain. Data comes through adapters (`src/data`) as `snapshot` (public data with capture date) or `mock` (labelled in the UI).
- Every existing function must keep an equivalent interface.
- Stack already in place: Vite, React 19, TypeScript, React Router (data mode), Tailwind v4, GSAP (ScrollTrigger, SplitText), Lenis, three.js. Deploy: Cloudflare Pages.

## Brand Commitments

Binding (confirmed by the user, 2026-12-06): the Φ symbol, the OMNIS wordmark, the violet→cyan gradient (`#da4bfc → … → #00e0f7`) and Minerva's owl. Fonts, backgrounds, layout and everything else may change. The animated logo (`omnis-logo-v2.webp`) and the orb / valorant videos are original brand material to be used expressively.

## Evidence on Hand

- Assets in `public/assets/original/` (catalogued in `docs/ASSETS.md`): animated logo WebP, Φ/owl SVG derivatives, `omni.mp4` orb, `valorant_background_omnis.mp4`, game images (xadrez, valorant, counter-strike, brawl-stars, chess banners), two creator portraits.
- Real copy from omnis.gg: tagline "think. play. debate.", "digital culture brand", origin text, fronts list.
- Member count (2.945 on capture date) is a snapshot, never a fixed claim.
- Absent and never to be fabricated: testimonials, real member names or avatars, real debate outcomes beyond the snapshot, sponsor or partner claims, statistics.

## Product Principles

1. The Discord is the centre; every page leads there.
2. Show the agora working (who debates, when, what is live) instead of describing it.
3. The brand is the material: Φ, owl and gradient are the stage, not decoration.
4. Honest data: anything illustrative carries its label.
5. Phone first: most visitors arrive on mobile at night.

## Accessibility & Inclusion

WCAG 2.2 AA, `prefers-reduced-motion`, keyboard and screen reader support, iOS Safari and Android Chrome, Portuguese (pt-BR) content.
