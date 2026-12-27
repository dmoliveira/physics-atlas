import { test } from "node:test";
import assert from "node:assert/strict";
import {
  workshops,
  trialFor,
  comparisons,
  workshopFor,
} from "../src/workshops/catalog.js";
import {
  validPair,
  basePair,
  choices,
  comparisonURL,
  parsePair,
  fromLab,
  results,
  csvPair,
  solved,
} from "../src/workshops/model.js";
import { labs } from "../src/labs.js";
import { lessons, paths } from "../src/course.js";
import { clean, empty } from "../src/progress.js";

test("workshops cover every lab once with a controlled comparison and a related lesson", () => {
  assert.equal(new Set(workshops.map((w) => w.slug)).size, 12);
  assert.equal(comparisons.length, labs.length);
  const indices = new Set();
  for (const w of workshops) {
    assert.ok(paths[w.art - 1]);
    assert.equal(w.trials.length, 4);
    for (const t of w.trials) {
      const lab = labs[t.id - 1];
      assert.equal(t, trialFor(t.id));
      assert.equal(w, workshopFor(t.id));
      // Some comparisons cross paths. The spring lab, for example,
      // links directly to the more specific lesson on natural frequency.
      const lesson = lessons.find((l) => l.slug === t.lesson);
      assert.ok(lesson?.formula, t.lesson);
      assert.ok(paths[lab.path - 1]?.project, lab.name);
      const pair = basePair(t);
      assert.ok(validPair(t.id, pair));
      assert.equal(t.a.filter((v, j) => v !== t.b[j]).length, 1);
      assert.equal(new Set(choices(t)).size, 3);
      indices.add(choices(t).indexOf(t.answer));
      assert.ok(t.why.length > 95 && t.extend.length > 40, t.lesson);
      const rows = results(lab, pair);
      assert.ok(rows[t.metric]);
      assert.ok(rows.every((row) => row.slice(1).every(Number.isFinite)));
      assert.equal(
        csvPair(lab, pair).trim().split("\r\n").length,
        3 + rows.length,
      );
    }
  }
  assert.deepEqual([...indices].sort(), [0, 1, 2]);
});

test("reference readings support all 48 worked comparison answers", () => {
  // In lab order, for the highlighted metric in trial B.
  const expected = [
    23.8914,
    2 * Math.PI * Math.sqrt(4 / 20),
    6,
    1,
    1.5,
    19.47122,
    249.42,
    8,
    274.759,
    7.5,
    0.37603,
    5,
    4,
    4.93654,
    13,
    4095,
    0.09142857,
    2.5,
    2,
    1,
    0,
    4.5,
    120,
    10 / 3,
    Math.PI / 5,
    15,
    30,
    50,
    4,
    0.5 * 1.25 ** 20,
    50,
    3,
    0.1,
    1.25,
    18,
    0.001 * Math.expm1(8),
    -6,
    -1.1,
    23.57818,
    362.2215,
    0.5,
    52 / 2.2,
    0.25,
    10,
    40 * Math.exp(-(Math.PI ** 2) / 10),
    8,
    180 ** 2 / 754,
    1 / 3,
  ];
  for (const l of labs) {
    const t = trialFor(l.id);
    const [, a, b] = results(l, basePair(t))[t.metric];
    const exact = expected[l.id - 1];
    assert.ok(
      Math.abs(b - exact) < 1e-5 * Math.max(Math.abs(exact), 1),
      l.name + " " + b,
    );
    const ratio = {
      1: 3,
      2: 2,
      9: Math.sqrt(8),
      11: 4,
      17: 1 / 8,
      25: 2,
      29: 4,
      31: 1,
      33: 0.1,
      36: Math.exp(4) + 1,
      40: 0.5,
    }[l.id];
    if (ratio) assert.ok(Math.abs(b / a - ratio) < 1e-9);
  }
});
test("paired links validate whole settings and discard camera or private fields", () => {
  for (const lab of labs) {
    const t = trialFor(lab.id);
    for (const v of [...lab.shots, t.b, lab.controls.map((c) => c[5])]) {
      const link = fromLab(lab.id, [...v, 42, "private"]);
      const q = link.split("?")[1];
      const pair = parsePair(t, q);
      assert.deepEqual(pair.slice(0, 2), v.slice(0, 2));
      assert.notDeepEqual(pair.slice(0, 2), pair.slice(2));
      assert.equal(comparisonURL(lab.id, pair), link);
      assert.equal(new URLSearchParams(q).size, 4);
    }
    for (const v of [
      "?a=4&b=8",
      "a=NaN&b=8&c=2&d=9",
      "a=1e6&b=8&c=2&d=9",
      "a=0.12345&b=1&c=1&d=1",
      "a=999999&b=8&c=2&d=9",
    ])
      assert.equal(parsePair(t, v), null);
  }
  const w = workshops[0],
    legacy = clean({
      version: 1,
      done: [],
      practice: [],
      projects: [],
      saved: [],
    });
  assert.equal(solved(w, legacy), 0);
  const state = clean({
    ...empty(),
    predictions: [13, 13, 1, -3, 49, "2"],
    saved: [
      "compare/13",
      "workshop/first-model",
      "compare/50",
      "workshop/unknown",
    ],
  });
  assert.deepEqual(state.saved, ["compare/13", "workshop/first-model"]);
  assert.equal(solved(w, state), 2);
});
