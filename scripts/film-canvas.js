// Browser-side film compositor. All equations, paths and plots use live course data.
import { curves, series } from "../src/film/curves.js";
import { draw, format } from "../src/draw.js";
import { capstones } from "../src/capstones/catalog.js";
import { drawCapstone } from "../src/capstones/draw.js";
import { paths } from "../src/course.js";
import { labs, range } from "../src/labs.js";

const mint = "#6bf0cf",
  gold = "#ffca82",
  white = "#f5f9ff",
  dim = "#a5bad1",
  navy = "#071425";
const pad = (n) => String(n).padStart(2, "0");
const clamp = (n) => Math.max(0, Math.min(1, n));
const smooth = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));

function padCanvas(w, h) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d", { alpha: false });
}
const c = padCanvas(1280, 720),
  sim = padCanvas(864, 432);
function box(x, y, w, h, tone, r = 0) {
  c.fillStyle = tone;
  if (!r) c.fillRect(x, y, w, h);
  else {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
}
function text(
  s,
  x,
  y,
  size,
  tone = white,
  max = 1160,
  weight = 650,
  align = "left",
  family = "DM Sans Variable",
) {
  c.fillStyle = tone;
  c.textAlign = align;
  c.font = `${weight} ${size}px "${family}", "Arial", sans-serif`;
  c.fillText(s, x, y, max);
}
function lines(s, x, y, width, size, weight, tone, space, face) {
  const words = s.split(" ");
  let line = "";
  c.font = `${weight} ${size}px "${face}",sans-serif`;
  for (const word of words) {
    if (line && c.measureText(line + " " + word).width > width) {
      text(line, x, y, size, tone, width, weight, "left", face);
      y += space;
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  text(line, x, y, size, tone, width, weight, "left", face);
  return y;
}
function circle(x, y, r, tone) {
  c.fillStyle = tone;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}
function path(points, tone, w) {
  c.beginPath();
  for (const [x, y] of points) c.lineTo(x, y);
  c.strokeStyle = tone;
  c.lineWidth = w;
  c.stroke();
}
function header(icon, p, i, title, accent) {
  c.drawImage(icon, 50, 26, 38, 38);
  text(
    "Physics Atlas",
    100,
    54,
    24,
    white,
    220,
    800,
    "left",
    "Manrope Variable",
  );
  box(274, 33, 1, 24, "#47677a");
  text(
    (p.order ? "Path " + pad(p.order) : "Capstone " + p.year) +
      "   /   " +
      p.title,
    300,
    54,
    21,
    mint,
    510,
  );
  text(
    i ? title : "YEAR " + p.year + "   /   " + p.level.toUpperCase(),
    1228,
    54,
    21,
    accent,
    405,
    700,
    "right",
  );
}
function cover(image, movie, p, icon, t) {
  // The commissioned path artwork remains still. Text fades in above it.
  const scale = Math.max(1280 / image.width, 720 / image.height);
  c.drawImage(
    image,
    (1280 - scale * image.width) * (movie.id === 21 ? 0.19 : 0.5),
    (720 - scale * image.height) / 2,
    image.width * scale,
    image.height * scale,
  );
  const fog = c.createLinearGradient(0, 0, 1280, 0);
  fog.addColorStop(0, "#051123");
  fog.addColorStop(0.44, "#061327ea");
  fog.addColorStop(0.76, "#06132766");
  fog.addColorStop(1, "#06132716");
  box(0, 0, 1280, 720, fog);
  const shade = c.createLinearGradient(0, 0, 0, 720);
  shade.addColorStop(0, "#030c19e0");
  shade.addColorStop(0.24, "#030c1900");
  shade.addColorStop(0.65, "#030c1911");
  shade.addColorStop(1, "#030c19de");
  box(0, 0, 1280, 720, shade);
  header(icon, p, 0, "", white);
  c.save();
  c.globalAlpha = smooth(t / 0.42);
  box(56, 177, 76, 5, mint);
  const end = lines(
    movie.title,
    53,
    274,
    788,
    76,
    800,
    white,
    87,
    "Manrope Variable",
  );
  c.globalAlpha = smooth((t - 0.55) / 0.45);
  lines(
    movie.question,
    56,
    end + 70,
    715,
    34,
    520,
    "#cce3f5",
    44,
    "DM Sans Variable",
  );
  c.restore();
}

function work(movie, scene, u) {
  const { x, y, focus, min, max, fn, fixed } = curves[movie.id];
  const { points, low, high } = series(movie.id, 180);
  const xpix = (v) => 744 + (433 * (v - min)) / (max - min),
    ypix = (v) => 462 - (220 * (v - low)) / (high - low);
  box(50, 167, 582, 404, "#122336", 22);
  text("WORKED EXAMPLE", 78, 217, 20, mint, 440, 750);
  scene.steps.forEach((line, j) => {
    const reveal = smooth((u - [0.01, 0.245, 0.53][j]) / 0.075);
    c.save();
    c.globalAlpha = reveal;
    const ypos = 297 + 104 * j;
    if (j) box(79, ypos - 67, 522, 1, "#334a61");
    text(pad(j + 1), 78, ypos - 3, 19, dim, 45);
    text(
      line,
      125,
      ypos + 7 * (1 - reveal),
      37,
      j === 2 ? gold : white,
      477,
      650,
    );
    c.restore();
  });
  box(657, 167, 573, 404, "#0b1c2e", 22);
  text(y, 690, 215, 24, mint, 320, 700);
  const at = min + (max - min) * smooth(u / 0.54);
  const marker = at + (focus - at) * smooth((u - 0.56) / 0.19);
  const toXY = ([x, y]) => [xpix(x), ypix(y)];
  for (let j = 0; j <= 4; j++) box(744, 242 + 55 * j, 433, 1, "#32475c");
  box(744, 242, 1, 220, "#697f93");
  if (low < 0) box(744, ypix(0), 433, 1, "#7995ac");
  for (const v of [low, high])
    text(format(v), 730, ypix(v) + 7, 19, dim, 62, 550, "right");
  text(format(min), 744, 495, 20, dim, 94, 550, "center");
  text(format(max), 1177, 495, 20, dim, 94, 550, "center");
  text(x, 960, 535, 23, white, 454, 650, "center");
  c.lineJoin = "round";
  c.lineCap = "round";
  path(points.map(toXY), "#2b5b64", 3);
  const reveal = points.filter(([v]) => v <= at);
  if (reveal.length > 1) path(reveal.map(toXY), mint, 4);
  const X = xpix(marker),
    Y = ypix(fn(marker));
  c.setLineDash([5, 6]);
  path(
    [
      [X, 462],
      [X, Y],
      [744, Y],
    ],
    "#ffca8288",
    2,
  );
  c.setLineDash([]);
  circle(X, Y, 13, "#ffc46945");
  circle(X, Y, 7, gold);
  text(
    format(marker) +
      " → " +
      (movie.id === 24 ? Number(fn(marker).toFixed(4)) : format(fn(marker))),
    1195,
    215,
    23,
    gold,
    185,
    700,
    "right",
  );
  text(fixed, 640, 622, 28, white, 1130, 600, "center");
}

function labScene(scene, i, u, t) {
  const { lab: id, a, b } = scene;
  const l = labs[id - 1],
    params = [a, b];
  let motion =
    id === 20 ? u * b * 1.4 : id === 4 ? 10 * u : id === 27 ? 10 * u : t;
  if (id === 1) {
    const flight = (2 * a * Math.sin((b * Math.PI) / 180)) / 9.81;
    // Stop the low throw at first contact. The dashed continuation is hypothetical.
    const contact = 0.5 - 17.8 / (1.08 * 6.6 * range(a, b));
    const progress =
      b === 30
        ? Math.min(contact, u * 1.08)
        : u < 0.35
          ? u / 0.7
          : u < 0.57
            ? 0.5
            : Math.min(1, 0.5 + (u - 0.57) / 0.7);
    motion = progress * flight;
  }
  const angle = 0.34 + (l.spatial ? 0.58 * Math.sin(u * Math.PI * 1.35) : 0);
  draw(sim, id, params, motion, angle, 0.41);
  c.save();
  c.beginPath();
  c.roundRect(50, 154, 864, 432, 18);
  c.clip();
  c.drawImage(sim.canvas, 50, 154);
  if (id === 1) {
    // The two low/high trajectories share a landing point in the absence of a wall.
    const x = 50 + 1.08 * (65 + (6.6 * range(a, b)) / 2),
      y = 154 + 1.08 * 344;
    const height = 1.08 * 6.6 * 15;
    box(x - 7, y - height, 14, height, "#ffa09aa1", 2);
    box(x - 19, y - height - 1, 38, 3, "#ffa9a3");
    text("15 m", x + 21, y - height + 17, 23, "#ffa9a3", 88);
    if (i === 1 && u > 0.46) {
      text("Impact", x - 31, y - 85, 22, "#ffb2ad", 121, 650, "right");
    }
    if (i > 1) {
      c.setLineDash([6, 7]);
      const points = Array.from({ length: 80 }, (_, k) => {
        const s = k / 79;
        return [
          50 + 1.08 * (65 + 6.6 * range(a, 30) * s),
          y - 1.08 * 6.6 * 4.905 * ((2 * a * 0.5) / 9.81) ** 2 * s * (1 - s),
        ];
      });
      path(points, "#b2d0ed90", 2);
      c.setLineDash([]);
    }
  }
  c.restore();
  box(936, 154, 294, 432, "#102235", 18);
  let y = 190;
  const controls = l.controls.map(([name, unit], k) => [
    name,
    params[k] + (unit ? " " + unit : ""),
  ]);
  const results = Object.entries(l.read(a, b)).map(([key, v]) => [
    key,
    format(v),
  ]);
  if (id === 1 && i === 1) {
    results[0][0] = "Unobstructed range (m)";
    results[1][0] = "Free arc peak (m)";
    results[2][0] = "Free flight (s)";
  }
  const dy = (432 - 32) / (controls.length + results.length);
  [...controls, ...results].forEach(([label, value], k) => {
    text(label, 960, y, 20, dim, 246, 550);
    text(value, 960, y + 35, 32, k < 2 ? white : mint, 245, 750);
    if (k === 1) box(960, y + dy - 25, 244, 1, "#435974");
    y += dy;
  });
  text(scene.takeaway, 640, 631, 30, gold, 1160, 700, "center");
}
function projectScene(p, scene, result, u) {
  const stage = Math.min(1, u / 0.88);
  drawCapstone(sim, p.id, scene.settings, result, stage);
  c.save();
  c.beginPath();
  c.roundRect(50, 154, 864, 432, 18);
  c.clip();
  c.drawImage(sim.canvas, 50, 154);
  c.restore();
  box(936, 154, 294, 432, "#102235", 18);
  const rows = [
    ...p.controls.map(([label, unit], i) => [
      label,
      scene.settings[i],
      unit,
      white,
    ]),
    ...p.goals.map(([label, unit], i) => [
      label,
      format(result.metrics[i]),
      unit,
      result.pass[i] ? mint : "#ffa797",
    ]),
  ];
  const dy = 409 / rows.length;
  rows.forEach(([label, value, unit, tone], i) => {
    const y = 184 + i * dy;
    text(label, 958, y, 18, dim, 245, 550);
    text(value + (unit ? " " + unit : ""), 958, y + 28, 26, tone, 240, 730);
    if (i === 2) box(958, y + dy - 20, 244, 1, "#47677a");
  });
  text(scene.takeaway, 640, 631, 28, gold, 1160, 700, "center");
}
async function asset(url) {
  const el = new Image();
  el.src = url;
  await el.decode();
  return el;
}

export async function animator(movie, timing) {
  const { frames, fps } = timing;
  const [mark, image] = await Promise.all([
    asset("/mark.svg"),
    asset(
      "/art/" +
        (movie.capstone
          ? ["capstones", 15, 7, 20][movie.capstone - 1]
          : movie.id) +
        ".webp",
    ),
    document.fonts.load('800 76px "Manrope Variable"'),
    document.fonts.load('700 28px "DM Sans Variable"'),
  ]);
  const p = movie.capstone
    ? capstones[movie.capstone - 1]
    : paths.find((path) => path.film === movie.id);
  const runs = movie.scenes.map((s) =>
    s.settings ? p.model(...s.settings) : null,
  );
  return function frame(n, format = "image/jpeg") {
    const i = frames.findIndex((x) => x > n) - 1,
      scene = movie.scenes[i];
    const t = (n - frames[i]) / fps,
      u = (n - frames[i]) / (frames[i + 1] - frames[i]);
    c.save();
    box(0, 0, 1280, 720, navy);
    if (i === 0) cover(image, movie, p, mark, t);
    else {
      header(
        mark,
        p,
        i,
        scene.settings
          ? "DESIGN TRIAL"
          : scene.lab
            ? labs[scene.lab - 1].name
            : "CALCULATION",
        dim,
      );
      text(
        scene.heading,
        50,
        123,
        45,
        white,
        1172,
        800,
        "left",
        "Manrope Variable",
      );
      if (scene.settings) projectScene(p, scene, runs[i], u);
      else if (scene.lab) labScene(scene, i, u, t);
      else work(movie, scene, u);
    }
    // Leave the lower caption area free of instructional content.
    const total = frames.at(-1);
    for (let k = 0; k < frames.length - 1; k++) {
      const left = 50 + (1180 * frames[k]) / total,
        width = (1180 * (frames[k + 1] - frames[k])) / total - 7;
      box(left, 693, width, 5, "#51637baf", 2);
      if (k <= i) box(left, 693, width * (k === i ? u : 1), 5, mint, 2);
    }
    c.restore();
    return c.canvas.toDataURL(format, 0.94).split(",")[1];
  };
}
