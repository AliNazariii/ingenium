import test from "node:test";
import assert from "node:assert/strict";
import { models, diagrams } from "../src/labs.mjs";
import { initial, advance } from "../src/workbench.mjs";
import { defaults } from "../src/html.mjs";
import { encode, receive } from "../src/signals.mjs";
import { tau, potential } from "../src/physics.mjs";
import { education } from "../src/education.mjs";
import { catalog } from "../src/catalog.mjs";
const near = (x, y, tol = 1e-8) =>
  assert.ok(Math.abs(x - y) <= tol, "expected " + x + " ≈ " + y);
function run(id, overrides = {}, seconds = 0) {
  const model = models[id],
    p = { ...defaults(model), ...overrides },
    s = initial(model, p);
  advance(model, s, p, seconds);
  return { ...model.read(p, s), s, p };
}
const value = (id, p, index = 0, t = 0) => run(id, p, t).metrics[index][1];
test("steam double-acting indicated work equals pressure × admitted volume", () => {
  near(value("steam", { dp: 20, cutoff: 100 }), 16);
  near(value("steam", { dp: 20, cutoff: 50 }), 8);
  near(value("steam", { dp: 20, cutoff: 100, rpm: 60 }, 1), 16);
  assert.ok(value("steam", { dp: 5, load: 8 }, 2) < 0);
});
test("clock counts releases and stops when the drive weight runs down", () => {
  const m = run("clock", { height: 0.2 }, 1000);
  assert.equal(m.beats, 400);
  near(m.height, 0);
  near(value("clock", { height: 1 }, 2), potential(1, 1));
});
test("DC torque balance, back emf, and finite time to stall", () => {
  const m = run("motor", {}, 10);
  near(0.1 * m.amps, 0.025 + 0.002 * m.s.omega, 0.00001);
  const stalled = { ...m.p, volts: 1, load: 0.12 };
  advance(models.motor, m.s, stalled, 2);
  near(m.s.omega, 0);
  const a = m.s.angle;
  advance(models.motor, m.s, stalled, 2);
  near(m.s.angle, a);
});
test("generator quarter turn emf and frequency scaling", () => {
  const p = { turns: 100, field: 0.5, rpm: 60, phase: 90 };
  near(value("generator", p), 0.75 * tau);
  near(value("generator", { ...p, rpm: 120 }, 1), 1.5 * tau);
});
test("transformer RMS voltage and load power", () => {
  near(value("transformer", {}), 6);
  near(value("transformer", {}, 1), 0.15);
  near(value("transformer", {}, 2), 0.9);
});
test("press preserves volume and work", () => {
  const m = run("hydraulic");
  near(m.metrics[0][1], 100);
  near(m.metrics[1][1] * m.travel, m.p.force * m.p.stroke);
});
test("bicycle ratio and circumference convert cadence to road speed", () => {
  near(value("bicycle", {}), 120);
  near(value("bicycle", {}, 1), Math.PI * 0.7 * 2 * 3.6);
});
test("measured pendulum period agrees with independent elliptic integral", () => {
  for (const a of [5, 60, 95]) {
    let agm = 1,
      b = Math.cos((a * Math.PI) / 360);
    for (let i = 0; i < 8; i++) {
      const old = agm;
      agm = (agm + b) / 2;
      b = Math.sqrt(old * b);
    }
    near(
      value("pendulum", { angle: a }, 2, 8),
      tau / Math.sqrt(9.81) / agm,
      0.0001,
    );
  }
});
test("pendulum damping dissipates mechanical energy", () => {
  const m = run("pendulum", { angle: 60, damping: 0.3 }, 3);
  assert.ok(
    0.5 * m.s.velocity ** 2 + 9.81 * (1 - Math.cos(m.s.theta)) <
      9.81 * (1 - Math.cos(Math.PI / 3)),
  );
});
test("telescope collimates at the computed spacing for finite and distant objects", () => {
  assert.equal(run("telescope").exit, Infinity);
  near(run("telescope", { object: 1 }).image, 250);
  assert.equal(run("telescope", { object: 1, spacing: 300 }).exit, Infinity);
  near(value("telescope", {}, 2), -4);
});
test("camera focus, blur and exposure scaling", () => {
  near(run("camera").blur, 0);
  const m = run("camera", { focus: 1 }),
    n = run("camera", { focus: 1, fnumber: 8, shutter: 40 });
  near(n.blur, m.blur / 2);
  near(n.exposure, m.exposure);
});
test("Morse decoder recovers symbols and spaces from timed marks", () => {
  for (const msg of ["I", "EE", "SOS", "A 9", "OPEN MUSEUM"]) {
    const seq = encode(msg, 15);
    assert.equal(receive(seq, seq.duration + 7 * seq.unit), msg);
  }
  near(encode("EE", 12).duration, 0.5);
  near(encode("I", 12).duration, 0.3);
  const delayed = run("telegraph", { message: "E", delay: 1 }, 0.5);
  assert.equal(delayed.decoded, "");
});
test("NPN cutoff, amplification and saturation on the same load line", () => {
  near(value("transistor", { base: 0 }), 0);
  near(value("transistor", { base: 20 }), 2);
  near(value("transistor", { base: 180 }), 9.6);
  near(value("transistor", { base: 180 }, 1), 0.2);
});
test("refrigeration power balance and inverse temperature-lift scaling", () => {
  const m = run("refrigerator");
  near(m.metrics[2][1] - m.metrics[1][1], 100);
  near(
    value("refrigerator", { hot: 40 }),
    value("refrigerator", { hot: 20 }) / 2,
  );
});
test("governor opens drive after disturbance and converges to proportional equilibrium", () => {
  const { s, p } = run("governor", {}, 10);
  near(s.omega, 10);
  const q = { ...p, load: 1.2 };
  advance(models.governor, s, q, 0.04);
  assert.ok(s.omega < 10 && s.drive > 1.2);
  advance(models.governor, s, q, 30);
  near(s.omega, (1.2 + 10 * q.gain - q.load) / (q.damping + q.gain), 0.0001);
});
test("every configured extreme is finite or a labeled optical infinity and renders valid points", () => {
  for (const [id, model] of Object.entries(models))
    for (const side of [2, 3]) {
      const p = Object.fromEntries(
        model.controls
          .filter((c) => c[6] !== "text")
          .map((c) => [c[0], c[side]]),
      );
      const m = run(id, p, 2);
      for (const [, n] of m.metrics)
        if (typeof n === "number")
          assert.ok(
            Number.isFinite(n) || (id === "telescope" && n === Infinity),
            id,
          );
      assert.doesNotMatch(
        diagrams[id](m.p, m.s, m),
        /NaN|undefined|Infinity/,
        id,
      );
    }
});
test("complete catalog, guided experiments and working renderers", () => {
  assert.equal(catalog.length, 48);
  assert.equal(new Set(catalog.map((x) => x.id)).size, 48);
  assert.equal(Object.keys(models).length, 15);
  const ids = new Set(catalog.map((x) => x.id));
  for (const e of catalog) {
    assert.ok(e.sources.length && e.components.length && e.sequence.length);
    for (const id of e.related) assert.ok(ids.has(id), id);
  }
  for (const [id, m] of Object.entries(models)) {
    assert.ok(ids.has(id));
    assert.equal(m.trials.length, 2);
    assert.equal(education[id].experiments.length, 2);
    assert.equal(typeof diagrams[id], "function");
  }
});

