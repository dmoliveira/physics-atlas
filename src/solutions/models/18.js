// Three controllers share the same target and the same 10 Hz clock.
// The third uses the previous reading, with a one-sample delay.
export default function tracker(gain) {
  let free = 0,
    limited = 0,
    delayed = 0,
    previous = 0;
  const dt = 0.1,
    target = 1;
  const command = (x) => Math.max(-1, Math.min(1, gain * (target - x)));
  const rows = [];
  for (let k = 0; k <= 50; k++) {
    rows.push([
      k * dt,
      limited,
      delayed,
      free,
      target - limited,
      target - delayed,
      target - free,
    ]);
    free += dt * gain * (target - free);
    limited += dt * command(limited);
    const next = delayed + dt * command(previous);
    previous = delayed;
    delayed = next;
  }
  const settling = (column) => {
    const lastMiss = rows.findLastIndex(
      (row) => Math.abs(row[column] - target) > 0.02,
    );
    return lastMiss === rows.length - 1
      ? "over 5 s"
      : rows[lastMiss + 1][0].toFixed(1) + " s";
  };
  const overshoot = Math.max(0, ...rows.map((r) => r[2] - target));
  return {
    columns: [
      "Time (s)",
      "Limited (m)",
      "Limited with delay (m)",
      "Unrestricted (m)",
      "Limited error (m)",
      "Delayed error (m)",
      "Unrestricted error (m)",
    ],
    rows,
    reference: 2,
    start: 1,
    summary: `Within 2 cm for the rest of the run, the unrestricted controller settles in ${settling(3)}. The limited controller takes ${settling(1)}. With delay it takes ${settling(2)} and overshoots by up to ${(100 * overshoot).toFixed(1)} cm.`,
  };
}
