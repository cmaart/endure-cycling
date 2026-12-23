// Blog registry and UI strings. A new article is one file in this folder that
// exports `{ en, de }`, plus one line in `registry` below: the routes, the
// overview, the feed, the sitemap and llms-full.txt all read from here.
import type { BlogEntry, BlogPost, BlogCategory } from './types';
import { endureInBrutkasten } from './endure-in-brutkasten';
import { vo2maxIntervals } from './vo2max-intervals';
import { strengthTrainingCalendar } from './strength-training-calendar';
import { workoutFromText } from './workout-from-text';

const registry: Record<string, BlogEntry> = {
  'endure-in-brutkasten': endureInBrutkasten,
  'vo2max-intervals': vo2maxIntervals,
  'strength-training-calendar': strengthTrainingCalendar,
  'workout-from-text': workoutFromText,
};

export const blogPosts: Record<'en' | 'de', Record<string, BlogPost>> = {
  en: Object.fromEntries(Object.entries(registry).map(([slug, entry]) => [slug, entry.en])),
  de: Object.fromEntries(Object.entries(registry).map(([slug, entry]) => [slug, entry.de])),
};

// Newest first. Array.prototype.sort is stable, so posts with the same date keep
// the order of the registry; list the newer article first there.
export const blogKeys: string[] = Object.keys(registry).sort((a, b) =>
  registry[b].en.datePublished.localeCompare(registry[a].en.datePublished)
);

export const blogStrings = {
  en: {
    seoTitle: 'ENDURE Blog: Cycling Training and App News',
    seoDescription:
      'Training knowledge for indoor cyclists and news from the ENDURE app: intervals, zones, thresholds, the AI coach and new features, with sources.',
    h1: 'The ENDURE blog',
    intro:
      'Training knowledge for indoor cyclists and what is new in ENDURE. Guides on zones, thresholds and intervals, plus short articles on how to use a feature in the app.',
    breadcrumb: 'Blog',
    filterLabel: 'Filter articles by category',
    all: 'All',
    categories: { training: 'Training', product: 'New in ENDURE' } satisfies Record<BlogCategory, string>,
    updated: 'Updated',
    sources: 'Sources',
    faqTitle: 'Questions and answers',
    keepReading: 'Keep reading',
    allArticles: 'All articles',
    teaserTitle: 'From the ENDURE blog',
    teaserIntro: 'Training knowledge and what is new in the app.',
    teaserLink: 'All articles',
    previousArticles: 'Previous articles',
    moreArticles: 'More articles',
    feedTitle: 'ENDURE blog',
    feedDescription: 'Training knowledge for indoor cyclists and news from the ENDURE app.',
    feedLinkTitle: 'ENDURE blog (RSS)',
    locale: 'en-GB',
  },
  de: {
    seoTitle: 'ENDURE Blog: Radtraining und App-News',
    seoDescription:
      'Trainingswissen für Indoor-Radfahrer und Neues aus der ENDURE-App: Intervalle, Zonen, Schwellen, der KI-Coach und neue Funktionen, mit Quellen.',
    h1: 'Der ENDURE Blog',
    intro:
      'Trainingswissen für Indoor-Radfahrer und was in ENDURE neu ist. Guides zu Zonen, Schwellen und Intervallen und kurze Artikel dazu, wie du eine Funktion in der App nutzt.',
    breadcrumb: 'Blog',
    filterLabel: 'Artikel nach Kategorie filtern',
    all: 'Alle',
    categories: { training: 'Training', product: 'Neu in ENDURE' } satisfies Record<BlogCategory, string>,
    updated: 'Aktualisiert',
    sources: 'Quellen',
    faqTitle: 'Fragen und Antworten',
    keepReading: 'Weiterlesen',
    allArticles: 'Alle Artikel',
    teaserTitle: 'Aus dem ENDURE Blog',
    teaserIntro: 'Trainingswissen und was in der App neu ist.',
    teaserLink: 'Alle Artikel',
    previousArticles: 'Vorherige Artikel',
    moreArticles: 'Weitere Artikel',
    feedTitle: 'ENDURE Blog',
    feedDescription: 'Trainingswissen für Indoor-Radfahrer und Neues aus der ENDURE-App.',
    feedLinkTitle: 'ENDURE Blog (RSS)',
    locale: 'de-AT',
  },
} as const;

export function getBlogStrings(lang: 'en' | 'de') {
  return blogStrings[lang] || blogStrings.en;
}

/** "15 December 2026" / "15. Dezember 2026". Dates are calendar days, so UTC keeps them stable. */
export function formatBlogDate(iso: string, lang: 'en' | 'de'): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(getBlogStrings(lang).locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
