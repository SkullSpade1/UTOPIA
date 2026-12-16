import test from "node:test";
import assert from "node:assert/strict";

import {
  createVaultMeta,
  decryptBytes,
  deriveKey,
  encryptBytes,
  randomBytes,
  rewrapRecoveryKey,
  unlockVault,
  unlockVaultWithRecoveryKey,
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

test("the recovery key unlocks the vault independently of the passphrase", async () => {
  const { meta, recoveryKey } = await createVaultMeta(PASSPHRASE, TEST_ITERATIONS);
  // Users will paste it messily: lower case, spaces instead of dashes.
  const messy = recoveryKey.toLowerCase().replace(/-/g, " ");
  const key = await unlockVaultWithRecoveryKey(messy, meta);
  const { iv, ciphertext } = await encryptBytes(key, textEncoder.encode("recovered"));
  const plaintext = await decryptBytes(key, iv, ciphertext);
  assert.equal(textDecoder.decode(plaintext), "recovered");
});

test("a wrong recovery key is rejected", async () => {
  const { meta } = await createVaultMeta(PASSPHRASE, TEST_ITERATIONS);
  const other = await createVaultMeta(PASSPHRASE, TEST_ITERATIONS);
  await assert.rejects(() => unlockVaultWithRecoveryKey(other.recoveryKey, meta));
});

test("rotating the recovery key retires the old one and keeps the data key", async () => {
  const { meta, recoveryKey: oldKey } = await createVaultMeta(PASSPHRASE, TEST_ITERATIONS);
  const passphraseKey = await unlockVault(PASSPHRASE, meta);
  const data = textEncoder.encode("same data key after rotation");
  const encrypted = await encryptBytes(passphraseKey, data);

  const rotated = await rewrapRecoveryKey(PASSPHRASE, meta);
  await assert.rejects(() => unlockVaultWithRecoveryKey(oldKey, rotated.meta));
  const rotatedKey = await unlockVaultWithRecoveryKey(rotated.recoveryKey, rotated.meta);
  const plaintext = await decryptBytes(rotatedKey, encrypted.iv, encrypted.ciphertext);
  assert.deepEqual(plaintext, data);
});
