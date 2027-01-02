# Instagram: ads and posts

The basis for every ENDURE ad, Reel, Story and post on Instagram. It comes from the first approved ad, "Coach short" (approved 2026-12-28, German and English, 18.5 s). Read it before making a new one, and add what we learn to the log at the end.

This repository is public: keep budgets, targeting, results and private links out of this file.

## The rules in short

1. **One thought per scene.** A headline, plus one thing to look at. If a scene needs a second block of text, the first one leaves before it arrives.
2. **Show it, don't write it.** The workout moves from Saturday to Monday; nobody has to read "calendar change".
3. **The coach leads.** Every ad opens on a rider's question and lets the coach answer it.
4. **Yellow is the signal.** One yellow line, one yellow surface or one yellow button at a time.
5. **Readable without sound**, on a phone, at first sight.

Rule 1 is the most important one. Version 1 of the first ad had a whole phone screen, three-line cards and two long chat messages in 15 s, and the feedback was: too much text for the time, hard to follow. Version 2 fixed exactly that and was approved.

## Look

| Element | Value |
|---|---|
| Yellow | `#FFE11A` |
| Near-black | `#0E0F12` |
| Green for "done" and ratings | `#0B7A4B` |
| Headlines | Sora 800, letter spacing -0.045em, line height 1.04, two lines, up to 940 px wide |
| Labels, days, ratings | IBM Plex Mono 600 |
| Chat and coach text | Inter |
| Logo | White lockup without the slogan, small at the top left, large on the end card |

- Yellow type sits on footage with a dark gradient at the top, never on bright sky. On a yellow surface the type is near-black.
- Footage is slightly darkened (contrast 1.08, saturation 0.95). Behind a card it is darker and blurred.
- App content appears as one enlarged slice or a simplified card. Never a whole phone screen: it cannot be read at this size.
- Text must not cover the rider's helmet or face.
- Movement: words slide up from behind an edge (0.38 s), cards pop in with a slight overshoot (0.42 s), scenes change with a hard cut or a yellow surface wiping through (0.4 s). Nothing moves without a reason.

## Formats and safe areas

| Use | Size | Keep free of text |
|---|---|---|
| Reels, Stories | 1080 × 1920 (9:16) | top 14 % (270 px), bottom 35 % (from y 1248), 6 % at the sides (65 px) |
| Feed ad, feed post | 1080 × 1350 (4:5) | 70 px margin |

The area below y 1248 may show footage or a plain surface, because Instagram puts the caption and buttons there. The 4:5 version uses the same layout, moved up by 190 px.

Export: H.264 High, 30 fps, yuv420p, BT.709, AAC 48 kHz, about -15 LUFS, `+faststart`.

## Story of the ad

| Time | Scene | What is on screen |
|---|---|---|
| 0–2 s | Hook: the rider's question | Ride footage, yellow headline. The first words are there in the first frame |
| 2–6 s | The coach has the answer | One card: a short coach note, then the workout builds up as bars |
| 6–11.5 s | Life gets in the way | Yellow surface. Two short messages, they leave, the workout moves from Saturday to Monday |
| 11.5–14.5 s | After the ride | Ride footage and one rating |
| 14.5–18.5 s | End card | Logo, claim, trial button, store badges |

Question, answer, objection, result, offer. The pattern works for other topics too: swap the question and the proof, keep the order.

Text budget: a headline has at most six words. It stands alone for 0.5 to 1 s before the next element comes in, and the last element stays for at least 1 s.

## Approved copy

| Scene | German | English |
|---|---|---|
| Hook | Was fährst du heute? | What are you riding today? |
| Plan | Dein Coach hat's schon geplant. | Your coach already has a plan. |
| Coach note | Du wirkst heute frisch. | You look fresh today. |
| Change | Keine Zeit? Schreib's dem Coach. | No time? Text your coach. |
| Rider | Morgen schaffe ich kein Training. | I can't train tomorrow. |
| Coach | Klar. Morgen wird Ruhetag. | Sure. Tomorrow becomes a rest day. |
| Review | Wie war die Fahrt? Ausführung 8/10 | How was the ride? Execution 8/10 |
| Claim | Dein KI-Coach fürs Radtraining. | Your AI cycling coach. |
| Button | 14 Tage kostenlos testen | Try it free for 14 days |

"Ohne Zahlungsdaten" / "No payment details needed" was cut from the end card to keep it calm. Use it in the ad text below the video.

### Copy rules

The copy rules in `CLAUDE.md` and the vocabulary in `CONTEXT.md` apply. For Instagram that means above all:

- German uses "du". Company voice, never a one-person project.
- Run the `humanizer` skill on every text, in both languages, before showing it.
- English is written fresh for the scene, not translated word for word. Check line breaks per language; no single word alone on the last line of a chat bubble.
- App texts may be shortened, not invented. Take them from the screenshots in `public/assets/coach/<lang>/`. One exception so far: the English app says "You landed fresh today.", the ad says "You look fresh today."
- The rider stays in charge: a change reaches the calendar only after the rider accepts it. Do not claim that the plan adjusts by itself, and do not name a number of weeks.
- The coach is part of ENDURE Premium. The 14-day trial includes everything.
- The offer in the video is the 14-day trial, because it stays true after a campaign ends. A trial code (`config.homeCampaign`) belongs in a separate version with an end date, and is a code for a longer free trial, never a discount.
- No prices in the video: they change and differ per country.

