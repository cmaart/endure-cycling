// Climb model on top of physics.ts: a climb is cut into its published per-km
// stretches, each ridden at the same power with its own gradient and air
// density. Climb data and sources: docs/research/climbs.md.
import { airDensity, conditions, speedFor, type RiderSetup } from './physics';
import climbsData from '../data/climbs.json';

export interface Climb {
  slug: string;
  name: { en: string; de: string };
  /** Start town, local spelling (German page) and English page spelling. */
  start: string;
  startEn: string;
  region: { en: string; de: string };
  country: string;
  lengthKm: number;
  gainM: number;
  avgGradePct: number;
  maxGradePct?: number;
  startAltM: number;
  topAltM: number;
  /** Per-km average gradients in %, null when no surveyed profile exists. */
  kmGrades: number[] | null;
  /** Length of an odd first piece in km (profiles counted down to the summit). */
  firstKmLength?: number;
  /** Length of an odd last piece in km. */
  lastKmLength?: number;
  sources: string[];
}

export const CLIMBS = climbsData as Climb[];

export interface Segment {
  len: number; // m
  grade: number; // %
  alt0: number;
  alt1: number;
}

/** Descents inside a climb: same power, but never faster than this (hairpins, traffic). */
export const MAX_DESCENT_SPEED = 50 / 3.6;

export function segments(cl: Pick<Climb, 'lengthKm' | 'gainM' | 'startAltM' | 'kmGrades' | 'firstKmLength' | 'lastKmLength'>): Segment[] {
  const L = cl.lengthKm * 1000;
  const H = cl.gainM;
  if (cl.kmGrades && cl.kmGrades.length) {
    const n = cl.kmGrades.length;
    const lens = cl.kmGrades.map((_, i) => {
      if (i === 0 && cl.firstKmLength) return cl.firstKmLength * 1000;
      if (i === n - 1 && cl.lastKmLength) return cl.lastKmLength * 1000;
      if (i === n - 1 && !cl.firstKmLength) return (cl.lengthKm - (n - 1)) * 1000;
      return 1000;
    });
    // Scale the rounded per-km gradients so they add up to the published gain.
    const raw = cl.kmGrades.reduce((a, g, i) => a + lens[i] * Math.sin(Math.atan(g / 100)), 0);
    const k = raw > 0 && Math.abs(H / raw - 1) < 0.1 ? H / raw : 1;
    let alt = cl.startAltM;
    return cl.kmGrades.map((g, i) => {
      const grade = g * k;
      const rise = lens[i] * Math.sin(Math.atan(grade / 100));
      const seg = { len: lens[i], grade, alt0: alt, alt1: alt + rise };
      alt += rise;
      return seg;
    });
  }
  const grade = (100 * H) / Math.sqrt(Math.max(1, L * L - H * H));
  return [{ len: L, grade, alt0: cl.startAltM, alt1: cl.startAltM + H }];
}

export interface Split extends Segment {
  v: number; // m/s
  dt: number; // s
  t: number; // cumulative s
}

export interface RideResult {
  time: number;
  gain: number;
  splits: Split[];
}

/** Temperature falls with the ISA lapse rate from the start of the climb. */
export function tempAt(startTemp: number, startAlt: number, alt: number): number {
  return startTemp - 0.0065 * (alt - startAlt);
}

export function rideClimb(setup: RiderSetup, segs: Segment[], power: number): RideResult {
  const startAlt = segs[0]?.alt0 ?? 0;
  let t = 0;
  const splits = segs.map((sg) => {
    const mid = (sg.alt0 + sg.alt1) / 2;
    const c = conditions(setup, { grade: sg.grade, alt: mid, temp: tempAt(setup.temp, startAlt, mid) });
    let v = speedFor(c, power);
    if (sg.grade < 0) v = Math.min(v, MAX_DESCENT_SPEED);
    const dt = v > 0 ? sg.len / v : Infinity;
    t += dt;
    return { ...sg, v, dt, t };
  });
  return { time: t, gain: segs.reduce((a, x) => a + x.alt1 - x.alt0, 0), splits };
}

/** Power that rides the climb in `target` seconds, NaN when even 1500 W is too slow. */
export function powerForTime(setup: RiderSetup, segs: Segment[], target: number): number {
  let lo = 1;
  let hi = 1500;
  if (rideClimb(setup, segs, hi).time > target) return NaN;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (rideClimb(setup, segs, mid).time > target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export { airDensity };
