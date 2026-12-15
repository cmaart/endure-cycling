// One list for the blog overview and the homepage teaser: blog posts, training
// guides and feature pages as cards, newest first. Guides and feature pages keep
// their own URLs (/guides/<slug>/, /features/<slug>/); only the listing is shared.
import { blogKeys, blogPosts } from '../i18n/blog';
import type { BlogCategory } from '../i18n/blog/types';
import { guides, type GuideKey } from '../i18n/guides';
import { featurePages, type FeatureKey } from '../i18n/features';
import type { ArticleImage } from '../i18n/article';

export interface BlogListItem {
  /** Locale-independent path; pass it through `localeHref`. */
  href: string;
  title: string;
  description: string;
  category: BlogCategory;
  datePublished: string;
  dateModified: string;
  image?: ArticleImage;
  /** Vertical focus of a portrait picture on the card, 0 (top) to 100 (bottom). */
  focus?: number;
  /** Only blog posts show a date on their card. */
  isPost: boolean;
}

// Card pictures of the guides and feature pages: where the interesting part of a
// phone screenshot sits, and a picture for pages that have no hero of their own.
const cards: Partial<Record<`/guides/${GuideKey}` | `/features/${FeatureKey}`, { image?: (lang: 'en' | 'de') => ArticleImage; focus?: number }>> = {
  '/features/training-planning': {
    image: (lang) => ({ src: `/assets/coach/${lang}/week-planner.webp`, alt: '', width: 720, height: 1600 }),
    focus: 60,
  },
  '/features/climbing-efficiency': {
    image: () => ({ src: '/assets/climbing_efficiency_feature.webp', alt: '', width: 1536, height: 1024 }),
  },
  '/features/core-heat-zones': { focus: 38 },
  '/features/ftp-vo2max-tracking': { focus: 24 },
  '/guides/ftp-test-power-zones': { focus: 24 },
  '/guides/heat-training-core-sensor': { focus: 38 },
  '/guides/sweet-spot-vs-polarized': { focus: 65 },
  '/guides/zone-2-endurance-training': { focus: 42 },
};

export function getBlogList(lang: 'en' | 'de'): BlogListItem[] {
  const posts: BlogListItem[] = blogKeys.map((slug) => {
    const p = blogPosts[lang][slug];
    return {
      href: `/blog/${slug}`,
      title: p.h1,
      description: p.teaser,
      category: p.category,
      datePublished: p.datePublished,
      dateModified: p.dateModified,
      image: p.hero,
      focus: p.cardFocus,
      isPost: true,
    };
  });
  const guideItems: BlogListItem[] = (Object.entries(guides[lang]) as [GuideKey, (typeof guides)['en'][GuideKey]][]).map(([slug, g]) => ({
    href: `/guides/${slug}`,
    title: g.h1,
    description: g.seoDescription,
    category: 'training',
    datePublished: g.datePublished,
    dateModified: g.dateModified,
    image: g.hero ?? cards[`/guides/${slug}`]?.image?.(lang),
    focus: cards[`/guides/${slug}`]?.focus,
    isPost: false,
  }));
  const featureItems: BlogListItem[] = (Object.entries(featurePages[lang]) as [FeatureKey, (typeof featurePages)['en'][FeatureKey]][]).map(([slug, f]) => ({
    href: `/features/${slug}`,
    title: f.h1,
    description: f.subtitle,
    category: 'product',
    datePublished: f.datePublished,
    dateModified: f.dateModified,
    image: f.hero ?? cards[`/features/${slug}`]?.image?.(lang),
    focus: cards[`/features/${slug}`]?.focus,
    isPost: false,
  }));
  // Stable sort: blog posts come first, so they win a tie on the date.
  return [...posts, ...guideItems, ...featureItems].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}
