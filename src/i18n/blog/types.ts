// Content model of the blog articles (/blog/<slug>/). One file per article in
// this folder exports `{ en, de }`; `index.ts` registers it. The rules for
// writing an article are in docs/blog.md.
import type { ArticleCompare, ArticleImage, ArticleStat, ArticleVideo } from '../article';

/** `training`: knowledge for riders. `product`: what is new or possible in ENDURE. */
export type BlogCategory = 'training' | 'product';

export interface BlogSection {
  title: string;
  /** One entry per paragraph; may carry inline `<strong>` and links built with `link()`. */
  body: string[];
  bullets?: string[];
  /** Numbers the bullets (a protocol, a flow). */
  ordered?: boolean;
  stats?: ArticleStat[];
  compare?: ArticleCompare;
  image?: ArticleImage;
  video?: ArticleVideo;
}

/** The one "how to do this in ENDURE" box every article carries. */
export interface BlogInApp {
  title: string;
  /** Steps with the app's own labels, in order. May carry inline `<strong>`. */
  steps: string[];
  image: ArticleImage;
  note?: string;
}

export interface BlogSource {
  /** Authors, year, title, journal. */
  label: string;
  url: string;
}

export interface BlogPost {
  category: BlogCategory;
  /** ISO dates for the visible date line, the schema, the feed and the sitemap. */
  datePublished: string;
  dateModified: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** One line under the headline, also the text of the overview card. */
  teaser: string;
  /** Left out on short news posts, where the teaser already says it. */
  directAnswer?: string;
  hero: ArticleImage;
  /** Which part of a portrait hero the overview card shows: 0 is the top, 100 the bottom. */
  cardFocus?: number;
  sections: BlogSection[];
  inApp: BlogInApp;
  /** The box sits after this section (index into `sections`); defaults to the last one. */
  inAppAfter?: number;
  faq?: { q: string; a: string }[];
  sources?: BlogSource[];
  /** Internal pages to read next: path without language prefix. */
  related: { href: string; label: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export type BlogEntry = Record<'en' | 'de', BlogPost>;
