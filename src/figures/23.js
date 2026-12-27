import {
  mint,
  gold,
  blue,
  pink,
  white,
  soft,
  edge,
  dim,
  ink,
  f,
  fig,
  line,
  box,
  text,
  arrow,
  curve,
  point,
  path,
  repeat,
  measure,
} from "./ink.js";

function gradient(caption, label, rate, result) {
  const rise = 8 * rate;
  return fig(
    caption,
    text(300, 24, label, white, 21),
    line(54, 145, 543, 145, dim, 2),
    line(54, 163, 54, 52, edge, 2),
    line(54, 163, 543, 163, edge, 2),
    line(54, 144, 543, 144 - rise, gold, 5),
    point(54, 144, blue),
    point(543, 144 - rise, gold),
    arrow(464, 199, 136, 199, mint, 5),
    text(300, 243, result, mint, 20),
  );
}
export default {
  "heat-flux"(k, gradientK, r) {
    return gradient(
      `Temperature increases by ${gradientK} K per metre along x. The arrow points toward the colder end, with signed heat flux ${r} W per square metre.`,
      `Conductivity  ${k} W/(m·K) · Slope  +${gradientK} K/m`,
      gradientK,
      `Heat flux  ${r} W/m²`,
    );
  },
  layers(a, b, r) {
    const y = 66 + (a / (a + b)) * 124;
    return fig(
      `Both layers carry ${f(r)} watts. The first drops ${f(a * r)} K and the second ${f(b * r)} K, giving the full 30 K difference.`,
      text(300, 25, `Steady rate  ${f(r)} W`, mint, 22),
      box(54, 52, 244, 156, "#142c42", blue, 2),
      box(298, 52, 244, 156, "#1d2939", gold, 2),
      line(54, 66, 298, y, pink, 5),
      line(298, y, 542, 190, mint, 5),
      point(298, y),
      text(174, 235, `${a} K/W · ${f(r * a)} K`, blue, 20),
      text(420, 235, `${b} K/W · ${f(r * b)} K`, gold, 20),
    );
  },
  diffusivity(k, c, r) {
    const spread = 52 * Math.sqrt(r);
    return fig(
      `With the given conductivity and volume heat capacity, the diffusivity is ${f(r)} square millimetres per second. The pulse broadens with the square root of time.`,
      text(300, 27, `${k} W/(m·K)  ÷  ${c} MJ/(m³·K)`, white, 20),
      line(53, 207, 547, 207, edge, 2),
      line(300, 60, 300, 209, soft, 2, "5 6"),
      curve(
        (t) => [
          53 + 494 * t,
          207 -
            141 * Math.exp(-((494 * t - 247) ** 2) / (2 * (spread / 2) ** 2)),
        ],
        blue,
        3,
      ),
      curve(
        (t) => [
          53 + 494 * t,
          207 - 70.5 * Math.exp(-((494 * t - 247) ** 2) / (2 * spread ** 2)),
        ],
        mint,
        4,
      ),
      text(110, 84, "Early", blue, 20),
      text(476, 120, "Later", mint, 20),
      text(300, 246, `α = ${f(r, 3)} mm²/s`, mint, 22),
    );
  },
  "thermal-time"(l, a, r) {
    const width = 42 * l;
    return fig(
      `A feature ${l} mm wide has the diffusion scale ${f(r)} seconds at ${a} square millimetres per second. Doubling its length would quadruple that time.`,
      text(300, 30, `Diffusivity  ${a} mm²/s`, blue),
      box(300 - width / 2, 98, width, 67, dim, edge, 4),
      repeat(12, (i) =>
        box(
          300 - width / 2 + (width * i) / 12,
          99,
          width / 12,
          65,
          `hsl(${15 + 17 * i} 62% 52%)`,
          "none",
          0,
        ),
      ),
      measure(300 - width / 2, 79, 300 + width / 2, gold),
      text(300, 66, `${l} mm`, gold, 20),
      text(300, 229, `Time scale  ${f(r)} s`, mint),
    );
  },
  "rod-mode"(l, a, r) {
    const profile = (n, colour) =>
      curve((t) => [50 + 500 * t, 209 - n * Math.sin(Math.PI * t)], colour);
    return fig(
      `A ${l} cm rod with diffusivity ${a} square millimetres per second loses the same fraction of its excess temperature at each position. At one time constant the fraction remaining is about 0.368.`,
      text(300, 28, `Length  ${l} cm · α = ${a} mm²/s`, white, 22),
      line(50, 209, 550, 209, edge, 2),
      profile(145, blue),
      profile(145 / Math.E, mint),
      point(50, 209, gold),
      point(550, 209, gold),
      text(53, 77, "Start", blue, 19, "start"),
      text(490, 135, "After τ", mint, 19),
      text(300, 246, `τ = ${f(r)} s`, mint),
    );
  },
  fick(d, slope, r) {
    return gradient(
      `Concentration increases by ${slope} moles per fourth power of metre along x. The net particle flux goes left, toward lower concentration.`,
      `D = ${d} mm²/s · Slope  +${slope} mol/m⁴`,
      slope,
      `Particle flux  ${r} µmol/(m²·s)`,
    );
  },
  "diffusion-width"(d, t, s) {
    const span = 14 * s;
    const Y = (x) => 208 - 141 * Math.exp(-(x * x) / (2 * span * span));
    return fig(
      `At ${t} seconds with diffusivity ${d} square millimetres per second the standard deviation is ${f(s)} mm. The marked interval spans two standard deviations around the release point.`,
      text(300, 30, `D = ${d} mm²/s · t = ${t} s`, white, 21),
      line(45, 208, 555, 208, edge, 2),
      curve((v) => [45 + 510 * v, Y(510 * v - 255)], mint),
      ...[-1, 1].map((sign) =>
        line(
          300 + sign * span,
          Y(span),
          300 + sign * span,
          211,
          gold,
          2,
          "6 5",
        ),
      ),
      measure(300 - span, 188, 300 + span, gold),
      text(300, 246, `σ = ${f(s)} mm`, gold, 22),
    );
  },
  "diffusion-step"(h, a, r) {
    const X = 28 * h;
    return fig(
      `The grid spacing is ${h} mm. At the step limit, half of each neighbour contributes to the update. Increasing diffusivity above ${a} square millimetres per second would require a shorter step.`,
      text(300, 25, `α = ${a} mm²/s · r = ½`, white, 21),
      line(300 - X, 126, 300 + X, 126, edge, 4),
      point(300 - X, 126, blue, 13),
      point(300, 126, soft, 9),
      point(300 + X, 126, gold, 13),
      text(300 - X, 85, "½", blue),
      text(300, 85, "0", soft),
      text(300 + X, 85, "½", gold),
      measure(300, 165, 300 + X, mint),
      text(300 + X / 2, 188, `${h} mm`, mint, 18),
      text(300, 242, `Maximum step  ${f(r, 3)} s`, mint, 22),
    );
  },
};
