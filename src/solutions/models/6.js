// Both angles are measured from the normal. A null transmission
// indicates total internal reflection, with no propagating second ray.
export default function trace(fromGlass) {
  const n1 = fromGlass ? 1.5 : 1;
  const n2 = fromGlass ? 1 : 1.5;
  const rows = [];
  for (let incidence = 0; incidence <= 85; incidence += 5) {
    const sine = (n1 / n2) * Math.sin((incidence * Math.PI) / 180);
    const transmitted = sine <= 1 ? (Math.asin(sine) * 180) / Math.PI : null;
    rows.push([incidence, transmitted, incidence, sine]);
  }
  const critical = fromGlass ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
  return {
    columns: [
      "Incidence (°)",
      "Transmission (°)",
      "Reflection (°)",
      "Required sine",
    ],
    rows,
    reference: 2,
    start: 30,
    summary: fromGlass
      ? `The critical angle is ${critical.toFixed(2)}°. Beyond it the transmission column is blank. The reflected angle still equals the incidence angle.`
      : "Every incident ray in this run has a real transmitted angle. It bends toward the normal as it enters glass.",
  };
}
