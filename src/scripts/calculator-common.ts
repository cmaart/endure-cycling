// Client helpers shared by every calculator widget: unit preference, the rider
// profile that prefills all calculators, share links and the sticky result bar.
// Everything stays in the browser (localStorage), nothing is sent anywhere.
import type { Units } from '../calculators/units';

const KEY = 'endure-calc';

export interface Profile {
  units?: Units;
  rider?: number; // kg
  height?: number; // cm
  ftp?: number; // W
  hrmax?: number; // bpm
  hrrest?: number; // bpm
  lthr?: number; // bpm
  age?: number;
}

export function loadProfile(): Profile {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Profile;
  } catch {
    return {};
  }
}

export function saveProfile(patch: Profile): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadProfile(), ...patch }));
  } catch {
    /* private mode or blocked storage: the calculator still works, it just forgets */
  }
}

export function getUnits(): Units {
  return loadProfile().units === 'imperial' ? 'imperial' : 'metric';
}

/** Wires the units toggle in the page header; calls `onChange` now and on every switch. */
export function initUnits(onChange: (u: Units) => void): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-c-units]');
  const apply = (u: Units) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cUnits === u)));
    onChange(u);
  };
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const u = b.dataset.cUnits === 'imperial' ? 'imperial' : 'metric';
      saveProfile({ units: u });
      apply(u);
    })
  );
  apply(getUnits());
}

/** Query parameters of a shared link, read once on load. */
export function sharedParams(): URLSearchParams {
  return new URLSearchParams(window.location.search);
}

export function numParam(p: URLSearchParams, key: string, min: number, max: number): number | undefined {
  const raw = p.get(key);
  if (raw === null) return undefined;
  const x = Number(raw);
  return Number.isFinite(x) && x >= min && x <= max ? x : undefined;
}

export function oneOf<T extends string>(p: URLSearchParams, key: string, allowed: readonly T[]): T | undefined {
  const raw = p.get(key);
  return raw !== null && (allowed as readonly string[]).includes(raw) ? (raw as T) : undefined;
}

/**
 * "Copy link" button: copies the page URL with the current inputs as query
 * parameters. The canonical tag keeps pointing at the bare URL.
 */
export function initShare(root: HTMLElement, getParams: () => Record<string, string | number>): void {
  const btn = root.querySelector<HTMLButtonElement>('[data-c-share]');
  const box = root.querySelector<HTMLInputElement>('[data-c-sharebox]');
  const done = root.querySelector<HTMLElement>('[data-c-copied]');
  if (!btn || !box || !done) return;
  btn.addEventListener('click', async () => {
    const q = new URLSearchParams(Object.entries(getParams()).map(([k, v]) => [k, String(v)]));
    const url = `${window.location.origin}${window.location.pathname}?${q}`;
    box.value = url;
    try {
      await navigator.clipboard.writeText(url);
      box.hidden = true;
      done.hidden = false;
      window.setTimeout(() => (done.hidden = true), 2200);
    } catch {
      box.hidden = false;
      box.select();
    }
    window.gtag?.('event', 'calculator_share', { page_path: window.location.pathname });
  });
}

/** Slim result bar on phones while the inputs are on screen and the result card is not. */
export function initSticky(result: HTMLElement, form: HTMLElement, bar: HTMLElement): void {
  const update = () => {
    const r = result.getBoundingClientRect();
    const f = form.getBoundingClientRect();
    bar.classList.toggle('show', r.bottom < 0 && f.bottom > 120);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

/** Paints the filled part of a range track. */
export function setFill(range: HTMLInputElement): void {
  const min = Number(range.min);
  const max = Number(range.max);
  range.style.setProperty('--fill', `${((Number(range.value) - min) / (max - min)) * 100}%`);
}

/** Text for SVG and HTML strings built in the browser. */
export function esc(x: unknown): string {
  return String(x).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] as string);
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
