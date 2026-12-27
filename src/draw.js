import { lightClockPath } from "./experiments/models.js";
import { scene } from "./experiments/visuals.js";
import { investigation } from "./experiments/investigation-scenes.js";
import { range, spring, orbit, euler, gamma } from "./labs.js";
const { sin, cos, PI, sqrt, exp, asin, abs, max, min } = Math,
  rad = PI / 180,
  tau = 2 * PI;
const mint = "#63efcd",
  gold = "#ffbf70",
  blue = "#6dbafa",
  pale = "#d5e6fb";
export { fmt as format } from "./experiments/graphics.js";
export function draw(c, id, [a, b], t, yaw = 0.4, pitch = 0.42) {
  const w = c.canvas.width,
    h = c.canvas.height;
  c.save();
  c.scale(w / 800, h / 400);
  function rect(x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function line(pts, col = mint, width = 3) {
    c.beginPath();
    for (const p of pts) c.lineTo(...p);
    c.lineWidth = width;
    c.strokeStyle = col;
    c.stroke();
  }
  function curve(fn, col, width = 3, n = 300) {
    line(
      Array.from({ length: n + 1 }, (_, i) => fn(i / n)),
      col,
      width,
    );
  }
  function dot(x, y, r = 6, col = gold) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fillStyle = col;
    c.fill();
  }
  function label(s, x, y, col = pale, size = 20) {
    c.font = "500 " + size + "px sans-serif";
    c.fillStyle = col;
    c.fillText(s, x, y);
  }
  function axes(top, end) {
    line(
      [
        [65, 42],
        [65, 344],
        [742, 344],
      ],
      "#7690af",
      2,
    );
    label(top, 70, 31);
    label(end, 653, 376);
    label("0", 40, 352);
  }
  function project(x, y, z) {
    let d = x * sin(yaw) + z * cos(yaw);
    return [
      400 + x * cos(yaw) - z * sin(yaw),
      200 - y * cos(pitch) + d * sin(pitch),
      y * sin(pitch) + d * cos(pitch),
    ];
  }
  function path3(fn, r) {
    let p = fn(0);
    for (let i = 1; i <= 600; i++) {
      const q = fn(i / 600);
      if (q[2] > 0 || Math.hypot(q[0] - 400, q[1] - 200) > r)
        line([p, q], q[2] > 0 ? mint : "#408d9f", 3);
      p = q;
    }
  }
  function ball(p, r = 9, col = gold) {
    if (p[2] > 0 || Math.hypot(p[0] - 400, p[1] - 200) > r)
      dot(p[0], p[1], 9, col);
  }
  rect(0, 0, 800, 400, "#081625");
  for (let x = 0; x < 800; x += 40) rect(x, 0, 1, 400, "#142839");
  for (let y = 0; y < 400; y += 40) rect(0, y, 800, 1, "#142839");
  c.lineJoin = c.lineCap = "round";
  if (id >= 41) investigation(c, id, a, b, t, yaw, pitch);
  else if (id >= 13) scene(c, id, a, b, t, yaw, pitch);
  else
    switch (id) {
      case 1: {
        axes("45 m", "100 m");
        const d = range(a, b),
          flight = (2 * a * sin(b * rad)) / 9.81;
        const at = (u) => [
          65 + 6.6 * d * u,
          344 - 6.6 * 4.905 * flight ** 2 * u * (1 - u),
        ];
        c.setLineDash([6, 7]);
        curve(at, "#51809e");
        c.setLineDash([]);
        const u = min(1, (t % (flight + 0.45)) / flight);
        curve((x) => at(u * x));
        dot(...at(u), 10);
        dot(...at(1), 5, pale);
        break;
      }
      case 2: {
        const f = cos((t * tau) / spring(a, b)),
          x = 400 + 225 * f;
        rect(58, 80, 12, 172, pale);
        rect(70, 249, 665, 3, pale);
        line(
          [
            [400, 65],
            [400, 250],
          ],
          "#567794",
        );
        curve(
          (u) => [70 + u * (x - 104), 201 + 22 * sin(12 * tau * u)],
          mint,
          4,
          500,
        );
        rect(x - 34, 153, 68, 96, gold);
        label(a + " kg", x - 21, 206, "#102031");
        label("Elastic", 80, 308, mint);
        label("Kinetic", 80, 353, gold);
        rect(184, 291, 520 * f * f, 18, mint);
        rect(184, 336, 520 * (1 - f * f), 18, gold);
        break;
      }
      case 3: {
        const envelope = (u) => cos(PI * (a - b) * (u + t * 0.12));
        curve(
          (u) => [
            45 + 710 * u,
            200 + 130 * envelope(u) * sin(PI * (a + b) * (u + t * 0.12)),
          ],
          mint,
          1.3,
          2200,
        );
        for (let s of [-1, 1])
          curve(
            (u) => [45 + 710 * u, 200 + s * 130 * abs(envelope(u))],
            gold,
            3,
            600,
          );
        label("1 second", 352, 375);
        break;
      }
      case 4: {
        axes("5 V", "10 s");
        const rc = (a * b) / 1000,
          point = (u) => [65 + 660 * u, 344 - 296 * (1 - exp((-u * 10) / rc))];
        line(
          [
            [65 + 66 * rc, 344],
            [65 + 66 * rc, 45],
          ],
          gold,
          2,
        );
        curve(point, "#42647c");
        let u = (t % 10) / 10;
        curve((x) => point(u * x));
        dot(...point(u), 9);
        break;
      }
      case 5: {
        const helix = (u) =>
          project(
            208 * u - 104,
            ((26 * b) / a) * cos(16 * a * u),
            ((26 * b) / a) * sin(16 * a * u),
          );
        line([project(-280, 0, 0), project(280, 0, 0)], blue, 2);
        path3(helix, 0);
        ball(helix((t % 16) / 16), 0);
        label("B  ·  field axis", 32, 44, blue);
        break;
      }
      case 6: {
        rect(0, 200, 800, 200, "#1b638655");
        line(
          [
            [0, 200],
            [800, 200],
          ],
          blue,
        );
        c.setLineDash([5, 8]);
        line(
          [
            [400, 15],
            [400, 385],
          ],
          pale,
          2,
        );
        c.setLineDash([]);
        const k = asin(sin(a * rad) / b);
        const ray = (u) =>
          u < 0
            ? [400 + u * sin(a * rad), 200 + u * cos(a * rad)]
            : [400 + u * sin(k), 200 + u * cos(k)];
        line([ray(-180), [400, 200]], gold, 4);
        line([[400, 200], ray(180)], mint, 4);
        dot(
          ...ray(
            min(
              180,
              ((t * 170) % (180 + 180 * b)) - 180 > 0
                ? (((t * 170) % (180 + 180 * b)) - 180) / b
                : ((t * 170) % (180 + 180 * b)) - 180,
            ),
          ),
          8,
          "white",
        );
        label("n = 1", 32, 44, gold);
        label("n = " + b, 32, 373, mint);
        break;
      }
      case 7: {
        const w = 18 * b;
        rect(100, 56, w, 285, "#277ba52e");
        line(
          [
            [660, 55],
            [100, 55],
            [100, 340],
            [660, 340],
          ],
          pale,
          5,
        );
        rect(100 + w, 56, 20, 284, blue);
        rect(120 + w, 180, 680 - w, 40, "#597791");
        const bounce = (u) => 1 - abs((u % 2) - 1);
        for (let i = 1; i <= 86; i++) {
          let s = t * 90 * sqrt(a / 300);
          dot(
            106 + (w - 12) * bounce(31.37 * i + (s * (1 + cos(i))) / (w - 12)),
            62 + 270 * bounce(8.21 * i + (s * (1 + sin(i))) / 270),
            4,
            i % 3 ? mint : gold,
          );
        }
        break;
      }
      case 8: {
        const area = (x) => 20 + (b - 20) * min(1, max(0, (x - 260) / 280));
        for (let s of [-1, 1])
          curve((u) => [u * 800, 200 + s * area(800 * u) * 5], pale);
        // Equal increments of swept area give equal travel times.
        const distances = [0];
        for (let x = 1; x <= 800; x++)
          distances.push(distances[x - 1] + area(x) / 20);
        for (let j = 0; j < 7; j++)
          for (let i = 0; i < 12; i++) {
            const d =
              ((distances[800] * (i + 0.14 * j)) / 12 + t * a * 49) %
              distances[800];
            const x = distances.findIndex((k) => k >= d);
            dot(x, 200 + (j - 3) * area(x) * 1.4, 4, j === 3 ? gold : mint);
          }
        label("20 cm²", 32, 47);
        label(b + " cm²", 655, 34);
        break;
      }
      case 9: {
        for (let i = 0; i < 112; i++)
          dot((i * 127) % 800, (i * i * 37) % 400, 1, "#b4dffe");
        const radius = (180 * 6371) / a;
        const grad = c.createRadialGradient(
          400 - radius * 0.46,
          200 - radius * 0.6,
          1,
          400,
          200,
          radius,
        );
        grad.addColorStop(0, "#9affdb");
        grad.addColorStop(0.6, "#317cc7");
        grad.addColorStop(1, "#092447");
        dot(400, 200, radius, grad);
        const pos = (u) =>
          project(
            180 * cos(tau * u),
            180 * sin(tau * u) * sin(b * rad),
            180 * sin(tau * u) * cos(b * rad),
          );
        path3(pos, radius);
        ball(pos((t * 1200) / orbit(a)), radius);
        break;
      }
      case 10: {
        axes("24 m", "3 s");
        const u = t % 4 > 3 ? 3 : t % 4;
        const exact = (x) => [65 + 220 * x, 344 - 12 * 0.5 * b * x * x];
        const step = (x) => [65 + 220 * x, 344 - 12 * euler(a, x, b)];
        curve((x) => exact(x * 3));
        curve((x) => step(x * 3), gold);
        dot(...exact(u), 7, mint);
        dot(...step(u), 7);
        break;
      }
      case 11: {
        const x = (u) => 400 + u * b * 132 - b * 66;
        for (const i of [0, 1])
          line(
            [
              [x(i), 18],
              [x(i), 382],
            ],
            pale,
            5,
          );
        rect(54, 265, 692, 2, "#5d768f");
        curve((u) => [x(u), 265 - (219 * sin(PI * a * u) ** 2) / b]);
        curve(
          (u) => [
            x(u),
            265 -
              (100 * sin(PI * a * u) * cos((a * a * t * 2) / b ** 2)) / sqrt(b),
          ],
          gold,
        );
        break;
      }
      case 12: {
        const tick = gamma(a) * b * 0.42;
        const phase = min(1, (t % (tick + 0.25)) / tick);
        const [travel] = lightClockPath(a, 1);
        const scale = min(220, 610 / Math.max(1, travel));
        function screen(fraction) {
          const [x, y] = lightClockPath(a, fraction);
          return [400 + (x - travel / 2) * scale, 200 + scale * (0.5 - y)];
        }
        const [x, y] = screen(phase);
        line([screen(0), screen(0.5), screen(1)], gold, 2.5);
        for (const side of [-1, 1])
          rect(x - 58, 197 + (side * scale) / 2, 116, 6, mint);
        dot(x, y, 10);
        label("Lab frame", 30, 40);
        label("One tick · out and back", 30, 376);
        break;
      }
    }
  c.restore();
}
