// Track the temperature difference relative to a fixed ambient temperature.
// Store one row per second so runs of different step sizes can be compared.
export default function heating(updatesPerSecond) {
  const power = 12,
    heatCapacity = 80,
    cooling = 0.6;
  const steady = power / cooling;
  let rise = 0;
  const rows = [];
  for (let seconds = 0; seconds <= 600; seconds++) {
    const exact = steady * (1 - Math.exp((-cooling * seconds) / heatCapacity));
    rows.push([seconds, rise, exact, rise - exact, cooling * rise]);
    for (let i = 0; i < updatesPerSecond; i++) {
      const netPower = power - cooling * rise;
      rise += netPower / (heatCapacity * updatesPerSecond);
    }
  }
  const maxError = Math.max(...rows.map((r) => Math.abs(r[3])));
  return {
    columns: [
      "Time (s)",
      "Simulated rise (K)",
      "Exact rise (K)",
      "Error (K)",
      "Cooling (W)",
    ],
    rows,
    reference: 2,
    start: 133,
    summary: `The steady rise is ${steady} K. At ten minutes the model gives ${rows.at(-1)[1].toFixed(3)} K. The largest sampled error is ${maxError.toFixed(4)} K.`,
  };
}
