import * as M from "./models.js";
import {
  brushes,
  mint,
  gold,
  blue,
  violet,
  white,
  dim,
  rose,
  ink,
  spectrum,
  fmt,
} from "./graphics.js";
const { sin, cos, PI, sqrt, min, max, abs, exp } = Math;
const { tau, deg, clamp } = M;

export function scene(c, id, a, b, t, yaw, pitch) {
  const {
    rect,
    gradient,
    path,
    poly,
    line,
    dash,
    text,
    circle,
    arrow,
    orb,
    series,
    frame,
    clip,
    point,
    faces,
    box,
  } = brushes(c, yaw, pitch);
  switch (id) {
    case 13: {
      const x = 400,
        y = 200,
        u = a * cos(b * deg),
        v = a * sin(b * deg),
        X = x + 16 * u,
        Y = y - 16 * v;
      arrow(180, y, 620, y, dim, 2);
      arrow(x, 380, x, 17, dim, 2);
      text("East", 635, 207, dim);
      text("North", 418, 31, dim);
      arrow(x, y, X, y, gold, 4);
      arrow(X, y, X, Y, violet, 4);
      arrow(x, y, X, Y, mint, 4);
      const progress = (t / 1.6) % 1;
      circle(x + progress * (X - x), y + progress * (Y - y), 5, white);
      text("vₓ", 34, 53, gold, 25);
      text(fmt(u) + " m/s", 34, 81);
      text("vᵧ", 34, 133, violet, 25);
      text(fmt(v) + " m/s", 34, 161);
      text("θ = " + b + "°", 755, 365, white, 22, "right");
      break;
    }
    case 14: {
      const period = M.period(a, b),
        u = t % 6,
        q = (k) => 10 * deg * cos((tau * k) / period);
      const end = (s) => [192 + 145 * a * sin(s), 44 + 145 * a * cos(s)];
      dash(192, 42, 192, 359);
      series((i) => end(20 * deg * (i - 0.5)), dim, 2);
      for (let i = 0; i < 8; i++)
        circle(...end(q(u - i * 0.04)), 9, "#59f1cf24");
      const [x, y] = end(q(u));
      line(139, 39, 245, 39, dim, 6);
      line(192, 44, x, y, white, 3);
      orb(x, y, 16, gold);
      circle(192, 44, 7, white);
      text("10° release", 190, 382, dim, 18, "center");
      frame(355, 83, 392, 227, "6 s", "Angle");
      text("+10°", 349, 91, mint, 16, "right");
      text("−10°", 349, 315, mint, 16, "right");
      const at = (k) => [
        355 + (k * 392) / 6,
        196.5 - (113.5 * q(k)) / (10 * deg),
      ];
      series((s) => at(s * 6), "#5ae8d750", 3);
      series((s) => at(s * u), mint, 3);
      circle(...at(u), 7, gold);
      break;
    }
    case 15: {
      frame(65, 72, 670, 238, "1 s", "Unit amplitude");
      const signal = (hz, u) => [65 + 670 * u, 191 - 98 * cos(tau * hz * u)];
      series((u) => signal(a, u), mint, 2.7, 800);
      const alias = M.foldFrequency(a, b);
      if (alias !== a) series((u) => signal(alias, u), violet, 3, 700, true);
      for (let j = 0; j <= b; j++) {
        const [x, y] = signal(a, j / b);
        line(x, 191, x, y, "#ffbd685e", 2);
        circle(
          x,
          y,
          Math.floor(((t % 5) / 5) * (b + 1)) === j ? 8 : 5,
          gold,
          ink,
          1,
        );
      }
      text("Input  " + a + " Hz", 50, 379, mint, 20);
      text("Samples  " + b + " / s", 403, 379, gold, 20, "center");
      text("Alias  " + alias + " Hz", 750, 379, violet, 20, "right");
      break;
    }
    case 16: {
      const m = M.adc(a, b);
      text("Photodiode", 37, 58, mint, 23);
      text("Amplifier", 312, 58, blue, 23);
      text("12-bit ADC", 616, 58, gold, 23);
      const brightness = clamp(a / 200);
      for (let j = 0; j < 7; j++) {
        const shift = (t * 0.5 + j * 0.43) % 1;
        c.globalAlpha = brightness;
        arrow(
          20 + 74 * shift,
          111 + j * 18,
          40 + 74 * shift,
          119 + j * 18,
          gold,
          3,
        );
        c.globalAlpha = 1;
      }
      rect(
        142,
        117,
        32,
        142,
        gradient(142, 0, 174, 0, "#41748c", mint, "#176f70"),
      );
      for (let i = 0; i < 9; i++)
        line(147, 128 + i * 15, 169, 128 + i * 15, ink);
      arrow(180, 190, 277, 190, mint, 3);
      poly(
        [
          [292, 112],
          [292, 268],
          [435, 190],
        ],
        "#163650",
        blue,
        3,
      );
      text("× R", 341, 199, white, 24, "center");
      arrow(439, 190, 568, 190, blue);
      rect(592, 91, 138, 201, "#203549");
      const ratio = m.code / 4095;
      rect(
        606,
        279 - 175 * ratio,
        110,
        175 * ratio,
        gradient(600, 280, 600, 103, "#ab7132", gold),
      );
      text(m.code.toString(2).padStart(12, "0"), 661, 318, gold, 18, "center");
      if (m.volts >= 3.3) text("Clipped", 660, 87, rose, 21, "center");
      text(a + " µW", 84, 353, gold, 22, "center");
      text(fmt(m.current) + " µA", 232, 268, mint, 20, "center");
      text(fmt(m.volts) + " V", 501, 155, blue, 20, "center");
      text("0 to 3.3 V", 660, 355, dim, 18, "center");
      break;
    }
    case 17: {
      const size = 1.05;
      const f = (u, v, z) =>
        point(
          (u - 0.5) * 400,
          (v * b) / 2 - 30 * M.beam(a, b, u),
          z * 10,
          size,
        );
      const mesh = [];
      for (let i = 0; i < 24; i++) {
        const u = i / 24,
          v = (i + 1) / 24;
        for (const s of [-1, 1]) {
          mesh.push([
            [f(u, s, -1), f(u, s, 1), f(v, s, 1), f(v, s, -1)],
            s > 0 ? "#72edd1" : "#225c73",
          ]);
          mesh.push([
            [f(u, -1, s), f(u, 1, s), f(v, 1, s), f(v, -1, s)],
            "#308b99",
          ]);
        }
      }
      mesh.push([
        [f(1, 1, -1), f(1, 1, 1), f(1, -1, 1), f(1, -1, -1)],
        "#fec477",
      ]);
      faces(mesh);
      path(
        [
          f(0, 1, 1),
          ...Array.from({ length: 24 }, (_, i) => f((i + 1) / 24, 1, 1)),
        ],
        mint,
        2,
      );
      const A = point(-200, b / 2, 10, size),
        B = point(200, b / 2, 10, size),
        tip = f(1, 1, 1);
      dash(A[0], A[1], B[0], B[1], white);
      const top = point(-206, 58, 0, size),
        bottom = point(-206, -58, 0, size);
      path([top, bottom], dim, 16);
      const load = point(
        200,
        b / 2 - 30 * M.beam(a, b) + 60 + 3 * cos(3 * t),
        10,
        size,
      );
      arrow(load[0], load[1], tip[0], tip[1], gold, 4);
      text("Load  " + a + " N", 34, 41, gold, 20);
      text("Deflection ×30", 766, 380, dim, 18, "right");
      break;
    }
    case 18: {
      const [x, y] = M.arm(a, b);
      const f = (x, y, z = 0) => point(x, y, z, 48);
      for (let i = -3; i <= 3; i++) {
        const s = sqrt(3.5 ** 2 - i * i);
        path([f(-s, i), f(s, i)], "#346079", 1);
        path([f(i, -s), f(i, s)], "#346079", 1);
      }
      series((u) => f(3.5 * cos(tau * u), 3.5 * sin(tau * u)), "#49828f", 2);
      const centre = f(0, 0, 0.25),
        joint = f(2 * cos(a * deg), 2 * sin(a * deg), 0.25),
        tool = f(x, y, 0.25);
      path([centre, joint], ink, 28);
      path([centre, joint], mint, 19);
      path([joint, tool], ink, 24);
      path([joint, tool], gold, 15);
      for (const j of [centre, joint]) orb(j[0], j[1], 15, white);
      circle(tool[0], tool[1], 15 + 4 * cos(t * 4), null, gold, 1.7);
      orb(tool[0], tool[1], 9, gold);
      text("Link 1   ·   2 m", 30, 46, mint, 19);
      text("Link 2   ·   1.5 m", 30, 76, gold, 19);
      text("x   " + fmt(x) + " m", 767, 332, white, 20, "right");
      text("y   " + fmt(y) + " m", 767, 364, white, 20, "right");
      break;
    }
    case 19: {
      const gap = M.fringe(a, b),
        col = spectrum(a);
      const sources = [200 - 90 * b, 200 + 90 * b];
      clip(141, 32, 270, 336, () => {
        c.globalAlpha = 0.37;
        for (const cy of sources) {
          for (let i = 0; i < 17; i++) {
            const r = ((i + ((t * 0.9) % 1)) * a) / 15;
            circle(142, cy, r, null, col, 2, -PI / 2, PI / 2);
          }
        }
      });
      c.globalAlpha = 1;
      rect(134, 32, 9, 336, dim);
      for (const cy of sources) rect(134, cy - 3, 9, 6, col);
      for (let j = 0; j < 6; j++)
        line(
          132 - ((j + 1 - ((t * 0.9) % 1)) * a) / 31,
          50,
          132 - ((j + 1 - ((t * 0.9) % 1)) * a) / 31,
          350,
          col,
          2,
        );
      const intensity = (u) => cos((PI * (24 * u - 12)) / gap) ** 2;
      for (let j = 0; j < 336; j++) {
        c.globalAlpha = intensity(j / 336);
        rect(427, 32 + j, 55, 1.1, col);
      }
      c.globalAlpha = 1;
      line(543, 32, 543, 368, dim);
      series((u) => [543 + 175 * intensity(u), 32 + 336 * u], col, 2.5, 650);
      text("Slits", 44, 26, dim);
      text("Screen", 454, 25, white, 17, "center");
      text("Intensity", 647, 25, dim, 18, "center");
      text("0", 543, 391, dim, 17, "center");
      text("1", 718, 391, dim, 17, "center");
      break;
    }
    case 20: {
      const r = a / 100,
        duration = b * 1.4,
        u = (t % duration) / duration;
      const d = (k) => (k - 0.5) * 2.8 * (1 + r);
      const g = c.createRadialGradient(187, 182, 104, 187, 182, 150);
      g.addColorStop(0, "#ffb13477");
      g.addColorStop(1, "#ffc46000");
      circle(187, 182, 150, g);
      circle(187, 182, 104, "#ffcc7b");
      clip(0, 40, 372, 300, () =>
        circle(187 + 104 * d(u), 182, r * 104, "#051323"),
      );
      text("Sky view", 185, 367, dim, 19, "center");
      frame(410, 82, 340, 208, "+7 h", "Relative flux");
      text("−7 h", 410, 318, dim, 18);
      text("Midpoint", 580, 318, dim, 17, "center");
      // All crossings use a common 14-hour plot, so a longer transit visibly broadens.
      const timeAt = (s) => 580 + (340 * (s - 0.5) * b) / 10;
      line(410, 94, timeAt(0), 94, mint, 3);
      line(timeAt(1), 94, 750, 94, mint, 3);
      const span = r < 0.1 ? 0.012 : 0.1;
      const at = (s) => [timeAt(s), 94 + (M.eclipse(r, d(s)) * 196) / span];
      series(at, mint, 3, 500);
      const [x, y] = at(u);
      line(x, 76, x, 293, "#ffce7280");
      circle(x, y, 6, gold);
      text("1.0", 401, 101, dim, 16, "right");
      text(fmt(1 - span), 401, 298, dim, 16, "right");
      text(
        "Flux  " + fmt(100 * (1 - M.eclipse(r, d(u)))) + "%",
        580,
        362,
        white,
        21,
        "center",
      );
      break;
    }
    default:
      return other(c, id, a, b, t, {
        rect,
        gradient,
        path,
        poly,
        line,
        dash,
        text,
        circle,
        arrow,
        orb,
        series,
        frame,
        clip,
        point,
        faces,
        box,
      });
  }
}

