# Zunahr

Zunahr is a static, English and Bangla introduction for doctors, published at
`https://doctor.zunahr.com`. The only page routes are `/` and `/bn/`. Content
lives in `content/en.json` and `content/bn.json`; `node build.mjs` renders both
pages into `dist/`.

## Edit, build, and preview

- Edit visible page copy and metadata in the two locale JSON files. Keep their
  nested keys identical; the build checks parity.
- Verified facts and contact placeholders live in `content/site.json`.
  Replace phone, WhatsApp, email, and founder-role placeholders only with
  verified details. Leave registration blank unless it exists.
- Run `node build.mjs` for a local build. The build checks restricted copy,
  locale parity, contrast, script characters, and page weight. It does not
  delete files already in `dist/`.
- Run `node dev.mjs` and open `http://localhost:4173/` to preview English;
  open `http://localhost:4173/bn/` for Bangla.
- `node build.mjs --production` intentionally fails until the contact and
  founder-role placeholders have been replaced with verified values.
- Bangla copy is a draft. Review every Bengali string in `REVIEW.md` with a
  native speaker before launch.

The calculator runs in the browser on values entered by the visitor. The
contact form constructs a WhatsApp link locally; the site does not store or
send form fields. Do not collect patient data, add analytics, or add unverified
claims.

## Design and assets

The site adopts the dark visual direction documented in `AI_SYNC.md` and
`BRAND.md`: black and graphite surfaces, cyan-teal accents, the reference's
fluid hero gradients and editorial hairlines, self-hosted fonts, and static
responsive logo assets. There are no runtime font-CDN or other third-party
asset requests. Font source links, subsets, and OFL licences are in
`FONTS.md`.

## Key files

| Path | Purpose |
| --- | --- |
| `content/en.json`, `content/bn.json` | Localized copy and metadata |
| `content/site.json` | Site identity and unresolved contact/founder details |
| `src/partials/` | Static page sections and accessible form markup |
| `src/css/tokens.css`, `src/css/base.css` | Layer order, design tokens, typography, and shared rules |
| `src/css/components/` | Handwritten CSS, one file per component |
| `src/js/app.js` | Client-only calculator and WhatsApp form behavior |
| `assets/fonts/` | Subset WOFF2 assets and font licences |
| `assets/img/` | Logo, icons, and static grain texture |
| `build.mjs`, `build/` | Build, content validation, and page rendering |
| `dev.mjs` | Dependency-free local preview server |
| `dist/` | Generated static output; do not edit by hand |
| `AI_SYNC.md` | Current project state, reference analysis, and verification |
| `REMOVED_CLAIMS.md` | Audit list of removed reference claims |
| `REVIEW.md` | Bengali strings pending native review |

Deploy `dist/` only after all placeholders are resolved, the production build
passes, and the Bangla review is complete.
