import { config } from '../config';

// Formats the prices of both tiers (ENDURE Core and ENDURE Premium) from
// `config.pricing` for display.

type Lang = 'en' | 'de';
export type Tier = 'core' | 'premium';

export interface TierPricing {
  monthly: number;
  annual: number;
  /** "$7.99" / "7,99 €" */
  monthlyLabel: string;
  annualLabel: string;
  /** Annual price spread over twelve months, rounded down to the cent. */
  annualPerMonthLabel: string;
  /** Saving of the annual price against twelve monthly payments, in percent. */
  savePercent: number;
}

export interface Pricing {
  currency: string;
  core: TierPricing;
  premium: TierPricing;
}

export function getPricing(lang: Lang): Pricing {
  const p = config.pricing[lang];
  const fmt = new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-US', { style: 'currency', currency: p.currency });
  const tier = (t: { monthly: number; annual: number }): TierPricing => ({
    monthly: t.monthly,
    annual: t.annual,
    monthlyLabel: fmt.format(t.monthly),
    annualLabel: fmt.format(t.annual),
    annualPerMonthLabel: fmt.format(Math.floor((t.annual / 12) * 100) / 100),
    savePercent: Math.round((1 - t.annual / (t.monthly * 12)) * 100),
  });
  return { currency: p.currency, core: tier(p.core), premium: tier(p.premium) };
}

/**
 * Fills the price placeholders of a translation string:
 * `{coreMonthly}`, `{coreAnnual}`, `{coreAnnualPerMonth}`, `{coreSave}` and the same
 * four with `premium`.
 */
export function withPrices(text: string, lang: Lang): string {
  const p = getPricing(lang);
  return text
    .replaceAll('{coreMonthly}', p.core.monthlyLabel)
    .replaceAll('{coreAnnualPerMonth}', p.core.annualPerMonthLabel)
    .replaceAll('{coreAnnual}', p.core.annualLabel)
    .replaceAll('{coreSave}', String(p.core.savePercent))
    .replaceAll('{premiumMonthly}', p.premium.monthlyLabel)
    .replaceAll('{premiumAnnualPerMonth}', p.premium.annualPerMonthLabel)
    .replaceAll('{premiumAnnual}', p.premium.annualLabel)
    .replaceAll('{premiumSave}', String(p.premium.savePercent));
}
