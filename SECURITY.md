# Security Policy

UTOPIA builds software for people who may be vulnerable to fraud, surveillance, or exploitation. We treat security and privacy defects as harms, not just bugs.

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report privately through GitHub: go to the repository's **Security** tab and choose **Report a vulnerability**. Include what you found, how to reproduce it, and the impact you expect.

We aim to acknowledge reports within 7 days. This is a volunteer project, so timelines are best-effort; we will keep you informed and credit you (if you wish) when a fix is released.

## Scope

- Code, configuration, and CI workflows in this repository.
- Any deployed UTOPIA application, once one exists.
- Privacy issues, including unexpected collection, retention, or exposure of personal data.

## Our commitments

- Never commit credentials, personal data, or protected records to this repository.
- Keep dependencies minimal and updated; automated dependency alerts will be enabled once there are dependencies to watch.
- Threat-model each application before release and record the result in its dossier.
