import test from "node:test";
import assert from "node:assert/strict";
import {
  config,
  kinds,
  scopes,
  sizes,
  setKey,
  setSelection,
  makeItem,
  right,
  summary,
  scoreKey,
  saveAnswer,
} from "../src/study/sets.js";
import { clean, empty } from "../src/progress.js";
import { paths } from "../src/course.js";

const groups = await Promise.all(
  paths.map(
    async (p) => (await import("../src/study/guides/" + p.id + ".js")).default,
  ),
);
const tasks = await Promise.all(
  paths.map(
    async (p) =>
      (await import("../src/study/applications/" + p.id + ".js")).default,
  ),
);
const questions = (cfg) =>
  setSelection(cfg).map((row) =>
    makeItem(row, (row.applied ? tasks : groups)[row.l.path - 1]),
  );
test("an instructor link gives the same complete set in every supported mode", () => {
  for (const scope of Object.keys(scopes))
    for (const kind of Object.keys(kinds))
      for (const count of sizes(scope))
        for (const seed of [1, 42, 999999]) {
          const cfg = { scope, kind, count, seed };
          const items = questions(cfg);
          assert.deepEqual(questions(config(setKey(cfg))), items);
          assert.equal(new Set(items.map((q) => q.l.slug)).size, count);
          assert.equal(
            items.filter((q) => q.concept).length,
            kind === "mix" ? count / 2 : kind === "concepts" ? count : 0,
          );
          assert.equal(
            items.filter((q) => q.applied).length,
            kind === "applications" ? count : 0,
          );
          const topics = new Set(items.map((q) => q.l.path));
          const years = new Set(items.map((q) => paths[q.l.path - 1].year));
          if (scope === "all") assert.equal(years.size, 4);
          if (scope.startsWith("p"))
            assert.deepEqual([...topics], [Number(scope.slice(1))]);
          if (scope.startsWith("y")) {
            assert.equal(topics.size, Math.min(count, 5));
            assert.deepEqual([...years], [Number(scope[1])]);
          }
          for (const q of items) {
            assert.ok(right(q, q.answer));
            assert.ok(!right(q, "skip") && !right(q, null));
            if (q.concept) {
              assert.equal(
                q.choices[q.answer],
                groups[q.l.path - 1][q.l.slug].correct,
              );
              assert.ok(!right(q, (q.answer + 1) % 3));
            } else if (q.applied) {
              assert.equal(q.unit, tasks[q.l.path - 1][q.l.slug].unit);
              assert.ok(right(q, q.answer.toPrecision(3)));
            } else {
              assert.ok(!(q.a === 4 && q.b === 3));
              assert.ok(right(q, q.answer.toFixed(3)));
            }
          }
        }
});
test("old course and year links retain their exact selections, including numerical values", () => {
  const original = {
    y1: "phase:82 tangent:42 potential:54 natural-frequency:84 projectiles:95 beats:36 radians:53 spring:27",
    y2: "snell:82 leakage:42 flux:54 resistivity:84 rc:95 critical:36 rms:53 gyration:27",
    y3: "torque:82 gears:42 buoyancy:54 drive:84 entropy:95 inertia:36 shear:53 bernoulli:27",
    y4: "dilation:82 aperture:42 matter-wave:54 luminosity:84 monte-carlo:95 length:36 single-slit:53 well:27",
    all: "temperature:68 diodes:29 verlet:47 projection:88 viscosity:67 reflection:29 simultaneity:55 prefixes:42",
  };
  for (const [scope, expected] of Object.entries(original)) {
    const cfg = config("scope=" + scope + "&kind=mix&count=8&seed=2048");
    assert.equal(
      setSelection(cfg)
        .map((r) => r.l.slug + ":" + r.a + r.b)
        .join(" "),
      expected,
    );
    const updated = { ...cfg, edition: 2 };
    assert.deepEqual(config(setKey(updated)), updated);
    assert.notEqual(scoreKey(updated), scoreKey(cfg));
    const items = questions(updated);
    if (scope !== "all")
      assert.equal(new Set(items.map((q) => q.l.path)).size, 6);
    const state = empty();
    const answers = items.map(() => null);
    for (let i = 0; i < items.length; i++)
      saveAnswer(state, updated, items, answers, i, "skip");
    assert.deepEqual(clean(JSON.parse(JSON.stringify(state))), state);
  }
  assert.equal(config("scope=p21&edition=2").edition, undefined);
});

test("an unfinished set resumes, each first attempt only counts once and the best score survives", () => {
  const cfg = config("scope=p1&kind=mix&count=4&seed=78");
  let state = empty();
  const items = questions(cfg),
    answers = items.map(() => null);
  saveAnswer(state, cfg, items, answers, 0, items[0].answer);
  saveAnswer(state, cfg, items, answers, 0, "skip");
  state = clean(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(state.sets[0].answers, answers);
  assert.deepEqual(summary(items, answers), {
    score: 1,
    open: [1, 2, 3],
    missed: [],
    finished: false,
  });
  const restored = [...state.sets[0].answers];
  saveAnswer(state, cfg, items, restored, 1, "skip");
  saveAnswer(state, cfg, items, restored, 2, items[2].answer);
  saveAnswer(state, cfg, items, restored, 3, String(items[3].answer));
  assert.deepEqual(summary(items, restored), {
    score: 3,
    open: [],
    missed: [1],
    finished: true,
  });
  assert.deepEqual(state.scores[scoreKey(cfg)], {
    best: 3,
    last: 3,
    count: 1,
    seed: 78,
  });
  const another = { ...cfg, seed: 79 },
    answers2 = items.map(() => null);
  for (let i = 0; i < 4; i++)
    saveAnswer(state, another, questions(another), answers2, i, "skip");
  assert.deepEqual(state.scores[scoreKey(cfg)], {
    best: 3,
    last: 0,
    count: 2,
    seed: 79,
  });
  assert.deepEqual(clean(JSON.parse(JSON.stringify(state))), state);
});
test("invalid question parameters and hostile backup values never reach a rendered answer", () => {
  assert.deepEqual(
    config("scope=__proto__&kind=constructor&seed=-4&count=32"),
    config(),
  );
  assert.equal(config("scope=p1&count=16").count, 8);
  const cfg = config("count=4");
  const s = empty();
  s.sets = [
    { key: setKey(cfg), answers: [3, "<em>9</em>", 1, "1e999"] },
    { key: "attack", answers: [1, 2, 3, 4] },
  ];
  s.scores = { [scoreKey(cfg)]: { best: 8, count: 1, last: 8, seed: 10 } };
  assert.deepEqual(clean(s).sets, [
    { key: setKey(cfg), answers: [null, null, 1, null] },
  ]);
  assert.deepEqual(clean(s).scores, {});
  delete s.sets;
  delete s.scores;
  assert.deepEqual(clean(s), empty());
});
