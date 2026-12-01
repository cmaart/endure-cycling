// Strings every calculator page shares (shell, units toggle, share, hub).

export const calculatorCommon = {
  en: {
    root: 'Calculators',
    unitsLabel: 'Units',
    metric: 'km/h · kg',
    imperial: 'mph · lb',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    shareLabel: 'Link to this result',
    reset: 'Reset',
    advanced: 'Advanced',
    estimate: 'estimate',
    faqTitle: 'Frequently asked questions',
    methodTitle: 'Method and sources',
    checked: 'Values checked on 1 December 2026.',
    moreTitle: 'More calculators',
    railTitle: 'Indoor training with an AI coach',
    coachLine: 'More watts for the same effort: the ENDURE AI coach plans your indoor training day by day.',
    coachLink: '14 days free',
    privacy: 'Runs in your browser. Nothing you enter leaves your device.',
    hub: {
      seoTitle: 'Cycling Calculators: Power, Climbs, Zones, VO2max | ENDURE',
      seoDescription:
        'Free cycling calculators backed by published research: watts to speed, climb times for more than 50 famous climbs, gear ratios, power and heart-rate zones, W/kg and VO2max.',
      h1: 'Cycling calculators',
      lede: 'Seven free calculators for riders who train with power. Every number comes from published studies, and every page names its sources.',
    },
  },
  de: {
    root: 'Rechner',
    unitsLabel: 'Einheiten',
    metric: 'km/h · kg',
    imperial: 'mph · lb',
    copyLink: 'Link kopieren',
    linkCopied: 'Link kopiert',
    shareLabel: 'Link zu diesem Ergebnis',
    reset: 'Zurücksetzen',
    advanced: 'Erweitert',
    estimate: 'Schätzwert',
    faqTitle: 'Häufige Fragen',
    methodTitle: 'Methode und Quellen',
    checked: 'Werte geprüft am 1. Dezember 2026.',
    moreTitle: 'Weitere Rechner',
    railTitle: 'Indoor-Training mit KI-Coach',
    coachLine: 'Mehr Watt bei gleicher Anstrengung: Der KI-Coach von ENDURE plant dein Indoor-Training Tag für Tag.',
    coachLink: '14 Tage gratis',
    privacy: 'Läuft in deinem Browser. Nichts, was du eingibst, verlässt dein Gerät.',
    hub: {
      seoTitle: 'Rad-Rechner: Watt, Anstiege, Zonen, VO2max | ENDURE',
      seoDescription:
        'Kostenlose Rechner fürs Radfahren, gestützt auf veröffentlichte Studien: Watt und Tempo, Fahrzeiten für über 50 bekannte Anstiege, Übersetzung, Leistungs- und Pulszonen, W/kg und VO2max.',
      h1: 'Rechner fürs Radfahren',
      lede: 'Sieben kostenlose Rechner für alle, die mit Leistung trainieren. Jede Zahl stammt aus veröffentlichten Studien, und jede Seite nennt ihre Quellen.',
    },
  },
};

export type CalculatorCommon = (typeof calculatorCommon)['en'];
