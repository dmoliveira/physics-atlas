import { airy } from "./airy.js";
import {
  mint,
  gold,
  blue,
  white,
  soft,
  edge,
  dim,
  ink,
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
  path,
  arrow,
  vector,
  curve,
  arc,
  point,
  measure,
  waveform,
} from "./ink.js";
export default {
  "path-phase"(n, d, r) {
    const w = 32 * d;
    function phase(t) {
      const s = 480 * t;
      return (s + Math.min(w, Math.max(0, s - 85)) * (n - 1)) / 111;
    }
    return fig(
      "Two waves start in step. In the lower path a slab adds extra cycles. An illustrative wavelength is used to make the changing spacing visible.",
      box(145, 142, w, 101, dim, edge, 5),
      line(60, 77, 540, 77),
      line(60, 192, 540, 192),
      waveform(60, 77, 480, 36, 480 / 111, blue),
      curve(
        (t) => [60 + t * 480, 192 - 36 * Math.sin(tau * phase(t))],
        mint,
        4,
        500,
      ),
      text(300, 20, "Vacuum reference", blue, 20),
      text(300, 260, `Slab  ·  n = ${n}  ·  ${d} mm`, mint, 20),
    );
  },
  interference(d, L, r) {
    const w = 13 * r;
    return fig(
      "The screen shows equally spaced bright bands in the near-axis approximation. This strip spans 40 mm and omits the individual slit envelope.",
      box(40, 48, 520, 152, ink, edge, 6),
      repeat(520, (i) => {
        const v = Math.cos((Math.PI * (i - 260)) / w) ** 2;
        return line(
          40 + i,
          49,
          40 + i,
          199,
          `hsl(165 82% ${5 + 64 * v}%)`,
          1.3,
        );
      }),
      measure(300, 220, 300 + w, gold),
      text(300, 251, "Spacing   " + f(r) + " mm", gold, 22),
      text(300, 24, "Interference fringes", mint, 21),
    );
  },
  "single-slit"(a, b, r) {
    const s = (210 * (b / 1000)) / a / 0.045;
    const shape = (x) => Math.sin((Math.PI * x) / s) / ((Math.PI * x) / s) || 1;
    return fig(
      "The two gold markers locate the first minima on either side of the central maximum. This far-field profile is plotted against the sine of the angle.",
      line(41, 213, 559, 213),
      curve(
        (t) => [41 + t * 518, 213 - 172 * shape(t * 518 - 259) ** 2],
        mint,
        3.5,
        1600,
      ),
      ...[-1, 1].map((k) => point(300 + k * s, 213, gold, 7)),
      measure(300 - s, 229, 300 + s, gold),
      text(300, 258, "First minimum   " + f(r, 3) + "°", gold, 20),
    );
  },
  grating(l, w, r) {
    return fig(
      "Normal incidence sends light into the straight-through order and a pair of first orders at equal angles. Higher orders are omitted.",
      box(183, 32, 18, 216, dim, edge, 0),
      repeat(l / 50, (i) =>
        line(
          184,
          37 + ((i + 0.5) * 204) / (l / 50),
          200,
          37 + ((i + 0.5) * 204) / (l / 50),
          soft,
          3,
        ),
      ),
      arrow(26, 140, 181, 140, white),
      arrow(201, 140, 514, 140, soft),
      ...[-1, 1].map((k) =>
        vector(
          200,
          140,
          Math.min(325, 119 / Math.sin(r * rad)),
          k * r,
          mint,
          4,
        ),
      ),
      arc(200, 140, 94, 0, r, gold, 4),
      text(451, 39, "+1", mint),
      text(451, 242, "−1", mint),
      text(542, 140, "0", soft),
      text(102, 47, f(r, 1) + "°", gold),
    );
  },
  rayleigh(l, d, r) {
    const sep = Math.min(135, 45 + 1.48 * r);
    const h = (x) => airy(x / sep);
    return fig(
      "Each faint trace is one star’s diffraction profile. The bright line adds their intensities. At the Rayleigh limit one peak sits over the other’s first minimum. The horizontal scale adjusts to show the pair.",
      line(34, 214, 565, 214),
      ...[-1, 1].map((k, i) =>
        curve(
          (t) => [35 + t * 530, 214 - 154 * h(530 * t - 265 - (k * sep) / 2)],
          i ? gold : blue,
          2.6,
          430,
          "7 5",
        ),
      ),
      curve(
        (t) => {
          const x = t * 530 - 265;
          return [300 + x, 214 - 154 * (h(x - sep / 2) + h(x + sep / 2))];
        },
        mint,
        4,
        520,
      ),
      measure(300 - sep / 2, 229, 300 + sep / 2, soft),
      text(300, 256, f(r) + " µrad", white, 21),
    );
  },
  aperture(n, l, r) {
    const radius = 27 + 1.95 * r;
    return fig(
      "The ruler spans the first dark ring. Brightness uses a fourth-root scale to reveal the fainter diffraction rings. Magnification adjusts with the selected diameter.",
      repeat(130, (i) => {
        const rho = 130 - i;
        const value = airy((rho - 0.5) / radius);
        return circle(171, 140, rho, `hsl(37 94% ${3 + 78 * value ** 0.25}%)`);
      }),
      measure(171 - radius, 140, 171 + radius, white),
      text(435, 75, "f/" + n, white, 27),
      text(435, 132, l + " nm", gold),
      text(435, 189, f(r, 3) + " µm", blue),
    );
  },
  "spatial-sampling"(p, _, r) {
    const dx = 5 * p,
      n = Math.floor(500 / dx);
    return fig(
      "A cosine at the Nyquist boundary spans exactly two pixel pitches per cycle. With this phase the samples alternate between peaks and troughs. Other phases can hide the pattern.",
      line(50, 124, 550, 124),
      waveform(50, 124, 500, 65, 250 / dx, mint, Math.PI / 2),
      repeat(
        n + 1,
        (i) =>
          line(50 + i * dx, 50, 50 + i * dx, 205, edge, 1.1, "4 5") +
          point(
            50 + i * dx,
            124 - (i % 2 ? -65 : 65),
            gold,
            Math.min(dx * 0.34, 6),
          ),
      ),
      text(300, 28, p + " µm pixel pitch", gold),
      measure(50, 222, 550),
      text(300, 250, "100 µm", soft),
    );
  },
  "shot-noise"(n, _, r) {
    const s = 4200 / r;
    return fig(
      "The normal approximation shows relative count fluctuations. The markers are one standard deviation from the mean. More detected electrons narrow the distribution on this relative scale.",
      line(40, 207, 560, 207),
      curve(
        (t) => [
          40 + 520 * t,
          207 - 156 * Math.exp(-0.5 * ((520 * t - 260) / s) ** 2),
        ],
        mint,
      ),
      ...[-1, 1].map(
        (k) =>
          line(300 + k * s, 207, 300 + k * s, 112, edge, 2, "5 4") +
          point(300 + k * s, 112),
      ),
      text(300, 24, `Relative spread   ${f(100 / r)}%`, gold, 20),
      text(300, 240, "Mean", soft),
      text(90, 240, "−5%", soft),
      text(510, 240, "+5%", soft),
    );
  },
};
