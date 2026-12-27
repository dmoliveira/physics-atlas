import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { paths } from "../src/course.js";
import { chart } from "../src/study/plot.js";
import { studies } from "../src/solutions/studies.js";
import { csv, program } from "../src/solutions/export.js";
import { gamma } from "../src/solutions/models/12.js";

const models = await Promise.all(
  paths.map(
    async ({ id }) =>
      (await import("../src/solutions/models/" + id + ".js")).default,
  ),
);
const run = (id, setting) => models[id - 1](setting);
const near = (a, b, epsilon = 1e-9) =>
  assert.ok(Math.abs(a - b) <= epsilon, `${a} differs from ${b}`);

test("new projects recover calibration, bandwidth, thermal evolution and reflection", () => {
  const calibrated = run(21, 0).rows;
  assert.deepEqual(
    calibrated.map((row) => row[3]),
    [1, -2, 2, -2, 1],
  );
  for (const change of [-10, 0, 10]) {
    const rows = run(21, change).rows;
    near(
      rows.reduce((sum, row) => sum + row[3], 0),
      0,
    );
    near(
      rows.reduce((sum, row) => sum + row[0] * row[3], 0),
      0,
    );
    near(rows[0][2], 5 - change / 5);
  }
  for (const resistance of [10, 20, 40]) {
    const rows = run(22, resistance).rows;
    const peak = rows.find((r) => Math.abs(r[4]) < 1e-10);
    near(peak[1], 5 / resistance);
    near(peak[5], peak[6]);
    near(peak[3], 25 / resistance);
    const aboveHalf = rows.filter((r) => r[1] >= r[2]);
    near(
      aboveHalf.at(-1)[0] - aboveHalf[0][0],
      resistance / (2 * Math.PI * 0.01),
      10.1,
    );
  }
  for (const step of [1, 2, 4]) {
    const rows = run(23, step).rows;
    const r = (4 * 0.1) / (step * step);
    const gain = 1 - 4 * r * Math.sin((Math.PI * step) / 80) ** 2;
    near(rows.at(-1)[1], 40 * gain ** 400);
    near(rows.at(-1)[2], 40 * Math.exp(-(Math.PI ** 2) / 10));
  }
  assert.throws(() => run(23, 0.5), RangeError);
  for (const load of [0, 25, 50, 100]) {
    const rows = run(24, load).rows;
    const echo = rows.find(([t]) => t === 300)[3];
    near(50 * (1 + echo), load * (1 - echo));
    assert.equal(rows.filter((r) => r[3]).length, load === 50 ? 0 : 4);
  }
});

test("all project settings have a linked lesson, readable plots and complete data", () => {
  assert.deepEqual(
    Object.keys(studies).map(Number),
    paths.map((p) => p.id),
  );
  for (const p of paths) {
    const guide = studies[p.id];
    assert.ok(
      p.items.some((l) => l.slug === guide.lesson),
      p.project,
    );
    assert.ok(
      guide.question.length > 60 &&
        guide.reasoning.length > 200 &&
        guide.next.length > 50,
    );
    assert.ok(guide.options.length >= 2);
    for (const [setting] of guide.options) {
      const data = run(p.id, setting);
      const { columns, rows, summary, reference, start } = data;
      assert.ok(summary.length > 30 && Number.isFinite(start), p.project);
      assert.doesNotMatch(summary, /undefined|NaN|Infinity/);
      assert.ok(
        columns.length >= 3 && new Set(columns).size === columns.length,
      );
      assert.ok(rows.length > 1);
      for (const [i, row] of rows.entries()) {
        assert.equal(row.length, columns.length, p.project);
        if (i > 0) assert.ok(row[0] > rows[i - 1][0], p.project);
        assert.ok(
          row.every((v) => Number.isFinite(v) || (p.id === 6 && v === null)),
        );
      }
      const lines = csv(data).trim().split("\r\n");
      assert.equal(lines.length, rows.length + 1);
      assert.deepEqual(lines[0].split(","), columns);
      for (const [i, row] of rows.entries())
        assert.deepEqual(
          lines[i + 1].split(",").map((v) => (v === "" ? null : Number(v))),
          row,
        );
      const series = (j) =>
        rows.filter((r) => r[j] !== null).map((r) => [r[0], r[j]]);
      for (let j = 1; j < columns.length; j++) {
        const points = series(j);
        const markup = chart({
          points,
          reference: reference && j === 1 ? series(reference) : [],
          xLabel: columns[0],
          yLabel: columns[j],
          referenceLabel: columns[reference],
          origin: false,
          dots: rows.length <= 25,
          marker: points[0],
        });
        assert.doesNotMatch(markup, /undefined|NaN|Infinity/, p.project);
        assert.match(markup, /class="trace"/);
        if (j === 1 && reference) assert.match(markup, /class="reference"/);
      }
    }
  }
});

