import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  ink,
  f,
  repeat,
  fig,
  line,
  circle,
  ellipse,
  box,
  text,
  path,
  arrow,
  curve,
  point,
  measure,
  base,
} from "./ink.js";
export default {
  current(q, t, r) {
    return fig(
      `Each + marker represents one coulomb of net charge crossing the gold gate during the full ${t} s interval. Current is the transfer rate.`,
      box(35, 92, 530, 96, dim, edge, 19),
      line(472, 65, 472, 211, gold, 4),
      text(472, 39, "Gate", gold),
      repeat(
        q,
        (i) =>
          circle(55 + (400 * (i + 0.5)) / q, 140, 17, ink, mint, 2) +
          text(55 + (400 * (i + 0.5)) / q, 138, "+", mint, 24),
      ),
      arrow(488, 140, 549, 140, mint),
      text(300, 233, `${q} C in ${t} s`, white, 26),
    );
  },
  voltage(q, v, r) {
    const y = 220 - v * 20;
    return fig(
      "Rows represent volts gained and columns represent coulombs. Each filled square contributes one joule to the energy change.",
      repeat(q, (i) =>
        repeat(v, (j) =>
          box(89 + 23 * i, 204 - j * 20, 20, 17, mint, "none", 3),
        ),
      ),
      arrow(60, 220, 60, y, gold),
      measure(89, 239, 89 + 23 * q, blue),
      text(441, 83, v + " volts", gold),
      text(441, 138, q + " coulombs", blue),
      text(441, 193, r + " joules", mint),
    );
  },
  ohm(v, r, i) {
    return fig(
      "An ideal supply drives a single resistor. The arrow indicates conventional current leaving the positive terminal.",
      path(
        [
          [124, 122],
          [124, 61],
          [463, 61],
          [463, 220],
          [124, 220],
          [124, 159],
        ],
        soft,
        4,
      ),
      line(87, 122, 161, 122, gold, 5),
      line(103, 159, 145, 159, gold, 5),
      text(74, 103, "+", gold),
      text(66, 146, v + " V", gold),
      box(441, 95, 44, 91, dim, mint),
      text(502, 140, r + " kΩ", mint, 22, "start"),
      arrow(192, 61, 389, 61, blue, 4),
      text(302, 32, f(i, 3) + " mA", blue),
      text(302, 141, f(v * i) + " mW", white, 26),
    );
  },
  network(a, b, r) {
    return fig(
      "Both branches see the full applied potential. At an illustrative 1 V, each branch current is the reciprocal of its resistance in ohms.",
      line(33, 140, 127, 140, soft),
      line(473, 140, 567, 140, soft),
      point(127, 140, blue),
      point(473, 140, blue),
      ...[a, b].map((n, i) => {
        const y = 69 + 142 * i,
          c = i ? gold : mint;
        return (
          path(
            [
              [127, 140],
              [127, y],
              [473, y],
              [473, 140],
            ],
            soft,
            3,
          ) +
          box(244, y - 22, 112, 44, dim, c) +
          text(300, y, n + " Ω", c) +
          arrow(141, y, 141 + 168 / n, y, c, 4) +
          text(300, i ? 252 : 28, f(1 / n, 3) + " A", c)
        );
      }),
      text(300, 140, "1 V", blue),
    );
  },
  capacitor(c, v, r) {
    const h = 57 + 17 * c,
      y = 140 - h / 2;
    return fig(
      "Plate length represents capacitance schematically. The plates carry equal and opposite charge. Arrows show the electric field from positive to negative.",
      box(147, y, 14, h, gold),
      box(439, y, 14, h, blue),
      line(54, 140, 147, 140, soft),
      line(453, 140, 546, 140, soft),
      text(73, 107, "+" + r + " µC", gold, 21),
      text(529, 107, "−" + r + " µC", blue, 21),
      repeat(v, (i) =>
        arrow(
          180,
          y + ((i + 0.5) * h) / v,
          420,
          y + ((i + 0.5) * h) / v,
          mint,
          2.8,
        ),
      ),
      text(300, 22, c + " µF", mint, 21),
      text(300, 256, v + " V", white),
    );
  },
  rc(R, C, r) {
    const x = 63 + (480 * r) / 100;
    return fig(
      `A charging capacitor reaches about 63% of its final voltage after ${r} ms. Watch that crossing move along a fixed 100 ms window.`,
      base(63, 224, 566, 23),
      line(63, 41, 549, 41, soft, 2, "6 7"),
      curve(
        (t) => [63 + 480 * t, 41 + 183 * Math.exp((-100 * t) / r)],
        mint,
        4,
        230,
      ),
      line(x, 224, x, 41 + 183 / Math.E, gold, 2, "6 5"),
      line(63, 41 + 183 / Math.E, x, 41 + 183 / Math.E, edge, 2),
      point(x, 41 + 183 / Math.E),
      text(39, 108, "63%", gold, 20),
      text(302, 253, "Time  ·  0 to 100 ms", soft),
    );
  },
  divider(a, b, r) {
    const y = 228 - (180 * b) / (a + b);
    return fig(
      `The divider taps a ${f((100 * b) / (a + b))}% share of the supply. The voltage ruler assumes no load at the midpoint.`,
      line(151, 26, 151, 236, soft),
      line(108, 26, 194, 26, gold, 4),
      text(72, 26, "5 V", gold),
      repeat(3, (i) =>
        line(117 + 10 * i, 236 + 8 * i, 185 - 10 * i, 236 + 8 * i, soft, 3),
      ),
      ...[a, b].map(
        (n, i) =>
          box(132, 46 + i * 100, 38, 69, dim, i ? blue : mint) +
          text(98, 80 + i * 100, n + " kΩ", i ? blue : mint, 23, "end"),
      ),
      line(151, 131, 299, 131, gold),
      point(151, 131),
      text(228, 101, "Output", gold),
      line(424, 48, 424, 228, edge, 9),
      line(424, 228, 424, y, mint, 10),
      repeat(6, (i) => line(403, 228 - 36 * i, 414, 228 - 36 * i, soft, 2)),
      point(424, y, gold, 8),
      text(449, y, f(r) + " V", gold, 23, "start"),
    );
  },
  joule(R, I, r) {
    const n = R * I;
    return fig(
      `A ${f(n)} V drop transfers ${f(n)} joules for every coulomb. The rate of charge flow is ${I} C/s. The warm glow is schematic, not a temperature model.`,
      repeat(5, (i) =>
        ellipse(
          300,
          141,
          105 + i * (3 + r * 2),
          33 + i * (3 + r * 1.3),
          "none",
          0,
          "#ff88461b",
        ),
      ),
      line(55, 141, 201, 141, soft),
      line(399, 141, 545, 141, soft),
      box(200, 110, 200, 62, "#55392c", gold, 13, 3),
      text(300, 141, R + " Ω", white, 26),
      arrow(65, 107, 65 + 124 * I, 107, mint, 5),
      text(112, 74, I + " A", mint),
      text(300, 229, f(r, 3) + " J each second", gold),
    );
  },
};
