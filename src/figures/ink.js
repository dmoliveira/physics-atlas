// All lesson illustrations use the same 600 × 280 coordinate system. Geometry
// follows the example inputs. Units and modelling assumptions belong in captions.
export const mint = "#57e3c3",
  gold = "#ffbc6b",
  blue = "#89baff",
  pink = "#f69eba",
  lilac = "#c0a5fe",
  white = "#ecf6ff",
  soft = "#afc4da",
  edge = "#43607c",
  dim = "#1c354b",
  ink = "#081625";
export const rad = Math.PI / 180,
  tau = 2 * Math.PI;
export const f = (n, d = 2) => String(Number(n.toFixed(d)));
export const repeat = (count, draw) =>
  Array.from({ length: count }, (_, i) => draw(i)).join("");
export const pt = (x, y, r, deg) => [
  x + r * Math.cos(deg * rad),
  y - r * Math.sin(deg * rad),
];
const escape = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const stroke = (c, w, d) =>
  `stroke="${c}" stroke-width="${w}"${d ? ' stroke-dasharray="' + d + '"' : ""}`;
export const fig = (caption, ...shapes) => ({
  caption,
  shapes: shapes.join(""),
});
export function svg({ caption, shapes }, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 600 280" aria-label="${escape(title + ". " + caption)}" stroke-linecap="round" stroke-linejoin="round" font-family="DM Sans Variable, system-ui, sans-serif" font-weight="600">
 <title>${escape(title)}</title><desc>${escape(caption)}</desc>
 <defs>
 <pattern id="fg-grid" width="30" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H30" stroke="#162b40" stroke-width="1.3" fill="none"/></pattern>
 <radialGradient id="fg-sun" cx=".4" cy=".36" r=".62"><stop stop-color="#fffad7"/><stop offset=".6" stop-color="#ffd17a"/><stop offset="1" stop-color="#fb8946"/></radialGradient>
 <radialGradient id="fg-world" cx=".28" cy=".25" r=".78"><stop stop-color="#a7f2dd"/><stop offset=".62" stop-color="#1c889e"/><stop offset="1" stop-color="#133d69"/></radialGradient>
 </defs><rect width="600" height="280" rx="14" fill="${ink}"/><rect width="600" height="280" rx="14" fill="url(#fg-grid)"/>${shapes}</svg>`;
}
export const line = (x, y, u, v, c = edge, w = 3, d) =>
  `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" ${stroke(c, w, d)}/>`;
export const circle = (x, y, r, fill = mint, c = "none", w = 2, d) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${stroke(c, w, d)}/>`;
export const ring = (x, y, r, c = mint, w = 3, d) =>
  circle(x, y, r, "none", c, w, d);
export const ellipse = (x, y, rx, ry, c = mint, w = 3, fill = "none", d) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${stroke(c, w, d)}/>`;
export const box = (
  x,
  y,
  width,
  height,
  fill = dim,
  c = "none",
  r = 6,
  w = 2,
) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}" ${stroke(c, w)}/>`;
export const text = (x, y, s, c = white, size = 23, anchor = "middle") =>
  `<text x="${x}" y="${y}" fill="${c}" stroke="${ink}" stroke-width="5" paint-order="stroke" font-size="${size}" text-anchor="${anchor}" dominant-baseline="central">${escape(s)}</text>`;
export const path = (points, c = mint, w = 4, fill = "none", d) =>
  `<polyline points="${points.map(([x, y]) => f(x) + "," + f(y)).join(" ")}" fill="${fill}" ${stroke(c, w, d)}/>`;
export const poly = (points, fill, c = "none", w = 2) =>
  path([...points, points[0]], c, w, fill);
