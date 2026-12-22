# Zunahr health-site sync

Last updated: 2026-12-22

## Current stage

**Implementation under the founder's complete-website mandate.** The canonical
source is the generated bilingual architecture; the original and S1 design
copy are preserved references. Production build and static output checks pass.
The verified monitored WhatsApp number, native Bangla review, founder content
verification, browser visual/accessibility review, and authorized production
configuration remain open. Use the existing `s1-words` branch and configured
`origin` for source versioning; production remains unpublished. Historical S1
evidence follows.

## Authority and audit report

- Sole source of truth: `/home/mashhud/Downloads/ZUNAHR_HEALTH_SITE_PLAN_v3.md.pdf`
  (read completely; 151 extracted text lines). The requested root
  `ZUNAHR_HEALTH_SITE_PLAN_v3.md` is absent.
- Full evidence, file-size inventory, visible-string inventories, JS functions,
  route/network/meta/form audit, claim checks, screenshots, and unresolved
  findings: [`CURRENT_STATE.md`](./CURRENT_STATE.md).
- Where older repo content or prior chat conflicts with plan v3, v3 wins.

## Protected reference and current copy

- Required path `design/zunahr_doctors.html` is missing. Do not recreate or
  overwrite it without the founder's source.
- Preserved copy: `design/original/zunahr_doctors.original.html`, mode `0444`,
  SHA-256
  `16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56`.
  It exactly matches the untouched founder download in Downloads.
- Working copy: `site/index.html`, SHA-256
  `1bc0ac8ac0cfa7e14326499f95a06b6c23416df4e2b1fecb56b0f6c0517fe4b1`.
- Ordered class attributes: 273 in each file and identical; newline-joined list
  SHA-256
  `814cb2de16ee74d5ec03bc6c5cb586a853552c9e910fc5d665fc82c83b2f82c3`.
  Parsed element order, inline styles, and SVG path attributes also match.
- Do not confuse the previous text adaptation with S0: the existing adapted
  copy is unchanged during this audit. Its text-masked screenshot comparison
  failed the 0.5% target (observed range 33.6763%–50.0036%).

## Stage S1 progress

- Branch: `s1-words`, based on pushed `main`; push only `s1-words`, never force.
- Hero: supporting sentence now matches D2; unsupported data-handling phrases
  in the hero have been removed; visible domain text is now `health.zunahr.com`.
- What we help: retained all four cards while removing the unsupported “free
  trial” and data-handling statements. The four cards now distinguish listening
  to the current process, finding one real bottleneck, a free conversation and
  written proposal, and a focused fix only if the doctor agrees.
- How we work: kept the tabs and workflow renderer while replacing the English
  medical-data and free-trial statements with process descriptions.
- Calculator: preserved all sliders and formula; the output labels refer to
  the doctor's own inputs and state that no recovery is promised. The BDT
  missed-appointment values are still revenue-like figures and are flagged for
  founder review; no uplift or forecast claim is made.
- Contact/privacy: added the required private-patient-data warning in existing
  contact copy and removed English data-handling claims. The existing email
  field is included in the WhatsApp message; no email reply is promised. The
  email link and required email field remain structural issues. Bangla has not
  been changed. The warning appears in the contact paragraph:
  “Please do not send any private patient data.”
- Footer: visible domain text now uses `health.zunahr.com`; “No-shows” was
  replaced with “Missed appointments.” The Bangla dictionary still contains
  old source keys and will be addressed only in S2.
- Metadata: title is `Zunahr | Patient serials and follow-up`; description
  uses the approved D2 sentence. No metadata tags were added.
- Final browser check: the four “What we help” cards render as distinct steps;
  the exact private-patient-data warning is in the contact paragraph. The
  visible English content across all three workflow tabs had no matches for
  the forbidden terms, compliance/medical-system terms, percentages,
  testimonials/awards/certificates, or dollar/seconds/hours claims. At 390px
  and 1280px, scroll width equals client width.
