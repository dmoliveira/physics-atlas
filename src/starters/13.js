// Two-point calibration. Return distance (cm) from the sensor count.
export default function centimetres(count) {
  const scale = (628 - 228) / (30 - 10);
  const offset = 228 - scale * 10;
  return (count - offset) / scale;
}
