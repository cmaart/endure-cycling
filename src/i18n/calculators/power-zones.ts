import type { CalculatorEntry } from './types';
import { ftpEightAveraged, ftpFromTest, powerZones as zonesFor, roundW, sweetSpot, T8_SECOND_DEFAULT, TESTS } from '../../calculators/zones';
import { localeHref, type Lang } from '../../utils/paths';

// Power zones calculator. Every watt figure in the copy is computed with
// src/calculators/zones.ts; studies and test cases are in
// docs/research/calculators-physiology.md, section 1.

const z = zonesFor(250);
const ss = sweetSpot(250);
const zr = (i: number) => `${z[i].lo}–${z[i].hi} W`;
const ftp20 = roundW(ftpFromTest('t20', TESTS.t20.def));
const ftpRamp = roundW(ftpFromTest('ramp', TESTS.ramp.def));
const ftp8 = roundW(ftpFromTest('t8', TESTS.t8.def, T8_SECOND_DEFAULT));
const ftp8avg = roundW(ftpEightAveraged(TESTS.t8.def, T8_SECOND_DEFAULT));

const link = (lang: Lang, path: string, text: string) =>
  `<a href="${localeHref(lang, path)}" class="font-medium text-slate-900 underline decoration-accent underline-offset-[3px]">${text}</a>`;

const sources = [
  { label: 'Coggan: Power Training Levels. TrainingPeaks', url: 'https://www.trainingpeaks.com/learn/articles/power-training-levels/' },
  { label: 'TrainingPeaks Help: Zones Calculator Overview', url: 'https://help.trainingpeaks.com/hc/en-us/articles/360017420092' },
  { label: 'Friel: Quick Guide to Setting Zones. TrainingPeaks', url: 'https://www.trainingpeaks.com/learn/articles/joe-friel-s-quick-guide-to-setting-zones/' },
  { label: 'Borszcz et al. (2018): Functional Threshold Power in Cyclists: Validity of the Concept and Physiological Responses. Int J Sports Med 39:737–742', url: 'https://doi.org/10.1055/s-0044-101546' },
  { label: 'Borszcz et al. (2019): Is the Functional Threshold Power Interchangeable With the Maximal Lactate Steady State in Trained Cyclists? Int J Sports Physiol Perform 14:1029–1035', url: 'https://doi.org/10.1123/ijspp.2018-0572' },
  { label: 'Valenzuela et al. (2018): Is the Functional Threshold Power a Valid Surrogate of the Lactate Threshold? Int J Sports Physiol Perform 13:1293–1298', url: 'https://doi.org/10.1123/ijspp.2018-0008' },
  { label: 'Inglis et al. (2020): Maximal Lactate Steady State Versus the 20-Minute Functional Threshold Power Test in Well-Trained Individuals. Int J Sports Physiol Perform 15:541–547', url: 'https://doi.org/10.1123/ijspp.2019-0214' },
  { label: 'Gavin et al. (2012): Comparison of a field-based test to estimate functional threshold power and power output at lactate threshold. J Strength Cond Res 26:416–421', url: 'https://doi.org/10.1519/jsc.0b013e318220b4eb' },
  { label: 'Carmichael: CTS Field Test: Why Eight Minutes, Not 20? trainright.com', url: 'https://trainright.com/cts-field-test-why-eight-minutes-not-20/' },
  { label: 'Zwift: How to Measure Your Cycling Fitness Effectively', url: 'https://www.zwift.com/eu/news/32912-how-to-measure-your-cycling-fitness-effectively' },
  { label: 'TrainerRoad: Ramp Test FAQs', url: 'https://support.trainerroad.com/hc/en-us/articles/360006903031-Ramp-Test-FAQs' },
  { label: 'Overton: Sweet Spot Training. FasCat Coaching', url: 'https://fascatcoaching.com/blogs/training-tips/sweet-spot-training/' },
  { label: 'TrainerRoad: Sweet Spot Training', url: 'https://www.trainerroad.com/sweet-spot-training' },
];

