// Translation content for EN and DE
export const translations = {
  en: {
    // Nav
    nav: {
      features: "Features",
      virtualShifting: "Virtual Shifting",
      trial: "Free trial",
      guides: "Guides",
      faq: "FAQ",
      cta: "Try free for 14 days",
      // Label while a Trial Code campaign runs (config.homeCampaign).
      ctaCampaign: "Try free for {days} days",
      webApp: "Launch app",
      webAppAria: "Launch the ENDURE web app"
    },
    // Announcement bar above the nav, on every page
    topBar: {
      label: "NEW",
      text: "Try ENDURE Premium free for 14 days, no payment details needed.",
      link: "How it works →"
    },
    // Hero
    hero: {
      badge: "New: training planning · 14 days free",
      // Check marks under the store badges
      checks: ["14 days free", "No payment details", "Ends on its own"],
      tagline: "Precision over gimmicks",
      headline1: "Stop guessing.",
      headline2: "Train with a personalized plan.",
      subline: "ENDURE plans today's workout and, on request, your coming weeks, from your rides, your training load and a short morning check-in. FTP and VO2max come from your normal rides, no test needed.",
      // Rendered as an H2 under the subline: the headline carries the claim, this
      // line carries the terms riders actually search for.
      seoLine: "AI cycling coach and indoor cycling app for smart trainers on iOS, Android & Windows, also in the browser",
      appStoreBadgeAlt: "Download on the App Store",
      googlePlayBadgeAlt: "Get it on Google Play",
      microsoftStoreBadgeAlt: "Get it from Microsoft",
      // Text link to the web app under the store badges (hero, footer).
      webLink: "Or open it in your browser",
      // Aria-label for the carousel phones and their dots; {name} is an appScreens label.
      screenshotAction: "Show {name} screenshot"
    },
    // App screenshots, shared by the hero carousel (Hero.astro) and the
    // screenshot showcase (Features.astro). label = short name for aria-labels,
    // alt = descriptive alt text, caption = only on the screens the grid shows.
    appScreens: {
      ride: {
        label: "Ride screen",
        alt: "ENDURE ride screen with ERG target power, heart rate, cadence, interval progress and the workout chart",
        caption: "Ride Screen: precise ERG control with the whole workout in view"
      },
      vo2max: {
        label: "VO2max trend",
        alt: "ENDURE VO2max trend with age-group benchmark and the rides that moved it",
        caption: "VO2max estimated from your rides without a lab test, with age-group benchmark"
      },
      zones: {
        label: "Where your time goes",
        alt: "ENDURE weekly training time split into ride and run, day by day",
        caption: "Where your training time goes, week by week"
      },
      coaching: {
        label: "Today",
        alt: "ENDURE today screen with recovery, load balance and week goal, the morning check-in, the coach’s note and today’s confirmed session with its workout profile",
        caption: "Today’s planned session, with the coach’s note on why it fits"
      },
      activity: {
        label: "Activity detail",
        alt: "ENDURE activity detail of an indoor tempo ride with average power, intensity, TSS, distance and all ride stats",
        caption: "Every ride in detail: NP, IF, TSS, VI and efficiency factor"
      },
      today: {
        label: "Today view",
        alt: "ENDURE today view with recovery score, load balance and the workout prescribed for today"
      },
      kpis: {
        label: "KPI dashboard",
        alt: "ENDURE KPI dashboard with form, weekly TSS, VO2max, FTP, Z2 share, fitness, 20-minute power and week streak"
      },
      library: {
        label: "Workout library",
        alt: "ENDURE workout library with training categories and interval previews"
      },
      calendarMonth: {
        label: "Training calendar",
        alt: "ENDURE training calendar with a ride's route map and elevation profile"
      },
      calendarWeek: {
        label: "Weekly calendar",
        alt: "ENDURE calendar week planned with the coach: easy runs, a threshold session the coach built and the week's load check"
      }
    },
    // Ticker strip. The first item is shown in the accent color.
    ticker: [
      "AI coach",
      "Training planning",
      "14 days free",
      "Ready in under 30 s",
      "ERG mode",
      "Virtual Shifting",
      "SIM mode",
      "Crash-proof sessions",
      "Lactate LT1/LT2",
      "CORE heat zones",
      "Strava / intervals.icu sync",
      ".ZWO import",
      "Climbing Efficiency"
    ],
    // Social proof under the ticker. Rating and quote are real: App Store
    // Austria storefront (checked 2026-10-04) and the public review by
    // "sunocy" from 2026-05-28. Update the count when the storefront changes.
    proof: {
      eyebrow: "WHAT RIDERS SAY",
      ratingValue: "5.0",
      ratingLabel: "App Store, Austria",
      ratingCount: "10 ratings, all five stars",
      ratingChecked: "Checked 4 Oct 2026",
      quote: "Really clean design, fast performance and finally an indoor cycling app that focuses on actual training. Smart trainer connection works great and the analytics are genuinely useful.",
      quoteSource: "sunocy, App Store review, Austria, May 2026",
      trainersTitle: "Works with your trainer",
      trainersText: "Wahoo, Tacx, Elite, Zwift Hub, Saris, JetBlack and every other Bluetooth FTMS trainer, plus power meters, heart rate straps and the CORE sensor. Pairing takes a minute.",
      trainersLink: "Supported trainers"
    },
    // 14-day Premium trial. {monthly} / {annual} are filled from
    // config.pricing (src/utils/prices.ts).
    trial: {
      eyebrow: "ENDURE PREMIUM · FREE TRIAL",
      title: "Try it for 14 days.",
      titleHighlight: "No payment details.",
      intro: "Download the app and start riding. You don't need a credit card or PayPal for it. After two weeks you decide, in your own time, whether to keep going.",
      cardTitle: "days of full access",
      cardText: "Every Premium feature: ERG & SIM, lactate LT1/LT2, CORE heat zones, Climbing Efficiency, AI coaching.",
      cardFoot: "NO PAYMENT DETAILS REQUIRED",
      steps: [
        { day: "DAY 1", title: "Download and ride", text: "Create an account and pair your trainer. We won't ask for payment details." },
        { day: "DAY 1-14", title: "Everything is unlocked", text: "You use ENDURE Premium without limits and find out whether it suits your training." },
        { day: "DAY 14", title: "Your call", text: "If you like ENDURE, you subscribe. If not, the trial simply ends." }
      ],
      notsTitle: "What you don't need",
      nots: ["Credit card", "PayPal or bank details", "Cancelling"],
      cta: "Start for free →",
      // Price cards under the trial grid
      priceIntro: "If you keep going after the trial:",
      monthlyLabel: "MONTHLY",
      annualLabel: "ANNUAL",
      perMonth: "per month",
      perYear: "per year",
      annualPerMonth: "{annualPerMonth} per month",
      annualSave: "Save {percent}%",
      // Shown instead of the plain 14-day copy while `config.homeCampaign` is
      // set. {days} and {code} come from config.
      campaign: {
        title: "Try it for {days} days.",
        intro: "With the code {code} you try ENDURE Premium for {days} days in place of 14. You don't need a credit card or PayPal for it. Afterwards you decide, in your own time, whether to keep going.",
        instead: "in place of 14, with this code",
        codeLabel: "YOUR CODE",
        copy: "Copy code",
        copied: "Copied",
        how: "How to redeem the code",
        heroCheck: "{days} days free with code {code}",
        steps: [
          { day: "DAY 1", title: "Download and enter the code", text: "Create an account and tap “Have a code?” on the welcome screen. We won't ask for payment details." },
          { day: "DAY 1-{days}", title: "Everything is unlocked", text: "You use ENDURE Premium without limits and find out whether it suits your training." },
          { day: "DAY {days}", title: "Your call", text: "If you like ENDURE, you subscribe. If not, the trial simply ends." }
        ]
      }
    },
    // Climbing Efficiency
    climbingEfficiency: {
      badge: "New Feature",
      headline1: "How well do you actually climb?",
      headline2: "Climbing Efficiency puts a number on it.",
      description: "Climbing Efficiency scores how effectively you turn watts into vertical meters. ENDURE detects the climbs in your outdoor rides automatically and calculates a personal climbing score from them. It is one of the first apps worldwide to do this.",
      stat1: "Vertical speed measured",
      stat2: "Unique metric worldwide",
      bullets: [
        "<strong>Automatic climb detection:</strong> ENDURE identifies every climb in your outdoor rides.",
        "<strong>VAM-based scoring:</strong> The score is built on your vertical ascent speed in meters per hour."
      ],
      moreLink: "How Climbing Efficiency is calculated"
    },
    // Lactate (Industry First)
    lactate: {
      badge: "Industry first for cycling apps",
      headline1: "Lactate, logged from your bike.",
      headline2: "LT1 & LT2 estimated automatically.",
      description: "ENDURE is the first cycling app that lets you log lactate readings during a ride, or add them afterwards. From those values it estimates your LT1 and LT2 thresholds automatically, with a confidence tunnel around the fitted curve. Your lactate data sits right next to your power data, so you don't need spreadsheets or a separate tool.",
      stat1Title: "LT1 + LT2",
      stat1Sub: "Auto-estimated",
      stat2Title: "In-ride · Post-ride",
      stat2Sub: "Log when you want",
      bullets: [
        "<strong>In-ride logging:</strong> Capture lactate values mid-workout without leaving the ride screen.",
        "<strong>Post-ride entry:</strong> Or add them later from your activity history.",
        "<strong>Automatic LT1/LT2 estimation:</strong> A fitted curve with a confidence tunnel turns your readings into thresholds you can train with."
      ],
      moreLink: "How lactate logging and LT1/LT2 estimation work",
      videoCaption: "Logging a lactate reading for a workout.",
      resultLabel: "What you get:",
      resultCaption: "Lactate profile + LT1/LT2 with confidence tunnel."
    },
    // CORE body temperature (Industry First)
    coreTemp: {
      badge: "Industry first · Native CORE integration",
      headline1: "Heat is a metric.",
      headline2: "CORE body temperature & heat zones, live in your ride.",
      description: "ENDURE is the first indoor cycling app to natively integrate the CORE body temperature sensor, with a live heat-zone display right on the ride screen. Pair it over Bluetooth like any other sensor. Your core temperature is recorded next to power and heart rate, ready for heat-training analysis after the ride.",
      imageAlt: "ENDURE ride screen with live core body temperature of 37.4 °C and heat zone 3 next to power, heart rate and cadence",
      stat1Title: "Live core temp",
      stat1Sub: "On the ride screen",
      stat2Title: "Heat zones",
      stat2Sub: "Train heat like power",
      bullets: [
        "<strong>Native sensor pairing:</strong> Connect your CORE sensor over Bluetooth like a power meter, without running a second app.",
        "<strong>Live heat zones:</strong> See your current heat zone during the ride and pace your heat sessions accordingly.",
        "<strong>Logged with your ride:</strong> Core temperature is stored alongside power and heart rate for post-ride analysis."
      ],
      moreLink: "More on CORE heat zones and heat training"
    },
    // Homepage AI coach section, first section after the hero (2026-10-29,
    // four pinned steps since 2026-11-10). Training planning leads; daily
    // guidance is step 3, the ride and the coach's review step 4.
    coach: {
      eyebrow: "AI COACH · TRAINING PLANNING",
      headline: "You set the week. The coach plans every session.",
      intro: "ENDURE’s AI coach drafts your coming weeks against the targets you set, explains every session and picks today’s session each morning. The coach drafts, you decide: nothing lands in your calendar until you apply it.",
      // Order matters: Week planner, Plan with coach, Every session explained, Ride.
      // Each step shows a phone screenshot (public/assets/coach/<lang>/).
      steps: [
        {
          title: "Week planner",
          body: "Set the type and the TSS target of each coming week. The load forecast rates every week before you ride it: On track, Borderline, Too little or Too much.",
          imageAlt: "The ENDURE calendar for November 2026: a logged swim, today’s VO2max session rated Push, an easy run and an easy ride for the weekend and the load check for the next week"
        },
        {
          title: "Plan with coach",
          body: "Tap Plan with coach and the coach drafts the coming weeks against your targets, aimed at your goal event if you have one. Change it in the chat: can’t ride tomorrow, and the coach moves the session. Nothing lands in your calendar until you accept.",
          imageAlt: "A chat with the ENDURE coach: the rider can’t train tomorrow, the coach moves the 30/30 session to Monday and shows the calendar change with Accept and Keep plan"
        },
        {
          title: "Every session explained",
          body: "Every morning the coach reads your check-in and your recent rides, picks today’s session and tells you why. Two alternatives are one tap away: a lighter one if your legs feel heavy, a harder one if you feel fresh.",
          imageAlt: "The ENDURE today screen: recovery, load balance and week goal, the morning check-in, the coach’s note on today’s plan and the confirmed VO2max session with its workout profile and the Start button"
        },
        {
          title: "Ride it in the app",
          body: "One tap starts the workout and your smart trainer follows in ERG mode. The ride screen shows power against target, heart rate, cadence, the current interval and the whole workout. ",
          imageAlt: "The ENDURE ride screen during a workout: current power against the target, heart rate, cadence, NP, IF and TSS, the current interval with its time left and the workout chart"
        },
        {
          title: "Review your ride",
          body: "See your route, weather along the way and your ride data together. The AI coach reviews your pacing and execution and explains what the session trained.",
          imageAlt: "The coach’s review of a VO2max interval ride: tags for workout type, execution and pacing, a summary of the efforts, the key strength and the area for improvement"
        },
        {
          title: "See your training pay off",
          body: "Follow your FTP and VO2max estimates over time, based on your recorded rides. See how your fitness changes without a separate test.",
          imageAlt: "VO2max estimate and trend, age-group comparison and rides that influenced it"
        }
      ],
      // Cards that pop out of the phone in steps 3 and 4, quoting the app.
      cards: {
        today: { label: "COACH · PLAN FROM 6:17 PM", text: "You landed fresh today. Keep the planned hard ride, then leave the weekend easy.", tag: "Hard" },
        review: { label: "AI COACHING INSIGHTS", text: "You held the 30-second hard efforts at roughly 333 to 370 W, with no average power drop within reps.", tags: ["VO2max Intervals", "Execution 8/10", "Strong pacing"] }
      },
      // Accessible name of the phone screenshots, which open full size; {name} is the step title.
      enlarge: "Enlarge the {name} screenshot",
      link: "How training planning works",
      coachLink: "How the AI coach works",
      webLink: "Also in your browser"
    },
    // Full-bleed ride film between Proof and Trial (VideoBand.astro, 2026-11-10)
    videoBand: {
      headline: "Every ride, reviewed.",
      body: "After each workout the coach looks at your pacing, your execution and what the ride trained.",
      pause: "Pause the video",
      play: "Play the video"
    },
    // Homepage section with the same calendar on phone, tablet, Windows and web
    platforms: {
      eyebrow: "PHONE · TABLET · WINDOWS · BROWSER",
      headline: "One plan on every screen.",
      description: "Your calendar, coach and analysis are on your phone, your tablet, the Windows app and the browser, with the same data on each. Plan at your desk and ride with the app on the trainer.",
      labels: { phone: "Phone", tablet: "Tablet", windows: "Windows", web: "Browser" },
      alts: {
        phone: "The ENDURE calendar on a phone with completed rides and the planned week",
        tablet: "The same ENDURE calendar on a tablet",
        windows: "The same ENDURE calendar in the Windows app",
        web: "The same ENDURE calendar in the web app"
      },
      // {name} is one of the labels above
      zoom: "Show the {name} screenshot",
      webLink: "Open ENDURE in your browser"
    },
    // Zwift Click
    zwiftClick: {
      badge: "New · Virtual Shifting",
      headline1: "Control from the bars.",
      headline2: "Hands stay where they are.",
      description: "Virtual Shifting puts your effort on the handlebar: with a Zwift Click you change your ERG target in structured workouts and trainer resistance in SIM mode, without reaching for the phone mid-interval. It pairs over Bluetooth like any other sensor. Verified with Click v1.",
      bullets: [
        "<strong>ERG target from the bars:</strong> Nudge your target watts up or down without touching the phone.",
        "<strong>Resistance in SIM mode:</strong> Click resistance up and down while you ride, no stopping.",
        "<strong>Not a simulated cassette:</strong> The buttons act on resistance directly. It feels the same as shifting, but no gear ratios are modelled.",
        "<strong>Click v1 verified:</strong> That is the hardware we have tested. A v2 pairs since December 2026, but we have not confirmed it on our own hardware, so we do not promise it."
      ],
      moreLink: "Virtual Shifting without Zwift, in detail",
      imageAlt: "Zwift handlebar remotes next to a phone running an ENDURE ERG workout"
    },
    // Features
    features: {
      sectionTitle: "Built for",
      sectionTitleHighlight: "the work.",
      sectionSubtitle: "The essentials for structured training, done properly.",

      analytics: {
        title: "Progress Analytics",
        feature1: "<strong>FTP & VO2max Trends:</strong> Track your fitness evolution over weeks and months.",
        feature2: "<strong>Indoor + Outdoor:</strong> Syncs your Strava or intervals.icu rides for a complete picture.",
        feature3: "<strong>Power Profile:</strong> Visualize your strengths across durations."
      },
      
      performance: {
        title: "Fast & Rock-Solid",
        feature1: "<strong>Ready in Seconds:</strong> From app start to riding in under 30 seconds.",
        feature2: "<strong>Crash-Proof Sessions:</strong> Auto-resume, reconnect & buffer. Never lose a ride.",
        feature3: "<strong>Lightweight:</strong> Runs smooth, no gaming PC required."
      },
      
      training: {
        title: "Structured Training",
        feature1: "<strong>Targeted Workouts:</strong> Only physiologically meaningful sessions: VO2max, threshold, sweet spot.",
        feature2: "<strong>Import & Export:</strong> .ZWO, .MRC and .ERG files in and out. One tap sends a workout to Zwift.",
        feature3: "<strong>Quick Free Ride:</strong> Optional ERG mode to ride by watts instantly."
      },
      
      connectivity: {
        title: "Connectivity & Sync",
        feature1: "<strong>Bluetooth Smart:</strong> Connects to Smart Trainers, Power Meters & HR Monitors.",
        feature2: "<strong>CORE Body Temperature:</strong> Native CORE sensor support with live heat zones, an industry first.",
        feature3: "<strong>Strava & intervals.icu Integration:</strong> Auto-Upload & History Sync to either platform.",
        feature4: "<strong>Virtual Shifting:</strong> With a Zwift Click (v1 verified) you change your ERG target and trainer resistance straight from the handlebar."
      },
      
      analyticsLink: "FTP & VO2max tracking in detail",
      trainersLink: "Which smart trainers work with ENDURE"
    },
    // Comparison / capability table
    comparison: {
      title: "ENDURE",
      titleHighlight: "at a glance",
      subtitle: "Everything the app does, in one place.",
      featureLabel: "Capability",
      valueLabel: "What you get",
      rows: [
        { feature: "Price", value: "Try free for 14 days, no payment details. Then ENDURE Premium for {monthly} / month or {annual} / year", highlight: true },
        { feature: "Platforms", value: "iOS, Android & Windows, plus a web app for coach, planning and analysis" },
        { feature: "Trainer control", value: "Bluetooth smart trainers, power meters & HR monitors (ERG mode)" },
        { feature: "AI coach", value: "Plans each day from your rides and a morning check-in: one workout, two alternatives, the reason. On request it plans the coming weeks in your calendar. Change it in chat" },
        { feature: "Virtual Shifting", value: "Zwift Click (v1 verified): ERG target & trainer resistance from the bars, no simulated cassette" },
        { feature: "Workout import & export", value: ".ZWO, .MRC and .ERG files in and out. One-tap send to Zwift via intervals.icu. Rides export as .FIT" },
        { feature: "Analytics", value: "FTP & VO2max trends, power profile, time-in-zones" },
        { feature: "Lactate LT1 / LT2", value: "In-ride & post-ride logging with auto-estimated thresholds" },
        { feature: "CORE body temperature", value: "Native CORE sensor integration with live heat zones, an industry first" },
        { feature: "Climbing Efficiency", value: "Automatic VAM-based climb scoring" },
        { feature: "Strava / intervals.icu", value: "Auto-upload & ride-history sync to either platform" },
        { feature: "Startup", value: "From app start to riding in under 30 seconds" }
      ]
    },
    // FAQ
    faq: {
      title: "Frequently Asked",
      titleHighlight: "Questions",
      subtitle: "Everything you need to know before your first ride.",
      items: [
        {
          q: "Can I try ENDURE for free?",
          a: "Yes. For 14 days you can use all of ENDURE Premium, and you don't need a credit card or any other payment details for it. The trial ends on its own, so there is nothing to cancel.",
          highlight: true
        },
        {
          q: "How much does ENDURE Premium cost?",
          a: "After the trial, ENDURE Premium costs {monthly} a month or {annual} a year. On the annual plan that works out to {annualPerMonth} a month. These are US prices; in other countries the store may charge a different amount."
        },
        {
          q: "Does ENDURE have an AI coach?",
          a: "Yes. Every morning the coach reads your recent rides, your training load and a short check-in, then puts one workout for today on the Today screen with an easier and a harder alternative and the reason. Tell it in the chat how your legs feel or how much time you have and it proposes something else. On request it also plans the coming weeks in your calendar, and nothing changes there until you apply it. After every ride it reviews what happened."
        },
        {
          q: "Which smart trainers and sensors work with ENDURE?",
          a: "ENDURE connects over Bluetooth to smart trainers, power meters and heart-rate monitors. If your trainer supports standard Bluetooth resistance control, ENDURE can steer it automatically in ERG mode."
        },
        {
          q: "Does ENDURE work with any turbo trainer?",
          a: "For automatic resistance control, ENDURE needs a smart trainer that supports the Bluetooth standard FTMS. That covers the large majority of current models across all the well-known brands. A classic turbo trainer without electronic control cannot be steered, but you can still record the ride and all your analytics if you pair a power meter or heart-rate sensor."
        },
        {
          q: "Does ENDURE support Virtual Shifting?",
          a: "Yes, with a Zwift Click, but it is worth knowing what it does. The buttons change your ERG target inside a structured workout and trainer resistance in SIM mode; ENDURE does not simulate a cassette the way Zwift does with its Cog, so the screen shows the new target after every press, not a gear number. The feel is the same, the mechanism is resistance. Verified with Click v1."
        },
        {
          q: "Does my Zwift Click work with ENDURE?",
          a: "A Click v1 does. That is the generation we have verified, on iOS and Android. It pairs over Bluetooth and changes your ERG target in workouts or trainer resistance in SIM mode. A v2 pairs since December 2026, with shifting on the right-hand unit, but we have not confirmed it on our own hardware yet, so we cannot promise it."
        },
        {
          q: "Which platforms is ENDURE available on?",
          a: "ENDURE is available on iOS, Android and Windows (Microsoft Store), and as a web app at app.endure-cycling.com. You subscribe to ENDURE Premium on iOS or Android, and it works on Windows and in the browser with the same account."
        },
        {
          q: "Can I use ENDURE in the browser?",
          a: "Yes, at app.endure-cycling.com. Sign in with your ENDURE account and you get the coach, training planning in the calendar, your analysis and the workout library and builder. Rides are recorded in the apps for iOS, Android and Windows, because they connect to your trainer over Bluetooth. Your account and subscription work in both. On a phone, use the app."
        },
        {
          q: "How does ENDURE estimate FTP and VO2max?",
          a: "ENDURE analyses your recorded power and heart-rate data across rides to model your FTP and VO2max trends over time. You see your fitness evolve week by week instead of relying on a single all-out test."
        },
        {
          q: "What is the lactate (LT1 / LT2) feature?",
          a: "ENDURE is the first cycling app that lets you log lactate readings during or after a ride. From those values it fits a curve and automatically estimates your LT1 and LT2 thresholds, with a confidence tunnel around the result."
        },
        {
          q: "Does ENDURE support the CORE body temperature sensor?",
          a: "Yes. ENDURE is the first indoor cycling app with native CORE body temperature sensor integration. Pair it over Bluetooth and you get live core temperature and heat zones on the ride screen, recorded alongside power and heart rate."
        },
        {
          q: "What are heat zones and why do they matter?",
          a: "Heat zones translate your core body temperature into training ranges, just like power or heart-rate zones. Spending controlled time in the right zone triggers heat adaptations such as higher plasma volume and better cooling, which pay off in hot races and support aerobic performance."
        },
        {
          q: "Is ENDURE a good alternative to Zwift?",
          a: "It depends on what you want. Zwift is built around virtual worlds and racing; ENDURE focuses on precise structured training and analysis: FTP and VO2max trends, lactate thresholds, CORE heat zones. Many riders use ENDURE for training and analysis alongside or instead of Zwift."
        },
        {
          q: "How does ENDURE compare to TrainerRoad?",
          a: "TrainerRoad centres on algorithm-generated training plans behind a subscription. ENDURE offers a curated workout library plus deeper physiological analysis: lactate LT1/LT2, CORE body temperature with heat zones and climbing efficiency."
        },
        {
          q: "Does ENDURE sync with Strava or intervals.icu?",
          a: "Yes. ENDURE auto-uploads your rides to Strava and intervals.icu, and can sync your ride history from either on first launch, combining indoor and outdoor activities into one complete performance picture."
        },
        {
          q: "Can I ride ENDURE workouts in Zwift or another app?",
          a: "Yes. Every workout in ENDURE, from the library, built by the coach or typed in by you, exports as a .ZWO, .ERG or .MRC file for Zwift, TrainerRoad, Wahoo SYSTM, Rouvy and others. For Zwift there is a shortcut: one tap on the workout preview and it waits in Zwift the same day under Custom Workouts, carried over through intervals.icu. The ride comes back to ENDURE through Strava or intervals.icu. Rides also export as .FIT files."
        },
        {
          q: "Where do I report problems or send feedback?",
          a: "Email us at info@endure-cycling.com, message us on Instagram (@endure_cycling_com), or use the feedback form on this site. Reports go straight to the team and feed into the next update."
        }
      ]
    },
    // About
    about: {
      seoTitle: "About ENDURE | Precision Cycling Training App",
      seoDescription: "The story behind ENDURE, the precision cycling training app: who builds it, and how its FTP, VO2max, lactate, CORE heat and climbing metrics actually work.",
      headline: "About ENDURE",
      intro: "ENDURE is an indoor cycling training app built around one idea: precision over gimmicks. No games, no filler, just the training and analysis that actually make you faster.",
      sections: [
        {
          title: "Who's behind ENDURE",
          body: "ENDURE was founded by Christoph Martin, a cyclist and software engineer, and is developed in Austria. It started from a simple frustration: indoor cycling apps were full of gimmicks and games, but thin on the honest analysis that helps you improve. ENDURE is the app we wanted to train with ourselves."
        },
        {
          title: "Precision over gimmicks",
          body: "Every feature earns its place. The workout library carries only physiologically meaningful sessions (VO2max, threshold, sweet spot) with no filler. Sessions start in seconds, survive dropouts with auto-resume, and run smoothly without a gaming PC. We would rather do a few things exceptionally well than bury you in noise."
        },
        {
          title: "How our metrics work",
          body: "FTP and VO2max are modelled from your recorded power and heart-rate data across rides, so trends reflect real progress over time. LT1 and LT2 are estimated from lactate readings you log in-ride or afterwards, fitted to a curve with a confidence tunnel. Core body temperature comes straight from a natively paired CORE sensor, shown live with heat zones so heat training becomes as measurable as power. Climbing Efficiency scores how effectively you turn watts into vertical metres using your ascent speed (VAM)."
        },
        {
          title: "Where ENDURE is heading",
          body: "Toward the coach. The metrics are the foundation; the AI coach is what we build on them. Today it plans each day from your rides and a morning check-in, explains the pick, offers alternatives, builds workouts and reviews every ride. On request it plans the coming weeks in the calendar, aimed at your goal event, and you apply each draft yourself. The coming releases keep going in that direction: training guidance that uses everything the app knows about you. Virtual worlds and racing are not on the list and will not be. The roadmap in the app shows what is next."
        },
        {
          title: "Built with the community",
          body: "ENDURE ships frequent updates, and feature requests feed straight into the cycle. The direction of the app is shaped by the cyclists who ride with it. Come along for the ride."
        }
      ],
      backHome: "Back to Homepage"
    },
    press: {
      seoTitle: "Press Kit | ENDURE Cycling",
      seoDescription: "Press resources for ENDURE, the Austrian cycling training app with an AI coach: fact sheet, story angles, founder bio, logos and screenshots.",
      headline: "Press Kit",
      intro: "ENDURE is a cycling training app from Austria with an AI coach. The coach plans the training, and the app takes the smart trainer through each session and analyses every ride, indoors and out. FTP and VO2max are estimated from the rides people already do. ENDURE is available for iOS, Android and Windows, and as a web app in the browser.",
      factsTitle: "Fact sheet",
      facts: [
        { label: "Product", value: "ENDURE, cycling training app with an AI coach and smart trainer control" },
        { label: "Origin", value: "Austria" },
        { label: "Competes with", value: "TrainerRoad, TrainingPeaks, JOIN" },
        { label: "Platforms", value: "iOS, Android & Windows, web app in the browser" },
        { label: "Connects to", value: "Strava, Garmin, Wahoo, intervals.icu" },
        { label: "Pricing", value: "ENDURE Premium, {monthly} a month or {annual} a year. 14-day trial without payment details" },
        { label: "Founder", value: "Christoph Martin" },
        { label: "Website", value: "www.endure-cycling.com" },
        { label: "Contact", value: "info@endure-cycling.com" }
      ],
      anglesTitle: "Story angles",
      anglesIntro: "Three topics, each of which works as a standalone story:",
      angles: [
        {
          title: "An AI coach that plans the training",
          body: "The rider sets the type of week and a load target, and the coach drafts the coming weeks around them, built toward a target event if there is one. Each session comes with the reason it was chosen. Changes go through chat: a rider who cannot train tomorrow says so, and the coach proposes how to move the sessions. Nothing changes in the calendar until the rider accepts it. Runs, swims and strength sessions sit in the same calendar."
        },
        {
          title: "FTP and VO2max from every ride",
          body: "On many platforms riders still repeat ramp or 20-minute tests to keep their FTP current. ENDURE estimates FTP and VO2max continuously from normal rides, indoors and outdoors. Fitness changes with every ride, and the numbers follow without a test."
        },
        {
          title: "The technology between app and trainer",
          body: "What actually happens between a workout app and a smart trainer? ENDURE runs its own trainer control: ERG and SIM mode over Bluetooth, older Tacx Neo models that lack the newer standard, and the Zwift Click, Play and Ride controllers without a Zwift subscription. A story for readers who want to know why 250 watts on the trainer are not always 250 watts at the pedals."
        }
      ],
      founderTitle: "About the founder",
      founderPhotoAlt: "Christoph Martin, founder of ENDURE (1080 × 1080)",
      founderPhotoCredit: "Photo:",
      founderBody: "Christoph Martin is a software engineer and endurance athlete based in Austria. ENDURE is developed there, from the Bluetooth trainer control to the performance analytics. The app started from a simple frustration: indoor cycling apps were full of gimmicks, but thin on the honest analysis that actually makes riders faster.",
      assetsTitle: "Logos, key visuals & screenshots",
      logosTitle: "Logos",
      logos: [
        { label: "ENDURE lockup (black, transparent)", href: "/assets/ENDURE_lockup_exact_icon_4k.png", preview: "/assets/press/logos/ENDURE_lockup_exact_icon_4k.webp", dark: false },
        { label: "ENDURE lockup (white, transparent)", href: "/assets/ENDURE_lockup_exact_icon_4k_white_transparent.png", preview: "/assets/press/logos/ENDURE_lockup_exact_icon_4k_white_transparent.webp", dark: true },
        { label: "App icon (black, transparent)", href: "/assets/ENDURE_E_icon_black_transparent_4k.png", preview: "/assets/press/logos/ENDURE_E_icon_black_transparent_4k.webp", dark: false },
        { label: "App icon (white, transparent)", href: "/assets/ENDURE_E_icon_white_transparent_4k.png", preview: "/assets/press/logos/ENDURE_E_icon_white_transparent_4k.webp", dark: true },
        { label: "App icon (store)", href: "/assets/press/endure-app-icon.png", preview: "/assets/press/endure-app-icon.webp", dark: false }
      ],
      keyVisualsTitle: "Key visuals",
      keyVisualsIntro: "Landscape artwork for articles, social posts and store features. Preview below, full-resolution PNG on download.",
      keyVisuals: [
        { file: "key-visual-hero-en", caption: "Hero visual (English, 1920 × 1080): \"Your cycling coach.\"" },
        { file: "key-visual-hero-de", caption: "Hero visual (German, 1920 × 1080): \"Dein Coach fürs Radtraining.\"" },
        { file: "key-visual-rider-road", caption: "Rider on an open road, no text (2560 × 1440)" }
      ],
      screenshotsTitle: "Screenshots",
      screenshotsIntro: "Store screenshots in full resolution (1320 × 2868). Click to open, download link below each image.",
      downloadPng: "Download PNG",
      screenshots: [
        { file: "screens/en/01-platform", caption: "Lead frame with the claim \"Your cycling & endurance platform.\"" },
        { file: "screens/en/02-coach", caption: "AI coach: a session moved in chat, shown as a calendar change to accept or decline" },
        { file: "screens/en/03-today", caption: "Today: recovery, load balance and week goal, the morning check-in and the planned session" },
        { file: "screens/en/04-ftp", caption: "FTP: estimated continuously from normal rides, without a ramp test" },
        { file: "screens/en/05-ride-review", caption: "Ride review: the coach rates execution and pacing of every ride" },
        { file: "screens/en/06-smart-trainer", caption: "Ride screen: ERG control for smart trainers from Wahoo, Tacx, Elite and others" },
        { file: "screens/en/07-calendar", caption: "Calendar: planned sessions next to completed rides, runs and swims" },
        { file: "screens/en/08-integrations", caption: "Integrations: Strava, Garmin and intervals.icu" }
      ],
      rawTitle: "App screenshots without frame",
      rawIntro: "The app screens on their own, without device frame or headline (1080 × 2400), for your own layouts.",
      rawScreenshots: [
        { file: "raw/en/01-today", caption: "Today: recovery, load balance and week goal, check-in, the coach's note and the planned session" },
        { file: "raw/en/02-calendar", caption: "Calendar with completed and planned sessions" },
        { file: "raw/en/03-ride", caption: "Ride screen during a workout in ERG mode" },
        { file: "raw/en/04-ride-review", caption: "The coach's review of a ride" },
        { file: "raw/en/05-ftp", caption: "FTP trend with the rides that moved the value" },
        { file: "raw/en/06-library", caption: "Workout library" }
      ],
      tabletTitle: "Tablet",
      tabletIntro: "The app on a tablet in landscape (2560 × 1600), without frame.",
      tabletScreenshots: [
        { file: "tablet/en/01-today", caption: "Today with the coach's note and the planned session", w: 2560, h: 1600 },
        { file: "tablet/en/02-calendar", caption: "Month calendar with completed and planned sessions", w: 2560, h: 1600 },
        { file: "tablet/en/03-planner", caption: "Week planner: the coach's draft next to the calendar", w: 2560, h: 1600 },
        { file: "tablet/en/04-session", caption: "A planned session with its rating and workout profile", w: 2560, h: 1600 },
        { file: "tablet/en/05-analysis", caption: "Deep analysis with the FTP trend", w: 2560, h: 1600 }
      ],
      desktopTitle: "Desktop",
      desktopIntro: "ENDURE on Windows and as a web app in the browser.",
      desktopScreenshots: [
        { file: "desktop/en/01-windows-calendar", caption: "Windows app: calendar (1892 × 986)", w: 1892, h: 986 },
        { file: "desktop/en/02-web-calendar", caption: "Web app in the browser: calendar (1920 × 1120)", w: 1920, h: 1120 }
      ],
      assetsNote: "High-resolution originals and additional material are available on request.",
      contactTitle: "Press contact",
      contactBody: "Email us at info@endure-cycling.com. Journalists and reviewers get a full review account with every feature unlocked, usually the same day.",
      backHome: "Back to Homepage"
    },
    // Footer
    footer: {
      tagline: "Driven by data. Built to endure.",
      ctaTitle1: "Driven by data.",
      ctaTitle2: "Built to endure.",
      ctaText: "Try ENDURE Premium free for 14 days. You don't enter any payment details and there is nothing to cancel.",

      linksTitle: "Links",
      vsOverview: "App comparison",
      vsZwift: "Zwift alternative",
      vsTrainerroad: "TrainerRoad alternative",
      vsRouvy: "Rouvy alternative",
      vsMywhoosh: "MyWhoosh alternative",
      vsWahooSystm: "Wahoo SYSTM alternative",
      vsTrainingpeaksVirtual: "TrainingPeaks Virtual alternative",
      vsJoin: "JOIN alternative",
      vsEnduco: "enduco alternative",
      vsTrainingpeaks: "TrainingPeaks alternative",
      vsAiEndurance: "AI Endurance alternative",
      guides: "Training Guides",
      supportedTrainers: "Supported trainers",
      featureAiCoach: "AI coach & daily recommendation",
      featureTrainingPlanning: "Training planning",
      featureZwiftClick: "Virtual Shifting & Zwift Click",
      featureLactate: "Lactate LT1 & LT2",
      featureCoreTemp: "CORE heat zones",
      featureFtp: "FTP & VO2max tracking",
      featureClimbing: "Climbing Efficiency",
      featuresTitle: "Features",
      eventsCalendar: "Cycling & Triathlon Race Calendar 2026",
      instagram: "Instagram",
      about: "About",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      imprint: "Imprint / Legal Notice",
      feedback: "Feedback",
      contact: "Contact",
      
      copyright: "ENDURE. All rights reserved.",
      made: "Built in Austria for cyclists who love data."
    },
    // SEO
    seo: {
      title: "ENDURE | Indoor Cycling App with AI Coach & Training Plan",
      description: "Indoor cycling app with an AI coach: a daily workout from your rides, a plan for the coming weeks, changeable in chat. Smart trainer ERG control, FTP and VO2max without a test."
    },
    // Cookie Banner
    cookieBanner: {
      title: "We use cookies",
      description: "We use cookies, Google Analytics, and Google AdSense to analyze traffic, serve ads, and understand how the website is used. You can choose to accept or decline these cookies.",
      accept: "Accept",
      decline: "Decline",
      privacyLink: "Read our Privacy Policy"
    },
    // Feedback
    feedback: {
      seoTitle: "Feedback - ENDURE",
      seoDescription: "Share your feedback about the ENDURE indoor cycling app. Report bugs, suggest features, or tell us what you think.",
      headline: "Send Feedback",
      intro: "Found a bug? Got an idea? Want to share your experience? Your feedback shapes ENDURE.",
      emailLabel: "Email address",
      emailPlaceholder: "your.email@gmail.com",
      typeLabel: "What kind of feedback?",
      typeBug: "Bug Report",
      typeFeature: "Feature Request",
      typeGeneral: "General Feedback",
      messageLabel: "Your message",
      messagePlaceholder: "Describe what happened, what you expected, or what you'd like to see...",
      deviceLabel: "Device information (optional)",
      devicePlaceholder: "e.g. Samsung Galaxy S24, Android 15",
      submit: "Send Feedback",
      submitting: "Sending...",
      successTitle: "Thank you!",
      successMessage: "Your feedback has been received. If you left your email, I may follow up with questions or to let you know when your suggestion is implemented.",
      errorMessage: "Something went wrong. Please try again or send an email directly to",
      backHome: "Back to Homepage"
    }
  },
  de: {
    // Nav
    nav: {
      features: "Features",
      virtualShifting: "Virtual Shifting",
      trial: "Gratis testen",
      guides: "Guides",
      faq: "FAQ",
      cta: "14 Tage gratis testen",
      ctaCampaign: "{days} Tage gratis testen",
      webApp: "App starten",
      webAppAria: "ENDURE-Web-App starten"
    },
    // Hinweisleiste über der Nav, auf jeder Seite
    topBar: {
      label: "NEU",
      text: "Teste ENDURE Premium 14 Tage gratis, ohne Zahlungsdaten.",
      link: "So funktioniert's →"
    },
    // Hero
    hero: {
      badge: "Neu: Trainingsplanung · 14 Tage gratis",
      // Häkchen unter den Store-Badges
      checks: ["14 Tage gratis", "Keine Zahlungsdaten", "Endet von selbst"],
      tagline: "Präzision statt Spielerei",
      headline1: "Jede Fahrt bringt dich weiter",
      headline2: "Trainiere nach deinem persönlichen Plan",
      subline: "ENDURE plant das heutige Workout und auf Wunsch deine kommenden Wochen, aus deinen Fahrten, deiner Trainingsbelastung und einem kurzen Morgen-Check-in. FTP und VO2max kommen aus deinen normalen Fahrten, ganz ohne Test.",
      // Als H2 unter der Subline gerendert: die Headline trägt den Claim, diese
      // Zeile trägt die Begriffe, mit denen tatsächlich gesucht wird.
      seoLine: "KI-Radcoach und Rollentrainer-App für iOS, Android & Windows, auch im Browser",
      appStoreBadgeAlt: "Laden im App Store",
      googlePlayBadgeAlt: "Jetzt bei Google Play",
      microsoftStoreBadgeAlt: "Im Microsoft Store herunterladen",
      // Textlink zur Web-App unter den Store-Badges (Hero, Footer).
      webLink: "Oder direkt im Browser öffnen",
      // Aria-Label der Karussell-Phones und ihrer Dots; {name} ist ein appScreens-Label.
      screenshotAction: "Screenshot {name} anzeigen"
    },
    // App-Screenshots, gemeinsam genutzt von Hero-Karussell (Hero.astro) und
    // Screenshot-Showcase (Features.astro). label = Kurzname für Aria-Labels,
    // alt = beschreibender Alt-Text, caption = nur bei den Screens im Grid.
    appScreens: {
      ride: {
        label: "Ride Screen",
        alt: "ENDURE Ride Screen mit ERG-Zielleistung, Herzfrequenz, Trittfrequenz, Intervallfortschritt und Workout-Diagramm",
        caption: "Ride Screen: präzise ERG-Steuerung mit dem ganzen Workout im Blick"
      },
      vo2max: {
        label: "VO2max-Trend",
        alt: "ENDURE VO2max-Trend mit Altersklassen-Vergleich und den Rides, die ihn bewegt haben",
        caption: "VO2max aus deinen Rides geschätzt, ohne Labortest und mit Altersklassen-Vergleich"
      },
      zones: {
        label: "Wohin geht meine Zeit",
        alt: "ENDURE Trainingszeit der Woche, aufgeteilt nach Rad und Laufen, Tag für Tag",
        caption: "Wohin deine Trainingszeit geht, Woche für Woche"
      },
      coaching: {
        label: "Heute",
        alt: "Der Heute-Screen von ENDURE mit Erholung, Belastung und Wochenziel, dem Morgen-Check-in, der Notiz des Coaches und der bestätigten Einheit mit Workout-Profil",
        caption: "Die geplante Einheit für heute, mit der Notiz des Coaches, warum sie passt"
      },
      activity: {
        label: "Aktivitätsdetail",
        alt: "ENDURE Aktivitätsdetail einer Indoor-Tempofahrt mit Durchschnittsleistung, Intensität, TSS, Distanz und allen Fahrtwerten",
        caption: "Jede Einheit im Detail: NP, IF, TSS, VI und Efficiency Factor"
      },
      today: {
        label: "Tagesansicht",
        alt: "ENDURE Tagesansicht mit Recovery-Score, Load Balance und dem Workout für heute"
      },
      kpis: {
        label: "KPI-Dashboard",
        alt: "ENDURE KPI-Dashboard mit Form, Wochen-TSS, VO2max, FTP, Z2-Anteil, Fitness, 20-min-Leistung und Wochenserie"
      },
      library: {
        label: "Workout-Bibliothek",
        alt: "ENDURE Workout-Bibliothek mit Trainingskategorien und Intervall-Vorschau"
      },
      calendarMonth: {
        label: "Trainingskalender",
        alt: "ENDURE Trainingskalender mit Streckenkarte und Höhenprofil einer Ausfahrt"
      },
      calendarWeek: {
        label: "Wochenkalender",
        alt: "ENDURE Kalenderwoche, mit dem Coach geplant: lockere Läufe, eine Schwellen-Einheit, die der Coach gebaut hat, und die Belastungsprüfung der Woche"
      }
    },
    // Ticker strip. Der erste Eintrag erscheint in der Akzentfarbe.
    ticker: [
      "KI-Coach",
      "Trainingsplanung",
      "14 Tage gratis",
      "Fahrbereit in unter 30 s",
      "ERG-Modus",
      "Virtual Shifting",
      "SIM-Modus",
      "Crash-sichere Sessions",
      "Laktat LT1/LT2",
      "CORE Heat Zones",
      "Strava- / intervals.icu-Sync",
      ".ZWO-Import",
      "Climbing Efficiency"
    ],
    // Social Proof unter dem Ticker. Bewertung und Zitat sind echt: App Store
    // Österreich (geprüft 2026-10-04) und die öffentliche Rezension von
    // "sunocy" vom 2026-05-28 (hier übersetzt). Zahl bei Änderung nachziehen.
    proof: {
      eyebrow: "WAS FAHRER SAGEN",
      ratingValue: "5,0",
      ratingLabel: "App Store, Österreich",
      ratingCount: "10 Bewertungen, alle fünf Sterne",
      ratingChecked: "Stand 4. Okt. 2026",
      quote: "Richtig sauberes Design, schnell, und endlich eine Indoor-Cycling-App, die sich ums Training kümmert. Die Smart-Trainer-Verbindung funktioniert tadellos und die Auswertungen bringen wirklich etwas.",
      quoteSource: "sunocy, App-Store-Rezension, Österreich, Mai 2026 (aus dem Englischen)",
      trainersTitle: "Läuft mit deinem Trainer",
      trainersText: "Wahoo, Tacx, Elite, Zwift Hub, Saris, JetBlack und jeder andere Bluetooth-FTMS-Trainer, dazu Powermeter, Brustgurte und der CORE-Sensor. Koppeln dauert eine Minute.",
      trainersLink: "Unterstützte Trainer"
    },
    // 14-Tage-Premium-Test. {monthly} / {annual} kommen aus
    // config.pricing (src/utils/prices.ts).
    trial: {
      eyebrow: "ENDURE PREMIUM · GRATIS-TEST",
      title: "14 Tage testen.",
      titleHighlight: "Ohne Zahlungsdaten.",
      intro: "Lade die App und fahr los. Kreditkarte oder PayPal brauchst du dafür nicht. Nach zwei Wochen entscheidest du in Ruhe, ob du weitermachst.",
      cardTitle: "Tage voller Zugriff",
      cardText: "Jedes Premium-Feature: ERG & SIM, Laktat LT1/LT2, CORE Heat Zones, Climbing Efficiency, AI Coaching.",
      cardFoot: "KEINE ZAHLUNGSDATEN ERFORDERLICH",
      steps: [
        { day: "TAG 1", title: "App laden und losfahren", text: "Leg einen Account an und verbinde deinen Trainer. Nach Zahlungsdaten fragen wir nicht." },
        { day: "TAG 1-14", title: "Alles ist freigeschaltet", text: "Du nutzt ENDURE Premium ohne Einschränkungen und siehst, ob es zu deinem Training passt." },
        { day: "TAG 14", title: "Du entscheidest", text: "Gefällt dir ENDURE, schließt du ein Abo ab. Wenn nicht, endet der Test einfach." }
      ],
      notsTitle: "Das brauchst du nicht",
      nots: ["Kreditkarte", "PayPal oder Bankdaten", "Kündigung"],
      cta: "Jetzt gratis starten →",
      // Preiskarten unter dem Trial-Grid
      priceIntro: "Wenn du nach dem Test weitermachst:",
      monthlyLabel: "MONATLICH",
      annualLabel: "JÄHRLICH",
      perMonth: "im Monat",
      perYear: "im Jahr",
      annualPerMonth: "{annualPerMonth} im Monat",
      annualSave: "{percent} % sparen",
      // Ersetzt den 14-Tage-Text, solange `config.homeCampaign` gesetzt ist.
      campaign: {
        title: "{days} Tage testen.",
        intro: "Mit dem Code {code} testest du ENDURE Premium {days} statt 14 Tage. Kreditkarte oder PayPal brauchst du dafür nicht. Danach entscheidest du in Ruhe, ob du weitermachst.",
        instead: "statt 14, mit diesem Code",
        codeLabel: "DEIN CODE",
        copy: "Code kopieren",
        copied: "Kopiert",
        how: "So löst du den Code ein",
        heroCheck: "{days} Tage gratis mit Code {code}",
        steps: [
          { day: "TAG 1", title: "App laden und Code eingeben", text: "Leg einen Account an und tippe im Willkommens-Screen auf „Hast du einen Code?“. Nach Zahlungsdaten fragen wir nicht." },
          { day: "TAG 1-{days}", title: "Alles ist freigeschaltet", text: "Du nutzt ENDURE Premium ohne Einschränkungen und siehst, ob es zu deinem Training passt." },
          { day: "TAG {days}", title: "Du entscheidest", text: "Gefällt dir ENDURE, schließt du ein Abo ab. Wenn nicht, endet der Test einfach." }
        ]
      }
    },
    // Climbing Efficiency
    climbingEfficiency: {
      badge: "Neues Feature",
      headline1: "Wie stark kletterst du wirklich?",
      headline2: "Climbing Efficiency macht es messbar.",
      description: "Climbing Efficiency bewertet, wie effektiv du Watt in Höhenmeter umsetzt. ENDURE erkennt Anstiege in deinen Outdoor-Fahrten automatisch und berechnet daraus deinen persönlichen Kletter-Score. Kaum eine andere App weltweit kann das.",
      stat1: "Vertikalgeschwindigkeit gemessen",
      stat2: "Weltweit einzigartige Metrik",
      bullets: [
        "<strong>Automatische Anstiegserkennung:</strong> ENDURE identifiziert jeden Anstieg in deinen Outdoor-Fahrten.",
        "<strong>VAM-basiertes Scoring:</strong> Der Score basiert auf deiner vertikalen Aufstiegsgeschwindigkeit in Metern pro Stunde."
      ],
      moreLink: "Wie Climbing Efficiency berechnet wird"
    },
    // Lactate (Industry First)
    lactate: {
      badge: "Erstmals in einer Cycling-App",
      headline1: "Laktat. Direkt vom Rad.",
      headline2: "LT1 & LT2 automatisch geschätzt.",
      description: "ENDURE ist die erste Cycling-App, mit der du Laktatwerte direkt während der Fahrt eintragen kannst oder später ergänzt. Aus deinen Werten schätzt die App LT1 und LT2 automatisch, inklusive Konfidenztunnel um die gefittete Kurve. Deine Laktatwerte stehen direkt neben deinen Leistungsdaten, ohne Tabellen und Zusatz-Tools.",
      stat1Title: "LT1 + LT2",
      stat1Sub: "Automatisch geschätzt",
      stat2Title: "Während · Nach der Fahrt",
      stat2Sub: "Eintrag, wann du willst",
      bullets: [
        "<strong>Eintrag während der Fahrt:</strong> Laktatwerte mitten im Workout erfassen, ohne den Ride-Screen zu verlassen.",
        "<strong>Eintrag im Nachhinein:</strong> Oder du ergänzt die Werte später aus deiner Aktivitätshistorie.",
        "<strong>Automatische LT1/LT2-Schätzung:</strong> Eine gefittete Kurve mit Konfidenztunnel macht aus deinen Werten Schwellen, mit denen du trainieren kannst."
      ],
      moreLink: "Wie Laktat-Eintrag und LT1/LT2-Schätzung funktionieren",
      videoCaption: "Laktatwert für ein Workout eintragen.",
      resultLabel: "Das Ergebnis:",
      resultCaption: "Laktatprofil + LT1/LT2 mit Konfidenztunnel."
    },
    // CORE body temperature (Industry First)
    coreTemp: {
      badge: "Erstmals in einer Cycling-App · Native CORE-Integration",
      headline1: "Hitze ist eine Metrik.",
      headline2: "CORE Körpertemperatur & Heat Zones, live in deiner Fahrt.",
      description: "ENDURE ist die erste Indoor-Cycling-App, die den CORE Körpertemperatur-Sensor nativ integriert, inklusive Live-Anzeige deiner Heat Zone direkt am Ride-Screen. Du verbindest ihn per Bluetooth wie jeden anderen Sensor. Deine Kerntemperatur wird neben Watt und Herzfrequenz aufgezeichnet und steht nach der Fahrt für die Hitzetraining-Analyse bereit.",
      imageAlt: "ENDURE Ride Screen mit Live-Kerntemperatur von 37,4 °C und Heat Zone 3 neben Leistung, Herzfrequenz und Trittfrequenz",
      stat1Title: "Live Kerntemperatur",
      stat1Sub: "Direkt am Ride-Screen",
      stat2Title: "Heat Zones",
      stat2Sub: "Trainiere Hitze wie Watt",
      bullets: [
        "<strong>Natives Sensor-Pairing:</strong> Du verbindest deinen CORE-Sensor per Bluetooth wie einen Powermeter, ohne zweite App.",
        "<strong>Live Heat Zones:</strong> Du siehst deine aktuelle Heat Zone während der Fahrt und kannst dein Hitzetraining gezielt steuern.",
        "<strong>Mit der Fahrt gespeichert:</strong> Die Kerntemperatur wird neben Watt und Herzfrequenz aufgezeichnet und ist nach der Fahrt bereit für die Analyse."
      ],
      moreLink: "Mehr zu CORE Heat Zones und Hitzetraining"
    },
    // Startseiten-Sektion KI-Coach, erste Sektion nach dem Hero (2026-10-29,
    // seit 2026-11-10 vier gepinnte Schritte). Die Trainingsplanung führt; die
    // tägliche Empfehlung ist Schritt 3, die Fahrt und die Auswertung Schritt 4.
    coach: {
      eyebrow: "KI-COACH · TRAININGSPLANUNG",
      headline: "Du legst die Woche fest. Der Coach plant jede Einheit.",
      intro: "Der KI-Coach von ENDURE entwirft deine kommenden Wochen nach den Zielen, die du vorgibst, begründet jede Einheit und wählt jeden Morgen die Einheit für heute. Der Coach entwirft, du entscheidest: In deinen Kalender kommt erst etwas, wenn du es übernimmst.",
      steps: [
        {
          title: "Wochenplaner",
          body: "Leg für jede kommende Woche den Wochentyp und das TSS-Ziel fest. Die Belastungsprognose bewertet jede Woche, bevor du sie fährst: Im Rahmen, Grenzwertig, Zu wenig oder Zu viel.",
          imageAlt: "Der ENDURE-Kalender für November 2026: eine absolvierte Schwimmeinheit, die VO2max-Einheit für heute mit der Bewertung Push, ein lockerer Lauf und eine lockere Ausfahrt am Wochenende und der Belastungscheck für die nächste Woche"
        },
        {
          title: "Mit Coach planen",
          body: "Tipp auf „Mit Coach planen“, und der Coach entwirft die kommenden Wochen nach deinen Zielen, ausgerichtet auf dein Zielevent, wenn du eines hast. Ändern geht im Chat: Morgen klappt es nicht, und der Coach verschiebt die Einheit. In deinen Kalender kommt erst etwas, wenn du zustimmst.",
          imageAlt: "Ein Chat mit dem ENDURE-Coach: Morgen klappt das Training nicht, der Coach verschiebt die 30/30-Einheit auf Montag und zeigt die Kalenderänderung zum Übernehmen oder Beibehalten"
        },
        {
          title: "Jede Einheit begründet",
          body: "Jeden Morgen liest der Coach deinen Check-in und deine letzten Fahrten, wählt die Einheit für heute und sagt dir, warum. Zwei Alternativen sind einen Fingertipp entfernt: eine leichtere, wenn die Beine schwer sind, eine härtere, wenn du frisch bist.",
          imageAlt: "Der Heute-Screen von ENDURE: Erholung, Belastung und Wochenziel, der Morgen-Check-in, die Notiz des Coaches zum heutigen Plan und die bestätigte VO2max-Einheit mit Workout-Profil und Starten-Button"
        },
        {
          title: "In der App fahren",
          body: "Ein Fingertipp startet das Workout, dein Smart Trainer folgt im ERG-Modus. Der Ride-Screen zeigt Leistung und Ziel, Herzfrequenz, Trittfrequenz, das aktuelle Intervall und das ganze Workout. ",
          imageAlt: "Der Ride-Screen von ENDURE während eines Workouts: aktuelle Leistung und Ziel, Herzfrequenz, Trittfrequenz, NP, IF und TSS, das aktuelle Intervall mit Restzeit und der Workout-Verlauf"
        },
        {
          title: "Fahrt auswerten",
          body: "Sieh deine Strecke, das Wetter entlang der Route und deine Fahrtdaten auf einen Blick. Der KI-Coach bewertet Pacing und Ausführung und erklärt, was die Einheit trainiert hat.",
          imageAlt: "Die Auswertung des Coaches zu einer VO2max-Intervalleinheit: Tags für Einheitstyp, Ausführung und Pacing, eine Zusammenfassung der Belastungen, die Stärke und das Verbesserungspotenzial"
        },
        {
          title: "Sieh, ob dein Training wirkt",
          body: "Verfolge deine FTP- und VO2max-Schätzungen über die Zeit, berechnet aus deinen aufgezeichneten Fahrten. So siehst du deine Entwicklung ohne separaten Test.",
          imageAlt: "VO2max-Schätzung und Verlauf mit Altersklassenvergleich und den Fahrten, die den Wert beeinflusst haben"
        }
      ],
      // Karten, die in Schritt 3 und 4 aus dem Handy herausragen; sie zitieren die App.
      cards: {
        today: { label: "COACH · PLAN VON 17:41", text: "Du wirkst heute frisch. Die geplante harte Einheit passt nach dem freien Donnerstag, also bleibt sie stehen.", tag: "Hart" },
        review: { label: "AI COACHING INSIGHTS", text: "Die 30-Sekunden-Belastungen lagen meist bei 349 bis 370 W und blieben innerhalb der Wiederholungen stabil.", tags: ["Anaerobic", "Ausführung 8/10", "Gutes Pacing"] }
      },
      // Accessible Name der Handy-Screenshots, die sich groß öffnen; {name} ist der Schritt-Titel.
      enlarge: "Screenshot „{name}“ vergrößern",
      link: "So funktioniert die Trainingsplanung",
      coachLink: "So arbeitet der KI-Coach",
      webLink: "Auch im Browser"
    },
    // Vollbild-Fahrtfilm zwischen Proof und Trial (VideoBand.astro, 2026-11-10)
    videoBand: {
      headline: "Jede Fahrt ausgewertet.",
      body: "Nach jedem Workout schaut sich der Coach dein Pacing an, deine Ausführung und was die Fahrt trainiert hat.",
      pause: "Video anhalten",
      play: "Video abspielen"
    },
    // Startseiten-Sektion: derselbe Kalender auf Handy, Tablet, Windows und Web
    platforms: {
      eyebrow: "HANDY · TABLET · WINDOWS · BROWSER",
      headline: "Ein Plan auf jedem Bildschirm.",
      description: "Kalender, Coach und Analyse findest du auf dem Handy, dem Tablet, in der Windows-App und im Browser, überall mit denselben Daten. Plan am Schreibtisch und fahr mit der App am Trainer.",
      labels: { phone: "Handy", tablet: "Tablet", windows: "Windows", web: "Browser" },
      alts: {
        phone: "Der ENDURE-Kalender auf dem Handy mit gefahrenen Einheiten und der geplanten Woche",
        tablet: "Derselbe ENDURE-Kalender auf dem Tablet",
        windows: "Derselbe ENDURE-Kalender in der Windows-App",
        web: "Derselbe ENDURE-Kalender in der Web-App"
      },
      // {name} ist eines der Labels oben
      zoom: "Screenshot {name} anzeigen",
      webLink: "ENDURE im Browser öffnen"
    },
    // Zwift Click
    zwiftClick: {
      badge: "Neu · Virtual Shifting",
      headline1: "Steuern vom Lenker.",
      headline2: "Hände bleiben, wo sie sind.",
      description: "Virtual Shifting legt deine Belastung an den Lenker: mit einem Zwift Click änderst du dein ERG-Ziel im strukturierten Workout und den Trainer-Widerstand im SIM-Modus, ohne mitten im Intervall zum Handy zu greifen. Verbunden wird per Bluetooth wie jeder andere Sensor. Mit Click v1 verifiziert.",
      bullets: [
        "<strong>ERG-Ziel vom Lenker:</strong> Watt-Ziel rauf oder runter, ohne das Handy anzufassen.",
        "<strong>Widerstand im SIM-Modus:</strong> Klick den Widerstand während der Fahrt rauf und runter, ohne anzuhalten.",
        "<strong>Keine simulierte Kassette:</strong> Die Tasten wirken direkt auf den Widerstand. Das fühlt sich an wie Schalten, aber ohne modellierte Übersetzungen.",
        "<strong>Click v1 verifiziert:</strong> Das ist die Hardware, die wir getestet haben. Ein v2 lässt sich seit Dezember 2026 koppeln, auf eigener Hardware haben wir ihn aber noch nicht bestätigt, also versprechen wir ihn nicht."
      ],
      moreLink: "Virtual Shifting ohne Zwift, im Detail",
      imageAlt: "Zwift Lenker-Fernbedienungen neben einem Smartphone mit laufendem ENDURE-ERG-Workout"
    },
    // Features
    features: {
      sectionTitle: "Gemacht für",
      sectionTitleHighlight: "echtes Training.",
      sectionSubtitle: "Das Wesentliche für strukturiertes Training, sauber umgesetzt.",

      analytics: {
        title: "Fortschritts-Analyse",
        feature1: "<strong>FTP- & VO2max-Trends:</strong> Verfolge deine Fitness-Entwicklung über Wochen und Monate.",
        feature2: "<strong>Indoor + Outdoor:</strong> Synchronisiert deine Strava- oder intervals.icu-Fahrten für ein komplettes Bild.",
        feature3: "<strong>Power Profil:</strong> Visualisiere deine Stärken über verschiedene Dauern."
      },
      
      performance: {
        title: "Schnell & Stabil",
        feature1: "<strong>Bereit in Sekunden:</strong> Vom App-Start bis zur Fahrt in unter 30 Sekunden.",
        feature2: "<strong>Crash-sichere Sessions:</strong> Auto-Resume, Reconnect & Buffer. Keine Fahrt geht verloren.",
        feature3: "<strong>Leichtgewichtig:</strong> Läuft flüssig, kein Gaming-PC nötig."
      },
      
      training: {
        title: "Strukturiertes Training",
        feature1: "<strong>Zielgerichtete Workouts:</strong> Nur physiologisch sinnvolle Einheiten: VO2max, Schwelle, Sweet Spot.",
        feature2: "<strong>Import & Export:</strong> .ZWO-, .MRC- und .ERG-Dateien rein und raus. Ein Tipp schickt ein Workout nach Zwift.",
        feature3: "<strong>Schnelles Freifahren:</strong> Optionaler ERG-Modus um sofort nach Watt zu fahren."
      },
      
      connectivity: {
        title: "Konnektivität & Sync",
        feature1: "<strong>Bluetooth Smart:</strong> Verbindet sich mit Smart Trainern, Power Metern & HR Monitoren.",
        feature2: "<strong>CORE Körpertemperatur:</strong> Native CORE-Sensor-Unterstützung mit Live Heat Zones, erstmals in einer Cycling-App.",
        feature3: "<strong>Strava & intervals.icu Integration:</strong> Auto-Upload & Verlaufs-Sync zu beiden Plattformen.",
        feature4: "<strong>Virtual Shifting:</strong> Mit einem Zwift Click (v1 verifiziert) änderst du ERG-Ziel und Trainer-Widerstand direkt vom Lenker."
      },
      
      analyticsLink: "FTP- & VO2max-Tracking im Detail",
      trainersLink: "Welche Rollentrainer mit ENDURE funktionieren"
    },
    // Comparison / capability table
    comparison: {
      title: "ENDURE",
      titleHighlight: "auf einen Blick",
      subtitle: "Alles, was die App kann, an einem Ort.",
      featureLabel: "Funktion",
      valueLabel: "Das bekommst du",
      rows: [
        { feature: "Preis", value: "14 Tage gratis testen, ohne Zahlungsdaten. Danach ENDURE Premium für {monthly} / Monat oder {annual} / Jahr", highlight: true },
        { feature: "Plattformen", value: "iOS, Android & Windows, dazu die Web-App für Coach, Planung und Analyse" },
        { feature: "Trainer-Steuerung", value: "Bluetooth Smart Trainer, Power Meter & HR-Monitore (ERG-Modus)" },
        { feature: "KI-Coach", value: "Plant jeden Tag aus deinen Fahrten und einem Morgen-Check-in: ein Workout, zwei Alternativen, die Begründung. Auf Wunsch plant er die kommenden Wochen im Kalender. Im Chat änderbar" },
        { feature: "Virtual Shifting", value: "Zwift Click (v1 verifiziert): ERG-Ziel & Trainer-Widerstand vom Lenker, ohne simulierte Kassette" },
        { feature: "Workout-Import & -Export", value: ".ZWO-, .MRC- und .ERG-Dateien rein und raus. Ein Tipp schickt ein Workout über intervals.icu nach Zwift. Fahrten als .FIT exportierbar" },
        { feature: "Analyse", value: "FTP- & VO2max-Trends, Power Profile, Zeit in Zonen" },
        { feature: "Laktat LT1 / LT2", value: "Eintrag während & nach der Fahrt, Schwellen automatisch geschätzt" },
        { feature: "CORE Körpertemperatur", value: "Native CORE-Sensor-Integration mit Live Heat Zones, erstmals in einer Cycling-App" },
        { feature: "Climbing Efficiency", value: "Automatisches VAM-basiertes Kletter-Scoring" },
        { feature: "Strava / intervals.icu", value: "Auto-Upload & Verlaufs-Sync zu beiden Plattformen" },
        { feature: "Start", value: "Vom App-Start bis zur Fahrt in unter 30 Sekunden" }
      ]
    },
    // FAQ
    faq: {
      title: "Häufige",
      titleHighlight: "Fragen",
      subtitle: "Alles, was du vor deiner ersten Fahrt wissen musst.",
      items: [
        {
          q: "Kann ich ENDURE gratis testen?",
          a: "Ja, 14 Tage lang kannst du ENDURE Premium komplett nutzen. Eine Kreditkarte oder andere Zahlungsdaten brauchst du dafür nicht. Der Test endet von selbst, kündigen musst du also nichts.",
          highlight: true
        },
        {
          q: "Was kostet ENDURE Premium?",
          a: "Nach dem Test kostet ENDURE Premium {monthly} im Monat oder {annual} im Jahr. Mit dem Jahresabo zahlst du umgerechnet {annualPerMonth} im Monat. Das sind die Preise für Deutschland, in anderen Ländern kann der Store einen anderen Betrag verlangen."
        },
        {
          q: "Hat ENDURE einen KI-Coach?",
          a: "Ja. Jeden Morgen liest der Coach deine letzten Fahrten, deine Trainingsbelastung und einen kurzen Check-in und legt ein Workout für heute auf den Heute-Screen, mit einer leichteren und einer härteren Alternative und der Begründung. Sag ihm im Chat, wie sich die Beine anfühlen oder wie viel Zeit du hast, und er schlägt etwas anderes vor. Auf Wunsch plant er auch die kommenden Wochen in deinem Kalender, und dort ändert sich nichts, bevor du es übernimmst. Nach jeder Fahrt wertet er aus, wie sie gelaufen ist."
        },
        {
          q: "Welche Smart Trainer und Sensoren funktionieren mit ENDURE?",
          a: "ENDURE verbindet sich per Bluetooth mit Smart Trainern, Power Metern und Herzfrequenz-Sensoren. Unterstützt dein Trainer die standardmäßige Bluetooth-Widerstandssteuerung, kann ENDURE ihn im ERG-Modus automatisch steuern."
        },
        {
          q: "Funktioniert ENDURE mit jedem Rollentrainer?",
          a: "Für die automatische Widerstandssteuerung braucht ENDURE einen Smart Trainer, der den Bluetooth-Standard FTMS unterstützt. Das trifft auf die große Mehrheit der aktuellen Modelle aller bekannten Hersteller zu. Eine klassische Rolle ohne elektronische Steuerung lässt sich nicht ansteuern; aufzeichnen und auswerten kannst du die Fahrt trotzdem, wenn du einen Powermeter oder Herzfrequenz-Sensor verbindest."
        },
        {
          q: "Unterstützt ENDURE Virtual Shifting?",
          a: "Ja, mit einem Zwift Click. Es lohnt sich aber zu wissen, was dabei passiert. Die Tasten ändern dein ERG-Ziel im strukturierten Workout und den Trainer-Widerstand im SIM-Modus. ENDURE simuliert keine Kassette wie Zwift mit dem Cog, am Screen steht nach jedem Tastendruck also der neue Zielwert und keine Gangnummer. Das Gefühl ist dasselbe, der Mechanismus ist Widerstand. Mit Click v1 verifiziert."
        },
        {
          q: "Funktioniert mein Zwift Click mit ENDURE?",
          a: "Ein Click v1 ja. Das ist die Generation, die wir verifiziert haben, auf iOS und Android. Er verbindet sich per Bluetooth und ändert dein ERG-Ziel im Workout oder den Trainer-Widerstand im SIM-Modus. Ein v2 lässt sich seit Dezember 2026 koppeln, geschaltet wird an der rechten Einheit. Auf eigener Hardware haben wir ihn aber noch nicht bestätigt, wir können ihn also nicht versprechen."
        },
        {
          q: "Auf welchen Plattformen ist ENDURE verfügbar?",
          a: "ENDURE gibt es für iOS, Android und Windows (Microsoft Store) und als Web-App unter app.endure-cycling.com. ENDURE Premium schließt du auf iOS oder Android ab, unter Windows und im Browser gilt es mit demselben Konto."
        },
        {
          q: "Kann ich ENDURE im Browser nutzen?",
          a: "Ja, unter app.endure-cycling.com. Du meldest dich mit deinem ENDURE-Konto an und hast den Coach, die Trainingsplanung im Kalender, deine Analyse und die Workout-Bibliothek samt Builder. Gefahren wird in den Apps für iOS, Android und Windows, weil nur sie sich per Bluetooth mit deinem Trainer verbinden. Konto und Abo gelten in beiden. Am Smartphone nimmst du am besten die App."
        },
        {
          q: "Wie schätzt ENDURE FTP und VO2max?",
          a: "ENDURE analysiert deine aufgezeichneten Power- und Herzfrequenzdaten über mehrere Fahrten hinweg und modelliert daraus deine FTP- und VO2max-Trends. Du siehst deine Entwicklung Woche für Woche statt aus einem einzelnen Test."
        },
        {
          q: "Was ist das Laktat-Feature (LT1 / LT2)?",
          a: "ENDURE ist die erste Cycling-App, mit der du Laktatwerte während oder nach der Fahrt eintragen kannst. Aus diesen Werten wird eine Kurve gefittet und LT1 und LT2 werden automatisch geschätzt, inklusive Konfidenztunnel um das Ergebnis."
        },
        {
          q: "Unterstützt ENDURE den CORE Körpertemperatur-Sensor?",
          a: "Ja. ENDURE ist die erste Indoor-Cycling-App mit nativer Integration des CORE Körpertemperatur-Sensors. Per Bluetooth verbunden siehst du Kerntemperatur und Heat Zones live am Ride-Screen, aufgezeichnet neben Watt und Herzfrequenz."
        },
        {
          q: "Was sind Heat Zones und warum sind sie wichtig?",
          a: "Heat Zones übersetzen deine Körperkerntemperatur in Trainingsbereiche, ähnlich wie Watt- oder Herzfrequenzzonen. Kontrollierte Zeit in der richtigen Zone löst Hitzeadaptionen aus: mehr Plasmavolumen und bessere Kühlung. Das zahlt sich bei heißen Rennen aus und unterstützt die aerobe Leistung."
        },
        {
          q: "Ist ENDURE eine gute Alternative zu Zwift?",
          a: "Kommt darauf an, was du suchst. Zwift dreht sich um virtuelle Welten und Rennen; ENDURE fokussiert auf präzises strukturiertes Training und Analyse: FTP- und VO2max-Trends, Laktatschwellen, CORE Heat Zones. Viele fahren ENDURE fürs Training neben oder statt Zwift."
        },
        {
          q: "Wie schlägt sich ENDURE im Vergleich zu TrainerRoad?",
          a: "TrainerRoad setzt auf algorithmisch generierte Trainingspläne im Abo. ENDURE bietet eine kuratierte Workout-Bibliothek plus tiefere physiologische Analyse: Laktat LT1/LT2, CORE Körpertemperatur mit Heat Zones und Climbing Efficiency."
        },
        {
          q: "Synchronisiert ENDURE mit Strava oder intervals.icu?",
          a: "Ja. ENDURE lädt deine Fahrten automatisch zu Strava und intervals.icu hoch und kann beim ersten Start deinen Fahrtverlauf aus beiden Quellen synchronisieren. Indoor- und Outdoor-Aktivitäten ergeben so ein komplettes Leistungsbild."
        },
        {
          q: "Kann ich ENDURE-Workouts in Zwift oder einer anderen App fahren?",
          a: "Ja. Jedes Workout in ENDURE, aus der Bibliothek, vom Coach gebaut oder von dir eingetippt, lässt sich als .ZWO-, .ERG- oder .MRC-Datei für Zwift, TrainerRoad, Wahoo SYSTM, Rouvy und andere exportieren. Für Zwift gibt es eine Abkürzung: ein Tipp in der Workout-Vorschau, und es wartet noch am selben Tag in Zwift unter Custom Workouts, übertragen über intervals.icu. Die Fahrt kommt über Strava oder intervals.icu zurück zu ENDURE. Fahrten lassen sich außerdem als .FIT-Datei exportieren."
        },
        {
          q: "Wo melde ich Probleme oder Feedback?",
          a: "Schreib uns per E-Mail an info@endure-cycling.com, per Instagram (@endure_cycling_com) oder über das Feedback-Formular auf dieser Seite. Meldungen landen direkt beim Team und fließen ins nächste Update ein."
        }
      ]
    },
    // About
    about: {
      seoTitle: "Über ENDURE | Präzise Cycling-Training-App",
      seoDescription: "Die Geschichte hinter ENDURE: wer hinter der Cycling-Training-App steht und wie FTP-, VO2max-, Laktat-, CORE-Heat- und Kletter-Metriken funktionieren.",
      headline: "Über ENDURE",
      intro: "ENDURE ist eine Indoor-Cycling- und Trainings-App mit einer klaren Idee: Präzision statt Spielerei. Keine Spiele, kein Ballast, nur das Training und die Analyse, die dich wirklich schneller machen.",
      sections: [
        {
          title: "Wer hinter ENDURE steht",
          body: "ENDURE wurde von Christoph Martin gegründet, Radfahrer und Softwareentwickler, und wird in Österreich entwickelt. Der Auslöser war simpler Frust: Indoor-Cycling-Apps waren voller Spielereien und Games, aber dünn bei der ehrlichen Analyse, die beim Besserwerden hilft. ENDURE ist die App, mit der wir selbst trainieren wollten."
        },
        {
          title: "Präzision statt Spielerei",
          body: "Jedes Feature muss sich seinen Platz verdienen. Die Workout-Bibliothek enthält nur physiologisch sinnvolle Einheiten (VO2max, Schwelle, Sweet Spot) ohne Ballast. Sessions starten in Sekunden, überstehen Verbindungsabbrüche per Auto-Resume und laufen flüssig ohne Gaming-PC. Lieber wenige Dinge herausragend als viel Lärm."
        },
        {
          title: "Wie unsere Metriken funktionieren",
          body: "FTP und VO2max werden aus deinen aufgezeichneten Power- und Herzfrequenzdaten über mehrere Fahrten modelliert, damit Trends echten Fortschritt zeigen. LT1 und LT2 werden aus Laktatwerten geschätzt, die du während oder nach der Fahrt einträgst. ENDURE fittet sie an eine Kurve mit Konfidenztunnel. Die Körperkerntemperatur kommt direkt vom nativ gekoppelten CORE-Sensor, live mit Heat Zones angezeigt. Damit wird Hitzetraining so messbar wie Watt. Climbing Efficiency bewertet über deine Aufstiegsgeschwindigkeit (VAM), wie effektiv du Watt in Höhenmeter umsetzt."
        },
        {
          title: "Wohin sich ENDURE entwickelt",
          body: "Zum Coach. Die Metriken sind das Fundament, der KI-Coach ist das, was wir darauf bauen. Heute plant er jeden Tag aus deinen Fahrten und einem Morgen-Check-in, begründet die Wahl, bietet Alternativen, baut Workouts und wertet jede Fahrt aus. Auf Wunsch plant er die kommenden Wochen im Kalender, ausgerichtet auf dein Zielevent, und jeden Entwurf übernimmst du selbst. Die kommenden Releases gehen genau in diese Richtung: Trainingsführung, die alles nutzt, was die App über dich weiß. Virtuelle Welten und Rennen stehen nicht auf der Liste und werden es nicht. Die Roadmap in der App zeigt, was als Nächstes kommt."
        },
        {
          title: "Gemeinsam mit der Community gebaut",
          body: "ENDURE bekommt häufige Updates, und Feature-Wünsche fließen direkt in den Zyklus ein. Die Richtung der App wird von den Radfahrern geprägt, die damit fahren. Sei dabei."
        }
      ],
      backHome: "Zurück zur Startseite"
    },
    press: {
      seoTitle: "Presse | ENDURE Cycling",
      seoDescription: "Presse-Material zu ENDURE, der österreichischen Trainings-App für Radsport mit KI-Coach: Fact Sheet, Story-Ideen, Gründer-Bio, Logos und Screenshots.",
      headline: "Presse",
      intro: "ENDURE ist eine Trainings-App für Radsport aus Österreich mit KI-Coach. Der Coach plant das Training, die App führt den Smart Trainer durch jede Einheit und wertet jede Fahrt aus, drinnen wie draußen. FTP und VO2max schätzt ENDURE aus den Fahrten, die man ohnehin macht. ENDURE gibt es für iOS, Android und Windows und als Web-App im Browser.",
      factsTitle: "Fact Sheet",
      facts: [
        { label: "Produkt", value: "ENDURE, Trainings-App für Radsport mit KI-Coach und Smart-Trainer-Steuerung" },
        { label: "Herkunft", value: "Österreich" },
        { label: "Mitbewerber", value: "TrainerRoad, TrainingPeaks, JOIN" },
        { label: "Plattformen", value: "iOS, Android & Windows, Web-App im Browser" },
        { label: "Anbindungen", value: "Strava, Garmin, Wahoo, intervals.icu" },
        { label: "Preis", value: "ENDURE Premium, {monthly} im Monat oder {annual} im Jahr. 14 Tage Test ohne Zahlungsdaten" },
        { label: "Gründer", value: "Christoph Martin" },
        { label: "Website", value: "www.endure-cycling.com" },
        { label: "Kontakt", value: "info@endure-cycling.com" }
      ],
      anglesTitle: "Story-Ideen",
      anglesIntro: "Drei Themen, von denen jedes eine eigene Geschichte trägt:",
      angles: [
        {
          title: "Ein KI-Coach, der das Training plant",
          body: "Die Sportlerin oder der Sportler legt Wochentyp und Belastungsziel fest, und der Coach entwirft danach die kommenden Wochen, ausgerichtet auf ein Zielrennen, wenn es eines gibt. Zu jeder Einheit steht, warum sie gewählt wurde. Änderungen laufen über den Chat: Wer morgen nicht trainieren kann, schreibt das, und der Coach schlägt vor, wie sich die Einheiten verschieben. Im Kalender ändert sich erst etwas, wenn man zustimmt. Läufe, Schwimmeinheiten und Krafttraining stehen im selben Kalender."
        },
        {
          title: "FTP und VO2max aus jeder Fahrt",
          body: "Auf vielen Plattformen fahren Sportler weiterhin Rampen- oder 20-Minuten-Tests, um die FTP aktuell zu halten. ENDURE schätzt FTP und VO2max fortlaufend aus normalen Fahrten, drinnen wie draußen. Die Form ändert sich mit jeder Fahrt, und die Werte ziehen ohne Test nach."
        },
        {
          title: "Die Technik zwischen App und Trainer",
          body: "Was passiert eigentlich zwischen Trainings-App und Smart Trainer? ENDURE steuert den Trainer selbst: ERG- und SIM-Modus über Bluetooth, auch ältere Tacx Neo ohne den neueren Standard, dazu die Zwift-Controller Click, Play und Ride ohne Zwift-Abo. Eine Geschichte für alle, die wissen wollen, warum 250 Watt am Trainer nicht immer 250 Watt an den Pedalen sind."
        }
      ],
      founderTitle: "Über den Gründer",
      founderPhotoAlt: "Christoph Martin, Gründer von ENDURE (1080 × 1080)",
      founderPhotoCredit: "Foto:",
      founderBody: "Christoph Martin ist Softwareentwickler und Ausdauersportler aus Österreich. ENDURE wird dort entwickelt, von der Bluetooth-Trainersteuerung bis zur Leistungsanalyse. Die App entstand aus einem simplen Frust: Indoor-Cycling-Apps waren voller Spielereien, aber dünn bei der ehrlichen Analyse, die Sportler wirklich schneller macht.",
      assetsTitle: "Logos, Key Visuals & Screenshots",
      logosTitle: "Logos",
      logos: [
        { label: "ENDURE Lockup (schwarz, transparent)", href: "/assets/ENDURE_lockup_exact_icon_4k.png", preview: "/assets/press/logos/ENDURE_lockup_exact_icon_4k.webp", dark: false },
        { label: "ENDURE Lockup (weiß, transparent)", href: "/assets/ENDURE_lockup_exact_icon_4k_white_transparent.png", preview: "/assets/press/logos/ENDURE_lockup_exact_icon_4k_white_transparent.webp", dark: true },
        { label: "App-Icon (schwarz, transparent)", href: "/assets/ENDURE_E_icon_black_transparent_4k.png", preview: "/assets/press/logos/ENDURE_E_icon_black_transparent_4k.webp", dark: false },
        { label: "App-Icon (weiß, transparent)", href: "/assets/ENDURE_E_icon_white_transparent_4k.png", preview: "/assets/press/logos/ENDURE_E_icon_white_transparent_4k.webp", dark: true },
        { label: "App-Icon (Store)", href: "/assets/press/endure-app-icon.png", preview: "/assets/press/endure-app-icon.webp", dark: false }
      ],
      keyVisualsTitle: "Key Visuals",
      keyVisualsIntro: "Querformat-Motive für Artikel, Social Posts und Store-Features. Vorschau unten, PNG in voller Auflösung zum Download.",
      keyVisuals: [
        { file: "key-visual-hero-de", caption: "Hero-Motiv (Deutsch, 1920 × 1080): \"Dein Coach fürs Radtraining.\"" },
        { file: "key-visual-hero-en", caption: "Hero-Motiv (Englisch, 1920 × 1080): \"Your cycling coach.\"" },
        { file: "key-visual-rider-road", caption: "Fahrer auf freier Straße, ohne Text (2560 × 1440)" }
      ],
      screenshotsTitle: "Screenshots",
      screenshotsIntro: "Store-Screenshots in voller Auflösung (1320 × 2868). Klick öffnet das Bild, Download-Link unter jedem Bild.",
      downloadPng: "PNG herunterladen",
      screenshots: [
        { file: "screens/de/01-platform", caption: "Titelmotiv mit dem Claim \"Deine Plattform für Rad & Ausdauer.\"" },
        { file: "screens/de/02-coach", caption: "KI-Coach: eine im Chat verschobene Einheit als Kalenderänderung, die man übernimmt oder ablehnt" },
        { file: "screens/de/03-today", caption: "Heute: Erholung, Belastung und Wochenziel, der Morgen-Check-in und die geplante Einheit" },
        { file: "screens/de/04-ftp", caption: "FTP: fortlaufend aus normalen Fahrten geschätzt, ohne Rampentest" },
        { file: "screens/de/05-ride-review", caption: "Auswertung: Der Coach bewertet Ausführung und Pacing jeder Fahrt" },
        { file: "screens/de/06-smart-trainer", caption: "Ride-Screen: ERG-Steuerung für Smart Trainer von Wahoo, Tacx, Elite und anderen" },
        { file: "screens/de/07-calendar", caption: "Kalender: geplante Einheiten neben absolvierten Fahrten, Läufen und Schwimmeinheiten" },
        { file: "screens/de/08-integrations", caption: "Anbindungen: Strava, Garmin und intervals.icu" }
      ],
      rawTitle: "App-Screenshots ohne Rahmen",
      rawIntro: "Die App-Ansichten allein, ohne Geräterahmen und Überschrift (1080 × 2400), für eigene Layouts.",
      rawScreenshots: [
        { file: "raw/de/01-today", caption: "Heute: Erholung, Belastung und Wochenziel, Check-in, die Notiz des Coaches und die geplante Einheit" },
        { file: "raw/de/02-calendar", caption: "Kalender mit absolvierten und geplanten Einheiten" },
        { file: "raw/de/03-ride", caption: "Ride-Screen während eines Workouts im ERG-Modus" },
        { file: "raw/de/04-ride-review", caption: "Auswertung einer Fahrt durch den Coach" },
        { file: "raw/de/05-ftp", caption: "FTP-Verlauf mit den Fahrten, die den Wert bewegt haben" },
        { file: "raw/de/06-library", caption: "Workout-Bibliothek" }
      ],
      tabletTitle: "Tablet",
      tabletIntro: "Die App auf dem Tablet im Querformat (2560 × 1600), ohne Rahmen.",
      tabletScreenshots: [
        { file: "tablet/de/01-today", caption: "Heute mit der Notiz des Coaches und der geplanten Einheit", w: 2560, h: 1600 },
        { file: "tablet/de/02-calendar", caption: "Monatskalender mit absolvierten und geplanten Einheiten", w: 2560, h: 1600 },
        { file: "tablet/de/03-planner", caption: "Wochenplaner: der Entwurf des Coaches neben dem Kalender", w: 2560, h: 1600 },
        { file: "tablet/de/04-session", caption: "Eine geplante Einheit mit Bewertung und Workout-Profil", w: 2560, h: 1600 },
        { file: "tablet/de/05-analysis", caption: "Detailanalyse mit dem FTP-Verlauf", w: 2560, h: 1600 },
        { file: "tablet/de/06-library", caption: "Workout-Bibliothek mit Workout-Vorschau", w: 2560, h: 1600 }
      ],
      desktopTitle: "Desktop",
      desktopIntro: "ENDURE unter Windows und als Web-App im Browser.",
      desktopScreenshots: [
        { file: "desktop/de/01-windows-calendar", caption: "Windows-App: Kalender (1892 × 986)", w: 1892, h: 986 },
        { file: "desktop/de/02-web-calendar", caption: "Web-App im Browser: Kalender (1920 × 1120)", w: 1920, h: 1120 }
      ],
      assetsNote: "Hochauflösende Originale und weiteres Material stellen wir auf Anfrage gerne bereit.",
      contactTitle: "Pressekontakt",
      contactBody: "Schreiben Sie uns an info@endure-cycling.com. Journalistinnen, Journalisten und Testerinnen bekommen einen Zugang mit allen Funktionen, meist noch am selben Tag.",
      backHome: "Zurück zur Startseite"
    },
    // Footer
    footer: {
      tagline: "Für alle, die es genau wissen wollen.",
      ctaTitle1: "Für alle,",
      ctaTitle2: "die es genau wissen wollen.",
      ctaText: "Teste ENDURE Premium 14 Tage kostenlos. Du gibst keine Zahlungsdaten an und musst nichts kündigen.",

      linksTitle: "Links",
      vsOverview: "App-Vergleich",
      vsZwift: "Zwift Alternative",
      vsTrainerroad: "TrainerRoad Alternative",
      vsRouvy: "Rouvy Alternative",
      vsMywhoosh: "MyWhoosh Alternative",
      vsWahooSystm: "Wahoo SYSTM Alternative",
      vsTrainingpeaksVirtual: "TrainingPeaks Virtual Alternative",
      vsJoin: "JOIN Alternative",
      vsEnduco: "enduco Alternative",
      vsTrainingpeaks: "TrainingPeaks Alternative",
      vsAiEndurance: "AI Endurance Alternative",
      guides: "Trainings-Guides",
      supportedTrainers: "Unterstützte Trainer",
      featureAiCoach: "KI-Coach & Tagesempfehlung",
      featureTrainingPlanning: "Trainingsplanung",
      featureZwiftClick: "Virtual Shifting & Zwift Click",
      featureLactate: "Laktat LT1 & LT2",
      featureCoreTemp: "CORE Heat Zones",
      featureFtp: "FTP- & VO2max-Tracking",
      featureClimbing: "Climbing Efficiency",
      featuresTitle: "Features",
      eventsCalendar: "Radrennen & Triathlon Kalender 2026",
      instagram: "Instagram",
      about: "Über uns",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      imprint: "Impressum / Legal Notice",
      feedback: "Feedback",
      contact: "Kontakt",
      
      copyright: "ENDURE. Alle Rechte vorbehalten.",
      made: "Entwickelt in Österreich für Radfahrer, die Daten lieben."
    },
    // SEO
    seo: {
      title: "ENDURE | Rollentrainer-App mit KI-Coach & Trainingsplan",
      description: "Indoor-Cycling-App mit KI-Coach: täglich ein Workout aus deinen Fahrten, ein Plan für die kommenden Wochen, im Chat anpassbar. ERG-Steuerung, FTP und VO2max ohne Test."
    },
    // Cookie Banner
    cookieBanner: {
      title: "Wir verwenden Cookies",
      description: "Wir verwenden Cookies, Google Analytics und Google AdSense, um den Traffic zu analysieren, Anzeigen auszuspielen und zu verstehen, wie die Website genutzt wird. Du kannst diese Cookies akzeptieren oder ablehnen.",
      accept: "Akzeptieren",
      decline: "Ablehnen",
      privacyLink: "Zur Datenschutzerklärung"
    },
    // Feedback
    feedback: {
      seoTitle: "Feedback - ENDURE",
      seoDescription: "Teile dein Feedback zur ENDURE Indoor-Cycling-App. Melde Bugs, schlage Features vor oder sag uns deine Meinung.",
      headline: "Feedback senden",
      intro: "Bug gefunden? Eine Idee? Oder einfach deine Erfahrung teilen? Dein Feedback gestaltet ENDURE direkt mit.",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "deine.email@gmail.com",
      typeLabel: "Art des Feedbacks",
      typeBug: "Bug Report",
      typeFeature: "Feature-Wunsch",
      typeGeneral: "Allgemeines Feedback",
      messageLabel: "Deine Nachricht",
      messagePlaceholder: "Beschreibe was passiert ist, was du erwartet hast, oder was du dir wünschen würdest...",
      deviceLabel: "Geräteinformationen (optional)",
      devicePlaceholder: "z.B. Samsung Galaxy S24, Android 15",
      submit: "Feedback senden",
      submitting: "Wird gesendet...",
      successTitle: "Danke!",
      successMessage: "Dein Feedback ist angekommen. Wenn du deine E-Mail hinterlassen hast, melde ich mich eventuell mit Rückfragen oder wenn dein Vorschlag umgesetzt wurde.",
      errorMessage: "Etwas ist schiefgelaufen. Bitte versuche es erneut oder schreib direkt an",
      backHome: "Zurück zur Startseite"
    }
  }
};

export function getTranslations(lang: 'en' | 'de' = 'en') {
  return translations[lang] || translations.en;
}
