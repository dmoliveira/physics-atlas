// x'' = -x in units with mass and spring constant equal to one.
// Both schemes use old x in the velocity update. They differ in the
// velocity used for the position update.
export default function oscillator(stepsPerSecond) {
  const h = 1 / stepsPerSecond;
  let x = 1,
    v = 0,
    q = 1,
    p = 0;
  const rows = [];
  const energy = (position, velocity) => (position ** 2 + velocity ** 2) / 2;
  for (let k = 0; k <= 100 * stepsPerSecond; k++) {
    const symplectic = energy(q, p);
    const forward = energy(x, v);
    rows.push([
      k * h,
      symplectic,
      0.5,
      forward,
      symplectic - 0.5,
      forward - 0.5,
    ]);
    const newV = v - h * x;
    x += h * v;
    v = newV;
    p -= h * q;
    q += h * p;
  }
  const largest = (column) => Math.max(...rows.map((r) => Math.abs(r[column])));
  return {
    columns: [
      "Time (s)",
      "Symplectic energy (J)",
      "Exact energy (J)",
      "Forward energy (J)",
      "Symplectic error (J)",
      "Forward error (J)",
    ],
    rows,
    reference: 2,
    start: 100,
    summary: `Over ${rows.length - 1} steps, the maximum energy errors are ${largest(4).toPrecision(3)} J for symplectic Euler and ${largest(5).toPrecision(3)} J for forward Euler.`,
  };
}
