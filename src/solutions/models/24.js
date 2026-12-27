// A lossless, 50 Ω line with a matched source. The source absorbs the
// return, so there is no second reflection. Use nanoseconds for the trace.
export default function reflectometry(load) {
  const impedance = 50,
    length = 30,
    speed = 2e8;
  const delay = ((2 * length) / speed) * 1e9;
  const reflection = (load - impedance) / (load + impedance);
  const duration = 20;
  const rows = [];
  for (let t = 0; t <= 400; t += 5) {
    const incident = t < duration ? 1 : 0;
    const echo = t >= delay && t < delay + duration ? reflection : 0;
    rows.push([t, incident + echo, incident, echo]);
  }
  // Look for a return after the transmitter has switched off.
  const returnSample = rows.find(
    ([t, value]) => t >= duration && Math.abs(value) > 0.01,
  );
  let summary =
    "No echo appears. A matched load absorbs the pulse, leaving the length unresolved.";
  if (returnSample) {
    const [time, amplitude] = returnSample;
    const position = (time * 1e-9 * speed) / 2;
    const estimate = (impedance * (1 + amplitude)) / (1 - amplitude);
    summary = `The first echo is ${amplitude.toFixed(3)} V at ${time} ns. It indicates a load of ${estimate.toFixed(1)} Ω at ${position.toFixed(1)} m.`;
  }
  return {
    columns: ["Time (ns)", "Source trace (V)", "Incident (V)", "Echo (V)"],
    rows,
    reference: 2,
    start: delay,
    summary,
  };
}
