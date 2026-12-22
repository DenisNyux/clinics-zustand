import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { after, test } from "node:test";

process.env.DB_PATH = ":memory:";
const { app } = await import("./js/app.mjs");
const { db } = await import("./js/database.mjs");
const server = app.listen(0, "127.0.0.1");
await once(server, "listening");
after(() => {
  server.close();
  db.close();
});

async function get(path, status = 200) {
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/${path}`);
  assert.equal(response.status, status, path);
  const body = await response.json();
  if (status === 200) {
    assert.equal(body.code, "SUCCESS");
    assert.deepEqual(body.errors, []);
  } else {
    assert.equal(body.data, null);
    assert.ok(body.errors[0].message);
  }
  return body.data;
}

function fixture(name) {
  return JSON.parse(readFileSync(new URL(`./json/${name}.json`, import.meta.url))).data;
}

const items = fixture("institutions");
for (const path of ["institutions", "types", "districts", "subway_stations"]) {
  test(path, async () => assert.deepEqual(await get(path), fixture(path)));
}

test("institution details and missing id", async () => {
  assert.deepEqual(await get(`institutions/${items[0].id}`), items[0]);
  await get("institutions/999", 404);
});

test("filters preserve all stations and handle Cyrillic case", async () => {
  await Promise.all([
    ["type=46", items.filter(i => i.type.id === 46)],
    ["district=107", items.filter(i => i.district.id === 107)],
    ["subway=479", items.filter(i => i.subway_stations.some(s => s.id === 479))],
    ["type=39&district=107&subway=570&search=фИлИаЛ", [items[0]]],
    ["type=39&district=47", []],
    ["search=%25", []],
  ].map(async ([query, expected]) => {
    assert.deepEqual(await get("institutions?" + query), expected, query);
  }));
});

test("invalid filters", async () => {
  const invalid = ["type=x", "district=0", "subway=-1", "type=1&type=2", "other=1",
    "search=" + "a".repeat(201)];
  await Promise.all(invalid.map(query => get("institutions?" + query, 400)));
});

test("health checks the database", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  assert.deepEqual(await get("health"), { status: "ok" });
  db.exec("BEGIN; ALTER TABLE institutions RENAME TO unavailable");
  try {
    await get("health", 503);
    await get("institutions", 500);
    assert.equal(log.mock.callCount(), 2);
  } finally {
    db.exec("ROLLBACK");
  }
});
