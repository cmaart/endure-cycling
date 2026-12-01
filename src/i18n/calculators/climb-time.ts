import type { CalculatorEntry } from './types';

// Climb time calculator. Times quoted in the copy were computed with
// src/calculators/climb.ts: 75 kg rider, 1.78 m, 8.5 kg bike, hoods, race tyres,
// 20 °C at the start of the climb. Climb data: docs/research/climbs.md.

const sources = [
  { label: 'Martin et al. (1998): Validation of a mathematical model for road cycling power. J Appl Biomech 14:276–291', url: 'https://collections.lib.utah.edu/dl_files/b4/8e/b48ef26086091662c561e673d7bd990d77868437.pdf' },
  { label: 'Bassett et al. (1999): Comparing cycling world hour records, 1967–1996. Med Sci Sports Exerc 31:1665–1676', url: 'https://pubmed.ncbi.nlm.nih.gov/10589872/' },
  { label: 'Crouch et al. (2017): Riding against the wind: a review of competition cycling aerodynamics. Sports Eng 20:81–110', url: 'https://link.springer.com/article/10.1007/s12283-017-0234-1' },
  { label: 'U.S. Standard Atmosphere (1976), NASA-TM-X-74335', url: 'https://ntrs.nasa.gov/citations/19770009539' },
  { label: 'cyclingcols.com: surveyed climb profiles (per-km gradients)', url: 'https://www.cyclingcols.com/' },
  { label: 'climbfinder.com: climb database', url: 'https://climbfinder.com/' },
  { label: 'PJAMM Cycling: climb profiles', url: 'https://pjammcycling.com/' },
  { label: 'quäldich.de: pass database', url: 'https://www.quaeldich.de/' },
];

