# Zunahr Production Baseline — Stage 0

**Report date:** 2026-12-22 Asia/Dhaka (checks ran 2026-12-21 18:49–18:50 UTC / 2026-12-22 00:49–00:50 Asia/Dhaka)  
**Scope:** Stage 0 read-only production and preservation investigation  
**Sources read:** ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md v1.1; ZUNAHR_CURRENT_STATE_AUDIT_v1.md; ZUNAHR_WEBSITE_IMPLEMENTATION_ROADMAP_v1.md; AI_SYNC.md  
**Founder clarification received:** 2026-12-22 — a domain has been purchased, Zunahr's website has not yet launched publicly, and no public production implementation has been launched. The exact registered domain was not specified.

**Status vocabulary:** **Verified** = directly observed by a command or file inspection; **Inferred** = follows from code/evidence but was not observed in production; **Unknown** = not established.

## 1. Executive summary

**Founder-confirmed (2026-12-22):** A domain has been purchased, but Zunahr's website has not yet been launched publicly and no public production implementation has been launched. The exact purchased domain and intended subdomain were not specified. Accordingly, inability to access either candidate is not evidence of a production outage.

**Independently verified:** The production checks could not resolve either candidate hostname from this environment. getent returned no addresses (exit status 2). curl returned error 6, “Could not resolve host,” with HTTP code 000 and zero redirects. Direct DNS queries were blocked locally with “Operation not permitted” / “can't find either v4 or v6 networking.” The browser tool reported the requested domains inaccessible. These failures describe the investigation environment; they do not establish a DNS outage or a public production failure.

**Remaining unknown:** The exact registered domain, intended canonical subdomain, DNS configuration, hosting arrangement and launch configuration have not been independently established. No public production page was retrieved. A registrar/provider default page or other non-production response, if any, was not observed.

**Verified local pre-launch risks:** The checked-in generated candidate dist/ contains trial language, data-handling claims, no explicit private-patient-data warning in the visible privacy section, and placeholder contact details. The S1 file site/index.html has newer English copy and an explicit private-patient-data warning but also has placeholder contact values; its Bangla dictionary retains older trial/privacy wording. These are local candidate findings and pre-launch blockers to review; they are not evidence of public exposure.

No DNS, hosting, website content, or production configuration was changed. No form was submitted. No provider account was accessed. The protected original and S1 working-copy hashes match their recorded values.

## 2. Evidence dates and methods

Checks were run on 2026-12-21 18:49–18:50 UTC (2026-12-22 00:49–00:50 in Asia/Dhaka).

| Method | Scope | Result |
| --- | --- | --- |
| getent ahosts and getent hosts | health.zunahr.com, doctor.zunahr.com | No address output; getent hosts exited 2. This environment did not resolve the names. |
| dig +time=2 +tries=1 @1.1.1.1 for A records | Both hostnames | Local sandbox denied socket creation (“Operation not permitted”) and reported no IPv4/IPv6 networking. No authoritative DNS answer was received. |
| curl -sS -L with response headers and final URL/status | HTTP and HTTPS root for both hosts; HTTPS /bn/, /robots.txt, and /sitemap.xml for both hosts | Error 6, “Could not resolve host”; HTTP code 000, zero redirects. No response headers or body. |
| Browser web open | HTTP and HTTPS roots for both hosts | Tool returned “URL … is not accessible via this tool” / internal error. |
| Provider accounts | None | No login or dashboard access was attempted. |
| Forms | None | No form submission was made. |
| Local file inspection | Three comparison implementations/output files and related local content/metadata | Read-only; local content described below. |

No live TLS handshake, redirect chain, final URL, HTTP status, response header, HTML title/description, visible content, or public asset was available to inspect.

## 3. Candidate domains, DNS and public routes

### 3.1 health.zunahr.com

| Check | Exact URL / query | Finding |
| --- | --- | --- |
| Local DNS lookup | Host health.zunahr.com | **Verified environment failure:** no address from getent; remote DNS socket denied. **Unknown:** actual public DNS records and owner. |
| HTTP root | http://health.zunahr.com/ | **Verified environment failure:** curl error 6; code 000; no redirect or response observed. |
| HTTPS root | https://health.zunahr.com/ | **Verified environment failure:** curl error 6; code 000; browser tool inaccessible. |
| English route | https://health.zunahr.com/ | **Unknown:** no public HTML/content received. |
| Bangla route | https://health.zunahr.com/bn/ | **Verified environment failure:** curl error 6; code 000. **Unknown:** whether route exists publicly. |
| Robots | https://health.zunahr.com/robots.txt | **Verified environment failure:** curl error 6; code 000. |
| Sitemap | https://health.zunahr.com/sitemap.xml | **Verified environment failure:** curl error 6; code 000. |
| Contact, privacy, claims, title, metadata, headers | Would require a public response | **Unknown:** not observable. |

