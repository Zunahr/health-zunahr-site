# Zunahr Website Implementation Roadmap

**Version:** 1.0  
**Planning basis:** ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md v1.1 and ZUNAHR_CURRENT_STATE_AUDIT_v1.md  
**Status:** Original plan retained; implementation executed on 2026-12-22 under the subsequent founder mandate. Remaining gates are listed in the implementation record at the end.
**Scope:** Implementation planning only. This document does not authorize edits, deployment, or changes to business policy.

## 1. Executive gap analysis

Goal 1 is the strategic authority. Goal 2 is a static repository baseline, not verification of the deployed site. Findings below are labelled **Verified**, **Unknown**, or **Recommendation** where useful.

| Significant gap | Classification | Evidence and business consequence |
| --- | --- | --- |
| Actual production site, deployment target, host and canonical domain are unknown; repository contains health.zunahr.com and doctor.zunahr.com references. | Critical launch blocker; unknown requiring verification | The wrong build or domain could be public, break referrals, split indexing, or expose stale claims. Local dist and local branch refs do not prove production state. |
| Two independently maintained implementations have different copy, interaction, styling and language behavior. S1 site/index.html is not built/served by dev.mjs; generated dist still has older copy. | Critical launch blocker; existing technical debt | A fix in one version does not fix the other. Reviewers may see one implementation while visitors see another. Production must have one authoritative source. |
| There is no evidence in the repository that the initial offer, customer problem or delivery scope is validated. | Critical launch blocker | The site risks promising work Zunahr cannot or does not offer. A learning conversation can be described only if founders confirm it is real. |
| Contact values are placeholders; the generated form's current phone validation cannot reach a usable WhatsApp destination. Monitoring ownership and response expectations are unknown. | Critical launch blocker | A referral can fail at the primary conversion point. A published route must be real, tested and monitored. |
| Company/founder role information is incomplete and not verified for publication. | Required for launch | Referral visitors need to know who is responsible. Unverified identity or credentials undermine trust and risk inaccurate publication. Unknown details should be omitted. |
| Actual enquiry collection, transmission, access, retention and deletion practices are unknown. Both copies have claims that need validation; generated form accepts free text and lacks the private-patient warning. | Critical launch blocker | Introductory enquiries must not invite private patient information, and public privacy wording must match practice. A WhatsApp URL can transmit entered fields to a third party. |
| Essential Bangla is present but all 202 rows in REVIEW.md are marked for native review; frozen copy has stale Bangla workflow claims and translation key mismatches. | Critical launch blocker | Approved bilingual essential content is a Level 1 requirement and Bangla remains in S1. Presence or key parity is not approval or translation quality. |
| Referral journey and important UI interactions have not been browser-tested; local server bind failed. | Required for launch | Static code cannot establish that navigation, contact, modal, language, keyboard or mobile use works for a visitor. |
| No real responsive, accessibility, performance or assistive-technology verification was performed. | Required for launch | Launch quality must be based on rendered behavior. Code indicators are not test evidence. |
| Generated copy includes trial and data-handling language absent from current English S1 copy; old claims may return during build or migration. | Required for launch; existing technical debt | Unsupported terms can misstate the offer or privacy practice. Claims need approval and regression checks in the canonical implementation. |
| SEO metadata and domain references are inconsistent; generated pages lack og:image; JSON-LD partial is unused; current host/index status is unknown. | Required for launch (domain, canonical/index controls); important but deferrable (optional metadata refinements) | Referrals need a correct URL. Search engines need consistent language, canonical and index signals. Optional social/schema work should not delay a credible referral launch unless production verification finds a material issue. |
| No analytics integration or defined event/attribution process exists. | Important but deferrable for launch; long-term capability | Goal 1 defines measures, not targets or a tool. Initial referral outcomes can be recorded with a privacy-conscious human process; analytics should wait for purpose and data-handling decisions. |
| Resource centre, research, comparison pages, practical templates and completed-work case studies are absent. | Long-term capability | They support organic discovery after real questions and evidence exist; their absence is not a launch blocker. |
| Additional sectors are not supported by validated evidence in the repository. | Long-term capability; unknown requiring validation | Expansion before capability and demand evidence would dilute the initial doctor-focused position. |
| Build can leave old hashed CSS in dist; no package manifest, test script, CI, or verified hosting configuration is present. | Existing technical debt; unknown requiring verification | This affects repeatable releases and confidence, but do not add complexity or dependencies until hosting and architecture are confirmed. |

### Business outcome at the current position

The repository has a bilingual static-site codebase and a separate frozen-design S1 artifact, but it does not establish a production-ready referral journey. The highest-value order is to establish what is live, decide the single source of truth, validate the offer and operational facts, approve equivalent English/Bangla launch content, consolidate implementation, verify behavior, and only then deploy. Resource and organic capabilities come after the initial market offer and evidence are established.

### Parallel commercial validation workstream

**Business objective:** acquire one paying doctor customer for ৳20,000 by 20 January 2027. This is a current business objective, not a guaranteed result, a website conversion benchmark, or evidence that a particular offer is validated.

This workstream should proceed alongside website planning and development; it should not wait for the site to be finished. Doctor outreach and introductions, customer discovery conversations, problem and offer validation, proposal progress, and payment progress can proceed while the technical stages run. The workstream supplies evidence to Stage 2 and approved facts for Stage 4; it does not authorize public website claims before those facts are reviewed.

Record outreach/introductions, discovery learnings, validated versus unresolved problem/offer statements, proposal status and payment status in an appropriate business record. Do not invent conversion rates or infer that a website visit/message is a qualified opportunity or paying customer. No specific founder is assigned here; founders must decide who participates and owns any record.

## 2. Resolve the two-implementation problem

### 2.1 Evidence-based comparison