- Frozen invariants: 273 ordered class attributes still hash to
  `814cb2de16ee74d5ec03bc6c5cb586a853552c9e910fc5d665fc82c83b2f82c3`;
  protected original hash remains
  `16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56`.
- Screenshot diagnosis: with reduced motion, fonts loaded, scroll reset,
  scrollbar hidden, and the dot-wave pinned, normal recaptures differed by
  0.878510% at 390px and 0% at 1280px. A comparison-only style that also hides
  the hero aura, dot-wave, and film grain reduced the repeated-capture floor to
  0.248406% at 390px and 0% at 1280px. Captures report `fontStatus=loaded`,
  widths/client widths 390/390 and 1280/1280, and `scrollY=0`. Use this same
  comparison-only style for baseline and after screenshots; it is not a source
  change.
- Final S1 text-masked screenshot comparison is not verified. Integrated
  browser full-page captures reset or changed the requested viewport width
  (including 390px requests producing 375px/1024px output), so those captures
  cannot support a valid baseline comparison. Do not claim the 0.5% threshold
  passed.
- Baseline screenshots are in ignored `screenshots/s1/`, including
  `original-static-390-a.png` and `original-static-1280-a.png`. Separate
  full-design captures remain in `original-stable-*.png`.
- English edits only; Bangla remains untouched until a later authorized stage.
- User-visible contact still has the existing email link/required email form
  field although D4 is WhatsApp only. These are structural and cannot be fixed
  in this text-only scope; flag them rather than changing attributes/elements.

## Local Git baseline

- Repository initialized locally on branch `main`.
- Baseline commit: `6ce5128a47b6cb83ea442f5c56b21eb4ff1a63ff`
  (`S0 baseline: project exactly as audited 2026-12-21`).
- Tag: `s0-baseline`, pointing to the baseline commit above.
- The protected original is included in the baseline commit.
- `screenshots/` measured 87 MB and is excluded by `.gitignore`; no screenshot
  files were committed. `.gitignore` contains `node_modules/`, `.DS_Store`,
  `*.log`, and `screenshots/`.
- Remote: `origin` → `https://github.com/Zunahr/health-zunahr-site.git`.
- Push status: **pushed by Copilot after the user's instruction**. The baseline
  branch and `s0-baseline` tag are present on `origin`; no force-push was used.
- This push-status correction is a documentation-only follow-up commit.

## What changed from the reference / current project state

| Area | Existing state (from earlier adaptation; not changed in S0) | S0 finding |
| --- | --- | --- |
| Copy and claims | S1 English copy is updated in `site/index.html`; `REMOVED_CLAIMS.md` records removed categories. | The untouched reference still contains prohibited claims. S1 visible-English checks pass; Bangla remains unreviewed for S2. |
| Design | Frozen copy retains 273 original class attributes, styles, SVG paths, and element order. | Class/order invariants match. S0 pixel check failed; final S1 text-masked comparison remains unverified because capture widths were inconsistent. |
| Routes and build | `build.mjs` builds `dist/` at `/` and `/bn/`; `dev.mjs` serves `dist`, not `site/index.html`. | Separate locale routes conflict with v3 stage sequencing; do not reconcile until decisions/plan stage authorize it. |
| Styling/assets | Generated branch uses handwritten CSS and local WOFF2/images. Frozen copy still uses Tailwind CDN and Google Fonts. | Two parallel implementations exist; v3 is authoritative for stages, not the older README. |
| Contact | Frozen-copy modal has name/email/select fields, then opens WhatsApp; generated copy has name/phone/free-text fields and WhatsApp submit. | No backend submit found. Email and WhatsApp values remain placeholders; contact UX differs between copies. |
| Founder details | JSON has three names but no verified roles/bios; generated page shows role placeholders. | D5 remains open; do not invent titles or bios. |
| Screenshots | 32 baseline and 32 after images exist. | No capture/server process is running. Pixel-mask proof failed; no new screenshots were taken in S0. |

## Still placeholder or unverified

- D1 implementation: visible English domain text in `site/index.html` now
  uses `health.zunahr.com`. Other files and the unchanged Bangla dictionary
  have not been migrated in this English-only stage.
