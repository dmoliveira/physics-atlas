import * as M from "./models.js";
import {
  brushes,
  mint,
  gold,
  blue,
  white,
  dim,
  rose,
  ink,
  fmt,
  tau,
} from "./graphics.js";

// Deterministic independent normal draws keep the live and recorded examples
// reproducible without relying on a frame rate or an external random source.
const samples = (() => {
  let seed = 7;
  const uniform = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from(
    { length: 160 },
    () => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(tau * uniform()),
  );
})();

function repeated(b, count, sigma, t) {
  const { line, dash, rect, text, circle, series, frame } = b;
  const { error, bias } = M.repeatability(count, sigma);
  const limit = 3.4 * sigma + bias;
  const x = (v) => 400 + (v * 324) / limit;
  const centre = x(bias);
  frame(
    76,
    72,
    648,
    212,
    "Error (mm)",
    "Relative density · each peak scaled to one",
  );
  dash(x(0), 72, x(0), 300, white, 2);
  dash(centre, 72, centre, 300, gold, 2);
  for (const [spread, col] of [
    [sigma, blue],
    [error, mint],
  ]) {
    rect(
      x(bias - spread),
      73,
      x(bias + spread) - x(bias - spread),
      211,
      col + "21",
    );
    series(
      (u) => [
        76 + 648 * u,
        284 -
          202 * Math.exp(-0.5 * ((limit * (2 * u - 1) - bias) / spread) ** 2),
      ],
      col,
      3,
      600,
    );
  }
  const single = samples[Math.floor(t * 5) % samples.length];
  const average = samples[(Math.floor(t * 5) + 71) % samples.length];
  circle(x(bias + sigma * single), 284, 6, blue, ink);
  circle(x(bias + error * average), 284, 6, mint, ink);
  text("Zero error", x(0) - 12, 326, white, 18, "right");
  text("Bias +0.5 mm", centre + 12, 326, gold, 18);
  text(`One reading  ±${sigma} mm`, 72, 371, blue, 21);
  text(`Mean of ${count}  ±${fmt(error)} mm`, 727, 371, mint, 21, "right");
  line(76, 288, 724, 288, dim, 1);
}

function fit(b, shift, signal, t) {
  const { text, circle, line, dash, frame } = b;
  const { points, slope, intercept, distance } = M.fitSensor(shift, signal);
  const X = (x) => 90 + x * 14.6;
  const Y = (y) => 310 - (y + 10) * 2.2;
  frame(90, 46, 584, 264, "", "Sensor output (mV)");
  for (const n of [0, 20, 40, 60, 80, 100])
    text(n, 74, Y(n) + 6, dim, 18, "right");
  for (const [x, y] of points) {
    text(x, X(x), 338, dim, 18, "center");
    line(X(x), Y(y), X(x), Y(slope * x + intercept), rose, 4);
  }
  line(X(0), Y(intercept), X(40), Y(40 * slope + intercept), mint, 3);
  for (const [x, y] of points) circle(X(x), Y(y), 6, gold, ink);
  dash(90, Y(signal), X(distance), Y(signal), blue, 2);
  dash(X(distance), Y(signal), X(distance), 310, blue, 2);
  circle(X(distance), Y(signal), 8 + Math.sin(t * 4), blue, white, 1.5);
  text(`${signal} mV  →  ${fmt(distance)} cm`, 90, 379, blue, 22);
  text("Distance (cm)", 675, 379, dim, 19, "right");
  text("Fit", 729, 82, mint, 19, "center");
  line(706, 93, 752, 93, mint, 3);
  text("Data", 729, 156, gold, 19, "center");
  circle(729, 173, 7, gold);
  text("Gap", 729, 231, rose, 19, "center");
  line(729, 242, 729, 260, rose, 4);
}

function resonance(b, ratio, resistance, t) {
  const { line, dash, text, circle, frame, series } = b;
  const { current, phase } = M.seriesCircuit(ratio, resistance);
  const X = (r) => 57 + (332 * (r - 0.25)) / 2.75,
    Y = (i) => 305 - 480 * i;
  frame(57, 65, 332, 240, "3 f₀", "Current (A)");
  for (let j = 0; j <= 4; j++)
    text(fmt(j / 8), 47, Y(j / 8) + 5, dim, 16, "right");
  text("¼ f₀", 57, 334, dim, 18);
  dash(X(1), 65, X(1), 305, gold, 2);
  text("f₀", X(1), 334, gold, 18, "center");
  series(
    (u) => [
      X(0.25 + 2.75 * u),
      Y(M.seriesCircuit(0.25 + 2.75 * u, resistance).current),
    ],
    mint,
    4,
  );
  circle(X(ratio), Y(current), 8, gold, ink);
  const signal = (y, angle, col) => {
    line(444, y, 749, y, dim, 1.5);
    series((u) => [444 + 305 * u, y - 44 * Math.cos(tau * u - angle)], col);
  };
  text("Source voltage", 444, 47, blue, 20);
  signal(106, 0, blue);
  text("Series current", 444, 201, mint, 20);
  signal(263, phase, mint);
  const cursor = 444 + 305 * ((t * 0.45) % 1);
  dash(cursor, 64, cursor, 308, white, 1.5);
  text("One cycle", 749, 334, dim, 18, "right");
  text(`Voltage lead  ${fmt(phase / M.deg)}°`, 608, 378, white, 20, "center");
  text(`${fmt(ratio)} f₀ · ${fmt(current)} A`, 225, 378, mint, 20, "center");
}