| Dimension | A. Frozen-design site/index.html | B. Generated src + content + dist | C. Integrate S1 into generated architecture |
| --- | --- | --- | --- |
| Target alignment | English S1 copy is closer to the latest handoff and includes the private-patient warning, but translation entries are stale and Bangla is incomplete. | Separate locale routes exist, but copy retains exploratory/trial/privacy claims and placeholders. | Can carry approved S1 content into both generated language routes while retaining modular build structure; requires careful migration and review. |
| Design preservation | Closest direct continuation of frozen visual work; original is separately protected. | Existing CSS and page layout differ from frozen copy. Adopting as-is changes the design experience. | Can preserve frozen design as visual acceptance reference while translating structure/tokens/components into one build. Fidelity is not automatic. |
| English accuracy | Current working copy is updated, though final screenshot verification is unverified. | Stale content and metadata. | Migrate only approved copy; retain claim review and evidence records. |
| Bangla readiness | Client-side dictionary and workflow contain stale wording/key mismatches; not approved. | Locale file and separate route exist, but native review is pending and old claims remain. | Retain distinct, crawlable locale output; require native review and meaning parity. |
| Functionality | Menu, tabs, calculator, custom modal and language switching exist; modal/accessibility and translation behavior are unverified. | Modular calculator and native dialog exist; contact destination is a placeholder. | One tested implementation; preserve only validated, useful interactions. |
| Maintainability | One large HTML file with inline CSS/JS and dictionaries; simple artifact but harder to govern and extend. | Separated source, content, partials and CSS; better structure, but inactive partials and stale generated output exist. | More migration effort, then one maintainable source and bilingual outputs. |
| Build/deployment | No build integration; needs a release strategy for language URLs and repeatable output. | Static build and server exist, but preview does not prove production; no manifest/hosting project is established. | Reuses static generation after output and host are verified. |
| SEO/discoverability | Query/localStorage language behavior; weaker separate-language URL/canonical foundation and external runtime assets. | / and /bn/, canonical/hreflang, robots and sitemap exist; host is inconsistent and metadata has gaps. | Retain separate locale routes and generated metadata with verified host/content. |
| Privacy/security | Form can encode email/contact data to WhatsApp; external Tailwind/Google Fonts; localStorage stores language; no backend. | Form can transmit free text to WhatsApp when configured; privacy claims stale and no patient-data warning. | Can use reviewed minimal fields and tested contact; actual practice and third-party transfer still require review. |
| Old-claim risk | Old strings remain in Bangla dictionaries/workflow and reference; hidden states can persist. | Old claims remain in JSON and output. | Migration still risks regression, but one content source and claim checks can reduce future reintroduction. |
| Amount/risk of work | Least design migration; substantial routing, accessibility, content governance and reproducible-release work. Risk of retaining monolith and external dependencies. | Less structural migration; more content/design alignment; risks losing approved visual work. | Most upfront work and design-fidelity risk; strongest path to preserving visual/content intent with maintainable bilingual output. |
| Existing work | High risk only if artifact is overwritten; version history and preservation reduce it. | Could implicitly discard S1 design/copy. | Preserve original and current frozen copy as historical/reference artifacts; migrate only reviewed parts. |

### 2.2 Options and recommendation

1. **Adopt frozen copy as canonical.** Best preserves the current visual artifact and English S1 copy. Requires a decision on separate English/Bangla URLs, release workflow, inline content governance, accessibility work for its custom modal, and external runtime assets. Bangla is not launch-ready. Viable if exact visual fidelity overrides maintainability trade-offs.
2. **Adopt generated implementation and bring it into alignment.** Retains separate locale URLs and modular static generation. Current visuals differ and content is stale. Risks treating the older page as intended design and losing S1 work unless the design is deliberately carried forward.
3. **Integrate S1 design and approved content into generated architecture.** Uses src, content and build as the only maintained implementation, while the frozen S1 page and protected original remain references. Retains separate English/Bangla output and one content pipeline. Highest initial migration and verification cost; design fidelity must be an acceptance criterion.
4. **Another approach.** A new framework/replacement adds migration and deployment work without evidence that the existing generator is insufficient. No evidence currently justifies it.

**Recommendation, not an approved decision: option 3.** It best addresses the single-source requirement and bilingual direction while preserving frozen design work as an immutable reference. Treat generated source as the likely canonical architecture only after production is established, founders confirm design requirements, and a reviewable migration proves acceptable. If design fidelity cannot be achieved safely, return to founders with evidence and reconsider option 1; do not silently switch.

For any path, preserve design/original/zunahr_doctors.original.html and the current S1 history. Keep site/index.html and the existing generated implementation in version history and as comparison artifacts until canonical acceptance and production verification. At completion, only one implementation is maintained and deployed; the preserved reference is not a second live source.

## 3. Decision register

No default below is approval. **Blocks implementation** means the dependent task cannot safely proceed.

