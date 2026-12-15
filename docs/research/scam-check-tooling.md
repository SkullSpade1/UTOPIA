# Scam and fraud check assistant: harm scale, existing tools, and evidence

**Question:** Is a scam and fraud check assistant additive, and what does evidence say about whether such tools reduce losses?

Labels: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative.

## Scale of the harm [E]

- Consumers reported losing **$12.5 billion** to fraud in 2024, a 25 percent increase over 2023, per the FTC's Consumer Sentinel data. Reports stayed flat at 2.6 million, but the share of reporters who lost money rose from 27 to 38 percent. Investment scams led at $5.7 billion, then imposter scams at $2.95 billion ([FTC press release](https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024), [Data Book 2024](https://www.ftc.gov/reports/consumer-sentinel-network-data-book-2024)).
- These are **reported** losses only; actual losses are higher [E].
- People aged 60+ reported more than **$3.4 billion** in losses in 2023 across 101,000+ victims in the FBI's IC3 data ([FBI](https://www.fbi.gov/news/stories/elder-fraud-in-focus), [IC3 Elder Fraud Report 2023](https://www.ic3.gov/AnnualReport/Reports/2023_IC3ElderFraudReport.pdf)).

## Existing tools [E that they exist; efficacy mostly unestablished]

- Free AI checkers: [Bitdefender Scamio](https://www.bitdefender.com/en-us/consumer/scamio), Norton Genie, McAfee Scam Detector, Trend Micro Scam Check.
- [AARP Fraud Watch Network](https://www.aarp.org/money/scams-fraud/) with a staffed helpline, and the [BBB Scam Tracker](https://www.bbb.org/scamtracker).
- Bank and carrier protections, browser safe-browsing warnings, and operating-system filters act automatically.

An informal [KSL test of four consumer apps](https://www.ksl.com/article/news/ksl-investigates/we-tested4popularscamdetection-apps-hereswhatactuallyworked/51589869) found mixed results and at least one major miss; that is a small anecdote, not evidence [H].

## What evidence says about changing behavior

- The FTC's review of scam prevention research concludes people do not believe they are susceptible, and that **in-the-moment warnings often fail** ([FTC review](https://consumer.ftc.gov/system/files/consumer_ftc_gov/pdf/A%20Review%20of%20Scam%20Prevention%20Messaging%20Research.pdf)) [E].
- Forewarning past victims about a specific scam reduced acceptance in a field experiment, but effectiveness decayed over weeks ([Scheibe et al., 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4199235/)) [E].
- Short online educational interventions reduced fraud susceptibility, persisting at least three months **only when reminders were provided** ([Can educational interventions reduce susceptibility to financial fraud?, 2022](https://www.sciencedirect.com/science/article/abs/pii/S0167268122001238)) [E].
- A gamified IVR story campaign in Uganda reduced reported fraud losses from 7.1 to 5.7 percent in six months according to IPA's randomized evaluation, as summarized by [CGAP](https://www.cgap.org/research/publication/solutions-to-protect-consumers-fraud-in-digital-finance) [Em].

This search found no peer-reviewed randomized trial of a consumer scam-checker app's effect on losses [H]. Their efficacy is plausible but not established.

## Design risks

- **False reassurance:** a "looks safe" verdict on a real scam is the most serious failure mode. Any tool must state uncertainty and never green-light a message [A].
- **Privacy:** pasted messages often contain names, balances, and links; sending them to a third-party LLM is a data exposure. On-device processing reduces this [A].
- **Adversarial drift:** rules and patterns age quickly [E].

## Implication

The harm is large and the tool market is crowded with free entrants. The evidence base favors education with spaced reminders over one-shot verdicts. A UTOPIA contribution would have to target an evidenced mechanism (e.g., a privacy-preserving, offline explanation-plus-checklist tool) and avoid claiming detection accuracy it cannot prove.
