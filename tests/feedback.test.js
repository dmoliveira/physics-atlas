import test from "node:test";
import assert from "node:assert/strict";
import { lessons, problem, accepts } from "../src/course.js";
import { hints } from "../src/study/hints.js";
import { feedback, nudge, alternatives } from "../src/study/feedback.js";

test("all 160 lesson hints fit every input pair and grading accepts three significant figures", () => {
  assert.deepEqual(
    Object.keys(hints).sort(),
    lessons.map((l) => l.slug).sort(),
  );
  assert.equal(new Set(Object.values(hints)).size, lessons.length);
  for (const l of lessons) {
    const text = hints[l.slug];
    assert.ok(text.length > 60, l.slug);
    assert.doesNotMatch(text, /[{}<>]/);
    assert.ok(nudge(l).includes(text));
    for (let a = 2; a <= 9; a++)
      for (let b = 2; b <= 9; b++) {
        const q = { l, a, b, ...problem(l, a, b) };
        const rounded = q.answer.toPrecision(3);
        assert.ok(accepts(rounded, q.answer), l.slug + " " + q.answer);
        assert.equal(feedback(rounded, q), "", l.slug);
        assert.ok(
          feedback(q.answer + Math.abs(q.answer) + 1, q).length > 25,
          l.slug,
        );
      }
  }
});
test("each alternative error model is reachable, and coincidences never penalise a correct result", () => {
  assert.equal(Object.keys(alternatives).length, 43);
  for (const [slug, [model, text]] of Object.entries(alternatives)) {
    const l = lessons.find((l) => l.slug === slug);
    let found = 0;
    for (let a = 2; a <= 9; a++)
      for (let b = 2; b <= 9; b++) {
        const q = { l, a, b, ...problem(l, a, b) };
        const alternative = model(a, b);
        assert.ok(Number.isFinite(alternative));
        const same = accepts(alternative, q.answer);
        assert.equal(feedback(alternative, q), same ? "" : text, l.slug);
        if (!same) found++;
      }
    assert.ok(found > 0, slug);
  }
});
test("numbers can suggest scale, sign, precision or a reciprocal without echoing raw input", () => {
  const l = lessons.find((l) => l.slug === "units");
  const q = { l, a: 3, b: 8, ...problem(l, 3, 8) };
  assert.match(feedback(240, q), /factor of 10\b/);
  assert.match(feedback(0.024, q), /factor of 1,000/);
  assert.match(feedback(-24, q), /sign/);
  assert.match(feedback(23.5, q), /extra digits/);
  assert.match(feedback(1 / 24, q), /reciprocal/);
  assert.match(feedback(0, q), /zero/);
  assert.match(feedback(1, { ...q, answer: 0 }), /zero/);
  assert.doesNotMatch(feedback("<unknown>", q), /unknown|[<>]/);
  assert.equal(feedback(24, q), "");
});
