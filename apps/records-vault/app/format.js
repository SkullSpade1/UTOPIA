// Versioned encrypted backup format. The bundle contains only ciphertext and
// the KDF parameters needed to unlock it with the passphrase.

import { bytesToBase64, base64ToBytes } from "./bytes.js";

export const EXPORT_FORMAT = "utopia-records-vault";
export const EXPORT_VERSION = 1;

export function buildExport({ meta, records, exportedAt = new Date().toISOString() }) {
  return {
    format: EXPORT_FORMAT,
    version: EXPORT_VERSION,
    exportedAt,
    meta: {
      salt: bytesToBase64(meta.salt),
      iterations: meta.iterations,
      verifierIv: bytesToBase64(meta.verifierIv),
      verifierCiphertext: bytesToBase64(meta.verifierCiphertext),
      createdAt: meta.createdAt,
    },
    records: records.map((record) => ({
      id: record.id,
      createdAt: record.createdAt,
      metaIv: bytesToBase64(record.metaIv),
      metaCiphertext: bytesToBase64(record.metaCiphertext),
      blobIv: bytesToBase64(record.blobIv),
      blobCiphertext: bytesToBase64(record.blobCiphertext),
    })),
  };
}

export function parseExport(data) {
  if (!data || data.format !== EXPORT_FORMAT) {
    throw new Error("This file is not a records vault backup.");
  }
  if (data.version !== EXPORT_VERSION) {
    throw new Error(`Unsupported backup version: ${data.version}`);
  }
  if (!data.meta || !Array.isArray(data.records)) {
    throw new Error("The backup is missing vault data.");
  }
  return {
    exportedAt: data.exportedAt,
    meta: {
      salt: base64ToBytes(data.meta.salt),
      iterations: data.meta.iterations,
      verifierIv: base64ToBytes(data.meta.verifierIv),
      verifierCiphertext: base64ToBytes(data.meta.verifierCiphertext),
      createdAt: data.meta.createdAt,
    },
    records: data.records.map((record) => ({
      id: record.id,
      createdAt: record.createdAt,
      metaIv: base64ToBytes(record.metaIv),
      metaCiphertext: base64ToBytes(record.metaCiphertext),
      blobIv: base64ToBytes(record.blobIv),
      blobCiphertext: base64ToBytes(record.blobCiphertext),
    })),
  };
}
