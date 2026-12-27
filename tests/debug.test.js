import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { lessons, studyPaths } from "../src/course.js";
import { problems, byID } from "../src/debug/problems.js";
import { compileMath, maxLength } from "../src/debug/math.js";
import {
  runChecks,
  programText,
  checkData,
  sweep,
  matches,
} from "../src/debug/runner.js";
import { compareChart } from "../src/debug/chart.js";
import { titles } from "../src/debug/titles.js";

test("each path has a broken model, 25 expected outputs, and a working numerical repair", () => {
  assert.deepEqual(
    problems.map((p) => p.id),
    studyPaths.map((p) => p.id),
  );
  assert.equal(Object.keys(titles).length, problems.length);
  for (const p of problems) {
    assert.equal(p.title, titles[p.id]);
    assert.equal(p.id, lessons.find((l) => l.slug === p.slug)?.path, p.slug);
    assert.ok(p.hint && p.why && p.extension);
    assert.equal(new Set([p.x.name, p.y.name]).size, 2);
    for (const axis of [p.x, p.y]) {
      assert.match(axis.name, /^[a-z]+$/);
      assert.equal(new Set(axis.values).size, 5);
      assert.deepEqual(
        axis.values.toSorted((a, b) => a - b),
        axis.values,
      );
    }
    const start = runChecks(p, p.initial),
      fix = runChecks(p, p.solution);
    assert.ok(!start.solved && !!start.first, p.title);
    assert.ok(fix.solved, p.title);
    assert.equal(fix.passed, 25);
    assert.equal(checkData(p, fix).trim().split("\r\n").length, 26);
    assert.equal(
      start.checks.filter(
        (r) => Number.isFinite(r.value) && Number.isFinite(r.target),
      ).length,
      25,
    );
    for (let iy = 0; iy < 5; iy++) {
      const curve = sweep(p, fix, iy);
      assert.ok(curve.length >= 161);
      assert.ok(
        curve.every((r) => r.pass),
        p.title,
      );
      for (const ix of [0, 2, 4]) {
        const graphic = compareChart(p, start, iy, ix);
        assert.doesNotMatch(graphic, /undefined|Infinity|NaN/);
        assert.match(graphic, /reference-curve/);
        assert.match(compareChart(p, fix, iy, ix), /Curves overlap/);
      }
    }
  }
});

test("independent benchmarks include a nonzero test in each model", () => {
  const benchmarks = [
    [1, 45, 20, 400 / 9.81],
    [2, -3, 4, -2],
    [3, 215, 224, 9],
    [13, 3, 4, 5],
    [14, 100, 9.81, 2.00606668],
    [4, 10, 10, 3.160602794],
    [5, 2, 8, 2],
    [6, 30, 1.5, 19.47122063],
    [15, 35, 16, 3],
    [16, 12, 1, 27.5],
    [7, 30, 20, 42.07276647],
    [8, 4, 2, 6],
    [9, 1000, 1, 7.353692094],
    [17, 20, 15, 10000],
    [18, 0.4, 2, -1.2],
    [10, 0.5, 1, -0.5],
    [11, 1.5, 3, 1.504],
    [12, 0.6, 3, 3.75],
    [19, 50, 500, 12.2],
    [20, 1, 700000, 70000],
    [21, 16, 3, 0.75],
    [22, 10, 10, 503.292121],
    [23, 4, 2, 4],
    [24, 25, 50, -1 / 3],
  ];
  assert.equal(new Set(benchmarks.map(([id]) => id)).size, problems.length);
  for (const [id, x, y, result] of benchmarks) {
    const p = byID(id);
    assert.ok(matches(p.reference(x, y), result), p.title);
  }
});

test("every model downloads as plain JavaScript with the same executable test cases", () => {
  for (const p of problems) {
    const run = runChecks(p, p.solution);
    // Only execute the in-repository examples, in a fresh process with no imports.
    const output = execFileSync(
      process.execPath,
      ["--input-type=module", "-"],
      {
        input: programText(p, run),
        encoding: "utf8",
        timeout: 10000,
      },
    );
    assert.match(output, /25 \/ 25 passed/, p.title);
  }
});

test("the editor interprets only a bounded subset of mathematical expressions", () => {
  const read = (s) => compileMath(s, ["x", "y"]);
  assert.equal(read("x**2 + 2*y - 0.1e1;").run([3, 2]), 12);
  assert.equal(read("Math.pow(x, 2) + (-y)").run([3, 2]), 7);
  assert.equal(read("Math.PI").run([0, 0]), Math.PI);
  assert.equal(read("Math.hypot(x, y)").run([3, 4]), 5);
  for (const s of [
    "",
    "1".repeat(maxLength + 1),
    "f(x)",
    "x^2",
    "x=y",
    "x++",
    "1;2",
    "x, y",
    "y[0]",
    "Math.random()",
    "Math.abs.call(x, y)",
    "Math.PI(x)",
    "Math.abs(x, y)",
    "Math.max(x)",
    "x + Math",
    "a",
    "1/0",
    "Math.sqrt(-1)",
    "Math.asin(2)",
    "1e777",
    "x /* comment */",
    "true",
    "2n",
    "x | y",
    "null",
    "0?.x",
    "x ? 1 : 0",
    "x.constructor",
    "alert(1)",
    "this",
    "({})",
    "new Date()",
    "Math['sin'](x)",
  ]) {
    assert.throws(() => read(s).run([1, 2]), s);
  }
  const p = byID(1);
  const singular = runChecks(p, "speed / (angle - 45)");
  assert.equal(singular.checks.filter((c) => c.value === null).length, 5);
  assert.match(compareChart(p, singular, 2, 2), /Gaps indicate/);
  for (const s of ["1/0", "1e99", "1e-210", "1e308 / speed"]) {
    assert.doesNotMatch(compareChart(p, runChecks(p, s), 1, 3), /NaN|Infinity/);
  }
});

import { clean, empty } from "../src/progress.js";
test("legacy and imported drafts preserve only valid code paths and bounded text", () => {
  const old = clean({
    version: 1,
    done: [],
    projects: [],
    practice: [],
    saved: [],
  });
  assert.deepEqual(old.programs, {});
  assert.deepEqual(old.repairs, []);
  const x = clean({
    ...empty(),
    repairs: [1, 2, 1, 25, "3"],
    saved: ["debug/1", "debug", "debug/25"],
    programs: { 1: "speed * speed", 2: 42, 3: "a".repeat(800), 25: "noise" },
  });
  assert.deepEqual(x.repairs, [1, 2]);
  assert.deepEqual(x.saved, ["debug/1"]);
  assert.deepEqual(x.programs, {
    1: "speed * speed",
    3: "a".repeat(maxLength),
  });
});
