import { test } from "node:test";
import assert from "node:assert/strict";
import { capstones } from "../src/capstones/catalog.js";
import {
  designURL,
  designValues,
  validDesign,
  cleanDesigns,
  recordTrial,
  report,
  csv,
  designProgress,
} from "../src/capstones/records.js";
import { lessons, paths } from "../src/course.js";
import { labs } from "../src/labs.js";
import { clean, empty } from "../src/progress.js";
const [flight, signal, heat, transit] = capstones.map((c) => c.model);
const near = (a, b, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("every design grid has reachable goals and finite measurements", () => {
  const totals = [];
  for (const cap of capstones) {
    for (const name of cap.lessons)
      assert.ok(lessons.find((l) => l.slug === name));
    for (const lab of cap.labs) assert.ok(labs[lab - 1]);
    assert.equal(paths[cap.project - 1].year, cap.year);
    assert.equal(cap.tasks.length, 3);
    assert.ok(validDesign(cap, cap.solution));
    assert.ok(cap.model(...cap.solution).pass.every(Boolean));
    for (const [, ...values] of cap.presets) {
      assert.ok(validDesign(cap, values));
      assert.ok(!cap.model(...values).pass.every(Boolean));
      const url = designURL(cap, values);
      assert.deepEqual(designValues(cap, url.split("?")[1]), values);
    }
    const [[, , amin, amax, da], [, , bmin, bmax, db], [, , cmin, cmax, dc]] =
      cap.controls;
    let total = 0,
      pass = 0;
    const failed = new Set();
    for (let a = amin; a <= amax; a += da)
      for (let b = bmin; b <= bmax; b += db)
        for (let c = cmin; c <= cmax; c += dc) {
          const m = cap.model(a, b, c);
          total++;
          assert.equal(m.pass.length, cap.goals.length);
          assert.equal(m.metrics.length, m.pass.length);
          assert.ok(m.metrics.every(Number.isFinite));
          assert.ok(
            m.rows.every(
              (r, j) =>
                r.length === m.headers.length &&
                r.every(Number.isFinite) &&
                (!j || r[0] > m.rows[j - 1][0]),
            ),
          );
          m.pass.forEach((on, i) => {
            if (!on) failed.add(i);
          });
          if (m.pass.every(Boolean)) pass++;
        }
    totals.push(total);
    assert.equal(failed.size, cap.goals.length, cap.title);
    assert.ok(pass > 1 && pass < total / 3, cap.title);
    console.log(`${cap.title} · ${pass} passing combinations out of ${total}`);
  }
  assert.deepEqual(totals, [6783, 10626, 1485, 1360]);
});
test("delivery follows the differential equations and reaches the ground", () => {
  const m = flight(22, 23, 2.5);
  near(m.duration, 2.46400918, 1e-7);
  near(m.metrics[0], 36.040203, 1e-5);
  near(m.metrics[1], 17.1184, 1e-4);
  near(m.rows.at(-1)[2], 0);
  for (const [t, x, y, vx, vy] of m.rows) {
    near(vx + x / 2.5, 23);
    near(vy + (9.81 * x) / 23, 0);
    near((22 - y) / 2.5, 9.81 * t + vy);
  }
});
test("ADC frequency folding, clipping and mid-bin reconstruction", () => {
  const slow = signal(36, 30, 12);
  assert.equal(slow.alias, 9);
  for (const [t, p] of slow.rows)
    near(p, 80 - 60 * Math.sin(2 * Math.PI * 9 * t));
  const fast = signal(84, 56, 8);
  assert.equal(fast.metrics[3], 672);
  near(fast.peak, 3.136);
  for (const row of fast.rows) assert.ok(Math.abs(row[5]) <= 3.3 / 512 + 1e-12);
  const clipped = signal(108, 70, 12);
  assert.equal(Math.max(...clipped.rows.map((r) => r[3])), 4095);
  assert.ok(clipped.rows.some((r) => Math.abs(r[5]) > 0.6));
});
test("heat balance, hysteresis and electrical energy ledger", () => {
  const m = heat(58, 40, 90);
  const switches = m.rows
    .filter((r, i) => i && r[3] !== m.rows[i - 1][3])
    .map((r) => r[0]);
  assert.deepEqual(switches, [63, 109, 178, 260]);
  near(m.metrics[1], m.rows.slice(0, 300).reduce((n, r) => n + r[4], 0) / 3600);
  near(m.metrics[0], 59.26564628, 1e-6);
  near(m.rows[1][1], 24 + (64 / 1.05) * (1 - Math.exp(-1.05 / 80)));
  assert.ok(m.metrics[1] < heat(58, 0, 90).metrics[1]);
});
test("synthetic transit has symmetric mean, photon scaling and reproducible uncertainty", () => {
  const m = transit(36, 20, 2);
  assert.deepEqual(m, transit(36, 20, 2));
  near(m.metrics[0], 7.6454, 0.0001);
  near(m.metrics[0], 2 * transit(18, 20, 2).metrics[0]);
  near(m.uncertainty, transit(36, 20, 1).uncertainty / Math.SQRT2);
  near(m.rows[0][3], 1 / Math.sqrt(648000));
  near(m.inferred, 0.03433, 0.00001);
  near(Math.min(...m.rows.map((r) => r[1])), 1 - 0.035 ** 2);
  m.rows.forEach(([t, y], i) => {
    near(y, m.rows.at(-1 - i)[1]);
    near(t, -m.rows.at(-1 - i)[0]);
    if (Math.abs(t) > 1810) near(y, 1);
  });
});
test("design trials restore, keep private notes out of URLs, export data and reject unknown records", () => {
  const s = empty();
  const cap = capstones[0];
  const d = s.designs[1];
  assert.equal(designProgress(cap, d).started, false);
  d.notes = "This should stay private.";
  d.tasks = [true, true, true];
  d.values = cap.solution;
  for (let i = 16; i <= 32; i++) recordTrial(d, [i, 20, 3]);
  recordTrial(d, cap.solution);
  recordTrial(d, cap.solution);
  assert.equal(d.trials.length, 12);
  s.saved = ["capstone/1", "capstone/9", "film/21"];
  s.videoTime = { 21: 3, 24: 8, 99: 4 };
  s.watched = [24, 100];
  const saved = clean(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(saved.saved, ["capstone/1", "film/21"]);
  assert.deepEqual(saved.videoTime, { 21: 3 });
  assert.deepEqual(saved.watched, [24]);
  assert.deepEqual(saved.designs, s.designs);
  assert.ok(designProgress(cap, saved.designs[1]).done);
  assert.ok(report(cap, d, d.values).includes(d.notes));
  assert.ok(!designURL(cap, d.values).includes(d.notes));
  const model = cap.model(...d.values);
  assert.equal(csv(model).trim().split("\r\n").length, model.rows.length + 1);
  assert.deepEqual(
    designValues(cap, "a=18&b=2&c=__proto__", cap.solution),
    cap.presets[0].slice(1),
  );
  assert.deepEqual(
    cleanDesigns({
      1: {
        values: [1, 1, 1],
        tasks: [1, {}, null],
        trials: [false, [0], {}, [20, 23, 1e6]],
        notes: 32,
      },
    }),
    empty().designs,
  );
});
