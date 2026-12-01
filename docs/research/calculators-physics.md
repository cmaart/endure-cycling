# Cycling calculators: physics model, parameters, test cases

Research for three free calculators on the ENDURE site:

1. Power ↔ speed (modes: power → speed, speed → power, distance → time), in the style of the former kreuzotter.de "Rechner für Fahrradgeschwindigkeit/Leistung".
2. Climb time (power, masses, length, gradient or elevation gain → time, VAM, W/kg needed for a target time).
3. Gear / cadence → speed (chainring, cog, tyre size, cadence → speed, gear inches, development, gain ratio).

Researched 2026-12-01. Live web pages (bicyclerollingresistance.com, Gribble, bikecalculator.com) can change after this date.

## How to read this

Source quality tags used throughout:

- **[A]** peer-reviewed primary paper or an official standard, read in full or from its official abstract.
- **[B]** primary data from a lab, manufacturer, or domain expert, or a peer-reviewed source read only via a reliable reproduction (for example, a formula quoted in a peer-reviewed review).
- **[C]** secondary, unsourced, practitioner, or only partly verifiable. Do not present these numbers as "scientific" in public copy.

"Verified" means the number was read in the source itself or reproduced by running the source's own code. Every number that is an editorial choice by us (not from a source) is marked **(our choice)**.

The reference numbers in the test-case section were produced with a small reference implementation (Python, about 60 lines, kept outside the repo) of exactly the equations written down below. Gribble's and kreuzotter's numbers were produced by running their own published JavaScript in Node.

---

## 0. Recommended defaults at a glance

| Parameter | Default | Plausible input range | Basis |
|---|---|---|---|
| Gravity g | 9.80665 m/s² | fixed | standard gravity |
| Air temperature | 20 °C | −20 … 45 °C | (our choice) |
| Altitude | 0 m | −400 … 5000 m | (our choice) |
| Air density ρ | from ISA pressure at altitude + entered temperature, dry air: 1.2041 kg/m³ at 20 °C, 0 m | 0.7 … 1.4 kg/m³ | US Standard Atmosphere 1976 [A] |
| Humidity | ignored (effect ≤ 1.6 %) | optional 0 … 100 % | computed, §1.5 |
| Drivetrain efficiency η | 0.975 (derailleur, clean) | 0.90 … 1.00 | Martin 1998 measured 0.977 [A] |
| Wheel-bearing loss | P_WB = v·(91 + 8.7·v)·10⁻³ W (about 1–2 W) | on | Martin 1998 [A] |
| CdA upright city bike | 0.55 m² | 0.40 … 0.75 | Tengattini & Bigazzi 2018, 557 urban riders [A] |
| CdA MTB / flat bar | 0.36 m² | 0.32 … 0.42 | Bertucci 2013; Debraux 2009 [A] |
| CdA road, hands on tops | 0.40 m² | 0.30 … 0.50 | wind-tunnel spread, §1.6 [A/C] (weakest default) |
| CdA road, hoods | 0.36 m² | 0.30 … 0.42 | §1.6 [A] |
| CdA road, drops | 0.30 m² | 0.24 … 0.34 | §1.6 [A] |
| CdA aero bars (TT/triathlon) | 0.25 m² | 0.19 … 0.30 | §1.6 [A] |
| CdA reference rider | 1.78 m, 75 kg, scaled by Bassett frontal-area ratio | height 1.20 … 2.20 m, mass 30 … 200 kg | Bassett 1999 [B], §1.6 |
| Crr road race tyre 25–32 mm | 0.0032 | 0.0027 … 0.0040 | Martin/Kyle field; BRR drum [A/B] |
| Crr road training / puncture-resistant | 0.0055 | 0.0037 … 0.0070 | BRR drum [B] |
| Crr gravel 35–45 mm (on asphalt) | 0.0060 | 0.0035 … 0.0095 | BRR drum [B] |
| Crr MTB knobby 2.2–2.4" (on asphalt) | 0.0070 | 0.0035 … 0.0125 | BRR drum [B]; Bertucci 2013 [A] |
| Crr city/touring 37–50 mm | 0.0075 | 0.0045 … 0.0100 | BRR drum [B]; Tengattini 2018 field 0.0077 [A] |
| Surface multiplier | smooth asphalt 1.0, coarse asphalt 1.1, rough asphalt/chip seal 1.4, cobbles 1.7, hard gravel/dirt 2.0, loose gravel/grass 3.0 | — | weak evidence, §1.7 [B/C] |
| Bike mass | road 8.5, TT/tri 9.0, gravel 9.5, MTB 12, city/trekking 16, Dutch roadster 19 kg | 5 … 40 kg | §1.10 (partly our choice) |
| Rider mass | 75 kg | 30 … 200 kg | (our choice) |
| Wind | 0 km/h, headwind positive | −60 … 60 km/h | convention as kreuzotter/Gribble |
| Gradient | 0 % | −25 … +25 % | — |
| Cadence (power calculator) | not used in physics | — | §1.11 |
| Cadence (gear calculator) | 90 rpm | 30 … 150 rpm | (our choice) |
| Crank length | 172.5 mm | 150 … 185 mm | (our choice) |

---

## 1. Calculator 1: power ↔ speed

### 1.1 Equation of motion (Martin et al. 1998) [A]

Martin, Milliken, Cobb, McFadden & Coggan (1998), *J Appl Biomech* 14:276–291, is the validated reference model. Full text read (author-hosted PDF at the University of Utah). Their eq. 14:

```
P_TOT = [ P_AT + P_RR + P_WB + P_PE + P_KE ] / E_C

P_AT = ½ · ρ · (CdA + F_W) · V_A² · V_G          aerodynamic drag incl. spinning wheels
P_RR = V_G · cos(arctan G) · Crr · m_T · g         rolling resistance
P_WB = V_G · (91 + 8.7 · V_G) · 10⁻³               wheel-bearing friction [W, V in m/s]
P_PE = V_G · m_T · g · sin(arctan G)               potential energy (gradient)
P_KE = ½ · (m_T + I/r²) · (V_f² − V_i²) / (t_f − t_i)   kinetic energy incl. wheel inertia
```

Symbols and the values Martin used:

| Symbol | Meaning | Martin value |
|---|---|---|
| V_G | ground speed (m/s) | measured |
| V_A | air speed = V_G + tangential wind component (m/s); Martin splits wind into tangential V_W·cos(D_W − D_B) and normal V_W·sin(D_W − D_B) | measured |
| ρ | air density | 1.2234 kg/m³ in the sample calculation |
| CdA | drag area (m²), wind tunnel at 13.4 m/s, 90 rpm, front wheel spinning | 0.269 ± 0.006 (0° yaw), 0.265 (5°), 0.265 (10°), 0.255 (15°) |
| F_W | incremental drag area of rotating spokes (m²) | 0.0044 |
| Crr | rolling resistance coefficient, assumed speed-independent | 0.0032 (mean of Kyle 1988, 10 high-pressure clinchers on smooth asphalt, range 0.0027–0.0040) |
| P_WB | from Dahn et al. 1991 bearing torque T = 0.015 + 0.00005·N (N in rpm) per bearing pair | — |
| G | gradient as rise/run | 0.003 on their course |
| m_T | rider + bike mass | 90 kg in the sample |
| I, r | moment of inertia of both wheels, outside tyre radius | 0.14 kg·m², 0.311 m |
| E_C | drivetrain ("chain") efficiency | 0.97698 (= 1/1.023564, SRM vs. Monark ergometer) |
| g | gravity | 9.81 m/s² |

Validation: 6 male cyclists (1.77 ± 0.05 m, 71.9 ± 6.3 kg), aero-bar TT position, 38 road trials at 7–12 m/s on a 471.8 m concrete taxiway. Modeled vs. SRM power: R² = 0.97, standard error 2.7 W, means 172.0 vs. 172.8 W.

Component shares they report: aerodynamics 56–76 % (uphill direction) and 93–96 % (downhill direction) of total; rolling 10–20 %; bearings and kinetic energy about 1 % each (1–2 W); chain loss fixed at 2.36 % (2–7 W).

Two inconsistencies inside the paper (flag, not important for us):

- Appendix I divides by 0.976, while the text states 97.698 %. 208.2/0.976 = 213.3 W (their number); 208.2/0.97698 = 213.1 W.
- The text says a 2 % out-and-back course "would increase 40 km time approximately 1 % from 60:36 to 64:36". 64:36 is +6.6 %, not 1 %. Our reimplementation gives 64:22 (see §4.1).

Other models in the same family (all agree on the structure; only the parameters differ):

