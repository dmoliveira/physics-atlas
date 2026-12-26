// End deflection in millimetres of a slender 0.4 m cantilever.
// Keep cross-sectional area fixed at 200 mm².
export default function tip(heightMm) {
  const width = 200 / heightMm / 1000;
  const inertia = (width * (heightMm / 1000) ** 3) / 12;
  return (1000 * 2 * 0.4 ** 3) / (3 * 70e9 * inertia);
}
