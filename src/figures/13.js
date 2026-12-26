import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  rad,
  f,
  repeat,
  pt,
  fig,
  line,
  ring,
  box,
  text,
  path,
  poly,
  arrow,
  vector,
  curve,
  arc,
  point,
  base,
} from "./ink.js";
export default {
  prefixes(a, b, r) {
    return fig(
      `Each square stands for 1,000 clock cycles. There are ${a} squares per millisecond and ${b} columns of elapsed time.`,
      repeat(9, (i) =>
        repeat(9, (j) =>
          box(
            53 + 26 * i,
            24 + 26 * j,
            20,
            20,
            i < b && j >= 9 - a ? mint : dim,
            "none",
            4,
          ),
        ),
      ),
      text(419, 66, `${a} MHz`, mint, 30),
      text(419, 117, `× ${b} ms`, gold, 26),
      line(328, 156, 510, 156),
      text(419, 204, r + " cycles", white, 25),
    );
  },
  dimensions(l, a, r) {
    return fig(
      "Write out the dimensions before inserting the numbers. Length cancels in the ratio and taking the square root restores units of time.",
      text(112, 67, l + " m", mint, 29),
      line(39, 107, 185, 107, soft),
      text(112, 144, a + " m/s²", blue, 28),
      arrow(208, 107, 268, 107, soft),
      text(335, 107, f(l / a) + " s²", gold, 27),
      arrow(405, 107, 456, 107, soft),
      text(520, 107, f(Math.sqrt(l / a)) + " s", white, 26),
      text(429, 71, "√", soft),
      box(135, 196, 330, 59, dim, edge),
      text(300, 225, `× 2  →  ${f(r, 3)} s`, mint, 26),
    );
  },
  radians(a, b, r) {
    const d = a * 11;
    return fig(
      "The two radii are equally long. The swept arc depends on their length and on the angle in radians.",
      ring(178, 140, d, edge, 3),
      vector(178, 140, d, 0, blue),
      vector(178, 140, d, b, blue),
      arc(178, 140, d, 0, b, gold, 7),
      point(178, 140, white, 5),
      text(418, 74, `r = ${a} cm`, blue),
      text(418, 130, `${b}° = ${f(b * rad, 3)} rad`, white),
      text(418, 188, `Arc  ${f(r)} cm`, gold),
    );
  },
  projection(a, b, r) {
    const [x, y] = pt(130, 232, a * 2.2, b);
    return fig(
      "Drop a perpendicular from the force tip to the x axis. At 90° the horizontal component vanishes.",
      base(130, 232, 518, 22),
      vector(130, 232, a * 2.2, b, mint, 5),
      line(x, y, x, 232, soft, 2, "6 7"),
      arrow(130, 232, x, 232, gold, 5),
      text(440, 60, a + " N", mint, 26),
      text(440, 107, b + "°", white),
      text(440, 154, `Fₓ = ${f(r)} N`, gold),
      point(130, 232, white, 5),
      text(530, 232, "x", soft),
    );
  },
  "dot-product"(a, b, r) {
    const dx = 15 * a,
      dy = -15 * b;
    const q = (2 * dx + dy) / 5;
    return fig(
      `The force projection along the displacement is ${f(r / Math.sqrt(5))} N. A projection pointing against travel makes the work negative.`,
      line(74, 104, 367, 250, edge, 2, "5 6"),
      arrow(200, 167, 356, 245, blue),
      arrow(200, 167, 200 + dx, 167 + dy, mint),
      line(200 + dx, 167 + dy, 200 + 2 * q, 167 + q, soft, 2, "4 6"),
      arrow(200, 167, 200 + 2 * q, 167 + q, gold, 6),
      point(200, 167, white, 5),
      text(461, 72, "Force", mint),
      text(461, 123, "Projection", gold),
      text(461, 174, "Travel", blue),
    );
  },
  tangent(k, t, r) {
    const h = k * 2.2,
      at = (u) => [54 + 48 * u, 222 - (h * u * u) / 10],
      start = t - 1.9,
      end = Math.min(10, t + 1.9);
    const tangent = (u) => [
      54 + 48 * u,
      222 - (h * (t * t + 2 * t * (u - t))) / 10,
    ];
    return fig(
      "The curve is position over time. The gold tangent touches at the chosen instant. Its slope gives instantaneous velocity.",
      base(54, 222, 558, 18),
      curve((t) => at(10 * t), mint, 4),
      line(...tangent(start), ...tangent(end), gold, 4),
      point(...at(t)),
      text(85, 36, `Slope  ${f(r)} m/s`, gold, 23, "start"),
      text(54 + 48 * t, 252, t + " s", soft),
    );
  },
  area(a, b, r) {
    const x = 75 + (450 * a) / (a + b);
    return fig(
      `Above zero the area contributes +${f((2 * a * a) / (a + b))} m. Below zero it contributes −${f((2 * b * b) / (a + b))} m. Add the signed areas.`,
      poly(
        [
          [75, 140],
          [75, 140 - 12 * a],
          [x, 140],
        ],
        "#38cead6b",
      ),
      poly(
        [
          [x, 140],
          [525, 140 + 12 * b],
          [525, 140],
        ],
        "#ed91624f",
      ),
      base(75, 140, 558, 19),
      line(75, 140, 75, 264),
      line(75, 140 - 12 * a, 525, 140 + 12 * b, white, 3),
      point(x, 140),
      text(52, 140 - 12 * a, "+" + a, mint),
      text(551, 140 + 12 * b, "−" + b, gold),
      text(440, 41, "Velocity (m/s)", soft),
      text(185, 248, "4 s interval", soft),
    );
  },
  "measurement-error"(a, b, r) {
    const x = 202 + 21 * a,
      y = 233 - 21 * b;
    return fig(
      "Independent uncertainties combine like the sides of a right triangle. The diagonal gives one standard uncertainty of the difference.",
      poly(
        [
          [202, 233],
          [x, 233],
          [x, y],
        ],
        "#439f9c2b",
      ),
      line(202, 233, x, 233, blue, 5),
      line(x, 233, x, y, gold, 5),
      line(202, 233, x, y, mint, 5),
      path(
        [
          [x - 13, 233],
          [x - 13, 220],
          [x, 220],
        ],
        soft,
        2,
      ),
      point(202, 233, white),
      point(x, y),
      text((202 + x) / 2, 256, a + " mm", blue),
      text(x + 22, (233 + y) / 2, b + " mm", gold, 23, "start"),
      text(30, 46, `σ = ${f(r)} mm`, mint, 24, "start"),
    );
  },
};