function other(c, id, a, b, t, pen) {
  const {
    rect,
    gradient,
    path,
    poly,
    line,
    dash,
    text,
    circle,
    arrow,
    orb,
    series,
    frame,
    clip,
    point,
    faces,
    box,
  } = pen;
  switch (id) {
    case 21: {
      const q = a * deg,
        acc = M.slope(a, b),
        duration = acc ? Math.sqrt(8 / acc) : 4;
      const travel = acc ? clamp((t % (duration + 0.65)) / duration) ** 2 : 0;
      const length = 290,
        x = 384 - length * 0.5 * cos(q),
        y = 216 - length * 0.5 * sin(q);
      poly(
        [
          [x, y],
          [x + length * cos(q), y + length * sin(q)],
          [x, y + length * sin(q)],
        ],
        "#193b51",
      );
      line(x, y, x + length * cos(q), y + length * sin(q), white, 3);
      const along = length * travel;
      const X = x + along * cos(q) + 19 * sin(q),
        Y = y + along * sin(q) - 19 * cos(q);
      c.save();
      c.translate(X, Y);
      c.rotate(q);
      rect(-24, -19, 48, 38, "#3f7994");
      rect(-24, -19, 48, 4, blue);
      c.restore();
      const norm = 65 * cos(q),
        fr = 65 * min(sin(q), b * cos(q));
      arrow(X, Y, X, Y + 65, gold, 4);
      arrow(X, Y, X + norm * sin(q), Y - norm * cos(q), mint, 4);
      arrow(X, Y, X - fr * cos(q), Y - fr * sin(q), violet, 4);
      circle(X, Y, 5, white);
      text("Gravity", 35, 55, gold, 20);
      text("Normal", 35, 86, mint, 20);
      text("Friction", 35, 117, violet, 20);
      text(acc === 0 ? "At rest" : "Sliding", 763, 54, white, 22, "right");
      text(a + "° ramp", 759, 370, dim, 19, "right");
      break;
    }
    case 22: {
      const { v1, v2, loss } = M.collision(a, b);
      const delta = (t % 2.84) - 1.6,
        contact = delta >= 0;
      const left = 354 + delta * (contact ? v1 : 3) * 53,
        right = 426 + max(0, delta) * v2 * 53;
      line(28, 199, 773, 199, dim, 4);
      for (const [x, col, m, v] of [
        [left, mint, a, contact ? v1 : 3],
        [right, gold, 2, contact ? v2 : 0],
      ]) {
        for (const s of [-1, 1]) orb(x + s * 21, 185, 12, dim);
        rect(x - 36, 124, 72, 53, col);
        text(m + " kg", x, 156, ink, 17, "center", 65);
        arrow(x, 100, x + 28 * v, 100, col);
      }
      text(
        contact ? "After contact" : "Approach",
        399,
        52,
        white,
        22,
        "center",
      );
      const before = 4.5 * a;
      for (const [y, label, value, col] of [
        [267, "Before", before, mint],
        [334, "After", before - loss, gold],
      ]) {
        text(label, 47, y);
        rect(138, y - 20, 472, 22, "#243a51");
        rect(138, y - 20, (472 * value) / before, 22, col);
        text(fmt(value) + " J", 632, y, col, 19);
      }
      break;
    }
    case 23: {
      const len = b * 336,
        x0 = 400 - len / 2;
      const point = (u, v) => [x0 + len * u, 205 + 108 * sin(a * PI * u) * v];
      for (const s of [-1, 1])
        series((u) => point(u, s), "#71899d", 1.5, 320, true);
      line(x0, 205, x0 + len, 205, dim, 1);
      series(
        (u) => point(u, cos((tau * ((80 * a) / (2 * b)) * t) / 100)),
        mint,
        4,
        350,
      );
      for (let i = 0; i <= a; i++) circle(x0 + (len * i) / a, 205, 6, gold);
      for (const x of [x0, x0 + len]) rect(x - 3, 171, 6, 68, white);
      text("Mode " + a, 37, 44, mint, 21);
      text("Slow motion  ·  1/100", 762, 44, dim, 18, "right");
      dash(x0, 352, x0 + len, 352);
      text(b + " m", 400, 383, white, 18, "center");
      break;
    }
    case 24: {
      const x = 375;
      path(
        [
          [100, 159],
          [100, 52],
          [x, 52],
          [x, 345],
          [100, 345],
          [100, 229],
        ],
        mint,
        3,
      );
      line(66, 171, 134, 171, white, 6);
      line(81, 217, 119, 217, white, 6);
      line(100, 159, 100, 171, mint, 3);
      line(100, 217, 100, 229, mint, 3);
      text("+", 121, 155);
      text("−", 121, 245);
      text("5 V", 72, 203, gold, 20, "right");
      const d = M.divider(a, b);
      for (const [y, v] of [
        [125, a],
        [272, b],
      ]) {
        rect(x - 21, y - 44, 42, 88, ink);
        path(
          [
            [x - 21, y - 44],
            [x + 21, y - 44],
            [x + 21, y + 44],
            [x - 21, y + 44],
            [x - 21, y - 44],
          ],
          white,
        );
        text(v + " kΩ", x - 38, y + 6, white, 20, "right");
      }
      for (let j = 0; j < 5; j++) {
        const u = (((t * 20) / (a + b) + j) % 5) / 5;
        circle(115 + 252 * u, 52, 5, gold);
        circle(367 - 252 * u, 345, 5, gold);
      }
      circle(x, 199, 6, gold);
      line(x, 199, 546, 199, gold);
      text("Vout", 455, 185, gold);
      rect(563, 51, 64, 294, "#293a51");
      rect(563, 345 - (294 * d) / 5, 64, (294 * d) / 5, gold);
      for (let i = 0; i <= 5; i++) {
        line(630, 345 - 58.8 * i, 643, 345 - 58.8 * i, dim);
        text(i + " V", 653, 350 - 58.8 * i, dim, 17);
      }
      text(fmt(d) + " V", 594, 32, gold, 20, "center");
      break;
    }
    case 25: {
      const theta = t * tau * a,
        voltage = M.coil(a, b);
      const view = (x, y, z) => point(x, y, z, 0.9, 205, 197);
      for (let i = -1; i <= 1; i++) {
        const p = view(-174, i * 112, 0),
          q = view(174, i * 112, 0);
        arrow(p[0], p[1], q[0], q[1], "#38769a", 3);
      }
      path([view(0, -174, 0), view(0, 174, 0)], dim, 3);
      for (let i = 0; i <= Math.round(b / 10); i++) {
        const r = 88 + i * 1.4;
        const f = (j, k) =>
          view(r * j * sin(theta), r * k, -r * j * cos(theta));
        path(
          [f(1, 1), f(-1, 1), f(-1, -1), f(1, -1), f(1, 1)],
          i ? gold : white,
          2,
        );
      }
      const q = view(109 * cos(theta), 0, 109 * sin(theta));
      arrow(205, 197, q[0], q[1], mint, 3);
      text("Field", 47, 41, blue);
      text("Loop normal", 145, 41, mint);
      frame(440, 87, 315, 216, "2 s", "EMF (V)");
      const at = (u) => [
        440 + 315 * u,
        195 - voltage * 39 * sin(2 * tau * a * u),
      ];
      series(at, mint, 3);
      circle(...at((t % 2) / 2), 6, gold);
      text("+2.7", 432, 92, dim, 15, "right");
      text("−2.7", 432, 308, dim, 15, "right");
      text(fmt(voltage * sin(theta)) + " V", 600, 371, gold, 22, "center");
      break;
    }
    case 26: {
      const { imageDistance, magnification } = M.lens(a, b);
      const scale = 5.65,
        x = 365,
        y = 201,
        F = a * scale;
      const start = [x - b * scale, y - 6 * scale],
        end = [x + imageDistance * scale, y - magnification * 6 * scale];
      line(25, y, 774, y, dim);
      for (const sign of [-1, 1]) {
        circle(x + sign * F, y, 5, gold);
        text("F", x + sign * F, y + 26, gold, 17, "center");
      }
      c.beginPath();
      c.ellipse(x, y, 16, 155, 0, 0, tau);
      c.fillStyle = "#68ccff38";
      c.fill();
      c.strokeStyle = blue;
      c.lineWidth = 2;
      c.stroke();
      path([start, [x, start[1]], end], gold, 2);
      path([start, end], violet, 2);
      arrow(start[0], y, ...start, mint, 5);
      arrow(end[0], y, ...end, mint, 5);
      const u = (t * 0.6) % 1;
      circle(
        start[0] + u * (end[0] - start[0]),
        start[1] + u * (end[1] - start[1]),
        5,
        white,
      );
      text("Object", start[0], start[1] - 22, mint, 20, "center");
      text("Real image", end[0], max(289, end[1] + 37), mint, 20, "center");
      text(a + " cm lens", x, 386, white, 18, "center");
      break;
    }
    case 27: {
      const u = (t % 10) / 10,
        value = (x) => M.heating(a, b, 600 * x);
      const col = gradient(
        87,
        258,
        219,
        113,
        "#3e617f",
        `hsl(${190 - (185 * (value(u) - 20)) / 80} 84% 57%)`,
      );
      for (let i = 0; i < 11; i++) {
        rect(68 + i * 16, 94, 5, 208, dim);
        rect(46, 116 + i * 16, 207, 5, dim);
      }
      rect(60, 106, 180, 181, ink);
      rect(75, 121, 150, 151, col);
      rect(89, 135, 122, 123, "#0d2537c0");
      text("CPU", 150, 190, white, 25, "center");
      text(a + " W", 150, 220, gold, 19, "center");
      text(fmt(value(u)) + " °C", 150, 342, white, 20, "center");
      frame(337, 67, 415, 256, "600 s", "Temp (°C)");
      for (let n = 0; n <= 4; n++)
        text(20 + 20 * n, 326, 329 - 64 * n, dim, 17, "right");
      const at = (x) => [337 + x * 415, 323 - (value(x) - 20) * 3.2];
      series(at, "#638499");
      series((x) => at(u * x), mint, 4);
      dash(337, 323 - (3.2 * a) / b, 752, 323 - (3.2 * a) / b, gold);
      circle(...at(u), 7, white);
      break;
    }
    case 28: {
      const f = M.submerged(a, b),
        depth = a > b ? -76 : a === b ? -53 : (0.5 - f) * 98;
      const corners = (y) => [
        point(-166, y, -115),
        point(166, y, -115),
        point(166, y, 115),
        point(-166, y, 115),
      ];
      poly(corners(-125), "#123651", "#427097");
      faces(
        box(0, depth, 0, 98, 98, 98, [
          "#a75a29",
          "#f5a147",
          "#ffd383",
          "#ffe0ac",
        ]),
      );
      poly(corners(0), "#56bff344", blue, 2);
      for (let j = 0; j < 4; j++) {
        const end = (j + 1) % 4;
        const p = corners(0),
          q = corners(-125);
        if (p[j][2] + p[end][2] > 0)
          poly([p[j], p[end], q[end], q[j]], "#3184cb31", "#5db6ec", 1.6);
        const s = point(-80 + 50 * j, 0, 25 * sin(t * 2 + j));
        circle(s[0], s[1], 2.5, "#ddf8ffb0");
      }
      text(a > b ? "Sinks" : a === b ? "Neutral" : "Floats", 34, 45, gold, 22);
      text("Weight", 34, 288, dim, 17);
      rect(34, 301, 0.1 * a, 10, gold);
      text("Buoyancy", 34, 343, dim, 17);
      rect(34, 356, 0.1 * min(a, b), 10, mint);
      break;
    }
    case 29: {
      const angle = M.spinRate(a, b) * t,
        r = a * 103;
      series(
        (u) => point(103 * cos(tau * u), 0, 103 * sin(tau * u)),
        dim,
        2,
        160,
        true,
      );
      path([point(0, -112, 0), point(0, 112, 0)], dim, 3);
      const p = point(r * cos(angle), 0, r * sin(angle)),
        q = point(-r * cos(angle), 0, -r * sin(angle));
      path([p, q], blue, 7);
      orb(400, 200, 10, white);
      orb(p[0], p[1], 15, gold);
      orb(q[0], q[1], 15, mint);
      text("r = " + a + " m", 33, 46, white, 22);
      text("1 m reference", 765, 365, dim, 18, "right");
      break;
    }
    case 30: {
      const n = Math.floor(b / a + 1e-8),
        { positions } = M.oscillator(a, n);
      const yMax = 1.08 * max(1, ...positions.flat().map(abs));
      const at = (u, x) => [88 + u * 660, 204 - (x * 130) / yMax];
      frame(88, 74, 660, 260, fmt(a * n) + " s", "Position (m)");
      text(fmt(yMax), 78, 80, dim, 16, "right");
      text("−" + fmt(yMax), 78, 338, dim, 16, "right");
      series((u) => at(u, cos(u * a * n)), white, 2, 300, true);
      const k = Math.floor(((t % 6) / 6) * n);
      for (const [j, col] of [
        [0, gold],
        [1, mint],
      ]) {
        path(
          positions.map((v, i) => at(i / n, v[j])),
          col,
          2.7,
        );
        circle(...at(k / n, positions[k][j]), 6, col);
      }
      text("Forward", 370, 41, gold, 18);
      text("Symplectic", 487, 41, mint, 18);
      text("Exact", 665, 41, white, 18);
      break;
    }
    case 31: {
      const r = 145;
      const project = (th, phi) =>
        point(r * sin(th) * cos(phi), r * cos(th), r * sin(th) * sin(phi));
      circle(400, 200, r, "#123d5844", "#4d839e", 2);
      for (const q of [0, PI / 2])
        series((u) => project(tau * u, q), "#33648c", 1.6);
      series((u) => project(PI / 2, tau * u), dim, 2, 200, true);
      const north = project(0, 0),
        south = project(PI, 0),
        x = project(PI / 2, 0),
        p = project(a * deg, b * deg);
      path([north, south], dim, 1.7);
      text("|0⟩", 400, north[1] - 13, white, 21, "center");
      text("|1⟩", 400, south[1] + 30, white, 21, "center");
      text("x", x[0] + 12, x[1], blue);
      arrow(400, 200, p[0], p[1], mint, 4);
      orb(p[0], p[1], 9, mint);
      circle(p[0], p[1], 15 + 2 * sin(3 * t), null, mint, 1.3);
      const v = M.probOne(a);
      text("P(0)", 36, 142, mint);
      rect(36, 157, 150 * (1 - v), 13, mint);
      text("P(1)", 36, 222, gold);
      rect(36, 237, 150 * v, 13, gold);
      text("Basis probabilities", 36, 87, dim, 17);
      break;
    }
    case 32: {
      const ox = 280,
        y = 210,
        k = 16;
      arrow(56, y, 690, y, dim, 2);
      arrow(ox, 385, ox, 18, dim, 2);
      text("x (light-s)", 694, 216, dim, 17);
      text("t (s)", ox + 17, 36, dim, 17);
      for (const s of [-1, 1])
        dash(ox - 155, y - 155 * s, ox + 155, y + 155 * s, "#83afff");
      line(ox - 178, y + 178 * a, ox + 178, y - 178 * a, gold, 3);
      for (let i = 0; i <= 1; i++) {
        const x = ox + k * b * i;
        circle(x, y, 7, mint);
        circle(x, y, 7 + (t % 1.5) * 12, null, "#74eac380", 1.5);
        text(i ? "B" : "A", x + (i ? 12 : -14), y + 30, mint, 20, "center");
      }
      text("Moving frame", 760, 36, gold, 19, "right");
      text(
        "Δt′  " + fmt(M.boostTime(a, b)) + " s",
        760,
        68,
        white,
        20,
        "right",
      );
      text("Lab time zero", 765, 365, dim, 18, "right");
      break;
    }
    default:
      return finalScenes(c, id, a, b, t, pen);
  }
}