test("the standalone programs use the selected setting and reproduce the browser data", async () => {
  for (const { id, project } of paths) {
    const source = await readFile(
      new URL(`../src/solutions/models/${id}.js`, import.meta.url),
      "utf8",
    );
    const setting = studies[id].options.at(-1)[0];
    const expected = run(id, setting);
    const output = [];
    // Capture only the two output calls from the trusted course programs.
    const code = program(source, setting)
      .replaceAll("console.log(", "output.push(")
      .replaceAll("console.table(", "output.push(");
    const url =
      "data:text/javascript;charset=utf-8," +
      encodeURIComponent("const output = []; export { output };\n" + code);
    const file = await import(url);
    assert.deepEqual(file.output[0], expected.summary, project);
    assert.deepEqual(
      file.output[1].map((r) => Object.values(r)),
      expected.rows,
      project,
    );
  }
});

test("launch convergence, collision conservation, measured beats, calibration and resonance", () => {
  const excess = (hz) => run(1, hz).rows.find((r) => r[0] === 45)[3];
  near(excess(60) / excess(120), 2, 0.01);
  near(excess(120) / excess(240), 2, 0.01);
  const shots = run(1, 60).rows;
  near(shots[5][2], shots[11][2]);
  assert.ok(shots[5][1] > shots[11][1]);
  for (const e of [0, 0.5, 1]) {
    for (const [v, after, before, lost, a, b, p, p2] of run(2, e).rows) {
      near(p, p2);
      near(b - a, e * (4 - v));
      near(lost, 0.6 * (1 - e * e) * (4 - v) ** 2);
      assert.ok(before + 1e-10 >= after);
    }
  }
  assert.match(run(3, 0).summary, /3.00 beats/);
  assert.match(run(3, 1).summary, /5.00 beats/);
  assert.match(run(3, 2).summary, /2.05 beats/);
  assert.deepEqual(run(13, 628).rows[1], [20, 429, 428, 1, 20.05]);
  for (const zeta of [0.05, 0.2, 0.7]) {
    const rows = run(14, zeta).rows;
    near(rows.find((r) => r[0] === 10)[1], 1 / (2 * zeta));
    const peak = rows.reduce((best, r) => (best[1] > r[1] ? best : r));
    const step = peak[0] >= 8 && peak[0] <= 11 ? 0.01 : 0.1;
    near(peak[0], 10 * Math.sqrt(1 - 2 * zeta ** 2), step / 2);
  }
});

