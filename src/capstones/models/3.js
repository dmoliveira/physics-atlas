// Lumped thermal model. Fan settings are percentages. At each second
// the controller selects one duty, then we solve that second exactly.
export default function cooling(threshold, low, high) {
  const ambient = 24,
    capacity = 80,
    duration = 300;
  let T = ambient,
    wh = 0,
    boost = false,
    switches = 0;
  let peak = T;
  const rows = [];
  for (let t = 0; t <= duration; t++) {
    const power = t % 150 < 100 ? 64 : 12;
    if (t < duration) {
      const next = boost ? T > threshold - 4 : T >= threshold;
      if (next !== boost) switches++;
      boost = next;
    }
    const duty = (boost ? high : low) / 100;
    const conductance = 0.45 + 1.5 * duty;
    const fan = 12 * duty ** 3;
    rows.push([t, T, t === duration ? 0 : power, duty * 100, fan, wh]);
    if (t === duration) break;
    const limit = ambient + power / conductance;
    T = limit + (T - limit) * Math.exp(-conductance / capacity);
    peak = Math.max(peak, T);
    wh += fan / 3600;
  }
  return {
    headers: [
      "Time (s)",
      "Temperature (C)",
      "Next load (W)",
      "Fan duty (%)",
      "Fan power (W)",
      "Energy (Wh)",
    ],
    rows,
    metrics: [peak, wh, switches],
    pass: [peak <= 60, wh <= 0.4, switches <= 4],
    duration,
  };
}
