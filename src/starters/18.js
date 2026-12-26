// Unconstrained position after ten control updates at 10 Hz.
export default function position(gain) {
  let x = 0;
  for (let k = 0; k < 10; k++) {
    const command = gain * (1 - x);
    x += command * 0.1;
  }
  return x;
}
