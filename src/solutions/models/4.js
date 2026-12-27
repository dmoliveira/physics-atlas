// Two RC pairs share the same time constant. Sample a 5 V step
// and report the first sample that reaches the 3 V threshold.
export default function timer(intervalMillis) {
  const step = intervalMillis / 1000;
  const tau = 4000 * 250e-6;
  const threshold = 3;
  const crossing = -tau * Math.log(1 - threshold / 5);
  const rows = [];
  for (let i = 0; i <= 3000 / intervalMillis; i++) {
    const time = i * step;
    const remaining = 5 * Math.exp(-time / tau);
    rows.push([time, 5 - remaining, threshold, remaining / 4, remaining / 2]);
  }
  const observed = rows.find((r) => r[1] >= threshold)[0];
  return {
    columns: [
      "Time (s)",
      "Capacitor (V)",
      "Threshold (V)",
      "4 kΩ current (mA)",
      "2 kΩ current (mA)",
    ],
    rows,
    reference: 2,
    start: observed,
    summary: `The continuous crossing is at ${crossing.toFixed(6)} s. The first qualifying sample arrives at ${observed.toFixed(3)} s, ${((observed - crossing) * 1000).toFixed(2)} ms later.`,
  };
}
