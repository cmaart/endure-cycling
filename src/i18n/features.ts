// Long-form feature content for /features/* pages, keyed by language then slug.
// Same convention as translations.ts: every key exists in both `en` and `de`.
//
// This copy is deliberately independent of the homepage sections in
// translations.ts. The homepage sells the feature in a few lines; these pages
// answer the questions someone types into Google, so no sentence is shared
// between the two. Otherwise the landing pages would compete with `/` for the
// same terms.
//
// Section titles are question-phrased (AEO: People-Also-Ask / snippets).

import type { WebAppImageKey } from '../webAppImages';
import type { ArticleCompare, ArticleImage, ArticleStat } from './article';

export type FeatureKey =
  | 'ai-coach'
  | 'training-planning'
  | 'zwift-click'
  | 'lactate-lt1-lt2'
  | 'core-heat-zones'
  | 'ftp-vo2max-tracking'
  | 'climbing-efficiency';

interface FeatureSection {
  title: string;
  body: string;
  bullets?: string[];
  /** Numbers the bullets (a pairing flow, a protocol). */
  ordered?: boolean;
  /** Figure cards under the body (ArticleSection). */
  stats?: ArticleStat[];
  /** Comparison table under the body (ArticleSection). */
  compare?: ArticleCompare;
  /** Link under the body to an answer further down the page (`faq[].id`). */
  more?: { label: string; href: string };
  /** Screenshot next to the section (rich layout only), key into webAppImages. */
  image?: WebAppImageKey;
  imageAlt?: string;
}

/** Browser vs. app comparison block on the training planning page. */
interface FeaturePlatforms {
  title: string;
  body: string;
  web: { title: string; items: string[] };
  app: { title: string; items: string[] };
  note: string;
}

interface RelatedLink {
  /** Path without a language prefix; FeaturePage adds `/de` for German. */
  href: string;
  label: string;
}

export interface FeatureContent {
  /** ISO dates for the page schema and sitemap lastmod. */
  datePublished: string;
  dateModified: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumb: string;
  h1: string;
  subtitle: string;
  directAnswer: string;
  sections: FeatureSection[];
  /** `id` makes an answer a link target, see `FeatureSection.more`. */
  faq: { q: string; a: string; id?: string }[];
  relatedTitle: string;
  related: RelatedLink[];
  ctaTitle: string;
  ctaBody: string;
  /** Shows a quiet superscript "Beta" after the h1 (BetaTag.astro). */
  beta?: boolean;
  /** Picture for the hero; setting it switches FeaturePage to the hero + download rail layout. */
  hero?: ArticleImage;
  // Rich layout (TrainingPlanningPage.astro); the plain FeaturePage ignores these.
  eyebrow?: string;
  directAnswerLabel?: string;
  heroImageAlt?: string;
  heroCaption?: string;
  stepsTitle?: string;
  steps?: { title: string; body: string }[];
  platforms?: FeaturePlatforms;
  /** Heading over the FAQ; defaults to `featuresIndexMeta`. */
  faqTitle?: string;
}

export const featuresIndexMeta = {
  en: { relatedTitle: 'Keep reading', faqTitle: 'Questions and answers' },
  de: { relatedTitle: 'Weiterlesen', faqTitle: 'Fragen und Antworten' }
} as const;

