import {
  mint,
  gold,
  blue,
  lilac,
  white,
  soft,
  edge,
  dim,
  f,
  repeat,
  fig,
  line,
  circle,
  ellipse,
  box,
  text,
  path,
  arrow,
  vector,
  curve,
  arc,
  point,
  measure,
  waveform,
  base,
  band,
} from "./ink.js";
export default {
  photon(l, _, r) {
    const w = (500 * l) / 2600;
    return fig(
      "A spatial trace of an electromagnetic wave. The highlighted distance is one vacuum wavelength. The amplitude is fixed so the changing separation of crests is easy to see.",
      line(45, 149, 545, 149),
      waveform(45, 149, 500, 65, 2600 / l, mint, Math.PI / 2),
      measure(45, 57, 45 + w, gold),
      text(45 + w / 2, 27, l + " nm", gold, 22),
      text(300, 249, `Energy per photon   ${f(r, 3)} eV`, white),
    );
  },
  photoelectric(e, _, r) {
    const h = 48 * e;
    return fig(
      "Energy accounting for the fastest emitted electron. The blue part pays the work function. The rest appears as kinetic energy.",
      text(53, 37, "Incident photon", soft, 22, "start"),
      text(545, 37, e + " eV", white, 22, "end"),
      band(53, 82, h, mint, 30),
      arrow(95, 104, 95, 139, soft),
      band(53, 166, 96, blue, 31),
      band(149, 166, 48 * r, gold, 31),
      text(136, 215, "Work function", blue, 22),
      text(136, 248, "2 eV", blue),
      text(426, 215, "Kinetic energy", gold, 22),
      text(426, 248, f(r) + " eV", gold),
    );
  },
  "matter-wave"(p, _, r) {
    return fig(
      "A real part of a plane wave across a 600 pm window. Increasing the momentum compresses the wave pattern. Its amplitude is illustrative.",
      line(45, 137, 555, 137, edge),
      waveform(45, 137, 510, 70, 600 / r, lilac),
      measure(45, 230, 555, blue),
      text(300, 251, "600 pm", blue, 21),
      text(300, 29, "λ = " + f(r, 1) + " pm", lilac),
    );
  },
  born(a, _, r) {
    const w = 209 * a;
    return fig(
      "A square of side one represents unit probability. The inner square’s side is the real amplitude and its area is the outcome probability.",
      box(62, 34, 209, 209, dim, soft, 1),
      box(62, 243 - w, w, w, "#2d8475", mint, 1),
      text(433, 74, "Amplitude", soft),
      text(433, 111, a, mint, 29),
      text(433, 172, "Probability", soft),
      text(433, 211, f(r) + "%", gold, 29),
    );
  },
  well(e, n, r) {
    const y = (k) => 226 - 183 * (k / n) ** 2;
    return fig(
      `State ${n} contains ${n} half wavelengths. The right-hand ladder shows the first ${n} energy levels on a scale set by the highlighted state. Wave amplitude is arbitrary.`,
      path(
        [
          [41, 48],
          [41, 224],
          [317, 224],
          [317, 48],
        ],
        soft,
        5,
      ),
      line(41, 139, 317, 139),
      waveform(41, 139, 276, 66, n / 2, lilac),
      repeat(n, (i) =>
        line(
          399,
          y(i + 1),
          539,
          y(i + 1),
          i === n - 1 ? gold : blue,
          i === n - 1 ? 5 : 2.3,
        ),
      ),
      text(181, 31, "n = " + n, lilac),
      text(472, 19, f(r) + " eV", gold, 21),
      text(469, 254, "Energy levels", soft, 20),
    );
  },
  uncertainty(x, _, r) {
    const widths = [x * 7, 25 * r];
    return fig(
      "For a minimum-uncertainty packet the position and momentum widths vary reciprocally. Each distribution uses its own horizontal units and is normalised to the same peak height for comparison.",
      ...widths.map((w, i) => {
        const c = i ? gold : mint,
          z = 159 + 282 * i;
        return (
          line(z - 124, 207, z + 124, 207, edge) +
          curve((t) => {
            const u = (t - 0.5) * 244;
            return [z + u, 207 - 135 * Math.exp(-0.5 * (u / w) ** 2)];
          }, c) +
          measure(z - w, 221, z + w, c) +
          text(z, 35, i ? "Momentum" : "Position", c) +
          text(
            z,
            252,
            i ? "σp ≥ " + f(r) + " × 10⁻²⁶" : "σx = " + x + " nm",
            soft,
            20,
          )
        );
      }),
    );
  },
  tunnelling(k, w, r) {
    const x = 177 + w * 28;
    return fig(
      "The gold segment represents added barrier width. This trace shows the leading exponential transmission ratio with increasing extra width. The original barrier is omitted.",
      base(80, 222, 550, 30),
      box(177, 55, x - 177, 167, "#ffbc6b27", gold, 0),
      line(80, 55, 177, 55, mint, 4),
      curve(
        (t) => [177 + 336 * t, 222 - 167 * Math.exp(-2 * k * 0.12 * t)],
        mint,
      ),
      point(x, 222 - 1.67 * r),
      text(77, 25, "100%", mint),
      text(300, 249, "Extra width   " + f(w / 100) + " nm", gold),
      text(470, 27, f(r, 1) + "%", white),
    );
  },
  "two-state"(a, _, r) {
    return fig(
      "The arrow represents a Bloch vector rotated from the north pole about y. The two outcome probabilities sum to one. They depend on half the rotation angle.",
      circle(165, 141, 98, dim, blue, 2),
      ellipse(165, 141, 98, 24, edge, 2),
      line(165, 43, 165, 239, soft, 2, "5 5"),
      vector(165, 141, 98, 90 - a, mint, 5),
      arc(165, 141, 50, 90 - a, 90, gold, 3),
      text(165, 21, "|0⟩", white, 21),
      text(165, 258, "|1⟩", white, 21),
      text(423, 65, "0   ·   " + f(100 - r) + "%", blue),
      band(320, 105, 2.15 * (100 - r), blue),
      text(423, 171, "1   ·   " + f(r) + "%", mint),
      band(320, 211, 2.15 * r, mint),
    );
  },
};