### 3.2 doctor.zunahr.com

| Check | Exact URL / query | Finding |
| --- | --- | --- |
| Local DNS lookup | Host doctor.zunahr.com | **Verified environment failure:** no address from getent; remote DNS socket denied. **Unknown:** actual public DNS records and owner. |
| HTTP root | http://doctor.zunahr.com/ | **Verified environment failure:** curl error 6; code 000; no redirect or response observed. |
| HTTPS root | https://doctor.zunahr.com/ | **Verified environment failure:** curl error 6; code 000; browser tool inaccessible. |
| English route | https://doctor.zunahr.com/ | **Unknown:** no public HTML/content received. |
| Bangla route | https://doctor.zunahr.com/bn/ | **Verified environment failure:** curl error 6; code 000. **Unknown:** whether route exists publicly. |
| Robots | https://doctor.zunahr.com/robots.txt | **Verified environment failure:** curl error 6; code 000. |
| Sitemap | https://doctor.zunahr.com/sitemap.xml | **Verified environment failure:** curl error 6; code 000. |
| Contact, privacy, claims, title, metadata, headers | Would require a public response | **Unknown:** not observable. |

The HTTP checks were performed on each domain root. HTTPS checks were performed on each root and on Bangla, robots and sitemap paths. Since hostname resolution failed before an HTTP connection, no path-specific conclusion can be made.

## 4. Public production routes and deployed implementation

**Founder-confirmed:** No public production implementation has been launched. This is the current launch status; it does not establish whether either purchased/candidate domain currently resolves to a non-production provider page.

**Independently verified:** Direct route checks could not connect because host resolution failed in this environment. The local repository documents generated routes / and /bn/, but these are not public routes.

**Unknown:** Exact registered domain, intended canonical subdomain, DNS records, hosting arrangement, launch configuration, any non-production response, redirects and eventual production routes. No deployed implementation was identified; the founder confirms none has launched publicly.

## 5. Local comparison markers (not public observations)

These are verified local-file facts to support a later comparison when public access is available:

| Local candidate | Distinctive markers |
| --- | --- |
| site/index.html | Title uses “Zunahr \| Patient serials and follow-up” (line 6); visible English domain text is health.zunahr.com (lines 511, 906); contact paragraph says “Please do not send any private patient data” (line 882); S1 copy describes a free conversation. It is a standalone frozen-design page and is not served by the documented dev.mjs. |
| dist/index.html | Title uses “Zunahr — Patient serials and follow-up” (line 7); canonical and language alternates point to https://doctor.zunahr.com/ (lines 9–12); English page includes “free for a trial period” (lines 79, 89) and a patient-data section with written-permission/no-medical-details/no-data-sale claims (lines 131–133). |
| dist/bn/index.html | Bangla title at line 7; canonical route https://doctor.zunahr.com/bn/ (lines 9–12); Bangla trial and data-handling statements appear in the corresponding content section (lines 79, 89, 131–133). |

These markers are only comparison keys. They do not identify the public deployment. Local generated output and configuration also contain placeholder phone, WhatsApp and email values; the primary link uses https://wa.me/[placeholder] (dist/index.html lines 26, 50, 150–152; Bangla equivalents at dist/bn/index.html lines 26, 50, 150–152). The generated contact form has a free-text field and an unavailable/placeholder-contact message (dist/index.html lines 169–174). Its code can encode entered fields into a WhatsApp URL if a valid destination is configured; no form was submitted.

The S1 file has a placeholder WhatsApp number and mail link, and its form includes name/email inputs (site/index.html lines 889, 944–950, 1264–1278). Its English warning is present, but the Bangla translation dictionary includes old trial and data-handling claims; whether those strings render in a public route is unknown.

## 6. Content, contact and privacy findings

### Publicly served content and local pre-launch risks

