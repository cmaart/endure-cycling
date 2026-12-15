import type { BlogEntry } from './types';
import { localeHref, type Lang } from '../../utils/paths';

// Facts: app repo, docs/features/features.md section 2 (AI Workout generator,
// live since September 2026). Labels quoted from the app's .arb files
// (`aiWorkout*`).

const link = (lang: Lang, path: string, text: string) =>
  `<a href="${localeHref(lang, path)}" class="font-semibold text-accent underline underline-offset-4 hover:no-underline">${text}</a>`;

const shot = (lang: Lang, file: string, alt: string) => ({
  src: `/assets/blog/workout-from-text/${lang}/${file}.webp`,
  width: 720,
  height: 1600,
  alt,
});

export const workoutFromText: BlogEntry = {
  en: {
    category: 'product',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    seoTitle: 'AI Workout Generator for Cycling: Type It, Ride It | ENDURE',
    seoDescription:
      'Type "3x10min sweet spot with 5min rest" and ENDURE builds the workout for your smart trainer, warmup and cooldown included. Change it by text, or export it.',
    h1: 'Type your workout, then ride it',
    teaser: 'ENDURE turns one sentence into a structured workout for your smart trainer, with warmup and cooldown.',
    directAnswer:
      'In ENDURE you can write a workout as a sentence, for example “3x10min sweet spot with 5min rest”. The AI turns it into a structured session with warmup and cooldown that you can ride on your smart trainer straight away. If something is off, you type the change and the preview updates. You can save the result, adjust it by hand or export it as a file.',
    hero: shot('en', 'result', 'Finished AI workout in ENDURE: 3 sets of 10 times 30/30 with the interval profile and the buttons Customize and Start workout'),
    cardFocus: 70,
    sections: [
      {
        title: 'What can you type?',
        body: ['Whatever you would say to a training partner. Numbers are taken as you write them, and you can leave out the rest.'],
        bullets: [
          '<strong>Exact:</strong> “3x10min sweet spot with 5min rest”',
          '<strong>Short intervals:</strong> “3 sets of 10x 30/30, 5 min easy between sets”',
          '<strong>Loose:</strong> “2h endurance” or “easy with some sweet spot”',
          '<strong>With filler:</strong> “2x15min FatMax, the rest easy” with a duration of 1:30 h. The time around the intervals is filled with easy riding.',
        ],
      },
      {
        title: 'What does ENDURE add by itself?',
        body: [
          'You always get a warmup and a cooldown. Before hard intervals the warmup takes 20 minutes and includes three short blocks below threshold, before easy rides it is shorter. If you pick a duration and your intervals need less, ENDURE adds easy riding before and after them so the total fits.',
          'All targets are percentages of your FTP, so the workout still fits in three months when your FTP has changed.',
        ],
      },
      {
        title: 'What if it is not quite right?',
        body: [
          'Type the correction under the preview, for example “rest 3 min” or “one more set”. ENDURE changes that part and keeps everything else. For finer work tap <strong>Customize</strong>: the workout opens in the builder, where you set repeats, durations and intensity with buttons.',
        ],
      },
      {
        title: 'How is this different from the AI coach?',
        body: [
          `The generator builds what you ask for, even if you are tired. It looks neither at your recovery nor at yesterday's ride. If you want to know which session makes sense today, ask the ${link('en', '/features/ai-coach', 'AI coach')}. It looks at your rides and your check-in and gives you the reason with its pick. Use the generator when you already know what you want to ride, for example a session from your training plan or from a magazine.`,
        ],
      },
      {
        title: 'Can you use the workout in other apps?',
        body: [
          `Yes. Once it is saved, you can export it in the app as a .zwo, .erg or .mrc file, for Zwift, TrainerRoad, MyWhoosh or Rouvy among others. What the formats do and which app reads which is explained in our ${link('en', '/guides/zwo-mrc-erg-files', 'guide to workout files')}.`,
        ],
      },
    ],
    inAppAfter: 2,
    inApp: {
      title: 'How to build a workout in ENDURE',
      steps: [
        'Open <strong>Training</strong> and tap <strong>Create workout with AI</strong>.',
        'Type what you want to ride and pick a duration if you like.',
        'Tap <strong>Create workout</strong> and check the preview.',
        'Change it with a sentence, or tap <strong>Start workout</strong>. It is saved to My Workouts unless you untick that.',
      ],
      image: shot('en', 'wish', 'Input field for an AI workout in ENDURE with the text “3 sets of 10x 30/30, 5 min easy between sets”'),
    },
    faq: [
      {
        q: 'Does the generator only work for indoor rides?',
        a: 'It builds structured cycling workouts with power targets, which you ride indoors on a smart trainer. If you describe something that is not a bike workout, it tells you so.',
      },
      {
        q: 'Is it included in the free trial?',
        a: 'Yes. The 14-day trial includes it, and after that it is part of ENDURE Premium.',
      },
    ],
    related: [
      { href: '/blog/vo2max-intervals', label: 'VO2max intervals: how to ride 30/30, 40/20 and 30/15' },
      { href: '/features/ai-coach', label: 'The AI coach: one session a day, with the reason' },
      { href: '/guides/zwo-mrc-erg-files', label: '.ZWO, .MRC and .ERG: workout files explained' },
    ],
    ctaTitle: 'What do you want to ride today?',
    ctaBody: 'Type it and go. 14 days free, no payment details needed.',
  },
  de: {
    category: 'product',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    seoTitle: 'Rad-Workout mit KI erstellen: eintippen, losfahren | ENDURE',
    seoDescription:
      'Schreib „3x10min Sweetspot mit 5min Pause“ und ENDURE baut das Workout für deinen Smart Trainer, mit Warmup und Cooldown. Per Satz ändern und exportieren.',
    h1: 'Workout eintippen und losfahren',
    teaser: 'ENDURE macht aus einem Satz ein strukturiertes Workout für deinen Smart Trainer, mit Warmup und Cooldown.',
    directAnswer:
      'In ENDURE schreibst du ein Workout als Satz, zum Beispiel „3x10min Sweetspot mit 5min Pause“. Die KI macht daraus eine strukturierte Einheit mit Warmup und Cooldown, die du sofort auf deinem Smart Trainer fahren kannst. Passt etwas nicht, tippst du die Änderung ein und die Vorschau passt sich an. Das Ergebnis kannst du speichern, von Hand anpassen oder als Datei exportieren.',
    hero: shot('de', 'result', 'Fertiges KI-Workout in ENDURE: 3 Serien zu 10 mal 30/30 mit Intervallprofil und den Tasten Anpassen und Workout starten'),
    cardFocus: 70,
    sections: [
      {
        title: 'Was kannst du eintippen?',
        body: ['Alles, was du auch jemandem aus deiner Radgruppe sagen würdest. Zahlen werden so übernommen, wie du sie schreibst, den Rest kannst du weglassen.'],
        bullets: [
          '<strong>Genau:</strong> „3x10min Sweetspot mit 5min Pause“',
          '<strong>Kurze Intervalle:</strong> „3 Serien 10x 30/30, 5 min locker dazwischen“',
          '<strong>Ungefähr:</strong> „2h Grundlage“ oder „locker mit etwas Sweetspot“',
          '<strong>Mit Füllung:</strong> „2x15min FatMax, sonst locker“ bei 1:30 h Dauer. Die Zeit rund um die Intervalle wird mit lockerem Fahren gefüllt.',
        ],
      },
      {
        title: 'Was ergänzt ENDURE von selbst?',
        body: [
          'Warmup und Cooldown sind immer dabei. Vor harten Intervallen dauert das Warmup 20 Minuten und enthält drei kurze Blöcke unter der Schwelle, vor lockeren Fahrten ist es kürzer. Wählst du eine Dauer und brauchen deine Intervalle weniger, kommt davor und danach lockeres Fahren dazu, bis die Gesamtzeit passt.',
          'Alle Vorgaben sind Prozentwerte deiner FTP. Das Workout passt also auch in drei Monaten noch, wenn sich deine FTP geändert hat.',
        ],
      },
      {
        title: 'Und wenn es nicht ganz passt?',
        body: [
          'Tipp die Korrektur unter die Vorschau, zum Beispiel „Pause 3 Min“ oder „eine Serie mehr“. ENDURE ändert diesen Teil und lässt den Rest, wie er ist. Für Details tippst du auf <strong>Anpassen</strong>: Das Workout öffnet sich im Builder, wo du Wiederholungen, Dauer und Intensität mit Tasten einstellst.',
        ],
      },
      {
        title: 'Was ist der Unterschied zum KI-Coach?',
        body: [
          `Der Generator baut, was du verlangst, auch wenn du müde bist. Er schaut weder auf deine Erholung noch auf die Fahrt von gestern. Willst du wissen, welche Einheit heute sinnvoll ist, frag den ${link('de', '/features/ai-coach', 'KI-Coach')}. Er sieht sich deine Fahrten und deinen Check-in an und nennt dir den Grund für seine Wahl. Den Generator nimmst du, wenn du schon weißt, was du fahren willst, zum Beispiel eine Einheit aus deinem Trainingsplan oder aus einer Zeitschrift.`,
        ],
      },
      {
        title: 'Kannst du das Workout in anderen Apps nutzen?',
        body: [
          `Ja. Ein gespeichertes Workout exportierst du in der App als .zwo-, .erg- oder .mrc-Datei, unter anderem für Zwift, TrainerRoad, MyWhoosh oder Rouvy. Was die Formate können und welche App welches liest, steht im ${link('de', '/guides/zwo-mrc-erg-files', 'Guide zu Workout-Dateien')}.`,
        ],
      },
    ],
    inAppAfter: 2,
    inApp: {
      title: 'So baust du ein Workout in ENDURE',
      steps: [
        'Öffne <strong>Training</strong> und tipp auf <strong>Workout mit KI erstellen</strong>.',
        'Schreib, was du fahren willst, und wähl bei Bedarf eine Dauer.',
        'Tipp auf <strong>Workout erstellen</strong> und schau dir die Vorschau an.',
        'Ändere es mit einem Satz oder tipp auf <strong>Workout starten</strong>. Es landet in „Meine Workouts“, außer du nimmst das Häkchen weg.',
      ],
      image: shot('de', 'wish', 'Eingabefeld für ein KI-Workout in ENDURE mit dem Text „3 Serien 10x 30/30, 5 min locker dazwischen“'),
    },
    faq: [
      {
        q: 'Geht das nur für Indoor-Fahrten?',
        a: 'Der Generator baut strukturierte Rad-Workouts mit Leistungsvorgaben, die du indoor auf dem Smart Trainer fährst. Beschreibst du etwas, das kein Rad-Workout ist, sagt er dir das.',
      },
      {
        q: 'Ist das in der Testphase dabei?',
        a: 'Ja. In den 14 Tagen Testphase ist es enthalten, danach gehört es zu ENDURE Premium.',
      },
    ],
    related: [
      { href: '/blog/vo2max-intervals', label: 'VO2max-Intervalle: 30/30, 40/20 und 30/15 richtig fahren' },
      { href: '/features/ai-coach', label: 'Der KI-Coach: eine Einheit pro Tag, mit Begründung' },
      { href: '/guides/zwo-mrc-erg-files', label: '.ZWO, .MRC und .ERG: Workout-Dateien erklärt' },
    ],
    ctaTitle: 'Was willst du heute fahren?',
    ctaBody: 'Eintippen und losfahren. 14 Tage gratis, ohne Zahlungsdaten.',
  },
};