export const featurePages: Record<'en' | 'de', Record<FeatureKey, FeatureContent>> = {
  en: {
    'ai-coach': {
      datePublished: '2026-10-18',
      dateModified: '2026-12-23',
      seoTitle: 'AI Cycling Coach: Daily Training Recommendation | ENDURE',
      seoDescription:
        'ENDURE has an AI cycling coach that plans each day from your rides and a morning check-in: one workout, two alternatives, the reason. Change it in chat. iOS, Android, Windows.',
      breadcrumb: 'AI coach',
      h1: 'An AI cycling coach that plans your day from your own rides',
      hero: {
        src: "/assets/coach/en/today.webp",
        width: 720,
        height: 1600,
        alt: "Today screen in ENDURE: recovery 78, the morning check-in and the coach's session for today with its reason"
      },
      subtitle: 'Morning check-in, one recommended workout, the reason behind it. Change it in a chat.',
      directAnswer:
        'ENDURE has a built-in AI coach. Every morning it reads your recent rides, your training load and a short check-in, then puts one workout for today on your Today screen, with an easier and a harder alternative and the reason for the pick. If the day changes, you tell the coach in a chat and it proposes something else. After the ride it reviews what happened. On request the coach also plans the coming weeks in your calendar, aimed at your goal event, and you apply each draft yourself. It never lays out a fixed plan for months ahead.',
      sections: [
        {
          title: 'What does the coach do each morning?',
          body:
            'You open the app, answer a short check-in and get a card: a briefing on where you stand and the workout for today. If you add a note, for example that you feel sick or only have 45 minutes, the coach plans around it and the Recovery dial takes it into account. One tap starts the workout and your smart trainer follows in ERG mode.',
          bullets: [
            '<strong>One pick, two alternatives:</strong> the recommended session plus an easier and a harder option, in case the pick does not match your day.',
            '<strong>With the reason:</strong> every pick says why it fits today, based on your own rides and load.',
            '<strong>From your check-in:</strong> a note about sleep, illness or available time changes what the coach proposes.'
          ]
        },
        {
          title: 'What is the recommendation based on?',
          body:
            'On the data ENDURE already has about you. The coach knows your full training history, indoors and outdoors through the Strava or intervals.icu sync, your current training load and recovery, your FTP and VO2max as modelled from your rides, and the Potential analysis that shows whether your threshold or your aerobic ceiling is holding your FTP back. That is what lets it pick a session that works on the limiter rather than a generic workout for the weekday.'
        },
        {
          title: 'Can you change the plan?',
          body:
            'Yes, in the coach chat. Say how your legs feel, how much time you have or what you would rather do, and the coach proposes a different workout. You decide what to ride. If no workout in the library matches what the coach has in mind, it builds one, and you can start it as is or adjust it first.'
        },
        {
          title: 'Does the coach build workouts?',
          body:
            'Two ways. When the plan calls for a session the library does not have, the coach builds it. And you can type a workout yourself: write "3x10min sweet spot with 5min rest" and you get a finished session with warmup and cooldown. Not quite right? Tell it what to change and it adjusts. Give it a duration and the coach fills the gap with easy riding, so a 60-minute request really lasts 60 minutes. Any workout, built or imported, exports as a .ZWO, .ERG or .MRC file, and one tap sends it to Zwift as a custom workout.'
        },
        {
          title: 'What happens after the ride?',
          body:
            'The coach reviews it. The Coaching Insights on the ride summary say what worked, what to fix and what to do next, in the context of your recent weeks. The ride itself feeds back into your FTP and VO2max trend, your load and the next morning’s recommendation, so the loop closes without you entering anything.'
        },
        {
          title: 'Does the coach plan ahead?',
          body:
            'Yes. Tap Plan with coach in the calendar and the coach drafts the coming weeks from your rides, your training load and your free days, aimed at your goal event if you have one. You change the draft in chat and apply it; nothing lands in the calendar before that. A load forecast rates every week, and each planned ride comes with a lighter and a harder alternative. The coach does not lay out a fixed plan for months, because it cannot know how you will feel in six weeks. Each morning it checks today against your check-in and may propose one change, which you accept or skip.'
        },
        {
          title: 'Where is ENDURE heading?',
          body:
            'Toward the coach. ENDURE started as the training app without the game: ERG control, a curated workout library and analysis of FTP, VO2max, lactate and heat. The daily recommendation, the check-in, the chat and the Potential analysis are the newest layer on top of that, and the coming releases keep building there: training guidance that uses everything the app already knows about you. There are no plans for virtual worlds or racing. The roadmap in the app shows what is next, and the "I want this" button on each item tells us what matters to you.'
        }
      ],
      faq: [
        {
          q: 'Does ENDURE have an AI coach?',
          a: 'Yes. The coach plans each day from your recent rides, your training load and a morning check-in. It puts one workout on the Today screen with an easier and a harder alternative and the reason, and you can change the plan in a chat. After the ride it reviews what happened.'
        },
        {
          q: 'Does the coach replace a human coach?',
          a: 'No. A human coach knows your life, your goals and your season in ways an app does not. The ENDURE coach is good at the daily question, "what should I train today", and at reading your own data: load, recovery, FTP and VO2max trend, the Potential analysis. Many riders use it on their own; riders with a coach use the analysis alongside.'
        },
        {
          q: 'Does the coach count outdoor rides?',
          a: 'Yes. ENDURE syncs your Strava or intervals.icu rides, so outdoor rides count toward your load, your FTP and VO2max trend and the next recommendation. The coach sees the whole week, indoors and out.'
        },
        {
          q: 'Does ENDURE write training plans?',
          a: 'Yes, for the coming weeks. The coach drafts them in your calendar, aimed at your goal event, and you apply the draft. It does not write fixed plans for months ahead. You can also type a workout and have the AI build it, or import .ZWO, .MRC and .ERG files from a plan you follow elsewhere.'
        },
        {
          q: 'Is the coach part of the free trial?',
          a: 'Yes. The coach is part of ENDURE Premium, and every new account gets 14 days with everything unlocked, the coach included, without entering payment details.'
        }
      ],
      relatedTitle: 'Keep reading',
      related: [
        { href: '/features/ftp-vo2max-tracking', label: 'How ENDURE estimates FTP and VO2max without a test' },
        { href: '/vs/trainerroad', label: 'ENDURE as a TrainerRoad alternative' },
        { href: '/features/training-planning', label: 'Training planning: the coach plans your coming weeks' },
        { href: '/blog/vo2max-intervals', label: 'VO2max intervals: how to ride 30/30, 40/20 and 30/15' },
        { href: '/blog/endure-in-brutkasten', label: 'brutkasten wrote about ENDURE and the AI coach' }
      ],
      ctaTitle: 'Ask the coach what to ride today',
      ctaBody:
        'ENDURE is on iOS, Android and Windows, free for the first 14 days. Sync your rides, answer the check-in, and the first recommendation is on your Today screen.'
    },
    'training-planning': {
      beta: true,
      datePublished: '2026-10-28',
      dateModified: '2026-11-21',
      seoTitle: 'Training Planning with an AI Cycling Coach | ENDURE',
      seoDescription:
        'The ENDURE AI coach plans your coming weeks in a calendar, aimed at your goal event: planned vs. done, a load forecast per week, a coach verdict, lighter and harder options. You apply every draft.',
      breadcrumb: 'Training planning',
      eyebrow: 'New · Training planning',
      h1: 'Training planning: the AI coach plans your coming weeks',
      subtitle: 'Built from your own rides, aimed at your goal event if you have one. Nothing changes until you apply it.',
      directAnswerLabel: 'SHORT ANSWER',
      directAnswer:
        'ENDURE’s AI coach plans your coming weeks of training in your calendar when you tap Plan with coach. It builds the weeks from your recent rides, your training load and your free days, and aims them at your goal event if you have set one. You see the draft first, change it in a chat with the coach and then apply it. Each week shows planned against done, a load forecast rated on track, borderline, too little or too much, and a short verdict from the coach. Every planned ride comes with a lighter and a harder alternative. Training planning works in the ENDURE apps for iOS, Android and Windows and in the web app.',
      heroImageAlt: 'ENDURE web app calendar with a completed week, the current week, a coach draft for the coming week and the draft panel with Apply and Discard',
      heroCaption: 'The calendar in the ENDURE web app: completed and planned weeks, and the coach’s draft for the coming week with its summary.',
      stepsTitle: 'How it works',
      steps: [
        { title: 'Set your days', body: 'Mark the days you can train and how long. A goal event with its date is optional; with one, the plan aims at it.' },
        { title: 'The coach drafts', body: 'Tap Plan with coach. The coach drafts the coming weeks from your rides, your training load and your morning check-ins.' },
        { title: 'You apply and ride', body: 'Change the draft in chat or apply it as it is. Each morning the coach may propose one change to today’s session, which you accept or skip.' }
      ],
      sections: [
        {
          title: 'Planned and done, week by week',
          body:
            'Each week row shows planned time and training load next to what you actually rode. The coach writes a short verdict on the week and updates it after you change something.',
          bullets: [
            '<strong>Planned vs. done</strong> for time and training load (TSS), per week.',
            '<strong>Weekly verdict</strong> from the coach in one or two sentences.'
          ],
          image: 'weekRow',
          imageAlt: 'Two weeks in the ENDURE calendar: a completed week and the current Step-up week with planned and completed time, training load, the rating On track and the Plan with coach button'
        },
        {
          title: 'Week planner: set each week, then check it',
          body:
            'In the Week planner you pick a week type for each coming week (recovery, maintain, build or focus) and its TSS target. Before the week starts, the load forecast checks it: how fast your fitness (CTL) would rise, how many hard days it holds compared with your usual week, and how fresh you would be. Each week gets one label: on track, borderline, too little or too much. With a goal event, the forecast also shows your form on the event day.',
          bullets: [
            '<strong>Four labels:</strong> on track, borderline, too little, too much.',
            '<strong>With reasons:</strong> the sessions that tip a week over are marked in the calendar.'
          ],
          image: 'weekPlanner',
          imageAlt: 'The ENDURE Week planner with the week type Step up, a target of 394 TSS and the rating On track'
        },
        {
          title: 'Plan with coach',
          body:
            'Every week has a Plan with coach button. The coach drafts the week around the sessions you have already placed and shows the draft in the calendar. Ask for changes in the chat, for example a shorter Tuesday or a free weekend, and the coach revises the draft. Nothing lands in your calendar until you tap Apply.',
          bullets: [
            '<strong>Draft first:</strong> you see every session before it counts.',
            '<strong>Change it in chat</strong> until the week fits.'
          ],
          image: 'planWithCoach',
          imageAlt: 'A coach draft for the coming week in the ENDURE calendar, with the session list, the coach’s summary and the Apply and Discard buttons'
        },
        {
          title: 'A lighter and a harder option for every ride',
          body:
            'Every planned ride comes with two alternatives from the workout library. If your legs or your schedule do not match the plan, swap in the lighter or the harder version from the session details.',
          bullets: [
            '<strong>Three versions</strong> per ride: lighter, planned, harder.',
            '<strong>Swap and undo</strong> in the session details.'
          ],
          image: 'sessionAlternatives',
          imageAlt: 'A planned ride in ENDURE with its lighter and harder alternative'
        }
      ],
      platforms: {
        title: 'Plan in the browser, ride in the app',
        body:
          'Training planning works in the ENDURE apps and in the web app at app.endure-cycling.com. The web app does everything except recording rides. Rides stay in the apps, which control your smart trainer. Account and subscription are the same in both.',
        web: { title: 'Web app in the browser', items: ['AI coach and daily plan', 'Training planning in the calendar', 'Analysis', 'Workout library and builder'] },
        app: { title: 'ENDURE app for iOS, Android and Windows', items: ['Coach, calendar and training planning', 'Analysis', 'Ride recording and smart trainer control in ERG and SIM'] },
        note: 'You buy ENDURE Core or ENDURE Premium in the iOS or Android app. On a phone, the web app first points you to the store app.'
      },
      faqTitle: 'Questions about training planning',
      faq: [
        {
          q: 'Does ENDURE create a training plan?',
          a: 'Yes, for the coming weeks. Tap Plan with coach and the coach drafts those weeks in your calendar. It does not lay out a fixed plan for months ahead. When the weeks are done or your days change, you plan again from your actual rides.'
        },
        {
          q: 'Do I have to apply every change?',
          a: 'Yes. A draft from the coach only lands in your calendar when you tap Apply. Each morning the coach may propose one change to today’s planned session, for example a lighter version after a bad night. You accept it or keep your plan.'
        },
        {
          q: 'What does the load forecast show?',
          a: 'One label per week: on track, borderline, too little or too much. It looks at how fast your fitness (CTL) would rise, at hard days compared with your usual week and at how fresh you would be. With a goal event it also shows your form on the event day.'
        },
        {
          q: 'Do I need a goal event?',
          a: 'No. Without one, the coach plans from your training load, your free days and the week type you pick: recovery, maintain, build or focus. With a goal event, the weeks are aimed at its date.'
        },
        {
          q: 'Can I use training planning in the browser?',
          a: 'Yes. Open app.endure-cycling.com and sign in with your ENDURE account. Training planning also works in the ENDURE apps for iOS, Android and Windows. To ride, you use one of the apps.'
        },
        {
          q: 'Is the coach’s training planning part of ENDURE Premium?',
          a: 'Yes, the coach’s planning is part of ENDURE Premium, and the 14-day trial includes it, without payment details. In ENDURE Core you plan your training yourself in the calendar. You buy ENDURE Core or ENDURE Premium in the iOS or Android app.'
        },
        {
          q: 'How do I switch training planning on?',
          a: 'Training planning is in early access. Switch it on with Try it now in the What’s coming next card at the bottom of the Today screen. You can switch it off there at any time.'
        }
      ],
      relatedTitle: 'Keep reading',
      related: [
        { href: '/features/ai-coach', label: 'AI coach and daily recommendation' },
        { href: '/features/ftp-vo2max-tracking', label: 'How ENDURE estimates FTP and VO2max without a test' },
        { href: '/vs/trainerroad', label: 'ENDURE as a TrainerRoad alternative' }
      ],
      ctaTitle: 'Let the coach plan your coming weeks',
      ctaBody: 'Try ENDURE free for 14 days, everything included. No payment details, nothing to cancel.'
    },
    'zwift-click': {
      datePublished: '2026-07-28',
      dateModified: '2026-12-11',
      seoTitle: 'Virtual Shifting Without Zwift | Zwift Click in ENDURE',
      seoDescription:
        'Virtual Shifting with your Zwift Click, no Zwift subscription: one press changes your ERG target or trainer resistance from the handlebar. Verified on Click v1.',
      breadcrumb: 'Virtual Shifting',
      h1: 'Virtual Shifting with the Zwift Click, without Zwift',
      subtitle:
        'One press moves your ERG target by 1 % or the trainer resistance by one level. No Zwift subscription needed. Verified on Click v1.',
      hero: {
        src: '/assets/zwift_click/zwift_click_landscape.min.webp',
        width: 1536,
        height: 1024,
        alt: 'The two units of a Zwift Click v2 next to a phone running an ENDURE workout, the ride screen showing the new intensity of 114 %'
      },
      directAnswer:
        'Yes, your Zwift Click works outside Zwift. Pair it with ENDURE over Bluetooth and the buttons change your ERG target in a structured workout and the trainer resistance in SIM mode, so you adjust intensity from the handlebar and leave the phone alone. You need no Zwift account and no Zwift subscription. Verified with Click v1. ENDURE does not simulate a cassette: the buttons act on resistance directly.',
      sections: [
        {
          title: 'What does Virtual Shifting do in ENDURE?',
          body:
            'It puts control of your effort on the handlebar. Press plus and the trainer gets harder, press minus and it gets easier. The gesture is the same as shifting, but it acts on resistance or on your workout target directly, because ENDURE does not simulate gear ratios. Nothing moves on the bike, so the chain does not rub and the drivetrain does not wear. Each press shows the new value in large digits on the ride screen, so you can read it from the saddle.'
        },
        {
          title: 'What exactly do the buttons change?',
          body:
            'The mapping follows what you are riding at that moment, and you do not configure anything. One press is one small step, the same as one tap on plus or minus on the screen:',
          stats: [
            { label: 'Structured workout', value: '±1 %', note: 'of the workout intensity, from 50 to 200\u00a0%.' },
            { label: 'Free Ride in ERG mode', value: '±3 W', note: 'on your target watts.' },
            { label: 'SIM mode', value: '±1 level', note: 'of trainer resistance, on a scale from 0 to 100.' }
          ],
          bullets: [
            '<strong>The change stays:</strong> in a workout it applies to every interval that follows, and it survives a pause.',
            '<strong>What the buttons do not do:</strong> ENDURE does not model a cassette, so no gear ratio is calculated. Every press still shows on screen: the new target or level, in large type. Your legs feel the same change, but it comes from trainer resistance.'
          ]
        },
        {
          title: 'How is it different from Virtual Shifting in Zwift?',
          body:
            'Zwift simulates a drivetrain: a press moves you to another calculated gear, and the game shows the number of that gear. ENDURE leaves the gears out, changes the load itself and shows the new value after every press. In the pedals both feel like harder or easier, from the bars.',
          compare: {
            caption: 'Virtual Shifting in ENDURE and in Zwift',
            cols: ['', 'ENDURE', 'Zwift'],
            rows: [
              ['One press changes', 'Your ERG target or the trainer resistance', 'A simulated gear'],
              ['Shown on screen', 'The new target or level, after every press', 'The number of the simulated gear'],
              ['Trainer', 'Any smart trainer ENDURE controls over Bluetooth', 'A trainer that supports Zwift virtual shifting'],
              ['Account', 'ENDURE, free for the first 14 days', 'Zwift membership']
            ]
          }
        },
        {
          title: 'Can you use it without Zwift?',
          body:
            'Yes. The Click is a Bluetooth device, and any app that reads it can use it. In ENDURE it has its own slot in the device list, next to your trainer, power meter and heart-rate strap, and once paired it reconnects by itself. You do not need a Zwift account or a subscription, and the Zwift app does not have to run in the background.'
        },
        {
          title: 'Which Zwift Click generations are supported?',
          body: 'There are two generations, and they are at different stages:',
          bullets: [
            '<strong>Click v1: verified.</strong> Pairing and handlebar control are confirmed end to end with v1 hardware. Plus is up, minus is down.',
            '<strong>Click v2: in the app, not confirmed yet.</strong> Since December 2026 ENDURE pairs the two units of a v2. Shifting runs on the right-hand unit: + is up, B is down. A button check under the Controller slot shows "Shifting works" once your presses arrive. We have not confirmed a v2 on our own hardware, so we would like to hear what the check shows on yours.'
          ]
        },
        {
          title: 'Why does handlebar control matter indoors?',
          body:
            'Intervals are the worst time to reach for a phone: you are breathing hard, the bike is rocking, and a mistimed tap costs you the rest of the effort. With the controls on the bars, your hands stay where they are. ERG mode also becomes more usable for riders who adjust often, because taking 3 % off in the third rep happens without breaking position. It counts most in short intervals such as 30/30 or 40/20. Those ride better in SIM mode than in ERG mode, at a power you find yourself, and in SIM mode you have to shift.',
          more: { label: 'Why short intervals belong in SIM mode', href: '#sim-mode-short-intervals' }
        },
        {
          title: 'How do you pair the Click with ENDURE?',
          body:
            'Pairing is the same flow as for any other Bluetooth device in the app, and it works the same way on iOS and Android. You do not need a second app or a bridge.',
          ordered: true,
          bullets: [
            'Wake the Click by pressing a button.',
            'Open the device list in ENDURE and tap the Controller slot.',
            'Select the Click when it appears.',
            'Start your ride and press plus: the new target appears on the ride screen.'
          ]
        }
      ],
      faq: [
        {
          q: 'Does it work without a Zwift subscription?',
          a: 'Yes. The Click pairs directly with ENDURE over Bluetooth. A Zwift subscription is only needed to use Zwift itself.'
        },
        {
          q: 'Does it work with Zwift Click v2?',
          a: 'Support for the v2 is in the app since December 2026, but we have not confirmed it on our own hardware. Pair the right-hand unit: + shifts up and B shifts down, and the button check under the Controller slot tells you whether your presses arrive. Our confirmed hardware is Click v1.'
        },
        {
          q: 'Can I ride ENDURE with a Zwift Cog?',
          a: 'Yes. With a Cog the chain stays on one sprocket. In ERG mode the trainer holds your target watts whatever the gear, and in SIM mode the resistance steps of the Click do the job the gears would do.'
        },
        {
          id: 'sim-mode-short-intervals',
          q: 'Why ride short intervals like 30/30 or 40/20 in SIM mode and not in ERG mode?',
          a: 'For two reasons. First, ERG mode is too slow for them. The trainer needs a few seconds to reach a new target and a few more to let go of it, and in an effort of 30 or 40 seconds that is a large part of the interval. In SIM mode your legs set the power, so the effort starts when you start. Second, a target derived from FTP fits these sessions badly. How far above FTP a rider can go for 30 or 40 seconds differs a lot from rider to rider, so the same percentage is too easy for one and not rideable for the next. Ride them at your own power: as hard as you can hold through every repeat of the set. That is why shifting matters indoors. In SIM mode you go harder for the effort and easier for the recovery, with the gears of your bike or with the plus and minus buttons of the Click, and with a Zwift Cog the Click is the only way to do it.'
        },
        {
          q: 'What should I lower first when a workout is too hard?',
          a: 'Lower the intensity and keep the intervals as planned. The Click does that from the handlebar: a press lowers your ERG target. The ENDURE coach also suggests an easier alternative for each day.'
        },
        {
          q: 'Do I need a specific trainer for this?',
          a: 'You need a smart trainer ENDURE can control, which means one that speaks the Bluetooth FTMS standard. That is the same requirement as ERG mode, since the buttons act on trainer resistance.'
        }
      ],
      faqTitle: 'Questions about the Zwift Click',
      relatedTitle: 'Keep reading',
      related: [
        { href: '/supported-trainers', label: 'Which smart trainers work with ENDURE' },
        { href: '/vs/zwift', label: 'ENDURE as a Zwift alternative' },
        { href: '/guides/zwo-mrc-erg-files', label: 'ZWO, MRC and ERG workout files explained' },
        { href: '/blog/vo2max-intervals', label: 'VO2max intervals: how to ride 30/30, 40/20 and 30/15' }
      ],
      ctaTitle: 'Put your Click to work',
      ctaBody:
        'ENDURE is on iOS, Android and Windows, free for the first 14 days. Pair your trainer, pair your Click, and start the first workout in under 30 seconds.'
    },
    'lactate-lt1-lt2': {
      datePublished: '2026-07-28',
      dateModified: '2026-10-17',
      seoTitle: 'Lactate App for Cycling: Log Readings, Get LT1 & LT2',
      seoDescription:
        'ENDURE is the first cycling app that logs lactate readings during or after a ride and estimates LT1 and LT2, with a confidence tunnel around the curve.',
      breadcrumb: 'Lactate LT1 & LT2',
      h1: 'The lactate app that turns readings into thresholds',
      hero: {
        src: "/assets/lactate/lactate-curve.webp",
        width: 1031,
        height: 834,
        alt: "ENDURE lactate curve fitted through logged readings, with LT1 at 252 W, LT2 at 295 W and a confidence tunnel"
      },
      subtitle: 'Log in-ride or afterwards. LT1 and LT2 are estimated for you.',
      directAnswer:
        'ENDURE lets you enter lactate readings while you are still on the bike (or add them later from your ride history) and fits a curve through them to estimate LT1 and LT2 automatically, including a confidence tunnel that shows how well-supported the estimate is. It is the first cycling app to do this inside the ride itself.',
      sections: [
        {
          title: 'What problem does in-app lactate logging solve?',
          body:
            'A step test produces two streams of data that normally end up in different places: power and heart rate in your training app, blood values on a scrap of paper that becomes a spreadsheet. Joining them by hand is tedious enough that most riders test once, plot it, and never repeat it. ENDURE removes that friction: the reading is entered against the step you just rode, so the two streams never separate.'
        },
        {
          title: 'How do you log a lactate reading during a ride?',
          body:
            'At the end of a step, take your sample as usual and enter the value without leaving the ride screen. The app stamps it against the power you were holding, so the pairing is exact rather than reconstructed later. If you would rather concentrate on the test itself, note the values on paper and add them afterwards from the activity. The result is identical.'
        },
        {
          title: 'How does ENDURE estimate LT1 and LT2?',
          body:
            'The app fits a curve through your readings and reads the two thresholds off it: LT1 where lactate first rises meaningfully above your baseline, LT2 where the curve steepens into accumulation. Around the fit sits a confidence tunnel, which is the honest part. Three readings give a wide tunnel, eight give a narrow one, and you can see at a glance whether to trust the number or take another sample.'
        },
        {
          title: 'What can you do with LT1 and LT2 once you have them?',
          body:
            'Threshold-based zones are the backbone of polarised and pyramidal training. Volume below LT1 builds the aerobic base at low fatigue cost; controlled work at and above LT2 raises the pace you can hold. Because the thresholds are measured rather than derived from a single FTP number, riders with identical FTP get correctly different zones, which is the entire argument for testing in the first place.'
        },
        {
          title: 'Do you need lab equipment?',
          body:
            'No. A handheld lactate meter, test strips and a trainer you can hold steady steps on are enough. ERG mode makes those steps precise, which matters more for a usable curve than laboratory hardware does. The guide below walks through a full protocol.'
        }
      ],
      faq: [
        {
          q: 'Can I add lactate values after the ride?',
          a: 'Yes. Readings can be entered live during the ride or added later from your activity history, with the same result.'
        },
        {
          q: 'How many readings do I need for a usable LT1 and LT2?',
          a: 'More readings narrow the confidence tunnel around the fitted curve. A graded step test with a handful of samples across a wide enough power range gives a usable estimate; sparse readings produce a visibly wider tunnel, which is your cue that the estimate is soft.'
        },
        {
          q: 'Does ENDURE need a specific lactate meter?',
          a: 'No. You enter the value yourself, so any handheld meter works. ENDURE does not read the device directly.'
        }
      ],
      relatedTitle: 'Keep reading',
      related: [
        { href: '/guides/lactate-threshold-training', label: 'Guide: LT1 & LT2 explained, with a test protocol' },
        { href: '/features/ftp-vo2max-tracking', label: 'How ENDURE models FTP and VO2max' }
      ],
      ctaTitle: 'Log your first test',
      ctaBody:
        'On iOS, Android and Windows, free for the first 14 days: in-ride lactate logging, automatic LT1/LT2 estimation, and your power data in the same place.'
    },
    'core-heat-zones': {
      datePublished: '2026-07-28',
      dateModified: '2026-10-17',
      seoTitle: 'CORE Sensor App with Live Heat Zones | ENDURE',
      seoDescription:
        'ENDURE is the first indoor cycling app with native CORE sensor integration: pair over Bluetooth, see live heat zones while riding, analyse the trace afterwards.',
      breadcrumb: 'CORE heat zones',
      h1: 'Native CORE integration with live heat zones',
      hero: {
        src: "/assets/app/en/core_heat_screen.webp",
        width: 1080,
        height: 2400,
        alt: "ENDURE ride screen in ERG mode with 246 W, heart rate, cadence and a core body temperature of 37.4 °C in heat zone 3"
      },
      subtitle: 'Core body temperature as a training metric, not an afterthought.',
      directAnswer:
        'ENDURE pairs the CORE body temperature sensor natively over Bluetooth and shows your core temperature and current heat zone live on the ride screen. The full trace is recorded alongside power and heart rate, so a heat session can be steered while you ride and reviewed after it.',
      sections: [
        {
          title: 'What does native CORE support actually mean?',
          body:
            'It means the sensor is a first-class device in the app, not a workaround. You pair it the same way you pair a power meter, the reading appears on the ride screen, and the data lands in the same activity record as everything else. No second app running in the background, no exporting and re-importing to see what your temperature did.'
        },
        {
          title: 'Why do heat zones matter more than a raw number?',
          body:
            'A core temperature of 38.4 °C means nothing on its own unless you already know your target range. Zones answer the only question that matters mid-session: am I hot enough to trigger an adaptation, or too hot to keep riding productively? For most athletes the productive band sits close to 38.3-38.8 °C, and holding it deliberately is what separates a heat session from simply being uncomfortable.'
        },
        {
          title: 'How do you steer a heat session with live feedback?',
          body:
            'Ride an easy, steady endurance effort and use the live zone to find your range (less fan, warmer room, an extra layer if needed), then hold it. Heart rate will drift upward at the same power; that is the thermal load doing its work, not a loss of fitness. Live feedback is what keeps the session in the band instead of overshooting it.'
        },
        {
          title: 'What does the data look like after the ride?',
          body:
            'The temperature trace is stored with power and heart rate, so you can see how long the rise took, how much of the session sat inside the target band, and how the three curves moved together. Across a block of sessions that record is what tells you whether the protocol is working.'
        }
      ],
      faq: [
        {
          q: 'Which body temperature sensor does ENDURE support?',
          a: 'The CORE sensor by greenTEG, paired over Bluetooth like any other device in the app.'
        },
        {
          q: 'Do I need a second app running for CORE to work?',
          a: 'No. The integration is native, so ENDURE reads the sensor directly and records the trace in the ride itself.'
        },
        {
          q: 'Is core temperature recorded or only displayed live?',
          a: 'Both. You see the live value and zone while riding, and the full trace is stored with the activity for analysis afterwards.'
        }
      ],
      relatedTitle: 'Keep reading',
      related: [
        { href: '/guides/heat-training-core-sensor', label: 'Guide: heat training with the CORE sensor' },
        { href: '/vs/trainerroad', label: 'ENDURE as a TrainerRoad alternative' }
      ],
      ctaTitle: 'Train heat like power',
      ctaBody:
        'On iOS, Android and Windows, free for the first 14 days: native CORE pairing, live heat zones on the ride screen, full post-ride analysis.'
    },
    'ftp-vo2max-tracking': {
      datePublished: '2026-07-28',
      dateModified: '2026-12-01',
      seoTitle: 'FTP & VO2max Tracking App for Cyclists | ENDURE',
      seoDescription:
        'FTP and VO2max as trends, not single tests. ENDURE models both from your power and heart-rate data, indoor and Strava- or intervals.icu-synced outdoor rides.',
      breadcrumb: 'FTP & VO2max',
      h1: 'FTP and VO2max as trends, not one-off test results',
      hero: {
        src: "/assets/app/en/vo2max_detail.webp",
        width: 1080,
        height: 2400,
        alt: "VO2max trend in ENDURE: 60.1, the curve over six months and the rides that moved the value"
      },
      subtitle: 'Modelled continuously from the rides you already do.',
      directAnswer:
        'ENDURE models your FTP and VO2max from recorded power and heart-rate data across rides, so both appear as trends over weeks and months rather than as a number from a single all-out test. Indoor rides and Strava- or intervals.icu-synced outdoor rides feed the same picture.',
      sections: [
        {
          title: 'Why is a trend more useful than a test result?',
          body:
            'A ramp test measures one day: your sleep, your fuelling, your motivation and the weather all sit inside that number. A trend built from many rides averages those away and shows the direction you are actually moving. It also fails more gracefully: a bad week bends the line slightly instead of resetting your zones to something wrong.'
        },
        {
          title: 'What data does the model use?',
          body:
            'Recorded power and heart rate across your rides. That means every session contributes, including the ones you did not intend as tests, and it means the estimate keeps improving as your history grows rather than expiring after six weeks.'
        },
        {
          title: 'How do indoor and outdoor rides fit together?',
          body:
            'Strava or intervals.icu sync pulls your outdoor rides in, including history on first launch, so the trend reflects your whole training load instead of only the indoor part. For most riders that is the difference between a curve that makes sense in July and one that appears to collapse every spring.'
        },
        {
          title: 'What else does the power data tell you?',
          body:
            'Alongside the trends you get a power profile across durations and a time-in-zones breakdown per ride:',
          bullets: [
            'The power profile shows where your strengths sit (sprint, pursuit, threshold, long endurance), which is what tells you whether a training block changed the thing it was aimed at.',
            'Time in zones shows how a session was actually distributed, which is often less polarised than intended.',
            'Both sit next to your lactate thresholds and heat data, so physiology and performance are read together.'
          ]
        }
      ],
      faq: [
        {
          q: 'Do I need to do an FTP test in ENDURE?',
          a: 'No. FTP is modelled from your recorded ride data. You can still ride a test if you want the reference point, but your zones do not depend on scheduling one.'
        },
        {
          q: 'How does ENDURE estimate VO2max?',
          a: 'It models VO2max from your recorded power and heart-rate data across rides and shows it as a trend, so you see the direction of change rather than a single laboratory-style figure.'
        },
        {
          q: 'Are outdoor rides included?',
          a: 'Yes, via Strava or intervals.icu sync. That includes your existing history when you first connect, so the trend does not start from zero.'
        }
      ],
      relatedTitle: 'Keep reading',
      related: [
        { href: '/features/lactate-lt1-lt2', label: 'Lactate thresholds alongside your power data' },
        { href: '/guides/lactate-threshold-training', label: 'Guide: why LT1 and LT2 beat FTP alone' },
        { href: '/calculators/vo2max', label: 'Calculator: VO2max from a 5-minute test' },
        { href: '/calculators/power-zones', label: 'Calculator: power zones from your FTP' },
        { href: '/blog/vo2max-intervals', label: 'VO2max intervals: how to ride 30/30, 40/20 and 30/15' }
      ],
      ctaTitle: 'Start the trend',
      ctaBody:
        'On iOS, Android and Windows, free for the first 14 days: connect Strava or intervals.icu, ride, and watch FTP and VO2max develop week by week.'
    },
    'climbing-efficiency': {
      datePublished: '2026-07-28',
      dateModified: '2026-12-01',
      seoTitle: 'Climbing Efficiency & VAM Score for Cyclists | ENDURE',
      seoDescription:
        'ENDURE detects the climbs in your outdoor rides automatically and scores how efficiently you turn watts into vertical metres, using your ascent rate (VAM).',
      breadcrumb: 'Climbing Efficiency',
      h1: 'Climbing Efficiency: a score for how well you actually climb',
      subtitle: 'Automatic climb detection, VAM-based scoring.',
      directAnswer:
        'Climbing Efficiency is an ENDURE metric that scores how effectively you convert watts into vertical metres. The app finds the climbs in your outdoor rides on its own and builds the score from your vertical ascent rate (VAM), so climbing gets its own number instead of hiding inside your average power.',
      sections: [
        {
          title: 'What is VAM and why score against it?',
          body:
            'VAM is your rate of vertical ascent, in metres per hour. It is the honest output measure on a climb: watts describe what you put in, VAM describes what actually happened to your altitude. Scoring the relationship between the two says something neither number says alone: whether the power you produced turned into height efficiently, or went into fighting the bike, the line and the gradient.'
        },
        {
          title: 'How does automatic climb detection work?',
          body:
            'You do not mark segments or set up anything. ENDURE reads the elevation profile of an outdoor ride, identifies the climbs inside it, and scores them. Over a season that turns every hilly ride into data rather than only the ones you remembered to flag.'
        },
        {
          title: 'What does the score actually tell you?',
          body:
            'It gives climbing its own trend line. A rider whose FTP has been flat for two months may still be climbing better (steadier pacing, better position, less time out of the saddle at the wrong moment), and this is the metric that shows it. It is also a fairer comparison across climbs of different lengths and gradients than raw time is.'
        },
        {
          title: 'Does this work for indoor rides too?',
          body:
            'Climbing Efficiency is built for outdoor rides, because it needs real elevation change. Your indoor sessions still feed FTP and VO2max trends, lactate thresholds and heat data. This particular metric is what your outdoor riding contributes to the picture.'
        }
      ],
      faq: [
        {
          q: 'Do I have to mark climbs myself?',
          a: 'No. ENDURE detects the climbs in your outdoor rides automatically and scores them without any setup.'
        },
        {
          q: 'Is Climbing Efficiency the same as VAM?',
          a: 'No. VAM is the raw ascent rate in metres per hour; Climbing Efficiency is a score built on it that reflects how effectively your watts became vertical metres.'
        },
        {
          q: 'Where do the rides come from?',
          a: 'Outdoor rides reach ENDURE through Strava or intervals.icu sync, including your existing history when you first connect.'
        }
      ],
      relatedTitle: 'Keep reading',
      related: [
        { href: '/features/ftp-vo2max-tracking', label: 'FTP and VO2max trends' },
        { href: '/vs/zwift', label: 'ENDURE as a Zwift alternative' },
        { href: '/calculators/climb-time', label: 'Calculator: your time on Sa Calobra, Alpe d’Huez and 50 more climbs' }
      ],
      ctaTitle: 'Score your climbs',
      ctaBody:
        'On iOS, Android and Windows, free for the first 14 days: connect Strava or intervals.icu and let ENDURE find the climbs in the riding you already did.'
    }
  },
  de: {
    'ai-coach': {
      datePublished: '2026-10-18',
      dateModified: '2026-12-23',
      seoTitle: 'KI-Radcoach: tägliche Trainingsempfehlung | ENDURE',
      seoDescription:
        'ENDURE hat einen KI-Coach, der jeden Tag aus deinen Fahrten und einem Morgen-Check-in plant: ein Workout, zwei Alternativen, die Begründung. Im Chat änderbar. iOS, Android, Windows.',
      breadcrumb: 'KI-Coach',
      h1: 'Ein KI-Radcoach, der deinen Tag aus deinen eigenen Fahrten plant',
      hero: {
        src: "/assets/coach/de/today.webp",
        width: 720,
        height: 1600,
        alt: "Heute-Screen in ENDURE: Erholung 78, Morgen-Check-in und die Einheit des Coaches für heute mit Begründung"
      },
      subtitle: 'Morgen-Check-in, ein empfohlenes Workout, die Begründung dazu. Im Chat änderbar.',
      directAnswer:
        'ENDURE hat einen eingebauten KI-Coach. Jeden Morgen liest er deine letzten Fahrten, deine Trainingsbelastung und einen kurzen Check-in und legt ein Workout für heute auf deinen Heute-Screen, mit einer leichteren und einer härteren Alternative und der Begründung. Ändert sich der Tag, sagst du es dem Coach im Chat und er schlägt etwas anderes vor. Nach der Fahrt wertet er aus, was passiert ist. Auf Wunsch plant der Coach auch die kommenden Wochen in deinem Kalender, ausgerichtet auf dein Zielevent, und jeden Entwurf übernimmst du selbst. Einen starren Plan über Monate legt er nie an.',
      sections: [
        {
          title: 'Was macht der Coach jeden Morgen?',
          body:
            'Du öffnest die App, beantwortest einen kurzen Check-in und bekommst eine Karte: eine Einschätzung, wo du stehst, und das Workout für heute. Schreibst du eine Notiz dazu, etwa dass du krank bist oder nur 45 Minuten Zeit hast, plant der Coach danach und der Erholungs-Dial berücksichtigt sie. Ein Tipp startet das Workout, dein Smart Trainer folgt im ERG-Modus.',
          bullets: [
            '<strong>Eine Empfehlung, zwei Alternativen:</strong> die empfohlene Einheit plus eine leichtere und eine härtere Option, falls die Empfehlung nicht zu deinem Tag passt.',
            '<strong>Mit Begründung:</strong> zu jeder Empfehlung steht, warum sie heute passt, abgeleitet aus deinen eigenen Fahrten und deiner Belastung.',
            '<strong>Aus deinem Check-in:</strong> eine Notiz zu Schlaf, Krankheit oder verfügbarer Zeit ändert, was der Coach vorschlägt.'
          ]
        },
        {
          title: 'Worauf basiert die Empfehlung?',
          body:
            'Auf den Daten, die ENDURE schon über dich hat. Der Coach kennt deine gesamte Trainingshistorie, drinnen wie draußen über den Strava- oder intervals.icu-Sync, deine aktuelle Belastung und Erholung, deine aus Fahrten modellierte FTP und VO2max und die Potenzial-Analyse, die zeigt, ob deine Schwelle oder deine aerobe Ausdauer die FTP bremst. Deshalb kann er eine Einheit wählen, die am Limiter arbeitet, statt eines Standard-Workouts für den Wochentag.'
        },
        {
          title: 'Kannst du den Plan ändern?',
          body:
            'Ja, im Coach-Chat. Sag, wie sich die Beine anfühlen, wie viel Zeit du hast oder was du lieber machen würdest, und der Coach schlägt ein anderes Workout vor. Du entscheidest, was du fährst. Passt kein Workout aus der Bibliothek zu dem, was der Coach vorhat, baut er eines, und du startest es so oder passt es vorher an.'
        },
        {
          title: 'Baut der Coach Workouts?',
          body:
            'Auf zwei Wegen. Braucht der Plan eine Einheit, die die Bibliothek nicht hat, baut der Coach sie. Und du kannst ein Workout selbst eintippen: schreib "3x10min Sweetspot mit 5min Pause" und bekommst eine fertige Einheit mit Warmup und Cooldown. Passt es nicht ganz? Sag, was anders sein soll, und es wird angepasst. Gibst du eine Dauer an, füllt der Coach die Lücke mit lockerem Fahren, 60 Minuten heißen dann wirklich 60 Minuten. Jedes Workout, gebaut oder importiert, lässt sich als .ZWO-, .ERG- oder .MRC-Datei exportieren, und ein Tipp schickt es als Custom Workout nach Zwift.'
        },
        {
          title: 'Was passiert nach der Fahrt?',
          body:
            'Der Coach wertet sie aus. Die Coaching Insights in der Zusammenfassung sagen, was funktioniert hat, was fehlt und was als Nächstes kommt, im Kontext deiner letzten Wochen. Die Fahrt selbst fließt in deinen FTP- und VO2max-Trend, deine Belastung und die Empfehlung am nächsten Morgen, der Kreis schließt sich also, ohne dass du etwas eingibst.'
        },
        {
          title: 'Plant der Coach auch voraus?',
          body:
            'Ja. Tipp im Kalender auf „Mit Coach planen“, und der Coach entwirft die kommenden Wochen aus deinen Fahrten, deiner Trainingsbelastung und deinen freien Tagen, ausgerichtet auf dein Zielevent, wenn du eines hast. Den Entwurf änderst du im Chat und übernimmst ihn; vorher landet nichts im Kalender. Eine Belastungsprognose bewertet jede Woche, und zu jeder geplanten Fahrt gibt es eine leichtere und eine härtere Alternative. Einen starren Plan über Monate legt der Coach nicht an, weil er nicht wissen kann, wie du dich in sechs Wochen fühlst. Jeden Morgen gleicht er den Tag mit deinem Check-in ab und schlägt bei Bedarf eine Änderung vor, die du annimmst oder nicht.'
        },
        {
          title: 'Wohin entwickelt sich ENDURE?',
          body:
            'Zum Coach. ENDURE hat als Trainings-App ohne Spiel angefangen: ERG-Steuerung, eine kuratierte Workout-Bibliothek und ehrliche Analyse von FTP, VO2max, Laktat und Hitze. Die Tagesempfehlung, der Check-in, der Chat und die Potenzial-Analyse sind die neueste Schicht darauf, und die kommenden Releases bauen genau dort weiter: Trainingsführung, die alles nutzt, was die App schon über dich weiß. Virtuelle Welten oder Rennen sind nicht geplant. Die Roadmap in der App zeigt, was als Nächstes kommt, und mit "Will ich haben" sagst du uns, was dir wichtig ist.'
        }
      ],
      faq: [
        {
          q: 'Hat ENDURE einen KI-Coach?',
          a: 'Ja. Der Coach plant jeden Tag aus deinen letzten Fahrten, deiner Trainingsbelastung und einem Morgen-Check-in. Er legt ein Workout auf den Heute-Screen, mit einer leichteren und einer härteren Alternative und der Begründung, und du kannst den Plan im Chat ändern. Nach der Fahrt wertet er aus, was passiert ist.'
        },
        {
          q: 'Ersetzt der Coach einen menschlichen Trainer?',
          a: 'Nein. Ein menschlicher Trainer kennt dein Leben, deine Ziele und deine Saison auf eine Art, die eine App nicht kennt. Der ENDURE-Coach ist gut in der täglichen Frage "Was soll ich heute trainieren?" und im Lesen deiner eigenen Daten: Belastung, Erholung, FTP- und VO2max-Trend, Potenzial-Analyse. Viele fahren damit allein; wer einen Trainer hat, nutzt die Analyse daneben.'
        },
        {
          q: 'Zählt der Coach Outdoor-Fahrten mit?',
          a: 'Ja. ENDURE synchronisiert deine Strava- oder intervals.icu-Fahrten, Outdoor-Fahrten zählen also zu deiner Belastung, deinem FTP- und VO2max-Trend und der nächsten Empfehlung. Der Coach sieht die ganze Woche, drinnen und draußen.'
        },
        {
          q: 'Schreibt ENDURE Trainingspläne?',
          a: 'Ja, für die kommenden Wochen. Der Coach entwirft sie in deinem Kalender, ausgerichtet auf dein Zielevent, und du übernimmst den Entwurf. Starre Pläne über Monate schreibt er nicht. Du kannst außerdem ein Workout eintippen und von der KI bauen lassen oder .ZWO-, .MRC- und .ERG-Dateien aus einem Plan importieren, dem du woanders folgst.'
        },
        {
          q: 'Ist der Coach Teil der Gratis-Testphase?',
          a: 'Ja. Der Coach gehört zu ENDURE Premium, und jedes neue Konto bekommt 14 Tage mit allem freigeschaltet, den Coach eingeschlossen, ohne Zahlungsdaten.'
        }
      ],
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/features/ftp-vo2max-tracking', label: 'Wie ENDURE FTP und VO2max ohne Test schätzt' },
        { href: '/vs/trainerroad', label: 'ENDURE als TrainerRoad Alternative' },
        { href: '/features/training-planning', label: 'Trainingsplanung: Der Coach plant deine kommenden Wochen' },
        { href: '/blog/vo2max-intervals', label: 'VO2max-Intervalle: 30/30, 40/20 und 30/15 richtig fahren' },
        { href: '/blog/endure-in-brutkasten', label: 'brutkasten hat über ENDURE und den KI-Coach geschrieben' }
      ],
      ctaTitle: 'Frag den Coach, was du heute fährst',
      ctaBody:
        'ENDURE gibt es für iOS, Android und Windows, die ersten 14 Tage gratis. Fahrten synchronisieren, Check-in beantworten, und die erste Empfehlung liegt auf deinem Heute-Screen.'
    },
    'training-planning': {
      beta: true,
      datePublished: '2026-10-28',
      dateModified: '2026-11-21',
      seoTitle: 'Trainingsplanung mit KI-Coach fürs Radtraining | ENDURE',
      seoDescription:
        'Der KI-Coach von ENDURE plant deine kommenden Wochen im Kalender, ausgerichtet auf dein Zielevent: Geplant vs. absolviert, Belastungsprognose pro Woche, Fazit des Coaches, leichtere und härtere Optionen. Jeden Entwurf übernimmst du selbst.',
      breadcrumb: 'Trainingsplanung',
      eyebrow: 'Neu · Trainingsplanung',
      h1: 'Trainingsplanung: Der KI-Coach plant deine kommenden Wochen',
      subtitle: 'Aus deinen eigenen Fahrten, ausgerichtet auf dein Zielevent, wenn du eines hast. Es ändert sich nichts, bevor du es übernimmst.',
      directAnswerLabel: 'KURZ GESAGT',
      directAnswer:
        'Der KI-Coach von ENDURE plant deine kommenden Trainingswochen in deinem Kalender, wenn du auf „Mit Coach planen“ tippst. Er baut die Wochen aus deinen letzten Fahrten, deiner Trainingsbelastung und deinen freien Tagen und richtet sie auf dein Zielevent aus, wenn du eines eingetragen hast. Du siehst zuerst den Entwurf, änderst ihn im Chat mit dem Coach und übernimmst ihn dann. Jede Woche zeigt Geplant neben Absolviert, eine Belastungsprognose mit der Bewertung Im Rahmen, Grenzwertig, Zu wenig oder Zu viel und ein kurzes Fazit des Coaches. Zu jeder geplanten Fahrt gibt es eine leichtere und eine härtere Alternative. Die Trainingsplanung läuft in den ENDURE-Apps für iOS, Android und Windows und in der Web-App.',
      heroImageAlt: 'Kalender der ENDURE-Web-App mit einer absolvierten Woche, der laufenden Woche, einem Entwurf des Coaches für die kommende Woche und dem Entwurfs-Panel mit Übernehmen und Verwerfen',
      heroCaption: 'Der Kalender in der ENDURE-Web-App: absolvierte und geplante Wochen und der Entwurf des Coaches für die kommende Woche mit seiner Zusammenfassung.',
      stepsTitle: 'So funktioniert es',
      steps: [
        { title: 'Tage festlegen', body: 'Markier die Tage, an denen du trainieren kannst, und wie lange. Ein Zielevent mit Datum ist optional; mit einem richtet sich der Plan danach.' },
        { title: 'Der Coach entwirft', body: 'Tipp auf „Mit Coach planen“. Der Coach entwirft die kommenden Wochen aus deinen Fahrten, deiner Trainingsbelastung und deinen Morgen-Check-ins.' },
        { title: 'Übernehmen und fahren', body: 'Änder den Entwurf im Chat oder übernimm ihn so, wie er ist. Jeden Morgen schlägt der Coach bei Bedarf eine Änderung an der heutigen Einheit vor, die du annimmst oder nicht.' }
      ],
      sections: [
        {
          title: 'Geplant und absolviert, Woche für Woche',
          body:
            'Jede Wochenzeile zeigt geplante Zeit und Trainingsbelastung neben dem, was du tatsächlich gefahren bist. Der Coach schreibt ein kurzes Fazit zur Woche und aktualisiert es, wenn du etwas änderst.',
          bullets: [
            '<strong>Geplant vs. absolviert</strong> für Zeit und Trainingsbelastung (TSS), pro Woche.',
            '<strong>Wochenfazit</strong> des Coaches in ein, zwei Sätzen.'
          ],
          image: 'weekRow',
          imageAlt: 'Zwei Wochen im ENDURE-Kalender: eine absolvierte Woche und die laufende Steigern-Woche mit geplanter und absolvierter Zeit, Trainingsbelastung, der Bewertung Im Rahmen und dem Button Mit Coach planen'
        },
        {
          title: 'Wochenplaner: jede Woche festlegen und prüfen',
          body:
            'Im Wochenplaner wählst du für jede kommende Woche einen Wochentyp (Erholung, Erhalt, Aufbau oder Fokus) und ihr TSS-Ziel. Bevor die Woche beginnt, prüft die Belastungsprognose sie: wie schnell deine Fitness (CTL) steigen würde, wie viele harte Tage sie im Vergleich zu deiner üblichen Woche hat und wie frisch du wärst. Jede Woche bekommt eine Bewertung: Im Rahmen, Grenzwertig, Zu wenig oder Zu viel. Mit Zielevent zeigt die Prognose auch deine Form am Event-Tag.',
          bullets: [
            '<strong>Vier Bewertungen:</strong> Im Rahmen, Grenzwertig, Zu wenig, Zu viel.',
            '<strong>Mit Begründung:</strong> Die Einheiten, die eine Woche kippen lassen, sind im Kalender markiert.'
          ],
          image: 'weekPlanner',
          imageAlt: 'Der ENDURE-Wochenplaner mit dem Wochentyp Steigern, einem Ziel von 394 TSS und der Bewertung Passend'
        },
        {
          title: 'Mit Coach planen',
          body:
            'Jede Woche hat einen Button „Mit Coach planen“. Der Coach entwirft die Woche rund um die Einheiten, die du schon eingetragen hast, und zeigt den Entwurf im Kalender. Wünsch dir im Chat Änderungen, zum Beispiel einen kürzeren Dienstag oder ein freies Wochenende, und der Coach überarbeitet den Entwurf. In deinen Kalender kommt erst etwas, wenn du auf „Übernehmen“ tippst.',
          bullets: [
            '<strong>Erst der Entwurf:</strong> Du siehst jede Einheit, bevor sie zählt.',
            '<strong>Im Chat anpassen,</strong> bis die Woche passt.'
          ],
          image: 'planWithCoach',
          imageAlt: 'Ein Entwurf des Coaches für die kommende Woche im ENDURE-Kalender, mit Liste der Einheiten, Zusammenfassung des Coaches und den Buttons Übernehmen und Verwerfen'
        },
        {
          title: 'Eine leichtere und eine härtere Option für jede Fahrt',
          body:
            'Jede geplante Fahrt hat zwei Alternativen aus der Workout-Bibliothek. Passen Beine oder Zeitplan nicht zum Plan, tauschst du in den Details der Einheit auf die leichtere oder die härtere Variante.',
          bullets: [
            '<strong>Drei Varianten</strong> pro Fahrt: leichter, geplant, härter.',
            '<strong>Tauschen und rückgängig machen</strong> in den Details der Einheit.'
          ],
          image: 'sessionAlternatives',
          imageAlt: 'Eine geplante Fahrt in ENDURE mit leichterer und härterer Alternative'
        }
      ],
      platforms: {
        title: 'Im Browser planen, in der App fahren',
        body:
          'Die Trainingsplanung läuft in den ENDURE-Apps und in der Web-App unter app.endure-cycling.com. Die Web-App kann alles außer Fahrten aufzeichnen. Gefahren wird in den Apps, die deinen Smart Trainer steuern. Konto und Abo sind in beiden dieselben.',
        web: { title: 'Web-App im Browser', items: ['KI-Coach und Tagesplan', 'Trainingsplanung im Kalender', 'Analyse', 'Workout-Bibliothek und Builder'] },
        app: { title: 'ENDURE-App für iOS, Android und Windows', items: ['Coach, Kalender und Trainingsplanung', 'Analyse', 'Fahrten aufzeichnen, Smart Trainer in ERG und SIM steuern'] },
        note: 'ENDURE Core oder ENDURE Premium schließt du in der iOS- oder Android-App ab. Am Smartphone verweist dich die Web-App zuerst auf die App im Store.'
      },
      faqTitle: 'Fragen zur Trainingsplanung',
      faq: [
        {
          q: 'Erstellt ENDURE einen Trainingsplan?',
          a: 'Ja, für die kommenden Wochen. Tipp auf „Mit Coach planen“, und der Coach entwirft diese Wochen in deinem Kalender. Einen starren Plan über Monate legt er nicht an. Sind die Wochen gefahren oder ändern sich deine Tage, planst du neu, aus deinen tatsächlichen Fahrten.'
        },
        {
          q: 'Muss ich jede Änderung übernehmen?',
          a: 'Ja. Ein Entwurf des Coaches landet erst in deinem Kalender, wenn du auf „Übernehmen“ tippst. Jeden Morgen schlägt der Coach bei Bedarf eine Änderung an der heutigen Einheit vor, zum Beispiel eine leichtere Variante nach einer schlechten Nacht. Du nimmst sie an oder behältst deinen Plan.'
        },
        {
          q: 'Was zeigt die Belastungsprognose?',
          a: 'Eine Bewertung pro Woche: Im Rahmen, Grenzwertig, Zu wenig oder Zu viel. Sie schaut, wie schnell deine Fitness (CTL) steigen würde, wie viele harte Tage die Woche im Vergleich zu deiner üblichen hat und wie frisch du wärst. Mit Zielevent zeigt sie auch deine Form am Event-Tag.'
        },
        {
          q: 'Brauche ich ein Zielevent?',
          a: 'Nein. Ohne Zielevent plant der Coach aus deiner Trainingsbelastung, deinen freien Tagen und dem Wochentyp, den du wählst: Erholung, Erhalt, Aufbau oder Fokus. Mit Zielevent richten sich die Wochen nach seinem Datum.'
        },
        {
          q: 'Kann ich die Trainingsplanung im Browser nutzen?',
          a: 'Ja. Öffne app.endure-cycling.com und melde dich mit deinem ENDURE-Konto an. Die Trainingsplanung läuft auch in den ENDURE-Apps für iOS, Android und Windows. Zum Fahren nimmst du eine der Apps.'
        },
        {
          q: 'Ist die Planung durch den Coach Teil von ENDURE Premium?',
          a: 'Ja, die Planung durch den Coach gehört zu ENDURE Premium, und die 14 Tage Testphase enthalten sie, ohne Zahlungsdaten. In ENDURE Core planst du dein Training selbst im Kalender. ENDURE Core oder ENDURE Premium schließt du in der iOS- oder Android-App ab.'
        },
        {
          q: 'Wie schalte ich die Trainingsplanung ein?',
          a: 'Die Trainingsplanung ist im Early Access. Schalte sie mit „Jetzt ausprobieren“ in der Karte „Was als Nächstes kommt“ ganz unten am Heute-Screen ein. Dort kannst du sie jederzeit wieder abschalten.'
        }
      ],
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/features/ai-coach', label: 'KI-Coach und Tagesempfehlung' },
        { href: '/features/ftp-vo2max-tracking', label: 'Wie ENDURE FTP und VO2max ohne Test schätzt' },
        { href: '/vs/trainerroad', label: 'ENDURE als TrainerRoad Alternative' }
      ],
      ctaTitle: 'Lass den Coach deine kommenden Wochen planen',
      ctaBody: 'Teste ENDURE 14 Tage gratis, mit allem. Keine Zahlungsdaten, nichts zu kündigen.'
    },
    'zwift-click': {
      datePublished: '2026-07-28',
      dateModified: '2026-12-11',
      seoTitle: 'Virtual Shifting ohne Zwift | Zwift Click in ENDURE',
      seoDescription:
        'Virtual Shifting mit deinem Zwift Click, ohne Zwift-Abo: Ein Tastendruck ändert ERG-Ziel oder Trainer-Widerstand direkt vom Lenker. Mit Click v1 verifiziert.',
      breadcrumb: 'Virtual Shifting',
      h1: 'Virtual Shifting mit dem Zwift Click, ohne Zwift',
      subtitle:
        'Ein Tastendruck ändert dein ERG-Ziel um 1 % oder den Trainer-Widerstand um eine Stufe. Ohne Zwift-Abo. Mit Click v1 verifiziert.',
      hero: {
        src: '/assets/zwift_click/zwift_click_landscape.min.webp',
        width: 1536,
        height: 1024,
        alt: 'Die zwei Einheiten eines Zwift Click v2 neben einem Handy mit einem ENDURE-Workout, der Ride-Screen zeigt die neue Intensität von 114 %'
      },
      directAnswer:
        'Ja, dein Zwift Click funktioniert auch außerhalb von Zwift. Du verbindest ihn per Bluetooth mit ENDURE, und die Tasten ändern dein ERG-Ziel im strukturierten Workout sowie den Trainer-Widerstand im SIM-Modus. Du regelst die Intensität also am Lenker und lässt das Handy liegen. Du brauchst weder ein Zwift-Konto noch ein Zwift-Abo. Mit Click v1 verifiziert. ENDURE simuliert keine Kassette: Die Tasten wirken direkt auf den Widerstand.',
      sections: [
        {
          title: 'Was macht Virtual Shifting in ENDURE?',
          body:
            'Es legt die Kontrolle über deine Belastung an den Lenker. Plus macht den Trainer schwerer, Minus leichter. Die Handbewegung ist dieselbe wie beim Schalten, sie wirkt aber direkt auf den Widerstand oder auf dein Workout-Ziel, weil ENDURE keine Übersetzungen simuliert. Am Rad bewegt sich nichts, die Kette schleift also nicht und der Antrieb verschleißt nicht. Jeder Tastendruck zeigt den neuen Wert in großen Ziffern auf dem Ride-Screen, du liest ihn also vom Sattel aus.'
        },
        {
          title: 'Was genau ändern die Tasten?',
          body:
            'Die Belegung richtet sich danach, was du gerade fährst. Einstellen musst du nichts. Ein Tastendruck ist ein kleiner Schritt, genau wie ein Tipp auf Plus oder Minus am Screen:',
          stats: [
            { label: 'Strukturiertes Workout', value: '±1 %', note: 'der Workout-Intensität, von 50 bis 200\u00a0%.' },
            { label: 'Free Ride im ERG-Modus', value: '±3 W', note: 'auf deine Zielwatt.' },
            { label: 'SIM-Modus', value: '±1 Stufe', note: 'Trainer-Widerstand, auf einer Skala von 0 bis 100.' }
          ],
          bullets: [
            '<strong>Die Änderung bleibt:</strong> Im Workout gilt sie für alle folgenden Intervalle, und eine Pause übersteht sie auch.',
            '<strong>Was die Tasten nicht tun:</strong> ENDURE modelliert keine Kassette und berechnet keine Übersetzung. Am Screen siehst du trotzdem jeden Tastendruck: den neuen Zielwert oder die neue Stufe, groß eingeblendet. Deine Beine spüren dieselbe Änderung, sie kommt aber vom Trainer-Widerstand.'
          ]
        },
        {
          title: 'Was ist der Unterschied zum Virtual Shifting in Zwift?',
          body:
            'Zwift simuliert einen Antrieb: Ein Tastendruck bringt dich in einen anderen berechneten Gang, und das Spiel zeigt die Nummer dieses Gangs. ENDURE lässt die Gänge weg, ändert die Belastung selbst und zeigt nach jedem Tastendruck den neuen Wert. In den Pedalen fühlt sich beides nach schwerer oder leichter an, vom Lenker aus.',
          compare: {
            caption: 'Virtual Shifting in ENDURE und in Zwift',
            cols: ['', 'ENDURE', 'Zwift'],
            rows: [
              ['Ein Tastendruck ändert', 'Dein ERG-Ziel oder den Trainer-Widerstand', 'Einen simulierten Gang'],
              ['Anzeige am Screen', 'Der neue Zielwert oder die neue Stufe, nach jedem Tastendruck', 'Die Nummer des simulierten Gangs'],
              ['Trainer', 'Jeder Smart Trainer, den ENDURE per Bluetooth steuert', 'Ein Trainer, der Zwift Virtual Shifting unterstützt'],
              ['Konto', 'ENDURE, die ersten 14 Tage gratis', 'Zwift-Mitgliedschaft']
            ]
          }
        },
        {
          title: 'Funktioniert es ohne Zwift?',
          body:
            'Ja. Der Click ist ein Bluetooth-Gerät, und jede App, die ihn ausliest, kann ihn nutzen. In ENDURE hat er einen eigenen Platz in der Geräteliste, neben Trainer, Powermeter und Herzfrequenzgurt, und einmal gekoppelt verbindet er sich von selbst wieder. Du brauchst weder ein Zwift-Konto noch ein Abo, und die Zwift-App muss nicht im Hintergrund laufen.'
        },
        {
          title: 'Welche Zwift-Click-Generationen sind unterstützt?',
          body: 'Es gibt zwei Generationen, und sie sind unterschiedlich weit:',
          bullets: [
            '<strong>Click v1: verifiziert.</strong> Pairing und Lenkersteuerung sind mit v1-Hardware durchgehend bestätigt. Plus schaltet hoch, Minus runter.',
            '<strong>Click v2: in der App, noch nicht bestätigt.</strong> Seit Dezember 2026 koppelt ENDURE die zwei Einheiten eines v2. Geschaltet wird an der rechten Einheit: + schaltet hoch, B runter. Ein Tastentest unter dem Controller-Platz zeigt „Schalten funktioniert“, sobald deine Tastendrücke ankommen. Auf eigener Hardware haben wir einen v2 noch nicht bestätigt, deshalb hören wir gern, was der Test bei dir zeigt.'
          ]
        },
        {
          title: 'Warum ist Lenkersteuerung indoor so wichtig?',
          body:
            'Im Intervall stört der Griff zum Handy am meisten: Du atmest schwer, das Rad wippt, und ein verrutschter Tap kostet dich den Rest der Belastung. Mit der Bedienung am Lenker bleiben die Hände, wo sie sind. Der ERG-Modus wird außerdem für alle brauchbarer, die häufig nachjustieren: 3 % weniger in der dritten Wiederholung, ohne die Position zu verlassen. Am meisten zählt das in kurzen Intervallen wie 30/30 oder 40/20. Die fährst du besser im SIM-Modus als im ERG-Modus, mit einer Leistung, die du selbst findest, und im SIM-Modus musst du schalten.',
          more: { label: 'Warum kurze Intervalle in den SIM-Modus gehören', href: '#sim-mode-short-intervals' }
        },
        {
          title: 'Wie koppelst du den Click mit ENDURE?',
          body:
            'Das Pairing läuft wie bei jedem anderen Bluetooth-Gerät in der App, auf iOS und Android identisch. Du brauchst keine zweite App und keine Bridge.',
          ordered: true,
          bullets: [
            'Click per Tastendruck aufwecken.',
            'In ENDURE die Geräteliste öffnen und auf den Controller-Platz tippen.',
            'Den Click auswählen, sobald er auftaucht.',
            'Fahrt starten und Plus drücken: Das neue Ziel erscheint am Ride-Screen.'
          ]
        }
      ],
      faq: [
        {
          q: 'Funktioniert es ohne Zwift-Abo?',
          a: 'Ja. Der Click verbindet sich direkt per Bluetooth mit ENDURE. Ein Zwift-Abo brauchst du nur für Zwift selbst.'
        },
        {
          q: 'Funktioniert es mit dem Zwift Click v2?',
          a: 'Die Unterstützung für den v2 ist seit Dezember 2026 in der App, auf eigener Hardware haben wir sie aber noch nicht bestätigt. Kopple die rechte Einheit: + schaltet hoch, B runter, und der Tastentest unter dem Controller-Platz zeigt dir, ob deine Tastendrücke ankommen. Unsere bestätigte Hardware ist Click v1.'
        },
        {
          q: 'Kann ich ENDURE mit einem Zwift Cog fahren?',
          a: 'Ja. Mit einem Cog bleibt die Kette auf einem Ritzel. Im ERG-Modus hält der Trainer deine Zielwatt, egal in welchem Gang, und im SIM-Modus übernehmen die Widerstandsstufen des Click, was sonst die Gänge tun.'
        },
        {
          id: 'sim-mode-short-intervals',
          q: 'Warum fährt man kurze Intervalle wie 30/30 oder 40/20 im SIM-Modus und nicht im ERG-Modus?',
          a: 'Aus zwei Gründen. Erstens ist der ERG-Modus dafür zu träge. Der Trainer braucht ein paar Sekunden, bis er ein neues Ziel erreicht, und noch ein paar, bis er es wieder loslässt. Bei einer Belastung von 30 oder 40 Sekunden ist das ein großer Teil des Intervalls. Im SIM-Modus bestimmen deine Beine die Leistung, die Belastung beginnt also, wenn du antrittst. Zweitens passt ein aus der FTP abgeleitetes Ziel schlecht zu diesen Einheiten. Wie weit jemand für 30 oder 40 Sekunden über die FTP gehen kann, ist von Mensch zu Mensch sehr verschieden. Derselbe Prozentwert ist für die eine zu leicht und für den anderen nicht fahrbar. Fahr sie mit deiner eigenen Leistung: so hart, wie du es über alle Wiederholungen der Serie halten kannst. Darum ist Schalten indoor so wichtig. Im SIM-Modus gehst du für die Belastung schwerer und für die Pause leichter, mit der Schaltung deines Rads oder mit den Plus- und Minus-Tasten des Click. Mit einem Zwift Cog geht das nur über den Click.'
        },
        {
          q: 'Was nehme ich zuerst zurück, wenn ein Workout zu hart ist?',
          a: 'Nimm die Intensität zurück und lass die Intervalle wie geplant. Das erledigt der Click vom Lenker: Ein Druck senkt dein ERG-Ziel. Der ENDURE-Coach schlägt außerdem für jeden Tag eine leichtere Alternative vor.'
        },
        {
          q: 'Brauche ich dafür einen bestimmten Trainer?',
          a: 'Du brauchst einen Smart Trainer, den ENDURE steuern kann, also einen, der den Bluetooth-Standard FTMS spricht. Dieselbe Voraussetzung wie beim ERG-Modus, denn die Tasten wirken auf den Trainer-Widerstand.'
        }
      ],
      faqTitle: 'Fragen zum Zwift Click',
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/supported-trainers', label: 'Welche Smart Trainer mit ENDURE funktionieren' },
        { href: '/vs/zwift', label: 'ENDURE als Zwift Alternative' },
        { href: '/guides/zwo-mrc-erg-files', label: 'ZWO-, MRC- und ERG-Workout-Dateien erklärt' },
        { href: '/blog/vo2max-intervals', label: 'VO2max-Intervalle: 30/30, 40/20 und 30/15 richtig fahren' }
      ],
      ctaTitle: 'Setz deinen Click ein',
      ctaBody:
        'ENDURE gibt es für iOS, Android und Windows, die ersten 14 Tage gratis. Trainer verbinden, Click verbinden, erstes Workout in unter 30 Sekunden starten.'
    },
    'lactate-lt1-lt2': {
      datePublished: '2026-07-28',
      dateModified: '2026-10-17',
      seoTitle: 'Laktat-App für Radsportler: Werte eintragen, LT1 & LT2',
      seoDescription:
        'ENDURE ist die erste Cycling-App, die Laktatwerte während oder nach der Fahrt aufnimmt und LT1 und LT2 automatisch schätzt, mit Konfidenztunnel um die Kurve.',
      breadcrumb: 'Laktat LT1 & LT2',
      h1: 'Die Laktat-App, die aus Werten Schwellen macht',
      hero: {
        src: "/assets/lactate/lactate-curve.webp",
        width: 1031,
        height: 834,
        alt: "Laktatkurve in ENDURE, durch eingetragene Messwerte gefittet, mit LT1 bei 252 W, LT2 bei 295 W und Konfidenztunnel"
      },
      subtitle: 'Eintrag während oder nach der Fahrt. LT1 und LT2 kommen automatisch.',
      directAnswer:
        'In ENDURE trägst du Laktatwerte ein, während du noch auf dem Rad sitzt, oder ergänzt sie später aus der Fahrthistorie. Die App fittet eine Kurve durch deine Werte und schätzt LT1 und LT2 automatisch, inklusive Konfidenztunnel, der zeigt, wie belastbar die Schätzung ist. Als erste Cycling-App direkt in der Fahrt.',
      sections: [
        {
          title: 'Welches Problem löst der Laktat-Eintrag in der App?',
          body:
            'Ein Stufentest produziert zwei Datenströme, die normalerweise an verschiedenen Orten landen: Watt und Herzfrequenz in der Trainings-App, Blutwerte auf einem Zettel, aus dem eine Tabelle wird. Beides von Hand zusammenzuführen ist mühsam genug, dass die meisten einmal testen, einmal plotten und es dann nie wiederholen. ENDURE nimmt diese Hürde raus: Der Wert wird gegen die Stufe eingetragen, die du gerade gefahren bist, und damit trennen sich die beiden Ströme nie.'
        },
        {
          title: 'Wie trägst du einen Laktatwert während der Fahrt ein?',
          body:
            'Am Ende einer Stufe nimmst du wie gewohnt deine Probe und trägst den Wert ein, ohne den Ride-Screen zu verlassen. Die App stempelt ihn auf die Leistung, die du gerade gehalten hast. Die Zuordnung ist also exakt und nicht später rekonstruiert. Wenn du dich lieber ganz auf den Test konzentrierst, notierst du die Werte auf Papier und ergänzt sie danach in der Aktivität; das Ergebnis ist dasselbe.'
        },
        {
          title: 'Wie schätzt ENDURE LT1 und LT2?',
          body:
            'Die App fittet eine Kurve durch deine Werte und liest beide Schwellen daran ab: LT1 dort, wo Laktat erstmals deutlich über dein Grundniveau steigt, LT2 dort, wo die Kurve in die Akkumulation kippt. Um den Fit liegt ein Konfidenztunnel, und das ist der ehrliche Teil: Drei Werte ergeben einen weiten Tunnel, acht einen schmalen. Du siehst auf einen Blick, ob du der Zahl trauen kannst oder noch eine Probe brauchst.'
        },
        {
          title: 'Was machst du mit LT1 und LT2, wenn du sie hast?',
          body:
            'Schwellenbasierte Zonen sind das Rückgrat polarisierter und pyramidaler Trainingsmodelle. Volumen unter LT1 baut die aerobe Basis bei niedrigen Ermüdungskosten; kontrollierte Arbeit an und über LT2 hebt das Tempo, das du halten kannst. Weil die Schwellen gemessen und nicht aus einer einzelnen FTP-Zahl abgeleitet sind, bekommen zwei Fahrer mit identischer FTP zu Recht unterschiedliche Zonen. Genau das ist das Argument fürs Testen.'
        },
        {
          title: 'Brauchst du Laborausstattung?',
          body:
            'Nein. Ein Handmessgerät, Teststreifen und ein Trainer, auf dem du saubere Stufen halten kannst, reichen. Der ERG-Modus macht die Stufen präzise, und das zählt für eine brauchbare Kurve mehr als Laborhardware. Der Guide unten geht ein komplettes Protokoll durch.'
        }
      ],
      faq: [
        {
          q: 'Kann ich Laktatwerte nach der Fahrt ergänzen?',
          a: 'Ja. Werte lassen sich live während der Fahrt eintragen oder später aus der Aktivitätshistorie ergänzen, mit demselben Ergebnis.'
        },
        {
          q: 'Wie viele Werte brauche ich für brauchbare LT1 und LT2?',
          a: 'Mehr Werte verengen den Konfidenztunnel um die gefittete Kurve. Ein Stufentest mit einer Handvoll Proben über einen ausreichend breiten Leistungsbereich ergibt eine brauchbare Schätzung; wenige Werte erzeugen einen sichtbar weiteren Tunnel. Das ist dein Hinweis, dass die Schätzung noch weich ist.'
        },
        {
          q: 'Braucht ENDURE ein bestimmtes Laktatmessgerät?',
          a: 'Nein. Du trägst den Wert selbst ein, also funktioniert jedes Handmessgerät. ENDURE liest das Gerät nicht direkt aus.'
        }
      ],
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/guides/lactate-threshold-training', label: 'Guide: LT1 & LT2 erklärt, mit Testprotokoll' },
        { href: '/features/ftp-vo2max-tracking', label: 'Wie ENDURE FTP und VO2max modelliert' }
      ],
      ctaTitle: 'Logge deinen ersten Test',
      ctaBody:
        'Für iOS, Android und Windows, die ersten 14 Tage gratis: Laktat-Eintrag während der Fahrt, automatische LT1/LT2-Schätzung, Leistungsdaten am selben Ort.'
    },
    'core-heat-zones': {
      datePublished: '2026-07-28',
      dateModified: '2026-10-17',
      seoTitle: 'CORE-Sensor App mit Live Heat Zones | ENDURE',
      seoDescription:
        'ENDURE ist die erste Indoor-Cycling-App mit nativer CORE-Sensor-Integration: per Bluetooth koppeln, Live Heat Zones beim Fahren sehen, Verlauf danach auswerten.',
      breadcrumb: 'CORE Heat Zones',
      h1: 'Native CORE-Integration mit Live Heat Zones',
      hero: {
        src: "/assets/app/de/core_heat_screen.webp",
        width: 1080,
        height: 2400,
        alt: "ENDURE Ride-Screen im ERG-Modus mit 246 W, Puls, Trittfrequenz und Körperkerntemperatur 37,4 °C in Heat Zone 3"
      },
      subtitle: 'Körperkerntemperatur als Trainingsmetrik, nicht als Nebensache.',
      directAnswer:
        'ENDURE koppelt den CORE Körpertemperatur-Sensor nativ per Bluetooth und zeigt Kerntemperatur und aktuelle Heat Zone live am Ride-Screen. Der komplette Verlauf wird neben Watt und Herzfrequenz aufgezeichnet. Eine Hitzeeinheit lässt sich also während der Fahrt steuern und danach auswerten.',
      sections: [
        {
          title: 'Was heißt native CORE-Unterstützung konkret?',
          body:
            'Der Sensor ist ein vollwertiges Gerät in der App, kein Workaround. Du koppelst ihn wie einen Powermeter, der Wert erscheint am Ride-Screen, und die Daten landen im selben Aktivitätsdatensatz wie alles andere. Keine zweite App im Hintergrund, kein Export und Re-Import, um zu sehen, was deine Temperatur gemacht hat.'
        },
        {
          title: 'Warum sind Heat Zones wichtiger als die rohe Zahl?',
          body:
            'Eine Kerntemperatur von 38,4 °C sagt für sich genommen nichts, solange du deinen Zielbereich nicht im Kopf hast. Zonen beantworten die einzige Frage, die mitten in der Einheit zählt: Bin ich heiß genug für einen Anpassungsreiz oder zu heiß, um produktiv weiterzufahren? Für die meisten Athleten liegt das produktive Band nahe 38,3-38,8 °C, und es bewusst zu halten unterscheidet eine Hitzeeinheit davon, einfach nur zu leiden.'
        },
        {
          title: 'Wie steuerst du eine Hitzeeinheit mit Live-Feedback?',
          body:
            'Fahre locker und gleichmäßig im Grundlagenbereich und nutze die Live-Zone, um deinen Bereich zu finden (weniger Ventilator, wärmerer Raum, bei Bedarf eine Schicht mehr), und halte ihn dann. Die Herzfrequenz driftet bei gleicher Leistung nach oben; das ist die thermische Last bei der Arbeit, kein Fitnessverlust. Live-Feedback ist das, was die Einheit im Band hält statt darüber hinauszuschießen.'
        },
        {
          title: 'Wie sehen die Daten nach der Fahrt aus?',
          body:
            'Der Temperaturverlauf liegt neben Watt und Herzfrequenz. Du siehst, wie lange der Anstieg gebraucht hat, welcher Anteil der Einheit im Zielband lag und wie sich die drei Kurven zusammen bewegt haben. Über einen Block von Einheiten hinweg ist genau diese Aufzeichnung das, was zeigt, ob das Protokoll wirkt.'
        }
      ],
      faq: [
        {
          q: 'Welchen Körpertemperatur-Sensor unterstützt ENDURE?',
          a: 'Den CORE-Sensor von greenTEG, gekoppelt per Bluetooth wie jedes andere Gerät in der App.'
        },
        {
          q: 'Muss für CORE eine zweite App laufen?',
          a: 'Nein. Die Integration ist nativ: ENDURE liest den Sensor direkt und zeichnet den Verlauf in der Fahrt selbst auf.'
        },
        {
          q: 'Wird die Kerntemperatur aufgezeichnet oder nur live angezeigt?',
          a: 'Beides. Du siehst Wert und Zone live während der Fahrt, und der komplette Verlauf wird mit der Aktivität gespeichert.'
        }
      ],
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/guides/heat-training-core-sensor', label: 'Guide: Hitzetraining mit dem CORE-Sensor' },
        { href: '/vs/trainerroad', label: 'ENDURE als TrainerRoad Alternative' }
      ],
      ctaTitle: 'Trainiere Hitze wie Watt',
      ctaBody:
        'Für iOS, Android und Windows, die ersten 14 Tage gratis: natives CORE-Pairing, Live Heat Zones am Ride-Screen, volle Analyse nach der Fahrt.'
    },
    'ftp-vo2max-tracking': {
      datePublished: '2026-07-28',
      dateModified: '2026-12-01',
      seoTitle: 'FTP- & VO2max-Tracking App für Radsportler | ENDURE',
      seoDescription:
        'FTP und VO2max als Trend statt Einzeltest. ENDURE modelliert beides aus Power- und Herzfrequenzdaten: indoor und Strava- oder intervals.icu-Outdoor-Fahrten.',
      breadcrumb: 'FTP & VO2max',
      h1: 'FTP und VO2max als Trend, nicht als einmaliges Testergebnis',
      hero: {
        src: "/assets/app/de/vo2max_detail.webp",
        width: 1080,
        height: 2400,
        alt: "VO2max-Verlauf in ENDURE: 60,1, die Kurve über sechs Monate und die Fahrten, die den Wert bewegt haben"
      },
      subtitle: 'Kontinuierlich modelliert aus den Fahrten, die du ohnehin machst.',
      directAnswer:
        'ENDURE modelliert FTP und VO2max aus deinen aufgezeichneten Power- und Herzfrequenzdaten über mehrere Fahrten. Beides erscheint dadurch als Trend über Wochen und Monate statt als Zahl aus einem einzelnen Alles-oder-nichts-Test. Indoor-Fahrten und per Strava oder intervals.icu synchronisierte Outdoor-Fahrten füttern dasselbe Bild.',
      sections: [
        {
          title: 'Warum ist ein Trend nützlicher als ein Testergebnis?',
          body:
            'Ein Rampentest misst einen Tag: Schlaf, Verpflegung, Motivation und Wetter stecken alle in dieser Zahl. Ein Trend aus vielen Fahrten mittelt das heraus und zeigt die Richtung, in die du tatsächlich gehst. Er scheitert außerdem eleganter: Eine schlechte Woche biegt die Linie leicht, statt deine Zonen auf einen falschen Wert zurückzusetzen.'
        },
        {
          title: 'Welche Daten nutzt das Modell?',
          body:
            'Aufgezeichnete Leistung und Herzfrequenz über deine Fahrten hinweg. Das heißt: jede Einheit trägt bei, auch die, die du nicht als Test gedacht hast. Außerdem wird die Schätzung mit wachsender Historie besser, statt nach sechs Wochen abzulaufen.'
        },
        {
          title: 'Wie passen Indoor- und Outdoor-Fahrten zusammen?',
          body:
            'Der Strava- oder intervals.icu-Sync holt deine Outdoor-Fahrten herein, beim ersten Start inklusive Historie. Der Trend spiegelt damit deine ganze Trainingslast und nicht nur den Indoor-Anteil. Für die meisten ist das der Unterschied zwischen einer Kurve, die im Juli Sinn ergibt, und einer, die jedes Frühjahr scheinbar zusammenbricht.'
        },
        {
          title: 'Was sagen die Leistungsdaten noch?',
          body:
            'Neben den Trends bekommst du ein Power Profile über verschiedene Dauern und eine Zeit-in-Zonen-Auswertung pro Fahrt:',
          bullets: [
            'Das Power Profile zeigt, wo deine Stärken liegen (Sprint, Verfolgung, Schwelle, lange Ausdauer), und damit, ob ein Trainingsblock das verändert hat, worauf er gezielt war.',
            'Zeit in Zonen zeigt, wie eine Einheit tatsächlich verteilt war, und das ist häufig weniger polarisiert als geplant.',
            'Beides steht neben deinen Laktatschwellen und Heat-Daten, Physiologie und Leistung werden also zusammen gelesen.'
          ]
        }
      ],
      faq: [
        {
          q: 'Muss ich in ENDURE einen FTP-Test fahren?',
          a: 'Nein. FTP wird aus deinen aufgezeichneten Fahrtdaten modelliert. Du kannst einen Test fahren, wenn du den Referenzpunkt willst. Deine Zonen hängen aber nicht davon ab.'
        },
        {
          q: 'Wie schätzt ENDURE VO2max?',
          a: 'Aus deinen aufgezeichneten Power- und Herzfrequenzdaten über mehrere Fahrten, dargestellt als Trend. Du siehst die Richtung der Veränderung statt einer einzelnen laborähnlichen Zahl.'
        },
        {
          q: 'Sind Outdoor-Fahrten enthalten?',
          a: 'Ja, über den Strava- oder intervals.icu-Sync, beim ersten Verbinden inklusive deiner bestehenden Historie, damit der Trend nicht bei null anfängt.'
        }
      ],
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/features/lactate-lt1-lt2', label: 'Laktatschwellen neben deinen Leistungsdaten' },
        { href: '/guides/lactate-threshold-training', label: 'Guide: warum LT1 und LT2 mehr sagen als FTP allein' },
        { href: '/calculators/vo2max', label: 'Rechner: VO2max aus einem 5-Minuten-Test' },
        { href: '/calculators/power-zones', label: 'Rechner: Leistungszonen aus deiner FTP' },
        { href: '/blog/vo2max-intervals', label: 'VO2max-Intervalle: 30/30, 40/20 und 30/15 richtig fahren' }
      ],
      ctaTitle: 'Starte den Trend',
      ctaBody:
        'Für iOS, Android und Windows, die ersten 14 Tage gratis: Strava oder intervals.icu verbinden, fahren, und FTP und VO2max Woche für Woche wachsen sehen.'
    },
    'climbing-efficiency': {
      datePublished: '2026-07-28',
      dateModified: '2026-12-01',
      seoTitle: 'Climbing Efficiency & VAM-Score für Radsportler | ENDURE',
      seoDescription:
        'ENDURE erkennt Anstiege in deinen Outdoor-Fahrten automatisch und bewertet über die Aufstiegsgeschwindigkeit (VAM), wie effizient du Watt in Höhenmeter umsetzt.',
      breadcrumb: 'Climbing Efficiency',
      h1: 'Climbing Efficiency: ein Score dafür, wie gut du wirklich kletterst',
      subtitle: 'Automatische Anstiegserkennung, VAM-basiertes Scoring.',
      directAnswer:
        'Climbing Efficiency ist eine ENDURE-Metrik, die bewertet, wie effektiv du Watt in Höhenmeter umsetzt. Die App findet die Anstiege in deinen Outdoor-Fahrten selbst und baut den Score auf deiner vertikalen Aufstiegsgeschwindigkeit (VAM) auf. Klettern bekommt damit eine eigene Zahl, statt in der Durchschnittsleistung zu verschwinden.',
      sections: [
        {
          title: 'Was ist VAM, und warum darauf scoren?',
          body:
            'VAM ist deine vertikale Aufstiegsgeschwindigkeit in Metern pro Stunde. Am Berg ist sie das ehrliche Output-Maß: Watt beschreiben, was du hineingesteckt hast, VAM beschreibt, was mit deiner Höhe tatsächlich passiert ist. Die Beziehung zwischen beiden zu bewerten sagt etwas, das keine der Zahlen allein sagt: ob die Leistung effizient in Höhe umgesetzt wurde oder in den Kampf mit Rad, Linie und Steigung ging.'
        },
        {
          title: 'Wie funktioniert die automatische Anstiegserkennung?',
          body:
            'Du markierst keine Segmente und richtest nichts ein. ENDURE liest das Höhenprofil einer Outdoor-Fahrt, identifiziert die Anstiege darin und bewertet sie. Über eine Saison macht das jede hügelige Fahrt zu Daten, nicht nur die, bei denen du daran gedacht hast.'
        },
        {
          title: 'Was sagt der Score tatsächlich aus?',
          body:
            'Er gibt dem Klettern eine eigene Trendlinie. Ein Fahrer mit seit zwei Monaten flacher FTP kann trotzdem besser klettern (gleichmäßigere Einteilung, bessere Position, weniger Zeit im Wiegetritt zum falschen Moment), und genau das zeigt diese Metrik. Sie vergleicht Anstiege unterschiedlicher Länge und Steigung außerdem fairer als die reine Zeit.'
        },
        {
          title: 'Funktioniert das auch für Indoor-Fahrten?',
          body:
            'Climbing Efficiency ist für Outdoor-Fahrten gebaut, weil sie echte Höhenänderung braucht. Deine Indoor-Einheiten füttern weiterhin FTP- und VO2max-Trends, Laktatschwellen und Heat-Daten. Diese Metrik ist der Beitrag, den dein Outdoor-Fahren zum Gesamtbild leistet.'
        }
      ],
      faq: [
        {
          q: 'Muss ich Anstiege selbst markieren?',
          a: 'Nein. ENDURE erkennt die Anstiege in deinen Outdoor-Fahrten automatisch und bewertet sie ohne Einrichtung.'
        },
        {
          q: 'Ist Climbing Efficiency dasselbe wie VAM?',
          a: 'Nein. VAM ist die rohe Aufstiegsgeschwindigkeit in Metern pro Stunde; Climbing Efficiency ist ein darauf aufbauender Score, der zeigt, wie effektiv deine Watt zu Höhenmetern wurden.'
        },
        {
          q: 'Woher kommen die Fahrten?',
          a: 'Outdoor-Fahrten erreichen ENDURE über den Strava- oder intervals.icu-Sync, beim ersten Verbinden inklusive bestehender Historie.'
        }
      ],
      relatedTitle: 'Weiterlesen',
      related: [
        { href: '/features/ftp-vo2max-tracking', label: 'FTP- und VO2max-Trends' },
        { href: '/vs/zwift', label: 'ENDURE als Zwift Alternative' },
        { href: '/calculators/climb-time', label: 'Rechner: deine Zeit für Sa Calobra, Alpe d’Huez und 50 weitere Anstiege' }
      ],
      ctaTitle: 'Bewerte deine Anstiege',
      ctaBody:
        'Für iOS, Android und Windows, die ersten 14 Tage gratis: Strava oder intervals.icu verbinden und ENDURE die Anstiege in den Fahrten finden lassen, die du schon gemacht hast.'
    }
  }
};

export function getFeatureContent(lang: 'en' | 'de' = 'en', key: FeatureKey): FeatureContent {
  return (featurePages[lang] || featurePages.en)[key];
}
