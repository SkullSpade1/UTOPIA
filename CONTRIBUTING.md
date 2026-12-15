# Contributing to UTOPIA

Thank you for helping. You do not need to write code to contribute: research, design, accessibility review, translation, testing, and lived experience of the problems we work on are all valuable.

By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Propose a problem or application.** Open an issue with the *Application proposal* template. Describe the problem and who it affects before describing a solution.
- **Contribute research.** Add a summary to `docs/research/` that cites its sources. Mark claims as *established*, *emerging*, *assumption*, *hypothesis*, or *speculative*.
- **Improve a dossier.** Dossiers in `docs/dossiers/` follow [the template](docs/dossiers/TEMPLATE.md). Challenge assumptions; disconfirming evidence is especially welcome.
- **Report a barrier or harm.** Use the *Accessibility barrier or harm* issue template. For security issues, follow [SECURITY.md](SECURITY.md) instead.
- **Write code.** Once an application is under development, its folder in `apps/` will have its own setup instructions.

## Pull requests

1. Fork the repository (or create a branch if you have access) and make focused changes.
2. Describe *why* the change helps, not only what it does. Link the issue or dossier it relates to.
3. Significant decisions about architecture, privacy, data handling, access, or safety need an ADR in `docs/adr/` (copy [the template](docs/adr/0000-template.md)).
4. Keep CI passing. Do not skip or disable tests to make it pass.
5. Never commit secrets, credentials, or personal information.

## Evidence rules

- Cite sources for factual claims. Link to the original publication where possible.
- Never invent statistics, citations, or effectiveness claims.
- Say clearly when something is a guess.

## Licensing

Contributions are licensed under the [Apache License 2.0](LICENSE), as described in section 5 of that license.
