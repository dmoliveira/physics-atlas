import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  f,
  repeat,
  fig,
  line,
  ellipse,
  box,
  text,
  path,
  poly,
  arrow,
  point,
  gauge,
} from "./ink.js";
export default {
  pressure(p, a, r) {
    const w = a * 50,
      x = 300 - w / 2;
    return fig(
      `The loading is uniform. Divide the ${p} N total among ${a} equal square-metre patches to find the force on each patch.`,
      repeat(
        a,
        (i) =>
          box(x + 50 * i, 183, 49, 39, dim, mint, 4) +
          arrow(
            x + 25 + 50 * i,
            174 - (137 * r) / 450,
            x + 25 + 50 * i,
            174,
            gold,
            4,
          ),
      ),
      line(35, 225, 565, 225, soft, 4),
      text(300, 26, p + " N total", gold),
      text(300, 251, a + " m² of contact", mint),
    );
  },
  depth(rho, h, r) {
    const y = 49 + h * 20;
    return fig(
      "The waterline is the gauge-pressure reference. Longer arrows represent greater pressure against a side wall at greater depth.",
      box(80, 49, 378, 196, "#103e60", "none", 0),
      path(
        [
          [80, 26],
          [80, 245],
          [458, 245],
          [458, 26],
        ],
        soft,
        4,
      ),
      line(80, 49, 458, 49, blue, 3),
      line(199, 49, 199, y, white, 2, "6 5"),
      point(199, y, gold, 9),
      text(226, y, h + " m", white, 23, "start"),
      repeat(5, (i) =>
        arrow(
          461,
          70 + 37 * i,
          461 + (0.5 + i) * rho * 0.024,
          70 + 37 * i,
          blue,
          4,
        ),
      ),
      text(270, 24, "Surface", blue, 20),
      text(382, 264, f(r) + " kPa", gold, 21),
    );
  },
  buoyancy(v, rho, r) {
    const s = Math.sqrt(v) * 32;
    return fig(
      `The object displaces ${f((rho * v) / 1000)} kg of liquid. The upward arrow represents the weight of that displaced volume. Other forces are omitted.`,
      box(44, 59, 324, 181, "#143b59", "none", 0),
      path(
        [
          [44, 31],
          [44, 241],
          [368, 241],
          [368, 31],
        ],
        soft,
        4,
      ),
      line(44, 59, 368, 59, blue),
      box(206 - s / 2, 163 - s / 2, s, s, dim, mint),
      arrow(206, 163, 206, 163 - 1.85 * r, gold, 5),
      text(205, 263, v + " L displaced", mint, 20),
      text(473, 107, "Buoyancy", gold),
      text(473, 155, f(r) + " N", white, 27),
    );
  },
  continuity(v, a, r) {
    const d = 7 * a;
    return fig(
      "A channel of constant depth narrows from left to right. The same streamlines pass through each cross section. The arrows compare mean speeds on one scale.",
      poly(
        [
          [25, 65],
          [177, 65],
          [311, 140 - d],
          [575, 140 - d],
          [575, 140 + d],
          [311, 140 + d],
          [177, 215],
          [25, 215],
        ],
        "#153950",
        edge,
        3,
      ),
      ...[-0.68, 0.68].map((u) =>
        path(
          [
            [25, 140 + u * 75],
            [177, 140 + u * 75],
            [311, 140 + u * d],
            [575, 140 + u * d],
          ],
          blue,
          2,
          "6 7",
        ),
      ),
      arrow(64, 140, 64 + 5.4 * v, 140, gold, 5),
      arrow(315, 140, 315 + 5.4 * r, 140, gold, 5),
      text(114, 35, "10 cm²", blue),
      text(450, 35, a + " cm²", blue),
      text(114, 247, v + " m/s", gold),
      text(450, 247, f(r) + " m/s", gold),
    );
  },
  bernoulli(v, _, r) {
    const k = 178 / (r + 0.5 + 8);
    return fig(
      "Each column has the same total mechanical energy per volume. The gold kinetic part grows at the expense of static pressure. The reference pressure is illustrative.",
      ...[0.5, (v * v) / 2].map((q, i) => {
        const x = 102 + i * 260;
        return (
          box(x, 44, 136, 178, dim, blue, 4) +
          box(x, 222 - q * k, 136, q * k, gold, "none", 1) +
          text(x + 68, 24, i ? v + " m/s" : "1 m/s", white, 20) +
          text(x + 68, 250, i ? "Exit" : "Inlet", soft)
        );
      }),
      arrow(250, 132, 350, 132, mint),
      text(300, 91, f(r) + " kPa", mint, 21),
    );
  },
  strain(E, s, r) {
    const w = r * 0.52;
    return fig(
      "Compare the original bar and the loaded bar. Extension is magnified for visibility. In the elastic regime it grows with stress and shrinks with greater modulus.",
      box(69, 62, 239, 42, dim, soft),
      box(69, 164, 239 + w, 42, dim, mint),
      line(308, 37, 308, 225, soft, 2, "6 6"),
      box(308, 164, w, 42, "#ffbc6b70", gold, 2),
      arrow(313 + w, 185, 355 + w, 185, gold),
      text(184, 31, "Original", soft),
      text(279, 249, f(r) + " µε   ·   magnified", gold),
    );
  },
  viscosity(mu, d, r) {
    const y = 61 + 17 * d;
    return fig(
      "No slip fixes the fluid velocity at each plate. A straight line joins the tips of the velocity arrows. Smaller separation increases the gradient.",
      box(104, 61, 391, y - 61, "#143955", "none", 0),
      line(100, 61, 499, 61, blue, 9),
      line(100, y, 499, y, soft, 9),
      line(148, y, 395, 61, mint, 2, "6 6"),
      repeat(5, (j) =>
        arrow(
          148,
          61 + ((y - 61) * j) / 5,
          148 + 247 * (1 - j / 5),
          61 + ((y - 61) * j) / 5,
          mint,
          3,
        ),
      ),
      arrow(206, 28, 347, 28, blue),
      text(429, 27, "1 m/s", blue),
      text(45, (61 + y) / 2, d + " mm", soft, 20),
      text(300, 248, "Shear   " + f(r) + " Pa", gold),
    );
  },
  reynolds(v, d, r) {
    const h = 10 * d;
    return fig(
      "Diameter and mean speed are the two inputs. The arrow represents the mean alone. The actual flow profile depends on the regime and inlet conditions.",
      box(78, 140 - h, 412, 2 * h, dim, "none", 0),
      ellipse(78, 140, h * 0.42, h, blue, 3, dim),
      ellipse(490, 140, h * 0.42, h, blue, 3, dim),
      line(78, 140 - h, 490, 140 - h, blue),
      line(78, 140 + h, 490, 140 + h, blue),
      arrow(139, 140, 139 + 389 * v, 140, mint, 6),
      line(548, 140 - h, 548, 140 + h, gold),
      line(539, 140 - h, 557, 140 - h, gold),
      line(539, 140 + h, 557, 140 + h, gold),
      text(285, 25, "Mean   " + v + " m/s", mint, 22),
      text(300, 254, "Diameter   " + d + " mm", gold, 22),
    );
  },
};