export const powerZones: CalculatorEntry = {
  en: {
    seoTitle: 'Power Zones Calculator: Coggan FTP Zones in Watts | ENDURE',
    seoDescription:
      'Free power zones calculator: enter your FTP or a 20-minute, ramp, 8-minute or hour test result and get the seven Coggan zones in watts, with sweet spot.',
    breadcrumb: 'Power zones',
    h1: 'Power zones calculator',
    lede: 'Enter your FTP, or the result of a 20-minute, ramp, 8-minute or hour test, and get Andrew Coggan’s seven power zones in watts, with sweet spot marked.',
    directAnswer: `Power zones are percentages of your FTP. In Andrew Coggan’s model, zone 1 runs up to 55 %, zone 2 up to 75 %, zone 3 up to 90 %, zone 4 up to 105 % and zone 5 up to 120 %. Zone 6 is everything above, and zone 7 covers all-out sprints. With an FTP of 250 W, zone 2 is ${zr(1)}, zone 4 is ${zr(3)} and sweet spot (88–94 %) is ${ss[0]}–${ss[1]} W.`,
    sections: [
      {
        title: 'The seven Coggan power zones',
        body: 'Andrew Coggan’s training levels are the most widely used power zones in cycling. Each zone is a range of average power, set as a percentage of your FTP. The table shows the watts for three FTP values. The calculator above works them out for yours.',
        table: 'zones',
        after: 'Coggan gives no upper limit for zone 6 and no percentage for zone 7, because sprint power depends more on muscle strength than on threshold. Some apps end zone 6 at 150 % and start zone 7 there. That is a convention, so the calculator leaves it out. Coggan’s table also leaves a one-point gap between zones, for example between 55 and 56 %. The calculator closes it: each zone ends on a rounded watt value, and the next one starts one watt higher.',
      },
      {
        title: 'What each zone is for',
        body: 'The zones describe how hard a session is and what it mainly trains. Typical uses:',
        bullets: [
          '<strong>Zone 1, active recovery:</strong> easy spinning on recovery days, warm-ups, cool-downs and the easy minutes between intervals.',
          `<strong>Zone 2, endurance:</strong> long steady rides at a pace you can talk at. Most training hours belong here. More in our ${link('en', '/guides/zone-2-endurance-training', 'zone 2 guide')}.`,
          '<strong>Zone 3, tempo:</strong> brisk riding that takes concentration, such as a long climb at a steady effort.',
          '<strong>Zone 4, lactate threshold:</strong> threshold intervals such as 2 × 20 minutes, and time trials.',
          '<strong>Zone 5, VO2max:</strong> hard intervals of about 3 to 8 minutes.',
          '<strong>Zone 6, anaerobic capacity:</strong> very hard efforts of 30 seconds to 3 minutes.',
          '<strong>Zone 7, neuromuscular power:</strong> sprints and standing starts of a few seconds. You ride them all-out, without a watt target.',
        ],
      },
      {
        title: 'FTP from a test',
        body: `FTP is the highest power you can hold in a roughly steady state for about an hour. Few riders test it over a full hour, so most use a shorter test and convert the result. The calculator knows four protocols. ${link('en', '/guides/ftp-test-power-zones', 'Our FTP test guide')} explains how to ride them.`,
        table: 'tests',
        after: `Pick one test and stay with it, so your results stay comparable. The ramp test is short and hard to pace badly, but it can read high if you have a strong sprint. In the 8-minute test you ride two all-out efforts with 10 easy minutes between them. The calculator follows CTS, the coaching company behind the test, and counts only the better effort. Some apps average the two efforts, which gives ${ftp8avg} W instead of ${ftp8} W in the example.`,
      },
      {
        title: 'Sweet spot sits between zone 3 and zone 4',
        body: `Sweet spot is 88 to 94 % of FTP. Frank Overton of FasCat Coaching coined the term in 2005 and drew it wider, at 84 to 97 %. 88 to 94 % is the range TrainerRoad and most training plans use. It covers the top of zone 3 and the bottom of zone 4, so the calculator shows it as an overlay on both zones. At 250 W FTP, sweet spot is ${ss[0]}–${ss[1]} W. How it compares with polarised training is in our ${link('en', '/guides/sweet-spot-vs-polarized', 'sweet spot guide')}.`,
      },
      {
        title: 'How accurate are zones from a test?',
        body: 'Every short test only estimates your FTP. The studies give a clear picture of the error:',
        bullets: [
          'In trained riders, FTP from the 20-minute test lands within about ±9 to 12 % of a lab threshold for 95 % of riders (Borszcz 2019, Valenzuela 2018).',
          'In recreational riders it tends to read low. Below 4.5 W/kg peak power, FTP sat 6.5 % under the lactate threshold on average (Valenzuela 2018).',
          'In well-trained riders it can read high: the power they could hold at a steady lactate level was 93 % of their 20-minute FTP on average (Inglis 2020).',
          'Many riders cannot hold their test FTP for a full hour. In one study the average was 51 minutes, give or take 16 (Borszcz 2018).',
          `Two riders with the same FTP can have their first lactate threshold at different percentages. If zone 2 always feels too hard, your LT1 may sit lower than the model assumes. The ${link('en', '/guides/lactate-threshold-training', 'guide to LT1 and LT2')} shows how to check.`,
        ],
        after: 'Zones are a convention that works for most riders. Use them as a starting point, then adjust by how sessions feel and how you recover.',
      },
    ],
    faq: [
      { q: 'How do I calculate my power zones from FTP?', a: `Multiply your FTP by the zone limits: 55, 75, 90, 105 and 120 %. With an FTP of 250 W, zone 1 ends at ${z[0].hi} W, zone 2 at ${z[1].hi} W, zone 3 at ${z[2].hi} W, zone 4 at ${z[3].hi} W and zone 5 at ${z[4].hi} W. Zone 6 is everything above that, and zone 7 is all-out sprinting.` },
      { q: 'Which FTP test is the most accurate?', a: `The 20-minute test is the best studied: ride 20 minutes as hard as you can hold evenly and multiply the average by 0.95. A 280 W average gives an FTP of ${ftp20} W. An hour all-out is FTP by definition but hard to pace alone. The ramp test (best minute × 0.75, ${ftpRamp} W from a best minute of 360 W) is the easiest to ride well, but it can read high for riders with a strong sprint. Whichever you choose, repeat the same test so the results stay comparable.` },
      { q: 'Is sweet spot zone 3 or zone 4?', a: 'Both. Sweet spot is 88 to 94 % of FTP. That covers the top of zone 3 (76 to 90 %) and the bottom of zone 4 (91 to 105 %). Coggan’s model gives it no zone number of its own.' },
      { q: 'Why does zone 7 have no watt range?', a: 'Coggan defines zone 7 as maximal sprint power, and that is not a percentage of FTP. Two riders with the same FTP can sprint very differently. TrainingPeaks suggests a 15 to 20 second sprint test if you want a boundary between zone 6 and zone 7.' },
      { q: 'Why does my app show different zones?', a: 'There are several versions of the seven-zone model. Joe Friel shifts the limits by one point (zone 2 is 55 to 74 %, for example). Some apps end zone 6 at 150 %, and some use their own seven zones with sweet spot as a separate zone, so “zone 4” means something else there. Compare the percentages of FTP, because the zone numbers do not match across apps.' },
      { q: 'Why can’t I hold my FTP for an hour?', a: 'FTP from a short test is an estimate. In one study riders held their 20-minute FTP for 51 minutes on average, and some much shorter (Borszcz 2018). If threshold intervals keep falling apart, your FTP is probably set a little high. Lower it by a few percent and your zones move with it.' },
      { q: 'Can I train with heart-rate zones instead?', a: `Yes, with limits. Heart rate lags power by tens of seconds and drifts upward in the heat and on long rides, so intervals shorter than a few minutes cannot be paced by heart rate. Coggan’s heart-rate levels pair with power zones 1 to 5. The ${link('en', '/calculators/heart-rate-zones', 'heart-rate zones calculator')} works them out.` },
    ],
    sources,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    card: { title: 'Power zones', body: 'Seven Coggan zones in watts from your FTP or a test result, with sweet spot.' },
    ui: {
      modeFtp: 'I know my FTP', modeTest: 'FTP from a test',
      ftp: 'FTP', ftpHint: 'Functional threshold power: what you could hold for about an hour.',
      testTitle: 'Which test did you ride?',
      t20: '20-min test', ramp: 'Ramp test', t8: '8-min test', t60: '60-min test',
      t20Hint: 'average × 0.95', rampHint: 'best minute × 0.75', t8Hint: 'better effort × 0.90', t60Hint: 'average × 1.00',
      p_t20: 'Average power over 20 min', p_ramp: 'Best 1-min power', p_t8: 'Effort 1, average power', p2_t8: 'Effort 2, average power', p_t60: 'Average power over 60 min',
      hint_t20: 'Warm up well, then ride 20 minutes as hard as you can hold evenly.',
      hint_ramp: 'The steps get harder every minute until you stop. Enter your best 60 seconds, usually the last full step.',
      hint_t8: 'Two all-out efforts of 8 minutes with 10 easy minutes between them. The better one counts.',
      hint_t60: 'One hour at the highest power you can hold.',
      weight: 'Body weight (optional)', weightHint: 'For watts per kilo at FTP.', optional: 'optional',
      resultFtp: 'Your FTP', resultTest: 'FTP from your test',
      noteFtp: 'Zones after Coggan, in % of FTP.', noteTest: '{p} W × {f} = {ftp} W, zones after Coggan.', noteT8: '{p} W (better effort) × {f} = {ftp} W, zones after Coggan.',
      sweetSpot: 'Sweet spot', zone2: 'Zone 2', wkg: 'W/kg at FTP', zonesTitle: 'Your power zones',
      z1: 'Active recovery', z2: 'Endurance', z3: 'Tempo', z4: 'Lactate threshold', z5: 'VO2max', z6: 'Anaerobic capacity', z7: 'Neuromuscular power',
      z1Use: 'Recovery rides, warm-up, cool-down', z2Use: 'Long steady rides, most of your hours', z3Use: 'Steady climbs, brisk riding', z4Use: 'Threshold intervals, time trials',
      z5Use: 'Hard intervals of 3 to 8 min', z6Use: 'Very hard efforts of 30 s to 3 min', z7Use: 'Sprints of a few seconds',
      ssUse: 'Overlay on upper zone 3 and lower zone 4',
      z7Pct: 'no %', allOut: 'all-out', sprint: 'sprint',
      insFtp: 'Sweet spot, {a}–{b} W, covers the top of zone 3 and the bottom of zone 4.',
      ins_t20: 'For trained riders the 20-minute test is a good estimate. For recreational riders it often reads low, by 6.5 % on average in one study.',
      ins_ramp: 'The ramp test can read high if you have a strong sprint, because the last minutes lean on short-term power.',
      ins_t8: 'Only the better effort counts, as in the original CTS test. Averaging both, as some apps do, gives {avg} W.',
      ins_t60: 'An hour all-out is FTP by definition. Few riders can pace a full hour alone, so shorter tests are more common.',
      warnHigh: 'An FTP above 500 W is world-champion level for a 75 kg rider. Check your input.',
      rangeFtp: 'Enter an FTP between {min} and {max} W.', rangePower: 'Enter a power between {min} and {max} W.', rangeKg: 'Enter a weight between {min} and {max} {u}.',
      toWkg: 'Where does this FTP put you in watts per kilo?',
      tZone: 'Zone', tPct: '% of FTP', tFtpAt: 'FTP {w} W', tZonesNote: 'Zone 6 has no upper limit. Zone 7 is all-out sprinting and has no percentage.',
      tTest: 'Test', tFormula: 'Formula', tExample: 'Example', tFtp: 'FTP',
      f_t20: 'Average power × 0.95', f_ramp: 'Best 1-min power × 0.75', f_t8: 'Better of two efforts × 0.90', f_t60: 'Average power × 1.00',
    },
  },
  de: {
    seoTitle: 'Leistungszonen berechnen: FTP-Zonen-Rechner nach Coggan | ENDURE',
    seoDescription:
      'Kostenloser FTP-Zonen-Rechner: FTP oder Testergebnis (20 min, Rampe, 8 min, 60 min) eingeben und die sieben Leistungszonen nach Coggan in Watt sehen.',
    breadcrumb: 'Leistungszonen',
    h1: 'Leistungszonen berechnen',
    lede: 'Gib deine FTP ein oder das Ergebnis aus einem 20-Minuten-, Rampen-, 8-Minuten- oder Stundentest. Der Rechner zeigt dir die sieben Leistungszonen nach Andrew Coggan in Watt, mit Sweet Spot.',
    directAnswer: `Leistungszonen sind Prozentwerte deiner FTP. Im Modell von Andrew Coggan reicht Zone 1 bis 55 %, Zone 2 bis 75 %, Zone 3 bis 90 %, Zone 4 bis 105 % und Zone 5 bis 120 %. Zone 6 ist alles darüber, Zone 7 steht für Sprints mit voller Kraft. Bei einer FTP von 250 W liegt Zone 2 bei ${zr(1)}, Zone 4 bei ${zr(3)} und der Sweet Spot (88–94 %) bei ${ss[0]}–${ss[1]} W.`,
    sections: [
      {
        title: 'Die sieben Leistungszonen nach Coggan',
        body: 'Die Trainingsbereiche von Andrew Coggan sind die verbreitetsten Leistungszonen im Radsport. Jede Zone ist ein Bereich der Durchschnittsleistung, angegeben in Prozent deiner FTP. Die Tabelle zeigt die Watt für drei FTP-Werte. Der Rechner oben rechnet sie für deine aus.',
        table: 'zones',
        after: 'Coggan nennt für Zone 6 keine Obergrenze und für Zone 7 keinen Prozentwert, weil die Sprintleistung mehr von der Muskelkraft abhängt als von der Schwelle. Manche Apps lassen Zone 6 bei 150 % enden und Zone 7 dort beginnen. Das ist eine Konvention, deshalb lässt der Rechner sie weg. Coggans Tabelle hat außerdem eine Lücke von einem Prozentpunkt zwischen den Zonen, zum Beispiel zwischen 55 und 56 %. Der Rechner schließt sie: Jede Zone endet auf einem gerundeten Wattwert, die nächste beginnt ein Watt darüber.',
      },
      {
        title: 'Wofür die Zonen gut sind',
        body: 'Die Zonen beschreiben, wie hart eine Einheit ist und was sie vor allem trainiert. Typische Einsätze:',
        bullets: [
          '<strong>Zone 1, aktive Erholung:</strong> lockeres Kurbeln an Ruhetagen, Ein- und Ausfahren und die leichten Minuten zwischen Intervallen.',
          `<strong>Zone 2, Grundlage:</strong> lange, gleichmäßige Fahrten in einem Tempo, bei dem du dich noch unterhalten kannst. Hier liegt der Großteil deiner Trainingsstunden. Mehr dazu im ${link('de', '/guides/zone-2-endurance-training', 'Guide zu Zone 2')}.`,
          '<strong>Zone 3, Tempo:</strong> zügiges Fahren, das Konzentration braucht, etwa ein langer Anstieg mit gleichmäßiger Leistung.',
          '<strong>Zone 4, Laktatschwelle:</strong> Schwellenintervalle wie 2 × 20 Minuten und Zeitfahren.',
          '<strong>Zone 5, VO2max:</strong> harte Intervalle von etwa 3 bis 8 Minuten.',
          '<strong>Zone 6, anaerobe Kapazität:</strong> sehr harte Belastungen von 30 Sekunden bis 3 Minuten.',
          '<strong>Zone 7, neuromuskuläre Leistung:</strong> Sprints und Antritte von wenigen Sekunden. Die fährst du mit voller Kraft, ohne Wattziel.',
        ],
      },
      {
        title: 'FTP aus einem Test',
        body: `Die FTP ist die höchste Leistung, die du in einem annähernd gleichmäßigen Zustand etwa eine Stunde lang halten kannst. Kaum jemand testet eine volle Stunde, deshalb fahren die meisten einen kürzeren Test und rechnen das Ergebnis um. Der Rechner kennt vier Protokolle. Wie du sie fährst, steht in ${link('de', '/guides/ftp-test-power-zones', 'unserem Guide zum FTP-Test')}.`,
        table: 'tests',
        after: `Bleib bei einem Test, dann sind deine Ergebnisse vergleichbar. Der Rampentest ist kurz und schwer falsch einzuteilen, kann aber zu hoch ausfallen, wenn du einen starken Sprint hast. Beim 8-Minuten-Test fährst du zwei Belastungen mit voller Kraft und 10 lockere Minuten dazwischen. Der Rechner folgt CTS, der Trainerfirma hinter dem Test, und wertet nur die bessere Belastung. Manche Apps nehmen den Schnitt aus beiden, das ergibt im Beispiel ${ftp8avg} W statt ${ftp8} W.`,
      },
      {
        title: 'Der Sweet Spot liegt zwischen Zone 3 und Zone 4',
        body: `Der Sweet Spot liegt bei 88 bis 94 % der FTP. Frank Overton von FasCat Coaching hat den Begriff 2005 geprägt und ihn weiter gefasst, mit 84 bis 97 %. 88 bis 94 % ist der Bereich, den TrainerRoad und die meisten Trainingspläne verwenden. Er deckt das obere Ende von Zone 3 und das untere Ende von Zone 4 ab. Deshalb zeigt der Rechner ihn als Band über beiden Zonen. Bei 250 W FTP liegt der Sweet Spot bei ${ss[0]}–${ss[1]} W. Wie er sich zu polarisiertem Training verhält, steht im ${link('de', '/guides/sweet-spot-vs-polarized', 'Guide zu Sweet Spot')}.`,
      },
      {
        title: 'Wie genau sind Zonen aus einem Test?',
        body: 'Jeder kurze Test schätzt deine FTP nur. Die Studien zeigen recht klar, wie groß der Fehler ist:',
        bullets: [
          'Bei trainierten Fahrern liegt die FTP aus dem 20-Minuten-Test für 95 % der Fahrer innerhalb von etwa ±9 bis 12 % einer Laborschwelle (Borszcz 2019, Valenzuela 2018).',
          'Bei Freizeitfahrern fällt sie eher zu niedrig aus. Unter 4,5 W/kg Spitzenleistung lag die FTP im Schnitt 6,5 % unter der Laktatschwelle (Valenzuela 2018).',
          'Bei gut trainierten Fahrern kann sie zu hoch ausfallen: Die Leistung, die sie bei stabilem Laktat halten konnten, lag im Schnitt bei 93 % ihrer FTP aus dem 20-Minuten-Test (Inglis 2020).',
          'Viele halten ihre Test-FTP keine volle Stunde. In einer Studie waren es im Schnitt 51 Minuten, plus oder minus 16 (Borszcz 2018).',
          `Zwei Fahrer mit gleicher FTP können ihre erste Laktatschwelle bei ganz unterschiedlichen Prozentwerten haben. Wenn sich Zone 2 immer zu hart anfühlt, liegt deine LT1 vielleicht tiefer, als das Modell annimmt. Wie du das prüfst, zeigt der ${link('de', '/guides/lactate-threshold-training', 'Guide zu LT1 und LT2')}.`,
        ],
        after: 'Zonen sind eine Konvention, die für die meisten passt. Nimm sie als Ausgangspunkt und passe sie danach an, wie sich Einheiten anfühlen und wie du dich erholst.',
      },
    ],
    faq: [
      { q: 'Wie berechne ich meine Leistungszonen aus der FTP?', a: `Multipliziere deine FTP mit den Zonengrenzen: 55, 75, 90, 105 und 120 %. Bei 250 W FTP endet Zone 1 bei ${z[0].hi} W, Zone 2 bei ${z[1].hi} W, Zone 3 bei ${z[2].hi} W, Zone 4 bei ${z[3].hi} W und Zone 5 bei ${z[4].hi} W. Zone 6 ist alles darüber, Zone 7 der Sprint mit voller Kraft.` },
      { q: 'Welcher FTP-Test ist am genauesten?', a: `Der 20-Minuten-Test ist am besten untersucht: 20 Minuten so hart fahren, wie du gleichmäßig halten kannst, und den Schnitt mit 0,95 multiplizieren. Aus 280 W Schnitt werden ${ftp20} W FTP. Eine Stunde mit voller Kraft ist per Definition die FTP, aber allein schwer einzuteilen. Der Rampentest (beste Minute × 0,75, also ${ftpRamp} W aus einer besten Minute von 360 W) gelingt am leichtesten, kann aber bei Fahrern mit starkem Sprint zu hoch ausfallen. Egal welchen du wählst: Wiederhole denselben Test, dann bleiben die Ergebnisse vergleichbar.` },
      { q: 'Ist der Sweet Spot Zone 3 oder Zone 4?', a: 'Beides. Der Sweet Spot liegt bei 88 bis 94 % der FTP. Das deckt das obere Ende von Zone 3 (76 bis 90 %) und das untere Ende von Zone 4 (91 bis 105 %) ab. In Coggans Modell hat er keine eigene Zonennummer.' },
      { q: 'Warum hat Zone 7 keinen Wattbereich?', a: 'Coggan definiert Zone 7 als maximale Sprintleistung, und die ist kein Prozentwert der FTP. Zwei Fahrer mit gleicher FTP können sehr unterschiedlich sprinten. TrainingPeaks schlägt einen Sprinttest über 15 bis 20 Sekunden vor, wenn du eine Grenze zwischen Zone 6 und Zone 7 brauchst.' },
      { q: 'Warum zeigt meine App andere Zonen?', a: 'Vom Sieben-Zonen-Modell gibt es mehrere Fassungen. Joe Friel verschiebt die Grenzen um einen Prozentpunkt (Zone 2 ist dort zum Beispiel 55 bis 74 %). Manche Apps lassen Zone 6 bei 150 % enden, andere nutzen eigene sieben Zonen mit dem Sweet Spot als eigener Zone. „Zone 4“ bedeutet dort also etwas anderes. Vergleiche die Prozentwerte der FTP, denn die Zonennummern passen zwischen Apps nicht zusammen.' },
      { q: 'Warum halte ich meine FTP keine Stunde?', a: 'Die FTP aus einem kurzen Test ist eine Schätzung. In einer Studie hielten Fahrer ihre FTP aus dem 20-Minuten-Test im Schnitt 51 Minuten, manche deutlich kürzer (Borszcz 2018). Wenn deine Schwellenintervalle regelmäßig einbrechen, ist deine FTP wahrscheinlich etwas zu hoch angesetzt. Senke sie um ein paar Prozent, dann wandern die Zonen mit.' },
      { q: 'Kann ich stattdessen nach Pulszonen trainieren?', a: `Ja, mit Grenzen. Der Puls hinkt der Leistung um zig Sekunden hinterher und steigt bei Hitze und auf langen Fahrten an. Intervalle unter ein paar Minuten kannst du deshalb nicht nach Puls steuern. Coggans Pulsbereiche passen zu den Leistungszonen 1 bis 5. Der ${link('de', '/calculators/heart-rate-zones', 'Pulszonen-Rechner')} rechnet sie aus.` },
    ],
    sources,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    card: { title: 'Leistungszonen', body: 'Sieben Zonen nach Coggan in Watt, aus deiner FTP oder einem Testergebnis, mit Sweet Spot.' },
    ui: {
      modeFtp: 'Ich kenne meine FTP', modeTest: 'FTP aus einem Test',
      ftp: 'FTP', ftpHint: 'Functional Threshold Power: die Leistung, die du etwa eine Stunde halten kannst.',
      testTitle: 'Welchen Test bist du gefahren?',
      t20: '20-Minuten-Test', ramp: 'Rampentest', t8: '8-Minuten-Test', t60: '60-Minuten-Test',
      t20Hint: 'Schnitt × 0,95', rampHint: 'beste Minute × 0,75', t8Hint: 'bessere Runde × 0,90', t60Hint: 'Schnitt × 1,00',
      p_t20: 'Durchschnittsleistung über 20 min', p_ramp: 'Beste 1-Minuten-Leistung', p_t8: 'Runde 1, Durchschnittsleistung', p2_t8: 'Runde 2, Durchschnittsleistung', p_t60: 'Durchschnittsleistung über 60 min',
      hint_t20: 'Gut einfahren, dann 20 Minuten so hart fahren, wie du gleichmäßig halten kannst.',
      hint_ramp: 'Die Stufen werden jede Minute härter, bis du aufhörst. Trag deine besten 60 Sekunden ein, meist die letzte volle Stufe.',
      hint_t8: 'Zwei Belastungen über 8 Minuten mit voller Kraft und 10 lockeren Minuten dazwischen. Die bessere zählt.',
      hint_t60: 'Eine Stunde mit der höchsten Leistung, die du halten kannst.',
      weight: 'Körpergewicht (optional)', weightHint: 'Für Watt pro Kilo an der FTP.', optional: 'optional',
      resultFtp: 'Deine FTP', resultTest: 'FTP aus deinem Test',
      noteFtp: 'Zonen nach Coggan, in % der FTP.', noteTest: '{p} W × {f} = {ftp} W, Zonen nach Coggan.', noteT8: '{p} W (bessere Runde) × {f} = {ftp} W, Zonen nach Coggan.',
      sweetSpot: 'Sweet Spot', zone2: 'Zone 2', wkg: 'W/kg an der FTP', zonesTitle: 'Deine Leistungszonen',
      z1: 'Aktive Erholung', z2: 'Grundlage', z3: 'Tempo', z4: 'Laktatschwelle', z5: 'VO2max', z6: 'Anaerobe Kapazität', z7: 'Neuromuskuläre Leistung',
      z1Use: 'Erholung, Ein- und Ausfahren', z2Use: 'Lange, ruhige Fahrten, der Großteil deiner Stunden', z3Use: 'Gleichmäßige Anstiege, zügiges Fahren', z4Use: 'Schwellenintervalle, Zeitfahren',
      z5Use: 'Harte Intervalle von 3 bis 8 min', z6Use: 'Sehr harte Belastungen von 30 s bis 3 min', z7Use: 'Sprints von wenigen Sekunden',
      ssUse: 'Band über dem oberen Teil von Zone 3 und dem unteren von Zone 4',
      z7Pct: 'kein %', allOut: 'Vollgas', sprint: 'Sprint',
      insFtp: 'Der Sweet Spot, {a}–{b} W, deckt das obere Ende von Zone 3 und das untere Ende von Zone 4 ab.',
      ins_t20: 'Für trainierte Fahrer ist der 20-Minuten-Test eine gute Schätzung. Bei Freizeitfahrern fällt er oft zu niedrig aus, in einer Studie im Schnitt um 6,5 %.',
      ins_ramp: 'Der Rampentest kann zu hoch ausfallen, wenn du einen starken Sprint hast, weil die letzten Minuten auf die Kurzzeitleistung gehen.',
      ins_t8: 'Nur die bessere Runde zählt, wie im ursprünglichen CTS-Test. Der Schnitt aus beiden, wie ihn manche Apps nehmen, ergibt {avg} W.',
      ins_t60: 'Eine Stunde mit voller Kraft ist per Definition die FTP. Kaum jemand teilt sich allein eine volle Stunde gut ein, deshalb sind kürzere Tests üblicher.',
      warnHigh: 'Eine FTP über 500 W ist bei 75 kg Weltmeister-Niveau. Prüf deine Eingabe.',
      rangeFtp: 'Gib eine FTP zwischen {min} und {max} W ein.', rangePower: 'Gib eine Leistung zwischen {min} und {max} W ein.', rangeKg: 'Gib ein Gewicht zwischen {min} und {max} {u} ein.',
      toWkg: 'Wo stehst du mit dieser FTP in Watt pro Kilo?',
      tZone: 'Zone', tPct: '% der FTP', tFtpAt: 'FTP {w} W', tZonesNote: 'Zone 6 hat keine Obergrenze. Zone 7 ist Sprint mit voller Kraft und hat keinen Prozentwert.',
      tTest: 'Test', tFormula: 'Formel', tExample: 'Beispiel', tFtp: 'FTP',
      f_t20: 'Durchschnittsleistung × 0,95', f_ramp: 'Beste 1-Minuten-Leistung × 0,75', f_t8: 'Bessere von zwei Runden × 0,90', f_t60: 'Durchschnittsleistung × 1,00',
    },
  },
};
