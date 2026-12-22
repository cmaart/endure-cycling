# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static marketing site for **ENDURE**, an indoor cycling app available on iOS, Android and Windows, plus a web app at https://app.endure-cycling.com/ (`config.webApp.url`; everything except recording rides, sells nothing, not a store platform, so it stays out of `config.platforms`) (two subscriptions, ENDURE Core and ENDURE Premium, after a 14-day free trial of everything, no payment details needed). Windows is live in the Microsoft Store since 2026-10-15 (`https://apps.microsoft.com/detail/9P3LBDT9B17W`); the hero shows the official Microsoft Store badge, but the Windows app sells nothing, so pricing copy keeps pointing at the App Store / Google Play; macOS is not planned and the site must not mention it. Live at https://www.endure-cycling.com. Built with Astro 5 + Tailwind CSS v4, deployed to GitHub Pages via `.github/workflows/deploy.yml` on push to `master`.

**Copy rule: never present ENDURE as a one-person project.** No "built by one person", "solo developer", "he develops everything himself", "no team" anywhere on the site. It undermines trust in a paid subscription. Naming the founder on `/about` and `/press` is fine; the framing is "developed in Austria", company voice ("we", "ENDURE"). Build trust with product facts instead: store ratings, real quotes, trainer compatibility, update cadence.

**Copy rule: every text goes through the `humanizer` skill.** Run it on all new or changed copy (pages, articles, UI strings, SEO titles and descriptions, both languages) before showing it to the user, without being asked. Invoke the skill itself; writing in its style is not enough.

**Positioning (since 2026-10-18, training planning since 2026-10-28): the AI coach is the lead feature and the product direction.** The coach plans each day from the rider's rides and a morning check-in (one workout, two alternatives, the reason), is changeable in chat, builds workouts from text and reviews every ride. On request ("Plan with coach") it also drafts the coming weeks in the calendar, aimed at a goal event if the rider has one; the rider applies each draft, and the plan does not adjust by itself (each morning the coach may propose one change to today's session). The site must not describe fixed multi-month plans and must not say ENDURE has "no automated training" either. Training planning is in early access (switched on per rider via the in-app roadmap), which `/features/training-planning/` states in its FAQ. Since 2026-10-28 the homepage leads with it: hero headline "Stop guessing. / Train with a personalized plan." (DE "Schluss mit Raten. / Trainiere nach deinem persönlichen Plan."), the AI coach section (`CoachSection.astro`, since 2026-10-29) is the first section after the hero. Since 2026-11-10 the hero is photo-editorial (full-bleed ride photo `src/assets/hero/ride-field.jpg`, a 4K still from the drone shot `VN20260829_131843.mp4`, nav floating over it via Layout `navOverlay`, the AI coaching screen on a phone at the right; the former phone carousel and background video are gone; below `lg` the store badges must stay on a phone's first screen, so they come straight after the photo and before the subline, and touch devices hide the Microsoft Store badge) and the coach section has four pinned steps: Week planner, Plan with coach (changed in chat), every session explained (daily guidance), ride it in the app (with the coach's ride review). Each step shows a phone screenshot from the app repo's `distribution/screenshots` in `public/assets/coach/<lang>/`, with a card popping out of it. A full-bleed ride film (`VideoBand.astro`, `public/videos/ride-loop*`) sits between Proof and Trial on trial: the team decides after seeing it live whether it stays. Never name the planning horizon as a number ("two weeks", "one to two weeks"): it is a product setting that will change, so copy says "the coming weeks". FTP and VO2max without a test moved to the subline; the OG image and the press key visuals still carry the old "no FTP test" claim; the home `seo.title` / `seo.description` lead with the AI coach since 2026-11-04. Virtual worlds and racing are explicitly not planned. The canonical copy is `/features/ai-coach/` and `/features/training-planning/` (`src/i18n/features.ts`, keys `ai-coach`, `training-planning`; the latter renders through `TrainingPlanningPage.astro` with screenshots from `src/webAppImages.ts`). Site vocabulary (Week planner, load forecast, Plan with coach, daily guidance) is defined in `CONTEXT.md`; the home FAQ, the comparison table, `/about` ("Where ENDURE is heading"), the vs pages ("Daily coaching" row), the `SoftwareApplication` schema and `public/llms.txt` all carry the same framing. Keep them consistent when the coach changes.

