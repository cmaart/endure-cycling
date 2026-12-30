import type { BlogEntry } from './types';
import { localeHref, type Lang } from '../../utils/paths';

// Formats, % FTP targets and session lengths are those of the workout library
// (app repo: docs/features/workout-library-vo2max-variant-proposal.md); the
// training advice follows docs/coach-philosophy/philosophy.md there. The
// studies were checked against their PubMed abstracts on 2026-12-15 and again on 2026-12-30.

const link = (lang: Lang, path: string, text: string) =>
  `<a href="${localeHref(lang, path)}" class="font-semibold text-accent underline underline-offset-4 hover:no-underline">${text}</a>`;

const shot = (lang: Lang, file: string, alt: string) => ({
  src: `/assets/blog/vo2max-intervals/${lang}/${file}.webp`,
  width: 720,
  height: 1600,
  alt,
});

// Drawings from the Instagram carousel of this article, rendered without the
// slide frame: `node scripts/social/carousel/render.mjs vo2max-intervals --figures`.
const fig = (lang: Lang, name: string, height: number, alt: string) => ({
  src: `/assets/blog/vo2max-intervals/${lang}/fig-${name}.webp`,
  width: 1080,
  height,
  alt,
});

const sources = [
  {
    label: 'Rønnestad et al. 2020, Superior performance improvements in elite cyclists following short-interval vs effort-matched long-interval training, Scand J Med Sci Sports',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31977120/',
  },
  {
    label: 'Appelhans et al. 2025, Multiple short intervals induce longer time above 90% of maximal oxygen consumption than long intervals when matched by similar fixed intensity, but not during self-paced cycling ergometry, Int J Sports Physiol Perform',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40328438/',
  },
  {
    label: 'Schoenmakers et al. 2026, Time spent at or near VO2max during high-intensity interval training: a systematic review and meta-analysis, BMC Sports Sci Med Rehabil',
    url: 'https://pubmed.ncbi.nlm.nih.gov/42237396/',
  },
  {
    label: 'Seiler et al. 2013, Adaptations to aerobic interval training: interactive effects of exercise intensity and total work duration, Scand J Med Sci Sports',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21812820/',
  },
];

