// Project a real signal onto positive-frequency sine and cosine bins.
// Exclude DC and Nyquist, where the factor of two would be incorrect.
export default function spectrum(setting) {
  const sampleRate = 1024;
  const seconds = setting >= 2 ? setting : 1;
  const n = sampleRate * seconds;
  const second = setting === 1 ? 101.5 : 101;
  const data = Array.from({ length: n }, (_, i) => {
    const t = i / sampleRate;
    const first = setting >= 2 ? 100.25 : 64;
    const y =
      Math.cos(2 * Math.PI * first * t) +
      0.2 * Math.cos(2 * Math.PI * second * t);
    const w = 0.5 * (1 - Math.cos((2 * Math.PI * i) / n));
    return [y, w * y];
  });
  const rows = [];
  // Display the 50–120 Hz band that contains both test tones.
  for (let bin = 50 * seconds; bin <= 120 * seconds; bin++) {
    let re = 0,
      im = 0,
      taperedRe = 0,
      taperedIm = 0;
    for (let i = 0; i < n; i++) {
      const angle = (2 * Math.PI * bin * i) / n;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      re += data[i][0] * c;
      im -= data[i][0] * s;
      taperedRe += data[i][1] * c;
      taperedIm -= data[i][1] * s;
    }
    // The periodic Hann weights sum to N/2. Rectangular weights sum to N.
    rows.push([
      bin / seconds,
      (2 * Math.hypot(re, im)) / n,
      (4 * Math.hypot(taperedRe, taperedIm)) / n,
      bin,
    ]);
  }
  const peak = rows.reduce((best, row) => (row[1] > best[1] ? row : best));
  return {
    columns: [
      "Frequency (Hz)",
      "Rectangular amplitude",
      "Hann amplitude",
      "Bin",
    ],
    rows,
    reference: 2,
    start: second,
    summary: `The strongest rectangular bin is at ${peak[0]} Hz. Bin spacing is ${1 / seconds} Hz. Each component contributes to neighbouring bins according to the window shape.`,
  };
}