## Commands

- `npm run dev` — local dev server (Astro)
- `npm run build` — static build to `dist/`
- `npm run preview` — preview the built site

There is no test suite, no linter, and no formatter configured. TypeScript uses `astro/tsconfigs/strict`.

## Architecture

### i18n is centralized, not file-routed for content

Astro's i18n config (`astro.config.mjs`) defines `en` (default, no prefix) and `de` (`/de` prefix), but **all translatable strings live in a single object** at `src/i18n/translations.ts` keyed by section (e.g. `hero`, `features`, `faq`). Components call `getTranslations(lang)` and read keys from the returned tree.

The `lang` flows top-down: `Layout.astro` resolves it from `Astro.props.lang ?? Astro.currentLocale ?? 'en'`. `src/pages/index.astro` is English; `src/pages/de/index.astro` is the same component tree wrapped in `<Layout lang="de">`. **When adding a new section/component, add the matching keys to both `en` and `de` in `translations.ts`** — there is no fallback per-key, only a whole-language fallback to `en`.

Long-form SEO content lives in sibling files with the same en/de convention: `src/i18n/vs.ts` (competitor comparison pages rendered by `components/VsPage.astro` → `/vs/zwift/`, `/vs/trainerroad/`, `/vs/rouvy/`, `/vs/mywhoosh/`, `/vs/wahoo-systm/`, `/vs/trainingpeaks-virtual/`, and since 2026-12-07 the AI-coaching competitors `/vs/join/`, `/vs/enduco/`, `/vs/trainingpeaks/`, `/vs/ai-endurance/`; `vsKeys` lists them in footer order; the hub `/vs/` (`VsIndexPage.astro`, content in `src/i18n/vsOverview.ts`) puts all of them into two tables, so a fact changed on a single page changes there too), `src/i18n/features.ts` (`/features/*`) and `src/i18n/guides.ts` (training guides rendered by `components/GuidePage.astro` → `/guides/*`, listed on `/blog/`; a guide can carry an `events` table, used by `/guides/cycling-marathon-training/`, the one page for all cycling marathons: add events as rows there, never as a page per event. The rows are examples with facts that hold from year to year (time of year, route, climbs): no dates, no year and no registration status, so the page needs no upkeep). The sitemap is generated at build time by `@astrojs/sitemap`, so a new page under `src/pages/` needs no separate sitemap entry.

A feature or guide entry that sets `hero` (an `ArticleImage` from `src/i18n/article.ts`) renders with the picture hero and the sticky download rail (`ArticleHero.astro`, `ArticleAside.astro`): store badges on the first screen, section list and badges beside the text on desktop. Entries without `hero` keep the single text column. Sections render through `ArticleSection.astro`; `ordered: true` numbers the bullets, and guide sections can carry an `image` or a `video` of the app. Live on `/features/zwift-click/` and `/guides/lactate-threshold-training/` since 2026-11-13; their app crops live in `public/assets/lactate/`. Since 2026-12-07 every guide, the feature pages except `/features/climbing-efficiency/` (no usable picture yet) and every `/vs/*` page use this layout; a portrait `hero` (a phone screenshot from `public/assets/app/<lang>/` or `coach/<lang>/`) renders in the phone frame. `VsPage.astro` picks its hero itself: the coach Today screen for the AI-coaching apps, the ride screen for the indoor apps, and its comparison table stacks per row below `sm`. A guide's `events` render through `EventCalendar.astro` (rows, no table), and a section's `climbs` through `ClimbCards.astro`.

