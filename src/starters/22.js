// Current in amperes for a 5 V RMS source and 20 Ω series resistance.
export default function currentAt(ratio) {
  const frequency = ratio / (2 * Math.PI * Math.sqrt(0.01 * 1e-5));
  const omega = 2 * Math.PI * frequency;
  const reactance = omega * 0.01 - 1 / (omega * 1e-5);
  return 5 / Math.hypot(20, reactance);
}