- WhatsApp/phone and email are `[placeholder]`; no values may be invented.
- Founder roles, bios and photos are absent; generated copy exposes `[Role]` /
  `[ভূমিকা]` placeholders.
- The unchanged Bangla dictionary contains pre-S1 trial and privacy wording;
  it remains unreviewed and must be addressed in S2. English copy now describes
  a free first conversation and possible written proposal.
- D6 remains deferred. English copy now has only the required private-data
  warning; Bangla privacy statements remain unchanged because this is S1
  English-only.
- Bangla copy is draft; `REVIEW.md` has 202 entries awaiting native review.
- Live DNS, HTTPS, redirects, console-level browser errors, and recovery of
  serial-slip/old-font files cannot be confirmed.

## Decision responses

| ID | Response | Status/evidence |
| --- | --- | --- |
| D1 | `health.zunahr.com` | Decided. Visible English domain text is updated in the hero and footer. |
| D2 | Exact headline/supporting copy provided by user | Decided. Hero supporting sentence changed in S1. |
| D3 | Do not show a price | Decided. |
| D4 | WhatsApp only | Decided. The text-only scope cannot remove the existing email link or required email field; flag these structural issues. |
| D5 | Defer; no verified roles, bios, or photos to provide yet | Deferred. Do not invent founder details. |
| D6 | Not yet verified; defer | Deferred. Do not make or broaden data/legal claims. |

## Next step

S1 text work is complete and pushed. Wait for the next instruction. The
text-masked screenshot comparison remains unverified as noted above. Do not
start Bangla or performance work, change structure/styles, or touch
build/generated files.

## Exact commands for the next session

```sh
cd /home/mashhud/Documents/Zunahr
sha256sum design/original/zunahr_doctors.original.html site/index.html
git status --short --branch
git log -3 --oneline --decorate
```

Expected copy commit is `805687b16fe55d05ee31e73fab52c917043ac075` on
`s1-words`. Do not start S2 or performance work without further instruction.

## Implementation execution update — 2026-12-22

The earlier S1 stop instruction above is historical and is superseded by the
founder's complete-website mandate. The canonical generated bilingual
architecture is now the only maintained source. `site/index.html` and
`design/original/zunahr_doctors.original.html` remain preserved references.

- The generated English `/` and Bangla `/bn/` pages now use the approved
  doctor/chamber operational-improvement positioning and four static steps.
- The rendered output omits workflow tabs, calculator, modal, form, founder
  placeholders, third-party tracking and storage. Legacy source files remain
  preserved but are not imported into the page.
- Patient-information warnings appear in both locales. No public price or
  unsupported service/trial/result claim is emitted.
- Production build and `tests/verify.mjs` pass; locale key parity is 57.
- Static response header rules include a restrictive CSP and baseline security headers; live header delivery is unverified.
- WhatsApp is not configured because no verified monitored business number
  was supplied. The page emits no dead contact link. Native Bangla review,
  founder fact/offer/privacy approval, browser visual/accessibility checks,
  and authorized domain/hosting/deployment remain required.
- Founder demo server is running at `http://localhost:4173/` and
  `/bn/`; both pages and referenced JS/CSS returned HTTP 200. No browser visual
  review at 390px and 1280px is claimed. Production has not been launched or
  changed.
- The existing `s1-words` upstream was verified before the website release.
  Git commit/push state is represented by the branch and its upstream.
- Protected original and S1 working-copy SHA-256 values remain unchanged at
  `16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56` and
  `1bc0ac8ac0cfa7e14326499f95a06b6c23416df4e2b1fecb56b0f6c0517fe4b1`.

See `CURRENT_PROJECT_HANDOFF.md`, `DECISION_REGISTER.md`,
`RESEARCH_AND_EVIDENCE_REGISTER.md`, and `DELIVERABLE_INDEX.md` for current
status. Do not treat this static build as production-ready until the recorded
external and browser-review gates are satisfied.