Every vs, feature and guide entry carries `datePublished` / `dateModified`. They feed a dated `WebPage` / `Article` JSON-LD block, the visible "Updated" line on vs pages and the sitemap `<lastmod>` (see `astro.config.mjs`). Bump `dateModified` whenever the copy changes; a new comparison page needs a route file under both `src/pages/vs/` and `src/pages/de/vs/`, its key in `vsKeys`, a footer label in `translations.ts` and a line in `public/llms.txt`.

### Blog (/blog/*)

One blog for training knowledge and app news (since 2026-12-15). `/blog/` lists the blog articles together with all guides and feature pages, filterable by the categories `training` ("Training") and `product` ("New in ENDURE" / "Neu in ENDURE", also reachable as `/blog/#training` and `/blog/#product`). Guides and feature pages keep their own URLs (`docs/adr/0003-one-blog-guides-keep-their-urls.md`); the former hub `/guides/` redirects to `/blog/`.

- **Read `docs/blog.md` before writing an article.** It holds the rules for facts, structure, screenshots and approval. Topics are in `docs/blog-topics.md`. The app repo has a `/blog-post` skill that follows the same file.
- An article is one file `src/i18n/blog/<slug>.ts` (`BlogEntry`, en + de) plus one line in `registry` in `src/i18n/blog/index.ts` and one line in `public/llms.txt`. Routes (`[slug].astro`), overview, homepage teaser, RSS (`/blog/rss.xml`, `/de/blog/rss.xml`), sitemap and `llms-full.txt` read the registry.
- `src/utils/blogList.ts` builds the shared list; its `cards` map sets the card picture and focus for guides and feature pages. `BlogPage.astro` renders an article, `BlogInApp.astro` its one "how to do this in ENDURE" box, `BlogCard.astro` a card.
- The homepage shows the whole blog list as one row to swipe through before the FAQ (`BlogTeaser.astro`, native scroll snap, arrows from 768px).
- `/blog/feed.json` and `/de/blog/feed.json` (`src/utils/blogAppFeed.ts`) are the JSON feed for the app's dashboard: `{ version: 1, articles }`, the same list as the blog overview (`getBlogList`: posts, guides, feature pages), newest first. The app depends on the shape, so fields are only added, never renamed or removed. The feed is not in `llms.txt` or the sitemap.
- The app opens articles with `?from=app`. An inline script in `Layout.astro` remembers it in `sessionStorage` (`endure.fromApp`) and sets class `from-app` on `<html>`, which hides every `[data-download]` element (`global.css`). Mark each new block that asks the reader to get or try the app with `data-download`, on pages a blog reader reaches (not on the homepage, `/press`, `/invite`). Canonical URLs are built from the path and stay free of the query.
- Author is the organization ENDURE, never a person.

### Calculators (/calculators/*)

Seven free calculators (since 2026-12-01) bring search traffic: `cycling-power`, `climb-time`, `gear-ratio`, `power-zones`, `watts-per-kg`, `heart-rate-zones`, `vo2max`, plus the hub `/calculators/`. Decisions are in `docs/calculators-spec.md`; every formula, coefficient and default is sourced in `docs/research/calculators-*.md` and `docs/research/climbs.md`. Do not change a number without a source there.

