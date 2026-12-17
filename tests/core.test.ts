import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, DEMO } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
test("demo summary", () => {
  const r = analyze(DEMO);
  assert.equal(r.summary.m1, 2410);
  assert.equal(r.summary.m2, 1118);
  assert.ok(r.summary.m3 > 95 && r.summary.m3 < 100, String(r.summary.m3));
  assert.equal(r.items.length, 7);
  assert.ok(r.items[6].name.includes("Jun"));
});
test("rejects invalid", () => {
  assert.throws(() => analyze([]));
  assert.throws(() => analyze([{ month: "X", hours: -1, completions: 0, target_hours: 10, target_completions: 10 }]));
});
test("chart deterministic", () => {
  const items = analyze(DEMO).items;
  assert.equal(graficoSvg(items), graficoSvg(items));
  assert.ok(graficoSvg(items).includes("ARA 1277"));
});
