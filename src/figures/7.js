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
  f,
  repeat,
  fig,
  line,
  circle,
  box,
  text,
  arrow,
  curve,
  point,
  measure,
  base,
  band,
} from "./ink.js";
export default {
  temperature(t, _, r) {
    const y = 222 - 1.6 * t;
    return fig(
      "The scales have identical spacing. Zero Celsius lines up with 273.15 kelvin. Moving one division on either scale changes both readings by ten.",
      line(305, 42, 305, 229, edge, 25),
      line(305, 228, 305, y, gold, 14),
      circle(305, 234, 19, gold, ink, 3),
      repeat(
        11,
        (i) =>
          line(252, 222 - 16 * i, 286, 222 - 16 * i, soft, 2) +
          line(324, 222 - 16 * i, 358, 222 - 16 * i, soft, 2),
      ),
      text(168, 23, "Celsius", mint),
      text(447, 23, "Kelvin", blue),
      line(244, y, 364, y, gold, 3),
      text(166, y, t + " °C", mint),
      text(448, y, f(r) + " K", blue),
      text(171, 222, "0 °C", soft, 20),
      text(446, 222, "273.15 K", soft, 20),
    );
  },
  heating(m, t, r) {
    return fig(
      "Each column represents one kilogram. Each row raises its temperature by one kelvin. Every filled cell accounts for 500 J of absorbed energy.",
      repeat(m, (i) =>
        repeat(t, (j) =>
          box(60 + i * 24, 224 - 22 * j, 21, 19, gold, "none", 3),
        ),
      ),
      measure(60, 253, 60 + m * 24, soft),
      text(439, 63, m + " kg", white, 25),
      text(439, 129, "+" + t + " K", gold, 25),
      text(439, 195, f(r) + " kJ", mint, 28),
    );
  },
  gas(t, v, r) {
    const w = 185 + v * 2.65;
    return fig(
      "The piston position sets the volume. The dots represent a fixed amount of gas. Longer trails suggest faster thermal motion at higher temperature.",
      box(39, 63, w, 155, "#142c43", edge, 7, 3),
      box(40 + w, 63, 18, 155, blue),
      line(58 + w, 140, 562, 140, soft, 13),
      repeat(24, (i) => {
        const x = 68 + ((w - 60) * ((i % 6) + 0.15 * Math.sin(i * 26))) / 5,
          y = 92 + Math.floor(i / 6) * 31 + 7 * Math.cos(i * 47);
        return (
          line(
            x,
            y,
            x + (t / 44) * Math.cos(7 * i),
            y + (t / 44) * Math.sin(7 * i),
            edge,
            3,
          ) + circle(x, y, 5, gold)
        );
      }),
      text(300, 30, `${t} K  ·  ${f(r, 1)} kPa`, gold),
      text(39 + w / 2, 250, v + " L", blue),
    );
  },
  balance(q, w, r) {
    return fig(
      "Use the gas as the system. Heat enters from the left and work leaves on the right. A larger outgoing amount draws on the gas’s internal energy.",
      box(207, 67, 186, 146, dim, soft, 15),
      text(300, 104, "Gas", white),
      text(300, 150, `ΔU = ${r > 0 ? "+" : ""}${r} J`, r < 0 ? pink : mint, 24),
      arrow(199 - q * 1.94, 148, 199, 148, gold, 3 + q / 20),
      arrow(401, 148, 401 + w * 1.94, 148, blue, 3 + w / 20),
      text(103, 77, "Heat in", gold),
      text(497, 77, "Work out", blue),
      text(103, 199, q + " J", gold),
      text(497, 199, w + " J", blue),
    );
  },
  conduction(d, t, r) {
    const w = d * 42,
      x = 300 - w / 2;
    return fig(
      `Steady heat flows from hot to cold. The linear temperature profile has a gradient magnitude of ${f((100 * t) / d)} K/m across the slab.`,
      repeat(36, (i) =>
        box(
          x + (w * i) / 36,
          60,
          w / 36 + 0.45,
          141,
          `hsl(${27 + (188 * i) / 35} 47% 26%)`,
          "none",
          0,
        ),
      ),
      line(x, 60, x, 201, gold, 4),
      line(600 - x, 60, 600 - x, 201, blue, 4),
      line(x, 129 - 7 * t, 600 - x, 129 + 7 * t, white, 4),
      arrow(x, 177, 600 - x, 177, mint, 4),
      measure(x, 224, 600 - x),
      text(300, 250, d + " cm", soft),
      text(300, 30, "Temperature drop   " + t + " K", gold),
    );
  },
  entropy(h, _, r) {
    const w = r * 4.9;
    return fig(
      "For every 100 J drawn from the hot reservoir, the upper limit on work is the mint portion. The rest must pass to the cold reservoir.",
      text(300, 34, "Heat input  ·  " + h + " K", gold),
      band(55, 77, 490, gold, 25),
      arrow(300, 99, 300, 137, soft, 3),
      band(55, 163, w, mint, 30),
      band(55 + w, 163, 490 - w, blue, 30),
      text(143, 209, "Work", mint),
      text(454, 209, "Heat to 200 K", blue),
      text(143, 249, f(r, 1) + " J", mint),
      text(454, 249, f(100 - r, 1) + " J", blue),
    );
  },
  "latent-heat"(m, L, r) {
    const w = 452 * m;
    return fig(
      `Melting proceeds at fixed temperature. Each block represents 0.1 kg absorbing ${L / 10} kJ. The energy per block depends on the latent heat.`,
      base(72, 214, 563, 33),
      line(72, 206, 108, 131, blue, 4),
      line(108, 131, 108 + w, 131, gold, 5),
      line(108 + w, 131, 153 + w, 65, mint, 4),
      repeat(Math.round(m * 10), (i) =>
        box(108 + i * 45.2, 151, 41.2, 26, "#7a5533", gold, 4),
      ),
      text(168, 36, "Temperature", soft),
      text(300, 247, "Heat absorbed →", soft),
      text(108 + w / 2, 104, r + " kJ", gold),
    );
  },
  cooling(d, t, r) {
    const at = (s) => [66 + (480 * s) / 30, 213 - 1.85 * d * Math.exp(-s / 10)];
    return fig(
      "The dashed line is room temperature, 20 °C. The selected point lies on a 30-second cooling curve. Only the excess above ambient decays.",
      base(66, 235, 567, 26),
      line(66, 213, 548, 213, soft, 2, "6 6"),
      curve((s) => at(30 * s), mint, 4),
      line(...at(t), 66 + 16 * t, 213, edge, 2, "7 5"),
      point(...at(t)),
      text(446, 46, f(r, 1) + " °C", gold, 26),
      text(446, 86, "after " + t + " s", soft),
      text(344, 255, "0 to 30 seconds", soft, 21),
    );
  },
};
