# Tenant defense: what software can add to eviction prevention

**Question:** Under the mission's "shelter the homeless" duty, what can software contribute to preventing eviction, given what is known about legal representation?

Labels: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative.

## Why this matters

Eviction is a primary on-ramp to homelessness and drives documented harm beyond housing: financial strain, food insecurity, disrupted schooling, and adverse birth outcomes ([PN3 Policy Impact Center](https://pn3policy.org/guaranteed-right-to-counsel-in-eviction-proceedings/)) [E].

## Representation is wildly unequal [E]

Nationally, about 84 percent of landlords have counsel in eviction court, while about 4 percent of tenants do ([PN3](https://pn3policy.org/guaranteed-right-to-counsel-in-eviction-proceedings/), citing national figures) [E]. The [Eviction Lab](https://evictionlab.org/disrupting-the-eviction-system/) reports a similar imbalance (83 percent of landlords represented) [E].

## Legal representation works [E]

- A peer-reviewed study of New York City's Universal Access to Counsel exploiting staggered rollout: tenants gaining a lawyer were less likely to face possessory judgments, received smaller monetary judgments, and were less likely to have an eviction warrant issued or executed ([Cassidy & Currie, Journal of Public Economics 2023](https://www.sciencedirect.com/science/article/pii/S0047272723000269)). Summarized by PN3: possession judgments fell 31.3 percentage points, warrants issued 34.9 points, warrants executed 11.3 points; landlord monetary awards fell about $276 [E].
- NYC Comptroller: 81 percent of households that received legal representation between 2018 and 2023 remained stably housed ([NYC Comptroller](https://comptroller.nyc.gov/reports/evictions-up-representation-down/)) [E].
- National Coalition for a Civil Right to Counsel compiles consistent findings across cities: represented tenants default 1.7 percent of the time versus 35.5 percent unrepresented; 76 percent of full-representation cases preserved or stabilized housing versus 37 percent of advice-only cases ([NCCRC](https://civilrighttocounsel.org/resources/organizing_around_right_to_counsel/)) [E].
- A 2024 NYC study found right-to-counsel during pregnancy associated with small reductions in low birthweight and preterm birth ([summarized by PN3](https://pn3policy.org/guaranteed-right-to-counsel-in-eviction-proceedings/)) [Em].

## What software already does [E]

[JustFix](https://www.justfix.org/en/) is a nonprofit that builds free tenant tools in New York City: repair requests, harassment documentation, and landlord research ([Who Owns What](https://whoownswhat.justfix.org/)). Its tenant platform is open source under GPL-3.0 ([JustFixNYC/tenants2](https://github.com/JustFixNYC/tenants2), over 2,700 stars) [E]. Court self-help forms, legal aid case management, and hotlines exist in most jurisdictions.

## What software can and cannot do

- Cannot: provide legal advice or replace a lawyer; change eviction law; create housing supply.
- Can [A]: reduce the cost of *getting to* help: plain-language triage of a tenant's situation, deadline calculators, court-answer document assembly, evidence checklists, multilingual referral routing, and reminders. These are plausible because the evidence shows the lawyer is what changes outcomes, so software's job is to extend the lawyer's reach and stop defaults before representation exists.
- Uncertain [H]: whether a self-help tool alone improves outcomes versus a warm referral to legal aid, and whether tenants without representation can safely use automated documents.

## Conflicting evidence and limits

- The strong evidence is for **lawyers**, not for **software**. A tool that replaces a lawyer without the same capability could cause harm by encouraging unsafe self-representation [H].
- Right-to-counsel funding is political; software cannot substitute for it, and claiming otherwise would be dishonest [E].

## Implication

The defensible software contribution is to extend legal aid capacity, not to impersonate it: triage, documents, deadlines, and referrals, built with a legal aid partner and jurisdiction-versioned. That is a real gap in most cities, where no JustFix-like tooling exists.
