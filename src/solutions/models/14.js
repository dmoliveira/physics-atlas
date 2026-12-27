// Steady response of a driven mass and spring. Use angular frequency
// throughout. The force amplitude is one newton.
export default function resonance(ratio) {
  const mass = 1,
    stiffness = 100;
  const natural = Math.sqrt(stiffness / mass);
  const drag = 2 * ratio * Math.sqrt(stiffness * mass);
  const rows = [];
  for (let i = 0; i <= 2000; i++) {
    // Resolve the narrow peak around 10 rad/s with smaller increments.
    if ((i < 800 || i > 1100) && i % 10 !== 0) continue;
    const omega = i / 100;
    const stiffnessTerm = stiffness - mass * omega ** 2;
    const dragTerm = drag * omega;
    const amplitude = 100 / Math.hypot(stiffnessTerm, dragTerm);
    const lag = (Math.atan2(dragTerm, stiffnessTerm) * 180) / Math.PI;
    rows.push([omega, amplitude, 3, lag]);
  }
  const peak = rows.reduce((max, row) => (row[1] > max[1] ? row : max));
  const atNatural = rows.find(([omega]) => omega === natural)[1];
  return {
    columns: [
      "Drive (rad/s)",
      "Displacement (cm)",
      "Limit (cm)",
      "Phase lag (°)",
    ],
    rows,
    reference: 2,
    start: natural,
    summary: `At ${natural} rad/s the amplitude is ${atNatural.toFixed(2)} cm. Its sampled maximum is ${peak[1].toFixed(2)} cm at ${peak[0]} rad/s.`,
  };
}
