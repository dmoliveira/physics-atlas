// Two carts latch together. Positive velocity points right.
export default function sharedSpeed(secondVelocity) {
  const masses = [2, 3]; // kg
  const momentum = masses[0] * 4 + masses[1] * secondVelocity;
  return momentum / (masses[0] + masses[1]);
}
