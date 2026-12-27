// Clocks at rest together define the proper interval. The first
// and last event of a tick are at the same place on the moving clock.
export function gamma(beta) {
  if (!Number.isFinite(beta) || Math.abs(beta) >= 1)
    throw new RangeError("The speed must be less than the speed of light.");
  return 1 / Math.sqrt(1 - beta ** 2);
}

export default function clocks(tickMicros) {
  const rows = [];
  for (let i = 0; i <= 95; i++) {
    const beta = i / 100;
    const factor = gamma(beta);
    const lowSpeed = 1 + beta ** 2 / 2;
    const relativeError = (100 * (factor - lowSpeed)) / factor;
    rows.push([
      beta,
      factor,
      lowSpeed,
      factor * tickMicros,
      tickMicros,
      relativeError,
    ]);
  }
  const first = rows.find((r) => r[5] > 1);
  return {
    columns: [
      "Speed (c)",
      "Time factor γ",
      "Low-speed estimate",
      "Lab tick (µs)",
      "Proper tick (µs)",
      "Relative error (%)",
    ],
    rows,
    reference: 2,
    start: 0.6,
    summary: `At 0.6c the lab interval is ${rows[60][3].toFixed(2)} µs. At 0.01c steps, the first error above 1% occurs at ${first[0]}c.`,
  };
}
