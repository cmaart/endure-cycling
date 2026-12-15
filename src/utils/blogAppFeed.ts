// JSON feed of the newest blog posts for the ENDURE app's dashboard, shared by
// /blog/feed.json and /de/blog/feed.json.
//
// The app depends on this shape. Fields are only ever ADDED, never renamed or
// removed, so old app versions keep reading it. A breaking change needs a new
// `version` and a new file next to this one.
//
// Blog posts only (no guides, no feature pages), all of them, newest first.
import { blogKeys, blogPosts, getBlogStrings } from '../i18n/blog';
import { localeUrl, siteUrl, type Lang } from './paths';

export function blogAppFeedResponse(lang: Lang): Response {
  const s = getBlogStrings(lang);
  const articles = blogKeys.map((slug) => {
    const post = blogPosts[lang][slug];
    return {
      id: slug,
      url: localeUrl(lang, `/blog/${slug}`),
      title: post.h1,
      teaser: post.teaser,
      category: post.category,
      categoryLabel: s.categories[post.category],
      publishedAt: post.datePublished,
      image: {
        url: `${siteUrl}${post.hero.src}`,
        width: post.hero.width,
        height: post.hero.height,
        // Percent from the top of a portrait picture that a card crop keeps in view.
        focus: post.cardFocus ?? 0,
      },
    };
  });
  return new Response(JSON.stringify({ version: 1, articles }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