| ID / question | Evidence | Options and consequences | Recommended default, if justified | Approver role | Blocks? |
| --- | --- | --- | --- | --- | --- |
| D1. What is currently deployed, where, and what does a visitor receive? | Unknown. Static audit; remote not contacted; local dist preview failed. | Verify domain/DNS, hosting, production HTML/assets, redirects, headers and forms. Guessing risks changing wrong site or leaving stale claims live. | Read-only production inventory; record state before any release. | Founder with domain/hosting access; provider | Yes, before deployment; no, for discovery |
| D2. Which canonical domain: health.zunahr.com, doctor.zunahr.com or another? | Handoff/frozen text records health; generated config/canonical/sitemap use doctor; live behavior unknown. | Select verified controlled domain and redirect policy; unsupported choice risks broken links/duplicate indexing. | Decide after D1 confirms control and desired URL; one canonical host. | Founders and domain owner | Yes, before final metadata/deployment |
| D3. Which implementation/design is canonical? | S1 has newer English but translation issues; generated version has modular routes but old content/design. | Options 1–3 above. Option 3 balances maintainability, locale URLs and preservation. | Option 3, subject to visual review and founder approval. | Founders; developer advises | Yes |
| D4. What exact doctor-facing offer and scope can be stated? | No validation records; generated copy says trial/conversation; S1 says conversation/proposal. | Define from discovery/capability, or invite learning conversation only if founders confirm that offer is real. | No service default; founders approve scope, exclusions, next step and pricing communication. | Founders, informed by customers | Yes, before public offer copy |
| D5. Which company/founder facts may be published? | Roles incomplete; verification/permission unknown. | Verify roles, experience, credentials, location/registration if relevant; omit unsupported facts. | Publish only confirmed and authorized facts. | Each founder for personal facts; founders for company facts | Yes, for each claim |
| D6. What contact route is active and who monitors it? | Current contact values are placeholders; generated number check blocks submission. | WhatsApp, phone, email or short form. Each needs owner and response process. | One route founders can test and reliably monitor; avoid form unless its handling is approved. | Founders nominate monitor | Yes |
| D7. What happens to enquiry data? | No backend found; form may send fields to WhatsApp; actual access/retention/deletion unknown. | Minimize fields/use direct channel, or form with clear disclosure, recipient and retention practice. | Document actual practice first; no patient data; no unsupported security/retention promises. | Founder/operations owner; qualified privacy reviewer as needed | Yes, before form/privacy release |
| D8. Who approves English essentials? | S1 English exists; final visual proof unverified; generated copy differs; no approval record. | Approve revised S1 or founder-reviewed accurate copy. | Evidence-based English-first review with named content owner and claim record. | Founder claim approver/content owner | Yes |
| D9. Who performs native Bangla review and approves parity? | 202 review rows pending; no review evidence. | Qualified native review; launch scope can be essential content only. | Review meaning, naturalness, claims, limitations, privacy, labels and CTAs; founder approves. | Proposed native reviewer and founder owner | Yes for bilingual launch |
| D10. What are hosting/release constraints and responsibilities? | Static Node build/server exists; no package manifest, CI, deployment config or hosting proof. | Keep no-dependency static pipeline if provider supports; add tools only for demonstrated need. | Confirm host, build/output contract, access, HTTPS, redirects, headers, backup and rollback. | Developer, founder/provider owner | Yes before release |
| D11. Which interactions are launch-essential? | Both include calculators/tabs/modals; no usability evidence establishes necessity. | Retain, simplify, replace or remove. Unneeded complexity increases privacy/accessibility burden. | Retain only interactions supporting validated referral journey; validate calculator assumptions first. | Founders and developer | Yes before behavior freeze |
| D12. What measurement is appropriate at launch? | No analytics; target sets measures but no rates/tools. | Human-recorded referral/conversation/proposal/customer outcomes; optional analytics after privacy review. | Start with minimal business tracking and assisted-conversion question; no third-party analytics without purpose and review. | Founders/measurement owner | No for basic site; yes for tracking |
| D13. What quality/test pass criteria apply? | Static hints only; no browser/AT/device results. | Agree supported browsers/devices, accessibility benchmark and journey protocol. | Set criteria before tests; use evidence, not arbitrary rates. | Founders; developer/tester proposes | Yes before final sign-off |
| D14. Who owns claims, evidence and corrections? | Target requires governance; audit found no active owner/claim ledger/correction process. | Assign owner, evidence store, review dates and correction route. | Named roles and accessible records before publication. | Founders | Yes for public claims |
| D15. What indexing/crawler policy applies? | Current robots permits all; live state unknown; no AI-specific rules. | Set public/private and crawler policy; prevent duplicate/draft indexing. | Crawl public substantive pages; block known private/staging paths; document AI policy. | Founder/content and technical owner | Yes before production indexing |
| D16. When add resources or sectors? | No validated demand/capability evidence for future content or sectors. | Add only validated topics and supported capabilities. | No launch expansion; require evidence, owner and maintenance plan per item. | Founders using customer evidence | No for initial launch; yes per future item |
| D17. What is the S1 design acceptance evidence and screenshot-difference criterion? | AI_SYNC and Goal 2 record the final screenshot comparison as unverified. The prior handoff mentions a 0.5% threshold, but no reliable measured result proves it passed. Existing screenshot experiments have uncertain provenance and are not fresh acceptance evidence. | **Controlled screenshot comparison:** capture preserved original and candidate at identical viewport, browser/version, device scale, fonts/resources, animation state and masking; calculate actual pixel difference. This gives a numeric result but is sensitive to rasterization, font/rendering differences and capture setup, and must not trigger repeated experiments. **Structural invariants plus documented human visual review:** verify agreed class-list/hash, element order, style blocks/inline styles and SVG attributes, then have reviewers document visual differences and accept/reject them. This is more repeatable for protected structure and avoids a noisy pixel metric, but it does not produce a pixel percentage and relies on a written review record. | Recommend structural invariants plus one bounded, documented human visual review for migration acceptance. Use controlled screenshot comparison only if founders decide a numeric threshold is necessary and capture procedure is agreed in advance; do not repeat unreliable experiments or claim 0.5% passed. | Founders approve the method and acceptable design deviations; developer supplies evidence. | Yes, before design migration is accepted |

## 4. Stage-by-stage implementation roadmap

Stages are sequential gates. Do not begin implementation in a later stage while an earlier acceptance gate is open. A stage marked proposed has not started or been approved. Responsibilities are role proposals, not accepted assignments.

The commercial validation workstream in Section 1 runs in parallel with these stages. Outreach, discovery, offer validation, proposal and payment progress should continue while planning/development proceeds; verified evidence feeds Stage 2 and later content approvals. It is not a reason to wait for the website, and the business objective is not a guaranteed outcome.

### Stage 0 — Establish production and preservation baseline

1. **Objective:** Establish what is live and protect implementation/design history.
2. **Business reason:** Prevent changing the wrong site or treating local files as production.
3. **Starting state:** Local repository audited; live host/domain/deployment relationship unknown.
4. **Exact work:** Founder/provider identifies registrar, DNS, host, public URLs and account owners. Inspect public pages, language states, HTML/assets, redirects, TLS, headers, robots and contact behavior without editing. Specifically check publicly visible copy for unsupported trial or service claims, inaccurate privacy or patient-data statements, placeholder/non-working contact details, and incorrect or outdated content. Compare live version to site/index.html and dist/. Determine deployment/revision relationship; record evidence date and access gaps. Recheck preserved design and working-copy hashes before later work. If a material issue is publicly exposed, report it immediately to founders with the evidence and request approval for temporary containment or correction. Do not modify DNS, hosting or website content without approval.
5. **Likely systems:** Read-only browser/provider dashboards, DNS/hosting records and repository docs; no project changes.
6. **Dependencies:** None.
7. **Decisions:** D1; initial D2 evidence; authorization/scope for read-only inspection.
8. **Responsible:** Founder/account owner, external provider, developer records comparison.
9. **Deliverables:** Dated production baseline, domain/control evidence, route/content inventory, source/deployment relationship, preservation record, and immediate escalation record for any material public issue.
10. **Risks/preservation:** Do not publish, change DNS, purge or overwrite. Do not expose credentials.
11. **Acceptance:** Production response/routes evidenced or marked inaccessible; current visitor experience and host identified; public claims/privacy/contact/content checked and any material issue immediately reported; no environment change; preservation hashes recorded.
12. **Verification:** Authorized read-only URL/header inspection and provider configuration review.
13. **Recovery:** No mutation planned. If provider state changes accidentally, stop and restore via account owner/provider before continuing.
14. **Stop:** Stop if ownership/access authorization or safe read-only inspection cannot be established. If a material issue is found, pause routine roadmap work long enough to notify founders and request their containment/correction decision; do not make the change without approval.

### Stage 1 — Approve canonical architecture and design boundary

