// A fixed pseudorandom sequence lets two students reproduce the same run.
// Draw proposals uniformly in position and accept with probability sin².
export default function box(n) {
  let seed = 17;
  const uniform = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const length = 2;
  const bins = 24,
    width = length / bins;
  const hits = Array(bins).fill(0);
  const count = 5000;
  const k = (n * Math.PI) / length;
  let accepted = 0,
    attempts = 0;
  while (accepted < count) {
    const x = length * uniform();
    attempts++;
    if (uniform() < Math.sin(k * x) ** 2) {
      hits[Math.floor(x / width)]++;
      accepted++;
    }
  }
  // The exact probability of an interval is the integral of its density.
  const cumulative = (x) => (x - Math.sin(2 * k * x) / (2 * k)) / length;
  const rows = hits.map((total, i) => {
    const a = i * width,
      b = a + width;
    const probability = cumulative(b) - cumulative(a);
    return [
      (a + b) / 2,
      total / (count * width),
      probability / width,
      total,
      count * probability,
    ];
  });
  return {
    columns: [
      "Bin centre (nm)",
      "Sample density (1/nm)",
      "Mean density (1/nm)",
      "Hits",
      "Expected hits",
    ],
    rows,
    reference: 2,
    start: 1,
    summary: `The program accepted ${count} of ${attempts} proposals. The histogram has area one. State ${n} has ${n - 1} interior nodes.`,
  };
}
