# Famous road climbs: data for the climb-time calculator

Status: research draft, 2026-12-01. Input for the climb-time calculator (calculator 2 in `docs/research/calculators-physics.md`, §2). Machine-readable twin: `docs/research/climbs.json` (same 54 climbs, same order).

## Scope

54 entries on 47 climbs: Mallorca, the Canaries and Asturias (10), Austria (12, one of them the South Tyrol side of the Timmelsjoch), Italy (11), France (13), Switzerland and Germany (8). Climbs with two famous sides get one entry per side (Stelvio, Tourmalet, Galibier, Timmelsjoch; Ventoux has three), and the Großglockner road has two finishes (Hochtor, Fuscher Törl). The list follows the priority German and Austrian riders train on or dream about, then grand-tour icons, then training-camp islands. Riedbergpass (Allgäu) and Hahntennjoch (Tyrol) were added as German and Austrian classics; nothing in the Zugspitze area qualifies as a notable road climb.

No KOM, record or pro times appear anywhere in these files.

## Method

**Primary source: cyclingcols.com.** Surveyed profiles for most European climbs. Each profile image prints the altitude at the start and at every 500 m mark (every 1 km or 200 m on older profiles), plus the gradient of each piece rounded to 0.5 %. For every entry with per-km data, the altitude labels were read from the image, each 500 m gradient was recomputed from them and checked against the printed label (tolerance ±0.5 %), and the pieces were then grouped into whole kilometres. Exceptions are listed per climb. No value was interpolated: when a chosen start or finish did not fall on a published mark, the entry was cut at the nearest published mark and the section says so.

**Other per-km sources:** cyclefiesta.com (Puig Major, Cap de Formentor), the official Tour de France 2023 climb profile (Puy de Dôme).

**Second sources (summary numbers):** climbfinder.com (visible numbers only; its per-point profile data is deliberately obfuscated and was not decoded), mycols.app, PJAMM Cycling, salite.ch, cols-cyclisme.com, Strava segment data via the doogal.co.uk mirror, Wikipedia, tourism boards, road operators and race organisers. quaeldich.de blocks automated access (HTTP 403); where it is cited, it is from a search snippet and flagged as weaker.

**Sum check:** for every entry with `kmGrades`, Σ(grade × segment length) equals `topAltM − startAltM` = `gainM` (within rounding), and the segment lengths add up to `lengthKm`. All 50 entries pass.

## Conventions in `climbs.json`

| Field | Meaning |
|---|---|
| `lengthKm` | Road length of the chosen variant, from the source that also gives `kmGrades`, so the entry is internally consistent. |
| `gainM` | **Net** height difference `topAltM − startAltM`. On roads with descents the total ascent is larger; `notes` gives it. |
| `avgGradePct` | `gainM / (lengthKm · 1000) · 100`, one decimal. Can differ by 0.1 from the figure a source prints. |
| `maxGradePct` | The source's maximum. The basis differs between sources (cyclingcols: steepest stretch marked on the profile or page; climbfinder: steepest 100 m; others unspecified); `notes` says which. Treat it as indicative only. |
| `kmGrades` | Per-km average gradient in %, in riding order from the start. Negative values are descents. `null` when no source publishes per-km data (4 entries). |
| `firstKmLength` | **Addition to the planned schema.** cyclingcols counts kilometres down to the summit, so the odd remainder sits at the start. When set, the first `kmGrades` entry covers this many km (0.1–0.9). 38 entries use it. |
| `lastKmLength` | When set, the last `kmGrades` entry covers this many km (3 entries). |
| `end` | **Addition.** Where the variant finishes (pass, summit, car park, finish line). |
| `kmGradesSource` | **Addition.** Which profile the per-km values come from and how they were derived. |
| `confidence` | `high`: at least two independent sources agree within 2 % on both length and gain for the same variant. `medium`: within about 5 %, or one surveyed source plus weaker ones, or the variant's start or finish differs between sources. No entry is `low`. |

Segment lengths for the physics model: every `kmGrades` entry is 1 km, except the first (`firstKmLength`) and the last (`lastKmLength`) when set.

## Overview

