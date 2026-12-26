// Ideal water flow from 20 cm² to 10 cm². Calculate pressure drop.
export default function drop(inletSpeed) {
  const outletSpeed = (inletSpeed * 20) / 10;
  return 0.5 * 1000 * (outletSpeed ** 2 - inletSpeed ** 2);
}
