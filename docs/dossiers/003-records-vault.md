# Dossier: Personal records vault

- **Status:** MVP
- **Last updated:** 2026-12-15
- **Backlog entry:** [Personal records vault](../BACKLOG.md#9-personal-records-vault)
- **Decision record:** [ADR 0003](../adr/0003-records-vault-architecture.md)

> Label claims: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative. Cite every factual claim.

Mission frame: **protect those who cannot protect themselves**, and reduce dependence on institutions that can lose, deny, or withhold a person's own records.

## 1. Problem definition

People at the sharp end of system failure are routinely asked to produce documents they do not have: a lease to prove residency, a benefits letter to keep coverage, a court notice to avoid default, an ID copy after a disaster. When a person's only copy lives in a filing cabinet, a phone, or an agency's database, a lost file, a move, a phone theft, a fire, or an agency error becomes a second injury.

The cost is concrete: benefits denials and gaps in coverage, missed court deadlines (eviction default rates are 35.5 percent for unrepresented tenants versus 1.7 percent represented, per [NCCRC](https://civilrighttocounsel.org/resources/organizing_around_right_to_counsel/)) [E], and slower recovery after disasters [H].

## 2. Affected population

Low-income households, disabled people, older adults, immigrants and mixed-status families, domestic-violence survivors, veterans, and disaster survivors. They share: frequent documentation demands, low tolerance for lost papers, and low trust in institutions [H]. Accessibility needs: plain language, translation, screen-reader support, and operation on old phones and intermittent connections.

## 3. Root-cause analysis

- Institutions require documents to deliver help, and agencies themselves lose or misplace files [H, widely reported by legal aid].
- People in crisis move often, change phones, and cannot afford cloud storage or a computer [H].
- Existing storage is either paper (fragile), a phone camera roll (unstructured), or a commercial cloud (privacy, terms, lock-in) [A].
- Software can reduce the cost of *organizing, preserving, and producing* documents. It cannot force an agency to accept them, restore due process, or replace legal aid.

## 4. Existing solutions

Physical folders, phone photo albums, cloud drives (Google Drive, iCloud, Dropbox), password managers, agency portals, legal aid document assistants, and case-specific tools such as [Upsolve](https://upsolve.org/) for bankruptcy filing [E]. Gap: a free, offline-first, end-to-end encrypted, institution-independent vault with plain-language categories and a printable packet, designed for low-literacy and low-connectivity users, and reusable by other UTOPIA apps [H].

## 5. Proposed intervention

A static, installable web app (PWA) that encrypts documents on the device before storing them, organizes them by life category (ID, housing, benefits, medical, legal, other), supports notes, exports an encrypted backup, and prints a paper packet on demand. No accounts, no server, no telemetry.

Mechanism: keep a person's own evidentiary record available and portable, so institutional failure or personal disruption does not erase it.

## 6. Evidence and assumptions

- Local-first software principles (ownership, privacy by default, offline operation) are a coherent design framework ([Ink & Switch](https://www.inkandswitch.com/essay/local-first/)) [E as a design argument].
- Losing documents when you need them causes harm [H for magnitude; plausible mechanism].
- Target users can and will manage a passphrase [H]. This is the biggest adoption risk.
- Paper output matters where courts and agencies still require it [H].
- Users prefer this over a cloud drive [H].

## 7. Feasibility assessment

High technical feasibility: no backend, standard browser APIs (WebCrypto, IndexedDB, service workers), zero runtime dependencies. Low cost. Legal: must not present itself as legal advice; must be clear it is not a certified records system. Ethical: data loss is the main hazard, which the design must confront honestly.

## 8. Risk assessment

| Risk | Likelihood | Impact | Safeguard |
| --- | --- | --- | --- |
| User forgets passphrase and loses everything | Medium | Severe | Recovery key shown once at setup, usable to unlock, rotatable from inside the vault; backup export reminders; explicit acknowledgment at setup |
| Browser clears storage (eviction) | Medium | Severe | Request persistent storage; nudge exports; explain that the device is a working copy, not the backup |
| Device compromise or malware | Low–medium | High | Client-side encryption limits exposure of stored ciphertext; honest threat model in docs; no false claims of full protection |
| False sense of security | Medium | Medium | Plain-language limits in the app and README |
| Sensitive data exposure through a shared device | Medium | High | Lock screen, auto-lock, no plaintext cached in service worker |

Unacceptable failure: uploading documents to a server without explicit consent, or silently losing data.

## 9. Technical architecture

Static PWA, Apache-2.0, zero runtime dependencies. AES-256-GCM via WebCrypto, key derived with PBKDF2-HMAC-SHA-256 (600,000 iterations, per OWASP guidance) from the user passphrase and a random salt. Ciphertext only in IndexedDB. Service worker caches the app shell for offline use. Export bundles are JSON with encrypted metadata and blobs. Detailed rationale in [ADR 0003](../adr/0003-records-vault-architecture.md).

## 10. Implementation roadmap

- **MVP (this change):** create/unlock (passphrase or recovery key), add files with category and notes (multiple at once), list, download, delete, encrypted backup/restore, printable packet, offline shell, recovery-key rotation, passphrase change, unit tests for crypto, recovery keys, and backup format.
- **Validation:** usability tests with 5–10 users from the target population and with a legal aid navigator; measure task success, passphrase recovery comprehension, and whether people can produce a document on demand.
- **Later:** translations (needs native speakers), per-document "why you might need this" guidance, shared encrypted handoff to an advocate, larger-file handling.

## 11. Impact framework

- **Baseline:** share of users who report having lost a needed document in the past year [H].
- **Outcome metrics:** documents preserved per household, successful retrieval when needed, share who exported a backup, task completion without help.
- **Validation:** interviews and a small pre/post usability study; report attrition and who does not benefit.
- **Distributional:** by age, language, disability, connectivity.
- **Success:** users can store and later produce a document, and understand the backup model. **Failure:** users lose data, or cannot complete setup without assistance.

## 12. Sustainability plan

Static hosting (GitHub Pages or similar), zero dependencies, no servers, documented for volunteers. No funding needed beyond hosting. Maintenance burden is low as long as browser APIs stay stable.

## 13. Recommendation

**Proceed.** The MVP is small, the harm is real, and the design avoids the main ethical traps (no server, no tracking, no claims of magical protection). Validation with real users must happen before calling it useful, and the passphrase-loss risk must stay loudly documented.

## Scoring

| Criterion | Score (1–5) | Rationale |
| --- | --- | --- |
| Human impact | 4 | Protects evidence people need for benefits, housing, and court |
| Reach | 4 | Broad among system-churned populations; requires a device |
| Severity | 4 | Document loss can cause denial, default, or displacement |
| Equity | 5 | Targets those most exposed to institutional failure |
| Feasibility | 5 | Static PWA, zero dependencies, no backend |
| Evidence | 2 | Mechanism plausible; outcome evidence not yet gathered |
| Affordability | 5 | Free, offline, no subscriptions |
| Scalability | 5 | No per-user cost |
| Sustainability | 4 | Minimal maintenance; static hosting |
| Additionality | 3 | Cloud drives and legal aid tools exist; the privacy/offline package is the differentiator |
| Harm potential (5 = lowest risk) | 4 | Data loss is the main hazard; mitigations documented |

A score never overrides a serious safety, ethics, or human-rights concern.