export const vo2maxIntervals: BlogEntry = {
  en: {
    category: 'training',
    datePublished: '2026-12-15',
    dateModified: '2026-12-30',
    seoTitle: 'VO2max Intervals for Cyclists: 30/30, 40/20 and 30/15',
    seoDescription:
      'How to ride VO2max intervals on the bike: 30/30, 40/20 and 30/15 compared, how many sets to do, how hard to go and why short intervals belong in SIM mode.',
    h1: 'VO2max intervals: how to ride 30/30, 40/20 and 30/15',
    teaser: 'Which format to start with, how many sets you need and why you should switch ERG mode off for them.',
    directAnswer:
      'Start with 30/30: 30 seconds hard, 30 seconds easy, in 3 sets of 6 to 10 repeats with about 5 minutes of easy riding between the sets. Ride every repeat as hard as you can still repeat at the end of the set. Use SIM mode, because ERG mode reacts too slowly for 30-second efforts. When 3 sets of 10 feel under control, move on to 40/20 or 30/15. One or two of these sessions a week are enough.',
    hero: shot('en', 'workout', 'A 30/30 workout with 3 sets of 10 in the ENDURE library, with the interval profile and the hint to ride short intervals by feel in SIM mode'),
    cardFocus: 15,
    sections: [
      {
        title: 'What do VO2max intervals train?',
        image: fig('en', 'ceiling', 500, 'Drawing: FTP as a block that pushes up against the VO2max line above it'),
        body: [
          'VO2max is the most oxygen your body can take up and use per minute. It sets the ceiling for your endurance. Your threshold sits below it, and the closer the two get, the harder it becomes to raise your FTP until the ceiling moves as well.',
          `VO2max intervals push your breathing and your heart close to that ceiling and keep them there for some minutes in total. Nobody holds that effort for long in one go, which is why it is cut into pieces. If you want to know where you stand, the ${link('en', '/calculators/vo2max', 'VO2max calculator')} estimates your value from a hard 5-minute effort.`,
        ],
      },
      {
        title: 'Why short intervals?',
        image: fig('en', 'short-vs-long', 712, 'Result of the study by Rønnestad et al. 2020: 20-minute power rose by 4.7 % with 3 × 13 × 30/15 and fell by 1.4 % with 4 × 5 minutes, with no difference in VO2max between the groups'),
        body: [
          'With 30 or 40 seconds of work followed by a short, easy break, your legs recover a little while your oxygen uptake stays high. You collect more time at high power than in one long effort, and most riders find the session easier to get through mentally.',
          'The study most people quote compared 3 sets of 13 × 30/15 with 4 × 5 minutes at matched effort, in 18 elite cyclists over three weeks. The short-interval group gained 4.7 % in a 20-minute test on average, the long-interval group lost 1.4 %. VO2max itself changed about the same in both groups, and these were elite riders doing three hard sessions a week. Whether you would gain as much is an open question.',
          'A 2026 meta-analysis of 239 protocols speaks for longer intervals: efforts of two minutes or more produced more time near VO2max within a session. We still start riders on the short ones because the sessions are easy to size and easy to repeat, and the AI coach in ENDURE uses them as its default.',
        ],
      },
      {
        title: 'What is the difference between 30/30, 40/20 and 30/15?',
        body: [
          'The first number is the effort in seconds, the second the recovery. With 40/20 and 30/15 you get half as much recovery per second of work as with 30/30, so they feel harder.',
        ],
        stats: [
          { value: '30/30', label: 'The entry', note: 'As much recovery as work. Start here. For many riders it is enough for good.' },
          { value: '40/20', label: 'The next step', note: 'Longer effort, shorter break. For riders who handle 3 × 10 × 30/30 well.' },
          { value: '30/15', label: 'Little recovery', note: 'The format from the study above. The sets get hard early.' },
        ],
      },
      {
        title: 'How hard should each repeat be?',
        image: fig('en', 'pacing', 582, 'Two power patterns over a set: bars that fall away half way through mean too hard, even bars with room for five more repeats mean too easy'),
        body: [
          'As hard as you can repeat until the set is over. The last two or three repeats should cost you real effort, and you should still finish them at about the power of the first ones. If your power collapses half way through the set, you started too hard. If you could add five more repeats, you started too easy.',
          'In the ENDURE library the efforts are set to 125 % of FTP for 30/30 and 30/15 and to 120 % for 40/20, with the recoveries at 50 %. At an FTP of 250 W that is about 313 W and 300 W. Treat these numbers as a rough guide. How far above FTP a rider can go for 30 seconds differs a lot between people, so the same percentage is too easy for one and impossible for another. Riding above the target is fine.',
        ],
      },
      {
        title: 'Why SIM mode instead of ERG mode?',
        image: fig('en', 'self-paced', 757, 'Result of the study by Appelhans et al. 2025: 7 minutes above 90 % of VO2max at a fixed target, 19 minutes when the intervals were paced by feel'),
        body: [
          'In ERG mode the trainer holds a fixed target power. It needs a few seconds to get there and a few more to let go again. In a 10-minute threshold block you do not notice. In a 30-second effort that is a good part of the interval, and the recovery starts late too.',
          'In SIM mode the effort starts when you push and ends when you stop pushing. You also learn to pace yourself. In a study with twelve well-trained athletes, power, oxygen uptake and time above 90 % of VO2max were all higher when they paced the intervals themselves at maximal effort than when the target was fixed.',
          `You have to shift for it: one or two gears heavier for the effort, back for the recovery. If you ride with a Zwift Cog, the plus and minus buttons of a ${link('en', '/features/zwift-click', 'Zwift Click')} do that job in ENDURE.`,
        ],
      },
      {
        title: 'How do you ride a session?',
        image: fig('en', 'session', 505, 'A session of three sets of ten 30-second efforts with 5 minutes of easy riding between the sets'),
        body: ['This is how 3 × 10 × 30/30 looks in practice. With warmup and cooldown it takes about 75 minutes.'],
        ordered: true,
        bullets: [
          '<strong>Warm up for 20 minutes.</strong> Build up gently and add two or three short blocks just below threshold. With cold legs the first set turns into the warmup.',
          '<strong>Switch to SIM mode</strong> before the first set and find the gear you want for the efforts.',
          '<strong>Hold back in the first three repeats.</strong> They always feel easy. Your oxygen uptake needs a minute or two to climb.',
          '<strong>Keep pedalling in the 30-second breaks.</strong> Easy, at about half your FTP, without letting your legs go slack.',
          '<strong>Ride 5 minutes easy between the sets</strong> and take them seriously, so that the second and third set are as good as the first.',
          '<strong>Stop when the power falls away.</strong> Two good sets and an easy spin are worth more than a third set at tempo pace.',
        ],
      },
      {
        title: 'How many sets, and how do you progress?',
        image: fig('en', 'progression', 793, 'Progression in three steps: 3 × 6 × 30/30 with 9 minutes of work, 3 × 10 × 30/30 with 15 minutes, 3 × 8 × 40/20 with 16 minutes'),
        body: [
          'A normal session has at least 3 sets of 6, which is 9 minutes of hard work. From there, add repeats to the sets first and a fourth set later. Keep the effort the same when you do: every repeat as hard as you can still repeat at the end of the set. The watts depend on the format. With the longer effort and shorter break of 40/20 you ride a little lower than in 30/30, and the library sets 120 % of FTP for it instead of 125 %.',
        ],
        bullets: [
          '<strong>Getting started:</strong> 3 × 6 × 30/30, 9 minutes of work.',
          '<strong>Solid:</strong> 3 × 10 × 30/30, 15 minutes of work. Once this goes well, try 40/20.',
          '<strong>Switching to 40/20:</strong> 3 × 6 to 3 × 8, which is 12 to 16 minutes of work. After that you can alternate the formats from week to week.',
          '<strong>After a break or in a recovery week:</strong> 2 × 6 × 30/30 as a reminder.',
          '<strong>From about 50 onwards,</strong> or if you simply want to stay fit: 30/30 is plenty. 40/20 takes longer to recover from.',
        ],
      },
      {
        title: 'When are longer intervals the better choice?',
        body: [
          'Intervals of 3 to 5 minutes, such as 4 × 4, bring variety after several weeks of 30/30, and some riders simply like them better. They also work in ERG mode, because the trainer has time to settle. In a seven-week study with recreational cyclists, 4 × 8 minutes at a slightly lower intensity even beat 4 × 4 minutes. Pick the format you can ride well and do not dread.',
        ],
      },
      {
        title: 'How often per week?',
        body: [
          `One or two hard sessions a week, with at least one easy day in between. Everything else stays easy, otherwise you bring tired legs to the intervals and ride them too softly. How that fits with sweet spot and endurance rides is covered in ${link('en', '/guides/sweet-spot-vs-polarized', 'sweet spot vs polarized training')} and in our ${link('en', '/guides/zone-2-endurance-training', 'guide to zone 2')}.`,
          'Skip the session when you are ill, when you have slept badly for several nights or when your legs already hurt on the stairs. You can still ride it in two days.',
        ],
      },
    ],
    inAppAfter: 6,
    inApp: {
      title: 'How to do this in ENDURE',
      steps: [
        'Let the AI coach plan it: when a VO2max day fits, it usually picks short intervals, sizes the sets by what you have ridden lately and tells you why.',
        'Or open the library under <strong>Training</strong>, choose VO2max and pick 30/30, 40/20 or 30/15 with the number of sets you want.',
        'Start the ride and tap <strong>ERG</strong> to switch to SIM mode before the first set.',
        'Afterwards the coach reviews the ride and takes it into account for the next VO2max session.',
      ],
      image: shot('en', 'coach', 'Coach chat in ENDURE: the AI coach explains a 30/30 session and recommends riding it in SIM mode by feel'),
    },
    faq: [
      {
        q: 'Can I ride 30/30 in ERG mode anyway?',
        a: 'Yes. You will notice that the power arrives late and leaves late, and that the target may not fit you. If you stay in ERG mode, raise your cadence a second or two before the effort begins and adjust the intensity after the first set.',
      },
      {
        q: 'Why is my heart rate so low in the first repeats?',
        a: 'Heart rate lags behind. In 30-second efforts it climbs over the whole set and only gets high towards the end. Go by power and feel, and look at heart rate after the ride.',
      },
      {
        q: 'Are 30/30 intervals suitable for beginners?',
        a: 'If you have been riding regularly for a couple of months, yes. Begin with 2 sets of 6 and see how you feel two days later. With a heart condition, or when you return after an illness, talk to a doctor before you ride intervals this hard.',
      },
      {
        q: 'Do I need an FTP test for this?',
        a: 'No. You ride these intervals by feel, and the target is only a guide. ENDURE also estimates your FTP from your rides, so the guide stays current without a test.',
      },
    ],
    sources,
    related: [
      { href: '/features/ai-coach', label: 'How the AI coach picks your session' },
      { href: '/calculators/vo2max', label: 'VO2max calculator for cycling' },
      { href: '/features/zwift-click', label: 'Shifting in SIM mode with the Zwift Click' },
      { href: '/guides/sweet-spot-vs-polarized', label: 'Sweet spot vs polarized training' },
    ],
    ctaTitle: 'Ride your first 30/30 today',
    ctaBody: 'ENDURE plans your VO2max sessions, controls your smart trainer and reviews every ride. 14 days free, no payment details needed.',
  },
  de: {
    category: 'training',
    datePublished: '2026-12-15',
    dateModified: '2026-12-30',
    seoTitle: 'VO2max-Intervalle am Rad: 30/30, 40/20 und 30/15',
    seoDescription:
      'So fährst du VO2max-Intervalle am Rad: 30/30, 40/20 und 30/15 im Vergleich, wie viele Serien, wie hart und warum kurze Intervalle in den SIM-Modus gehören.',
    h1: 'VO2max-Intervalle: 30/30, 40/20 und 30/15 richtig fahren',
    teaser: 'Mit welchem Format du anfängst, wie viele Serien du brauchst und warum du den ERG-Modus dafür ausschaltest.',
    directAnswer:
      'Fang mit 30/30 an: 30 Sekunden hart, 30 Sekunden locker, in 3 Serien zu 6 bis 10 Wiederholungen, dazwischen etwa 5 Minuten lockeres Fahren. Fahr jede Wiederholung so hart, wie du es bis zum Ende der Serie durchhältst. Nimm dafür den SIM-Modus, denn der ERG-Modus reagiert für 30-Sekunden-Belastungen zu träge. Wenn du 3 Serien zu 10 gut im Griff hast, wechselst du zu 40/20 oder 30/15. Ein bis zwei solche Einheiten pro Woche reichen.',
    hero: shot('de', 'workout', 'Ein 30/30-Workout mit 3 Serien zu 10 in der ENDURE-Bibliothek, mit Intervallprofil und dem Hinweis, kurze Intervalle nach Gefühl im SIM-Modus zu fahren'),
    cardFocus: 15,
    sections: [
      {
        title: 'Was trainieren VO2max-Intervalle?',
        image: fig('de', 'ceiling', 500, 'Zeichnung: die FTP als Block, der von unten gegen die VO2max-Linie drückt'),
        body: [
          'Die VO2max ist die größte Menge Sauerstoff, die dein Körper pro Minute aufnehmen und nutzen kann. Sie ist die Obergrenze deiner Ausdauer. Deine Schwelle liegt darunter, und je näher sie an diese Grenze rückt, desto schwerer steigt deine FTP weiter, bis sich auch die Grenze bewegt.',
          `VO2max-Intervalle bringen Atmung und Herz nah an diese Obergrenze und halten sie dort insgesamt einige Minuten. Am Stück schafft das niemand lange, deshalb teilt man die Belastung auf. Wo du stehst, schätzt der ${link('de', '/calculators/vo2max', 'VO2max-Rechner')} aus einer harten 5-Minuten-Belastung.`,
        ],
      },
      {
        title: 'Warum kurze Intervalle?',
        image: fig('de', 'short-vs-long', 712, 'Ergebnis der Studie von Rønnestad et al. 2020: Die 20-Minuten-Leistung stieg mit 3 × 13 × 30/15 um 4,7 % und sank mit 4 × 5 Minuten um 1,4 %, bei der VO2max gab es keinen Unterschied zwischen den Gruppen'),
        body: [
          'Bei 30 oder 40 Sekunden Belastung und einer kurzen, lockeren Pause erholen sich die Beine ein wenig, während die Sauerstoffaufnahme hoch bleibt. Du sammelst mehr Zeit mit hoher Leistung als in einem langen Stück, und für die meisten ist die Einheit im Kopf leichter zu schaffen.',
          'Die bekannteste Studie dazu verglich 3 Serien zu 13 × 30/15 mit 4 × 5 Minuten bei gleicher Anstrengung, mit 18 Elite-Radfahrern über drei Wochen. Die Gruppe mit kurzen Intervallen verbesserte sich im 20-Minuten-Test im Schnitt um 4,7 %, die andere verlor 1,4 %. Die VO2max selbst veränderte sich in beiden Gruppen ähnlich, und es waren Elitefahrer mit drei harten Einheiten pro Woche. Ob du genauso viel gewinnen würdest, ist offen.',
          'Eine Metaanalyse von 2026 mit 239 Protokollen spricht eher für längere Intervalle: Belastungen ab zwei Minuten brachten innerhalb einer Einheit mehr Zeit nahe der VO2max. Wir fangen trotzdem mit den kurzen an, weil sich die Einheiten gut dosieren und gut wiederholen lassen, und auch der KI-Coach in ENDURE nimmt sie als Standard.',
        ],
      },
      {
        title: 'Was ist der Unterschied zwischen 30/30, 40/20 und 30/15?',
        body: [
          'Die erste Zahl ist die Belastung in Sekunden, die zweite die Pause. Bei 40/20 und 30/15 bekommst du pro Sekunde Belastung nur halb so viel Erholung wie bei 30/30, deshalb fühlen sie sich härter an.',
        ],
        stats: [
          { value: '30/30', label: 'Der Einstieg', note: 'Gleich viel Pause wie Belastung. Damit fängst du an, und vielen reicht es auf Dauer.' },
          { value: '40/20', label: 'Der nächste Schritt', note: 'Längere Belastung, kürzere Pause. Passt, wenn du 3 × 10 × 30/30 gut verträgst.' },
          { value: '30/15', label: 'Wenig Pause', note: 'Das Format aus der Studie oben. Die Serien werden früh hart.' },
        ],
      },
      {
        title: 'Wie hart fährst du jede Wiederholung?',
        image: fig('de', 'pacing', 582, 'Zwei Leistungsverläufe über eine Serie: Balken, die in der Mitte einbrechen, bedeuten zu hart, gleichmäßige Balken mit Luft für fünf weitere Wiederholungen bedeuten zu locker'),
        body: [
          'So hart, wie du es bis zum Ende der Serie wiederholen kannst. Die letzten zwei, drei Wiederholungen sollen dich richtig fordern, und du fährst sie trotzdem noch ungefähr mit der Leistung der ersten. Bricht deine Leistung schon in der Mitte der Serie ein, bist du zu hart gestartet. Könntest du noch fünf Wiederholungen anhängen, war es zu locker.',
          'In der ENDURE-Bibliothek sind die Belastungen bei 30/30 und 30/15 auf 125 % der FTP eingestellt, bei 40/20 auf 120 %, die Pausen auf 50 %. Bei 250 W FTP sind das rund 313 W und 300 W. Nimm diese Werte als groben Richtwert. Wie weit jemand für 30 Sekunden über die FTP gehen kann, ist sehr verschieden. Derselbe Prozentwert ist für die eine zu leicht und für den anderen nicht fahrbar. Über dem Ziel zu fahren ist in Ordnung.',
        ],
      },
      {
        title: 'Warum SIM-Modus und nicht ERG-Modus?',
        image: fig('de', 'self-paced', 757, 'Ergebnis der Studie von Appelhans et al. 2025: 7 Minuten über 90 % der VO2max mit fester Zielleistung, 19 Minuten, wenn die Intervalle nach Gefühl gefahren wurden'),
        body: [
          'Im ERG-Modus hält der Trainer eine feste Zielleistung. Er braucht ein paar Sekunden, bis er dort ist, und noch ein paar, bis er wieder loslässt. In einem 10-Minuten-Block an der Schwelle merkst du davon nichts. Bei 30 Sekunden ist das ein guter Teil des Intervalls, und auch die Pause beginnt zu spät.',
          'Im SIM-Modus beginnt die Belastung, wenn du antrittst, und endet, wenn du aufhörst zu drücken. Nebenbei lernst du, dir die Kraft einzuteilen. In einer Studie mit zwölf gut trainierten Athleten waren Leistung, Sauerstoffaufnahme und die Zeit über 90 % der VO2max höher, wenn sie die Intervalle mit maximalem Einsatz selbst einteilten, als mit fester Vorgabe.',
          `Dafür musst du schalten: für die Belastung ein, zwei Gänge schwerer, für die Pause zurück. Fährst du mit einem Zwift Cog, übernehmen das in ENDURE die Plus- und Minus-Tasten des ${link('de', '/features/zwift-click', 'Zwift Click')}.`,
        ],
      },
      {
        title: 'Wie läuft eine Einheit ab?',
        image: fig('de', 'session', 505, 'Eine Einheit aus drei Serien mit je zehn Belastungen von 30 Sekunden und 5 Minuten lockerem Fahren zwischen den Serien'),
        body: ['So sieht 3 × 10 × 30/30 in der Praxis aus. Mit Warmup und Cooldown dauert die Einheit rund 75 Minuten.'],
        ordered: true,
        bullets: [
          '<strong>Wärm dich 20 Minuten auf.</strong> Steigere langsam und bau zwei, drei kurze Blöcke knapp unter der Schwelle ein. Mit kalten Beinen wird die erste Serie zum Warmup.',
          '<strong>Wechsle vor der ersten Serie in den SIM-Modus</strong> und such dir den Gang für die Belastungen.',
          '<strong>Halt dich in den ersten drei Wiederholungen zurück.</strong> Sie fühlen sich immer leicht an. Die Sauerstoffaufnahme braucht ein, zwei Minuten, bis sie oben ist.',
          '<strong>Tritt in den 30 Sekunden Pause weiter.</strong> Locker, etwa mit der halben FTP, ohne die Beine hängen zu lassen.',
          '<strong>Fahr zwischen den Serien 5 Minuten locker</strong> und nimm das ernst, damit die zweite und dritte Serie so gut werden wie die erste.',
          '<strong>Hör auf, wenn die Leistung wegbricht.</strong> Zwei gute Serien und lockeres Ausfahren bringen mehr als eine dritte Serie im Tempobereich.',
        ],
      },
      {
        title: 'Wie viele Serien, und wie steigerst du dich?',
        image: fig('de', 'progression', 793, 'Steigerung in drei Schritten: 3 × 6 × 30/30 mit 9 Minuten Belastung, 3 × 10 × 30/30 mit 15 Minuten, 3 × 8 × 40/20 mit 16 Minuten'),
        body: [
          'Eine normale Einheit hat mindestens 3 Serien zu 6, das sind 9 Minuten harte Arbeit. Von dort aus kommen zuerst Wiederholungen dazu, später eine vierte Serie. Die Anstrengung bleibt dabei gleich: jede Wiederholung so hart, wie du sie am Ende der Serie noch wiederholen kannst. Die Wattzahl hängt vom Format ab. Mit der längeren Belastung und der kürzeren Pause bei 40/20 fährst du etwas niedriger als bei 30/30, die Bibliothek setzt dafür 120 % der FTP statt 125 %.',
        ],
        bullets: [
          '<strong>Zum Einstieg:</strong> 3 × 6 × 30/30, 9 Minuten Belastung.',
          '<strong>Solide:</strong> 3 × 10 × 30/30, 15 Minuten Belastung. Klappt das gut, probier 40/20.',
          '<strong>Umstieg auf 40/20:</strong> 3 × 6 bis 3 × 8, das sind 12 bis 16 Minuten Belastung. Danach kannst du die Formate von Woche zu Woche wechseln.',
          '<strong>Nach einer Pause oder in der Erholungswoche:</strong> 2 × 6 × 30/30 als Erinnerung.',
          '<strong>Ab etwa 50</strong> oder wenn du einfach fit bleiben willst: 30/30 reicht völlig. Von 40/20 erholst du dich langsamer.',
        ],
      },
      {
        title: 'Wann sind längere Intervalle besser?',
        body: [
          'Intervalle von 3 bis 5 Minuten, zum Beispiel 4 × 4, bringen Abwechslung nach mehreren Wochen 30/30, und manchen liegen sie einfach mehr. Sie funktionieren auch im ERG-Modus, weil der Trainer genug Zeit zum Einregeln hat. In einer siebenwöchigen Studie mit Hobbyfahrern schnitten 4 × 8 Minuten bei etwas niedrigerer Intensität sogar besser ab als 4 × 4 Minuten. Nimm das Format, das du sauber fahren kannst und vor dem dir nicht graut.',
        ],
      },
      {
        title: 'Wie oft pro Woche?',
        body: [
          `Ein bis zwei harte Einheiten pro Woche, mit mindestens einem lockeren Tag dazwischen. Alles andere bleibt locker, sonst kommst du müde zu den Intervallen und fährst sie zu weich. Wie das mit Sweet Spot und Grundlage zusammenpasst, steht in ${link('de', '/guides/sweet-spot-vs-polarized', 'Sweet Spot vs. polarisiertes Training')} und im ${link('de', '/guides/zone-2-endurance-training', 'Guide zu Zone 2')}.`,
          'Lass die Einheit aus, wenn du krank bist, mehrere Nächte schlecht geschlafen hast oder die Beine schon auf der Treppe schmerzen. In zwei Tagen kannst du sie immer noch fahren.',
        ],
      },
    ],
    inAppAfter: 6,
    inApp: {
      title: 'So machst du das in ENDURE',
      steps: [
        'Lass den KI-Coach planen: Passt ein VO2max-Tag, nimmt er meist kurze Intervalle, richtet die Serien nach deinen letzten Fahrten und sagt dir, warum.',
        'Oder öffne unter <strong>Training</strong> die Bibliothek, wähl VO2max und such dir 30/30, 40/20 oder 30/15 mit der passenden Zahl an Serien aus.',
        'Starte die Fahrt und tipp vor der ersten Serie auf <strong>ERG</strong>, um in den SIM-Modus zu wechseln.',
        'Danach wertet der Coach die Fahrt aus und berücksichtigt sie bei der nächsten VO2max-Einheit.',
      ],
      image: shot('de', 'coach', 'Coach-Chat in ENDURE: Der KI-Coach erklärt eine 30/30-Einheit und empfiehlt, sie im SIM-Modus nach Gefühl zu fahren'),
    },
    faq: [
      {
        q: 'Kann ich 30/30 trotzdem im ERG-Modus fahren?',
        a: 'Ja. Du wirst merken, dass die Leistung spät kommt und spät wieder geht und dass das Ziel vielleicht nicht zu dir passt. Bleibst du im ERG-Modus, erhöh die Trittfrequenz ein, zwei Sekunden vor dem Start und passe die Intensität nach der ersten Serie an.',
      },
      {
        q: 'Warum ist mein Puls in den ersten Wiederholungen so niedrig?',
        a: 'Der Puls hinkt hinterher. Bei 30-Sekunden-Belastungen steigt er über die ganze Serie und ist erst gegen Ende hoch. Richte dich nach Leistung und Gefühl und schau dir den Puls nach der Fahrt an.',
      },
      {
        q: 'Sind 30/30-Intervalle für Einsteiger geeignet?',
        a: 'Wenn du seit ein paar Monaten regelmäßig fährst, ja. Fang mit 2 Serien zu 6 an und schau, wie es dir zwei Tage später geht. Mit einer Herzerkrankung oder nach einer Krankheit sprich vor so harten Intervallen mit einer Ärztin oder einem Arzt.',
      },
      {
        q: 'Brauche ich dafür einen FTP-Test?',
        a: 'Nein. Du fährst diese Intervalle nach Gefühl, die Vorgabe ist nur ein Richtwert. ENDURE schätzt deine FTP außerdem aus deinen Fahrten, der Richtwert bleibt also auch ohne Test aktuell.',
      },
    ],
    sources,
    related: [
      { href: '/features/ai-coach', label: 'Wie der KI-Coach deine Einheit auswählt' },
      { href: '/calculators/vo2max', label: 'VO2max-Rechner fürs Rad' },
      { href: '/features/zwift-click', label: 'Schalten im SIM-Modus mit dem Zwift Click' },
      { href: '/guides/sweet-spot-vs-polarized', label: 'Sweet Spot vs. polarisiertes Training' },
    ],
    ctaTitle: 'Fahr heute deine ersten 30/30',
    ctaBody: 'ENDURE plant deine VO2max-Einheiten, steuert deinen Smart Trainer und wertet jede Fahrt aus. 14 Tage gratis, ohne Zahlungsdaten.',
  },
};
