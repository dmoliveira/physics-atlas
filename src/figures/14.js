import {
  mint,
  gold,
  blue,
  lilac,
  white,
  soft,
  edge,
  dim,
  rad,
  tau,
  f,
  pt,
  fig,
  line,
  circle,
  ring,
  box,
  text,
  arrow,
  curve,
  arc,
  point,
  measure,
  cart,
  spring,
  waveform,
  base,
} from "./ink.js";
export default {
  restoring(k, s, r) {
    const x = 235 + s * 28;
    return fig(
      "Stretch to the right and the restoring force points left. The long dashed line marks the position of the block’s centre with no stretch.",
      box(40, 77, 18, 112, edge),
      spring(58, 132, x - 31, mint, 11, 11 + k * 0.12),
      box(x - 31, 98, 62, 68, dim, blue),
      line(235, 27, 235, 224, soft, 2, "6 6"),
      arrow(x, 70, x - 32 * Math.abs(r), 70, gold, 5),
      measure(235, 212, x, blue),
      text((235 + x) / 2, 248, `+${s} cm`, blue),
      text(x, 34, f(r) + " N", gold),
    );
  },
  "natural-frequency"(m, k, r) {
    return fig(
      `The trace shows free motion over two seconds. At ${f(r)} rad/s, one cycle takes ${f(tau / r)} s. The starting amplitude is arbitrary.`,
      box(40, 67, 20, 120, edge),
      spring(60, 127, 219, mint, 9, 10 + k * 0.12),
      box(219, 127 - m * 4 - 14, 66, 28 + m * 8, dim, blue),
      text(252, 127, m + " kg", white, 20),
      line(318, 126, 557, 126, edge),
      waveform(318, 126, 239, 62, (2 * r) / tau, gold, Math.PI / 2),
      measure(318, 214, 557, soft),
      text(431, 244, "2 s", soft),
      text(145, 221, k + " N/m", mint),
    );
  },
  shm(a, b, r) {
    const R = 12 * a,
      [x, y] = pt(202, 140, R, b);
    return fig(
      "Project uniform circular motion onto the horizontal diameter. The moving point and its shadow share the same horizontal coordinate.",
      ring(202, 140, R, edge),
      line(80, 140, 324, 140),
      line(202, 19, 202, 260),
      line(202, 140, x, y, mint, 4),
      line(x, y, x, 140, soft, 2, "4 6"),
      line(202, 140, x, 140, gold, 5),
      point(x, y, mint, 9),
      point(x, 140, gold, 8),
      text(455, 78, a + " cm radius", mint),
      text(455, 136, b + "° phase", white),
      text(455, 194, "x = " + f(r) + " cm", gold),
    );
  },
  pendulum(l, g, r) {
    const ln = 45 + 166 * l;
    return fig(
      "The extreme positions are 10° either side of vertical. A longer pendulum takes more time per swing. Stronger gravity shortens the period.",
      line(115, 37, 308, 37, edge, 8),
      arc(210, 37, ln, -100, -80, gold, 4),
      line(210, 37, ...pt(210, 37, ln, -100), soft, 2, "6 5"),
      line(210, 37, ...pt(210, 37, ln, -80), mint, 4),
      circle(...pt(210, 37, ln, -80), 15, mint),
      point(210, 37, white),
      text(431, 68, `L = ${l} m`, mint),
      arrow(385, 113, 385, 113 + 12 * g, gold),
      text(410, 129, `${g} m/s²`, gold, 22, "start"),
      text(451, 244, `${f(r)} s per cycle`, white, 22),
    );
  },
  damping(a, b, r) {
    const h = (t) => 11 * a * Math.exp(-b * t);
    return fig(
      "The two dashed curves bound the displacement. The marked value is the envelope after 2 s. The oscillation frequency is illustrative.",
      line(52, 140, 545, 140),
      curve(
        (t) => [52 + 488 * t, 140 - h(t) * Math.cos(tau * 3 * t)],
        mint,
        4,
        230,
      ),
      ...[1, -1].map((s) =>
        curve((t) => [52 + 488 * t, 140 + s * h(t)], gold, 2.5, 100, "7 6"),
      ),
      point(540, 140 - h(1)),
      text(52, 258, "0 s", soft),
      text(540, 258, "2 s", soft),
      text(300, 24, "Envelope   " + f(r) + " cm", gold, 21),
    );
  },
  "critical-damping"(k, m, r) {
    const w = Math.sqrt(k / m);
    return fig(
      "Released from rest at the same positive offset. Critical damping returns towards equilibrium without crossing it. The lighter damping curve oscillates.",
      base(55, 184, 560, 24),
      curve(
        (t) => [
          55 + 487 * t,
          184 - 141 * (1 + 2 * w * t) * Math.exp(-2 * w * t),
        ],
        mint,
        4,
      ),
      curve(
        (t) => {
          const u = 2 * w * t,
            s = Math.sqrt(0.96);
          return [
            55 + 487 * t,
            184 -
              141 *
                Math.exp(-u * 0.2) *
                (Math.cos(s * u) + (0.2 * Math.sin(s * u)) / s),
          ];
        },
        lilac,
        3,
        200,
        "6 6",
      ),
      text(455, 34, "Critical", mint),
      text(455, 70, "20% of critical", lilac, 22),
      text(518, 251, "2 s", soft),
    );
  },
  resonance(a, b, r) {
    const A = r * 2.14;
    return fig(
      "At the natural frequency, displacement lags the sinusoidal force by a quarter cycle in this damped model. Both traces use their own vertical scales.",
      line(133, 66, 548, 66),
      line(133, 176, 548, 176),
      text(75, 66, "Force", gold),
      text(75, 176, "Position", mint, 21),
      waveform(133, 66, 415, a * 4.3, 2, gold),
      waveform(133, 176, 415, A, 2, mint, -Math.PI / 2),
      line(184.875, 23, 184.875, 251, soft, 2, "4 7"),
      point(184.875, 176, mint),
      point(184.875, 66 - a * 4.3, gold),
    );
  },
  modes(k, c, r) {
    return fig(
      `Moving each cart by the same distance in opposite directions changes the middle spring’s length twice as much. Each cart feels an effective stiffness of ${k + 2 * c} N/m.`,
      box(25, 91, 13, 118, edge),
      box(562, 91, 13, 118, edge),
      spring(38, 153, 145, blue, 6, 8 + k),
      spring(455, 153, 562, blue, 6, 8 + k),
      spring(219, 153, 381, mint, 9, 8 + c),
      cart(182, 154),
      cart(418, 154),
      arrow(182, 77, 120, 77, gold),
      arrow(418, 77, 480, 77, gold),
      text(90, 229, k + " N/m", blue),
      text(300, 229, c + " N/m", mint),
      text(510, 229, k + " N/m", blue),
      text(300, 34, f(r) + " rad/s", white),
    );
  },
};
