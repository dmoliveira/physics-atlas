// Calculations shared between readouts, experiments and narrated diagrams.
export const tau = 2 * Math.PI,
  deg = Math.PI / 180,
  gravity = 9.81;
export const clamp = (x, minimum = 0, maximum = 1) =>
  Math.max(minimum, Math.min(maximum, x));
export const period = (length, g) => tau * Math.sqrt(length / g);
export const foldFrequency = (hz, rate) =>
  Math.abs(hz - rate * Math.round(hz / rate));
export const adc = (microwatts, resistance) => {
  const current = microwatts * 0.4;
  const volts = (current * resistance) / 1000;
  return {
    current,
    volts,
    code: clamp(Math.floor((volts * 4096) / 3.3), 0, 4095),
  };
};
// Uniform Euler–Bernoulli beam, 400 mm long, constant width of 20 mm.
export function beam(load, h, z = 1) {
  const L = 0.4,
    E = 70e9,
    I = (0.02 * (h / 1000) ** 3) / 12,
    x = z * L;
  return ((load * x * x * (3 * L - x)) / (6 * E * I)) * 1000;
}
export const arm = (shoulder, elbow) => [
  2 * Math.cos(shoulder * deg) + 1.5 * Math.cos((shoulder + elbow) * deg),
  2 * Math.sin(shoulder * deg) + 1.5 * Math.sin((shoulder + elbow) * deg),
];
export const fringe = (wavelength, d) => (wavelength * 0.002) / d; // millimetres at 2 m
export const transitDepth = (percent) => (percent / 100) ** 2;
// Area of overlap of a unit star with a smaller planet, normalised by π.
export function eclipse(r, d) {
  d = Math.abs(d);
  if (d >= 1 + r) return 0;
  if (d <= 1 - r) return r * r;
  const alpha = Math.acos(clamp((d * d + 1 - r * r) / (2 * d), -1, 1));
  const beta = Math.acos(clamp((d * d + r * r - 1) / (2 * d * r), -1, 1));
  return (alpha + beta * r * r - d * Math.sin(alpha)) / Math.PI;
}
export const slope = (angle, mu) =>
  gravity * Math.max(0, Math.sin(angle * deg) - mu * Math.cos(angle * deg));
export function collision(m, e) {
  // Cart A approaches at 3 m/s. Cart B starts at rest and has mass 2 kg.
  const v1 = (3 * (m - 2 * e)) / (m + 2),
    v2 = (3 * m * (1 + e)) / (m + 2);
  return { v1, v2, loss: (9 * m * (1 - e * e)) / (m + 2) };
}
export const divider = (top, lower) => (5 * lower) / (top + lower);
export const coil = (hz, turns) => turns * 0.2 * 0.01 * tau * hz;
export function lens(f, d) {
  const imageDistance = (f * d) / (d - f);
  return { imageDistance, magnification: -imageDistance / d };
}
export const heating = (power, conductance, t) =>
  20 + (power / conductance) * (1 - Math.exp((-t * conductance) / 80));
export const submerged = (density, liquid) => Math.min(1, density / liquid);
export const spinRate = (r, L) => L / (2 * r * r);
export function oscillator(h, count) {
  let v = 0,
    x = 1,
    y = 1,
    w = 0;
  const positions = [[x, y]];
  for (let i = 1; i <= count; i++) {
    const next = v - h * x;
    x += h * v;
    v = next;
    w -= h * y;
    y += h * w;
    positions.push([x, y]);
  }
  return {
    positions,
    forward: 0.5 * (x * x + v * v),
    symplectic: 0.5 * (y * y + w * w),
  };
}
export const probOne = (theta) => Math.sin((theta * deg) / 2) ** 2;
// Coordinates in units of mirror separation, with the lower mirror at y = 0.
export function lightClockPath(beta, phase) {
  const halfTravel = beta / Math.sqrt(1 - beta ** 2);
  return [2 * halfTravel * phase, 1 - Math.abs(2 * phase - 1)];
}
export const boostTime = (beta, x) => (-beta * x) / Math.sqrt(1 - beta ** 2);
export const amplitude = (ratio, zeta) =>
  1 / Math.hypot(1 - ratio ** 2, 2 * zeta * ratio);
export function square(terms, phase) {
  let y = 0;
  for (let j = 0; j < terms; j++) {
    const n = j * 2 + 1;
    y += Math.sin(n * phase) / n;
  }
  return (4 * y) / Math.PI;
}
export const diode = (millivolts, n) =>
  1e-3 * Math.expm1(millivolts / (25 * n)); // Is = 1 nA, output µA
export const position = (gain, h, k) => 1 - (1 - gain * h) ** k;
export const grating = (wavelength, lines) =>
  Math.asin(wavelength * lines * 1e-6) / deg;
// Planck spectrum per unit wavelength, ratio to its own peak.
// Both wavelengths are in nm, temperature is in K.
export const peak = (temp) => 2897772 / temp;
export function planck(nm, temp) {
  const p = peak(temp),
    c2 = 14387769;
  return (
    ((p / nm) ** 5 * Math.expm1(c2 / (p * temp))) / Math.expm1(c2 / (nm * temp))
  );
}
