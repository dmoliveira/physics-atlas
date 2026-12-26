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
  pt,
  fig,
  line,
  circle,
  ring,
  ellipse,
  text,
  arrow,
  arc,
  point,
  measure,
  band,
} from "./ink.js";
export default {
  coulomb(a, b, r) {
    const d = (148 * r) / 729;
    return fig(
      "Each positive charge repels the other. The forces always have equal magnitudes in opposite directions, even for unequal charges.",
      measure(202, 224, 398),
      text(300, 252, "1 m", soft),
      circle(202, 132, 37, dim, mint, 3),
      circle(398, 132, 37, dim, gold, 3),
      text(202, 129, "+", mint, 37),
      text(398, 129, "+", gold, 37),
      text(202, 58, a + " µC", mint),
      text(398, 58, b + " µC", gold),
      arrow(160, 132, 160 - d, 132, mint, 6),
      arrow(440, 132, 440 + d, 132, gold, 6),
      text(300, 189, f(r) + " mN", white),
    );
  },
  efield(q, F, r) {
    return fig(
      `The positive probe feels a force in the field direction. This sketch uses a uniform field. Arrow length represents field strength, and the probe is symbolic.`,
      repeat(5, (i) =>
        repeat(3, (j) =>
          arrow(
            43 + j * 182,
            39 + i * 50,
            43 + j * 182 + r * 34,
            39 + i * 50,
            blue,
            3,
          ),
        ),
      ),
      circle(297, 139, 43, dim, gold, 3),
      text(297, 139, "+" + q + " µC", gold, 21),
      arrow(344, 139, 344 + F * 24, 139, gold, 6),
      text(300, 29, f(r) + " N/C", blue),
    );
  },
  flux(B, A, r) {
    const l = 32 * Math.sqrt(A);
    return fig(
      "Side view of the loop. The dashed normal is at 60° to the horizontal field. Only half the field contributes to flux per unit area.",
      repeat(5, (i) =>
        arrow(51, 47 + i * 46, 51 + B * 54, 47 + i * 46, blue, 3),
      ),
      line(...pt(300, 143, l, 150), ...pt(300, 143, l, -30), mint, 10),
      line(300, 143, ...pt(300, 143, 131, 60), gold, 3, "7 5"),
      line(300, 143, 419, 143, gold, 2),
      arc(300, 143, 51, 0, 60, gold),
      text(385, 93, "60°", gold),
      text(474, 244, A + " m²", mint),
      point(300, 143, white),
    );
  },
  lorentz(v, b, r) {
    return fig(
      "For a positive charge moving right, a field into the screen gives an upward magnetic force. Reversing the charge reverses the arrow.",
      repeat(5, (i) =>
        repeat(3, (j) => {
          const x = 83 + i * 108,
            y = 46 + j * 91,
            t = 4 + b;
          return (
            ring(x, y, 20, dim, 2) +
            line(x - t, y - t, x + t, y + t, edge, 3) +
            line(x - t, y + t, x + t, y - t, edge, 3)
          );
        }),
      ),
      circle(245, 196, 19, dim, white, 2),
      text(245, 194, "+", white, 25),
      arrow(267, 196, 267 + 30 * v, 196, mint, 5),
      arrow(245, 175, 245, 175 - r * 0.9, gold, 5),
      text(315, 236, "Velocity", mint),
      text(191, 61, "Force", gold),
    );
  },
  gyration(v, b, r) {
    const z = 22 * r;
    return fig(
      "With only a perpendicular velocity the track is circular. Velocity points along the tangent. Magnetic force points towards the centre.",
      ring(197, 141, z, blue, 4),
      point(197, 141, blue, 4),
      arrow(197 + z, 141, 197 + z, 141 - 12 * v, mint, 4),
      arrow(197 + z, 141, 197, 141, gold, 4),
      point(197 + z, 141, white),
      text(434, 80, f(r) + " m radius", blue),
      text(434, 140, "Velocity ↑", mint),
      text(434, 198, "Force ←", gold),
    );
  },
  induction(n, w, r) {
    const turns = n / 10;
    return fig(
      "Each ring represents ten turns. The magnetic flux through each turn changes over the same 10 ms interval. The voltages add in series.",
      repeat(turns, (i) =>
        ellipse(300 - 23 * (turns - 1) + 46 * i, 139, 27, 67, mint, 3, ink),
      ),
      repeat(3, (i) =>
        arrow(39, 109 + i * 30, 561, 109 + i * 30, blue, 1.5 + w * 0.38),
      ),
      text(300, 34, n + " turns", mint),
      text(300, 246, "ΔΦ = " + w + " mWb per turn", blue),
    );
  },
  "wire-field"(i, r, b) {
    const d = 11.5 * r;
    return fig(
      "End view with current coming out of the screen. Circular field lines run anticlockwise. The highlighted sample lies at the selected radius.",
      repeat(5, (k) => ring(185, 140, 23 * (k + 1), dim, 2)),
      circle(185, 140, 15, ink, gold, 3),
      circle(185, 140, 5, gold),
      ring(185, 140, d, mint, 2 + i * 0.25),
      arc(185, 140, d, 22, 90, blue, 4),
      arrow(185 + Math.min(d * 0.8, 24), 140 - d, 185, 140 - d, blue, 4),
      line(185, 140, 185 + d, 140, soft, 2, "5 4"),
      point(185 + d, 140, gold),
      text(437, 81, `${i} A out`, gold),
      text(437, 140, `r = ${r} cm`, soft),
      text(437, 199, f(b) + " µT", mint),
    );
  },
  inductor(L, i, r) {
    return fig(
      "The field stores more energy at larger current. The loop count and field lines are illustrative. The energy strip uses the squared current.",
      repeat(3, (k) =>
        ellipse(300, 123, 138 + k * 37, 49 + k * 18, blue, 2.4, "none", "7 6"),
      ),
      repeat(7, (k) => ellipse(192 + 36 * k, 123, 26, 45, mint, 3)),
      arrow(134, 123, 134 + 37 * i, 123, gold, 5),
      text(300, 28, L + " mH  ·  " + i + " A", white),
      line(102, 230, 498, 230, dim, 15),
      band(102, 230, (396 * r) / 364.5, gold, 15),
      text(300, 258, f(r) + " mJ stored", gold, 21),
    );
  },
};
