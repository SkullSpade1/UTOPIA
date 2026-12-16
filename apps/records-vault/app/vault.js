// High-level vault operations: create, unlock, add, list, read, export, restore.

import * as crypto from "./crypto.js";
import * as format from "./format.js";
import * as storage from "./storage.js";

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

let db = null;
let meta = null;
let key = null;

export async function init() {
  db = await storage.openDatabase();
  meta = (await storage.getMeta(db)) ?? null;
  return Boolean(meta);
}

export function isUnlocked() {
  return Boolean(key);
}

export async function createVault(passphrase) {
  if (meta) {
    throw new Error("A vault already exists on this device.");
  }
  const created = await crypto.createVaultMeta(passphrase);
  await storage.putMeta(db, created.meta);
  meta = created.meta;
  key = created.key;
  // Ask the browser not to evict our storage under pressure.
  if (navigator.storage?.persist) {
    try {
      await navigator.storage.persist();
    } catch {
      // Not fatal: exports remain the real backup.
    }
  }
  return created.recoveryKey;
}

export async function unlock(passphrase) {
  if (!meta) {
    throw new Error("There is no vault on this device yet.");
  }
  key = await crypto.unlockVault(passphrase, meta);
}

export async function unlockWithRecoveryKey(recoveryKey) {
  if (!meta) {
    throw new Error("There is no vault on this device yet.");
  }
  key = await crypto.unlockVaultWithRecoveryKey(recoveryKey, meta);
}

// Issues a fresh recovery key. The old one stops working immediately.
export async function regenerateRecoveryKey(passphrase) {
  if (!meta) {
    throw new Error("There is no vault on this device yet.");
  }
  const regenerated = await crypto.rewrapRecoveryKey(passphrase, meta);
  await storage.putMeta(db, regenerated.meta);
  meta = regenerated.meta;
  return regenerated.recoveryKey;
}

// Changes the passphrase. `current` is { passphrase } or { recoveryKey },
// so someone who unlocked with their recovery key can set a new passphrase.
export async function changePassphrase(current, newPassphrase) {
  if (!meta) {
    throw new Error("There is no vault on this device yet.");
  }
  const updatedMeta = await crypto.rewrapPassphrase(current, newPassphrase, meta);
  await storage.putMeta(db, updatedMeta);
  meta = updatedMeta;
}

export function lock() {
  key = null;
}

export async function listRecords() {
  requireKey();
  const raw = await storage.getAllRecords(db);
  const listed = [];
  for (const record of raw) {
    const metaBytes = await crypto.decryptBytes(key, record.metaIv, record.metaCiphertext);
    const details = JSON.parse(textDecoder.decode(metaBytes));
    listed.push({ id: record.id, createdAt: record.createdAt, ...details });
  }
  return listed.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function addFile(file, { category = "other", notes = "" } = {}) {
  requireKey();
  const id = globalThis.crypto.randomUUID();
  const fileBytes = new Uint8Array(await file.arrayBuffer());
  const details = {
    name: file.name || "document",
    type: file.type || "application/octet-stream",
    size: file.size,
    category,
    notes,
  };
  const encryptedMeta = await crypto.encryptBytes(key, textEncoder.encode(JSON.stringify(details)));
  const encryptedBlob = await crypto.encryptBytes(key, fileBytes);
  await storage.putRecord(db, {
    id,
    createdAt: new Date().toISOString(),
    metaIv: encryptedMeta.iv,
    metaCiphertext: encryptedMeta.ciphertext,
    blobIv: encryptedBlob.iv,
    blobCiphertext: encryptedBlob.ciphertext,
  }).catch((error) => {
    if (error?.name === "QuotaExceededError") {
      throw new Error("Not enough storage on this device. Export a backup and remove old documents.");
    }
    throw error;
  });
  return id;
}

export async function getFile(id) {
  requireKey();
  const record = await storage.getRecord(db, id);
  if (!record) {
    throw new Error("Document not found.");
  }
  const details = JSON.parse(
    textDecoder.decode(await crypto.decryptBytes(key, record.metaIv, record.metaCiphertext))
  );
  const bytes = await crypto.decryptBytes(key, record.blobIv, record.blobCiphertext);
  return { ...details, blob: new Blob([bytes], { type: details.type }) };
}

export async function removeRecord(id) {
  requireKey();
  await storage.deleteRecord(db, id);
}

export async function exportBackup() {
  requireKey();
  return format.buildExport({ meta, records: await storage.getAllRecords(db) });
}

// Restores a backup into this device. Only allowed when no vault exists here,
// so a restore can never silently destroy existing documents.
export async function restoreBackup(bundleData, passphrase) {
  if (meta) {
    throw new Error("This device already has a vault. Restoring would overwrite it, so it is not allowed.");
  }
  const bundle = format.parseExport(bundleData);
  const restoredKey = await crypto.unlockVault(passphrase, bundle.meta);
  await storage.clearAll(db);
  await storage.putMeta(db, bundle.meta);
  for (const record of bundle.records) {
    await storage.putRecord(db, record);
  }
  meta = bundle.meta;
  key = restoredKey;
}

export function hasVault() {
  return Boolean(meta);
}

function requireKey() {
  if (!key) {
    throw new Error("The vault is locked.");
  }
}
