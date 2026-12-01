import test from "node:test";
import assert from "node:assert/strict";
import { gearLab, gearDiagram } from "../src/gear.mjs";
const p = Object.fromEntries(gearLab.controls.map((c) => [c[0], c[5]]));
test("20:40 train halves speed, doubles torque and reverses direction", () => {
  const m = gearLab.read(p, { t: 0 });
  assert.equal(m.output, -15);
  assert.equal(m.torque, 2);
  assert.match(gearDiagram(p, { t: 1 }, m), /خروجی<\/text>.*۴۰ دندانه/);
});
test("idler restores direction without changing speed magnitude", () =>
  assert.equal(gearLab.read({ ...p, train: 1 }, {}).output, 15));
test("compound stages multiply their reductions", () =>
  assert.equal(gearLab.read({ ...p, train: 2 }, {}).output, 6));
