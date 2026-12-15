# Dossier: Benefits navigator

- **Status:** Discovery
- **Last updated:** 2026-12-15
- **Backlog entry:** [Benefits eligibility navigator](../BACKLOG.md#1-benefits-eligibility-navigator)
- **Research note:** [Benefits screeners: non-take-up, existing tools, and what is left to add](../research/benefits-screener-landscape.md)

> Label claims: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative. Cite every factual claim.

## 1. Problem definition

Millions of people eligible for public assistance and tax credits never receive them. In FY 2022, 88 percent of eligible individuals received SNAP, meaning roughly one in eight did not ([USDA FNS](https://www.fns.usda.gov/research/snap/national-participation-rates/fy20and22)) [E]. For the EITC, 78 percent of eligible taxpayers claimed it in tax year 2021, with lower rates for childless workers (71 percent) and single males (69 percent) ([IRS/Census](https://www.irs.gov/pub/irs-soi/24rpeitcunderclaimsty2021census.pdf)) [E].

The consequences are material: food insecurity, uninsurance, missed housing and utility support, and forgone income that could stabilize households. The benefits are also large relative to the effort: MyFriendBen users in Colorado discovered an average of about $1,500 per month in potential benefits and tax credits ([PolicyEngine](https://policyengine.org/us/research/myfriendben-nc)) [E, self-reported by the operator].

## 2. Affected population

- Low-income households, especially those with children [E].
- Older adults: SNAP participation is lower among elderly eligible individuals ([USDA](https://www.fns.usda.gov/research/snap/national-participation-rates/fy20and22)) [E].
- Childless low-income workers, who claim the EITC least ([IRS](https://www.irs.gov/pub/irs-soi/24rpeitcunderclaimsty2021census.pdf)) [E].
- Rural residents: only 6 percent of evaluated MyFriendBen users in Colorado lived in nonmetropolitan counties ([Urban Institute](https://www.urban.org/research/publication/myfriendben-benefits-screener)) [E].
- People with disabilities, limited English proficiency, low literacy, or no smartphone; mixed-status families worried about immigration consequences [H for magnitudes].

Accessibility needs across all of these: screen-reader support, plain language, translation, low-bandwidth operation, and low-cost devices.

## 3. Root-cause analysis

Documented mechanisms behind non-take-up: information and learning costs, administrative and compliance costs, and psychological costs such as stigma ([World Development systematic review](https://www.sciencedirect.com/science/article/pii/S0305750X2600207X)) [E]. Perceived public stigma measurably reduces application intention ([Lee-Yoon et al., JPSP 2025](https://www.ovid.com/journals/jpspy/fulltext/10.1037/pspa0000466~pluralistic-ignorance-of-stigma-impedes-take-up-of-welfare)) [E].

- Software can reduce learning costs and some procedural burden (what documents, which steps, deadlines) [A].
- Software cannot change eligibility rules, funding, agency staffing, or documentary requirements; those need policy and institutional reform [E].
- A screener that stops at an estimate leaves the hardest part, the application, unsolved [Em, per the Urban evaluation](https://www.urban.org/urban-wire/how-digital-eligibility-screening-tools-can-improve-access-public-benefits).

## 4. Existing solutions

| Tool | Scope | Open? |
| --- | --- | --- |
| [mRelief](https://www.mrelief.com/) | SNAP screener, all participating states and territories, web and SMS | Sample screener code on [GitHub](https://github.com/codefortulsa/mrelief_snap_screener_example) |
| [GetCalFresh](https://www.getcalfresh.org/en/) | California application assistance, now directing to BenefitsCal | Yes, historically Code for America |
| [MyFriendBen](https://www.myfriendben.org/) | Multi-benefit screener, CO, NC, IL | [Yes](https://github.com/MyFriendBen/benefits-calculator), [rules backend](https://github.com/Gary-Community-Ventures/benefits-api) |
| [PolicyEngine](https://www.policyengine.org/us/model) | Rules engine, 55+ programs | [Yes](https://github.com/policyengine) |
| [OpenFisca](https://openfisca.org/en/) | Rules-as-code framework | Yes |
| [USA.gov Benefit Finder](https://www.usa.gov/benefit-finder) | Federal prescreener | Government |

Demonstrated results: the Urban evaluation of MyFriendBen found strong usability, increased awareness, and that 86 percent of three-month follow-up respondents had applied for at least one new program, with 85 percent of those approved for at least one benefit ([Urban](https://www.urban.org/research/publication/myfriendben-benefits-screener)) [E, observational].

Remaining gaps: reach into rural/offline and older populations [Em], follow-through after screening [Em], and privacy of household financial data [H].

## 5. Proposed intervention

Do not build another general screener. The proposed intervention is to extend the existing open-source stack:

1. An **offline-capable, low-bandwidth front end** (installable PWA) for the MyFriendBen/PolicyEngine rules, so screening works on intermittent connections and cheap devices [A].
2. A **plain-language action plan** after screening: the exact documents, deadlines, and step sequence per program, printable, with optional local reminders [A].
3. Calculation as locally as the rules engine allows, with no household financial data leaving the device beyond what the user explicitly submits [A].

Mechanism: reduce learning costs and procedural burden, the documented barriers [E], while preserving privacy and working on weak infrastructure.

## 6. Evidence and assumptions

Evidence:

- Non-take-up is large and concentrated among specific groups [E].
- Screening tools are usable and raise awareness [E].
- Users apply after screening at high self-reported rates [Em, observational].
- Educational/forewarning interventions work better with reminders [E, from adjacent fields].

Assumptions and hypotheses:

- [H] Offline operation matters to the target population; no direct demand evidence yet.
- [H] A document checklist increases completed applications versus screening alone.
- [A] PolicyEngine's rules can run client-side or with a minimal API surface.
- [H] Upstream maintainers would accept an offline/accessibility contribution.

Uncertainties: causal effect on enrollment is unproven; the rural gap could reflect outreach rather than tool design.

## 7. Feasibility assessment

- **Technical [A]:** high. The rules engine and front end are open source; PWA offline caching is standard; multilingual content is the real effort.
- **Economic [A]:** low. Static hosting plus occasional API capacity; no licensing costs.
- **Legal [H]:** must be clear this is not legal, tax, or financial advice, and must handle any submitted data under an explicit policy.
- **Operational [H]:** depends on upstream cooperation and on state rule updates flowing through.
- **Ethical [E]:** wrong eligibility answers can mislead people about consequential decisions; this requires conservative messaging and explicit uncertainty.

## 8. Risk assessment

| Risk | Likelihood | Impact | Safeguard |
| --- | --- | --- | --- |
| Wrong eligibility answer leads to wasted or missed application | Medium | High | Conservative ranges, "verify with agency" wording, per-state tests against official calculators |
| Sensitive financial data exposure | Low if local-only | High | Local processing by default, no logging, explicit consent for any upload |
| False reassurance ("you qualify" when denied) | Medium | Medium | Show the rule basis and what could change the answer |
| Duplication of upstream work | High if we fork | Medium | Contribute upstream first; fork only with a documented reason |
| Abandonment leaving a half-maintained app | Medium | High | Small scope, upstream-first strategy |

Unacceptable failure: storing household data server-side, or presenting estimates as guaranteed eligibility.

## 9. Technical architecture

If Phase 0 confirms the need:

- **Front end:** framework-agnostic PWA (service worker caching, installable, works offline), WCAG 2.2 AA, plain-language content, i18n from the start.
- **Rules:** reuse PolicyEngine US (Python/OpenFisca lineage); evaluate running a compiled subset client-side versus a thin API; document accuracy per program.
- **Data:** no accounts required; local storage only; export to PDF for the action plan; zero third-party analytics by default.
- **Hosting:** static site, minimal backend.

## 10. Implementation roadmap

- **Phase 0 (now):** talk to MyFriendBen and PolicyEngine maintainers; interview 5–10 low-connectivity users and 3 frontline navigators; decide contribute vs. standalone (ADR).
- **Phase 1 (MVP):** offline screening + action plan for one state, 5–8 programs, one non-English language; acceptance: works on a 3G-class connection, completes offline after first load, screen-reader usable, rule outputs match the official state calculator on 20 test households.
- **Phase 2:** pilot with one community organization; measure application completion.
- **Phase 3:** expand states/languages or retire based on results.

## 11. Impact framework

- **Baseline:** MyFriendBen evaluation (86 percent applied for at least one program after three months; rural share 6 percent) [E].
- **Outcome metrics:** share completing an application within 30 days, approved benefits per household, rural/offline share of users, time to first application.
- **Validation:** opt-in follow-up survey with an honest attrition report; compare offline-capable cohort to an online-only cohort [H design].
- **Distributional:** report by rurality, age, language, and disability.
- **Success:** meaningful application-completion improvement for low-connectivity users without privacy incidents. **Failure:** no measurable difference from existing tools, or unacceptable error rates.

## 12. Sustainability plan

Upstream-first is the cheapest sustainable path: MyFriendBen/PolicyEngine already have maintainers. If a fork is necessary, keep it small, static-hosted, documented so volunteers can maintain it, and schedule review or retirement at defined milestones. Funding would be grants or donation only, never data monetization.

## 13. Recommendation

**Adapt an existing solution.** The problem is real and large, but the screening niche is already well served by open-source projects with evidence of usability and awareness gains. UTOPIA's comparative advantage is filling the documented gaps: offline/low-bandwidth access, reach into rural and older populations, and post-screening follow-through. Phase 0 research with maintainers and affected users should confirm or kill this hypothesis before any code is written.

## Scoring

| Criterion | Score (1–5) | Rationale |
| --- | --- | --- |
| Human impact | 4 | Benefits are substantial and foundational, but the incremental tool alone is modest |
| Reach | 5 | Millions of eligible non-claimants |
| Severity | 4 | Food insecurity, uninsurance, financial precarity |
| Equity | 4 | Gaps concentrated in elderly, rural, childless workers, low-literacy users |
| Feasibility | 3 | Rules complexity and state variation; upstream dependence |
| Evidence | 3 | Awareness gains established; enrollment effects unproven |
| Affordability | 5 | Static hosting; free to users |
| Scalability | 4 | Rules scale by state; content localization is the bottleneck |
| Sustainability | 4 | Upstream-first reduces maintenance |
| Additionality | 2 | Crowded space; only narrow gaps remain |
| Harm potential (5 = lowest risk) | 4 | Manageable with local processing and conservative messaging |

A score never overrides a serious safety, ethics, or human-rights concern.
