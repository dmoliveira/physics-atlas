import test from "node:test";
import assert from "node:assert/strict";
import { paths } from "../src/course.js";
import { acceptsApplication } from "../src/study/application.js";
import { readable } from "../src/study/plot.js";
import { clean, empty, recordApplication } from "../src/progress.js";

// Independently checked results in the requested units, in each path's lesson
// order. For example, the two projectiles have peak heights proportional to
// sin²θ, so their height difference is half the maximum for a vertical throw.
const targets = {
  1: [25.6, 70, -1.5, 16 / 6, 30, 100 / 9.81, 0.9, 4.8],
  2: [2.8, 5.25, 627.84, 48, 0.21, 15, 0.8, 0.009430585],
  3: [400, 1200, 61.803398875, 12, 19, 0, 680, 6.020599913],
  4: [95, 1.95, 0.2, 3.5, 4, 4.207325802, 0.5, 3.75],
  5: [40, -10, -10, -24, 0.06, -0.6, 20, 5.4],
  6: [0.8, 0.4, 0.6154797, 11.47834095, 0.1758794, 2400, 1799, 22.5],
  7: [273.15, 0.025, 2494.2, 4, 2.4, 150, 18, 43.28085],
  8: [20, 0.3, 3.924, 0.3, 1.5, 2, 0.2, 0.3],
  9: [0.942478, 2, 11.772, 0.0625, 5.637056, 165.86699, 18, 0.5],
  10: [0.04, 0.12, 96.16, 125, 1, 6400, 499, 0.828427],
  11: [1.5, 0.2923077, 80, 32, 0.376, 2.64, 34.65736, 5],
  12: [7.5, 707.10696, 6, 1.8, 0.75, 5, -6, 12],
  13: [47.952, Math.SQRT2, 6 * Math.PI, 43.93398282, 0, 0.5, 0.9, 0.5],
  14: [2, 315, 3, 0.5997155452, 25, 1.6, 10, -4],
  15: [62.4166667, -2, 0.32506, 0.20042, 2.5, 0.05, 50.41, 0.6],
  16: [1e12, 0.38857, 64.285714, 445.3878, 8, 9.75609756, 0.64, 7.2],
  17: [1e9, 2000, 150, 9, 0.8, -360, 90, 0.256],
  18: [75.39822, 1.5, 0.29091873, 3.49129, 0.6, 1.2, 0.01767767, 0.3],
  19: [90, 180, 36, 1, 10, 3.416, 6, 60],
  20: [83.3333, 6.25, 1020.58, 2.25, 11.63614884, 50, 420, 30],
  21: [0.4, 1.2, 2.5819889, 0.5, 5, 1, 14, 4.04],
  22: [3, 120, 9.42477796, 125, 250, 2.5330296, 40, 5],
  23: [4, 18, 1, 2, 43.28085, 12, 2, 0.075],
  24: [-11, 8.333333, 0.2, 6, 1.75, 50, 33.333333, 18.367347],
};
test("each lesson has an independently checked application with a hint and reasoning", async () => {
  const prompts = new Set();
  for (const p of paths) {
    const tasks = (await import("../src/study/applications/" + p.id + ".js"))
      .default;
    assert.deepEqual(
      Object.keys(tasks).sort(),
      p.items.map((l) => l.slug).sort(),
    );
    assert.equal(targets[p.id].length, p.items.length);
    for (const [i, l] of p.items.entries()) {
      const { question, unit, answer, hint, steps } = tasks[l.slug];
      assert.ok(question.length > 40 && !prompts.has(question), l.slug);
      prompts.add(question);
      assert.ok(hint.length > 15 && steps.length > 40, l.slug);
      assert.equal(typeof unit, "string");
      assert.doesNotMatch(JSON.stringify(tasks[l.slug]), /<[a-z!/]/i);
      const expected = targets[p.id][i];
      assert.ok(Number.isFinite(answer), l.slug);
      assert.ok(
        Math.abs(expected - answer) <= Math.abs(expected) * 1e-4,
        l.slug,
      );
      assert.ok(acceptsApplication(readable(answer), answer), l.slug);
      assert.ok(acceptsApplication(answer.toPrecision(3), answer), l.slug);
      assert.ok(!acceptsApplication("", answer), l.slug);
      assert.ok(!acceptsApplication("Infinity", answer), l.slug);
      assert.ok(
        !acceptsApplication(answer === 0 ? 0.001 : answer * 1.01, answer),
        l.slug,
      );
    }
  }
});
test("progress records each application once and accepts older backups", () => {
  const s = empty();
  delete s.applications;
  const state = clean(s);
  assert.deepEqual(state.applications, []);
  recordApplication(state, "velocity");
  recordApplication(state, "velocity");
  assert.deepEqual(state.applications, ["velocity"]);
  state.applications.push("absent", 9, "velocity");
  assert.deepEqual(clean(state).applications, ["velocity"]);
  assert.deepEqual(clean({ ...s, applications: {} }).applications, []);
});
