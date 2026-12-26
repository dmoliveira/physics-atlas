import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  ink,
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
  arrow,
  arc,
  point,
  measure,
  rule,
  axle,
  world,
  base,
} from "./ink.js";
export default {
  encoders(n, r, d) {
    const R = 11.2 * r;
    return fig(
      "Each short tick spans ten encoder counts. The highlighted arc and the straight strip have the same length. Without slip this is also the ground travel.",
      ring(183, 124, R, edge, 3),
      repeat(20, (i) =>
        line(
          ...pt(183, 124, R * 0.89, 90 - 18 * i),
          ...pt(183, 124, R, 90 - 18 * i),
          soft,
          2,
        ),
      ),
      arc(183, 124, R, 90, 90 - (360 * n) / 200, mint, 6),
      point(...pt(183, 124, R, 90 - (360 * n) / 200)),
      axle(183, 124, 7, gold),
      text(430, 68, n + " counts", mint),
      text(430, 119, r + " cm radius", blue),
      text(430, 169, f(d) + " cm", gold),
      line(51, 249, 51 + 11.2 * d, 249, mint, 6),
    );
  },
  drive(l, r, w) {
    return fig(
      "Top view. The arrows share one velocity scale. If the right wheel travels faster, the platform yaws left. Equal speeds give straight motion.",
      box(115, 153, 210, 88, dim, blue, 22),
      box(98, 155, 35, 84, ink, mint),
      box(307, 155, 35, 84, ink, gold),
      arrow(115, 151, 115, 151 - 136 * l, mint, 5),
      arrow(325, 151, 325, 151 - 136 * r, gold, 5),
      text(220, 193, "Forward ↑", soft),
      text(115, 260, "Left", mint, 20),
      text(325, 260, "Right", gold, 20),
      text(
        467,
        99,
        w > 0 ? "Left turn" : w < 0 ? "Right turn" : "Straight",
        white,
      ),
      text(467, 152, f(w) + " rad/s", gold),
    );
  },
  pose(d, a, r) {
    const [x, y] = pt(117, 232, d * 22, a);
    return fig(
      "The diagonal follows the heading in the world frame. Its vertical projection gives the change in y. At 90° the full path contributes to y.",
      base(117, 232, 388, 22),
      line(117, y, x, y, soft, 2, "6 6"),
      arrow(117, 232, x, y, mint, 5),
      arrow(117, 232, 117, y, gold, 5),
      point(x, y, mint),
      text(450, 70, d + " m", mint),
      text(450, 128, "Heading  " + a + "°", white),
      text(450, 186, "Δy = " + f(r) + " m", gold),
    );
  },
  arm(a, b, r) {
    const [x, y] = pt(134, 224, 23 * a, 60),
      u = x + 23 * b;
    return fig(
      "The first link sits at 60°. A relative elbow rotation of −60° leaves the outer link horizontal. Its full length contributes to x.",
      line(75, 224, 547, 224),
      line(134, 224, x, y, blue, 14),
      line(x, y, u, y, mint, 14),
      line(u, y, u, 224, gold, 2.5, "6 5"),
      axle(134, 224, 14, soft),
      axle(x, y, 12, blue),
      point(u, y, gold, 9),
      text(x - 30, y + 7, a + " cm", blue, 21, "end"),
      text((x + u) / 2, y - 24, b + " cm", mint),
      measure(134, 243, u, gold),
      text(303, 261, "x = " + f(r) + " cm", gold, 21),
    );
  },
  feedback(t, x, r) {
    const a = 44 + 55 * t,
      b = 44 + 55 * x;
    return fig(
      "The arrow points from measured position to target. Its signed length gives the error. With the specified gain, the velocity command is twice this signed value per second.",
      rule(44, 164, 539, 9),
      repeat(10, (i) => text(44 + 55 * i, 210, i, soft, 20)),
      line(a, 68, a, 163, gold, 3, "6 5"),
      text(a, 38, "Goal", gold),
      arrow(b, 117, a, 117, mint, 5),
      point(b, 117, mint, 10),
      text(299, 251, "Command   " + f(r) + " m/s", mint),
    );
  },
  integral(e, t, r) {
    const w = t * 46,
      h = e * 179;
    return fig(
      `The shaded rectangle contributes ${f(e * t)} m·s to the previous total of 1 m·s. Its width is elapsed time and its height is the error.`,
      base(111, 212, 560, 22),
      box(111, 212 - h, w, h, "#1b514e", mint, 1, 2.5),
      text(96, 212 - h, e + " m", mint, 22, "end"),
      text(111 + w / 2, 244, t + " s", soft),
      text(410, 26, "Area   " + f(e * t) + " m·s", gold, 22),
    );
  },
  derivative(a, b, r) {
    const y = 229 - a * 193,
      z = 229 - b * 193;
    return fig(
      "Only two samples enter this estimate. A downward segment represents decreasing error. A flat segment gives a zero derivative even at nonzero error.",
      base(86, 226, 552, 26),
      line(143, 226, 143, y, soft, 2, "6 5"),
      line(473, 226, 473, z, soft, 2, "6 5"),
      line(143, y, 473, z, mint, 4),
      point(143, y),
      point(473, z),
      text(143, y - 28, a + " m", gold, 21),
      text(473, z - 28, b + " m", gold, 21),
      measure(143, 237, 473, edge),
      text(308, 256, "50 ms", soft, 20),
    );
  },
  "loop-stability"(k, t, r) {
    const at = (i) => [
      68 + i * 76,
      137 - (92 * r ** i) / Math.max(1, Math.abs(r) ** 6),
    ];
    return fig(
      "Six updates starting with positive unit error. Each point multiplies the previous value by " +
        f(r) +
        ". The height scale adjusts to include the entire sequence.",
      line(45, 137, 555, 137, soft, 2),
      repeat(7, (i) => line(68 + i * 76, 137, ...at(i), edge, 3)),
      path(
        Array.from({ length: 7 }, (_, i) => at(i)),
        mint,
        3,
      ),
      repeat(
        7,
        (i) =>
          point(...at(i), i === 0 ? white : gold, 7) +
          text(68 + i * 76, 255, i, soft, 20),
      ),
      text(
        319,
        23,
        Math.abs(r) < 1
          ? "Converging"
          : Math.abs(r) > 1
            ? "Growing"
            : "Constant magnitude",
        white,
        21,
      ),
    );
  },
};
