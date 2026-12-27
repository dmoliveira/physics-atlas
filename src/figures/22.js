import {
  mint,
  gold,
  blue,
  pink,
  white,
  soft,
  edge,
  dim,
  rad,
  tau,
  f,
  fig,
  line,
  box,
  text,
  curve,
  point,
  vector,
  arrow,
  arc,
  ring,
} from "./ink.js";

function traces(caption, title, top, bottom, shift, footer) {
  // Phase comparisons use one period on the horizontal axis.
  const wave = (y, angle, colour) =>
    line(53, y, 548, y, edge, 2) +
    curve((t) => [53 + 495 * t, y - 33 * Math.cos(tau * t - angle)], colour, 4);
  return fig(
    caption,
    text(300, 25, title, white, 21),
    wave(84, 0, blue),
    wave(176, shift, gold),
    text(57, 54, top, blue, 18, "start"),
    text(57, 143, bottom, gold, 18, "start"),
    text(300, 247, footer, mint, 22),
  );
}
function triangle(r, x, scale, description, result) {
  const dx = r * scale,
    dy = x * scale;
  return fig(
    description,
    line(60, 225, 276, 225, edge, 2),
    line(60, 225, 60, 40, edge, 2),
    line(60, 225, 60 + dx, 225, blue, 5),
    line(60 + dx, 225, 60 + dx, 225 - dy, gold, 5),
    arrow(60, 225, 60 + dx, 225 - dy, mint),
    arc(60, 225, 27, 0, Math.atan2(x, r) / rad, white, 2),
    text(420, 54, `Resistance  ${r} Ω`, blue, 21),
    text(420, 105, `Reactance  ${x} Ω`, gold, 21),
    text(420, 158, `Phase  ${f(Math.atan2(x, r) / rad, 1)}°`, soft, 21),
    text(420, 222, result, mint, 22),
  );
}
export default {
  phasor(v, phase, r) {
    const length = 10 * v;
    const x = 164 + length * Math.cos(phase * rad);
    const y = 145 - length * Math.sin(phase * rad);
    return fig(
      `The ${v} V peak phasor at ${phase}° projects to ${f(r)} V on the horizontal axis.`,
      ring(164, 145, length, edge, 2),
      line(45, 145, 284, 145, edge, 2),
      line(164, 41, 164, 249, edge, 2),
      line(x, y, x, 145, soft, 2, "5 5"),
      line(164, 145, x, 145, gold, 6),
      vector(164, 145, length, phase, mint),
      arc(164, 145, 19, 0, phase, blue, 3),
      text(424, 65, `Peak  ${v} V`, mint),
      text(424, 128, `Phase  ${phase}°`, blue),
      text(424, 200, `Voltage  ${f(r)} V`, gold),
    );
  },
  "phase-lag"(freq, delay, angle) {
    return traces(
      `One cycle at ${freq} Hz spans ${f(1e6 / freq)} microseconds. The received signal is delayed by ${delay} microseconds, giving a lag of ${f(angle)} degrees.`,
      `${freq} Hz · one cycle`,
      "Reference",
      "Received",
      angle * rad,
      `${delay} µs delay  →  ${f(angle)}° lag`,
    );
  },
  "inductive-reactance"(freq, inductance, r) {
    return traces(
      `For an ideal ${inductance} mH coil at ${freq} Hz the voltage leads current by one quarter of a cycle. Its reactance is ${f(r)} ohms.`,
      `Coil  ${inductance} mH at ${freq} Hz`,
      "Voltage",
      "Current",
      Math.PI / 2,
      `XL = ${f(r)} Ω`,
    );
  },
  "capacitive-reactance"(freq, capacitance, r) {
    return traces(
      `For an ideal ${capacitance} microfarad capacitor at ${freq} Hz, current leads voltage by one quarter of a cycle. The reactance magnitude is ${f(r)} ohms.`,
      `Capacitor  ${capacitance} µF at ${freq} Hz`,
      "Current",
      "Voltage",
      Math.PI / 2,
      `XC = ${f(r)} Ω`,
    );
  },
  impedance(r, x, z) {
    return triangle(
      r,
      x,
      2,
      `The real and imaginary components of impedance form a right angle. The diagonal has magnitude ${f(z)} ohms.`,
      `|Z| = ${f(z)} Ω`,
    );
  },
  "series-resonance"(l, c, r) {
    // Reactances cross at the frequency calculated by the lesson. Each
    // axis spans the same physical reactance on both curves.
    const h = Math.sqrt((l * 1000) / c);
    const X = (ratio) => 58 + (ratio - 0.5) * 320;
    const Y = (value) => 219 - 78 * value;
    return fig(
      `At ${f(r)} Hz the inductive and capacitive reactances both have magnitude ${f(h)} ohms. The frequency axis spans half to twice resonance.`,
      text(300, 24, `${l} mH · ${c} µF`, white, 21),
      line(58, 45, 58, 219, edge, 2),
      line(58, 219, 538, 219, edge, 2),
      line(X(1), 45, X(1), 219, soft, 2, "4 6"),
      curve((t) => [X(0.5 + 1.5 * t), Y(0.5 + 1.5 * t)], blue, 4),
      curve((t) => [X(0.5 + 1.5 * t), Y(1 / (0.5 + 1.5 * t))], gold, 4),
      point(X(1), Y(1), mint, 8),
      text(393, 80, "XL", blue, 20),
      text(108, 81, "XC", gold, 20),
      text(364, 159, `Both  ${f(h)} Ω`, mint, 18),
      text(58, 248, "½ f₀", soft, 19),
      text(X(1), 248, `f₀ = ${f(r, 1)} Hz`, mint, 21),
      text(538, 248, "2 f₀", soft, 19),
    );
  },
  "power-factor"(r, x, pf) {
    return triangle(
      r,
      x,
      20,
      `The power factor is the ratio of the horizontal component to the full impedance magnitude. Here it is ${f(pf, 3)}.`,
      `Power factor  ${f(pf, 3)}`,
    );
  },
  "ac-power"(i, v, r) {
    const phase = Math.acos(0.8);
    const power = (t) => 2 * Math.cos(tau * t) * Math.cos(tau * t - phase);
    const Y = (n) => 178 - n * 63;
    return fig(
      `With ${v} V and ${i} A RMS, the instantaneous power fluctuates around ${r} W. Negative portions represent energy returned to the source.`,
      text(300, 25, `${v} V RMS · ${i} A RMS`, white, 22),
      box(49, 48, 502, 157, dim, "none", 4),
      line(49, Y(0), 551, Y(0), edge, 2),
      line(49, Y(0.8), 551, Y(0.8), gold, 3, "7 6"),
      curve((t) => [49 + 502 * t, Y(power(t))], mint),
      text(300, 86, "Instantaneous power", mint, 18),
      text(300, 245, `Mean  ${r} W`, gold),
      text(53, 218, "0", soft, 17),
      text(545, 218, "1 cycle", soft, 17),
    );
  },
};
