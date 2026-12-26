import { capstones } from "./catalog.js";
import { allowed } from "../experiments/settings.js";
export const maxTrials = 12;
export const validDesign = (cap, values) =>
  Array.isArray(values) &&
  values.length === 3 &&
  cap.controls.every((control, i) => allowed(values[i], control));
const keys = ["a", "b", "c"];
export function designURL(cap, values) {
  const query = new URLSearchParams();
  if (validDesign(cap, values))
    keys.forEach((key, i) => query.set(key, values[i]));
  return "capstone/" + cap.id + (query.size ? "?" + query : "");
}
export function designValues(cap, params, saved) {
  const query = new URLSearchParams(params);
  const preset = cap.presets[0].slice(1);
  if (keys.some((key) => query.has(key))) {
    const values = keys.map((key) =>
      /^\d+(\.\d+)?$/.test(query.get(key)) ? Number(query.get(key)) : NaN,
    );
    return validDesign(cap, values) ? values : preset;
  }
  return validDesign(cap, saved) ? [...saved] : preset;
}
const equal = (a, b) => a.every((v, i) => v === b[i]);
export function recordTrial(session, values) {
  session.trials = [
    [...values],
    ...session.trials.filter((old) => !equal(old, values)),
  ].slice(0, maxTrials);
}
export function cleanDesigns(input) {
  const out = {};
  for (const cap of capstones) {
    const data = input?.[cap.id];
    const trials = [];
    for (const row of Array.isArray(data?.trials)
      ? data.trials.slice(0, maxTrials)
      : []) {
      if (validDesign(cap, row) && !trials.some((old) => equal(old, row)))
        trials.push([...row]);
    }
    out[cap.id] = {
      values: validDesign(cap, data?.values) ? [...data.values] : null,
      trials,
      tasks: cap.tasks.map((_, i) => data?.tasks?.[i] === true),
      notes: typeof data?.notes === "string" ? data.notes.slice(0, 6000) : "",
    };
  }
  return out;
}
export function designProgress(cap, data) {
  const count = data.tasks.filter(Boolean).length;
  const success = data.trials.some((values) =>
    cap.model(...values).pass.every(Boolean),
  );
  const done = count === cap.tasks.length && success;
  return {
    count,
    done,
    success,
    started: !!(data.trials.length || count || data.notes || data.values),
  };
}
export function csv(m) {
  return [m.headers, ...m.rows].map((r) => r.join(",")).join("\r\n") + "\r\n";
}
export function report(cap, session, values) {
  const describe = (v) => {
    const result = cap.model(...v);
    return [
      cap.controls
        .map(([name, unit], k) => name + " = " + v[k] + " " + unit)
        .join(" | "),
      ...cap.goals.map(
        ([name, unit, condition], k) =>
          (result.pass[k] ? "[x] " : "[ ] ") +
          name +
          " = " +
          Number(result.metrics[k].toPrecision(7)) +
          " " +
          unit +
          " (" +
          condition +
          ")",
      ),
    ].join("\n");
  };
  return (
    [
      "Physics Atlas | Year " + cap.year + " | " + cap.title,
      cap.brief,
      "Current setup\n" + describe(values),
      ...session.trials.map(
        (v, i) => "Saved trial " + (i + 1) + "\n" + describe(v),
      ),
      "Project tasks\n" +
        cap.tasks
          .map((task, k) => (session.tasks[k] ? "[x] " : "[ ] ") + task)
          .join("\n"),
      "My notes\n" + session.notes,
      "Model assumptions\n" + cap.limits,
    ].join("\n\n") + "\n"
  );
}
