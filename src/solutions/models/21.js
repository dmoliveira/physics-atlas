// Fit measured voltages to positions with the reference distances held fixed.
export default function fit(shift) {
  const data = [
    [0, 6],
    [10, 23],
    [20, 47],
    [30, 63],
    [40, 86 + shift],
  ];
  const mean = (i) => data.reduce((sum, row) => sum + row[i], 0) / data.length;
  const xMean = mean(0),
    yMean = mean(1);
  let products = 0,
    distances = 0;
  for (const [x, y] of data) {
    products += (x - xMean) * (y - yMean);
    distances += (x - xMean) ** 2;
  }
  const slope = products / distances;
  const intercept = yMean - slope * xMean;
  const rows = data.map(([x, y]) => {
    const prediction = intercept + slope * x;
    return [x, y, prediction, y - prediction, (y - intercept) / slope];
  });
  const sse = rows.reduce((sum, r) => sum + r[3] ** 2, 0);
  const estimate = (55 - intercept) / slope;
  return {
    columns: [
      "Reference (cm)",
      "Measured (mV)",
      "Fitted (mV)",
      "Residual (mV)",
      "Inferred (cm)",
    ],
    rows,
    reference: 2,
    start: 40,
    summary: `Slope ${slope.toFixed(2)} mV/cm and intercept ${intercept.toFixed(1)} mV. A new signal of 55 mV gives ${estimate.toFixed(2)} cm. The sum of squared residuals is ${sse.toFixed(1)} mV².`,
  };
}
