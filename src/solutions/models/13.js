// Only the first and last observations determine the line.
// Vary the last reading to see the effect of a small calibration error.
export default function calibration(lastCount) {
  const observations = [
    [10, 228],
    [20, 429],
    [30, lastCount],
  ];
  const scale = (lastCount - 228) / 20;
  const offset = 228 - 10 * scale;
  const rows = observations.map(([distance, count]) => {
    const estimate = offset + scale * distance;
    return [
      distance,
      count,
      estimate,
      count - estimate,
      (count - offset) / scale,
    ];
  });
  const distance = (548 - offset) / scale;
  return {
    columns: [
      "Reference (cm)",
      "Reading (counts)",
      "Predicted (counts)",
      "Residual (counts)",
      "Inferred (cm)",
    ],
    rows,
    reference: 2,
    start: 20,
    summary: `The line has slope ${scale.toFixed(1)} counts/cm and intercept ${offset} counts. A new reading of 548 ± 2 counts gives ${distance.toFixed(2)} ± ${(2 / scale).toFixed(2)} cm with the line held fixed.`,
  };
}
