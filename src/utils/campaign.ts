import { config } from '../config';

export interface Campaign {
  code: string;
  days: number;
}

/**
 * The Trial Code the homepage advertises, or null while no campaign runs
 * (`config.homeCampaign`). A code missing from `config.trialCodes` counts as
 * no campaign, so the site never shows a code without its number of days.
 */
export function getCampaign(): Campaign | null {
  const code = config.homeCampaign;
  if (!code) return null;
  const days = config.trialCodes[code];
  return days ? { code, days } : null;
}

/** Fills `{days}` and `{code}` in a campaign string. */
export function withCampaign(text: string, campaign: Campaign): string {
  return text.replaceAll('{days}', String(campaign.days)).replaceAll('{code}', campaign.code);
}
