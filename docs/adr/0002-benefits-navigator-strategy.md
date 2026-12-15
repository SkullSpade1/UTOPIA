# 0002. Benefits navigator: adapt an existing open-source screener

- **Status:** Proposed
- **Date:** 2026-12-15

## Context

Tier-1 research (see [benefits screener landscape](../research/benefits-screener-landscape.md) and [dossier 001](../dossiers/001-benefits-navigator.md)) found that non-take-up of benefits is large and concentrated among specific groups, but the screening niche is already served by competent open-source tools: mRelief, MyFriendBen (open source, powered by PolicyEngine), PolicyEngine itself, OpenFisca, and official portals. The documented gaps are offline/low-bandwidth access, reach into rural and older populations, and follow-through after screening. The charter prefers contributing to an existing competent solution over duplicating it.

## Decision

Pursue the benefits navigator as a **contribution to the existing open-source stack** (MyFriendBen front end and PolicyEngine rules), focused on offline/low-bandwidth operation, accessibility, and a plain-language action plan.

- Phase 0 (maintainer conversations and research with low-connectivity users) must confirm the gap before any code is written.
- No standalone application and no fork unless Phase 0 documents why upstream cannot accommodate the work; a fork would require a superseding ADR.
- If Phase 0 fails, the dossier recommendation is revisited rather than forced.

## Alternatives considered

- **Build a new standalone screener.** Rejected: the space is crowded and the charter prefers additionality over duplication.
- **Start with the scam check assistant.** Deferred: the market is crowded with free entrants, efficacy evidence is weak, and false reassurance is a serious failure mode.
- **Start with the offline resource directory.** Deferred: 211 and findhelp already cover the space; curation is the binding constraint and requires local partners.
- **No Tier-1 project now.** Rejected: benefits has the highest reach and severity of the three.

## Consequences

- The project starts slower because it depends on upstream cooperation, and UTOPIA's independence is bounded by maintainers' decisions.
- If the hypothesis holds, users get privacy-preserving offline access and better follow-through without another competing silo.
- UTOPIA's own code footprint may be small at first; that is acceptable because the mission is impact, not output.
