// Practice links contain a topic selection and a reproducible set number.
// Student answers, scores and lesson notes are never encoded in these links.
import { paths, studyPaths, problem, accepts } from "../course.js";
import { options } from "./model.js";
import { acceptsApplication } from "./application.js";

export const kinds = {
  mix: "Mixed",
  concepts: "Concept checks",
  numbers: "Numerical problems",
  applications: "Applications",
};
export const scopes = Object.fromEntries([
  ["all", "All four years"],
  ...[1, 2, 3, 4].map((y) => ["y" + y, "Year " + y]),
  ...studyPaths.map((p) => ["p" + p.id, p.title]),
]);
export function sizes(scope) {
  return scope.startsWith("p") ? [4, 8] : [4, 8, 12, 16];
}
export const randomSeed = () => 1 + Math.floor(Math.random() * 999999);
export function config(params = "") {
  const query = new URLSearchParams(params);
  const get = (name, table, fallback) =>
    Object.hasOwn(table, query.get(name)) ? query.get(name) : fallback;
  const scope = get("scope", scopes, "y1");
  const kind = get("kind", kinds, "mix");
  const n = Number(query.get("count")),
    s = Number(query.get("seed"));
  return {
    scope,
    kind,
    ...(query.get("edition") === "2" && !scope.startsWith("p")
      ? { edition: 2 }
      : {}),
    count: sizes(scope).includes(n) ? n : 8,
    seed: Number.isInteger(s) && s > 0 && s <= 999999 ? s : 1,
  };
}
export const setKey = ({ scope, kind, count, seed, edition }) =>
  new URLSearchParams({
    scope,
    kind,
    count,
    seed,
    ...(edition === 2 ? { edition } : {}),
  }).toString();
export const scoreKey = ({ scope, kind, count, edition }) =>
  [scope, kind, count, ...(edition === 2 ? [edition] : [])].join(".");
export const setTitle = (cfg) =>
  scopes[cfg.scope] +
  " · " +
  kinds[cfg.kind] +
  " · " +
  cfg.count +
  " questions";
export function setSelection({ scope, kind, count, seed, edition }) {
  // Keep the ordering stable even if a learner opens a sheet in another browser.
  let state = seed;
  const roll = (n) => {
    state = (state * 48271) % 2147483647;
    return Math.floor((n * state) / 2147483647);
  };
  const shuffle = (list) => {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const j = roll(i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  // Unversioned year and whole-course links refer to the original 20 paths.
  // A single path still has its original eight lessons and needs no edition tag.
  const id = Number(scope.slice(1));
  const pool =
    edition === 2 ? studyPaths : studyPaths.filter((p) => p.id <= 20);
  const pools =
    scope === "all"
      ? [1, 2, 3, 4].map((y) =>
          pool.filter((p) => p.year === y).flatMap((p) => p.items),
        )
      : scope.startsWith("y")
        ? pool.filter((p) => p.year === id).map((p) => p.items)
        : [paths[id - 1].items];
  const groups = shuffle(pools).map(shuffle);
  return Array.from({ length: count }, (_, i) => {
    const l = groups[i % groups.length].pop();
    // Exclude the example first shown in the corresponding lesson.
    const x = roll(63);
    const pair = x >= 17 ? x + 1 : x;
    return {
      l,
      a: 2 + Math.floor(pair / 8),
      b: 2 + (pair % 8),
      applied: kind === "applications",
      concept: kind === "concepts" || (kind === "mix" && i % 2 === 0),
      offset: roll(6),
    };
  });
}
export function makeItem({ l, a, b, concept, offset, applied }, materials) {
  if (applied) return { ...materials[l.slug], l, concept, applied };
  if (!concept) {
    const result = problem(l, a, b);
    return { ...result, l, concept, a, b };
  }
  const g = materials[l.slug];
  const choices = options(l.slug, g, offset);
  return {
    l,
    concept,
    question: g.prompt,
    choices,
    answer: choices.indexOf(g.correct),
    steps: g.because,
  };
}
export function right(item, value) {
  if (value === null || value === "skip") return false;
  if (item.applied) return acceptsApplication(value, item.answer);
  return item.concept ? value === item.answer : accepts(value, item.answer);
}
export function summary(items, answers) {
  const missed = [],
    open = [];
  let score = 0;
  items.forEach((q, i) => {
    if (answers[i] == null) open.push(i);
    else if (right(q, answers[i])) score++;
    else missed.push(i);
  });
  return { score, missed, open, finished: open.length === 0 };
}

export function saveAnswer(state, cfg, items, answers, index, value) {
  if (answers[index] != null) return;
  answers[index] = value;
  const key = setKey(cfg),
    group = scoreKey(cfg);
  state.sets = [
    { key, answers: [...answers] },
    ...state.sets.filter((x) => x.key !== key),
  ].slice(0, 25);
  const result = summary(items, answers);
  if (result.finished) {
    const old = state.scores[group];
    state.scores[group] = {
      best: Math.max(result.score, old?.best || 0),
      last: result.score,
      seed: cfg.seed,
      count: Math.min(1e6, (old?.count || 0) + 1),
    };
  }
}

const validNumber = (v) =>
  typeof v === "string" &&
  v.length <= 40 &&
  /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(v) &&
  Number.isFinite(Number(v));
export function cleanSets(raw) {
  const sets = [],
    scores = {};
  for (const data of Array.isArray(raw?.sets) ? raw.sets.slice(0, 25) : []) {
    if (
      typeof data?.key !== "string" ||
      data.key.length > 90 ||
      !Array.isArray(data.answers)
    )
      continue;
    const cfg = config(data.key);
    if (
      setKey(cfg) !== data.key ||
      sets.some((s) => s.key === data.key) ||
      data.answers.length !== cfg.count
    )
      continue;
    const selection = setSelection(cfg);
    const answers = selection.map((q, i) => {
      const v = data.answers[i];
      if (v === "skip") return v;
      return (q.concept ? [0, 1, 2].includes(v) : validNumber(v)) ? v : null;
    });
    if (answers.some((v) => v !== null)) sets.push({ key: data.key, answers });
  }
  for (const scope of Object.keys(scopes))
    for (const kind of Object.keys(kinds))
      for (const count of sizes(scope))
        for (const edition of scope.startsWith("p") ? [1] : [1, 2]) {
          const key = scoreKey({ scope, kind, count, edition });
          const r = raw?.scores?.[key];
          if (!r) continue;
          const { best, last, seed, count: n } = r;
          if (
            [best, last, seed, n].every(Number.isInteger) &&
            last >= 0 &&
            best >= last &&
            best <= count &&
            seed > 0 &&
            seed <= 999999 &&
            n > 0 &&
            n <= 1e6
          )
            scores[key] = { best, last, seed, count: n };
        }
  return { sets, scores };
}
