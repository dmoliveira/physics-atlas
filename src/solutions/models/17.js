// Small deflection of a slender cantilever. Convert both cross-section
// dimensions to metres before cubing the depth. The load is at the tip.
export default function beam(heightMm) {
  const length = 0.4,
    modulus = 70e9;
  const height = heightMm * 1e-3;
  const width = (200 / heightMm) * 1e-3;
  const inertia = (width * height ** 3) / 12;
  const rotated = (height * width ** 3) / 12;
  const deflection = (force, moment) =>
    (1000 * force * length ** 3) / (3 * modulus * moment);
  const rows = [];
  for (let load = 0; load <= 5; load += 0.25) {
    rows.push([load, deflection(load, inertia), deflection(load, rotated)]);
  }
  const sample = rows.find(([load]) => load === 2);
  return {
    columns: ["End load (N)", "Original tip (mm)", "Rotated tip (mm)"],
    rows,
    reference: 2,
    start: 2,
    summary: `A ${heightMm} mm depth gives ${sample[1].toFixed(4)} mm deflection at 2 N. Rotating the section gives ${sample[2].toFixed(4)} mm. The stiffness ratio after rotation is ${(rotated / inertia).toFixed(3)}.`,
  };
}
