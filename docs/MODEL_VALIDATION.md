# Scientific model validation

Run `npm test` for the assertions and `node scripts/validation-report.mjs` to regenerate the reference table and parameter ranges from the checked-out models. The table uses an absolute tolerance of 0.001 in the stated unit. The unit suite includes tighter conservation, direction, timing and scaling checks.

| Exhibit | Reference configuration | Reading | Expected | Computed |
| --- | --- | --- | ---: | ---: |
| Gear train | 20:40 teeth, 30 rpm input | Output speed (rpm) | -15 | -15 |
| Steam engine | 20 kPa, 100% admission, 0.004 m² piston, 0.1 m stroke | Work / revolution (J) | 16 | 16 |
| Mechanical clock | 1.00 m pendulum at 6°, first corrected half-period | Beat interval (s) | 1.0037208 | 1.003721 |
| Electric motor | 4 V, 0.025 N·m load, after 10 s | Shaft speed (rpm) | 159.1549 | 159.154894 |
| Electric generator | Quarter-turn at 60 rpm | Induced voltage (V) | 4.712389 | 4.712389 |
| Transformer | 40:80 turns with 3 V RMS primary | Secondary voltage (V RMS) | 6 | 6 |
| Hydraulic press | 40 N on 4 cm² feeding 24 cm² | Output force (N) | 240 | 240 |
| Bicycle drivetrain | 42:21 teeth, 60 rpm cadence, 0.70 m wheel | Road speed (km/h) | 15.833627 | 15.833627 |
| Pendulum | 1 m, 60°, 9.81 m/s², undamped. Elliptic-integral reference | Measured period (s) | 2.152875 | 2.152875 |
| Telescope | 200 mm objective with object at 1 m | Objective image (mm) | 250 | 250 |
| Camera | f/8 at 40 ms compared with f/4 at 10 ms | Relative exposure (×) | 1 | 1 |
| Telegraph | EE at 12 WPM, five dot units | Sender duration (s) | 0.5 | 0.5 |
| Transistor | 5 V, 500 Ω, 0.2 V saturation | Collector current (mA) | 9.6 | 9.6 |
| Refrigerator & heat pump | 0°C cold, 30°C hot, 40% of Carnot, 100 W work | Heat rejected (W) | 464.2 | 464.2 |
| Mechanical governor | 10 rad/s target, 1.2 N·m load, after 30 s | Shaft speed (rad/s) | 9.433962 | 9.433962 |

## Units and integration

Scientific calculations convert rpm to radians per second, areas from cm² to m², and microamps to amperes. Ray calculations use millimetres throughout. The thermal model adds 273.15 to Celsius temperatures before forming a Carnot ratio. Power is work per second and moment times angular speed. The simulation clock uses seconds.

The pendulum and governor integrate two first-order states using RK4 with steps of at most 1/120 s. Pendulum periods use interpolated same-direction zero crossings. The reference suite independently evaluates the elliptic integral for release angles of 5°, 60° and 95°, with a time tolerance of 0.0001 s. The motor integrates its linear shaft equation exactly over each time interval and holds a stalled shaft stationary after a finite zero-speed crossing.

All combinations of minimum and maximum parameter values are exercised for finite dynamic state. A separate sensitivity test changes each control and checks the observable solution under a relevant disturbance. An ideal focal image can be at infinity and appears as ∞.

## Governing rules, valid ranges and omissions

### Gear train

ω₂ / ω₁ = −N₁ / N₂     |τ₂ / τ₁| = N₂ / N₁

Rigid external gears share one tooth pitch. The model omits backlash, bearing friction, inertia and tooth deformation. Torque is the magnitude delivered at steady speed.

- Arrangement — Pair, Add idler, Compound
- Driver teeth — 12–48 teeth (step 1)
- Driven teeth — 12–64 teeth (step 1)
- Intermediate teeth — 12–48 teeth (step 1)
- Coaxial pinion teeth — 10–32 teeth (step 1)
- Driving speed — 5–120 rpm (step 1)
- Input torque — 0.1–3 N·m (step 0.1)

### Bicycle drivetrain

wheel rpm = cadence × Nfront / Nrear     v = πD × wheel rpm / 60

Rigid, no-slip chain in one gear, freewheel engaged, rolling without tire slip. Wheel speed is kinematic. Air drag, chain stretch, rider power and rolling resistance are omitted.

- Chainring teeth — 28–56 teeth (step 1)
- Sprocket teeth — 12–36 teeth (step 1)
- Pedal cadence — 20–120 rpm (step 1)
- Wheel diameter — 0.5–0.8 m (step 0.01)

### Mechanical clock

T ≈ 2π√(L/g)     time between beats ≈ T/2     E = mgh

One kilogram driving weight, 0.5 mm descent per beat, ideal escapement and fixed swing amplitude. The leading finite-amplitude correction applies over the restricted angle range. The dial counts one second per beat.

- Pendulum length — 0.25–1.5 m (step 0.01)
- Swing amplitude — 2–14 ° (step 1)
- Starting weight height — 0.2–2 m (step 0.1)

### Mechanical governor

J dω/dt = drive torque − load torque − drag

A lumped inertia of 0.35 kg·m², first-order actuator lag of 0.65 s and a proportional speed regulator represent governor feedback. Flyweight position illustrates sensed speed. It is not a full linkage solution.

- Opposing load — 0.1–1.5 N·m (step 0.05)
- Feedback gain — 0.1–3 N·m·s/rad (step 0.1)
- Shaft drag — 0.02–0.16 N·m·s/rad (step 0.01)

### Hydraulic press

