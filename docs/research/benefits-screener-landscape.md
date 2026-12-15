# Benefits screeners: non-take-up, existing tools, and what is left to add

**Question:** For the benefits eligibility navigator candidate, how large is non-take-up, what tools already exist, and does the evidence support another screener?

Labels: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative.

## Non-take-up is real, measured, and uneven [E]

- **SNAP:** 88 percent of eligible individuals participated in FY 2022, the highest rate in nearly 50 years of estimation. Participation is lower for elderly individuals than for other eligible groups ([USDA FNS, SNAP Participation Rates FY 2020 and 2022](https://www.fns.usda.gov/research/snap/national-participation-rates/fy20and22)).
- **EITC:** 78 percent of eligible taxpayers claimed the credit in tax year 2021 (81 percent of eligible dollars). Rates are much lower for groups with fewer filing supports: 71 percent for taxpayers with no qualifying children versus 86 percent with children, and 69 percent for single males ([IRS/Census, EITC Participation Results TY 2021](https://www.irs.gov/pub/irs-soi/24rpeitcunderclaimsty2021census.pdf)).

Even where participation is high, millions of people leave money on the table every year. The rates above are conditional on eligibility and are point estimates, not exact counts.

## Why eligible people do not take up benefits

A systematic narrative review groups causes into administrative costs, learning/information costs, compliance costs, and psychological costs such as stigma ([World Development systematic review, 2026](https://www.sciencedirect.com/science/article/pii/S0305750X2600207X)) [E for the taxonomy; Em for magnitudes]. Experiments show perceived public stigma reduces SNAP application intention ([Lee-Yoon et al., JPSP 2025](https://www.ovid.com/journals/jpspy/fulltext/10.1037/pspa0000466~pluralistic-ignorance-of-stigma-impedes-take-up-of-welfare)) [E].

Software can plausibly reduce learning and information costs. It cannot change eligibility rules, funding, or administrative burden imposed by agencies.

## The tool landscape is crowded [E]

- [mRelief](https://www.mrelief.com/): nonprofit SNAP screener for all 53 U.S. states and territories that participate in SNAP, online and by text message; it has published sample screener code on [GitHub](https://github.com/codefortulsa/mrelief_snap_screener_example).
- [GetCalFresh](https://www.getcalfresh.org/en/): California digital application assistance (Code for America); the site now prepares users and directs them to the state's BenefitsCal system. [Propel](https://www.propel.app/) runs a large EBT app.
- [MyFriendBen](https://www.myfriendben.org/): free multi-benefit screener, open source ([front end](https://github.com/MyFriendBen/benefits-calculator), [rules backend](https://github.com/Gary-Community-Ventures/benefits-api)), live in Colorado (2023), North Carolina (2025) and the Illinois Benefit Hub; its rules come from [PolicyEngine](https://policyengine.org/us/research/myfriendben-nc).
- [PolicyEngine](https://www.policyengine.org/us/model): open-source rules engine encoding 55+ federal, state, and local programs; built on the rules-as-code lineage of [OpenFisca](https://openfisca.org/en/).
- [USA.gov Benefit Finder](https://www.usa.gov/benefit-finder): the official federal prescreener.
- State agency portals and commercial calculators such as [Snapscreener](https://www.snapscreener.com/screener/california) (which claims 98.64 percent accuracy against SNAP quality-control data; that is a vendor claim [H]).

## What the evidence says about screener impact

The Urban Institute evaluated MyFriendBen in Colorado and North Carolina ([report](https://www.urban.org/research/publication/myfriendben-benefits-screener), [summary](https://www.urban.org/urban-wire/how-digital-eligibility-screening-tools-can-improve-access-public-benefits)) [E]:

- Median completion time 6.6 minutes; 79 percent said it was "very easy"; 95 percent said questions were clear.
- 43 percent of surveyed users had no household income; another 22 percent earned under $25,000.
- Three months later, 86 percent said they had applied for at least one new program; of those, 85 percent were approved for at least one benefit.
- The tool increased awareness: about two-thirds learned about at least one new benefit.
- Limits: only 6 percent of Colorado users were from nonmetropolitan counties, below the state population share, and many users still needed support deciding and following through.

## Conflicting evidence and uncertainties

- Awareness and application gains are documented [E]; whether a screener *causes* higher enrollment versus attracting people already motivated is not established by this observational evaluation [H].
- Privacy-preserving, fully offline calculation on a user's device is feasible in principle with an open rules engine [A], but demand for it is untested [H].
- Rural, elderly, disabled, and non-English-speaking reach is where current tools show documented gaps [Em], not proof of an unmet need.

## Implication

Another general-purpose screener would duplicate competent, open-source work. The defensible additions are narrow: offline/low-bandwidth operation, reach into underserved populations, and post-screening follow-through. These are hypotheses to test, not proven wins.
