// A horizontal water duct. The loss coefficient multiplies the dynamic
// pressure at the outlet. This simple law represents a local head loss.
export default function duct(loss) {
  const inlet = 20e-4,
    outlet = 10e-4,
    density = 1000;
  const rows = [];
  for (let speed = 0; speed <= 5; speed += 0.25) {
    const flow = inlet * speed;
    const exit = flow / outlet;
    const ideal = (density * (exit ** 2 - speed ** 2)) / 2;
    const observed = ideal + (loss * density * exit ** 2) / 2;
    const inferred =
      inlet * Math.sqrt((2 * observed) / density / ((inlet / outlet) ** 2 - 1));
    rows.push([
      speed ** 2,
      observed,
      ideal,
      exit,
      1000 * flow,
      1000 * inferred,
    ]);
  }
  const run = rows.find(([squared]) => squared === 4);
  return {
    columns: [
      "Inlet speed² (m²/s²)",
      "Modelled drop (Pa)",
      "Ideal drop (Pa)",
      "Outlet speed (m/s)",
      "Flow (L/s)",
      "Ideal estimate (L/s)",
    ],
    rows,
    reference: 2,
    start: 4,
    summary: `At 2 m/s the flow is ${run[4]} L/s. The pressure drop of ${run[1]} Pa would imply ${run[5].toFixed(2)} L/s if interpreted with the lossless equation.`,
  };
}
