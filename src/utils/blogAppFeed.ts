// JSON feed of the newest blog posts for the ENDURE app's dashboard, shared by
// /blog/feed.json and /de/blog/feed.json.
//
// The app depends on this shape. Fields are only ever ADDED, never renamed or
// removed, so old app versions keep reading it. A breaking change needs a new
// `version` and a new file next to this one.
//
// Same list as the blog overview (`getBlogList`): blog posts, guides and
// feature pages, newest first. A blog post's id is its slug; a guide or feature
// page uses its path ("guides/<slug>", "features/<slug>") so ids never collide.
import { getBlogStrings } from '../i18n/blog';
import { getBlogList } from './blogList';
import { localeUrl, siteUrl, type Lang } from './paths';

export function blogAppFeedResponse(lang: Lang): Response {
  const s = getBlogStrings(lang);
  const articles = getBlogList(lang).map((item) => {
    const path = item.href.replace(/^\//, '');
    return {
      id: item.isPost ? path.replace(/^blog\//, '') : path,
      url: localeUrl(lang, item.href),
      title: item.title,
      teaser: item.description,
      category: item.category,
      categoryLabel: s.categories[item.category],
      publishedAt: item.datePublished,
      ...(item.image
        ? {
            image: {
              url: `${siteUrl}${item.image.src}`,
              width: item.image.width,
              height: item.image.height,
              // Percent from the top of a portrait picture that a card crop keeps in view.
              focus: item.focus ?? 0,
            },
          }
        : {}),
    };
  });
  return new Response(JSON.stringify({ version: 1, articles }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
