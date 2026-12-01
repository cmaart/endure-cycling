# Physiology calculators: models, values and sources

Research for four free calculators on endure-cycling.com: FTP and power zones, W/kg and rider classification, heart-rate zones, VO2max from power. Researched 2026-12-01. Every number below carries its source; where a value could not be checked against its primary source, the text says so.

Source quality tags used throughout:

- **[P]** peer-reviewed paper (abstract or full text read via Europe PMC unless noted)
- **[O]** official guideline or national-team document (ACSM position stand, Olympiatoppen)
- **[A]** author's own publication outside a journal (Coggan or Friel on TrainingPeaks, Carmichael on trainright.com)
- **[V]** vendor documentation (Zwift, TrainerRoad, Garmin, Wahoo)
- **[F]** forum post or blog; context only, never the basis for a number we publish

## Summary of recommendations

| Calculator | Recommended default | Main alternative(s) | Honest error to show |
|---|---|---|---|
| FTP from test | 20 min × 0.95; ramp: best 1-min × 0.75; 8 min: higher effort × 0.90; 60 min × 1.00 | regression variants (Lillo-Beviá 2022) as an explainer only | individual 95 % limits of agreement around ±9–12 % against lab thresholds |
| Power zones | Coggan 7 levels (55/75/90/105/120 % FTP), sweet spot 88–94 % as an overlay | TrainerRoad model (what the ENDURE app uses), Seiler 3 zones | zones are conventions, not physiology |
| W/kg classification | Coggan power profile (current TrainingPeaks version), computed from its anchors | pro reference values (Valenzuela 2022, Mateo-March 2022) | categories overlap by design |
| HRmax | measured value; else Tanaka 208 − 0.7 × age | Fox, Gellish, Nes, Gulati (women) | about ±11 bpm for one person (Nes 2013 SEE 10.8 bpm) |
| HR zones | LTHR known: Coggan HR levels (or Friel); else %HRmax 5 zones | Karvonen (HRR), Olympiatoppen I-scale | zones from formulas can sit a full zone off |
| VO2max from power | Sitko 2022: VO2max = 16.6 + 8.87 × (5-min W/kg) | ACSM leg-cycling equation, Hawley & Noakes, Storer | external validation: mean −6.6 mL/kg/min, 95 % LoA −17.2 to +3.8 (Borszcz 2024) |

## Consistency check against the site and the app

Checked `src/i18n/guides.ts` (guide `ftp-test-and-power-zones` and the zone 2 guide) and, read-only, the ENDURE app repo `C:\dev\privat\cmart-indoor-trainer`.

1. **Zone 6 and Zone 7 boundaries are not Coggan's.** `guides.ts:210-211` (DE `:538-539`) say Zone 6 is "121-150%" and Zone 7 is "above 150%". Coggan's own table gives Level 6 as ">121%" with no upper bound and Level 7 "N/A", because neuromuscular power is not defined as a percentage of FTP [A, Coggan on TrainingPeaks]. TrainingPeaks' zone calculator leaves Zone 7 out for that reason and suggests a 15-20 s sprint test as the Z6/Z7 boundary [V, TrainingPeaks help]. The 150 % cap is an app convention (intervals.icu uses it [F]). Either keep 150 % and call it a convention, or write "above 120%" and "maximal sprints, not set by % of FTP".
2. **Sweet spot is described as the lower end of Zone 4, but 88-90 % is Zone 3 by the same page's numbers.** `guides.ts:208` (DE `:536`): "Zone 4 (threshold): 91-105%. Sweet spot sits at the lower end, around 88-94%." With Zone 3 = 76-90 %, sweet spot straddles upper Zone 3 and lower Zone 4. That is how its originators describe it ("between upper zone 3 (tempo) and lower zone 4 (threshold)", FasCat [A]; "the upper end of tempo running into the low end of your threshold", TrainerRoad [V]).
3. **Ramp test: "final minute" vs "best one-minute power".** `guides.ts:185` (DE `:513`) says "about 0.75 of the final minute", `:196` (DE `:524`) says "75% of your best one-minute power". Zwift and TrainerRoad both use the best one-minute power, and TrainerRoad states explicitly "not your last one-minute power" [V]. Use "best one-minute power" in both places.
4. **8-minute test: average vs higher effort.** `guides.ts:197` (DE `:525`) says "average multiplied by about 0.90". The test's author uses the higher of the two efforts: "CTS Coaches multiply the higher of an athlete's two average power outputs from the 8-minute efforts by .90" [A, Carmichael]. Some apps average the two. If the calculator follows CTS, the guide should say "the higher of the two".
5. **The ENDURE app uses a different 7-zone model from the website.** `lib/core/constants/app_constants.dart:81-120` implements the TrainerRoad model: Z1 ≤ 54 %, Z2 55-75 %, Z3 76-87 %, Z4 sweet spot 88-94 %, Z5 threshold 95-105 %, Z6 VO2max 106-120 %, Z7 > 120 %. The website guide uses Coggan (Z4 = threshold 91-105 %, Z5 = VO2max). A rider who compares the calculator with the app sees "Zone 4" mean two different things. Open question below.
6. **App HR zones and HRmax default.** `app_constants.dart:122-157` uses a gapped %HRmax model (50-60, 65-75, 83-87, 89-94, ≥ 95 %, credited to procyclingcoaching.com [F]). Onboarding estimates HRmax as `226 - age` for women and `220 - age` for men (`lib/features/onboarding/presentation/widgets/ignition/body_step.dart:178`). No peer-reviewed source supports 226 − age; the largest women-only cohort found the opposite direction, 206 − 0.88 × age (Gulati 2010 [P]), and Tanaka 2001 found no sex difference [P].
7. **App VO2max path differs from the recommended calculator formula.** `supabase/supabase/functions/process_single_activity/vo2max-estimator.ts:54-147` uses the ACSM equation `10.8 × P / kg + 7` with P either extrapolated from the HR-power regression to HRmax or taken as 5-min power ÷ 1.09 ("5-min power ≈ 109% of P(VO2Max)", no source in the code). For 300 W at 75 kg the app's peak path gives 46.6 mL/kg/min; Sitko 2022 gives 52.1. Open question below.
8. **Zone 2 heart rate in the guide is consistent.** `guides.ts:253` says "roughly 60 to 75% of maximum". Coggan's Level 2 is 69-83 % of LTHR; with LTHR at about 90 % of HRmax that is 62-75 % of HRmax, and the device convention puts Zone 2 at 60-70 %. No change needed, but it is a rule of thumb.
9. **Consistent:** Zones 1-5 in the guide match Coggan exactly; 20-min × 0.95 and ramp × 0.75 match the literature and vendors; the app's FTP candidate uses 20-min × 0.95 or the 60-min best (`best_efforts_detail_screen.dart:588-594`).

---

## 1. FTP and power zones

### 1.1 Definition

FTP is "the highest power output a cyclist can maintain in a quasi-steady state for approximately 60 min" (Borszcz et al. 2018, Int J Sports Med 39(10):737-742, doi:10.1055/s-0044-101546) [P]. The site's guide uses the same definition (`guides.ts:189`).

### 1.2 FTP from a test

