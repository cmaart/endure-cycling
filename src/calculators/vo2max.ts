// VO2max estimated from 5-minute power for /calculators/vo2max/. Pure
// functions, no DOM. Values and test cases: docs/research/calculators-physiology.md,
// section 4.

/** Sitko et al. 2022: VO2max (mL/kg/min) = 16.6 + 8.87 × (best 5-min power / body weight). */
export const SITKO = { a: 16.6, b: 8.87 };

/**
 * External validation, Borszcz et al. 2024 (49 trained male cyclists):
 * predicted − measured had a mean of −6.6 mL/kg/min and 95 % limits of
 * agreement from −17.2 to +3.8. The formula reads low on average.
 */
export const BORSZCZ = { bias: -6.6, loaLow: -17.2, loaHigh: 3.8, n: 49 };

/** Sitko's sample: 46 road cyclists, VO2max 61.1 ± 9.1 mL/kg/min, age 38 ± 9. */
export const SITKO_SAMPLE = { n: 46, mean: 61.1, sd: 9.1, age: 38 };

/** W/kg band: no result below MIN, a warning below EXTRAPOLATE (outside Sitko's sample), no result above MAX. */
export const WKG = {
  min: 1.5,
  extrapolate: 3.0,
  /** Coggan's men's world-record anchor for 5 minutes. */
  max: 7.6,
};
export const LIMITS = { power: [50, 700], kg: [30, 150] } as const;

export function vo2maxSitko(power5: number, kg: number): number {
  return SITKO.a + SITKO.b * (power5 / kg);
}

/** mL/kg/min to L/min. */
export function litres(vo2: number, kg: number): number {
  return (vo2 * kg) / 1000;
}

/**
 * Where a lab test would likely land, given the estimate. measured =
 * predicted − (predicted − measured), so the band runs from predicted − 3.8
 * to predicted + 17.2, with the average case at predicted + 6.6.
 */
export function labRange(predicted: number) {
  return {
    typical: predicted - BORSZCZ.bias,
    low: predicted - BORSZCZ.loaHigh,
    high: predicted - BORSZCZ.loaLow,
  };
}

/**
 * ACSM leg-cycling equation in watts: VO2 = 10.8 × W/kg + 7 (1 W ≈ 6 kg·m/min).
 * Meant for steady riding at 50–200 W. Used in the copy as an explainer only,
 * never as a second result.
 */
export function acsmVo2(wkg: number, factor = 10.8): number {
  return factor * wkg + 7;
}

export type Vo2Status = 'ok' | 'extrapolate' | 'low' | 'high' | 'invalid';

export interface Vo2Result {
  status: Vo2Status;
  wkg: number;
  vo2: number;
  litres: number;
  lab: ReturnType<typeof labRange>;
}

export function estimate(power5: number, kg: number): Vo2Result {
  const valid =
    Number.isFinite(power5) && Number.isFinite(kg) &&
    power5 >= LIMITS.power[0] && power5 <= LIMITS.power[1] && kg >= LIMITS.kg[0] && kg <= LIMITS.kg[1];
  const wkg = valid ? power5 / kg : NaN;
  const vo2 = valid ? vo2maxSitko(power5, kg) : NaN;
  const status: Vo2Status = !valid ? 'invalid' : wkg < WKG.min ? 'low' : wkg > WKG.max ? 'high' : wkg < WKG.extrapolate ? 'extrapolate' : 'ok';
  return { status, wkg, vo2, litres: litres(vo2, kg), lab: labRange(vo2) };
}
