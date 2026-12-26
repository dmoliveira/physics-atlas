import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  ink,
  tau,
  f,
  repeat,
  pt,
  fig,
  line,
  circle,
  ellipse,
  box,
  text,
  poly,
  arrow,
  vector,
  curve,
  arc,
  point,
  measure,
  bars,
} from "./ink.js";
export default {
  density(V, d, r) {
    const L = 35 * Math.cbrt(V),
      x = 244 - L / 2,
      y = 160 - L / 2;
    return fig(
      "Cube side length scales with the cube root of volume. At fixed volume the number of dots represents relative density. The cube is homogeneous in the calculation.",
      poly(
        [
          [x, y],
          [x + L * 0.34, y - L * 0.24],
          [x + L * 1.34, y - L * 0.24],
          [x + L, y],
        ],
        "#346c7a",
        mint,
      ),
      poly(
        [
          [x + L, y],
          [x + L * 1.34, y - L * 0.24],
          [x + L * 1.34, y + L * 0.76],
          [x + L, y + L],
        ],
        dim,
        mint,
      ),
      box(x, y, L, L, "#15545b", mint, 0),
      repeat(d, (i) =>
        repeat(3, (j) =>
          circle(x + (L * (j + 0.5)) / 3, y + (L * (i + 0.5)) / d, 4, gold),
        ),
      ),
      text(456, 97, V + " cm³", mint),
      text(456, 146, d + " g/cm³", gold),
      text(456, 195, f(r) + " kg", white),
    );
  },
  axial(l, a, r) {
    const w = l * 36,
      h = 17 * Math.sqrt(a),
      x = 71 + w;
    return fig(
      "The clamp fixes the left end. The gold extension has been magnified. Greater initial length increases extension and greater area reduces it.",
      box(48, 49, 23, 158, edge),
      box(71, 129 - h / 2, w, h, dim, blue, 2),
      box(x, 129 - h / 2, 190 * r, h, "#584735", gold, 2),
      line(x, 53, x, 201, soft, 2, "5 5"),
      arrow(x + 190 * r, 129, x + 190 * r + 88, 129, mint),
      measure(71, 209, x),
      text(71 + w / 2, 239, l + " m", blue),
      text(310, 32, `10 N pull   ·   ${f(r, 3)} mm extension`, gold),
    );
  },
  shear(s, G, r) {
    const d = 15 * s;
    return fig(
      "The bottom face stays fixed. The top moves to the right. The sideways shift is magnified, while the calculation uses hundredths of a millimetre.",
      box(125, 67, 210, 149, "none", edge, 0),
      poly(
        [
          [125, 216],
          [335, 216],
          [335 + d, 67],
          [125 + d, 67],
        ],
        "#2152678c",
        blue,
        3,
      ),
      line(92, 217, 461, 217, soft, 7),
      arrow(125, 38, 125 + d, 38, gold, 4),
      text(433, 30, `${f(s / 100)} mm`, gold),
      text(310, 249, `G = ${G} GPa  ·  τ = ${f(r)} MPa`, mint, 22),
    );
  },
  section(b, h, r) {
    const w = b * 21,
      H = h * 21;
    return fig(
      "The dashed line crosses the centroid. Outer layers have the longest lever arms and make the largest contributions to the second moment of area.",
      repeat(h, (i) =>
        box(
          203 - w / 2,
          139 - H / 2 + i * 21,
          w,
          20,
          `hsl(${173 + Math.abs(i + 0.5 - h / 2) * 10} 55% ${23 + Math.abs(i + 0.5 - h / 2) * 9}%)`,
          "none",
          0,
        ),
      ),
      box(203 - w / 2, 139 - H / 2, w, H, "none", mint, 0),
      line(55, 139, 353, 139, gold, 3, "6 6"),
      text(462, 80, b + " mm wide", blue),
      text(462, 137, h + " mm high", mint),
      text(462, 194, f(r) + " mm⁴", gold),
    );
  },
  cantilever(l, F, r) {
    const w = 483 * l,
      h = 6 * r;
    return fig(
      "The deflected centreline follows the static tip-load shape. Vertical motion is exaggerated. At the clamp, displacement and slope are both zero.",
      box(44, 40, 32, 178, edge),
      line(76, 102, 76 + w, 102, soft, 2, "6 6"),
      curve((t) => [76 + w * t, 102 + (h * t * t * (3 - t)) / 2], mint, 8),
      arrow(76 + w, 95 + h - F * 9, 76 + w, 95 + h, gold, 5),
      point(76 + w, 102 + h, gold),
      text(300, 25, F + " N  ·  " + l + " m arm", soft, 22),
      text(300, 256, "Tip   " + f(r, 3) + " mm", mint, 22),
    );
  },
  gears(a, b, r) {
    const s = Math.min(103 / Math.max(a, b), 400 / (2 * (a + b))),
      d = (a + b) * s,
      x = 300 - d / 2;
    function gear(x, n, sign, c) {
      const R = n * s;
      return (
        circle(x, 144, R, dim, c, 2.5) +
        repeat(n, (i) =>
          line(
            ...pt(x, 144, R * 0.89, (i * 360) / n + sign),
            ...pt(x, 144, R * 1.03, (i * 360) / n + sign),
            c,
            Math.max(1.4, (4 * R) / n),
          ),
        ) +
        circle(x, 144, R * 0.53, ink, edge, 2) +
        point(x, 144, c, 6)
      );
    }
    return fig(
      "The pitch circles roll together. Teeth move through the mesh at the same rate. The second rotation reverses direction. Tooth marks are schematic.",
      gear(x, a, 0, mint) + gear(x + d, b, 180 / b, gold),
      text(148, 22, "↺ 120 rpm", mint, 22),
      text(451, 22, "↻ " + f(-r, 1) + " rpm", gold, 22),
      text(148, 262, a + " teeth", mint, 21),
      text(451, 262, b + " teeth", gold, 21),
    );
  },
  shaft(q, n, r) {
    return fig(
      `Each complete turn transfers ${f(tau * q)} J. The shaft completes ${f(n / 60)} turns per second. The tangential arrow represents torque direction.`,
      box(122, 83, 306, 114, dim, "none", 0),
      ellipse(122, 140, 30, 57, blue, 3, dim),
      ellipse(428, 140, 30, 57, blue, 3, "#214a67"),
      line(122, 83, 428, 83, blue),
      line(122, 197, 428, 197, blue),
      arc(427, 140, 86, 70, 310, gold, 5),
      vector(...pt(427, 140, 86, 310), 25, 40, gold, 5),
      arrow(181, 140, 181 + q * 15, 140, mint),
      text(268, 34, n + " rpm", gold),
      text(272, 242, `${q} N·m   ·   ${f(r)} W`, mint),
    );
  },
  expansion(l, t, r) {
    const w = 44 * l;
    return fig(
      "Both bars share a fixed left reference. Free expansion extends the warmer bar beyond the original length. The extension is plotted 100 times larger relative to the initial length.",
      box(60, 53, w, 40, dim, blue),
      box(60, 169, w, 40, "#5f4228", gold),
      box(60 + w, 169, 4.4 * r, 40, gold, "none", 1),
      line(60 + w, 32, 60 + w, 226, soft, 2, "5 6"),
      text(300, 130, `${l} m   ·   +${t} K`, white),
      text(300, 251, "Expansion   " + f(r, 3) + " mm", gold),
    );
  },
};
