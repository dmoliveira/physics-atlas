import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { paths, studyPaths, lessons, problem, accepts } from "../src/course.js";
import {
  labs,
  labsFor,
  range,
  spring,
  gamma,
  orbit,
  euler,
} from "../src/labs.js";
import { format } from "../src/draw.js";
import {
  connections,
  foundations,
  related,
} from "../src/content/connections.js";
test("each path includes media, lessons, two labs and a project", () => {
  assert.equal(paths.length, 24);
  assert.equal(labs.length, 2 * paths.length);
  assert.equal(new Set(lessons.map((l) => l.slug)).size, 192);
  assert.deepEqual(
    studyPaths.map((p) => p.order),
    Array.from({ length: paths.length }, (_, i) => i + 1),
  );
  assert.deepEqual(
    studyPaths.flatMap((p) => p.items),
    lessons,
  );
  for (const p of paths) {
    assert.equal(paths[p.id - 1], p);
    assert.equal(p.year, Math.ceil(p.order / 6));
    assert.equal(labsFor(p.id).length, 2);
    assert.equal(p.items.length, 8);
    for (const l of p.items)
      assert.ok(existsSync("public/audio/" + l.slug + ".mp3"));
    assert.equal(p.milestones.length, 3);
    assert.ok(existsSync("public/art/" + p.film + ".webp"));
    for (const lab of labsFor(p.id)) {
      assert.equal(labs[lab.id - 1], lab);
      assert.ok(existsSync("public/clips/" + lab.id + ".mp4"));
      assert.ok(existsSync("public/posters/" + lab.id + ".webp"));
      assert.equal(lab.shots.length, 3);
      for (const shot of lab.shots) {
        assert.ok(shot[2].length > 15);
        lab.controls.forEach(([, , min, max, step], j) => {
          const n = (shot[j] - min) / step;
          assert.ok(
            shot[j] >= min &&
              shot[j] <= max &&
              Math.abs(Math.round(n) - n) < 1e-7,
            lab.name,
          );
        });
      }
    }
  }
});
test("related lessons connect both ways and the prerequisites precede the new material", () => {
  for (const [first, next] of connections) {
    assert.ok(lessons.includes(first) && lessons.includes(next));
    assert.equal(related(first), next);
    assert.equal(related(next), first);
    assert.ok(paths[first.path - 1].order < paths[next.path - 1].order);
    assert.ok(foundations(paths[next.path - 1]).includes(first));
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
    prefixes: 12000,
    restoring: -1.2,
    digitisation: 1e4 / 43,
    drift: 1.92,
    density: 0.12,
    encoders: 1.2 * Math.PI,
    "path-phase": 1.2,
    parallax: 1000 / 43,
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
test("project starter reference cases", async () => {
  const samples = [
    [45, 400 / 9.81],
    [-1, 1],
    [220, 2.02974],
    [4, -Math.log(0.4)],
    [2, -4 * Math.sin(0.2)],
    [0, 0],
    [1, 0.15],
    [2, 6000],
    [7000, 97.1419],
    [10, 0.5 * 1.01 ** 100],
    [0.5, 1],
    [0, 0],
    [548, 26],
    [0.2, 2.5],
    [64, 1],
    [100, 2507],
    [10, 0.365714285714],
    [12, 0.9999998976],
    [4, 1.342],
    [1, 70000],
    [55, 25],
    [1, 0.25],
    [40, 40 * Math.exp(-(Math.PI ** 2) / 10)],
    [100, 1 / 3],
  ];
  assert.equal(samples.length, paths.length);
  for (const [i, [input, expected]] of samples.entries()) {
    const fn = (await import("../src/starters/" + (i + 1) + ".js")).default;
    assert.ok(
      Math.abs(fn(input) - expected) < 0.001,
      "Project " + (i + 1) + " returned " + fn(input),
    );
  }
});
