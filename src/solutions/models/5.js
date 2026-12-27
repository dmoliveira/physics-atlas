// A field along +z rotates the velocity in the transverse plane.
// Integrate the position with the exact mean velocity over each turn step.
export default function helix(chargeToMass) {
  const field = 2;
  const omega = -chargeToMass * field;
  const dt = (2 * Math.PI) / (100 * Math.abs(omega));
  const rotation = omega * dt;
  const c = Math.cos(rotation),
    s = Math.sin(rotation);
  let x = 0,
    y = 0,
    vx = 4,
    vy = 0;
  const rows = [];
  for (let i = 0; i <= 200; i++) {
    const time = i * dt;
    rows.push([
      time,
      x,
      y,
      0.5 * time,
      vx,
      vy,
      Math.hypot(vx, vy),
      Math.hypot(x, y - 4 / omega),
    ]);
    const nextX = c * vx - s * vy;
    const nextY = s * vx + c * vy;
    x += (nextY - vy) / omega;
    y += (vx - nextX) / omega;
    vx = nextX;
    vy = nextY;
  }
  const last = rows.at(-1);
  const turn = chargeToMass > 0 ? "clockwise" : "anticlockwise";
  return {
    columns: [
      "Time (s)",
      "x (m)",
      "y (m)",
      "z (m)",
      "vx (m/s)",
      "vy (m/s)",
      "Transverse speed (m/s)",
      "Radius (m)",
    ],
    rows,
    reference: 2,
    start: Math.PI / 4,
    summary: `Viewed from +z the particle turns ${turn}. Each turn takes ${(100 * dt).toFixed(3)} s. After two turns the particle has moved ${last[3].toFixed(3)} m along the field and its transverse speed is ${last[6].toFixed(2)} m/s.`,
  };
}
