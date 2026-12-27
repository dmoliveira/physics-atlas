// An ideal circular pupil. Hold exposure time, transmission, focal
// length and illumination fixed as the aperture changes.
export default function aperture(wavelengthNm) {
  const pitch = 4;
  const rows = [];
  for (const fNumber of [2, 2.8, 4, 5.6, 8, 11, 16, 22]) {
    const diameter = 2.44 * (wavelengthNm / 1000) * fNumber;
    const light = (2 / fNumber) ** 2;
    rows.push([
      fNumber,
      diameter / pitch,
      2,
      light * 100,
      diameter,
      50 / fNumber,
    ]);
  }
  const best = rows.filter((r) => r[1] <= 2).at(-1);
  return {
    columns: [
      "f-number",
      "Airy diameter (pixels)",
      "Two-pixel limit",
      "Light relative to f/2 (%)",
      "Airy diameter (µm)",
      "Pupil (mm)",
    ],
    rows,
    reference: 2,
    start: 4,
    summary: `The largest listed f-number that fits within two pixels is f/${best[0]}. At this setting the lens admits ${best[3].toFixed(1)}% of the f/2 light.`,
  };
}
