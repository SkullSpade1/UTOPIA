# Offline community resource directories: what exists and where the gap is

**Question:** Given 211, findhelp, and the Open Referral data standard, is an offline-first community resource directory additive?

Labels: **[E]** established, **[Em]** emerging, **[A]** engineering assumption, **[H]** untested hypothesis, **[S]** speculative.

## The need

People in crisis need to find food, shelter, clinics, and legal aid quickly. Directories are the usual bridge between a person and a service they do not know exists.

## Existing infrastructure is extensive [E]

- **211:** United Way reports 211 is available to 99 percent of the U.S. population and all of Canada, fields about 19 million requests for help a year in the U.S. (2025), works in 180+ languages, and runs through nearly 200 call centers making roughly 45,000 referrals a day ([United Way](https://www.unitedway.org/our-impact/community-resiliency/211-connecting-people-to-local-resources), [211.org](https://211.org/)).
- **findhelp (formerly Aunt Bertha):** a nationwide social-care network with hundreds of thousands of vetted program locations, used by hospitals, agencies, and the public ([findhelp](https://company.findhelp.com/), [rebrand note](https://company.findhelp.com/blog/2021/11/21/aunt-bertha-is-now-findhelp/)).
- **Open Referral / HSDS:** an open, free data specification for exchanging human service directory data (services, locations, organizations, accessibility details) so any third-party system can consume it ([HSDS overview](https://docs.openreferral.org/en/latest/hsds/overview.html), [specification repo](https://github.com/openreferral/specification)).

## The documented hard problem: data freshness [E]

Research on community resource referral platforms finds they may have insufficiently frequent directory updates, limited interoperability, and prohibitive costs for small agencies. Frontline staff described printed and online directories with missing or stale information, e.g. clinics listed that had already closed ([More than a Database, PMC 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8075446/)). A health-care guide likewise stresses that a directory is only as good as its curation process ([SIRE Network guide](https://sirenetwork.ucsf.edu/sites/default/files/wysiwyg/Community-Resource-Referral-Platforms-Guide.pdf)) [Em].

This means the software is the easy part; organizational maintenance is the binding constraint [A].

## Where an offline-first tool could fit [H]

- During disasters, outages, or in low-connectivity areas, online directories and phone lines may be unavailable; a cached, installable directory could still work [A/H].
- HSDS is open, so a lightweight HSDS reader with local search, accessible design for old devices, and a simple update path (sideload or bundle refresh) is technically feasible [A].
- Whether people would actually use an offline copy, and whether local organizations would keep it current, is untested [H].

## Equity considerations

- Low-bandwidth and offline users are disproportionately rural, older, low-income, or in disaster-affected areas [Em].
- 211 already serves 99 percent of the population by phone, so the marginal benefit is concentrated in moments when phones and networks fail or when users cannot make a call [H].

## Implication

A new general directory would duplicate strong infrastructure. The defensible niche is narrow tooling around HSDS: offline-first access plus data-quality workflows that make curation cheaper for local organizations. That is a partnership-heavy hypothesis, not a proven software win.
