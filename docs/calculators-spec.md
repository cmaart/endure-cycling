# Cycling calculators: decisions

Agreed with the team on 2026-12-01. The research behind every number is in `docs/research/calculators-physics.md` and `docs/research/calculators-physiology.md`.

## Goal

Free cycling calculators that bring organic search traffic to endure-cycling.com and lead riders to ENDURE. Order of work: design artifact of the power calculator first, then all calculators in Astro after the design is approved.

## Pages

All English slugs, German twin under `/de/` (same slug, German keywords in title, H1 and copy):

| Route | Calculator |
|---|---|
| `/calculators/` | hub |
| `/calculators/cycling-power/` | power ↔ speed ↔ time (three modes: power → speed, speed → power, distance → time) |
| `/calculators/climb-time/` | climb time, VAM, W/kg for a target time |
| `/calculators/gear-ratio/` | gear + cadence → speed, gear inches, development |
| `/calculators/power-zones/` | FTP → Coggan zones, FTP from a test |
| `/calculators/watts-per-kg/` | W/kg and rider category |
| `/calculators/heart-rate-zones/` | heart-rate zones |
| `/calculators/vo2max/` | VO2max from 5-min power |

## Shared behaviour

- Runs fully in the browser. No server, no sign-up, no paywall, no e-mail gate.
- Units toggle metric / imperial, metric by default in both languages, choice kept in `localStorage`.
- Inputs live in the URL query so results can be shared ("Copy link"); every variant canonicalises to the base URL.
- A shared rider profile (weight, height, FTP, HRmax) in `localStorage` prefills every calculator. Nothing leaves the device. Calculators link to each other where one result feeds another.
- Below each calculator: 800–1200 words of explanation, a FAQ, a "Method & sources" section citing the studies, and a visible "Checked on" date. JSON-LD `WebApplication` + `FAQPage`.
- ENDURE CTA: store badges in the sticky rail (as on articles) plus one quiet contextual line under the result. Never pushy.
- Navigation: own "Calculators" footer column, no main-nav entry. Internal links from the matching guides and from `/features/climbing-efficiency/`.
- No embed widget in v1.

## Power calculator

- Model: Martin et al. 1998, steady state, exact `sin/cos(atan(grade))`, wheel-bearing term on, drivetrain efficiency as divisor (derailleur 0.975). Speed from power by bracketed solve on 0–40 m/s.
- Air density from ISA pressure at the altitude plus the entered temperature; no humidity, no pressure field.
- Positions (CdA m², reference rider 1.78 m / 75 kg): upright city 0.55, MTB 0.36, tops 0.40, hoods 0.36, drops 0.30, aero bars 0.25. Custom CdA field under "Advanced".
- Body-size scaling: see open point below.
- Tyres as categories only, no tyre models named: race 0.0032, training 0.0055, gravel 0.0060, MTB knobby 0.0070, city/touring 0.0075.
- Surfaces: smooth asphalt 1.0, rough asphalt 1.4, cobbles 1.7, gravel road 2.0. Everything except asphalt is labelled an estimate.
- Wind field labelled "wind at rider height", with a note that forecasts measure at 10 m where wind is stronger. No conversion factor.
- Energy: work in kJ exactly, kcal as an approximation (kJ ≈ kcal), labelled as such.
- Breakdown of the watts into air, rolling, gradient and drivetrain.
- No cadence input (cadence only lives in the gear calculator).
- German FAQ carries one honest question about the former kreuzotter.de calculator. The name appears nowhere else; no code, constants or copy from kreuzotter.

## Climb calculator

- Same model; VAM = gain × 3600 / time. W/kg from the full model. The Ferrari rule of thumb is not used and Ferrari is not named.
- This is the kreuzotter core use case: how fast am I uphill at a given gradient, and how long does a given climb take, from weight, height, bike, position and power.
- Preset famous climbs (Sa Calobra, Alpe d'Huez, Großglockner, Stelvio …) in a picker, plus custom length + gain or gradient. Climb data with sources in `docs/research/climbs.md` / `climbs.json`. Where per-km gradients are published, the time is computed km by km (more accurate than one average gradient); otherwise from the average.
- Air density from the climb's mid-altitude.
- Modes: power → time, target time → power.
- Chart "speed by gradient" at the rider's power, the climb's average gradient marked.
- One page only. No separate page per climb (decided 2026-12-01).
- Descents inside a climb: same power, speed capped at 50 km/h (our choice, open for review).
- 54 climbs in the draft (Sa Calobra measured from the port, 10.2 km). Before going live: ask cyclingcols.com for permission or agree on attribution, because the per-km gradients are derived from their profiles; decide on variants (Sa Calobra 10.2 vs 9.4 km, Schauinsland, Furka) and on the Silvretta road (closed until about 2029) and Puy de Dôme (open to cyclists only on event days).
- Design draft: https://claude.ai/artifact/DCuXnzL7wW45w2kcsYCmqw

## Physiology calculators

- Power zones: Coggan 7 levels (55/75/90/105/120 % FTP), sweet spot 88–94 % as an overlay. FTP from a test: 20 min × 0.95, ramp best minute × 0.75, better of two 8-min efforts × 0.90, 60 min × 1.0.
- W/kg: category computed from Coggan's two anchors (world class / untrained) with citation; the table itself is not reprinted.
- Heart rate: method follows what the rider knows (LTHR → Friel, resting + max → Karvonen, max or age only → % HRmax). HRmax estimate Tanaka 208 − 0.7 × age, shown as about ±11 bpm, plus the note that cycling HRmax is about 5 % below running.
- VO2max: Sitko 2022, 16.6 + 8.87 × 5-min W/kg. 5-min input only (3-min tests have no validated conversion). Shown as a value with a range skewed upward (the formula reads low on average), a short guide to a clean 5-min test, and the note that only a lab gas-exchange test gives an exact value. No age/sex classification until a free norm source or Cooper permission exists.
- Paywalled values (FRIEND norms, De Pauw/Decroix, Borszcz 2024 update, Sitko SEE, Hawley & Noakes) are not needed for v1.

## Follow-ups outside the calculators

- Fix four errors in `src/i18n/guides.ts` (EN and DE), separate commit, bump `dateModified`: zone 6/7 percentages, sweet spot "lower end of zone 4", ramp test "final minute" (should be best minute), 8-min test "average" (should be better effort).
- Issue in the app repo: TrainerRoad zone model vs Coggan, HRmax for women 226 − age without source, VO2max 5-min power ÷ 1.09 without source (reads about 5 points below Sitko).

## Resolved on implementation (2026-12-01)

- Body-size scaling uses Bassett et al. (1999), because only it takes height into account and height was an explicit input in the original request.
- Silvretta (closed until about 2029) and Puy de Dôme (cyclists only on event days) are left out of the climb picker: 52 climbs are live.
- The cyclingcols.com permission is still open; their profiles are credited as the main source on the climb page.
- Friel heart-rate zones: each zone starts at the first whole bpm of its published percentage, so zone 5a starts exactly at LTHR.
