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
  curve,
  point,
  measure,
  waveform,
  base,
  band,
} from "./ink.js";
export default {
  drift(a, b, r) {
    const d = 26 * Math.sqrt(a),
      k = b * 10;
    return fig(
      `The circular end has area ${a} mm². Horizontal arrows show the average carrier motion. More area or faster drift means more charge passes per second.`,
      box(114, 140 - d, 364, 2 * d, dim, "none", 0),
      ellipse(114, 140, d * 0.45, d, blue, 3, dim),
      line(114, 140 - d, 478, 140 - d, blue),
      line(114, 140 + d, 478, 140 + d, blue),
      ellipse(478, 140, d * 0.45, d, mint, 3, "#0d2338"),
      repeat(3, (j) =>
        repeat(2, (i) =>
          arrow(
            171 + i * 130,
            140 + (j - 1) * d * 0.61,
            171 + i * 130 + k,
            140 + (j - 1) * d * 0.61,
            gold,
            4,
          ),
        ),
      ),
      text(300, 28, b + " × 10⁻⁴ m/s", gold),
      text(300, 249, r.toFixed(2) + " A", mint),
    );
  },
  resistivity(l, a, r) {
    const d = 20 * Math.sqrt(a),
      w = 42 * l,
      x = 300 - w / 2;
    return fig(
      "The wire’s diameter grows with the square root of its cross-sectional area. A longer wire places more resistance in series.",
      box(x, 139 - d, w, 2 * d, "#613f2b", "none", 0),
      ellipse(x, 139, d * 0.45, d, gold, 3, "#643e2a"),
      line(x, 139 - d, x + w, 139 - d, gold),
      line(x, 139 + d, x + w, 139 + d, gold),
      ellipse(x + w, 139, d * 0.45, d, gold, 3, "#bc7745"),
      measure(x, 51, x + w, soft),
      text(300, 25, l + " m", white),
      text(300, 241, a + " mm² cross section", gold),
    );
  },
  "band-gap"(g, _, r) {
    const y = 207 - 85 * g;
    return fig(
      "The shortest vertical arrow connecting the two band edges shows the energy gap. A photon right at threshold supplies just this difference in the ideal direct-gap model.",
      box(70, 207, 463, 41, "#15483d", mint),
      box(70, y - 30, 463, 30, "#163a5c", blue),
      text(300, y - 15, "Conduction band", blue, 20),
      text(300, 227, "Valence band", mint, 21),
      point(208, 207, white),
      arrow(208, 198, 208, y, gold, 5),
      text(339, (207 + y) / 2, g + " eV", gold, 26),
      waveform(40, (207 + y) / 2, 151, 13, 4, gold),
    );
  },
  diodes(a, b, r) {
    const y = (v) => 220 - (179 * Math.expm1(v / 25)) / Math.expm1(90 / 25);
    return fig(
      `The current axis runs from zero to ${f(a * Math.expm1(90 / 25))} nA for this saturation current. The exponential curve steepens rapidly with bias.`,
      base(55, 220, 562, 21),
      curve((t) => [55 + 480 * t, y(90 * t)], mint),
      line(55 + (b * 480) / 90, 220, 55 + (b * 480) / 90, y(b), gold, 2, "5 5"),
      point(55 + (b * 480) / 90, y(b)),
      text(55 + (b * 480) / 90, 250, b + " mV", gold),
      text(190, 43, f(r) + " nA", mint),
    );
  },
  photodiode(a, b, r) {
    return fig(
      "The incoming beam and detector current use separate scales. Changing responsivity alters the conversion without changing incident power.",
      repeat(Math.round(b / 10), (i) =>
        arrow(
          44,
          140 + (i - (b / 10 - 1) / 2) * 19,
          224,
          140 + (i - (b / 10 - 1) / 2) * 19,
          gold,
          3,
        ),
      ),
      box(257, 56, 71, 168, "#173450", blue, 9, 3),
      repeat(5, (i) => line(269, 85 + i * 28, 316, 85 + i * 28, blue, 4)),
      arrow(329, 140, 329 + 2.9 * r, 140, mint, 6),
      text(130, 30, b + " µW", gold),
      text(440, 82, f(r) + " µA", mint),
      text(293, 252, a + " A/W", soft),
    );
  },
  bridge(a, b, r) {
    const y = 221 - (172 * b) / (a + b);
    return fig(
      "Two voltage rulers span the same supply. Subtract the fixed midpoint on the right from the sensing voltage on the left. At balance, both dots line up.",
      ...[178, 420].map((x, i) => {
        const h = i ? 135 : y,
          c = i ? gold : mint;
        return (
          line(x, 49, x, 221, edge, 10) +
          line(x, 221, x, h, c, 10) +
          point(x, h, c, 10) +
          text(x, 25, i ? "Reference" : "Sensor", c) +
          text(x, 250, i ? "2 V" : f(r + 2) + " V", c)
        );
      }),
      line(178, y, 420, 135, soft, 2, "7 7"),
      text(85, 49, "4 V", soft),
      text(85, 221, "0 V", soft),
    );
  },
  amplifier(a, b, r) {
    return fig(
      `A fraction 1 / ${f(r)} of the output returns to the inverting input. The diagram assumes linear operation and an ideal amplifier.`,
      poly(
        [
          [207, 30],
          [207, 164],
          [355, 97],
        ],
        dim,
        blue,
        3,
      ),
      text(229, 69, "+", mint, 24),
      text(229, 130, "−", gold, 24),
      arrow(66, 69, 206, 69, mint),
      text(100, 34, "Input", mint),
      line(355, 97, 518, 97, blue),
      text(469, 61, "Output", blue),
      path(
        [
          [207, 130],
          [145, 130],
          [145, 198],
          [436, 198],
          [436, 97],
        ],
        soft,
        3,
      ),
      point(436, 97),
      box(250, 178, 92, 40, dim, gold),
      text(296, 198, a + " kΩ", gold, 21),
      line(145, 198, 39, 198, soft),
      box(58, 179, 68, 38, dim, blue),
      text(92, 198, b + " kΩ", blue, 20),
      line(39, 174, 39, 222, soft),
      line(30, 182, 30, 214, soft),
      point(145, 198),
      text(300, 252, "Gain   " + f(r) + " V/V", white, 22),
    );
  },
  switching(c, h, r) {
    const n = h / 100;
    return fig(
      `Each high pulse represents a full charge and discharge. Over 10 ns there are ${n} charging events. Each one draws ${f(c * 1.2 ** 2)} pJ from the supply.`,
      line(61, 175, 543, 175, edge),
      path(
        [
          [61, 175],
          ...Array.from({ length: n }, (_, i) => {
            const x = 61 + (i * 480) / n;
            return [
              [x, 59],
              [x + 240 / n, 59],
              [x + 240 / n, 175],
              [x + 480 / n, 175],
            ];
          }).flat(),
        ],
        mint,
        4,
      ),
      repeat(n, (i) => point(61 + (480 * i) / n, 59, gold, 6)),
      text(300, 27, "1.2 V", mint),
      measure(61, 203, 541, soft),
      text(300, 243, `10 ns  ·  ${f(r, 3)} mW`, gold),
    );
  },
};
