---
name: instagram-carousel
description: Turn an ENDURE blog article or guide into an Instagram carousel in German and English and publish it. Use for "mach einen Instagram-Post aus dem Artikel", "carousel for the blog post", "post this article on Instagram", or any knowledge post for @endure_cycling_com.
---

# Instagram carousel from a knowledge article

One article becomes one carousel per language (de, en), rendered from `scripts/social/carousel/` and posted through the Instagram Graph API. The rules live in `docs/marketing/instagram.md`, section "Carousel from a blog article". Read that section first; this file is the order of work.

## 1. Read and check the facts

1. Read the article (`src/i18n/blog/<slug>.ts` or the guide in `src/i18n/guides.ts`) in both languages.
2. List every claim the carousel could use and sort it: measured in a study, a value of the app, or coaching practice.
3. Check each study against its abstract. PubMed pages block fetching; this returns the text:
   `curl -s "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=<PMID>,<PMID>&rettype=abstract&retmode=text"`
4. Search for what speaks against the article too (meta-analyses, studies with the opposite result). Never write "studies show" or "the most effective" beyond what one named study measured.
5. Tell the user what the check found before writing: what holds, what is mixed, what is only practice. If the article has something wrong or unclear, propose the fix for the article as well.

## 2. Write the post file

Copy `scripts/social/carousel/posts/vo2max-intervals.json` to `posts/<slug>.json`.

- 8 to 11 slides: cover (the question, six words or fewer), why it matters, at least one `study` slide with numbers and `cite`, one idea per slide with a drawing, one `app` slice, `recap`, `cta` with one request.
- Headline at most six words, text about 25. German uses "du". Company voice, no prices, the coach is Premium, no planning horizon as a number.
- `handle` is `endure-cycling.com`, not the Instagram handle.
- Caption: one request (save), no link, at most five hashtags, the study results in a sentence each, the counter-evidence, and a "Sources:" line with author, year and journal.
- `sources` in the post file records URL and what was checked.
- Run the `humanizer` skill on all copy in both languages.
- A new topic usually needs one or two new drawings: a function in `visuals` in `carousel.html`.

## 3. Pick the cover photo

`node album.mjs` fetches the team album (link in `photos/album-url.txt`, not in git) and writes numbered sheets. Look at every sheet and pick a photo that fits the topic. Not the same photo as the last post, and not the drone shot from the website. `node album.mjs --full=<n>` saves the large version. A race photo (bib number) needs the user's OK.

## 4. Render and look

```bash
cd scripts/social/carousel
node render.mjs <slug>
python ~/.claude/skills/ig-caption/caption.py out/<slug>/en/caption.txt --keywords "…"
```

The render fails when a slide runs past its frame: shorten the copy. Open `out/<slug>/<lang>/sheet.png` and the single slides and look at them: line breaks, cut-off text, the cover crop.

## 5. Approval

Show both sheets and the check results. Wait for the user's OK on exactly these slides, the photo and the posting. No OK, no push and no post.

## 6. Publish

```bash
node publish.mjs <slug> --lang=de --stage
node publish.mjs <slug> --lang=en --stage
# commit public/social/<slug>/ and the post file, push to master, wait for the Pages deploy
node publish.mjs <slug> --lang=de            # dry run: account, limit, image URLs
node publish.mjs <slug> --lang=de --publish
node publish.mjs <slug> --lang=en --publish
```

The token lies in `~/.config/endure/instagram.env`. Never print that file or the token. After posting, add a row to the log in `docs/marketing/instagram.md`.

## 7. Put the drawings into the article

Give the slides whose drawing helps the article a `fig` name in the post file, then:

```bash
node render.mjs <slug> --figures     # public/assets/blog/<slug>/<lang>/fig-<name>.webp
```

Set each one as `image` on the matching section of the article (`width` 1080, the printed height, an `alt` that repeats the numbers), bump `dateModified`, build, look at the page, and show the user before pushing.
