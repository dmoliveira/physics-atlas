import test from "node:test";
import assert from "node:assert/strict";
import { clean, empty, queue, schedule } from "../src/progress.js";
test("review intervals, early practice and re-entry after a miss", () => {
  const state = empty(),
    day = 86400000;
  state.done = ["units"];
  assert.equal(queue(state, 0).due.length, 1);
  schedule(state, "units", true, 0);
  assert.equal(queue(state, 0).due.length, 0);
  assert.equal(queue(state, day).due.length, 1);
  schedule(state, "units", true, day / 2);
  assert.equal(state.reviews.units.due, day);
  schedule(state, "units", true, day);
  assert.equal(state.reviews.units.due, 4 * day);
  schedule(state, "units", false, 2 * day);
  assert.equal(queue(state, 2 * day).due.length, 1);
  schedule(state, "units", true, 2 * day);
  assert.equal(state.reviews.units.due, 3 * day);
  assert.deepEqual(clean(JSON.parse(JSON.stringify(state))), state);
});
test("backup validation ignores unknown routes and invalid dates", () => {
  assert.throws(() => clean({}));
  const state = empty();
  state.reviews = { units: { stage: 1, due: "never" } };
  state.saved = ["path/1", "path/1", "other"];
  const copy = clean(state);
  assert.deepEqual(copy.saved, ["path/1"]);
  assert.deepEqual(copy.reviews, {});
});