function power(b, current, degrees, t) {
  const { text, line, dash, series, circle, rect } = b;
  const { phase, apparent, average } = M.acPower(current, degrees);
  const x = (u) => 64 + 675 * u;
  const y = (n) => 263 - 50 * n;
  const voltage = (u) => Math.cos(tau * u);
  const flow = (u) => Math.cos(tau * u - phase);
  const watts = (u) => 2 * voltage(u) * flow(u);
  text("Voltage", 66, 32, blue, 20);
  text("Current", 210, 32, gold, 20);
  text(`Current lag  ${degrees}°`, 739, 32, white, 20, "right");
  line(64, 100, 739, 100, dim, 1.5);
  series((u) => [x(u), 100 - 48 * voltage(u)], blue);
  series((u) => [x(u), 100 - 48 * flow(u)], gold);
  line(64, y(0), 739, y(0), dim, 1.5);
  dash(64, y(average / apparent), 739, y(average / apparent), gold, 2);
  for (let j = 0; j < 400; j++) {
    const u = j / 400;
    if (watts(u) < 0) rect(x(u), y(0), 2, -50 * watts(u), rose + "60");
  }
  series((u) => [x(u), y(watts(u))], mint, 4);
  const v = (t * 0.36) % 1;
  dash(x(v), 42, x(v), 325, white, 1.5);
  circle(x(v), y(watts(v)), 6, white);
  text(`Instantaneous  ${fmt(apparent * watts(v))} W`, 64, 370, mint, 20);
  text(`Average  ${fmt(average)} W`, 739, 370, gold, 20, "right");
}

function rod(b, alpha, seconds, t) {
  const { text, line, frame, series, circle, rect, dash } = b;
  const { centre } = M.coolingRod(alpha, seconds);
  const X = (u) => 70 + 668 * u;
  const Y = (n) => 263 - 5.1 * n;
  const profile = (u) => centre * Math.sin(Math.PI * u);
  frame(70, 59, 668, 204, "40 mm", "Temperature above ambient (K)");
  for (let i = 0; i <= 4; i++)
    text(i * 10, 53, Y(i * 10) + 6, dim, 17, "right");
  series((u) => [X(u), Y(40 * Math.sin(Math.PI * u))], blue, 2.5, 150, true);
  series((u) => [X(u), Y(profile(u))], mint, 4);
  for (let j = 0; j < 160; j++) {
    const amount = profile((j + 0.5) / 160) / 40;
    rect(
      X(j / 160),
      309,
      5,
      31,
      `hsl(${207 - 190 * amount} 85% ${38 + 24 * amount}%)`,
    );
  }
  const u = (1 - Math.cos(t * 1.25)) / 2;
  dash(X(u), Y(profile(u)), X(u), 340, gold, 1.5);
  circle(X(u), Y(profile(u)), 7, gold, ink);
  text("0 mm", 70, 289, dim, 18);
  text(
    `${fmt(profile(u))} K at ${fmt(u * 40)} mm`,
    400,
    378,
    gold,
    20,
    "center",
  );
  line(70, 303, 738, 303, dim, 1.5);
  text(`t = ${seconds} s`, 738, 32, mint, 20, "right");
}

function tracer(b, diffusivity, seconds, t) {
  const { text, dash, circle, frame, series } = b;
  const { width, peak } = M.diffusionPulse(diffusivity, seconds);
  // Keep the horizontal scale fixed between runs so that the pulse visibly
  // widens when the diffusion coefficient or the elapsed time increases.
  const X = (x) => 400 + (x * 324) / 120,
    Y = (f) => 309 - (113 * f) / peak;
  const density = (x, sigma) =>
    Math.exp(-0.5 * (x / sigma) ** 2) / (Math.sqrt(tau) * sigma);
  frame(76, 66, 648, 243, "+120 mm", "Position density (1/mm)");
  dash(400, 66, 400, 309, dim);
  series(
    (u) => [76 + 648 * u, Y(density((u - 0.5) * 240, width / 2))],
    blue,
    3,
    1000,
    true,
  );
  series(
    (u) => [76 + 648 * u, Y(density((u - 0.5) * 240, width))],
    mint,
    4,
    1000,
  );
  const x = width * 2.3 * Math.sin(t * 0.85);
  circle(X(x), Y(density(x, width)), 7, gold, ink);
  text("−120 mm", 76, 338, dim, 18);
  text("0", 400, 338, dim, 18, "center");
  text(`Earlier  ${fmt(seconds / 4)} s`, 75, 377, blue, 20);
  text(`Now  ${seconds} s`, 724, 377, mint, 20, "right");
  text(`Peak  ${fmt(peak)} per mm`, 730, 38, mint, 20, "right");
}