## Sound

- The soundtrack is generated by `music.py` (120 bpm, hits on the scene changes), so no third-party rights are involved.
- For music added in Instagram, turn the original sound off. For paid ads, use only music that is licensed for commercial use.

## Footage

- The ride clip is a 16 s drone shot, 4K, 16:9, silent. The first two seconds have a small rider and a lot of sky (good for text), from about 4 s the rider fills a vertical crop.
- The original is not in the repository. It lies in `scripts/ads/coach-short/footage/ride-drone.mp4` (git ignores it), with a copy in `Videos/endure-instagram-ad/quelle/src.mp4` on the production machine.
- The bike and wheel brands (Canyon, DT Swiss) can be read. Decide before a paid campaign whether that is acceptable.
- For new shots: leave space above the rider, film vertically or in 4K so a vertical crop stays sharp, and hold each shot for at least 4 s.

## Production

The project is `scripts/ads/coach-short/`:

| File | Content |
|---|---|
| `copy.json` | All texts per language |
| `ad.html` | Layout, scenes and timing; `render(t)` draws the frame at second `t` |
| `music.py` | Soundtrack |
| `render.mjs` | Renders MP4s or stills into `out/` |

```bash
cd scripts/ads/coach-short
npm install
node render.mjs                              # all languages, 9:16 and 4:5
node render.mjs --lang=de --format=9x16      # one version, about 30 s
node render.mjs --stills=1.5,5.2,11          # PNGs at these seconds
```

It needs Chrome, ffmpeg and Python with numpy and scipy. Fonts and store badges are read from the repository, so run `npm install` in the root first.

**Change a text or add a language:** edit `copy.json`, render stills, check them, then render the video.

**Make a new ad:** copy the folder, keep the look and the order of the scenes, change the question and the proof. Scene times are set in `render(t)` in `ad.html`, the hits in `music.py` and the length in `DURATION` in `render.mjs`. Change all three together.

**Second ad, "Ride short"** (`scripts/ads/ride-short/`): same length, scene times and look, for riders who are not looking for a coach. Question: another FTP test? Proof: the FTP trend from the rides, the trainer following the workout target, then four values with their trend (VO2max, FTP, run threshold pace, form) under the question "Is your training working?". It reads the ride clip from `coach-short/footage/`, and `--audio=<wav>` takes a finished mix in place of `music.py`.

**Make a post:** render a still in 4:5. Good single frames are 1.5 s (hook), 5.2 s (coach card) and 11 s (moved workout). As a carousel, these frames plus the end card (17.5 s) tell the same story.

## Carousel from a blog article

A blog article becomes a carousel of 8 to 11 slides in 4:5. The project is `scripts/social/carousel/`; the first one is `posts/vo2max-intervals.json` (posted 2026-12-30). The skill `instagram-carousel` (`.claude/skills/`) holds the order of work.

| File | Content |
|---|---|
| `posts/<slug>.json` | Slides, caption, search terms and cover alt text per language; `source` names the article |
| `carousel.html` | Look and slide types |
| `render.mjs` | Renders `out/<slug>/<lang>/01.jpg` and so on, `caption.txt`, `alt.txt` and `sheet.png` with all slides |
| `album.mjs` | Fetches the shared photo album into `photos/album/` as numbered contact sheets; `--full=19` saves a full-size copy |
| `publish.mjs` | Posts a rendered carousel through the Instagram Graph API |

```bash
cd scripts/social/carousel
npm install
node render.mjs vo2max-intervals             # both languages
node render.mjs vo2max-intervals --lang=de
```

**Look.** Headlines are Bebas Neue in capitals, everything else IBM Plex Mono, on paper `#F3EFE4`, near-black or yellow. Body text is 36 px and never below 32 px. Every slide carries the logo, the slide count and the website address (`handle` in the post file, `endure-cycling.com`; not the Instagram handle). A headline grows until its longest line fills the column; the render fails when a slide runs past its frame, and then the copy is too long.

**Order.** Cover (the question, six words or fewer, on a ride photo), the reason it matters, one idea per slide with a drawing that shows it, one slide with a slice of the app, a recap that works as a screenshot, and a last slide with one request.

| Slide type | Shows |
|---|---|
| `cover` | Photo, headline, one line. `cover` in the post file names the photo, the `layout` (`bottom` puts the text under a subject that sits in the upper two thirds, without it the text stands above the photo) and the `focus` |
| `ceiling`, `intervals`, `formats`, `check`, `erg`, `ladder` | A drawing built from the numbers in the post file |
| `study` | Two results of one study as numbers with bars (`rows` with `value`, `n` for the bar, `win` for the yellow one), the measure in `metric`, one sentence in `note` |
| `app` | A slice of an app screenshot; `crop` is in pixels of the 720 px wide original |
| `recap` | Numbered lines |
| `cta` | Yellow surface, one request, logo and claim |

