// Unit handling and number formatting for the calculator widgets. Values are
// always stored metric; only inputs and outputs are converted.

export type Units = 'metric' | 'imperial';
export type Lang = 'en' | 'de';
export type UnitKind = 'kmh' | 'km' | 'kg' | 'cm' | 'm' | 'c';

const FACTOR: Record<Exclude<UnitKind, 'c'>, number> = { kmh: 0.621371, km: 0.621371, kg: 2.20462, cm: 0.393701, m: 3.28084 };
const LABEL: Record<UnitKind, [string, string]> = {
  kmh: ['km/h', 'mph'],
  km: ['km', 'mi'],
  kg: ['kg', 'lb'],
  cm: ['cm', 'in'],
  m: ['m', 'ft'],
  c: ['°C', '°F'],
};

export function toDisplay(x: number, kind: UnitKind, units: Units): number {
  if (units === 'metric') return x;
  return kind === 'c' ? (x * 9) / 5 + 32 : x * FACTOR[kind];
}

export function fromDisplay(x: number, kind: UnitKind, units: Units): number {
  if (units === 'metric') return x;
  return kind === 'c' ? ((x - 32) * 5) / 9 : x / FACTOR[kind];
}

export function unitLabel(kind: UnitKind, units: Units): string {
  return LABEL[kind][units === 'metric' ? 0 : 1];
}

/** m/s to km/h or mph. */
export function speedDisplay(v: number, units: Units): number {
  return v * 3.6 * (units === 'metric' ? 1 : 0.621371);
}

export const locale = (lang: Lang) => (lang === 'de' ? 'de-DE' : 'en-US');

export function fmt(x: number, digits: number, lang: Lang): string {
  if (!Number.isFinite(x)) return '–';
  return (x + 0).toLocaleString(locale(lang), { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Accepts "12,5" and "12.5"; thousands separators are not expected in inputs. */
export function parseNumber(s: string): number {
  return parseFloat(String(s).replace(/\s/g, '').replace(',', '.'));
}

/** 2712 s → "45:12", 4000 s → "1:06:40". */
export function hms(t: number): string {
  if (!Number.isFinite(t)) return '–';
  const s = Math.round(t);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`;
}

/** "45:00" → 2700, "1:05:00" → 3900, "45" → 2700 (minutes). */
export function parseTime(s: string): number {
  const p = String(s).trim().split(':').map(Number);
  if (!p.length || p.some((x) => !Number.isFinite(x))) return NaN;
  if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
  if (p.length === 2) return p[0] * 60 + p[1];
  return p[0] * 60;
}
