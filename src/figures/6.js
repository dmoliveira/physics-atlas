import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  ink,
  rad,
  f,
  repeat,
  pt,
  fig,
  line,
  circle,
  ring,
  ellipse,
  box,
  text,
  path,
  arrow,
  vector,
  arc,
  point,
  measure,
  waveform,
} from "./ink.js";
export default {
  reflection(a, _, r) {
    const y = 189 - 248 * Math.tan(a * rad);
    return fig(
      "The incident and reflected rays make equal angles with the surface normal. At a shallow grazing angle, both rays stay close to the mirror.",
      line(38, 189, 562, 189, white, 5),
      repeat(22, (i) => line(55 + i * 23, 193, 42 + i * 23, 208, edge, 3)),
      line(300, 35, 300, 188, soft, 2, "6 6"),
      arrow(52, y, 300, 189, mint, 4),
      arrow(300, 189, 548, y, gold, 4),
      arc(300, 189, 92, 90, 180 - a, mint, 3),
      arc(300, 189, 92, a, 90, gold, 3),
      text(180, 81, r + "°", mint),
      text(420, 81, r + "°", gold),
      text(300, 245, "Flat mirror", soft),
    );
  },
  index(n, _, r) {
    return fig(
      `The frequency stays fixed. Over an equal length, the medium fits ${f(n)} times as many wave cycles as vacuum.`,
      line(300, 33, 300, 242, soft, 2, "5 5"),
      box(301, 64, 261, 154, "#183750", edge, 7),
      line(40, 141, 562, 141, edge),
      waveform(40, 141, 260, 51, 3, blue),
      waveform(300, 141, 260, 51, n * 3, mint),
      text(165, 34, "Vacuum", blue),
      text(427, 34, `Index ${f(n)}`, mint),
      text(162, 246, "c", blue),
      text(430, 246, `${f(r, 1)} million m/s`, mint, 21),
    );
  },
  snell(n, _, r) {
    return fig(
      "The dashed line is normal to the surface. The ray bends towards it when entering higher-index glass. Angles are shown to scale.",
      box(29, 141, 542, 124, "#153851", "none", 10),
      line(30, 140, 570, 140, blue),
      line(301, 12, 301, 269, soft, 2, "5 6"),
      arrow(...pt(301, 140, 140, 120), 301, 140, gold),
      vector(301, 140, 131, r - 90, mint, 4),
      arc(301, 140, 65, 90, 120, gold),
      arc(301, 140, 73, -90, r - 90, mint),
      text(186, 66, "30°", gold),
      text(431, 202, f(r) + "°", mint),
      text(495, 108, "Vacuum", soft),
      text(130, 230, `n = ${n}`, blue),
    );
  },
  critical(n, _, r) {
    return fig(
      "At the critical angle the refracted ray runs along the boundary. Increase the incidence angle further and total internal reflection occurs.",
      box(29, 119, 542, 147, "#153851", "none", 10),
      line(30, 118, 570, 118, blue),
      line(301, 24, 301, 257, soft, 2, "5 6"),
      arrow(...pt(301, 118, 149, -90 - r), 301, 118, gold),
      arrow(301, 118, 536, 118, mint, 5),
      arc(301, 118, 64, -90 - r, -90, gold),
      text(167, 195, f(r) + "°", gold),
      text(434, 83, "90° refraction", mint, 22),
      text(115, 66, "Vacuum", soft),
      text(470, 221, `n = ${n}`, blue),
    );
  },
  lens(a, _, r) {
    const k = Math.min(250 / a, 245 / r),
      x = 300 - a * k,
      u = 300 + r * k,
      h = (84 * r) / a;
    return fig(
      "Two rays from the object tip meet at the inverted image tip. One goes through the centre. The other starts parallel and then passes through the far focus.",
      line(22, 140, 578, 140, edge),
      ellipse(300, 140, 16, 121, blue, 3, "#1a4359"),
      arrow(x, 140, x, 56, mint, 5),
      arrow(u, 140, u, 140 + h, gold, 5),
      path(
        [
          [x, 56],
          [300, 56],
          [u, 140 + h],
        ],
        white,
        2.6,
      ),
      line(x, 56, u, 140 + h, blue, 2.6),
      point(300 - 10 * k, 140, blue, 6),
      point(300 + 10 * k, 140, blue, 6),
      text(Math.max(66, x), 29, "Object", mint),
      text(u, 246, "Image", gold),
    );
  },
  pinhole(a, z, r) {
    const h = a * 10,
      d = z * 3;
    return fig(
      "The rays cross at the pinhole. Sensor depth is magnified here to show the inverted image. The calculation uses the real 20 mm separation.",
      line(20, 140, 555, 140),
      line(444, 25, 444, 130, soft, 8),
      line(444, 150, 444, 253, soft, 8),
      line(498, 48, 498, 232, blue, 5),
      line(444 - d, 140 - h, 498, 140 + r * 9, soft, 2),
      line(444 - d, 140, 498, 140, soft, 2),
      arrow(444 - d, 140, 444 - d, 140 - h, mint),
      arrow(498, 140, 498, 140 + r * 9, gold),
      text(154, 28, `${a} m object`, mint),
      measure(444 - d, 203, 444),
      text(444 - d / 2, 237, z + " m", soft),
      text(469, 29, "Sensor", blue),
      text(489, 255, f(r) + " mm", gold),
    );
  },
  magnification(a, b, r) {
    const h = Math.min(91, 91 / Math.abs(r)),
      k = 2.86;
    return fig(
      "The two triangles meet at the lens centre. The image height is drawn below the axis because the real image is inverted.",
      line(24, 140, 576, 140),
      ellipse(300, 140, 12, 119, blue, 3, "#173854"),
      line(300 - k * a, 140 - h, 300 + k * b, 140 - h * r, soft, 3),
      arrow(300 - k * a, 140, 300 - k * a, 140 - h, mint, 5),
      arrow(300 + k * b, 140, 300 + k * b, 140 - h * r, gold, 5),
      text(151, 230, "Object  " + a + " cm", mint),
      text(448, 50, "Image  " + b + " cm", gold),
    );
  },
  polarisation(I, a, r) {
    const x = 190,
      y = 140,
      n = 94;
    return fig(
      "The incident electric field is horizontal. Its projection onto the filter axis sets the transmitted amplitude. Brightness on the right follows the squared projection.",
      ring(x, y, 112, edge),
      line(...pt(x, y, -108, a), ...pt(x, y, 108, a), soft, 3, "7 6"),
      vector(x, y, n, 0, blue, 5),
      vector(x, y, n * Math.cos(rad * a), a, mint, 6),
      line(x + n, y, ...pt(x, y, n * Math.cos(rad * a), a), gold, 2, "6 4"),
      point(x, y, white, 5),
      circle(452, 133, 63, ink, edge, 3),
      `<g opacity="${r / 90}">${circle(452, 133, 61, gold)}</g>`,
      text(452, 35, "Filter " + a + "°", mint),
      text(452, 233, f(r) + " W/m²", gold),
    );
  },
};