test("threshold timing, gyration, total reflection, spectrum and clipped codes", () => {
  for (const dt of [100, 25, 5]) {
    const rows = run(4, dt).rows;
    const first = rows.find(([t, volts]) => volts >= 3)[0];
    const delay = first - Math.log(2.5);
    assert.ok(delay >= 0 && delay < dt / 1000);
    near(rows[0][4] / rows[0][3], 2);
  }
  const positive = run(5, 1).rows;
  const negative = run(5, -1).rows;
  for (const [i, row] of positive.entries()) {
    near(row[1], negative[i][1]);
    near(row[2], -negative[i][2]);
    near(row[6], 4);
    near(row[7], 2);
  }
  near(positive[200][3], Math.PI);
  const reverse = run(6, 1).rows;
  near(reverse[0][1], 0);
  near(reverse[6][1], 48.59037789, 1e-7);
  assert.ok(reverse[8][1] < 90 && reverse[9][1] === null);
  const exact = run(15, 0).rows;
  near(exact[14][1], 1);
  near(exact[51][2], 0.2);
  near(exact[50][1], 0);
  assert.ok(run(15, 1).rows[40][1] > run(15, 1).rows[40][2]);
  const light = run(16, 0.02).rows;
  assert.ok(Math.abs(light[100][2] - 100) <= 3.3 / 4096 / 0.04);
  assert.equal(light[164][3], 4095);
  assert.equal(light[164][2], light[200][2]);
});

test("energy balance, lossless flow, orbital period, bending and control dynamics", () => {
  const thermal = run(7, 1).rows;
  near(thermal[1][1], 0.15);
  near(thermal[600][1], 20 * (1 - (1 - 0.6 / 80) ** 600));
  assert.ok(run(7, 4).rows[133][3] < thermal[133][3]);
  const pipe = run(8, 0.3).rows;
  near(pipe[8][1], 8400);
  near(pipe[8][4], 4);
  near(pipe[16][1] / pipe[8][1], 4);
  const orbits = run(9, 45).rows;
  near(orbits[12][3] / orbits[0][3], 2.5 ** 1.5);
  near(orbits[4][5], 12000 / Math.SQRT2);
  const beam = run(17, 10).rows[8];
  near(beam[1], 0.3657142857);
  near(beam[1] / beam[2], 4);
  for (const gain of [4, 12, 21]) {
    const rows = run(18, gain).rows;
    near(rows[3][6], (1 - 0.1 * gain) ** 3);
    for (let i = 1; i < rows.length; i++)
      assert.ok(Math.abs(rows[i][1] - rows[i - 1][1]) < 0.1000001);
  }
  assert.ok(run(18, 21).rows[50][3] < -100);
  assert.ok(Math.abs(run(18, 21).rows[50][4]) < 0.02);
});

test("energy drift, histogram normalisation, time dilation, diffraction and transit alignment", () => {
  for (const hz of [5, 10, 20]) {
    const energy = run(10, hz).rows.at(-1);
    near(energy[3] / (0.5 * (1 + 1 / hz ** 2) ** (100 * hz)), 1);
    assert.ok(Math.abs(energy[4]) < 0.06);
  }
  for (const n of [1, 2, 3]) {
    const rows = run(11, n).rows;
    near(
      rows.reduce((sum, r) => sum + r[1] / 12, 0),
      1,
    );
    near(
      rows.reduce((sum, r) => sum + r[2] / 12, 0),
      1,
    );
    near(
      rows.reduce((sum, r) => sum + r[3], 0),
      5000,
    );
    assert.ok(
      rows.every((row) => Math.abs(row[3] - row[4]) < 5 * Math.sqrt(row[4])),
    );
  }
  near(gamma(0), 1);
  near(gamma(0.6), 1.25);
  assert.throws(() => gamma(1), RangeError);
  assert.throws(() => gamma(-1), RangeError);
  const ticks = run(12, 3).rows;
  near(ticks[60][5], 5.6);
  assert.ok(ticks[39][5] < 1 && ticks[40][5] > 1);
  const lens = run(19, 550).rows;
  near(lens[2][1], 1.342);
  near(lens[4][3], 6.25);
  const aligned = run(20, 0).rows;
  const shifted = run(20, 20).rows;
  assert.equal(aligned.filter((r) => r[1] < 0.995).length, 18);
  assert.ok(aligned.every((r) => Math.abs(r[1] - r[2]) < 0.0005 && r[3] === 5));
  assert.ok(shifted.some((r) => Math.abs(r[1] - r[2]) > 0.005));
});
