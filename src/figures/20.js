import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  ink,
  f,
  repeat,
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
  curve,
  point,
  measure,
  star,
  world,
  base,
} from "./ink.js";
export default {
  parallax(p, _, r) {
    const d = p * 0.81;
    return fig(
      "Two opposite observing positions give two apparent directions. The full apparent shift is twice the parallax angle. The tiny angles are exaggerated.",
      line(294 - d, 59, 294 + d, 59, soft),
      star(294 - d, 59, 10),
      star(294 + d, 59, 10),
      measure(294 - d, 27, 294 + d, white),
      line(180, 215, 294 + d, 59, blue, 2, "6 6"),
      line(408, 215, 294 - d, 59, mint, 2, "6 6"),
      ellipse(294, 215, 114, 24, edge, 2),
      star(294, 215, 17),
      world(180, 215, 10),
      world(408, 215, 10),
      text(86, 80, 2 * p + " mas", gold, 21),
      text(488, 151, f(r, 1) + " pc", mint, 21),
      text(294, 257, "Six months apart", soft, 20),
    );
  },
  luminosity(l, d, r) {
    const R = 11.8 * d;
    return fig(
      "A slice through the spherical wavefront. The same emitted power crosses larger spheres. The highlighted detector intercepts a smaller share as distance grows.",
      ring(190, 141, R, blue, 2, "4 6"),
      repeat(16, (i) => vector(190, 141, R, i * 22.5, gold, 2)),
      star(190, 141, 11 + l / 160),
      line(190 + R, 129, 190 + R, 153, mint, 7),
      text(443, 77, l + " W source", gold),
      text(443, 138, d + " m radius", blue),
      text(443, 199, f(r, 3) + " W/m²", mint),
    );
  },
  wien(l, _, r) {
    const at = (t) => {
      const w = 40 + 1760 * t,
        x = l / w;
      return [
        60 + 487 * t,
        224 - (166 * x ** 5 * Math.expm1(4.965114)) / Math.expm1(4.965114 * x),
      ];
    };
    return fig(
      "The curve shows blackbody spectral radiance per unit wavelength, normalised to its own peak. The marker shifts towards shorter wavelengths as temperature rises.",
      base(60, 224, 561, 28),
      curve(at, gold, 4, 360),
      line(
        60 + (487 * (l - 40)) / 1760,
        224,
        ...at((l - 40) / 1760),
        soft,
        2,
        "5 6",
      ),
      point(...at((l - 40) / 1760), mint, 8),
      text(442, 43, f(r, 0) + " K", mint, 26),
      text(300, 254, "40 to 1,800 nm", soft, 20),
    );
  },
  "stellar-radius"(a, b, r) {
    return fig(
      "Star radii are to scale. The two output factors multiply. A cooler surface can offset a much greater radiating area. Colour is illustrative.",
      star(67, 135, 10),
      star(249, 135, a * 10),
      text(66, 205, "R₀", gold, 22),
      text(248, 262, a + " R₀", gold, 21),
      text(464, 49, "Area × " + a * a, mint, 22),
      text(464, 110, "T⁴ × " + f(b ** 4, 4), blue, 22),
      line(380, 145, 551, 145),
      text(464, 188, "Luminosity", soft),
      text(464, 228, "× " + f(r, 4), gold, 26),
    );
  },
  magnitudes(q, _, r) {
    return fig(
      "Disk area encodes received flux. The brighter source has the lower magnitude. The picture conveys brightness ratio, not the angular size of a star.",
      circle(90, 137, 10, gold),
      circle(294, 137, 10 * Math.sqrt(q), gold),
      text(90, 247, "1×", soft),
      text(294, 247, q + "×", gold),
      text(492, 94, "Δm", soft, 24),
      text(492, 147, f(r, 3), mint, 26),
      text(492, 191, "mag", soft, 22),
    );
  },
  transit(p, _, r) {
    const y = 81 + p * 12;
    return fig(
      "The planet and uniform stellar disk use the calculated radius ratio. To the right is a schematic transit signal with a depth proportional to blocked light. Timing is illustrative.",
      circle(137, 138, 108, gold),
      circle(137, 138, (108 * r) / 100, ink, white, 1),
      line(286, 81, 558, 81, soft, 2, "5 6"),
      path(
        [
          [286, 81],
          [339, 81],
          [361, y],
          [475, y],
          [497, 81],
          [558, 81],
        ],
        mint,
        4,
      ),
      text(418, 40, "Starlight", mint),
      text(418, 235, f(p) + "% dip", gold),
    );
  },
  redshift(w, _, r) {
    const x = 55 + (490 * (w - 350)) / 400;
    return fig(
      "The marker follows one spectral line on the same wavelength scale before and after a shift. Colour is a guide only. The fractional shift is measured relative to 500 nm.",
      ...[126, 221].map((y, i) => {
        const u = i ? x : 238.75;
        return (
          repeat(160, (j) =>
            box(
              55 + j * 3.0625,
              y - 32,
              3.3,
              45,
              `hsl(${269 - 1.68 * j} 58% 44%)`,
              "none",
              0,
            ),
          ) +
          box(u - 5, y - 32, 10, 45, ink, "none", 0) +
          line(u, y - 46, u, y - 35, white, 3) +
          text(300, y - 63, i ? w + " nm observed" : "500 nm rest", white, 22)
        );
      }),
    );
  },
  hubble(d, _, r) {
    const h = d * 4.5;
    return fig(
      "The equally spaced markers represent comoving locations in the linear expansion model. Their recession arrows grow in proportion to distance. The gold marker is the selected galaxy.",
      line(65, 184, 545, 184, edge),
      world(65, 184, 14),
      repeat(5, (i) => {
        const x = 65 + 90 * (i + 1);
        return (
          point(x, 184, blue) + arrow(x, 169, x, 169 - 25 * (i + 1), blue, 4)
        );
      }),
      arrow(65 + h, 184, 65 + h, 184 - d * 1.25, gold, 5),
      point(65 + h, 184, gold, 8),
      text(182, 30, f(r, 0) + " km/s", gold),
      measure(65, 219, 65 + h, gold),
      text(300, 250, d + " Mpc", soft, 22),
    );
  },
};
