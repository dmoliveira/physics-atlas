// Raise each launch at the same speed. Use the old velocity for the
// position update, then reduce vertical speed by g times the step.
export default function launch(hz) {
  const g = 9.81;
  const dt = 1 / hz;
  const rows = [];
  for (let degrees = 5; degrees <= 85; degrees += 5) {
    const angle = (degrees * Math.PI) / 180;
    const vx = 20 * Math.cos(angle);
    let vy = 20 * Math.sin(angle);
    let y = 0;
    let time = 0;
    while (y + vy * dt > 0) {
      y += vy * dt;
      vy -= g * dt;
      time += dt;
    }
    // Intersect the last straight segment with the ground.
    time -= y / vy;
    const simulated = vx * time;
    const exact = (400 * Math.sin(2 * angle)) / g;
    rows.push([degrees, simulated, exact, simulated - exact, time]);
  }
  const error = rows.find(([angle]) => angle === 45)[3];
  return {
    columns: [
      "Angle (°)",
      "Simulated range (m)",
      "Exact range (m)",
      "Excess (m)",
      "Flight time (s)",
    ],
    rows,
    reference: 2,
    start: 45,
    summary: `At 45° the numerical range is ${error.toFixed(4)} m too long.`,
  };
}
