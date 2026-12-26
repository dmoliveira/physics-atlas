import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  rad,
  tau,
  f,
  repeat,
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
  rule,
  waveform,
  band,
} from "./ink.js";
export default {
  period(n, t, r) {
    const cycles = r * 0.02;
    return fig(
      `A 20 ms slice of the signal contains ${f(cycles)} cycles. The full ${t} s observation counts ${n}.`,
      text(44, 41, "Signal", mint, 23, "start"),
      text(556, 41, `${f(r)} Hz`, white, 23, "end"),
      line(44, 137, 556, 137, edge),
      waveform(44, 137, 512, 70, cycles),
      measure(44, 225, 556, blue),
      text(300, 251, "20 ms", blue),
    );
  },
  wavelength(a, b, r) {
    const span = a * 260;
    return fig(
      `The distance between successive crests is ${a} m. Each second ${b} crests pass a fixed observer.`,
      line(40, 147, 560, 147),
      waveform(40, 147, 520, 63, 2 / a, mint, Math.PI / 2),
      measure(40, 53, 40 + span, gold),
      text(40 + span / 2, 26, a + " m", gold),
      arrow(174, 246, 398, 246, blue),
      text(413, 246, f(r) + " m/s", blue, 21, "start"),
    );
  },
  phase(freq, ms, r) {
    const k = (r / 360) * 250;
    return fig(
      "The lower signal is a delayed copy. Compare the two highlighted crests against one full cycle of 360°.",
      line(49, 96, 549, 96),
      line(49, 210, 549, 210),
      waveform(49, 96, 500, 42, 2, blue),
      waveform(49, 210, 500, 42, 2, mint, -r * rad),
      line(111.5, 54, 111.5, 148, blue, 2, "4 5"),
      line(111.5 + k, 148, 111.5 + k, 168, mint, 2, "4 5"),
      measure(111.5, 148, 111.5 + k, gold),
      point(111.5, 54),
      point(111.5 + k, 168),
      text(300, 26, `${ms} ms  ·  ${f(r)}° lag`, gold),
    );
  },
  beats(a, _, r) {
    const env = (t) => Math.cos(Math.PI * r * 0.1 * t);
    return fig(
      `This 100 ms slice adds the two pressure waves. The slow envelope reaches a maximum every ${f(1000 / r)} ms.`,
      line(40, 141, 560, 141),
      curve(
        (t) => [
          40 + 520 * t,
          141 - 76 * env(t) * Math.sin((a + 220) * Math.PI * 0.1 * t),
        ],
        mint,
        2.8,
        680,
      ),
      ...[-1, 1].map((s) =>
        curve(
          (t) => [40 + 520 * t, 141 + s * 76 * Math.abs(env(t))],
          gold,
          3,
          380,
          "6 6",
        ),
      ),
      text(300, 32, "220 Hz + " + a + " Hz", white),
      text(300, 249, "Amplitude envelope", gold),
    );
  },
  standing(l, v, r) {
    const w = 56 * l,
      x = (600 - w) / 2;
    return fig(
      `Three loops fit between the endpoints. The four dots are nodes. A full wavelength spans ${f((2 * l) / 3)} m.`,
      box(x - 9, 61, 9, 154, edge),
      box(x + w, 61, 9, 154, edge),
      line(x, 138, x + w, 138, soft, 2, "6 7"),
      waveform(x, 138, w, 67, 1.5),
      waveform(x, 138, w, -67, 1.5, blue),
      repeat(4, (i) => point(x + (w * i) / 3, 138)),
      measure(x, 225, x + w),
      text(300, 251, `${l} m`, soft),
      text(300, 30, "Third harmonic   " + f(r) + " Hz", mint),
    );
  },
  sampling(a, _, r) {
    const at = (h, t) => [
      44 + 512 * t,
      140 - 75 * Math.cos((t * tau * 8 * h) / 1000),
    ];
    return fig(
      "Dots show nine samples of a cosine, 1 ms apart. The dashed low-frequency reconstruction passes through every sample, even when the original oscillates faster.",
      line(44, 140, 556, 140, edge),
      curve((t) => at(a, t), mint, 4, 350),
      curve((t) => at(r, t), gold, 3, 220, "9 8"),
      repeat(9, (i) => point(...at(a, i / 8), white, 6)),
      text(300, 32, "Input   " + a + " Hz", mint),
      text(300, 251, "Observed   " + r + " Hz", gold),
    );
  },
  doppler(a, b, r) {
    const d = (18 * 320) / (320 + a),
      k = b / 340;
    const n = Math.floor(104 / d);
    return fig(
      `The source moves right. Wavefronts from earlier cycles are centred farther left, so their spacing ahead is ${f(100 * (1 - k), 1)}% of the stationary spacing. The rings are shown schematically.`,
      repeat(n, (i) =>
        ring(253 - k * d * (i + 1), 141, d * (i + 1), i % 2 ? blue : mint, 2.3),
      ),
      circle(253, 141, 12, gold),
      arrow(253, 141, 253 + 1.32 * b, 141, gold, 5),
      box(474, 107, 30, 61, dim, white, 15, 3),
      arc(489, 153, 27, 180, 360, white, 3),
      line(489, 180, 489, 195, white),
      line(473, 195, 505, 195, white),
      text(489, 73, "Receiver", soft),
      text(489, 222, f(r, 1) + " Hz", gold),
      text(253, 24, a + " Hz", mint),
    );
  },
  decibels(a, _, r) {
    const x = 64 + 4.66 * a,
      y = 64 + 23.3 * r;
    return fig(
      "The same intensity change appears on a linear ruler and a logarithmic one. The 10× marker sits halfway across the decibel ruler.",
      text(64, 36, "Intensity ratio", soft, 22, "start"),
      text(530, 36, a + "×", mint, 22, "end"),
      rule(64, 73, 530, 10),
      band(64, 73, x - 64, mint, 10),
      point(x, 73, mint),
      text(64, 111, "0", soft, 20),
      text(297, 111, "50×", soft, 20),
      text(530, 111, "100×", soft, 20),
      text(64, 158, "Level change", soft, 22, "start"),
      text(530, 158, f(r) + " dB", gold, 22, "end"),
      rule(64, 197, 530, 10),
      band(64, 197, y - 64, gold, 10),
      point(y, 197, gold),
      text(64, 240, "0 dB", soft, 20),
      text(297, 240, "10 dB", soft, 20),
      text(530, 240, "20 dB", soft, 20),
    );
  },
};