Δp = F₁/A₁     F₂ = Δp A₂     A₁x₁ = A₂x₂

Incompressible fluid, equal piston elevations, rigid seals and matched external load. The prescribed stroke illustrates displacement. Readouts give the force and full-stroke distance, with no pump or pressure transients.

- Input piston area — 1–12 cm² (step 1)
- Output piston area — 12–60 cm² (step 1)
- Applied force — 5–100 N (step 5)
- Input stroke — 1–10 cm (step 0.5)

### Pendulum

θ̈ + bθ̇ + (g/L) sin θ = 0     Tsmall = 2π√(L/g)

Point mass on a rigid massless rod. Linear angular damping. RK4 integration with steps no larger than 1/120 s. A measured period appears after two crossings in the same direction.

- Length — 0.25–2 m (step 0.05)
- Gravity — 1.6–15 m/s² (step 0.01)
- Release angle — 2–100 ° (step 1)
- Damping — 0–1.5 s⁻¹ (step 0.05)

### Steam engine

F = Δp A     W = ∫ F dx     P = W per revolution × revolutions per second

Illustrative double-acting cylinder with a 0.004 m² piston and 0.10 m stroke. Full pressure during admission, zero net pressure afterwards. Crank speed is imposed. Expansion, heat loss and flywheel dynamics are omitted.

- Model pressure difference — 5–60 kPa (step 1)
- Admission cutoff — 20–100 % stroke (step 5)
- Crank speed — 5–90 rpm (step 1)
- Shaft load — 0–8 N·m (step 0.1)

### Electric generator

Φ = BA cos θ     ε = −N dΦ/dt = NBAω sin θ

Open-circuit sinusoidal emf in a uniform magnetic field. Coil area 0.015 m². Ideal slip rings. Wire resistance, electrical loading and field distortion are omitted.

- Rotation speed — 5–120 rpm (step 1)
- Coil turns — 10–200 turns (step 5)
- Field strength — 0.1–1 T (step 0.05)
- Starting coil angle — 0–355 ° (step 5)

### Electric motor

V = IR + kₑω     τ = kₜI

Average DC motor with kₜ = kₑ = NBA, 100 turns, 0.002 m² coil, 4 Ω winding and linear viscous drag. Ideal commutation, no inductance or cogging. Opposing load can stall the shaft. Diagram shows a representative turn.

- Supply voltage — 1–9 V (step 0.5)
- Load torque — 0–0.12 N·m (step 0.005)
- Magnetic field — 0.2–0.8 T (step 0.05)

### Transformer

Vₛ / Vₚ = Nₛ / Nₚ     VₚIₚ = VₛIₛ

Ideal coupling, resistive load and sinusoidal 1 Hz input for viewing. No winding resistance, core saturation, magnetizing current or eddy-current losses. Winding drawing is schematic.

- Primary turns — 10–100 turns (step 5)
- Secondary turns — 10–150 turns (step 5)
- Primary AC voltage — 1–6 V RMS (step 0.5)
- Load resistance — 10–100 Ω (step 5)

### Transistor

Ic ≈ β × Ib in the active region     Vce = Vcc − Ic × Rc

A static piecewise NPN approximation with constant gain and 0.2 V saturation voltage. The load line and characteristic family are schematic DC solutions. No charge storage, leakage or thermal effects.

- Base current — 0–250 µA (step 1)
- Current gain β — 40–200  (step 5)
- Collector supply — 2–9 V (step 0.5)
- Collector resistance — 100–2000 Ω (step 50)

### Camera

1/f = 1/u + 1/v     N = f/D     relative exposure ∝ t/N²

Thin lens, monochromatic rays and a stationary subject. Exposure is relative to f/4 at 10 ms. Blur excludes diffraction, aberrations and motion. The ray inset magnifies plane separation for visibility.

- Lens focal length — 25–100 mm (step 5)
- Aperture f-number — 2–16  (step 0.5)
- Shutter duration — 1–100 ms (step 1)
- Subject distance — 0.5–10 m (step 0.1)
- Focus distance — 0.5–10 m (step 0.1)

### Telescope

1/f = 1/u + 1/v     M∞ = −fobjective / feyepiece

Paraxial, ideal converging thin lenses. Diagram traces an off-axis object point and clips rays at the drawing boundary. The afocal gain is the distant-object, collimated reference. Positive final image distance is downstream of the eyepiece.

- Objective focal length — 100–300 mm (step 5)
- Eyepiece focal length — 20–80 mm (step 5)
- Lens spacing — 120–550 mm (step 1)
- Object distance — Distant (∞), 1 m, 2 m, 5 m, 10 m

### Telegraph

dot = 1 unit     dash = 3     gaps within letter / between letters / between words = 1 / 3 / 7

International Morse letters and digits, PARIS speed convention. Unsupported characters are omitted. Fixed one-way delay, ideal relay, no noise. Receiver commits a letter after two quiet units, between the one- and three-unit gaps.

- Message (A–Z, 0–9) — up to 24 input characters, letters A–Z and digits 0–9
- Sending speed — 5–30 WPM (step 1)
- Line delay — 0–1 s (step 0.05)

### Refrigerator & heat pump

COPcool,ideal = Tcold / (Thot − Tcold)     Q̇hot = Q̇cold + Ẇin

Steady heat flows use a chosen fraction of reversible cooling COP. The four-stage marker advances one stage per display second for inspection. It indicates sequence only. Refrigerant properties and cycle timing are omitted.

- Cold reservoir — -20–10 °C (step 1)
- Warm reservoir — 20–55 °C (step 1)
- Fraction of Carnot COP — 15–65 % (step 1)
- Work input — 20–250 W (step 5)

