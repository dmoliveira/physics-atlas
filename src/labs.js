import { newExperiments } from "./experiments/catalogue.js";
import { investigations } from "./experiments/investigations.js";
// A lab is a physical model, a renderer and a three-shot experiment.
// Controls are [label, unit, minimum, maximum, step, initial value].
const { PI, sin, cos, sqrt, exp, asin } = Math;
const tau = 2 * PI,
  rad = PI / 180,
  g = 9.81;
const lab = (
  name,
  formula,
  controls,
  read,
  shots,
  description,
  spatial = false,
) => ({ name, formula, controls, read, shots, description, spatial });
export const range = (v, a) => (v * v * sin(2 * a * rad)) / g;
export const spring = (m, k) => tau * sqrt(m / k);
export const gamma = (b) => 1 / sqrt(1 - b * b);
export const orbit = (r) => tau * sqrt(r ** 3 / 398600);
export function euler(h, t, a) {
  const n = Math.floor(t / h + 1e-8);
  return (a * h * h * n * (n - 1)) / 2 + a * h * n * (t - n * h);
}
export const labs = [
  lab(
    "Projectile motion",
    "R = v² sin(2θ) / g",
    [
      ["Launch speed", "m/s", 5, 30, 1, 22],
      ["Launch angle", "°", 5, 85, 1, 35],
    ],
    (v, a) => ({
      "Range (m)": range(v, a),
      "Peak (m)": (v * sin(a * rad)) ** 2 / (2 * g),
      "Flight (s)": (2 * v * sin(a * rad)) / g,
    }),
    [
      [25, 30, "Launch at 30°. Notice where the ball lands."],
      [25, 60, "At 60° it flies higher but lands in the same spot."],
      [25, 45, "At 45° the horizontal range is greatest."],
    ],
    "Launch and landing are at the same height. Gravity is constant at 9.81 m/s². Air resistance is zero. Compare complementary angles.",
  ),
  lab(
    "Spring oscillator",
    "T = 2π √(m / k)",
    [
      ["Mass", "kg", 1, 9, 1, 2],
      ["Stiffness", "N/m", 5, 60, 1, 20],
    ],
    (m, k) => ({
      "Period (s)": spring(m, k),
      "Frequency (Hz)": 1 / spring(m, k),
      "Energy (J)": k / 2,
    }),
    [
      [1, 20, "The spring starts stretched one metre from equilibrium."],
      [4, 20, "Four times the mass doubles the period."],
      [4, 5, "A softer spring also slows the oscillation."],
    ],
    "This frictionless spring starts at rest, stretched 1 m. Watch energy move between elastic and kinetic forms. Try quadrupling just one control.",
  ),
  lab(
    "Sound & beats",
    "fᵦ = |f₂ − f₁|",
    [
      ["First tone", "Hz", 200, 300, 1, 220],
      ["Second tone", "Hz", 200, 300, 1, 223],
    ],
    (a, b) => ({
      "Beat rate (Hz)": Math.abs(a - b),
      "Centre (Hz)": (a + b) / 2,
    }),
    [
      [220, 220, "Equal tones stay in phase and reinforce each other."],
      [220, 222, "A 2 Hz difference gives two beats per second."],
      [220, 225, "Open the lab and listen for five beats per second."],
    ],
    "Two equal-amplitude sine waves add. The display spans one second and the gold traces show the envelope. Keep volume low and try a difference of 1–5 Hz.",
  ),
  lab(
    "Capacitor charging",
    "V(t) = 5(1 − e⁻ᵗ⁄ᴿᶜ)",
    [
      ["Resistance", "kΩ", 1, 10, 1, 4],
      ["Capacitance", "µF", 50, 500, 10, 250],
    ],
    (r, c) => ({
      "Time constant (s)": (r * c) / 1000,
      "Initial current (mA)": 5 / r,
      "Final charge (µC)": 5 * c,
    }),
    [
      [2, 250, "At one time constant the voltage reaches about 3.16 V."],
      [4, 250, "Double the resistance. Charging takes twice as long."],
      [4, 500, "Double the capacitance and the curve slows again."],
    ],
    "A 5 V step drives an initially empty capacitor through a resistor. The horizontal scale runs from 0 to 10 s. The gold line marks one time constant.",
  ),
  lab(
    "Magnetic helix",
    "r = mv⊥ / (|q| B)",
    [
      ["Field", "T", 1, 4, 0.25, 2],
      ["Transverse speed", "m/s", 1, 5, 0.5, 4],
    ],
    (b, v) => ({
      "Radius (m)": v / b,
      "Period (s)": tau / b,
      "Pitch (m)": (tau * 0.5) / b,
    }),
    [
      [1, 3, "Only velocity across the field bends into a circle."],
      [2, 3, "Doubling the field halves both radius and pitch."],
      [2, 5, "Faster sideways motion widens the coil at fixed pitch."],
    ],
    "A test charge with |q|/m = 1 C/kg drifts at 0.5 m/s along a uniform field. The force is perpendicular to velocity, so speed stays constant.",
    true,
  ),
  lab(
    "Refraction",
    "n₁ sin θ₁ = n₂ sin θ₂",
    [
      ["Incidence", "°", 0, 80, 1, 55],
      ["Lower index", "", 1, 2.5, 0.05, 1.5],
    ],
    (a, n) => ({
      "Refracted (°)": asin(sin(a * rad) / n) / rad,
      "Speed (fraction of c)": 1 / n,
    }),
    [
      [55, 1, "Equal indices let the beam pass straight through."],
      [55, 1.5, "A higher index turns the ray toward the dashed normal."],
      [0, 1.5, "At normal incidence the speed changes without a turn."],
    ],
    "Light passes from vacuum into a transparent medium. Angles are measured from the normal, the line perpendicular to the surface. Reflection is omitted.",
  ),
  lab(
    "Ideal gas piston",
    "p = nRT / V",
    [
      ["Temperature", "K", 200, 600, 10, 300],
      ["Volume", "L", 5, 30, 1, 15],
    ],
    (t, v) => ({ "Pressure (kPa)": (8.314 * t) / v, "pV (J)": 8.314 * t }),
    [
      [300, 20, "Fix one mole of gas at 300 kelvin."],
      [300, 10, "Halve its volume at fixed temperature. Pressure doubles."],
      [600, 10, "Double absolute temperature. Pressure doubles again."],
    ],
    "Compare equilibrium states of one mole of ideal gas. Each dot represents a crowd of molecules. Speeds illustrate thermal motion, not individual collisions.",
  ),
  lab(
    "Flow through a nozzle",
    "A₁v₁ = A₂v₂",
    [
      ["Inlet speed", "m/s", 1, 5, 0.5, 2],
      ["Outlet area", "cm²", 5, 30, 1, 10],
    ],
    (v, a) => ({ "Outlet (m/s)": (20 * v) / a, "Flow (L/s)": 2 * v }),
    [
      [2, 20, "Equal areas give the same speed at both ends."],
      [2, 10, "Halving the area doubles the outlet speed."],
      [2, 5, "A quarter of the area requires four times the speed."],
    ],
    "Follow steady incompressible flow through a duct of constant depth. The inlet area is 20 cm². The dots trace parcels of fluid and the duct width represents area.",
  ),
  lab(
    "Orbital mechanics",
    "T = 2π √(r³ / GM)",
    [
      ["Orbital radius", "km", 7000, 28000, 500, 12500],
      ["Inclination", "°", 0, 90, 1, 30],
    ],
    (r) => ({
      "Period (min)": orbit(r) / 60,
      "Speed (km/s)": sqrt(398600 / r),
      "Altitude (km)": r - 6371,
    }),
    [
      [9000, 0, "A low circular orbit moves quickly around Earth."],
      [18000, 0, "Twice the radius gives about 2.83 times the period."],
      [18000, 65, "Tilting the orbit leaves its period unchanged."],
    ],
    "Circular orbit around a spherical Earth with GM = 398,600 km³/s². Radius is measured from the centre. One animation second represents 1,200 seconds. The view fits each orbit.",
    true,
  ),
  lab(
    "Euler integration",
    "xₙ₊₁ = xₙ + vₙ Δt",
    [
      ["Time step", "s", 0.1, 1, 0.1, 0.5],
      ["Acceleration", "m/s²", 1, 5, 1, 3],
    ],
    (h, a) => ({
      "Exact at 3 s (m)": 4.5 * a,
      "Euler at 3 s (m)": euler(h, 3, a),
    }),
    [
      [1, 4, "Gold uses the old velocity for each full step."],
      [0.5, 4, "Shorter steps reduce the gap below the exact curve."],
      [0.1, 4, "Even a small step still leaves a measurable error."],
    ],
    "A particle accelerates from rest. At each step add aΔt to velocity after advancing position. The last step is shortened to end at 3 s. Compare the gold polygon with the mint parabola.",
  ),
  lab(
    "Quantum well",
    "Eₙ = n²h² / (8mL²)",
    [
      ["State n", "", 1, 6, 1, 2],
      ["Width", "nm", 1, 5, 0.5, 2],
    ],
    (n, w) => ({
      "Energy (eV)": (0.37603 * n * n) / (w * w),
      "Interior nodes": n - 1,
      "Peak density (1/nm)": 2 / w,
    }),
    [
      [1, 2, "One hump. The electron never appears at the walls."],
      [2, 2, "State two has a node in the centre and four times the energy."],
      [2, 4, "Widening the well lowers the energy and peak density."],
    ],
    "One electron in a one-dimensional infinite square well. Mint shows probability density, gold the real part of the wavefunction in scaled units. Phase is animated in relative time.",
  ),
  lab(
    "Light clock",
    "Δt = Δτ / √(1 − β²)",
    [
      ["Speed β", "c", 0, 0.95, 0.05, 0.6],
      ["Proper interval", "µs", 1, 8, 1, 3],
    ],
    (b, t) => ({
      "Time factor γ": gamma(b),
      "Observed (µs)": t * gamma(b),
      "Travel (m)": 299.792458 * b * t * gamma(b),
    }),
    [
      [0, 3, "A full tick sends a pulse to the top mirror and back."],
      [0.6, 3, "Each leg follows a diagonal in the moving mirror setup."],
      [0.9, 3, "Light speed stays fixed. The round trip takes longer."],
    ],
    "A tick starts and ends at the lower mirror. The proper interval is the full round trip on that mirror’s clock. In the lab frame the moving mirrors trace a longer light path. The animation fits each tick to the screen.",
  ),
  ...newExperiments(lab),
  ...investigations(lab),
];
labs.forEach((l, i) => {
  l.id = i + 1;
  // The first 40 IDs are two passes through the original paths.
  // Later additions keep each pair of experiments together.
  l.path = i < 40 ? (i % 20) + 1 : 21 + Math.floor((i - 40) / 2);
});
export const labsFor = (id) => labs.filter((l) => l.path === id);
