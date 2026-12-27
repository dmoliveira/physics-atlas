import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  f,
  fig,
  line,
  box,
  text,
  path,
  poly,
  arrow,
  point,
  measure,
  base,
  band,
  bars,
} from "./ink.js";
export default {
  "light-time"(t, _, r) {
    const x = 89 + 0.3 * r;
    return fig(
      `The return pulse covers ${f(2 * r)} m in total. The diagram separates the two paths vertically so you can follow the return trip.`,
      box(48, 69, 41, 153, dim, blue),
      box(x, 58, 14, 175, soft, white, 2),
      arrow(89, 106, x, 106, mint),
      arrow(x, 185, 89, 185, gold),
      text((89 + x) / 2, 69, "Out", mint),
      text((89 + x) / 2, 218, "Back", gold),
      text(300, 29, f(t / 2, 3) + " µs each way", white),
    );
  },
  "lorentz-factor"(b, _, r) {
    const x = 100 + 183 * b,
      y = 227 - 183 / r;
    return fig(
      "The triangle shows half of one tick. The diagonal is the light path in the lab. The horizontal leg is the clock’s travel and the vertical leg is the mirror separation. All three lengths use the same scale.",
      poly(
        [
          [100, 227],
          [x, 227],
          [x, y],
        ],
        "#142d47",
        edge,
      ),
      line(100, 227, x, 227, blue, 5),
      line(x, 227, x, y, mint, 5),
      line(100, 227, x, y, gold, 5),
      point(x, y),
      text(100 + (x - 100) / 2, 254, "β = " + b, blue, 21),
      text(400, 31, "γ = " + f(r, 3), gold),
      text(x + 15, (y + 227) / 2, f(1 / r, 3), mint, 20, "start"),
    );
  },
  dilation(t, _, r) {
    const length = t * 35;
    return fig(
      "The bars compare two descriptions of the same events. Both ticks occur at the lower mirror in the clock’s rest frame. The lab measures a longer interval at 0.6c.",
      text(62, 48, "Clock frame", blue, 23, "start"),
      text(538, 48, t + " µs", blue, 23, "end"),
      band(62, 90, length, blue, 24),
      text(62, 151, "Laboratory", gold, 23, "start"),
      text(538, 151, f(r, 3) + " µs", gold, 23, "end"),
      band(62, 193, 1.25 * length, gold, 24),
      line(62 + length, 69, 62 + length, 219, soft, 2, "6 4"),
      text(300, 251, "Same scale  ·  γ = 1.25", soft, 21),
    );
  },
  length(l, _, r) {
    return fig(
      "Each row is a simultaneous measurement in its own frame. The rod is moving lengthwise at 0.8c relative to the laboratory. Only the longitudinal dimension contracts.",
      text(68, 39, "Rest frame", mint, 23, "start"),
      text(539, 39, l + " m", mint, 23, "end"),
      box(68, 68, l * 4.6, 36, "#1a514f", mint, 4),
      line(68 + l * 4.6, 116, 68 + l * 4.6, 230, soft, 2, "5 5"),
      text(68, 148, "Laboratory", gold, 23, "start"),
      text(539, 148, f(r) + " m", gold, 23, "end"),
      box(68, 177, r * 4.6, 36, "#664b2c", gold, 4),
      arrow(79 + r * 4.6, 195, 174 + r * 4.6, 195, blue, 4),
    );
  },
  addition(a, b, r) {
    return fig(
      "Each ruler ends at light speed. The two component velocities use different reference frames. The last row is the transformed probe velocity in the lab.",
      bars(
        [
          ["Ship in lab", a, blue, a + " c"],
          ["In ship", b, gold, b + " c"],
          ["In lab", r, mint, f(r, 3) + " c"],
        ],
        1,
      ),
    );
  },
  "rest-energy"(e, g, r) {
    const s = 475 / (e * g);
    return fig(
      "The complete bar represents the particle’s total energy in this frame. The rest fraction is 1 / γ and the remaining fraction is kinetic.",
      text(300, 52, `Total   ${e * g} MeV`, white, 27),
      measure(62, 91, 537, soft),
      band(62, 132, e * s, blue, 43),
      band(62 + e * s, 132, r * s, gold, 43),
      text(152, 195, "Rest", blue),
      text(152, 232, e + " MeV", blue),
      text(449, 195, "Kinetic", gold),
      text(449, 232, r + " MeV", gold),
    );
  },
  simultaneity(d, _, r) {
    const w = d * 2.72;
    return fig(
      "Two flashes on the horizontal lab time slice are simultaneous in the lab. The tilted dashed line is the moving frame’s simultaneous slice through flash A. Flash B falls below it.",
      base(72, 225, 555, 21),
      line(111, 182, 536, 182, blue, 3),
      line(111, 182, 381, 182 - 270 * 0.6, gold, 3, "6 6"),
      point(111, 182, white),
      point(111 + w, 182, white),
      text(111, 149, "A", white),
      text(111 + w, 149, "B", white),
      text(210, 36, "Moving slice", gold),
      text(435, 245, "Lab position", soft, 20),
      text(39, 35, "ct", soft, 19),
    );
  },
  interval(t, d, r) {
    const x = 117 + 18 * d,
      y = 233 - 2.28 * t;
    return fig(
      "The events are joined by a timelike path. The horizontal distance is magnified to show the separation. The invariant interval gives the time on the travelling clock.",
      base(117, 233, 372, 24),
      line(117, 233, x, y, mint, 4),
      line(117, y, x, y, soft, 2, "6 5"),
      line(x, y, x, 233, soft, 2, "6 5"),
      point(117, 233, white),
      point(x, y, gold),
      text(102, y, t + " s", soft, 21, "end"),
      text(435, 91, d + " light-seconds", blue, 21),
      text(435, 138, "Proper time", soft),
      text(435, 181, f(r, 3) + " s", gold, 25),
    );
  },
};
