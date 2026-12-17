import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handler } from "../src/servidor.ts";
test("health, demo and POST", async () => {
  const srv = createServer(handler);
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1277", porta: 12770 });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json();
    assert.equal(demo.summary.m1, 2410);
    const bad = await fetch("http://127.0.0.1:" + port + "/api/panel", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { srv.close(); }
});
