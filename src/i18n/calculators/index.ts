import type { CalculatorContent, CalculatorKey } from './types';
import { cyclingPower } from './cycling-power';
import { climbTime } from './climb-time';
import { gearRatio } from './gear-ratio';
import { powerZones } from './power-zones';
import { wattsPerKg } from './watts-per-kg';
import { heartRateZones } from './heart-rate-zones';
import { vo2max } from './vo2max';

export { calculatorKeys, type CalculatorKey } from './types';

const entries = {
  'cycling-power': cyclingPower,
  'climb-time': climbTime,
  'gear-ratio': gearRatio,
  'power-zones': powerZones,
  'watts-per-kg': wattsPerKg,
  'heart-rate-zones': heartRateZones,
  vo2max,
} satisfies Record<CalculatorKey, unknown>;

/** Same shape as featurePages / guides: `calculatorPages[lang][key]`. Feeds the sitemap lastmod. */
export const calculatorPages = {
  en: Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, v.en])) as Record<CalculatorKey, CalculatorContent>,
  de: Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, v.de])) as Record<CalculatorKey, CalculatorContent>,
};
