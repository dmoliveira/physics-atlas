// For an ideal series RLC circuit, half the peak power occurs at
// |XL − XC| = R. Solve the two quadratic equations for frequency.
export default function resonance(resistance) {
  const L = 0.01,
    C = 10e-6,
    supply = 5;
  const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
  const currentPeak = supply / resistance;
  const bandwidth = resistance / (2 * Math.PI * L);
  const centre = Math.hypot(f0, bandwidth / 2);
  const low = centre - bandwidth / 2;
  const high = centre + bandwidth / 2;
  const rows = [];
  for (let i = 25; i <= 300; i++) {
    const frequency = f0 * (i / 100);
    const omega = 2 * Math.PI * frequency;
    const xl = omega * L,
      xc = 1 / (omega * C);
    const current = supply / Math.hypot(resistance, xl - xc);
    const angle = (Math.atan2(xl - xc, resistance) * 180) / Math.PI;
    rows.push([
      frequency,
      current,
      currentPeak / Math.SQRT2,
      current ** 2 * resistance,
      angle,
      current * xl,
      current * xc,
    ]);
  }
  return {
    columns: [
      "Frequency (Hz)",
      "Current (A)",
      "Half-power current (A)",
      "Average power (W)",
      "Voltage lead (°)",
      "Coil voltage (V)",
      "Capacitor voltage (V)",
    ],
    rows,
    reference: 2,
    start: f0,
    summary: `Peak current ${currentPeak.toFixed(3)} A at ${f0.toFixed(2)} Hz. Half-power points are ${low.toFixed(2)} and ${high.toFixed(2)} Hz. The bandwidth is ${bandwidth.toFixed(2)} Hz.`,
  };
}
