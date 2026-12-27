// A circular orbit viewed along the reference z axis. Inclination
// changes the projected minor radius. The orbit itself stays circular.
export default function orbit(inclination) {
  const gm = 398600;
  const rows = [];
  for (let radius = 8000; radius <= 20000; radius += 1000) {
    const speed = Math.sqrt(gm / radius);
    const period = (2 * Math.PI * radius) / (speed * 60);
    const projected = radius * Math.cos((inclination * Math.PI) / 180);
    rows.push([
      Math.log10(radius),
      Math.log10(period),
      radius,
      period,
      speed,
      projected,
    ]);
  }
  const mean = (column) =>
    rows.reduce((total, row) => total + row[column], 0) / rows.length;
  const x = mean(0),
    y = mean(1);
  let covariance = 0,
    variance = 0;
  for (const row of rows) {
    covariance += (row[0] - x) * (row[1] - y);
    variance += (row[0] - x) ** 2;
  }
  const slope = covariance / variance;
  return {
    columns: [
      "log₁₀(r/km)",
      "log₁₀(P/min)",
      "Radius (km)",
      "Period (min)",
      "Speed (km/s)",
      "Projected minor radius (km)",
    ],
    rows,
    start: Math.log10(12000),
    summary: `The fitted log–log slope is ${slope.toFixed(3)}. At 12,000 km the period is ${rows[4][3].toFixed(2)} min and the projected minor radius is ${rows[4][5].toFixed(0)} km.`,
  };
}
