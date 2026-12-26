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
  rad,
  f,
  repeat,
  fig,
  line,
  circle,
  box,
  text,
  path,
  poly,
  group,
  arrow,
  vector,
  curve,
  arc,
  point,
  measure,
  rule,
  cart,
  base,
} from "./ink.js";
export default {
  units(a, b, r) {
    const x = 62 + 5 * a;
    return fig(
      `Each tick spans 10 pixels, or ${b} cm at this calibration. Changing the scale alters the physical length of the same image shift.`,
      box(28, 28, 544, 224, "#10253b", edge, 14),
      repeat(10, (i) =>
        line(62 + i * 50, 90, 62 + i * 50, 200, edge, 1, "5 7"),
      ),
      rule(62, 202, 512, 9, blue),
      measure(62, 76, x, mint),
      text((x + 62) / 2, 50, a + " px", mint),
      circle(62, 146, 13, ink, blue, 3),
      arrow(84, 146, x - 16, 146, gold),
      circle(x, 146, 14, gold, white, 2),
      text(300, 235, `10 px = ${b} cm`, blue),
    );
  },
  vectors(a, b, r) {
    const x = 206 + a * 21,
      y = 230 - b * 21;
    return fig(
      `The broken route takes ${a + b} m. The diagonal joins the same endpoints in ${f(r)} m.`,
      line(206, 230, 454, 230, edge, 2),
      line(206, 230, 206, 21, edge, 2),
      arrow(206, 230, x, 230, blue),
      arrow(x, 230, x, y, gold),
      arrow(206, 230, x, y, mint, 5),
      path(
        [
          [x - 12, 230],
          [x - 12, 218],
          [x, 218],
        ],
        soft,
        2,
      ),
      point(206, 230, white),
      point(x, y),
      text((x + 206) / 2, 254, a + " m", blue),
      text(x + 18, (y + 230) / 2, b + " m", gold, 22, "start"),
      text(32, 58, "North ↑", gold, 22, "start"),
      text(32, 94, "East →", blue, 22, "start"),
      text(32, 130, "Result ↗", mint, 22, "start"),
    );
  },
  velocity(a, b, r) {
    const x = 85 + 53 * a;
    return fig(
      "Tick marks on the track are metres. The dots mark equal one-second intervals for one possible constant-velocity trip.",
      rule(85, 188, 562, 9),
      group(138, 175, cart(0, 0, blue), 0, 0.63),
      group(x, 175, cart(0, 0, mint), 0, 0.63),
      measure(138, 80, x, gold),
      text(300, 41, `${a - 1} m in ${b} s`, gold),
      repeat(b + 1, (i) => point(138 + ((x - 138) * i) / b, 107, soft, 5)),
      text(138, 226, "1 m", blue),
      text(x, 226, a + " m", mint),
    );
  },
  acceleration(a, b, r) {
    const x = 130 + 44 * b,
      y = 221 - a * b * 2.3;
    return fig(
      `The height is the final speed, ${a * b} m/s. The shaded area gives ${f(r)} m of travel from rest.`,
      base(130, 221, 561, 29),
      poly(
        [
          [130, 221],
          [x, 221],
          [x, y],
        ],
        "#36dfb234",
      ),
      line(x, y, x, 221, gold, 3, "6 6"),
      line(130, y, x, y, edge, 2, "4 6"),
      arrow(130, 221, x, y, mint),
      text(116, y, `${a * b} m/s`, mint, 22, "end"),
      text(x, 253, b + " s", gold),
      point(x, y),
    );
  },
  newton(m, p, r) {
    const x = 176;
    return fig(
      `Subtract the 5 N resistance before dividing by mass. Only horizontal forces appear here. The net force is ${p - 5} N.`,
      rule(48, 192, 555, 15),
      group(x, 160, cart(0, 0), 0, 1.55),
      text(x, 58, m + " kg", mint),
      arrow(x - 56, 140, x - 74, 140, pink, 5),
      arrow(x + 56, 140, x + 56 + p * 3.6, 140, gold, 5),
      text(73, 106, "5 N", pink),
      text(x + 58 + p * 1.8, 106, p + " N", gold),
      text(300, 241, `Net force → ${p - 5} N`, white),
    );
  },
  projectiles(a, b, r) {
    const h = (b * b) / 19.62,
      k = Math.min(486 / r, 159 / h),
      x = 300 - (k * r) / 2;
    const at = (t) => [x + k * r * t, 215 - k * 4 * h * t * (1 - t)];
    return fig(
      `A side view with equal scales on both axes. The dots are equally spaced in time. Peak height is ${f(h)} m after ${f(b / 9.81)} s.`,
      line(30, 215, 570, 215, edge, 4),
      line(...at(0.5), 300, 215, soft, 2, "5 6"),
      curve(at, mint, 4),
      repeat(9, (i) =>
        point(...at(i / 8), i === 4 ? gold : white, i === 4 ? 9 : 5),
      ),
      text(300, at(0.5)[1] - 28, `${f(h)} m`, gold),
      measure(x, 234, x + r * k, blue),
      text(300, 258, `${f(r)} m`, blue),
    );
  },
  friction(a, b, r) {
    return fig(
      "The two arrows share a force scale. Normal force points up and sliding friction points against the motion.",
      line(46, 226, 556, 226, edge, 5),
      box(274, 164, 106, 60, dim, mint),
      arrow(327, 192, 327, 192 - a * 1.77, blue, 5),
      arrow(327, 192, 327 - r * 1.77, 192, pink, 5),
      text(351, 186 - a * 1.77, a + " N", blue, 23, "start"),
      text(126, 149, `${f(r)} N`, pink),
      arrow(410, 178, 544, 178, gold),
      text(478, 148, "Sliding", gold),
      repeat(31, (i) => line(50 + 16 * i, 247, 60 + 16 * i, 231, edge, 2)),
    );
  },
  incline(a, _, r) {
    const y = 213 - 463 * Math.tan(a * rad),
      cy = 213 - 272 * Math.tan(a * rad) - 23;
    return fig(
      "The ramp angle is to scale. The downward arrow is gravity. The short arrow along the ramp shows its downhill component.",
      poly(
        [
          [65, 213],
          [528, 213],
          [528, y],
        ],
        dim,
        edge,
      ),
      line(65, 213, 528, y, mint, 4),
      arc(65, 213, 137, 0, a, gold, 4),
      text(104, 248, a + "°", gold),
      group(
        337,
        213 - 272 * Math.tan(a * rad),
        box(-41, -47, 82, 46, "#183a4f", blue),
        -a,
      ),
      arrow(333, cy, 333, cy + 88, gold),
      vector(333, cy, 88 * Math.sin(a * rad), 180 + a, pink, 4),
      text(331, 42, `Downhill   ${f(r)} m/s²`, pink),
    );
  },
};
