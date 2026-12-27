import {
  mint,
  gold,
  blue,
  pink,
  white,
  soft,
  edge,
  dim,
  tau,
  f,
  fig,
  line,
  box,
  text,
  path,
  poly,
  point,
  curve,
  arrow,
  circle,
  measure,
  repeat,
} from "./ink.js";

export default {
  "cross-product"(a, b, r) {
    const x = 94,
      y = 224,
      s = 16;
    const u = [x + a * s, y - b * s],
      v = [x + 2 * s, y - s];
    return fig(
      `The two arrows span a parallelogram with signed area ${r}. ${r === 0 ? "The vectors are parallel, so the cross product vanishes." : "The normal points " + (r > 0 ? "out of the page." : "into the page.")}`,
      line(50, y, 324, y, edge, 2),
      line(x, 238, x, 40, edge, 2),
      poly([[x, y], u, [u[0] + 2 * s, u[1] - s], v], "#1a4045", soft, 2),
      arrow(x, y, ...u, mint),
      arrow(x, y, ...v, gold),
      text(423, 42, `a = (${a}, ${b}, 0)`, mint, 22),
      text(423, 92, "b = (2, 1, 0)", gold, 22),
      text(423, 142, `Signed area  ${r}`, white, 20),
      circle(424, 202, 24, dim, blue, 2),
      r === 0
        ? text(424, 203, "0", blue, 21)
        : r > 0
          ? point(424, 202, blue, 7)
          : line(414, 192, 434, 212, blue, 4) +
            line(414, 212, 434, 192, blue, 4),
      text(
        423,
        251,
        r === 0 ? "Parallel" : r > 0 ? "Out of page" : "Into page",
        soft,
        19,
      ),
    );
  },
  "wave-medium"(index, frequency, wavelength) {
    const period = 2400 / frequency;
    const wave = (n, y, colour) =>
      line(54, y, 534, y, edge, 2) +
      curve(
        (t) => [54 + 480 * t, y - 30 * Math.cos((tau * t * 480 * n) / period)],
        colour,
        3,
        1200,
      );
    return fig(
      `The traces show six centimetres of each wave. Both oscillate ${frequency} billion times per second. In the medium, the wavelength shrinks by the refractive index ${index}, to ${f(wavelength, 3)} centimetres.`,
      text(55, 29, `Vacuum  ${f(30 / frequency)} cm`, blue, 20, "start"),
      wave(1, 82, blue),
      text(55, 143, `Medium  n = ${index}`, gold, 20, "start"),
      wave(index, 194, gold),
      text(300, 252, `${frequency} GHz · λ = ${f(wavelength, 3)} cm`, mint, 20),
    );
  },
  "plane-wave"(e, n, b) {
    const X = (t) => 65 + 464 * t;
    const y = 139;
    const field = (t) => Math.sin(tau * t * 2);
    const electric = (t) => [X(t), y - 72 * field(t)];
    const magnetic = (t) => [X(t) + 29 * field(t), y + 28 * field(t)];
    return fig(
      `The electric and magnetic peaks occur together. The arrows show perpendicular field components of ${e} volts per metre and ${f(b, 3)} microteslas, drawn on separate scales.`,
      text(300, 24, `Lossless medium · n = ${n}`, white, 20),
      arrow(49, y, 560, y, soft, 2),
      repeat(
        13,
        (i) =>
          line(X(i / 12), y, ...electric(i / 12), blue, 1.5) +
          line(X(i / 12), y, ...magnetic(i / 12), gold, 1.5),
      ),
      curve(electric, blue, 3),
      curve(magnetic, gold, 3),
      text(142, 244, `E₀ = ${e} V/m`, blue, 21),
      text(436, 244, `B₀ = ${f(b, 3)} µT`, gold, 21),
    );
  },
  "em-intensity"(field, area, p) {
    const w = 44 * Math.sqrt(area);
    return fig(
      `The incoming wave crosses ${area} square metres at normal incidence. The average power through the area is ${f(p, 3)} W and grows with the square of the electric amplitude.`,
      text(300, 26, `Peak field  ${field} V/m`, blue, 22),
      poly(
        [
          [375, 125 - w / 2],
          [432, 143 - w / 2],
          [432, 143 + w / 2],
          [375, 125 + w / 2],
        ],
        "#226168",
        mint,
        3,
      ),
      repeat(5, (i) => arrow(84, 85 + i * 24, 396, 85 + i * 24, gold, 3)),
      text(508, 134, `${area} m²`, mint, 21),
      text(300, 247, `Through the surface  ${f(p, 3)} W`, white, 21),
    );
  },
  "light-pressure"(area, intensity, r) {
    return fig(
      `The incident beam delivers ${intensity * area} watts to the mirror. Reversing the light momentum transfers ${f(r)} micronewtons of force to the surface.`,
      text(300, 24, `${intensity} W/m² · ${area} m²`, white, 22),
      box(351, 50, 18, 154, blue, soft, 2),
      repeat(9, (i) => line(370, 57 + i * 17, 389, 47 + i * 17, edge, 3)),
      arrow(60, 93, 344, 93, gold, 6),
      arrow(344, 163, 60, 163, blue, 6),
      text(182, 68, "Incident", gold, 19),
      text(182, 195, "Reflected", blue, 19),
      arrow(370, 128, 410 + Math.min(115, r * 2), 128, mint, 6),
      text(462, 164, `${f(r)} µN`, mint, 21),
      text(300, 248, `Beam power  ${intensity * area} W`, white, 21),
    );
  },
  "line-delay"(length, speed, r) {
    const end = 110 + 46 * length;
    return fig(
      `The cable is ${length} metres long. At ${speed} times ten million metres per second the one-way delay is ${f(r)} ns. A returning echo takes twice as long.`,
      text(300, 27, `Propagation speed  ${speed} × 10⁷ m/s`, white, 21),
      box(85, 95, end - 85, 55, dim, edge, 4),
      box(51, 79, 42, 88, blue),
      box(end - 3, 79, 31, 88, gold),
      arrow(98, 123, end - 10, 123, mint, 5),
      measure(90, 176, end, soft),
      text((90 + end) / 2, 201, `${length} m`, soft, 20),
      text(300, 249, `One-way delay  ${f(r)} ns`, mint, 22),
    );
  },
  "reflection-coefficient"(z, load, r) {
    const pulse = (start, base, amplitude, colour) =>
      path(
        [
          [start, base],
          [start + 50, base],
          [start + 50, base - amplitude],
          [start + 125, base - amplitude],
          [start + 125, base],
          [start + 215, base],
        ],
        colour,
        4,
      );
    return fig(
      `An incident voltage pulse reaches a ${load} ohm load on a ${z} ohm line. The returning pulse is ${r < 0 ? "inverted" : r > 0 ? "positive" : "absent"} with a signed ratio of ${f(r, 3)}.`,
      text(300, 25, `Line  ${z} Ω · Load  ${load} Ω`, white, 21),
      line(52, 143, 548, 143, edge, 2),
      pulse(52, 143, 67, blue),
      pulse(325, 143, 67 * r, gold),
      text(158, 216, "Incident", blue, 20),
      text(433, 216, "Return", gold, 20),
      text(300, 253, `Γ = ${f(r, 3)}`, mint, 21),
    );
  },
  vswr(max, min, r) {
    const height = 75;
    // Add an incident and a reflected sinusoid. At a voltage maximum
    // their phasors are in phase. A quarter wavelength away they oppose.
    const amplitude = (t) =>
      Math.hypot(Math.cos(tau * t), (min / max) * Math.sin(tau * t));
    const Y = (t) => 141 - height * amplitude(t);
    return fig(
      `The standing wave varies between ${min} and ${max} volts in amplitude. Their ratio is ${f(r)}. The two curves bound the instantaneous voltage.`,
      text(300, 25, `Vmax = ${max} V · Vmin = ${min} V`, white, 21),
      line(60, 141, 540, 141, edge, 2),
      curve((t) => [60 + 480 * t, Y(t)], gold, 3),
      curve((t) => [60 + 480 * t, 282 - Y(t)], gold, 3),
      curve((t) => [60 + 480 * t, 141 - height * Math.cos(tau * t)], mint, 3),
      point(60, Y(0), blue),
      point(180, Y(0.25), pink),
      text(300, 252, `Standing wave ratio  ${f(r)}`, mint, 21),
    );
  },
};
