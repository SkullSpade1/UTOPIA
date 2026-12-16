import test from "node:test";
import assert from "node:assert/strict";

import { buildExport, parseExport, EXPORT_FORMAT } from "../app/format.js";

const meta = {
  salt: new Uint8Array([1, 2, 3, 4]),
  iterations: 600000,
  verifierIv: new Uint8Array([5, 6, 7]),
  verifierCiphertext: new Uint8Array([8, 9, 10]),
  createdAt: "2026-12-15T00:00:00.000Z",
};

const records = [
  {
    id: "record-1",
    createdAt: "2026-12-15T00:05:00.000Z",
    metaIv: new Uint8Array([11, 12]),
    metaCiphertext: new Uint8Array([13, 14]),
    blobIv: new Uint8Array([15, 16]),
    blobCiphertext: new Uint8Array([17, 18, 19]),
  },
];

test("export round trips through JSON", () => {
  const bundle = buildExport({ meta, records, exportedAt: "2026-12-15T01:00:00.000Z" });
  const parsed = parseExport(JSON.parse(JSON.stringify(bundle)));
  assert.deepEqual(parsed.meta.salt, meta.salt);
  assert.equal(parsed.meta.iterations, meta.iterations);
  assert.deepEqual(parsed.meta.verifierCiphertext, meta.verifierCiphertext);
  assert.equal(parsed.records.length, 1);
  assert.deepEqual(parsed.records[0].blobCiphertext, records[0].blobCiphertext);
  assert.equal(parsed.exportedAt, "2026-12-15T01:00:00.000Z");
});

test("foreign JSON files are rejected", () => {
  assert.throws(() => parseExport({ hello: "world" }), /not a records vault backup/);
});

test("unsupported versions are rejected", () => {
  const bundle = buildExport({ meta, records });
  bundle.version = 99;
  assert.throws(() => parseExport(bundle), /Unsupported backup version/);
});

test("bundles missing vault data are rejected", () => {
  assert.throws(
    () => parseExport({ format: EXPORT_FORMAT, version: 1, records: [] }),
    /missing vault data/
  );
});
