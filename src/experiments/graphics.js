// Vector primitives use an 800 × 400 logical scene independent of screen density.
export const mint = "#5af1cf",
  gold = "#ffc472",
  violet = "#ca9eff",
  blue = "#67b4ff",
  rose = "#ff8e91",
  ink = "#071425",
  white = "#e3efff",
  dim = "#90a9c2";
export const tau = 2 * Math.PI;
export function spectrum(w) {
  const hue = [
    [380, 275],
    [440, 245],
    [490, 190],
    [510, 145],
    [540, 110],
    [580, 53],
    [610, 28],
    [650, 6],
    [780, 0],
  ];
  const i = Math.max(
    1,
    hue.findIndex(([x]) => x >= w),
  );
  const [x1, h1] = hue[i - 1],
    [x2, h2] = hue[i];
  return `hsl(${h1 + ((h2 - h1) * (w - x1)) / (x2 - x1)} 96% 64%)`;
}
export const fmt = (n) =>
  Math.abs(n) > 1e-10 && Math.abs(n) < 0.001
    ? n.toExponential(1)
    : Number(n.toFixed(3)).toString();
export function brushes(c, yaw = 0.3, pitch = 0.35) {
  const { cos, sin } = Math;
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  };
  function gradient(x1, y1, x2, y2, ...colors) {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, i) =>
      g.addColorStop(i / (colors.length - 1), color),
    );
    return g;
  }
  function path(points, stroke, width = 2, fill = null, closed = false) {
    c.beginPath();
    for (const p of points) c.lineTo(p[0], p[1]);
    if (closed) c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }
  const poly = (points, fill, col, width) =>
    path(points, col, width, fill, true);
  const line = (x, y, X, Y, col = dim, width = 2) =>
    path(
      [
        [x, y],
        [X, Y],
      ],
      col,
      width,
    );
  const dash = (x, y, X, Y, col = dim, width = 1.6) => {
    c.setLineDash([7, 7]);
    line(x, y, X, Y, col, width);
    c.setLineDash([]);
  };
  function text(
    value,
    x,
    y,
    col = white,
    size = 19,
    align = "left",
    maxWidth = 780,
  ) {
    c.save();
    c.font = "550 " + size + "px sans-serif";
    c.textAlign = align;
    c.fillStyle = col;
    c.fillText(value, x, y, maxWidth);
    c.restore();
  }
  function circle(x, y, r, fill = mint, stroke, width = 2, a = 0, b = tau) {
    c.beginPath();
    c.arc(x, y, r, a, b);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }
  function arrow(x, y, X, Y, col = mint, width = 3) {
    const length = Math.hypot(X - x, Y - y);
    if (length < 0.2) return;
    const l = Math.min(9 + width, length * 0.42),
      dx = (l * (X - x)) / length,
      dy = (l * (Y - y)) / length;
    line(x, y, X - dx * 0.65, Y - dy * 0.65, col, width);
    poly(
      [
        [X, Y],
        [X - dx + dy * 0.48, Y - dy - dx * 0.48],
        [X - dx - dy * 0.48, Y - dy + dx * 0.48],
      ],
      col,
    );
  }
  function orb(x, y, r, col = mint) {
    const g = c.createRadialGradient(x - 0.35 * r, y - 0.45 * r, 0, x, y, r);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.32, col);
    g.addColorStop(1, "#142741");
    circle(x, y, r, g, col, 1.4);
  }
  function series(fn, color, width = 3, count = 250, dotted = false) {
    if (dotted) c.setLineDash([6, 6]);
    path(
      Array.from({ length: count + 1 }, (_, i) => fn(i / count)),
      color,
      width,
    );
    if (dotted) c.setLineDash([]);
  }
  function frame(left, top, w, h, xLabel, yLabel) {
    const tone = "#4a6680";
    for (let i = 0; i <= 4; i++)
      line(
        left,
        top + (i * h) / 4,
        left + w,
        top + (i * h) / 4,
        tone,
        i === 4 ? 2 : 1,
      );
    line(left, top, left, top + h, dim);
    text(xLabel, left + w, top + h + 28, dim, 18, "right");
    text(yLabel, left, top - 15, dim, 18);
  }
  function clip(x, y, w, h, fn) {
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    fn();
    c.restore();
  }
  function point(x, y, z, scale = 1, ox = 400, oy = 200) {
    const q = x * sin(yaw) + z * cos(yaw);
    return [
      ox + (x * cos(yaw) - z * sin(yaw)) * scale,
      oy - (y * cos(pitch) - q * sin(pitch)) * scale,
      (y * sin(pitch) + q * cos(pitch)) * scale,
    ];
  }
  function faces(mesh) {
    const depth = (f) => f[0].reduce((sum, p) => sum + p[2], 0) / f[0].length;
    mesh
      .sort((a, b) => depth(a) - depth(b))
      .forEach(([p, col, edge]) => poly(p, col, edge, 1.3));
  }
  function box(x, y, z, w, h, d, palette) {
    const f = (i, j, k) =>
      point(x + (i * w) / 2, y + (j * h) / 2, z + (k * d) / 2);
    const corners = [
      f(-1, -1, -1),
      f(1, -1, -1),
      f(1, 1, -1),
      f(-1, 1, -1),
      f(-1, -1, 1),
      f(1, -1, 1),
      f(1, 1, 1),
      f(-1, 1, 1),
    ];
    const surfaces = [
      [0, 1, 5, 4],
      [3, 2, 6, 7],
      [0, 3, 7, 4],
      [1, 2, 6, 5],
      [0, 1, 2, 3],
      [4, 5, 6, 7],
    ];
    return surfaces.map((idx, i) => [
      idx.map((k) => corners[k]),
      palette[[0, 2, 0, 0, 1, 1][i]],
      palette[3],
    ]);
  }
  return {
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
  };
}
