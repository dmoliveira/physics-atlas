import { maxLength } from "./debug/titles.js";
import { validCheckpoints } from "./film/prompts.js";
import { workshops } from "./workshops/catalog.js";
import { capstones } from "./capstones/catalog.js";
import { cleanDesigns } from "./capstones/records.js";
import { cleanSets } from "./study/sets.js";
import { cleanRuns } from "./experiments/settings.js";
import { lessons, paths } from "./course.js";
import { labs } from "./labs.js";
const filmIds = [...paths.map((p) => p.film), ...capstones.map((c) => c.film)];
const lessonKeys = lessons.map((l) => l.slug);
const projectKeys = paths.map((p) => "project/" + p.id);
const codeIDs = paths.map((p) => p.id);
const saveKeys = [
  ...codeIDs.map((id) => "debug/" + id),
  ...workshops.map((w) => "workshop/" + w.slug),
  ...labs.map((l) => "compare/" + l.id),
  ...lessonKeys.map((k) => "lesson/" + k),
  ...projectKeys,
  ...paths.map((p) => "path/" + p.id),
  ...filmIds.map((id) => "film/" + id),
  ...capstones.map((c) => "capstone/" + c.id),
  ...labs.map((l) => "lab/" + l.id),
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
  const watched = select(
    Array.isArray(raw.watched) ? raw.watched : [],
    filmIds,
  );
  const videoTime = Object.fromEntries(
    filmIds.flatMap((id) => {
      const t = raw.videoTime?.[id];
      return Number.isInteger(t) && t > 0 && t < 86400 && !watched.includes(id)
        ? [[id, t]]
        : [];
    }),
  );
  return {
    version: 1,
    repairs: select(Array.isArray(raw.repairs) ? raw.repairs : [], codeIDs),
    programs: Object.fromEntries(
      codeIDs
        .filter((id) => typeof raw.programs?.[id] === "string")
        .map((id) => [id, raw.programs[id].slice(0, maxLength)]),
    ),
    filmChecks: select(
      Array.isArray(raw.filmChecks) ? raw.filmChecks : [],
      validCheckpoints,
    ),
    pauseChecks: raw.pauseChecks === true,
    ...cleanSets(raw),
    designs: cleanDesigns(raw.designs),
    predictions: select(
      Array.isArray(raw.predictions) ? raw.predictions : [],
      labs.map((l) => l.id),
    ),
    watched,
    videoTime,
    saved: select(raw.saved, saveKeys),
    done: select(raw.done, lessonKeys),
    concepts: select(
      Array.isArray(raw.concepts) ? raw.concepts : [],
      lessonKeys,
    ),
    applications: select(
      Array.isArray(raw.applications) ? raw.applications : [],
      lessonKeys,
    ),
    projects: select(raw.projects, projectKeys),
    practice: select(raw.practice, lessonKeys),
    notes,
    runs: cleanRuns(raw.runs),
    challenges: select(
      Array.isArray(raw.challenges) ? raw.challenges : [],
      labs.map((l) => l.id),
    ),
    labNotes: Object.fromEntries(
      labs.flatMap((l) =>
        typeof raw.labNotes?.[l.id] === "string" && raw.labNotes[l.id]
          ? [[l.id, raw.labNotes[l.id].slice(0, 4000)]]
          : [],
      ),
    ),
    reviews: Object.fromEntries(
      lessonKeys.flatMap((k) => {
        const r = raw.reviews?.[k];
        return r &&
          Number.isInteger(r.stage) &&
          r.stage >= -1 &&
          r.stage < gaps.length &&
          Number.isSafeInteger(r.due) &&
          r.due >= 0 &&
          r.due <= 8640000000000000
          ? [[k, { stage: r.stage, due: r.due }]]
          : [];
      }),
    ),
    last: lessonKeys.includes(raw.last) ? raw.last : null,
    list: !!raw.list,
  };
}
export function recordApplication(state, slug) {
  if (!state.applications.includes(slug)) state.applications.push(slug);
}
export function empty() {
  return clean({ version: 1, done: [], projects: [], practice: [], saved: [] });
}
export function read() {
  const value = localStorage.getItem(key);
  return value ? clean(JSON.parse(value)) : empty();
}

// Completing the first successful problem starts the schedule. Solving
// extra variants on the same day never skips a review interval.
const gaps = [1, 3, 7, 14, 30, 90, 180, 365];
const day = 86400000;
export function schedule(state, slug, correct, now = Date.now()) {
  const last = state.reviews[slug];
  if (!correct) {
    state.reviews[slug] = { due: now, stage: -1 };
    return;
  }
  if (!state.practice.includes(slug)) state.practice.push(slug);
  if (last?.due > now) return;
  const stage = Math.min((last?.stage ?? -1) + 1, gaps.length - 1);
  state.reviews[slug] = { due: now + day * gaps[stage], stage };
}
export function queue(state, now = Date.now()) {
  const started = lessons.filter(
    (l) =>
      state.reviews[l.slug] ||
      state.practice.includes(l.slug) ||
      state.done.includes(l.slug),
  );
  const due = (l) => state.reviews[l.slug]?.due ?? 0;
  const sorted = started.sort((a, b) => due(a) - due(b));
  return { started: sorted, due: sorted.filter((l) => due(l) <= now) };
}
