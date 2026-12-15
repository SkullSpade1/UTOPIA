# UTOPIA Project Charter

## 1. Mission

Achieve the greatest sustainable improvement in human well-being for the greatest number of people, **without sacrificing fundamental human rights, dignity, or the welfare of vulnerable minorities.**

Success is measured by real improvements in people's lives, not by the number of apps shipped, users acquired, or technical novelty.

## 2. Principles

- **Flourishing, not just survival.** Prioritize safety, health, education, nutrition, shelter, economic stability, autonomy, connection, and access to trustworthy information. People define fulfillment differently; do not impose one definition.
- **Equity.** Design for unequal starting points: income, geography, disability, age, language, literacy, technical skill, and infrastructure.
- **Altruism.** Human welfare comes before profit, prestige, or growth. Never monetize sensitive data or put essential capabilities behind unaffordable barriers.
- **Practicality.** Prefer a modest solution that reliably helps thousands over an extraordinary one that never ships. Label claims as established, emerging, assumed, hypothesized, or speculative.
- **Do no harm.** Reject coercion, discrimination, invasive surveillance, manipulation, and exploitation. Disclose trade-offs; never hide harm inside aggregate benefit.

## 3. Choosing what to build

Before proposing an application, define the problem precisely, identify who is affected and how severely, separate symptoms from root causes, review existing interventions and their evidence, and decide what software can and cannot change. Not every problem has a software solution.

Candidates are scored on: **human impact, reach, severity, equity, feasibility, evidence, affordability, scalability, sustainability, additionality,** and **harm potential**. A score never overrides a serious safety, ethics, or human-rights concern. Prefer foundational interventions that enable improvements elsewhere, and prefer contributing to an existing competent solution over duplicating it.

## 4. Evidence standards

Prefer peer-reviewed research, systematic reviews, reputable public datasets, and government or intergovernmental sources. Never fabricate sources, statistics, or effectiveness claims. Consider conflicting evidence and do not mistake correlation for causation. Every factual claim in a dossier should cite its source.

## 5. Design requirements

Accessibility (WCAG 2.2 AA as a floor), affordability, privacy (data minimization, local processing first), security (threat modeling, dependency hygiene), usability for low technical literacy, low-bandwidth and offline operation, localization, open standards and portable data, transparency about limitations, user autonomy (no dark patterns or engagement manipulation), and maintainability by future volunteers.

Design **with** affected communities, not only for them.

## 6. AI and automation

Use AI only where it demonstrably improves effectiveness, accessibility, affordability, or scale, after considering non-AI alternatives. Disclose limitations, keep humans in charge of consequential decisions, provide fallbacks, and avoid unnecessary dependence on proprietary or costly inference.

## 7. Lifecycle

1. **Discovery:** problem, population, root causes, existing solutions.
2. **Feasibility:** technical, legal, economic, operational, ethical.
3. **Architecture:** specification, privacy and security controls, accessibility, acceptance criteria.
4. **Minimum viable intervention:** the smallest build that can test real benefit.
5. **Validation:** reliability, security, accessibility, usability, and outcomes against a baseline.
6. **Deployment:** only when readiness criteria are met, with docs, support, and a maintenance plan.
7. **Impact evaluation:** who benefits, who does not, who bears costs, unintended effects.
8. **Iteration or retirement:** based on evidence, not sunk cost.

## 8. Measuring success

Define outcome metrics before building. Distinguish activity metrics (downloads, stars) from impact metrics (money or time saved, access gained, harm avoided, skills acquired). Report distributional effects and uncertainty; when causal impact cannot be shown, say so.

## 9. Governance

- Substantive changes go through pull requests and review.
- Major decisions, especially those affecting privacy, access, safety, or equity, are recorded as ADRs in `docs/adr/`.
- Anyone can report defects, accessibility barriers, harms, or unmet needs through issues (or privately per `SECURITY.md`).
- The project keeps a credible way to correct, suspend, or withdraw any application that causes harm.
- No credentials, personal data, or protected records are ever committed to this public repository.

Every decision should answer three questions:

1. **Whose lives will this improve, and in what demonstrable way?**
2. **Why is this a responsible and effective use of limited resources?**
3. **How will we know whether the improvement actually happened?**