- Pure logic lives in `src/calculators/*.ts` (no DOM). `physics.ts` is the Martin et al. (1998) power model shared by the power and climb calculators and by the tables computed at build time, so page copy and widget always agree. Numbers quoted in copy were computed with these modules; recompute them when the model or data changes.
- Copy lives in `src/i18n/calculators/<slug>.ts` (en + de, `CalculatorEntry`), shared strings in `common.ts`, `calculatorPages` / `calculatorKeys` in `index.ts` (feeds the footer column, the hub, guide links, the sitemap lastmod and `llms-full.txt`).
- Each page is `src/components/calculators/<Name>CalculatorPage.astro` inside `CalculatorShell.astro` (header with units toggle, article, FAQ, sources, download rail, other calculators, `WebApplication` + `FAQPage` JSON-LD). Widgets use the `c-` classes in `src/styles/calculators.css` and the helpers in `src/scripts/calculator-common.ts` (unit preference and a rider profile in `localStorage` key `endure-calc`, share links as query parameters, sticky result bar on phones). Nothing is sent to a server.
- Climb data: `src/data/climbs.json`, curated from `docs/research/climbs.json` (per-km gradients mostly derived from cyclingcols.com profiles, credited on the page). Silvretta (closed until about 2029) and Puy de Dôme (cyclists only on event days) are left out on purpose.
- The German power-calculator FAQ is the only place that names kreuzotter.de. Never copy its code or constants.

### llms.txt and the German redirect

`public/llms.txt` is a hand-maintained index for AI crawlers and lists every public page; add new pages there too. `/llms-full.txt` is generated at build time by `src/pages/llms-full.txt.ts` from the English home FAQ, `features.ts`, `vs.ts`, `guides.ts` and `blog/`, so it needs no hand edits; a new content file (not a new entry) has to be added there. The former `/changelog/` page was removed on 2026-10-28 (`redirects` in `astro.config.mjs` send it to the homepage).

`src/pages/index.astro` contains an inline script that auto-redirects German browsers to `/de` (gated by a `preferredLang` localStorage key set by `LanguageSwitcher`).

### Per-platform availability

`src/config.ts` exports `config.platforms` — an object keyed by `ios`, `android`, `windows`, `macos`, each with `{ available: boolean, url: string | null }`. `Hero.astro` and the shared `StoreBadges.astro` (used by the footer CTA, feature/guide/trainer/vs pages and `/press`) read these flags to render the official store badges; all three of `ios`, `android` and `windows` are available. The `macos` entry exists in the config but is not rendered anywhere (not planned). The former "Available now" roadmap section was removed on 2026-10-17 once every platform had shipped. The Microsoft Store badges (`public/assets/badges/microsoft-store-badge{,-de}.svg`) are Microsoft's official dark badges from `get.microsoft.com/images/`. For a new platform add its badge to `StoreBadges.astro` and `Hero.astro` plus `hero.*BadgeAlt` translation keys — do not hardcode availability state in components. The `PlatformKey` type is exported for typed iteration.

### Store links carry install attribution

`src/scripts/store-attribution.ts` (loaded once from `Layout.astro`) rewrites every App Store / Google Play link at runtime: it captures `utm_*` from the landing URL into `sessionStorage` (first touch per session) and appends `referrer=utm_…` for Play and `pt=…&ct=…` for Apple, so installs show up per campaign in Play Console (Acquisition → UTM) and App Store Connect (App Analytics → Campaigns). Visits without UTM are tagged `endure-cycling.com / website / organic / <path>`. The same script fires the GA4 `download_click` event (store, placement, campaign) and, for every link to the web app, `web_app_click` (placement, no URL decoration) — do not add per-component click trackers. Web app links go through `WebAppLink.astro` (or carry `data-placement` themselves, as in `Nav.astro`). Wrap badge groups in `data-placement="…"` to name the placement. The Apple provider token lives in `config.attribution.appleProviderToken`; until it is set, Apple ignores `ct`. Inbound campaign links (e.g. from events.endure-cycling.com) just need standard UTM params.

### Prices live in config

