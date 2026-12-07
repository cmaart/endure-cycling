// Long-form guide content for /guides/* pages, keyed by language then slug.
// Same convention as translations.ts: every key exists in both `en` and `de`.
// Section titles are deliberately question-phrased (AEO: People-Also-Ask / snippets).

// Slugs are English in both languages (see docs/adr/0002-shared-english-slugs.md)
export type GuideKey =
  | 'lactate-threshold-training'
  | 'heat-training-core-sensor'
  | 'ftp-test-power-zones'
  | 'zone-2-endurance-training'
  | 'sweet-spot-vs-polarized'
  | 'zwo-mrc-erg-files'
  | 'cycling-marathon-training';

import type { ArticleImage, ArticleVideo } from './article';

interface GuideSection {
  title: string;
  body: string;
  bullets?: string[];
  /** Numbers the bullets (a test protocol). */
  ordered?: boolean;
  image?: ArticleImage;
  video?: ArticleVideo;
  /** Climb cards under the text (ClimbCards.astro). */
  climbs?: GuideClimb[];
}

export type GuideEventStatus = 'open' | 'soon' | 'lottery' | 'soldout';

export interface GuideEvent {
  name: string;
  place: string;
  /** Organiser's page. */
  url: string;
  /** Start date for the Event JSON-LD; left out while the date is unconfirmed. */
  iso?: string;
  /** Full date, read out and used as the tooltip of the date block. */
  date: string;
  day: string;
  month: string;
  /** Date not confirmed by the organiser yet. */
  tentative?: boolean;
  status: GuideEventStatus;
  /** Longest route; the row leads with it. */
  distance: string;
  gain?: string;
  /** Shorter routes or the format. */
  detail?: string;
  climbs?: string;
  /** One line under the status pill. */
  note?: string;
}

/** Event calendar, rendered by EventCalendar.astro between the direct answer and the sections. */
export interface GuideEvents {
  title: string;
  intro: string;
  filterLabel: string;
  filterAll: string;
  tentative: string;
  climbsLabel: string;
  status: Record<GuideEventStatus, string>;
  rows: GuideEvent[];
}

/** A climb from src/data/climbs.json, shown as a card that opens the climb calculator on it. */
export interface GuideClimb {
  slug: string;
  note: string;
}

export interface Guide {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  datePublished: string;
  dateModified: string;
  directAnswer: string;
  events?: GuideEvents;
  sections: GuideSection[];
  ctaTitle: string;
  ctaBody: string;
  backToGuides: string;
  /** Picture for the hero; setting it switches GuidePage to the hero + download rail layout. */
  hero?: ArticleImage;
  /** Line under the hero badges; defaults to the trial note. */
  heroNote?: string;
}

export const guidesIndex = {
  en: {
    seoTitle: "Cycling Training Guides: FTP, Zones, Lactate & Heat",
    seoDescription: "Science-based guides for cyclists: FTP tests and power zones, zone 2, sweet spot vs polarized, lactate LT1/LT2, heat training with CORE and workout files.",
    h1: "Training Guides",
    intro: "Practical, science-based knowledge for data-driven cyclists, written by the team behind ENDURE. FTP and power zones, zone 2 and training distribution, lactate thresholds, heat adaptation and the file formats in between. No fluff, just the physiology and how to apply it.",
    readGuide: "Read guide",
    moreGuides: "More guides",
    backHome: "Back to Homepage"
  },
  de: {
    seoTitle: "Trainings-Guides: FTP, Wattzonen, Laktat & Hitzetraining",
    seoDescription: "Fundierte Guides für Radsportler: FTP-Test und Wattzonen, Zone 2, Sweet Spot vs. polarisiert, Laktat LT1/LT2, Hitzetraining mit CORE und Workout-Dateiformate.",
    h1: "Trainings-Guides",
    intro: "Praktisches, wissenschaftlich fundiertes Wissen für datengetriebene Radsportler, vom Team hinter ENDURE. FTP und Wattzonen, Zone 2 und Trainingsverteilung, Laktatschwellen, Hitzeadaption und die Dateiformate dazwischen. Kein Ballast, nur Physiologie und ihre Anwendung.",
    readGuide: "Guide lesen",
    moreGuides: "Weitere Guides",
    backHome: "Zurück zur Startseite"
  }
} as const;