| Test | Formula | Source | Quality |
|---|---|---|---|
| 60-min time trial | FTP = mean power × 1.00 | definition above | [P] |
| 20-min time trial | FTP = mean power × 0.95 | Allen & Coggan, *Training and Racing with a Power Meter* (VeloPress); the factor is stated and tested in every validation study below | [B] + [P] |
| Ramp test (Zwift) | FTP = best 1-min power × 0.75; steps +20 W per minute, "Ramp Test Lite" +10 W per minute | Zwift, "How to Measure Your Cycling Fitness Effectively", 2025-07-03 ([link](https://www.zwift.com/eu/news/32912-how-to-measure-your-cycling-fitness-effectively)) | [V] |
| Ramp test (TrainerRoad) | "We take 75% of your best one-minute power"; "based on your best one-minute power, not your last one-minute power"; small deduction if above target in the final minute | TrainerRoad support, Ramp Test FAQs ([link](https://support.trainerroad.com/hc/en-us/articles/360006903031-Ramp-Test-FAQs)) | [V] |
| Ramp test (Wahoo SYSTM) | Half Monty = ramp test plus a 20-min HR-constrained effort; FTP derived from the HR-power relationship, no fixed published ratio | Wahoo support article 4404067414418 (blocked our fetcher, 403; content seen via search snippets only) | [V], unverified |
| 8-min test (CTS) | 2 × 8 min all-out, 10 min easy between; threshold = higher of the two averages × 0.90 | Carmichael, "CTS Field Test: Why Eight Minutes, Not 20?", trainright.com, updated 2025-03-07 ([link](https://trainright.com/cts-field-test-why-eight-minutes-not-20/)); the multiply-the-higher wording is from CTS's own test page as returned by search | [A] |

Ramp tests are 1-minute steps, so "best 1-min power" normally is the last fully completed step, but a partial final step can lower or blend it (Zwift forum [F]). Compute it as the best rolling 60 s mean, which is what both vendors describe.

**Validity of the 20-min × 0.95 rule (all [P]):**

- Borszcz et al. 2019, IJSPP 14(8):1029-1035, doi:10.1123/ijspp.2018-0572. n = 15 trained/well-trained. FTP vs MLSS: bias ± 95 % LoA 1.4 % ± 9.2 %, typical error 4.7 %, r = .91. Trained group ± 11.8 %, well-trained ± 7.4 %. Conclusion: usable to estimate MLSS.
- Borszcz et al. 2018, Int J Sports Med 39(10):737-742. n = 23. FTP20, FTP60 and individual anaerobic threshold not different on average, but limits of agreement from [−40 to 32 W] to [−62 to 60 W]. Time to exhaustion at FTP20 = 50.9 ± 15.7 min. "should not be used interchangeably on an individual basis".
- Valenzuela et al. 2018, IJSPP 13(10):1293-1298, doi:10.1123/ijspp.2018-0008. n = 20 men. FTP vs lactate threshold LoA −2.4 % (11.5 %), r = .95. Trained (> 4.5 W/kg peak): LoA 2.1 % (7.8 %). Recreational (< 4.5 W/kg peak): FTP significantly lower than LT, LoA −6.5 % (8.3 %). Bias grows as fitness falls (r = .77).
- Inglis et al. 2020, IJSPP 15(4):541-547, doi:10.1123/ijspp.2019-0214. n = 18. Power at MLSS = 93.1 % (5.1 %) of FTP95 % and 88.5 % (4.8 %) of the raw 20-min power; FTP95 % did not track a 12 W training gain in MLSS.
- Lillo-Beviá et al. 2022, J Strength Cond Res 36(1):167-173, doi:10.1519/jsc.0000000000003403. n = 11. MLSS vs 20-min × 0.95: bias 12 ± 7 W. Best individual factor 91 %; regression MLSS = 0.7488 × TT20 + 43.24 (bias 0 ± 5 W). TT20 repeatability SEM ± 3 W.
- MacInnis et al. 2019, IJSPP 14(1):38-45, doi:10.1123/ijspp.2018-0100. n = 8, VO2max 71 mL/kg/min. 20-min TT 342-344 W, 60-min TT 309 W (ratio ≈ 0.90); 20-min TT typical error 4.6 W, ICC .99; R² with 60-min power .92.
- Barranco-Gil et al. 2020, IJSPP 15(7):1047-1051, doi:10.1123/ijspp.2019-0402. FTP correlated with the respiratory compensation point (r = .86-.93) but sat 57-60 W below it.

**8-min test validity:** Gavin et al. 2012, J Strength Cond Res 26(2):416-421, doi:10.1519/jsc.0b013e318220b4eb [P]: n = 7; FTP from the 8-min test (× 0.90) equalled power at a 4.0 mmol/L lactate but exceeded the LT(Δ1) threshold. CTS cites Klika et al. 2007 (field-test power 7.5 % above lab LT) [A, study not read].

**Ramp test validity:** no peer-reviewed study validating the 0.75 factor was found. Both vendors and Zwift Insider note it overestimates FTP for riders with a strong anaerobic capacity [V/F].

### 1.3 Coggan power levels (recommended zone model)

Source: Andrew Coggan, "Power Training Levels", TrainingPeaks, published 2016-04-29 ([link](https://www.trainingpeaks.com/learn/articles/power-training-levels/)) [A]. Same model as Allen & Coggan's book.

| Level | Name | Average power, % FTP | Average HR, % LTHR | RPE (CR10) |
|---|---|---|---|---|
| 1 | Active Recovery | < 55 | < 68 | < 2 |
| 2 | Endurance | 56-75 | 69-83 | 2-3 |
| 3 | Tempo | 76-90 | 84-94 | 3-4 |
| 4 | Lactate Threshold | 91-105 | 95-105 | 4-5 |
| 5 | VO2max | 106-120 | > 106 | 6-7 |
| 6 | Anaerobic Capacity | > 121 | N/A | > 7 |
| 7 | Neuromuscular Power | N/A | N/A | maximal |

Footnotes on the page: Level 4 HR "may not be achieved during initial phases of effort(s)"; Level 5 HR may not reach the value because of HR response lag and the ceiling of HRmax.

Variants of the same model, for awareness:

- Friel publishes it as Z1 < 55, Z2 55-74, Z3 75-89, Z4 90-104, Z5 105-120, Z6 > 120 % FTP, credited to Allen & Coggan (Friel, "Quick Guide to Setting Zones", TrainingPeaks, 2012-05-04, [link](https://www.trainingpeaks.com/learn/articles/joe-friel-s-quick-guide-to-setting-zones/)) [A]. Same physiology, boundaries shifted by 1 %.
- intervals.icu caps Zone 6 at 150 % and puts Zone 7 above it [F]; TrainingPeaks' calculator stops at Zone 6 [V].

**Implementation (our convention, to make the boundaries contiguous):** upper bounds at 55, 75, 90, 105, 120 % FTP. Zone n upper watt = round(FTP × upper %), half up; zone n+1 starts at that value + 1 W. Zone 6 has no upper bound; if a display needs one, use 150 % and label it a convention. Zone 7 is "maximal sprint, above Zone 6 in practice" with no % threshold.

### 1.4 Sweet spot

| Source | Range, % FTP | Quality |
|---|---|---|
| Frank Overton, FasCat (coined the term in January 2005, per his article) | 84-97 | [A] ([link](https://fascatcoaching.com/blogs/training-tips/sweet-spot-training/)) |
| TrainerRoad | 88-94 | [V] ([link](https://www.trainerroad.com/sweet-spot-training)) |
| TrainingPeaks plan "Sweet Spot Build 8 LITE" | 88-94 | [V] |
| Hunter Allen / Peaks Coaching Group plan | 88-93 | [V] |
| BikeRadar quoting Luke Rowe on Coggan's approach | 88-93 | [F] |

Recommendation: keep 88-94 % (matches the guide, TrainerRoad and the ENDURE app's `sweet_spot` band in `supabase/.../_shared/intensity_bands.ts`). Show it as an overlay that spans upper Zone 3 and lower Zone 4, not as a zone of its own in the Coggan table.

### 1.5 Seiler three-zone (polarized) mapping

Physiologically, zone 1 is below VT1/LT1, zone 2 between VT1 and VT2, zone 3 above VT2; Seiler & Kjerland 2006 used ≤ 2.0 mM, 2-4 mM and > 4 mM lactate as the session check (Scand J Med Sci Sports 16(1):49-56, doi:10.1111/j.1600-0838.2004.00418.x) [P]. Seiler 2010 (IJSPP 5(3):276-291) describes the ~80 % low / ~20 % high distribution [P].

There is no peer-reviewed % FTP mapping. The practical one intervals.icu uses for its polarization index is "S1 = Z1+Z2, S2 = Z3+Z4, S3 = Z5+" on Coggan-style zones (developer post, [forum](https://forum.intervals.icu/t/polarization-index-added/49877)) [F], i.e. S1 ≤ 75 %, S2 76-105 %, S3 > 105 % FTP. Polarization index formula: PI = log10(Z1 / (Z2 × Z3) × 100) with time shares in %, PI = 0 if Z3 = 0, not valid if Z3 > Z1, PI > 2 = polarized (Treff et al. 2019, Front Physiol, doi:10.3389/fphys.2019.00707) [P]. If we offer the mapping, the page has to say that LT1 can sit well above or below 75 % FTP; the zone 2 guide already says so (`guides.ts:245, 295`).

### 1.6 Input ranges

- FTP: accept 50-600 W; warn above 500 W (6.6 W/kg × 75 kg ≈ 495 W is the men's world-champion anchor in Coggan's profile).
- 20-min power 50-650 W; best 1-min ramp power 80-900 W; 8-min power 60-700 W.
- Weight (for W/kg display): 30-150 kg.

### 1.7 Caveats to show on the page

- FTP from any short test is an estimate. In trained cyclists the 20-min rule lands within roughly ±9-12 % of a lab threshold for 95 % of riders; in recreational riders it reads low (Valenzuela 2018, Borszcz 2019).
- Many riders cannot hold their test FTP for a full hour (mean time to exhaustion 51 ± 16 min in Borszcz 2018).
- The ramp test can overestimate FTP for riders with strong short-duration power.
- Zones are a convention that "works well for most riders" (the guide's own wording); LT1 and LT2 differ between riders with the same FTP.

### 1.8 Test cases

| Input | Expected |
|---|---|
| 20-min mean 280 W | FTP 266 W |
| Ramp, best 60 s 360 W | FTP 270 W |
| 8-min efforts 300 W and 290 W (CTS) | FTP 270 W (averaging method: 265.5 W) |
| 60-min mean 255 W | FTP 255 W |
| FTP 250 W, Coggan zones | raw bounds 137.5 / 187.5 / 225 / 262.5 / 300 (/ 375); displayed: Z1 0-138, Z2 139-188, Z3 189-225, Z4 226-263, Z5 264-300, Z6 ≥ 301 (Z6 301-375 if capped at 150 %) |
| FTP 200 W, Coggan zones | Z1 0-110, Z2 111-150, Z3 151-180, Z4 181-210, Z5 211-240, Z6 ≥ 241 |
| FTP 287 W, Coggan zones (rounding check) | raw 157.85 / 215.25 / 258.3 / 301.35 / 344.4; displayed Z1 0-158, Z2 159-215, Z3 216-258, Z4 259-301, Z5 302-344, Z6 ≥ 345 |
| FTP 250 W, sweet spot 88-94 % | 220-235 W |
| FTP 287 W, sweet spot | 253-270 W (252.56 and 269.78 rounded) |
| FTP 250 W, Seiler mapping | S1 0-188, S2 189-263, S3 ≥ 264 |
| FTP 250 W, ENDURE app model (for comparison) | raw 135 / 187.5 / 217.5 / 235 / 262.5 / 300 |

---

## 2. W/kg and rider classification

### 2.1 Coggan power profile (recommended)

Primary source: Andrew Coggan, "Creating Your Power Profile", TrainingPeaks, published 2008-10-10, updated 2026-04-08 ([link](https://www.trainingpeaks.com/learn/articles/power-profiling/)) [A]. The table is published only as an image ([PowerProfile.png](https://wpassets.trainingpeaks.com/wp-content/uploads/2018/02/28142846/PowerProfile.png), uploaded 2018); values below were read from it and then reproduced exactly by the formula in 2.2 (maximum difference 0.00001 on every checked row). Coggan's method: he "anchored" the top and bottom of each column on the performance of world champions and of untrained people, then cross-checked the intermediate values against available data. He also writes that category-based values "would seem to have limited practical use" (the profile is meant to compare a rider's durations with each other).

Anchors (W/kg):

| | Men 5 s | Men 1 min | Men 5 min | Men FT | Women 5 s | Women 1 min | Women 5 min | Women FT |
|---|---|---|---|---|---|---|---|---|
| World champion / world record holder (row 0) | 25.18 | 11.50 | 7.60 | 6.60 | 19.42 | 9.29 | 6.74 | 5.69 |
| Average untrained (row 46) | 11.26 | 6.10 | 2.74 | 2.22 | 9.29 | 5.03 | 2.26 | 1.83 |
| Bottom of chart (row 56) | 8.23 | 4.93 | 1.68 | 1.27 | 7.09 | 4.10 | 1.29 | 0.99 |

FT is functional threshold power. The book places categories next to rows, commonly reported as World class (international pro), Exceptional (domestic pro), Excellent (Cat 1), Very good (Cat 2), Good (Cat 3), Moderate (Cat 4), Fair (Cat 5), Untrained/Novice; the TrainingPeaks image uses World class, Exceptional, Excellent, Very good, Good, Moderate, Fair, Novice 2, Novice 1 and shows no race categories. The race-category mapping was not verified against the book.

**Older version.** Coggan's own spreadsheet `powerprofile-allrounder-v4.xls` (author Andrew R. Coggan, last saved 2005-12-02, linked from the same article) has a different top row: men 5 s 24.04, FT 6.40; women 5 min 6.61; 47 steps instead of 46 to the identical untrained row. Several third-party copies mix the two versions. Use the current (2018 image) anchors.

### 2.2 The table is linear, so compute it

For column c and row i = 0…56:

```
value(i, c) = top[c] − i × (top[c] − untrained[c]) / 46
```

with `top` and `untrained` from the anchor table above. Category brackets on the image span 9 rows each and overlap by 3 rows: World class rows 0-8, Exceptional 6-14, Excellent 12-20, Very good 18-26, Good 24-32, Moderate 30-38, Fair 36-44, Novice 2 42-50, Novice 1 48-56. The middle row of each overlap (rows 7, 13, 19, 25, 31, 37, 43, 49) is printed bold on the image.

**Proposed single-label rule (our interpretation, not Coggan's):** a value ≥ the bold row belongs to the higher category. Use the unrounded formula values; rounding the boundaries to 2 decimals changes results at the edges (see test cases).

| Boundary (bold row) | M 5 s | M 1 min | M 5 min | M FT | W 5 s | W 1 min | W 5 min | W FT |
|---|---|---|---|---|---|---|---|---|
| World class ≥ (row 7) | 23.061739 | 10.678261 | 6.860435 | 5.933478 | 17.878478 | 8.641739 | 6.058261 | 5.102609 |
| Exceptional ≥ (row 13) | 21.246087 | 9.973913 | 6.226522 | 5.362174 | 16.557174 | 8.086087 | 5.473913 | 4.599130 |
| Excellent ≥ (row 19) | 19.430435 | 9.269565 | 5.592609 | 4.790870 | 15.235870 | 7.530435 | 4.889565 | 4.095652 |
| Very good ≥ (row 25) | 17.614783 | 8.565217 | 4.958696 | 4.219565 | 13.914565 | 6.974783 | 4.305217 | 3.592174 |
| Good ≥ (row 31) | 15.799130 | 7.860870 | 4.324783 | 3.648261 | 12.593261 | 6.419130 | 3.720870 | 3.088696 |
| Moderate ≥ (row 37) | 13.983478 | 7.156522 | 3.690870 | 3.076957 | 11.271957 | 5.863478 | 3.136522 | 2.585217 |
| Fair ≥ (row 43) | 12.167826 | 6.452174 | 3.056957 | 2.505652 | 9.950652 | 5.307826 | 2.552174 | 2.081739 |
| Novice 2 ≥ (row 49) | 10.352174 | 5.747826 | 2.423043 | 1.934348 | 8.629348 | 4.752174 | 1.967826 | 1.578261 |
| Novice 1 | below row 49 | | | | | | | |

Above row 0: still World class, but show "above the world-record anchor, check your input". Below row 56: Novice 1.

<details>
<summary>Full table, all 57 rows (W/kg, rounded to 2 decimals for reading; compute from the formula)</summary>

| Row | M 5s | M 1min | M 5min | M FT | W 5s | W 1min | W 5min | W FT |
|---|---|---|---|---|---|---|---|---|
| 0 | 25.18 | 11.50 | 7.60 | 6.60 | 19.42 | 9.29 | 6.74 | 5.69 |
| 1 | 24.88 | 11.38 | 7.49 | 6.50 | 19.20 | 9.20 | 6.64 | 5.61 |
| 2 | 24.57 | 11.27 | 7.39 | 6.41 | 18.98 | 9.10 | 6.55 | 5.52 |
| 3 | 24.27 | 11.15 | 7.28 | 6.31 | 18.76 | 9.01 | 6.45 | 5.44 |
| 4 | 23.97 | 11.03 | 7.18 | 6.22 | 18.54 | 8.92 | 6.35 | 5.35 |
| 5 | 23.67 | 10.91 | 7.07 | 6.12 | 18.32 | 8.83 | 6.25 | 5.27 |
| 6 | 23.36 | 10.80 | 6.97 | 6.03 | 18.10 | 8.73 | 6.16 | 5.19 |
| 7 | 23.06 | 10.68 | 6.86 | 5.93 | 17.88 | 8.64 | 6.06 | 5.10 |
| 8 | 22.76 | 10.56 | 6.75 | 5.84 | 17.66 | 8.55 | 5.96 | 5.02 |
| 9 | 22.46 | 10.44 | 6.65 | 5.74 | 17.44 | 8.46 | 5.86 | 4.93 |
| 10 | 22.15 | 10.33 | 6.54 | 5.65 | 17.22 | 8.36 | 5.77 | 4.85 |
| 11 | 21.85 | 10.21 | 6.44 | 5.55 | 17.00 | 8.27 | 5.67 | 4.77 |
| 12 | 21.55 | 10.09 | 6.33 | 5.46 | 16.78 | 8.18 | 5.57 | 4.68 |
| 13 | 21.25 | 9.97 | 6.23 | 5.36 | 16.56 | 8.09 | 5.47 | 4.60 |
| 14 | 20.94 | 9.86 | 6.12 | 5.27 | 16.34 | 7.99 | 5.38 | 4.52 |
| 15 | 20.64 | 9.74 | 6.02 | 5.17 | 16.12 | 7.90 | 5.28 | 4.43 |
| 16 | 20.34 | 9.62 | 5.91 | 5.08 | 15.90 | 7.81 | 5.18 | 4.35 |
| 17 | 20.04 | 9.50 | 5.80 | 4.98 | 15.68 | 7.72 | 5.08 | 4.26 |
| 18 | 19.73 | 9.39 | 5.70 | 4.89 | 15.46 | 7.62 | 4.99 | 4.18 |
| 19 | 19.43 | 9.27 | 5.59 | 4.79 | 15.24 | 7.53 | 4.89 | 4.10 |
| 20 | 19.13 | 9.15 | 5.49 | 4.70 | 15.02 | 7.44 | 4.79 | 4.01 |
| 21 | 18.83 | 9.03 | 5.38 | 4.60 | 14.80 | 7.35 | 4.69 | 3.93 |
| 22 | 18.52 | 8.92 | 5.28 | 4.51 | 14.58 | 7.25 | 4.60 | 3.84 |
| 23 | 18.22 | 8.80 | 5.17 | 4.41 | 14.36 | 7.16 | 4.50 | 3.76 |
| 24 | 17.92 | 8.68 | 5.06 | 4.31 | 14.13 | 7.07 | 4.40 | 3.68 |
| 25 | 17.61 | 8.57 | 4.96 | 4.22 | 13.91 | 6.97 | 4.31 | 3.59 |
| 26 | 17.31 | 8.45 | 4.85 | 4.12 | 13.69 | 6.88 | 4.21 | 3.51 |
| 27 | 17.01 | 8.33 | 4.75 | 4.03 | 13.47 | 6.79 | 4.11 | 3.42 |
| 28 | 16.71 | 8.21 | 4.64 | 3.93 | 13.25 | 6.70 | 4.01 | 3.34 |
| 29 | 16.40 | 8.10 | 4.54 | 3.84 | 13.03 | 6.60 | 3.92 | 3.26 |
| 30 | 16.10 | 7.98 | 4.43 | 3.74 | 12.81 | 6.51 | 3.82 | 3.17 |
| 31 | 15.80 | 7.86 | 4.32 | 3.65 | 12.59 | 6.42 | 3.72 | 3.09 |
| 32 | 15.50 | 7.74 | 4.22 | 3.55 | 12.37 | 6.33 | 3.62 | 3.00 |
| 33 | 15.19 | 7.63 | 4.11 | 3.46 | 12.15 | 6.23 | 3.53 | 2.92 |
| 34 | 14.89 | 7.51 | 4.01 | 3.36 | 11.93 | 6.14 | 3.43 | 2.84 |
| 35 | 14.59 | 7.39 | 3.90 | 3.27 | 11.71 | 6.05 | 3.33 | 2.75 |
| 36 | 14.29 | 7.27 | 3.80 | 3.17 | 11.49 | 5.96 | 3.23 | 2.67 |
| 37 | 13.98 | 7.16 | 3.69 | 3.08 | 11.27 | 5.86 | 3.14 | 2.59 |
| 38 | 13.68 | 7.04 | 3.59 | 2.98 | 11.05 | 5.77 | 3.04 | 2.50 |
| 39 | 13.38 | 6.92 | 3.48 | 2.89 | 10.83 | 5.68 | 2.94 | 2.42 |
| 40 | 13.08 | 6.80 | 3.37 | 2.79 | 10.61 | 5.59 | 2.84 | 2.33 |
| 41 | 12.77 | 6.69 | 3.27 | 2.70 | 10.39 | 5.49 | 2.75 | 2.25 |
| 42 | 12.47 | 6.57 | 3.16 | 2.60 | 10.17 | 5.40 | 2.65 | 2.17 |
| 43 | 12.17 | 6.45 | 3.06 | 2.51 | 9.95 | 5.31 | 2.55 | 2.08 |
| 44 | 11.87 | 6.33 | 2.95 | 2.41 | 9.73 | 5.22 | 2.45 | 2.00 |
| 45 | 11.56 | 6.22 | 2.85 | 2.32 | 9.51 | 5.12 | 2.36 | 1.91 |
| 46 | 11.26 | 6.10 | 2.74 | 2.22 | 9.29 | 5.03 | 2.26 | 1.83 |
| 47 | 10.96 | 5.98 | 2.63 | 2.12 | 9.07 | 4.94 | 2.16 | 1.75 |
| 48 | 10.65 | 5.87 | 2.53 | 2.03 | 8.85 | 4.84 | 2.07 | 1.66 |
| 49 | 10.35 | 5.75 | 2.42 | 1.93 | 8.63 | 4.75 | 1.97 | 1.58 |
| 50 | 10.05 | 5.63 | 2.32 | 1.84 | 8.41 | 4.66 | 1.87 | 1.49 |
| 51 | 9.75 | 5.51 | 2.21 | 1.74 | 8.19 | 4.57 | 1.77 | 1.41 |
| 52 | 9.44 | 5.40 | 2.11 | 1.65 | 7.97 | 4.47 | 1.68 | 1.33 |
| 53 | 9.14 | 5.28 | 2.00 | 1.55 | 7.75 | 4.38 | 1.58 | 1.24 |
| 54 | 8.84 | 5.16 | 1.89 | 1.46 | 7.53 | 4.29 | 1.48 | 1.16 |
| 55 | 8.54 | 5.04 | 1.79 | 1.36 | 7.31 | 4.20 | 1.38 | 1.07 |
| 56 | 8.23 | 4.93 | 1.68 | 1.27 | 7.09 | 4.10 | 1.29 | 0.99 |

</details>

### 2.3 Other classification sources

- **Garmin "FTP Ratings"** (W/kg, credited to Allen & Coggan, VeloPress 2010) [V], [link](https://www8.garmin.com/manuals/webhelp/GUID-C144B465-A0C8-4FE9-AFE6-41A3FE3F1D9A/EN-US/GUID-1F58FA8E-09FF-4E51-B9B4-C4B83ED1D6CE.html): men Superior ≥ 5.05, Excellent 3.93-5.04, Good 2.79-3.92, Fair 2.23-2.78, Untrained < 2.23; women Superior ≥ 4.30, Excellent 3.33-4.29, Good 2.36-3.32, Fair 1.90-2.35, Untrained < 1.90. A five-band grouping by Garmin; these cut-offs do not match rows of either Coggan version, so do not mix them with 2.2.
- **Professional reference values** [P]:
  - Valenzuela et al. 2022, IJSPP 17(5):701-710, doi:10.1123/ijspp.2021-0263: record power profile of 144 male pros (ProTeam 46, WorldTour 98; 129,262 files). Numbers are in the full text only (paywalled, not read).
  - Mateo-March et al. 2022, IJSPP 17(5):682-686, doi:10.1123/ijspp.2021-0372: 44 female pros, mean (SD) 5 s 15.3 (1.8), 1 min 8.4 (0.8), 10 min 5.2 (0.5), 60 min 4.2 (0.4) W/kg. Sits between Coggan's Excellent and World-class bands, which is a useful plausibility check.
  - Mateo-March et al. 2022, IJSPP 17(6):926-931: pro record power drops 1.6-3.0 % after 15 kJ/kg of work and 6.0-9.7 % after 45 kJ/kg; fresh-vs-fatigued matters for any classification.
  - Pinot & Grappe 2011, Int J Sports Med 32(11):839-844, doi:10.1055/s-0031-1279773: introduces the record power profile (9 pros, 8 elites, a season of SRM data); concept paper, no amateur norms.
- **Research classification frameworks** [P]: De Pauw et al. 2013 (IJSPP 8(2):111-122, men, performance levels 1-5 by relative VO2max and peak power) and Decroix et al. 2016 (IJSPP 11(2):204-213, women). Their cut-off tables are in the paywalled full texts and were **not verified**; do not publish values from secondary copies. McKay et al. 2022 (IJSPP 17(2):317-331) offers a six-tier framework (sedentary to world class) based on training volume and performance.
- **Platform population data** (intervals.icu, Strava, Zwift): no published method or sampling description found; self-selected users. Not suitable as a public norm.

### 2.4 Input ranges

Weight 30-150 kg. Power per duration: 5 s up to 2,500 W, 1 min up to 1,200 W, 5 min up to 700 W, FTP up to 600 W. Warn when W/kg exceeds the row-0 anchor of the chosen sex and duration.

### 2.5 Caveats to show on the page

- The table was built by anchoring on world champions and untrained people and interpolating linearly; it is not a population survey.
- Categories overlap on purpose; one number can fit two labels.
- Values are bests from a rested state; after hours of riding they fall (Mateo-March 2022).
- Indoor and outdoor power, and different power meters, can differ by a few percent.

### 2.6 Test cases

| Input | Expected |
|---|---|
| Man, 270 W FTP, 75 kg | 3.60 W/kg → Moderate (Good starts at 3.648261) |
| Man, FT 4.00 W/kg | Good |
| Man, FT 3.648261 W/kg (exact boundary) | Good; with boundaries rounded to 3.65 it would wrongly read Moderate |
| Man, FT 2.22 W/kg (untrained anchor) | Novice 2 |
| Man, FT 5.50 W/kg | Exceptional |
| Woman, FT 3.00 W/kg | Moderate |
| Woman, FT 4.00 W/kg | Very good |
| Man, 5 min 4.50 W/kg | Good |
| Woman, 5 min 5.50 W/kg | Exceptional |
| Formula check | value(1, M FT) = 6.504783; value(31, W FT) = 3.088696; value(56, M 1 min) = 4.926087 |

---

## 3. Heart-rate zones

### 3.1 HRmax estimation

| Formula | Derivation | Error | Source |
|---|---|---|---|
| Fox: 220 − age | Not a regression on original data; drawn from about 11 earlier references (Fox, Naughton & Haskell 1971) | not reported by the authors; underestimates HRmax in older adults (Tanaka 2001, Nes 2013) | history per Robergs & Landwehr 2002, JEPonline 5(2):1-10 [P, not read in full] |
| Tanaka: 208 − 0.7 × age | Meta-analysis of 351 studies, 492 groups, 18,712 subjects (r = −0.90); lab cross-validation in 514 healthy adults gave 209 − 0.7 × age | no difference between men and women or with activity level; individual SD not in the abstract | Tanaka, Monahan & Seals 2001, J Am Coll Cardiol 37(1):153-156, doi:10.1016/s0735-1097(00)01054-8 [P] |
| Gellish: 207 − 0.7 × age | Longitudinal, 132 people, 908 maximal tests over 25 years, linear mixed model | P < 0.001; the "±5-8 bpm" often quoted was **not** found in the abstract | Gellish et al. 2007, Med Sci Sports Exerc 39(5):822-829, doi:10.1097/mss.0b013e31803349c6 [P] |
| Nes: 211 − 0.64 × age | HUNT Fitness Study, 3,320 healthy men and women with verified maximal effort | **SEE 10.8 bpm**; no interaction with sex, activity, VO2max or BMI; older formulas underestimated HRmax above age 30 | Nes et al. 2013, Scand J Med Sci Sports 23(6):697-704, doi:10.1111/j.1600-0838.2012.01445.x [P] |
| Gulati (women): 206 − 0.88 × age | 5,437 asymptomatic women, mean age 52 ± 11, treadmill | "the traditional male-based calculation overestimates the maximum HR for age in women" | Gulati et al. 2010, Circulation 122(2):130-137, doi:10.1161/circulationaha.110.939249 [P] |

Further validation [P]:

- Shookster et al. 2020, Int J Exerc Sci 13(7):1242-1250 (99 treadmill tests, 8 equations): wide limits of agreement for all; "All equations used in this study show poor agreement"; Fox had the least proportional bias.
- Roy & McCrory 2015, Int J Exerc Sci 8(4):318-330 (52 people aged 18-25): 208 − 0.7 × age had the smallest residuals of three equations.
- Shargal et al. 2015, J Sports Med Phys Fitness 55(10):1207-1218 (28,137 tests): 208.609 − 0.716 × age (men), 209.273 − 0.804 × age (women).
- ACSM position stand: the newer equations "are purported to be superior to the commonly used equation of 220 − age", but "further study in diverse populations ... is needed before one or more can be recommended for universal application. Direct measurements of HR ... are recommended" (Garber et al. 2011, Med Sci Sports Exerc 43(7):1334-1359, doi:10.1249/MSS.0b013e318213fefb) [O].
- **Cycling-specific:** "the same athlete can have ~5% higher HRmax in running compared to cycling" (Olympiatoppen I-scale 2024, citing Millet et al. 2009) [O]. All the formulas above come mostly from treadmill tests, so they tend to overestimate cycling HRmax.

**Recommendation:** ask for a measured HRmax first (highest value seen in a hard race or an all-out effort; Olympiatoppen's test is 3 × 3 min with 2 min easy between, the last interval to exhaustion). Default estimate: Tanaka (largest evidence base, no sex term needed). Offer Fox, Gellish, Nes and Gulati as alternatives. Always show the estimate as "about ±11 bpm for an individual" (Nes SEE).

### 3.2 Zones from %HRmax

| Model | Z1 | Z2 | Z3 | Z4 | Z5 | Source |
|---|---|---|---|---|---|---|
| Device convention (Garmin, Polar) | 50-60 % | 60-70 % | 70-80 % | 80-90 % | 90-100 % | Garmin Edge manual "Heart Rate Zone Calculations" ([link](https://www8.garmin.com/manuals/webhelp/edge520/EN-US/GUID-A8716C0B-B267-4C42-B45F-B9C7928BCA19.html)) [V] |
| Olympiatoppen I-scale (I-1…I-5) | ~55-72 %, lactate < 1.5 mmol/L | ~72-82 %, ~1.0-2.0 | ~82-87 %, ~1.5-3.5 | ~87-92 % | ~92-100 % | Olympiatoppen, "Intensity Scale", version 2 (2024) ([PDF](https://olt-skala.nif.no/olt_2024_en.pdf)) [O]; "serves as guidance and is not meant to be applied rigidly" |
| ACSM intensity classes | very light < 57 % | light 57-63 % | moderate 64-76 % | vigorous 77-95 % | near-maximal ≥ 96 % | Garber et al. 2011, Table 5 [O] |

ACSM Table 5 in full (Garber 2011): very light < 30 % HRR / < 57 % HRmax / < 37 % VO2max / RPE < 9; light 30-39 / 57-63 / 37-45 / RPE 9-11; moderate 40-59 / 64-76 / 46-63 / RPE 12-13; vigorous 60-89 / 77-95 / 64-90 / RPE 14-17; near-maximal to maximal ≥ 90 / ≥ 96 / ≥ 91 / RPE ≥ 18. The position stand adds that no study has compared all methods, so one method "cannot be assumed" equivalent to another. This is a health-fitness scale, not a training-zone model.

Meixner et al. 2025 (Transl Sports Med, doi:10.1155/tsm2/2008291, 50 cyclists) [P]: fixed %HRmax markers for zone 2 "exhibited wide individual differences" (CV 6-29 % across markers); VT1 and FatMax aligned best.

### 3.3 Karvonen (heart-rate reserve)

```
target HR = HRrest + p × (HRmax − HRrest)
```

Karvonen, Kentala & Mustala 1957, Ann Med Exp Biol Fenn 35(3):307-315 [P, original not read]. ACSM treats %HRR as roughly equivalent to %VO2 reserve and lists its intensity bands in HRR (Table 5 above). Resting HR: measured lying down after waking. For a 5-zone HRR display the 50/60/70/80/90 % convention is common (devices offer it) but has no stronger source than the device convention.

### 3.4 Zones from LTHR

**Finding LTHR (Friel):** 30-min solo time trial ridden "as if it was a race for the entire 30 minutes"; lap at 10 min; average HR of the last 20 min ≈ LTHR (Friel, TrainingPeaks 2012) [A].

**Friel cycling HR zones** [A]:

| Zone | % LTHR |
|---|---|
| 1 | < 81 % |
| 2 | 81-89 % |
| 3 | 90-93 % |
| 4 | 94-99 % |
| 5a | 100-102 % |
| 5b | 103-106 % |
| 5c | > 106 % |

**Coggan HR levels** (from the table in 1.3) [A]: L1 < 68 %, L2 69-83 %, L3 84-94 %, L4 95-105 %, L5 > 106 % LTHR. These pair one-to-one with power Levels 1-5, so "Zone 2" means the same intensity in the power and the HR calculator.

intervals.icu reportedly uses "Joe Friel Bike (7)" as its default [F].

### 3.5 Recommendation

- LTHR known: default to **Coggan HR levels** for consistency with the power calculator and the guides; offer Friel as an option (it is the more widely used cycling HR model). Decide in the open questions.
- Only HRmax known (measured or estimated): **device convention 50/60/70/80/90 %**, because it is what riders see on their watch and it agrees with the guide's "zone 2 ≈ 60-75 %"; offer the Olympiatoppen scale as the athlete option.
- Resting HR given: offer Karvonen.
- Inputs: age 18-90 (Gulati: women ≥ 35 in the cohort); HRmax 120-230 bpm; resting HR 30-100 bpm; LTHR 100-210 bpm and below HRmax; warn if LTHR / HRmax is outside about 0.80-0.95.

### 3.6 Caveats to show on the page

- Age formulas miss an individual's HRmax by about ±11 bpm (one standard error); some people are 20 bpm off.
- Cycling HRmax is often about 5 % lower than running HRmax.
- HR lags power by tens of seconds and drifts upward in heat and over long rides (`guides.ts:253` already says this); intervals shorter than a few minutes cannot be paced by HR.
- Caffeine, fatigue, illness and altitude shift HR at the same effort.

### 3.7 Test cases

| Input | Expected |
|---|---|
| Age 40 | Fox 180; Tanaka 180.0; Gellish 179.0; Nes 185.4; Gulati 170.8 |
| Age 25 | Fox 195; Tanaka 190.5; Gellish 189.5; Nes 195.0; Gulati 184.0 |
| Age 60 | Fox 160; Tanaka 166.0; Gellish 165.0; Nes 172.6; Gulati 153.2 |
| HRmax 180, device zones | 90 / 108 / 126 / 144 / 162 / 180 bpm |
| HRmax 180, Olympiatoppen | 99 / 129.6 / 147.6 / 156.6 / 165.6 / 180 bpm |
| HRmax 180, ACSM class edges | 102.6 (57 %), 115.2 (64 %), 138.6 (77 %), 172.8 (96 %) bpm |
| HRmax 180, rest 55, Karvonen | 50 % 117.5; 60 % 130.0; 70 % 142.5; 80 % 155.0; 90 % 167.5 bpm |
| LTHR 165, Friel | Z1 < 133.65; Z2 133.65-146.85; Z3 148.5-153.45; Z4 155.1-163.35; Z5a 165.0-168.3; Z5b 169.95-174.9; Z5c > 174.9 |
| LTHR 165, Coggan | L1 < 112.2; L2 113.85-136.95; L3 138.6-155.1; L4 156.75-173.25; L5 > 174.9 |

Rounding: apply the same contiguous rule as for power (upper bound rounded, next zone starts 1 bpm higher) so the gaps in the published tables (e.g. Friel 89 % → 90 %) disappear.

---

## 4. VO2max estimated from power

### 4.1 Formulas

| Formula | Input | Derivation | Accuracy | Quality |
|---|---|---|---|---|
| **Sitko 2022:** VO2max (mL/kg/min) = 16.6 + 8.87 × P5/kg | best 5-min mean power, W/kg | 46 road cyclists, age 38 ± 9, VO2max 61.1 ± 9.1; Bayesian regression | R² 95 % credibility interval .61-.77 for the 5-min test model | [P] Sitko et al. 2022, IJSPP 17(1):9-15, doi:10.1123/ijspp.2020-0923 |
| External validation of Sitko | same | 49 male cyclists, GXT + 5-min TT | predicted underestimated measured by **−6.6 mL/kg/min** (95 % CrI −8.6 to −4.7); **95 % LoA −17.2 to +3.8** (predicted − measured). The authors publish an updated equation in the full text (not read, paywalled) | [P] Borszcz et al. 2024, IJSPP 19(6):565-575, doi:10.1123/ijspp.2023-0330 |
| **ACSM leg cycling:** VO2 (mL/kg/min) = 1.8 × WR / BM + 3.5 + 3.5 | WR in kg·m/min, BM in kg | metabolic equation for steady-state submaximal work; first 3.5 = resting VO2, second 3.5 = unloaded pedalling; "generally accepted that this equation is accurate for work rates between 50 and 200 W" | in 10 men, bias 3.2 mL/kg/min, 95 % LoA −7.7 to +14.1 at submaximal steady states | [O] ACSM Guidelines (book, not read); term definitions and accuracy from Formenti et al. 2015, Physiol Rep, PMC4600374 [P] |
| ACSM in watts | W/kg | 1 W = 6.118 kg·m/min, so 1.8 × 6.118 = **11.01**; the common "10.8 × W/kg + 7" uses 1 W ≈ 6 kg·m/min | 2 % apart; implied net efficiency ≈ 26 % (1 kg·m = 9.807 J; 1 mL O2 ≈ 20.6-21.1 J) | arithmetic |
| Hawley & Noakes 1992: VO2max (L/min) = 0.01141 × Wpeak + 0.435 | peak power of an incremental test, W | 100 trained cyclists (54 m, 46 f); r = 0.97, Wpeak explained 94 % of variance | coefficients are widely quoted but **not verified** against the paper (paywalled); the abstract confirms r and n only | [P] Eur J Appl Physiol 65(1):79-83, doi:10.1007/bf01466278 |
| Storer 1990, men: VO2max (mL/min) = 10.51 × W + 6.35 × kg − 10.49 × age + 519.3 | Wmax of a 15 W/min ramp | 115 sedentary men, 20-70 y; R = 0.939, SEE 212 mL/min | "within 10 %" at 95 % confidence | [P] Med Sci Sports Exerc 22(5):704-712, doi:10.1249/00005768-199010000-00024 |
| Storer 1990, women: VO2max (mL/min) = 9.39 × W + 7.7 × kg − 5.88 × age + 136.7 | same | 116 sedentary women; R = 0.932, SEE 147 mL/min | same | [P] same |
| Denham et al. 2020 | age and FTP in W/kg | 40 trained and untrained adults; r = 0.80 | coefficients in full text only | [P] J Strength Cond Res 34(12):3489-3497 |

Hawley and Storer need peak power from a lab ramp protocol (Storer: 15 W per minute). A rider's 5-min power is lower than ramp peak power, so feeding 5-min power into them underestimates. Sitko is the only one built for 5-min field power.

### 4.2 How other tools do it

- **intervals.icu:** Sitko 2022 on the best 5-min power; needs a true all-out 5-min effort, otherwise reads low (developer and users, [forum](https://forum.intervals.icu/t/estimated-vo2-max-calculation-based-on-5-minute-peak-power/125258)) [F].
- **Garmin (Firstbeat):** HR-power relationship during rides; needs power and HR, best after a sustained effort ≥ 20 min above 70 % HRmax with steady power (Garmin Edge manual "Tips for Cycling VO2 Max. Estimates") [V]. Firstbeat reports about 92 % accuracy, MAPE ~5 %, in 29 cyclists (slide deck, not a paper) [V].
- **ENDURE app:** HR-power regression extrapolated to HRmax (or an HRR-ratio fallback), converted with ACSM 10.8 × P/kg + 7; for variable rides also 5-min power ÷ 1.09 through the same equation; result capped at a PPO of 1.45 × FTP (`vo2max-estimator.ts`). The ÷ 1.09 has no source in the code.

### 4.3 Recommendation

Use **Sitko 2022** for the calculator: VO2max = 16.6 + 8.87 × (5-min power / weight). It is peer-reviewed, built for exactly this input, and already used by intervals.icu. Report mL/kg/min rounded to a whole number, and L/min = result × kg / 1000. State the accuracy honestly: one independent study found it read 6.6 mL/kg/min low on average in trained men, with single riders off by up to 17. Offer the ACSM equation only as a "how it works" explainer, not as a second number.

Input range: 5-min power 50-700 W; weight 30-150 kg; result shown only for 1.5-7.5 W/kg (Sitko's sample: VO2max 61 ± 9, so below about 3 W/kg the formula is extrapolating). Warn above 7.6 W/kg (Coggan's men's world-record anchor for 5 min).

### 4.4 VO2max norms for a classification

**Cooper Institute norms, as reprinted by Garmin "with permission from The Cooper Institute"** [V, data owner: Cooper Institute] ([link](https://www8.garmin.com/manuals/webhelp/edge530/EN-GB/GUID-1FBCCD9E-19E1-4E4C-BD60-1793B5B97EB3.html)). Value = lower edge of the category, mL/kg/min.

Men:

| Category | Percentile | 20-29 | 30-39 | 40-49 | 50-59 | 60-69 | 70-79 |
|---|---|---|---|---|---|---|---|
| Superior | 95 | 55.4 | 54.0 | 52.5 | 48.9 | 45.7 | 42.1 |
| Excellent | 80 | 51.1 | 48.3 | 46.4 | 43.4 | 39.5 | 36.7 |
| Good | 60 | 45.4 | 44.0 | 42.4 | 39.2 | 35.5 | 32.3 |
| Fair | 40 | 41.7 | 40.5 | 38.5 | 35.6 | 32.3 | 29.4 |
| Poor | < 40 | < 41.7 | < 40.5 | < 38.5 | < 35.6 | < 32.3 | < 29.4 |

Women:

| Category | Percentile | 20-29 | 30-39 | 40-49 | 50-59 | 60-69 | 70-79 |
|---|---|---|---|---|---|---|---|
| Superior | 95 | 49.6 | 47.4 | 45.3 | 41.1 | 37.8 | 36.7 |
| Excellent | 80 | 43.9 | 42.4 | 39.7 | 36.7 | 33.0 | 30.9 |
| Good | 60 | 39.5 | 37.8 | 36.3 | 33.0 | 30.0 | 28.1 |
| Fair | 40 | 36.1 | 34.4 | 33.0 | 30.1 | 27.5 | 25.9 |
| Poor | < 40 | < 36.1 | < 34.4 | < 33.0 | < 30.1 | < 27.5 | < 25.9 |

These come from treadmill-based data on the general population. Cycle VO2max runs lower than treadmill VO2max:

- **FRIEND registry, cycle ergometry** [P]: Kaminsky et al. 2017, Mayo Clin Proc 92(2):228-233, doi:10.1016/j.mayocp.2016.10.003 (4,494 maximal cycle tests, US, age 20-79). 50th percentile men 41.9 and women 31.0 mL/kg/min at 20-29, falling to 19.5 and 14.8 at 70-79, about 10 % per decade. Updated 2022 (Mayo Clin Proc 97(2):285-293, doi:10.1016/j.mayocp.2021.08.020; 6,101 cycle tests, ages 20-89): cycle values lower than treadmill across ages; decline 16.4 % (4.3 mL/kg/min) per decade for cycle tests. Full percentile tables are paywalled and **not reproduced here**.

Recommendation: classify against the FRIEND cycle percentiles if we can license or verify the table; otherwise use the Cooper table with a visible note that it is a general-population, treadmill-derived norm, so most cyclists who train land in the top categories.

### 4.5 Caveats to show on the page

- This is an estimate from power, not a lab measurement. Efficiency (how much power a rider gets per litre of oxygen) differs between riders, and that difference goes straight into the error.
- It needs a genuine all-out 5-min effort, rested and well paced. A 5-min segment from a longer ride reads low.
- An independent study found the formula read about 6.6 mL/kg/min low on average in trained men; individual errors reached 17.
- Body weight enters directly: a wrong weight changes the result proportionally.
- Norms are for the general population; trained cyclists sit far above the median.

### 4.6 Test cases

| Input | Expected |
|---|---|
| 300 W, 75 kg (4.00 W/kg), Sitko | 52.08 → 52 mL/kg/min; 3.91 L/min |
| same, ACSM 10.8 | 50.20 |
| same, ACSM 11.016 (1.8 × 6.12) | 51.06 |
| same, ENDURE app peak path (300 / 1.09, then ACSM 10.8) | 46.63 |
| 220 W, 60 kg (3.67 W/kg), Sitko | 49.12 |
| 2.5 W/kg, Sitko / ACSM | 38.78 / 34.0 |
| 6.0 W/kg, Sitko / ACSM | 69.82 / 71.8 |
| Hawley, Wpeak 330 W, 75 kg | 4.2003 L/min → 56.00 mL/kg/min |
| Storer, man, 35 y, 75 kg, Wmax 330 W | 4,096.7 mL/min → 54.62 mL/kg/min |
| Storer, woman, 35 y, 60 kg, Wmax 240 W | 2,646.5 mL/min → 44.11 mL/kg/min |
| Cooper, man 35, 52.1 | Excellent (≥ 48.3, < 54.0) |
| Cooper, woman 35, 49.1 | Superior (≥ 47.4) |

---

## 5. Open questions for the team

1. **Which 7-zone model does the power calculator show?** Website guide = Coggan; ENDURE app = TrainerRoad (Z4 is sweet spot). The calculator either matches the guide or matches what users see in the app; one of the two should then change.
2. **Zone 6/7 wording** in `guides.ts:210-211` (and DE): keep 150 % as a labelled convention or switch to Coggan's "> 120 %, Zone 7 maximal".
3. **Guide fixes:** sweet spot "lower end of Zone 4" (`:208`), ramp "final minute" (`:185`), 8-min "average" (`:197`), each in EN and DE, plus `dateModified`.
4. **HR model pairing:** Coggan HR levels (consistent with power) or Friel (more widely used) as the LTHR default.
5. **App vs calculator VO2max:** the app's peak path (÷ 1.09, ACSM) gives about 5 mL/kg/min less than Sitko for the same 5-min power. Publish Sitko anyway and explain the difference, or align the app. The ÷ 1.09 needs a source or a review.
6. **App HRmax default for women** (`226 - age`) has no peer-reviewed basis; Tanaka or Gulati would be defensible.
7. **Licensing:** the Coggan power profile (book and TrainingPeaks image) and the Cooper Institute norms are copyrighted compilations; Garmin reprints Cooper "with permission". Computing the profile from its published anchors still reproduces Coggan's table. Ask TrainingPeaks/Coggan and the Cooper Institute, or take legal advice, before publishing either table.
8. **Paywalled values still missing:** FRIEND cycle percentiles (Kaminsky 2017/2022), De Pauw 2013 / Decroix 2016 cut-offs, Borszcz 2024's updated equation, Sitko 2022's SEE, Hawley & Noakes coefficients. A library or author copy would close all five.

## 6. Sources

Peer-reviewed (via Europe PMC unless linked):

- Barranco-Gil D et al. 2020. IJSPP 15(7):1047-1051. doi:10.1123/ijspp.2019-0402
- Borszcz FK et al. 2018. Int J Sports Med 39(10):737-742. doi:10.1055/s-0044-101546
- Borszcz FK et al. 2019. IJSPP 14(8):1029-1035. doi:10.1123/ijspp.2018-0572
- Borszcz FK et al. 2024. IJSPP 19(6):565-575. doi:10.1123/ijspp.2023-0330
- Decroix L et al. 2016. IJSPP 11(2):204-213. doi:10.1123/ijspp.2015-0153
- De Pauw K et al. 2013. IJSPP 8(2):111-122. doi:10.1123/ijspp.8.2.111
- Denham J et al. 2020. J Strength Cond Res 34(12):3489-3497. doi:10.1519/jsc.0000000000002253
- Formenti F, Minetti AE, Borrani F. 2015. Physiol Rep. [PMC4600374](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4600374/)
- Garber CE et al. 2011. ACSM Position Stand. Med Sci Sports Exerc 43(7):1334-1359. doi:10.1249/MSS.0b013e318213fefb
- Gavin TP et al. 2012. J Strength Cond Res 26(2):416-421. doi:10.1519/jsc.0b013e318220b4eb
- Gellish RL et al. 2007. Med Sci Sports Exerc 39(5):822-829. doi:10.1097/mss.0b013e31803349c6
- Gulati M et al. 2010. Circulation 122(2):130-137. doi:10.1161/circulationaha.110.939249
- Hawley JA, Noakes TD. 1992. Eur J Appl Physiol 65(1):79-83. doi:10.1007/bf01466278
- Inglis EC et al. 2020. IJSPP 15(4):541-547. doi:10.1123/ijspp.2019-0214
- Kaminsky LA et al. 2017. Mayo Clin Proc 92(2):228-233. doi:10.1016/j.mayocp.2016.10.003
- Kaminsky LA et al. 2022. Mayo Clin Proc 97(2):285-293. doi:10.1016/j.mayocp.2021.08.020
- Karvonen MJ, Kentala E, Mustala O. 1957. Ann Med Exp Biol Fenn 35(3):307-315. PMID 13470504
- Lillo-Beviá JR et al. 2022. J Strength Cond Res 36(1):167-173. doi:10.1519/jsc.0000000000003403
- MacInnis MJ et al. 2019. IJSPP 14(1):38-45. doi:10.1123/ijspp.2018-0100
- Mateo-March M et al. 2022. IJSPP 17(5):682-686. doi:10.1123/ijspp.2021-0372
- Mateo-March M et al. 2022. IJSPP 17(6):926-931. doi:10.1123/ijspp.2021-0403
- McKay AKA et al. 2022. IJSPP 17(2):317-331. doi:10.1123/ijspp.2021-0451
- Meixner B et al. 2025. Transl Sports Med. doi:10.1155/tsm2/2008291
- Nes BM et al. 2013. Scand J Med Sci Sports 23(6):697-704. doi:10.1111/j.1600-0838.2012.01445.x
- Pinot J, Grappe F. 2011. Int J Sports Med 32(11):839-844. doi:10.1055/s-0031-1279773
- Roy S, McCrory J. 2015. Int J Exerc Sci 8(4):318-330. PMC4831892
- Seiler S. 2010. IJSPP 5(3):276-291. doi:10.1123/ijspp.5.3.276
- Seiler KS, Kjerland GØ. 2006. Scand J Med Sci Sports 16(1):49-56. doi:10.1111/j.1600-0838.2004.00418.x
- Shargal E et al. 2015. J Sports Med Phys Fitness 55(10):1207-1218. PMID 25389634
- Shookster D et al. 2020. Int J Exerc Sci 13(7):1242-1250. PMC7523886
- Sitko S et al. 2022. IJSPP 17(1):9-15. doi:10.1123/ijspp.2020-0923
- Storer TW, Davis JA, Caiozzo VJ. 1990. Med Sci Sports Exerc 22(5):704-712. doi:10.1249/00005768-199010000-00024
- Tanaka H, Monahan KD, Seals DR. 2001. J Am Coll Cardiol 37(1):153-156. doi:10.1016/s0735-1097(00)01054-8
- Treff G et al. 2019. Front Physiol. doi:10.3389/fphys.2019.00707
- Valenzuela PL et al. 2018. IJSPP 13(10):1293-1298. doi:10.1123/ijspp.2018-0008
- Valenzuela PL et al. 2022. IJSPP 17(5):701-710. doi:10.1123/ijspp.2021-0263

Official and author sources:

- Olympiatoppen. Intensity Scale, version 2 (2024). <https://olt-skala.nif.no/olt_2024_en.pdf>
- Coggan A. Power Training Levels. TrainingPeaks. <https://www.trainingpeaks.com/learn/articles/power-training-levels/>
- Coggan A. Creating Your Power Profile. TrainingPeaks. <https://www.trainingpeaks.com/learn/articles/power-profiling/>; image <https://wpassets.trainingpeaks.com/wp-content/uploads/2018/02/28142846/PowerProfile.png>; spreadsheet <https://media.trainingpeaks.com/documents/powerprofile-allrounder-v4.xls>
- Friel J. Joe Friel's Quick Guide to Setting Zones. TrainingPeaks. <https://www.trainingpeaks.com/learn/articles/joe-friel-s-quick-guide-to-setting-zones/>
- Overton F. Sweet Spot Training. FasCat. <https://fascatcoaching.com/blogs/training-tips/sweet-spot-training/>
- Carmichael C. CTS Field Test: Why Eight Minutes, Not 20? <https://trainright.com/cts-field-test-why-eight-minutes-not-20/>

Vendor documentation:

- Zwift. How to Measure Your Cycling Fitness Effectively. <https://www.zwift.com/eu/news/32912-how-to-measure-your-cycling-fitness-effectively>
- TrainerRoad. Ramp Test FAQs. <https://support.trainerroad.com/hc/en-us/articles/360006903031-Ramp-Test-FAQs>; Sweet Spot Training. <https://www.trainerroad.com/sweet-spot-training>
- Wahoo. The Half Monty fitness assessment. <https://support.wahoofitness.com/hc/en-us/articles/4404067414418> (not fetchable, 403)
- Garmin. FTP Ratings; Heart Rate Zone Calculations; VO2 Max. Standard Ratings; Tips for Cycling VO2 Max. Estimates (Edge manuals, links inline above)
- TrainingPeaks Help. Zones Calculator Overview. <https://help.trainingpeaks.com/hc/en-us/articles/360017420092>

Forums (context only):

- intervals.icu: Polarization Index added <https://forum.intervals.icu/t/polarization-index-added/49877>; Estimated VO2 Max calculation based on 5-minute Peak Power <https://forum.intervals.icu/t/estimated-vo2-max-calculation-based-on-5-minute-peak-power/125258>; Zone7 makes workouts load too high <https://forum.intervals.icu/t/zone7-makes-workouts-load-too-high/98687>
