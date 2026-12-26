// Peak displacement in cm. F = 1 N, m = 1 kg and k = 100 N/m.
export default function amplitude(dampingRatio) {
  const omega = 10; // drive at the natural angular frequency
  const damping = 2 * dampingRatio * Math.sqrt(100 * 1);
  return 100 / (damping * omega);
}
