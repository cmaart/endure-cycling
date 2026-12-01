import type { CalculatorEntry } from './types';
import { anchors, CATEGORIES, categoryEdges, classify, wattsForEdge, wattsPerKg as wkgOf, type Category } from '../../calculators/wkg';
import { fmt } from '../../calculators/units';
import { localeHref, type Lang } from '../../utils/paths';

// Watts per kilo calculator. Every W/kg figure and category in the copy is
// computed with src/calculators/wkg.ts from Coggan's two anchors; the chart
// itself is never printed. Sources: docs/research/calculators-physiology.md,
// section 2.

const link = (lang: Lang, path: string, text: string) =>
  `<a href="${localeHref(lang, path)}" class="font-medium text-slate-900 underline decoration-accent underline-offset-[3px]">${text}</a>`;

const cats: Record<Lang, Record<Category, string>> = {
  en: { world: 'World class', exceptional: 'Exceptional', excellent: 'Excellent', veryGood: 'Very good', good: 'Good', moderate: 'Moderate', fair: 'Fair', novice2: 'Novice 2', novice1: 'Novice 1' },
  de: { world: 'Weltklasse', exceptional: 'Herausragend', excellent: 'Exzellent', veryGood: 'Sehr gut', good: 'Gut', moderate: 'Mittel', fair: 'Ausreichend', novice2: 'Einsteiger 2', novice1: 'Einsteiger 1' },
};
const catUi = (lang: Lang) => Object.fromEntries(Object.entries(cats[lang]).map(([k, v]) => [`cat_${k}`, v]));

// Example rider: 270 W FTP at 75 kg.
const exW = 270, exKg = 75;
const ex = wkgOf(exW, exKg);
const exCat = classify(ex, 'm', 'ft');
const exAbove = CATEGORIES[exCat.index - 1];
const exNext = wattsForEdge(categoryEdges('m', 'ft')[exCat.index - 1], exKg);
const aM = anchors('m', 'ft'), aF = anchors('f', 'ft');
const goodM = categoryEdges('m', 'ft')[4], goodF = categoryEdges('f', 'ft')[4];
// Mean record power of professional women (Mateo-March 2022): 5 s, 1 min, 60 min.
const proF = { s5: classify(15.3, 'f', 's5').category, m1: classify(8.4, 'f', 'm1').category, ft: classify(4.2, 'f', 'ft').category };
const kgShare = (1 / exKg) * 100;

const n = (x: number, d: number, lang: Lang) => fmt(x, d, lang);

const sources = [
  { label: 'Coggan: Creating Your Power Profile. TrainingPeaks', url: 'https://www.trainingpeaks.com/learn/articles/power-profiling/' },
  { label: 'Coggan: Power profile chart (current version). TrainingPeaks', url: 'https://wpassets.trainingpeaks.com/wp-content/uploads/2018/02/28142846/PowerProfile.png' },
  { label: 'Pinot & Grappe (2011): The record power profile to assess performance in elite cyclists. Int J Sports Med 32:839–844', url: 'https://doi.org/10.1055/s-0031-1279773' },
  { label: 'Mateo-March et al. (2022): The Record Power Profile in Professional Female Cyclists: Normative Values Obtained From a Large Database. Int J Sports Physiol Perform 17:682–686', url: 'https://doi.org/10.1123/ijspp.2021-0372' },
  { label: 'Mateo-March et al. (2022): The Record Power Profile of Male Professional Cyclists: Fatigue Matters. Int J Sports Physiol Perform 17:926–931', url: 'https://doi.org/10.1123/ijspp.2021-0403' },
];

