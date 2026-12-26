import { test } from "node:test";
import assert from "node:assert/strict";
import { airy } from "../src/figures/airy.js";
import { svg, fig, text } from "../src/figures/ink.js";
test("a normalised circular pupil has unit peak intensity and the first Airy minimum at unit radius", () => {
  assert.equal(airy(0), 1);
  assert.ok(airy(1) < 1e-24);
  assert.ok(Math.abs(airy(1.34) - 0.0175) < 0.0001);
  assert.ok(Math.abs(2 * airy(0.5) - 0.735) < 0.002);
  assert.equal(airy(-0.5), airy(0.5));
});
test("figure exports include safe accessible labels", () => {
  const source = svg(fig("&&<", text(20, 30, "A & B")), '<angle "');
  assert.match(source, /A &amp; B/);
  assert.match(source, /&lt;angle &quot;/);
  assert.doesNotMatch(source, /<angle/);
});