| # | Climb | Country | Altitude start → top | km | m | Ø % | Max % | Per-km | Confidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Sa Calobra (Coll dels Reis from Port de Sa Calobra) (`sa-calobra`) | ES | 14 m → 723 m | 10.2 | 709 | 7.0 | 10.0 | yes | high |
| 2 | Puig Major (from Sóller) (`puig-major-soller`) | ES | 17 m → 876 m | 14.5 | 859 | 5.9 | 7.7 | yes | high |
| 3 | Coll de Sóller (from Sóller) (`coll-de-soller`) | ES | 60 m → 496 m | 8.0 | 436 | 5.5 | 9.3 | yes | high |
| 4 | Puig de Randa (Santuari de Cura, via Randa) (`puig-de-randa`) | ES | 254 m → 541 m | 5.5 | 287 | 5.2 | 8.3 | yes | medium |
| 5 | Coll de Femenia (from Pollença) (`coll-de-femenia`) | ES | 128 m → 538 m | 7.5 | 410 | 5.5 | 7.7 | yes | high |
| 6 | Cap de Formentor climb (Port de Pollença to the Mirador d'es Colomer) (`formentor-port-de-pollenca`) | ES | 7 m → 209 m | 3.6 | 202 | 5.6 | 8.2 | yes | medium |
| 7 | Teide (from Los Cristianos via Vilaflor) (`teide-los-cristianos`) | ES | 22 m → 2167 m | 34.0 | 2145 | 6.3 | 11.0 | yes | medium |
| 8 | Pico de las Nieves (from Maspalomas via Fataga) (`pico-de-las-nieves-maspalomas`) | ES | 71 m → 1930 m | 45.2 | 1859 | 4.1 | 21.0 | yes | high |
| 9 | Alto de l'Angliru (from La Vega, Riosa) (`angliru-la-vega`) | ES | 316 m → 1573 m | 12.7 | 1257 | 9.9 | 23.0 | yes | high |
| 10 | Lagos de Covadonga (from Covadonga) (`lagos-de-covadonga`) | ES | 245 m → 1120 m | 12.5 | 875 | 7.0 | 15.6 | yes | high |
| 11 | Großglockner High Alpine Road to Hochtor (from Bruck) (`grossglockner-hochtor-bruck`) | AT | 759 m → 2504 m | 33.6 | 1745 | 5.2 | 13.0 | yes | high |
| 12 | Großglockner High Alpine Road to Fuscher Törl (from Bruck) (`grossglockner-fuscher-toerl-bruck`) | AT | 759 m → 2428 m | 27.6 | 1669 | 6.0 | 13.0 | yes | high |
| 13 | Kitzbüheler Horn (from Kitzbühel) (`kitzbueheler-horn`) | AT | 737 m → 1990 m | 10.3 | 1253 | 12.2 | 17.0 | yes | high |
| 14 | Timmelsjoch (from Sölden) (`timmelsjoch-soelden`) | AT | 1357 m → 2474 m | 23.8 | 1117 | 4.7 | 13.0 | yes | medium |
| 15 | Timmelsjoch / Passo del Rombo (from St. Leonhard in Passeier) (`timmelsjoch-st-leonhard`) | IT | 681 m → 2474 m | 29.0 | 1793 | 6.2 | 12.7 | yes | high |
| 16 | Kühtai (from Oetz) (`kuehtai-oetz`) | AT | 782 m → 2017 m | 17.7 | 1235 | 7.0 | 14.0 | yes | high |
| 17 | Kaunertal Glacier Road (from Prutz) (`kaunertaler-gletscherstrasse-prutz`) | AT | 865 m → 2750 m | 38.7 | 1885 | 4.9 | 13.6 | yes | high |
| 18 | Rettenbach Glacier (from Sölden) (`rettenbachferner-soelden`) | AT | 1353 m → 2795 m | 14.7 | 1442 | 9.8 | 15.0 | yes | high |
| 19 | Nockalm Road to Schiestlscharte (from Ebene Reichenau) (`nockalmstrasse-schiestlscharte-ebene-reichenau`) | AT | 1060 m → 2024 m | 13.6 | 964 | 7.1 | 13.3 | no | medium |
| 20 | Zillertal High Road to Zirmstadl (from Ried im Zillertal) (`zillertaler-hoehenstrasse-ried`) | AT | 552 m → 1794 m | 12.4 | 1242 | 10.0 | 16.3 | no | medium |
| 21 | Silvretta High Alpine Road to Bielerhöhe (from Partenen) (`silvretta-bielerhoehe-partenen`) | AT | 1033 m → 2032 m | 15.1 | 999 | 6.6 | 11.5 | no | medium |
| 22 | Hahntennjoch (from Imst) (`hahntennjoch-imst`) | AT | 800 m → 1894 m | 14.0 | 1094 | 7.8 | 14.2 | yes | high |
| 23 | Passo dello Stelvio (from Prato allo Stelvio) (`stelvio-prato`) | IT | 911 m → 2757 m | 24.8 | 1846 | 7.4 | 12.0 | yes | high |
| 24 | Passo dello Stelvio (from Bormio) (`stelvio-bormio`) | IT | 1198 m → 2758 m | 21.3 | 1560 | 7.3 | 14.0 | yes | high |
| 25 | Passo del Mortirolo (from Mazzo di Valtellina) (`mortirolo-mazzo`) | IT | 544 m → 1857 m | 12.1 | 1313 | 10.9 | 17.0 | yes | medium |
| 26 | Passo di Gavia (from Ponte di Legno) (`gavia-ponte-di-legno`) | IT | 1296 m → 2621 m | 16.4 | 1325 | 8.1 | 14.0 | yes | high |
| 27 | Monte Zoncolan (from Ovaro) (`zoncolan-ovaro`) | IT | 531 m → 1735 m | 9.9 | 1204 | 12.2 | 19.0 | yes | high |
| 28 | Passo Giau (from Selva di Cadore) (`giau-selva-di-cadore`) | IT | 1328 m → 2236 m | 10.0 | 908 | 9.1 | 13.0 | yes | high |
| 29 | Passo Pordoi (from Canazei) (`pordoi-canazei`) | IT | 1447 m → 2239 m | 11.9 | 792 | 6.7 | 9.0 | yes | high |
| 30 | Passo Fedaia (from Caprile) (`fedaia-caprile`) | IT | 1002 m → 2057 m | 14.0 | 1055 | 7.5 | 15.0 | yes | high |
| 31 | Tre Cime di Lavaredo (from Misurina) (`tre-cime-misurina`) | IT | 1756 m → 2357 m | 7.4 | 601 | 8.1 | 16.0 | yes | medium |
| 32 | Jaufenpass / Passo del Giovo (from Sterzing) (`jaufenpass-sterzing`) | IT | 958 m → 2094 m | 15.9 | 1136 | 7.1 | 10.0 | yes | medium |
| 33 | Passo della Mendola / Mendelpass (from Kaltern) (`mendola-kaltern`) | IT | 362 m → 1363 m | 15.3 | 1001 | 6.5 | 12.0 | yes | medium |
| 34 | L'Alpe d'Huez (from Le Bourg-d'Oisans) (`alpe-d-huez`) | FR | 718 m → 1859 m | 14.0 | 1141 | 8.2 | 11.7 | yes | high |
| 35 | Mont Ventoux (from Bédoin) (`mont-ventoux-bedoin`) | FR | 308 m → 1911 m | 21.3 | 1603 | 7.5 | 12.1 | yes | high |
| 36 | Mont Ventoux (from Malaucène) (`mont-ventoux-malaucene`) | FR | 329 m → 1911 m | 21.1 | 1582 | 7.5 | 11.9 | yes | high |
| 37 | Mont Ventoux (from Sault) (`mont-ventoux-sault`) | FR | 759 m → 1911 m | 25.5 | 1152 | 4.5 | 11.4 | yes | high |
| 38 | Col du Tourmalet (west, from Luz-Saint-Sauveur) (`col-du-tourmalet-luz-saint-sauveur`) | FR | 711 m → 2115 m | 18.9 | 1404 | 7.4 | 11.5 | yes | high |
| 39 | Col du Tourmalet (east, from Sainte-Marie-de-Campan) (`col-du-tourmalet-sainte-marie-de-campan`) | FR | 851 m → 2115 m | 17.1 | 1264 | 7.4 | 11.0 | yes | high |
| 40 | Col du Galibier (north, from Valloire) (`col-du-galibier-valloire`) | FR | 1409 m → 2642 m | 18.0 | 1233 | 6.9 | 11.0 | yes | high |
| 41 | Col du Galibier (south, from the Col du Lautaret) (`col-du-galibier-lautaret`) | FR | 2057 m → 2642 m | 8.6 | 585 | 6.8 | 11.3 | yes | high |
| 42 | Col d'Izoard (north, from Briançon) (`col-d-izoard-briancon`) | FR | 1209 m → 2360 m | 19.1 | 1151 | 6.0 | 10.0 | yes | high |
| 43 | Col de la Madeleine (south, from La Chambre) (`col-de-la-madeleine-la-chambre`) | FR | 472 m → 1993 m | 19.3 | 1521 | 7.9 | 11.0 | yes | high |
| 44 | Col de la Croix de Fer (west, from Rochetaillée via Allemond) (`col-de-la-croix-de-fer-rochetaillee`) | FR | 710 m → 2064 m | 32.1 | 1354 | 4.2 | 12.3 | yes | medium |
| 45 | Col de la Madone (from Menton) (`col-de-la-madone-menton`) | FR | 3 m → 925 m | 14.8 | 922 | 6.2 | 8.8 | yes | medium |
| 46 | Puy de Dôme (from Clermont-Ferrand, Tour de France 2023 route) (`puy-de-dome`) | FR | 390 m → 1415 m | 13.3 | 1025 | 7.7 | 12.9 | yes | high |
| 47 | Grimselpass (from Innertkirchen) (`grimselpass-innertkirchen`) | CH | 626 m → 2164 m | 26.3 | 1538 | 5.8 | 12.0 | yes | high |
| 48 | Furkapass (from Oberwald via Gletsch) (`furkapass-oberwald`) | CH | 1368 m → 2429 m | 16.5 | 1061 | 6.4 | 13.0 | yes | high |
| 49 | Sustenpass (from Innertkirchen) (`sustenpass-innertkirchen`) | CH | 625 m → 2224 m | 27.9 | 1599 | 5.7 | 10.0 | yes | high |
| 50 | Kesselberg (from Kochel am See) (`kesselberg-kochel`) | DE | 595 m → 858 m | 5.2 | 263 | 5.1 | 8.4 | no | medium |
| 51 | Rossfeld Panoramastraße (from Unterau via Oberau) (`rossfeld-unterau`) | DE | 518 m → 1540 m | 10.9 | 1022 | 9.4 | 13.0 | yes | medium |
| 52 | Schauinsland (from Freiburg-Günterstal) (`schauinsland-guenterstal`) | DE | 317 m → 1200 m | 15.0 | 883 | 5.9 | 12.5 | yes | medium |
| 53 | Feldberg Pass (from Todtnau) (`feldbergpass-todtnau`) | DE | 640 m → 1231 m | 10.1 | 591 | 5.9 | 10.0 | yes | high |
| 54 | Riedbergpass (from Fischen im Allgäu) (`riedbergpass-fischen`) | DE | 774 m → 1407 m | 8.7 | 633 | 7.3 | 16.3 | yes | high |

## Conflicts and how they were resolved

Most "disagreements" between sources are different start or finish points, not different measurements. Each entry picks one variant (usually the one the most-ridden Strava segment, the signposted climb or the race uses) and keeps all its numbers on that variant. The rest:

- **Sa Calobra:** the entry runs from the port (10.2 km, 709 m), as cyclingcols, climbfinder, PJAMM and the Strava segment "Sa Calobra" measure it. The older, slightly more ridden Strava segment starts 0.8 km higher (9.4 km); a cut at the 9.5 km mark (664 m) is in the notes. The top is 723–731 m in surveyed sources but often quoted as 682 m; the gain is unaffected.
- **Puig Major:** two cyclingcols altitude labels are hidden, so per-km values come from the cyclefiesta profile, which agrees with cyclingcols within 1.4 % on length and 0.2 % on gain.
- **Teide:** two hidden altitude labels on the cyclingcols profile were reconstructed as the only values that fit the printed gradients; the first three km are accurate to about ±0.1 %. Confidence medium.
- **Puig de Randa:** the Strava segment and PJAMM use a different, steeper road via the Santuari de Gràcia. Confidence medium.
- **Timmelsjoch north:** cyclingcols 23.8 km vs climbfinder 22.1 km with the same total climbing; the two start at different points in Sölden. Confidence medium.
- **Kaunertal:** every source with numbers starts in Prutz, so the entry does too; Feichten figures (27.0 km, 1458 m) are in the notes.
- **Glockner, Grimsel, Susten, Fedaia, Giau, Tre Cime and others:** the metres a cyclingcols page prints are total ascent. `gainM` is always net; totals are in the notes.
- **Giau:** cyclingcols only profiles the full climb from Caprile; the entry starts at its 10 km mark (1328 m), which matches salite.ch from Selva di Cadore (10.12 km, 922 m).
- **Pordoi:** the Canazei side was taken (only that side has a clean profile from its own start); the Arabba side's numbers and per-km values are in the notes.
- **Jaufenpass and Mendelpass:** starts differ by 0.9 km (Jaufen) and 45 m of height (Mendel, gain +4.6 %) between sources. Confidence medium.
- **Alpe d'Huez:** sources give 13.8–14.6 km for the 21 hairpins depending on the start in Le Bourg-d'Oisans and the finish in the resort. The entry uses cyclingcols marks from the foot of the D211 (718 m) to 1859 m, slightly past the Tour finish line.
- **Galibier from the Lautaret:** the first 0.6 km depends on where exactly the Lautaret sits on the profile; treat that piece as 6.0 % ± 1 %.
- **Madeleine:** La Chambre is the south side (Maurienne), Feissons/Aigueblanche the north side (Tarentaise). The entry uses La Chambre.
- **Croix de Fer, Col de la Madone:** sources disagree on the start (Croix de Fer) or differ by 2.0 % in length (Madone). Confidence medium.
- **Puy de Dôme:** per-km values from the official Tour de France 2023 profile, which covers exactly the raced variant; its named waypoint heights differ by up to about 20 m from the per-km sums.
- **Rossfeld:** climbfinder's gain is 2.3 % higher than cyclingcols. Confidence medium.
- **Maximum gradients** differ widely between sources (Pico de las Nieves: 21 % on the cyclingcols page, 15 % on its profile, 10.5 % on climbfinder). See the `maxGradePct` convention above.

## Open questions

1. **Data licensing.** The per-km values are derived from cyclingcols.com profiles (an EU-based site, so the EU database right may apply), plus cyclefiesta and ASO for three climbs. Single facts such as altitudes are not protected, but before publishing per-km data for 50 climbs we should ask cyclingcols for permission or agree on attribution (the site lists a contact for data use).
2. **Descents inside climbs.** Nine entries contain downhill kilometres (Pico de las Nieves, Lagos de Covadonga, Großglockner to Hochtor, Timmelsjoch from Sölden, Kaunertal, Tre Cime, Ventoux from Sault, Izoard, Croix de Fer). A constant-power model gives unrealistic speeds on −6 % to −10 % kilometres; the calculator needs a rule for them (speed cap or freewheel model), or these entries should be shown as "with descents".
3. **Variant choices to confirm:** Sa Calobra from the port (10.2 km) or the classic 9.4 km Strava start; Schauinsland from Günterstal (15.0 km) or from the Bohrer, as the Strava segment and the Schauinslandkönig race (drop the first three per-km values: 12.0 km, 775 m); Furkapass from Oberwald or from Realp; Pordoi with or without a second entry for the Arabba side; Giau starting at a profile mark rather than a named place.
4. **Climbs closed to cyclists:** the Silvretta road from Partenen has been closed since the 2024/25 rockfalls and is expected to reopen around 2029–2030. The road up the Puy de Dôme is closed to everyone except on authorised event days. Keep them (dream climbs) or drop them?
5. **Tolls for cyclists** are confirmed free for the Glockner, the Kitzbüheler Horn, the Zillertal road and the Rossfeld; not confirmed for Kaunertal, the Ötztal glacier road, Nockalm, Timmelsjoch and Tre Cime.
6. **No per-km data** for Nockalmstraße, Zillertaler Höhenstraße, Silvretta and Kesselberg. The calculator falls back to the average gradient for them.
7. **Finer segments.** The cyclingcols profiles give 500 m resolution; the readings were kept only as per-km values here. If the calculator ever wants 500 m segments, the profiles would have to be read again.

## Climbs by region

### Spain (Mallorca, Canary Islands, Asturias)

All cyclingcols profiles were downloaded from `cyclingcols.b-cdn.net` (`/p/<name>.png` for new-style profiles, `/profiles/<name>.gif` for older ones), enlarged and read label by label. Every 500 m (or 1 km) gradient computed from the altitude boxes was checked against the printed gradient label; all agreed within ±0.5 unless noted. Strava segment figures come from the doogal.co.uk mirror (segment page plus `StravaSegmentGpx/<id>` for start and end coordinates). Where a variant starts or ends at a published intermediate profile point, the entry is cut there; no altitude was interpolated.

#### Sa Calobra (Coll dels Reis from Port de Sa Calobra)

Variant: the full climb from the port to the Coll dels Reis. This is how cyclingcols, climbfinder and PJAMM measure it, and the Strava segment "Sa Calobra" (id 17574019, about 174,000 athletes) uses the same start and finish. The older Strava segment "Sa Calobra - Coll dels Reis" (id 653262, about 205,000 athletes) is slightly more ridden but starts about 0.8 km higher, at the top of the village. The notes carry a cut for that variant.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (CalsReisN) | Sa Calobra 14 m → Coll dels Reis 723 m | 10.2 km | 709 m | 7.0 % | 10.0 % |
| Strava 17574019 "Sa Calobra" | port → col | 10.2 km | 703 m | 6.9 % | (18.5 %, GPS noise) |
| climbfinder | Port de Sa Calobra → 723 m | 10 km | 701 m | 7 % | 11.1 % (100 m) |
| mycols | 28 m → 724 m | 9.9 km | 696 m | 7 % | 9.4 % |
| PJAMM 1155 | port → 682 m | 10.2 km | 648 m | 6.3 % | n/a |
| Strava 653262 "Sa Calobra - Coll dels Reis" | top of village → col | 9.4 km | 660 m | 7.2 % | 11.5 % |
| cols-cyclisme | Sa Calobra → 731 m | 9.40 km | 669 m | 7.12 % | 11.7 % |

Disagreements: the 9.4 km figures start 0.8 km higher. They are a different start, not a data conflict. If you cut the cyclingcols profile at its 9.5 km mark (59 m), you get 9.5 km, 664 m and 7.0 %, which matches Strava (660 m) within 4 m. The top altitude is 723 to 731 m in the surveyed and DEM sources, but the pass is often quoted as 682 m (PJAMM). All entry altitudes come from cyclingcols, so the gain is consistent.

Per-km: from cyclingcols CalsReisN, with 22 altitude boxes from 14 m to 723 m. The first piece is 0.2 km (10.2 − 20 × 0.5), and the per-km values are grouped from the summit. The sum check gives 709 m = 723 − 14. The first 0.2 km computes to 5.5 % but is labelled 7.5 %, so the true partial is probably about 0.15 km (the 10.2 km length is rounded). Every other half-kilometre matches its label.

Quality: high. The road is a dead end, so riders usually descend it first.

#### Puig Major (from Sóller)

Variant: the full MA-10 climb from Sóller to the Túnel de Monnàber, which climbfinder calls the most popular side.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclefiesta (profile) | Sóller 17 m → 876 m | 14.5 km | 859 m | 5.9 % | n/a |
| cyclefiesta (header) | Sóller → 871 m | 14.5 km | 854 m | 5.9 % | n/a |
| cyclingcols (PuigMajorW) | MA-11/MA-10 junction 10 m → 871 m | 14.7 km | 861 m (page: 867 m) | 5.9 % | 7.7 % |
| climbfinder | Sóller → 846 m | 14.3 km | 843 m | 5.9 % | 7.7 % (100 m) |
| PJAMM 1156 | Sóller → tunnel | 14 km | 847 m | 6 % | n/a |
| Rouleur | Sóller → Monnàber tunnel 864 m | 14.59 km | n/a | 5.9 % | 8.8 % |
| Strava 11577825 "Puig major *Official*" | Sóller → near tunnel | 13.7 km | 823 m | 6 % | n/a |

Disagreements: the length is 14.3 to 14.7 km for the full road. The most-ridden Strava segment (about 112,000 athletes) is 0.8 km shorter, and its exact start and end offsets could not be established. Cyclefiesta's header (871 m, 854 m) and its own profile (top label 876 m) differ by 5 m. The entry uses the profile so that it is internally consistent.

Per-km: from the cyclefiesta profile, which prints a gradient for every km and the altitude at every km mark from 77 m to 876 m. The last piece is 0.5 km, and every printed gradient matches its altitude difference. The start of 17 m is the header altitude minus the header gain (871 − 854), and the 77 m mark minus the 6.0 % first km gives the same value. The sum check gives 859 m = 876 − 17. cyclingcols PuigMajorW was not used for per-km values: its altitude boxes at 13.5 and 13.0 km to go are hidden under the "6.5" legend bar, and the gradient labels leave several values possible. Its readable part matches the cyclefiesta shape, including the flat stretch around 524 to 527 m.

Quality: high. Cyclefiesta is a tour operator profile, not a survey, but it agrees with cyclingcols within 1.4 % on length and 0.2 % on gain.

#### Coll de Sóller (from Sóller)

Variant: the north side from Sóller, the hairpin side. The most-ridden Strava segment, "Col de Soller - full climb South" (id 19052443, about 107,000 athletes), is named for its direction of travel and climbs from Sóller. It is 7.9 km long with 434 m of gain. The entry starts at the cyclingcols 8.0 km mark (60 m).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (SollerN), cut at 8.0 km | Sóller 60 m → 496 m | 8.0 km | 436 m | 5.5 % | 9.3 % |
| Strava 19052443 | Sóller → col | 7.9 km | 434 m | 5.5 % | (21 %, GPS noise) |
| cyclingcols full N side | MA-11/MA-10 junction 24 m → 496 m | 9.0 km | 472 m | 5.2 % | 9.3 % |
| climbfinder | junction → 497 m | 8.9 km | 473 m | 5.3 % | 9.5 % (100 m) |
| cyclefiesta | Sóller 66 m → 505 m | 7.7 km | 439 m | 5.7 % | n/a |
| PJAMM 4929 | Sóller → col | 8.2 km | 465 m | 5.6 % | n/a |

Disagreements: the length varies only with the start point. The south side from Palmanyola/Bunyola (10.7 km, 372 m, flat for its first half) was rejected.

Per-km: from cyclingcols SollerN, using the altitude boxes from 60 m (8.0 km mark) to 496 m. Every value is a whole km. The sum check gives 436 m. For the full side, prepend 3.6 % for the first km (24 m to 60 m).

Quality: high.

#### Puig de Randa (Santuari de Cura, via Randa)

Variant: the road through Randa village, which riders from both Algaida and Llucmajor reach by turning off the MA-5010. The entry starts at the first published profile point after that turn-off, the 5.5 km mark at 254 m. The Randa junction (MA-5017/MA-5018) lies about 4.75 km below the top, between two altitude boxes, so the village itself could not be used as an exact start.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (CuraW), cut at 5.5 km | MA-5010 turn-off 254 m → Cura 541 m | 5.5 km | 287 m | 5.2 % | 8.3 % |
| cyclefiesta "Randa" | 241 m → 539 m | 5.5 km | 298 m | 5.4 % | n/a |
| climbfinder "from Randa" | Randa village ~290 m → 544 m | 4.7 km | 254 m | 5.5 % | 8.2 % (100 m) |
| Strava 640925 "Puig de Randa" | south side via Gràcia → Cura | 5.5 km | 337 m | 6.1 % | junk (408 %) |
| PJAMM 4912 | same track as Strava | 5.47 km | 327 m | 6.0 % | n/a |

Disagreements: the Strava segment "Puig de Randa" and PJAMM take the steeper southern road via the Santuari de Gràcia from the Llucmajor side (cyclingcols "South-West, from Llucmajor": 8.5 km, 400 m, 10.5 % stretch), not the Randa road. Their track starts south of the hill and never runs west of 2.9145° E. Their gain matches the SW profile, which is at 208 to 216 m 5.5 km below the top. Cyclefiesta has the same length as the entry, but its km 3 is gentler (3.9 % against cyclingcols' steady 6.8 % block). It looks like a smoothed DEM profile.

Per-km: from cyclingcols CuraW, using the boxes from 254 m to 541 m. The first piece is 0.5 km. The sum check gives 287 m. The North profile (from Montuïri via Randa) shares the upper 3 km box for box, and below that it is within 1 to 5 m.

Quality: medium. The village start needs an altitude that no source publishes.

#### Coll de Femenia (from Pollença)

Variant: the signed climb ("letrero a letrero", sign to sign), which is the version riders time. The first 6.8 km out of Pollença on the Ma-10 rise only about 80 m.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (FemeniaE), cut at 7.5 km | 128 m → 538 m | 7.5 km | 410 m | 5.5 % | 7.7 % |
| bikeclimbs / Strava 10816875 | sign 110 m → sign 525 m | 7.65 km | 416 m net (432.6 m total) | 5.4 % | 9.7 % |
| cyclefiesta | 117 m → 540 m | 7.7 km | 424 m | 5.5 % | n/a |
| Café du Cycliste | n/a | 7.5 km | n/a | 6 % | n/a |
| cyclingcols full E side | MA-2200/MA-10 46 m → 538 m | 14.3 km | 492 m (page: 500 m) | 3.4 % | 7.7 % |
| climbfinder | further down → 537 m | 9 km | 446 m | 5 % | 9.4 % (100 m) |

Per-km: from cyclingcols FemeniaE, using the boxes from 128 m (7.5 km mark) to 538 m. The box at the 8.0 km mark is hidden under the legend bar, which is why the entry starts at 7.5 km. The first piece is 0.5 km. The sum check gives 410 m.

Quality: high, because bikeclimbs agrees within 2.0 % on length and 1.5 % on net gain.

#### Cap de Formentor climb (Port de Pollença to the Mirador d'es Colomer)

Variant decision: the entry uses the climb to the Mirador, not the lighthouse.

- **The lighthouse road is not one climb.** It rolls over three climbs and two descents and ends lower than its high point. cyclingcols has it as 17.7 km from 9 m to 167 m, with 505 m of total ascent, a 221 m high point and a 9.2 % maximum. Cyclefiesta has it as 18.3 km, 458 m of ascent, lighthouse at 147 m.
- **A steady-climb model only fits the first climb.** That climb, from Port de Pollença up to the Coll de sa Creueta and the Mirador d'es Colomer, is also the one climbfinder and the "official climb" Strava segment measure.
- **One Strava lead was discarded.** A widely quoted "Port de Pollenca to Cap de Formentor" Strava segment (id 11909649) turned out to be a Virtual Ride segment, so it is not used.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclefiesta (first climb) | Port de Pollença 7 m → Coll de sa Creueta 209 m | 3.6 km | 202 m | 5.6 % | 10 to 11 % spot markers |
| climbfinder "Coll de la Creueta from Port de Pollença" | ~10 m → 208 m | 3.1 km | 198 m | 6.3 % | 8.2 % (100 m) |
| bikeclimbs / Strava 17812263 "MIRADOR DE FORMENTOR (official climb)" | port → mirador | 3.1 km (GPX 3.27 km) | 188.6 m | 6.1 % | 12.6 % |
| cyclingcols (Formentor), first climb | MA-2210/MA-2200 9 m → col 207 m | ~3.4 km | ~198 m | n/a | n/a |

Disagreements: the length differs because of the start point. Cyclefiesta starts earlier in town, so its first km is a 3.6 % run-in. From its km 1 the climb is 2.6 km at 6.4 %.

Per-km: from cyclefiesta, which prints the gradients and the altitudes at km 1, 2 and 3 (43, 102 and 173 m) and at the col (209 m). The start of 7 m is the 43 m box minus the printed 3.6 % for km 1. The last piece is 0.6 km. The sum check gives 202 m. cyclingcols could not be used because the col (207 m) falls between its 500 m boxes.

Access: the DGT closes the Ma-2210 between km 2.0 and 19.6 to private cars from 15 May to 18 October 2026, 10:00 to 22:00. Bicycles are allowed. The dates change every year.

Quality: medium, because the sources differ by up to 0.5 km depending on the start.

#### Teide (from Los Cristianos via Vilaflor)

Variant: the classic climb from the south-coast resorts on the TF-28/TF-51 through La Camella and Arona to Vilaflor, then the TF-21 through the pine forest. It ends at El Retamar (2167 m), the high point of the continuous climb at the national park boundary. Beyond it, the road drops about 165 m over 3.5 km to Boca de Tauce and then crosses Las Cañadas.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (RetamarSW) | Playa de las Américas TF-1 22 m → El Retamar 2167 m | 34.0 km | 2145 m (page: 2147 m) | 6.3 % | 11.0 % |
| PJAMM 1278 | Los Cristianos → park sign on TF-21 | 33.2 km | 2109 m | 6.4 % | n/a |
| Strava 707733 "Teide" | Los Cristianos → ~2198 m | 32.8 km | 2095 m | 6.5 % | (18.5 %, GPS noise) |
| PJAMM 1278 (split) | Vilaflor → park sign | 12.3 km | 842 m | 6.9 % | n/a |
| cyclingcols (RetamarSW) from Vilaflor | Vilaflor 1380 m → 2167 m | 12.0 km | 787 m | 6.6 % | n/a |
| PJAMM 1887 | Los Cristianos → TF-21 road high point | 48.9 km | 2508 m | 4.4 % | n/a |

Disagreements: the length differs by 0.8 to 1.2 km because cyclingcols starts at the TF-1 rather than in Los Cristianos. The gain differs by 1.7 to 2.3 %, and the top altitude by about 30 m (DEM against survey). Riders who want to finish at the Parador or the cable car road high point should use the PJAMM 48.9 km figure, or cyclingcols "Teide", whose top is Tabonal Negro at 2324 m (from Puerto de la Cruz 43.0 km, from Puerto de Santiago 53.0 km).

Per-km: cyclingcols draws this long climb with 1 km boxes, and 31 of the 34 km gradients come straight from them. The boxes at 33 and 32 km to go are hidden. The values 85 m and 158 m are deduced: they are the only whole-metre values that fit the printed labels 6.5 / 7.5 / 6 % and the neighbouring boxes 22 m and 216 m. The first three kmGrades (6.3, 7.3, 5.8) are therefore deduced, not read, and accurate to about ±0.1 %. All 31 checkable gradient labels match their altitude differences, and the other 3 fit by construction. The sum check gives 2145 m.

Quality: medium. Snow can close the TF-21 above the park boundary for days in winter.

#### Pico de las Nieves (from Maspalomas via Fataga)

Variant: the southern approach on the GC-60 via Fataga, San Bartolomé de Tirajana and Ayacata. PJAMM calls it "the most popular, and the longest", and climbfinder lists it as the main Pico de las Nieves page.

| Source | Start → end | Length | Net gain | Total ascent | Avg | Max |
|---|---|---|---|---|---|---|
| cyclingcols (NievesS) | Playa del Inglés 71 m → 1930 m | 45.2 km | 1859 m | 2054 m at 1 km resolution (page: 2195 m) | 4.1 % | 21.0 % on the page, 15.0 % on the profile |
| Strava 1144873 "Maspalomas - Nieves" | Maspalomas → 1931 m | 44.8 km | 1823 m | 2150 m | 4.1 % | junk |
| climbfinder | Maspalomas → 1922 m | 44.5 km | n/a | 2056 m | 4.6 % | 10.5 % (100 m) |
| PJAMM 1283 | Maspalomas lighthouse → summit | 45.7 km | n/a | 2190 m | 4.1 % | n/a |

The climb is not continuous: at 1 km resolution its descents total 195 m. The calculator should therefore use segment-wise physics. The kmGrades contain negative values, and the average gradient understates the effort.

Per-km: from cyclingcols NievesS, with 47 boxes: the start, 0.2 km, then every km. All 46 printed labels match, descents included. The sum check gives 1859 m. The 21 % page maximum is presumably a very short pitch; the steepest stretch marked on the profile is 15.0 %.

Quality: high on length and net gain, which agree within 2 %. Total ascent depends on resolution (2054 to 2195 m).

#### Alto de l'Angliru (from La Vega, Riosa)

Variant: the Vuelta side from La Vega, ending at the road high point (1573 m). The cyclingcols profile runs on for 0.5 km, descending to 1554 m at its "Alto de l'Angliru" end point. The entry stops at the high point to match Wikipedia, climbfinder and cols-cyclisme. The notes give the full 13.2 km version.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (AngliruS), to the high point | La Vega 316 m → 1573 m | 12.7 km | 1257 m | 9.9 % | 23.0 % |
| cyclingcols full | 316 m → 1554 m | 13.2 km | 1238 m (page: 1263 m) | 9.4 % | 23.0 % |
| Wikipedia | La Vega → 1573 m | 12.5 km | ~1266 m | 10.1 % | 24 % |
| climbfinder | La Vega → 1573 m | 12.4 km | 1266 m | 10.2 % | 21.4 % (100 m) |
| cols-cyclisme | La Vega → 1570 m | 12.50 km | 1248 m | 9.98 % | 23.0 % |
| Strava 5316413 "Angliru (mirador)" | La Vega → ~1555 m | 12.7 km | 1228 m | 9.7 % | junk |
| PJAMM 16 | n/a | 13.1 km | 1220 m | 9.2 % | n/a |

Per-km: from cyclingcols AngliruS, using the boxes from 316 m to 1573 m. The first piece is 0.7 km (12.7 − 12), and the summit is the profile's 0.5 km mark. The sum check gives 1257 m (1257.3 from the rounded grades). All 27 half-km labels match, including the final −4 % descent of the full version.

Quality: high.

#### Lagos de Covadonga (from Covadonga)

Variant: the Vuelta's categorised climb, officially 12.5 km at 6.9 % (Vuelta 2024 stage 16, cyclingnews preview). The entry cuts the cyclingcols profile at its 12.5 km mark (245 m), about 0.3 km after the Covadonga junction, and ends at Lago de la Ercina (1120 m).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (Covadonga), cut at 12.5 km | Covadonga 245 m → Lago de la Ercina 1120 m | 12.5 km | 875 m | 7.0 % | 15.6 % |
| La Vuelta 2024 (via cyclingnews) | Covadonga → lakes | 12.5 km | ~862 m | 6.9 % | 16 % |
| cyclingcols full | Soto de Cangas 85 m → 1120 m | 19.0 km | 1035 m (page: 1110 m) | 5.4 % | 15.6 % |
| climbfinder "from Cangas de Onís" | → 1124 m | 14 km | 1038 m total | 7.4 % | 15.9 % (100 m) |
| cols-cyclisme | Soto de Cangas → 1134 m | 14.20 km | 1056 m | 7.44 % | 12.5 % |
| Zwift Insider | n/a | 14.5 km | 976 m | 6.2 % | n/a |

Disagreements: the 14 to 19 km versions add the valley run-in from Soto de Cangas.

Per-km: from cyclingcols Covadonga, using the boxes from 245 m to 1120 m. The first piece is 0.5 km. The sum check gives 875 m. There are two descents: a −5.2 % half-km about 4 km from the top, and a 1 km dip around Lago Enol (km 12 is −2.0 %). Total ascent at 500 m resolution is 921 m.

Access: the road to the lakes is closed to private cars on published dates (Easter, summer, long weekends), with a bus running instead. Bicycles are not affected (Turismo Asturias).

Quality: high.

### Austria (and the South Tyrol side of the Timmelsjoch)

Method for every entry with kmGrades: the cyclingcols profile image was downloaded, the rotated altitude labels were zoomed and read, every km (old GIF profiles) or 500 m (new PNG profiles) gradient was computed from the altitudes and compared with the printed gradient label (rounded to 0.5). All segments agreed within 0.5; no altitude had to be re-read. Per-km values were then grouped from the summit down, so a partial piece sits at the start. In every case the sum of the segment lengths equals lengthKm and the sum of the height differences equals topAltM - startAltM.

#### Großglockner High Alpine Road to Hochtor (from Bruck)

Chosen variant: north side from Bruck an der Großglocknerstraße, the start of the Glocknerkönig race and of the cyclingcols and cycloclimbing profiles. The first 10 km to Fusch are a false flat at about 1 %. The real climb starts after the Ferleiten toll station.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (HochtorN) | Bruck 759 m to Hochtor 2504 m | 33.6 km | 1745 m net (page: 1911 m total ascent) | 5.2 % | 13.0 % |
| cycloclimbing.com | Bruck/Krössenbach 755 m to Hochtor | 33.13 km | 1915 m total ascent (net 1749 m) | 5.8 % (on total ascent) | n/a |

Disagreements: none of substance. The lengths are 1.4 % apart and the net gain 0.2 %. The gap between 1745 m and 1911 m is the descent from Fuscher Törl (2428 m) to Fuscher Lacke (2272 m on the profile), which is climbed again. The per-km altitudes give 1901 m total ascent.

Per-km: cyclingcols HochtorN.gif, 35 altitudes at the km marks (759, 765, ... 2428, 2333, 2272, 2320, 2377, 2444, 2504). The first piece is 0.6 km. Two entries are negative (-9.5 and -6.1 %, the dip to Fuscher Lacke). Sum check: 1745 m = 2504 - 759.

Quality and rules: GROHAG toll road. The official price list has no bicycle category and cycloclimbing says there is no toll for cyclists. A 2011 plan for a 5 EUR cyclist fee at peak hours was withdrawn (radsport-news, 11.02.2011). The road is open from early May to early November, 6:00-20:00 in May, 5:30-21:00 from June to August and 6:00-19:30 from September; there is a night-driving ban outside these hours. In July 2025 GROHAG asked cyclists to start before 8:00 or after 15:00; its CEO confirmed this is a recommendation, not a rule. A voluntary 4 EUR accident insurance is sold at Ferleiten. Sources: https://www.cyclingcols.com/col/hochtor, https://cycloclimbing.com/alpspass1700paved/11hochtor.html, https://www.grossglockner.at/en/the-high-alpine-road/on-the-road/cycling, https://www.grossglockner.at/en/for-your-visit/prices-opening-times, https://www.grossglockner.at/en/article/radfahrer-interview_a676, https://www.radsport-news.com/freizeit/freizeitnews_67589.htm

#### Großglockner High Alpine Road to Fuscher Törl (from Bruck)

Chosen variant: the Glocknerkönig Classic course from the centre of Bruck to Fuscher Törl (2428 m). This is the event most riders know: 3000 starters in 2026, and the Classic is its main distance. With two Glockner entries, this one stands in for a separate Edelweißspitze entry. Edelweißspitze data follows below.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols HochtorN, cut at the 2428 m km mark | Bruck 759 m to Fuscher Törl 2428 m | 27.6 km | 1669 m | 6.0 % | 13.0 % (north road) |
| Glocknerkönig organiser (tour-magazin 2026, radsport-rennrad) | Bruck centre to Fuscher Törl 2428 m | 27.3 km | 1672 m | 6.1 % | n/a |
| cycloclimbing.com | Bruck/Krössenbach to Fuscher-Törl 2 (2428 m) | 27.07 km | 1673 m | 6.2 % | n/a |

Disagreements: lengths range from 27.07 to 27.6 km (within 2 %) and gains from 1669 to 1673 m. Because the cyclingcols profile has no label for the finish line, this entry ends at the km mark where the profile reaches 2428 m. That mark may sit a few hundred metres from the actual line.

Per-km: the first 28 entries of the Hochtor profile (0.6 km partial, then 27 whole km). Sum check: 1669 m = 2428 - 759.

Edelweißspitze (2571 m), not a separate entry. From Fuscher Törl, 7 cobbled hairpins lead to the top. It is the finish of the Glocknerkönig Ultra: 28.9 km and 1815 m (organiser). cyclingcols has its own profile, EdelweissspitzeN.gif: 28.8 km on the profile box (28.9 km on the page), 759 to 2571 m, 1812 m net (page 1813 m), 6.3 %, max 13.0 %. All 29 km checked against the labels. Its per-km values, first piece 0.8 km: 1.0, 0.4, 1.5, 0.6, 1.3, 0.4, 0.7, 0.8, 1.7, 2.9, 8.8, 9.0, 7.2, 2.9, 6.2, 10.4, 10.8, 9.8, 8.5, 9.2, 9.4, 10.1, 9.0, 10.9, 8.9, 10.6, 8.8, 9.0, 10.6. This profile is a separate survey: its altitudes along the shared road differ slightly from HochtorN (for example, Ferleiten falls about 1 km later). climbfinder measures Edelweißspitze from Fusch: 21.5 km, 1756 m, 8.2 %, steepest 100 m 11.9 %, top 2570 m. That matches the cyclingcols Edelweiss profile from its km-21 mark (816 m, 21 km, 1755 m).

Quality: high. Toll, season and cyclist rules are the same as for the Hochtor entry.

#### Kitzbüheler Horn (from Kitzbühel)

Chosen variant: to the end of the paved road at the summit transmitter (Gipfelhaus). This is the variant both cyclingcols and climbfinder measure, and the per-km data covers it completely. The race finish (Kitzbüheler Horn race, Tour of Austria 2016) is the Alpenhaus. On the cyclingcols profile the Alpenhaus is not on a 500 m mark, so it cannot be cut out cleanly. Its figures are in the notes instead.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (KitzbuhelerHorn.png) | Kitzbühel 737 m to summit 1990 m | 10.3 km | 1253 m (page 1255 m) | 12.2 % | 17.0 % |
| climbfinder | Kitzbühel to top 1986 m | 10.1 km | 1256 m | 12.4 % | 19.5 % (steepest 100 m) |
| salite.ch | Höglern 720 m to 1970 m | 9.7 km | 1250 m | 12.9 % | n/a |
| kitzbuehel.com (race course) | original race start 791 m to Alpenhaus 1666 m | 7.1 km | 875 m | 12.5 % | 22.3 % (claimed) |
| tour-magazin | to Alpenhaus 1670 m | 7.6 km | almost 1000 m | 12.7 % | 22 % |

Disagreements: the summit sources agree within 2 % on length and 0.5 % on gain. The tourism maximum of 22.3 % has no stated basis, and the surveyed sources show 17 to 19.5 %.

Per-km: 22 altitudes every 500 m (737, 753, 794, ... 1909, 1990). All 21 half-km gradients matched the labels. Grouped into a 0.3 km first piece and 10 whole km. Sum check: 1253 m.

Quality: high. It is a panoramic toll road with a toll gate at 1013 m. tour-magazin says cyclists ride it toll-free. It opens in May (10 May in 2025). On the profile the Alpenhaus lies between the 2.5 and 2.0 km-to-go marks (1652 and 1710 m).

#### Timmelsjoch (from Sölden)

Chosen variant: north side from Sölden, as measured by cyclingcols and climbfinder. Zwieselstein is a common alternative start and is described in the notes.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (RomboW) | Sölden 1357 m to Timmelsjoch 2474 m | 23.8 km | 1117 m net (page 1292 m total) | 4.7 % | 13.0 % |
| climbfinder | Sölden to top 2476 m | 22.1 km | 1259 m total ascent | 5.7 % (on total ascent) | 12.6 % |

Disagreements: the lengths differ by 7.7 %, but the climbing agrees: the per-km total ascent is 1262 m, against 1259 m from climbfinder. The difference is the start point in the long village of Sölden; the first 2 km on the cyclingcols profile gain only 33 m. Confidence is therefore medium.

Per-km: 25 altitudes at the km marks. The first piece is 0.8 km. There are three negative km: the dip at Zwieselstein (-1.7 %) and the descent of about 128 m after the Hochgurgl junction and toll station (-5.9 % and -6.9 %). Sum check: 1117 m net. From the Zwieselstein low point (km-19 mark, 1469 m) the climb is 19.0 km and 1005 m net, which means dropping the first 5 entries.

Quality: toll road (2026: car 20 EUR one way). The rates page lists no bicycle category. Cyclists ride at their own risk, and bicycle lights are compulsory. The road is closed in winter until May 2027.

#### Timmelsjoch / Passo del Rombo (from St. Leonhard in Passeier)

Chosen variant: south side from St. Leonhard in Passeier. This is the Oetztaler Radmarathon direction, its last climb. The start is in Italy (South Tyrol) and the top is on the border, so the country is IT.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (RomboE) | St. Leonhard 681 m to 2474 m | 29.0 km | 1793 m | 6.2 % | 12.7 % |
| climbfinder | St. Leonhard to top 2473 m | 29.1 km | 1806 m | 6.2 % | 14.1 % (steepest 100 m) |

Disagreements: none (0.3 % on length, 0.7 % on gain).

Per-km: 30 altitudes at the km marks. The 29.0 km are whole km, so there is no partial piece. Sum check: 1793 m.

Quality: high. The climb is irregular: the hard lower half is followed by an almost flat stretch from km 15 to 19 (1.5 to 3.9 %), then about 8 km at 9 to 10 %. The Italian side has tunnels, and bicycle lights are compulsory. One toll ticket covers both sides.

#### Kühtai (from Oetz)

Chosen variant: from Oetz, the Oetztaler Radmarathon direction (its first climb).

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (KuhtaiW) | Oetz 782 m to Kühtai Sattel 2017 m | 17.7 km | 1235 m (page 1242 m) | 7.0 % | 14.0 % |
| climbfinder | Oetz to top 2018 m | 18 km | 1241 m | 6.9 % | 15 % (steepest 100 m) |

Disagreements: none (1.7 % on length, 0.5 % on gain). A search snippet from mycols gives 17.6 km. Wikipedia's 16 km / 16 % (also a snippet) was not used.

Per-km: 37 altitudes every 500 m. All 36 half-km gradients matched the labels. Grouped into a 0.7 km first piece and 17 whole km. Sum check: 1235 m.

Quality: high. There is no toll. The easy section around Ochsengarten (km 10 and 11 at 2 to 3 %) separates two hard blocks.

#### Kaunertal Glacier Road (from Prutz)

Chosen variant: from Prutz. Every surveyed and per-km source measures from Prutz, not from Feichten or the toll station. The Feichten figures are given here and in the notes.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (Kaunertal) | Prutz 865 m to Weissee car park 2750 m | 38.7 km | 1885 m net (page 1966 m total) | 4.9 % | 13.6 % |
| cols-cyclisme.com (same data as salite.ch) | Prutz 866 m to 2750 m | 38.5 km | 1884 m | 4.89 % | 10.4 % |
| climbfinder | Prutz to top 2742 m | 38.6 km | 1898 m | 4.9 % | 13.1 % (steepest 100 m) |
| operator leaflet 2026 | toll station 1273 m to Weissee 2750 m | n/a | 1477 m | n/a | n/a |

Disagreements: none for the Prutz variant (all within 0.5 % on length and 0.7 % on gain). The cols-cyclisme maximum of 10.4 % comes from coarse segments.

Per-km: 40 altitudes at the km marks. The first piece is 0.7 km. Small negative entries (-0.2, -0.3, -1.4 %) fall along the Gepatsch reservoir. Sum check: 1885 m net. From Feichten: the cyclingcols km-27 mark (1292 m) gives 27.0 km and 1458 m (the last 27 entries). The salite profile puts Feichten (1287 m) at km 12 of 38.5 km, which gives 26.5 km and 1463 m.

Quality: high. The 2026 toll leaflet has no bicycle category, so the cyclist rule is not confirmed.

#### Rettenbach Glacier (from Sölden)

Chosen variant: from Sölden town, as on cyclingcols and on the Oetztal tourism road-bike route.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (Rettenbachferner) | Sölden 1353 m to 2795 m | 14.7 km | 1442 m (page 1449 m) | 9.8 % | 15.0 % |
| oetztal.com route (out and back) | Sölden 1347 m to 2798 m | 29.63 km round trip, about 14.8 km one way | 1457 m | 10.5 % (glacier road) | n/a |
| climbfinder | glacier-road turn-off to 2797 m | 12.5 km | 1385 m | 11.1 % | 14.5 % (steepest 100 m) |

Disagreements: climbfinder starts at the turn-off (a different start). From its km-13 mark (1387 m), cyclingcols gives 13.0 km and 1408 m. The oetztal.com one-way length is half of a round trip, which is approximate.

Per-km: 16 altitudes at the km marks. The first piece is 0.7 km. Sum check: 1442 m.

Tiefenbachferner (not a separate entry). The road continues from the Rettenbach junction through a tunnel (lights recommended), +3.4 km and +210 m according to oetztal.com. cyclingcols Tiefenbachferner from Sölden: 16.6 km, 1353 to 2788 m on its profile, 8.6 %, page 1500 m total ascent, max 15.0 %. salite.ch: 15.72 km, 1377 to 2829 m, 1452 m. The top altitudes differ by 41 m, which is why no separate entry was made.

#### Nockalm Road to Schiestlscharte (from Ebene Reichenau)

Chosen variant: south side from Ebene Reichenau to the Schiestlscharte (2024 m). It is the longest continuous climb on the Nockalm Road toll section. The north side from Kremsbrücke to the Eisentalhöhe is longer, but most of it is on the free access road below Innerkrems.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| climbfinder | Ebene Reichenau to Schiestelscharte 2024 m | 13.6 km | 964 m | 7.1 % | 13.3 % (steepest 100 m) |
| salite.ch (profile 000078, read at the Schiestlscharte point) | Ebene Reichenau 1062 m to 2024 m | about 14.0 km | 962 m | about 6.9 % | n/a |
| climbfinder (north alternative) | Kremsbrücke to Eisentalhöhe 2049 m | 17.8 km | 1101 m | 6.2 % | 10.6 % |
| salite.ch (north alternative) | Kremsbrücke 952 m to 2042 m | 18.1 km | 1090 m | 6.0 % | n/a |

Disagreements: 2.9 % on length (14.0 km was read from the salite x axis) and 0.2 % on gain. Eisentalhöhe is 2042 m on the operator site and 2049 m on the Austrian map.

Per-km: none. cyclingcols has no Nockalm profile. The salite profile uses segments of 0.5 to 3 km, ending with a 2.9 km block at 7.9 %, so kmGrades is null. startAltM (1060 m) is top minus climbfinder's gain.

Quality: medium. Operator: 34 km from Innerkrems to Ebene Reichenau, open early May to end of October, motorcycles banned 18:00-08:00. The operator status board lists bicycles, but the price list shows no bicycle fare, so the bicycle toll is not confirmed. Toll station on this side at about km 5.1 and 1300 m (salite).

#### Zillertal High Road to Zirmstadl (from Ried im Zillertal)

Chosen variant: northern ramp from Ried to Zirmstadl. tour-magazin recommends it for the full Höhenstraße, PJAMM also uses it, and it is the most direct of the five ramps.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| climbfinder | Ried to Zirmstadl 1794 m | 12.4 km | 1242 m | 10.0 % | 16.3 % (steepest 100 m) |
| PJAMM | Ried 551 m to Zirmstadl 1786 m | 11.6 km | 1235 m | 10.7 % | 14.1 % (steepest 400 m) |
| climbfinder | Kaltenbach to Zirmstadl | 10.9 km | 1220 m | 11.2 % | 14.5 % |
| climbfinder | Aschau to Zirmstadl | 10.3 km | 1229 m | 11.9 % | 17.8 % |
| salite.ch | Hippach to Melchboden 2035 m | 14 km | 1435 m | 10.3 % | n/a |

Disagreements: climbfinder and PJAMM differ by 6.5 % on length but only 0.6 % on gain, so confidence is medium. The numbers in the entry are climbfinder's; startAltM is derived and matches PJAMM's 551 m.

Per-km: none (no cyclingcols profile, and salite's segments are irregular). kmGrades is null.

Quality: medium. Toll road for motor vehicles only; cyclists ride free (PJAMM). The road is open from about mid/late May to late October. The highest point of the road, Melchboden (about 2020 m), lies beyond Zirmstadl over rolling terrain.

#### Silvretta High Alpine Road to Bielerhöhe (from Partenen)

Chosen variant: from Partenen village, as measured by climbfinder and bikeclimbs.

Important: the Partenen side has been closed to public traffic since the 2024/2025 rockfalls. The operator (silvretta-bielerhoehe.at) aims to reopen in summer 2029; ÖAMTC (9 June 2026) says probably 2030. In summer the Bielerhöhe can be reached from Tyrol (Galtür) toll-free, or from Vorarlberg by the Vermuntbahn. For an indoor calculator the climb is still valid, but the page should mention the closure.

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| climbfinder | Partenen to Bielerhöhe 2032 m | 15.1 km | 999 m | 6.6 % | 11.5 % (steepest 100 m) |
| bikeclimbs.com (DEM-based) | 1023 m to 2028 m | 15.43 km | 1005 m | 6.5 % | 16.7 % |
| salite.ch | Partenen 1113 m to 2036 m | 13.3 km | 923 m | 6.9 % | n/a |
| operator | Partenen toll station 1051 m, Bielerhöhe 2032 m | n/a | 981 m | n/a | n/a |

Disagreements: climbfinder and bikeclimbs agree within 2.2 % (length) and 0.6 % (gain). salite starts higher. Wikipedia gives the pass as 2037 m.

Per-km: none. salite lumps km 0.3 to 6.3 into one 9.3 % block. bikeclimbs publishes a fine DEM profile, but where it overlaps salite's surveyed altitudes it is up to 50 m lower mid-climb, with per-km differences of up to 3.5 points, so it was rejected and kmGrades is null.

#### Hahntennjoch (from Imst)

Chosen variant: from Imst, the start used by climbfinder, cols-cyclisme, cycloclimbing and salite. cyclingcols starts lower, at Brennbichl in the Inn valley. Its profile was used from the 14.0-km-to-go mark (800 m, in Imst).

| Source | Start to end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (HahntennE) from the 14.0 km mark | Imst 800 m to 1894 m | 14.0 km | 1094 m | 7.8 % | 14.2 % |
| cyclingcols full | Brennbichl 714 m to 1894 m | 16.9 km | 1180 m (page 1188 m) | 7.0 % | 14.2 % |
| climbfinder | Imst to 1894 m | 14.1 km | 1104 m | 7.8 % | 12.9 % (steepest 100 m) |
| cols-cyclisme / salite | Imst 826 m to 1884 m | 14 km | 1058 m | 7.56 % | n/a |
| cycloclimbing | Imst 824 m | 13.4 km | 1070 m | n/a | n/a |

Disagreements: the cut cyclingcols profile and climbfinder agree within 1 %. cols-cyclisme and cycloclimbing use a top about 10 m lower and a start about 25 m higher.

Per-km: 35 altitudes every 500 m. All 34 half-km gradients matched the labels (including one -0.4 % half km about 4 km from the top). From the 14.0 mark there are 14 whole km. Sum check: 1094 m. The full Brennbichl variant would add 0.9 km at 1.8 %, then 4.8 % and 2.2 %.

Quality: high. The road is closed in winter.

#### Open points

- Bicycle toll on the Kaunertal, Oetztal glacier and Nockalm roads: the operators' price lists have no bicycle category. Free passage is not confirmed for Kaunertal and Rettenbach; for Nockalm it comes only from a komoot note.
- Silvretta (Partenen side) is closed until about 2029/2030.
- Nockalm, Zillertal and Silvretta have no reliable per-km source.

### Italy

Method for all entries: per-km grades come from cyclingcols.com profile images (altitude labels at the start and at every 500 m mark, every 200 m on the older Tre Cime profile). Each 500 m (or 200 m) gradient computed from the labels was checked against the gradient printed on the profile (tolerance 0.5 points); km grades were then grouped from the summit down, so a partial piece sits at the start (`firstKmLength`). For every entry the sum of the altitude steps equals top minus start, and both match the cyclingcols page. Note: the metres figure on a cyclingcols page is total ascent; on climbs with dips (Fedaia, Giau from Caprile, Tre Cime) it is higher than the net gain used here. cyclingcols "max" is the steepest stretch it shows; climbfinder's figure is the steepest 100 m.

#### Passo dello Stelvio (from Prato allo Stelvio)

Variant: the 48-hairpin side from Prad am Stilfser Joch via Gomagoi and Trafoi, the side most riders mean by "the Stelvio".

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (StelvioE) | Prad 911 m → 2757 m | 24.8 km | 1846 m | 7.4 % | 12.0 % |
| climbfinder (from Prato) | Prato → 2757 m | 24.7 km | 1843 m | 7.5 % | 10.6 % (100 m) |
| salite.ch 004685 | Prato 950 m → 2758 m | 24.3 km | 1808 m | 7.4 % | n/a |

cyclingcols and climbfinder agree within 0.4 % on length and 0.2 % on gain, so confidence is high. salite.ch starts about 0.5 km later, at a higher point. Per-km: 50 segments, all within tolerance; the first piece is 0.3 km, so the first km entry covers 0.8 km. Sum check: 1846 m = 2757 − 911. The first ~1.8 km are nearly flat. The pass is closed in winter (Bormio tourism gives roughly late May to early November, from a search snippet).

#### Passo dello Stelvio (from Bormio)

Variant: the standard Bormio side via the galleries and the Umbrail junction.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (StelvioS) | Bormio 1198 m → 2758 m | 21.3 km | 1560 m | 7.3 % | 14.0 % |
| climbfinder | Bormio → 2765 m | 21.1 km | 1555 m | 7.4 % | 12.6 % (100 m) |
| salite.ch 004684 | Bormio 1225 m → 2758 m | 21.5 km | 1533 m | 7.1 % | n/a |

cyclingcols and climbfinder agree within 1 %, so confidence is high. The summit is 2758 m on this profile and 2757 m on the Prato profile, a 1 m difference. Per-km: 43 segments, all within tolerance. The first piece is 0.3 km. Sum check: 1560 m = 2758 − 1198. There is an easy kilometre at about 3 % around 5 to 6 km below the top.

#### Passo del Mortirolo (from Mazzo di Valtellina)

Variant: the classic Giro side from Mazzo (SP24, past the Pantani monument).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (MortiroloW) | Mazzo 544 m → 1857 m | 12.1 km | 1313 m | 10.9 % | 17.0 % |
| salite.ch 004118 (da Mazzo) | 552 m → 1852 m | 12.4 km | 1300 m | 10.5 % | n/a |
| salite.ch 004120 (Mazzo direttissima) | 552 m → 1855 m | 11.8 km | 1303 m | 11.0 % | n/a |
| climbfinder (from Mazzo) | Mazzo → 1853 m | 11.6 km | 1287 m | 11.1 % | 18.2 % (100 m) |

Gain agrees within 2 %, but length ranges from 11.6 to 12.4 km depending on where in Mazzo each source starts, so confidence is medium. cyclingcols puts the top at 1857 m; the pass is usually signed 1852 m. Per-km: 25 segments. Twenty-four are within tolerance. The first piece is only 0.1 km (544 → 546 m, 2 %) against a printed 3.5 %, which is within altitude rounding for a 100 m piece and has no practical effect. Sum check: 1313 m = 1857 − 544.

#### Passo di Gavia (from Ponte di Legno)

Variant: the south side from Ponte di Legno (narrow road), as asked.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (GaviaS) | Ponte di Legno 1296 m → 2621 m | 16.4 km | 1325 m | 8.1 % | 14.0 % |
| climbfinder | Ponte di Legno → 2622 m | 16.4 km | 1319 m | 8.0 % | 14.6 % (100 m) |
| salite.ch 004817 | 1258 m → 2621 m | 17.3 km | 1363 m | 7.9 % | n/a |

cyclingcols and climbfinder agree (0 % on length, 0.5 % on gain), so confidence is high. salite.ch starts lower in the village. Per-km: read from a small GIF zoomed 4x. All 33 segments are within tolerance. The first piece is 0.4 km. Sum check: 1325 m = 2621 − 1296. The road is open in summer only (Bormio tourism: early June to mid or late October, from a search snippet).

#### Monte Zoncolan (from Ovaro)

Variant: the steep Giro side from Ovaro via Liariis.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (ZoncolanW) | Ovaro 531 m → 1735 m | 9.9 km | 1204 m | 12.2 % | 19.0 % |
| climbfinder | Ovaro → 1730 m | 9.8 km | 1206 m | 12.3 % | 23.3 % (100 m) |
| salite.ch 003918 | Ovaro 525 m → 1735 m | 10.5 km | 1210 m | 11.5 % | n/a |

cyclingcols and climbfinder agree within 1 %, so confidence is high. Per-km: a small GIF zoomed 5x. All 20 segments are within tolerance. The first piece is 0.4 km, so the first km entry covers 0.9 km. Sum check: 1204 m = 1735 − 531. Four consecutive km average 14.9 to 16.6 %.

#### Passo Giau (from Selva di Cadore)

Variant: the classic hard side from Selva di Cadore. cyclingcols only has the whole south side from Caprile (15.6 km). This entry starts at that profile's km-10.0 mark (1328 m), which lies between Selva village (km 10.5, 1320 m) and the SP638 junction at the Codalonga bridge (km 9.5, 1335 m). The km-10 mark was chosen because its length is closest to the other sources (9.8 to 10.12 km). As a result, the first km holds 500 m of near-flat road (1.4 %).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (GiauS), cut at km 10.0 | 1328 m → 2236 m | 10.0 km | 908 m | 9.1 % | 13.0 % (whole S side) |
| cyclingcols (GiauS), full | Caprile 998 m → 2236 m | 15.6 km | 1238 m net | 7.9 % | 13.0 % |
| salite.ch 004821 | Selva 1314 m → 2236 m | 10.12 km | 922 m | 9.1 % | n/a |
| climbfinder | Selva → 2238 m | 9.8 km | 923 m | 9.5 % | 14.7 % (100 m) |
| giroditalia.it (snippet) | Selva | 9.9 km | n/a | 9.3 % | n/a |

Against salite.ch the cut agrees within 1.2 % on length and 1.5 % on gain, so confidence is high. The start point is a profile mark, not a surveyed start, and this should be stated if exact start fidelity matters. Per-km: all 32 segments of the full profile are within tolerance. The entry uses its last 20 segments. Sum check: 908 m = 2236 − 1328. Cortina/Pocol side, for the notes: cyclingcols from Cortina is 15.9 km / 1070 m (6.5 %, max 12 %), climbfinder 15.9 km / 1071 m, and salite.ch from Pocol itself is 8.6 km, 1520 → 2236 m.

#### Passo Pordoi (from Canazei)

Variant: Canazei (west) side. Both sides are about equally ridden: climbfinder has 35 reviews for Canazei and 34 for Arabba. Arabba is the Maratona dles Dolomites side, Canazei the usual Giro side. Canazei won because cyclingcols profiles it from its own start, which gives one clean, consistent entry. The Arabba side would need a cut from the 30.7 km Caprile profile.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (PordoiW) | Canazei 1447 m → 2239 m | 11.9 km | 792 m | 6.7 % | 9.0 % |
| climbfinder | Canazei → 2237 m | 12.1 km | 786 m | 6.5 % | 9.8 % (100 m) |
| salite.ch 004861 | 1456 m → 2242 m | 13.0 km | 786 m | 6.0 % | n/a |
| Arabba side: salite.ch 004860 | Arabba 1602 m → 2239 m | 9.4 km | 637 m | 6.8 % | n/a |
| Arabba side: climbfinder | Arabba → 2240 m | 9.2 km | 644 m | 7.0 % | 10.4 % (100 m) |
| Arabba side: cyclingcols PordoiE from km 9.0 | 1614 m → 2239 m | 9.0 km | 625 m | 6.9 % | n/a |

The Canazei side agrees within 1.7 % on length and 0.8 % on gain, so confidence is high. salite.ch's longer length starts lower. Per-km: all 24 segments are within tolerance. The first piece is 0.4 km. Sum check: 792 m = 2239 − 1447. For a possible Arabba entry later: on PordoiE the Arabba junction is about 9.3 km below the top. From the km-9.0 mark the grades are 7.3, 7.3, 7.4, 6.8, 7.4, 6.6, 6.9, 6.8, 6.0. Those 19 segments were checked and all are within tolerance.

#### Passo Fedaia (from Caprile)

Variant: the steep east side from Caprile via Rocca Pietore, Sottoguda and Malga Ciapela.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (FedaiaE) | Caprile 1002 m → 2057 m | 14.0 km | 1055 m net (page: 1066 total) | 7.5 % | 15.0 % |
| salite.ch 004803 | Caprile 998 m → 2057 m | 14.1 km | 1059 m | 7.5 % | n/a |
| climbfinder | (later start) → 2057 m | 12.8 km | 1002 m | 7.8 % | 15.8 % (100 m) |
| mycols | 1092 m → 2057 m | 12.6 km | 965 m | 7.9 % | 12.5 % |

cyclingcols and salite.ch agree within 1 %, so confidence is high. climbfinder and mycols start higher up the valley, so their figures are a different variant, not a disagreement in the data. Per-km: all 28 segments are within tolerance, with no partial piece. Sum check: 1055 m = 2057 − 1002. The last 5 km, from Malga Ciapela, run at 10.6 to 11.7 % per km.

#### Tre Cime di Lavaredo (from Misurina)

Variant: from Misurina (the Col Sant'Angelo turn-off from the SS48 at the north end of the lake) on the toll road to Rifugio Auronzo.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols ("Auronzo", from Col Sant'Angelo) | 1756 m → 2357 m (parking) | 7.4 km | 601 m net (page 648 total) | 8.1 % | 16.0 % |
| salite.ch 006309 | Misurina 1761 m → Rif. Auronzo 2333 m | 7.2 km | 572 m (list: 576) | 8.0 % | 19 % point |
| climbfinder "misurina" page | actually Passo Tre Croci → 2354 m | 10.0 km | 748 m | 7.5 % | 15.7 % (100 m) |

The start matches. cyclingcols runs about 0.2 km further than salite.ch, to the top car park, so length differs by 2.8 % and gain by 5 %. Confidence is medium. Per-km: this is an older profile with 200 m segments, and all 37 full segments are within tolerance. The start stub of under 50 m (1756 → 1757 m, labelled 2.5 %) cannot be checked and is merged into the first 0.4 km piece. Sum check: 601 m = 2357 − 1756. The climb dips about 40 m to the toll booth, which gives a −3.0 % km entry. Total ascent is about 641 m from the profile. The toll road requires online reservation for motor vehicles (dolomiti.it, June 2026). No official source says whether cyclists pay.

#### Jaufenpass / Passo del Giovo (from Sterzing)

Variant: east side from Sterzing/Gasteig, the Ötztaler Radmarathon side. cyclingcols starts at the SS44 Mareiterbach bridge on the edge of Sterzing (958 m). The first 0.9 km is a near-flat run-in.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (MonteGiovoE) | 958 m → 2094 m | 15.9 km | 1136 m | 7.1 % | 10.0 % |
| same profile from its km-15.0 mark | 978 m → 2094 m | 15.0 km | 1116 m | 7.4 % | n/a |
| salite.ch 004844 (da Casateia) | 970 m → 2094 m | 15.0 km | 1124 m | 7.5 % | n/a |
| climbfinder (from Casateia) | Gasteig → 2101 m | 14.9 km | 1127 m | 7.6 % | 10.3 % (100 m) |

The survey data agree: from the same start point, the profile is within 1 % of both other sources. The entry keeps cyclingcols' own start, so its length is 6 % longer than theirs, and confidence is medium. Per-km: all 32 segments are within tolerance. The first piece is 0.4 km. Sum check: 1136 m = 2094 − 958. St. Leonhard side, for the notes: cyclingcols 19.4 km / 1404 m (7.2 %, max 9 %), salite.ch 19.9 km, 695 → 2099 m.

#### Passo della Mendola / Mendelpass (from Kaltern)

Variant: Kaltern side via St. Anton and St. Nikolaus, which joins the SS42 from Eppan about 10 km below the top. cyclingcols starts at the SP14/SP15 junction below the village (362 m).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (MendolaSE) | Kaltern 362 m → 1363 m | 15.3 km | 1001 m | 6.5 % | 12.0 % |
| kalterersee.com (tourism) | Kaltern, Via delle Cantine 408 m → 1363 m | 15.4 km | 955 m | 6.2 % | n/a |
| climbfinder "from Kaltern/Caldaro" (slug gand-ganda) | → 1366 m | 14.8 km | 960 m | 6.5 % | 15.7 % (100 m) |
| Eppan variant: salite.ch 004637 (da Appiano) | 405 m → 1363 m | 14.8 km | 958 m | 6.5 % | n/a |
| Eppan variant: cyclingcols (from Ganda di Sotto) | n/a | 14.8 km | 954 m | 6.4 % | 8.0 % |

Length agrees with the tourism route (0.6 %), but gain is 4.6 % higher because cyclingcols starts about 45 m lower. climbfinder's route could not be pinned down: the page title says Kaltern but the slug points to Gand in Eppan. Confidence is medium. Per-km: all 31 segments are within tolerance. The first piece is 0.3 km. Sum check: 1001 m = 1363 − 362. The steepest part is the first 0.8 km through Kaltern (8.5 to 10 %).

### France

Method for every cyclingcols entry: each altitude box on the profile was read (zoomed crops for small or crowded parts), each 500 m gradient was computed as Δalt / 5 and compared with the printed label (all agreed within ±0.5 except the one case noted under Madeleine), then grouped into whole km counted from the summit. Σ Δalt equals top minus start by construction, and both match the cyclingcols page figures. "max" in the tables: cyclingcols = page max / steepest short stretch marked on the profile; climbfinder = steepest 100 m; others as stated.

#### L'Alpe d'Huez (from Le Bourg-d'Oisans)

Variant: the 21-hairpin D211 climb from the foot in Le Bourg-d'Oisans to the resort and Tour de France finish. This is the climb everyone means (Tour, Marmotte, climbfinder's main page with 205 reviews). cyclingcols' own side runs past the resort to the Col du Poutran, so the entry uses a sub-range of its profile between two 500 m marks: 16.0 km (718 m, foot of the D211) to 2.0 km (1859 m). That end point lies a little past the Tour finish line on Avenue du Rif Nel (about 1850 m).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols AlpeDHuezS, sub-range (used) | foot of D211 718 m → resort 1859 m | 14.0 km | 1141 m | 8.2 % | 11.7 % (profile) |
| cyclingcols full side | Bourg roundabout 722 m → Col du Poutran 1996 m | 16.4 km | 1274 m net (page 1279) | 7.8 % | 12.0 % |
| climbfinder (main page) | Le Bourg-d'Oisans → 1841 m | 14 km | 1122 m | 8 % | 11.3 % |
| cols-cyclisme | Bourg roundabout 728 m → Tour finish 1840 m | 14.6 km | 1112 m | 7.62 % | 14.0 % |
| Wikipedia (en) / Tour | foot → about 1860 m | 13.8 km | not given | 8.1 % | 13 % |
| PJAMM 118 | 724 m → 1800 m (DEM) | 13.95 km | 1080 m | 7.7 % | not given |

Disagreements: the length spread (13.8-14.6 km) comes from where the climb starts (roundabout vs foot of the D211) and where it ends (tourist office, Tour finish). The used sub-range matches climbfinder's 14 km exactly and its gain within 1.7 %. Confidence high.

Per-km: from cyclingcols' 500 m altitudes, km 16.0 → 2.0, 14 whole km, no partial piece. Σ = 1141 m = 1859 − 718. The hardest part is the first 3 km (8.3, 9.8, 9.2 %).

Quality: all 33 segment labels of the full profile matched; the altitude row was re-read zoomed. Resort road, open all year.

#### Mont Ventoux (from Bédoin)

Variant: the classic south side from Bédoin (D974) via Sainte-Estève, the forest and Chalet Reynard. It is the Tour side and has the most reviews (climbfinder 313).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols VentouxS (used) | Bédoin 308 m → summit 1911 m | 21.3 km | 1603 m | 7.5 % | 12.1 % (profile), page 13.0 % |
| PJAMM 40 | Bédoin → summit (DEM 1890 m) | 21.2 km | 1587 m | 7.5 % | not given |
| climbfinder | Bédoin → 1909 m | 20.8 km | 1594 m | 7.7 % | 13.3 % |
| Wikipedia (en) | Bédoin (lower start) → summit | 21.8 km (21.765) | 1617 m | 7.43 % | not given |

Disagreements: lengths differ by start point inside Bédoin. cyclingcols and PJAMM agree within 0.4 % on length and 1.0 % on gain. Confidence high.

Per-km: 1.3 % for the first 0.3 km, then 2.4 ... 10.6 %. Σ = 1603 m. Wikipedia also prints its own per-km table for its 21.765 km start; the shape agrees but the km are offset, so it was not mixed in.

Quality: all 43 labels matched. The summit road (above Chalet Reynard) is closed from about mid-November to mid-April, bicycles included (Ventoux Provence tourist office, updated 18 Nov 2026).

#### Mont Ventoux (from Malaucène)

Variant: the north-west side from Malaucène on the D974 via Mont Serein, the standard second side.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols VentouxW (used) | Malaucène 329 m → summit 1911 m | 21.1 km | 1582 m | 7.5 % | 11.9 % (profile), page 13.0 % |
| climbfinder | Malaucène → 1909 m | 21 km | 1577 m | 7.5 % | 13.4 % |
| Wikipedia (en) | Malaucène → summit | 21.5 km | 1570 m | not given | not given |
| PJAMM 65 | 340 m → 1861 m (DEM) | 21.2 km | 1523 m | 7.2 % | not given |

Disagreements: none of substance; cyclingcols and climbfinder agree within 0.5 % / 0.3 %. Confidence high.

Per-km: 0.1 km first piece (3.0 %), then 21 whole km. Σ = 1582 m. Steepest block is km 11-14 from the start (9.8-10.9 %).

Quality: all 43 labels matched. Road above Mont Serein closed from about mid-November to mid-May.

#### Mont Ventoux (from Sault)

Variant: from Sault village (D164), the easiest side. It starts with 1 km downhill to the Nesque bridge, then a long 4-6 % drag to Chalet Reynard, where it joins the Bédoin road for the last 6 km.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols VentouxE (used) | Sault 759 m → summit 1911 m | 25.5 km | 1152 m net, 1216 m total ascent | 4.5 % | 11.4 % (profile), page 13.0 % |
| Wikipedia (en) | Sault → summit | 26 km | 1210 m | 4.4 % | not given |
| climbfinder | Nesque bridge → 1909 m | 24.4 km | 1206 m | 4.9 % | 18.5 % (looks like an artefact) |
| PJAMM 105 | inconsistent (22.0 km in data, 24.2 km in text) | | | | |

Disagreements: climbfinder starts at the Nesque bridge, 1 km later; cyclingcols from that point is 24.5 km and 1216 m, so they agree. Wikipedia (same start, rounded) agrees within 2.0 % / 0.5 %. Confidence high. PJAMM not used.

Per-km: first piece 0.5 km at −6.2 %, second km −1.3 %, then climbing. Σ = 1152 m net. gainM is net; the calculator should know the total ascent is 1216 m.

Quality: all 51 labels matched, including the two downhill segments (printed in green).

#### Col du Tourmalet (west, from Luz-Saint-Sauveur)

Variant: the current D918 via Barèges and Super Barèges, the road the Tour uses.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols TourmaletW (used) | Luz-Saint-Sauveur 711 m → col 2115 m | 18.9 km | 1404 m | 7.4 % | 11.5 % (profile), page 12.0 % |
| climbfinder (via Super Barèges) | Luz → 2116 m | 18.9 km | 1403 m | 7.4 % | 14.1 % |
| Wikipedia (en) | Luz → col | 19.0 km | 1404 m | 7.4 % | 10.2 % |
| climbfinder (via Voie Laurent Fignon, old road) | Luz → 2115 m | 18.3 km | 1401 m | 7.7 % | 11.7 % |

Disagreements: none for the chosen road. The cyclists-only old road via the Pont de la Gaubie ("Voie Laurent Fignon") is 0.6 km shorter; it is a different variant and is mentioned in notes only. Confidence high.

Per-km: first piece 0.9 km (4.6 %), then 18 whole km. Σ = 1404 m. Last km 10.4 %.

Quality: all 38 labels matched; altitude row re-read zoomed. PJAMM (summit 2023 m) uses DEM heights and was not used.

#### Col du Tourmalet (east, from Sainte-Marie-de-Campan)

Variant: D918 from Sainte-Marie-de-Campan via Gripp and La Mongie.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols TourmaletE (used) | Sainte-Marie-de-Campan 851 m → col 2115 m | 17.1 km | 1264 m net (page 1267) | 7.4 % | 11.0 % (profile and page) |
| climbfinder | Sainte-Marie-de-Campan → 2115 m | 16.9 km | 1266 m | 7.5 % | 12 % |
| Wikipedia (fr) | 851 m → col | 17 km | not given | 7.4 % | not given |

Disagreements: within 1.2 % / 0.2 %. Confidence high.

Per-km: first piece 0.1 km (4.0 %), then 17 whole km. Σ = 1264 m. The first 5 km are about 4 % (with one nearly flat 500 m around km 2.1-2.6), then 8-10 %.

Quality: the first full-image label reading was misaligned; zoomed crops fixed it and all 35 labels then matched.

#### Col du Galibier (north, from Valloire)

Variant: the Galibier proper from Valloire, one entry. Riders usually arrive over the Télégraphe; those numbers are in the notes.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols GalibierN, sub-range (used) | Valloire 1409 m (18 km mark) → col 2642 m | 18.0 km | 1233 m | 6.9 % | 11.0 % (profile) |
| Wikipedia (en) | Valloire → col | 18.1 km | 1245 m | 6.9 % | 10.1 % |
| Wikipedia (fr) | Valloire church crossing 1403 m → col | 18.1 km | 1239 m (derived) | 6.8 % | not given |
| climbfinder | Valloire → 2642 m | 17.5 km | 1210 m | 6.9 % | 10.8 % |
| PJAMM 112 | 1420 m → 2611 m (DEM) | 17.4 km | 1191 m | 6.9 % | not given |

Télégraphe and full climb (for notes): cyclingcols Télégraphe 12.1 km, 715 → 1566 m, 851 m, 7.0 %; climbfinder 11.9 km, 848 m; Wikipedia 11.8 km, 846 m. Descent Télégraphe → Valloire 5.0 km, −157 m. Saint-Michel-de-Maurienne → Galibier: cyclingcols 35.1 km, 1927 m net, 2095 m total ascent; climbfinder 34.8 km, 2085 m; Wikipedia 34.8 km, 2120 m.

Disagreements: climbfinder and PJAMM start higher in Valloire. cyclingcols and both Wikipedias agree within 1 %. Confidence high.

Per-km: this cyclingcols profile has altitude boxes every 1 km (not 500 m), and labels are per km. The 18 km sub-range starts exactly on the 18 km mark, so all entries are whole km. Σ = 1233 m. All 36 labels of the full profile matched (including five downhill km from the Télégraphe).

Quality: summit road over the col, not the tunnel. The pass closes at the first snow and rarely reopens before early June.

#### Col du Galibier (south, from the Col du Lautaret)

Variant: D902 from the Col du Lautaret junction to the summit.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols GalibierSE/SW + LautaretW (used) | Lautaret 2057 m → col 2642 m | 8.6 km | 585 m | 6.8 % | 11.3 % (profile) |
| climbfinder | Lautaret → 2642 m | 8.6 km | 585 m | 6.8 % | 13.4 % |
| Wikipedia (fr) | Lautaret 2057 m → col | 8.65 km | 584 m (derived) | 6.75 % | not given |
| Wikipedia (en) | Lautaret 2058 m → col | 8.5 km | 585 m | 6.9 % | 12.1 % |

Disagreements: none of substance. Confidence high.

Per-km: cyclingcols has no separate Lautaret side. Its Briançon (SE) and Le Clapier (SW) profiles both carry altitude boxes every 1 km and give identical altitudes at the 8 → 0 km marks (2093 ... 2642 m). Those 8 whole km come straight from them, and all 8 labels matched. The first piece runs from the Lautaret (2057 m, top of cyclingcols' LautaretW) to the 8 km mark. Its length, 0.6 km, is GalibierSW 42.7 km minus LautaretW 34.1 km, both measured from Le Clapier (747 m). The Briançon pair gives 8.7 km instead (36.4 − 27.7), so the first entry (6.0 %) is uncertain by about ±1 %. This is the only kmGrades value in the set that rests on derived arithmetic; no pixel positions were used. Σ = 585 m.

#### Col d'Izoard (north, from Briançon)

Variant choice: the north side from Briançon (D902 via Cervières). Climbfinder shows the two sides about equally ridden (49 reviews Briançon, 53 for the south from Château-Ville-Vieille). The south side, with the Casse Déserte, is the one in most Tour images. But its start is not agreed: Guillestre gives 31.6-34.3 km, the D947 junction near Château-Queyras about 14-16 km. The Briançon side is one well-defined climb on which the sources agree.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols IzoardN (used) | Briançon Rond-Point du Queyras 1209 m → col 2360 m | 19.1 km | 1151 m net, about 1176 m total ascent (page) | 6.0 % | 10.0 % (profile), page 11.0 % |
| climbfinder | Briançon → 2361 m | 19.2 km | 1178 m | 6.1 % | 11.6 % |
| Wikipedia (fr) | Rond-point du Queyras 1208 m → col | 19.1 km | not given | 6 % | not given |
| Wikipedia (en) / cols-cyclisme | Briançon → col | 19 km | 1105 m | 5.8 % | 9.4 % |
| PJAMM 109 | 1198 m → 2245 m (DEM) | 18.5 km | 1070 m | 5.7 % | not given |

South side for notes: cyclingcols from Guillestre 34.3 km, 896 → 2360 m, 1541 m total ascent, 4.3 %, max 12.0 %; climbfinder from Château-Ville-Vieille 14.2 km, 1040 m, 7.3 %; Wikipedia (en) 15.9 km, 1095 m, 6.9 % from the D947 junction.

Disagreements: cyclingcols and climbfinder agree within 0.5 % / 0.2 % on total ascent. PJAMM's summit is 115 m too low, so it was not used. Confidence high.

Per-km: old-style GIF (565 px), upscaled ×3 for reading; all 39 labels matched, including the short descent around km 4-5 (−1.8 % km). Σ = 1151 m net.

#### Col de la Madeleine (south, from La Chambre)

Variant choice: La Chambre on the D213 (Maurienne). Note the sides: La Chambre is the SOUTH side, and Feissons-sur-Isère / Notre-Dame-de-Briançon / Aigueblanche (Tarentaise) is the NORTH side. La Chambre is taken as the more ridden side: climbfinder lists 32 + 27 reviews for its two La Chambre variants against 40 for Feissons (a weak popularity proxy).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols MadeleineS (used) | La Chambre 472 m → col 1993 m | 19.3 km | 1521 m | 7.9 % | 11.0 % (profile), page 12.0 % |
| climbfinder | La Chambre → 1994 m | 19.3 km | 1522 m | 7.9 % | 11.2 % |
| PJAMM 48 | 481 m → 1955 m (DEM) | 18.85 km | 1475 m | 7.85 % | not given |

North side for notes: cyclingcols from Notre-Dame-de-Briançon 25.3 km, 1588 m, 6.2 %; climbfinder from Feissons-sur-Isère 25.9 km, 1609 m, 6.2 %. Montgellafrey variant of the south side: cyclingcols 19.4 km, 1521 m; climbfinder 19.6 km, 1525 m.

Disagreements: none; cyclingcols and climbfinder agree almost exactly. Confidence high.

Per-km: first piece 0.3 km, then 19 whole km. Σ = 1521 m. The first piece computes 4.3 % but its label says 5 %, a gap of 0.67. Both altitudes (472, 485) were re-read zoomed and are certain. The likely cause is the 19.3 km length being rounded (a 0.26 km piece would give 5.0 %). The other 38 labels matched.

#### Col de la Croix de Fer (west, from Rochetaillée via Allemond)

Variant choice: the west side from the Romanche valley (Rochetaillée junction near Le Bourg-d'Oisans, through Allemond). It is the side Bourg-d'Oisans and Alpe d'Huez riders and the Marmotte route use. Climbfinder lists 85 reviews "from Allemont" against 38 + 9 for the two Saint-Jean-de-Maurienne roads. The full cyclingcols side from Rochetaillée is used, a published variant, rather than a cut at Allemond.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols CroixDeFerW (used) | Rochetaillée 710 m → col 2064 m | 32.1 km | 1354 m net, 1561 m total ascent | 4.2 % | 12.3 % (profile), page 13.0 % |
| Wikipedia (fr) | Rochetaillée → col | 31.5 km | not given | not given | not given |
| PJAMM 117 | 711 m → 2062 m (DEM) | 30.7 km | 1513 m total | 4.4 % | not given |
| climbfinder | Allemont → 2065 m | 29 km | 1506 m total | 5.2 % | 11.1 % |

East side for notes: cyclingcols from Saint-Jean-de-Maurienne 29.0 km, 565 → 2064 m, 1645 m total ascent, 5.2 %; climbfinder 28.1 km, 1543 m, 5.5 %; PJAMM 29.0 km, 1636 m.

Disagreements: sources disagree on where the west side starts (Rochetaillée vs Allemont, 3 km apart on flat road). Where they overlap, the data agree: climbfinder's 29 km matches cyclingcols from its 29 km mark. Lengths for the Rochetaillée start differ by 1.9 % (fr.wikipedia) and 4.3 % (PJAMM), and there is no second clean gain figure. Confidence medium.

Per-km: first piece 0.1 km, then 32 whole km. Five entries are negative and seven are below 1 %. They come from the flat valley start, Le Verney, the descent after Le Rivier d'Allemond (−5.2 % km) and the Grand'Maison lake dip (−2.1, −3.3 % km). All 65 labels matched (zoomed in three crops). Σ = 1354 m net; total ascent at 500 m resolution 1534 m (page 1561 m).

#### Col de la Madone (from Menton)

Variant: the classic climb from the Menton seafront on the D22, past the Gorbio and Sainte-Agnès turn-offs.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols MadoneE (used) | Menton D6007/D22 3 m → col 925 m | 14.8 km | 922 m | 6.2 % | 8.8 % (profile), page 9.0 % |
| climbfinder | Menton → 922 m | 14.5 km | 914 m | 6.3 % | 9.8 % |
| cols-cyclisme c789 | Menton → 925 m | 13.53 km | 904 m | 6.68 % | 12.0 % |
| cols-cyclisme c2203 (via D23 Val de Gorbio) | Menton → 925 m | 14.2 km | 913 m | 6.43 % | 9.0 % |

Disagreements: cyclingcols vs climbfinder 2.0 % on length (just outside the high threshold) and 0.9 % on gain. cols-cyclisme starts higher in Menton. Confidence medium.

Per-km: old GIF (444 px), upscaled. First entry 0.8 km (14.8 → 14.0), then 14 whole km. Σ = 922 m. Two boxes near the start (9 m, 18 m) are partly hidden behind map markers. The readings are the only ones consistent with the printed 500 m labels (2, 2, 2.5 %), and a 1 m error there changes the first entry by about 0.1 %. All 30 labels matched.

#### Puy de Dôme (from Clermont-Ferrand, Tour de France 2023 route)

Variant: the Tour de France 2023 stage 9 final climb, from Clermont-Ferrand (Avenue Raymond Bergougnan) up the D941 via La Baraque and La Font de l'Arbre. The last 4.5 km run on the reserved road around the cone to the summit finish.

Access rule (checked 2026-12-01): the road up the cone has been closed to all traffic, cyclists included, since the rack railway was built (works from 2010, train opened 2012); the half-width road that remains is kept for emergency access. Cyclists may ride it only at authorised events, chiefly the annual climb organised by the FFCT Puy-de-Dôme committee in late June with advance registration (rider reports from 25 June 2023 and 29 June 2025). Sources: cols-cyclisme warning on the climb page, climbfinder ("only allowed once a year, usually beginning of June"), inrng (2023). The Panoramique des Dômes site publishes no cycling rule, and no 2026 date was found.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| ASO Tour 2023 profile (used) | Clermont-Ferrand 390 m → summit 1415 m | 13.3 km | 1025 m | 7.7 % | not given |
| cyclingcols PuyDeDomeNE | Clermont-Ferrand D941/D69 383 m → 1415 m | 13.5 km | 1032 m | 7.6 % | 12.9 % (profile), page 13.0 % |
| PJAMM 1029 | 396 m → 1441 m | 13.8 km | 1048 m | 7.6 % | not given |
| climbfinder (last part only) | about 823 m → 1415 m | 5.8 km | 592 m | 10.3 % | 13.7 % |
| cols-cyclisme (last part only) | Panoramique car park → 1412 m | 4.0 km | 478 m | 11.95 % | 17.0 % |

Why ASO for kmGrades: the entry follows the Tour variant, and ASO's official climb profile gives per-km averages for exactly that start and finish. cyclingcols covers the same road from 0.2 km lower and agrees within 1.5 % / 0.7 %. Confidence high.

Per-km: ASO "pourcentage moyen par kilomètre", 13 whole km plus a final 0.3 km (lastKmLength 0.3). Sum check: Σ = 1020 m against 1025 m, within rounding. ASO's waypoint altitudes are less tidy: La Baraque 759 m, La Font de l'Arbre 820 m and the car park 883 m sit up to about 20 m off the cumulative per-km values. Its race km (170.5 → 184) also spans 13.5 km against the 13.3 km title. The shapes agree with cyclingcols: about 7-7.7 % for 5 km, an easy middle, then 11.4-12.2 % per km for the last 4.3 km.

maxGradePct 12.9 is taken from the cyclingcols profile of the same road, because ASO gives no max.

### Switzerland and Germany

Method for every entry with kmGrades: the cyclingcols.com profile image was downloaded, the altitude labels were read from zoomed crops, each 500 m (or 1 km on older profiles) gradient was recomputed from the altitudes and checked against the printed gradient label (tolerance 0.5), and the per-km values were then grouped from the summit down. The sum of the per-km height differences equals top minus start in every case. gainM is the net height difference; where the cyclingcols page prints a slightly larger figure, that is noted.

#### Grimselpass (from Innertkirchen)

Chosen variant: the north side from Innertkirchen. It is the long classic side and the one the Alpenbrevet and the Grimsel-Furka-Susten loop use. Climbfinder calls the short south side from Gletsch its "most popular" page, but that side is only 6 km.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (GrimselN) | Innertkirchen 626 m → 2164 m | 26.3 km | 1538 m net (page: 1544 m) | 5.8 % | 12.0 % (steepest stretch) |
| climbfinder | Innertkirchen → 2163 m | 26.3 km | 1534 m | 5.8 % | 10.4 % (steepest 100 m) |
| PJAMM | Innertkirchen | 26.7 km | 1523 m | 5.7 % | 17.3 % (steepest 91 m) |
| mycols | 652 m → 2165 m | 26.7 km | 1513 m | 5.7 % | 8.5 % (basis unknown) |
| Wikipedia de | Innertkirchen | 26 km | 1540 m | | 11 % |
| Alpenbrevet 2025 routebook | Innertkirchen | 25.6 km | 1572 m (event GPX) | 5.9 % | |

Disagreements: lengths agree (26.3 to 26.7 km). Gains of 1513 to 1572 m come from different start points and from total ascent versus net gain. Climbfinder and cyclingcols agree within 0.3 %, so confidence is high.

Per-km: cyclingcols GrimselN, 53 altitudes at 500 m marks plus the start. All 53 printed gradients match. The first entry is the 0.3 km partial piece. Sum check: 2164 − 626 = 1538 m, matches.

Quality notes: there is a near-flat stretch at Räterichsbodensee (about km 19.8 to 20.8). Bicycles are not allowed in the longer tunnel before Räterichsbodensee and must take the signposted bypass. The pass is closed in winter (Wikipedia de: October to May). Other side: from Gletsch 6 km / 412 m (climbfinder), or from Oberwald 12.2 km / 795 m (cyclingcols).

#### Furkapass (from Oberwald via Gletsch)

Chosen variant: the west side, measured from Oberwald. Climbfinder names Oberwald the most popular side, and the Alpenbrevet 2025 climbs it from there. Riders coming down the Grimsel join it at Gletsch, at km 6 (1756 m).

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (FurkaW_) | Oberwald 1368 m → 2429 m | 16.5 km | 1061 m | 6.4 % | 13.0 % (page) / 12.0 % (image) |
| climbfinder | Oberwald → 2428 m | 16.5 km | 1060 m | 6.4 % | 10.3 % (steepest 100 m) |
| mycols | 1393 m → 2429 m | 16.5 km | 1035 m | 6.1 % | 8.5 % |
| Wikipedia de | Oberwald | 16 km | 1063 m | | 11 % |
| Alpenbrevet 2025 routebook | Oberwald | 16.3 km | 1089 m (event GPX) | 6.5 % | |

Disagreements: none of substance. cyclingcols and climbfinder agree within 0.1 %, so confidence is high. The cyclingcols page prints a max of 13.0 %, but its own profile image marks 12.0 % as the steepest stretch (km 3.5 to 4 from the top, below Hotel Belvédère). The JSON keeps the page figure and the note says so.

Per-km: cyclingcols FurkaW_, 33 full 500 m segments (16.5 km has no odd piece). The first entry is 0.5 km. All 33 gradients match. Sum check: 2429 − 1368 = 1061 m, matches the page.

Quality notes: railway crossings at Gletsch and before the Muttbach bridge. There is a short cobbled tunnel between Oberwald and Gletsch. The pass is closed in winter (Wikipedia de: October to May). Other sides: from Gletsch 10.3 km / 669 m (climbfinder). From Realp (east) the climb is 12.4 km / 889 m / 7.2 % (cyclingcols), 12.2 km / 891 m (climbfinder) or 12.9 km / 894 m (mycols).

#### Sustenpass (from Innertkirchen)

Chosen variant: the west side from Innertkirchen. Climbfinder names it the most popular side, and it is the long classic ramp. The Alpenbrevet 2025 climbs the Wassen side instead, so that side is in the notes.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (SustenW) | Innertkirchen 625 m → 2224 m | 27.9 km | 1599 m net (page: 1603 m) | 5.7 % | 10.0 % |
| climbfinder | Innertkirchen → 2222 m | 27.6 km | 1597 m | 5.8 % | 9.3 % (steepest 100 m) |
| Wikipedia de | Innertkirchen | 28 km | 1599 m | | 9 % |
| mycols | 670 m → 2224 m | 28 km | 1554 m | 5.6 % | 7.5 % |

Disagreements: cyclingcols, climbfinder and Wikipedia de agree within 1.1 %, so confidence is high. mycols starts higher.

Per-km: cyclingcols SustenW. 55 of the 56 printed gradients match. The first partial piece (0.4 km) reads 7 against a computed 6.3. The printed 27.9 km is rounded, and a partial piece of about 0.36 km would give 6.9 %, so the altitudes are kept. The first entry covers 0.9 km. Sum check: 2224 − 625 = 1599 m, matches.

Quality notes: an easy section runs through the Gadmen valley (about km 10 to 14 at 1.6 to 4.9 %). After that the climb is mostly 6 to 9 %. Lights are compulsory in the tunnels, including the one at the summit. The pass sign stands beyond the summit tunnel, slightly lower. The pass is closed in winter (Wikipedia de: November to May). East side from Wassen: 17.7 km / 1308 m / 7.4 % (cyclingcols), 17.4 km / 1307 m (climbfinder), 18 km / 1308 m (Wikipedia de), 17.6 km / 1350 m (Alpenbrevet).

#### Kesselberg (from Kochel am See)

Chosen variant: the Kochel side on the B11 (Kesselbergstraße), up the hairpins above the Kochelsee to the pass at 858 m. From Urfeld (Walchensee) the climb is under 1 km.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| mycols (used) | 595 m → 858 m | 5.2 km | 263 m | 5.1 % | 6.1 % (coarse) |
| climbfinder | Kochel → 865 m | 5.4 km | 260 m | 4.8 % | 8.4 % (steepest 100 m) |
| PJAMM | → 858 m | 3.2 mi (about 5.15 km) | 831 ft (253 m) | 5 % | |
| Wikipedia de | Kochel village 605 m → 858 m | 7.9 km (incl. flat lakeside road) | 253 m | | |

Disagreements: length 5.15 to 5.4 km, gain 253 to 263 m. They agree within about 5 %, so confidence is medium. The entry uses mycols because it gives a consistent start, top and gain. maxGradePct uses the climbfinder steepest 100 m, because the mycols figure is clearly smoothed.

Per-km: none. cyclingcols has no Kesselberg, quaeldich blocks fetches, and bikeclimbs only has raw GPS noise. kmGrades is null.

Quality notes: since January 2025 motorcycles may not ride uphill from Kochel towards the Walchensee between 15:00 and 22:00 every day in the season, which Wikipedia de gives as 1 April to 31 October. This replaced the weekend and holiday ban that had applied since 1978. Cyclists are not affected. The speed limit is 60 km/h and car traffic is heavy (motorradonline.de, Wikipedia de).

#### Rossfeld Panoramastraße (from Unterau via Oberau)

Chosen variant: the north ascent from Unterau (B305/B319 junction). It follows the B319 to Oberau, then the Rossfeldstraße past the north toll station to the Hennenköpfl car park. This is the route of the Berchtesgaden tourism board's road-bike tour and of the historic Salzberg and Rossfeld races.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (RossfeldN) | Unterau 518 m → 1540 m | 10.9 km | 1022 m | 9.4 % | 13.0 % |
| climbfinder | Unterau via Oberau → 1540 m | 10.9 km | 1046 m (total ascent) | 9.6 % | 15.9 % (steepest 100 m) |
| Wikipedia de | whole ring road | about 16 km | | | 13 %, highest point 1570 m |

Disagreements: the lengths are identical. The gain differs by 2.3 %, just over the 2 % rule, so confidence is medium. Climbfinder reports total ascent, cyclingcols the net gain.

Per-km: cyclingcols RossfeldN. All 22 printed gradients match. The first entry covers 0.9 km. Sum check: 1540 − 518 = 1022 m, matches the page. Six of the eleven km are at 10 to 11 %.

Quality notes: the road is a toll road, open all year. The tourism board says the toll is only for motor vehicles. About 1.5 km of the crest is in Austria. Other starts: from Berchtesgaden via the south toll station, 12.5 km / 1015 m with a max of 19 % (cyclingcols), or 12.4 km / 1032 m (climbfinder). Via Obersalzberg/Klaushöhe, 13.4 km / 1031 m (cyclingcols) or 13.4 km / 1053 m (climbfinder). From Hallein (Austria), 13.8 km / 1094 m (cyclingcols). Climbfinder lists Hallein as its most popular side.

#### Schauinsland (from Freiburg-Günterstal)

Chosen variant: Günterstal to the Schauinsland road summit (1200 m). The steep part starts at the Bohrer, where the road to Horben branches off, about 3.5 km into this entry.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols, cut at Günterstal (used) | Günterstal 317 m → 1200 m | 15.0 km | 883 m | 5.9 % | 12.5 % (page, Freiburg climb) |
| cyclingcols (SchauinslandN) | Freiburg 273 m → 1200 m | 17.6 km | 927 m net (page: 928 m) | 5.3 % | 12.5 % |
| climbfinder | Freiburg → 1209 m | 17.2 km | 934 m | 5.4 % | 10.1 % (steepest 100 m) |
| mycols | Freiburg 302 m → 1200 m | 16.3 km | 898 m | 5.5 % | 9.8 % |
| Strava segment via tour-magazin.de | Bohrer → top | 11.45 km | 755 m | 6.9 % (as printed) | |

Disagreements: no second source measures from Günterstal exactly. The cyclingcols profile places Günterstal at its km-15 mark (2.6 km from Freiburg, 317 m). A quaeldich search snippet, a weaker source, puts it at km 2.5 and 320 m. For the full Freiburg climb, cyclingcols and climbfinder differ by 2.3 % in length and 0.8 % in gain. Confidence is medium because the Günterstal start rests on one surveyed source.

Per-km: cyclingcols SchauinslandN, an older profile with altitudes at every whole km. All 18 printed per-km gradients match. The entry takes the 15 whole km from the km-15 mark (317 m) to the top. Nothing is interpolated. Sum check: 1200 − 317 = 883 m. To approximate the Strava/Schauinslandkönig variant from the Bohrer, drop the first three values: that gives 12.0 km / 775 m from the km-12 mark (425 m).

Quality notes: motorcycles are banned on weekends and holidays from 1 April to 1 November (Wikipedia de). The road was the Deutschland Tour 2022 stage 3 finish climb. The Schauinslandkönig hill climb runs from the Bohrer to the cable-car top station.

#### Feldberg Pass (from Todtnau)

Chosen variant: Todtnau (B317/L126 junction) to the Feldbergpass on the B317 (1231 m). From Titisee the climb is only 3 % on average.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (FeldbergPassW) | Todtnau 640 m → 1231 m | 10.1 km | 591 m net (page: 592 m) | 5.9 % (page: 5.8 %) | 10.0 % |
| climbfinder | Todtnau → 1234 m | 10.2 km | 594 m | 5.8 % | 11.4 % (steepest 100 m) |
| mycols | 724 m → 1231 m | 8.1 km | 508 m | 6 % | 9.2 % |
| Wikipedia de | south-west ramp | about 7 km | 483 m | | 10 % |

Disagreements: cyclingcols and climbfinder agree within 1 %, so confidence is high. mycols and Wikipedia start higher up. avgGradePct is computed as gain / length (591 / 10100 = 5.85, rounded to 5.9). The cyclingcols page prints 5.8 %.

Per-km: cyclingcols FeldbergPassW. All 21 printed gradients match. The first entry is a 0.1 km piece. Sum check: 1231 − 640 = 591 m. The first 6 km are gentle at 2 to 5 %, the last 5 km run at 6 to 9 % through the hairpins.

Quality notes: the road is busy. The summit extension to the Feldberg (1493 m) on the road closed to cars is 4.4 km / 262 m with a max of 16.2 % (cyclingcols). Todtnau to the Feldberg summit is 15.8 km / 856 m (cyclingcols) or 15.8 km / 854 m (climbfinder). Climbfinder lists that summit climb as its most popular Feldberg side. From Titisee to the pass: 12.5 km / 402 m (cyclingcols).

#### Riedbergpass (from Fischen im Allgäu), optional Bavarian Alps climb

Chosen variant: the east side from the B19 at Fischen. Wikipedia de calls the Riedbergpass Germany's highest drivable pass road, and climbfinder names this side the most popular. Of the Bavarian Alps climbs checked, it was the only well-sourced road climb of real length. The others on cyclingcols are short: Sudelfeld from Bayrischzell 4.3 km / 331 m, Spitzingsattel 3.8 km / 352 m, Oberjoch 9.6 km at 3.8 %.

| Source | Start → end | Length | Gain | Avg | Max |
|---|---|---|---|---|---|
| cyclingcols (RiedbergE) | Fischen/B19 774 m → 1407 m | 8.7 km | 633 m | 7.3 % | 16.3 % |
| Wikipedia de | Fischen | 8.7 km | 621 m | | 16 % |
| climbfinder | Fischen → 1405 m | 8.2 km | 620 m | 7.6 % | 15.6 % (steepest 100 m) |
| mycols | Obermaiselstein 901 m → 1407 m | 5.4 km | 506 m | 9.2 % | 14.4 % |

Disagreements: cyclingcols and Wikipedia de agree on length and within 1.9 % on gain, so confidence is high. Climbfinder starts about 0.5 km later. mycols starts in Obermaiselstein.

Per-km: cyclingcols RiedbergE, an older profile with whole-km altitudes. All 9 printed gradients match. The first entry covers 0.7 km. Sum check: 1407 − 774 = 633 m. The first 3.7 km are easy (2.6 to 4.9 %), followed by 10.8 % and 12.4 %, two km at 8 % and a final km at 11 %.

Quality notes: Wikipedia de lists no winter closure. West side from Hittisau (Austria): 19.9 km / 693 m / 3.1 % (cyclingcols).
