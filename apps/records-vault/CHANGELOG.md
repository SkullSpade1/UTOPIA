# Changelog

Notable changes to the records vault, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-15

### Added

- Create and unlock a vault with a passphrase; documents and their descriptions are encrypted on the device.
- Categories (ID, housing, benefits, medical, legal, other) and notes for each document.
- Multiple files per save, download, and delete.
- Encrypted backup export and restore on a fresh device.
- Printable packet for paper filing.
- Recovery key shown once at setup, usable to unlock, and rotatable from inside the vault.
- Change passphrase, authorized by the current passphrase or the recovery key.
- Offline app shell (service worker) and installable manifest.
- Auto-lock after five minutes of inactivity.

### Security

- AES-256-GCM envelope encryption; data key wrapped by the passphrase and the recovery key (PBKDF2-HMAC-SHA-256, 600,000 iterations).
- No server, no accounts, no telemetry.
