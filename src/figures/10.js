import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  ink,
  f,
  repeat,
  fig,
  line,
  circle,
  box,
  text,
  path,
  poly,
  arrow,
  curve,
  point,
  rule,
  base,
  bars,
} from "./ink.js";
export default {
  differences(x, h, r) {
    const w = h * 23,
      y = 228 - x * 20;
    return fig(
      "The two readings straddle the centre time. The line joining them spans twice the displayed half interval. Its slope estimates the velocity at the centre.",
      base(58, 228, 552, 25),
      line(300, 21, 300, 226, soft, 2, "5 7"),
      line(300 - w, 208, 300 + w, y, mint, 4),
      point(300 - w, 208),
      point(300 + w, y),
      text(300 - w, 174, "1 m", gold),
      text(300 + w, y - 23, x + " m", gold),
      text(300 - w, 253, "−" + h + " ms", soft),
      text(300 + w, 253, "+" + h + " ms", soft),
    );
  },
  euler(x, v, r) {
    const start = 34 + 48 * x,
      end = 34 + 48 * r;
    return fig(
      "Advance along the current velocity for 0.2 seconds. The ruler uses metres. The length of the arrow depends on speed and step duration, not the starting position.",
      rule(34, 159, 562, 11),
      repeat(12, (i) => text(34 + i * 48, 203, i, soft, 19)),
      line(start, 98, start, 159, blue, 2, "6 6"),
      line(end, 98, end, 159, mint, 2, "6 6"),
      point(start, 159, blue),
      point(end, 159, mint),
      arrow(start, 91, end, 91, gold, 5),
      text(300, 44, `Δx = ${f(0.2 * v)} m`, gold),
      text(300, 249, `${x} m  →  ${f(r)} m`, mint),
    );
  },
  symplectic(v, g, r) {
    const u = v - 0.5 * g;
    return fig(
      "First change velocity by the acceleration times 0.5 s. Then advance position using the updated velocity. The last row reports position in metres. The same ruler compares the numerical values only.",
      bars(
        [
          ["Old speed", v, blue, v + " m/s"],
          ["Velocity", u, mint, f(u) + " m/s"],
          ["Position", r, gold, f(r) + " m"],
        ],
        9,
      ),
    );
  },
  stability(k, y, r) {
    const at = (i) => [
      76 + 108 * i,
      142 - (87 * (1 - 0.3 * k) ** i) / Math.max(1, Math.abs(1 - 0.3 * k) ** 4),
    ];
    return fig(
      `Starting at ${y}, the Euler values follow multiplier ${f(1 - 0.3 * k)}. The smooth curve gives exact exponential decay on the same vertical scale. The axis rescales for growing values.`,
      line(48, 142, 553, 142),
      curve(
        (t) => [76 + 432 * t, 142 - (142 - at(0)[1]) * Math.exp(-1.2 * k * t)],
        blue,
        4,
      ),
      path(
        Array.from({ length: 5 }, (_, i) => at(i)),
        gold,
        3,
      ),
      repeat(5, (i) => point(...at(i), gold)),
      text(157, 27, "Exact", blue),
      text(405, 27, "Euler", gold),
      text(300, 255, "Four steps of 0.3 s", soft, 21),
    );
  },
  convergence(a, b, r) {
    return fig(
      "The shorter bar shows error after halving the step. A large reduction gives a higher estimate of order. This assumes both measurements fall in the same error regime.",
      bars([
        ["Coarse step", a, blue],
        ["Half step", b / 10, mint],
        ["Quarter step", b / 10 / 2 ** r, gold, f(b / 10 / 2 ** r, 4)],
      ]),
      text(300, 260, "Last row is a prediction", soft, 20),
    );
  },
  "monte-carlo"(n, _, r) {
    return fig(
      "Each dot is one trial in a tally, arranged in ten rows for counting. Mint dots are hits, grey dots are misses. Their grid positions are not sampling coordinates.",
      box(46, 35, 208, 208, ink, blue, 1),
      repeat(100, (i) => {
        const q = (i * 37 + 17) % 100;
        return circle(
          56 + 20 * (i % 10),
          45 + 20 * Math.floor(i / 10),
          6,
          q < n ? mint : edge,
        );
      }),
      text(419, 71, n + " hits", mint, 27),
      text(419, 134, 100 - n + " misses", soft),
      text(419, 199, f(r) + " m²", gold, 26),
    );
  },
  verlet(a, b, r) {
    const x = 111,
      y = 222 - a * 19,
      z = 222 - b * 19;
    return fig(
      "Velocity gain equals the area of the trapezoid. The horizontal dashed line shows the average of the two endpoint accelerations.",
      base(111, 222, 542, 24),
      poly(
        [
          [111, 222],
          [111, y],
          [501, z],
          [501, 222],
        ],
        "#15443f",
        mint,
        3,
      ),
      line(111, (y + z) / 2, 501, (y + z) / 2, gold, 3, "7 8"),
      point(111, y),
      point(501, z),
      text(94, y, a, white, 22, "end"),
      text(520, z, b, white, 22, "start"),
      text(300, 29, "Acceleration (m/s²)", soft, 22),
      text(300, 249, "0.2 s interval", soft),
    );
  },
  diffusion(n, s, r) {
    const half = (210 * r) / 270;
    return fig(
      "The bell curve is a continuum approximation to many independent walks. The two marked distances are one RMS displacement either side of the origin. Individual endpoints are discrete.",
      line(36, 203, 564, 203),
      curve(
        (t) => {
          const x = 500 * t - 250;
          return [300 + x, 203 - 148 * Math.exp((-x * x) / (2 * half * half))];
        },
        mint,
        4,
        300,
      ),
      line(300, 55, 300, 203, soft, 2, "6 5"),
      ...[-1, 1].map(
        (k) =>
          line(300 + k * half, 114, 300 + k * half, 203, gold, 2.4, "5 5") +
          point(300 + k * half, 114),
      ),
      text(300, 28, n + " steps  ·  " + s + " mm", soft, 20),
      text(300, 241, "± " + f(r) + " mm", gold),
    );
  },
};
