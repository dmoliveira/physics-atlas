// The coefficient of restitution e sets the relative speed after contact.
export default function collision(e) {
  const m1 = 2,
    m2 = 3,
    u1 = 4;
  const rows = [];
  for (let u2 = -5; u2 < u1; u2 += 0.5) {
    const momentum = m1 * u1 + m2 * u2;
    const centre = momentum / (m1 + m2);
    const separationSpeed = e * (u1 - u2);
    const v1 = centre - (m2 / (m1 + m2)) * separationSpeed;
    const v2 = centre + (m1 / (m1 + m2)) * separationSpeed;
    const before = (m1 * u1 ** 2 + m2 * u2 ** 2) / 2;
    const after = (m1 * v1 ** 2 + m2 * v2 ** 2) / 2;
    const finalMomentum = m1 * v1 + m2 * v2;
    rows.push([
      u2,
      after,
      before,
      before - after,
      v1,
      v2,
      momentum,
      finalMomentum,
    ]);
  }
  const impact = rows.find(([v]) => v === -1);
  return {
    columns: [
      "Cart 2 before (m/s)",
      "Energy after (J)",
      "Energy before (J)",
      "Energy lost (J)",
      "Cart 1 after (m/s)",
      "Cart 2 after (m/s)",
      "Momentum before (kg·m/s)",
      "Momentum after (kg·m/s)",
    ],
    rows,
    reference: 2,
    start: -1,
    summary: `At −1 m/s the carts finish at ${impact[4].toFixed(1)} and ${impact[5].toFixed(1)} m/s. Their momentum is still ${impact[7]} kg·m/s.`,
  };
}
