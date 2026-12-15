import type { BlogEntry } from './types';
import { localeHref, type Lang } from '../../utils/paths';

// Facts: app repo, docs/features/complementary-sports.md (live for all riders
// since 2026-12-01). Labels quoted from the app's .arb files (`cs*`).

const link = (lang: Lang, path: string, text: string) =>
  `<a href="${localeHref(lang, path)}" class="font-semibold text-accent underline underline-offset-4 hover:no-underline">${text}</a>`;

const shot = (lang: Lang, file: string, alt: string) => ({
  src: `/assets/blog/strength-training-calendar/${lang}/${file}.webp`,
  width: 720,
  height: 1600,
  alt,
});

export const strengthTrainingCalendar: BlogEntry = {
  en: {
    category: 'product',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    seoTitle: 'Strength Training and Other Sports in Your Cycling Calendar',
    seoDescription:
      'ENDURE shows strength training, yoga, hiking and other sports next to your rides: planned or done, entered by hand or imported from Strava and Garmin.',
    h1: 'Strength training and other sports, next to your rides',
    teaser: 'Plan gym sessions, yoga or a hike in the same calendar as your rides, or import them from Strava, Garmin and intervals.icu.',
    directAnswer:
      'Since December 2026 the ENDURE calendar holds strength training and other sports as well as rides, runs and swims. You can plan them, log them afterwards or have them imported from Strava, Garmin or intervals.icu. They count towards your training time. They only add training load when you enter a TSS yourself, so a gym session does not distort your fitness curve.',
    hero: shot('en', 'calendar', 'ENDURE calendar with a completed strength session, a planned yoga session and rides in the same week'),
    cardFocus: 14,
    sections: [
      {
        title: 'What can you add?',
        body: [
          'Two kinds of session: strength training, which covers the gym, weights, CrossFit and HIIT, and other sports. For the second kind you can pick the sport, for example yoga, mobility, Pilates, hiking, ski touring, cross-country skiing, rowing, climbing, ball or racket sports. Walks are not imported, otherwise the dog would fill your calendar.',
          'A planned session sits in the calendar with a light tint. Once you have done it, plan and result are shown together, like with a ride.',
        ],
      },
      {
        title: 'Where do the sessions come from?',
        body: ['They come in from a connected service or you enter them. The same session from two services counts once.'],
        bullets: [
          '<strong>Strava, Garmin and intervals.icu:</strong> new sessions arrive on their own. Older ones come in when you start the import under Settings, Connections.',
          '<strong>By hand:</strong> tap the plus on a day and enter type, duration, RPE and a short description, for example “legs and core, 3 rounds”.',
        ],
      },
      {
        title: 'Why does strength training not count as training load?',
        body: [
          'Training load in ENDURE comes from power, pace or heart rate. For squats and deadlifts none of these says much about how hard the session was. An automatic number would look precise and be made up, and it would end up in your CTL, ATL and Form.',
          'So the session has no TSS by default. It still counts in your training time, where strength and other sports have their own segments. If you have a value you trust, enter it, and it is included in CTL, ATL and Form.',
        ],
      },
      {
        title: 'What does the AI coach do with it?',
        body: [
          `The ${link('en', '/features/ai-coach', 'AI coach')} knows your strength and other sessions of the past two weeks, except those that come from Strava: you see them in the calendar, the coach does not. It does not plan gym work for you, and it does not shorten a ride because you lifted yesterday. If your legs are heavy after squats, say so in the morning check-in and the coach plans the day around that.`,
        ],
      },
      {
        title: 'When should cyclists do strength training?',
        body: [
          'Our suggestion for most weeks: put it on a day that is already hard, a few hours after the ride, or on an easy day with another easy day after it. Avoid heavy leg work the day before intervals.',
        ],
      },
    ],
    inAppAfter: 1,
    inApp: {
      title: 'How to add a session in ENDURE',
      steps: [
        'Open the <strong>Calendar</strong> and tap the plus on the day you want.',
        'Choose <strong>Strength or other sport</strong>.',
        'Enter the duration under <strong>Planned</strong> or, if you have already done it, under <strong>Completed</strong>.',
        'Add RPE, a description or a TSS if you like, and save.',
      ],
      image: shot('en', 'editor', 'Form for a strength session in ENDURE with duration, TSS, RPE and description'),
      note: 'For a past day, the plus opens the form for activities. Tap “Strength training or another sport?” there.',
    },
    faq: [
      {
        q: 'Can I see my old gym sessions too?',
        a: 'Yes. Go to Settings, Connections and start the import for the service you use. ENDURE does not fetch older sessions on its own.',
      },
      {
        q: 'Does this change my FTP or VO2max?',
        a: 'No. Strength training and other sports are left out of every performance analysis, and that includes FTP and VO2max.',
      },
    ],
    related: [
      { href: '/features/training-planning', label: 'Training planning with the AI coach' },
      { href: '/features/ai-coach', label: 'What the AI coach knows about you' },
      { href: '/blog/vo2max-intervals', label: 'VO2max intervals: how to ride 30/30, 40/20 and 30/15' },
    ],
    ctaTitle: 'Your whole training week in one calendar',
    ctaBody: 'Rides, runs, swims, strength and everything else. 14 days free, no payment details needed.',
  },
  de: {
    category: 'product',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    seoTitle: 'Krafttraining und andere Sportarten im Trainingskalender',
    seoDescription:
      'ENDURE zeigt Krafttraining, Yoga, Wandern und andere Sportarten neben deinen Fahrten: geplant und absolviert, selbst eingetragen oder importiert.',
    h1: 'Krafttraining und andere Sportarten neben deinen Fahrten',
    teaser: 'Plane Krafttraining, Yoga oder eine Wanderung im selben Kalender wie deine Fahrten oder importiere sie aus Strava, Garmin und intervals.icu.',
    directAnswer:
      'Seit Dezember 2026 stehen im ENDURE-Kalender neben Radfahren, Laufen und Schwimmen auch Krafttraining und andere Sportarten. Du kannst sie planen, nachträglich eintragen oder aus Strava, Garmin und intervals.icu importieren lassen. Sie zählen zu deiner Trainingszeit. Trainingsbelastung kommt nur dazu, wenn du selbst einen TSS einträgst. So verfälscht eine Einheit im Fitnessstudio deine Fitnesskurve nicht.',
    hero: shot('de', 'calendar', 'ENDURE-Kalender mit absolviertem Krafttraining, geplanter Yoga-Einheit und Radfahrten in derselben Woche'),
    cardFocus: 14,
    sections: [
      {
        title: 'Was kannst du eintragen?',
        body: [
          'Zwei Arten von Einheiten: Krafttraining, dazu zählen Fitnessstudio, Gewichte, CrossFit und HIIT, und alles Sonstige. Dort wählst du die Sportart aus, zum Beispiel Yoga, Mobility, Pilates, Wandern, Skitour, Langlauf, Rudern, Klettern, Ball- oder Rückschlagsport. Spaziergänge werden nicht importiert, sonst füllt der Hund deinen Kalender.',
          'Eine geplante Einheit steht leicht getönt im Kalender. Hast du sie absolviert, siehst du Plan und Ergebnis zusammen, so wie bei einer Fahrt.',
        ],
      },
      {
        title: 'Woher kommen die Einheiten?',
        body: ['Sie kommen aus einem verbundenen Dienst oder du trägst sie selbst ein. Dieselbe Einheit aus zwei Diensten zählt einmal.'],
        bullets: [
          '<strong>Strava, Garmin und intervals.icu:</strong> Neue Einheiten kommen von selbst. Ältere holst du mit dem Import unter Einstellungen, Verbindungen.',
          '<strong>Selbst eingetragen:</strong> Tipp beim Tag auf das Plus und gib Art, Dauer, RPE und eine kurze Beschreibung ein, zum Beispiel „Beine und Rumpf, 3 Runden“.',
        ],
      },
      {
        title: 'Warum zählt Krafttraining nicht zur Belastung?',
        body: [
          'Die Trainingsbelastung in ENDURE entsteht aus Leistung, Tempo oder Puls. Bei Kniebeugen und Kreuzheben sagt nichts davon viel darüber aus, wie hart die Einheit war. Eine automatische Zahl sähe genau aus und wäre erfunden, und sie würde in CTL, ATL und Form landen.',
          'Deshalb hat die Einheit von sich aus keinen TSS. In der Trainingszeit zählt sie trotzdem, dort haben Krafttraining und Sonstiges eigene Abschnitte. Hast du einen Wert, dem du vertraust, trag ihn ein. Dann fließt er in CTL, ATL und Form ein.',
        ],
      },
      {
        title: 'Was macht der KI-Coach damit?',
        body: [
          `Der ${link('de', '/features/ai-coach', 'KI-Coach')} kennt deine Kraft- und sonstigen Einheiten der letzten zwei Wochen. Ausgenommen sind Einheiten aus Strava: Du siehst sie im Kalender, der Coach sieht sie nicht. Er plant dir kein Krafttraining und kürzt auch keine Fahrt, weil du gestern Gewichte gehoben hast. Sind die Beine nach den Kniebeugen schwer, schreib es in den Check-in am Morgen, dann richtet der Coach den Tag danach aus.`,
        ],
      },
      {
        title: 'Wann passt Krafttraining für Radfahrer?',
        body: [
          'Unser Vorschlag für die meisten Wochen: Leg es auf einen Tag, der ohnehin hart ist, ein paar Stunden nach der Fahrt, oder auf einen lockeren Tag, auf den noch ein lockerer folgt. Schweres Beintraining am Tag vor Intervallen lässt du besser aus.',
        ],
      },
    ],
    inAppAfter: 1,
    inApp: {
      title: 'So trägst du eine Einheit in ENDURE ein',
      steps: [
        'Öffne den <strong>Kalender</strong> und tipp beim gewünschten Tag auf das Plus.',
        'Wähl <strong>Krafttraining oder Sonstiges</strong>.',
        'Gib die Dauer unter <strong>Geplant</strong> ein oder, wenn du schon fertig bist, unter <strong>Absolviert</strong>.',
        'Ergänze bei Bedarf RPE, Beschreibung oder einen TSS und speichere.',
      ],
      image: shot('de', 'editor', 'Formular für eine Krafteinheit in ENDURE mit Dauer, TSS, RPE und Beschreibung'),
      note: 'Bei einem vergangenen Tag öffnet das Plus das Formular für Aktivitäten. Tipp dort auf „Krafttraining oder eine andere Sportart?“.',
    },
    faq: [
      {
        q: 'Sehe ich auch meine alten Krafteinheiten?',
        a: 'Ja. Geh zu Einstellungen, Verbindungen und starte den Import für den Dienst, den du nutzt. Von selbst holt ENDURE keine älteren Einheiten.',
      },
      {
        q: 'Ändert das meine FTP oder VO2max?',
        a: 'Nein. Krafttraining und andere Sportarten fließen in keine Leistungsanalyse ein, also auch nicht in FTP und VO2max.',
      },
    ],
    related: [
      { href: '/features/training-planning', label: 'Trainingsplanung mit dem KI-Coach' },
      { href: '/features/ai-coach', label: 'Was der KI-Coach über dich weiß' },
      { href: '/blog/vo2max-intervals', label: 'VO2max-Intervalle: 30/30, 40/20 und 30/15 richtig fahren' },
    ],
    ctaTitle: 'Deine ganze Trainingswoche in einem Kalender',
    ctaBody: 'Rad, Laufen, Schwimmen, Kraft und alles andere. 14 Tage gratis, ohne Zahlungsdaten.',
  },
};
