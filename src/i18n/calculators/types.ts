// Content shape shared by every calculator page (/calculators/*). Each
// calculator has its own file in this folder with an `en` and a `de` entry.

export type CalculatorKey =
  | 'cycling-power'
  | 'climb-time'
  | 'gear-ratio'
  | 'power-zones'
  | 'watts-per-kg'
  | 'heart-rate-zones'
  | 'vo2max';

/** Order on the hub page, in the footer and in the "more calculators" grid. */
export const calculatorKeys: CalculatorKey[] = [
  'cycling-power',
  'climb-time',
  'gear-ratio',
  'power-zones',
  'watts-per-kg',
  'heart-rate-zones',
  'vo2max',
];

export interface CalcTable {
  head: string[];
  rows: string[][];
  /** Columns (0-based) that hold numbers and align right. */
  numeric?: number[];
  note?: string;
}

export interface CalcSection {
  title: string;
  /** May contain inline <strong>, <em> and <a> markup. */
  body: string;
  bullets?: string[];
  /** Key of a table the page computes at build time (see CalculatorShell `tables`). */
  table?: string;
  /** Text after the table or bullets. */
  after?: string;
}

export interface CalculatorContent {
  seoTitle: string;
  seoDescription: string;
  breadcrumb: string;
  h1: string;
  lede: string;
  /** One-paragraph answer to the main search question (featured-snippet target). */
  directAnswer: string;
  sections: CalcSection[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  datePublished: string;
  dateModified: string;
  /** Hub card, footer link and "more calculators" card. */
  card: { title: string; body: string };
  /** Labels the widget needs; each calculator defines its own keys. */
  ui: Record<string, string>;
}

export type CalculatorEntry = Record<'en' | 'de', CalculatorContent>;
