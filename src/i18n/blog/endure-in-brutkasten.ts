import type { BlogEntry } from './types';
import { localeHref, type Lang } from '../../utils/paths';

// Facts and quotes: brutkasten, 23 December 2026 (German; the English quotes are
// our translation). Check-in labels quoted from the app's .arb files (`checkin*`).
// Hero: brutkasten's own logo (unchanged, from their site header) above the coach chat.

const articleUrl =
  'https://brutkasten.com/artikel/ki-trainer-der-app-endure-will-schluss-machen-mit-ergebnislosem-radtraining';

const linkClass = 'font-semibold text-accent underline underline-offset-4 hover:no-underline';

const link = (lang: Lang, path: string, text: string) => `<a href="${localeHref(lang, path)}" class="${linkClass}">${text}</a>`;

const articleLink = (text: string) => `<a href="${articleUrl}" target="_blank" rel="noopener" hreflang="de" class="${linkClass}">${text}</a>`;

const shot = (lang: Lang, file: string, alt: string) => ({
  src: `/assets/coach/${lang}/${file}.webp`,
  width: 720,
  height: 1600,
  alt,
});

const hero = (lang: Lang, alt: string) => ({
  src: `/assets/blog/endure-in-brutkasten/${lang}/hero.webp`,
  width: 1600,
  height: 1000,
  alt,
});

