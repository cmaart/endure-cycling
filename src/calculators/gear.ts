// Gear and cadence maths for the gear calculator (Sheldon Brown,
// sheldonbrown.com/gain.html) plus its tyre, chainset and cassette presets.
// Pure functions without DOM, shared by the widget and the build-time tables,
// so the numbers in the article and in the widget always agree. Formulas, tyre
// circumferences, defaults and test cases: docs/research/calculators-physics.md
// §3 and §4.2.
import { conditions, powerParts, speedFor, type Conditions, type RiderSetup, type TyreKey } from './physics';

const MM_PER_INCH = 25.4;

/** Defaults (research §3.3, our choice). Tyre is an ISO key of TYRE_SIZES. */
export const GEAR_DEFAULTS = { ring: 50, cog: 17, tyre: '28-622', cadence: 90, crank: 172.5 } as const;

/** Input ranges. Circumference range is our choice: 16" folding wheels up to 29" MTB. */
export const GEAR_LIMITS = {
  ring: [20, 62],
  cog: [9, 52],
  cadence: [30, 150],
  crank: [150, 185],
  circ: [900, 2600],
} as const satisfies Record<string, readonly [number, number]>;

// ---------------------------------------------------------------- tyres

export type TyreGroup = 'road' | 'gravel' | 'mtb';

export interface TyreSize {
  /** ISO 5775 / ETRTO designation (width-BSD in mm), also the key. */
  iso: string;
  /** Traditional name printed next to the ISO size. */
  name: string;
  group: TyreGroup;
  /** Rolling circumference in mm. */
  circ: number;
  /** 'formula' = π · (BSD + 2 · width); 'cateye' = CatEye's measured table. */
  source: 'formula' | 'cateye';
}

/** Sheldon Brown's estimate: outside diameter ≈ BSD + 2 × tyre width. */
export function circumferenceMm(bsd: number, widthMm: number): number {
  return Math.PI * (bsd + 2 * widthMm);
}

const formula = (width: number, bsd: number, name: string, group: TyreGroup): TyreSize => ({
  iso: `${width}-${bsd}`,
  name,
  group,
  circ: circumferenceMm(bsd, width),
  source: 'formula',
});
const cateye = (iso: string, name: string, circ: number): TyreSize => ({ iso, name, group: 'mtb', circ, source: 'cateye' });

/**
 * Road and gravel sizes use the formula, which matches CatEye's table within
 * about 1 %. MTB tyres measure smaller than their nominal width, so they use
 * CatEye's measured values (research §3.2).
 */
export const TYRE_SIZES: TyreSize[] = [
  formula(23, 622, '700 × 23c', 'road'),
  formula(25, 622, '700 × 25c', 'road'),
  formula(28, 622, '700 × 28c', 'road'),
  formula(30, 622, '700 × 30c', 'road'),
  formula(32, 622, '700 × 32c', 'road'),
  formula(25, 571, '650 × 25C', 'road'),
  formula(35, 622, '700 × 35c', 'gravel'),
  formula(38, 622, '700 × 38c', 'gravel'),
  formula(40, 622, '700 × 40c', 'gravel'),
  formula(42, 622, '700 × 42c', 'gravel'),
  formula(45, 622, '700 × 45c', 'gravel'),
  formula(47, 622, '700 × 47c', 'gravel'),
  formula(50, 622, '700 × 50c', 'gravel'),
  formula(40, 584, '650 × 38B', 'gravel'),
  cateye('54-622', '29 × 2.1', 2288),
  cateye('60-622', '29 × 2.3', 2326),
  cateye('50-584', '27.5 × 1.95', 2090),
  cateye('54-584', '27.5 × 2.1', 2148),
  cateye('57-584', '27.5 × 2.25', 2182),
  cateye('50-559', '26 × 1.95', 2050),
  cateye('54-559', '26 × 2.1', 2068),
  cateye('58-559', '26 × 2.35', 2083),
];
export const TYRE_GROUPS: TyreGroup[] = ['road', 'gravel', 'mtb'];

