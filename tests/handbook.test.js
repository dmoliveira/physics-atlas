import assert from "node:assert/strict";
import test from "node:test";
import { lessons } from "../src/course.js";
import {
  unitGroups,
  parseNumber,
  convert,
  settings,
} from "../src/study/units.js";
import { constants, uncertainties } from "../src/study/constants.js";
const near = (actual, target, context = "") =>
  assert.ok(
    Math.abs(actual - target) <= Math.max(Math.abs(target) * 1e-12, 1e-260),
    context + " " + actual + " != " + target,
  );
const group = (id) => unitGroups.find((g) => g.id === id);
test("reference quantities lead to live lessons and preserve measured uncertainties", () => {
  assert.equal(new Set(constants.map((c) => c.symbol)).size, 16);
  for (const entry of [...constants, ...unitGroups])
    assert.ok(
      lessons.some((l) => l.slug === entry.lesson),
      entry.lesson,
    );
  for (const { value, status, symbol } of constants) {
    assert.ok(parseNumber(value) > 0);
    assert.equal(Object.hasOwn(uncertainties, symbol), status === "Measured");
    if (status === "Measured")
      assert.ok(parseNumber(uncertainties[symbol]) > 0);
  }
  const n = (symbol) =>
    Number(constants.find((c) => c.symbol === symbol).value);
  near(n("c"), 299792458);
  near(n("h"), 6.62607015e-34);
  assert.equal(Number((n("N_A") * n("k_B")).toPrecision(10)), n("R"));
  assert.equal(Number((n("h") / (2 * Math.PI)).toPrecision(10)), n("ℏ"));
});
test("every unit pair round trips and preset links restore the inputs", () => {
  let checks = 0;
  for (const g of unitGroups) {
    assert.deepEqual(g.units[g.base], { scale: 1, zero: 0 });
    const [value, from, to] = g.sample;
    assert.ok(Number.isFinite(convert(g, value, from, to).result));
    assert.deepEqual(settings(new URLSearchParams({ group: g.id })), {
      group: g,
      from,
      to,
      value,
    });
    for (const a of Object.keys(g.units))
      for (const b of Object.keys(g.units)) {
        for (const v of g.id === "temperature"
          ? [23.75, 302]
          : [0, 1e-21, 1.125, -5.3, 1e29]) {
          const f = convert(g, v, a, b);
          assert.ok(Number.isFinite(f.result));
          near(
            convert(g, f.result, b, a).result,
            v,
            g.id + " " + a + " to " + b,
          );
          const params = new URLSearchParams({
            group: g.id,
            from: a,
            to: b,
            value: v,
          });
          assert.deepEqual(settings(params.toString()), {
            group: g,
            from: a,
            to: b,
            value: v,
          });
          checks++;
        }
      }
  }
  assert.ok(checks > 3500);
});
test("reference conversions include offsets, intervals, data and photon energy", () => {
  for (const [id, input, from, to, result] of [
    ["temperature", 32, "°F", "°C", 0],
    ["temperature", 0, "K", "°F", -459.67],
    ["temperature", 273.15, "K", "°C", 0],
    ["temperature", 100, "°C", "°F", 212],
    ["temperature", -40, "°F", "°C", -40],
    ["temperature", -459.67, "°F", "K", 0],
    ["change", 20, "Δ°C", "Δ°F", 36],
    ["change", -18, "Δ°F", "ΔK", -10],
    ["energy", 1, "eV", "J", 1.602176634e-19],
    ["energy", 1, "kWh", "J", 3600000],
    ["frequency", 60, "rpm", "rad/s", 2 * Math.PI],
    ["rate", 8, "Mbit/s", "MB/s", 1],
    ["storage", 1, "MiB", "B", 1048576],
    ["speed", 72, "km/h", "m/s", 20],
    ["area", 1, "mm²", "m²", 1e-6],
    ["mass", 1, "lb", "kg", 0.45359237],
    ["angle", 360, "°", "turn", 1],
    ["density", 1, "g/cm³", "kg/m³", 1000],
    ["pressure", 1, "atm", "Pa", 101325],
  ])
    near(
      convert(group(id), input, from, to).result,
      result,
      from + " to " + to,
    );
});
test("untrusted and out-of-range input cannot inject a value or silently become zero", () => {
  for (const input of [
    null,
    undefined,
    "",
    " ",
    NaN,
    Infinity,
    "1x",
    "1e-500",
    "1e500",
    "0x11",
    "3+4",
    "<script>",
    "1".repeat(49),
  ])
    assert.ok(Number.isNaN(parseNumber(input)), input);
  assert.equal(parseNumber("−2.4e-3"), -0.0024);
  for (const unit of ["°F", "°C", "K"])
    assert.match(
      convert(group("temperature"), -500, unit, "K").error,
      /absolute zero/,
    );
  assert.ok(convert(group("energy"), 22, "J", "constructor").error);
  assert.deepEqual(
    settings("group=__proto__&from=constructor&value=<b>&to=toString"),
    settings(),
  );
});