export const endureInBrutkasten: BlogEntry = {
  en: {
    category: 'product',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    seoTitle: 'ENDURE in brutkasten: Our AI Cycling Coach in the Press',
    seoDescription:
      'The Austrian startup magazine brutkasten has published a portrait of ENDURE and its AI cycling coach. A short summary in English, with a link to it.',
    h1: 'brutkasten wrote about ENDURE',
    teaser: 'The Austrian startup magazine has published a portrait of ENDURE and its AI coach. The article is in German, so here is a short summary.',
    hero: hero('en', 'The brutkasten logo above a phone with the coach chat in ENDURE, where a 30/30 session is moved to Monday'),
    sections: [
      {
        title: 'What is the article about?',
        body: [
          'It starts with amateurs who ride at five in the morning, continue after work and reach 10 to 20 hours a week next to a full-time job. “That is actually complete madness, and often just working through training sessions,” says our founder Christoph Martin in the article. “And sometimes it doesn’t even make you better.” (The quotes here are our translation.)',
          `ENDURE is meant to fix that. brutkasten describes the exchange between rider and coach as what sets the app apart: if you slept badly or feel irritable, the training changes. How that works in the app is on the page about the ${link('en', '/features/ai-coach', 'AI coach')}.`,
          `${articleLink('Read the article on brutkasten.com (in German)')}`,
        ],
      },
      {
        title: 'How do we keep the AI on track?',
        body: [
          '“I give the LLMs a training philosophy,” Christoph says. The coach plans within that framework, which makes it less prone to serious hallucinations. The article also says that AI is not perfect. That is one reason why the coach explains each pick and you decide what to ride.',
        ],
      },
    ],
    inAppAfter: 1,
    inApp: {
      title: 'How to tell the coach about your day',
      steps: [
        'Open <strong>Today</strong> and pick how much energy you have.',
        'Answer the three questions about your legs, your sleep and how relaxed you are.',
        'Add a note if the coach should know something, for example that you only have 45 minutes. Then tap <strong>Complete check-in</strong>.',
        'Read the coach’s reason and tap <strong>Start</strong>, or look at the <strong>2 more options</strong>.',
      ],
      image: shot('en', 'today', 'Today screen in ENDURE: the completed morning check-in and below it the coach’s note with the session for today'),
    },
    sources: [
      {
        label: 'brutkasten, 23 December 2026: KI-Trainer der App endure will Schluss machen mit ergebnislosem Radtraining (in German)',
        url: articleUrl,
      },
    ],
    related: [
      { href: '/features/ai-coach', label: 'The AI coach: one session a day, with the reason' },
      { href: '/features/training-planning', label: 'Training planning: the coach plans your coming weeks' },
      { href: '/press', label: 'Press kit: facts, logos and screenshots' },
    ],
    ctaTitle: 'Try the AI coach yourself',
    ctaBody: '14 days free with everything included, no payment details needed.',
  },
  de: {
    category: 'product',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    seoTitle: 'ENDURE im brutkasten: Porträt über unseren KI-Radcoach',
    seoDescription:
      'Das Startup-Magazin brutkasten hat ENDURE und den KI-Coach porträtiert. Worum es im Artikel geht, kurz zusammengefasst und mit Link zum Original.',
    h1: 'Der brutkasten hat über ENDURE geschrieben',
    teaser: 'Das österreichische Startup-Magazin hat ENDURE und den KI-Coach porträtiert. Hier steht kurz, worum es geht.',
    hero: hero('de', 'Das Logo von brutkasten über einem Smartphone mit dem Coach-Chat in ENDURE, in dem eine 30/30-Einheit auf Montag verschoben wird'),
    sections: [
      {
        title: 'Worum geht es im Artikel?',
        body: [
          'Am Anfang stehen Hobbysportler, die um fünf Uhr früh aufs Rad steigen, nach der Arbeit weitermachen und so neben dem Vollzeitjob auf zehn bis 20 Stunden pro Woche kommen. „Das ist eigentlich völliger Wahnsinn und oft ein Abarbeiten von Trainingseinheiten“, sagt unser Gründer Christoph Martin im Artikel. „Und teils wird man dadurch nicht besser.“',
          `Das soll ENDURE ändern. Für den brutkasten zeichnet die App vor allem der Austausch mit dem Coach aus: Wer schlecht geschlafen hat oder gereizt ist, bekommt ein anderes Training. Wie das in der App abläuft, steht auf der Seite zum ${link('de', '/features/ai-coach', 'KI-Coach')}.`,
          `${articleLink('Zum Artikel auf brutkasten.com')}`,
        ],
      },
      {
        title: 'Wie bleibt die KI auf Kurs?',
        body: [
          '„Ich gebe den LLMs eine Trainingsphilosophie vor“, sagt Christoph. In diesem Rahmen plant der Coach, und das macht ihn weniger anfällig für grobe Halluzinationen. Perfekt ist KI nicht, auch das steht im Artikel. Deshalb begründet der Coach jede Empfehlung, und was du fährst, entscheidest du.',
        ],
      },
    ],
    inAppAfter: 1,
    inApp: {
      title: 'So sagst du dem Coach, wie es dir geht',
      steps: [
        'Öffne <strong>Heute</strong> und wähl, wie viel Energie du hast.',
        'Beantworte die drei Fragen zu Beinen, Schlaf und Entspannung.',
        'Schreib eine Notiz dazu, wenn der Coach etwas wissen soll, etwa dass du nur 45 Minuten Zeit hast. Dann tipp auf <strong>Check-in abschließen</strong>.',
        'Lies die Begründung und tipp auf <strong>Starten</strong> oder schau dir die <strong>2 weiteren Optionen</strong> an.',
      ],
      image: shot('de', 'today', 'Heute-Screen in ENDURE: der ausgefüllte Morgen-Check-in und darunter die Notiz des Coaches mit der Einheit für heute'),
    },
    sources: [
      {
        label: 'brutkasten, 23. Dezember 2026: KI-Trainer der App endure will Schluss machen mit ergebnislosem Radtraining',
        url: articleUrl,
      },
    ],
    related: [
      { href: '/features/ai-coach', label: 'Der KI-Coach: eine Einheit pro Tag, mit Begründung' },
      { href: '/features/training-planning', label: 'Trainingsplanung: Der Coach plant deine kommenden Wochen' },
      { href: '/press', label: 'Presse: Fakten, Logos und Screenshots' },
    ],
    ctaTitle: 'Probier den KI-Coach selbst aus',
    ctaBody: '14 Tage gratis mit allen Funktionen, ohne Zahlungsdaten.',
  },
};
