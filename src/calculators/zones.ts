// Power zones from FTP (Coggan's seven training levels) and FTP from a field
// test. Pure functions, no DOM. Values and sources:
// docs/research/calculators-physiology.md, section 1.

/** Upper bound of zones 1 to 5 in % of FTP. Zone 6 is open-ended, zone 7 has no % at all. */
export const ZONE_UPPER_PCT = [55, 75, 90, 105, 120] as const;

/** Sweet spot in % of FTP: an overlay on upper zone 3 and lower zone 4, not a zone of its own. */
export const SWEET_SPOT_PCT = [88, 94] as const;

/** Display-only ceiling for zone 6 (a convention some apps use, not Coggan's). */
export const ZONE6_DISPLAY_CAP_PCT = 150;

export const ZONE_KEYS = ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7'] as const;
export type ZoneKey = (typeof ZONE_KEYS)[number];

/** Zone colours, light to dark: the order of the zones is the order of intensity. */
export const ZONE_COLORS: Record<ZoneKey, string> = {
  z1: '#DCDCD7',
  z2: '#F2D3C3',
  z3: '#EBB196',
  z4: '#E28A62',
  z5: '#C2552B',
  z6: '#8E3A1A',
  z7: '#16181D',
};

/** Percentages as Coggan prints them, made contiguous: ≤ 55, 56–75, 76–90, 91–105, 106–120, > 120. */
export interface ZonePct {
  from?: number;
  to?: number;
  above?: number;
}
export const ZONE_PCT: Record<ZoneKey, ZonePct | null> = {
  z1: { to: 55 },
  z2: { from: 56, to: 75 },
  z3: { from: 76, to: 90 },
  z4: { from: 91, to: 105 },
  z5: { from: 106, to: 120 },
  z6: { above: 120 },
  z7: null,
};

export interface Zone {
  key: ZoneKey;
  /** Lowest watt value in the zone; null for zone 7 (not set by % of FTP). */
  lo: number | null;
  /** Highest watt value; null when the zone has no upper bound. */
  hi: number | null;
}

/** Round half up to whole watts. The epsilon absorbs float noise such as 137.49999999. */
export function roundW(x: number): number {
  return Math.floor(x + 0.5 + 1e-9);
}

/**
 * Coggan zones in whole watts. Zone n ends at round(FTP × upper %), zone n+1
 * starts one watt higher, so there are no gaps. With `capZone6` the sixth zone
 * ends at 150 % of FTP (display convention only).
 */
export function powerZones(ftp: number, capZone6 = false): Zone[] {
  const ups = ZONE_UPPER_PCT.map((p) => roundW((ftp * p) / 100));
  const zones: Zone[] = ups.map((hi, i) => ({ key: ZONE_KEYS[i], lo: i === 0 ? 0 : ups[i - 1] + 1, hi }));
  zones.push({ key: 'z6', lo: ups[4] + 1, hi: capZone6 ? roundW((ftp * ZONE6_DISPLAY_CAP_PCT) / 100) : null });
  zones.push({ key: 'z7', lo: null, hi: null });
  return zones;
}

/** "≤ 55 %", "56–75 %", "> 120 %"; null for zone 7, which has no percentage. */
export function zonePctLabel(key: ZoneKey): string | null {
  const p = ZONE_PCT[key];
  if (!p) return null;
  if (p.above !== undefined) return `> ${p.above} %`;
  if (p.from === undefined) return `≤ ${p.to} %`;
  return `${p.from}–${p.to} %`;
}

/** "0–138 W", "≥ 301 W"; null for zone 7. */
export function zoneWattLabel(z: Zone): string | null {
  if (z.lo === null) return null;
  return z.hi === null ? `≥ ${z.lo} W` : `${z.lo}–${z.hi} W`;
}

/** Unrounded zone boundaries in watts (55, 75, 90, 105, 120 % of FTP). */
export function rawBounds(ftp: number): number[] {
  return ZONE_UPPER_PCT.map((p) => (ftp * p) / 100);
}

/** Sweet spot in whole watts, both ends rounded to the nearest watt. */
export function sweetSpot(ftp: number): [number, number] {
  return [roundW((ftp * SWEET_SPOT_PCT[0]) / 100), roundW((ftp * SWEET_SPOT_PCT[1]) / 100)];
}

/** Zone that a power in watts falls into (zones 1 to 6). */
export function zoneOf(watts: number, ftp: number): ZoneKey {
  const zones = powerZones(ftp);
  const w = roundW(watts);
  for (const z of zones.slice(0, 5)) if (w <= (z.hi as number)) return z.key;
  return 'z6';
}

// FTP from a field test ------------------------------------------------------

export const TEST_KEYS = ['t20', 'ramp', 't8', 't60'] as const;
export type TestKey = (typeof TEST_KEYS)[number];

export interface TestDef {
  /** Multiplier on the test power. */
  factor: number;
  /** Accepted input range in watts. */
  min: number;
  max: number;
  /** Default input on first load (the test cases from the research file). */
  def: number;
}

export const TESTS: Record<TestKey, TestDef> = {
  t20: { factor: 0.95, min: 50, max: 650, def: 280 }, // mean power of 20 min × 0.95 (Allen & Coggan)
  ramp: { factor: 0.75, min: 80, max: 900, def: 360 }, // best 1-min power × 0.75 (Zwift, TrainerRoad)
  t8: { factor: 0.9, min: 60, max: 700, def: 300 }, // better of two 8-min efforts × 0.90 (CTS)
  t60: { factor: 1, min: 50, max: 600, def: 255 }, // 60-min mean power, the definition of FTP
};

/** Second 8-min effort on first load. */
export const T8_SECOND_DEFAULT = 290;

/** Accepted FTP range in watts; above FTP_WARN the page asks to check the input. */
export const FTP_MIN = 50;
export const FTP_MAX = 600;
export const FTP_WARN = 500;

/** Unrounded FTP from a test. For the 8-min test the better of the two efforts counts (CTS). */
export function ftpFromTest(test: TestKey, p1: number, p2?: number): number {
  const p = test === 't8' && p2 !== undefined ? Math.max(p1, p2) : p1;
  return p * TESTS[test].factor;
}

/** The 8-min variant some apps use: the mean of both efforts × 0.90. For comparison only. */
export function ftpEightAveraged(p1: number, p2: number): number {
  return ((p1 + p2) / 2) * TESTS.t8.factor;
}
