import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  rad,
  tau,
  f,
  repeat,
  pt,
  fig,
  line,
  circle,
  ring,
  box,
  text,
  path,
  arrow,
  curve,
  arc,
  point,
  measure,
  axle,
  world,
} from "./ink.js";
export default {
  angular(n, r, v) {
    const R = r * 115;
    return fig(
      "The dots are equally spaced around the rim. The tangent arrow at the top shows the velocity for clockwise rotation. Its length scales with both radius and turn rate.",
      ring(196, 149, R, blue, 4),
      repeat(
        8,
        (i) =>
          line(196, 149, ...pt(196, 149, R, i * 45), edge, 2) +
          point(...pt(196, 149, R, i * 45), blue, 5),
      ),
      point(196, 149, white),
      arrow(196, 149 - R, 196 + 6.8 * v, 149 - R, gold, 5),
      text(436, 180, n + " rev/s", blue),
      text(436, 226, f(v) + " m/s", gold),
    );
  },
  centripetal(v, r, a) {
    const R = 12 * r;
    return fig(
      "The velocity points along a tangent. The acceleration points towards the centre. The vectors have different units, so their scales are independent.",
      ring(199, 140, R, edge, 3),
      point(199, 140, white, 5),
      arrow(199 + R, 140, 199 + R, 140 - v * 13, mint, 5),
      arrow(199 + R, 140, 199 + R - a * 2.75, 140, gold, 5),
      point(199 + R, 140, white, 7),
      text(444, 73, "Velocity ↑", mint),
      text(444, 119, v + " m/s", mint),
      text(444, 180, "Inward ←", gold),
      text(444, 220, f(a) + " m/s²", gold),
    );
  },
  torque(F, l, r) {
    const w = l * 4.65;
    return fig(
      "The handle pivots on the left. The upward force is perpendicular to the handle and tends to rotate it anticlockwise.",
      box(81, 171, w, 24, dim, blue, 11, 3),
      axle(81, 183, 29, blue),
      line(81 + w, 173, 81 + w, 194, gold, 5),
      arrow(81 + w, 173, 81 + w, 173 - 15 * F, gold, 5),
      path(
        [
          [81 + w - 20, 171],
          [81 + w - 20, 151],
          [81 + w, 151],
        ],
        soft,
        2,
      ),
      measure(81, 222, 81 + w, soft),
      text(81 + w / 2, 251, l + " cm", soft),
      text(81 + w + 19, 172 - 15 * F, F + " N", gold, 22, "start"),
    );
  },
  inertia(m, r, v) {
    const h = 113 * r;
    return fig(
      "The dots represent equal shares of the hoop’s mass. Each lies at the same distance from the axis. The thin spokes are visual guides with negligible mass.",
      ring(194, 140, h, blue, 3),
      repeat(
        m,
        (i) =>
          line(194, 140, ...pt(194, 140, h, (i * 360) / m), edge, 2, "6 5") +
          point(...pt(194, 140, h, (i * 360) / m), mint, 8),
      ),
      axle(194, 140, 8, gold),
      text(447, 83, m + " kg total", mint),
      text(447, 140, r + " m radius", blue),
      text(447, 197, f(v, 3) + " kg·m²", gold),
    );
  },
  gravity(g, d, r) {
    const x = 94 + 49 * d;
    return fig(
      "The ruler is marked in body radii measured from the centre. The arrow points towards the planet and its length scales with local gravity.",
      line(94, 140, 564, 140, edge, 2, "5 6"),
      repeat(10, (i) => line(94 + 49 * i, 199, 94 + 49 * i, 214, edge, 3)),
      world(94, 140, 49),
      point(94, 140, white, 4),
      arrow(x, 140, x - 19 * r, 140, gold, 5),
      point(x, 140, gold),
      line(x, 159, x, 208, soft, 2, "5 6"),
      text(x, 241, d + " R", blue),
      text(328, 50, `Local g = ${f(r, 3)} m/s²`, gold),
    );
  },
  orbit(d, _, v) {
    const k = 0.00112,
      R = d * k;
    return fig(
      `The circular path is centred on Earth. A full circuit takes about ${f((tau * d) / v / 3600, 1)} hours. The gold velocity lies along the tangent.`,
      ring(202, 140, R, blue, 3, "8 6"),
      world(202, 140, 6371 * k),
      line(202, 140, 202 + R, 140, soft, 2),
      arrow(202 + R, 140, 202 + R, 140 - 25 * v, gold, 5),
      point(202 + R, 140, white),
      text(448, 97, d + " km", blue),
      text(448, 160, f(v) + " km/s", gold),
    );
  },
  spin(i, j, r) {
    return fig(
      "Equal point masses move radially. Their radii scale with the square root of inertia. Gold arcs show the angle turned in the same short time interval.",
      ...[i, j].map((n, k) => {
        const x = 166 + 268 * k,
          h = Math.sqrt(n) * 26,
          w = k ? r : 3;
        return (
          ring(x, 141, 89, dim, 3) +
          line(x - h, 141, x + h, 141, blue, 5) +
          point(x - h, 141, mint, 10) +
          point(x + h, 141, mint, 10) +
          axle(x, 141, 8, soft) +
          arc(x, 141, 90, 0, 21 * w, gold, 5) +
          point(...pt(x, 141, 90, 21 * w), gold) +
          text(x, 26, k ? "After" : "Before", white) +
          text(x, 255, f(w) + " rad/s", gold)
        );
      }),
    );
  },
  escape(v, _, r) {
    return fig(
      "Two tangential launches start at the same radius. One follows the circle. The other has just enough energy for a parabolic escape in an isolated two-body model.",
      world(178, 121, 26),
      ring(178, 121, 88, blue, 3, "7 6"),
      curve(
        (t) => {
          const x = 223 * t;
          return [178 + x, 209 - (x * x) / 352];
        },
        mint,
        4,
      ),
      arrow(178, 209, 178 + 22 * v, 209, blue, 6),
      arrow(178, 230, 178 + 22 * r, 230, gold, 5),
      point(178, 209, white),
      text(456, 69, "Escape", mint),
      text(447, 134, "Circular", blue),
      text(300, 257, f(r) + " km/s required", gold, 21),
    );
  },
};
