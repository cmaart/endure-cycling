// Steady-state cycling power model (Martin et al. 1998, J Appl Biomech 14:276-291).
// Shared by the power calculator, the climb calculator and the build-time
// reference tables, so the numbers on the page and in the widget always agree.
// Every constant and default is sourced in docs/research/calculators-physics.md.

export const G = 9.80665;

export type PositionKey = 'city' | 'mtb' | 'tops' | 'hoods' | 'drops' | 'aero';
export type TyreKey = 'race' | 'training' | 'gravel' | 'mtb' | 'city';
export type SurfaceKey = 'smooth' | 'rough' | 'cobbles' | 'gravel';
export type DriveKey = 'der' | 'hub' | 'single';

export interface Position {
  /** Drag area in m² for the reference rider (1.78 m, 75 kg), pedalling, bike included. */
  cda: number;
  /** Preset bike mass in kg when the rider picks this position. */
  bike: number;
  tyre: TyreKey;
  drive: DriveKey;
  /** Torso angle in degrees and hand position, only for the little rider icon. */
  icon: { angle: number; hand: [number, number] };
}

export const POSITIONS: Record<PositionKey, Position> = {
  city: { cda: 0.55, bike: 16, tyre: 'city', drive: 'hub', icon: { angle: 76, hand: [45, 5] } },
  mtb: { cda: 0.36, bike: 12, tyre: 'mtb', drive: 'der', icon: { angle: 52, hand: [51, 10] } },
  tops: { cda: 0.4, bike: 8.5, tyre: 'race', drive: 'der', icon: { angle: 48, hand: [49, 12] } },
  hoods: { cda: 0.36, bike: 8.5, tyre: 'race', drive: 'der', icon: { angle: 38, hand: [53, 13] } },
  drops: { cda: 0.3, bike: 8.5, tyre: 'race', drive: 'der', icon: { angle: 26, hand: [52, 18] } },
  aero: { cda: 0.25, bike: 9, tyre: 'race', drive: 'der', icon: { angle: 12, hand: [55, 10] } },
};
export const POSITION_KEYS = Object.keys(POSITIONS) as PositionKey[];

/** Rolling resistance coefficient on smooth asphalt. */
export const TYRES: Record<TyreKey, number> = { race: 0.0032, training: 0.0055, gravel: 0.006, mtb: 0.007, city: 0.0075 };
export const TYRE_KEYS = Object.keys(TYRES) as TyreKey[];

/** Multiplier on Crr. Everything except smooth asphalt rests on thin evidence and is labelled an estimate. */
export const SURFACES: Record<SurfaceKey, { factor: number; estimate: boolean }> = {
  smooth: { factor: 1, estimate: false },
  rough: { factor: 1.4, estimate: true },
  cobbles: { factor: 1.7, estimate: true },
  gravel: { factor: 2, estimate: true },
};
export const SURFACE_KEYS = Object.keys(SURFACES) as SurfaceKey[];

/** Drivetrain efficiency (Kyle & Berto 2001, Martin 1998). */
export const DRIVES: Record<DriveKey, number> = { der: 0.975, hub: 0.955, single: 0.98 };
export const DRIVE_KEYS = Object.keys(DRIVES) as DriveKey[];

/** Air density from ISA pressure at the altitude and the entered temperature (dry air). */
export function airDensity(tempC: number, altitudeM: number): number {
  const p = 101325 * Math.pow(1 - 2.25577e-5 * altitudeM, 5.25588);
  return p / (287.05 * (tempC + 273.15));
}

/** Projected frontal area (Bassett et al. 1999), used only as a ratio to scale CdA with body size. */
export function frontalArea(heightM: number, massKg: number): number {
  return 0.0293 * Math.pow(heightM, 0.725) * Math.pow(massKg, 0.425) + 0.0604;
}
const AREF = frontalArea(1.78, 75);

export interface RiderSetup {
  rider: number; // kg
  height: number; // cm
  bike: number; // kg
  pos: PositionKey;
  tyre: TyreKey;
  surface: SurfaceKey;
  drive: DriveKey;
  grade: number; // %
  wind: number; // km/h, + headwind
  temp: number; // °C
  alt: number; // m
  cda?: number; // custom m², 0 or undefined = from position
  crr?: number; // custom, 0 or undefined = from tyre
}

/** Resolved physical parameters for one stretch of road. */
export interface Conditions {
  cda: number;
  crr: number;
  mass: number;
  eta: number;
  rho: number;
  theta: number;
  wind: number; // m/s
}

export function scaledCda(base: number, heightCm: number, massKg: number): number {
  return (base * frontalArea(heightCm / 100, massKg)) / AREF;
}

export function conditions(s: RiderSetup, overrides: Partial<{ pos: PositionKey; grade: number; alt: number; temp: number }> = {}): Conditions {
  const pos = overrides.pos ?? s.pos;
  const grade = overrides.grade ?? s.grade;
  return {
    cda: s.cda && s.cda > 0 && !overrides.pos ? s.cda : scaledCda(POSITIONS[pos].cda, s.height, s.rider),
    crr: (s.crr && s.crr > 0 ? s.crr : TYRES[s.tyre]) * SURFACES[s.surface].factor,
    mass: s.rider + s.bike,
    eta: DRIVES[s.drive],
    rho: airDensity(overrides.temp ?? s.temp, overrides.alt ?? s.alt),
    theta: Math.atan(grade / 100),
    wind: s.wind / 3.6,
  };
}

export interface PowerParts {
  air: number;
  roll: number;
  grav: number;
  bear: number;
  wheel: number;
  /** Power at the pedals, 0 when the bike coasts. */
  rider: number;
  drive: number;
}

/** Power split at ground speed v (m/s). */
export function powerParts(c: Conditions, v: number): PowerParts {
  const va = v + c.wind;
  const air = 0.5 * c.rho * c.cda * va * Math.abs(va) * v;
  const roll = c.mass * G * c.crr * Math.cos(c.theta) * v;
  const grav = c.mass * G * Math.sin(c.theta) * v;
  const bear = v * (91 + 8.7 * v) * 1e-3; // wheel bearings, Martin 1998 after Dahn 1991
  const wheel = air + roll + grav + bear;
  const rider = wheel > 0 ? wheel / c.eta : 0;
  return { air, roll, grav, bear, wheel, rider, drive: rider > 0 ? rider - wheel : 0 };
}

/**
 * Ground speed (m/s) for pedal power P. For P > 0 the positive branch of P(v)
 * is strictly increasing, so bisection on 0-40 m/s finds the one root; for
 * P = 0 it returns the coasting speed (0 on flat or uphill roads).
 */
export function speedFor(c: Conditions, power: number): number {
  const target = power * c.eta;
  let lo = 0;
  let hi = 40;
  if (powerParts(c, hi).wheel < target) return hi;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (powerParts(c, mid).wheel < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
