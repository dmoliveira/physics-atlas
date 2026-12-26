import { labs } from "../labs.js";
import { allowed } from "../experiments/settings.js";
import { trialFor } from "./catalog.js";

const keys = ["a", "b", "c", "d"];
export const basePair = (t) => [...t.a, ...t.b];
export function validPair(id, values) {
  const lab = labs[id - 1];
  return (
    !!lab &&
    Array.isArray(values) &&
    values.length === 4 &&
    values.every((v, i) => allowed(v, lab.controls[i % 2]))
  );
}
export function parsePair(t, params) {
  const query = new URLSearchParams(params);
  const values = keys.map((k) =>
    /^-?\d+(\.\d+)?$/.test(query.get(k)) ? Number(query.get(k)) : NaN,
  );
  return validPair(t.id, values) ? values : null;
}
export function comparisonURL(id, values) {
  const path = "compare/" + id;
  if (!validPair(id, values)) return path;
  return path + "?" + new URLSearchParams(keys.map((k, i) => [k, values[i]]));
}
// Start comparison A at the student's lab settings. Change only the
// control investigated by the workshop to prepare a second trial.
export function fromLab(id, values) {
  const t = trialFor(id),
    slot = t.a.findIndex((v, i) => v !== t.b[i]);
  const a = values.slice(0, 2),
    b = [...a];
  b[slot] = b[slot] === t.b[slot] ? t.a[slot] : t.b[slot];
  return comparisonURL(id, [...a, ...b]);
}
export function choices(trial) {
  const options = trial.others.slice();
  options.splice(
    (trial.id * 17 + Math.floor(trial.id / 5)) % 3,
    0,
    trial.answer,
  );
  return options;
}
export const solved = (w, state) =>
  w.trials.filter((t) => state.predictions.includes(t.id)).length;
export function describe(lab, values) {
  return lab.controls
    .map(
      ([name, unit], i) =>
        name +
        " " +
        values[i] +
        (unit
          ? (unit === "°" ? "" : "\u00a0") + unit.replaceAll("-", "\u2011")
          : ""),
    )
    .join(" · ");
}
export function results(lab, values) {
  const a = lab.read(...values.slice(0, 2)),
    b = lab.read(...values.slice(2));
  return Object.entries(a).map(([key, x]) => {
    const y = b[key],
      d = y - x;
    return [
      key,
      x,
      y,
      Math.abs(d) <= 1e-12 * Math.max(Math.abs(y), Math.abs(x)) ? 0 : d,
    ];
  });
}
export function csvPair(lab, values) {
  const lines = [
    ...lab.controls.map(([n, u], i) => [
      n + (u ? " (" + u + ")" : ""),
      values[i],
      values[i + 2],
      values[i + 2] - values[i],
    ]),
    ...results(lab, values),
  ];
  return (
    "Quantity,A,B,B minus A\r\n" +
    lines
      .map(([name, ...numbers]) =>
        ['"' + name.replaceAll('"', '""') + '"', ...numbers].join(","),
      )
      .join("\r\n") +
    "\r\n"
  );
}
