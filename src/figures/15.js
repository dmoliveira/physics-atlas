import {
  mint,
  gold,
  blue,
  soft,
  edge,
  tau,
  f,
  repeat,
  fig,
  line,
  text,
  path,
  curve,
  point,
  measure,
  waveform,
  base,
} from "./ink.js";
export default {
  digitisation(k, _, r) {
    const n = Math.floor(2 * k),
      at = (t) => [51 + 498 * t, 137 - 71 * Math.sin(t * tau * 1.6)];
    return fig(
      "Each dot is a sample of an illustrative 800 Hz signal. The time window stays at 2 ms while the interval between neighbouring samples changes.",
      line(51, 137, 549, 137),
      curve(at, blue),
      repeat(n + 1, (i) => {
        const [x, y] = at(i / (2 * k));
        return line(x, 137, x, y, soft, 2) + point(x, y, gold, 6);
      }),
      measure(51, 233, 549),
      text(300, 255, "2 ms", soft),
      text(300, 32, "Spacing   " + f(r, 1) + " µs", gold),
    );
  },
  quantisation(B, V, r) {
    const n = 2 ** B;
    const quant = (t) => (Math.floor(t * n) + 0.5) / n;
    return fig(
      `An ideal increasing input is mapped to ${n} equally spaced bin centres. Each blue step is one output code and approaches the diagonal as resolution rises.`,
      base(82, 215, 558, 17),
      line(82, 215, 523, 42, gold, 3, "8 5"),
      path(
        Array.from({ length: n }, (_, i) => [
          [82 + (i * 441) / n, 215 - 173 * quant(i / n)],
          [82 + ((i + 1) * 441) / n, 215 - 173 * quant(i / n)],
        ]).flat(),
        blue,
        3.4,
      ),
      text(44, 43, V + " V", soft),
      text(301, 249, "Analogue input", soft),
      text(197, 41, n + " bins", blue),
    );
  },
  rms(a, _, r) {
    const A = 10 * a;
    return fig(
      "The level lines show the positive and negative RMS magnitude. The signed average of the sine wave is zero even though its RMS value is positive.",
      line(43, 140, 557, 140),
      waveform(43, 140, 514, A, 2),
      ...[-1, 1].map((s) =>
        line(43, 140 + s * r * 10, 557, 140 + s * r * 10, gold, 2, "8 6"),
      ),
      text(300, 25, "Peak   " + a + " V", mint),
      text(300, 252, "RMS   " + f(r) + " V", gold),
    );
  },
  harmonics(h, n, r) {
    return fig(
      `One period of the fundamental lasts ${f(1000 / h)} ms. Harmonic ${n} completes ${n} cycles in the same time.`,
      line(47, 83, 553, 83),
      line(47, 201, 553, 201),
      waveform(47, 83, 506, 37, 1, blue),
      waveform(47, 201, 506, 37, n, mint),
      text(300, 26, h + " Hz", blue),
      text(300, 146, r + " Hz", mint),
      repeat(n + 1, (i) =>
        line(47 + (i * 506) / n, 246, 47 + (i * 506) / n, 256, soft, 2),
      ),
    );
  },
  bins(n, fs, r) {
    const y = 215;
    return fig(
      `The first nine nonnegative bin centres for a ${f((1000 * n) / fs)} ms record. The highlighted pair differs by ${f(r)} Hz. Heights illustrate a possible spectrum.`,
      base(66, y, 561, 38),
      repeat(9, (i) => {
        let x = 66 + i * 57,
          h = 22 + 91 * Math.exp(-((i - 4) ** 2) * 0.7);
        return (
          line(x, y, x, y - h, i === 3 || i === 4 ? gold : blue, 4) +
          point(x, y - h, i === 3 || i === 4 ? gold : blue, 7) +
          text(x, 242, i, soft, 20)
        );
      }),
      measure(237, 70, 294, gold),
      text(265, 36, "Δf = " + f(r) + " Hz", gold),
      text(479, 67, "Bin index", soft, 21),
    );
  },
  leakage(h, _, r) {
    return fig(
      "The second quarter-second segment repeats the first. Look at the joint in the centre for a jump or a change in slope. An integer cycle count fits smoothly.",
      line(31, 140, 569, 140),
      waveform(31, 140, 269, 58, r, mint),
      waveform(300, 140, 269, 58, r, blue),
      line(300, 48, 300, 227, gold, 2, "5 6"),
      point(300, 140 - 58 * Math.sin(tau * r)),
      point(300, 140, gold),
      text(160, 34, "Recorded", mint),
      text(440, 34, "Repeated", blue),
      text(300, 252, r + " cycles per record", gold),
    );
  },
  "low-pass"(R, C, r) {
    const at = (t) => [
      62 + 480 * t,
      220 - 163 / Math.sqrt(1 + ((100 * t) / r) ** 2),
    ];
    return fig(
      "On a fixed 0 to 100 Hz frequency scale, the gold dot marks a voltage ratio of about 0.707. The passband is to its left.",
      base(62, 220, 565, 30),
      line(62, 57, 545, 57, edge, 2, "5 6"),
      line(
        62,
        220 - 163 / Math.sqrt(2),
        62 + 4.8 * r,
        220 - 163 / Math.sqrt(2),
        soft,
        2,
        "5 4",
      ),
      curve(at, mint, 4, 241),
      point(...at(r / 100)),
      text(37, 57, "1", soft),
      text(300, 251, "Frequency  ·  0 to 100 Hz", soft),
      text(416, 43, "Cutoff   " + f(r) + " Hz", gold),
    );
  },
  "moving-average"(n, k, r) {
    const w = 58 * (n - 1),
      x = 300 - w / 2;
    return fig(
      `The centre of ${n} equally weighted samples lies ${(n - 1) / 2} intervals behind the newest one. Each interval is ${f(1 / k, 3)} ms.`,
      line(x, 148, 600 - x, 148, soft, 2),
      repeat(
        n,
        (i) =>
          line(x + 58 * i, 96, x + 58 * i, 148, blue, 6) +
          point(x + 58 * i, 96, blue, 8),
      ),
      line(300, 61, 300, 197, gold, 3, "6 5"),
      point(300, 148, gold),
      measure(300, 201, 600 - x, gold),
      text(300, 34, "Window centre", gold),
      text(300, 240, "Delay   " + f(r, 3) + " ms", soft),
    );
  },
};
