/**
 * Copy of the invite landing page (`/invite/?code=<CODE>`), the page an invite
 * link from the app opens. The code comes from the query string and is filled
 * in by the page script; without one the page explains where a code comes from.
 *
 * A link can also carry a Trial Code, a campaign code from `config.trialCodes`
 * (for example from a forum signature or the homepage). The page script then
 * swaps in the `campaign` strings; `{days}` is the code's number of days.
 *
 * The UI names quoted in step 2 ("Have an invite code?", "Invite friends") are
 * the app's own strings (`referralHaveCode`, `settingsInviteTitle`); change
 * them here when they change in the app.
 */
import type { Lang } from '../utils/paths';

export interface InviteStrings {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  headlineHighlight: string;
  intro: string;
  codeLabel: string;
  copy: string;
  copied: string;
  noCode: string;
  badgesNote: string;
  openInApp: string;
  phoneAlt: string;
  stepsTitle: string;
  stepsHighlight: string;
  steps: { n: string; title: string; text: string }[];
  rule: string;
  laterTitle: string;
  laterText: string;
  /** Replaces the strings of the same name when the link carries a Trial Code. */
  campaign: {
    seoTitle: string;
    eyebrow: string;
    headline: string;
    headlineHighlight: string;
    intro: string;
    codeLabel: string;
    stepsHighlight: string;
    steps: { title: string; text: string }[];
  };
}

