# Writing a blog article

The blog at `/blog/` is the one place for training knowledge and for what is new in ENDURE. This file is the rulebook for every article; the app repo's `/blog-post` skill reads it. Topics wait in [blog-topics.md](blog-topics.md). Why there is one blog and why the guides kept their URLs: [ADR 0003](adr/0003-one-blog-guides-keep-their-urls.md).

## Two kinds of article

| Category | Shown as | For | Length |
|---|---|---|---|
| `training` | Training | A question riders search for, answered in full even for someone who never installs ENDURE | As long as the answer needs; `vo2max-intervals` is the reference |
| `product` | New in ENDURE / Neu in ENDURE | One feature: what it does, how to use it, where its limits are | Short; `workout-from-text` is the reference |

`/guides/*` and `/features/*` appear in the same overview but keep their own content files and URLs.

## Before writing

1. **Is there already a page for it?** Search `src/i18n/guides.ts`, `features.ts`, `blog/` and `calculators/` for the topic. If a page answers the same search, extend that page and bump its `dateModified`. Two pages for one query compete with each other.
2. **Is the feature live for everyone?** A `product` article goes online only when the feature is in the store versions and its feature flag is on for all riders. A feature in early access says so in the text.
3. **Check every fact in the source.** Feature behaviour: code and `docs/features/` in the app repo. Training advice: `docs/coach-philosophy/philosophy.md` there, so the blog never contradicts the coach. UI labels: the `.arb` files, in both languages.
4. **Check every study** by opening its abstract. Write down what it measured, with whom and for how long. Name evidence that points the other way. No invented numbers, quotes or rider stories.

## Structure

- `h1` and the section titles use the words riders search for. Section titles are questions where that reads naturally.
- `directAnswer` answers the main question in 40 to 80 words, without needing the rest of the page. A short news post can leave it out when the teaser already says it.
- Sections stay short. Formats with numbers go into `stats`, a procedure into `ordered` bullets.
- Exactly **one** `inApp` box per article, with three to four steps in the app's own labels and one screenshot. `inAppAfter` places it where the reader wants to act. The rest of the text does not advertise.
- `faq` holds only questions the sections do not answer.
- `sources` lists the studies the text refers to.
- `related` has three or four links: the matching feature page, a calculator, a guide. Also add a link from the closest existing page to the new article.

## Copy

- The site rules in `CLAUDE.md` and the vocabulary in `CONTEXT.md` apply: company voice, no one-person story, no prices, no number for the planning horizon, no fixed multi-month plans.
- No em dashes. Both languages go through the `humanizer` skill before anyone sees the preview. Invoke the skill itself, writing in its style is not enough.
- German is written as its own text, not translated sentence by sentence. Address is "du".
- `seoTitle` up to 60 characters, `seoDescription` up to 155.

## Pictures

- At least one real app screenshot per language. Generated pictures of the app are not allowed.
- Phone screenshots are 720 × 1600 WebP in `public/assets/blog/<slug>/<lang>/<name>.webp`.
- They come from the app repo: `flutter test test/marketing/blog_screenshots_test.dart --dart-define=SHOT_OUT=<dir>` renders the real screens with sample data. Add the new screen there, then convert the PNG with `sharp` (resize to 720 wide, WebP). Never show a real rider's data.
- `alt` says what can be seen, in the page's language.
- An article with an Instagram carousel can show the carousel's drawings: mark the slides with `fig` in `scripts/social/carousel/posts/<slug>.json`, run `node render.mjs <slug> --figures` there (it writes `fig-<name>.webp`, 1080 wide, next to the screenshots) and set them as a section's `image`. A drawing of a study result carries its source; the `alt` text repeats the numbers. They do not replace the app screenshot.
- `cardFocus` (0 top, 100 bottom) picks the part of the hero the overview card shows. Look at the card and choose a spot where the feature is visible.
- A video only when it shows a movement or a flow: muted, self-hosted in `public/videos/`, with a poster. No YouTube embed, because it would need cookie consent.

## Adding the article

1. Create `src/i18n/blog/<slug>.ts` exporting `{ en, de }` (`BlogEntry`, see `types.ts`). One English slug serves both languages.
2. Add one line to `registry` in `src/i18n/blog/index.ts`. Newest first when two share a date.
3. Add one line to the Blog section of `public/llms.txt`.

Routes, overview, homepage teaser (the whole list, newest first), RSS, sitemap, structured data and `llms-full.txt` follow from the registry.

`/blog/feed.json` and `/de/blog/feed.json` (`src/utils/blogAppFeed.ts`) feed the dashboard of the ENDURE app with all articles, so a new article reaches riders in the app right after the deploy. Do not rename or remove fields in that file, old app versions read it.

## Before it goes live

1. `npm run build` passes.
2. Look at the article and the overview in both languages, at desktop width and at 390 px.
3. Show the team the local preview of both languages. **Commit and push only after their OK**: a push to `master` is live within minutes.

`datePublished` is the day it goes live, not the day it was written. Bump `dateModified` when the text changes.

## Review

Eight weeks after publishing, compare clicks in Search Console with the `download_click` events for `/blog/<slug>/`. An article with impressions but few clicks gets a better title; one without impressions gets merged or reworked.
