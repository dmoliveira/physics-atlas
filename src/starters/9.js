// Circular orbit period in minutes. Use distance from Earth's centre.
export default function period(radiusKm) {
  const gm = 398600; // km³/s²
  const speed = Math.sqrt(gm / radiusKm);
  return (2 * Math.PI * radiusKm) / speed / 60;
}
