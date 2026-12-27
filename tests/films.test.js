import { filmQuestions, validCheckpoints } from "../src/film/prompts.js";
import { capstones } from "../src/capstones/catalog.js";
import {
  designURL,
  designValues,
  validDesign,
} from "../src/capstones/records.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { stories } from "../src/film/stories.js";
import { curves, series } from "../src/film/curves.js";
import { studyPaths, lessons } from "../src/course.js";
import { labs } from "../src/labs.js";
import { allowed, labURL, setup } from "../src/experiments/settings.js";
import { clean, empty } from "../src/progress.js";

const sec = (time) => time.split(":").reduce((a, x) => a * 60 + Number(x), 0);
test("all film chapters align with full transcripts and valid live experiment settings", () => {
  assert.deepEqual(
    stories.map((f) => f.id),
    [...studyPaths.map((p) => p.film), ...capstones.map((c) => c.film)],
  );
  for (const f of stories) {
    const id = f.id;
    const { frames, fps } = JSON.parse(
      readFileSync("src/film/times/" + id + ".json"),
    );
    const [tag, ...chunks] = readFileSync("public/films/" + id + ".vtt", "utf8")
      .trim()
      .split(/\n\n/);
    assert.ok(statSync("public/films/" + id + ".mp4").size > 100000);
    assert.equal(tag, "WEBVTT");
    assert.equal(frames[0], 0);
    assert.equal(frames.length, 8);
    assert.equal(f.scenes.length, 7);
    const cap = f.capstone ? capstones[f.capstone - 1] : null;
    if (cap) assert.ok(cap.lessons.includes(f.lesson));
    const path = studyPaths.find((p) => p.film === id);
    if (!cap)
      assert.equal(lessons.find((l) => l.slug === f.lesson).path, path.id);
    const ends = frames.slice(1).map((n) => n / fps);
    assert.ok(ends.at(-1) > 60);
    const words = f.scenes.map(() => []);
    let last = 0;
    for (const chunk of chunks) {
      const [times, ...lines] = chunk.split("\n");
      assert.ok(lines.length <= 2 && lines.length >= 1);
      const [start, end] = times.split(" --> ").map(sec);
      assert.ok(start >= last && start < end);
      const k = ends.findIndex((t) => start < t);
      assert.ok(k >= 0 && end <= ends[k]);
      const line = lines.join(" ");
      if (!line.startsWith("[")) words[k].push(line);
      last = end;
    }
    for (const [k, scene] of f.scenes.entries()) {
      assert.equal(words[k].join(" "), scene.speech);
      if (scene.settings) {
        assert.ok(validDesign(cap, scene.settings));
        assert.deepEqual(
          designValues(cap, designURL(cap, scene.settings).split("?")[1]),
          scene.settings,
        );
      }
      if (!scene.lab) continue;
      const lab = labs[scene.lab - 1];
      assert.equal(lab.path, path.id);
      const inputs = [scene.a, scene.b];
      inputs.forEach((v, i) =>
        assert.ok(allowed(v, lab.controls[i]), lab.name),
      );
      assert.deepEqual(
        setup(lab, labURL(lab.id, inputs).split("?")[1]).slice(0, 2),
        inputs,
      );
    }
    if (cap) assert.equal(f.scenes.filter((s) => s.settings).length, 5);
    else
      assert.equal(new Set(f.scenes.map((s) => s.lab).filter(Boolean)).size, 2);
  }
});
test("film plot domains and numerical focus values", () => {
  const examples = [
    55.174911,
    3,
    0.5,
    0.5,
    0.628319,
    15,
    30,
    4,
    400.561,
    3,
    50,
    1.25,
    2.1,
    2.837,
    3,
    4095,
    0.0914,
    -0.4,
    2,
    1,
    36.04012,
    3.136,
    8.748,
    0.1225,
    0.25,
    0.25,
    8,
    -1 / 3,
  ];
  assert.equal(Object.keys(curves).length, examples.length);
  for (const [i, expected] of examples.entries()) {
    const id = i + 1,
      c = curves[id],
      data = series(id);
    assert.ok(c.focus >= c.min && c.focus <= c.max);
    assert.ok(data.points.flat().every(Number.isFinite));
    assert.ok(Math.abs(c.fn(c.focus) - expected) < 0.001, "check plot " + id);
  }
});
test("watch state only imports known film IDs and valid playheads", () => {
  const state = empty();
  state.watched = [3, 0, 6, 3, 42];
  state.saved = ["film/3", "film/42"];
  state.videoTime = { 3: 45, 4: 15, 6: 1, 7: 1e8, 8: -1 };
  const checked = clean(state);
  assert.deepEqual(checked.watched, [3, 6]);
  assert.deepEqual(checked.saved, ["film/3"]);
  assert.deepEqual(checked.videoTime, { 4: 15 });
});
test("all film questions have distinct options, an explanation and a live experiment chapter", () => {
  const ids = [];
  for (const f of stories) {
    const items = filmQuestions(f.id);
    assert.equal(items.length, 2);
    for (const q of items) {
      assert.equal(new Set(q.options).size, 3);
      assert.equal(q.options[q.correct], q.answer);
      assert.ok(q.prompt.endsWith("?"), q.prompt);
      assert.ok(q.why.length > 40, q.why);
      const shot = f.scenes[q.chapter];
      assert.ok(shot.lab || shot.settings, f.title);
      ids.push(q.key);
    }
  }
  assert.equal(new Set(ids).size, 2 * stories.length);
  assert.deepEqual(ids.sort(), validCheckpoints.slice().sort());
});
test("legacy backups default to uninterrupted playback and ignore foreign checkpoint keys", () => {
  const legacy = {
    version: 1,
    saved: [],
    done: [],
    practice: [],
    projects: [],
  };
  assert.equal(clean(legacy).pauseChecks, false);
  assert.deepEqual(clean(legacy).filmChecks, []);
  const state = clean({
    ...legacy,
    pauseChecks: true,
    filmChecks: ["1-2", "1-2", "3-5", "24-1", 24, "25-2", "29-2"],
  });
  assert.deepEqual(state.filmChecks, ["1-2", "3-5", "25-2"]);
  assert.equal(clean(state).pauseChecks, true);
  assert.equal(clean({ ...state, pauseChecks: "true" }).pauseChecks, false);
});
