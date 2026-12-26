// Mean square over the first 20 ms. Tones have unit amplitude.
export default function firstWindow(secondHz) {
  let sum = 0;
  for (let i = 0; i < 160; i++) {
    const phase = (2 * Math.PI * i) / 8000;
    const s = Math.sin(220 * phase) + Math.sin(secondHz * phase);
    sum += s * s;
  }
  return sum / 160;
}