1. **Objective:** Select one maintained implementation and specify preservation.
2. **Business reason:** Remove drift so reviewers and visitors see the same approved site.
3. **Starting state:** Two implementations; option 3 recommended but not approved.
4. **Exact work:** Review options against Stage 0; decide source of truth, locale URL model, design reference, retained interactions, and artifacts to preserve. Resolve D17 by selecting the S1 design acceptance method and acceptable deviations. Define migration scope, content source and design-fidelity evidence. State explicitly that historical artifacts are not independent deployment sources.
5. **Likely systems:** Later src/content/build/dist, site/index.html, deployment; no changes in this stage.
6. **Dependencies:** Stage 0 accepted.
7. **Decisions:** D2, D3, D11 and D17; D10 feasibility input.
8. **Responsible:** Founders approve; developer assesses.
9. **Deliverables:** Architecture decision, preservation inventory, testable migration criteria/source-of-truth statement, and founder-approved D17 design acceptance record.
10. **Risks/preservation:** Option 3 may not reproduce design faithfully. Do not destroy or treat unreviewed output as canonical.
11. **Acceptance:** One maintained source named; production routes/output specified; preserved references listed; design/content/behavior criteria testable; founder has approved whether design acceptance uses structural invariants plus human review or a controlled screenshot metric.
12. **Verification:** Founder decision review; developer confirms outputs trace to source and no parallel editing path.
13. **Recovery:** No file mutation. If later visual migration fails, return to founders with evidence and reconsider option 1.
14. **Stop:** Stop if founders do not approve source or cannot define design preservation requirements.

### Stage 2 — Validate initial-market problem, offer and qualification

1. **Objective:** Define a truthful doctor/chamber-facing offer from evidence and capability.
2. **Business reason:** Make referral copy specific without inventing service or outcome.
3. **Starting state:** Doctor focus approved; exact problem/service/scope not validated in audit evidence.
4. **Exact work:** Interview initial-market doctors and decision influencers; document problem language, current process, roles, constraints, alternatives, trust concerns and safe enquiry expectations. Separately inventory delivery capability/limits. Decide offer, first conversation, next step, exclusions, proposal path and pricing communication if relevant. Keep hypotheses separate. Do not collect patient records or sensitive clinical data for site discovery.
5. **Likely systems:** Private discovery/evidence records; later canonical copy and claim register.
6. **Dependencies:** Stage 1 accepted; this stage gates public scope/copy.
7. **Decisions:** D4, qualification definition, D11 where interaction implies an offer.
8. **Responsible:** Founders lead; customer participants provide evidence; developer consulted for feasibility.
9. **Deliverables:** Evidence summary, validated/unknown statements, bounded offer and qualification criteria, approved limitations/next step.
10. **Risks/preservation:** Do not generalize from one conversation or turn a hypothesis into a claim. Keep confidential details private.
11. **Acceptance:** Evidence exists for each public problem/service claim and founders confirm ability to deliver; unknown claims excluded; conversation/proposal expectations clear.
12. **Verification:** Founder review of appropriately anonymized evidence and claim list; no arbitrary conversion target.
13. **Recovery:** If validation fails, use only an accurate neutral focus/learning invitation if founders confirm it; do not launch guessed service claims.
14. **Stop:** Stop public offer writing while problem, capability, scope or decision path remains materially uncertain.

### Stage 3 — Verify company facts, contact operations and privacy practice

1. **Objective:** Establish publishable trust details and a safe enquiry path.
2. **Business reason:** A referral visitor needs real people/contact; privacy statements must match operations.
3. **Starting state:** Contact values are placeholders; founder details incomplete; data practices unverified.
4. **Exact work:** Verify company name, founder roles/experience and publication permissions; verify any proposed credential/location/registration facts. Nominate contact monitor; test channel and response process; state only achievable expectations. Map each proposed field, storage, third party, access, use, retention and deletion. Decide if a form is needed or direct channel suffices. Define prominent no-patient-data instruction. Obtain qualified privacy/legal review where needed.
5. **Likely systems:** Approved fact sheet, contact process, data-flow record; later content config and contact markup.
6. **Dependencies:** Stage 2 accepted.
7. **Decisions:** D5–D7; D10 if provider involved.
8. **Responsible:** Founders verify facts/nominate monitor; contact owner tests; qualified reviewer as needed; developer maps code.
9. **Deliverables:** Approved facts, monitoring procedure, data-flow/retention statement, enquiry-fields/channel decision, patient-data instruction.
10. **Risks/preservation:** No personal detail without permission. Do not claim encryption/deletion/confidentiality/response time without evidence. Disclose external WhatsApp/email handling as required.
11. **Acceptance:** Contact tested and owned; facts verified; actual data practice documented/reviewed; no patient info solicited.
12. **Verification:** Controlled non-sensitive message test and receipt; reviewer/founder sign-off.
13. **Recovery:** If route/privacy fails, omit or disable it in eventual release and use another verified route; restore approved content from version control.
14. **Stop:** Stop if no real monitored contact or accurate data-handling description can be established.

### Stage 4 — Approve English and Bangla launch content/governance

1. **Objective:** Produce one approved bilingual source set covering the essential referral journey.
2. **Business reason:** Both languages are launch requirements; equivalent meaning prevents language-specific offer/privacy drift.
3. **Starting state:** S1 English separate from JSON; 202 Bangla review rows pending and stale strings remain.
4. **Exact work:** Inventory all visible/hidden launch strings: positioning, offer, process, people, limitations, contact/privacy, labels, errors, success/unavailable states, nav, retained calculator, metadata and accessibility text. Draft English from accepted evidence; founder/subject owner approves claims. Qualified native reviewer checks Bangla naturalness/meaning and caveats, privacy, forms, CTAs. Track parity and approval. Assign content owner, claim approval, evidence record, review dates and correction route. Do not create mature resources here.
5. **Likely systems:** Later content source and claim/review records; no existing files changed at planning stage.
6. **Dependencies:** Stages 2–3 accepted; Stage 1 identifies canonical content location.
7. **Decisions:** D8, D9, D14 and D11 for optional interaction copy.
8. **Responsible:** Proposed English owner/subject reviewer, founder claim approver, qualified native Bangla reviewer, developer maps states.
9. **Deliverables:** Approved English, reviewed Bangla, state checklist, evidence-backed claims and governance assignments.
10. **Risks/preservation:** Existing dictionaries/JSON are not authoritative. Search hidden modal/tab/error states. Key parity is not language approval.
11. **Acceptance:** Every essential state has approved copy in both languages; claims trace to evidence or are omitted; limitations/privacy/actions are equivalent; patient-data warning present; no placeholder/unsupported outcome.
12. **Verification:** Founder approval, native review log, key coverage and human review; scan source and generated output.
13. **Recovery:** Retain previous versioned content; if translation fails, hold bilingual release until equivalent approved copy is ready.
14. **Stop:** Stop if offer unapproved, native review unavailable, or either language lacks equivalent privacy/contact instructions.

### Stage 5 — Consolidate canonical implementation