export function tyreSize(iso: string): TyreSize | undefined {
  return TYRE_SIZES.find((t) => t.iso === iso);
}

/** Rolling-resistance category of physics.ts for a tyre group (custom sizes count as road). */
export function physicsTyre(group: TyreGroup | undefined): TyreKey {
  return group === 'gravel' ? 'gravel' : group === 'mtb' ? 'mtb' : 'race';
}

// ---------------------------------------------------------- drivetrains

export interface Chainset {
  key: string;
  /** Chainrings, largest first. */
  rings: number[];
  tag?: 'standard' | 'semiCompact' | 'compact';
}

export const CHAINSETS: Chainset[] = [
  { key: '53-39', rings: [53, 39], tag: 'standard' },
  { key: '52-36', rings: [52, 36], tag: 'semiCompact' },
  { key: '50-34', rings: [50, 34], tag: 'compact' },
  { key: '48-35', rings: [48, 35] },
  { key: '46-30', rings: [46, 30] },
  { key: '42', rings: [42] },
  { key: '40', rings: [40] },
  { key: '38', rings: [38] },
  { key: '34', rings: [34] },
  { key: '32', rings: [32] },
];

export interface Cassette {
  key: string;
  speeds: number;
  /** Cogs, smallest first. */
  cogs: number[];
}

/**
 * Cog sequences as the makers publish them (checked 2026-12-01): Shimano
 * CS-R7000/R8000 11-speed (11-28, 11-32), CS-R8100 12-speed (11-30, 11-34),
 * SRAM XG-1270 (10-33), XG-1271 XPLR (10-44), XG-1295 Eagle (10-52).
 */
export const CASSETTES: Cassette[] = [
  { key: '11-28', speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 23, 25, 28] },
  { key: '11-30', speeds: 12, cogs: [11, 12, 13, 14, 15, 16, 17, 19, 21, 24, 27, 30] },
  { key: '11-32', speeds: 11, cogs: [11, 12, 13, 14, 16, 18, 20, 22, 25, 28, 32] },
  { key: '11-34', speeds: 12, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30, 34] },
  { key: '10-33', speeds: 12, cogs: [10, 11, 12, 13, 14, 15, 17, 19, 21, 24, 28, 33] },
  { key: '10-44', speeds: 12, cogs: [10, 11, 13, 15, 17, 19, 21, 24, 28, 32, 38, 44] },
  { key: '10-52', speeds: 12, cogs: [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 42, 52] },
];

export const DRIVE_DEFAULTS = { chainset: '50-34', cassette: '11-34' } as const;

/**
 * "50/34", "50-34", "11, 12, 13" → sorted unique tooth counts inside the
 * allowed range. Rings come back largest first, cogs smallest first.
 */
export function parseTeeth(s: string, kind: 'ring' | 'cog'): number[] {
  const [min, max] = GEAR_LIMITS[kind];
  const n = String(s)
    .split(/[^0-9]+/)
    .filter(Boolean)
    .map(Number)
    .filter((x) => Number.isInteger(x) && x >= min && x <= max);
  const uniq = [...new Set(n)].sort((a, b) => (kind === 'ring' ? b - a : a - b));
  return uniq.slice(0, kind === 'ring' ? 3 : 14);
}

/** Matches a tooth list against the presets, so shared links show the preset name. */
export function chainsetKey(rings: number[]): string | undefined {
  return CHAINSETS.find((c) => c.rings.join('-') === rings.join('-'))?.key;
}
export function cassetteKey(cogs: number[]): string | undefined {
  return CASSETTES.find((c) => c.cogs.join('-') === cogs.join('-'))?.key;
}

// ---------------------------------------------------------------- gears

