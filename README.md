# Zunahr

Zunahr is a static, English and Bangla introduction for doctors and private
chambers in Bangladesh. The intended address is `https://health.zunahr.com`;
the site has not been publicly launched. The only page routes are `/` and
`/bn/`. Content lives in `content/en.json` and `content/bn.json`;
`node build.mjs` renders both pages into `dist/`.

## Edit, build, and preview

- Edit visible page copy and metadata in the two locale JSON files. Keep their
  nested keys identical; the build checks parity.
- Verified site identity/contact configuration lives in `content/site.json`.
  A verified monitored WhatsApp number is not configured, so the current page
  emits no dead contact link. Do not invent a number or email.
- Run `node build.mjs --production` for a static production build. It checks
  locale parity, required privacy wording, selected claim patterns, local
  assets, route metadata, and text contrast. It preserves existing files in
  `dist/`; older unreferenced build artifacts are not removed.
- Run `node tests/verify.mjs` for generated-output, language, menu-logic,
  contact-link encoding, and security configuration checks.
- `node dev.mjs` serves English at `/` and Bangla at `/bn/`. The current
  founder demo is running at `http://localhost:4173/` and
  `http://localhost:4173/bn/`.
- Bangla copy is a complete draft. Native-speaker review and founder approval
  are required before publication.

The current rendered page has no calculator, workflow tabs, contact modal, or
form. It has no patient-data collection, analytics, third-party tracking, or
browser storage. Its generic WhatsApp message is only emitted after a verified
business number is configured; it contains no patient information.

## Design and assets

The generated architecture adopts the approved S1 visual reference and dark
visual direction documented in `AI_SYNC.md` and `BRAND.md`: black and graphite
surfaces, cyan-teal accents, fluid hero gradients and editorial hairlines,
self-hosted fonts, and responsive logo assets. There are no runtime font-CDN or
other third-party asset requests. Font source links, subsets, and OFL licences
are in `FONTS.md`. The original and S1 HTML remain preserved references and are
not deployment sources.

## Key files

| Path | Purpose |
| --- | --- |
| `content/en.json`, `content/bn.json` | Localized copy and metadata |
| `content/site.json` | Site identity and verified contact configuration |
| `src/partials/` | Static page sections and accessible navigation |
| `src/css/tokens.css`, `src/css/base.css` | Layer order, design tokens, typography, and shared rules |
| `src/css/components/` | Handwritten CSS, one file per component |
| `src/js/app.js` | Responsive navigation behavior only |
| `assets/fonts/` | Subset WOFF2 assets and font licences |
| `assets/img/` | Logo, icons, and static grain texture |
| `build.mjs`, `build/` | Build, content validation, and page rendering |
| `dev.mjs` | Dependency-free local preview server |
| `tests/verify.mjs` | Generated-output assertions |
| `dist/` | Generated static output; do not edit by hand |
| `AI_SYNC.md` | Current project state, reference analysis, and verification |
| `REMOVED_CLAIMS.md` | Audit list of removed reference claims |
| `REVIEW.md` | Historical Bengali strings and pending native review reference |

Do not deploy `dist/` until contact, founder/company facts, privacy wording,
Bangla review, visual/accessibility checks, production setup, and deployment
authorization are complete. A successful static build is not launch approval.