1. **Objective:** Make the approved architecture generate and serve one maintained launch site.
2. **Business reason:** Prevent drift and ensure review matches visitor output.
3. **Starting state:** Architecture and business/content evidence approved; implementation still split.
4. **Exact work:** Follow Stage 1 decision to migrate design structure and approved content. Under recommended option 3, use one page template with locale-specific content/output and preserve S1 visual reference; document deviations. Keep one source feeding releases; do not remove historical files without explicit approval. Retain only validated interactions. Correct routes, canonicals/hreflang, anchors, contact and error states. Add reliable build checks for legacy/unsupported claims and patient warning across visible locale output. Avoid new dependencies absent demonstrated need.
5. **Likely files:** src, content, partials, CSS/JS, build.mjs, build/, dist; deployment config later. Keep frozen S1 and protected original as references unless separately approved.
6. **Dependencies:** Stages 1–4 accepted; Stage 0 identifies technical constraints.
7. **Decisions:** Canonical source/routes, D17 design acceptance method/deviations, retained calculator/modal, content store/contact integration.
8. **Responsible:** Developer; founders review; content/native reviewers verify.
9. **Deliverables:** One canonical build input, English/Bangla outputs, source-output map, claim checks and migration note.
10. **Risks/preservation:** Visual regression or lost S1 detail. Do not alter original; use agreed identical screenshot settings only as a defined acceptance check.
11. **Acceptance:** Every release page traces to one source; both languages use approved copy; no stale claims/placeholders in visible/hidden states; contact/routes correct; references preserved; build reproducible without manual dist edits.
12. **Verification:** Review source/output map, inspect generated pages, apply the founder-approved D17 design acceptance method, diff generated tree and confirm no hand-edited output. Do not repeat prior unreliable screenshot experiments.
13. **Recovery:** Revert to last reviewed commit/candidate if build, content or visual gate fails. Old artifact is reference, not an unreviewed production fallback.
14. **Stop:** Stop if source tracing fails, visual acceptance fails, or output differs from approvals.

### Stage 6 — Verify functionality, mobile and accessibility

1. **Objective:** Show launch pages/interactions work across agreed devices and input methods.
2. **Business reason:** Referral path matters only if visitors can understand and complete it.
3. **Starting state:** One canonical candidate; no runtime/browser verification.
4. **Exact work:** Test routes, locale links, nav, contact, validation and error/success/unavailable states, keyboard/focus, modal behavior, text zoom, screen-reader labels, contrast, reduced motion, mobile 390px and representative desktop/tablet, blocked resources, both locales. Use synthetic non-sensitive inputs. Remove unneeded interactions. Measure performance by agreed method; do not invent thresholds after results.
5. **Likely systems:** Canonical code, test protocol/results and issue log; authorized test devices/tools.
6. **Dependencies:** Stage 5; Stage 3 contact; D13 protocol.
7. **Decisions:** D11/D13, support matrix and severity policy.
8. **Responsible:** Developer and qualified accessibility tester if available; founders review journey; contact owner confirms delivery.
9. **Deliverables:** Test matrix, reproducible issues/fixes, referral journey findings and performance evidence.
10. **Risks/preservation:** Use synthetic data and authorized test recipient; no unsupported WCAG conformance claim.
11. **Acceptance:** Critical journey tasks work in both languages; no unresolved critical usability/accessibility defects; contact reaches owner; keyboard/error states usable; responsive checks pass agreed widths; lower-severity issues documented and accepted.
12. **Verification:** Real browser/device test with date, versions, viewport/input, evidence and steps; assistive-technology checks; controlled receipt test.
13. **Recovery:** Revert failing change, preserve evidence and rerun affected matrix; block release if contact fails.
14. **Stop:** Stop if critical route, language, privacy warning, keyboard path or contact test fails.

### Stage 7 — SEO, privacy/security and deployment readiness

1. **Objective:** Prepare approved candidate for verified production host with sound indexing and recovery.
2. **Business reason:** Referrals need correct URLs; crawlers should not index duplicate/stale versions.
3. **Starting state:** Canonical candidate passes journey tests; host/release plan requires confirmation.
4. **Exact work:** Confirm canonical domain, HTTPS, redirects, canonical/alternate-language URLs, accurate unique titles/descriptions, semantics, alt text, sitemap/robots, private/staging exclusion, supported structured data, explicit AI crawler policy. Inspect scripts/third-party requests, headers and form handling. Confirm artifact, access/secret handling, backup, deployment, monitoring and rollback. Verify Search Console ownership after launch where suitable; make no ranking promise.
5. **Likely systems:** Canonical head/metadata, robots/sitemap, host headers/config, provider and Search Console.
6. **Dependencies:** Stage 6; D2, D7, D10, D13, D15.
7. **Decisions:** Final host, redirect/crawler policy, release access/rollback, schema scope.
8. **Responsible:** Developer, founder/account owner, provider; qualified reviewer if needed.
9. **Deliverables:** Release candidate, deployment runbook, URL map, privacy/security notes and rollback artifact.
10. **Risks/preservation:** Wrong DNS/canonical can disrupt visitors/search. No DNS change or overwrite without release approval; never expose credentials.
11. **Acceptance:** One canonical host; URLs/redirects/alternates/sitemap agree; HTTPS/required headers work; no staging indexing; rollback executable; privacy matches practice.
12. **Verification:** Provider preview with production-equivalent config, URL/header/crawler checks and authorized owner review; artifact checksum/revision record.
13. **Recovery:** Retain known-good artifact and provider rollback route; record exact revision and test recovery in preview where possible.
14. **Stop:** Stop if host control, HTTPS, rollback, privacy practice or canonical signals unresolved.

### Stage 8 — Launch approval and production verification

1. **Objective:** Publish initial credible bilingual referral site and prove it is the approved version.
2. **Business reason:** Complete Goal 1 Level 1 for referred doctors/chamber decision-makers.
3. **Starting state:** Stage 7 candidate passes; launch gate evidence assembled.
4. **Exact work:** Founder/content owner signs claims, languages, privacy and contact. Test journey from introduction to next human conversation. Obtain account-owner release authorization. Deploy exact artifact. Verify production URLs, both locales, content version, redirects, TLS, assets, contact receipt, states, robots/sitemap and monitoring.
5. **Likely systems:** Hosting/release records; code fixes return to earlier stage.
6. **Dependencies:** Stages 0–7 and Level 1 evidence.
7. **Decisions:** Founder launch approval, final content sign-off, domain and release authorization.
8. **Responsible:** Founder approves; developer/provider deploys; contact owner monitors; native reviewer confirms Bangla.
9. **Deliverables:** Release record, live URL/test matrix, approval, monitor and rollback contacts.
10. **Risks/preservation:** Deployment is an external change. Retain prior production and protected repository references; ensure no stale duplicate is indexable.
11. **Acceptance:** All six Level 1 readiness gates have evidence; production serves approved artifact in both languages; contact works; no placeholders/unsupported claims; mobile/accessibility results meet agreed criteria.
12. **Verification:** Post-deploy real URL/device checks, artifact/revision comparison, controlled contact test and sign-off.
13. **Recovery:** Restore last known-good artifact if critical content/language/privacy/contact/route fails; record and retest before relaunch.
14. **Stop:** Do not launch if any Level 1 gate is incomplete or production differs from approval.