export const group = (x, y, shape, angle = 0, scale = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${shape}</g>`;
export function arrow(x, y, u, v, c = mint, w = 4) {
  const l = Math.hypot(u - x, v - y);
  if (l < 0.01) return "";
  const tip = Math.min(17, l * 0.39);
  return group(
    x,
    y,
    line(0, 0, l - tip * 0.6, 0, c, Math.min(w, l * 0.24)) +
      poly(
        [
          [l, 0],
          [l - tip, tip * 0.51],
          [l - tip * 0.85, 0],
          [l - tip, -tip * 0.51],
        ],
        c,
      ),
    Math.atan2(v - y, u - x) / rad,
  );
}
export const vector = (x, y, n, theta, c = mint, w = 4) =>
  arrow(x, y, ...pt(x, y, n, theta), c, w);
export const curve = (fn, c = mint, w = 4, count = 120, d) =>
  path(
    Array.from({ length: count + 1 }, (_, i) => fn(i / count)),
    c,
    w,
    "none",
    d,
  );
export const arc = (x, y, r, a, b, c = mint, w = 4, d) =>
  curve(
    (t) => pt(x, y, r, a + (b - a) * t),
    c,
    w,
    Math.max(4, Math.ceil(Math.abs(a - b) / 3)),
    d,
  );
export const point = (x, y, c = gold, r = 7) => circle(x, y, r, c, ink, 2);
export const measure = (x, y, u, c = soft) =>
  line(x, y, u, y, c, 2) +
  line(x, y - 7, x, y + 7, c, 2) +
  line(u, y - 7, u, y + 7, c, 2);
export const rule = (x, y, u, n, c = edge) =>
  line(x, y, u, y, c) +
  repeat(n + 1, (i) =>
    line(
      x + ((u - x) * i) / n,
      y,
      x + ((u - x) * i) / n,
      y + (i % 5 === 0 ? 17 : 9),
      c,
      2,
    ),
  );
export const axle = (x, y, r, c = blue) =>
  circle(x, y, r, ink, c, 4) + circle(x, y, r * 0.35, c);
export const cart = (x, y, c = mint) =>
  group(
    x,
    y,
    box(-36, -28, 72, 36, dim, c, 8, 3) +
      box(-20, -43, 40, 15, c, "none", 6) +
      circle(-15, -10, 5, c) +
      circle(15, -10, 5, c) +
      axle(-22, 10, 10, c) +
      axle(22, 10, 10, c),
  );
export const spring = (x, y, u, c = mint, n = 9, h = 14) =>
  path(
    [
      [x, y],
      [x + (u - x) * 0.11, y],
      ...Array.from({ length: n * 2 }, (_, i) => [
        x + (u - x) * (0.14 + (0.72 * i) / (n * 2 - 1)),
        y + h * (i % 2 ? 1 : -1),
      ]),
      [u - (u - x) * 0.11, y],
      [u, y],
    ],
    c,
    4,
  );
export const star = (x, y, r = 40) =>
  circle(x, y, r * 1.3, "#ffc36314") +
  circle(x, y, r * 1.14, "#ffc3631c") +
  circle(x, y, r, "url(#fg-sun)");
export const world = (x, y, r = 38) =>
  circle(x, y, r, "url(#fg-world)", blue, 1.2) +
  ellipse(x, y, r, r * 0.28, "#b4eced99", 2) +
  ellipse(x, y, r * 0.44, r, "#b4eced66", 2);
export const waveform = (x, y, w, a, n, c = mint, offset = 0) =>
  curve(
    (t) => [x + w * t, y - a * Math.sin(t * tau * n + offset)],
    c,
    4,
    Math.max(140, Math.ceil(n * 26)),
  );
export const base = (x = 45, y = 224, u = 557, v = 44) =>
  arrow(x, y, u, y, edge, 3) + arrow(x, y, x, v, edge, 3);
export const band = (x, y, length, c = mint, h = 18) =>
  box(
    Math.min(x, x + length),
    y - h / 2,
    Math.abs(length),
    h,
    c,
    "none",
    Math.min(6, Math.abs(length) / 2),
  );
export const gauge = (x, y, r, p, c = mint) =>
  ring(x, y, r, dim, 14) +
  arc(x, y, r, 90, 90 - 360 * Math.max(0, Math.min(1, p)), c, 14);
export function bars(
  items,
  maximum = Math.max(...items.map((a) => Math.abs(a[1])), 0.001),
) {
  const signed = items.some((a) => a[1] < 0),
    x = signed ? 335 : 185,
    dx = signed ? 157 : 300,
    h = 232 / items.length;
  return repeat(items.length, (i) => {
    const [label, value, c, shown] = items[i],
      y = 24 + h * (i + 0.5);
    return (
      text(24, y, label, soft, 22, "start") +
      line(178, y, 490, y, dim, 16) +
      band(x, y, (dx * value) / maximum, c, 18) +
      line(x, y - 16, x, y + 16, soft, 2) +
      text(578, y, shown ?? f(value), c, 22, "end")
    );
  });
}
