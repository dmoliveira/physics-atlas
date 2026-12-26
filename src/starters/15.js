// Magnitude of one positive DFT bin (no DC or Nyquist).
export default function magnitude(bin) {
  let re = 0,
    im = 0;
  for (let i = 0; i < 1024; i++) {
    const theta = (2 * Math.PI * i) / 1024;
    const s = Math.cos(64 * theta) + 0.2 * Math.cos(101 * theta);
    re += s * Math.cos(bin * theta);
    im -= s * Math.sin(bin * theta);
  }
  return (2 * Math.hypot(re, im)) / 1024;
}
