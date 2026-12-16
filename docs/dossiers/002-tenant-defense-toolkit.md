# Dossier: Tenant defense toolkit

- **Status:** Discovery
- **Last updated:** 2026-12-15
- **Backlog entry:** [Eviction and tenant-rights guide](../BACKLOG.md#5-eviction-and-tenant-rights-guide)
- **Research note:** [Tenant defense: what software can add to eviction prevention](../research/tenant-defense-landscape.md)

> Label claims: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative. Cite every factual claim.

Mission frame: this candidate serves **shelter the homeless** and, through housing stability, **heal the sick** and **protect those who cannot protect themselves**.

## 1. Problem definition

Eviction is a primary on-ramp to homelessness and harms health, schooling, and finances ([PN3](https://pn3policy.org/guaranteed-right-to-counsel-in-eviction-proceedings/)) [E]. The core injustice is procedural: about 84 percent of landlords have a lawyer in eviction court versus about 4 percent of tenants ([PN3](https://pn3policy.org/guaranteed-right-to-counsel-in-eviction-proceedings/); [Eviction Lab](https://evictionlab.org/disrupting-the-eviction-system/) reports 83 percent for landlords) [E]. Where tenants get counsel, they overwhelmingly stay housed: 81 percent of represented NYC households remained stably housed, 2018–2023 ([NYC Comptroller](https://comptroller.nyc.gov/reports/evictions-up-representation-down/)) [E].

## 2. Affected population

Low-income renters, disproportionately families with children, Black and Latino households, immigrants with limited English, and people with disabilities [Em]. They face limited legal literacy, court deadlines, low connectivity, and distrust of institutions. Accessibility needs: plain language, translation, screen-reader support, low-bandwidth operation, and safe browsing (a landlord could be hostile if they see a tenant's research).

## 3. Root-cause analysis

- Structural: inadequate housing supply and rent burden; eviction law that favors landlords procedurally [E].
- Procedural: short deadlines, unfamiliar court paperwork, default judgments (35.5 percent default rate for unrepresented tenants vs 1.7 percent represented, per [NCCRC](https://civilrighttocounsel.org/resources/organizing_around_right_to_counsel/)) [E].
- Information: tenants often do not know their rights or that free legal aid exists [H].
- Representation: legal aid is underfunded; right to counsel covers only some jurisdictions [E].

Software can reduce the information and procedural barriers and help route people to lawyers. It cannot create lawyers, housing supply, or change the law.

## 4. Existing solutions

- [JustFix](https://www.justfix.org/en/): NYC nonprofit, open-source tenant platform ([tenants2, GPL-3.0](https://github.com/JustFixNYC/tenants2)) with repair requests, harassment documentation, and landlord research [E].
- Court self-help centers and online form tools in many jurisdictions [E, quality varies].
- Legal aid hotlines and provider case management [E].
- Eviction Lab data and research tooling [E].

Gap: outside a handful of cities, tenants facing eviction have almost no guided tooling that combines a deadline calculator, answer preparation, evidence checklist, and warm referral. JustFix is NYC-specific and GPL-licensed, which constrains direct reuse in an Apache-2.0 monorepo [H, needs legal review].

## 5. Proposed intervention

A jurisdiction-versioned tenant defense assistant, built with a legal aid partner:

1. Plain-language triage: what kind of notice, what deadlines, what defenses may apply.
2. Deadline calculator and reminders (local-only).
3. Court-answer document assembly using the local court's forms, with attorney-reviewed content.
4. Evidence checklist and a printable packet.
5. Warm referral to local legal aid, with the option to share the intake summary with consent.

Mechanism: reduce default judgments and get tenants to counsel faster, extending the proven lawyer effect rather than replacing it.

## 6. Evidence and assumptions

- Lawyers improve tenant outcomes [E] (see research note).
- Self-help tools alone improve outcomes [H].
- Automated document assembly produces valid filings under attorney supervision [A].
- Tenants without a lawyer can safely use guided tools [H], and the tool must default to referral, not self-representation, when the case is complex.
- Language access increases equitable reach [A].

## 7. Feasibility assessment

- **Technical [A]:** high. Mostly content management, forms, a deadline engine, and offline caching.
- **Legal [H]:** the hard part. Unauthorized practice of law constraints; content must be reviewed per jurisdiction; disclaimers are necessary but not sufficient.
- **Economic [A]:** low cost, static-first.
- **Operational [H]:** requires a partner to maintain local forms and rules; without one the tool rots.
- **Ethical [E]:** wrong legal guidance can cause someone to lose their home. Conservative defaults, attorney review, and explicit limits are mandatory.

## 8. Risk assessment

| Risk | Likelihood | Impact | Safeguard |
| --- | --- | --- | --- |
| Incorrect legal information causes harm | Medium | Severe | Legal aid partnership, attorney sign-off per jurisdiction, conservative uncertainty wording |
| Privacy breach exposing tenant data or browsing to a landlord | Medium | High | Local-only storage, no accounts, quick-exit UX, no analytics |
| Tool encourages unsafe self-representation | Medium | High | Default to referral; flag complexity; never promise outcomes |
| Jurisdiction rot after launch | High | Medium | Partner-owned content, versioning, scheduled review or retirement |
| Duplication of JustFix or legal aid tools | Medium | Medium | Partner-first; contribute upstream where license permits |

Unacceptable failure: shipping unreviewed legal content, or storing tenant case data server-side.

## 9. Technical architecture

- Static-first PWA, offline after first load, WCAG 2.2 AA, i18n from day one.
- Content-as-data per jurisdiction (YAML/JSON), versioned and reviewed, with visible "last reviewed" dates.
- Document assembly client-side (fillable PDF or HTML print).
- Deadline engine with local notifications only.
- No accounts, no server-side storage; optional consented referral handoff.
- Quick-exit and neutral tab title for safety.

## 10. Implementation roadmap

- **Phase 0:** secure one legal aid partner; interview 5–10 tenants and 3 attorneys; pick one city.
- **Phase 1 (MVP):** triage + deadline calculator + answer assembly for one court's forms + referral directory; acceptance: attorney-reviewed content, 20 test scenarios match partner attorneys' answers, works offline, screen-reader usable.
- **Phase 2:** pilot with the partner; measure completion and referral conversion.
- **Phase 3:** expand jurisdictions or retire.

## 11. Impact framework

- **Baseline:** default rate for unrepresented tenants (35.5 percent nationally per NCCRC) and share of tenants reaching counsel.
- **Outcome metrics:** share of users who file an answer by the deadline, share connected to counsel, share retaining housing (partner-reported), time-to-answer.
- **Validation:** partner-tracked cohort comparison; report attrition and who does not benefit.
- **Distributional:** by language, ZIP code, disability, family status.
- **Success:** higher answer-filing and counsel-connection for users than for pro se tenants in the same court. **Failure:** no difference, or any incident of harm from bad legal content.

## 12. Sustainability plan

Partner-owned content is the only credible maintenance model. UTOPIA supplies code and tooling; the legal aid organization owns legal accuracy. Keep the app small and static-hostable. License compatibility with JustFix (GPL-3.0) must be resolved by counsel before reusing its code [H].

## 13. Recommendation

**Investigate further.** The underlying lever (legal representation) has the strongest evidence of any candidate researched so far, but the evidence is for lawyers, not software, and the tool requires a legal aid partner and attorney-reviewed content before any code is safe. Phase 0 should be partner search and tenant interviews; proceed only with a partner committed to owning content.

## Scoring

| Criterion | Score (1–5) | Rationale |
| --- | --- | --- |
| Human impact | 5 | Housing loss drives homelessness and health harms |
| Reach | 4 | Many tenants, but per-jurisdiction rollout limits reach |
| Severity | 5 | Homelessness, displacement, court records |
| Equity | 5 | 4 percent tenant representation vs 84 percent landlord |
| Feasibility | 3 | Technically easy; legal accuracy and partners are hard |
| Evidence | 4 | Strong for legal representation; weak for software alone |
| Affordability | 5 | Static hosting, no user fees |
| Scalability | 3 | Each jurisdiction needs content and review |
| Sustainability | 3 | Depends on a partner organization |
| Additionality | 3 | JustFix exists but is NYC/GPL; most cities lack tooling |
| Harm potential (5 = lowest risk) | 3 | Bad legal info could cost someone their home |

A score never overrides a serious safety, ethics, or human-rights concern.