function finalScenes(c, id, a, b, t, pen) {
  const {
    rect,
    gradient,
    path,
    poly,
    line,
    dash,
    text,
    circle,
    arrow,
    orb,
    series,
    frame,
    clip,
  } = pen;
  switch (id) {
    case 33: {
      frame(84, 68, 624, 268, "5 s", "Distance (m)");
      const X = (x) => 84 + (624 * x) / 5,
        Y = (y) => 336 - (268 * y) / 25;
      clip(84, 68, 624, 268, () => {
        series((u) => [X(5 * u), Y(25 * u * u)], white, 3);
        for (const [slope, col] of [
          [2 * a + b, gold],
          [2 * a, mint],
        ])
          line(
            X(0),
            Y(a * a - slope * a),
            X(5),
            Y(a * a + slope * (5 - a)),
            col,
            3,
          );
        const x = a + b * ((t % 3) / 3);
        circle(X(x), Y(a * a + (x - a) * (2 * a + b)), 5, gold);
        for (const s of [a, a + b]) dash(X(s), Y(s * s), X(s), 336);
      });
      for (const s of [a, a + b]) circle(X(s), Y(s * s), 6, gold);
      text("25", 72, 74, dim, 18, "right");
      text("0", 72, 342, dim, 18, "right");
      text("Tangent", 447, 40, mint, 20);
      text("Secant", 610, 40, gold, 20);
      break;
    }
    case 34: {
      const A = M.amplitude(a, b),
        phase = Math.atan2(2 * b * a, 1 - a * a);
      frame(306, 74, 444, 262, "", "Amplitude ratio");
      const maxY = M.amplitude(sqrt(max(0, 1 - 2 * b * b)), b) * 1.08;
      const at = (r) => [306 + 222 * r, 336 - (262 * M.amplitude(r, b)) / maxY];
      series((u) => at(2 * u), mint, 3, 400);
      const [x, y] = at(a);
      dash(x, 336, x, y, gold);
      circle(x, y, 7, gold);
      text(fmt(maxY), 297, 81, dim, 16, "right");
      text("0", 297, 342, dim, 16, "right");
      text("1", 528, 359, dim, 16, "center");
      text("2", 750, 359, dim, 16, "center");
      text("Drive / natural frequency", 528, 389, dim, 17, "center");
      const yMass = 201 + A * 13 * cos(tau * a * t - phase);
      line(62, 25, 221, 25, dim, 5);
      series(
        (u) => [140 + 18 * sin(tau * 9 * u), 25 + (yMass - 46) * u],
        blue,
        3,
        250,
      );
      rect(106, yMass - 21, 68, 42, gold);
      arrow(67, 201, 67, 201 + 66 * cos(tau * a * t), violet, 4);
      text("Drive", 26, 95, violet, 17);
      break;
    }
    case 35: {
      const signal = (u) => [52 + 694 * u, 147 - 80 * M.square(a, tau * b * u)];
      for (let i = 0; i < 2 * b; i++) {
        const start = 52 + (694 * i) / (2 * b),
          end = start + 694 / (2 * b);
        dash(start, 147 - 80 * (-1) ** i, end, 147 - 80 * (-1) ** i, dim);
      }
      line(52, 147, 746, 147, dim, 1);
      series(signal, mint, 2.5, 1550);
      circle(...signal((t * 0.15) % 1), 6, gold);
      text("Reconstruction  ·  1 s", 49, 27, white, 19);
      text("Harmonic weights", 50, 293, dim, 17);
      for (let i = 0; i < 12; i++) {
        const n = 2 * i + 1;
        const h = 54 / n;
        if (i < a) rect(230 + i * 44, 346 - h, 23, h, gold);
        text(n, 241 + i * 44, 373, i < a ? white : dim, 15, "center");
      }
      text("Order n", 50, 372, dim, 17);
      break;
    }
    case 36: {
      const plot = (v) => [
        115 + (612 * (v - 25)) / 325,
        342 - (265 * (Math.log10(M.diode(v, b)) + 4)) / 8,
      ];
      frame(115, 77, 612, 265, "350 mV", "Current (µA) · log scale");
      for (let i = -4; i <= 4; i += 2)
        text(fmt(10 ** i), 105, 348 - (265 * (i + 4)) / 8, dim, 16, "right");
      series((u) => plot(25 + 325 * u), mint);
      const [x, y] = plot(a);
      rect(115, 77, x - 115, 265, "#ffbf7017");
      dash(x, 342, x, y, gold);
      dash(115, y, x, y, gold);
      circle(x, y, 7 + sin(t * 3), gold);
      text("25 mV", 115, 370, dim, 18);
      text(fmt(M.diode(a, b)) + " µA", 723, 44, gold, 23, "right");
      break;
    }
    case 37: {
      const scale = 148 / max(a, b),
        ra = a * scale,
        rb = b * scale;
      const x = 400 - 2 * rb;
      const rot = (-tau * t) / 5;
      const gear = (X, n, angle, col) => {
        const r = n * scale;
        const points = [];
        c.save();
        c.translate(X, 196);
        c.rotate(angle);
        for (let j = 0; j < n; j++)
          for (const [u, z] of [
            [-0.5, -1],
            [-0.3, -1],
            [-0.17, 0.94],
            [0.17, 0.94],
            [0.3, -1],
            [0.5, -1],
          ]) {
            const q = (tau * (j + u)) / n;
            points.push([(n + z) * scale * cos(q), (n + z) * scale * sin(q)]);
          }
        poly(points, col + "44", col, 2);
        circle(0, 0, r * 0.72, ink, col, 3);
        for (let j = 0; j < 6; j++)
          line(
            0,
            0,
            r * 0.71 * cos((tau * j) / 6),
            r * 0.71 * sin((tau * j) / 6),
            col,
            r * 0.09,
          );
        circle(0, 0, r * 0.19, ink, col, 3);
        circle(r * 0.82, 0, 4, white);
        c.restore();
      };
      gear(x + rb, a, rot, mint);
      gear(x + rb + ra + rb, b, PI + PI / b - (rot * a) / b, gold);
      text("Driver  ·  " + a + " teeth", 34, 35, mint, 19);
      text("Follower  ·  " + b + " teeth", 766, 35, gold, 19, "right");
      text("12 rpm", 34, 379, mint, 20);
      text(fmt((-12 * a) / b) + " rpm", 766, 379, gold, 20, "right");
      break;
    }
    case 38: {
      const values = Array.from({ length: 21 }, (_, k) => M.position(a, b, k));
      const lo = min(0, ...values),
        hi = max(1.1, ...values),
        range = hi - lo;
      const y = (u) => 327 - ((u - lo) * 238) / range;
      frame(84, 72, 642, 267, "20 updates", "Position (m)");
      dash(84, y(1), 726, y(1), gold, 2.5);
      text("1 m", 739, y(1) + 6, gold, 16);
      text(fmt(lo), 75, 333, dim, 16, "right");
      text(fmt(hi), 75, 94, dim, 16, "right");
      const points = values.map((v, i) => [84 + (642 * i) / 20, y(v)]);
      path(points, mint, 2);
      for (const p of points) circle(...p, 4, mint);
      const k = Math.floor((t * 4) % 21);
      circle(...points[k], 7, gold);
      text("k = " + k, 726, 40, white, 20, "right");
      break;
    }
    case 39: {
      const col = spectrum(a),
        x = 275,
        y = 201;
      // Fit the full -90° … +90° fan to the viewport.
      const radius = 168;
      circle(x, y, radius, null, "#425e80", 2, -PI / 2, PI / 2);
      for (let i = 0; i < 5; i++)
        line(
          21 + ((i + t) % 5) * 42,
          124,
          21 + ((i + t) % 5) * 42,
          278,
          col,
          2,
        );
      for (let i = -14; i <= 14; i++) rect(x - 7, y + i * 8, 14, 5, dim);
      const step = a * b * 1e-6,
        n = Math.floor(1 / step + 1e-9);
      for (let j = -n; j <= n; j++) {
        const q = Math.asin(min(1, Math.max(-1, j * step)));
        const X = x + radius * cos(q),
          Y = y - radius * sin(q);
        line(x, y, X, Y, col, j === 1 ? 4 : 1.7);
        circle(X, Y, 4, col);
        if (abs(j) <= 1) text(j > 0 ? "+1" : j, X + 14, Y + 5, white, 18);
      }
      text("Incoming light", 26, 82, col);
      text("Orders", 603, 89, dim, 19);
      text("−" + n + " to +" + n, 604, 129, white, 27);
      text("First angle", 604, 222, dim, 19);
      text(fmt(M.grating(a, b)) + "°", 604, 264, col, 27);
      break;
    }
    case 40: {
      const peak = M.peak(a),
        R = 30 * b;
      const col =
        a < 4300
          ? "#ff9b4d"
          : a < 6000
            ? "#ffe0a0"
            : a < 7800
              ? "#e6f3ff"
              : "#9ccfff";
      const glow = c.createRadialGradient(141, 198, R * 0.8, 141, 198, 1.4 * R);
      glow.addColorStop(0, col);
      glow.addColorStop(1, "#ffc56000");
      circle(141, 198, 1.4 * R, glow);
      circle(141, 198, R, col);
      text(a + " K", 141, 349, col, 24, "center");
      frame(304, 85, 440, 242, "1,600 nm", "Relative radiance");
      const X = (w) => 304 + ((w - 100) * 440) / 1500;
      c.save();
      c.globalAlpha = 0.29;
      for (let w = 400; w < 700; w += 2) rect(X(w), 85, 1.2, 242, spectrum(w));
      c.restore();
      const at = (w) => [X(w), 327 - 225 * M.planck(w, a)];
      series((u) => at(100 + 1500 * u), white, 3, 600);
      dash(X(peak), 102, X(peak), 327, gold);
      circle(X(peak), 102, 6 + 1.5 * cos(t * 3), gold);
      text("100 nm", 304, 355, dim, 17);
      text("Peak  " + Math.round(peak) + " nm", 745, 49, gold, 20, "right");
      break;
    }
    default:
      throw new Error("Unknown experiment " + id);
  }
}