### Stage 9 — Initial-market evidence and Level 2

1. **Objective:** Improve doctor-market positioning using real conversations and completed work.
2. **Business reason:** Build trust and bounded service information from demonstrated capability.
3. **Starting state:** Level 1 site is live; no evidence or case study assumed.
4. **Exact work:** Maintain discovery, qualification, scope and proposal records. Evaluate completed work; obtain permission; document method/source/date/scope/limits for outcome claims. Update only after approval; review actual privacy/delivery constraints.
5. **Likely systems:** Evidence register, content source, service/about pages and permitted case studies.
6. **Dependencies:** Stage 8 and sufficient actual work/evidence.
7. **Decisions:** Publication consent, evidence standards, review cadence and page priority.
8. **Responsible:** Founders, delivery/customer owner, customer for attributed work, content/review roles.
9. **Deliverables:** Evidence-backed position, approved service scope and real evidence pages if warranted.
10. **Risks/preservation:** Confidentiality, selection bias, causal overstatement and stale claims.
11. **Acceptance:** Problems/decision process documented; offer matches delivery; published evidence is supported/permitted/limited.
12. **Verification:** Source/permission audit and claim-to-evidence review.
13. **Recovery:** Correct/withdraw claims when evidence or permission changes; retain correction record.
14. **Stop:** Do not publish weak, confidential or unauthorized evidence.

### Stage 10 — Organic content foundation and measurement

1. **Objective:** Build a small resource system based on validated questions and useful measurement.
2. **Business reason:** Progress organic discovery without generic or unsupported content.
3. **Starting state:** Launch live; offer/evidence progressing; no resources or analytics baseline.
4. **Exact work:** Gather real questions/search evidence where available; prioritize useful guides/tools. Define audience, source, limits, author/reviewer, date, contextual CTA and Bangla capacity. Decide measurement definitions, privacy/consent, access and baseline before analytics. Verify Search Console after domain ownership; create taxonomy only when justified.
5. **Likely systems:** Resource routes/content, links, metadata/sitemap, evidence records and approved search/measurement service.
6. **Dependencies:** Stage 8; Stage 9 evidence; D12/D14/D15 and editorial capacity.
7. **Decisions:** Topic, format, owners, tools and data handling.
8. **Responsible:** Content owner, subject expert, native reviewer, developer/SEO specialist, founders for privacy/measurement.
9. **Deliverables:** Resource architecture and validated initial resources; contextual conversion; measurement definitions/baseline if approved.
10. **Risks/preservation:** Unmaintained volume, duplicate languages, invasive analytics, ungrounded SEO. No account gate without validated need.
11. **Acceptance:** Each item answers validated question, states sources/limits, has owner/date/review, links/CTAs work, and data measurement is privacy-approved.
12. **Verification:** Editorial/source/native review, crawl/link checks, privacy data-flow review and reader feedback.
13. **Recovery:** Correct/unpublish outdated or unsupported item; restore versioned content and relevant sitemap.
14. **Stop:** Stop if demand, owner, evidence, reviewer or privacy approval is absent.

### Stage 11 — Mature resources and sectors, conditional

1. **Objective:** Expand research, comparisons, practical tools/templates, case studies and sectors only when supported.
2. **Business reason:** Grow qualified organic discovery without diluting credibility or focus.
3. **Starting state:** Resource foundation/governance work; capacity and demand reviewed.
4. **Exact work:** For each item document audience evidence, capability, sources/method, owner, CTA, privacy and maintenance. Research states method/limits; tools state assumptions and minimize data; case studies require actual work/permission; sector pages require validated demand, terminology and delivery capability. Translate progressively where review capacity exists. Measure enquiries and paid outcomes with attribution limits.
5. **Likely systems:** Resource centre/content, evidence records, sector/service pages, tools/downloads and reports.
6. **Dependencies:** Stage 10; item-level evidence/governance; founder approval for sector.
7. **Decisions:** D16 per item/sector; privacy/security for tools; customer permissions.
8. **Responsible:** Founders, delivery/research owners, subject/native reviewers, developer/providers as relevant.
9. **Deliverables:** Maintained resources and approved sector pages where warranted.
10. **Risks/preservation:** Extrapolation, confidentiality, stale tools, generic AI output, content debt and diluted positioning.
11. **Acceptance:** Each item has evidence/permission, owner, maintenance, review and relevant conversion; sector claims reflect demonstrated capability.
12. **Verification:** Item-level source/permission review, native review, usability/security tests and periodic audit.
13. **Recovery:** Correct, disable or de-index unsupported items; document correction and restore prior version.
14. **Stop:** Stop any item or sector lacking evidence, permission, capacity, owner or privacy safety.

## 5. Initial launch critical path

Critical path is Stages 0–8. It does not require a blog, analytics product, research catalogue or new-sector expansion.

1. Verify actual production host, deployed implementation and domain control (Stage 0).
2. Approve one canonical architecture and preservation boundary (Stage 1); option 3 is the recommended default, not approval.
3. Validate doctor/chamber problem, offer, capability, limits and next conversation (Stage 2).
4. Verify company/founder facts, monitored contact and actual privacy practice (Stage 3).
5. Approve English first and native-reviewed Bangla essentials as S1 requirements (Stage 4).
6. Consolidate the approved design/content into one source and bilingual output (Stage 5).
7. Test navigation, contact, functionality, mobile, keyboard, accessibility and both languages (Stage 6).
8. Verify correct domain, HTTPS, metadata, canonical/language alternates, robots/sitemap, privacy and rollback (Stage 7).
9. Complete Level 1 evidence, obtain release approval, deploy the exact artifact and verify production/contact (Stage 8).

Any failed gate returns to the relevant stage. A percentage complete is not meaningful; only evidence-backed stage acceptance moves the path forward.

## 6. Long-term roadmap

