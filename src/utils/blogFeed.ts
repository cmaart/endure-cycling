// RSS 2.0 feed of the blog posts, shared by /blog/rss.xml and /de/blog/rss.xml.
// Written by hand: a feed is a few tags, not worth a dependency. Only blog
// posts go in; guides and feature pages are not news.
import { blogKeys, blogPosts, getBlogStrings } from '../i18n/blog';
import { localeUrl, type Lang } from './paths';

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// RFC 822 dates: toUTCString() gives "Tue, 15 Dec 2026 08:00:00 GMT". The posts
// carry a day only, so every item is stamped at 08:00 UTC.
const rfc822 = (iso: string) => new Date(`${iso}T08:00:00Z`).toUTCString();

export function blogFeedResponse(lang: Lang): Response {
  const s = getBlogStrings(lang);
  const feedUrl = `${localeUrl(lang, '/blog')}rss.xml`;
  const items = blogKeys.map((slug) => {
    const post = blogPosts[lang][slug];
    const url = localeUrl(lang, `/blog/${slug}`);
    return `    <item>
      <title>${escapeXml(post.h1)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(post.datePublished)}</pubDate>
      <description>${escapeXml(post.teaser)}</description>
    </item>`;
  });
  const lastBuild = blogKeys.map((slug) => blogPosts[lang][slug].dateModified).sort().reverse()[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(s.feedTitle)}</title>
    <link>${localeUrl(lang, '/blog')}</link>
    <description>${escapeXml(s.feedDescription)}</description>
    <language>${lang}</language>
    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