export const invite: Record<Lang, InviteStrings> = {
  en: {
    seoTitle: 'Your invite to ENDURE: 30 days of Premium free',
    seoDescription:
      'A friend invited you to ENDURE, the AI cycling coach. With their invite code you train 30 days free. No payment details needed.',
    eyebrow: 'INVITE',
    headline: '30 days of ENDURE Premium,',
    headlineHighlight: 'on your friend.',
    intro:
      'A friend invited you to ENDURE, the AI cycling coach for your training indoors and outdoors. With their code you train 30 days free. No payment details needed.',
    codeLabel: 'YOUR INVITE CODE',
    copy: 'Copy code',
    copied: 'Copied',
    noCode: 'This link carries no code. Ask your friend for their 8-character invite code.',
    badgesNote: 'Install the app, then enter the code.',
    openInApp: 'Already installed? Open the code in the app',
    phoneAlt: "ENDURE Today screen with the coach's workout for the day",
    stepsTitle: 'Three steps',
    stepsHighlight: 'to your 30 days.',
    steps: [
      { n: '01', title: 'Install ENDURE', text: 'On iPhone, Android or Windows. Creating an account takes a minute.' },
      {
        n: '02',
        title: 'Enter the code',
        text: 'Tap “Have an invite code?” on the welcome screen, or open Settings and choose “Invite friends”.',
      },
      {
        n: '03',
        title: 'Train for 30 days',
        text: 'Everything is unlocked: the AI coach, training planning, ERG and SIM. The trial ends on its own, and you then choose ENDURE Core, ENDURE Premium or no subscription.',
      },
    ],
    rule: 'A code works for new accounts and while your free trial is still running.',
    laterTitle: 'Your own code comes with the app',
    laterText: 'Invite your training partners later. For each friend who subscribes, you get one month free.',
    campaign: {
      seoTitle: 'Your code for ENDURE: {days} days of Premium free',
      eyebrow: 'TRIAL CODE',
      headline: '{days} days of ENDURE Premium,',
      headlineHighlight: 'free with your code.',
      intro:
        'ENDURE is the AI cycling coach for your training indoors and outdoors. With this code you train {days} days free, in place of the usual 14. No payment details needed.',
      codeLabel: 'YOUR CODE',
      stepsHighlight: 'to your {days} days.',
      steps: [
        { title: 'Install ENDURE', text: 'On iPhone, Android or Windows. Creating an account takes a minute.' },
        {
          title: 'Enter the code',
          text: 'Tap “Have a code?” on the welcome screen. Later you find the field in Settings under Subscription.',
        },
        {
          title: 'Train for {days} days',
          text: 'Everything is unlocked: the AI coach, training planning, ERG and SIM. The trial ends on its own, and you then choose ENDURE Core, ENDURE Premium or no subscription.',
        },
      ],
    },
  },
  de: {
    seoTitle: 'Deine Einladung zu ENDURE: 30 Tage Premium gratis',
    seoDescription:
      'Du wurdest zu ENDURE eingeladen, dem KI-Radcoach. Mit dem Einladungscode testest du 30 Tage gratis. Ohne Zahlungsdaten.',
    eyebrow: 'EINLADUNG',
    headline: '30 Tage ENDURE Premium,',
    headlineHighlight: 'dank deiner Einladung.',
    intro:
      'Du wurdest zu ENDURE eingeladen, dem KI-Radcoach für dein Training drinnen und draußen. Mit dem Code testest du 30 Tage gratis. Ohne Zahlungsdaten.',
    codeLabel: 'DEIN EINLADUNGSCODE',
    copy: 'Code kopieren',
    copied: 'Kopiert',
    noCode: 'Dieser Link enthält keinen Code. Frag nach dem Einladungscode mit 8 Zeichen.',
    badgesNote: 'Installiere die App und gib dann den Code ein.',
    openInApp: 'Schon installiert? Code in der App öffnen',
    phoneAlt: 'ENDURE Heute-Screen mit dem Workout des Coachs für den Tag',
    stepsTitle: 'Drei Schritte',
    stepsHighlight: 'zu deinen 30 Tagen.',
    steps: [
      { n: '01', title: 'ENDURE installieren', text: 'Auf iPhone, Android oder Windows. Das Konto ist in einer Minute angelegt.' },
      {
        n: '02',
        title: 'Code eingeben',
        text: 'Tippe im Willkommens-Screen auf „Hast du einen Einladungscode?“ oder öffne die Einstellungen und wähle „Freunde einladen“.',
      },
      {
        n: '03',
        title: '30 Tage trainieren',
        text: 'Alles ist freigeschaltet: KI-Coach, Trainingsplanung, ERG und SIM. Die Testphase endet von selbst, danach wählst du ENDURE Core, ENDURE Premium oder kein Abo.',
      },
    ],
    rule: 'Ein Code gilt für neue Konten und solange deine Testphase läuft.',
    laterTitle: 'Deinen eigenen Code bekommst du in der App',
    laterText: 'Lade später deine Trainingspartner ein. Für jeden, der abonniert, bekommst du einen Monat gratis.',
    campaign: {
      seoTitle: 'Dein Code für ENDURE: {days} Tage Premium gratis',
      eyebrow: 'AKTIONSCODE',
      headline: '{days} Tage ENDURE Premium,',
      headlineHighlight: 'gratis mit deinem Code.',
      intro:
        'ENDURE ist der KI-Radcoach für dein Training drinnen und draußen. Mit diesem Code testest du {days} Tage gratis statt der üblichen 14. Ohne Zahlungsdaten.',
      codeLabel: 'DEIN CODE',
      stepsHighlight: 'zu deinen {days} Tagen.',
      steps: [
        { title: 'ENDURE installieren', text: 'Auf iPhone, Android oder Windows. Das Konto ist in einer Minute angelegt.' },
        {
          title: 'Code eingeben',
          text: 'Tippe im Willkommens-Screen auf „Hast du einen Code?“. Später findest du das Feld in den Einstellungen unter Abo.',
        },
        {
          title: '{days} Tage trainieren',
          text: 'Alles ist freigeschaltet: KI-Coach, Trainingsplanung, ERG und SIM. Die Testphase endet von selbst, danach wählst du ENDURE Core, ENDURE Premium oder kein Abo.',
        },
      ],
    },
  },
};
