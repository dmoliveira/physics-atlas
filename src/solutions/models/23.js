// The rod has fixed ends. Store the old and new temperatures separately
// so every update uses the same time level.
export default function cool(spacing) {
  const length = 40,
    alpha = 4,
    dt = 0.1;
  const intervals = length / spacing;
  const r = (alpha * dt) / spacing ** 2;
  if (r > 0.5) throw new RangeError("Reduce the step or use a coarser grid.");
  let u = Array.from(
    { length: intervals + 1 },
    (_, j) => 40 * Math.sin((Math.PI * j) / intervals),
  );
  let next = Array(intervals + 1).fill(0);
  u[intervals] = 0;
  const rows = [];
  for (let k = 0; k <= 400; k++) {
    const seconds = k * dt;
    const centre = u[intervals / 2];
    const exact = 40 * Math.exp(-alpha * (Math.PI / length) ** 2 * seconds);
    rows.push([seconds, centre, exact, centre - exact]);
    for (let j = 1; j < intervals; j++) {
      next[j] = u[j] + r * (u[j - 1] - 2 * u[j] + u[j + 1]);
    }
    [u, next] = [next, u];
  }
  return {
    columns: [
      "Time (s)",
      "Numerical rise (K)",
      "Exact rise (K)",
      "Signed error (K)",
    ],
    rows,
    reference: 2,
    start: 40,
    summary: `The grid has ${intervals} intervals. Its maximum time step is ${(spacing ** 2 / (2 * alpha)).toFixed(3)} s. After 40 s the centre differs from the exact rise by ${rows.at(-1)[3].toFixed(5)} K.`,
  };
}