The site sells two tiers (ADR 0048 in the app repo, `docs/features/two-tiers.md`): **ENDURE Core** (riding with ERG and SIM, all analysis without AI, imports, export, sending workouts, planning by hand, AI Workout Generator) and **ENDURE Premium** (everything in Core plus the AI coach). Always write "ENDURE Core", never bare "CORE": the body temperature sensor is the CORE sensor. Copy about the coach says Premium; everything else is in Core. Prices are set once in `config.pricing` in `src/config.ts` (per language a currency plus `core` and `premium`, each with `monthly` and `annual`; US price for `en`, German price for `de`). They are maintained by hand, so update them there whenever the App Store Connect prices change. Copy uses the placeholders `{coreMonthly}`, `{coreAnnual}`, `{coreAnnualPerMonth}`, `{coreSave}` and the same four with `premium`, filled by `withPrices()` / `getPricing()` in `src/utils/prices.ts`. The same values feed the two `Offer` objects in the `SoftwareApplication` schema in `Layout.astro` and the `#pricing` section of `Trial.astro` (two tier cards, billing switch, comparison table; the saving and the per-month equivalent are computed). Never write a price into a translation string or a component.

The 14-day trial is app-managed and needs no payment details, so copy must not describe it as a store introductory offer.

### Trial Codes (campaigns)

A Trial Code gives a longer free trial than the 14 days (app repo: `docs/features/trial-codes.md`; the codes live in the app's database). `config.trialCodes` maps each code that is linked from outside to its days; `/invite/?code=<CODE>` reads it and swaps in the `campaign` strings of `src/i18n/invite.ts` (a code missing from the map shows the page as if the link were empty). `config.homeCampaign` names the code the homepage advertises per language (`SEASON27` on the English pages, `SAISON27` on the German ones): `Trial.astro` then shows its days in place of the 14 and turns the first card into a ticket with the code, and the first hero check mark links to it (`trial.campaign` in `translations.ts`, helpers in `src/utils/campaign.ts`). Set it to `null` to get the plain 14-day section back. Copy calls it a code for a longer free trial, never a discount.

### Every URL ends in a slash

`trailingSlash: 'always'` plus `build.format: 'directory'` means each route builds as `<route>/index.html`. GitHub Pages serves that at `/blog/` and answers `/blog` with a 301 onto it, so both spellings resolve and only one of them is canonical.

Never hand-write an internal path. `src/utils/paths.ts` exports `localeHref(lang, path)` for hrefs and `localeUrl(lang, path)` for absolute URLs in canonical tags and JSON-LD, and both put the `/de` prefix and the trailing slash on for you. A link written as `/blog` instead of `localeHref(lang, '/blog')` still works, but every click and every crawl of it spends a redirect hop.

`englishOnlyRoutes` in the same file lists the pages that have no German translation. It drives two things: the sitemap filter in `astro.config.mjs`, and whether `Layout.astro` emits an hreflang set at all. An English-only page gets none, because half a pair pointing at a URL that 404s is worse than no annotation. The list is empty since 2026-10-17 (the legal pages got German versions); when adding a new English page, either add its `/de` twin in the same commit or list the route here until you do. The footer links the legal pages per locale.

### Layout owns SEO

`src/layouts/Layout.astro` emits canonical URL, hreflang (`en`/`de`/`x-default`), Open Graph, Twitter Card, and a `SoftwareApplication` JSON-LD block. Pages should pass `title`/`description` props rather than redefining `<head>` content.

### Social preview image

`Layout.astro` points `og:image` / `twitter:image` at `public/assets/og/endure-og.jpg` (1200×630, with a `?v=N` cache-buster). The source is `scripts/og/og-image.html`: serve the repo root over HTTP, screenshot the page in a headless browser at 1200×630, then run `node scripts/og/compress.cjs`. Bump `v` in `Layout.astro` after every change, otherwise WhatsApp, iMessage and LinkedIn keep serving the old cached preview. Pages can pass their own absolute `ogImage` prop.

### Styling

Tailwind v4 via the `@tailwindcss/vite` plugin. Global styles import in `src/layouts/Layout.astro` from `src/styles/global.css`. Inter font is loaded via `@fontsource/inter` imports in the layout frontmatter (weights 300–800).

### Static output

`output: 'static'` in `astro.config.mjs`. Deployment is the `dist/` artifact uploaded by the GitHub Pages action — no SSR, no API routes. `public/CNAME` pins the custom domain.
