// Synthetic central transit across a uniform stellar disc. Distance is in
// stellar radii. Use exact circle overlap, then integrate over the shutter.
export default function transit(aperture, exposure, visits) {
  const ratio = 0.035,
    depth = ratio ** 2,
    speed = (1 + ratio) / 1800;
  const cadence = exposure + 5,
    half = Math.floor(3600 / cadence);
  const count = 5000 * (aperture / 20) ** 2 * exposure * visits;
  function blocked(t) {
    const d = Math.abs(t) * speed;
    if (d >= 1 + ratio) return 0;
    if (d <= 1 - ratio) return depth;
    const x = (d * d + 1 - depth) / (2 * d);
    const y = Math.sqrt(Math.max(0, 1 - x * x));
    const angle = Math.acos(Math.min(1, Math.max(-1, (d - x) / ratio)));
    return (Math.acos(Math.min(1, x)) + depth * angle - d * y) / Math.PI;
  }
  // Same standard normal draws make parameter comparisons repeatable.
  // Photon counts in the supported range allow the Gaussian approximation.
  let seed = 64862;
  const uniform = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const noise = () =>
    Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
  const baseline = [],
    inside = [];
  const rows = Array.from({ length: 2 * half }, (_, i) => {
    const t = (i - half + 0.5) * cadence;
    let loss = 0;
    for (let j = 0; j < 12; j++)
      loss += blocked(t + exposure * ((j + 0.5) / 12 - 0.5)) / 12;
    const mean = 1 - loss;
    const sigma = Math.sqrt(mean / count);
    const observed = mean + noise() * sigma;
    if (Math.abs(t) <= 1500) inside.push(observed);
    if (Math.abs(t) >= 2100) baseline.push(observed);
    return [t, mean, observed, sigma];
  });
  const avg = (values) => values.reduce((a, b) => a + b, 0) / values.length;
  const estimate = 1 - avg(inside) / avg(baseline);
  // Propagate independent errors for 1 − mean(in) / mean(out).
  const uncertainty = Math.sqrt(
    ((1 - depth) / inside.length + (1 - depth) ** 2 / baseline.length) / count,
  );
  const snr = depth / uncertainty;
  const ingress = (2 * ratio) / (speed * cadence);
  const frames = rows.length * visits,
    area = aperture ** 2 * visits;
  return {
    headers: [
      "Mid-exposure (s)",
      "Mean flux",
      "Noisy flux",
      "Standard deviation",
    ],
    rows,
    metrics: [snr, ingress, frames, area],
    pass: [snr >= 7, ingress >= 4, frames <= 800, area <= 3600],
    estimate,
    uncertainty,
    depth,
    ratio,
    speed,
    duration: 7200,
    inferred: Math.sqrt(Math.max(0, estimate)),
  };
}