function wave(b, field, ghz, t) {
  const { text, point, line, arrow, series, circle } = b;
  const { wavelength, magnetic } = M.planeWave(field, ghz);
  const extent = 212;
  const phase = (u) => tau * ((u * 20) / wavelength - t * 0.36);
  const amplitude = field * 0.23;
  // Reference planes show the two perpendicular planes of oscillation.
  for (const [axis, colour] of [
    [(x, v) => point(x, v, 0), blue],
    [(x, v) => point(x, 0, v), gold],
  ]) {
    for (const edge of [-70, 70]) {
      const start = axis(-extent, edge),
        end = axis(extent, edge);
      line(start[0], start[1], end[0], end[1], colour + "36", 1.3);
    }
    for (let i = 0; i <= 4; i++) {
      const x = extent * (i / 2 - 1);
      const a = axis(x, -70),
        b = axis(x, 70);
      line(a[0], a[1], b[0], b[1], colour + "36", 1.3);
    }
  }
  const X = (u) => extent * (2 * u - 1);
  const electric = (u) => point(X(u), amplitude * Math.sin(phase(u)), 0);
  const magneticField = (u) => point(X(u), 0, amplitude * Math.sin(phase(u)));
  arrow(
    ...point(-extent - 28, 0, 0).slice(0, 2),
    ...point(extent + 28, 0, 0).slice(0, 2),
    white,
    2.5,
  );
  for (let i = 0; i <= 56; i++) {
    const u = i / 56,
      origin = point(X(u), 0, 0);
    line(origin[0], origin[1], ...electric(u).slice(0, 2), blue + "80", 1.6);
    line(
      origin[0],
      origin[1],
      ...magneticField(u).slice(0, 2),
      gold + "90",
      1.6,
    );
  }
  series(electric, blue, 3.5, 350);
  series(magneticField, gold, 3.5, 350);
  for (const [head, colour] of [
    [electric, blue],
    [magneticField, gold],
  ]) {
    const origin = point(0, 0, 0);
    arrow(origin[0], origin[1], ...head(0.5).slice(0, 2), colour, 4);
  }
  circle(400, 200, 4, white);
  text(`E  ${field} V/m`, 34, 37, blue, 21);
  text(`B  ${fmt(magnetic)} µT`, 766, 37, gold, 21, "right");
  text(`Wavelength  ${fmt(wavelength)} cm`, 35, 378, mint, 20);
  text("Travel along +x", 762, 378, white, 20, "right");
}

function cable(b, load, length, t) {
  const { text, rect, line, circle, path, dash, arrow, frame } = b;
  const { reflection, delay } = M.cableEcho(load, length);
  const left = 96,
    right = 705;
  const clock = (t % 4) / 4;
  const position = left + (right - left) * (1 - Math.abs(clock * 2 - 1));
  rect(left, 96, right - left, 19, "#243f55");
  line(left, 106, right, 106, white, 2);
  rect(left - 28, 80, 30, 52, blue);
  rect(right - 2, 80, 30, 52, gold);
  text("Source", left - 40, 53, blue, 20);
  text(`Load  ${load} Ω`, right + 40, 53, gold, 20, "right");
  text(`${length} m`, 400, 53, white, 21, "center");
  const forward = clock <= 0.5;
  if (forward || reflection !== 0) {
    circle(position, 106, 8, forward ? blue : gold, ink);
    arrow(
      position,
      76,
      position + (forward ? 32 : -32),
      76,
      forward ? blue : gold,
      3,
    );
  }
  text(`${fmt(clock * delay)} ns`, 400, 155, dim, 18, "center");
  const width = 10,
    span = delay + 2 * width;
  const X = (ns) => 90 + (650 * ns) / span;
  const Y = (v) => 257 - 62 * v;
  frame(90, 187, 650, 140, "", "Voltage at source (V)");
  line(90, Y(0), 740, Y(0), dim, 1);
  const pulse = (start, level, col) =>
    path(
      [
        [X(start), Y(0)],
        [X(start), Y(level)],
        [X(start + width), Y(level)],
        [X(start + width), Y(0)],
      ],
      col,
      3,
    );
  pulse(0, 1, blue);
  pulse(delay, reflection, gold);
  dash(X(delay), 188, X(delay), 327, dim, 1.4);
  text("0", 90, 355, dim, 17, "center");
  text(`${delay} ns`, X(delay), 355, dim, 18, "right");
  text("Time", 400, 355, dim, 18, "center");
  text(`Echo  ${fmt(reflection)} V`, 390, 380, gold, 20, "center");
  text("+1", 75, Y(1) + 5, blue, 17, "right");
  text("−1", 75, Y(-1) + 5, dim, 17, "right");
}

const scenes = [repeated, fit, resonance, power, rod, tracer, wave, cable];
export function investigation(c, id, a, b, t, yaw, pitch) {
  scenes[id - 41](brushes(c, yaw, pitch), a, b, t);
}