export const wattsPerKg: CalculatorEntry = {
  en: {
    seoTitle: 'Watts per kg Calculator: W/kg and Rider Category | ENDURE',
    seoDescription:
      'Free watts per kg calculator for cycling: W/kg at FTP, 5 min, 1 min or 5 s, and your category in Andrew Coggan’s power profile, from novice to world class.',
    breadcrumb: 'Watts per kilo',
    h1: 'Watts per kg calculator',
    lede: 'Enter your power and body weight to get your watts per kilo at FTP, 5 minutes, 1 minute or 5 seconds, and see where it sits in Andrew Coggan’s power profile.',
    directAnswer: `Watts per kilo is your power divided by your body weight: ${exW} W at ${exKg} kg is ${n(ex, 2, 'en')} W/kg. In Andrew Coggan’s power profile, threshold power for men runs from ${n(aM.untrained, 2, 'en')} W/kg for the average untrained person to ${n(aM.top, 2, 'en')} W/kg for world champions. For women the range is ${n(aF.untrained, 2, 'en')} to ${n(aF.top, 2, 'en')} W/kg. ${n(ex, 2, 'en')} W/kg at FTP puts a man in ${cats.en[exCat.category]}; at ${exKg} kg, ${cats.en[exAbove]} starts at ${exNext} W.`,
    sections: [
      {
        title: 'How to calculate watts per kilo',
        body: `Divide your power in watts by your body weight in kilograms. If you weigh yourself in pounds, divide by 2.2046 first. A rider who holds ${exW} W at ${exKg} kg has ${n(ex, 2, 'en')} W/kg. The number matters most where gravity is the main resistance, on climbs. On flat roads most of your power goes into air drag, so absolute watts and your riding position count for more. The ${link('en', '/calculators/climb-time', 'climb calculator')} and the ${link('en', '/calculators/cycling-power', 'power calculator')} show both effects.`,
        table: 'grid',
      },
      {
        title: 'Where the categories come from',
        body: 'The categories come from Andrew Coggan’s power profile, published by TrainingPeaks. Coggan anchored each column on two groups: world champions at the top and average untrained people near the bottom. He filled the steps in between in equal increments and checked them against the data he had. Because the chart is linear, the calculator computes your category from the two anchors and does not reprint the chart.',
        bullets: [
          'There are nine categories, from Novice 1 to World class. Each spans nine steps of the chart, and neighbouring categories share three steps. That overlap is on purpose: one value can fit two labels.',
          'To give you one label, we split each overlap at its middle step, the one printed in bold on Coggan’s chart. Coggan gives no rule for this, so the split is our choice.',
          'Coggan himself writes that category labels have limited practical use. The profile is meant to compare your own durations with each other.',
        ],
      },
      {
        title: 'Four durations, four abilities',
        body: 'The power profile looks at your best power over four durations. Each one mostly reflects a different ability:',
        bullets: [
          '<strong>5 seconds:</strong> sprint power, set by muscle strength and pedalling speed.',
          '<strong>1 minute:</strong> anaerobic capacity, the effort of a short steep ramp or a hard attack.',
          `<strong>5 minutes:</strong> your aerobic ceiling, close to VO2max. The ${link('en', '/calculators/vo2max', 'VO2max calculator')} turns this number into an estimate.`,
          `<strong>FTP:</strong> threshold power, what counts on long climbs and in time trials. The ${link('en', '/calculators/power-zones', 'power zones calculator')} turns it into training zones.`,
        ],
        after: 'Enter all four and compare the categories. If you sit higher at 5 seconds and 1 minute than at FTP, you are more of a sprinter. If FTP is your best category, you suit long climbs and steady efforts.',
      },
      {
        title: 'What the category does not tell you',
        body: 'Treat the category as a rough orientation. A few things move the number without any change in fitness:',
        bullets: [
          'Coggan’s chart is built from two anchors and a straight line. It is not a survey of how many riders reach each level.',
          `The values are bests from a rested state. Professional men lost 1.6 to 3.0 % of their record power after 15 kJ of work per kilo, and 6.0 to 9.7 % after 45 kJ/kg (Mateo-March 2022).`,
          'Power meters and smart trainers can differ by a few percent, and so can your power indoors and outdoors.',
          `Body weight swings from day to day. At ${exKg} kg, one kilo is ${n(kgShare, 1, 'en')} % of your W/kg. Weigh yourself the same way each time.`,
        ],
      },
      {
        title: 'How professional riders compare',
        body: `One study looked at the best power of professional women across a large database (Mateo-March 2022). On average they reached 15.3 W/kg for 5 seconds, 8.4 W/kg for 1 minute and 4.2 W/kg for 60 minutes. Run through the calculator, that is ${cats.en[proF.s5]} at 5 seconds, ${cats.en[proF.m1]} at 1 minute and ${cats.en[proF.ft]} at threshold, taking 60-minute power as FTP. None of the three averages reaches World class, the band Coggan anchored on world champions.`,
      },
    ],
    faq: [
      { q: 'What is a good watts per kilo for a cyclist?', a: `It depends on the duration and on whether you compare with men or women. At threshold, Coggan’s profile puts the average untrained man at ${n(aM.untrained, 2, 'en')} W/kg and the average untrained woman at ${n(aF.untrained, 2, 'en')} W/kg. The category Good starts at about ${n(goodM, 2, 'en')} W/kg for men and ${n(goodF, 2, 'en')} W/kg for women.` },
      { q: 'What W/kg do professional riders reach?', a: `Coggan anchored the top of his chart on world champions: ${n(aM.top, 2, 'en')} W/kg at threshold for men and ${n(aF.top, 2, 'en')} W/kg for women. Professional women in one large study averaged 4.2 W/kg for 60 minutes (Mateo-March 2022).` },
      { q: 'Do I include the weight of my bike?', a: `No. W/kg uses your body weight only. How fast you climb depends on the total mass of you and your bike, which the ${link('en', '/calculators/climb-time', 'climb calculator')} takes into account.` },
      { q: 'Why do the categories overlap?', a: 'Coggan drew each category across nine steps of his chart, with three steps shared between neighbours. A value in the shared part fits both labels. The calculator gives one label by splitting each overlap at its middle step. Coggan gives no rule for this, so the split is our choice.' },
      { q: 'Where are the race categories, like Cat 3?', a: 'Some charts pair Coggan’s levels with race categories from Cat 1 to Cat 5. We could not check that pairing against Coggan’s book, so we leave it out.' },
      { q: 'Is W/kg or absolute power more important?', a: `On climbs, W/kg decides. On flat roads most of your power goes into air drag, which does not care about your weight, so absolute watts and your position matter more. The ${link('en', '/calculators/cycling-power', 'power calculator')} shows the split for your speed.` },
    ],
    sources,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    card: { title: 'Watts per kilo', body: 'Your W/kg at FTP, 5 min, 1 min or 5 s, and where it sits from novice to world class.' },
    ui: {
      dur_ft: 'FTP', dur_m5: '5 min', dur_m1: '1 min', dur_s5: '5 s',
      power_ft: 'FTP', power_m5: 'Best 5-min power', power_m1: 'Best 1-min power', power_s5: 'Best 5-s power',
      powerHint_ft: 'Functional threshold power, from a test or your training app.', powerHint_m5: 'Your best average power over 5 minutes, ridden rested and all-out.',
      powerHint_m1: 'Your best average power over 1 minute.', powerHint_s5: 'Your best average power over 5 seconds, a full sprint.',
      rider: 'Rider', weight: 'Body weight', weightHint: 'Without the bike.', sex: 'Profile for', m: 'Men', f: 'Women',
      result_ft: 'Watts per kilo at FTP', result_m5: 'Watts per kilo over 5 min', result_m1: 'Watts per kilo over 1 min', result_s5: 'Watts per kilo over 5 s',
      note: 'Category from Andrew Coggan’s power profile, {sex}, {dur}.', noteM: 'men', noteF: 'women',
      noteDur_ft: 'threshold power', noteDur_m5: '5 minutes', noteDur_m1: '1 minute', noteDur_s5: '5 seconds',
      category: 'Category', band: '{cat} at your weight', next: 'Next: {cat}', topCat: 'Top category', from: 'from {w} W', upTo: 'up to {w} W',
      ...catUi('en'),
      scaleTitle: 'Where you sit', you: 'You', scaleNote: 'Coggan’s categories overlap. We split each overlap in the middle. Axis in W/kg.',
      insNext: '{d} W more at the same weight takes you to {cat}.', insTop: 'You are in the top category of Coggan’s profile.',
      insAboveTop: 'This is above the world-record anchor of Coggan’s profile. Check power and weight.',
      link_ft: 'Turn this FTP into training zones', link_m5: 'Estimate your VO2max from this 5-min power',
      rangePower: 'Enter a power between {min} and {max} W.', rangeKg: 'Enter a weight between {min} and {max} {u}.',
      tWeight: 'Body weight', tNote: 'W/kg for each combination of power and body weight.',
    },
  },
  de: {
    seoTitle: 'Watt pro Kilo Rechner: W/kg und Leistungsklasse | ENDURE',
    seoDescription:
      'Watt-pro-Kilo-Rechner fürs Rad: W/kg an der FTP, über 5 min, 1 min oder 5 s, und deine Klasse im Leistungsprofil nach Coggan, von Einsteiger bis Weltklasse.',
    breadcrumb: 'Watt pro Kilo',
    h1: 'Watt-pro-Kilo-Rechner',
    lede: 'Gib deine Leistung und dein Körpergewicht ein. Der Rechner zeigt dir deine Watt pro Kilo an der FTP, über 5 Minuten, 1 Minute oder 5 Sekunden, und wo du damit im Leistungsprofil von Andrew Coggan stehst.',
    directAnswer: `Watt pro Kilo ist deine Leistung geteilt durch dein Körpergewicht: ${exW} W bei ${exKg} kg sind ${n(ex, 2, 'de')} W/kg. Im Leistungsprofil von Andrew Coggan reicht die Schwellenleistung bei Männern von ${n(aM.untrained, 2, 'de')} W/kg für den durchschnittlichen Untrainierten bis ${n(aM.top, 2, 'de')} W/kg für Weltmeister. Bei Frauen sind es ${n(aF.untrained, 2, 'de')} bis ${n(aF.top, 2, 'de')} W/kg. Mit ${n(ex, 2, 'de')} W/kg an der FTP liegt ein Mann in der Klasse ${cats.de[exCat.category]}; bei ${exKg} kg beginnt ${cats.de[exAbove]} bei ${exNext} W.`,
    sections: [
      {
        title: 'So berechnest du Watt pro Kilo',
        body: `Teile deine Leistung in Watt durch dein Körpergewicht in Kilogramm. ${exW} W bei ${exKg} kg ergeben ${n(ex, 2, 'de')} W/kg. Die Zahl zählt vor allem dort, wo die Schwerkraft der größte Widerstand ist, also am Berg. In der Ebene geht der Großteil deiner Leistung in den Luftwiderstand, dort zählen die absoluten Watt und deine Sitzposition mehr. Der ${link('de', '/calculators/climb-time', 'Anstiegsrechner')} und der ${link('de', '/calculators/cycling-power', 'Wattrechner')} zeigen beide Effekte.`,
        table: 'grid',
      },
      {
        title: 'Woher die Klassen kommen',
        body: 'Die Klassen stammen aus dem Leistungsprofil von Andrew Coggan, veröffentlicht bei TrainingPeaks. Coggan hat jede Spalte an zwei Gruppen verankert: Weltmeister ganz oben und durchschnittliche Untrainierte weit unten. Die Stufen dazwischen hat er in gleichen Schritten aufgefüllt und mit den Daten abgeglichen, die er hatte. Weil die Tabelle linear ist, berechnet der Rechner deine Klasse aus den beiden Ankern und druckt die Tabelle selbst nicht ab.',
        bullets: [
          'Es gibt neun Klassen, von Einsteiger 1 bis Weltklasse. Jede reicht über neun Stufen der Tabelle, benachbarte Klassen teilen sich drei Stufen. Die Überlappung ist Absicht: Ein Wert kann zu zwei Klassen passen.',
          'Damit du eine Klasse bekommst, teilen wir jede Überlappung in ihrer mittleren Stufe, der fett gedruckten in Coggans Tabelle. Coggan gibt dafür keine Regel vor, die Teilung ist unsere Wahl.',
          'Coggan schreibt selbst, dass die Klassen wenig praktischen Nutzen haben. Das Profil soll vor allem deine eigenen Dauern miteinander vergleichen.',
        ],
      },
      {
        title: 'Vier Dauern, vier Fähigkeiten',
        body: 'Das Leistungsprofil betrachtet deine Bestleistung über vier Dauern. Jede spiegelt vor allem eine andere Fähigkeit:',
        bullets: [
          '<strong>5 Sekunden:</strong> Sprintkraft, bestimmt von Muskelkraft und Trittfrequenz.',
          '<strong>1 Minute:</strong> anaerobe Kapazität, die Belastung einer kurzen steilen Rampe oder einer harten Attacke.',
          `<strong>5 Minuten:</strong> deine aerobe Obergrenze, nahe an der VO2max. Der ${link('de', '/calculators/vo2max', 'VO2max-Rechner')} macht daraus eine Schätzung.`,
          `<strong>FTP:</strong> die Schwellenleistung. Sie zählt an langen Anstiegen und im Zeitfahren. Der ${link('de', '/calculators/power-zones', 'Rechner für Leistungszonen')} macht daraus Trainingszonen.`,
        ],
        after: 'Gib alle vier ein und vergleiche die Klassen. Liegst du über 5 Sekunden und 1 Minute höher als an der FTP, bist du eher Sprinter. Ist die FTP deine beste Klasse, liegen dir lange Anstiege und gleichmäßige Belastungen.',
      },
      {
        title: 'Was die Klasse nicht verrät',
        body: 'Nimm die Klasse als grobe Orientierung. Einige Dinge verschieben die Zahl, ohne dass sich deine Form ändert:',
        bullets: [
          'Coggans Tabelle beruht auf zwei Ankern und einer geraden Linie. Sie ist keine Erhebung darüber, wie viele Fahrer welche Stufe erreichen.',
          'Die Werte sind Bestleistungen in ausgeruhtem Zustand. Profi-Männer verloren nach 15 kJ Arbeit pro Kilo 1,6 bis 3,0 % ihrer Bestleistung und nach 45 kJ/kg 6,0 bis 9,7 % (Mateo-March 2022).',
          'Leistungsmesser und Smart-Trainer können um ein paar Prozent voneinander abweichen, ebenso deine Leistung drinnen und draußen.',
          `Das Körpergewicht schwankt von Tag zu Tag. Bei ${exKg} kg macht ein Kilo ${n(kgShare, 1, 'de')} % deiner W/kg aus. Wieg dich jedes Mal unter denselben Bedingungen.`,
        ],
      },
      {
        title: 'Wo Profis liegen',
        body: `Eine Studie hat die Bestleistungen von Profi-Frauen aus einer großen Datenbank ausgewertet (Mateo-March 2022). Im Schnitt kamen sie auf 15,3 W/kg über 5 Sekunden, 8,4 W/kg über 1 Minute und 4,2 W/kg über 60 Minuten. Durch den Rechner geschickt ergibt das ${cats.de[proF.s5]} über 5 Sekunden, ${cats.de[proF.m1]} über 1 Minute und ${cats.de[proF.ft]} an der Schwelle, wenn man die 60-Minuten-Leistung als FTP nimmt. Keiner der drei Mittelwerte erreicht Weltklasse, die Klasse, die Coggan an Weltmeistern verankert hat.`,
      },
    ],
    faq: [
      { q: 'Wie viel Watt pro Kilo ist gut?', a: `Das hängt von der Dauer ab und davon, ob du mit Männern oder Frauen vergleichst. An der Schwelle setzt Coggans Profil den durchschnittlichen untrainierten Mann bei ${n(aM.untrained, 2, 'de')} W/kg an und die durchschnittliche untrainierte Frau bei ${n(aF.untrained, 2, 'de')} W/kg. Die Klasse Gut beginnt bei Männern bei etwa ${n(goodM, 2, 'de')} W/kg, bei Frauen bei ${n(goodF, 2, 'de')} W/kg.` },
      { q: 'Wie viel W/kg treten Profis?', a: `Coggan hat die Spitze seiner Tabelle an Weltmeistern verankert: ${n(aM.top, 2, 'de')} W/kg an der Schwelle bei Männern und ${n(aF.top, 2, 'de')} W/kg bei Frauen. Profi-Frauen kamen in einer großen Studie im Schnitt auf 4,2 W/kg über 60 Minuten (Mateo-March 2022).` },
      { q: 'Zählt das Gewicht vom Rad mit?', a: `Nein. W/kg rechnet nur mit deinem Körpergewicht. Wie schnell du bergauf bist, hängt aber vom Gesamtgewicht aus dir und dem Rad ab. Das berücksichtigt der ${link('de', '/calculators/climb-time', 'Anstiegsrechner')}.` },
      { q: 'Warum überlappen sich die Klassen?', a: 'Coggan hat jede Klasse über neun Stufen seiner Tabelle gezogen, benachbarte Klassen teilen sich drei davon. Ein Wert im gemeinsamen Teil passt zu beiden. Der Rechner vergibt eine Klasse, indem er jede Überlappung in ihrer mittleren Stufe teilt. Coggan gibt dafür keine Regel vor, die Teilung ist unsere Wahl.' },
      { q: 'Wo sind die Rennklassen wie Cat 3?', a: 'Manche Tabellen ordnen Coggans Stufen den Rennklassen Cat 1 bis Cat 5 zu. Wir konnten diese Zuordnung nicht mit Coggans Buch abgleichen und lassen sie deshalb weg.' },
      { q: 'Was ist wichtiger, W/kg oder absolute Watt?', a: `Am Berg entscheiden die W/kg. In der Ebene geht der Großteil deiner Leistung in den Luftwiderstand, und dem ist dein Gewicht egal. Dort zählen absolute Watt und deine Haltung mehr. Der ${link('de', '/calculators/cycling-power', 'Wattrechner')} zeigt die Aufteilung für dein Tempo.` },
    ],
    sources,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    card: { title: 'Watt pro Kilo', body: 'Deine W/kg an der FTP, über 5 min, 1 min oder 5 s, und wo du damit zwischen Einsteiger und Weltklasse stehst.' },
    ui: {
      dur_ft: 'FTP', dur_m5: '5 min', dur_m1: '1 min', dur_s5: '5 s',
      power_ft: 'FTP', power_m5: 'Beste 5-Minuten-Leistung', power_m1: 'Beste 1-Minuten-Leistung', power_s5: 'Beste 5-Sekunden-Leistung',
      powerHint_ft: 'Functional Threshold Power, aus einem Test oder deiner Trainings-App.', powerHint_m5: 'Deine beste Durchschnittsleistung über 5 Minuten, ausgeruht und mit voller Kraft.',
      powerHint_m1: 'Deine beste Durchschnittsleistung über 1 Minute.', powerHint_s5: 'Deine beste Durchschnittsleistung über 5 Sekunden, ein voller Sprint.',
      rider: 'Fahrer', weight: 'Körpergewicht', weightHint: 'Ohne Rad.', sex: 'Profil für', m: 'Männer', f: 'Frauen',
      result_ft: 'Watt pro Kilo an der FTP', result_m5: 'Watt pro Kilo über 5 min', result_m1: 'Watt pro Kilo über 1 min', result_s5: 'Watt pro Kilo über 5 s',
      note: 'Klasse aus dem Leistungsprofil von Andrew Coggan, {sex}, {dur}.', noteM: 'Männer', noteF: 'Frauen',
      noteDur_ft: 'Schwellenleistung', noteDur_m5: '5 Minuten', noteDur_m1: '1 Minute', noteDur_s5: '5 Sekunden',
      category: 'Klasse', band: '{cat} bei deinem Gewicht', next: 'Nächste: {cat}', topCat: 'Höchste Klasse', from: 'ab {w} W', upTo: 'bis {w} W',
      ...catUi('de'),
      scaleTitle: 'Wo du stehst', you: 'Du', scaleNote: 'Coggans Klassen überlappen sich. Wir teilen jede Überlappung in der Mitte. Achse in W/kg.',
      insNext: 'Mit {d} W mehr beim gleichen Gewicht kommst du in die Klasse {cat}.', insTop: 'Du bist in der höchsten Klasse von Coggans Profil.',
      insAboveTop: 'Das liegt über dem Weltrekord-Anker von Coggans Profil. Prüf Leistung und Gewicht.',
      link_ft: 'Trainingszonen aus dieser FTP berechnen', link_m5: 'VO2max aus dieser 5-Minuten-Leistung schätzen',
      rangePower: 'Gib eine Leistung zwischen {min} und {max} W ein.', rangeKg: 'Gib ein Gewicht zwischen {min} und {max} {u} ein.',
      tWeight: 'Körpergewicht', tNote: 'W/kg für jede Kombination aus Leistung und Körpergewicht.',
    },
  },
};
