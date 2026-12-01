// Watts per kilo and the rider category from Andrew Coggan's power profile.
// Pure functions, no DOM. Values and sources:
// docs/research/calculators-physiology.md, section 2.
//
// Coggan anchored each column on world champions (row 0) and on average
// untrained people (row 46) and filled the rows in between linearly, so the
// whole chart follows from the two anchors. We compute the category from them
// and never print the chart itself.

export const SEXES = ['m', 'f'] as const;
export type Sex = (typeof SEXES)[number];

/** Durations of the power profile: 5 s, 1 min, 5 min and functional threshold. */
export const DURATIONS = ['ft', 'm5', 'm1', 's5'] as const;
export type Duration = (typeof DURATIONS)[number];

/** World champion / world record holder, W/kg (current TrainingPeaks version). */
const TOP: Record<Sex, Record<Duration, number>> = {
  m: { s5: 25.18, m1: 11.5, m5: 7.6, ft: 6.6 },
  f: { s5: 19.42, m1: 9.29, m5: 6.74, ft: 5.69 },
};
/** Average untrained person, W/kg. */
const UNTRAINED: Record<Sex, Record<Duration, number>> = {
  m: { s5: 11.26, m1: 6.1, m5: 2.74, ft: 2.22 },
  f: { s5: 9.29, m1: 5.03, m5: 2.26, ft: 1.83 },
};

/** Row of the untrained anchor and the last row of the chart. */
export const UNTRAINED_ROW = 46;
export const LAST_ROW = 56;

export function anchors(sex: Sex, dur: Duration): { top: number; untrained: number } {
  return { top: TOP[sex][dur], untrained: UNTRAINED[sex][dur] };
}

/** Value of row i (0 = world champion, 46 = average untrained, 56 = bottom of the chart). */
export function rowValue(i: number, sex: Sex, dur: Duration): number {
  const top = TOP[sex][dur];
  return top - (i * (top - UNTRAINED[sex][dur])) / UNTRAINED_ROW;
}

/** Categories from the top of the chart down. */
export const CATEGORIES = ['world', 'exceptional', 'excellent', 'veryGood', 'good', 'moderate', 'fair', 'novice2', 'novice1'] as const;
export type Category = (typeof CATEGORIES)[number];

/**
 * Brackets span 9 rows and overlap by 3. We give each value one label: the
 * middle row of each overlap (printed bold on Coggan's chart) is the lower
 * edge of the higher category. Our rule, not Coggan's.
 */
export const BOLD_ROWS = [7, 13, 19, 25, 31, 37, 43, 49] as const;

/** Lower edge in W/kg of every category except the last, unrounded. */
export function categoryEdges(sex: Sex, dur: Duration): number[] {
  return BOLD_ROWS.map((r) => rowValue(r, sex, dur));
}

export interface Classification {
  category: Category;
  index: number;
  /** Lower edge of this category in W/kg (null for the lowest category). */
  lo: number | null;
  /** Lower edge of the next higher category (null for the top category). */
  hi: number | null;
  /** Above the world-record anchor: still world class, but worth a second look. */
  aboveTop: boolean;
}

/**
 * Category for a W/kg value. Compared against the unrounded edges: rounding the
 * edges to two decimals moves riders who sit right on them into the wrong band.
 */
export function classify(wkg: number, sex: Sex, dur: Duration): Classification {
  const edges = categoryEdges(sex, dur);
  let index = edges.findIndex((e) => wkg >= e);
  if (index < 0) index = CATEGORIES.length - 1;
  return {
    category: CATEGORIES[index],
    index,
    lo: index < edges.length ? edges[index] : null,
    hi: index > 0 ? edges[index - 1] : null,
    aboveTop: wkg > TOP[sex][dur],
  };
}

export function wattsPerKg(watts: number, kg: number): number {
  return watts / kg;
}

/** Smallest whole-watt power that reaches `edge` W/kg at this weight. */
export function wattsForEdge(edge: number, kg: number): number {
  return Math.ceil(edge * kg - 1e-9);
}

/** Accepted inputs. Power per duration follows the research file, section 2.4. */
export const KG_MIN = 30;
export const KG_MAX = 150;
export const POWER_RANGE: Record<Duration, [number, number]> = {
  ft: [30, 600],
  m5: [30, 700],
  m1: [30, 1200],
  s5: [30, 2500],
};
/** Slider range per duration (the field accepts the full POWER_RANGE). */
export const SLIDER_RANGE: Record<Duration, [number, number, number]> = {
  ft: [50, 500, 5],
  m5: [80, 600, 5],
  m1: [150, 1000, 10],
  s5: [200, 2000, 10],
};
/** Default power per duration on first load. */
export const POWER_DEFAULT: Record<Duration, number> = { ft: 250, m5: 300, m1: 500, s5: 1000 };