A new article usually needs one or two new drawings: add a function to `visuals` in `carousel.html` and use its name as the slide `type`.

**Facts and sources.** The article is the starting point, not the proof. Before a carousel is written, check every claim against the study itself (the PubMed abstract at least; `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=<PMID>&rettype=abstract&retmode=text` returns it as text) and sort the claims into three kinds: measured in a study, a value of the app, or coaching practice. A carousel shows at least one study result with its numbers, and that slide carries the source in `cite` (first author, year, journal). The caption lists all sources. Say who was studied and what was compared, and keep the result that speaks against us (a study that found no difference, a meta-analysis that points the other way). Never write "studies show" or "the most effective" without the study next to it. A value of the app is named as one ("ENDURE: 125 % of FTP"). Coaching practice stays without a source and without the tone of a finding. The post file keeps what was checked under `sources`. When the check turns up something the article has wrong or unclear, tell the team so the article gets fixed too.

**Copy.** Take numbers from the checked sources and the article, never from memory. A headline has at most six words, the text under it about 25. The skills `ig-carousel`, `ig-caption` and `ig-repurpose` (from `jakeschincariol/instagram-agent-skill`, installed for the user) give the structure; `python ~/.claude/skills/ig-caption/caption.py out/<slug>/<lang>/caption.txt --keywords "…"` checks a caption. Its "one ask" check only knows English. The caption has no link, one request and at most five hashtags.

**Photos.** The team keeps a shared album with ride and sport photos and adds to it over time. Its link is not public: it lies in `photos/album-url.txt`, and `photos/` is ignored by git, because the photos show people and some come from race photographers. Run `node album.mjs`, look at every sheet and pick the photo that fits the topic (a hard effort for intervals, an easy ride for endurance). Do not use the same photo twice in a row, and use the drone shot from the website sparingly: it is already on the homepage and in the ad. Entries with a play button in the album are clips. Before a race photo goes out, the team confirms that we may use it.

**Publishing.** Both languages are posted, each as its own carousel. Instagram fetches the images from public URLs, so they go through the website:

```bash
node publish.mjs vo2max-intervals --lang=de --stage     # copies the slides to public/social/
# commit, push, wait for the deploy
node publish.mjs vo2max-intervals --lang=de             # dry run: token, account, image URLs
node publish.mjs vo2max-intervals --lang=de --publish
```

The token and the account id are read from `~/.config/endure/instagram.env` (`IG_USER_ID`, `IG_ACCESS_TOKEN`; a system-user token of the Meta app with `instagram_basic` and `instagram_content_publish`). Nothing is posted without `--publish`, and `--publish` needs the team's approval of exactly these slides. `public/social/<slug>/` can be removed again once the post is live.

## Paid ads: what the first test showed

From 2026-12-28 to 2027-01-02 we ran "Coach short" and "Ride short" as paid Instagram ads in Austria and Germany, both in German and both linking to the website. **Verdict: not worth the money.** Both ads were stopped early.

- The ads brought visits at a low price, but hardly any of those visitors signed up. Cheap clicks say nothing about whether an ad works. Judge a paid ad by sign-ups and paying riders.
- "Ride short" did better than "Coach short": cheaper visits, and more people watched it to the end. The numbers are small, so this is a tendency. If we make another ad, start from "Ride short".
- People who found the site through a Google search came in greater numbers and cost nothing. Articles, calculators and comparison pages come before paid ads.
- Meta rejects App Store links in campaigns with the traffic goal. They only work with the app install goal.
- What the test cannot show: it ran for six days, and Apple hides small download numbers, so single iPhone downloads may be missing.

Do not start or propose paid ads again unless the team asks for it or something has changed that makes a different result likely. Posts and carousels without ad spend are not affected.

## Before publishing

- [ ] Stills checked in every language and format: nothing cut off, no text over the helmet, safe areas free
- [ ] Every scene has one thought and can be read in its time
- [ ] Video watched once with sound and once without
- [ ] App texts still match the current app
- [ ] Offer still valid, link carries UTM parameters (`utm_source=instagram`, see "Store links carry install attribution" in `CLAUDE.md`)
- [ ] The team has approved it

## Log

| Date | What | Outcome |
|---|---|---|
| 2026-12-24 | Coach short v1, German, 15 s | Direction liked, too much text for the time |
| 2026-12-28 | Coach short v2, German, 18.5 s: one thought per scene, workout moves instead of a calendar card | Approved |
| 2026-12-28 | Coach short v2, English | Delivered |
| 2026-12-30 | First carousel from a blog article (VO2max intervals), German and English, 11 slides, two study slides with sources | Posted |
| 2026-12-31 | Ride short, German and English, 18.5 s: FTP without a test, trainer control, is your training working; built from a copy of Coach short | Delivered |
| 2027-01-02 | Coach short and Ride short as paid ads, German | Stopped early, not worth the money (see "Paid ads: what the first test showed") |
