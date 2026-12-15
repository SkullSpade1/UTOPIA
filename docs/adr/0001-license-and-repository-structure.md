# 0001. License and repository structure

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

UTOPIA is starting from an empty public repository. It needs a license that allows the widest reuse of its work by nonprofits, governments, and other public-benefit groups, and a structure that a future volunteer can understand without the original authors.

## Decision

1. **License: Apache License 2.0.** It is permissive, widely understood, OSI-approved, and includes an explicit patent grant that protects users and contributors.
2. **Monorepo.** Applications live in `apps/`, shared components in `packages/`, and research, dossiers, and decisions in `docs/`. Folders are created when first needed, not in advance.
3. **Docs before code.** No application is started without a dossier that recommends proceeding.

## Alternatives considered

- **AGPL-3.0 (copyleft).** Would require anyone running modified versions as a network service to publish their changes, which protects openness but can deter adoption by agencies and institutions whose participation matters for reach.
- **MIT.** Permissive like Apache-2.0 but without the explicit patent grant.
- **One repository per application.** Easier to isolate, but harder to share components and governance while the project is small. Can be revisited if apps diverge.

## Consequences

- Others may build proprietary products on UTOPIA code. The project accepts this in exchange for broad reuse.
- A single repository keeps governance and shared infrastructure in one place; CI must be scoped per app as code grows.
