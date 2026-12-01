// Heart-rate zones for /calculators/heart-rate-zones/. Pure functions, no DOM.
// Models, values and test cases: docs/research/calculators-physiology.md, section 3.
//
// The method follows what the rider knows:
// - threshold heart rate (LTHR): Friel's cycling zones in % of LTHR
// - resting and maximum heart rate: Karvonen, % of heart-rate reserve
// - only maximum heart rate or age: % of HRmax, the 50/60/70/80/90 % steps
//   watches and bike computers use

export type HrModel = 'lthr' | 'hrr' | 'max';
export type HrFormula = 'tanaka' | 'fox' | 'gellish' | 'nes' | 'gulati';

/** HRmax = a − b × age. Tanaka is the default; the others are shown as a comparison only. */
export const HRMAX_FORMULAS: Record<HrFormula, { a: number; b: number }> = {
  tanaka: { a: 208, b: 0.7 }, // Tanaka, Monahan & Seals 2001
  fox: { a: 220, b: 1 }, // Fox, Naughton & Haskell 1971
  gellish: { a: 207, b: 0.7 }, // Gellish et al. 2007
  nes: { a: 211, b: 0.64 }, // Nes et al. 2013
  gulati: { a: 206, b: 0.88 }, // Gulati et al. 2010, women
};
export const HRMAX_FORMULA_KEYS: HrFormula[] = ['tanaka', 'fox', 'gellish', 'nes', 'gulati'];

/** Standard error of an age formula for one person: 10.8 bpm (Nes et al. 2013), shown as "about ±11". */
export const HRMAX_SEE = 10.8;
/** Cycling HRmax is often about 5 % below running HRmax (Olympiatoppen 2024, citing Millet et al. 2009). */
export const CYCLING_HRMAX_FACTOR = 0.95;

/** Accepted input ranges (bpm, years). */
export const LIMITS = {
  age: [18, 90],
  hrmax: [120, 230],
  hrrest: [30, 100],
  lthr: [100, 210],
} as const;
/** LTHR / HRmax outside this band usually means one of the two values is off. */
export const LTHR_RATIO = [0.8, 0.95] as const;
/** Karvonen needs a real reserve; below this the zones collapse into a few beats. */
export const MIN_RESERVE = 40;

export function hrmaxFromAge(age: number, f: HrFormula = 'tanaka'): number {
  const { a, b } = HRMAX_FORMULAS[f];
  return a - b * age;
}

export function inRange(x: number, [lo, hi]: readonly [number, number]): boolean {
  return Number.isFinite(x) && x >= lo && x <= hi;
}

/** Half-up rounding that ignores float noise (0.7 × 125 is 87.49999… in binary). */
export function roundHalfUp(x: number): number {
  return Math.floor(x + 0.5 + 1e-9);
}

interface Cut {
  /** Boundary in percent of the model's span. */
  p: number;
  /** The lower zone is "below p" (Friel Z1 "< 81 %"), so p itself belongs to the upper zone. */
  strict?: boolean;
}

interface ModelDef {
  keys: string[];
  /** Published percentage range per zone, for display; null = open end. */
  pct: [number | null, number | null][];
  /** Lower edge of zone 1 in %, null when zone 1 is open at the bottom. */
  bottom: number | null;
  cuts: Cut[];
  /** Upper edge of the top zone in %, null when it is open at the top. */
  top: number | null;
}

const FIVE: ModelDef = {
  keys: ['1', '2', '3', '4', '5'],
  pct: [[50, 60], [60, 70], [70, 80], [80, 90], [90, 100]],
  bottom: 50,
  cuts: [{ p: 60 }, { p: 70 }, { p: 80 }, { p: 90 }],
  top: 100,
};

// Friel, "Quick Guide to Setting Zones", TrainingPeaks 2012: cycling zones in % of LTHR.
const FRIEL: ModelDef = {
  keys: ['1', '2', '3', '4', '5a', '5b', '5c'],
  pct: [[null, 81], [81, 89], [90, 93], [94, 99], [100, 102], [103, 106], [106, null]],
  bottom: null,
  // Each boundary sits where the next published zone starts, so the 1 % gaps
  // go to the lower zone and zone 5a starts exactly at threshold (100 %).
  cuts: [{ p: 81, strict: true }, { p: 90, strict: true }, { p: 94, strict: true }, { p: 100, strict: true }, { p: 103, strict: true }, { p: 106 }],
  top: null,
};

export const MODELS: Record<HrModel, ModelDef> = { max: FIVE, hrr: FIVE, lthr: FRIEL };

export interface HrZone {
  key: string;
  /** Displayed bpm, contiguous: each zone starts 1 bpm above the previous one. null = open end. */
  lo: number | null;
  hi: number | null;
  /** Unrounded bpm at the published percentages (for checks against the research). */
  rawLo: number | null;
  rawHi: number | null;
  /** Published percentages. */
  pLo: number | null;
  pHi: number | null;
}

export interface HrInput {
  model: HrModel;
  /** bpm; used by 'max' and 'hrr'. */
  hrmax?: number;
  /** bpm; used by 'hrr'. */
  hrrest?: number;
  /** bpm; used by 'lthr'. */
  lthr?: number;
}

/** Base and span the percentages refer to: HRmax, heart-rate reserve or LTHR. */
export function anchor(input: HrInput): { base: number; span: number } {
  if (input.model === 'lthr') return { base: 0, span: input.lthr ?? NaN };
  if (input.model === 'hrr') return { base: input.hrrest ?? NaN, span: (input.hrmax ?? NaN) - (input.hrrest ?? NaN) };
  return { base: 0, span: input.hrmax ?? NaN };
}

/** Heart rate at p % of the model's span: Karvonen is HRrest + p × (HRmax − HRrest). */
export function bpmAt(input: HrInput, p: number): number {
  const { base, span } = anchor(input);
  return base + (p / 100) * span;
}

/**
 * Zones in bpm. Rounding follows the power-zone convention: the upper bound
 * of a zone is rounded half up and the next zone starts 1 bpm higher, so the
 * 1 % gaps in the published tables (Friel 89 % → 90 %) disappear. A zone
 * published as "below p" (Friel Z1) ends at the last whole bpm under p.
 */
export function zones(input: HrInput): HrZone[] {
  const m = MODELS[input.model];
  const at = (p: number) => bpmAt(input, p);
  const uppers = m.cuts.map((c) => {
    const raw = at(c.p);
    return c.strict ? Math.ceil(raw - 1e-9) - 1 : roundHalfUp(raw);
  });
  return m.keys.map((key, i) => {
    const [pLo, pHi] = m.pct[i];
    const lo = i === 0 ? (m.bottom === null ? null : roundHalfUp(at(m.bottom))) : uppers[i - 1] + 1;
    const hi = i < m.keys.length - 1 ? uppers[i] : m.top === null ? null : roundHalfUp(at(m.top));
    return { key, lo, hi, rawLo: pLo === null ? null : at(pLo), rawHi: pHi === null ? null : at(pHi), pLo, pHi };
  });
}

/** Estimated HRmax from age, rounded to whole bpm, with the ±1 SEE band and the cycling value. */
export function estimateHrmax(age: number) {
  const raw = hrmaxFromAge(age, 'tanaka');
  const bpm = roundHalfUp(raw);
  return {
    raw,
    bpm,
    low: roundHalfUp(raw - HRMAX_SEE),
    high: roundHalfUp(raw + HRMAX_SEE),
    cycling: roundHalfUp(raw * CYCLING_HRMAX_FACTOR),
  };
}