export interface GearResult {
  ratio: number;
  /** Metres travelled per crank revolution. */
  development: number;
  /** Ratio × wheel diameter in inches (actual diameter, not the nominal 27"). */
  gearInches: number;
  /** Sheldon Brown: wheel radius ÷ crank length × ratio. */
  gainRatio: number;
  /** Speed in m/s at the given cadence. */
  speed: number;
}

export function development(ring: number, cog: number, circMm: number): number {
  return (ring / cog) * (circMm / 1000);
}

/** Speed in m/s for a gear at a cadence in rpm. */
export function gearSpeed(ring: number, cog: number, circMm: number, rpm: number): number {
  return (development(ring, cog, circMm) * rpm) / 60;
}

/** Cadence in rpm that a speed in m/s takes in a gear. */
export function cadenceAt(speed: number, ring: number, cog: number, circMm: number): number {
  return (speed * 60) / development(ring, cog, circMm);
}

export function gear(ring: number, cog: number, circMm: number, crankMm: number, rpm: number): GearResult {
  const ratio = ring / cog;
  const diameterMm = circMm / Math.PI;
  return {
    ratio,
    development: development(ring, cog, circMm),
    gearInches: (ratio * diameterMm) / MM_PER_INCH,
    gainRatio: (diameterMm / 2 / crankMm) * ratio,
    speed: gearSpeed(ring, cog, circMm, rpm),
  };
}

/** Smallest ring with the largest cog. */
export function lowestGear(rings: number[], cogs: number[]): [number, number] {
  return [Math.min(...rings), Math.max(...cogs)];
}

/** Ring with the smallest cog. */
export function highestGear(rings: number[], cogs: number[]): [number, number] {
  return [Math.max(...rings), Math.min(...cogs)];
}

// -------------------------------------------------- climbing in low gear

export interface ClimbCheck {
  /** Steady speed in m/s at the given power (physics.ts). */
  speed: number;
  /** Cadence in the lowest gear at that speed. */
  cadence: number;
  ok: boolean;
  /** Pedal power that turns the minimum cadence in the lowest gear. */
  powerForMin: number;
  /** Largest ratio that still allows the minimum cadence at the given power. */
  ratioNeeded: number;
}

/**
 * Can the rider hold `minRpm` in the lowest gear at `power` watts? Speed comes
 * from the Martin model in physics.ts with the road conditions in `c`.
 */
export function climbCheck(c: Conditions, power: number, ring: number, cog: number, circMm: number, minRpm: number): ClimbCheck {
  const speed = speedFor(c, power);
  const cadence = cadenceAt(speed, ring, cog, circMm);
  const vMin = gearSpeed(ring, cog, circMm, minRpm);
  return {
    speed,
    cadence,
    ok: cadence >= minRpm,
    powerForMin: powerParts(c, vMin).rider,
    ratioNeeded: (speed * 60) / minRpm / (circMm / 1000),
  };
}

/**
 * Steepest gradient (%) on which `power` still turns `minRpm` in the gear.
 * Cadence falls as the road gets steeper, so bisection on 0-40 % finds it;
 * 0 when even the flat is too slow.
 */
export function maxGrade(setup: RiderSetup, power: number, ring: number, cog: number, circMm: number, minRpm: number): number {
  const rpmAt = (grade: number) => cadenceAt(speedFor(conditions({ ...setup, grade }), power), ring, cog, circMm);
  let lo = 0;
  let hi = 40;
  if (rpmAt(lo) < minRpm) return 0;
  if (rpmAt(hi) >= minRpm) return hi;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (rpmAt(mid) >= minRpm) lo = mid;
    else hi = mid;
  }
  return lo;
}

/** Smallest whole cog that gives at most `ratio` with `ring` (round up: fewer teeth would be too hard). */
export function cogFor(ring: number, ratio: number): number {
  return ratio > 0 ? Math.ceil(ring / ratio - 1e-9) : Infinity;
}
