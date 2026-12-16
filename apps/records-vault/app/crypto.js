// Client-side encryption for the records vault.
//
// Envelope design: a random 256-bit data key encrypts documents; that data key
// is wrapped twice, once by a key derived from the passphrase and once by a key
// derived from a human-readable recovery key. Either secret can unlock the
// vault. Nothing here ever touches a network.
// See ../../docs/adr/0003-records-vault-architecture.md.

import { generateRecoveryKey, normalizeRecoveryKey } from "./recovery.js";

export const KDF_ITERATIONS = 600000;
const KDF_HASH = "SHA-256";
const AES_IV_BYTES = 12;
const SALT_BYTES = 16;
const DATA_KEY_BYTES = 32;
const VERIFIER_TEXT = "utopia-records-vault:v1";

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export function randomBytes(length) {
  return crypto.getRandomValues(new Uint8Array(length));
}

export async function deriveKey(passphrase, salt, iterations = KDF_ITERATIONS) {
  const material = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: KDF_HASH },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export async function encryptBytes(key, bytes) {
  const iv = randomBytes(AES_IV_BYTES);
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes);
  return { iv, ciphertext: new Uint8Array(ciphertext) };
}

export async function decryptBytes(key, iv, ciphertext) {
  const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
  return new Uint8Array(plaintext);
}

async function importDataKey(rawBytes) {
  return crypto.subtle.importKey("raw", rawBytes, "AES-GCM", false, ["encrypt", "decrypt"]);
}

async function verifyDataKey(key, meta) {
  const plaintext = await decryptBytes(key, meta.verifierIv, meta.verifierCiphertext);
  if (textDecoder.decode(plaintext) !== VERIFIER_TEXT) {
    throw new Error("Wrong passphrase");
  }
}

// Creates the vault metadata: KDF parameters, the data key wrapped by both
// the passphrase and the recovery key, and a small encrypted verifier used to
// detect a wrong secret on unlock.
export async function createVaultMeta(passphrase, iterations = KDF_ITERATIONS) {
  const dataKeyBytes = randomBytes(DATA_KEY_BYTES);

  const salt = randomBytes(SALT_BYTES);
  const kek = await deriveKey(passphrase, salt, iterations);
  const wrapped = await encryptBytes(kek, dataKeyBytes);

  const recoveryKey = generateRecoveryKey();
  const recoverySalt = randomBytes(SALT_BYTES);
  const recoveryKek = await deriveKey(normalizeRecoveryKey(recoveryKey), recoverySalt, iterations);
  const recoveryWrapped = await encryptBytes(recoveryKek, dataKeyBytes);

  const key = await importDataKey(dataKeyBytes);
  const verifier = await encryptBytes(key, textEncoder.encode(VERIFIER_TEXT));

  return {
    key,
    recoveryKey,
    meta: {
      salt,
      iterations,
      wrappedKeyIv: wrapped.iv,
      wrappedKeyCiphertext: wrapped.ciphertext,
      recoverySalt,
      recoveryIterations: iterations,
      recoveryWrappedKeyIv: recoveryWrapped.iv,
      recoveryWrappedKeyCiphertext: recoveryWrapped.ciphertext,
      verifierIv: verifier.iv,
      verifierCiphertext: verifier.ciphertext,
      createdAt: new Date().toISOString(),
    },
  };
}

export async function unlockVault(passphrase, meta) {
  const kek = await deriveKey(passphrase, meta.salt, meta.iterations);
  const dataKeyBytes = await decryptBytes(kek, meta.wrappedKeyIv, meta.wrappedKeyCiphertext);
  const key = await importDataKey(dataKeyBytes);
  await verifyDataKey(key, meta);
  return key;
}

export async function unlockVaultWithRecoveryKey(recoveryKey, meta) {
  const normalized = normalizeRecoveryKey(recoveryKey);
  const kek = await deriveKey(normalized, meta.recoverySalt, meta.recoveryIterations);
  const dataKeyBytes = await decryptBytes(kek, meta.recoveryWrappedKeyIv, meta.recoveryWrappedKeyCiphertext);
  const key = await importDataKey(dataKeyBytes);
  await verifyDataKey(key, meta);
  return key;
}

// Issues a fresh recovery key (for example after the old one was lost or
// exposed). Requires the passphrase to unwrap the data key again.
export async function rewrapRecoveryKey(passphrase, meta) {
  const kek = await deriveKey(passphrase, meta.salt, meta.iterations);
  const dataKeyBytes = await decryptBytes(kek, meta.wrappedKeyIv, meta.wrappedKeyCiphertext);

  const recoveryKey = generateRecoveryKey();
  const recoverySalt = randomBytes(SALT_BYTES);
  const recoveryKek = await deriveKey(
    normalizeRecoveryKey(recoveryKey),
    recoverySalt,
    meta.recoveryIterations
  );
  const recoveryWrapped = await encryptBytes(recoveryKek, dataKeyBytes);

  return {
    recoveryKey,
    meta: {
      ...meta,
      recoverySalt,
      recoveryWrappedKeyIv: recoveryWrapped.iv,
      recoveryWrappedKeyCiphertext: recoveryWrapped.ciphertext,
    },
  };
}

// Changes the passphrase by rewrapping the data key. `current` is
// { passphrase } or { recoveryKey }; either secret can authorize the change.
export async function rewrapPassphrase(current, newPassphrase, meta) {
  let dataKeyBytes;
  if (current.recoveryKey) {
    const kek = await deriveKey(
      normalizeRecoveryKey(current.recoveryKey),
      meta.recoverySalt,
      meta.recoveryIterations
    );
    dataKeyBytes = await decryptBytes(kek, meta.recoveryWrappedKeyIv, meta.recoveryWrappedKeyCiphertext);
  } else if (current.passphrase) {
    const kek = await deriveKey(current.passphrase, meta.salt, meta.iterations);
    dataKeyBytes = await decryptBytes(kek, meta.wrappedKeyIv, meta.wrappedKeyCiphertext);
  } else {
    throw new Error("Enter your current passphrase or recovery key.");
  }

  const salt = randomBytes(SALT_BYTES);
  const newKek = await deriveKey(newPassphrase, salt, meta.iterations);
  const wrapped = await encryptBytes(newKek, dataKeyBytes);
  return {
    ...meta,
    salt,
    wrappedKeyIv: wrapped.iv,
    wrappedKeyCiphertext: wrapped.ciphertext,
  };
}
