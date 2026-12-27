// Five complete cycles. The synthetic star has uniform surface brightness.
// Use integer sample indices to avoid rounding a contact into the next bin.
export default function transit(periodErrorMinutes) {
  const samplesPerDay = 144;
  const period = 12 * samplesPerDay;
  const firstCentre = 3 * samplesPerDay;
  let seed = 19;
  const flux = [];
  for (let i = 0; i < 5 * period; i++) {
    seed = (seed * 16807) % 2147483647;
    const jitter = (seed / 2147483647 - 0.5) * 0.001;
    const phase = (i + period - firstCentre) % period;
    const inside = phase < 9 || phase >= period - 9;
    flux.push(1 - (inside ? 0.01 : 0) + jitter);
  }
  // Detect the starts and ends from the measurements. The threshold
  // lies well above the transit floor and well below the noisy baseline.
  const centres = [];
  let start = null,
    inSum = 0,
    inCount = 0,
    outSum = 0,
    outCount = 0;
  for (const [i, reading] of flux.entries()) {
    if (reading < 0.995) {
      if (start === null) start = i;
      inSum += reading;
      inCount++;
    } else {
      if (start !== null) centres.push((start + i) / 2);
      start = null;
      outSum += reading;
      outCount++;
    }
  }
  const measured = (centres.at(-1) - centres[0]) / (centres.length - 1);
  const depth = 1 - inSum / inCount / (outSum / outCount);
  const radius = 700000 * Math.sqrt(depth);
  const trial = measured + periodErrorMinutes / 10;
  // Fold the time series and average matching ten-minute slots. Show a
  // window of four hours on either side of the predicted mid-transit.
  const bins = Array.from({ length: 48 }, () => []);
  flux.forEach((reading, i) => {
    const offset = i - centres[0];
    const phase = offset - trial * Math.round(offset / trial);
    if (phase >= -24 && phase < 24) bins[phase + 24].push(reading);
  });
  const rows = bins.map((readings, i) => {
    const t = (i - 23.5) / 6;
    const average = readings.reduce((sum, x) => sum + x, 0) / readings.length;
    return [t, average, Math.abs(t) < 1.5 ? 0.99 : 1, readings.length];
  });
  return {
    columns: [
      "Phase (h)",
      "Folded flux",
      "Centred transit",
      "Readings per bin",
    ],
    rows,
    reference: 2,
    start: 0,
    summary: `The ${centres.length} events give a period of ${measured / samplesPerDay} days and a depth of ${(100 * depth).toFixed(3)}%. The estimated planet radius is ${Math.round(radius).toLocaleString("en-US")} km. Folding uses a period of ${(trial / samplesPerDay).toFixed(5)} days.`,
  };
}
