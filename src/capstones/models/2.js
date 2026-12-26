// Photodiode with 0.4 A/W responsivity. The ideal amplifier reports
// magnitude only. uW × A/W gives uA and uA × kΩ gives mV.
export default function receiver(rate, gain, bits) {
  const inputHz = 27,
    rail = 3.3,
    bins = 2 ** bits;
  const peak = (140 * 0.4 * gain) / 1000;
  const step = rail / bins;
  function at(t) {
    const light = 80 + 60 * Math.sin(2 * Math.PI * inputHz * t);
    const volts = (light * 0.4 * gain) / 1000;
    const code = Math.min(bins - 1, Math.max(0, Math.floor(volts / step)));
    const estimate = (code + 0.5) * step;
    return [t, light, volts, code, estimate, estimate - volts];
  }
  // The plot shows a quarter second including both endpoints.
  const rows = Array.from({ length: rate / 4 + 1 }, (_, i) => at(i / rate));
  const analogue = Array.from({ length: 601 }, (_, i) => at(i / 2400));
  const sampling = rate / inputHz,
    load = (peak / rail) * 100,
    budget = rate * bits;
  const alias = Math.abs(inputHz - Math.round(inputHz / rate) * rate);
  return {
    headers: [
      "Time (s)",
      "Light (uW)",
      "Signal (V)",
      "ADC code",
      "Estimate (V)",
      "Error (V)",
    ],
    rows,
    analogue,
    metrics: [sampling, load, step * 1000, budget],
    pass: [
      sampling >= 3,
      load >= 80 && load <= 100,
      step * 1000 <= 13,
      budget <= 720,
    ],
    alias,
    peak,
    duration: 0.25,
  };
}
