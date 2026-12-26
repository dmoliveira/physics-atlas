import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { paths, lessons, problem, accepts } from "../src/course.js";
import { labs, range, spring, gamma, orbit, euler } from "../src/labs.js";
import { format } from "../src/draw.js";
test("each path includes media, lessons, one lab and a project", () => {
  assert.equal(paths.length, 12);
  assert.equal(labs.length, paths.length);
  assert.equal(new Set(lessons.map((l) => l.slug)).size, 72);
  for (const p of paths) {
    assert.equal(p.items.length, 6);
    for (const l of p.items)
      assert.ok(existsSync("public/audio/" + l.slug + ".mp3"));
    assert.equal(p.milestones.length, 3);
    assert.ok(existsSync("public/art/" + p.id + ".webp"));
    assert.ok(existsSync("public/clips/" + p.id + ".mp4"));
  }
});
test("every generated practice variant is complete and accepts a rounded answer", () => {
  for (const l of lessons)
    for (let a = 2; a <= 9; a++)
      for (let b = 2; b <= 9; b++) {
        const p = problem(l, a, b);
        assert.doesNotMatch(p.question + p.steps, /[{}]/);
        assert.ok(Number.isFinite(p.answer));
        assert.ok(accepts(format(p.answer), p.answer));
        assert.ok(!accepts("", p.answer));
        assert.ok(!accepts(p.answer + Math.abs(p.answer) + 1, p.answer));
      }
});
test("representative answers across all paths", () => {
  const examples = {
    units: 12,
    vectors: 5,
    collision: 2,
    beats: 23,
    rc: 12,
    coulomb: 108,
    reflection: 85.7,
    gas: 110.853333,
    bernoulli: 8.745,
    inertia: 0.36,
    stability: -0.6,
    born: 18.49,
    dilation: 5.375,
  };
  for (const [slug, value] of Object.entries(examples)) {
    const l = lessons.find((l) => l.slug === slug);
    assert.ok(Math.abs(problem(l, 4, 3).answer - value) < 1e-6, slug);
  }
});
test("model limits, symmetry and convergence", () => {
  for (const l of labs) {
    for (const i of [2, 3, 5]) {
      const values = l.controls.map((arr) => arr[i]);
      assert.ok(Object.values(l.read(...values)).every(Number.isFinite));
    }
  }
  assert.ok(Math.abs(range(20, 30) - range(20, 60)) < 1e-9);
  assert.equal(spring(4, 10), 2 * spring(1, 10));
  assert.equal(gamma(0), 1);
  assert.ok(Math.abs(orbit(14000) / orbit(7000) - Math.sqrt(8)) < 1e-8);
  assert.ok(euler(0.1, 3, 4) > euler(1, 3, 4));
  assert.ok(Math.abs(euler(0.4, 3, 4) - 15.68) < 1e-8);
});
