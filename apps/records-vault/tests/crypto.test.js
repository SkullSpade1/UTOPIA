import test from "node:test";
import assert from "node:assert/strict";

import {
  createVaultMeta,
  decryptBytes,
  deriveKey,
  encryptBytes,
  randomBytes,
  unlockVault,
} from "../app/crypto.js";

// Low iteration count keeps tests fast; production uses KDF_ITERATIONS.
const TEST_ITERATIONS = 1000;
const PASSPHRASE = "correct horse battery staple";
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

test("vault metadata unlocks with the right passphrase", async () => {
  const { meta } = await createVaultMeta(PASSPHRASE, TEST_ITERATIONS);
  const key = await unlockVault(PASSPHRASE, meta);
  assert.ok(key);
});

test("wrong passphrase is rejected", async () => {
  const { meta } = await createVaultMeta(PASSPHRASE, TEST_ITERATIONS);
  await assert.rejects(() => unlockVault("not the passphrase", meta));
});

test("encrypt/decrypt round trips bytes", async () => {
  const key = await deriveKey(PASSPHRASE, randomBytes(16), TEST_ITERATIONS);
  const data = textEncoder.encode("hello records vault");
  const { iv, ciphertext } = await encryptBytes(key, data);
  const plaintext = await decryptBytes(key, iv, ciphertext);
  assert.equal(textDecoder.decode(plaintext), "hello records vault");
});

test("ciphertext is not plaintext and uses a fresh IV each time", async () => {
  const key = await deriveKey(PASSPHRASE, randomBytes(16), TEST_ITERATIONS);
  const data = textEncoder.encode("same input");
  const first = await encryptBytes(key, data);
  const second = await encryptBytes(key, data);
  assert.notDeepEqual(first.iv, second.iv);
  assert.notDeepEqual(first.ciphertext, second.ciphertext);
});

test("tampered ciphertext fails authentication", async () => {
  const key = await deriveKey(PASSPHRASE, randomBytes(16), TEST_ITERATIONS);
  const { iv, ciphertext } = await encryptBytes(key, textEncoder.encode("integrity matters"));
  const tampered = Uint8Array.from(ciphertext);
  tampered[0] ^= 0xff;
  await assert.rejects(() => decryptBytes(key, iv, tampered));
});
