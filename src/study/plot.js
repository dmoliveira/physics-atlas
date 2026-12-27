// A small SVG chart shared by numerical investigations, film calculations
// and notebooks. Callers also present the exact values as text or in a table.
const pad = 90,
  width = 520,
  top = 22,
  height = 198;
export function readable(n) {
  const a = Math.abs(n);
  if (a < 1e-11) return "0";
  if (a >= 1e5 || a < 0.001) return n.toExponential(2);
  return String(Number(n.toPrecision(5)));
}
const tight = (n) =>
  Math.abs(n) < 1e-11
    ? "0"
    : Math.abs(n) > 99999 || Math.abs(n) < 0.001
      ? n.toExponential(1)
      : Number(n.toPrecision(4));
const xy = (x, y) => `${x.toFixed(2)},${y.toFixed(2)}`;

export function chart({
  points,
  xLabel,
  yLabel,
  marker,
  dots = false,
  connect = true,
  origin = true,
  reference = [],
  referenceLabel = "",
}) {
  const all = points.concat(reference);
  const xs = all.map((p) => p[0]),
    ys = all.map((p) => p[1]);
  let left = Math.min(...xs),
    right = Math.max(...xs),
    low = Math.min(...ys),
    high = Math.max(...ys);
  if (origin) {
    low = Math.min(0, low);
    high = Math.max(0, high);
  }
  if (left === right) {
    left--;
    right++;
  }
  if (low === high) {
    const step = Math.abs(low) * 0.1 || 1;
    low -= step;
    high += step;
  }
  const X = (n) => pad + ((n - left) * width) / (right - left),
    Y = (n) => top + ((high - n) * height) / (high - low);
  const coord = ([x, y]) => xy(X(x), Y(y));
  const line = points.map(coord).join(" ");
  const guide = Array.from({ length: 5 }, (_, i) => {
    const y = top + (height * i) / 4;
    return `<path d="M${pad} ${y}h${width}" class="guide"/><text x="${pad - 9}" y="${y + 6}" text-anchor="end">${tight(high - ((high - low) * i) / 4)}</text>`;
  }).join("");
  const labels = [...new Set(xs)].sort((a, b) => a - b);
  const roomForLabels = labels.every(
    (n, i) => !i || X(n) - X(labels[i - 1]) >= 54,
  );
  const ticks =
    dots && points.length <= 8 && roomForLabels
      ? labels
      : [left, (left + right) / 2, right];
  const caption = `${yLabel} against ${xLabel}${reference.length ? ". Compared with " + referenceLabel : ""}${marker ? ". Selected " + readable(marker[0]) + " and " + readable(marker[1]) : ""}`;
  return `<div class="chart"><div class="chart-label">${yLabel}${reference.length ? `<span>${referenceLabel}</span>` : ""}</div><svg viewBox="0 0 648 294" role="img" aria-label="${caption}" xmlns="http://www.w3.org/2000/svg">
 ${guide}<path d="M${pad} ${top}v${height}h${width}" class="axes"/>
 ${low < 0 && high > 0 ? `<path class="axes" d="M${pad} ${Y(0)}h${width}"/>` : ""}
 ${ticks.map((n) => `<text x="${X(n)}" y="251" text-anchor="middle">${tight(n)}</text>`).join("")}
 ${reference.length ? `<polyline class="reference" points="${reference.map(coord).join(" ")}"/>` : ""}
 ${connect ? `<polyline class="trace" points="${line}"/>` : ""}
 ${dots ? points.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="5.7" class="pt"/>`).join("") : ""}
 ${marker ? `<path class="cross" d="M${pad} ${Y(marker[1])}H${X(marker[0])}V${top + height}"/><circle cx="${X(marker[0])}" cy="${Y(marker[1])}" r="8.5" class="focus-pt"/>` : ""}
 <text x="350" y="286" text-anchor="middle" class="xlabel">${xLabel}</text>
 </svg></div>`;
}

export function scrubPlot(container, move) {
  let drag = false;
  const update = (e) => {
    const box = container.querySelector("svg").getBoundingClientRect();
    move(
      Math.min(
        1,
        Math.max(0, (((e.clientX - box.left) * 648) / box.width - pad) / width),
      ),
    );
  };
  container.classList.add("scrub");
  container.onpointerdown = (e) => {
    if (e.button !== 0 || !e.target.closest("svg")) return;
    drag = true;
    container.setPointerCapture(e.pointerId);
    update(e);
  };
  container.onpointermove = (e) => {
    if (!drag || !container.hasPointerCapture(e.pointerId)) return;
    update(e);
  };
  container.onlostpointercapture = () => (drag = false);
}
