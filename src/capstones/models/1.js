// Horizontal release with linear drag and no wind. The parcel starts at
// (0, height), with velocity (speed, 0). SI units throughout.
export default function delivery(height, speed, tau) {
  const g = 9.81;
  function at(time) {
    const decay = Math.exp(-time / tau);
    const q = -tau * Math.expm1(-time / tau);
    return [
      time,
      speed * q,
      height - g * tau * (time - q),
      speed * decay,
      -g * q,
    ];
  }
  // Solve y(t) = 0. The height decreases strictly for t > 0.
  let lo = 0,
    hi = 1;
  while (at(hi)[2] > 0) hi *= 2;
  for (let i = 0; i < 56; i++) {
    const mid = (lo + hi) / 2;
    if (at(mid)[2] > 0) lo = mid;
    else hi = mid;
  }
  const rows = Array.from({ length: 161 }, (_, i) => at((i * hi) / 160));
  const [, range, , vx, vy] = rows.at(-1);
  const crossing = -tau * Math.log1p(-20 / (speed * tau));
  const gate = at(crossing)[2],
    impact = Math.hypot(vx, vy);
  return {
    headers: [
      "Time (s)",
      "East (m)",
      "Height (m)",
      "East velocity (m/s)",
      "Vertical velocity (m/s)",
    ],
    rows,
    metrics: [range, gate, impact],
    pass: [Math.abs(range - 36) <= 1, gate >= 14, impact <= 18.5],
    crossing,
    duration: hi,
  };
}
