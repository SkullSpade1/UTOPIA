# Records Vault

A small, offline-capable web app for keeping the documents a person actually needs: IDs, leases, benefits letters, medical records, court papers. Everything is encrypted on your own device with a passphrase. There is no server, no account, and no tracking.

Part of the [UTOPIA](../../README.md) project. Read the [dossier](../../docs/dossiers/003-records-vault.md) for why it exists and [ADR 0003](../../docs/adr/0003-records-vault-architecture.md) for the security design.

## Running it

Any static file server works, from this folder:

```sh
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765/>. It must be served over `http://localhost` or HTTPS, because browsers only expose encryption APIs in secure contexts. Opening `index.html` directly from disk will not work.

## Testing

```sh
npm test
```

or the equivalent `node --test "tests/*.test.js"`. (Use the glob form: `node --test tests` does not work reliably on Windows.)

## Release status (0.1.0)

Verified: 19 unit tests; and in a real browser, vault creation, multi-file saving, encrypted export with no plaintext leakage, lock/unlock, recovery-key unlock, recovery-key rotation, and passphrase change (authorized by either secret), with no remote network requests.

Still needed before a public release:

- A hosting decision (for example GitHub Pages), which is a maintainer call.
- Translations. The interface is English-only, and safety-critical text should not be machine-translated without native review.
- Usability testing with people from the target population, ideally alongside a legal aid navigator.

## Development notes

The service worker serves cached files first. After changing app files, bump `CACHE_NAME` in `sw.js` so users do not keep the old shell.

## How your data is handled

- Files and their descriptions are encrypted with AES-256-GCM. A random data key does the encrypting; that data key is wrapped by a key derived from your passphrase (PBKDF2-HMAC-SHA-256, 600,000 iterations, random salt) and separately by a key derived from your recovery key, so either secret unlocks the vault.
- Only ciphertext is stored, in the browser's IndexedDB.
- Nothing is uploaded anywhere. The app makes no network requests after loading.
- The encrypted backup file is the only real copy that survives a lost device or cleared browser storage.

## Honest limitations

- **No passphrase reset.** If you forget your passphrase, unlock with your recovery key. If you lose both, the documents are gone. The recovery key is shown once at setup; you can issue a new one from inside the vault.
- Your browser or phone can still be compromised by malware. This protects stored data and backups, not a hacked device.
- Browser storage can be cleared by the browser under pressure. Export backups regularly and keep them somewhere else.
- This is not legal, medical, or financial advice, and it is not an official records system.

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` | App shell and screens |
| `app/crypto.js` | Key derivation and AES-GCM helpers |
| `app/storage.js` | IndexedDB (ciphertext only) |
| `app/format.js` | Versioned encrypted backup format |
| `app/vault.js` | Vault operations |
| `app/app.js` | UI wiring |
| `sw.js` | Offline app shell |
| `tests/` | Unit tests for crypto and backup format |

## Roadmap

Change-passphrase flow, translations, per-document "why you might need this" guidance, encrypted handoff to an advocate, and larger-file support. See the dossier.

## License

Apache-2.0, like the rest of UTOPIA.