export const climbTime: CalculatorEntry = {
  en: {
    seoTitle: 'Climb Time Calculator: How Long Will a Climb Take? | ENDURE',
    seoDescription:
      'How long does Sa Calobra, Alpe d\'Huez or the Stelvio take at your power? Free climb calculator with more than 50 famous climbs, km-by-km profiles, VAM, W/kg and the watts for your target time.',
    breadcrumb: 'Climbs and VAM',
    h1: 'Climb time calculator',
    lede: 'How long will Sa Calobra, Alpe d\'Huez or the Stelvio take you? Pick a climb, enter your power, and the calculator rides it kilometre by kilometre.',
    directAnswer:
      'A 75 kg rider on an 8.5 kg road bike climbs Sa Calobra (10.2 km, 709 m) in about 54 minutes at 200 W, 44 minutes at 250 W and 37 minutes at 300 W. Alpe d\'Huez takes about 1:25 h at 200 W and 1:09 h at 250 W. On a climb, about 1 kg of body weight is worth roughly 3 W.',
    sections: [
      {
        title: 'How the climb calculator works',
        body: 'On a climb most of your power goes into height. The calculator uses the same model as the power calculator: Martin et al. (1998), checked against power meters on the road. Three things matter more on a climb.',
        bullets: [
          '<strong>Kilometre by kilometre:</strong> where a surveyed profile exists, each kilometre is ridden at its own gradient. That is more accurate than one average, because steep pieces cost more time than flat ones give back. We scale the published per-km gradients so they add up to exactly the published elevation gain.',
          '<strong>Thinner air:</strong> air density follows the altitude of each stretch, and the temperature drops by 0.65 °C per 100 m as in the standard atmosphere.',
          '<strong>Short descents:</strong> some climbs have flat or falling stretches. There the calculator keeps your power but never goes faster than 50 km/h.',
          '<strong>Even power:</strong> the calculator assumes you hold the same power from bottom to top. Sustainable power drops at high altitude; the calculator does not model that.',
        ],
      },
      {
        title: 'What is VAM?',
        body: 'VAM is the average climbing speed: how many vertical metres you gain per hour. It is elevation gain times 3,600 divided by the time in seconds, and Strava shows it for every climb. How many watts per kilo a VAM needs depends on the gradient: the flatter the climb, the more power goes into air drag.',
        table: 'vam',
      },
      {
        title: 'Weight or watts: what helps more?',
        body: 'On Sa Calobra at 250 W, a 75 kg rider on an 8.5 kg bike takes 43:52. One kilo less body weight saves 28 seconds, a 1 kg lighter bike 27 seconds, and 5 W more power 47 seconds. On this climb one kilo is worth about 3 W. On the flat it is the other way round: almost all the power goes into air drag, and weight barely matters.',
      },
      {
        title: 'The climbs in the calculator',
        body: 'Length, elevation gain and gradient come from profile databases and tourism sources, and every climb was checked against at least two of them. Where sources disagree, we use the variant most riders know, usually the popular Strava segment. Maximum gradients differ a lot between sources, so treat them as a rough guide.',
        table: 'climbs',
      },
    ],
    faq: [
      { q: 'How long does it take to ride up Sa Calobra?', a: 'From the port to the Coll dels Reis (10.2 km, 709 m): about 54 minutes at 200 W, 44 minutes at 250 W and 37 minutes at 300 W, for a 75 kg rider with an 8.5 kg bike. The calculator above uses your own weight and power.' },
      { q: 'How long does Alpe d\'Huez take?', a: 'From Le Bourg-d\'Oisans (14 km, 1,141 m): about 1:25 h at 200 W, 1:09 h at 250 W and 58 minutes at 300 W for a 75 kg rider with an 8.5 kg bike.' },
      { q: 'Why am I slower in real life?', a: 'The calculator assumes you hold the same power from bottom to top, with no stops and no traffic. On the road every hairpin, restart and gust costs a little. Add a few percent for a real ride.' },
      { q: 'What power can I hold on a climb?', a: 'For a climb of 20 to 60 minutes, the power you can hold is close to your FTP: above it on shorter climbs, below it on longer ones. Our power zones calculator works out your FTP from a test.' },
      { q: 'Does a lighter bike help as much as losing body weight?', a: 'For the physics, a kilo on the bike counts the same as a kilo on you, because only the total mass is lifted. Body weight also changes your frontal area a little, so it is worth slightly more. For watts per kilo, only body weight counts.' },
      { q: 'Where do the climb profiles come from?', a: 'Mostly from surveyed profiles on cyclingcols.com, cross-checked with climbfinder, PJAMM Cycling, quäldich and tourism sources. Where no per-km profile exists, the calculator uses the average gradient.' },
    ],
    sources,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    card: { title: 'Climbs and VAM', body: 'Your time on Sa Calobra, Alpe d\'Huez and 50 other climbs, or the watts for your target time.' },
    ui: {
      modeTime: 'Watts → time', modePower: 'Target time → watts',
      climb: 'Climb', custom: 'Your own climb …', byGain: 'Elevation gain', byGrade: 'Gradient', length: 'Length', gain: 'Elevation gain', avgGrade: 'Average gradient', startAlt: 'Altitude at the start',
      from: 'from {start}', summit: 'Summit', facts_len: 'Length', facts_gain: 'Elevation gain', facts_avg: 'Avg. gradient',
      perKm: 'Profile km by km', avgOnly: 'Only the average gradient is known', maxGrade: 'max. about {g} %', withDescents: 'with descents, there at most 50 km/h', nSources: '{n} sources',
      power: 'Power, held evenly', target: 'Target time', targetHint: 'Minutes:seconds or hours:minutes:seconds.',
      riderBike: 'Rider and bike', weight: 'Body weight', height: 'Height', bikeWeight: 'Bike incl. bottles', position: 'Riding position', tyre: 'Tyres', temp: 'Temperature at the start', wind: 'Wind at rider height', customCda: 'Your own CdA', fromPosition: 'from position',
      resultTime: 'Riding time {name}', resultTimeCustom: 'Riding time', resultPower: 'Power for {t}', unitH: 'h', unitMin: 'min',
      note: 'Even power from bottom to top.', noteImpossible: 'This target time is out of reach with realistic power.',
      avgSpeed: 'Avg. speed', vam: 'VAM', wkg: 'Watts per kilo', tableTitle: 'Time by power', you: 'you',
      insight: '2 kg less body weight save {kg} here, 10 W more power {w}.',
      derived: 'CdA {cda} m² · air density {rho1} at the bottom, {rho2} kg/m³ at the top · total mass {m}',
      profileTitle: 'Profile and split times', profileTitleNamed: '{name}: profile and split times', profileSub: 'Every kilometre with its gradient and your time at {p} W.', profileSubAvg: 'For this climb only the average gradient of {g} % is known.',
      axisKm: 'km', axisMi: 'mi', axisTime: 'Time', summitLabel: 'Summit {alt} · {t}',
      gradeTitle: 'Speed by gradient at {p} W', gradeSub: 'Same rider, same bike. The lines show your power and 50 W above and below.', avgMark: 'Ø {g} %',
      pos_city: 'City bike, upright', pos_mtb: 'Mountain bike', pos_tops: 'Road bike, tops', pos_hoods: 'Road bike, hoods', pos_drops: 'Road bike, drops', pos_aero: 'Time trial, triathlon',
      tyre_race: 'Race tyres, 25–32 mm', tyre_training: 'Training tyres, puncture-proof', tyre_gravel: 'Gravel, 35–45 mm', tyre_mtb: 'MTB knobbly', tyre_city: 'City and touring, 37–50 mm',
      tGrade: 'Gradient', tVamNote: 'Watts per kilo body weight. 70 kg rider, 8 kg bike, hoods, race tyres, air density 1.05 kg/m³ (about 1,000 m).',
      tClimb: 'Climb', tLength: 'Length', tGain: 'Gain', tAvg: 'Avg.', tMax: 'Max.', tSource: 'source',
      ES: 'Spain', AT: 'Austria', IT: 'Italy', FR: 'France', CH: 'Switzerland', DE: 'Germany',
    },
  },
  de: {
    seoTitle: 'Bergrechner Rennrad: Wie lange brauche ich für den Anstieg? | ENDURE',
    seoDescription:
      'Wie lange brauchst du für Sa Calobra, Alpe d\'Huez oder das Stilfser Joch? Kostenloser Bergrechner mit über 50 bekannten Anstiegen, Profil Kilometer für Kilometer, VAM, W/kg und den Watt für deine Zielzeit.',
    breadcrumb: 'Anstieg und VAM',
    h1: 'Bergrechner fürs Rennrad',
    lede: 'Wie lange brauchst du für Sa Calobra, Alpe d\'Huez oder den Großglockner? Wähl einen Anstieg, trag deine Leistung ein, und der Rechner geht ihn Kilometer für Kilometer durch.',
    directAnswer:
      'Ein Fahrer mit 75 kg auf einem 8,5 kg schweren Rennrad fährt Sa Calobra (10,2 km, 709 Hm) mit 200 W in etwa 54 Minuten, mit 250 W in 44 Minuten und mit 300 W in 37 Minuten. Alpe d\'Huez dauert mit 200 W etwa 1:25 h, mit 250 W 1:09 h. Am Berg ist 1 kg Körpergewicht ungefähr 3 W wert.',
    sections: [
      {
        title: 'So rechnet der Bergrechner',
        body: 'Am Berg geht der größte Teil deiner Leistung in die Höhe. Der Rechner nutzt dasselbe Modell wie der Wattrechner: Martin et al. (1998), geprüft gegen Leistungsmesser auf der Straße. Am Berg kommen drei Dinge dazu.',
        bullets: [
          '<strong>Kilometer für Kilometer:</strong> Wo es ein vermessenes Profil gibt, rechnet der Rechner jeden Kilometer mit seiner eigenen Steigung. Das ist genauer als eine Durchschnittssteigung, weil steile Stücke mehr Zeit kosten, als flache zurückgeben. Die Steigungen skalieren wir so, dass sie genau die veröffentlichten Höhenmeter ergeben.',
          '<strong>Dünnere Luft:</strong> Die Luftdichte folgt der Höhe jedes Abschnitts, die Temperatur fällt wie in der Standardatmosphäre um 0,65 °C pro 100 Höhenmeter.',
          '<strong>Kurze Abfahrten:</strong> Manche Anstiege haben flache oder fallende Stücke. Dort rechnet der Rechner mit derselben Leistung, aber höchstens mit 50 km/h.',
          '<strong>Gleichmäßige Leistung:</strong> Der Rechner nimmt an, dass du vom Fuß bis zum Gipfel dieselbe Leistung trittst. In großer Höhe sinkt die Leistung, die du halten kannst. Das bildet der Rechner nicht ab.',
        ],
      },
      {
        title: 'Was ist VAM?',
        body: 'VAM steht für die mittlere Steiggeschwindigkeit: wie viele Höhenmeter du pro Stunde schaffst. Sie berechnet sich aus den Höhenmetern mal 3.600 durch die Fahrzeit in Sekunden, und Strava zeigt sie bei jedem Anstieg. Wie viel Watt pro Kilo hinter einer VAM stecken, hängt von der Steigung ab: Je flacher der Berg, desto mehr Leistung frisst der Luftwiderstand.',
        table: 'vam',
      },
      {
        title: 'Gewicht oder Watt: Was bringt mehr?',
        body: 'Auf Sa Calobra mit 250 W braucht ein Fahrer mit 75 kg auf einem 8,5 kg schweren Rad 43:52 min. Ein Kilo weniger Körpergewicht spart 28 Sekunden, ein 1 kg leichteres Rad 27 Sekunden, 5 W mehr Leistung 47 Sekunden. Auf diesem Anstieg ist ein Kilo also etwa 3 W wert. In der Ebene ist es umgekehrt: Dort geht fast die ganze Leistung in den Luftwiderstand, und das Gewicht spielt kaum eine Rolle.',
      },
      {
        title: 'Die Anstiege im Rechner',
        body: 'Länge, Höhenmeter und Steigung stammen aus Profil-Datenbanken und Tourismusquellen, jeder Anstieg ist mit mindestens zwei davon abgeglichen. Wo Quellen voneinander abweichen, nehmen wir die Variante, die die meisten fahren, meist das bekannte Strava-Segment. Die maximale Steigung geben Quellen sehr unterschiedlich an, sie ist nur ein grober Richtwert.',
        table: 'climbs',
      },
    ],
    faq: [
      { q: 'Wie lange braucht man für Sa Calobra?', a: 'Vom Hafen bis zum Coll dels Reis (10,2 km, 709 Hm): mit 200 W etwa 54 Minuten, mit 250 W 44 Minuten, mit 300 W 37 Minuten, bei 75 kg Fahrer und 8,5 kg Rad. Der Rechner oben rechnet mit deinem eigenen Gewicht und deiner Leistung.' },
      { q: 'Wie lange dauert Alpe d\'Huez?', a: 'Ab Le Bourg-d\'Oisans (14 km, 1.141 Hm): mit 200 W etwa 1:25 h, mit 250 W 1:09 h und mit 300 W 58 Minuten, bei 75 kg Fahrer und 8,5 kg Rad.' },
      { q: 'Warum bin ich in Wirklichkeit langsamer?', a: 'Der Rechner nimmt an, dass du die Leistung vom Fuß bis zum Gipfel gleichmäßig hältst, ohne Pausen und ohne Verkehr. Auf der Straße kostet jede Kehre, jedes Anfahren und jede Windböe etwas. Rechne für eine echte Fahrt mit ein paar Prozent mehr Zeit.' },
      { q: 'Welche Leistung kann ich am Berg halten?', a: 'Für einen Anstieg von 20 bis 60 Minuten liegt die Leistung, die du halten kannst, nahe an deiner FTP: bei kürzeren Anstiegen darüber, bei längeren darunter. Deine FTP aus einem Test rechnet unser Rechner für Leistungszonen aus.' },
      { q: 'Bringt ein leichteres Rad so viel wie weniger Körpergewicht?', a: 'Für die Physik zählt ein Kilo am Rad genauso wie ein Kilo am Körper, weil nur das Gesamtgewicht angehoben wird. Das Körpergewicht ändert zusätzlich ein wenig die Stirnfläche, deshalb ist es etwas mehr wert. Für Watt pro Kilo zählt nur das Körpergewicht.' },
      { q: 'Woher stammen die Profile der Anstiege?', a: 'Meist aus vermessenen Profilen von cyclingcols.com, abgeglichen mit climbfinder, PJAMM Cycling, quäldich und Tourismusquellen. Wo es kein Profil Kilometer für Kilometer gibt, rechnet der Rechner mit der Durchschnittssteigung.' },
    ],
    sources,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    card: { title: 'Anstieg und VAM', body: 'Deine Zeit für Sa Calobra, Alpe d\'Huez und 50 weitere Anstiege, oder die Watt für deine Zielzeit.' },
    ui: {
      modeTime: 'Watt → Zeit', modePower: 'Zielzeit → Watt',
      climb: 'Anstieg', custom: 'Eigener Anstieg …', byGain: 'Höhenmeter', byGrade: 'Steigung', length: 'Länge', gain: 'Höhenmeter', avgGrade: 'Ø Steigung', startAlt: 'Höhe am Start',
      from: 'ab {start}', summit: 'Gipfel', facts_len: 'Länge', facts_gain: 'Höhenmeter', facts_avg: 'Ø Steigung',
      perKm: 'Profil Kilometer für Kilometer', avgOnly: 'Nur die Durchschnittssteigung bekannt', maxGrade: 'max. etwa {g} %', withDescents: 'mit Abfahrten, dort höchstens 50 km/h', nSources: '{n} Quellen',
      power: 'Leistung, gleichmäßig gefahren', target: 'Zielzeit', targetHint: 'Minuten:Sekunden oder Stunden:Minuten:Sekunden.',
      riderBike: 'Fahrer und Rad', weight: 'Körpergewicht', height: 'Körpergröße', bikeWeight: 'Rad inkl. Flaschen', position: 'Haltung', tyre: 'Reifen', temp: 'Temperatur am Start', wind: 'Wind auf Fahrerhöhe', customCda: 'Eigener CdA', fromPosition: 'aus Haltung',
      resultTime: 'Fahrzeit {name}', resultTimeCustom: 'Fahrzeit', resultPower: 'Leistung für {t}', unitH: 'h', unitMin: 'min',
      note: 'Gleichmäßige Leistung vom Fuß bis zum Gipfel.', noteImpossible: 'Diese Zielzeit ist mit realistischer Leistung nicht zu schaffen.',
      avgSpeed: 'Ø Tempo', vam: 'VAM', wkg: 'Watt pro Kilo', tableTitle: 'Zeit je Leistung', you: 'du',
      insight: '2 kg weniger Körpergewicht sparen hier {kg}, 10 W mehr Leistung {w}.',
      derived: 'CdA {cda} m² · Luftdichte unten {rho1}, oben {rho2} kg/m³ · Gesamtgewicht {m}',
      profileTitle: 'Profil und Zwischenzeiten', profileTitleNamed: '{name}: Profil und Zwischenzeiten', profileSub: 'Jeder Kilometer mit seiner Steigung und deiner Zeit bei {p} W.', profileSubAvg: 'Für diesen Anstieg kennen wir nur die Durchschnittssteigung von {g} %.',
      axisKm: 'km', axisMi: 'mi', axisTime: 'Zeit', summitLabel: 'Gipfel {alt} · {t}',
      gradeTitle: 'Tempo je Steigung bei {p} W', gradeSub: 'Gleicher Fahrer, gleiches Rad. Die Linien zeigen deine Leistung und je 50 W darüber und darunter.', avgMark: 'Ø {g} %',
      pos_city: 'Citybike, aufrecht', pos_mtb: 'Mountainbike', pos_tops: 'Rennrad, Oberlenker', pos_hoods: 'Rennrad, Bremsgriffe', pos_drops: 'Rennrad, Unterlenker', pos_aero: 'Zeitfahren, Triathlon',
      tyre_race: 'Rennreifen, 25–32 mm', tyre_training: 'Trainingsreifen, pannensicher', tyre_gravel: 'Gravel, 35–45 mm', tyre_mtb: 'MTB mit Stollen', tyre_city: 'City und Touring, 37–50 mm',
      tGrade: 'Steigung', tVamNote: 'Watt pro Kilo Körpergewicht. 70 kg Fahrer, 8 kg Rad, Bremsgriffe, Rennreifen, Luftdichte 1,05 kg/m³ (etwa 1.000 m).',
      tClimb: 'Anstieg', tLength: 'Länge', tGain: 'Hm', tAvg: 'Ø', tMax: 'Max.', tSource: 'Quelle',
      ES: 'Spanien', AT: 'Österreich', IT: 'Italien', FR: 'Frankreich', CH: 'Schweiz', DE: 'Deutschland',
    },
  },
};
