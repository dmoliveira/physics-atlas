import test from "node:test";
import assert from "node:assert/strict";
import * as model from "../src/experiments/models.js";
import { labs } from "../src/labs.js";
import { draw } from "../src/draw.js";

function near(x, target, tolerance = 1e-9) {
  assert.ok(
    Math.abs(x - target) < tolerance,
    `Expected ${target}, received ${x}`,
  );
}

test("mechanical models conserve momentum and account for energy", () => {
  for (const m of [1, 1.5, 2, 4, 5]) {
    for (const e of [0, 0.35, 0.7, 1]) {
      const { v1, v2, loss } = model.collision(m, e);
      near(m * v1 + 2 * v2, 3 * m);
      near(v2 - v1, 3 * e);
      near(0.5 * m * v1 ** 2 + v2 ** 2 + loss, 4.5 * m);
    }
  }
  near(model.slope(45, 1), 0);
  near(model.slope(30, 0), 4.905);
  near(model.period(1, 9.81) * 2, model.period(4, 9.81));
  near(model.beam(5, 20) * 8, model.beam(5, 10));
  near(model.beam(5, 10, 0), 0);
  near(model.spinRate(1, 2), model.spinRate(0.5, 2) / 4);
  near(model.amplitude(1, 0.1), 5);
  near(model.submerged(700, 1000), 0.7);
  near(model.submerged(1200, 1000), 1);
  near(model.heating(10, 1, 0), 20);
  near(model.heating(10, 1, 1e5), 30);
});

test("measurement, actuators, signals and circuit limits", () => {
  near(model.foldFrequency(18, 20), 2);
  near(model.foldFrequency(20, 20), 0);
  near(model.foldFrequency(7, 25), 7);
  near(model.square(7, 0), 0);
  near(model.adc(0, 10).code, 0);
  near(model.adc(200, 80).code, 4095);
  near(model.adc(100, 20).volts, 0.8);
  near(model.divider(4, 4), 2.5);
  near(model.coil(1, 50), Math.PI / 5);
  near(model.diode(0, 1), 0);
  near(model.diode(50, 1), model.diode(100, 2));
  near(model.arm(90, 0)[1], 3.5);
  near(model.arm(0, 180)[0], 0.5);
  near(model.position(10, 0.1, 1), 1);
  assert.ok(model.position(21, 0.1, 20) < 0);
  const energy = model.oscillator(0.1, 100);
  near(energy.forward, 0.5 * 1.01 ** 100);
  assert.ok(Math.abs(energy.symplectic - 0.5) < 0.04);
});

test("a full light-clock tick returns to its emitting mirror and both legs travel at c", () => {
  const lightClock = labs[11];
  const c = 299.792458; // metres per microsecond
  for (const beta of [0, 0.3, 0.6, 0.8, 0.95]) {
    const proper = 3;
    const reading = lightClock.read(beta, proper);
    const gap = (c * proper) / 2;
    const [start, reflection, end] = [0, 0.5, 1].map((t) =>
      model.lightClockPath(beta, t),
    );
    near(start[1], 0);
    near(reflection[1], 1);
    near(end[1], 0);
    near((end[0] - start[0]) * gap, reading["Travel (m)"]);
    for (const [a, b] of [
      [start, reflection],
      [reflection, end],
    ]) {
      const length = gap * Math.hypot(b[0] - a[0], b[1] - a[1]);
      near((2 * length) / reading["Observed (µs)"], c);
    }
  }
  near(lightClock.read(0.6, 3)["Observed (µs)"], 3.75);
});

test("optics, relativity, quantum and astronomy reference points", () => {
  near(model.grating(500, 1000), 30);
  near(model.fringe(500, 0.5), 2);
  near(model.lens(10, 20).magnification, -1);
  near(model.lens(10, 30).imageDistance, 15);
  near(model.boostTime(0.6, 4), -3);
  near(model.probOne(0), 0);
  near(model.probOne(90), 0.5);
  near(model.probOne(180), 1);
  const t = 5800;
  near(model.peak(t), 499.62, 0.02);
  near(model.planck(model.peak(t), t), 1);
  assert.ok(model.planck(300, t) < 1 && model.planck(650, t) < 1);
  for (const percent of [3, 10, 30]) {
    const r = percent / 100;
    near(model.eclipse(r, 0), model.transitDepth(percent));
    near(model.eclipse(r, 1 + r), 0);
    near(model.eclipse(r, 1), model.eclipse(r, -1));
    assert.ok(model.eclipse(r, 1) < r ** 2 && model.eclipse(r, 1) > 0);
  }
});

// A strict recording context catches non-finite coordinates that browsers
// can otherwise discard silently. The browser suite also uses real canvases.
test("every lab draws finite geometry at opposite control limits, at release and in motion", () => {
  let here,
    depth = 0;
  const context = new Proxy(
    { canvas: { width: 800, height: 400 } },
    {
      get(target, key) {
        if (key in target) return target[key];
        return (...args) => {
          if (key === "save") depth++;
          if (key === "restore") depth--;
          for (const value of args)
            if (typeof value === "number" && !Number.isFinite(value))
              assert.fail(here + " · " + key + " · " + args.join(", "));
          if (key === "arc" && args[2] < 0)
            assert.fail(here + " · negative radius");
          if (key === "createLinearGradient" || key === "createRadialGradient")
            return { addColorStop() {} };
        };
      },
    },
  );
  for (const l of labs) {
    for (const [i, j] of [
      [2, 2],
      [2, 3],
      [3, 2],
      [3, 3],
      [5, 5],
    ]) {
      const values = [l.controls[0][i], l.controls[1][j]];
      assert.ok(
        Object.values(l.read(...values)).every(Number.isFinite),
        l.name,
      );
      for (const t of [0, 0.125, 1.7, 12, 150]) {
        here = l.name + " " + values.join(", ") + " t=" + t;
        draw(context, l.id, values, t, t * 0.2, Math.sin(t) * 0.6);
        assert.equal(depth, 0, here);
      }
    }
  }
});
