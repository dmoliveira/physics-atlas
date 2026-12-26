import * as M from "./models.js";
const { sin, cos, sqrt, PI } = Math;
const { tau, deg } = M;
// The first argument is the lab constructor, so all records share one shape.
export function newExperiments(lab) {
  return [
    lab(
      "Vector components",
      "vₓ = v cos θ,  vᵧ = v sin θ",
      [
        ["Speed", "m/s", 1, 10, 0.5, 7],
        ["Heading", "°", -180, 180, 5, 35],
      ],
      (v, q) => ({
        "East (m/s)": v * cos(q * deg),
        "North (m/s)": v * sin(q * deg),
      }),
      [
        [8, 30, "Resolve the same velocity along two map directions."],
        [8, 120, "Turn through 90°. The east component changes sign."],
        [8, -90, "A southward trip has zero eastward velocity."],
      ],
      "The arrow is a velocity on a flat map. Heading starts at east and increases counterclockwise. Each leg is a signed projection. The animated dot traces one second of travel.",
    ),
    lab(
      "Pendulum clock",
      "T ≈ 2π √(L/g)",
      [
        ["Length", "m", 0.25, 2, 0.05, 1],
        ["Gravity", "m/s²", 1, 20, 0.01, 9.81],
      ],
      (l, g) => ({
        "Period (s)": M.period(l, g),
        "Cycles per minute": 60 / M.period(l, g),
        "Frequency (Hz)": 1 / M.period(l, g),
      }),
      [
        [0.5, 9.81, "Time the return to the rightmost point."],
        [2, 9.81, "Four times the length doubles the period."],
        [2, 1.62, "At lunar gravity the same pendulum swings more slowly."],
      ],
      "A point mass starts from rest at 10°. The model replaces sin θ by θ in radians and ignores drag. The chart tracks angular displacement for six seconds.",
    ),
    lab(
      "Sampling & aliases",
      "falias = |f − round(f / fs) fs|",
      [
        ["Input tone", "Hz", 1, 30, 1, 13],
        ["Sample rate", "Hz", 5, 50, 1, 16],
      ],
      (f, s) => ({
        "Nyquist (Hz)": s / 2,
        "Observed (Hz)": M.foldFrequency(f, s),
        "Samples per cycle": s / f,
      }),
      [
        [5, 16, "Sixteen samples per second resolve five cycles."],
        [13, 16, "Thirteen cycles share samples with a 3 Hz cosine."],
        [13, 36, "Faster sampling separates the two possibilities."],
      ],
      "The mint curve is a cosine observed for one second. Gold markers are the only samples the computer sees. The dashed curve shows the slowest matching cosine. The start phase stays fixed.",
    ),
    lab(
      "Photodiode meter",
      "I = ℛP,  V = IR,  code = ⌊4096 V / 3.3⌋",
      [
        ["Optical power", "µW", 0, 200, 1, 70],
        ["Transimpedance", "kΩ", 10, 80, 5, 50],
      ],
      (p, r) => {
        const { current, volts, code } = M.adc(p, r);
        return {
          "Current (µA)": current,
          "Input (V)": volts,
          "12-bit code": code,
        };
      },
      [
        [50, 50, "Each optical microwatt produces 0.4 microamps."],
        [100, 50, "Double the optical power and the analogue voltage doubles."],
        [200, 50, "Above 3.3 volts the digital code saturates at 4095."],
      ],
      "A linear detector has responsivity 0.4 A/W. The adjustable conversion gain turns current into a positive voltage magnitude. The ideal digital converter clips at its largest code. Dark current and amplifier limits are omitted.",
    ),
    lab(
      "Cantilever beam",
      "δ = FL³ / (3EI),  I = bh³ / 12",
      [
        ["Tip load", "N", 1, 8, 0.25, 5],
        ["Section height", "mm", 8, 24, 1, 10],
      ],
      (f, h) => ({
        "Tip drop (mm)": M.beam(f, h),
        "Area moment (mm⁴)": (20 * h ** 3) / 12,
        "Stiffness (N/mm)": f / M.beam(f, h),
      }),
      [
        [2, 10, "The beam is fixed at the left and loaded at its tip."],
        [4, 10, "Double the tip force and the deflection doubles."],
        [4, 20, "Twice the height makes this section eight times stiffer."],
      ],
      "A uniform beam is 400 mm long and 20 mm wide with E = 70 GPa. Shape follows the small-deflection Euler–Bernoulli model. The displacement is exaggerated 30 times for visibility. The dashed edge is unloaded.",
      true,
    ),
    lab(
      "Two-link robot",
      "(x, y) = 2 u(θ) + 1.5 u(θ + φ)",
      [
        ["Shoulder", "°", -135, 135, 5, 25],
        ["Elbow", "°", -165, 165, 5, 55],
      ],
      (a, b) => {
        const [x, y] = M.arm(a, b);
        return {
          "World x (m)": x,
          "World y (m)": y,
          "Reach (m)": Math.hypot(x, y),
        };
      },
      [
        [30, 0, "Aligned links give the largest reach of 3.5 metres."],
        [30, 90, "The elbow angle is measured relative to the first link."],
        [90, 90, "Turning the base preserves the bent arm’s reach."],
      ],
      "Two rigid links of length 2 m and 1.5 m move in one plane. Each unit vector u points along a link and has components (cos θ, sin θ). Rotate the camera to distinguish world position from screen position.",
      true,
    ),
    lab(
      "Two-slit interference",
      "Δy ≈ λL / d",
      [
        ["Wavelength", "nm", 400, 700, 5, 550],
        ["Separation", "mm", 0.1, 0.6, 0.05, 0.25],
      ],
      (w, d) => ({
        "Band spacing (mm)": M.fringe(w, d),
        "Angle (mrad)": w / (1000 * d),
        "Bands per cm": 10 / M.fringe(w, d),
      }),
      [
        [500, 0.25, "Bright bands occur where the waves arrive in phase."],
        [500, 0.5, "Double the slit separation to halve the band spacing."],
        [650, 0.5, "Red light makes more widely spaced fringes."],
      ],
      "Coherent in-phase sources illuminate a screen 2 m away. The right strip shows a 24 mm region and the graph shows relative intensity. The left drawing is schematic. The far-field model assumes very narrow slits.",
    ),
    lab(
      "Exoplanet transit",
      "δ = (Rp/R★)²",
      [
        ["Radius ratio", "%", 3, 30, 1, 10],
        ["Crossing time", "h", 2, 10, 0.5, 4],
      ],
      (r, t) => ({
        "Depth (%)": 100 * M.transitDepth(r),
        "Minimum flux (%)": 100 * (1 - M.transitDepth(r)),
        "Full overlap (h)": (t * (1 - r / 100)) / (1 + r / 100),
      }),
      [
        [10, 4, "A planet one tenth as wide blocks one percent of the light."],
        [20, 4, "Double its radius. The depth grows by a factor of four."],
        [20, 8, "A slower crossing broadens the dip without deepening it."],
      ],
      "An opaque planet crosses the centre of a uniformly bright star at constant projected speed. Crossing time runs from first to last contact. The light curve uses the exact overlap of the two disks and includes a baseline on each side.",
    ),
    lab(
      "Sliding on a ramp",
      "a = max(0, g(sin θ − μ cos θ))",
      [
        ["Incline", "°", 5, 50, 1, 24],
        ["Friction μ", "", 0, 0.8, 0.02, 0.2],
      ],
      (q, m) => ({
        "Downhill (m/s²)": M.slope(q, m),
        "Normal (N)": M.gravity * cos(q * deg),
        "Friction (N)": M.gravity * Math.min(m * cos(q * deg), sin(q * deg)),
      }),
      [
        [30, 0, "A smooth ramp leaves only the downhill part of gravity."],
        [30, 0.3, "Friction reduces acceleration along the slope."],
        [30, 0.7, "Static friction can now balance the downhill pull."],
      ],
      "A 1 kg block is released from rest on a 4 m ramp. Static and kinetic coefficients are taken equal. Orange shows gravity, mint the normal and purple friction. At rest the friction force adjusts to the required value.",
    ),
    lab(
      "Cart collisions",
      "m₁u₁ = m₁v₁ + m₂v₂,  v₂ − v₁ = e u₁",
      [
        ["Cart A", "kg", 1, 5, 0.25, 2],
        ["Restitution", "", 0, 1, 0.05, 0.8],
      ],
      (m, e) => {
        const { v1, v2, loss } = M.collision(m, e);
        return {
          "A after (m/s)": v1,
          "B after (m/s)": v2,
          "Lost kinetic (J)": loss,
        };
      },
      [
        [2, 1, "Equal masses exchange velocities in an elastic collision."],
        [1, 1, "A lighter incoming cart can rebound."],
        [1, 0, "Zero restitution leaves the carts travelling together."],
      ],
      "Mint cart A moves right at 3 m/s and gold cart B is a stationary 2 kg mass. External impulse is zero. The bars show translational kinetic energy before and after impact. Restitution controls relative separation speed.",
    ),
    lab(
      "Standing string",
      "fₙ = nv / (2L)",
      [
        ["Mode", "", 1, 7, 1, 3],
        ["Length", "m", 0.5, 2, 0.1, 1],
      ],
      (n, l) => ({
        "Frequency (Hz)": (80 * n) / (2 * l),
        "Wavelength (m)": (2 * l) / n,
        "Interior nodes": n - 1,
      }),
      [
        [1, 1, "The fundamental fits one half wave between the supports."],
        [3, 1, "The third harmonic has two internal nodes."],
        [3, 2, "Double the length and frequency halves at fixed wave speed."],
      ],
      "An ideal string has fixed ends and a wave speed of 80 m/s. Gold dots mark displacement nodes, dashed lines the extreme shapes. The motion plays at one hundredth of real speed.",
    ),
    lab(
      "Voltage divider",
      "Vout = 5 R₂ / (R₁ + R₂)",
      [
        ["Upper R₁", "kΩ", 1, 10, 0.5, 4],
        ["Lower R₂", "kΩ", 1, 10, 0.5, 6],
      ],
      (a, b) => ({
        "Output (V)": M.divider(a, b),
        "Current (mA)": 5 / (a + b),
        "Total power (mW)": 25 / (a + b),
      }),
      [
        [5, 5, "Equal series resistors split a five-volt supply in half."],
        [5, 10, "Increasing the lower resistor raises the midpoint voltage."],
        [2.5, 5, "Halve both resistances. Same voltage, twice the current."],
      ],
      "An ideal 5 V source drives two series resistors. The voltmeter draws no current. Moving dots represent conventional current, and the gold level marks the output above ground.",
    ),
    lab(
      "Rotating generator",
      "ℰ = NBAω sin(ωt)",
      [
        ["Rotation", "Hz", 0.25, 2, 0.25, 1],
        ["Turns", "", 10, 100, 5, 50],
      ],
      (f, n) => ({
        "Peak EMF (V)": M.coil(f, n),
        "RMS (V)": M.coil(f, n) / sqrt(2),
        "Period (s)": 1 / f,
      }),
      [
        [0.5, 50, "Flux is largest when the loop faces the field."],
        [1, 50, "Faster rotation increases voltage and frequency."],
        [1, 100, "More turns increase voltage at the same frequency."],
      ],
      "A square coil of area 0.01 m² rotates in a uniform 0.2 T field. The arrows mark field direction. Each turn sees the same flux. The voltage trace covers two seconds on a fixed scale. No load current is drawn.",
      true,
    ),
    lab(
      "Lens ray tracing",
      "1/f = 1/dₒ + 1/dᵢ",
      [
        ["Focal length", "cm", 5, 15, 0.5, 10],
        ["Object distance", "cm", 20, 50, 1, 30],
      ],
      (f, d) => {
        const { imageDistance, magnification } = M.lens(f, d);
        return {
          "Image (cm)": imageDistance,
          Magnification: magnification,
          "Height (cm)": magnification * 6,
        };
      },
      [
        [10, 30, "A ray parallel to the axis passes through the far focus."],
        [
          10,
          20,
          "At twice the focal length the image is inverted at equal size.",
        ],
        [15, 20, "Closer to the focus the image forms farther away."],
      ],
      "The upright object is 6 cm tall. A converging thin lens bends paraxial rays through one plane. Locate the intersection of the central and parallel rays to find the real image. The object stays beyond the focal point.",
    ),
    lab(
      "Processor cooling",
      "ΔT = (P/G)(1 − e^(−Gt/C))",
      [
        ["Power", "W", 2, 20, 1, 12],
        ["Conductance", "W/K", 0.25, 2, 0.05, 0.6],
      ],
      (p, g) => ({
        "Final temp (°C)": 20 + p / g,
        "Time constant (s)": 80 / g,
        "At 2 min (°C)": M.heating(p, g, 120),
      }),
      [
        [
          12,
          0.6,
          "The chip begins at ambient temperature, 20 degrees Celsius.",
        ],
        [18, 0.6, "More power raises the final temperature."],
        [18, 1.2, "Double the conductance to halve rise and time constant."],
      ],
      "A single thermal mass of heat capacity 80 J/K is connected to a 20 °C environment through constant conductance G. The curve spans 600 seconds. The model ignores spatial temperature differences.",
    ),
    lab(
      "Float or sink",
      "Vsub / V = ρbody / ρliquid  when floating",
      [
        ["Block density", "kg/m³", 200, 1400, 25, 650],
        ["Liquid density", "kg/m³", 600, 1400, 25, 1000],
      ],
      (d, l) => ({
        "Immersed (%)": M.submerged(d, l) * 100,
        "Weight (N)": d * 0.001 * M.gravity,
        "Buoyancy (N)": Math.min(d, l) * 0.001 * M.gravity,
      }),
      [
        [
          500,
          1000,
          "Half the liquid density means half the block is submerged.",
        ],
        [900, 1000, "A denser block must displace more liquid."],
        [1100, 1000, "A fully submerged block still sinks if its weight wins."],
      ],
      "Compare a one-litre cube and a liquid of adjustable density. The view shows equilibrium for a floating cube and a bottom support for a denser one. At equal density it shows one possible neutral position. No capillary forces.",
      true,
    ),
    lab(
      "Conserved spin",
      "ω = L / (2mr²)",
      [
        ["Mass radius", "m", 0.3, 1.5, 0.05, 1],
        ["Momentum L", "kg·m²/s", 0.5, 3, 0.25, 1.5],
      ],
      (r, L) => ({
        "Inertia (kg·m²)": 2 * r * r,
        "Spin (rad/s)": M.spinRate(r, L),
        "Energy (J)": (L * M.spinRate(r, L)) / 2,
      }),
      [
        [1, 2, "Two equal masses spin on a light arm."],
        [0.5, 2, "Halve each radius. The system spins four times faster."],
        [0.5, 1, "At fixed inertia the spin rate follows angular momentum."],
      ],
      "Two 1 kg point masses rotate about the centre of a massless arm. The dashed circle is a 1 m reference. Compare settled configurations at constant angular momentum. Changing radius requires work even without external torque.",
      true,
    ),
    lab(
      "Integrator stability",
      "E = ½(v² + x²)",
      [
        ["Time step", "s", 0.05, 0.5, 0.05, 0.2],
        ["Duration", "s", 2, 12, 1, 10],
      ],
      (h, t) => {
        const n = Math.floor(t / h + 1e-8),
          r = M.oscillator(h, n);
        return {
          Steps: n,
          "Forward E (J)": r.forward,
          "Symplectic E (J)": r.symplectic,
        };
      },
      [
        [0.1, 10, "The exact oscillator stays between plus and minus one."],
        [0.3, 10, "Gold uses forward Euler and gains energy."],
        [0.05, 10, "Smaller steps reduce drift over the same interval."],
      ],
      "A 1 kg mass on a 1 N/m spring starts displaced by 1 m. Gold uses old velocity for position. Mint uses updated velocity. The white dashed line is exact. Whole steps only, with the graph scaled to fit.",
    ),
    lab(
      "Qubit state sphere",
      "P(1) = sin²(θ / 2)",
      [
        ["Polar angle", "°", 0, 180, 5, 60],
        ["Relative phase", "°", 0, 360, 5, 35],
      ],
      (a, b) => ({
        "P(0) (%)": 100 * (1 - M.probOne(a)),
        "P(1) (%)": 100 * M.probOne(a),
        "X expectation": sin(a * deg) * cos(b * deg),
      }),
      [
        [0, 0, "At the north pole a basis measurement always gives zero."],
        [90, 0, "On the equator both outcomes are equally likely."],
        [
          90,
          180,
          "Phase can reverse the x projection at unchanged probabilities.",
        ],
      ],
      "The Bloch vector represents a pure two-level state. Height gives the probability difference in the computational basis. Rotate the view to inspect the state. The pulse highlights a fixed vector, not a physical orbit.",
      true,
    ),
    lab(
      "Simultaneous events",
      "Δt′ = −γ β Δx / c  for Δt = 0",
      [
        ["Frame speed", "c", -0.85, 0.85, 0.05, 0.5],
        ["Separation", "light-s", 1, 10, 0.5, 6],
      ],
      (b, x) => ({
        "Δt′ (s)": M.boostTime(b, x),
        "Δx′ (light-s)": x / sqrt(1 - b * b),
        γ: 1 / sqrt(1 - b * b),
      }),
      [
        [0, 6, "Two flashes at lab time zero agree in both frames at rest."],
        [0.6, 6, "The gold simultaneity line tilts for a moving observer."],
        [-0.6, 6, "Reverse the frame velocity to reverse the time ordering."],
      ],
      "Horizontal distance is in light-seconds and vertical time in seconds. Flashes A and B are simultaneous in the lab. The gold line shows all events simultaneous with A in the moving frame. Light travels along the dashed diagonals.",
    ),
    lab(
      "Tangent & secant",
      "x(t) = t²,  v(t) = 2t",
      [
        ["Centre time", "s", 0.5, 3, 0.1, 1.5],
        ["Forward step", "s", 0.1, 2, 0.1, 1],
      ],
      (t, h) => ({
        "Tangent (m/s)": 2 * t,
        "Secant (m/s)": 2 * t + h,
        "Gap (m/s)": h,
      }),
      [
        [1, 2, "Two widely spaced points give an average slope."],
        [
          1,
          0.3,
          "Shrink the time interval. The gold line approaches the tangent.",
        ],
        [
          2,
          0.3,
          "With the same step the error stays fixed for this quadratic.",
        ],
      ],
      "Position in metres is the square of time in seconds. Gold connects t to t + h. Mint gives the instantaneous tangent. The vertical separation guides illustrate the change in position.",
    ),
    lab(
      "Resonance sweep",
      "A / Astatic = 1 / √((1 − r²)² + (2ζr)²)",
      [
        ["Frequency ratio", "", 0.1, 2, 0.05, 0.95],
        ["Damping ratio", "", 0.05, 1, 0.05, 0.2],
      ],
      (r, z) => ({
        "Amplitude ratio": M.amplitude(r, z),
        "Phase lag (°)": Math.atan2(2 * z * r, 1 - r * r) / deg,
        "Peak at ratio": sqrt(Math.max(0, 1 - 2 * z * z)),
      }),
      [
        [0.4, 0.1, "At low frequency the mass nearly follows the force."],
        [1, 0.1, "Driving at the natural frequency produces a large response."],
        [1, 0.5, "More damping reduces and broadens the peak."],
      ],
      "An ideal linear damped oscillator responds to a sinusoidal drive after transients settle. The ratio r divides drive frequency by natural frequency. The curve compares steady amplitude to static deflection and the dot marks the selected drive.",
    ),
    lab(
      "Fourier synthesis",
      "s(t) = 4/π Σ sin(2πnf₀t) / n  for odd n",
      [
        ["Odd terms", "", 1, 12, 1, 4],
        ["Fundamental", "Hz", 1, 4, 1, 1],
      ],
      (k, f) => ({
        "Highest tone (Hz)": (2 * k - 1) * f,
        "Last weight": 4 / PI / (2 * k - 1),
        "Period (s)": 1 / f,
      }),
      [
        [1, 1, "Begin with one sine wave."],
        [3, 1, "Add the third and fifth harmonics at smaller amplitudes."],
        [10, 1, "More terms sharpen the jump but a local overshoot remains."],
      ],
      "The mint sum uses a one-second time window. The fundamental frequency is f₀. Each odd harmonic has amplitude inversely proportional to its index. The dashed target is a symmetric square wave. Gold bars show the individual component amplitudes.",
    ),
    lab(
      "Junction current",
      "I = Is [exp(V / nVT) − 1]",
      [
        ["Forward voltage", "mV", 25, 350, 5, 200],
        ["Ideality n", "", 1, 2, 0.05, 1.4],
      ],
      (v, n) => ({
        "Current (µA)": M.diode(v, n),
        Exponent: v / (25 * n),
        "Thermal voltage (mV)": 25,
      }),
      [
        [100, 1, "Current rises as a junction is biased forward."],
        [200, 1, "Twice the voltage gives much more than twice the current."],
        [200, 2, "Ideality factor two halves the exponent at fixed voltage."],
      ],
      "An idealised junction has saturation current 1 nA and thermal voltage 25 mV. The plot uses a logarithmic current axis. The shading highlights the selected forward voltage. Series resistance and breakdown are outside this model.",
    ),
    lab(
      "Meshing gears",
      "ω₂ / ω₁ = −N₁ / N₂",
      [
        ["Driver teeth", "", 12, 36, 2, 16],
        ["Output teeth", "", 12, 36, 2, 32],
      ],
      (a, b) => ({
        "Output (rpm)": (-12 * a) / b,
        "Torque ratio": b / a,
        "Mesh rate (Hz)": (12 * a) / 60,
      }),
      [
        [16, 32, "The larger follower turns at half the input speed."],
        [24, 24, "Equal gears turn at equal speed in opposite directions."],
        [32, 16, "A small follower turns faster with less available torque."],
      ],
      "Two external gears mesh with identical tooth pitch and simplified tooth shapes. The mint driver rotates at 12 rpm. The magnitude of ideal output torque assumes no friction or energy loss.",
    ),
    lab(
      "Position feedback",
      "xₖ₊₁ = xₖ + hK(1 − xₖ)",
      [
        ["Gain", "1/s", 1, 22, 1, 12],
        ["Sample interval", "s", 0.05, 0.1, 0.005, 0.1],
      ],
      (k, h) => ({
        "Error multiplier": 1 - k * h,
        "After 10 steps (m)": M.position(k, h, 10),
        "After 20 steps (m)": M.position(k, h, 20),
      }),
      [
        [
          4,
          0.1,
          "A positive multiplier below one approaches the target gradually.",
        ],
        [14, 0.1, "A negative multiplier makes the response alternate."],
        [21, 0.1, "Magnitude above one makes the error grow each step."],
      ],
      "The target is 1 m. The initial position is zero and the measured position is exact. Each command holds for one sample interval. No saturation, delay or motor inertia is included. The plot rescales for unstable motion.",
    ),
    lab(
      "Grating spectrometer",
      "sin θm = mλ / d",
      [
        ["Wavelength", "nm", 400, 700, 5, 550],
        ["Line density", "/mm", 200, 1200, 50, 600],
      ],
      (w, n) => ({
        "First order (°)": M.grating(w, n),
        "Spacing (µm)": 1000 / n,
        "Max order": Math.floor(1e6 / (n * w) + 1e-10),
      }),
      [
        [450, 600, "The central order is straight ahead for every wavelength."],
        [650, 600, "A longer wavelength diffracts to a larger angle."],
        [
          650,
          1000,
          "Tighter grooves spread the orders and fewer can propagate.",
        ],
      ],
      "A monochromatic plane wave hits a grating at normal incidence. The semicircle marks the allowed output directions. Rays show orders, with equal brightness for clarity. A grazing order lies along the grating.",
    ),
    lab(
      "Stellar spectrum",
      "λpeak T = 2.898 × 10⁶ nm·K",
      [
        ["Temperature", "K", 3000, 11000, 100, 5800],
        ["Radius", "R☉", 0.5, 3, 0.1, 1],
      ],
      (t, r) => ({
        "Peak (nm)": M.peak(t),
        "Luminosity (L☉)": r * r * (t / 5772) ** 4,
        "Surface flux (solar)": (t / 5772) ** 4,
      }),
      [
        [
          4000,
          1,
          "A cool star peaks beyond visible red in this wavelength plot.",
        ],
        [8000, 1, "Twice the temperature halves the peak wavelength."],
        [
          8000,
          2,
          "Radius affects luminosity but leaves the normalised curve alone.",
        ],
      ],
      "Planck radiance per wavelength is normalised to its own peak. The colour band spans 400 to 700 nm. Luminosity assumes a spherical blackbody compared with a 5772 K Sun. The disk colour is illustrative.",
    ),
  ];
}
