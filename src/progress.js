import { lessons, paths } from "./course.js";
const lessonKeys = lessons.map((l) => l.slug);
const projectKeys = paths.map((p) => "project/" + p.id);
const saveKeys = [
  ...lessonKeys.map((k) => "lesson/" + k),
  ...projectKeys,
  ...paths.flatMap((p) => ["path/" + p.id, "lab/" + p.id]),
];
export const key = "physics-atlas.v1";
export function clean(raw) {
  if (
    raw?.version !== 1 ||
    !["saved", "done", "projects", "practice"].every((k) =>
      Array.isArray(raw[k]),
    )
  )
    throw Error("Invalid Physics Atlas backup");
  const select = (list, allowed) => [
    ...new Set(list.filter((x) => allowed.includes(x))),
  ];
  const notes = Object.fromEntries(
    lessonKeys
      .filter((k) => typeof raw.notes?.[k] === "string")
      .map((k) => [k, raw.notes[k].slice(0, 6000)]),
  );
  return {
    version: 1,
    saved: select(raw.saved, saveKeys),
    done: select(raw.done, lessonKeys),
    projects: select(raw.projects, projectKeys),
    practice: select(raw.practice, lessonKeys),
    notes,
    last: lessonKeys.includes(raw.last) ? raw.last : null,
    list: !!raw.list,
  };
}
export function empty() {
  return clean({ version: 1, done: [], projects: [], practice: [], saved: [] });
}
export function read() {
  const value = localStorage.getItem(key);
  return value ? clean(JSON.parse(value)) : empty();
}