test("each exposed parameter changes an observable model result or its diagram", () => {
  for (const [id, model] of Object.entries(models))
    for (const [
      key,
      label,
      min,
      max,
      step,
      defaultValue,
      unit,
      show,
    ] of model.controls) {
      const enabled = show
          ? { train: 2 }
          : id === "governor" && key === "gain"
            ? { load: 1.2 }
            : {},
        next = unit === "text" ? "EE" : defaultValue === max ? min : max;
      const signatures = (overrides) =>
        [0.12, 1.37, 3.2]
          .map((t) => {
            const m = run(id, { ...enabled, ...overrides }, t);
            return JSON.stringify(m.metrics) + diagrams[id](m.p, m.s, m);
          })
          .join("|");
      assert.ok(
        signatures({}) !== signatures({ [key]: next }),
        id + " / " + label,
      );
    }
});
test("all supported parameter-range corners keep dynamic states finite", () => {
  for (const [id, model] of Object.entries(models)) {
    const knobs = model.controls.filter((c) => c[6] !== "text");
    for (let mask = 0; mask < 2 ** knobs.length; mask++) {
      const params = Object.fromEntries(
        knobs.map((c, i) => [c[0], c[mask & (1 << i) ? 3 : 2]]),
      );
      const m = run(id, params, 3);
      for (const [k, v] of Object.entries(m.s))
        if (typeof v === "number")
          assert.ok(Number.isFinite(v), id + " / " + k);
    }
  }
});

test("Morse delivers Persian and mixed Unicode messages from the received pulse train", () => {
  for (const message of ["سلام", "چرخ‌دنده ۲", "ایران SOS!"]) {
    const signal = encode(message, 30);
    assert.equal(receive(signal, signal.duration + 3 * signal.unit), message);
    assert.equal(receive(signal, 0.01), "");
    assert.equal(receive(signal, signal.duration / 2).includes("�"), false);
  }
});
