// Trace from glass (n = 1.5) into vacuum. Angles in degrees.
export default function transmit(incidence) {
  const sine = 1.5 * Math.sin((incidence * Math.PI) / 180);
  if (sine > 1) return "Total internal reflection";
  return (Math.asin(sine) * 180) / Math.PI;
}
