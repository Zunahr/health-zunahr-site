# Zunahr health-site sync

Last updated: 2026-12-21

## Current stage

**Stage S1 — English copy only.** The hero, “What we help,” “How we work,”
calculator, contact/modal, and footer increments are complete in
`site/index.html`; no layout, style, element, class, or Bangla copy changed.
Continue with metadata. Commit and push each increment on `s1-words` only.
Decisions D1–D4 are set; D5–D6 remain deferred.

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
  `db9bbffcabd38cd31984f62da1587a6a84b5b223e83e7075550966b4cd191047`.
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
  trial” and data-handling statements from these cards.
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
  been changed.
- Footer: visible domain text now uses `health.zunahr.com`; “No-shows” was
  replaced with “Missed appointments.” The Bangla dictionary still contains
  old source keys and will be addressed only in S2.
- Screenshot diagnosis: with reduced motion, fonts loaded, scroll reset,
  scrollbar hidden, and the dot-wave pinned, normal recaptures differed by
  0.878510% at 390px and 0% at 1280px. A comparison-only style that also hides
  the hero aura, dot-wave, and film grain reduced the repeated-capture floor to
  0.248406% at 390px and 0% at 1280px. Captures report `fontStatus=loaded`,
  widths/client widths 390/390 and 1280/1280, and `scrollY=0`. Use this same
  comparison-only style for baseline and after screenshots; it is not a source
  change.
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
| Copy and claims | Old reference claims were replaced in `site/index.html`; `REMOVED_CLAIMS.md` records removed categories. | The untouched reference still contains prohibited claims. Current copy passes scanned forbidden-word patterns, but “free trial” and privacy statements need verification. |
| Design | Frozen copy retains 273 original class attributes, styles, SVG paths, and element order. | Design invariants match; baseline/after pixel threshold does not. |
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
| D1 | `health.zunahr.com` | Decided. Visible English domain text is updated in the hero and footer; metadata is the remaining S1 increment. |
| D2 | Exact headline/supporting copy provided by user | Decided. Hero supporting sentence changed in S1. |
| D3 | Do not show a price | Decided. |
| D4 | WhatsApp only | Decided. The text-only scope cannot remove the existing email link or required email field; flag these structural issues. |
| D5 | Defer; no verified roles, bios, or photos to provide yet | Deferred. Do not invent founder details. |
| D6 | Not yet verified; defer | Deferred. Do not make or broaden data/legal claims. |

## Next step

Continue the metadata increment in `site/index.html` only. Update the title
and description with truthful English copy and the decided domain; do not add
metadata tags or change structure. Update this file and `REMOVED_CLAIMS.md`,
verify the ordered class-list SHA, then commit and push this increment to
`origin/s1-words`. Do not start Bangla, change structure/styles, or touch
build/generated files.

## Exact commands for the next session

```sh
cd /home/mashhud/Documents/Zunahr
pdftotext -layout /home/mashhud/Downloads/ZUNAHR_HEALTH_SITE_PLAN_v3.md.pdf -
sha256sum design/original/zunahr_doctors.original.html site/index.html
git status --short --branch
git log -3 --oneline --decorate
```

The branch is `s1-words`. Edit only the current S1 text increment, update
`AI_SYNC.md` and `REMOVED_CLAIMS.md`, run the text/class/hash checks, commit,
then `git push origin s1-words`. Do not run performance work or start S2.
