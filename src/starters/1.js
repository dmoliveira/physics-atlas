// Range on level ground in metres. Use a launch speed of 20 m/s.
export default function range(degrees) {
  const angle = (degrees * Math.PI) / 180;
  return (20 ** 2 * Math.sin(2 * angle)) / 9.81;
}
