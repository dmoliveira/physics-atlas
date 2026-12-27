// Centre temperature above ambient for the lowest mode in a 40 mm rod.
export default function centreRise(seconds) {
  const alpha = 4; // mm²/s
  const decayRate = alpha * (Math.PI / 40) ** 2;
  return 40 * Math.exp(-decayRate * seconds);
}
