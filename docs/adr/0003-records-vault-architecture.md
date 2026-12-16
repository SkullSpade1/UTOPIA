# 0003. Records vault: offline-first static PWA with client-side encryption

- **Status:** Proposed
- **Date:** 2026-12-15

## Context

The records vault ([dossier 003](../dossiers/003-records-vault.md)) stores some of the most sensitive documents a person has: IDs, court papers, medical records, benefits letters. The intended users are people in crisis with old phones, intermittent connectivity, and little money. Collecting this data centrally would create a surveillance and breach target, and would betray the people it is meant to protect. The app must be cheap to run and easy for volunteers to maintain.

## Decision

1. **Static PWA, zero runtime dependencies.** Plain ES modules, a service worker for offline use, IndexedDB for storage. No framework, no backend, no accounts, no telemetry.
2. **Client-side encryption only.** Documents are encrypted with AES-256-GCM under a random 256-bit data key. That data key is wrapped by a passphrase-derived key (PBKDF2-HMAC-SHA-256, 600,000 iterations, random 16-byte salt; OWASP guidance) and separately by a recovery-key-derived key. Nothing leaves the device except through the user's own export.
3. **Explicit encrypted backup.** A versioned JSON bundle of ciphertext plus KDF parameters, restorable only with the passphrase or recovery key. Plaintext export exists only as a printed packet the user chooses to make.
4. **Recovery key, no server-side recovery.** At setup the app generates a 160-bit recovery key (Crockford base32), shows it once, and allows it to be rotated from inside the vault. Either the passphrase or the recovery key unlocks the vault. There is no reset without one of the two secrets, and no key escrow.

## Alternatives considered

- **Native or Electron app:** better file-system access, but more distribution cost and a heavier maintenance burden.
- **Server-backed vault:** easier sync and recovery, but creates the central breach target this design avoids.
- **SQLCipher / native encryption libraries:** not available in browsers without WASM bloat; WebCrypto is audited and built in.
- **Cloud drive integration:** convenience, but reintroduces the dependence the project exists to reduce.
- **Argon2id:** stronger against GPU cracking, but requires a WASM dependency; PBKDF2 at high iterations is the pragmatic zero-dependency choice, and the KDF can be upgraded with a versioned backup format.

## Consequences

- Losing both the passphrase and the recovery key means losing the data. The UI makes this unmissable, and exports are the only real backup.
- Browser storage can be evicted; the app requests persistent storage and prompts exports.
- Large files are limited by device memory and IndexedDB quotas.
- Security is bounded by the browser and the device; this is not protection against malware or a compromised phone, and the documentation says so.
- The crypto and storage modules are decoupled so a future native or WASM-backed implementation can reuse the format.
