import test from "node:test";
import assert from "node:assert/strict";
import { lessons, paths, problem, accepts } from "../src/course.js";
import { clean, empty } from "../src/progress.js";
import { axesFor, evaluate, sweep, options } from "../src/study/model.js";
import { chart, readable } from "../src/study/plot.js";

const groups = await Promise.all(
  paths.map(
    async (p) => (await import("../src/study/guides/" + p.id + ".js")).default,
  ),
);
const get = (l) => groups[l.path - 1][l.slug];
test("every lesson has a distinct explanation, a three-step case and a concept check", () => {
  const unique = new Set();
  for (const p of paths)
    assert.deepEqual(
      Object.keys(groups[p.id - 1]).sort(),
      p.items.map((l) => l.slug).sort(),
    );
  for (const l of lessons) {
    const g = get(l);
    assert.equal(g.steps.length, 3, l.slug);
    assert.notEqual(l.idea, g.why);
    for (const t of [g.caseQuestion, g.prompt, g.why, g.because]) {
      assert.ok(t.length > 25 && !unique.has(t), t);
      unique.add(t);
    }
    assert.ok(g.steps.every((text) => text.length > 8));
    const choices = options(l.slug, g);
    assert.equal(new Set(choices).size, 3);
    assert.equal(choices.length, 3);
    assert.equal(choices.filter((t) => t === g.correct).length, 1);
    assert.equal(
      new Set([0, 1, 2].map((s) => options(l.slug, g, s).indexOf(g.correct)))
        .size,
      3,
    );
    assert.doesNotMatch(JSON.stringify(g), /<[a-z!/]/i);
  }
});
// The labels are authored in physical order. A wording edit that swaps two
// placeholders can silently attach a distance to a time slider.
const initialValues = {
  1: [[40, 3], [4, 3], [4, 3], [4, 3], [3, 40], [4, 3], [40, 0.3], [4.3]],
  2: [
    [4, 3],
    [4, 3],
    [4, 3],
    [400, 3],
    [40, 0.3],
    [4, 3],
    [400, 30],
    [4, 0.3],
  ],
  3: [[400, 3], [0.3, 40], [40, 3], [243], [3, 40], [430], [400, 30], [43]],
  4: [
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 0.3],
  ],
  5: [
    [4, 3],
    [3, 4],
    [4, 3],
    [4, 3],
    [4, 3],
    [40, 3],
    [4, 3],
    [4, 3],
  ],
  6: [[4.3], [1.43], [1.43], [1.43], [43], [4, 30], [40, 30], [40, 30]],
  7: [[43], [4, 3], [400, 30], [40, 30], [3, 4], [430], [0.3, 400], [40, 3]],
  8: [[400, 3], [400, 3], [3, 400], [4, 3], [4.3], [30, 4], [4, 3], [0.3, 4]],
  9: [[4, 0.3], [4, 3], [4, 30], [4, 0.3], [4, 3], [43000], [4, 3], [4.3]],
  10: [[4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [43], [4, 3], [400, 3]],
  11: [[430], [4.3], [4.3], [0.43], [0.3, 4], [4.3], [4, 3], [43]],
  12: [[4.3], [0.43], [4.3], [43], [0.4, 0.3], [4, 3], [43], [40, 3]],
  13: [
    [4, 3],
    [4, 3],
    [4, 30],
    [40, 30],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
  ],
  14: [
    [40, 3],
    [3, 40],
    [4, 30],
    [0.3, 4],
    [4, 0.3],
    [40, 3],
    [4, 3],
    [4, 3],
  ],
  15: [[4.3], [3, 4], [4.3], [40, 3], [400, 3000], [43], [4, 3], [4, 3]],
  16: [[4, 3], [4, 3], [1.43], [4, 30], [0.3, 40], [4, 3], [40, 3], [4, 300]],
  17: [
    [40, 3],
    [4, 3],
    [3, 4],
    [4, 3],
    [0.3, 4],
    [40, 30],
    [4, 300],
    [4, 30],
  ],
  18: [
    [40, 3],
    [0.4, 0.3],
    [4, 30],
    [4, 3],
    [4, 3],
    [0.3, 4],
    [0.4, 0.3],
    [4, 0.3],
  ],
  19: [
    [1.4, 3],
    [0.3, 4],
    [40, 300],
    [400, 300],
    [400, 30],
    [4, 300],
    [4.3],
    [4300],
  ],
  20: [[43], [400, 3], [430], [4, 0.3], [43], [4.3], [543], [43]],
  21: [
    [4, 0.3],
    [4, 3],
    [4, 3],
    [4, 30],
    [4, 3],
    [4, 30],
    [4, 30],
    [4, 3],
  ],
  22: [
    [4, 30],
    [400, 30],
    [400, 3],
    [400, 30],
    [40, 30],
    [40, 3],
    [4, 3],
    [3, 40],
  ],
  23: [
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
    [4, 3],
  ],
  24: [
    [4, 3],
    [4, 3],
    [40, 3],
    [40, 3],
    [3, 400],
    [4, 3],
    [40, 30],
    [40, 3],
  ],
};
test("each problem is reachable from the labelled controls and returns its numeric value", () => {
  for (const l of lessons) {
    const g = get(l),
      axes = axesFor(l, g);
    assert.equal(axes.length, g.names.length, l.slug);
    assert.ok(g.result.length > 0);
    for (const axis of axes) {
      assert.ok(axis.label.length > 1, l.slug);
      axis.data.forEach(({ value }, i) => {
        assert.ok(Number.isFinite(value), l.slug);
        if (i) assert.ok(value > axis.data[i - 1].value, l.slug);
      });
    }
    const start = evaluate(
      l,
      axes,
      axes.map((a) => a.initial),
    );
    assert.equal(start.question, problem(l, 4, 3).question, l.slug);
    assert.deepEqual(start.values, initialValues[l.path][l.number - 1], l.slug);
    const seen = new Set();
    for (let a = 2; a <= 9; a++)
      for (let b = 2; b <= 9; b++) {
        const indices = axes.map((axis) =>
          axis.both ? (a - 2) * 8 + b - 2 : (axis.aFirst ? a : b) - 2,
        );
        const result = evaluate(l, axes, indices),
          p = problem(l, a, b);
        assert.equal(result.question, p.question, l.slug);
        assert.equal(result.steps, p.steps, l.slug);
        assert.equal(result.answer, p.answer, l.slug);
        assert.ok(accepts(readable(result.answer), p.answer), l.slug);
        assert.ok(accepts(p.answer.toFixed(3), p.answer), l.slug);
        seen.add(result.values.join(","));
      }
    assert.equal(seen.size, 64, l.slug);
  }
});
test("sweeps hold the other variable fixed and mark the active case, including flat zero outputs", () => {
  for (const l of lessons) {
    const g = get(l),
      axes = axesFor(l, g);
    axes.forEach(({ label, data }, i) => {
      for (const v of axes.length === 1 ? [0] : [0, 1, 2, 3, 4, 5, 6, 7]) {
        const indices = axes.map((a, j) => (i === j ? a.initial : v));
        const values = sweep(l, axes, indices, i);
        assert.equal(values.length, data.length);
        for (const [k, point] of values.entries()) {
          const variant = [...indices];
          variant[i] = k;
          const ex = evaluate(l, axes, variant);
          assert.deepEqual(point, [ex.values[i], ex.answer]);
        }
        const markup = chart({
          points: values,
          xLabel: label,
          yLabel: g.result,
          marker: values[indices[i]],
          origin: false,
          dots: true,
        });
        assert.doesNotMatch(markup, /NaN|Infinity|undefined/, l.slug);
        assert.match(markup, /focus-pt/);
      }
    });
  }
  for (const slug of ["projection", "shm", "polarisation"]) {
    const l = lessons.find((x) => x.slug === slug);
    for (let a = 2; a <= 9; a++) assert.equal(l.solve(a, 9), 0, slug);
  }
});
test("old study files remain readable and only known concept checks are imported", () => {
  const old = empty();
  delete old.concepts;
  assert.deepEqual(clean(old).concepts, []);
  assert.deepEqual(
    clean({ ...old, concepts: ["units", "units", "gone", 12] }).concepts,
    ["units"],
  );
  assert.deepEqual(clean({ ...old, concepts: {} }).concepts, []);
});
