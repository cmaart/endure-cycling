// Content for the comparison hub /vs/: every app from vs.ts side by side in two
// tables. Cell values are short forms of the rows on the single pages; when a
// fact changes there, change it here too.

import type { VsKey } from './vs';

export interface VsOverviewTable {
  title: string;
  intro: string;
  /** Competitor columns, left to right, after the ENDURE column. */
  apps: { key: VsKey; name: string }[];
  /** `cells` holds ENDURE first, then one value per entry of `apps`. */
  rows: { feature: string; cells: string[] }[];
}

export interface VsOverviewContent {
  dateModified: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumb: string;
  h1: string;
  intro: string;
  colFeature: string;
  tables: VsOverviewTable[];
  detailTitle: string;
  detailIntro: string;
  ctaTitle: string;
  ctaBody: string;
  disclaimer: string;
  backHome: string;
}

export const vsOverview: Record<'en' | 'de', VsOverviewContent> = {
  en: {
    dateModified: '2026-12-07',
    seoTitle: 'Cycling Training Apps Compared: ENDURE vs 10 Alternatives',
    seoDescription:
      'ENDURE next to TrainerRoad, JOIN, enduco, TrainingPeaks, AI Endurance, Zwift, Rouvy, MyWhoosh, Wahoo SYSTM and TrainingPeaks Virtual: coaching, planning, trainer control, platforms.',
    breadcrumb: 'App comparison',
    h1: 'Cycling training apps compared',
    intro:
      'ENDURE next to ten other apps, in two groups: apps that plan your training, and apps you ride indoors. Each app name links to the full comparison.',
    colFeature: 'Feature',
    tables: [
      {
        title: 'AI coaching and training planning',
        intro: 'Apps that decide what you ride and when.',
        apps: [
          { key: 'trainerroad', name: 'TrainerRoad' },
          { key: 'join', name: 'JOIN' },
          { key: 'enduco', name: 'enduco' },
          { key: 'trainingpeaks', name: 'TrainingPeaks' },
          { key: 'ai-endurance', name: 'AI Endurance' },
        ],
        rows: [
          {
            feature: 'Who plans your training',
            cells: [
              'AI coach: each day from your rides and a morning check-in, the coming weeks on request',
              'Adaptive multi-week plans built by algorithms',
              'Adaptive plan that rebuilds itself',
              'Adaptive plan with season phases',
              'A coach you hire or a plan you buy, both extra',
              'AI coach with a plan toward your goal race',
            ],
          },
          {
            feature: 'Changing the plan',
            cells: [
              'In chat with the coach; you apply each draft',
              'The plan adapts to your results',
              'Availability settings, shuffling workouts',
              'Coach chat with a weekly message limit; daily feeling check-in',
              'Drag and drop (Premium), or your coach',
              'In chat with the coach; you confirm each change',
            ],
          },
          {
            feature: 'Goal event',
            cells: [
              'Coming weeks aimed at your event date',
              'Plans toward a target event',
              'Plans toward a goal',
              'Season plan, several competitions',
              'Depends on your coach or plan',
              'Goal race with taper, B and C races',
            ],
          },
          {
            feature: 'Sports',
            cells: [
              'Cycling',
              'Cycling, triathlon plans',
              'Cycling',
              'Running, cycling, triathlon',
              'Many sports',
              'Running, cycling, triathlon, duathlon',
            ],
          },
          {
            feature: 'Rides the workout on your smart trainer (ERG)',
            cells: [
              'Yes, in the app',
              'Yes, in the app',
              'Indoor workout player',
              'Exports to devices and other apps',
              'In TrainingPeaks Virtual (Premium)',
              'Exports to Zwift, Rouvy and devices',
            ],
          },
          {
            feature: 'Workout on your bike computer',
            cells: [
              'Garmin and Wahoo, today and tomorrow',
              'Garmin and Wahoo',
              'Garmin and others',
              'Garmin, Wahoo and others',
              'Garmin, Wahoo, Hammerhead, Coros (Premium)',
              'Garmin, Suunto, Coros, Wahoo, Hammerhead',
            ],
          },
          {
            feature: 'FTP and VO2max',
            cells: [
              'Both modelled from your rides, without a test',
              'AI FTP detection; no VO2max trend',
              'eFTP tracking',
              'Fitness set at onboarding',
              'Performance Management Chart (Premium)',
              'FTP, critical power and thresholds modelled from training',
            ],
          },
          {
            feature: 'Lactate LT1/LT2 and CORE heat zones',
            cells: ['Both built in', 'Not available', 'Not available', 'Not available', 'Not available', 'Not available'],
          },
          {
            feature: 'Pricing model',
            cells: [
              'Two tiers, ENDURE Core and Premium, 14 days free without payment details',
              'Subscription',
              'Subscription, 7 days free',
              'Two tiers, 14 days free',
              'Free tier and Premium; coaches and plans extra',
              'Subscription, 14 days free without payment details',
            ],
          },
          {
            feature: 'Platforms',
            cells: [
              'iOS, Android, Windows, web app',
              'PC, Mac, iOS, Android',
              'iOS, Android, web dashboard',
              'iOS, Android',
              'Web, iOS, Android',
              'Web, iOS, Android',
            ],
          },
        ],
      },
      {
        title: 'Indoor cycling apps',
        intro: 'Apps that steer your smart trainer.',
        apps: [
          { key: 'zwift', name: 'Zwift' },
          { key: 'rouvy', name: 'Rouvy' },
          { key: 'mywhoosh', name: 'MyWhoosh' },
          { key: 'wahoo-systm', name: 'Wahoo SYSTM' },
          { key: 'trainingpeaks-virtual', name: 'TrainingPeaks Virtual' },
        ],
        rows: [
          {
            feature: 'Core focus',
            cells: [
              'AI coach, structured workouts and physiological analysis',
              'Virtual worlds, racing and social riding',
              'Filmed real-world routes with gradient simulation',
              'Free virtual worlds, racing and workouts',
              '4DP-based plans and video workouts',
              '3D world with racing physics, tied to the TrainingPeaks calendar',
            ],
          },
          {
            feature: 'Daily coaching',
            cells: [
              'AI coach plans each day and, on request, the coming weeks',
              'Training plans; no daily coach',
              'Training plans; no daily coach',
              'Training plans and plan builder; no daily coach',
              'Plans scaled to your 4DP profile; no daily coach',
              'Workouts from your TrainingPeaks calendar',
            ],
          },
          {
            feature: 'Smart trainer control (ERG)',
            cells: ['Yes, over Bluetooth', 'Yes', 'Yes, plus gradient simulation', 'Yes', 'Yes', 'Yes'],
          },
          {
            feature: 'Virtual world and racing',
            cells: [
              'Not available',
              'Virtual worlds, races, group rides',
              'Filmed roads, races, group rides',
              'Several worlds, races, group rides',
              'Video workouts',
              'One world; races with drafting and cornering physics',
            ],
          },
          {
            feature: 'FTP and VO2max',
            cells: [
              'Both modelled from your rides, without a test',
              'FTP from tests or races; no VO2max trend',
              'FTP from a test or manual entry; no VO2max trend',
              'FTP from a test or manual entry; no VO2max trend',
              'Full Frontal test for the 4DP profile',
              'FTP from TrainingPeaks; no VO2max trend',
            ],
          },
          {
            feature: 'Lactate LT1/LT2 and CORE heat zones',
            cells: ['Both built in', 'Not available', 'Not available', 'Not available', 'Not available', 'Not available'],
          },
          {
            feature: 'Hardware',
            cells: [
              'Runs on a phone',
              'Graphics-heavy; strong hardware helps',
              'Streams video; needs a stable connection',
              '3D graphics; a recent device helps',
              'Streams video workouts',
              '3D graphics; full experience on desktop',
            ],
          },
          {
            feature: 'Price',
            cells: [
              'ENDURE Core and Premium, 14 days free without payment details',
              'Paid monthly subscription',
              'Paid subscription, monthly or annual',
              'Free, optional in-app purchases',
              'Paid subscription with a free trial',
              'Included in TrainingPeaks Premium',
            ],
          },
          {
            feature: 'Platforms',
            cells: [
              'iOS, Android, Windows, web app',
              'PC, Mac, iOS, Android, Apple TV',
              'iOS, Android, Windows, macOS, Apple TV',
              'iOS, Android, Windows, macOS, Apple TV',
              'iOS, Android, Windows, macOS',
              'Windows, macOS, iOS, Android, Apple TV',
            ],
          },
        ],
      },
    ],
    detailTitle: 'The full comparisons',
    detailIntro: 'One page per app, with what you keep when you switch and answers to common questions.',
    ctaTitle: 'Try ENDURE free for 14 days on iOS, Android & Windows',
    ctaBody:
      'Download ENDURE on iOS, Android or Windows, connect your rides, and let the coach draft your coming weeks. The first 14 days cost nothing.',
    disclaimer:
      'All product names are trademarks of their respective owners. This comparison reflects publicly available information as of December 2026 and describes ENDURE\'s current feature set. Check each vendor for current details.',
    backHome: 'Back to Homepage',
  },
  de: {
    dateModified: '2026-12-07',
    seoTitle: 'Rad-Trainings-Apps im Vergleich: ENDURE und 10 Alternativen',
    seoDescription:
      'ENDURE neben TrainerRoad, JOIN, enduco, TrainingPeaks, AI Endurance, Zwift, Rouvy, MyWhoosh, Wahoo SYSTM und TrainingPeaks Virtual: Coaching, Planung, Trainer-Steuerung, Plattformen.',
    breadcrumb: 'App-Vergleich',
    h1: 'Rad-Trainings-Apps im Vergleich',
    intro:
      'ENDURE neben zehn anderen Apps, in zwei Gruppen: Apps, die dein Training planen, und Apps, mit denen du indoor fährst. Jeder App-Name führt zum ausführlichen Vergleich.',
    colFeature: 'Feature',
    tables: [
      {
        title: 'KI-Coaching und Trainingsplanung',
        intro: 'Apps, die entscheiden, was du wann fährst.',
        apps: [
          { key: 'trainerroad', name: 'TrainerRoad' },
          { key: 'join', name: 'JOIN' },
          { key: 'enduco', name: 'enduco' },
          { key: 'trainingpeaks', name: 'TrainingPeaks' },
          { key: 'ai-endurance', name: 'AI Endurance' },
        ],
        rows: [
          {
            feature: 'Wer dein Training plant',
            cells: [
              'KI-Coach: jeden Tag aus deinen Fahrten und einem Morgen-Check-in, auf Wunsch die kommenden Wochen',
              'Adaptive Mehrwochenpläne aus Algorithmen',
              'Adaptiver Plan, der sich selbst umbaut',
              'Adaptiver Plan mit Saisonphasen',
              'Ein Trainer oder ein gekaufter Plan, beides extra',
              'KI-Coach mit Plan bis zum Zielrennen',
            ],
          },
          {
            feature: 'Plan ändern',
            cells: [
              'Im Chat mit dem Coach; du übernimmst jeden Entwurf',
              'Der Plan passt sich an deine Ergebnisse an',
              'Verfügbarkeit einstellen, Workouts tauschen',
              'Coach-Chat mit Nachrichtenlimit pro Woche; täglicher Gefühls-Check-in',
              'Drag-and-drop (Premium) oder dein Trainer',
              'Im Chat mit dem Coach; du bestätigst jede Änderung',
            ],
          },
          {
            feature: 'Zielevent',
            cells: [
              'Kommende Wochen auf dein Eventdatum hin',
              'Pläne auf ein Zielevent hin',
              'Pläne auf ein Ziel hin',
              'Saisonplan, mehrere Wettkämpfe',
              'Hängt von Trainer oder Plan ab',
              'Zielrennen mit Tapering, B- und C-Rennen',
            ],
          },
          {
            feature: 'Sportarten',
            cells: [
              'Radfahren',
              'Radfahren, Triathlon-Pläne',
              'Radfahren',
              'Laufen, Radfahren, Triathlon',
              'Viele Sportarten',
              'Laufen, Radfahren, Triathlon, Duathlon',
            ],
          },
          {
            feature: 'Fährt das Workout am Smart Trainer (ERG)',
            cells: [
              'Ja, in der App',
              'Ja, in der App',
              'Indoor-Workout-Player',
              'Export an Geräte und andere Apps',
              'In TrainingPeaks Virtual (Premium)',
              'Export an Zwift, Rouvy und Geräte',
            ],
          },
          {
            feature: 'Workout am Radcomputer',
            cells: [
              'Garmin und Wahoo, heute und morgen',
              'Garmin und Wahoo',
              'Garmin und weitere',
              'Garmin, Wahoo und weitere',
              'Garmin, Wahoo, Hammerhead, Coros (Premium)',
              'Garmin, Suunto, Coros, Wahoo, Hammerhead',
            ],
          },
          {
            feature: 'FTP und VO2max',
            cells: [
              'Beide aus deinen Fahrten modelliert, ohne Test',
              'KI-FTP-Erkennung; kein VO2max-Trend',
              'eFTP-Verlauf',
              'Fitness beim Einstieg bestimmt',
              'Performance Management Chart (Premium)',
              'FTP, Critical Power und Schwellen aus dem Training modelliert',
            ],
          },
          {
            feature: 'Laktat LT1/LT2 und CORE Heat Zones',
            cells: ['Beides eingebaut', 'Nicht verfügbar', 'Nicht verfügbar', 'Nicht verfügbar', 'Nicht verfügbar', 'Nicht verfügbar'],
          },
          {
            feature: 'Preismodell',
            cells: [
              'Zwei Stufen, ENDURE Core und Premium, 14 Tage gratis ohne Zahlungsdaten',
              'Abo',
              'Abo, 7 Tage gratis',
              'Zwei Stufen, 14 Tage gratis',
              'Gratis-Stufe und Premium; Trainer und Pläne extra',
              'Abo, 14 Tage gratis ohne Zahlungsdaten',
            ],
          },
          {
            feature: 'Plattformen',
            cells: [
              'iOS, Android, Windows, Web-App',
              'PC, Mac, iOS, Android',
              'iOS, Android, Web-Dashboard',
              'iOS, Android',
              'Web, iOS, Android',
              'Web, iOS, Android',
            ],
          },
        ],
      },
      {
        title: 'Indoor-Cycling-Apps',
        intro: 'Apps, die deinen Smart Trainer steuern.',
        apps: [
          { key: 'zwift', name: 'Zwift' },
          { key: 'rouvy', name: 'Rouvy' },
          { key: 'mywhoosh', name: 'MyWhoosh' },
          { key: 'wahoo-systm', name: 'Wahoo SYSTM' },
          { key: 'trainingpeaks-virtual', name: 'TrainingPeaks Virtual' },
        ],
        rows: [
          {
            feature: 'Kernfokus',
            cells: [
              'KI-Coach, strukturierte Workouts und physiologische Analyse',
              'Virtuelle Welten, Rennen und gemeinsames Fahren',
              'Gefilmte echte Strecken mit Steigungssimulation',
              'Kostenlose virtuelle Welten, Rennen und Workouts',
              'Pläne nach 4DP und Video-Workouts',
              '3D-Welt mit Rennphysik, an den TrainingPeaks-Kalender gekoppelt',
            ],
          },
          {
            feature: 'Tägliche Trainingsführung',
            cells: [
              'KI-Coach plant jeden Tag und auf Wunsch die kommenden Wochen',
              'Trainingspläne; kein täglicher Coach',
              'Trainingspläne; kein täglicher Coach',
              'Trainingspläne und Plan-Builder; kein täglicher Coach',
              'Pläne nach deinem 4DP-Profil; kein täglicher Coach',
              'Workouts aus deinem TrainingPeaks-Kalender',
            ],
          },
          {
            feature: 'Smart-Trainer-Steuerung (ERG)',
            cells: ['Ja, über Bluetooth', 'Ja', 'Ja, dazu Steigungssimulation', 'Ja', 'Ja', 'Ja'],
          },
          {
            feature: 'Virtuelle Welt und Rennen',
            cells: [
              'Nicht verfügbar',
              'Virtuelle Welten, Rennen, Gruppenfahrten',
              'Gefilmte Straßen, Rennen, Gruppenfahrten',
              'Mehrere Welten, Rennen, Gruppenfahrten',
              'Video-Workouts',
              'Eine Welt; Rennen mit Windschatten- und Kurvenphysik',
            ],
          },
          {
            feature: 'FTP und VO2max',
            cells: [
              'Beide aus deinen Fahrten modelliert, ohne Test',
              'FTP aus Tests oder Rennen; kein VO2max-Trend',
              'FTP aus Test oder Eingabe; kein VO2max-Trend',
              'FTP aus Test oder Eingabe; kein VO2max-Trend',
              'Full-Frontal-Test für das 4DP-Profil',
              'FTP aus TrainingPeaks; kein VO2max-Trend',
            ],
          },
          {
            feature: 'Laktat LT1/LT2 und CORE Heat Zones',
            cells: ['Beides eingebaut', 'Nicht verfügbar', 'Nicht verfügbar', 'Nicht verfügbar', 'Nicht verfügbar', 'Nicht verfügbar'],
          },
          {
            feature: 'Hardware',
            cells: [
              'Läuft am Handy',
              'Grafiklastig; starke Hardware hilft',
              'Streamt Video; braucht stabile Verbindung',
              '3D-Grafik; ein aktuelles Gerät hilft',
              'Streamt Video-Workouts',
              '3D-Grafik; voller Umfang am Desktop',
            ],
          },
          {
            feature: 'Preis',
            cells: [
              'ENDURE Core und Premium, 14 Tage gratis ohne Zahlungsdaten',
              'Kostenpflichtiges Monatsabo',
              'Kostenpflichtiges Abo, monatlich oder jährlich',
              'Kostenlos, optionale In-App-Käufe',
              'Kostenpflichtiges Abo mit Testzeit',
              'In TrainingPeaks Premium enthalten',
            ],
          },
          {
            feature: 'Plattformen',
            cells: [
              'iOS, Android, Windows, Web-App',
              'PC, Mac, iOS, Android, Apple TV',
              'iOS, Android, Windows, macOS, Apple TV',
              'iOS, Android, Windows, macOS, Apple TV',
              'iOS, Android, Windows, macOS',
              'Windows, macOS, iOS, Android, Apple TV',
            ],
          },
        ],
      },
    ],
    detailTitle: 'Die ausführlichen Vergleiche',
    detailIntro: 'Eine Seite pro App, mit dem, was du beim Wechsel behältst, und Antworten auf häufige Fragen.',
    ctaTitle: 'Probier ENDURE 14 Tage gratis auf iOS, Android & Windows',
    ctaBody:
      'Lade ENDURE für iOS, Android oder Windows, verbinde deine Fahrten und lass den Coach die kommenden Wochen entwerfen. Die ersten 14 Tage kosten nichts.',
    disclaimer:
      'Alle Produktnamen sind Marken der jeweiligen Inhaber. Dieser Vergleich basiert auf öffentlich verfügbaren Informationen (Stand Dezember 2026) und beschreibt den aktuellen Funktionsumfang von ENDURE. Aktuelle Details bitte beim jeweiligen Anbieter prüfen.',
    backHome: 'Zurück zur Startseite',
  },
};
