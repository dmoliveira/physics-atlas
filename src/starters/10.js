// Forward Euler energy after 10 seconds. Exact energy stays at 0.5.
export default function energy(stepsPerSecond) {
  const h = 1 / stepsPerSecond;
  let x = 1,
    v = 0;
  for (let i = 0; i < 10 * stepsPerSecond; i++) {
    const nextV = v - h * x;
    x += h * v;
    v = nextV;
  }
  return (x * x + v * v) / 2;
}