1. **Level 2 — positioning/evidence:** Improve doctor offer from conversations and capability; document scope, qualification and proposal path. Publish completed-work evidence only with permission and traceable support.
2. **Level 3 — resource centre/organic acquisition:** Begin from validated recurring questions. Add practical guides; original research only with actual evidence and method; comparisons only with defensible criteria; free tools/templates with assumptions and privacy boundaries; case studies only from permitted completed work. Link each item to relevant education and low-pressure next steps.
3. **Discovery and measurement:** Maintain crawlable bilingual content, accurate metadata, internal links, justified structured data and explicit crawler policy. Verify Search Console after ownership. Measure impressions/clicks, relevant organic visits, engagement, enquiries, qualified leads and paid customers with privacy review and attribution limits. Set no targets before baseline and decision use are understood.
4. **Level 4 — sectors:** Expand only after validating terminology, questions, decision process, capability, evidence and maintenance owner. Add matching pages and measure without implying universal capability.
5. **Governance throughout:** Assign accountable owner, subject/claim review, source/date/method/scope/limits/approval, native review for Bangla, update date and correction route. Remove stale or unsupported content.

## 7. Ownership and responsibilities

Named ownership is not established by the audit. Roles below are proposed; founders must nominate people. No one is presumed to have accepted an assignment.

| Work | Proposed owner role | Counterpart/approval |
| --- | --- | --- |
| Domain, host, production access and release | Founder controlling relevant accounts | Provider; developer documents technical state |
| Strategy, offer, scope, claims and launch approval | Founder group / named accountable founder | Customer and delivery evidence; subject reviewer |
| Customer discovery/qualification | Founder discovery lead | Participating doctors/chamber decision influencers |
| Company/founder facts and permissions | Each founder for own facts; company content owner | Founder group; omit unverified details |
| Contact monitoring/response | Founder-nominated operations/contact owner | Developer tests; provider supports availability |
| Privacy and enquiry practices | Founder/operations owner | Qualified legal/privacy reviewer when needed; developer maps behavior |
| Architecture, code and technical tests | Developer | Founders approve source/design; accessibility tester where possible |
| English copy, claims and corrections | Named content owner proposed by founders | Founder claim approver; subject reviewer |
| Bangla review | Qualified native Bangla reviewer, not yet assigned | English content owner/founder approve parity |
| Hosting, DNS, HTTPS, backups and rollback | Founder/account owner and developer | External provider |
| Search/measurement | Proposed technical/content owner | Founder approves purpose/data handling |
| Research, cases and sector expansion | Founders and delivery/research owner | Customer permission and content/subject/native reviewers |

Stages 0–4 cannot be delegated to a coding agent alone. Code stages require approved business evidence and decisions as inputs.

## 8. Acceptance and progress tracker

All stages begin **Not started** because this is a plan, not proof of work. Update status only after evidence review and required approval.

| Stage | Status | Dependencies | Deliverable | Acceptance evidence | Approval | Remaining blockers |
| --- | --- | --- | --- | --- | --- | --- |
| Parallel commercial validation | Objective set; progress not established by audit | Runs alongside Stages 0–8; supplies Stage 2/4 evidence | Outreach/discovery record, validated problem/offer evidence, proposal/payment progress toward one paying doctor customer for ৳20,000 by 20 January 2027 | Dated introductions and conversations; evidence separated from assumptions; proposal/payment status | Founder ownership/participation to be decided; founders approve offer claims | Current outreach, customer evidence and commercial progress unknown; objective is not guaranteed |
| 0. Production/preservation baseline | Not started | None | Dated live baseline | Host/control evidence, route/content capture, source relationship, hashes | Founder/account owner | Host/access/deployment unknown |
| 1. Canonical architecture | Not started | 0 | Source-of-truth and design acceptance decision | Decision record, source/output map, founder-approved D17 method and design criteria | Founders, developer feasibility review | Source/design and screenshot criterion pending |
| 2. Offer validation | Not started | 1 | Evidence-backed offer/scope | Discovery summary, capability confirmation, claim matrix | Founders | Problem/scope unvalidated |
| 3. Facts/contact/privacy | Not started | 2 | Verified facts and safe contact | Fact approval, controlled test, data-flow/retention review | Founders, contact owner, reviewer | Contact, roles, privacy unknown |
| 4. Bilingual content/governance | Not started | 1–3 | Approved English/Bangla essentials | Founder approval, native review log, claim/state coverage | Founder content owner/native reviewer | Approvals and ownership pending |
| 5. Canonical consolidation | Not started | 0–4 | Single-source release candidate | Source/output trace, build, visual and claim checks | Founders/developer | Prior gates |
| 6. Functionality/quality | Not started | 5 | Browser/device/accessibility report | Journey, contact, locale, keyboard, responsive evidence | Founders/testers | Protocol and runtime tests |
| 7. SEO/security/deployment | Not started | 0, 5, 6 | Production-ready artifact/runbook | Domain, TLS, redirects, crawl, privacy, rollback evidence | Founder/account owner/provider | Domain/host/release unknown |
| 8. Launch | Not started | 0–7 | Live Level 1 bilingual site | Six readiness gates and production verification | Founders/account owner | All earlier gates/release approval |
| 9. Level 2 evidence | Not started | 8 | Verified position/evidence | Discovery, scope, permissions and claim records | Founders/customers as relevant | Real work and permission |
| 10. Resource foundation | Not started | 8–9 | Owned resources/measurement plan | Editorial/source/native review, CTA, privacy plan | Founder/content owner | Demand, owner/review/privacy |
| 11. Mature resources/sectors | Not started | 10 | Evidence-backed resources/sectors | Item evidence, permissions, capability, maintenance | Founders/reviewers | Demand/capacity/evidence |

### Evidence required to call initial launch complete

- Production host/domain and exact deployed implementation verified; canonical source and preserved references documented.
- Initial audience, offer, scope, exclusions and next conversation based on customer evidence and delivery capability.
- Company/founder facts approved; contact is real, tested, monitored and owned.
- Enquiry data flow matches practice; patient-data warning is clear; external recipient disclosed as needed.
- Essential English and Bangla approved, naturally reviewed, equivalent, and complete across hidden states.
- One canonical source generates production artifact; no parallel maintained site can drift; stale claims/placeholders absent.
- Navigation, interactions, responsive, keyboard, assistive technology and agreed accessibility checks pass; referral journey tested.
- Domain, HTTPS, redirects, metadata, canonicals/language alternates, robots/sitemap and rollback verified in production.
- Founder/account owner approves release; post-deploy verification proves approved artifact is live and contact reaches monitor.

Organic traffic, blog, analytics software, research pages, additional sectors and arbitrary conversion target are not Level 1 prerequisites.

## 9. Risk and preservation register