- di Prampero, Cortili, Mognoni & Saibene (1979), *J Appl Physiol* 47:201–206 [A, abstract]: towing tests of two riders, racing bike, "fully dropped", 5–16.5 m/s: total resistance R_T = 3.2 + 0.19·v² (N). The 0.19 term implies CdA ≈ 0.32 m² (Debraux 2011 lists 0.318). Frontal area modeled as a fraction of body surface area (DuBois).
- Olds et al. (1995), *J Appl Physiol* 78:1596–1611 [A, abstract]: "first principles" road model incl. wind, tyre pressure, wheel radius, altitude, relative humidity, rotational kinetic energy, drafting. Predicted vs. actual 26-km TT times r = 0.89, mean absolute difference 3.87 %.
- Bassett, Kyle, Passfield, Broker & Burke (1999), *Med Sci Sports Exerc* 31:1665–1676 [A, abstract]: track (hour record) model built on wind-tunnel data, body-size-to-frontal-area relation and SRM field data. Its frontal-area formula is in §1.6.

### 1.2 Steady-state form we should implement

For a constant-speed calculator, drop P_KE (and treat F_W as part of an "effective" CdA, because the CdA values in §1.6 come from riders on bikes with wheels; several are field values that already include wheel losses):

```
θ      = atan(grade / 100)                     grade in %
v_air  = v + w                                 w = headwind component, + headwind, − tailwind
F      = ½ · ρ · CdA · v_air · |v_air|         (signed: a tailwind faster than the rider pushes)
       + m · g · (Crr · cos θ + sin θ)          m = rider + bike (+ clothing/bottles)
P_wheel = F · v + v · (91 + 8.7 · v) · 10⁻³    last term = Martin bearing loss (optional)
P_rider = P_wheel / η                            if P_wheel > 0
P_rider = 0 (coasting; brakes absorb −P_wheel)    if P_wheel ≤ 0
```

Notes:

- Use exact `sin(atan(G))` and `cos(atan(G))`. The small-angle shortcut (sin θ ≈ G, cos θ ≈ 1) used by bikecalculator.com overstates gravity by 0.5 % at 10 % and by 2 % at 20 %.
- Apply η as a divisor of wheel power (Martin, Gribble: P_wheel = (1 − loss)·P_rider). kreuzotter multiplies instead (P_rider = C_m·P_wheel with C_m = 1.025 ⇒ η = 0.9756). The two are equivalent; only the parameterisation differs.
- Power entered by the user is crank or pedal power (power meter, smart trainer), that is, before the drivetrain loss.

### 1.3 Solving speed from power

P(v) is a cubic in v (one branch for v_air ≥ 0, another for v_air < 0). Options:

