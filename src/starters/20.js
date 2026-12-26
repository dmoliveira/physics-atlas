// Planet radius from a full transit across a uniform stellar disk.
export default function radiusKm(dipPercent) {
  const starRadius = 700000;
  const depth = dipPercent / 100;
  return starRadius * Math.sqrt(depth);
}
