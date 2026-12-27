// A second calculation for every numerical prompt. Use the quantities as
// stated in the questions. Keep this independent of the app's solve methods,
// graphics, formatting, answer tolerances and model-control transforms.
import assert from "node:assert/strict";
import test from "node:test";
import { lessons, problem } from "../src/course.js";

const { PI, sin, cos, sqrt } = Math;
const rad = PI / 180;
const degreesFromSine = (x) => Math.atan2(x, Math.sqrt(1 - x * x)) / rad;
const gamma = (v) => 1 / Math.sqrt((1 - v) * (1 + v));

function expected(a, b) {
  const pair = Number(String(a) + b);
  const decimal = Number(a + "." + b);
  const x = Number("0." + b);
  const index = Number("1." + a + b);
  const g = 9.81;
  const finalSpeed = a * b;
  const pulseArea = (100 * a * ((10 * b) / 1000)) / 2;
  const waveSpeed = 10 * a;
  const tone = 10 * pair;
  const timeStep = 0.5;
  const va = 0.1 * a,
    vb = 0.1 * b;
  const rates = [0, PI / 2, PI, (3 * PI) / 2].map((t) => decimal * sin(t));
  const voltsRms = Math.sqrt(
    rates.reduce((s, v) => s + v * v, 0) / rates.length,
  );
  const ratio = Number("0." + a + b);
  const diameter = b * 0.01;
  return {
    // Year one. Displacements from mean velocities, phase cycles and energy.
    units: 10 * a * (b / 1000) * 100,
    vectors: Math.hypot(b, a),
    velocity: (a - 1) / b,
    acceleration: 0.5 * finalSpeed * b,
    newton: (10 * a) / b - 5 / b,
    projectiles: a * (b / g + b / g),
    friction: x * (10 * a),
    incline: g * cos((90 - decimal) * rad),
    work: a * cos(PI / 3) * b,
    kinetic: a * b * (b / 2),
    potential: a * g * b,
    power: (a * 100 - a * 20) / b,
    spring: 0.5 * x * (a * 10 * x),
    collision: b / (1 + 2 / a),
    impulse: pulseArea,
    restitution: (sqrt(2 * g * a) * x) ** 2 / (2 * g),
    period: 1 / (b / (a * 100)),
    wavelength: x / (1 / (a * 10)),
    phase: (360 * (b / 1000)) / (1 / (10 * a)),
    beats: Math.abs(220 - (200 + pair)),
    standing: waveSpeed / ((2 * b) / 3),
    sampling: Math.abs(tone - 1000 * Math.round(tone / 1000)),
    doppler: 340 / ((340 - 10 * b) / (100 * a)),
    decibels: (10 * Math.log(pair)) / Math.LN10,
    prefixes: a * 1e6 * (b / 1e3),
    dimensions: sqrt((4 * a) / b),
    radians: 2 * PI * a * ((b * 10) / 360),
    projection: 10 * a * sin((90 - 10 * b) * rad),
    "dot-product": a * 2 + b * -1,
    tangent: (a * (b + 1) ** 2 - a * (b - 1) ** 2) / 2,
    area: (4 * (a - b)) / 2,
    "measurement-error": Math.hypot(a, b),
    restoring: -(a * 10) * (b / 100),
    "natural-frequency": sqrt(10 * a) / sqrt(b),
    shm: a * sin((90 - b * 10) * rad),
    pendulum: sqrt((4 * PI * PI * x) / a),
    damping: a / Math.exp((x * 2) / 2),
    "critical-damping": sqrt(4 * (10 * a) * b),
    resonance: (a / b / 10) * 100,
    modes: sqrt(a + 2 * b),

    // Year two. Translate unit prefixes explicitly and cross-check trigonometry.
    current: a / b,
    voltage: a * b,
    ohm: (a / (b * 1e3)) * 1e3,
    network: 1 / (1 / a + 1 / b),
    capacitor: a * 1e-6 * b * 1e6,
    rc: a * 1e3 * b * 1e-6 * 1e3,
    divider: 5 - (5 * a) / (a + b),
    joule: a * x * x,
    coulomb: 9e9 * (a * 1e-6) * (b * 1e-6) * 1e3,
    efield: (a * 1e-6) / (b * 1e-6),
    flux: a * b * cos(PI / 3),
    lorentz: 2 * a * b * sin(PI / 2),
    gyration: a / (b / 1),
    induction: (a * 10 * (b * 1e-3)) / 10e-3,
    "wire-field": ((4 * PI * 1e-7 * a) / (2 * PI * (b * 1e-2))) * 1e6,
    inductor: 0.5 * (a * 1e-3) * b ** 2 * 1e3,
    reflection: 90 - decimal,
    index: 3e8 / index / 1e6,
    snell: degreesFromSine(sin(30 * rad) / index),
    critical: degreesFromSine(1 / index),
    lens: 1 / (1 / 10 - 1 / pair),
    pinhole: (a / (10 * b)) * 20,
    magnification: -(b * 10) / (a * 10),
    polarisation: (a * 10 * (1 + cos(2 * 10 * b * rad))) / 2,
    digitisation: 1e6 / (decimal * 1000),
    quantisation: (a * 1e3) / (1 << b),
    rms: voltsRms,
    harmonics: b * (10 * a),
    bins: 1 / ((a * 100) / (b * 1000)),
    leakage: pair / 4,
    "low-pass": 1 / (2 * PI * a * 1e3 * b * 1e-6),
    "moving-average": ((a - 1) / 2 / (b * 1e3)) * 1e3,
    drift: 1e28 * (a * 1e-6) * (b * 1e-4) * 1.6e-19,
    resistivity: ((1.7e-8 * a) / (b * 1e-6)) * 1e3,
    "band-gap": 1240 / index,
    diodes: a * Math.expm1((b * 10e-3) / 0.025),
    photodiode: x * (a * 10e-6) * 1e6,
    bridge: 4 * (b / (a + b) - 0.5),
    amplifier: (a * 10 + b) / b,
    switching: a * 1e-12 * 1.2 ** 2 * (b * 1e8) * 1e3,

    // Year three. Work from balances, geometric ratios and signed increments.
    temperature: pair + 273.15,
    heating: (a * 500 * b) / 1e3,
    gas: (8.314 * (a * 100)) / (b * 10e-3) / 1000,
    balance: a * 10 - b * 10,
    conduction: (0.5 * 1 * a) / (b / 100),
    entropy: (100 * (pair * 10 - 200)) / (pair * 10),
    "latent-heat": x * (a * 100),
    cooling: 20 + (10 * a) / Math.exp(b / 10),
    pressure: (a * 100) / b,
    depth: (100 * a * g * b) / 1e3,
    buoyancy: b * 1e-3 * (a * 100) * g,
    continuity: (a * 10e-4) / (b * 1e-4),
    bernoulli: (0.5 * 1000 * (decimal - 1) * (decimal + 1)) / 1000,
    strain: ((a * 1e6) / (b * 10e9)) * 1e6,
    viscosity: a / 1000 / (b * 0.001),
    reynolds: (a * 1e-3 * x) / (0.001 / 1000),
    angular: 2 * PI * x * a,
    centripetal: (a / b) ** 2 * b,
    torque: a * ((10 * b) / 100),
    inertia: a * x * x,
    gravity: a * (1 / b) ** 2,
    orbit: sqrt(398600 / (pair * 1000)),
    spin: 3 * (a / b),
    escape: sqrt(2 * decimal ** 2),
    density: 10 * a * 1e-6 * (b * 1000),
    axial: (10 / (b * 1e-6) / 100e9) * a * 1e3,
    shear: ((b / 100 / 100) * (a * 1e9)) / 1e6,
    section: a * b * (b ** 2 / 12),
    cantilever: ((a * x ** 3) / (3 * 100)) * 1000,
    gears: (-120 * (a * 10)) / (b * 10),
    shaft: a * ((b * 100) / 60) * 2 * PI,
    expansion: a * 12e-6 * (b * 10) * 1000,
    encoders: 2 * PI * b * ((a * 10) / 200),
    drive: (vb - va) / 0.5,
    pose: a * cos((90 - 10 * b) * rad),
    arm: a * cos(60 * rad) + b * cos(0),
    feedback: 2 * a - 2 * b,
    integral: 1 + a * x,
    derivative: (vb - va) / 0.05,
    "loop-stability": 1 - x * a,

    // Year four. SI units, trigonometric identities and invariant quantities.
    differences: (a - 1) / (2 * b * 1e-3),
    euler: a + b * 0.2,
    symplectic: a * timeStep - b * timeStep ** 2,
    stability: b - b * a * 0.3,
    convergence: Math.log(a / (0.1 * b)) / Math.LN2,
    "monte-carlo": (pair / 100) * 4,
    verlet: 2 + 0.1 * a + 0.1 * b,
    diffusion: sqrt(a * 100 * b * b),
    photon: 1240 / (10 * pair),
    photoelectric: decimal - 2,
    "matter-wave": (6.626e-34 / (decimal * 1e-24)) * 1e12,
    born: 100 * ratio ** 2,
    well: x * a ** 2,
    uncertainty: 1.055e-34 / 2 / (decimal * 1e-9) / 1e-26,
    tunnelling: 100 * Math.exp(-a * (b / 100)) ** 2,
    "two-state": 50 * (1 - cos(pair * rad)),
    "light-time": (decimal * 1e-6 * 3e8) / 2,
    "lorentz-factor": gamma(ratio),
    dilation: decimal * gamma(0.6),
    length: pair / gamma(0.8),
    addition: Math.tanh(Math.atanh(va) + Math.atanh(vb)),
    "rest-energy": b * a - a,
    simultaneity: gamma(0.6) * (0 - 0.6 * pair),
    interval: sqrt((a * 10 - b) * (a * 10 + b)),
    "path-phase": (1 + a / 10) * b - b,
    interference: ((a * 500e-9) / (x * 1e-3)) * 1e3,
    "single-slit": degreesFromSine((b * 100e-9) / (a * 10e-6)),
    grating: degreesFromSine(b * 100e-9 * (a * 100 * 1e3)),
    rayleigh: ((1.22 * a * 100e-9) / diameter) * 1e6,
    aperture: 2 * 1.22 * (b * 100e-9) * a * 1e6,
    "spatial-sampling": 1 / (2 * (decimal * 0.001)),
    "shot-noise": (pair * 100) / sqrt(pair * 100),
    parallax: 1 / (pair * 1e-3),
    luminosity: (100 * a) / (4 * PI * b * b),
    wien: 2.898e-3 / (10 * pair * 1e-9),
    "stellar-radius": a * a * x ** 4,
    magnitudes: (-2.5 * Math.log(pair)) / Math.LN10,
    transit: 100 * sqrt(decimal / 100),
    redshift: (500 + pair) / 500 - 1,
    hubble: 70 * pair,
    resolution: (100 * (x / 2)) / a,
    "pooled-mean": 12 + (3 * b) / (a + b),
    scatter:
      Math.hypot(0 - (a - b) / 3, a - (a - b) / 3, -b - (a - b) / 3) /
      Math.SQRT2,
    "mean-uncertainty": sqrt((a * a) / (b * 10)),
    "zero-offset": -(b - a),
    "line-fit": b - 0.1 * a,
    residual: (b - a) * 10 - 3,
    "product-uncertainty": sqrt(a * a + b * b),
    phasor: a * sin((90 - 10 * b) * rad),
    "phase-lag": (360 * (10 * b)) / (1e6 / (100 * a)),
    "inductive-reactance": ((2 * PI) / (1 / (100 * a))) * (b * 1e-3),
    "capacitive-reactance": 1 / (100 * a) / (2 * PI * 10 * b * 1e-6),
    impedance: sqrt((10 * a) ** 2 + (10 * b) ** 2),
    "series-resonance": 1 / (2 * PI * sqrt(((a * 10) / 1000) * (b / 1e6))),
    "power-factor": cos(Math.atan2(b, a)),
    "ac-power": 10 * a * b * 0.8,
    "heat-flux": b * (0 - a),
    layers: (1 / (a + b)) * 30,
    diffusivity: (a / (b * 1e6)) * 1e6,
    "thermal-time": (a / 1000) ** 2 / (b / 1e6),
    "rod-mode": (a * 0.01) ** 2 / (b * 1e-6 * PI * PI),
    fick: -a * 1e-6 * b * 1e6,
    "diffusion-width": sqrt(2 * a) * sqrt(b),
    "diffusion-step": (0.5 * (a / 1000) ** 2) / (b * 1e-6),
    "cross-product": -(2 * b - a),
    "wave-medium": (100 * (3e8 / a)) / (1e9 * b),
    "plane-wave": ((10 * a) / (3e8 / b)) * 1e6,
    "em-intensity": (((10 * a) / Math.SQRT2) ** 2 / 377) * b,
    "light-pressure": 1e6 * ((100 * a * b) / 3e8) * 2,
    "line-delay": (a / (b * 1e7)) * 1e9,
    "reflection-coefficient": (2 * b) / (a + b) - 1,
    vswr: (10 * a) / b,
  };
}
test("all 12,288 numerical results agree with a separate calculation in the requested units", () => {
  const errors = [];
  for (let a = 2; a <= 9; a++)
    for (let b = 2; b <= 9; b++) {
      const cases = expected(a, b);
      assert.deepEqual(
        Object.keys(cases).sort(),
        lessons.map((l) => l.slug).sort(),
      );
      for (const lesson of lessons) {
        const result = problem(lesson, a, b).answer;
        const target = cases[lesson.slug];
        const distance = Math.abs(result - target);
        if (!(distance <= Math.max(1, Math.abs(target)) * 1e-10))
          errors.push([lesson.slug, a, b, result, target]);
      }
    }
  if (errors.length)
    console.error(
      "Mismatches",
      errors.length,
      Array.from(new Map(errors.map((e) => [e[0], e])).values()),
    );
  assert.equal(errors.length, 0);
});
