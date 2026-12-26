// Normalised intensity [2 J1(x) / x]^2 for an ideal circular pupil.
// Integrate the real form of NIST DLMF 10.9.2 over a full period.
// https://dlmf.nist.gov/10.9.E2
const firstZero = 3.8317059702075125;
const orders = 96;
const angles = Array.from(
  { length: orders },
  (_, j) => (2 * Math.PI * j) / orders,
);
const steps = 256;
const cutoff = 12; // First-minimum radii. Fainter outer rings are outside this plot.
function intensity(radius) {
  if (radius === 0) return 1;
  const x = radius * firstZero;
  const j1 =
    angles.reduce(
      (sum, theta) => sum + Math.cos(x * Math.sin(theta) - theta),
      0,
    ) / orders;
  return ((2 * j1) / x) ** 2;
}
let table;
export function airy(radius) {
  const t = Math.abs(radius) * steps;
  if (t >= steps * cutoff) return 0;
  table ??= Float64Array.from({ length: cutoff * steps + 1 }, (_, i) =>
    intensity(i / steps),
  );
  const i = Math.floor(t);
  return table[i] + (t - i) * (table[i + 1] - table[i]);
}
