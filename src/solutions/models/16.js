// A 0.4 A/W photodiode and 50 kΩ transimpedance give 0.02 V/µW.
// Use the centre of each ADC bin as the estimated voltage.
export default function meter(offset) {
  const voltsPerMicrowatt = 0.4 * 50000 * 1e-6;
  const step = 3.3 / 4096;
  const rows = [];
  for (let power = 0; power <= 200; power++) {
    const input = voltsPerMicrowatt * power + offset;
    const code = Math.min(4095, Math.floor(input / step));
    const estimatedVoltage = (code + 0.5) * step;
    const raw = estimatedVoltage / voltsPerMicrowatt;
    const corrected = (estimatedVoltage - offset) / voltsPerMicrowatt;
    rows.push([power, raw, corrected, code, input, corrected - power]);
  }
  const clipped = rows.find((row) => row[4] >= 3.3);
  return {
    columns: [
      "Incident (µW)",
      "Uncorrected (µW)",
      "Corrected (µW)",
      "ADC code",
      "Input (V)",
      "Corrected error (µW)",
    ],
    rows,
    reference: 2,
    start: 100,
    summary: `One ideal code spans ${(step / voltsPerMicrowatt).toFixed(4)} µW. On this grid the first input at or above full scale is ${clipped[0]} µW. The converter cannot distinguish higher powers.`,
  };
}
