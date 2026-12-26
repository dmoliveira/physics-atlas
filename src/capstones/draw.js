// Shared by the project canvas, PNG downloads and film compositor.
// A frame is a pure function of the chosen design and the timeline cursor.
import {
  brushes,
  white,
  dim,
  mint,
  blue,
  gold,
  rose,
  tau,
  ink,
} from "../experiments/graphics.js";

export const selectedRow = (m, p) =>
  Math.round(Math.min(1, Math.max(0, p)) * (m.rows.length - 1));
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const round = (n, d = 2) => Number(n.toFixed(d));
function halo(c, b, x, y, r, tone, strength = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, tone);
  g.addColorStop(1, tone + "00");
  c.save();
  c.globalAlpha = strength;
  b.circle(x, y, r, g);
  c.restore();
}
function sky(b) {
  const { rect, gradient, circle } = b;
  rect(0, 0, 900, 450, gradient(0, 0, 0, 450, "#071322", "#142c48", "#09192b"));
  for (let i = 0; i < 95; i++)
    circle(
      (i * 773 + 11) % 897,
      (i * i * 257 + 19) % 375,
      1 + (i % 4) * 0.2,
      i % 3 === 0 ? "#93d7ff8a" : "#e9f8ff59",
    );
}
function lines(b, x, y, w, h, n, m) {
  for (let j = 0; j <= m; j++)
    b.line(x, y + (h * j) / m, x + w, y + (h * j) / m, "#31506a88", 1.4);
  for (let j = 0; j <= n; j++)
    b.line(x + (w * j) / n, y, x + (w * j) / n, y + h, "#34547277", 1.4);
  b.line(x, y, x, y + h, "#6987a3", 1.6);
  b.line(x, y + h, x + w, y + h, "#6987a3", 1.6);
}
function drone(c, b, x, y, t) {
  const { line, circle, poly, rect, gradient } = b;
  c.save();
  c.translate(x, y);
  for (const side of [-1, 1]) {
    const cx = 33 * side;
    line(0, 0, cx, -9, "#9bacc0", 6);
    rect(cx - 5, -16, 10, 11, "#fdb455");
    circle(cx, -16, 3, white);
    line(cx - 18, -16, cx + 18, -16, "#bceeff50", 4);
    const d = 18 * Math.cos(t * 39);
    line(cx - d, -16, cx + d, -16, "#e7f4ff", 2);
    line(8 * side, 2, 16 * side, 12, gold, 2.3);
    line(11 * side, 12, 21 * side, 12, gold, 2);
    circle(cx, -6, 2.5, side === 1 ? mint : rose);
  }
  poly(
    [
      [-24, -4],
      [-11, -9],
      [15, -9],
      [24, -4],
      [12, 6],
      [-13, 6],
    ],
    gradient(0, -9, 0, 7, "#ffedb2", "#ff9b43", "#9c521e"),
  );
  rect(-8, -7, 18, 4, ink);
  circle(15, -3, 3, white);
  c.restore();
}
function flight(c, b, v, m, i) {
  const { text, poly, rect, circle, gradient, line, dash, path } = b;
  const [t, x, y, vx, vy] = m.rows[i];
  const X = (n) => 68 + 13 * n,
    Y = (n) => 384 - n * 9;
  sky(b);
  for (let j = 0; j < 3; j++) {
    const ridge = seq(32, (k) => [
      k * 30,
      268 +
        j * 57 +
        31 * Math.cos(k * 0.7 + j * 3) +
        14 * Math.cos(k * 1.85 + 3 * j),
    ]);
    poly(
      [[0, 415], ...ridge, [930, 415]],
      ["#203f56", "#193046", "#0d2237"][j],
    );
  }
  lines(b, 68, 114, 780, 270, 6, 3);
  text("Height (m)", 24, 35, dim, 21);
  text(
    round(t, 3) + " s    ·    " + round(Math.hypot(vx, vy)) + " m/s",
    871,
    35,
    white,
    22,
    "right",
  );
  for (let k = 0; k <= 30; k += 10) text(k, 52, Y(k) + 7, dim, 19, "right");
  for (let k = 0; k <= 60; k += 10) text(k, X(k), 415, dim, 19, "center");
  text("Distance (m)", 836, 440, dim, 19, "right");
  rect(68, 384, 780, 6, "#58718c");
  const colour = m.pass[1] ? mint : rose;
  dash(X(20), 88, X(20), 384, "#90d9db", 2);
  line(X(20) - 15, Y(14), X(20) + 15, Y(14), gold, 5);
  text("14 m", X(20) - 18, Y(14) + 30, gold, 19, "right");
  circle(X(20), Y(m.metrics[1]), 6, colour, ink, 2);
  rect(X(35), 384, 26, 8, mint);
  for (const p of [35, 37]) {
    line(X(p), 382, X(p), 368, mint);
    circle(X(p), 368, 3, mint);
  }
  text("Pad", X(36), 435, mint, 19, "center");
  const curve = m.rows.map((r) => [X(r[1]), Y(r[2])]);
  c.setLineDash([5, 8]);
  path(curve, "#c0d9f3a0", 2.5);
  c.setLineDash([]);
  path(curve.slice(0, i + 1), mint, 3.5);
  for (let j = 0; j < i; j += 16) circle(...curve[j], 4, mint);
  const xx = X(x),
    yy = Y(y);
  if (X(v[1] * t) < 940) drone(c, b, X(v[1] * t), Y(v[0]) - 27, t);
  halo(c, b, xx, yy, 25, gold);
  rect(
    xx - 10,
    yy - 10,
    20,
    20,
    gradient(
      xx - 10,
      yy - 10,
      xx + 10,
      yy + 10,
      "#fff4b9",
      "#ffae47",
      "#df6f27",
    ),
  );
  rect(xx - 2, yy - 10, 4, 20, "#8d4e27");
  rect(xx - 10, yy - 2, 20, 4, "#8d4e27");
  if (y > 6) {
    b.arrow(xx + 14, yy, xx + 14 + vx * 2.5, yy, blue, 3);
    b.arrow(xx, yy + 12, xx, yy + 12 - vy * 2.5, gold, 3);
  }
}
function signal(c, b, v, m, i) {
  const { text, rect, path, circle, line, dash } = b;
  const [t, light, , code, estimate] = m.rows[i];
  const X = (t) => 64 + 3184 * t,
    Y = (u) => 361 - 51 * u;
  rect(0, 0, 900, 450, b.gradient(0, 0, 0, 450, "#081525", "#0b2333"));
  lines(b, 64, 55, 796, 306, 5, 6);
  for (let n = 0; n <= 6; n++) text(n, 50, Y(n) + 7, dim, 19, "right");
  for (let n = 0; n <= 250; n += 50)
    text(n, X(n / 1000), 390, dim, 19, "center");
  text("Signal (V)", 24, 33, white, 21);
  text("27 Hz input", 169, 33, mint, 21);
  text("Samples", 320, 33, gold, 21);
  text("Time (ms)", 858, 419, dim, 19, "right");
  dash(64, Y(3.3), 860, Y(3.3), rose, 2.6);
  text("3.3 V limit", 447, 33, rose, 20);
  path(
    m.analogue.map((r) => [X(r[0]), Y(r[2])]),
    mint,
    3,
  );
  path(
    m.rows.map((r) => [X(r[0]), Y(r[4])]),
    "#ffcc8280",
    2,
  );
  for (const [j, row] of m.rows.entries()) {
    const x = X(row[0]),
      y = Y(row[4]);
    line(x, 361, x, y, "#ffbe6c48", 1.4);
    circle(x, y, 5.6, j <= i ? gold : "#684f3b", gold, 1.5);
  }
  dash(X(t), 55, X(t), 361, white, 1.8);
  halo(c, b, X(t), Y(estimate), 25, gold);
  circle(X(t), Y(estimate), 9, gold, white);
  halo(c, b, 568, 26, 32, gold, light / 150);
  circle(568, 26, 4 + light / 25, gold);
  text(
    "Code " + code + " · " + round(estimate, 3) + " V",
    860,
    33,
    white,
    21,
    "right",
  );
  text("Apparent tone  " + m.alias + " Hz", 64, 430, blue, 22);
  text("Step  " + round(m.metrics[2], 3) + " mV", 389, 430, gold, 22);
}
function cooler(c, b, v, m, i) {
  const { rect, line, text, path, circle, dash, gradient, poly } = b;
  const [t, temp, power, duty, , energy] = m.rows[i];
  const X = (n) => 59 + n * 2.02,
    Y = (n) => 276 - (n - 20) * 4;
  rect(0, 0, 900, 450, gradient(0, 0, 900, 450, "#09172a", "#0a202d"));
  text("Board (°C)", 24, 33, white, 21);
  text("60 °C limit", 306, 33, rose, 20);
  text("Threshold " + v[0] + " °C", 665, 33, gold, 20, "right");
  for (const start of [0, 150]) rect(X(start), 56, 202, 220, "#ff9e6e0d");
  lines(b, 59, 56, 606, 220, 6, 5);
  for (let n = 20; n <= 70; n += 10) text(n, 47, Y(n) + 7, dim, 18, "right");
  dash(59, Y(60), 665, Y(60), rose, 2.6);
  dash(59, Y(v[0]), 665, Y(v[0]), gold, 2);
  const pts = m.rows.map((r) => [X(r[0]), Y(r[1])]);
  path(pts, "#488a89", 3);
  path(pts.slice(0, i + 1), mint, 4);
  const watts = m.rows.flatMap((r, k) => [
    [X(k), 382 - 5.3 * r[4]],
    [X(Math.min(k + 1, 300)), 382 - 5.3 * r[4]],
  ]);
  poly([[59, 382], ...watts, [665, 382]], "#85bbff30");
  path(watts, blue, 2.6);
  text("Fan power (W)", 59, 307, blue, 19);
  text("0", 46, 388, dim, 17, "right");
  text("12", 46, 326, dim, 17, "right");
  line(59, 382, 665, 382, "#6b889e");
  for (let n = 0; n <= 300; n += 50) text(n, X(n), 410, dim, 18, "center");
  text("Time (s)", 665, 437, dim, 18, "right");
  dash(X(t), 56, X(t), 382, white, 1.7);
  circle(X(t), Y(temp), 7, mint, white);
  circle(X(t), 382 - 5.3 * m.rows[i][4], 6, blue);
  const heat = temp >= 60 ? rose : gold;
  halo(c, b, 787, 179, 114, heat, 0.28);
  c.save();
  c.translate(787, 179);
  rect(-75, -75, 150, 150, "#234156");
  for (let k = -66; k <= 66; k += 11) rect(k - 2, -72, 5, 144, "#6a8390");
  for (const x of [-67, 67]) for (const y of [-67, 67]) circle(x, y, 4, ink);
  circle(0, 0, 66, "#0c1a28", heat, 3);
  // Integrate duty to avoid a jump in phase when the controller switches.
  const turns = m.rows.slice(0, i).reduce((a, r) => a + r[3], 0) / 100;
  c.rotate(turns * 0.087);
  for (let j = 0; j < 7; j++) {
    c.rotate(tau / 7);
    c.beginPath();
    c.moveTo(8, -6);
    c.bezierCurveTo(23, -27, 48, -29, 56, -3);
    c.bezierCurveTo(32, -5, 39, 18, 8, 7);
    c.fillStyle = gradient(10, 7, 52, -19, "#2c5572", "#87d2e7");
    c.fill();
  }
  circle(0, 0, 13, ink, dim, 3);
  circle(0, 0, 6, heat);
  c.restore();
  text(round(temp, 1) + " °C", 787, 72, heat, 28, "center");
  text("Fan " + duty + "%", 787, 293, mint, 22, "center");
  text("Load " + power + " W", 787, 331, white, 20, "center");
  text(round(energy, 3) + " Wh", 787, 382, blue, 22, "center");
  text("used so far", 787, 411, dim, 18, "center");
}
function eclipse(c, b, v, m, i) {
  const { circle, text, rect, line, path, dash } = b;
  const [t, , flux] = m.rows[i];
  sky(b);
  text("Change in flux (ppm)", 25, 34, dim, 21);
  text("Model", 326, 34, mint, 21);
  text("Samples", 430, 34, gold, 21);
  const X = (t) => 80 + ((t + 3600) * 556) / 7200;
  const max = Math.max(2300, ...m.rows.map((r) => Math.abs(r[2] - 1) * 1e6));
  const extent = Math.ceil(max / 500) * 500;
  const Y = (f) => 209 - (142 * (f - 1) * 1e6) / extent;
  rect(80, 67, 556, 284, "#091825bc");
  lines(b, 80, 67, 556, 284, 4, 4);
  dash(80, 209, 636, 209, "#cfe5ff", 1.6);
  for (const n of [-1, 0, 1])
    text(n * extent, 71, 216 - n * 142, dim, 17, "right", 65);
  for (let n = -60; n <= 60; n += 30)
    text(n, X(n * 60), 381, dim, 18, "center");
  text("Time from mid-transit (min)", 358, 422, dim, 20, "center");
  for (const [j, r] of m.rows.entries())
    circle(X(r[0]), Y(r[2]), j === i ? 6.5 : 3.2, j <= i ? gold : "#c6986999");
  path(
    m.rows.map((r) => [X(r[0]), Y(r[1])]),
    mint,
    3.5,
  );
  dash(X(t), 67, X(t), 351, white, 1.6);
  circle(X(t), Y(flux), 8, null, white, 2);
  const x = 772,
    y = 177,
    R = 93;
  halo(c, b, x, y, 148, gold, 0.58);
  circle(x, y, R, "#ffd882", "#fff0c2", 2);
  const dx = R * t * m.speed;
  b.clip(653, 61, 246, 227, () => {
    line(x - 121, y, x + 121, y, "#92603955", 1.3);
    circle(x + dx, y, R * m.ratio, "#0e1625");
  });
  text(
    Math.abs(dx) < R * (1 + m.ratio) ? "In transit" : "Baseline",
    x,
    49,
    white,
    20,
    "center",
  );
  text("Radius estimate", x, 322, dim, 20, "center");
  text(
    m.estimate > 0 ? round(100 * m.inferred, 2) + "%" : "No dip",
    x,
    362,
    mint,
    31,
    "center",
  );
  text("of stellar radius", x, 395, dim, 19, "center");
}
const views = [flight, signal, cooler, eclipse];
export function drawCapstone(c, id, values, run, progress) {
  c.save();
  c.setTransform(c.canvas.width / 900, 0, 0, c.canvas.height / 450, 0, 0);
  c.lineCap = "round";
  c.lineJoin = "round";
  views[id - 1](c, brushes(c), values, run, selectedRow(run, progress));
  c.restore();
}
