# UTOPIA — Technology for Human Flourishing

UTOPIA is an open-source initiative to design, build, and maintain **free, accessible, practical software that measurably improves people's lives**, with particular attention to people that commercial and institutional solutions overlook.

> The mission is not to build applications. The mission is to improve human lives. Applications are one means of accomplishing that mission.

## Status

**Stage: foundation.** There is no application code yet. This repository currently holds the project's charter, governance, decision records, and the research process used to choose what to build first.

## How the project works

1. **Find a big problem.** Candidate problems are recorded in the [backlog](docs/BACKLOG.md).
2. **Research it.** Each serious candidate gets a [project dossier](docs/dossiers/TEMPLATE.md) covering the problem, root causes, existing solutions, evidence, risks, and how impact will be measured.
3. **Decide transparently.** Major decisions are recorded as [Architecture Decision Records](docs/adr/).
4. **Build the smallest useful intervention,** validate it with real users where ethically feasible, and measure outcomes, not downloads.
5. **Iterate or retire** based on evidence.

See the [charter](CHARTER.md) for the full principles and lifecycle.

## Repository layout

| Path | Purpose |
| --- | --- |
| `CHARTER.md` | Mission, principles, selection criteria, lifecycle |
| `docs/BACKLOG.md` | Ranked candidate applications |
| `docs/dossiers/` | One dossier per candidate under serious consideration |
| `docs/research/` | Research notes and source summaries |
| `docs/adr/` | Architecture and governance decision records |
| `apps/` | Application source code (created when the first app starts) |
| `packages/` | Shared, reusable components (created when needed) |

## Contributing

Contributions of research, design, code, accessibility review, translation, and lived-experience feedback are all welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security issue, follow [SECURITY.md](SECURITY.md); please do not open a public issue for it.

## License

[Apache License 2.0](LICENSE).
