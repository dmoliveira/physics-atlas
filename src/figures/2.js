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
  box,
  text,
  poly,
  arrow,
  vector,
  point,
  measure,
  cart,
  spring,
  base,
  band,
} from "./ink.js";
export default {
  work(a, b, r) {
    const len = a * 21;
    return fig(
      "Only the horizontal component of the pull acts along the displacement. The vertical component contributes no work here.",
      cart(132, 196),
      line(40, 217, 564, 217, edge),
      arrow(132, 196, 132 + 46 * b, 196, blue),
      vector(132, 196, len, 60, gold, 5),
      line(...pt(132, 196, len, 60), 132 + len * 0.5, 196, soft, 2, "4 6"),
      arrow(132, 196, 132 + len * 0.5, 196, mint, 5),
      measure(132, 232, 132 + 46 * b, blue),
      text(300, 257, b + " m travel", blue),
      text(400, 62, "Pull at 60°", gold),
      text(400, 98, f(0.5 * a) + " N along track", mint),
    );
  },
  kinetic(m, v, r) {
    return fig(
      "The upper arrow shows speed. The lower strip shows energy against a fixed scale. Double speed at fixed mass and watch the strip grow fourfold.",
      text(42, 34, m + " kg drone", mint, 22, "start"),
      box(47, 90, 79, 28, dim, mint),
      line(27, 74, 71, 74, mint, 5),
      line(101, 74, 145, 74, mint, 5),
      line(49, 74, 49, 104, mint),
      line(123, 74, 123, 104, mint),
      arrow(145, 103, 145 + 45 * v, 103, gold, 5),
      text(145 + 22.5 * v, 68, v + " m/s", gold),
      text(43, 173, "Kinetic energy", soft, 22, "start"),
      text(557, 173, f(r) + " J", mint, 23, "end"),
      line(48, 214, 552, 214, dim, 22),
      band(48, 214, (504 * r) / 364.5, mint, 22),
      text(48, 250, "0", soft),
      text(552, 250, "364.5 J", soft, 20, "end"),
    );
  },
  potential(m, h, r) {
    const y = 225 - 19 * h;
    return fig(
      `Each metre raised adds ${f(m * 9.81)} J near Earth’s surface. The gold arrow points up the lift shaft.`,
      box(128, 14, 166, 233, ink, edge),
      repeat(10, (i) => line(132, 225 - i * 19, 153, 225 - i * 19, soft, 2)),
      box(169, y - 27, 105, 27, dim, mint),
      text(221, y - 14, m + " kg", mint, 20),
      line(221, 15, 221, y - 27, soft, 3),
      arrow(327, 225, 327, y, gold, 5),
      text(354, (y + 225) / 2, h + " m", gold, 23, "start"),
      line(142, 225, 304, 225, edge, 3),
      text(305, 255, "Reference level", soft),
    );
  },
  power(e, t, r) {
    return fig(
      "Eighty percent of the incoming energy becomes useful output. Time changes the power for this transfer, while the energy split stays fixed.",
      text(45, 49, "Input", blue, 23, "start"),
      text(555, 49, e + " J", blue, 23, "end"),
      band(45, 91, 510, blue, 28),
      line(300, 112, 300, 129, soft),
      band(45, 152, 407, mint, 28),
      band(457, 152, 98, gold, 28),
      text(247, 195, f(0.8 * e) + " J useful", mint),
      text(501, 195, f(0.2 * e) + " J", gold),
      text(300, 241, `${f(r)} W over ${t} s`, white),
    );
  },
  spring(k, s, r) {
    const x = 160 + s * 390;
    return fig(
      `Stretching by ${f(s * 100)} cm requires a final force of ${f(k * s)} N. The average pull is half as large for a slow stretch from equilibrium.`,
      box(49, 44, 28, 162, edge),
      spring(77, 129, x, mint, 10, 9 + k * 0.105),
      box(x, 100, 49, 58, dim, gold),
      line(160, 48, 160, 222, soft, 2, "6 6"),
      text(160, 26, "Rest", soft),
      measure(160, 207, x, blue),
      text((160 + x) / 2, 243, f(s * 100) + " cm", blue),
      text(435, 45, k + " N/m", mint),
    );
  },
  collision(m, v, r) {
    return fig(
      `The same momentum, ${m * v} kg·m/s, is shared by both carts after latching. The velocity arrows use the same scale.`,
      text(12, 42, "Before", soft, 22, "start"),
      cart(151, 108),
      cart(500, 108, blue),
      arrow(182, 91, 182 + 29 * v, 91, gold, 5),
      text(151, 43, m + " kg", mint),
      text(500, 43, "2 kg", blue),
      line(35, 131, 565, 131, edge),
      text(22, 172, "After", soft, 22, "start"),
      cart(153, 232),
      cart(226, 232, blue),
      arrow(270, 214, 270 + 29 * r, 214, gold, 5),
      line(35, 254, 565, 254, edge),
      text(386, 172, f(r) + " m/s", gold),
    );
  },
  impulse(p, t, r) {
    const x = 139 + 4.6 * t,
      y = 216 - 0.193 * p;
    return fig(
      "One possible triangular pulse with the specified peak and duration. Moving the peak sideways does not change the area.",
      base(139, 216, 570, 24),
      poly(
        [
          [139, 216],
          [(x + 139) / 2, y],
          [x, 216],
        ],
        "#38d5c344",
        mint,
        3,
      ),
      line(139, y, (x + 139) / 2, y, gold, 2, "6 6"),
      point((x + 139) / 2, y),
      text(122, y, p + " N", gold, 23, "end"),
      text(x, 247, t + " ms", mint),
      measure(139, 222, x, edge),
    );
  },
  restitution(h, e, r) {
    const a = 220 - h * 20,
      b = 220 - r * 20;
    return fig(
      `The rebound keeps ${f(e * 100)}% of the vertical speed and ${f(100 * e * e)}% of the height. Horizontal separation is for clarity.`,
      line(54, 234, 546, 234, edge, 5),
      line(135, a, 135, 220, blue, 3, "7 7"),
      arrow(173, a, 173, 220, blue),
      circle(135, a, 13, blue),
      circle(135, 220, 12, dim, blue),
      arrow(423, 220, 423, b, gold),
      circle(462, 220, 12, dim, gold),
      circle(462, b, 13, gold),
      text(203, a, h + " m", blue, 23, "start"),
      text(387, b, f(r) + " m", gold, 23, "end"),
      text(137, 255, "Drop", blue),
      text(459, 255, "Rebound", gold),
    );
  },
};