export const guides: Record<'en' | 'de', Record<GuideKey, Guide>> = {
  en: {
    'lactate-threshold-training': {
      seoTitle: "Lactate Threshold Training for Cyclists: LT1 & LT2 Explained",
      seoDescription: "What LT1 and LT2 mean, how to test lactate at home, and how to train with threshold zones: a practical guide for cyclists, with automatic estimation in ENDURE.",
      h1: "Lactate Threshold Training: LT1 & LT2 Explained",
      datePublished: "2026-07-20",
      dateModified: "2026-11-13",
      hero: {
        src: "/assets/lactate/lactate-curve.webp",
        width: 1031,
        height: 834,
        alt: "ENDURE lactate curve fitted through logged readings, with LT1 at 252 W, LT2 at 295 W and a confidence tunnel"
      },
      heroNote: "ENDURE estimates LT1 and LT2 from your lactate readings. 14 days free, no payment details needed.",
      directAnswer: "Lactate threshold training structures your riding around two physiological markers: LT1 (aerobic threshold), the intensity where blood lactate first rises above baseline, and LT2 (anaerobic threshold), where lactate accumulates faster than your body can clear it. Training below LT1 builds your aerobic base, and controlled work near LT2 raises the pace you can sustain.",
      sections: [
        {
          title: "What is the lactate threshold?",
          body: "Lactate is a by-product (and fuel) of carbohydrate metabolism that circulates in your blood at all times. At easy intensities, production and clearance stay in balance, so concentration stays around a baseline of roughly 1-2 mmol/L. As intensity rises, production eventually outpaces clearance and blood lactate climbs. The intensities where this balance visibly changes are your lactate thresholds. They are the most direct physiological anchor for training zones."
        },
        {
          title: "What is the difference between LT1 and LT2?",
          body: "LT1, often called the aerobic threshold, is the first intensity at which lactate rises clearly above baseline. Below it you can ride for hours, so it is the upper limit of endurance riding. LT2 is the anaerobic threshold, closely related to MLSS (maximal lactate steady state): the highest intensity at which lactate remains stable. Above LT2, lactate accumulates rapidly and you can hold the effort only for a limited time. Classic field markers put LT1 near 2 mmol/L and LT2 near 4 mmol/L, but individual curves vary, so your own measured values are more reliable than a generic formula.",
          image: {
            src: "/assets/lactate/lactate-profile.webp",
            width: 1031,
            height: 816,
            alt: "ENDURE lactate profile: lactate readings against power, with the ranges below LT1, between LT1 and LT2 and above LT2 shaded"
          }
        },
        {
          title: "Why train with LT1 and LT2 instead of FTP alone?",
          body: "FTP is a single power number estimated from performance. LT1 and LT2 are two measured physiological markers, and the gap between them tells you more than either alone. Polarized and pyramidal training models, which most endurance programs follow, are defined by these thresholds: most of the volume below LT1, targeted quality work around and above LT2. Two riders with identical FTP can have very different thresholds, and then they need different zone boundaries."
        },
        {
          title: "How do you test your lactate thresholds at home?",
          body: "You need a handheld lactate meter (such as Lactate Plus or Lactate Pro 2), test strips, and a controlled protocol on a smart trainer. The standard approach is a graded step test:",
          ordered: true,
          bullets: [
            "Warm up 10-15 minutes at an easy pace.",
            "Ride steps of 3-5 minutes, starting well below your expected LT1 and increasing power by 20-25 W per step (ERG mode makes the steps precise).",
            "Take a small blood sample from your earlobe or fingertip at the end of every step and note the value with the step's power.",
            "Stop when lactate clearly exceeds ~4-6 mmol/L or you can no longer hold the step.",
            "Plot lactate against power: the first sustained rise above baseline is LT1, the point where the curve steepens sharply is LT2."
          ]
        },
        {
          title: "How do you train with LT1 and LT2 zones?",
          body: "Once you know both thresholds, ride most of your volume (typically around 80%) below LT1, where aerobic adaptations accumulate at a low fatigue cost. Place the quality work on purpose: sweet-spot and threshold sessions just below LT2 raise sustainable power, and intervals above LT2 develop VO2max. Re-test every 6-8 weeks. As fitness improves, both thresholds move to higher power, and your zones should follow."
        },
        {
          title: "How does the ENDURE coach plan threshold work?",
          body: "The AI coach in ENDURE plans along the lines of this guide. Most of the week stays easy, and the hard days are few and spaced apart. It builds threshold and sweet-spot work up from what you have ridden recently, so a session asks for a little more than the last one and stays finishable. Each session comes with its reason, and you can change it in the chat."
        },
        {
          title: "How does ENDURE estimate LT1 and LT2?",
          body: "ENDURE is the first cycling app that lets you log lactate readings directly during a ride, or add them afterwards from your activity history. The app fits a curve through your readings and estimates LT1 and LT2 automatically. A confidence tunnel around the curve shows how solid the estimate is. Your lactate values sit next to your power data, so you do not need a spreadsheet, and each new reading refines the estimate. Available on iOS, Android and Windows.",
          video: {
            src: "/videos/lactate_entry.mp4",
            poster: "/assets/lactate/lactate-entry-poster.webp",
            width: 640,
            height: 1400,
            label: "Screen recording: adding a lactate reading to a ride in ENDURE"
          }
        }
      ],
      ctaTitle: "Log your first lactate test in ENDURE",
      ctaBody: "In-ride lactate logging and automatic LT1/LT2 estimation, on iOS, Android and Windows. Free for the first 14 days, no payment details needed.",
      backToGuides: "All guides"
    },
    'heat-training-core-sensor': {
      seoTitle: "Heat Training with the CORE Sensor: Heat Zones Explained",
      seoDescription: "How heat training works, what the CORE body temperature sensor measures, what heat zones are, and how to run indoor heat sessions with ENDURE.",
      h1: "Heat Training with the CORE Sensor: Heat Zones Explained",
      hero: {
        src: "/assets/app/en/core_heat_screen.webp",
        width: 1080,
        height: 2400,
        alt: "ENDURE ride screen in ERG mode with 246 W, heart rate, cadence and a core body temperature of 37.4 °C in heat zone 3"
      },
      datePublished: "2026-07-20",
      dateModified: "2026-07-20",
      directAnswer: "Heat training means riding with a deliberately elevated core body temperature (typically around 38.5 °C) to trigger adaptations like increased plasma volume and improved cooling. The CORE sensor measures core temperature continuously, and heat zones turn that number into controllable training ranges, the same way power zones structure your watts.",
      sections: [
        {
          title: "What is heat training?",
          body: "Heat training is the deliberate use of thermal load as a training stimulus. Instead of avoiding heat, you spend controlled time at an elevated core temperature, through warm rooms, reduced cooling, extra layers, or simply riding indoors where heat builds naturally. Done consistently over roughly two weeks, the body adapts in ways that improve performance not only in hot races but, according to a growing body of research, in temperate conditions too."
        },
        {
          title: "Why does heat training make you faster?",
          body: "The best-documented adaptation is plasma volume expansion: more blood plasma means better stroke volume, cardiovascular stability and cooling capacity. Heat exposure also lowers your core temperature at a given workload, raises your sweat rate and starts sweating earlier, all of which delay heat-related fatigue. Research also points toward increases in haemoglobin mass with longer protocols, which is why heat training is increasingly discussed as a legal, practical complement to altitude training."
        },
        {
          title: "What is the CORE body temperature sensor?",
          body: "CORE (by greenTEG) is a small wearable sensor, typically clipped to the heart-rate strap, that measures core body temperature continuously and non-invasively using thermal energy transfer technology. It transmits over Bluetooth, which means training apps can read your core temperature live during a ride, with no ingestible pills and no lab equipment."
        },
        {
          title: "What are heat zones?",
          body: "Heat zones translate core temperature into training ranges, exactly like power or heart-rate zones structure watts and pulse. The zone concept answers the key practical question of heat training: am I hot enough for an adaptation stimulus, or too hot to be productive? The adaptation sweet spot for most athletes sits around 38.3-38.8 °C. Below it, the thermal stimulus is minimal; far above it, performance and safety degrade. Live heat zones let you steer a session into the productive range and keep it there."
        },
        {
          title: "How do you structure an indoor heat session?",
          body: "Indoor training is ideal for heat work because conditions are controllable. A proven starting pattern:",
          bullets: [
            "Ride at an easy, steady endurance intensity. Heat sessions are not interval sessions.",
            "Reduce cooling: fan off or low, moderate room temperature, optionally an extra layer.",
            "Use live core temperature to reach your target heat zone (~38.3-38.8 °C), then hold it for 30-45 minutes.",
            "Hydrate during and after; expect elevated heart rate at a given power. That is the stimulus, not a fitness loss.",
            "Repeat 4-6 sessions per week for about two weeks for the initial adaptation block, then maintain with 1-2 weekly sessions."
          ]
        },
        {
          title: "How does ENDURE integrate the CORE sensor?",
          body: "ENDURE is the first indoor cycling app to natively integrate the CORE body temperature sensor, including a live heat-zone display right on the ride screen. Pair the sensor over Bluetooth like any power meter, watch your core temperature and current heat zone live while you ride, and find the full temperature trace stored with power and heart rate in your ride analysis afterwards. No second app, no workarounds: heat becomes a first-class training metric. Available on iOS, Android and Windows."
        }
      ],
      ctaTitle: "Train heat like power with ENDURE and CORE",
      ctaBody: "Now on iOS, Android and Windows: native CORE integration, live heat zones on the ride screen, full post-ride analysis.",
      backToGuides: "All guides"
    },
    'ftp-test-power-zones': {
      seoTitle: "FTP Test & Power Zones: How to Test and Calculate Yours",
      seoDescription: "Which FTP test to ride, how to calculate your power zones from the result, and how often to retest: a practical guide for cyclists training indoors.",
      h1: "FTP Test and Power Zones: Testing and Calculating Yours",
      hero: {
        src: "/assets/app/en/ftp_detail.webp",
        width: 720,
        height: 1600,
        alt: "FTP trend in ENDURE: 279 W, the curve over one year and the rides that moved the value"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-12-01",
      directAnswer: "FTP (functional threshold power) is the power you can hold for roughly an hour, and it is the number most training zones are calculated from. The common field tests are a 20-minute effort multiplied by 0.95, a ramp test to exhaustion with about 0.75 of your best one-minute power, or a continuously modelled estimate from your ride data. Zones are then set as percentages of that value.",
      sections: [
        {
          title: "What is FTP?",
          body: "FTP is the highest power you could sustain in a quasi-steady state for about an hour, the practical stand-in for the physiological threshold above which fatigue accelerates. It is not a physiological measurement in itself; it is a performance estimate that happens to sit close to LT2 for most riders. That distinction matters, because it explains why two riders with the same FTP can need different training zones."
        },
        {
          title: "Which FTP test should you ride?",
          body: "All of the common protocols work; they differ in how much they hurt and how much they depend on pacing skill.",
          bullets: [
            "<strong>20-minute test:</strong> warm up thoroughly, ride 20 minutes as hard as you can hold evenly, multiply the average power by 0.95. Most accurate of the field tests, and the most dependent on even pacing.",
            "<strong>Ramp test:</strong> power rises steadily until you cannot continue; FTP is estimated at roughly 75% of your best one-minute power. Short and hard to pace badly, slightly less precise.",
            "<strong>8-minute test (2 × 8 min):</strong> two maximal 8-minute efforts, the better of the two multiplied by about 0.90. Easier to complete than a 20-minute effort, more sensitive to how you split the two.",
            "<strong>Modelled estimate:</strong> no test at all. FTP is derived from your recorded rides. No test-day dependency, but it needs a body of data to settle."
          ]
        },
        {
          title: "How do you calculate power zones from FTP?",
          body: "The widely used seven-zone model expresses each zone as a percentage of FTP. Treat the boundaries as guidance rather than physiology. They are a convention that works well for most riders:",
          bullets: [
            "<strong>Zone 1 (active recovery):</strong> under 55% of FTP.",
            "<strong>Zone 2 (endurance):</strong> 56-75%. The bulk of most training weeks.",
            "<strong>Zone 3 (tempo):</strong> 76-90%.",
            "<strong>Zone 4 (threshold):</strong> 91-105%. Sweet spot, around 88-94%, spans the top of Zone 3 and the bottom of Zone 4.",
            "<strong>Zone 5 (VO2max):</strong> 106-120%.",
            "<strong>Zone 6 (anaerobic capacity):</strong> above 120%, with no fixed upper limit.",
            "<strong>Zone 7 (neuromuscular):</strong> maximal sprints. Coggan sets no percentage of FTP for it, and the efforts are too short to pace by power."
          ]
        },
        {
          title: "How often should you retest?",
          body: "Every six to eight weeks is the usual advice, and it exists because zones drift out of date as fitness changes. In practice, retesting is disruptive: a test day replaces a training day, and a bad test sets your zones wrong for the next block. A continuously modelled estimate sidesteps that problem, which is why it is worth having even if you also like the reference point of a hard test twice a year."
        },
        {
          title: "Why do zones from FTP alone have limits?",
          body: "FTP is one number, so every zone boundary is a fixed percentage of it. Real physiology has two anchors, LT1 and LT2, and the distance between them varies between riders. A rider with a wide gap has a genuinely large aerobic range; a rider with a narrow one does not, even at identical FTP. If your zone 2 always feels too hard or your threshold work suspiciously easy, that gap is usually the reason."
        },
        {
          title: "How does ENDURE handle FTP and zones?",
          body: "ENDURE models your FTP and VO2max continuously from recorded power and heart-rate data across indoor and Strava- or intervals.icu-synced outdoor rides, so you see a trend rather than a test result with an expiry date. ERG mode holds test steps precisely if you do want to ride a protocol, and the time-in-zones breakdown after each ride shows how the session was actually distributed. If you also log lactate readings, ENDURE estimates LT1 and LT2 so you can check your percentage-based zones against measured thresholds. Available on iOS, Android and Windows."
        }
      ],
      ctaTitle: "Stop scheduling FTP tests",
      ctaBody: "On iOS, Android and Windows, free for the first 14 days: FTP and VO2max modelled from the rides you already do, plus precise ERG control when you do want to test.",
      backToGuides: "All guides"
    },
    'zone-2-endurance-training': {
      seoTitle: "Zone 2 Training for Cyclists: How Much, How Hard, Why",
      seoDescription: "What zone 2 training is, why it works, how to tell you are actually in it, and how to do it indoors without the session drifting upward.",
      h1: "Zone 2 Training: How Much, How Hard, and Why It Works",
      hero: {
        src: "/assets/app/en/time_in_zones.webp",
        width: 1080,
        height: 2400,
        alt: "Weekly overview in ENDURE: 6 h 51 min in 6 sessions, split by cycling and running per day"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-07-29",
      directAnswer: "Zone 2 is steady endurance riding below your first lactate threshold (LT1), roughly 56 to 75% of FTP. It is an intensity you could hold for hours while still speaking in full sentences. It builds aerobic capacity at a low fatigue cost, which is why most endurance programmes put the majority of weekly volume there.",
      sections: [
        {
          title: "What is zone 2 training?",
          body: "Zone 2 sits between easy recovery spinning and tempo: hard enough to be a training stimulus, easy enough that you could keep going for a long time. Physiologically it lies below LT1, the point where blood lactate first rises above baseline. That boundary is what defines the zone. The 56 to 75% of FTP figure is a convenient stand-in for it, and like any stand-in it is wrong for some riders by a margin that matters."
        },
        {
          title: "Why do zone models disagree about what zone 2 is?",
          body: "Because there is more than one model. In a three-zone system, everything below LT1 is zone 1 and zone 2 is the band between LT1 and LT2. In the seven-zone power model most cycling software uses, zone 2 is 56 to 75% of FTP and for most riders sits under LT1. Same physiology, different labels. It is why one coach's zone 2 is another coach's zone 1, and why the useful question about a prescribed session is which threshold it refers to rather than which number it carries."
        },
        {
          title: "Why does riding easy make you faster?",
          body: "Low-intensity volume drives the adaptations that raise the ceiling for everything else: more mitochondria in the muscle, denser capillary beds around the fibres, more fat burned at a given power, a larger stroke volume and a bigger plasma volume. What sets it apart is the fatigue cost. Those adaptations arrive cheaply enough that you can repeat the session two days later, and then again. Harder intensities produce their own adaptations faster but cannot be stacked the same way, which is why a week of nothing but intervals stalls after a month. The trade is patience. Easy riding pays out over weeks, and it will not lift your five-minute power on its own."
        },
        {
          title: "What power and heart rate should zone 2 be?",
          body: "On power, 56 to 75% of FTP is the standard band, and the honest version is that riders who measure LT1 often find their real ceiling nearer the middle of it than the top. On heart rate, roughly 60 to 75% of maximum gets you close, but heart rate is the weaker anchor indoors because heat pushes it up at unchanged power. If you have both, pace by power and read heart rate as feedback. One thing spoils either number: an FTP that is months old. Zones built on a stale test describe a rider you no longer are."
        },
        {
          title: "How do you know you are actually in zone 2?",
          body: "This is where most zone 2 sessions fail, because riding slightly too hard feels productive. Four checks, in increasing order of precision:",
          bullets: [
            "<strong>The talk test:</strong> full sentences without gasping. If you are clipping words to breathe, you are above the zone.",
            "<strong>Heart-rate drift:</strong> at a fixed power, heart rate should stay fairly flat after the first 20 minutes. Comparing the first half of a long steady ride with the second, a rise beyond about 5% is the usual line between an easy ride and one that was not.",
            "<strong>Lactate:</strong> the only direct check. A reading near baseline, often around 2 mmol/L or below, confirms you are under LT1. A value that climbs across the ride says the opposite, whatever the power meter shows.",
            "<strong>Tomorrow:</strong> a true zone 2 ride leaves you able to do it again the next day. If it does not, it was a tempo session wearing a zone 2 label."
          ]
        },
        {
          title: "How much zone 2 do you need?",
          body: "The familiar answer is about 80% of weekly training time at low intensity and 20% genuinely hard. That ratio came from observing what trained endurance athletes already did, so it describes a pattern more than it prescribes one. Two things weigh more than hitting it exactly. The first is total easy time, because the adaptations respond to accumulated hours. The second is how that time is divided: two 90-minute rides do more than three 40-minute ones at the same intensity. On a five-hour week the arithmetic gets awkward anyway, since 20% is a single interval session, and the sensible reading is to keep the rest easy and long rather than to police the percentage."
        },
        {
          title: "How long should a single zone 2 ride be?",
          body: "An hour is a real session and worth doing. Ninety minutes to two hours is the range the benefit is best described for, and it is also where fuelling starts to decide how the last third goes. Past about three hours indoors, heat, saddle pressure and boredom usually take more than the extra time gives back, so genuinely long endurance rides belong outdoors when that is an option. When it is not, two shorter rides on the same day beat one that falls apart."
        },
        {
          title: "How do you fuel a zone 2 ride?",
          body: "Under about 75 minutes, water is usually enough and the ride will not be limited by anything you eat. Longer than that, 30 to 60 grams of carbohydrate per hour is the common range, and its real job is keeping the final third at the same power as the first. Riding fasted is a separate question rather than a harder version of the same one. It reliably lowers the power you can hold, so treat it as a nutrition experiment with its own goals, not as a way to make an easy ride count for more."
        },
        {
          title: "What makes indoor zone 2 different?",
          body: "Indoors there is no coasting, no descending and no junctions, so an hour on the trainer holds more pedalling than an hour on the road. It is a denser stimulus than the clock suggests, which is worth knowing before you copy a duration from an outdoor ride. Heat is the second difference: with little airflow, core temperature rises and heart rate follows at unchanged power, so a correctly paced ride can look too hard on the monitor. Put a fan in front of you, pace by power, and read drift with the heat in mind. Cadence is the third. No terrain forces it to vary, so choose one deliberately instead of settling into whatever the flywheel suggests."
        },
        {
          title: "What are the most common zone 2 mistakes?",
          body: "Almost all of them come from the same instinct, which is that a bit more effort ought to mean a bit more training.",
          bullets: [
            "<strong>Living at the top of the band,</strong> because 74% of FTP feels more like work than 62% does.",
            "<strong>Sessions too short to accumulate anything,</strong> then made harder to compensate.",
            "<strong>Chasing an outdoor heart-rate number indoors,</strong> which means riding below the intended power once the heat arrives.",
            "<strong>Riding without cooling</strong> and then reading the resulting drift as poor fitness.",
            "<strong>Zones from an FTP test done months ago,</strong> wrong in either direction.",
            "<strong>Sharpening the last 15 minutes,</strong> which turns an easy ride into a mediocre tempo effort and costs tomorrow's session."
          ]
        },
        {
          title: "Do you need lactate testing to train zone 2?",
          body: "No. The talk test and heart-rate drift get most riders close enough to train productively for years. What lactate adds is the location of your own LT1, which can sit well above or well below 75% of FTP, and no power number will tell you which. If you already test, the readings are worth keeping over time rather than treating each one as a verdict, because the threshold moves as you train."
        },
        {
          title: "How does ENDURE support zone 2 riding?",
          body: "ERG mode holds the target so the ride cannot creep upward while your attention wanders, and the time-in-zones breakdown afterwards shows whether the session stayed where you meant it to. Log lactate readings and ENDURE estimates your LT1, which turns the zone 2 ceiling into a measured threshold instead of a percentage. Core temperature from a paired CORE sensor explains the heart-rate drift indoor riding produces, and Heat Zones show it as a range rather than a raw number. Existing workouts import as .ZWO, .MRC or .ERG files, and finished rides sync to Strava and intervals.icu. ENDURE does not write your training plan; it measures what you actually did. On iOS, Android and Windows, free for the first 14 days."
        }
      ],
      ctaTitle: "Keep your easy rides easy",
      ctaBody: "On iOS, Android and Windows, free for the first 14 days. Steady ERG targets, time-in-zones after every ride, and LT1 estimated from your own lactate readings.",
      backToGuides: "All guides"
    },
    'sweet-spot-vs-polarized': {
      seoTitle: "Sweet Spot vs Polarized Training: Which Fits Your Week?",
      seoDescription: "Sweet spot, polarized and pyramidal training compared: what each model asks of you, what the evidence supports, and how to pick based on your available hours.",
      h1: "Sweet Spot vs Polarized Training: Which Model Fits You?",
      hero: {
        src: "/assets/app/en/ride_screen.webp",
        width: 900,
        height: 2000,
        alt: "ENDURE ride screen in ERG mode: sweet spot interval 4 of 8 at a 245 W target, with power, heart rate and the workout profile"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-07-27",
      directAnswer: "Sweet spot training concentrates work just below threshold, around 88-94% of FTP, to accumulate a large training load in limited hours. Polarized training splits the week into mostly easy riding below LT1 and a small amount of genuinely hard work above LT2, deliberately avoiding the middle. Sweet spot suits time-constrained riders; polarized suits higher volume.",
      sections: [
        {
          title: "What is sweet spot training?",
          body: "Sweet spot sits between tempo and threshold: hard enough to drive adaptation, sustainable enough that you can accumulate 20 to 60 minutes of it in a session and come back two days later. Its appeal is efficiency: for a rider with five or six hours a week, sweet spot intervals pack more useful stimulus into that time than the same hours ridden easy. The cost is that it is never truly easy, so recovery has to be managed deliberately."
        },
        {
          title: "What is polarized training?",
          body: "Polarized training means roughly 80% of sessions at low intensity below LT1 and 20% at high intensity above LT2, with very little in between. The logic is that the easy work is easy enough to be genuinely restorative, which makes the hard work hard enough to matter. It is the pattern observed in many elite endurance athletes across sports, and part of why it works for them is that they have the volume for the easy 80% to add up to something."
        },
        {
          title: "Why is the middle intensity treated as a problem?",
          body: "The zone around tempo and just under threshold is often called the grey area: hard enough to accumulate fatigue, not hard enough to force a strong adaptation. Spend a whole week there and you arrive at the weekend tired without having trained anything sharply. That critique is aimed at unintentional middle-intensity riding (drifting up on easy days out of habit) rather than at sweet spot work, which is prescribed, bounded and followed by recovery."
        },
        {
          title: "What about pyramidal training?",
          body: "Pyramidal distribution keeps the large easy base, adds a moderate amount of tempo and threshold work, and tops out with a small amount of high intensity. It is what a lot of well-structured seasons look like in practice, and it tends to shift towards polarized as a target event approaches. If choosing between the two extremes feels artificial, this is why."
        },
        {
          title: "How do you decide which to use?",
          body: "The honest answer is that available hours decide more than philosophy does:",
          bullets: [
            "<strong>Under about 6 hours a week:</strong> sweet spot and threshold work give you the most return per hour. Pure polarized wastes a short week on riding too easy to matter.",
            "<strong>8 to 12 hours a week:</strong> a pyramidal distribution usually fits: a large easy base, some threshold work, a little VO2max.",
            "<strong>Above 12 hours a week:</strong> polarized becomes viable, because the easy 80% is now a lot of hours and genuinely accumulates.",
            "<strong>Close to a target event:</strong> shift the hard portion towards the demands of the event and cut total volume, whichever model you started from.",
            "<strong>Whatever you pick:</strong> the easy rides have to actually be easy. That single discipline matters more than the choice of model."
          ]
        },
        {
          title: "How does ENDURE fit into either model?",
          body: "The workout library is curated by physiological purpose (VO2max, threshold, sweet spot) rather than assembled into an automated plan, so you build the distribution you have decided on instead of following one that was chosen for you. Time in zones after each ride shows what the week actually looked like, which is usually less polarized than intended. Logged lactate readings give you LT1 and LT2, the two boundaries both models are defined by. Available on iOS, Android and Windows."
        }
      ],
      ctaTitle: "Build the week you decided on",
      ctaBody: "On iOS, Android and Windows, free for the first 14 days: a curated library of physiologically meaningful sessions, plus the analysis to check what you actually rode.",
      backToGuides: "All guides"
    },
    'zwo-mrc-erg-files': {
      seoTitle: ".ZWO, .MRC and .ERG Workout Files: Formats and Import",
      seoDescription: "What .ZWO, .MRC and .ERG workout files contain, how they differ, and how to import them into ENDURE to ride them in ERG mode on iOS, Android or Windows.",
      h1: ".ZWO, .MRC and .ERG: Workout Files Explained",
      hero: {
        src: "/assets/app/en/workout_library.webp",
        width: 1080,
        height: 2364,
        alt: "Workout library in ENDURE with filters by training goal and each workout drawn as a power profile"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-07-27",
      directAnswer: "A workout file is a list of intervals with a target for each one. .ZWO is Zwift's XML format and expresses targets as a percentage of FTP; .MRC and .ERG are older plain-text formats, where .MRC uses percentages and .ERG uses absolute watts. ENDURE imports all three and rides them in ERG mode.",
      sections: [
        {
          title: "What is in a workout file?",
          body: "Nothing more than structure: a sequence of segments, each with a duration and an intensity target, plus optional cadence hints and text prompts. That is what makes the formats portable: the file describes the session, and the app decides how to drive your trainer to it. It also means a session you wrote years ago in one app still works in another."
        },
        {
          title: "What does a .ZWO file contain?",
          body: "A .ZWO is an XML file, so you can open it in any text editor and read it. Inside, segments appear as elements like SteadyState, IntervalsT, Warmup and Cooldown, with power expressed as a fraction of FTP (0.95 means 95% of your FTP, not 95 watts). Because the targets are relative, the same file scales correctly to any rider who imports it."
        },
        {
          title: "How do .MRC and .ERG differ?",
          body: "Both are plain-text formats from the earlier generation of indoor training software, and they share the same layout: a header block followed by rows of time and target. The difference is the unit, and it matters:",
          bullets: [
            "<strong>.MRC</strong> specifies targets as a percentage of FTP, so the file adapts to whoever rides it (the same behaviour as .ZWO).",
            "<strong>.ERG</strong> specifies targets in absolute watts, so the file encodes the FTP of whoever created it. Import someone else's .ERG and the numbers will be their numbers, not yours.",
            "<strong>In practice:</strong> prefer .ZWO or .MRC when sharing sessions, and treat .ERG as fine for your own use or when you deliberately want fixed wattages."
          ]
        },
        {
          title: "How do you import a workout into ENDURE?",
          body: "Open the file on your phone and hand it to ENDURE, or import it from the workout screen. Either way it lands in your library alongside the curated sessions and can be ridden immediately. There is no conversion step and no desktop tool in between. All three formats behave the same way once imported."
        },
        {
          title: "What does ERG mode do with the file?",
          body: "In ERG mode the app holds the target from the file by adjusting trainer resistance, so the session runs at the prescribed power whatever gear you are in. Two practical notes: cadence changes cause a brief lag while the trainer catches up, and if your power meter reports erratically, smoothing matters. ENDURE applies smart-smoothing so a spiky signal does not translate into resistance that surges and drops. Control happens over the Bluetooth FTMS standard, so it works with current smart trainers regardless of brand."
        },
        {
          title: "Can you convert between the formats?",
          body: "You rarely need to, because ENDURE reads all three. If you do want to move a session, the relative formats (.ZWO, .MRC) convert into each other cleanly, while converting .ERG requires knowing the FTP it was written against. Without it, the intensities land somewhere arbitrary. That is the whole argument for keeping shared workouts in a percentage-based format."
        }
      ],
      ctaTitle: "Bring your workouts with you",
      ctaBody: "On iOS, Android and Windows, free for the first 14 days: import .ZWO, .MRC and .ERG files and ride them in ERG mode on any FTMS smart trainer.",
      backToGuides: "All guides"
    },
    'cycling-marathon-training': {
      seoTitle: "Cycling Marathon Training 2027: Ötztaler, Dreiländergiro & Co.",
      seoDescription: "14 cycling marathons in Austria and the Alps for 2027 with dates, routes and registration, what they demand, and how an AI coach plans your training toward the event.",
      h1: "Cycling Marathons 2027: 14 Alpine Events and How to Train for Them",
      hero: {
        src: "/assets/press/key-visual-rider-road.webp",
        width: 1600,
        height: 900,
        alt: "Road cyclist riding alone on an open country road under a wide sky"
      },
      heroNote: "Enter your event and the AI coach plans your training up to it. 14 days free, no payment details needed.",
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
      directAnswer: "A cycling marathon is decided on long climbs ridden at steady power, hours into the day. Preparing for one means building endurance, getting used to long efforts just below threshold, and practising pacing and eating on the bike. Pick your event early, because several of the big ones are drawn by lottery or sell out months ahead. Then train toward its date. In ENDURE you enter the event and the AI coach plans your training up to it.",
      events: {
        title: "Which cycling marathons are worth planning for in 2027?",
        intro: "Fourteen events in Austria and the neighbouring Alps, in calendar order, each with its longest route. Dates and registration status come from the organisers and were checked on 7 December 2026. Check the organiser's page before you book anything.",
        filterLabel: "Filter by registration",
        filterAll: "All",
        tentative: "expected",
        climbsLabel: "Climbs",
        status: { open: "Registration open", soon: "Not open yet", lottery: "Lottery", soldout: "Sold out" },
        rows: [
          { name: "Neusiedler See Radmarathon", place: "Mörbisch, Burgenland", url: "https://www.neusiedlersee-radmarathon.com/", iso: "2027-04-25", date: "25 April 2027", day: "25", month: "APR", status: 'open', distance: "125 km", detail: "Flat lap of the lake. Time trial the day before" },
          { name: "Glocknerkönig", place: "Bruck, Salzburg", url: "https://www.glocknerkoenig.com/", iso: "2027-06-06", date: "6 June 2027", day: "6", month: "JUN", status: 'soon', distance: "28.9 km", gain: "1,815 m", detail: "To the Edelweißspitze. To the Fuscher Törl 27.3 km, 1,672 m", climbs: "Großglockner High Alpine Road, closed to cars", note: "Opens 10 December 2026" },
          { name: "Dolomitenradrundfahrt", place: "Lienz, East Tyrol", url: "https://www.dolomitensport.at/", iso: "2027-06-13", date: "13 June 2027", day: "13", month: "JUN", status: 'open', distance: "218 km", gain: "5,060 m", detail: "The SuperGiroDolomiti. The classic lap is 112 km, 1,870 m", climbs: "Gailbergsattel, Kartitscher Sattel. The SuperGiro finishes on Monte Zoncolan" },
          { name: "Mondsee 5-Seen Radmarathon", place: "Mondsee, Upper Austria", url: "https://www.mondsee-radmarathon.com/", iso: "2027-06-20", date: "20 June 2027", day: "20", month: "JUN", status: 'soldout', distance: "200 km", gain: "2,600 m", detail: "Also 140 km and 75 km", climbs: "Rolling, no major pass", note: "Place exchange planned for May" },
          { name: "Dreiländergiro", place: "Nauders, Tyrol", url: "https://www.dreilaendergiro.at/", iso: "2027-06-27", date: "27 June 2027", day: "27", month: "JUN", status: 'soon', distance: "168 km", gain: "3,600 m", detail: "Also 120 km, 3,000 m", climbs: "Reschenpass, Stelvio, Umbrail. The long route adds the Ofenpass", note: "Sold out early in recent years" },
          { name: "Maratona dles Dolomites", place: "Alta Badia, South Tyrol", url: "https://www.maratona.it/en/", iso: "2027-07-04", date: "4 July 2027", day: "4", month: "JUL", status: 'lottery', distance: "138 km", gain: "4,230 m", detail: "Also 106 km and 55 km", climbs: "Campolongo, Pordoi, Sella, Gardena. The long route adds Giau, Falzarego and Valparola", note: "Drawn for 2027. Charity places on 18 March" },
          { name: "Wachau Radmarathon", place: "Mautern, Lower Austria", url: "https://www.wachau-radmarathon.at/", iso: "2027-07-18", date: "18 July 2027", day: "18", month: "JUL", status: 'open', distance: "202 km", gain: "3,129 m", detail: "Also 105 km and 53 km", climbs: "Seiberer, Jauerling, Maria Langegg" },
          { name: "Rad am Ring", place: "Nürburgring, Germany", url: "https://www.radamring.de/", iso: "2027-07-23", date: "23 to 25 July 2027", day: "23-25", month: "JUL", status: 'open', distance: "24 h", detail: "24-hour race on the Nordschleife. Also a 75 km race and a 22 km time trial", climbs: "The climbs of the Nordschleife, lap after lap", note: "The 24-hour places go first" },
          { name: "Arlberg Giro", place: "St. Anton, Tyrol", url: "https://www.arlberg-giro.com/", iso: "2027-08-01", date: "1 August 2027", day: "1", month: "AUG", status: 'soldout', distance: "150 km", gain: "2,500 m", climbs: "Arlbergpass, Silvretta High Alpine Road" },
          { name: "Kufsteinerland Radmarathon", place: "Kufstein, Tyrol", url: "https://www.kufsteinerland-radmarathon.at/", iso: "2027-08-22", date: "22 August 2027", day: "22", month: "AUG", status: 'open', distance: "120 km", gain: "1,800 m", detail: "Also 95 km and 48 km", climbs: "Hinterthiersee, Brandenberg" },
          { name: "Ötztaler Radmarathon", place: "Sölden, Tyrol", url: "https://www.soelden.com/de/events-freizeittipps/events/oetztaler-radmarathon", iso: "2027-08-29", date: "29 August 2027", day: "29", month: "AUG", status: 'lottery', distance: "227 km", gain: "5,500 m", climbs: "Kühtai, Brenner, Jaufenpass, Timmelsjoch", note: "For 2026 registration ran in January, with the draw in mid-February" },
          { name: "Alpenbrevet", place: "Andermatt, Switzerland", url: "https://www.alpenbrevet.ch/", iso: "2027-09-04", date: "4 September 2027", day: "4", month: "SEP", status: 'soon', distance: "267 km", gain: "6,800 m", detail: "Four routes. The shortest is 64 km, 2,100 m", climbs: "Two to five passes from Gotthard, Nufenen, Furka, Lukmanier, Oberalp, Susten and Grimsel", note: "Sold out within days in recent years" },
          { name: "Kitzbüheler Radmarathon", place: "Kitzbühel, Tyrol", url: "https://www.echtsteil.at/", iso: "2027-09-05", date: "5 September 2027", day: "5", month: "SEP", status: 'open', distance: "216 km", gain: "4,400 m", climbs: "Pass Thurn, Gerlospass, finish on the Kitzbüheler Horn", note: "1,800 places" },
          { name: "King of the Lake", place: "Attersee, Upper Austria", url: "https://www.kotl.at/", date: "Expected 18 September 2027", day: "18", month: "SEP", tentative: true, status: 'lottery', distance: "47.2 km", detail: "Time trial around the lake on closed roads", note: "For 2026 registration ran in April" }
        ]
      },
      sections: [
        {
          title: "When do you have to register?",
          body: "Earlier than most riders expect. The Ötztaler takes around 25,000 applications for 4,000 places and draws them by lottery, and the Maratona dles Dolomites drew its 2027 places in November. The Arlberg Giro and the Mondsee marathon are sold out for 2027 already, and the Alpenbrevet has filled within days in recent years. If your first choice does not work out, the Kufsteinerland, Wachau and Kitzbühel marathons, the Dolomitenradrundfahrt and the Glocknerkönig take entries in open registration."
        },
        {
          title: "What does a cycling marathon demand from you?",
          body: "Time in the saddle and steady climbing. On the Ötztaler the last pass, the Timmelsjoch, starts after you have already ridden three others. What limits most riders there is how well they can still hold a moderate power late in the day. A high five-minute power helps little. Three things make the difference.",
          bullets: [
            "<strong>Endurance:</strong> long, easy rides are the base. They raise the power you can hold for hours and let you repeat training day after day.",
            "<strong>Long efforts below threshold:</strong> a pass takes one to two hours. Sweet spot and tempo intervals that grow longer over time prepare you for that better than short, hard repeats.",
            "<strong>Fueling and pacing:</strong> eating and drinking on the bike is a skill, and so is holding back on the first climb. Practise both on your long rides, well before the event."
          ]
        },
        {
          title: "How do you train for long climbs without mountains nearby?",
          body: "On a smart trainer. In ERG mode the trainer holds the target power for as long as the interval lasts, which is exactly the effort of a long pass: constant pressure with no descent to recover on. Two or three such sessions a week through the winter build the climbing endurance that flat roads cannot give you, and the long rides follow outdoors once the weather allows."
        },
        {
          title: "How do you pace a pass?",
          body: "By power, and by knowing beforehand how long the climb will take you. Our free climb time calculator works that out from your weight and the power you can hold. Seven climbs from the events above are already in it. Pick one to open it in the calculator.",
          climbs: [
            { slug: 'kuehtai-oetz', note: "The first pass of the Ötztaler" },
            { slug: 'jaufenpass-sterzing', note: "The third pass of the Ötztaler" },
            { slug: 'timmelsjoch-st-leonhard', note: "The last pass of the Ötztaler" },
            { slug: 'grossglockner-fuscher-toerl-bruck', note: "The Glocknerkönig" },
            { slug: 'stelvio-prato', note: "The main climb of the Dreiländergiro" },
            { slug: 'kitzbueheler-horn', note: "The finish of the Kitzbüheler Radmarathon" },
            { slug: 'giau-selva-di-cadore', note: "The hardest climb of the Maratona" }
          ]
        },
        {
          title: "How does the ENDURE coach plan toward your event?",
          body: "You enter the event with its date and how important it is to you. The AI coach then plans from your recent rides and your training load toward that date, and it explains each session in plain words.",
          bullets: [
            "<strong>Plan with coach:</strong> one tap and the coach drafts the coming weeks in your calendar, around the days and hours you can ride. You change the draft in chat and apply it.",
            "<strong>Every morning:</strong> a short check-in on how you feel. If the legs are tired or you slept badly, the coach may propose a change to today's session.",
            "<strong>Indoors and outdoors:</strong> ENDURE runs the workout on your smart trainer in ERG mode. For outdoor rides the session for today and tomorrow appears on your Garmin or Wahoo.",
            "<strong>No test needed:</strong> FTP and VO2max are estimated from the rides you do, so your power targets stay current while your form improves.",
            "<strong>After every ride:</strong> the coach reviews what you rode, and the load forecast shows where your form is heading before the event."
          ],
          image: {
            src: "/assets/coach/en/card-week.webp",
            width: 800,
            height: 465,
            alt: "Week card in the ENDURE calendar with planned and completed load and the Plan with coach button"
          }
        },
        {
          title: "What if life gets in the way?",
          body: "It will. A cold, a week of travel or a stretch of bad weather is part of every preparation. Tell the coach in chat what happened, and it redrafts the coming weeks from where you are now. A fixed plan would leave you with sessions you missed."
        }
      ],
      ctaTitle: "Plan your training toward your event",
      ctaBody: "Download ENDURE on iOS, Android or Windows, enter your event and let the coach draft your coming weeks. The first 14 days are free, without payment details.",
      backToGuides: "All guides"
    }
  },
  de: {
    'lactate-threshold-training': {
      seoTitle: "Laktatschwellen-Training für Radsportler: LT1 & LT2 erklärt",
      seoDescription: "Was LT1 und LT2 bedeuten, wie du Laktat zuhause testest und mit Schwellenzonen trainierst: ein Guide für Radsportler, mit automatischer Schätzung in ENDURE.",
      h1: "Laktatschwellen-Training: LT1 & LT2 erklärt",
      datePublished: "2026-07-20",
      dateModified: "2026-11-13",
      hero: {
        src: "/assets/lactate/lactate-curve.webp",
        width: 1031,
        height: 834,
        alt: "Laktatkurve in ENDURE, durch eingetragene Messwerte gefittet, mit LT1 bei 252 W, LT2 bei 295 W und Konfidenztunnel"
      },
      heroNote: "ENDURE schätzt LT1 und LT2 aus deinen Laktatwerten. 14 Tage gratis, ohne Zahlungsdaten.",
      directAnswer: "Laktatschwellen-Training strukturiert dein Training um zwei physiologische Marker: LT1 (aerobe Schwelle), die Intensität, bei der Blutlaktat erstmals über das Grundniveau steigt, und LT2 (anaerobe Schwelle), ab der Laktat schneller anfällt, als dein Körper es abbauen kann. Training unter LT1 baut deine aerobe Basis auf, und gezielte Arbeit nahe LT2 hebt das Tempo, das du halten kannst.",
      sections: [
        {
          title: "Was ist die Laktatschwelle?",
          body: "Laktat ist ein Nebenprodukt (und Brennstoff) des Kohlenhydratstoffwechsels und zirkuliert permanent im Blut. Bei lockerer Intensität halten sich Produktion und Abbau die Waage, die Konzentration bleibt bei etwa 1-2 mmol/L. Steigt die Intensität, überholt die Produktion irgendwann den Abbau und das Blutlaktat klettert. Die Intensitäten, an denen sich dieses Gleichgewicht sichtbar verschiebt, sind deine Laktatschwellen. Sie sind der direkteste physiologische Anker für Trainingszonen."
        },
        {
          title: "Was ist der Unterschied zwischen LT1 und LT2?",
          body: "LT1, oft aerobe Schwelle genannt, ist die erste Intensität, bei der Laktat deutlich über das Grundniveau steigt. Darunter kannst du stundenlang fahren, sie ist also die Obergrenze des Grundlagentrainings. LT2 ist die anaerobe Schwelle, eng verwandt mit dem MLSS (maximales Laktat-Steady-State): die höchste Intensität, bei der Laktat stabil bleibt. Oberhalb von LT2 steigt Laktat rasch an, und du hältst die Belastung nur noch begrenzte Zeit. Klassische Faustwerte legen LT1 bei etwa 2 mmol/L und LT2 bei etwa 4 mmol/L. Individuelle Kurven weichen aber ab, deshalb sind deine eigenen Messwerte verlässlicher als eine generische Formel.",
          image: {
            src: "/assets/lactate/lactate-profile.webp",
            width: 1031,
            height: 816,
            alt: "Laktatprofil in ENDURE: Laktatwerte über der Leistung, die Bereiche unter LT1, zwischen LT1 und LT2 und über LT2 farbig hinterlegt"
          }
        },
        {
          title: "Warum mit LT1 und LT2 trainieren statt nur mit FTP?",
          body: "FTP ist eine einzelne, aus Leistung geschätzte Zahl. LT1 und LT2 sind zwei gemessene physiologische Marker, und der Abstand zwischen ihnen sagt mehr als jede Einzelzahl. Polarisierte und pyramidale Trainingsmodelle, denen die meisten Ausdauerprogramme folgen, sind über diese Schwellen definiert: der Großteil des Volumens unter LT1, gezielte Qualitätsarbeit um und über LT2. Zwei Fahrer mit identischer FTP können sehr unterschiedliche Schwellen haben und brauchen dann andere Zonengrenzen."
        },
        {
          title: "Wie testest du deine Laktatschwellen zuhause?",
          body: "Du brauchst ein Handmessgerät (z. B. Lactate Plus oder Lactate Pro 2), Teststreifen und ein kontrolliertes Protokoll am Smart Trainer. Standard ist der Stufentest:",
          ordered: true,
          bullets: [
            "10-15 Minuten locker einfahren.",
            "Stufen von 3-5 Minuten fahren, deutlich unter der erwarteten LT1 beginnend, pro Stufe 20-25 W steigern (der ERG-Modus macht die Stufen präzise).",
            "Am Ende jeder Stufe einen kleinen Bluttropfen vom Ohrläppchen oder Finger messen und den Wert mit der Stufenleistung notieren.",
            "Abbrechen, wenn Laktat klar über ~4-6 mmol/L liegt oder die Stufe nicht mehr haltbar ist.",
            "Laktat gegen Leistung auftragen: der erste anhaltende Anstieg über das Grundniveau ist LT1, der Punkt, an dem die Kurve scharf steiler wird, ist LT2."
          ]
        },
        {
          title: "Wie trainierst du mit LT1- und LT2-Zonen?",
          body: "Kennst du beide Schwellen, fährst du den Großteil deines Volumens (typischerweise rund 80 %) unter LT1. Dort sammeln sich aerobe Anpassungen bei geringen Ermüdungskosten an. Die Qualitätsarbeit setzt du gezielt: Sweet-Spot- und Schwelleneinheiten knapp unter LT2 heben die dauerhaft fahrbare Leistung, Intervalle über LT2 entwickeln die VO2max. Teste alle 6-8 Wochen nach. Mit steigender Fitness wandern beide Schwellen zu höherer Leistung, und deine Zonen sollten mitwandern."
        },
        {
          title: "Wie plant der ENDURE-Coach Schwellentraining?",
          body: "Der KI-Coach in ENDURE plant nach den Grundsätzen dieses Guides. Der Großteil der Woche bleibt locker, harte Tage sind wenige und liegen auseinander. Schwellen- und Sweet-Spot-Arbeit baut er auf dem auf, was du zuletzt gefahren bist. Eine Einheit verlangt also etwas mehr als die letzte und bleibt fahrbar. Zu jeder Einheit nennt der Coach den Grund, und du kannst sie im Chat ändern."
        },
        {
          title: "Wie schätzt ENDURE LT1 und LT2?",
          body: "ENDURE ist die erste Cycling-App, mit der du Laktatwerte direkt während der Fahrt eintragen kannst, oder im Nachhinein aus deiner Aktivitätshistorie. Die App fittet eine Kurve durch deine Werte und schätzt LT1 und LT2 automatisch. Ein Konfidenztunnel um die Kurve zeigt, wie belastbar die Schätzung ist. Deine Laktatwerte stehen neben deinen Leistungsdaten, du brauchst also kein Spreadsheet, und jeder neue Wert verfeinert die Schätzung. Verfügbar auf iOS, Android und Windows.",
          video: {
            src: "/videos/lactate_entry.mp4",
            poster: "/assets/lactate/lactate-entry-poster.webp",
            width: 640,
            height: 1400,
            label: "Bildschirmaufnahme: einen Laktatwert zu einer Fahrt in ENDURE eintragen"
          }
        }
      ],
      ctaTitle: "Logge deinen ersten Laktattest in ENDURE",
      ctaBody: "Laktat-Eintrag während der Fahrt und automatische LT1/LT2-Schätzung, auf iOS, Android und Windows. Die ersten 14 Tage gratis, ohne Zahlungsdaten.",
      backToGuides: "Alle Guides"
    },
    'heat-training-core-sensor': {
      seoTitle: "Hitzetraining mit dem CORE-Sensor: Heat Zones erklärt",
      seoDescription: "Wie Hitzetraining wirkt, was der CORE Körpertemperatur-Sensor misst, was Heat Zones sind und wie du Indoor-Hitzeeinheiten fährst, nativ integriert in ENDURE.",
      h1: "Hitzetraining mit dem CORE-Sensor: Heat Zones erklärt",
      hero: {
        src: "/assets/app/de/core_heat_screen.webp",
        width: 1080,
        height: 2400,
        alt: "ENDURE Ride-Screen im ERG-Modus mit 246 W, Puls, Trittfrequenz und Körperkerntemperatur 37,4 °C in Heat Zone 3"
      },
      datePublished: "2026-07-20",
      dateModified: "2026-07-20",
      directAnswer: "Hitzetraining heißt: fahren mit bewusst erhöhter Körperkerntemperatur (typischerweise um 38,5 °C), um Anpassungen wie mehr Plasmavolumen und bessere Kühlung auszulösen. Der CORE-Sensor misst die Kerntemperatur kontinuierlich, und Heat Zones machen daraus steuerbare Trainingsbereiche, so wie Wattzonen dein Training strukturieren.",
      sections: [
        {
          title: "Was ist Hitzetraining?",
          body: "Hitzetraining ist der gezielte Einsatz thermischer Last als Trainingsreiz. Statt Hitze zu vermeiden, verbringst du kontrollierte Zeit bei erhöhter Kerntemperatur: durch warme Räume, reduzierte Kühlung, zusätzliche Kleidung oder schlicht Indoor-Fahren, wo sich Wärme ohnehin staut. Über etwa zwei Wochen konsequent umgesetzt, passt sich der Körper an, mit Leistungsvorteilen nicht nur bei heißen Rennen, sondern laut wachsender Studienlage auch bei gemäßigten Bedingungen."
        },
        {
          title: "Warum macht Hitzetraining schneller?",
          body: "Die am besten belegte Anpassung ist die Ausdehnung des Plasmavolumens: mehr Blutplasma bedeutet besseres Schlagvolumen, kardiovaskuläre Stabilität und Kühlkapazität. Hitzeexposition senkt außerdem die Kerntemperatur bei gleicher Belastung, erhöht die Schweißrate und lässt das Schwitzen früher einsetzen. All das verzögert hitzebedingte Ermüdung. Studien deuten bei längeren Protokollen zudem auf eine Zunahme der Hämoglobinmasse hin, weshalb Hitzetraining zunehmend als legale, praktikable Ergänzung zum Höhentraining diskutiert wird."
        },
        {
          title: "Was ist der CORE Körpertemperatur-Sensor?",
          body: "CORE (von greenTEG) ist ein kleiner Wearable-Sensor, typischerweise am Herzfrequenz-Gurt befestigt, der die Körperkerntemperatur kontinuierlich und nicht-invasiv über Wärmefluss-Technologie misst. Er sendet per Bluetooth, Trainings-Apps können deine Kerntemperatur also live während der Fahrt lesen. Keine Schluckpillen, kein Laborequipment."
        },
        {
          title: "Was sind Heat Zones?",
          body: "Heat Zones übersetzen Kerntemperatur in Trainingsbereiche, exakt so, wie Watt- oder Herzfrequenzzonen Leistung und Puls strukturieren. Das Zonenkonzept beantwortet die praktische Kernfrage des Hitzetrainings: Bin ich heiß genug für einen Anpassungsreiz oder zu heiß, um produktiv zu sein? Der Adaptions-Sweet-Spot liegt für die meisten Athleten um 38,3-38,8 °C. Darunter ist der thermische Reiz minimal, deutlich darüber leiden Leistung und Sicherheit. Live Heat Zones lassen dich eine Einheit gezielt in den produktiven Bereich steuern und dort halten."
        },
        {
          title: "Wie strukturierst du eine Indoor-Hitzeeinheit?",
          body: "Indoor-Training ist ideal fürs Hitzetraining, weil die Bedingungen kontrollierbar sind. Ein bewährtes Einstiegsmuster:",
          bullets: [
            "Fahre locker und gleichmäßig im Grundlagenbereich. Hitzeeinheiten sind keine Intervalleinheiten.",
            "Reduziere die Kühlung: Ventilator aus oder niedrig, moderate Raumtemperatur, optional eine zusätzliche Schicht.",
            "Nutze die Live-Kerntemperatur, um deine Ziel-Heat-Zone (~38,3-38,8 °C) zu erreichen, und halte sie dann 30-45 Minuten.",
            "Trinke währenddessen und danach; erwarte erhöhte Herzfrequenz bei gleicher Leistung. Das ist der Reiz, kein Fitnessverlust.",
            "Wiederhole 4-6 Einheiten pro Woche über etwa zwei Wochen für den initialen Adaptionsblock, danach 1-2 Einheiten pro Woche zum Erhalt."
          ]
        },
        {
          title: "Wie integriert ENDURE den CORE-Sensor?",
          body: "ENDURE ist die erste Indoor-Cycling-App, die den CORE Körpertemperatur-Sensor nativ integriert, inklusive Live-Heat-Zone-Anzeige direkt am Ride-Screen. Kopple den Sensor per Bluetooth wie einen Power Meter, sieh Kerntemperatur und aktuelle Heat Zone live während der Fahrt und finde den kompletten Temperaturverlauf danach neben Watt und Herzfrequenz in deiner Analyse. Keine zweite App, keine Umwege: Hitze wird zur vollwertigen Trainingsmetrik. Verfügbar auf iOS, Android und Windows."
        }
      ],
      ctaTitle: "Trainiere Hitze wie Watt mit ENDURE und CORE",
      ctaBody: "Jetzt auf iOS, Android und Windows: native CORE-Integration, Live Heat Zones am Ride-Screen, volle Analyse nach der Fahrt.",
      backToGuides: "Alle Guides"
    },
    'ftp-test-power-zones': {
      seoTitle: "FTP-Test & Wattzonen: testen und richtig berechnen",
      seoDescription: "Welchen FTP-Test du fahren solltest, wie du deine Wattzonen daraus berechnest und wie oft du nachtesten musst: ein praktischer Guide für Indoor-Training.",
      h1: "FTP-Test und Wattzonen: testen und berechnen",
      hero: {
        src: "/assets/app/de/ftp_detail.webp",
        width: 720,
        height: 1600,
        alt: "FTP-Verlauf in ENDURE: 279 W, die Kurve über ein Jahr und die Fahrten, die den Wert bewegt haben"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-12-01",
      directAnswer: "Die FTP (Functional Threshold Power) ist die Leistung, die du etwa eine Stunde halten kannst, und die Zahl, aus der die meisten Trainingszonen berechnet werden. Übliche Feldtests sind ein 20-Minuten-Test mal 0,95, ein Rampentest bis zur Ausbelastung mal etwa 0,75 der besten Minute, oder eine laufend aus deinen Fahrtdaten modellierte Schätzung. Die Zonen werden dann als Prozentwerte davon gesetzt.",
      sections: [
        {
          title: "Was ist die FTP?",
          body: "Die FTP ist die höchste Leistung, die du quasi im Steady State etwa eine Stunde halten könntest. Damit ist sie der praktische Stellvertreter für die physiologische Schwelle, oberhalb derer die Ermüdung beschleunigt. Sie ist selbst keine physiologische Messung, sondern eine Leistungsschätzung, die bei den meisten Fahrern nahe der LT2 liegt. Diese Unterscheidung ist wichtig, denn sie erklärt, warum zwei Fahrer mit identischer FTP unterschiedliche Zonen brauchen können."
        },
        {
          title: "Welchen FTP-Test solltest du fahren?",
          body: "Alle gängigen Protokolle funktionieren; sie unterscheiden sich darin, wie weh sie tun und wie stark sie von deinem Pacing-Gefühl abhängen.",
          bullets: [
            "<strong>20-Minuten-Test:</strong> gründlich einfahren, 20 Minuten so hart wie gleichmäßig haltbar fahren, Durchschnittsleistung mal 0,95. Der genaueste Feldtest und zugleich der, der am meisten von gleichmäßigem Pacing abhängt.",
            "<strong>Rampentest:</strong> die Leistung steigt gleichmäßig, bis nichts mehr geht; die FTP wird bei etwa 75 % deiner besten Minutenleistung geschätzt. Kurz und schwer schlecht zu pacen, dafür etwas ungenauer.",
            "<strong>8-Minuten-Test (2 × 8 min):</strong> zwei maximale 8-Minuten-Belastungen, die bessere der beiden mal etwa 0,90. Leichter durchzuhalten als 20 Minuten, empfindlicher dafür, wie du die zwei Blöcke aufteilst.",
            "<strong>Modellierte Schätzung:</strong> gar kein Test. Die FTP wird aus deinen aufgezeichneten Fahrten abgeleitet. Keine Abhängigkeit von einem Testtag, braucht aber eine Datenbasis, bis sie sich einschwingt."
          ]
        },
        {
          title: "Wie berechnest du Wattzonen aus der FTP?",
          body: "Das verbreitete Sieben-Zonen-Modell drückt jede Zone als Prozentsatz der FTP aus. Behandle die Grenzen als Orientierung, nicht als Physiologie. Sie sind eine Konvention, die für die meisten gut funktioniert:",
          bullets: [
            "<strong>Zone 1 (aktive Erholung):</strong> unter 55 % der FTP.",
            "<strong>Zone 2 (Grundlage):</strong> 56-75 %. Der Großteil der meisten Trainingswochen.",
            "<strong>Zone 3 (Tempo):</strong> 76-90 %.",
            "<strong>Zone 4 (Schwelle):</strong> 91-105 %. Der Sweet Spot, etwa 88-94 %, reicht vom oberen Ende der Zone 3 bis ins untere Ende der Zone 4.",
            "<strong>Zone 5 (VO2max):</strong> 106-120 %.",
            "<strong>Zone 6 (anaerobe Kapazität):</strong> über 120 %, ohne feste Obergrenze.",
            "<strong>Zone 7 (neuromuskulär):</strong> maximale Sprints. Coggan legt dafür keinen Prozentsatz der FTP fest, und die Belastungen sind zu kurz, um nach Watt zu pacen."
          ]
        },
        {
          title: "Wie oft solltest du nachtesten?",
          body: "Alle sechs bis acht Wochen ist die übliche Empfehlung, und sie existiert, weil Zonen mit steigender Fitness veralten. In der Praxis stört Nachtesten: ein Testtag ersetzt einen Trainingstag, und ein schlechter Test stellt deine Zonen für den nächsten Block falsch ein. Eine laufend modellierte Schätzung umgeht dieses Problem, weshalb sie sich auch dann lohnt, wenn du zusätzlich zweimal im Jahr den Referenzpunkt eines harten Tests willst."
        },
        {
          title: "Warum haben Zonen aus der FTP allein Grenzen?",
          body: "Die FTP ist eine einzige Zahl, also ist jede Zonengrenze ein fester Prozentsatz davon. Echte Physiologie hat zwei Anker, LT1 und LT2, und der Abstand zwischen ihnen ist individuell. Ein Fahrer mit großem Abstand hat einen tatsächlich breiten aeroben Bereich, einer mit kleinem nicht, auch bei identischer FTP. Wenn sich deine Zone 2 immer zu hart anfühlt oder Schwellenarbeit verdächtig leicht, ist meist genau dieser Abstand der Grund."
        },
        {
          title: "Wie geht ENDURE mit FTP und Zonen um?",
          body: "ENDURE modelliert FTP und VO2max laufend aus aufgezeichneten Power- und Herzfrequenzdaten, indoor wie outdoor (per Strava oder intervals.icu synchronisiert). Du siehst also einen Trend statt eines Testergebnisses mit Ablaufdatum. Der ERG-Modus hält Teststufen präzise, wenn du doch ein Protokoll fahren willst, und die Zeit-in-Zonen-Auswertung zeigt danach, wie die Einheit tatsächlich verteilt war. Trägst du zusätzlich Laktatwerte ein, schätzt ENDURE LT1 und LT2. Dann kannst du deine prozentualen Zonen gegen gemessene Schwellen prüfen. Verfügbar auf iOS, Android und Windows."
        }
      ],
      ctaTitle: "Hör auf, FTP-Tests zu planen",
      ctaBody: "Für iOS, Android und Windows, die ersten 14 Tage gratis: FTP und VO2max aus den Fahrten modelliert, die du ohnehin machst, plus präzise ERG-Steuerung, wenn du testen willst.",
      backToGuides: "Alle Guides"
    },
    'zone-2-endurance-training': {
      seoTitle: "Zone-2-Training für Radsportler: wie viel, wie hart, warum",
      seoDescription: "Was Zone-2-Training ist, warum es wirkt, wie du erkennst, dass du wirklich drin bist, und wie du es indoor fährst, ohne nach oben zu driften.",
      h1: "Zone-2-Training: wie viel, wie hart und warum es wirkt",
      hero: {
        src: "/assets/app/de/time_in_zones.webp",
        width: 1080,
        height: 2400,
        alt: "Wochenübersicht in ENDURE: 6 h 51 min in 6 Einheiten, pro Tag aufgeteilt nach Rad und Lauf"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-07-29",
      directAnswer: "Zone 2 ist gleichmäßiges Grundlagentraining unterhalb der ersten Laktatschwelle (LT1), etwa 56 bis 75 % der FTP. Es ist eine Intensität, die du stundenlang halten und dabei in vollen Sätzen sprechen kannst. Sie baut die aerobe Kapazität bei niedrigen Ermüdungskosten auf, weshalb die meisten Ausdauerprogramme den Großteil des Wochenvolumens dort platzieren.",
      sections: [
        {
          title: "Was ist Zone-2-Training?",
          body: "Zone 2 liegt zwischen lockerem Ausrollen und Tempo: hart genug für einen Trainingsreiz, locker genug, um lange durchzuhalten. Physiologisch liegt sie unter der LT1, dem Punkt, an dem das Blutlaktat erstmals über das Grundniveau steigt. Diese Grenze definiert die Zone. Die 56 bis 75 % der FTP sind eine praktische Annäherung daran, und wie jede Annäherung liegt sie bei manchen Fahrern um einen Betrag daneben, der zählt."
        },
        {
          title: "Warum sind sich die Zonenmodelle nicht einig, was Zone 2 ist?",
          body: "Weil es mehrere gibt. Im Dreizonenmodell ist alles unter der LT1 die Zone 1, und Zone 2 bezeichnet das Band zwischen LT1 und LT2. Im Siebenzonenmodell nach Leistung, das die meiste Radsoftware nutzt, sind Zone 2 genau 56 bis 75 % der FTP, und die liegen bei den meisten Fahrern unter der LT1. Gleiche Physiologie, andere Beschriftung. Deshalb ist die Zone 2 des einen Trainers die Zone 1 des anderen, und deshalb lautet die nützliche Frage zu einer vorgegebenen Einheit, auf welche Schwelle sie sich bezieht, nicht welche Zahl sie trägt."
        },
        {
          title: "Warum macht locker fahren schneller?",
          body: "Volumen bei niedriger Intensität treibt die Anpassungen, die die Obergrenze für alles andere heben: mehr Mitochondrien im Muskel, dichtere Kapillarnetze um die Fasern, mehr Fettverbrennung bei gegebener Leistung, ein größeres Schlagvolumen und ein größeres Plasmavolumen. Der Unterschied liegt in den Ermüdungskosten. Diese Anpassungen entstehen so billig, dass du die Einheit zwei Tage später wiederholen kannst und danach noch einmal. Härtere Intensitäten liefern ihre eigenen Anpassungen schneller, lassen sich aber nicht so stapeln, weshalb eine Woche aus lauter Intervallen nach einem Monat stagniert. Der Preis ist Geduld. Locker fahren zahlt über Wochen aus und hebt deine Fünf-Minuten-Leistung nicht von allein."
        },
        {
          title: "Welche Watt und welche Herzfrequenz sind Zone 2?",
          body: "Auf der Leistungsseite sind 56 bis 75 % der FTP das übliche Band, und die ehrliche Version lautet: wer seine LT1 messen lässt, findet die tatsächliche Obergrenze oft näher an der Mitte als am oberen Rand. Auf der Herzfrequenzseite kommen etwa 60 bis 75 % des Maximums in die Nähe, aber die Herzfrequenz ist indoor der schwächere Anker, weil Hitze sie bei unveränderter Leistung nach oben schiebt. Hast du beides, fahre nach Watt und lies die Herzfrequenz als Rückmeldung. Eine Sache verdirbt beide Zahlen: eine FTP, die Monate alt ist. Zonen aus einem alten Test beschreiben einen Fahrer, der du nicht mehr bist."
        },
        {
          title: "Wie erkennst du, dass du wirklich in Zone 2 bist?",
          body: "Hier scheitern die meisten Zone-2-Einheiten, weil ein bisschen zu hart sich produktiv anfühlt. Vier Prüfungen, aufsteigend nach Genauigkeit:",
          bullets: [
            "<strong>Sprechtest:</strong> vollständige Sätze, ohne nach Luft zu schnappen. Wenn du Wörter abschneidest, um zu atmen, bist du über der Zone.",
            "<strong>Herzfrequenz-Drift:</strong> bei fester Leistung sollte die Herzfrequenz nach den ersten 20 Minuten recht flach bleiben. Vergleicht man die erste Hälfte einer langen gleichmäßigen Fahrt mit der zweiten, gilt ein Anstieg über etwa 5 % als Grenze zwischen einer lockeren Fahrt und einer, die es nicht war.",
            "<strong>Laktat:</strong> die einzige direkte Prüfung. Ein Wert nahe dem Grundniveau, häufig um 2 mmol/l oder darunter, bestätigt, dass du unter der LT1 liegst. Ein Wert, der über die Fahrt hinweg steigt, sagt das Gegenteil, egal was der Powermeter anzeigt.",
            "<strong>Der nächste Tag:</strong> eine echte Zone-2-Fahrt lässt sich morgen wiederholen. Wenn nicht, war es eine Tempoeinheit mit Zone-2-Etikett."
          ]
        },
        {
          title: "Wie viel Zone 2 brauchst du?",
          body: "Die geläufige Antwort sind rund 80 % der Wochenzeit bei niedriger Intensität und 20 % wirklich hart. Dieses Verhältnis stammt aus der Beobachtung dessen, was trainierte Ausdauerathleten ohnehin taten, es beschreibt also ein Muster mehr als es eines vorschreibt. Zwei Dinge wiegen schwerer, als die Quote genau zu treffen. Erstens die gesamte locker gefahrene Zeit, denn die Anpassungen reagieren auf angesammelte Stunden. Zweitens ihre Aufteilung: zwei Fahrten über 90 Minuten bringen mehr als drei über 40 Minuten bei gleicher Intensität. In einer Fünf-Stunden-Woche wird die Rechnung ohnehin schief, weil 20 % genau eine Intervalleinheit sind, und die sinnvolle Lesart ist, den Rest locker und lang zu halten statt die Prozente zu verwalten."
        },
        {
          title: "Wie lang sollte eine einzelne Zone-2-Fahrt sein?",
          body: "Eine Stunde ist eine richtige Einheit und lohnt sich. Zwischen 90 Minuten und zwei Stunden liegt der Bereich, für den der Nutzen am besten beschrieben ist, und dort entscheidet auch die Verpflegung, wie das letzte Drittel läuft. Jenseits von etwa drei Stunden indoor nehmen Hitze, Satteldruck und Langeweile meist mehr, als die zusätzliche Zeit zurückgibt. Wirklich lange Grundlagenfahrten gehören nach draußen, wenn das eine Option ist. Wenn nicht, sind zwei kürzere Fahrten am selben Tag besser als eine, die zerfällt."
        },
        {
          title: "Wie verpflegst du eine Zone-2-Fahrt?",
          body: "Unter etwa 75 Minuten reicht Wasser in der Regel, die Fahrt scheitert an nichts, was du isst. Darüber sind 30 bis 60 Gramm Kohlenhydrate pro Stunde der übliche Bereich, und ihre eigentliche Aufgabe ist, das letzte Drittel auf derselben Leistung zu halten wie das erste. Nüchtern fahren ist eine eigene Frage, nicht die härtere Variante derselben. Es senkt die haltbare Leistung zuverlässig, ist also ein Ernährungsexperiment mit eigenen Zielen und kein Weg, eine locker gefahrene Einheit höher zu bewerten."
        },
        {
          title: "Was ist indoor anders?",
          body: "Indoor gibt es kein Rollen, keine Abfahrt und keine Kreuzung, eine Stunde auf dem Smart Trainer enthält also mehr Pedalarbeit als eine Stunde auf der Straße. Der Reiz ist dichter, als die Uhr vermuten lässt, und das ist wichtig zu wissen, bevor du eine Dauer von draußen übernimmst. Hitze ist der zweite Unterschied: bei wenig Luftstrom steigt die Kerntemperatur und die Herzfrequenz folgt bei unveränderter Leistung, eine korrekt gefahrene Einheit kann am Messgerät also zu hart aussehen. Stell einen Ventilator vor dich, fahre nach Watt und lies den Drift im Licht der Hitze. Die Trittfrequenz ist der dritte Punkt. Kein Gelände erzwingt Variation, wähle sie also bewusst statt sie dem Schwungrad zu überlassen."
        },
        {
          title: "Was sind die häufigsten Fehler in Zone 2?",
          body: "Fast alle entstehen aus demselben Reflex: ein bisschen mehr Anstrengung müsste ein bisschen mehr Training bedeuten.",
          bullets: [
            "<strong>Dauerhaft am oberen Rand des Bandes,</strong> weil sich 74 % der FTP mehr nach Arbeit anfühlen als 62 %.",
            "<strong>Einheiten zu kurz, um etwas anzusammeln,</strong> und dann härter gefahren, um das auszugleichen.",
            "<strong>Einer Outdoor-Herzfrequenz indoor nachjagen,</strong> was heißt: unter der vorgesehenen Leistung fahren, sobald die Hitze kommt.",
            "<strong>Ohne Kühlung fahren</strong> und den entstehenden Drift dann als schlechte Form lesen.",
            "<strong>Zonen aus einem Monate alten FTP-Test,</strong> in beide Richtungen falsch.",
            "<strong>Die letzten 15 Minuten zuspitzen,</strong> was aus einer lockeren Fahrt eine mittelmäßige Tempoeinheit macht und die Einheit von morgen kostet."
          ]
        },
        {
          title: "Brauchst du Laktatmessung für Zone 2?",
          body: "Nein. Sprechtest und Herzfrequenz-Drift bringen die meisten Fahrer jahrelang nah genug heran, um produktiv zu trainieren. Was Laktat hinzufügt, ist die Lage deiner eigenen LT1, und die kann deutlich über oder deutlich unter 75 % der FTP liegen. Kein Wattwert verrät dir, welches von beidem gilt. Wenn du ohnehin misst, lohnt es, die Werte über die Zeit zu führen statt jeden einzelnen als Urteil zu nehmen, denn die Schwelle wandert mit dem Training."
        },
        {
          title: "Wie unterstützt ENDURE Zone-2-Fahrten?",
          body: "Der ERG-Modus hält das Ziel, damit die Fahrt nicht nach oben kriecht, während die Aufmerksamkeit wandert, und die Zeit-in-Zonen-Auswertung zeigt danach, ob die Einheit dort geblieben ist, wo du sie wolltest. Trägst du Laktatwerte ein, schätzt ENDURE deine LT1, und die Zone-2-Obergrenze wird eine gemessene Schwelle statt eines Prozentwerts. Die Kerntemperatur eines gekoppelten CORE-Sensors erklärt den Herzfrequenz-Drift, den Indoor-Fahren erzeugt, und Heat Zones zeigen sie als Bereich statt als rohe Zahl. Bestehende Workouts kommen als .ZWO-, .MRC- oder .ERG-Datei herein, fertige Fahrten gehen zu Strava und intervals.icu. ENDURE schreibt keinen Trainingsplan, ENDURE misst, was du tatsächlich gefahren bist. Für iOS, Android und Windows, die ersten 14 Tage gratis."
        }
      ],
      ctaTitle: "Halte deine lockeren Fahrten locker",
      ctaBody: "Für iOS, Android und Windows, die ersten 14 Tage gratis. Stabile ERG-Ziele, Zeit in Zonen nach jeder Fahrt und LT1 aus deinen eigenen Laktatwerten.",
      backToGuides: "Alle Guides"
    },
    'sweet-spot-vs-polarized': {
      seoTitle: "Sweet Spot vs. polarisiertes Training: was passt zu dir?",
      seoDescription: "Sweet Spot, polarisiertes und pyramidales Training im Vergleich: was jedes Modell verlangt, was die Studien stützen und wie du nach deinen Stunden entscheidest.",
      h1: "Sweet Spot vs. polarisiertes Training: welches Modell passt?",
      hero: {
        src: "/assets/app/de/ride_screen.webp",
        width: 900,
        height: 2000,
        alt: "ENDURE Ride-Screen im ERG-Modus: Sweet-Spot-Intervall 4 von 8 bei 245 W Ziel, mit Leistung, Puls und Workout-Profil"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-07-27",
      directAnswer: "Sweet-Spot-Training bündelt die Arbeit knapp unter der Schwelle, bei etwa 88-94 % der FTP, um in wenigen Stunden viel Trainingsreiz zu sammeln. Polarisiertes Training teilt die Woche in überwiegend lockeres Fahren unter LT1 und einen kleinen Anteil wirklich harter Arbeit über LT2. Die Mitte wird bewusst ausgelassen. Sweet Spot passt zu knapper Zeit, polarisiert zu hohem Volumen.",
      sections: [
        {
          title: "Was ist Sweet-Spot-Training?",
          body: "Der Sweet Spot liegt zwischen Tempo und Schwelle: hart genug, um Anpassung auszulösen, haltbar genug, dass du 20 bis 60 Minuten davon in einer Einheit sammeln und zwei Tage später wiederkommen kannst. Sein Reiz ist Effizienz: für einen Fahrer mit fünf oder sechs Stunden pro Woche packen Sweet-Spot-Intervalle mehr nutzbaren Reiz in diese Zeit als dieselben Stunden locker. Der Preis: es ist nie wirklich locker, die Erholung muss also bewusst gesteuert werden."
        },
        {
          title: "Was ist polarisiertes Training?",
          body: "Polarisiert heißt etwa 80 % der Einheiten bei niedriger Intensität unter LT1 und 20 % bei hoher Intensität über LT2, mit sehr wenig dazwischen. Die Logik: das Lockere ist locker genug, um wirklich zu regenerieren, und das macht das Harte hart genug, um zu zählen. Es ist das Muster, das man bei vielen Eliteathleten mehrerer Ausdauersportarten beobachtet, und Teil des Grundes, warum es bei ihnen funktioniert, ist, dass sie das Volumen haben, damit die lockeren 80 % zu etwas summieren."
        },
        {
          title: "Warum gilt die mittlere Intensität als Problem?",
          body: "Der Bereich um Tempo und knapp unter der Schwelle wird oft Grauzone genannt: hart genug, um Ermüdung anzusammeln, nicht hart genug, um eine deutliche Anpassung zu erzwingen. Verbringst du eine ganze Woche dort, kommst du am Wochenende müde an, ohne etwas scharf trainiert zu haben. Diese Kritik richtet sich gegen unabsichtliches Fahren in der Mitte (gewohnheitsmäßiges Nach-oben-Driften an lockeren Tagen), nicht gegen Sweet-Spot-Arbeit, die vorgegeben, begrenzt und von Erholung gefolgt ist."
        },
        {
          title: "Und pyramidales Training?",
          body: "Die pyramidale Verteilung behält die große locker gefahrene Basis, ergänzt einen moderaten Anteil Tempo- und Schwellenarbeit und setzt einen kleinen Anteil hoher Intensität obendrauf. So sehen viele gut strukturierte Saisons in der Praxis aus, und je näher ein Zielevent kommt, desto polarisierter wird sie meist. Wenn dir die Wahl zwischen den beiden Extremen künstlich vorkommt: genau deshalb."
        },
        {
          title: "Wie entscheidest du?",
          body: "Die ehrliche Antwort: die verfügbaren Stunden entscheiden mehr als die Philosophie.",
          bullets: [
            "<strong>Unter etwa 6 Stunden pro Woche:</strong> Sweet Spot und Schwellenarbeit bringen den größten Ertrag pro Stunde. Rein polarisiert verschenkt eine kurze Woche an zu lockeres Fahren.",
            "<strong>8 bis 12 Stunden pro Woche:</strong> eine pyramidale Verteilung passt meist: große locker gefahrene Basis, etwas Schwellenarbeit, ein wenig VO2max.",
            "<strong>Über 12 Stunden pro Woche:</strong> polarisiert wird tragfähig, weil die lockeren 80 % jetzt viele Stunden sind und tatsächlich summieren.",
            "<strong>Kurz vor dem Zielevent:</strong> den harten Anteil an die Anforderungen des Events ausrichten und das Gesamtvolumen senken, egal, von welchem Modell du kommst.",
            "<strong>Was du auch wählst:</strong> die lockeren Fahrten müssen wirklich locker sein. Diese einzige Disziplin zählt mehr als die Wahl des Modells."
          ]
        },
        {
          title: "Wie passt ENDURE in beide Modelle?",
          body: "Die Workout-Bibliothek ist nach physiologischem Zweck kuratiert (VO2max, Schwelle, Sweet Spot) und nicht zu einem automatischen Plan zusammengesetzt. Du baust also die Verteilung, für die du dich entschieden hast, statt einer, die für dich gewählt wurde. Zeit in Zonen zeigt nach jeder Fahrt, wie die Woche tatsächlich aussah, und das ist meist weniger polarisiert als geplant. Eingetragene Laktatwerte liefern LT1 und LT2, die zwei Grenzen, über die beide Modelle überhaupt definiert sind. Verfügbar auf iOS, Android und Windows."
        }
      ],
      ctaTitle: "Bau die Woche, für die du dich entschieden hast",
      ctaBody: "Für iOS, Android und Windows, die ersten 14 Tage gratis: kuratierte Bibliothek physiologisch sinnvoller Einheiten plus die Analyse, um zu prüfen, was du wirklich gefahren bist.",
      backToGuides: "Alle Guides"
    },
    'zwo-mrc-erg-files': {
      seoTitle: ".ZWO, .MRC und .ERG: Workout-Dateien erklärt und importieren",
      seoDescription: "Was in .ZWO-, .MRC- und .ERG-Workout-Dateien steckt, wie sie sich unterscheiden und wie du sie in ENDURE importierst und im ERG-Modus fährst.",
      h1: ".ZWO, .MRC und .ERG: Workout-Dateien erklärt",
      hero: {
        src: "/assets/app/de/workout_library.webp",
        width: 1080,
        height: 2364,
        alt: "Workout-Bibliothek in ENDURE mit Filtern nach Trainingsziel und jedem Workout als Leistungsprofil"
      },
      datePublished: "2026-07-27",
      dateModified: "2026-07-27",
      directAnswer: "Eine Workout-Datei ist eine Liste von Intervallen mit je einem Ziel. .ZWO ist Zwifts XML-Format und gibt Ziele als Prozent der FTP an; .MRC und .ERG sind ältere Klartext-Formate, wobei .MRC Prozentwerte und .ERG absolute Watt verwendet. ENDURE importiert alle drei und fährt sie im ERG-Modus.",
      sections: [
        {
          title: "Was steckt in einer Workout-Datei?",
          body: "Nicht mehr als Struktur: eine Folge von Abschnitten mit je einer Dauer und einem Intensitätsziel, dazu optional Trittfrequenz-Hinweise und Textmeldungen. Genau das macht die Formate portabel: Die Datei beschreibt die Einheit, und die App entscheidet, wie sie deinen Trainer dorthin steuert. Es heißt auch: eine Einheit, die du vor Jahren in einer anderen App geschrieben hast, funktioniert weiter."
        },
        {
          title: "Was steht in einer .ZWO-Datei?",
          body: "Eine .ZWO ist eine XML-Datei, du kannst sie also in jedem Texteditor öffnen und lesen. Darin erscheinen Abschnitte als Elemente wie SteadyState, IntervalsT, Warmup und Cooldown, die Leistung als Bruchteil der FTP (0.95 heißt 95 % deiner FTP, nicht 95 Watt). Weil die Ziele relativ sind, skaliert dieselbe Datei korrekt für jeden, der sie importiert."
        },
        {
          title: "Wie unterscheiden sich .MRC und .ERG?",
          body: "Beide sind Klartext-Formate aus der früheren Generation von Indoor-Software und teilen denselben Aufbau: ein Kopfblock, danach Zeilen aus Zeit und Ziel. Der Unterschied liegt in der Einheit, und der ist wichtig:",
          bullets: [
            "<strong>.MRC</strong> gibt Ziele als Prozent der FTP an, die Datei passt sich also an, wer sie fährt (wie bei .ZWO).",
            "<strong>.ERG</strong> gibt Ziele in absoluten Watt an, die Datei kodiert damit die FTP ihres Erstellers. Importierst du eine fremde .ERG, sind die Zahlen dessen Zahlen, nicht deine.",
            "<strong>In der Praxis:</strong> zum Teilen .ZWO oder .MRC bevorzugen; .ERG ist gut für eigene Zwecke oder wenn du bewusst feste Wattzahlen willst."
          ]
        },
        {
          title: "Wie importierst du ein Workout in ENDURE?",
          body: "Öffne die Datei am Handy und übergib sie an ENDURE, oder importiere sie im Workout-Screen. So oder so landet sie in deiner Bibliothek neben den kuratierten Einheiten und ist sofort fahrbar. Kein Konvertierungsschritt, kein Desktop-Tool dazwischen. Alle drei Formate verhalten sich nach dem Import gleich."
        },
        {
          title: "Was macht der ERG-Modus mit der Datei?",
          body: "Im ERG-Modus hält die App das Ziel aus der Datei, indem sie den Widerstand des Trainers nachregelt. Die Einheit läuft also auf der vorgegebenen Leistung, egal in welchem Gang du fährst. Zwei praktische Hinweise: Trittfrequenzwechsel erzeugen eine kurze Verzögerung, bis der Trainer nachgezogen hat, und wenn dein Powermeter unruhig meldet, zählt Glättung. ENDURE nutzt Smart-Smoothing, damit ein zappeliges Signal nicht in auf- und abschießenden Widerstand übersetzt wird. Gesteuert wird über den Bluetooth-Standard FTMS, das funktioniert also mit aktuellen Smart Trainern unabhängig von der Marke."
        },
        {
          title: "Kannst du zwischen den Formaten konvertieren?",
          body: "Meist brauchst du das nicht, weil ENDURE alle drei liest. Willst du eine Einheit doch umziehen: die relativen Formate (.ZWO, .MRC) lassen sich sauber ineinander überführen, während eine .ERG die FTP braucht, gegen die sie geschrieben wurde, sonst landen die Intensitäten irgendwo. Genau das ist das Argument dafür, geteilte Workouts in einem prozentbasierten Format zu halten."
        }
      ],
      ctaTitle: "Nimm deine Workouts mit",
      ctaBody: "Für iOS, Android und Windows, die ersten 14 Tage gratis: .ZWO-, .MRC- und .ERG-Dateien importieren und im ERG-Modus auf jedem FTMS-Smart-Trainer fahren.",
      backToGuides: "Alle Guides"
    },
    'cycling-marathon-training': {
      seoTitle: "Radmarathon 2027: Termine, Strecken & Training | Ötztaler & Co.",
      seoDescription: "14 Radmarathons in Österreich und den Alpen 2027 mit Termin, Strecke und Anmeldung, was sie verlangen und wie ein KI-Coach dein Training bis zum Event plant.",
      h1: "Radmarathon 2027: 14 Events und das Training dafür",
      hero: {
        src: "/assets/press/key-visual-rider-road.webp",
        width: 1600,
        height: 900,
        alt: "Rennradfahrer allein auf einer freien Landstraße unter weitem Himmel"
      },
      heroNote: "Trag dein Event ein, und der KI-Coach plant dein Training bis dorthin. 14 Tage gratis, ohne Zahlungsdaten.",
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
      directAnswer: "Ein Radmarathon entscheidet sich an langen Anstiegen, die du Stunden nach dem Start mit gleichmäßiger Leistung fährst. Die Vorbereitung besteht aus Grundlagenausdauer, langen Belastungen knapp unter der Schwelle und geübter Renneinteilung samt Verpflegung. Such dir dein Event früh aus, denn mehrere große werden verlost oder sind Monate vorher ausverkauft. Dann trainierst du auf das Datum hin. In ENDURE trägst du das Event ein, und der KI-Coach plant dein Training bis dorthin.",
      events: {
        title: "Welche Radmarathons lohnen sich 2027?",
        intro: "Vierzehn Events in Österreich und den angrenzenden Alpen, nach Datum geordnet, jeweils mit der längsten Strecke. Termine und Anmeldestand stammen von den Veranstaltern und wurden am 7. Dezember 2026 geprüft. Schau vor einer Buchung auf die Seite des Veranstalters.",
        filterLabel: "Nach Anmeldung filtern",
        filterAll: "Alle",
        tentative: "voraussichtlich",
        climbsLabel: "Anstiege",
        status: { open: "Anmeldung offen", soon: "Noch nicht offen", lottery: "Verlosung", soldout: "Ausverkauft" },
        rows: [
          { name: "Neusiedler See Radmarathon", place: "Mörbisch, Burgenland", url: "https://www.neusiedlersee-radmarathon.com/", iso: "2027-04-25", date: "25. April 2027", day: "25", month: "APR", status: 'open', distance: "125 km", detail: "Flach um den See. Zeitfahren am Vortag" },
          { name: "Glocknerkönig", place: "Bruck, Salzburg", url: "https://www.glocknerkoenig.com/", iso: "2027-06-06", date: "6. Juni 2027", day: "6", month: "JUN", status: 'soon', distance: "28,9 km", gain: "1.815 hm", detail: "Zur Edelweißspitze. Bis zum Fuscher Törl 27,3 km, 1.672 hm", climbs: "Großglockner Hochalpenstraße, für Autos gesperrt", note: "Ab 10. Dezember 2026" },
          { name: "Dolomitenradrundfahrt", place: "Lienz, Osttirol", url: "https://www.dolomitensport.at/", iso: "2027-06-13", date: "13. Juni 2027", day: "13", month: "JUN", status: 'open', distance: "218 km", gain: "5.060 hm", detail: "Der SuperGiroDolomiti. Die klassische Runde hat 112 km, 1.870 hm", climbs: "Gailbergsattel, Kartitscher Sattel. Der SuperGiro endet am Monte Zoncolan" },
          { name: "Mondsee 5-Seen Radmarathon", place: "Mondsee, Oberösterreich", url: "https://www.mondsee-radmarathon.com/", iso: "2027-06-20", date: "20. Juni 2027", day: "20", month: "JUN", status: 'soldout', distance: "200 km", gain: "2.600 hm", detail: "Auch 140 km und 75 km", climbs: "Wellig, kein großer Pass", note: "Startplatzbörse für Mai geplant" },
          { name: "Dreiländergiro", place: "Nauders, Tirol", url: "https://www.dreilaendergiro.at/", iso: "2027-06-27", date: "27. Juni 2027", day: "27", month: "JUN", status: 'soon', distance: "168 km", gain: "3.600 hm", detail: "Auch 120 km, 3.000 hm", climbs: "Reschenpass, Stilfser Joch, Umbrail. Die lange Runde zusätzlich Ofenpass", note: "Zuletzt früh ausverkauft" },
          { name: "Maratona dles Dolomites", place: "Alta Badia, Südtirol", url: "https://www.maratona.it/de/", iso: "2027-07-04", date: "4. Juli 2027", day: "4", month: "JUL", status: 'lottery', distance: "138 km", gain: "4.230 hm", detail: "Auch 106 km und 55 km", climbs: "Campolongo, Pordoi, Sella, Grödner Joch. Die lange Runde zusätzlich Giau, Falzarego und Valparola", note: "Für 2027 gezogen. Charity-Plätze am 18. März" },
          { name: "Wachau Radmarathon", place: "Mautern, Niederösterreich", url: "https://www.wachau-radmarathon.at/", iso: "2027-07-18", date: "18. Juli 2027", day: "18", month: "JUL", status: 'open', distance: "202 km", gain: "3.129 hm", detail: "Auch 105 km und 53 km", climbs: "Seiberer, Jauerling, Maria Langegg" },
          { name: "Rad am Ring", place: "Nürburgring, Deutschland", url: "https://www.radamring.de/", iso: "2027-07-23", date: "23. bis 25. Juli 2027", day: "23-25", month: "JUL", status: 'open', distance: "24 h", detail: "24-Stunden-Rennen auf der Nordschleife. Auch 75-km-Rennen und 22 km Zeitfahren", climbs: "Die Anstiege der Nordschleife, Runde für Runde", note: "Die 24-Stunden-Plätze sind zuerst weg" },
          { name: "Arlberg Giro", place: "St. Anton, Tirol", url: "https://www.arlberg-giro.com/", iso: "2027-08-01", date: "1. August 2027", day: "1", month: "AUG", status: 'soldout', distance: "150 km", gain: "2.500 hm", climbs: "Arlbergpass, Silvretta Hochalpenstraße" },
          { name: "Kufsteinerland Radmarathon", place: "Kufstein, Tirol", url: "https://www.kufsteinerland-radmarathon.at/", iso: "2027-08-22", date: "22. August 2027", day: "22", month: "AUG", status: 'open', distance: "120 km", gain: "1.800 hm", detail: "Auch 95 km und 48 km", climbs: "Hinterthiersee, Brandenberg" },
          { name: "Ötztaler Radmarathon", place: "Sölden, Tirol", url: "https://www.soelden.com/de/events-freizeittipps/events/oetztaler-radmarathon", iso: "2027-08-29", date: "29. August 2027", day: "29", month: "AUG", status: 'lottery', distance: "227 km", gain: "5.500 hm", climbs: "Kühtai, Brenner, Jaufenpass, Timmelsjoch", note: "Für 2026 lief die Anmeldung im Jänner, gezogen wurde Mitte Februar" },
          { name: "Alpenbrevet", place: "Andermatt, Schweiz", url: "https://www.alpenbrevet.ch/", iso: "2027-09-04", date: "4. September 2027", day: "4", month: "SEP", status: 'soon', distance: "267 km", gain: "6.800 hm", detail: "Vier Strecken. Die kürzeste hat 64 km, 2.100 hm", climbs: "Zwei bis fünf Pässe aus Gotthard, Nufenen, Furka, Lukmanier, Oberalp, Susten und Grimsel", note: "Zuletzt binnen Tagen ausverkauft" },
          { name: "Kitzbüheler Radmarathon", place: "Kitzbühel, Tirol", url: "https://www.echtsteil.at/", iso: "2027-09-05", date: "5. September 2027", day: "5", month: "SEP", status: 'open', distance: "216 km", gain: "4.400 hm", climbs: "Pass Thurn, Gerlospass, Ziel am Kitzbüheler Horn", note: "1.800 Plätze" },
          { name: "King of the Lake", place: "Attersee, Oberösterreich", url: "https://www.kotl.at/", date: "Voraussichtlich 18. September 2027", day: "18", month: "SEP", tentative: true, status: 'lottery', distance: "47,2 km", detail: "Zeitfahren um den See auf gesperrter Straße", note: "Für 2026 lief die Anmeldung im April" }
        ]
      },
      sections: [
        {
          title: "Wann musst du dich anmelden?",
          body: "Früher, als die meisten denken. Für den Ötztaler bewerben sich rund 25.000 Leute um 4.000 Startplätze, die verlost werden, und die Maratona dles Dolomites hat ihre Plätze für 2027 schon im November gezogen. Arlberg Giro und Mondsee Radmarathon sind für 2027 bereits ausverkauft, das Alpenbrevet war zuletzt binnen Tagen voll. Klappt es mit dem Wunsch-Event nicht, nehmen Kufsteinerland, Wachau und Kitzbüheler Radmarathon, die Dolomitenradrundfahrt und der Glocknerkönig Anmeldungen ohne Verlosung."
        },
        {
          title: "Was verlangt ein Radmarathon von dir?",
          body: "Zeit im Sattel und gleichmäßiges Klettern. Beim Ötztaler beginnt der letzte Pass, das Timmelsjoch, wenn du schon drei andere in den Beinen hast. Die meisten scheitern dort daran, dass sie spät am Tag keine moderate Leistung mehr halten können. Eine hohe Fünf-Minuten-Leistung hilft wenig. Auf drei Dinge kommt es an.",
          bullets: [
            "<strong>Grundlagenausdauer:</strong> lange, lockere Ausfahrten sind die Basis. Sie heben die Leistung, die du über Stunden halten kannst, und du kannst Tag für Tag wieder trainieren.",
            "<strong>Lange Belastungen unter der Schwelle:</strong> ein Pass dauert ein bis zwei Stunden. Sweet-Spot- und Tempo-Intervalle, die mit der Zeit länger werden, bereiten darauf besser vor als kurze, harte Wiederholungen.",
            "<strong>Verpflegung und Einteilung:</strong> Essen und Trinken am Rad muss man üben, genauso wie das Zurückhalten am ersten Anstieg. Mach beides auf deinen langen Ausfahrten, lange vor dem Event."
          ]
        },
        {
          title: "Wie trainierst du lange Anstiege ohne Berge vor der Tür?",
          body: "Am Smart Trainer. Im ERG-Modus hält der Trainer die Zielleistung, solange das Intervall dauert. Das entspricht genau der Belastung eines langen Passes: gleichmäßiger Druck ohne Abfahrt zum Erholen. Zwei oder drei solche Einheiten pro Woche über den Winter bauen die Kletterausdauer auf, die flache Straßen nicht hergeben. Die langen Ausfahrten kommen draußen dazu, sobald das Wetter es zulässt."
        },
        {
          title: "Wie teilst du dir einen Pass ein?",
          body: "Nach Watt, und indem du vorher weißt, wie lange du für den Anstieg brauchst. Unser kostenloser Bergrechner rechnet das aus deinem Gewicht und der Leistung aus, die du halten kannst. Sieben Anstiege der Events oben sind schon hinterlegt. Tipp einen an, und der Rechner öffnet sich damit.",
          climbs: [
            { slug: 'kuehtai-oetz', note: "Der erste Pass des Ötztalers" },
            { slug: 'jaufenpass-sterzing', note: "Der dritte Pass des Ötztalers" },
            { slug: 'timmelsjoch-st-leonhard', note: "Der letzte Pass des Ötztalers" },
            { slug: 'grossglockner-fuscher-toerl-bruck', note: "Der Glocknerkönig" },
            { slug: 'stelvio-prato', note: "Der Hauptanstieg des Dreiländergiro" },
            { slug: 'kitzbueheler-horn', note: "Das Ziel des Kitzbüheler Radmarathons" },
            { slug: 'giau-selva-di-cadore', note: "Der härteste Anstieg der Maratona" }
          ]
        },
        {
          title: "Wie plant der ENDURE-Coach auf dein Event hin?",
          body: "Du trägst das Event mit Datum ein und wie wichtig es dir ist. Der KI-Coach plant dann aus deinen letzten Fahrten und deiner Trainingsbelastung auf dieses Datum hin und begründet jede Einheit in klaren Worten.",
          bullets: [
            "<strong>Mit Coach planen:</strong> ein Tipp, und der Coach entwirft die kommenden Wochen in deinem Kalender, passend zu den Tagen und Stunden, an denen du fahren kannst. Du änderst den Entwurf im Chat und übernimmst ihn.",
            "<strong>Jeden Morgen:</strong> ein kurzer Check-in, wie es dir geht. Sind die Beine müde oder war die Nacht schlecht, schlägt der Coach bei Bedarf eine Änderung für die heutige Einheit vor.",
            "<strong>Drinnen und draußen:</strong> ENDURE fährt das Workout im ERG-Modus auf deinem Smart Trainer. Für Ausfahrten erscheint die Einheit für heute und morgen auf deinem Garmin oder Wahoo.",
            "<strong>Ohne Test:</strong> FTP und VO2max werden aus deinen Fahrten geschätzt. So bleiben deine Wattvorgaben aktuell, während die Form steigt.",
            "<strong>Nach jeder Fahrt:</strong> der Coach wertet aus, was du gefahren bist, und die Belastungsprognose zeigt, wohin sich deine Form bis zum Event entwickelt."
          ],
          image: {
            src: "/assets/coach/de/card-week.webp",
            width: 800,
            height: 465,
            alt: "Wochenkarte im ENDURE-Kalender mit geplanter und absolvierter Belastung und dem Button Mit Coach planen"
          }
        },
        {
          title: "Und wenn etwas dazwischenkommt?",
          body: "Das passiert in jeder Vorbereitung: eine Erkältung, eine Woche auf Dienstreise, eine Schlechtwetterphase. Sag dem Coach im Chat, was los war, und er entwirft die kommenden Wochen neu, ausgehend von deinem jetzigen Stand. Ein starrer Plan ließe dich mit den verpassten Einheiten zurück."
        }
      ],
      ctaTitle: "Plane dein Training bis zu deinem Event",
      ctaBody: "Lade ENDURE für iOS, Android oder Windows, trag dein Event ein und lass den Coach die kommenden Wochen entwerfen. Die ersten 14 Tage sind gratis, ohne Zahlungsdaten.",
      backToGuides: "Alle Guides"
    }
  }
};

export function getGuide(lang: 'en' | 'de' = 'en', key: GuideKey): Guide {
  return (guides[lang] || guides.en)[key];
}

export function getGuidesIndex(lang: 'en' | 'de' = 'en') {
  return guidesIndex[lang] || guidesIndex.en;
}