1. **Closed form (Cardano / trigonometric).** kreuzotter uses Cardano with the casus irreducibilis branch. Gribble (current JS, `CubicRealRoots`) solves `k·(v + V_hw)²·v + s·(F_gr·v − η·P) = 0` with k = ½ρCdA, picking the sign s of the air speed in advance: s = −1 only if there is a tailwind and η·P < F_gr·|V_hw|. Works, but needs care at the branch switch.
2. **Newton's method** (bikecalculator.com: start 20 m/s, tolerance 0.05 m/s, max 10 iterations, returns 0 on failure). Fragile on steep descents and in tailwinds.
3. **Recommended: bracketed solve (bisection or Newton safeguarded by bisection) on v ∈ [0, 40 m/s].**
   Why it is safe: for v > 0, P(v) = v·F(v) with F′(v) = ρ·CdA·|v + w| + (bearing term) ≥ 0. Wherever P(v) > 0, F(v) > 0, so P′(v) = F + v·F′ > 0. The positive branch is therefore strictly increasing and the root for any P > 0 is unique (Gribble's code comment states the same argument). For P = 0 the solve returns the coasting (terminal) speed where F(v) = 0. 60 bisection steps give < 10⁻¹⁶ m/s; cost is negligible in a browser.

Edge cases to handle in the UI:

- P = 0 on a flat or uphill road: no forward solution, show "0 km/h".
- Speed → power can return a negative wheel power (steep descent): show "0 W, coasting" and optionally the braking power.
- Tailwind faster than the rider: drag pushes; handled by the signed `v_air·|v_air|` term (kreuzotter refuses this case and shows an alert).

### 1.4 Distance → time

Steady state: t = d / v(P). Ignore kinetic energy for start/stop (Martin found P_KE ≈ 1 % in near-steady trials). Optional energy output: mechanical work = P·t (kJ). Food energy needs a gross efficiency: kreuzotter uses 22 % (kcal = P·t/921), bikecalculator.com 24–25 %. Gross efficiency depends strongly on work rate (Ettema & Lorås 2009, *Eur J Appl Physiol* 106:1–14 [A, abstract]); we did not verify a single number. If we show calories, label it an estimate and use a stated value such as 22 % **(our choice; flagged)**.

### 1.5 Air density [A]

Recommended:

```
p(h)  = 101325 · (1 − 2.25577·10⁻⁵ · h)^5.25588     Pa, h = altitude in m (ISA troposphere)
ρ     = p / (R_d · T)                                 R_d = 287.05 J/(kg·K), T = t°C + 273.15
```

Constants of the US Standard Atmosphere 1976 / ICAO ISA: T₀ = 288.15 K, p₀ = 101325 Pa, lapse rate L = 0.0065 K/m, g₀ = 9.80665 m/s², M = 0.0289644 kg/mol; 2.25577·10⁻⁵ = L/T₀ and 5.25588 = g₀·M/(R*·L). Pressure comes from the standard atmosphere for the altitude; density uses the temperature the user enters (the same approach as kreuzotter and Bassett 1999).

If the user can enter a real pressure, it must be the station pressure (QFE). Weather apps show sea-level-reduced pressure (QNH/MSLP), which is wrong at altitude. **Recommendation: do not offer a pressure field; altitude + temperature is enough.**

Humidity (optional): ρ = (p − e)/(R_d·T) + e/(R_v·T), R_v = 461.5 J/(kg·K), e = RH·e_s, e_s = 6.112·exp(17.62·t/(243.12 + t)) hPa (Magnus form, WMO-No. 8 CIMO Guide, Annex 4.B; read via the NCAR/EOL reproduction [B]). Effect computed with these formulas:

| t, RH | dry ρ | moist ρ | difference |
|---|---|---|---|
| 10 °C, 80 % | 1.2466 | 1.2421 | −0.37 % |
| 20 °C, 50 % | 1.2041 | 1.1989 | −0.44 % |
| 35 °C, 60 % | 1.1455 | 1.1311 | −1.26 % |
| 30 °C, 100 % | 1.1644 | 1.1460 | −1.58 % |

Debraux et al. 2011 (citing di Prampero 2000) also call the humidity effect "very small" and negligible. **Default: ignore humidity.**

Density formulas used by other calculators (computed values):

| t, altitude | ISA-based (ours) | kreuzotter: 1.293·273/(273+t)·e^(−1.2518·10⁻⁴·h) | bikecalculator.com: (1.293 − 0.00426·t)·e^(−h/7000) |
|---|---|---|---|
| 20 °C, 0 m | 1.2041 | 1.2047 | 1.2078 |
| 15 °C, 0 m | 1.2250 | 1.2257 | 1.2291 |
| 20 °C, 350 m | 1.1550 | 1.1531 | 1.1489 |
| 20 °C, 1000 m | 1.0680 | 1.0630 | 1.0470 |
| 10 °C, 2000 m | 0.9781 | 0.9711 | 0.9396 (−3.9 %) |
| 5 °C, 2500 m | 0.9354 | 0.9285 | 0.8898 (−4.9 %) |

kreuzotter's isothermal barometric formula stays within 0.7 % of ISA up to 2500 m. bikecalculator.com's 7000 m scale height understates density at altitude.

### 1.6 Drag area (CdA) per position [A]

CdA = Cd × projected frontal area. Most sources measure CdA directly; splitting it into Cd and A adds error (Crouch 2017: frontal area is not always the dominant factor; Zdravkovich found Cd varying 30 % between two riders of similar size).

**Measured CdA values (m²)**, from the tables in Debraux et al. 2011 (Table II) and Crouch et al. 2017 (Table 4), both read in full:

| Study | Method | Upright / tops | Hoods | Drops | Aero bars (TT) |
|---|---|---|---|---|---|
| Kyle & Burke 1984 | wind tunnel, static | 0.32 | | 0.26 | |
| Grappe et al. 1997 (1.75 m, 67 kg) | field | 0.299 | | 0.276 | 0.262 (Obree 0.216) |
| Martin et al. 1998 (n = 6) | wind tunnel, pedalling | | | | 0.269 ± 0.006 |
| Davies 1980 (n = 15) | wind tunnel | 0.280 (position unclear) | | | |
| di Prampero 1979 | towing | | | 0.318 | |
| Candau et al. 1999 | deceleration | 0.355 | | | 0.262–0.304 |
| Padilla et al. 2000 (hour record) | wind tunnel | | | | 0.244 |
| Jeukendrup & Martin 2001 | review values | 0.358 | | 0.307 | 0.240–0.269 |
| García-López et al. 2008 (5 pros) | wind tunnel, pedalling | 0.428–0.521 | 0.481 ± 0.017 | | 0.293–0.341 dynamic; 0.297 ± 0.013 |
| Gibertini & Grassi 2008 | wind tunnel, pedalling | 0.282–0.318 | | 0.275–0.289 | 0.223–0.235 |
| Defraeye et al. 2010 (1.83 m, 72 kg) | wind tunnel, static | 0.270 | | 0.243 | 0.211 |
| Underwood et al. 2011 | wind tunnel, pedalling | | | | 0.226–0.296 |
| Barry et al. 2014 | wind tunnel, pedalling | 0.343 | | 0.295–0.332 | |
| Barry et al. 2015 | wind tunnel, pedalling | | | | 0.214–0.251 |
| Debraux et al. 2009 (n = 7), MTB | field | | 0.361 ± 0.021 (on MTB) | | |
| Bertucci et al. 2013, MTB seated | field | 0.357 ± 0.023 | | | |
| Tengattini & Bigazzi 2018, 557 urban cyclists, Vancouver | field coast-down | **0.559 ± 0.170** | | | |

Generalisations from Crouch et al. 2017 (review of wind-tunnel studies) [A]:

- Cd ranges from about 0.6 (TT position) to above 0.8 (upright).
- Drops are 15–20 % lower in drag than upright straight-arm positions (stem/hoods); the TT position is 30–35 % lower.
- TT-position CdA varies by up to 40 % between wind-tunnel studies and up to 60 % between wind tunnels and other methods.
- A pedalling rider's Cd is about 6 % higher than a static rider holding the cranks horizontal.

Coggan (2011, co-author of Martin 1998) [B]: an average Cd of 0.707 for 8 riders in the Texas A&M tunnel (Kyle, *Cycling Science* 1991; range 0.652–0.793) gives "ballpark" CdA when multiplied by an estimated frontal area; overall imprecision 0.016–0.019 m² (5–10 %).

**Recommended defaults** (pedalling, 0° yaw, includes bike, for a reference rider of 1.78 m and 75 kg):

| Position | CdA (m²) | Reasoning |
|---|---|---|
| Upright city / Dutch bike | 0.55 | mean of 557 measured urban cyclists (Tengattini & Bigazzi 2018) |
| MTB / flat bar, seated | 0.36 | two independent field studies agree (0.357, 0.361) |
| Road, hands on tops | 0.40 | upright straight-arm values span 0.27–0.52; elite static values are low, pedalling and recreational values higher. **Weakest default (our choice).** |
| Road, hoods | 0.36 | anchors Crouch's ratios: 0.36 × (1 − 0.17) ≈ 0.30 drops, 0.36 × (1 − 0.32) ≈ 0.245 TT |
| Road, drops | 0.30 | median of drops values above ≈ 0.28–0.31 |
| Aero bars (TT/triathlon) | 0.25 | amateur range 0.24–0.30; elite 0.20–0.24 |

Always let the user overwrite CdA with their own measured value.

**Body-size scaling.** Options found:

- Bassett et al. 1999 (aero-bar position; formula verified via Debraux 2011 eq. 7 and Coggan 2011; original paper not read) [B]: `A_p = 0.0293 · h^0.725 · m^0.425 + 0.0604` (m², h in m, m in kg), n = 8, R² = 0.76, SEE = 0.009 m². The h^0.725·m^0.425 term is the DuBois body-surface-area form: DuBois BSA = 0.007184·m^0.425·h_cm^0.725 = 0.2025·m^0.425·h_m^0.725, so A_p ≈ 0.145·BSA + 0.0604 (the constant is roughly the bike).
- Heil 2001, *Eur J Appl Physiol* 85:358–366 (aero bars, n = 21) [A]: body A_p = 0.00433·STA^0.172·TA^0.0965·m^0.762 (r² = 0.73, SEE 0.017 m²), Cd ∝ m^−0.45 (Cd = 4.45·m^−0.45 from a literature meta-analysis), so CdA ∝ m^0.312. Needs seat-tube and torso angles.
- Heil 2002, *Eur J Appl Physiol* 87:520–528 (drop-style bars, 4 positions, n = 21) [A]: body A_p ∝ m^0.720; total A_p ∝ m^0.594; bicycle A_p nearly constant at 0.117–0.124 m² (mean 0.122).
- kreuzotter: own geometric body model, §1.13.

**Recommendation:** `CdA = CdA_position × A_p(h, m) / A_p(1.78 m, 75 kg)` with Bassett's formula. The bike constant damps the scaling sensibly. Ratios (computed):

| Rider | Bassett ratio | Heil m^0.312 ratio |
|---|---|---|
| 1.60 m, 50 kg | 0.818 | 0.881 |
| 1.65 m, 55 kg | 0.860 | 0.908 |
| 1.70 m, 65 kg | 0.926 | 0.956 |
| 1.75 m, 70 kg | 0.966 | 0.979 |
| 1.78 m, 75 kg | 1.000 | 1.000 |
| 1.80 m, 80 kg | 1.030 | 1.020 |
| 1.85 m, 85 kg | 1.069 | 1.040 |
| 1.90 m, 95 kg | 1.131 | 1.077 |
| 1.95 m, 110 kg | 1.211 | 1.127 |

Bassett scales more strongly than Heil's drag-area exponent because Heil found Cd falls with mass. The true answer lies between them. **Open question 3.**

### 1.7 Rolling resistance (Crr) per tyre type

**Field data on asphalt [A]:**

- Kyle 1988 (via Martin 1998): 10 high-pressure clinchers on smooth asphalt, Crr 0.0027–0.0040.
- Whitt & Wilson 1982 (via Martin 1998): 0.0016 (silk track tubular) to 0.0066 (touring tyre).
- Tengattini & Bigazzi 2018: 557 urban cyclists, Crr 0.0077 ± 0.0036 (coast-down; includes all bearing losses). Earlier coast-down on a road bike with 3 cm commuter tyres: 0.0064 ± 0.0013 (via Rothhämel 2022).
- Grappe et al. 1999, *Ergonomics* 42:1361 (via Rothhämel 2022): 0.003–0.0101 for a 22-622 tyre on tiles, depending on pressure 150–1200 kPa.

**Drum data [B]: bicyclerollingresistance.com (BRR)** protocol (read on their "The test" page): 77 cm drum covered in diamond plate ("to simulate an average road surface"), 42.5 kg per tyre, 28.8 km/h (8.0 m/s), 21.5–22.5 °C, 30 min warm-up, 3 runs per pressure; results in watts per tyre. BRR does not publish Crr. Conversion: `Crr = P / (42.5 · 9.80665 · 8.0) = P / 3334`.

| Tyre (BRR public column) | Watts | Crr |
|---|---|---|
| Road, "RR High" (80 psi for 25–27 mm, 72 psi for 28–30 mm): Continental GP 5000 S TR 28 / 30 / 25 | 9.7 / 10.0 / 10.1 | 0.0029 / 0.0030 / 0.0030 |
| GP 5000 clincher 25 with butyl tube | 12.1 | 0.0036 |
| GP 4000 RS 25 / GP 4 Season 25 | 12.3 / 17.6 | 0.0037 / 0.0053 |
| Schwalbe Durano family 25 | 19.0–23.5 | 0.0057–0.0070 |
| Continental Gatorskin 25 | 22.0 | 0.0066 |
| Gravel, "RR Low" (33 psi for 39–42 mm), 178 tyres: min / median / max | 11.4 / ≈19.6 / 32.0 | 0.0034 / 0.0059 / 0.0096 |
| Conti Terra Speed 40 / Schwalbe G-One RS 40 / Pirelli Cinturato Gravel H 40 / Panaracer GravelKing SK 40 / WTB Riddler 37 | 17.8 / 16.2 / 19.5 / 20.9 / 22.8 | 0.0053 / 0.0049 / 0.0058 / 0.0063 / 0.0068 |
| MTB, "RR Low" (25 psi for 51–55 mm): min / median / max | 11.7 / ≈23.5 / 42.2 | 0.0035 / 0.0070 / 0.0127 |
| Schwalbe Racing Ralph 2.25 / Conti Race King 2.2 / Maxxis Ikon 2.2 / Schwalbe Nobby Nic 2.25 | 21.5 / 15.7 / 27.0 / 20.5 | 0.0064 / 0.0047 / 0.0081 / 0.0061 |
| Touring/city, "RR High" (54 psi for 36–38 mm), 31 tyres: min / median / max | 14.2 / 23.0 / 33.4 | 0.0043 / 0.0069 / 0.0100 |
| Schwalbe Marathon Plus 37 / Marathon 37 / Conti Contact Urban 40 / Contact II 37 / Big Apple 50 | 25.5 / 21.3 / 19.7 / 24.3 / 21.7 | 0.0076 / 0.0064 / 0.0059 / 0.0073 / 0.0065 |

Medians are computed from the listed values on 2026-12-01.

Drum curvature: a 0.77 m drum deforms a tyre more than a flat road, and tyre-industry standards (ISO 28580 for car tyres) correct drum results by a square-root diameter factor. Applying such a factor here would lower the values by roughly 25 %. **We did not verify the ISO formula and recommend not applying any correction:** BRR's textured drum is meant to approximate an average road, and the uncorrected drum values agree with the field data (Kyle 0.0027–0.0040 vs. BRR 0.0029–0.0037 for race tyres; Tengattini 0.0077 vs. BRR touring median 0.0069).

**Recommended Crr defaults on good asphalt:** race 0.0032, training/puncture-resistant 0.0055, gravel 0.0060, MTB knobby 0.0070, city/touring 0.0075. Bertucci 2013 [A]: a smooth MTB tyre had 21 ± 15 % less rolling resistance than a knobby one.

**Speed dependence:** Martin assumes Crr constant. kreuzotter adds a dynamic term of 0.1 N per m/s (§1.13). Baldissera 2017 (*Proc IMechE P* 231:154) proposes speed-dependent coefficients; Rothhämel 2022 neglects the velocity-dependent part. **Default: constant Crr.**

**Surface multipliers (relative to good asphalt).** The evidence is thin. No peer-reviewed study gives a clean bicycle Crr table across all common surfaces.

| Surface | Evidence | Recommended multiplier |
|---|---|---|
| Smooth asphalt / concrete | baseline | 1.0 |
| Average to coarse asphalt | Rothhämel 2022 (KTH, pendulum, 42-559 tyre) [B]: coarse vs. fine asphalt +5–12 % (Table 1: 0.0105 vs. 0.00933 at 500 kPa; 0.0149 vs. 0.0141 at 100 kPa) | 1.1 |
| Rough / broken asphalt, chip seal | Analytic Cycling (Tom Compton) table [C]: asphalt 0.004, "rough but paved road" 0.008, smooth concrete 0.002, wooden track 0.001 (unsourced). Silca (Poertner) "impedance" articles: qualitative only. | 1.4 (our choice, between Rothhämel and Compton) |
| Cobbles | Fortier & Robin 2024 (École des Ponts / TotalEnergies team, test bench, conference abstract) [C]: read from bar chart, asphalt ≈ 0.0073 / 0.0063 / 0.0057 and cobbles ≈ 0.0099 / 0.0105 / 0.0113 at 3 / 4 / 5 bar ⇒ ratio 1.36 / 1.67 / 1.98 | 1.7 |
| Hard-packed gravel / dirt road | Steyn & Warnich 2014 (*S Afr J Res Sport* 36(2):179–193; GPS coast-down at 15 km/h, MTB tyres) [B/C]: means bituminous 0.002 ± 0.001, gravel 0.006 ± 0.002, grass 0.007 ± 0.002, sand 0.030 ± 0.006. Ratio gravel/bituminous ≈ 3, but the absolute bituminous value is implausibly low (below any drum value for MTB tyres), so the method is weak. | 2.0 (our choice, range 1.5–3) |
| Loose gravel / grass | same source, grass ≈ gravel | 3.0 (our choice) |
| Sand, snow | Steyn: sand 4.5–15× other surfaces; Fenre & Klein-Paste 2021 (*Cold Reg Sci Technol*, doi 10.1016/j.coldregions.2021.103282) [A, abstract]: Crr above 0.025 noticeably reduces comfort | do not offer |

Implement as `Crr = Crr_tyre × surface_multiplier` and label surfaces other than asphalt as estimates in the UI. **Open question 2.**

### 1.8 Drivetrain efficiency

- Martin 1998 [A]: SRM vs. Monark ergometer ⇒ 97.698 % (2.36 % loss).
- Spicer et al. 2001, "Effects of frictional loss on bicycle chain drive efficiency", *J Mech Des* 123:598–605 (doi 10.1115/1.1412848) [A paper, numbers via the 1999 JHU press release, C]: lab chain efficiency between 81 % (worst test) and 98.6 % (best test); larger sprockets ⇒ higher efficiency; lubrication (3 lubricants, or none) made no significant difference in the lab. Chain tension and sprocket size dominate.
- Kyle & Berto 2001, *Human Power* 52 [B]: 11 transmissions at 80/150/200 W, 75 rpm. Efficiency rises with load for all transmission types; hub gears are about 2 % less efficient than derailleurs; 12-tooth cogs are least efficient (gears using 12 t averaged 91.2 % vs. 93.5 % for 16 t in uncorrected data; ergometer losses add 2–2.5 %); Spicer found > 98 % with 52/15 at 200 W.
- Implementations: kreuzotter C_m = 1.025 for road bikes (η = 0.9756), 1.03 roadster, 1.05 tandem, up to 1.09 velomobile; Gribble 2 % loss; bikecalculator.com 5 % ("a guess", per its author).

**Recommended:** derailleur 0.975, hub gear 0.955, single-speed/fixed 0.98 (range 0.90–1.00).

### 1.9 Small terms

- Wheel-bearing friction (Martin, from Dahn 1991): P_WB = v·(91 + 8.7·v)·10⁻³ W ⇒ 1.4 W at 30 km/h, 2.1 W at 40 km/h. Cheap to include; leaving it out changes the 200 W flat speed by about 0.1 km/h (§4.2).
- Wheel rotation drag F_W = 0.0044 m² (Martin, specific to their aero wheels): fold into CdA.
- Wheel inertia I = 0.14 kg·m², r = 0.311 m ⇒ +1.45 kg equivalent mass. Only relevant for acceleration; not needed in a steady-state calculator.

### 1.10 Bike mass

| Source | Value |
|---|---|
| UCI Regulations Part I, art. 1.3.019 (quoted in press) [C] | race-bike minimum 6.8 kg |
| Tengattini & Bigazzi 2018, urban riders [A] | bike only 13.7 ± 3.3 kg; bike + cargo 18.3 ± 4.1 kg |
| kreuzotter defaults [B] | roadster 18, MTB (unsuspended) 12, tandem 17.8, racing bike 9.5, superman/hour-record 8, recumbents 11.5–18, velomobile 32 kg |

**Recommended defaults (our choice, from current manufacturer spec ranges; not a study):** road 8.5, TT/tri 9.0, gravel 9.5, MTB 12, city/trekking 16, Dutch roadster 19 kg. Tell users to include clothing, shoes, helmet and bottles (about 1–3 kg) in either rider or bike mass. Martin weighed bike and rider together.

### 1.11 Wind and cadence

- Wind: model only the component along the direction of travel (Martin's V_W·cos(D_W − D_B)); yaw changes CdA by < 6 % up to 15° (Martin Table 1), so ignore yaw. Weather forecasts give wind at 10 m height; wind at rider height is lower. **We found no source to cite for a conversion factor (open question 6); do not convert silently.**
- Cadence: only kreuzotter changes drag with cadence (CdA_rider × (1 + cadence/500), +18 % at 90 rpm; stated in its German FAQ, no reference). Crouch 2017 reports pedalling vs. static ≈ +6 % Cd, and our CdA defaults are mostly pedalling values. **Recommendation: no cadence input in calculator 1.**

### 1.12 Input ranges and validation

Power 0–1500 W; speed 0–100 km/h; grade −25 … +25 %; wind −60 … +60 km/h; temperature −20 … 45 °C; altitude −400 … 5000 m; η 0.90–1.00; custom CdA 0.15–1.0 m²; custom Crr 0.001–0.05; rider 30–200 kg; height 1.20–2.20 m; bike 5–40 kg. All ranges are our choice.

### 1.13 How kreuzotter.de modelled it (reverse-engineered from archived source)

kreuzotter.de by Walter Zorn ("Created by Walter Zorn" in the HTML) is offline: the live page returns HTTP 404 behind a certificate mismatch. The Wayback Machine has the page (`english/espeed.htm`, "Last modified: 11.9.2008"), the FAQ and the calculation script `speed.js`. `speed.js` is byte-identical in the 2011-07-19 and 2026-07-28 snapshots, so the model below is the one people remember. We ran the archived `speed.js` in Node with a mocked form and it reproduces the numbers below exactly.

**Equations** (EN/DE pages, FAQ, `speed.js`):

```
β        = atan(grade/100)
ρ        = ρ0 · 273/(273 + T) · exp(−ρ0·g·H/p0)           ρ0 = 1.293 kg/m³ (0 °C, sea level), p0 = 101325 Pa, g = 9.81
           code: Ka = 176.5 · exp(−0.0001253·H) · CdA / (273 + T)   (= ½ρ·CdA; 176.5 = 1.293·273/2)
F_rg     = 9.81 · (m_bike + m_rider) · (Cr_eff · cos β + sin β)
P        = C_m · V · ( ½ρ·CdA·(V + W)·|V + W| + F_rg + V · C_rVn )      C_rVn = 0.1 · cos β  [N per m/s]
V(P)     = Cardano formula of that cubic; casus irreducibilis branch for steep descents / tailwind
```

The barometric-formula image on the page shows "373/T"; the code uses 273. The image is a typo.

**Rider frontal area** (FAQ "How is the rider's frontal area calculated", with a diagram): the body is a block with two half-cylinders on its ends, inclined at an average angle λ of torso, arms and legs (weighted 8/6/3). Formula on the diagram: `A = sin λ · (√(rel·h·m/ρ_b) − m/(h·ρ_b)) + m/(h·ρ_b)`. In code, rel = 1 and ρ_b = 750 kg/m³:

```
w        = sqrt(m_rider / (h · 750))                     m: width = depth of the block
A_rider  = w · ((h − w) · sin λ + w)
CdA_rider = (1 + cadence · 0.002) · Cd_position · A_rider    (cadence forced to 0 when P ≤ 0)
CdA_bike = Cd_bike · (k_front · A_tyre_front + k_rear · A_tyre_rear + A_frame)
Cr_eff   = load_front · k_Crfront · Cr_front + (1 − load_front) · Cr_rear
```

So it is **not** DuBois/BSA-based; it is its own geometric model. The FAQ says it was tuned to frontal-area measurements, Tour magazine wind-tunnel data (1994) and SRM field data. No validation is published.

**Per-position table** (from `speed.js`, 2008+ version):

| Key | Label (EN) | Cd rider | sin λ (λ) | Cd bike | A frame m² | k tyre front / rear | front load | k Cr front | C_m | default bike kg | default tyres F/R |
|---|---|---|---|---|---|---|---|---|---|---|---|
| roadster | Roadster | 0.95 | 0.95 (71.8°) | 2.0 | 0.060 | 1.1 / 0.9 | 0.33 | 1.0 | 1.03 | 18 | touring / touring |
| mtb | MTB, unsuspended | 0.79 | 0.85 (58.2°) | 1.5 | 0.052 | 1.1 / 0.9 | 0.45 | 1.0 | 1.025 | 12 | offroad / offroad |
| tandem | Tandem, racing bars | 0.35 | 0.70 (44.4°) | 1.7 | 0.060 | 1.1 / 0.9 | 0.50 | 1.0 | 1.05 | 17.8 | medium / medium |
| racetops | Racing bike, hands on tops | 0.82 | 0.89 (62.9°) | 1.5 | 0.048 | 1.1 / 0.9 | 0.40 | 1.0 | 1.025 | 9.5 | narrow / narrow |
| racedrops | Racing bike, hands on drops | 0.60 | 0.67 (42.1°) | 1.5 | 0.048 | 1.1 / 0.9 | 0.45 | 1.0 | 1.025 | 9.5 | narrow / narrow |
| tria | Triathlon bike | 0.53 | 0.64 (39.8°) | 1.25 | 0.048 | 1.1 / 0.7 | 0.47 | 1.0 | 1.025 | 9.5 | narrow / narrow |
| superman | Superman position (hour record) | 0.47 | 0.55 (33.4°) | 0.90 | 0.044 | 0.9 / 0.7 | 0.48 | 1.0 | 1.025 | 8 | narrow / narrow |
| lwbuss | Long-wheelbase recumbent, USS | 0.85 | 0.64 | 1.7 | 0.039 | 0.66 / 0.9 | 0.32 | 1.25 | 1.04 | 18 | medium / touring |
| swbuss | Short-wheelbase recumbent, USS | 0.67 | 0.51 | 1.6 | 0.036 | 0.8 / 0.8 | 0.55 | 1.25 | 1.04 | 15.5 | wide / touring |
| swbass | Short-wheelbase recumbent, ASS | 0.60 | 0.44 | 1.25 | 0.031 | 0.85 / 0.84 | 0.55 | 1.25 | 1.04 | 11.5 | narrow / narrow |
| ko4 | Lowracer (Kreuzotter race) | 0.50 | 0.37 | 1.2 | 0.023 | 0.77 / 0.49 | 0.63 | 1.25 | 1.05 | 11.8 | narrow / narrow |
| ko4tailbox | Lowracer + tailbox | 0.41 | 0.37 | 1.15 | 0.026 | 0.77 / 0.3 | 0.63 | 1.25 | 1.05 | 13.5 | narrow / narrow |
| whitehawk | Streamlined lowracer | 0 (rider hidden) | — | 0.036 | 1 | 0.1 / 0.13 | 0.55 | 1.25 | 1.06 | 18 | narrow / narrow |
| questclosed | Velomobile Quest | 0 (rider hidden) | — | 0.090 | 1 | 0.26 / 0.16 | 0.72 | 1.5 | 1.09 | 32 | narrow / narrow |

**Tyre table** (front and rear chosen separately; values refer to asphalt; there is **no road-surface input** in kreuzotter):

| Tyre | Cr (static part) | tyre frontal area m² |
|---|---|---|
| narrow racing tyre (high pressure) | 0.0033 | 0.021 |
| medium-wide high-pressure slick | 0.0031 | 0.031 |
| wide high-pressure slick | 0.0029 | 0.042 |
| robust wide touring tyre (tread) | 0.0050 | 0.048 |
| Rinkowsky radial-ply tyre | 0.0016 | 0.042 |
| offroad tyre 1.75" | 0.0046 | 0.055 |

The FAQ explains the low Cr values: the dynamic term (0.1 N per m/s) carries the rest. At 10 m/s and 80 kg it adds the equivalent of Crr 0.0013.

**Defaults (metric mode):** height 172 cm, rider 71.3 kg, 20 °C, 350 m, 0 %, wind 0, cadence 90 rpm, power 160 W, bike mass from the position table. Tandem: height and mass ×2, power shown per rider. Calories: kcal = P·t/921 (22 % efficiency).

**Derived CdA** (172 cm, 71.3 kg, 90 rpm): roadster 0.746, MTB 0.571, tops 0.489, drops 0.340, triathlon 0.282, superman 0.207 m². These are high next to wind-tunnel values (tops 0.489 vs. about 0.27–0.36 measured), partly because of the +18 % cadence factor and the large bike share (roadster bike alone 0.312 m²).

**Version history:** the 2005 `speed.js` used different constants (for example Cd drops 0.57, Cd bike 1.2, C_m 1.03, race-tyre Cr 0.006 with no dynamic term). The German FAQ example ("14 % descent, 1000 m, cadence 150, 90 km/h: tops 1389 W, drops 48 W") reproduces **exactly with the 2005 constants**; the current code gives 1783 W and 382 W. The FAQ was not updated after the 2008 recalibration.

**Use for ENDURE:** copy the structure (modes, inputs, positions), not the constants or the code. The constants are an undocumented calibration, and the site's text and code are copyrighted. Our literature-based model gives similar speeds (see §4.3).

### 1.14 Other calculators compared

| Calculator | Model details (from its own code) |
|---|---|
| Gribble, gribble.org/cycling/power_v_speed.html (Steve Gribble) [B/C] | exact sin/cos of atan(grade); signed drag; g = 9.8067; drivetrain loss % (default 2); Crr default 0.005; CdA = A·Cd with defaults A = 5.4788 ft² (0.509 m²), Cd 0.63 ⇒ 0.3207 m²; ρ default 0.076537 lb/ft³ (1.226 kg/m³), separate ρ page; rider 165 lb, bike 17 lb; Cardano with sign handling (current JS, file version 11232026) |
| bikecalculator.com (Curt Austin, since 1997) [C] | small-angle grade; g = 9.8; η = 0.95 fixed; ρ = (1.293 − 0.00426·T)·e^(−h/7000); Crr clinchers 0.005, tubulars 0.004, MTB 0.012; CdA hoods 0.388, tops 0.445, bar ends 0.420, drops 0.300, aero bar 0.233 m²; Newton solver; defaults 100 W, 70 kg + 9 kg, 25 °C, 100 m |
| Analytic Cycling (Tom Compton) [C] | Crr guide: wooden track 0.001, smooth concrete 0.002, asphalt 0.004, rough paved 0.008; ρ 1.226 (sea level), 1.056 (1500 m), 0.905 (3000 m); "effective frontal area 0.4 to 0.7 typical" with Cd default 0.5; no drivetrain loss in its example |

---

## 2. Calculator 2: climb time, VAM, W/kg

### 2.1 Model

Same steady-state equation as §1.2 with the average gradient. Inputs: power, rider mass, bike mass, climb length, average gradient **or** elevation gain, position (default hoods), tyre (default race), η, temperature, altitude (use the mid-climb altitude for ρ).

Length and gain conventions:

- Climb databases and signs quote road length L and average gradient G = gain/L. Strictly, with G = rise/run and L along the road, gain = L·sin(atan G). At 7 % the difference is 0.24 % (10 km: 698.3 m vs. 700 m). **Recommendation:** when the user enters length + gain, set G = gain / √(L² − gain²) (exact), and when they enter length + G, gain = L·sin(atan G). Display G rounded to 0.1 %, so users see the familiar number.
- Time t = L / v(P). Using one average gradient on a climb with variable gradient gives a slightly optimistic (too short) time, because time per metre, 1/v(G), is convex in the gradient (Jensen's inequality). Segment-wise input would fix that; not needed for v1.
- Power is held constant. Altitude lowers sustainable power (Bassett 1999 modelled it); the calculator does not, and copy should say so.

### 2.2 VAM

Definition (Ferrari 2003, "The rider's performance: how to measure it?", 53x12.com, archived) [B]: VAM = *velocità ascensionale media*, metres climbed per hour: `VAM = gain_m · 3600 / t_s` (m/h). Ferrari's own example: Lucio Herrera, 830 m in 29'30" ⇒ 1688 m/h (we compute 1688.1). He notes that wind and altitude affect it and that climbs steeper than 7–8 % give the most comparable numbers.

W/kg from VAM:

- Gravity-only bound: W/kg ≈ VAM/367 (= g·VAM/3600, ignores bike mass, rolling, air, η). Source: Wikipedia [C], trivial physics.
- Empirical formula attributed to Ferrari [C; the paywalled part of his article could not be checked]: `W/kg = VAM / (200 + 10 · G%)`.
- Recommended: compute W/kg from the full model (§2.3 table). Comparison: for a pro (62 kg, 7.5 kg bike, CdA 0.32, ρ 1.00, 8 %, VAM 1800) the model gives 6.50 W/kg vs. Ferrari's 6.43. For a 70 kg amateur at 7 % and VAM 1000, the model gives 3.44 vs. Ferrari's 3.70. The formula fits pros and overstates amateurs by about 5–10 %.

Pro benchmarks [C, Wikipedia, no primary source]: 1800+ m/h (Froome-level), 1650–1800 (Tour de France GC top 10 / mountain stage winner), 1450–1650 (top 20), 1300–1450 (finishing mountain stages in the peloton), 1100–1300 ("autobus"). Use only as context.

Ferrari is a banned doping doctor. Naming him in public copy is a brand decision (open question 5). The term itself is neutral and standard (Strava uses "VAM").

### 2.3 Model table: VAM → W/kg

Rider 70 kg, bike 8 kg, hoods (CdA 0.36), Crr 0.0032, η 0.975, bearings on, ρ 1.05:

| Gradient | 600 m/h | 800 | 1000 | 1200 | 1400 | 1600 | 1800 |
|---|---|---|---|---|---|---|---|
| 5 % | 2.10 | 2.90 | 3.80 | 4.81 | 5.96 | 7.27 | 8.77 |
| 7 % | 1.99 | 2.70 | 3.44 | 4.22 | 5.05 | 5.94 | 6.89 |
| 9 % | 1.96 | 2.63 | 3.31 | 4.02 | 4.75 | 5.51 | 6.30 |
| 11 % | 1.93 | 2.59 | 3.25 | 3.93 | 4.62 | 5.32 | 6.04 |

(Ferrari formula at 1200 m/h: 4.80 / 4.44 / 4.14 / 3.87.) Lower gradients need more W/kg for the same VAM because the rider goes faster and air drag grows.

### 2.4 Outputs

- Time from power: t = L / v.
- VAM = gain·3600/t.
- W/kg (rider mass) = P / m_rider.
- Target time → required power: v = L/t, then P = P_rider(v) from §1.2 (no solve needed), W/kg = P/m_rider.

---

## 3. Calculator 3: gear / cadence → speed

### 3.1 Formulas (Sheldon Brown, sheldonbrown.com/gain.html) [B]

```
ratio            = chainring / cog
speed_kmh        = cadence_rpm · ratio · C_m · 60 / 1000          C = rolling circumference in m
development_m    = ratio · C_m                                      "metres of development", distance per crank revolution
gear_inches      = ratio · D_in                                     D = wheel diameter in inches
gain_ratio       = (D/2) / crank_length · ratio                     dimensionless, Sheldon Brown
D_mm (estimate)  = BSD + 2 · tyre_width_mm                          Sheldon: outside radius ≈ rim radius + tyre width
C_mm (estimate)  = π · D_mm
```

Sheldon's checks: 52/13 on a 622 mm rim with a 33 mm tyre ⇒ 8.64 m development; 53/19 with a generic 680 mm wheel and 170 mm cranks ⇒ radius ratio 2.0, gain ratio 5.58. Gear inches historically used the nominal "27 inch"; modern calculators (Sheldon's included) use the actual diameter. Use the actual diameter and say so.

### 3.2 Tyre sizes: ETRTO / ISO 5775

The ISO (ETRTO) designation is width-BSD in mm, for example 28-622. Bead seat diameters (Sheldon Brown, tire-sizing) [B]:

| BSD (mm) | Common names |
|---|---|
| 622 | 700C, 28", 29" (MTB), 700x23 … 700x50 |
| 584 | 650B, 27.5" |
| 559 | 26" MTB (26 x 1.00 … 2.125, fat bikes) |
| 571 | 650C, 26 x 1 |
| 630 | 27" (old road) |
| 590 | 650A, 26 x 1 3/8 |
| 507 | 24" MTB |
| 406 | 20" BMX / folding |
| 349 | 16 x 1 3/8 (Brompton) |

Circumference: formula vs. CatEye's measured table (CatEye tire guide PDF, manufacturer [B]):

| ISO | π·(BSD + 2w) mm | CatEye mm |
|---|---|---|
| 23-622 | 2099 | 2096 |
| 25-622 | 2111 | 2105 |
| 28-622 | 2130 | 2136 |
| 30-622 | 2143 | 2146 |
| 32-622 | 2155 | 2155 |
| 35-622 | 2174 | 2168 |
| 38-622 | 2193 | 2180 |
| 40-622 | 2205 | 2200 |
| 42-622 | 2218 | 2224 |
| 45-622 | 2237 | 2242 |
| 47-622 | 2249 | 2268 |
| 50-622 | 2268 | — |
| 54-622 (29x2.1) | 2293 | 2288 |
| 60-622 (29x2.3) | 2331 | 2326 |
| 40-584 (650x38B) | 2086 | 2105 |
| 50-584 (27.5x1.95) | 2149 | 2090 |
| 54-584 (27.5x2.1) | 2174 | 2148 |
| 57-584 (27.5x2.25) | 2193 | 2182 |
| 50-559 (26x1.95) | 2070 | 2050 |
| 54-559 (26x2.1) | 2095 | 2068 |
| 58-559 (26x2.35) | 2121 | 2083 |
| 25-571 (650x25C) | 1951 | 1952 |

For 622 road and gravel sizes the formula and CatEye agree within about 1 %. MTB tyres measure smaller than their nominal width, so the formula runs 1–3 % high. CatEye's own table is not internally consistent (40-584 at 2105 mm but 50-584 at 2090 mm). kreuzotter's cadence calculator lists measured diameters that also differ from the formula (for example 37-622 Ø 694 mm vs. 696 mm, 47-622 Ø 709 mm vs. 716 mm).

**Recommendation:** dropdown of common ISO sizes using π·(BSD + 2w) for road/gravel (it matches CatEye) and CatEye values for 26"/27.5"/29" MTB, plus a custom "circumference in mm" field. CatEye's manual recommends a loaded roll-out measurement for best accuracy.

### 3.3 Defaults and ranges

Chainring 50 (range 20–62), cog 17 (9–52), tyre 28-622, cadence 90 rpm (30–150), crank 172.5 mm (150–185). All our choice.

---

## 4. Test cases

### 4.1 Published cases (reproduce these)

| # | Source | Inputs | Expected | Our model |
|---|---|---|---|---|
| P1 | Martin 1998, Appendix I | V_G 8.36, V_A 10.91 m/s, ρ 1.2234, CdA 0.2565 + F_W 0.0044, m 90 kg, Crr 0.0032, G 0.003, V 8.28 → 8.45 m/s in 56.42 s, I 0.14, r 0.311, g 9.81 | P_AT 158.8, P_RR 23.6, P_WB 1.4, P_PE 22.1, P_KE 2.3, net 208.2 W; total 213.3 W (÷0.976); SRM measured 218 W | 158.8 / 23.6 / 1.37 / 22.1 / 2.30, net 208.2, ÷0.97698 = 213.1 W |
| P2 | Martin 1998, model application | CdA 0.264 + F_W 0.0044, Crr 0.0032, η 0.97698, bearings, flat, calm; total mass 81.9 kg and ρ 1.2234 are **our inference** (paper gives "mass = 71.9 kg"; 71.9 + 10 kg bike reproduces 255 W) | 255 W at 11 m/s | 254.7 W |
| P3 | same, 255 W, 4 m/s headwind / tailwind | as P2 | 8.63 / 13.67 m/s | 8.62 / 13.69 m/s |
| P4 | same, 40 km at 255 W | as P2 | calm 60:36; 4 m/s wind out-and-back 63:01; 2 % out-and-back 64:36 | 60:35; 63:01; 64:22 |
| P5 | Analytic Cycling example | 250 W, CdA 0.25 (A 0.5 × Cd 0.5), ρ 1.226, 75 kg, Crr 0.004, slope 0.03, no drivetrain loss | 7.46 m/s | 7.457 m/s |
| P6 | Gribble defaults, run with Gribble's JS in Node | 74.84 + 7.71 kg (165 + 17 lb), CdA 0.3207 m², Crr 0.005, ρ 1.2260, loss 2 %, g 9.8067 | 200 W → 33.496 km/h (20.813 mph); 22 mph → 231.43 W | same |
| P7 | kreuzotter defaults, run with archived speed.js in Node | racing bike drops, 172 cm, 71.3 kg, 9.5 kg, 20 °C, 350 m, 0 %, 90 rpm, narrow tyres | 160 W → 31.08 km/h, CdA 0.3397, Cr 0.0033; 30 km/h → 145.6 W; 8 %, 250 W → 12.79 km/h; 200 W into 15 km/h headwind → 25.26 km/h | (kreuzotter model, not ours) |
| P8 | kreuzotter, all upright positions at 160 W, defaults | as P7, default bike masses and tyres | roadster 23.67, MTB 25.98, tops 27.81, drops 31.08, triathlon 32.90, superman 36.10 km/h | — |
| P9 | bikecalculator.com defaults (formula from its JS) | 100 W, 70 + 9 kg, clincher 0.005, hoods 0.388, 25 °C, 100 m, η 0.95, g 9.8 | 24.21 km/h (computed from its JS; check in a browser) | — |
| G1 | Sheldon Brown | 52/13, 622 BSD, 33 mm tyre | 8.64 m | 8.646 m |
| G2 | Sheldon Brown | 53/19, 680 mm wheel, 170 mm crank | gain ratio 5.58 | 5.579 |
| V1 | Ferrari 2003 | 830 m in 29 min 30 s | 1688 m/h | 1688.1 m/h |

Martin's linear fit "v = 11.26 − 1.25·grade%" is a regression over −6 … +6 %; the model curve departs from it by up to 0.8 m/s at +6 %. Do not use the linear fit as a test.

### 4.2 ENDURE reference outputs (regression tests)

Model: §1.2 with bearings on, ρ = 1.2041 kg/m³ (20 °C, 0 m, dry), g = 9.80665, rider 75 kg, flat, calm. Tolerance ±0.02 km/h, ±0.2 W.

Power → speed (km/h):

| Setup (CdA, Crr, bike kg, η) | 100 W | 150 W | 200 W | 250 W | 300 W |
|---|---|---|---|---|---|
| Upright city (0.55, 0.0075, 18, 0.955) | 19.99 | 23.90 | 26.93 | 29.46 | 31.64 |
| MTB (0.36, 0.0070, 12, 0.975) | 23.21 | 27.73 | 31.25 | 34.17 | 36.71 |
| Road tops (0.40, 0.0032, 8.5, 0.975) | 24.77 | 28.85 | 32.06 | 34.76 | 37.10 |
| Road hoods (0.36, 0.0032, 8.5, 0.975) | 25.58 | 29.82 | 33.15 | 35.95 | 38.38 |
| Road drops (0.30, 0.0032, 8.5, 0.975) | 27.05 | 31.57 | 35.12 | 38.10 | 40.69 |
| Aero bars (0.25, 0.0032, 8.5, 0.975) | 28.59 | 33.41 | 37.20 | 40.37 | 43.13 |

Speed → power, road hoods, 83.5 kg: 20 km/h 53.8 W; 25 km/h 94.2 W; 30 km/h 152.4 W; 35 km/h 232.2 W; 40 km/h 336.9 W.

Other cases (road hoods, 83.5 kg unless stated):

- 200 W without bearing term: 33.25 km/h (with: 33.15).
- 200 W, 15 km/h headwind: 24.42 km/h; 15 km/h tailwind: 43.30 km/h.
- Coasting (0 W): −5 % hoods 47.71 km/h; −8 % drops (CdA 0.30) 66.93 km/h.
- Distance → time: 40 km at 200 W = 72.39 min; 100 km = 3.016 h.

Climbs (rider 70 kg, bike 8 kg, hoods 0.36, Crr 0.0032, η 0.975, bearings, 15 °C at the stated altitude; gain = L·sin(atan G)):

| Climb | Altitude for ρ (ρ) | Power | Speed | Time | VAM | W/kg | Ferrari formula |
|---|---|---|---|---|---|---|---|
| 10 km, 7 % (698.3 m) | 1000 m (1.0866) | 250 W | 14.80 km/h | 40.54 min | 1034 m/h | 3.57 | 3.83 |
| 10 km, 7 % | 1000 m | 200 W | 12.07 km/h | 49.72 min | 843 m/h | 2.86 | 3.12 |
| 13.8 km, 8.1 % (1114.2 m) | 1400 m (1.0349) | 280 W | 14.59 km/h | 56.77 min | 1178 m/h | 4.00 | 4.19 |
| 5 km, 5 % (249.7 m) | 500 m (1.1541) | 300 W | 21.77 km/h | 13.78 min | 1087 m/h | 4.29 | 4.35 |

Target time, 10 km at 7 %, 1000 m: 30 min → 353.5 W (5.05 W/kg); 40 min → 253.8 W (3.63); 45 min → 222.8 W (3.18); 60 min → 163.8 W (2.34).

Gears (formula circumference, crank 172.5 mm, 90 rpm):

| Gear, tyre | Gear inches | Development | Speed at 90 rpm | Gain ratio |
|---|---|---|---|---|
| 52/13, 33-622 | 108.3 | 8.646 m | 46.69 km/h | 7.98 |
| 52/13, 25-622 | 105.8 | 8.445 m | 45.60 km/h | 7.79 |
| 50/17, 28-622 | 78.5 | 6.265 m | 33.83 km/h | 5.78 |
| 34/34, 28-622 | 26.7 | 2.130 m | 11.50 km/h | 1.97 |
| 32/51, 60-622 | 18.3 | 1.463 m | 7.90 km/h | 1.35 |
| 50/11, 28-622 with CatEye 2136 mm | — | 9.709 m | 52.43 km/h | — |

### 4.3 Cross-calculator comparison (same rider)

75 kg + 8.5 kg bike, flat, calm, 20 °C, 0 m, 200 W:

| Calculator and setting | Speed | Main reasons for differences |
|---|---|---|
| ENDURE proposal, hoods (0.36 / 0.0032 / η 0.975) | 33.15 km/h | — |
| ENDURE proposal, drops (0.30) | 35.12 km/h | — |
| Gribble formula with CdA 0.36, its Crr 0.005, 2 % loss | 32.47 km/h | higher Crr |
| bikecalculator.com hoods (0.388, 0.005, η 0.95) | 31.33 km/h | higher CdA, Crr and loss |
| bikecalculator.com drops (0.300) | 33.91 km/h | |
| kreuzotter tops (1.78 m, 75 kg, 90 rpm) | 29.45 km/h (CdA 0.504) | large cadence and bike drag terms |
| kreuzotter drops | 33.02 km/h (CdA 0.348) | close to our drops/hoods |
| kreuzotter triathlon | 34.97 km/h (CdA 0.289) | |

kreuzotter default case in our model (172 cm, 71.3 kg, 9.5 kg, 20 °C, 350 m, 160 W; Bassett scale 0.963): drops 33.22 km/h, hoods 31.37 km/h, vs. kreuzotter drops 31.08 km/h. Calculators disagree by up to about ±10 % in speed for "the same" position. That spread is the honest uncertainty of position presets, so the page should say the result is an estimate and offer a custom CdA.

---

## 5. Open questions and uncertainties

1. **CdA presets for tops vs. hoods vs. MTB.** Measured values overlap heavily. Tops 0.40 is our choice; hoods and MTB both land at 0.36 from independent data. Decide whether presets should be ordered "logically" (tops > MTB > hoods) or stay data-anchored.
2. **Surface multipliers** beyond asphalt rest on a conference abstract (cobbles), a weak coast-down study (gravel) and unsourced tables. Either label them "estimate" in the UI or offer fewer surfaces.
3. **Body-size scaling**: Bassett ratio (stronger) vs. Heil m^0.312 (weaker). Bassett's formula was read via Debraux 2011 and Coggan 2011, not in the original paper. Exponent typos circulate online (Coggan's blog drops the 0.725 exponent in its HTML); Debraux 2011 eq. 7 has the full form.
4. **Bearing term**: include (validated, about 1 %) or leave out for simplicity? The tables in §4.2 include it.
5. **Naming Ferrari** in public copy (doping history). VAM itself is neutral.
6. **Wind input**: forecasts are at 10 m height; we found no citable conversion and suggest the UI says "wind at rider height" or offers no conversion.
7. **Calories** need an efficiency assumption (kreuzotter 22 %, bikecalculator.com 25 %). Ship without calories, or with a clearly marked estimate.
8. **BRR data**: the values are live and BRR's own; we only use derived Crr ranges. Check their terms before naming specific tyres or watt values on our page.
9. **kreuzotter**: the code and text are copyrighted. Building a calculator "in the style of" it is fine; copying `speed.js` or its constants as "the kreuzotter model" is not advisable.
10. Not verified in the original: Bassett 1999 full text; Spicer 2001 full text (numbers via the JHU press release); ISO 28580 drum correction; US Standard Atmosphere 1976 document (standard constants, not re-fetched); WMO-No. 8 (via the NCAR/EOL reproduction); UCI art. 1.3.019 (via press).

---

## 6. Sources

Physics model and validation

- Martin JC, Milliken DL, Cobb JE, McFadden KL, Coggan AR (1998). Validation of a mathematical model for road cycling power. *J Appl Biomech* 14:276–291. Full text: https://collections.lib.utah.edu/dl_files/b4/8e/b48ef26086091662c561e673d7bd990d77868437.pdf [A, read in full]
- di Prampero PE, Cortili G, Mognoni P, Saibene F (1979). Equation of motion of a cyclist. *J Appl Physiol* 47:201–206. https://pubmed.ncbi.nlm.nih.gov/468661/ [A, abstract]
- Olds TS et al. (1995). Modeling road-cycling performance. *J Appl Physiol* 78:1596–1611. https://pubmed.ncbi.nlm.nih.gov/7615475/ [A, abstract]
- Bassett DR Jr, Kyle CR, Passfield L, Broker JP, Burke ER (1999). Comparing cycling world hour records, 1967–1996. *Med Sci Sports Exerc* 31:1665–1676. https://pubmed.ncbi.nlm.nih.gov/10589872/ [A, abstract; formula via Debraux 2011 and Coggan 2011]

Aerodynamics

- Debraux P, Grappe F, Manolova AV, Bertucci W (2011). Aerodynamic drag in cycling: methods of assessment. *Sports Biomech* 10(3):197–218. PubMed https://pubmed.ncbi.nlm.nih.gov/21936289/ ; copy read: http://olivernash.org/2014/05/25/mining-the-strava-data/cycling_drag_force.pdf [A, read in full incl. Table II]
- Crouch TN, Burton D, LaBry ZA, Blair KB (2017). Riding against the wind: a review of competition cycling aerodynamics. *Sports Eng* 20:81–110. https://link.springer.com/article/10.1007/s12283-017-0234-1 [A, open access, read]
- Heil DP (2001). Body mass scaling of projected frontal area in competitive cyclists. *Eur J Appl Physiol* 85:358–366. https://pubmed.ncbi.nlm.nih.gov/11560092/ [A, abstract]
- Heil DP (2002). Body mass scaling of frontal area in competitive cyclists not using aero-handlebars. *Eur J Appl Physiol* 87:520–528. https://pubmed.ncbi.nlm.nih.gov/12355191/ [A, abstract]
- Defraeye T, Blocken B, Koninckx E, Hespel P, Carmeliet J (2010). Aerodynamic study of different cyclist positions. *J Biomech* 43:1262–1268. https://pubmed.ncbi.nlm.nih.gov/20171640/ [A, abstract; values via Debraux/Crouch]
- García-López J et al. (2008). Reference values and improvement of aerodynamic drag in professional cyclists. *J Sports Sci* 26:277–286. https://pubmed.ncbi.nlm.nih.gov/17943597/ [A, abstract; values via Debraux/Crouch]
- Tengattini S, Bigazzi AY (2018). Physical characteristics and resistance parameters of typical urban cyclists. *J Sports Sci* 36:2383–2391. https://pubmed.ncbi.nlm.nih.gov/29598811/ [A, abstract]
- Bertucci WM, Rogier S, Reiser RF (2013). Evaluation of aerodynamic and rolling resistances in mountain-bike field conditions. *J Sports Sci* 31:1606–1613. https://pubmed.ncbi.nlm.nih.gov/23713547/ [A, abstract]
- Coggan AR (2011). Estimation of CdA from anthropometric data. http://www.trainingandracingwithapowermeter.com/2011/04/estimation-of-cda-from-anthropometric.html [B, expert blog]

Rolling resistance

- Bicycle Rolling Resistance, test method: https://www.bicyclerollingresistance.com/the-test ; data pages: https://www.bicyclerollingresistance.com/road-bike-reviews , https://www.bicyclerollingresistance.com/cx-gravel-reviews , https://www.bicyclerollingresistance.com/mtb-reviews , https://www.bicyclerollingresistance.com/tour-reviews (retrieved 2026-12-01) [B]
- Rothhämel M (2022). On rolling resistance of bicycle tyres. IAVSD 2021. https://kth.diva-portal.org/smash/get/diva2:1633535/FULLTEXT01.pdf [B, read in full]
- Fortier A, Robin M (2024). Impact of road surface on rolling resistance in road cycling. Sports Physics 2024 abstract. https://sportsphysics24.sciencesconf.org/586761/document [C, values read from a bar chart]
- Steyn WJvdM, Warnich J (2014). Comparison of tyre rolling resistance for different mountain bike tyre diameters and surface conditions. *S Afr J Res Sport Phys Educ Recreat* 36(2):179–193. https://repository.up.ac.za/bitstream/2263/42518/1/Steyn_Comparison_2014.pdf [B/C, read in full]
- Fenre MD, Klein-Paste A (2021). Bicycle rolling resistance under winter conditions. *Cold Reg Sci Technol*. https://doi.org/10.1016/j.coldregions.2021.103282 [A, abstract]
- Analytic Cycling (Tom Compton), speed page and input guide: http://www.analyticcycling.com/ForcesSpeed_Page.html [C]

Drivetrain

- Spicer JB, Richardson CJK, Ehrlich MJ, Bernstein JR, Fukuda M, Terada M (2001). Effects of frictional loss on bicycle chain drive efficiency. *J Mech Des* 123:598–605. https://doi.org/10.1115/1.1412848 [A, not read]; JHU press release: https://www.sciencedaily.com/releases/1999/08/990819180058.htm [C]
- Kyle CR, Berto FJ (2001). The mechanical efficiency of bicycle derailleur and hub-gear transmissions. *Human Power* 52. https://www.ihpva.org/HParchive/PDF/hp52-2001.pdf [B, read]

Air

- U.S. Standard Atmosphere, 1976 (NOAA/NASA/USAF), NASA-TM-X-74335. https://ntrs.nasa.gov/citations/19770009539 [A, standard constants, not re-fetched]
- WMO-No. 8 (CIMO Guide), Annex 4.B, saturation vapour pressure; reproduced by NCAR/EOL (Vömel): https://www.eol.ucar.edu/data-software/conventions-and-standards/water-vapor-pressure-formulations [B]

Calculators

- kreuzotter.de (Walter Zorn), archived: page https://web.archive.org/web/20110719053333/http://www.kreuzotter.de/english/espeed.htm ; script https://web.archive.org/web/20260728065530/http://www.kreuzotter.de/speed.js ; 2005 script https://web.archive.org/web/20050409142137/http://www.kreuzotter.de:80/speed.js ; FAQ EN https://web.archive.org/web/20110724192547/http://www.kreuzotter.de/english/espeedfaq.htm ; FAQ DE https://web.archive.org/web/20120611081416/http://www.kreuzotter.de:80/deutsch/speedfaq.htm ; frontal-area diagram https://web.archive.org/web/20260124102204/http://www.kreuzotter.de/images/efrontalarea_body.gif ; cadence calculator https://web.archive.org/web/20260519100348/http://www.kreuzotter.de/english/ecadence.htm [B, primary for what kreuzotter did; not a validation]
- Gribble S. Cycling power and speed. https://www.gribble.org/cycling/power_v_speed.html ; JS https://www.gribble.org/cycling/js/power_v_speed.js [B/C]
- Austin C. Bike Calculator. http://bikecalculator.com/ ; JS http://bikecalculator.com/bikecalculator.js ; method http://bikecalculator.com/what.html [C]

Climbing

- Ferrari M (2003). The rider's performance: how to measure it? 53x12.com, archived: https://web.archive.org/web/20030701201421/http://www.53x12.com/do/show?page=article&id=21 [B, public part only]
- Wikipedia, VAM (bicycling): https://en.wikipedia.org/wiki/VAM_(bicycling) [C]

Gears and tyres

- Brown S. Gain ratios: https://www.sheldonbrown.com/gain.html ; Tire sizing: https://www.sheldonbrown.com/tire-sizing.html [B]
- CatEye tire size guide (PDF): https://www.cateye.com/data/resources/tire_guide_jp.pdf ; roll-out advice: https://cateye.com/manual/en/sensor_portal/guide1_tire.html [B]

Other

- Ettema G, Lorås HW (2009). Efficiency in cycling: a review. *Eur J Appl Physiol* 106:1–14. https://pubmed.ncbi.nlm.nih.gov/19229554/ [A, abstract]
- UCI 6.8 kg rule (art. 1.3.019), as reported: https://velo.outsideonline.com/road/road-gear/the-6-8kg-limit/ [C]
