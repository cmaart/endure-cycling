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

**Make a post:** render a still in 4:5. Good single frames are 1.5 s (hook), 5.2 s (coach card) and 11 s (moved workout). As a carousel, these frames plus the end card (17.5 s) tell the same story.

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
