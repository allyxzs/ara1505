
import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo, graficoSeries } from "../src/core.ts";
import { handle } from "../src/main.ts";

test("demo totals are exact and deterministic", () => {
  const d = demo();
  assert.equal(d.expectedRent, 6400);
  assert.equal(d.receivedRent, 4850);
  assert.equal(d.arrears, 1550);
  assert.equal(d.repairCosts, 1020);
  assert.equal(d.urgentRepairs, 240);
  assert.equal(d.netCash, 3830);
  assert.equal(d.paidUnits, 2);
  assert.equal(d.noticesSoon, 1);
  assert.deepEqual(demo(), d);
});

test("statuses and flags", () => {
  const d = demo();
  assert.deepEqual(d.rows.map((r) => r.status), ["paid", "partial", "paid", "unpaid"]);
  assert.ok(d.flags.includes("arrears_high"));
  assert.ok(d.flags.includes("urgent_repairs"));
  assert.ok(d.flags.includes("notice_soon"));
});

test("all paid month", () => {
  const r = analyze({ units: [{ name: "X", rent: 1000, paid: 1000 }] });
  assert.equal(r.collectionRate, 100);
  assert.ok(r.flags.includes("all_paid"));
});

test("validation rejects empty and negative", () => {
  assert.throws(() => analyze({ units: [] }));
  assert.throws(() => analyze({ units: [{ name: "X", rent: -1, paid: 0 }] }));
});

test("chart series comes from the demo", () => {
  assert.equal(graficoSeries().length, 4);
  assert.equal(graficoSeries()[0].value, 1850);
});

test("POST /api/ledger analyzes and rejects bad JSON", () => {
  const ok = handle("POST", "/api/ledger", JSON.stringify({ units: [{ name: "X", rent: 500, paid: 250 }] }));
  assert.equal(ok.status, 200);
  assert.equal(JSON.parse(ok.body).arrears, 250);
  assert.equal(handle("POST", "/api/ledger", "{oops").status, 400);
});
