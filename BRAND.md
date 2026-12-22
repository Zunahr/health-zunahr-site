# Zunahr visual direction

## Palette and type

| Token | Value | Use |
| --- | --- | --- |
| `--black` | `#000000` | Page base |
| `--graphite` | `#161617` | Alternating section surfaces |
| `--graphite-light` | `#202123` | Component edge tone |
| `--cyan` | `#008B9B` | Brand accent, rules, and controls |
| `--cyan-light` | `#70DCE3` | Accessible accent text |
| `--text` | `#F5F5F7` | Primary text |
| `--text-muted` | `#C9C9CE` | Secondary text |

- Body: Plus Jakarta Sans 400; headings use 600 and 800.
- Technical labels and numerals: JetBrains Mono 500.
- Bangla: Anek Bangla 400 and 600; body size is one pixel larger with 1.75
  line-height.
- Base body is 18 px with 1.6 line-height. Labels do not fall below 15 px.

## Surfaces and components

- Use the reference's black hero field with its teal/amber radial fluid
  gradients and pre-composed radial ribbon glow. Do not use blur filters.
- Use the reference's subtle editorial hairlines to separate content.
- Use a small, static SVG grain at low opacity. No blend mode is used.
- Keep other sections black or graphite; avoid adding gradient surfaces not
  present in the reference.
- Use the supplied mark and wordmark artwork with responsive `srcset`, intrinsic
  dimensions, and preserved proportions.
- Keep focus indicators visible, motion reduced when requested by the user,
  and text/link contrast above the checked minimums.

## Content and implementation boundary (updated 2026-12-22)

- The initial audience is doctors and private-chamber decision-makers in
  Bangladesh. Do not narrow the brand permanently to one city or specialty.
- Describe the approved operational-improvement approach: understand an
  existing chamber process, identify a genuine difficulty, discuss an
  appropriate improvement, and agree a bounded scope and deliverables.
- Do not publish a fixed package, public price, guaranteed result, unverified
  customer evidence, credentials, founder details, or trial offer.
- Do not collect patient information. Warn visitors not to send patient names,
  phone numbers, records, prescriptions, diagnoses, clinical details, or other
  identifying information. Describe WhatsApp and email as external services
  without unsupported privacy guarantees.
- The calculator, workflow tabs, and contact modal are not part of the
  canonical rendered launch page. Keep their historical source files intact;
  do not add them to the build without a new approved decision.
- English and Bangla are both launch content. Bangla translation is drafted
  but requires native-speaker review before publication.
- Contact is not active until a verified monitored business WhatsApp number is
  configured. Do not substitute guessed values or an unverified email.
