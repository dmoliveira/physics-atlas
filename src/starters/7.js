// One-second updates. Track temperature above ambient in kelvin.
export default function rise(seconds) {
  let delta = 0;
  for (let i = 0; i < seconds; i++) {
    const netPower = 12 - 0.6 * delta;
    delta += netPower / 80;
  }
  return delta;
}
