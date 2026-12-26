import { labs } from "../labs.js";

const keys = ["a", "b", "yaw", "tilt"];
const camera = [
  ["View rotation", "°", -180, 180, 1, 23],
  ["View tilt", "°", -35, 35, 1, 24],
];
export const controlsFor = (lab) =>
  lab.spatial ? [...lab.controls, ...camera] : lab.controls;
export const allowed = (value, [, , min, max, step]) => {
  const count = (value - min) / step;
  return (
    Number.isFinite(value) &&
    value >= min &&
    value <= max &&
    Math.abs(count - Math.round(count)) < 1e-7
  );
};

export function setup(lab, params) {
  const query = new URLSearchParams(params);
  return controlsFor(lab).map((control, i) => {
    const raw = query.get(keys[i]);
    if (!raw || !/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(raw)) return control[5];
    const v = Number(raw);
    return allowed(v, control) ? v : control[5];
  });
}

export function labURL(id, values) {
  const query = new URLSearchParams();
  controlsFor(labs[id - 1]).forEach((control, i) => {
    if (allowed(values[i], control)) query.set(keys[i], values[i]);
  });
  return "lab/" + id + "?" + query;
}

export const maxRows = 32;
export function cleanRuns(input) {
  const entries = [];
  for (const lab of labs) {
    const rows = input?.[lab.id];
    if (!Array.isArray(rows)) continue;
    const valid = rows
      .filter(
        (row) =>
          Array.isArray(row) &&
          row.length === 2 &&
          lab.controls.every((control, i) => allowed(row[i], control)),
      )
      .slice(0, maxRows);
    if (valid.length) entries.push([lab.id, valid]);
  }
  return Object.fromEntries(entries);
}
export const heading = (label, unit) =>
  unit ? label + " (" + unit + ")" : label;
export function dataTable(lab, rows) {
  const labels = lab.controls.map(([label, unit]) => heading(label, unit));
  const data = rows.map((pair) => [
    ...pair,
    ...Object.values(lab.read(...pair)),
  ]);
  return [
    [...labels, ...Object.keys(lab.read(...lab.controls.map((c) => c[5])))],
    ...data,
  ];
}
export function csv(lab, rows) {
  return (
    dataTable(lab, rows)
      .map((row) =>
        row
          .map((x) =>
            typeof x === "number"
              ? Number(x.toPrecision(12))
              : '"' + x.replaceAll('"', '""') + '"',
          )
          .join(","),
      )
      .join("\r\n") + "\r\n"
  );
}
