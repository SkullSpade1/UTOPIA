# Candidate application backlog

> **Status: preliminary, unvalidated.** This first list comes from the charter's problem areas and general knowledge of existing tools. Nothing here has been researched to dossier standard yet. Rankings are provisional tiers, not scores, and will change once each candidate is researched. Existing solutions named below are examples to evaluate, not a complete survey.

## Mission frame

Candidates are ultimately judged by how well they serve four duties: **heal the sick, feed the hungry, shelter the homeless, and protect those who cannot protect themselves.** Software rarely delivers these directly. Prefer candidates where software is a real lever (removing information, access, or coordination barriers) and where a partner or institution can carry the rest. The guiding constraint is the charter's harm principle: do not harm a human, do not allow one to come to harm, and respect human laws, regulations, and ethics unless they conflict with that rule.

## How candidates move

1. **Idea:** listed here with a one-paragraph rationale.
2. **Research:** a note in `docs/research/` tests the key assumptions.
3. **Dossier:** a full dossier in `docs/dossiers/` with scores and a recommendation.
4. **Decision:** proceed, investigate further, adapt an existing solution, defer, or reject (recorded in an ADR).

## Tier 1: research first

### 1. Benefits eligibility navigator

- **Problem:** Many people eligible for public assistance (food, health coverage, tax credits, utility help) never receive it, partly because eligibility rules are complex and fragmented across programs. [H: size of the software-addressable share of non-take-up needs research]
- **Idea:** A private, offline-capable, plain-language screener that runs on the user's device, explains likely eligibility across programs, and lists exactly what documents and steps each application needs.
- **Why tier 1:** Plausibly high reach and severity, low marginal cost, foundational (more income can affect food, housing, and health). [H]
- **Key questions:** Which jurisdiction first? How do we keep rules accurate as they change? How is it different from existing screeners (e.g. Benefit Kitchen, mRelief, GetCalFresh, Propel), and should we contribute to one or to open rules engines such as PolicyEngine or OpenFisca instead?
- **Main risks:** Wrong eligibility answers; data exposure of sensitive financial information.
- **Progress (2026-12-15):** [research note](research/benefits-screener-landscape.md) · [dossier](dossiers/001-benefits-navigator.md) → recommendation: adapt an existing solution; run Phase 0 with maintainers and users before code.

### 2. Scam and fraud check assistant

- **Problem:** Fraud causes serious losses, with older adults and recent immigrants often described as targeted. [Em: verify with public data, e.g. FTC Consumer Sentinel]
- **Idea:** Paste or forward a suspicious message, link, or call description and get a plain-language risk explanation, the scam pattern it matches, and what to do next, with reporting links.
- **Key questions:** Is a rules-and-pattern approach enough, or is AI needed? Additionality against carrier, browser, and bank tools?
- **Main risks:** False reassurance ("this looks safe") when it isn't; privacy of pasted messages.
- **Progress (2026-12-15):** [research note](research/scam-check-tooling.md) → crowded market; evidence favors education with reminders over one-shot verdicts.

### 3. Offline community resource directory

- **Problem:** People in crisis often cannot find local services (food banks, shelters, clinics, legal aid), and directories go stale. [H]
- **Idea:** A lightweight, offline-first directory built on the open Open Referral (HSDS) data standard, maintained by local organizations and usable on old phones and slow connections.
- **Key questions:** Who keeps listings current? Additionality against 211 services, findhelp, and existing HSDS tools?
- **Main risks:** Outdated listings sending people to closed services.
- **Progress (2026-12-15):** [research note](research/offline-resource-directories.md) → 211 and findhelp cover the space; the niche is HSDS tooling for offline access and data quality.

## Tier 2: worth investigating

### 4. Plain-language document helper

Explains official letters, leases, and notices in plain language and lists deadlines, with clear limits on legal advice. Risk: inaccurate explanations of legally significant documents. Likely AI-dependent; needs a careful evaluation of reliability.

### 5. Eviction and tenant-rights guide

Step-by-step, jurisdiction-specific guidance for tenants facing eviction, with legal-aid referral. Strong severity, but rules vary by place and many legal-aid tools already exist; contributing to them may be better.

- **Progress (2026-12-15):** [research note](research/tenant-defense-landscape.md) · [dossier](dossiers/002-tenant-defense-toolkit.md) → strongest evidence of the candidates so far (representation works), but software alone is unproven: investigate further with a legal aid partner.

### 6. Offline learning library kit

Packaged open educational content for low-connectivity settings. Strong existing solutions exist (e.g. Kiwix, Kolibri), so the likely role is adaptation or contribution, not a new app.

## Tier 3: deferred

### 7. Humanitarian displacement information app

High severity, but requires partnerships with humanitarian organizations and carries serious safety risks for users. Revisit with a partner.

### 8. Social-isolation connection tool

Important need, but mechanisms of benefit are uncertain and risk of becoming an engagement product is high.

## Next step

Done 2026-12-15: evidence notes for candidates 1–3 and 5, dossiers for candidates 1 (benefits navigator, recommendation: adapt an existing solution) and 5 (tenant defense toolkit, recommendation: investigate further with a legal aid partner). Next: Phase 0 for the tenant defense toolkit (partner search and tenant interviews) since it has the strongest underlying evidence, plus Phase 0 for the benefits navigator; keep the other candidates at research status pending partner or evidence developments.
