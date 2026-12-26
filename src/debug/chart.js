import { sweep } from "./runner.js";

// Keep any nonfinite expressions or huge values out of SVG attributes.
// The table still reports the result for every actual input in the grid.
export function number(n) {
  if (n === null || !Number.isFinite(n)) return "Undefined";
  if (n === 0) return "0";
  return Math.abs(n) < 1e-4 || Math.abs(n) >= 1e6
    ? n.toExponential(4)
    : String(Number(n.toPrecision(7)));
}
const tick = (n) =>
  n === 0
    ? "0"
    : Math.abs(n) < 1e-3 || Math.abs(n) >= 1e5
      ? n.toExponential(1)
      : String(Number(n.toPrecision(3)));
const shortAxis = (axis) =>
  axis.name + (axis.unit ? " (" + axis.unit + ")" : "");
const left = 92,
  right = 602,
  top = 24,
  bottom = 245;
export function compareChart(problem, run, iy, ix) {
  const samples = sweep(problem, run, iy);
  const visible = (n) => Number.isFinite(n) && Math.abs(n) <= 1e12;
  const span = samples.flatMap((r) => [
    r.target,
    ...(visible(r.value) ? [r.value] : []),
  ]);
  let max = Math.max(...span, 0),
    min = Math.min(...span, 0);
  if (max === min) {
    max += 1;
    min -= 1;
  }
  const gap = Math.max(1e-9, (max - min) * 0.065),
    high = max + gap,
    low = min - gap;
  const X = (x) =>
    left +
    ((x - samples[0].x) * (right - left)) / (samples.at(-1).x - samples[0].x);
  const Y = (y) => top + ((high - y) * (bottom - top)) / (high - low);
  const marks = run.rows[iy],
    shown = marks[ix];
  let grid = "";
  for (let i = 0; i <= 4; i++) {
    const raw = max + ((min - max) * i) / 4;
    const n = Math.abs(raw) < (max - min) * 0.001 ? 0 : raw;
    grid += `<path class="gridline" d="M${left} ${Y(n)} H${right}" />
   <text x="${left - 12}" y="${Y(n) + 6}" text-anchor="end">${tick(n)}</text>`;
  }
  function path(key) {
    let move = true;
    return samples
      .map((p, index) => {
        const n = p[key];
        if (!visible(n)) {
          move = true;
          return "";
        }
        // For a sawtooth from the remainder operator, avoid drawing a near-vertical
        // physical transition between two samples across the wrap.
        if (
          problem.id === 15 &&
          index &&
          key === "value" &&
          Math.abs(n - samples[index - 1].value) > p.y / 2
        )
          move = true;
        const result =
          (move ? "M" : "L") + X(p.x).toFixed(2) + " " + Y(n).toFixed(2);
        move = false;
        return result;
      })
      .join(" ");
  }
  const overlap = samples.every((r) => r.pass);
  const absent = samples.some((r) => !visible(r.value));
  const title =
    problem.output +
    " against " +
    shortAxis(problem.x) +
    ". " +
    (overlap
      ? "Reference and current expression agree across the plot."
      : "See individual results in the table below.");
  return `<div class="d-chart">
 <div class="d-label">${problem.output}</div>
 <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" viewBox="0 0 656 316">
 <title>${title}</title>
 ${grid}
 <path class="base" d="M${left} ${top} V${bottom}H${right}M${left} ${Y(0)}H${right}"/>
 <path class="cursor" d="M${X(shown.x)} ${top}V${bottom}"/>
 <path class="reference-curve" d="${path("target")}"/>
 ${overlap ? "" : `<path class="student-curve" d="${path("value")}"/>`}
 ${marks
   .map(
     (
       r,
       i,
     ) => `<circle cx="${X(r.x)}" cy="${Y(r.target)}" r="${i === ix ? 8 : 4}" class="target-mark"/>
 ${visible(r.value) && !r.pass ? `<rect x="${X(r.x) - (i === ix ? 7 : 4)}" y="${Y(r.value) - (i === ix ? 7 : 4)}" width="${i === ix ? 14 : 8}" height="${i === ix ? 14 : 8}" class="value-mark"/>` : ""}`,
   )
   .join("")}
 <text x="${left}" y="272" text-anchor="middle">${tick(samples[0].x)}</text>
 <text x="${(left + right) / 2}" y="272" text-anchor="middle">${tick((samples.at(-1).x + samples[0].x) / 2)}</text>
 <text x="${right}" y="272" text-anchor="middle">${tick(samples.at(-1).x)}</text>
 <text x="${(left + right) / 2}" y="304" text-anchor="middle">${shortAxis(problem.x)}</text>
 </svg>
 <div class="d-legend">${overlap ? "<span>Curves overlap</span>" : "<span>Reference</span><span>Your model</span>"}</div>
 ${absent ? "<small>Gaps indicate an undefined value or a magnitude above 10¹². Check the table for individual results.</small>" : ""}
 </div>`;
}
