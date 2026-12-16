// Client-side encryption for the records vault.
//
// AES-256-GCM for confidentiality and integrity; the key is derived from the
// user's passphrase with PBKDF2-HMAC-SHA-256. Nothing here ever touches a
// network. See ../../docs/adr/0003-records-vault-architecture.md.

export const KDF_ITERATIONS = 600000;
const KDF_HASH = "SHA-256";
const AES_IV_BYTES = 12;
const SALT_BYTES = 16;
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

// Creates the vault metadata stored on disk: KDF parameters plus a small
// encrypted verifier used to detect a wrong passphrase on unlock.
export async function createVaultMeta(passphrase, iterations = KDF_ITERATIONS) {
  const salt = randomBytes(SALT_BYTES);
  const key = await deriveKey(passphrase, salt, iterations);
  const verifier = await encryptBytes(key, textEncoder.encode(VERIFIER_TEXT));
  return {
    key,
    meta: {
      salt,
      iterations,
      verifierIv: verifier.iv,
      verifierCiphertext: verifier.ciphertext,
      createdAt: new Date().toISOString(),
    },
  };
}

export async function unlockVault(passphrase, meta) {
  const key = await deriveKey(passphrase, meta.salt, meta.iterations);
  const plaintext = await decryptBytes(key, meta.verifierIv, meta.verifierCiphertext);
  if (textDecoder.decode(plaintext) !== VERIFIER_TEXT) {
    throw new Error("Wrong passphrase");
  }
  return key;
}
