import test from "node:test";
import assert from "node:assert/strict";
import { labs } from "../src/labs.js";
import { clean, empty } from "../src/progress.js";
import { challenges, goal } from "../src/experiments/challenges.js";
import {
  setup,
  controlsFor,
  labURL,
  cleanRuns,
  maxRows,
  csv,
} from "../src/experiments/settings.js";

test("challenge solutions are reachable in the lab and via shared URLs", () => {
  assert.equal(challenges.length, labs.length);
  for (const lab of labs) {
    const config = goal(lab);
    assert.ok(!config.matches(setup(lab)), lab.name + " already solved");
    assert.ok(
      config.matches(setup(lab, labURL(lab.id, config.inputs).split("?")[1])),
      lab.name,
    );
    assert.ok(Number.isFinite(config.target));
    for (const choice of [2, 3, 5]) {
      const controls = controlsFor(lab).map((row) => row[choice]);
      assert.deepEqual(
        setup(lab, labURL(lab.id, controls).split("?")[1]),
        controls,
      );
    }
  }
  assert.ok(
    goal(labs[2]).matches([220, 216]),
    "Accept the lower beat tone too",
  );
});

test("a setup URL contains only valid physical and camera controls", () => {
  const orbit = labs[8],
    ordinary = setup(orbit);
  assert.deepEqual(setup(orbit, "a=1&b=91&yaw=90.3&tilt=no"), ordinary);
  assert.deepEqual(setup(orbit, "a=7200&b=-1&yaw=NaN&tilt=99"), ordinary);
  assert.deepEqual(
    setup(orbit, "a=8000&b=45&yaw=-12&tilt=4&notes=test"),
    [8000, 45, -12, 4],
  );
  assert.equal(
    labURL(9, [8000, 45, -12, 4, "secret"]),
    "lab/9?a=8000&b=45&yaw=-12&tilt=4",
  );
  assert.deepEqual(setup(labs[2], "a=&b="), [220, 223]);
});
test("legacy backups, notes and runs survive a round trip without accepting malformed rows", () => {
  const old = {
    version: 1,
    saved: ["lab/9", "path/2"],
    done: ["units"],
    projects: [],
    practice: [],
    notes: { units: "1 cm = 10 mm" },
  };
  const imported = clean(old);
  assert.deepEqual(imported.runs, {});
  assert.deepEqual(imported.challenges, []);
  const state = empty();
  state.labNotes = { 1: "<img src=x> µ" };
  state.runs = {
    1: [
      [25, 30],
      [25, 60],
    ],
  };
  state.challenges = [1, 15];
  state.saved.push("lab/37");
  assert.deepEqual(clean(JSON.parse(JSON.stringify(state))), state);
  const dirty = {
    1: [[27, 31], [27, 31, 90], ["27", 31], [], [null, 21], [10, 99]],
    91: [[1, 2]],
  };
  assert.deepEqual(cleanRuns(dirty), { 1: [[27, 31]] });
  assert.equal(cleanRuns({ 1: Array(100).fill([20, 45]) })[1].length, maxRows);
  assert.deepEqual(
    clean({ ...state, challenges: [1, 1, 42, "2", 3] }).challenges,
    [1, 3],
  );
  const table = csv(labs[0], state.runs[1]).trim().split("\r\n");
  assert.equal(table.length, 3);
  assert.match(table[0], /Launch speed \(m\/s\)/);
  assert.match(table[0], /Range \(m\)/);
  assert.equal(table[1].split(",")[2], table[2].split(",")[2]);
});
