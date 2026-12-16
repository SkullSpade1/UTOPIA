import test from "node:test";
import assert from "node:assert/strict";

import {
  decodeBase32,
  encodeBase32,
  formatRecoveryKey,
  generateRecoveryKey,
  isValidRecoveryKey,
  normalizeRecoveryKey,
} from "../app/recovery.js";

test("base32 round trips arbitrary bytes", () => {
  const bytes = new Uint8Array([0, 1, 2, 250, 251, 252, 253, 254, 255]);
  assert.deepEqual(decodeBase32(encodeBase32(bytes)), bytes);
});

test("generated keys are formatted groups and valid", () => {
  const key = generateRecoveryKey();
  assert.match(key, /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){7}$/);
  assert.equal(isValidRecoveryKey(key), true);
});

test("normalization accepts dashes, spaces, lower case, and ambiguous characters", () => {
  const key = generateRecoveryKey();
  const messy = ` ${key.toLowerCase().replace(/-/g, " ")} `;
  assert.equal(normalizeRecoveryKey(messy), key.replace(/-/g, ""));
  assert.equal(isValidRecoveryKey(messy), true);
  assert.equal(normalizeRecoveryKey("O0Il"), "0011");
});

test("garbage is rejected", () => {
  assert.equal(isValidRecoveryKey("not a real key"), false);
  assert.equal(isValidRecoveryKey(""), false);
  assert.equal(isValidRecoveryKey("ABCD-EFGH"), false);
});

test("formatting groups characters in fours", () => {
  assert.equal(formatRecoveryKey("ABCDEFGH"), "ABCD-EFGH");
});
