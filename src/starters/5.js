// Rotate a transverse velocity of (4, 0) through one 0.1 s step.
// B points along +z. Charge-to-mass ratio is +1 C/kg.
export default function velocityY(tesla) {
  const angle = -tesla * 0.1;
  return 4 * Math.sin(angle);
}
