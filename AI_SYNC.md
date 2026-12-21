# Zunahr health-site sync

Last updated: 2026-12-21

## Current stage

**Stage S0, Step 1 — read-only audit: complete. STOP here.** D1–D4 responses
have been received; D5–D6 are deferred. S1 remains unstarted. The local Git
baseline is committed and tagged; `main` and `s0-baseline` were pushed to
`origin` after the user's instruction. No build, source edit, move, formatting,
or deletion was performed for this Git setup task.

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
  `d5bf7bf84b832dc616ef62f6d793bce7d3f0879fbb5598dad0328bae230efae4`.
- Ordered class attributes: 273 in each file and identical; newline-joined list
  SHA-256
  `814cb2de16ee74d5ec03bc6c5cb586a853552c9e910fc5d665fc82c83b2f82c3`.
  Parsed element order, inline styles, and SVG path attributes also match.
- Do not confuse the previous text adaptation with S0: the existing adapted
  copy is unchanged during this audit. Its text-masked screenshot comparison
  failed the 0.5% target (observed range 33.6763%–50.0036%).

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

- D1 implementation: user selected `health.zunahr.com`; existing files still
  use `doctor.zunahr.com` because no source migration was authorized.
- WhatsApp/phone and email are `[placeholder]`; no values may be invented.
- Founder roles, bios and photos are absent; generated copy exposes `[Role]` /
  `[ভূমিকা]` placeholders.
- “Free for a trial period” / “free trial” is present but not established by
  the plan. D3 describes a free conversation followed by a written proposal.
- Data handling/legal statements need founder verification (D6). The required
  private-patient-data reminder is absent.
- Bangla copy is draft; `REVIEW.md` has 202 entries awaiting native review.
- Live DNS, HTTPS, redirects, console-level browser errors, and recovery of
  serial-slip/old-font files cannot be confirmed.

## Decision responses

| ID | Response | Status/evidence |
| --- | --- | --- |
| D1 | `health.zunahr.com` | Decided. Existing source still uses `doctor.zunahr.com`; no migration performed. Git now exists locally; domain migration still awaits S1 authorization. |
| D2 | Accept plan default hero copy | Decided. Existing supporting copy has not been changed. |
| D3 | Do not show a price | Decided. |
| D4 | WhatsApp only | Decided. Existing UI has not been changed. |
| D5 | Defer; no verified roles, bios, or photos to provide yet | Deferred. Do not invent founder details. |
| D6 | Not yet verified; defer | Deferred. Do not make or broaden data/legal claims. |

## Next step — not started

Do not start S1. The user explicitly prohibited it. D5–D6 remain deferred.
The local S0 baseline is committed and tagged; domain migration still awaits
S1 authorization. Wait for a new explicit instruction before changing source
or build output.

## Exact commands for the next session

```sh
cd /home/mashhud/Documents/Zunahr
pdftotext -layout /home/mashhud/Downloads/ZUNAHR_HEALTH_SITE_PLAN_v3.md.pdf -
sha256sum design/original/zunahr_doctors.original.html site/index.html
git status --short --branch
```

Use `git status --short --branch` to confirm the tree is clean. Do not run a
build or edit source while S1 is prohibited.
