// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { englishOnlyRoutes } from './src/utils/paths';
import { guides } from './src/i18n/guides';
import { blogKeys, blogPosts } from './src/i18n/blog';
import { vsContent } from './src/i18n/vs';
import { vsOverview } from './src/i18n/vsOverview';
import { featurePages } from './src/i18n/features';
import { calculatorPages } from './src/i18n/calculators';

// Blog posts, guides, comparison pages and feature pages carry a dateModified in their
// content maps; surface it as <lastmod> so crawlers can prioritise recently
// edited pages. Other pages have
// no reliable modification date, so they get none rather than a build timestamp.
const pageUrl = (lang, path) => `https://www.endure-cycling.com/${lang === 'de' ? 'de/' : ''}${path}/`;
const datedEntries = (map, prefix) =>
  Object.entries(map).flatMap(([lang, entries]) =>
    Object.entries(entries).map(([slug, page]) => [pageUrl(lang, `${prefix}/${slug}`), page.dateModified])
  );
// The blog index changes whenever an article does, so it takes the newest date.
const newestBlogDate = (lang) => blogKeys.map((slug) => blogPosts[lang][slug].dateModified).sort().reverse()[0];
const guideLastmod = new Map([
  ...datedEntries(blogPosts, 'blog'),
  ...['en', 'de'].map((lang) => [pageUrl(lang, 'blog'), newestBlogDate(lang)]),
  ...datedEntries(guides, 'guides'),
  ...datedEntries(vsContent, 'vs'),
  ...Object.entries(vsOverview).map(([lang, page]) => [pageUrl(lang, 'vs'), page.dateModified]),
  ...datedEntries(featurePages, 'features'),
  ...datedEntries(calculatorPages, 'calculators')
]);

// https://astro.build/config
export default defineConfig({
  site: 'https://www.endure-cycling.com',
  output: 'static',
  // The changelog page was removed on 2026-10-28; old links land on the homepage.
  redirects: {
    '/changelog': '/',
    '/de/changelog': '/de/',
    // The guides hub became the blog overview on 2026-12-15; the guides keep their URLs.
    '/guides': '/blog/',
    '/de/guides': '/de/blog/',
  },
  // Every URL ends in a slash. With `format: 'directory'` each page builds as
  // `<route>/index.html`, which GitHub Pages serves at `/de/`, `/imprint/`,
  // and it answers the slash-less form `/de` with a real 301 onto the slash
  // variant (verified against the sibling Pages deployment on
  // events.endure-cycling.com, 2026-07-29).
  //
  // The previous setup was the mirror image of this (`format: 'file'` with
  // slash-less canonicals), and it had one defect that mattered: GitHub Pages
  // has no `<route>/index.html` to serve in that layout, so it returned 404 for
  // every trailing-slash request. Google recorded `/de/` as `Not found (404)`
  // while that same URL carried 18 impressions and 4 clicks, more than any
  // other German URL. A client-side rewrite on the 404 page recovered human
  // visitors but not crawlers, which see the 404 status and stop.
  //
  // This direction has a redirect for the form we don't serve; the other
  // direction had a dead end. Canonical, hreflang, sitemap and every internal
  // link (see src/utils/paths.ts) all emit the slash form.
  trailingSlash: 'always',
  build: {
    format: 'directory'
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  // Sitemap is generated at build time (sitemap-index.xml + sitemap-0.xml) with
  // hreflang alternates derived from the `/de` prefix. The legal pages are
  // excluded because they exist in English only, so there is no locale pair to
  // emit, and they were never listed in the hand-maintained sitemap either.
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', de: 'de' }
      },
      // The invite landing page is reached through personal links only (noindex).
      filter: (page) =>
        !/\/invite\/$/.test(page) &&
        !englishOnlyRoutes.some((route) => page.replace(/\/$/, '').endsWith(`/${route}`)),
      // The integration emits `en` and `de` alternates but never x-default, so we
      // add it here to match the hreflang set Layout renders in <head>.
      serialize: (item) => {
        const lastmod = guideLastmod.get(item.url);
        if (lastmod) item.lastmod = lastmod;
        const en = item.links?.find((l) => l.lang === 'en');
        if (en) {
          item.links = [...item.links, { lang: 'x-default', url: en.url }];
        }
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});