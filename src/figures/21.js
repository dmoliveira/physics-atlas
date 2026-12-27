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
  path,
  point,
  measure,
  rule,
} from "./ink.js";

export default {
  resolution(length, step, r) {
    const half = step / 2;
    return fig(
      `The gauge displays ${length} mm. The highlighted interval extends one half-step on each side, from ${f(length - half)} to ${f(length + half)} mm.`,
      text(300, 32, `Displayed length  ${length} mm`, white),
      box(191, 71, 218, 93, "#15433f", mint, 6),
      rule(82, 133, 518, 4),
      repeat(3, (i) =>
        line(82 + i * 218, 109, 82 + i * 218, 151, i === 1 ? gold : blue, 4),
      ),
      measure(191, 92, 300, mint),
      text(246, 66, `±${f(half)} mm`, mint, 19),
      point(300, 132),
      text(82, 187, f(length - step), blue),
      text(300, 187, f(length), gold),
      text(518, 187, f(length + step), blue),
      text(300, 240, `Relative bound  ${f(r)}%`, mint),
    );
  },
  "pooled-mean"(a, b, r) {
    const x = 72 + (r - 12) * 152;
    return fig(
      `Each block represents one reading. The combined temperature of ${f(r)} °C lies closer to the batch with more readings.`,
      text(55, 47, "12 °C", blue, 21, "start"),
      text(55, 99, "15 °C", gold, 21, "start"),
      ...[a, b].map((n, i) =>
        repeat(n, (j) =>
          box(155 + j * 41, 29 + i * 52, 34, 34, i ? gold : blue, "none", 5),
        ),
      ),
      line(72, 183, 528, 183, edge, 3),
      line(72, 169, 72, 193, blue, 3),
      line(528, 169, 528, 193, gold, 3),
      line(x, 154, x, 201, mint, 3),
      point(x, 183, mint, 9),
      text(72, 216, "12 °C", blue, 19),
      text(528, 216, "15 °C", gold, 19),
      text(300, 244, `Mean  ${f(r)} °C`, mint),
    );
  },
  scatter(a, b, r) {
    const X = (v) => 300 + 23 * v;
    const mean = (a - b) / 3;
    return fig(
      `Each timing error is measured relative to the sample mean of ${f(mean)} ms. The sample standard deviation is ${f(r)} ms.`,
      text(300, 29, `Mean  ${f(mean)} ms`, mint),
      line(X(mean), 56, X(mean), 213, mint, 3, "6 6"),
      ...[-b, 0, a].map(
        (v, i) =>
          line(82, 82 + i * 55, 518, 82 + i * 55, dim, 2) +
          line(X(mean), 82 + i * 55, X(v), 82 + i * 55, blue, 6) +
          point(X(v), 82 + i * 55) +
          text(X(v), 58 + i * 55, `${v} ms`, gold, 18),
      ),
      text(300, 247, `Sample spread  ${f(r)} ms`, white),
    );
  },
  "mean-uncertainty"(sigma, n, r) {
    const width = 190 / Math.sqrt(n);
    return fig(
      `The spread for an average of ${n} independent measurements is reduced by the square root of the sample count. Both bands use the same scale.`,
      text(300, 33, `One reading  ±${sigma} mm`, blue),
      box(110, 63, 380, 35, "#183550", blue),
      line(300, 57, 300, 208, soft, 2, "5 6"),
      text(300, 136, `Average of ${n} readings`, white),
      box(300 - width, 165, 2 * width, 35, "#15443f", mint),
      text(300, 243, `Standard error  ${f(r, 3)} mm`, mint),
    );
  },
  "zero-offset"(a, b, r) {
    const x = (v) => 64 + v * 47;
    return fig(
      `The gauge reading lies ${Math.abs(r)} cm from the reference. Their signed difference gives the bias, ${r} cm.`,
      text(46, 34, `Reading  ${a} cm`, gold, 22, "start"),
      text(46, 138, `Reference  ${b} cm`, blue, 22, "start"),
      box(64, 61, a * 47, 36, gold),
      box(64, 165, b * 47, 36, blue),
      line(x(a), 101, x(a), 222, gold, 2, "4 6"),
      line(x(b), 165, x(b), 222, blue, 2, "4 6"),
      measure(x(a), 220, x(b)),
      text(300, 251, `Bias  ${r > 0 ? "+" : ""}${r} cm`, mint),
    );
  },
  "line-fit"(first, last, m) {
    const offset = (first + 40 + last) / 3 - 5 * m;
    const Y = (v) => 211 - 1.8 * v;
    return fig(
      `The fitted line has slope ${f(m)} counts per centimetre. Its intercept is ${f(offset)} counts and the vertical lines show the three residuals.`,
      text(300, 26, `Slope  ${f(m)} counts/cm`, mint, 22),
      line(85, 40, 85, 230, edge, 2),
      line(85, 230, 530, 230, edge, 2),
      line(85, Y(offset), 530, Y(offset + 10 * m), mint, 4),
      ...[first, 40, last].map((value, i) => {
        const x = 85 + i * 222.5;
        return (
          line(x, Y(value), x, Y(offset + 5 * i * m), pink, 3, "4 4") +
          point(x, Y(value)) +
          text(x, 252, `${5 * i} cm`, soft, 19)
        );
      }),
      text(42, 81, "Counts", blue, 16),
    );
  },
  residual(x, y, r) {
    const Y = (v) => 221 - 1.75 * v;
    const X = (v) => 66 + 46 * v;
    return fig(
      `The fitted line gives ${10 * x + 3} counts at ${x} cm. The observation is ${y} counts. Their vertical separation is the signed residual of ${r} counts.`,
      text(300, 26, `Residual  ${r > 0 ? "+" : ""}${r} counts`, white),
      line(66, 49, 66, 220, edge, 2),
      line(66, 220, 531, 220, edge, 2),
      line(66, Y(3), X(9), Y(93), mint, 3),
      line(X(x), Y(10 * x + 3), X(x), Y(y), pink, 4, "6 4"),
      point(X(x), Y(10 * x + 3), mint),
      point(X(x), Y(y), gold),
      text(160, 254, `Predicted  ${10 * x + 3}`, mint, 20),
      text(448, 254, `Observed  ${y}`, gold, 20),
    );
  },
  "product-uncertainty"(a, b, r) {
    const x = 140 + a * 32,
      y = 221 - b * 18;
    return fig(
      `The two components represent fractional uncertainties. Their quadrature sum is the diagonal, ${f(r)}%, for independent errors.`,
      text(300, 24, `Combined uncertainty  ${f(r)}%`, mint, 22),
      path(
        [
          [140, 221],
          [x, 221],
          [x, y],
          [140, 221],
        ],
        mint,
        3,
        "#154338",
      ),
      line(140, 221, x, 221, blue, 5),
      line(x, 221, x, y, gold, 5),
      point(x, y, mint),
      text(140 + a * 16, 247, `${a}%`, blue),
      text(x + 33, (221 + y) / 2, `${b}%`, gold),
      text(80, 152, "Width", gold, 18),
      text(66, 247, "Length", blue, 18),
    );
  },
};