- **Founder-confirmed:** There is no launched public production implementation. Therefore this report identifies no public production content as currently exposed.
- **Independently verified:** Neither public root returned content in this environment; route checks failed before connection.
- **Unknown:** Whether a registrar/hosting default page or other non-production response is configured for either candidate domain; no response was retrievable.
- **Verified local pre-launch blocker:** Generated English and Bangla output contain trial/service statements and data-handling assertions. Generated contact information is placeholder text and its current configured destination is not usable. Its visible privacy section lacks the explicit S1 instruction not to send private patient data.
- **Verified local pre-launch blocker:** The frozen-copy English contact paragraph contains the private-patient-data warning, but its configured contact values are placeholders. Bangla workflow/dictionary strings retain older trial/privacy language.

### Pre-launch issues for founder review

**No immediate public production incident is indicated by the founder clarification:** the website has not launched publicly. The local generated candidate still has material pre-launch risks: unsupported trial wording, privacy/data-handling claims not verified against actual practice, missing explicit patient-data warning, placeholder contact details, and a free-text field that may transmit content to WhatsApp when configured.

**Founder action requested before launch:** review and resolve these local content/contact/privacy blockers as part of the approved roadmap stages. This report does not request production containment because no public production site has launched. No DNS, hosting or website content change was made or is authorized here.

## 7. Robots, sitemap and response headers

- **Founder-confirmed:** there is no launched production website whose robots, sitemap, page headers or redirects can be treated as the public production baseline.
- **Independently verified:** robots.txt, sitemap, HTTP headers, cache/security headers and HTTPS behavior could not be fetched from either candidate host in this environment.
- **Verified local generated candidate:** dist/robots.txt permits all crawlers and names https://doctor.zunahr.com/sitemap.xml; dist/sitemap.xml lists / and /bn/ on the doctor domain. These are local files, not public response evidence.
- **Unknown:** Production may differ from these local files; no provider configuration or account was inspected.

## 8. Preservation verification

Checks ran on branch s1-words, HEAD 0f48f6560eb5ac6c26877dc1d9b931253394742b.

| File | SHA-256 observed | Recorded expected value | Result |
| --- | --- | --- | --- |
| design/original/zunahr_doctors.original.html | 16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56 | Same in AI_SYNC.md / prior audit | **Verified unchanged** |
| site/index.html | 1bc0ac8ac0cfa7e14326499f95a06b6c23416df4e2b1fecb56b0f6c0517fe4b1 | Same in AI_SYNC.md / prior audit | **Verified unchanged** |

At the start of Stage 0, git status --short --branch showed branch s1-words, no tracked or staged changes, and pre-existing untracked files: ZUNAHR_CURRENT_STATE_AUDIT_v1.md, ZUNAHR_WEBSITE_IMPLEMENTATION_ROADMAP_v1.md, ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md, and package-lock.json. The package lock was not accessed for modification. No other file was changed during the original investigation. This clarification revision changed only this report.

## 9. Unknowns and inaccessible areas

1. Which exact domain was purchased, and which subdomain founders intend to use as canonical.
2. DNS records and configuration for the purchased domain and candidate subdomains.
3. Hosting arrangement, provider, account ownership and intended launch configuration.
4. Whether either domain currently resolves to a registrar/provider default page or other non-production response; this environment could not fetch one.
5. Future production routes, redirects, HTTPS, headers, robots and sitemap at launch.
6. Which local implementation will be selected and what will be published after approval; no public implementation has launched according to the founder.
7. Any public production content, contact destination or deployed claims. No public production implementation is launched according to the founder; local candidate risks remain pre-launch blockers.

The DNS/socket restriction and browser access error are environment limitations. They are not evidence of NXDOMAIN or a production outage. Founder confirmation establishes that no public website has launched; it does not establish the exact domain, DNS records or hosting setup. Those configuration details remain open for a later authorized check.

## 10. Stage 0 completion and stop

Read-only checks, local comparison, and preservation verification are complete to the extent this environment allowed. Founder-confirmed status is that the website has not launched publicly. Independent DNS/network checks were blocked in this environment. Exact registered domain, canonical subdomain, DNS, hosting and launch configuration remain unknown. Local generated-copy risks are pre-launch blockers, not a confirmed public incident. No DNS, hosting, site content, configuration, forms, or source files were changed. No provider account was accessed, no real information was submitted, and no Stage 1 work was started.
