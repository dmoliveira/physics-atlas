// Square the combined waveform before averaging. Averages of the original
// waveform would cancel the positive and negative halves of each cycle.
export default function beats(setting) {
  const sampleRate = 8000;
  const secondTone = setting === 1 ? 225 : 223;
  const samples = setting === 2 ? 1600 : 160;
  const rows = [];
  for (let i = 0; i < 5 * sampleRate; i += samples) {
    let total = 0;
    for (let j = 0; j < samples; j++) {
      const phase = (2 * Math.PI * (i + j)) / sampleRate;
      const pressure = Math.sin(220 * phase) + Math.sin(secondTone * phase);
      total += pressure ** 2;
    }
    const t = (i + samples / 2) / sampleRate;
    const envelope = 1 + Math.cos(2 * Math.PI * (secondTone - 220) * t);
    rows.push([t, total / samples, envelope]);
  }
  const peaks = rows.filter(
    (row, i) =>
      i > 0 &&
      i < rows.length - 1 &&
      row[1] > rows[i - 1][1] &&
      row[1] >= rows[i + 1][1],
  );
  const rate = (peaks.length - 1) / (peaks.at(-1)[0] - peaks[0][0]);
  return {
    columns: ["Window centre (s)", "Mean square", "Short-window estimate"],
    rows,
    reference: 2,
    start: 0.33,
    summary: `Interior peaks give ${rate.toFixed(2)} beats/s. The frequency difference is ${secondTone - 220} Hz. The estimate excludes partial peaks at the ends of the record.`,
  };
}