| Risk | Evidence/context | Mitigation and gate | Recovery |
| --- | --- | --- | --- |
| Protected design/reference lost or altered | High impact; original has recorded hash/read-only mode. | Recheck hashes; preserve reference and S1 work; reviewable versioned migration, no destructive cleanup. | Restore history/reference; stop release and investigate hash change. |
| Two implementations keep drifting | Verified current condition; critical. | Stage 1 selects one source; Stage 5 proves output trace; no separate production copy. | Revert to canonical release and reconcile in one source. |
| Old trial/privacy/claims reappear | Verified old strings exist in JSON/Bangla/hidden states. | Claim register; exhaustive locale/state scan; warning check and reliable build guard. | Withdraw affected release; correct and re-review both languages. |
| Wrong domain/deployment | Domain references conflict; live state unknown. | Stage 0 ownership/deployment proof; one host; pre/post deploy URL checks. | Restore known-good host/release and correct indexing. |
| Broken/unmonitored contact | Values are placeholders. | Assign monitor; controlled receipt/backup route test. | Disable failed route or restore verified route; pause launch. |
| Private patient information transmitted | Free text can reach WhatsApp; generated warning missing. | Minimize/remove free text; visible warning; synthetic tests; confirm recipient/data flow. | Stop channel/form and follow approved data-response process; correct before resuming. |
| Unapproved Bangla or stronger claims | 202 rows pending; translation mismatch. | Qualified native review and founder sign-off across states/caveats. | Hold Bangla release until corrected. |
| Unsupported public claim | Offer/founder information not verified. | Evidence record and approval; no placeholders or fabricated trust signals. | Remove/correct and document. |
| Unnecessary dependencies/complexity | No package manifest; code uses built-ins. | Keep static architecture unless demonstrated need; review maintenance/security. | Revert dependency/build change. |
| No deployment rollback | Hosting setup absent. | Stage 7 proves prior artifact, access and rollback. | Do not deploy without recovery path; restore known-good artifact. |
| Premature invasive analytics | No tracking currently. | D12 requires purpose, minimal data, privacy review and retention/access rules. | Disable collection and follow approved handling; use non-tracking records. |
| Research/case/sector content overstates evidence | Future risk. | Item method/source/permission/limits and capability gate. | Correct/withdraw with transparent record. |

### Preservation requirements

- Do not alter design/original/zunahr_doctors.original.html during roadmap work; preserve recorded hash and reference role.
- Keep site/index.html, generated source and history intact until canonical acceptance and production verification. Migration is additive/reviewable before any decommissioning decision.
- Never treat generated dist as long-term source. Release it only from selected canonical input.
- Keep package-lock.json unchanged unless a separate approved decision proves dependencies necessary; this roadmap does not approve that.
- Preserve screenshots and historical verification as history, not fresh runtime/design evidence.

## 10. Unresolved matters

| Unknown | Why it matters | Verification | Work blocked |
| --- | --- | --- | --- |
| Actual production host, domain, implementation and source revision | Identifies visitor experience and safe release target. | Authorized public/provider inspection and deployment history. | Production change, domain choice, launch |
| Ownership/status of candidate domains | Determines URL, redirects and TLS control. | Founder/provider account and DNS evidence. | Metadata, sitemap and deploy |
| Exact offer, customer problem, decision process and delivery ability | Needed for truthful copy. | Customer discovery and capability review. | Public offer/service scope |
| Founder/company facts and publication permissions | Accuracy/trust and personal publication risk. | Direct confirmation and authoritative records as relevant. | About content/schema |
| Real contact, monitor, backup and response expectation | Primary conversion reliability. | Non-sensitive end-to-end test and owner assignment. | Contact release |
| Actual enquiry access/retention/deletion and legal/privacy needs | Copy cannot establish practice. | Data-flow mapping, operator/provider review and qualified review as needed. | Forms/privacy/analytics |
| Qualified native Bangla reviewer and approval owner | Copy unreviewed. | Assign reviewer; review record. | Bilingual launch |
| Canonical design and allowable deviations | Generated design differs from S1. | Founder decision and reviewed migration prototype/criteria. | Consolidation |
| Build/deploy process, provider, headers, backups and rollback | Local server is not hosting evidence. | Provider/account owner and staging proof. | Deploy |
| Supported devices/accessibility/performance thresholds | No runtime testing; criteria must precede test. | Approved protocol and qualified tester. | Final quality sign-off |
| Analytics/consent and attribution method | Tools create new privacy flows. | Decide if human records suffice; review any instrumentation. | Analytics only, not basic site |
| Governance capacity and future resource ownership | Content needs upkeep. | Founder names owners/reviewers and capacity. | Resource centre |
| Validated demand/capability for other sectors | Expansion must be evidence-led. | Discovery, completed work, founder decision per sector. | Sector pages |
| Hosting-added scripts, access controls or provider behavior | Static source cannot rule out external injection. | Authorized production network/config inspection. | Final privacy/security sign-off |

## 11. Current roadmap position

This is a proposed plan based on the two approved documents. No stage is complete by virtue of the audit. If approved, the immediate next action is Stage 0: establish actual production state and preserve evidence. Stage 1 then requires a founder decision on one canonical source. Recommended default is integrating S1 design and approved content into the generated bilingual architecture, subject to a visual acceptance review.

The launch path ends at a production-verified Level 1 bilingual referral site. Organic resources, measurement instrumentation and additional sectors remain conditional later stages. No implementation, merge, business claim, domain change or deployment is authorized by this document.

## 12. Implementation execution record — 2026-12-22

The preceding sections remain as the planning and decision history. Subsequent founder instructions approved the single generated bilingual architecture and authorized implementation. This is an execution record, not a claim that every launch gate is satisfied.

- Reworked the generated page template and sections to use the S1 visual direction, approved operational positioning, a static four-step process, privacy warning, and contact section.
- Completed English and Bangla essential strings with matching 57 translation keys. Native Bangla review remains a pre-launch requirement.
- Removed calculator, workflow tabs, modal/form, unapproved founder details, and tracking/storage from rendered output. Historical source files were retained.
- Added localized metadata/canonicals/hreflang, sitemap, robots, verified-only Organization JSON-LD, manifest and responsive mobile navigation.
- Added local static security response-header configuration. Actual production header delivery remains unverified.
- Build and static checks pass. Local HTTP checks return 200 for English, Bangla, JS and CSS under reviewed local-server access. Browser runtime and screenshot review remain unverified because no browser tool is available.
- Verified WhatsApp is missing, so direct contact is intentionally not emitted. This remains a launch blocker.
- No production publish, DNS or hosting change occurred. The local founder demo runs on port 4173. The existing remote branch matched local HEAD before the authorized commit/push workflow.

See `CURRENT_PROJECT_HANDOFF.md`, `DECISION_REGISTER.md`, and `RESEARCH_AND_EVIDENCE_REGISTER.md` for current evidence and remaining gates. The static build must not be called fully launch-ready until contact, human approvals, browser review, and authorized production verification are complete.
