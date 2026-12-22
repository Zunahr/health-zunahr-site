# Zunahr Current-State Codebase Audit

**Audit date:** 2026-12-21  
**Repository:** `/home/mashhud/Documents/Zunahr`  
**Mode:** Read-only static audit. One local preview-server start was attempted; the environment denied its listen operation.  
**Strategic reference:** `ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md`, version 1.1

## 1. Executive summary

The project contains two different website implementations:

1. `site/index.html` is the frozen-design copy edited for English S1. It contains inline HTML, CSS, JavaScript, a client-side English/Bangla switch, and its own modal and calculator. It is **not** an input to the current build and is **not** served by `dev.mjs`.
2. `src/`, `content/`, `build.mjs`, and `build/` form a separate JSON-driven static site. They generate `dist/index.html` and `dist/bn/index.html`; `dev.mjs` serves that generated directory. The checked-in generated pages still contain pre-S1 copy and placeholders. The source JSON retains trial and data-handling claims that the English S1 copy removed from `site/index.html`.

This split is the principal current-state risk: a developer previewing through the documented server sees `dist/`, not the edited S1 frozen-design file. The server could not be started in this environment (`listen EPERM` on `127.0.0.1:4173`), so route conclusions below are based on static server and output inspection rather than a successful HTTP session.

The initial referral journey is represented in page copy and sections, but readiness is not established. Contact details are placeholders; founder role/bio content is incomplete; the generated contact route cannot pass its phone-number check; and the generated pages do not include the private-patient-data warning found in the frozen-copy contact paragraph. Bangla is present in both implementations but is draft/unreviewed and includes older trial and privacy wording. No customer-validation evidence, case studies, research resources, measurement integration, hosting configuration, or live-domain verification was found in the project.

The preserved design file is unchanged relative to its recorded SHA-256. Tracked files were clean at audit start. Two files were already untracked: the Goal 1 specification and an 85-byte `package-lock.json`; neither was modified. The only file created by this audit is this report.

## 2. Verified repository state

### 2.1 Git state

- Current branch: `s1-words`.
- HEAD: `0f48f6560eb5ac6c26877dc1d9b931253394742b` (`S1 sync: record final copy verification`).
- Local branch refs: `main` at `601009c` and `s1-words` at `0f48f65`. Local `origin/main` and `origin/s1-words` tracking refs point to those same commits. The `s0-baseline` tag points to `6ce5128`.
- The relevant S1 history has separate commits for hero, service, workflow, calculator, contact, footer, final copy, and sync documentation. Relative to `main`, the committed S1 file changes are `AI_SYNC.md`, `REMOVED_CLAIMS.md`, and `site/index.html`.
- At audit start, no tracked file had staged or unstaged changes. The worktree had two untracked files: `ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md` and `package-lock.json`. The screenshot tree is ignored by `.gitignore`.
- `origin` is configured as `https://github.com/Zunahr/health-zunahr-site.git`. No live remote query was made in this audit; local tracking refs do not independently prove present remote state.
- Three internal `refs/agents/.../checkpoints/turn/*` refs exist. They are not branches shown by `git branch -a`.

### 2.2 Protected and untracked files

| File | Verified state |
| --- | --- |
| `design/original/zunahr_doctors.original.html` | Mode `0444`, 854,491 bytes, SHA-256 `16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56`, matching the handoff’s recorded hash. |
| `site/index.html` | 100,585 bytes, SHA-256 `1bc0ac8ac0cfa7e14326499f95a06b6c23416df4e2b1fecb56b0f6c0517fe4b1`, matching `AI_SYNC.md`. |
| `design/zunahr_doctors.html` | Absent. The preserved original is under `design/original/`; the required historical path cannot be verified. |
| `ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md` | Untracked Goal 1 document, version 1.1, 43,512 bytes at audit start. Read as the approved strategic reference; not modified. |
| `package-lock.json` | Untracked, 85 bytes, SHA-256 `ddd1716e9e996055fbcd477684724edf78f6b6d97c7fa660556db57198582f16`. It names the project, has `lockfileVersion: 3`, and an empty `packages` object. There is no `package.json`; therefore it has no manifest to lock and records no dependencies. Its origin and intended use are unknown. It was not modified. |

### 2.3 Handoff and planning document state

- `AI_SYNC.md` is the latest S1 handoff, but its “S1 complete”/Bangla-deferred description conflicts with Goal 1 v1.1, which retains English-first-then-Bangla as an S1 requirement. AI_SYNC itself says final screenshot proof is unverified. Its description of the S1 edit location (`site/index.html`) is correct, but it does not explain that the documented generated preview serves another implementation.
- `REMOVED_CLAIMS.md` records removed reference claim categories and English S1 copy changes. It does not establish that the separate `content/en.json` and `content/bn.json` or generated `dist/` were updated.
- `CURRENT_STATE.md` is a 1,790-line S0 snapshot. It contains useful historical inventories, but some state claims are stale: it says the directory had no Git repository, S1 had not started, and the old working-copy hash differed from today’s. Treat it as historical evidence, not current status.
- `README.md`, `BRAND.md`, `CHECKLIST.md`, and `FONTS.md` describe the generated `dist/` implementation and its older doctor-domain, placeholder, and launch assumptions. The checklist remains unchecked. README directs preview through `dev.mjs`, which serves `dist/`.
- The root Markdown plan `ZUNAHR_HEALTH_SITE_PLAN_v3.md` is absent. The available source is `/home/mashhud/Downloads/ZUNAHR_HEALTH_SITE_PLAN_v3.md.pdf`; its 151 extracted lines were inspected. That earlier plan contains S0–S5 and D1–D6 history. Goal 1 v1.1 is the strategic reference for this audit and takes precedence where the older plan differs.
- `REVIEW.md` contains 202 Bangla review rows; all 202 are marked “Needs native review.”

The old health-site plan and handoff record a `health.zunahr.com` selection for the frozen-copy visible text, while `content/site.json`, generated canonicals, sitemap, and README use `doctor.zunahr.com`. Goal 1 does not specify a final domain. Actual DNS, redirects, HTTPS, and live route behaviour were not verified.

## 3. Complete file inventory

The project tree contained 105 tracked regular files, two untracked regular files, and 98 ignored screenshot PNGs (205 files total, excluding `.git` internals). The `.agents/`, `.aws/`, and `.codex/` directories contained no regular files. File purpose and classification are shown below; file sizes are bytes. “Generated” means checked-in output, not proof that its source currently regenerates it exactly.

### 3.1 Documentation and planning

| Path | Bytes | Type / purpose | Git state |
| --- | ---: | --- | --- |
| `.gitignore` | 43 | Git ignore configuration; excludes screenshots, logs, OS metadata, and `node_modules`. | Tracked |
| `AI_SYNC.md` | 10,571 | S1 handoff and verification claims. | Tracked |
| `BRAND.md` | 1,847 | Visual, typography, and content guidance for the generated version. | Tracked |
| `CHECKLIST.md` | 1,139 | Pre-launch checklist; items remain unchecked. | Tracked |
| `CURRENT_STATE.md` | 160,447 | Historical S0 audit with inventories and string dumps; stale state assertions noted above. | Tracked |
| `FONTS.md` | 4,876 | Font sources, licensing, and historical generation commands. | Tracked |
| `README.md` | 2,971 | Project, build, and preview instructions. | Tracked |
| `REMOVED_CLAIMS.md` | 7,279 | Removed-claim register and S1 English copy notes. | Tracked |
| `REVIEW.md` | 32,832 | Bangla copy inventory for native review; 202 pending rows. | Tracked |
| `ZUNAHR_WEBSITE_TARGET_SPECIFICATION_v1.md` | 43,512 | Approved Goal 1 v1.1 target. | Untracked before audit; unchanged |

The plan PDF is outside the repository under Downloads. No root `.md` version was found.

### 3.2 First-party application, build, and content files

| Path | Bytes | Type / purpose | Status |
| --- | ---: | --- | --- |
| `site/index.html` | 100,585 | Frozen-design working copy with markup, inline style, six script blocks, and English/Bangla switch. | Source artifact; not a build input or served by `dev.mjs` |
| `design/original/zunahr_doctors.original.html` | 854,491 | Protected visual reference with legacy copy and inline scripts. | Preserved reference; not in generated route tree |
| `build.mjs` | 10,787 | Locale validation, page generation, static claim checks, output writes, and page-weight calculation. | Build source; writes `dist/` |
| `build/assets.mjs` | 4,595 | Asset copy, CSS concatenation/minification/hash, font rules, and image groups. | Build source |
| `build/render-page.mjs` | 4,658 | HTML escaping, partial rendering, image markup, and page assembly. | Build source |
| `dev.mjs` | 1,947 | Dependency-free static file server rooted at `dist/`. | Preview source; bind was blocked in this environment |
| `content/en.json` | 3,630 | English generated-site copy and metadata; retains older trial/privacy language. | Build content |
| `content/bn.json` | 6,750 | Bangla generated-site copy and metadata; draft/unreviewed, with older trial/privacy language. | Build content |
| `content/site.json` | 355 | Domain and company/contact/founder configuration. Contact fields are placeholders; founder details are incomplete. Values containing personal/contact information are redacted in this report. | Build configuration |
| `src/js/app.js` | 2,427 | Generated-site calculator and modal/WhatsApp behaviour. | First-party client source |
| `src/partials/calculator.html` | 1,771 | Calculator controls, output, and explanatory text. | Rendered partial |
| `src/partials/contact.html` | 634 | Contact section and displayed contact details. | Rendered partial |
| `src/partials/footer.html` | 168 | Footer. | Rendered partial |
| `src/partials/head.html` | 1,036 | Title, description, canonical, alternates, asset links, and Open Graph basics. | Rendered partial |
| `src/partials/header.html` | 674 | Header navigation and locale link. | Rendered partial |
| `src/partials/hero.html` | 839 | Hero, CTAs, three-step summary, and mark. | Rendered partial |
| `src/partials/how.html` | 274 | Process section. | Rendered partial |
| `src/partials/jsonld.html` | 60 | JSON-LD template. | Present but not included by `makePage`; not rendered |
| `src/partials/modal.html` | 1,297 | Native dialog and short contact form. | Rendered partial |
| `src/partials/privacy.html` | 300 | Patient-data/privacy copy section. | Rendered partial; claims require practice verification |
| `src/partials/team.html` | 260 | Founder card partial. | Present but not included by `makePage`; founders are assembled in code |
| `src/partials/what.html` | 627 | Three service/problem cards. | Rendered partial |
| `src/partials/who.html` | 176 | Founder section using generated markup. | Rendered partial |

### 3.3 First-party CSS, font, image, and configuration files

| Path set / exact members | Bytes | Type / purpose | Status |
| --- | ---: | --- | --- |
| `src/css/tokens.css` | 1,646 | CSS layers, variables, typography, palette, layout dimensions. | First-party CSS source |
| `src/css/base.css` | 2,810 | Reset, base typography, layout, focus, Bangla overrides, reduced motion, print styles. | First-party CSS source |
| `src/css/components/button.css` | 857 | Buttons and small-screen width rule. | First-party CSS source |
| `src/css/components/calculator.css` | 2,546 | Calculator layout and controls. | First-party CSS source |
| `src/css/components/footer.css` | 1,296 | Contact/footer layout. | First-party CSS source |
| `src/css/components/header.css` | 1,518 | Sticky header, nav, and locale link. | First-party CSS source |
| `src/css/components/hero.css` | 2,183 | Hero gradient, grain, content, and responsive rules. | First-party CSS source |
| `src/css/components/modal.css` | 1,840 | Dialog, form, errors, and responsive rules. | First-party CSS source |
| `src/css/components/note.css` | 445 | Privacy/data note styles. | First-party CSS source |
| `src/css/components/steps.css` | 1,369 | Hero steps and process summary styles. | First-party CSS source |
| `src/css/components/team.css` | 713 | Founder/person display styles. | First-party CSS source |
| `assets/fonts/AnekBangla-Bengali-400.woff2` | 54,540 | Anek Bangla Bengali subset, regular. | First-party design asset |
| `assets/fonts/AnekBangla-Bengali-600.woff2` | 55,392 | Anek Bangla Bengali subset, semibold. | First-party design asset |
| `assets/fonts/AnekBangla-Latin-400.woff2` | 17,812 | Anek Bangla Latin subset, regular. | First-party design asset |
| `assets/fonts/AnekBangla-Latin-600.woff2` | 17,808 | Anek Bangla Latin subset, semibold. | First-party design asset |
| `assets/fonts/JetBrainsMono-Latin-500.woff2` | 20,896 | JetBrains Mono Latin subset. | First-party design asset |
| `assets/fonts/PlusJakartaSans-Latin-400.woff2` | 13,824 | Plus Jakarta Sans Latin subset, regular. | First-party design asset |
| `assets/fonts/PlusJakartaSans-Latin-600.woff2` | 14,312 | Plus Jakarta Sans Latin subset, semibold. | First-party design asset |
| `assets/fonts/PlusJakartaSans-Latin-800.woff2` | 14,000 | Plus Jakarta Sans Latin subset, extra bold. | First-party design asset |
| `assets/fonts/OFL-Anek-Bangla.txt` | 4,379 | Font licence. | Licence asset |
| `assets/fonts/OFL-JetBrains-Mono.txt` | 4,399 | Font licence. | Licence asset |
| `assets/fonts/OFL-Plus-Jakarta-Sans.txt` | 4,402 | Font licence. | Licence asset |
| `assets/img/film-grain.svg` | 1,578 | Grain texture used by generated CSS. | First-party design asset |
| `assets/img/icons/apple-touch-icon-180.png` | 11,261 | 180×180 icon. | First-party design asset |
| `assets/img/icons/favicon-32.png` | 1,137 | 32×32 favicon. | First-party design asset |
| `assets/img/icons/icon-192.png` | 12,374 | 192×192 manifest icon. | First-party design asset |
| `assets/img/icons/icon-512.png` | 67,139 | 512×512 manifest icon. | First-party design asset |
| `assets/img/mark/zunahr-mark-128.webp` | 3,966 | Responsive mark variant. | First-party design asset |
| `assets/img/mark/zunahr-mark-256.webp` | 10,260 | Responsive mark variant. | First-party design asset |
| `assets/img/mark/zunahr-mark-512.webp` | 24,972 | Responsive mark variant. | First-party design asset |
| `assets/img/mark/zunahr-mark.webp` | 140,342 | Large mark used by the frozen-copy HTML. | First-party design asset |
| `assets/img/social/og-1200x630.jpg` | 38,535 | Social preview image candidate; not referenced by generated metadata. | First-party design asset; currently unused by page head |
| `assets/img/wordmark/zunahr-wordmark-320.webp` | 12,458 | Responsive wordmark variant. | First-party design asset |
| `assets/img/wordmark/zunahr-wordmark-640.webp` | 31,844 | Responsive wordmark variant. | First-party design asset |
| `assets/img/wordmark/zunahr-wordmark-960.webp` | 55,166 | Responsive wordmark variant. | First-party design asset |
| `public/_headers` | 108 | Static-host header rules: immutable cache for hashed assets and short cache for other paths. | Deployment configuration candidate |
| `public/robots.txt` | 69 | Allows all crawlers and templates a sitemap host. | Deployment input |
| `public/site.webmanifest` | 172 | Web app metadata; build fills icon list. | Deployment input |

### 3.4 Generated files and ignored screenshots

| Path / members | Bytes | Type / purpose | Git state |
| --- | ---: | --- | --- |
| `dist/index.html` | 10,243 | Generated English page. | Tracked generated output |
| `dist/bn/index.html` | 13,690 | Generated Bangla page. | Tracked generated output |
| `dist/assets/app.js` | 2,427 | Copy of `src/js/app.js`; SHA-256 matches the source. | Tracked generated output |
| `dist/assets/app.3493ef77697c.css` | 15,225 | CSS referenced by both generated pages. | Tracked generated output |
| `dist/assets/app.0253319e5823.css`, `app.7314ac069f76.css`, `app.976f4fcf7748.css`, `app.bc8eb5b01aa0.css` | 11,057; 10,583; 10,432; 11,076, respectively | Four CSS files not referenced by either current HTML page. `build.mjs` does not remove old `dist` files, so these are stale/unreferenced generated artifacts. | Tracked generated output |
| `dist/assets/fonts/` | 11 files, same byte sizes as source font/licence files above | Copied WOFF2 and licence files. | Tracked generated output |
| `dist/assets/img/film-grain.svg` | 1,578 | Generated CSS background asset. | Tracked generated output |
| `dist/assets/img/icons/apple-touch-icon-180.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png` | 11,261; 1,137; 12,374; 67,139 | Generated icons. | Tracked generated output |
| `dist/assets/img/mark/zunahr-mark-128.webp`, `-256.webp`, `-512.webp` | 3,966; 10,260; 24,972 | Responsive mark assets. | Tracked generated output |
| `dist/assets/img/wordmark/zunahr-wordmark-320.webp`, `-640.webp`, `-960.webp` | 12,458; 31,844; 55,166 | Responsive wordmark assets. | Tracked generated output |
| `dist/assets/img/social/og-1200x630.jpg` | 38,535 | Copied social image, not linked from the page head. | Tracked generated output |
| `dist/_headers`, `dist/robots.txt`, `dist/site.webmanifest`, `dist/sitemap.xml` | 108; 71; 396; 740 | Generated/deployment metadata. | Tracked generated output |
| `screenshots/baseline/{bn,en}-{390,1280}-{calc-default,calc-max,calc-min,full,modal,tab-A,tab-B,tab-C}.png` | 32 files; 44,691,960 total | Ignored historical baseline captures (two locales × two widths × eight states). | Ignored |
| `screenshots/after/{bn,en}-{390,1280}-{calc-default,calc-max,calc-min,full,modal,tab-A,tab-B,tab-C}.png` | 32 files; 44,999,817 total | Ignored after captures in the same state naming pattern. | Ignored |
| Root `screenshots/`: `bn-1280-dark.png`, `bn-1280-light.png`, `bn-390-dark.png`, `bn-390-light.png`, `en-1280-dark.png`, `en-1280-light.png`, `en-390-dark.png`, `en-390-light.png`, `en-390.png` | 9 files; 942,117 total | Older individual screenshots. | Ignored |
| `screenshots/s1/`: `after-hero-1280.png`, `after-hero-390.png`, `after-what-1280.png`, `after-what-390.png`, `after-what-final-1280.png`, `after-what-final-390.png`, `original-1280-run1.png`, `original-1280-run2.png`, `original-390-run1.png`, `original-390-run2.png`, `original-final-masked-390-viewport.png`, `original-final-masked-390.png`, `original-final-masked-390b.png`, `original-no-grain-390-a.png`, `original-no-grain-390-b.png`, `original-same-doc-390-a.png`, `original-same-doc-390-b.png`, `original-stable-1280-run1.png`, `original-stable-1280-run2.png`, `original-stable-390-run1.png`, `original-stable-390-run2.png`, `original-static-1280-a.png`, `original-static-1280-b.png`, `original-static-390-a.png`, `original-static-390-b.png` | 25 files; 18,973,718 total | Ignored screenshot experiments and captures; their provenance and validity are not re-established by this audit. | Ignored |
| `package-lock.json` | 85 | Empty npm lockfile without a package manifest. | Untracked; unchanged |

All 98 screenshot files are PNGs and total 109,607,612 bytes. Their presence is not evidence of a successful current visual comparison. `.gitignore` excludes the whole `screenshots/` directory.

## 4. Website architecture and routes

### 4.1 Generated site served by the preview server

`build.mjs:50-64` declares two output paths: `index.html` for locale `en` at `/`, and `bn/index.html` for locale `bn` at `/bn/`. `build/render-page.mjs:82-90` assembles the same one-page section sequence for each locale. `dev.mjs:6-8,22-43` serves files only from `dist/`; a blank path or a trailing-slash path maps to `index.html`. There is no client-side router or server-side application routing.

| URL/path | Actual local-file basis | Main content / state | Reachability / status |
| --- | --- | --- | --- |
| `/` | `dist/index.html` | English single page: hero; three “what” cards; process; missed-appointment arithmetic calculator; privacy/data section; team section; contact; modal; footer. | Declared route. Runtime GET was not confirmed because the server bind was denied. |
| `/bn/` | `dist/bn/index.html` | Bangla counterpart, separate rendered HTML, same structural sections and client JS. | Declared route; same runtime limitation. |
| `/index.html` | `dist/index.html` | Same English output as `/`. | Static file path by server code. |
| `/bn/index.html` | `dist/bn/index.html` | Same Bangla output as `/bn/`. | Static file path by server code. |
| `/bn` (without trailing slash) | No `dist/bn` file; server does not redirect directories | None. | Inferred 404 from path mapping; not runtime-tested. |
| Other files under `dist/` | Assets and metadata | CSS, JS, WOFF2, images, manifest, robots, sitemap. | Static file paths. |
| `site/index.html` | Standalone source file outside `dist/` | Separate frozen-design English page with in-page EN/BN toggle, workflow tabs, calculator, mobile menu, and custom modal. | Not built or served by `dev.mjs`; no configured route references it. |
| `design/original/zunahr_doctors.original.html` | Preserved reference file | Original design and legacy demonstration content. | Not part of generated routes. |

Generated-page navigation links are fragment links to `#what`, `#how`, `#calculator`, `#who`, and `#contact`; the logo links to `#top`. Static parsing found no missing fragment targets in either `dist` page. The language link changes between `/` and `/bn/`. These are actual links in HTML, but their successful HTTP behaviour was not browser-tested. The modal is an interactive state, not a separate URL.

The frozen copy has in-page language state and reads `?lang=en|bn` plus `localStorage`; it is a distinct alternative implementation, not another route in the documented server. It also includes a `mailto:` link. The two implementations are duplicate/alternative versions with different content, form fields, scripts, CSS systems, contact behavior, and metadata.

### 4.2 Launch versus future use

There are no resource, research, case-study, comparison, or sector-specific pages in the generated routes. The calculator is the only obvious self-service interactive tool. The two locale one-pagers are implementation content, not evidence that the Goal 1 mature resource architecture exists. Whether the local generated version is currently deployed or intended to launch is unknown; no deployment configuration or live check establishes that.

## 5. Complete first-party function inventory

All first-party JavaScript-bearing application files were inspected: `site/index.html`, the preserved reference HTML, `src/js/app.js`, `build.mjs`, `build/assets.mjs`, `build/render-page.mjs`, and `dev.mjs`. `dist/assets/app.js` is byte-identical to `src/js/app.js`; generated HTML has no additional independent inline application logic. Inline event attributes in `site/index.html` are included below. The preserved reference contains the same interaction families; its workflow and language string data differ from the S1 working copy.

“Implemented” below means source logic is present and statically coherent, not browser-confirmed. No browser runtime, console, accessibility, or external-contact test was completed.

### 5.1 Generated client application — `src/js/app.js`

| Function / lines | Purpose, inputs, output and state | Trigger / side effect / status |
| --- | --- | --- |
| `formatNumber(value)` (`1-4`) | Formats a number with `Intl.NumberFormat`; locale reads `document.documentElement.lang`; returns formatted text. | Called by calculator. No storage/network. Implemented; not browser-tested. |
| `updateCalculator()` (`10-23`) | Reads three slider values; clamps missed visits to patient count; computes missed visits × 4.3 × visit fee; writes output nodes. | Initial call and `input` listeners at `25`. DOM-only. IDs are present in generated markup. Formula is arithmetic, not a recovery forecast. |
| Slider `forEach` callback (`25`) | Attaches `updateCalculator` to each of three range controls. | Initialization. Depends on all three selectors existing. |
| Modal open callback (`32-36`) | Hides prior error and calls `modal.showModal()`. | Click on each `[data-open-modal]` button. Native dialog API; runtime support not checked. |
| Close callback (`38`) | Calls `modal.close()`. | Close button click. |
| Backdrop callback (`39-41`) | Closes only when the dialog itself is the click target. | Dialog click. |
| Form submit callback (`42-61`) | Prevents ordinary submit; reads name, phone, specialty, free-text headache; requires the configured WhatsApp value to match 8–15 digits; constructs a `wa.me` URL with encoded message; opens a new tab and clears `opener`, or navigates current page if blocked. | Form submit. No API/backend/storage. Current configured number is a placeholder, so static logic takes the unavailable-error branch and does not send fields to WhatsApp. The visitor can enter sensitive text in the free-text field; the form has no field-level warning against patient data. |

### 5.2 Frozen-copy and reference inline JavaScript — `site/index.html:1003-1458`; reference code at corresponding range

| Function / lines | Purpose, inputs, output and state | Trigger / side effect / status |
| --- | --- | --- |
| `toBn(v)` and digit callback (`1007`) | Converts Western digits in a string to Bengali digits. | Used by calculator output. No external effect. |
| `fmtNum(n)` (`1008`) | Locale-formats numbers based on `LANG`. | Used by calculator. |
| Mobile button callback (`1014-1016`) / `closeMobileMenu()` (`1018-1020`) | Toggles or closes `#mobileMenu`. | Click listeners and inline `onclick` on mobile links. DOM-only. |
| Hero mousemove callback (`1026-1031`) | Calculates pointer offset and applies transform to `#heroAura`. | Pointer movement over hero. Visual side effect. |
| `initSilkCanvas()` IIFE (`1034-1105`), `resizeCanvas()` (`1043-1053`), parent mousemove callback (`1058-1061`), `drawSilkMesh()` (`1063-1104`), strand callback (`1074-1099`) | Intended canvas sizing, pointer tracking, and animated ribbon drawing. | IIFE returns immediately because `#silkRibbonCanvas` is absent from markup; nested resize/draw/listener logic is unreachable. The callback code is present but inactive. |
| `switchWorkflowTab(tabKey)` (`1162-1198`), tab-button callback (`1168-1176`), step render callback (`1182-1197`) | Reads `workflowData` or `workflowDataBn`, changes selected ARIA/class state, title/badge, and renders three cards. `currentTab` is updated. | Tab `onclick`; also language changes. Uses `innerHTML` with source-authored constant strings, not form input. English data is S1 copy; Bangla data retains older trial/privacy statements. |
| `recalculateROI()` (`1208-1228`) | Reads three sliders; computes monthly/yearly missed-visit arithmetic and labels; writes DOM outputs. | Initial call, `input` listeners (`1230-1232`), and language switch. No network/storage. Output IDs retain older “growth/lift/hours” names although current copy uses values/visits. |
| `openAuditModal()` / `closeAuditModal()` (`1240-1250`) | Switches hidden classes and body overflow for form/success modal views. | Inline CTA handlers and close button. No dialog semantics/focus management visible in this custom hidden-container pattern; browser behavior unverified. |
| Modal click and Escape callbacks (`1252-1262`) | Close the modal on backdrop click or Escape. | DOM events. |
| `handleAuditSubmit(event)` (`1266-1286`) | Reads name, email, specialty, priority; encodes them into a WhatsApp message; opens `wa.me`; updates success view. | Inline form `onsubmit`. Current WhatsApp value and email link are placeholders. Includes email in the message; no site backend or local storage for form fields. Error handling for failed `window.open` is absent. |
| `norm(x)` / `trBn(x)` (`1295-1296`) | Normalizes text and looks up an English string in `I18N_BN`. | `trBn` is defined but has no call site; translation is performed directly in `translateDOM`. |
| `translateDOM()` (`1304-1342`) and callbacks (`1306-1339`) | Walks text nodes and selected attributes; swaps matching strings using `I18N_BN`/`I18N_ATTR_BN`; stores originals in WeakMaps; swaps title and description. | Called by language setter. Current S1 edits and old dictionary keys do not align for multiple strings, leaving content untranslated; stale keys include old trial/privacy copy. No network. |
| `setLang(l,persist)` (`1344-1353`), locale-button callback (`1355`) | Sets `LANG` and `html.lang`, calls translation/workflow/calculator updates, sets `aria-pressed`, dispatches resize; may persist locale. | Language button and initialization. `localStorage` key is `zunahr-lang`; exceptions are caught. |
| `initLang()` IIFE (`1356-1362`) | Reads stored locale or URL query; applies Bangla if requested. | Startup. Reads `localStorage` and `location.search`. |
| Flow-field IIFE (`1367-1379`) and `update()` (`1370-1375`) | Computes scroll progress and moves `#flowField`, exposing progress as `window.__flowP`. | Scroll/resize and startup. Visual side effect. |
| Dot-wave IIFE (`1383-1457`), `resize()` (`1391-1399`), `h(x,y,t)` (`1402-1408`), `frame(ms)` (`1411-1449`), `loop(ms)` (`1451`), callbacks (`1414`, `1454-1455`) | Resizes canvas, computes a wave field, draws dot buckets and palette tint; loops with animation frames; pauses frame drawing when document hidden. | Runs if `#heroDotWave` exists; respects `prefers-reduced-motion` by drawing a fixed frame. `requestAnimationFrame`, resize, visibility events. Not browser-tested. |

The `site/index.html` has inline CTA handlers for modal opening/closing and a form `onsubmit` at lines `381`, `397-401`, `457`, `776`, `886`, `925`, `941`, and `993`. No server submission handler exists. The original reference has corresponding older handlers; it is not included in `dist`.

### 5.3 Build and rendering functions

| Function / file lines | Purpose, inputs and outputs | Side effects / status |
| --- | --- | --- |
| `read(file)`, `json(file)` (`build.mjs:9-10`) | Read root-relative text and parse JSON. | File reads only. |
| `luminance(hex)`, `contrast(foreground,background)` (`build.mjs:27-34`) | Convert color channels and compute contrast ratio. | Build-time checks; only selected token pairs are checked. |
| `listFiles(folder,prefix)` (`build.mjs:129-136`) | Recursively returns sorted output paths. | Reads generated tree. |
| `measurePage(file,html)` (`build.mjs:144-187`) | Finds referenced responsive images/assets/fonts/CSS, totals static page weight, throws at configured 250 KB threshold. | Reads output files. Run only during build; not run in this audit. |
| Build callbacks (`build.mjs:17-19,28-34,55-64,70-78,94-120,131-135,147-189`) | Key-set filters, channel maps, sort/find callbacks, page loop, validators, script check, and asset dependency selection. | Used by build validations and generated output. Build writes `dist/` at `44-78`; not run because it mutates generated files. |
| `minifyCss(css)` (`build/assets.mjs:35-37`) | Removes comments and whitespace around CSS tokens. | Pure transform. |
| `prepareAssets(root,out,read,exists)` (`build/assets.mjs:39-96`) | Copies available fonts, licences, and images; creates font-face rules; concatenates/minifies CSS and hashes it; copies JS; returns asset groups. | Writes to `dist/assets`; build-only and not run. It does not remove old hashed CSS files. |
| Asset callbacks (`build/assets.mjs:41-74,80-94`) | Filter/map source lists, create font faces, group images, and build icon links. | Internal asset transformation only. |
| `readText`, `fileExists`, `raw`, `leafPaths`, `escapeHtml`, `get`, `renderPartial` (`build/render-page.mjs:4-27`) | Read files; check existence with ENOENT handling; wrap trusted generated markup; recursively enumerate JSON leaves; HTML-escape values; read a partial and substitute values. | File reads; `raw` deliberately bypasses escaping for internally generated markup. |
| `makePage(...)` (`build/render-page.mjs:29-90`) | Creates route/language context, image tags, founder markup, metadata/asset context, renders fixed partial list, and returns full HTML. | Reads partials; does not write itself. Founder names are escaped; role text is a placeholder. |
| `renderPartial` replace callback, helper arrows, founder map, partial map (`build/render-page.mjs:22-26,35-57,87-88`) | Resolve template expressions and produce links/images/people/page sections. | Source-authored values plus escaped content; no network. `jsonld.html` and `team.html` are not in `partialNames`. |
| HTTP request handler (`dev.mjs:22-52`) | Maps URL to a file under `dist`, handles trailing-slash index mapping, checks path prefix, reads bytes, returns static MIME/content length and `nosniff`; returns 400/404/500 paths. | Local file read and HTTP response. Bind denied in audit environment. It does not restrict methods other than omitting body for HEAD. |
| Server-ready callback (`dev.mjs:54-56`) | Logs the local preview URL. | Startup callback. |

## 6. HTML and CSS structure

### 6.1 Structure and reusable patterns

Generated markup is assembled in `src/partials/` and includes one `<h1>` per locale page, a header/nav, `<main>`, labelled sections, calculator controls with `<label>` and `<output>`, a native `<dialog>`, and a footer. The modal has required name, phone, specialty, and free-text fields; no action/method is present because JS intercepts submit. `src/partials/team.html` is not used; founder markup is built in `makePage`. `src/partials/jsonld.html` is not used. The frozen-copy page is a separate monolithic HTML document with a custom modal, script-generated workflow cards, calculator, menu, and inline style.

### 6.2 CSS systems and responsive rules

- Generated source CSS is hand-written and concatenated in a fixed order from `src/css/tokens.css`, `base.css`, and component CSS (`build/assets.mjs:5-10`). It uses CSS layers, custom properties, and component files. Font-face rules are generated from the local WOFF2 manifest (`build/assets.mjs:11-20,70-75`).
- Design tokens include dark/graphite surfaces, cyan accents, text colors, typography families, 18px base text, width/gutter/spacing values, hero gradients, and ribbon glow (`src/css/tokens.css:3-39`).
- Responsive media rules in first-party CSS use maximum widths 900, 800, 760, 560, and 460px across header, calculator, footer, and buttons; the frozen copy also uses Tailwind responsive utilities and inline breakpoints (`src/css/components/*.css`; `site/index.html` inline styles/classes).
- `dist/` contains one CSS hash currently referenced by both pages and four old hashed CSS files not referenced by either page. The build explicitly leaves old output in place (`build.mjs:44`; `build/assets.mjs:75-79`). This is generated-output clutter, not proof those files are currently downloaded.
- Frozen-copy visuals depend on Tailwind’s runtime CDN and an external Google Fonts stylesheet. The generated site uses local CSS/fonts and an SVG grain background.
- Static source indicates visible focus outlines, reduced-motion CSS, and several minimum button dimensions. Actual contrast across all backgrounds, target sizes, focus order, screen-reader behaviour, and responsive rendering have not been browser-tested. The build contains token contrast calculations (`build.mjs:27-42`) but they were not run.

## 7. Data, integrations, and external requests

| Interaction | Trigger and destination | Data / storage | Current state and verification |
| --- | --- | --- | --- |
| Tailwind CDN | Page load of `site/index.html`; `cdn.tailwindcss.com`. | Requests the script; page setup/config runs in browser. | Active in frozen-copy source. Not part of `dist` output. Live request not tested. |
| Google Fonts | Page load of frozen copy; Google Fonts stylesheet and preconnects to font hosts. | Browser requests stylesheet/font resources. | Active in frozen-copy source. Generated site uses local fonts instead. Live requests not tested. |
| WhatsApp | Clicked CTA or valid form submission; `https://wa.me/...`. | Generated form sends entered name, phone, specialty, and free text in an encoded URL; frozen form sends name, email, specialty, and selected priority. | Configured destinations are placeholders. External delivery was not verified. Browser navigation would disclose form fields to WhatsApp if a real destination were configured. |
| Email link | Frozen-copy footer/contact link; `mailto:` with placeholder address. | User’s mail client receives link activation; no site form transmission. | Placeholder; not usable as configured. Generated version displays contact values but does not have a mailto in page markup. |
| LocalStorage | Frozen copy only; `zunahr-lang`. | Stores only selected locale (`en`/`bn`) according to code. | Read/write guarded by `try/catch`; no cookies, SessionStorage, or IndexedDB references found. Not browser-tested. |
| Local images/fonts | Generated HTML and CSS assets. | Same-origin static requests. | Source paths are in `assets/` and copied to `dist/assets/`; no external image URL found in generated page markup. |
| `fetch`, XHR, beacon, WebSocket, EventSource | Searched first-party runtime/build source. | None found. | No API/backend request code identified. |
| Analytics/tracking/consent | Search of source and generated output. | No analytics or cookie-consent mechanism found. | Static finding only; deployment-level scripts cannot be ruled out because hosting config/live site were not audited. |

No authentication, CMS, server-side form integration, or database code is present. The generated contact flow is client-only. The frozen page’s language preference is the only storage call found. The static implementation does not validate whether actual privacy statements match real operational practice.

## 8. Content and translations

- `content/en.json` and `content/bn.json` each have 73 leaf keys and the same nested key set. Key parity does not prove natural translation or factual accuracy.
- `content/site.json` contains phone, WhatsApp, and email placeholders, an older `doctor.zunahr.com` domain, three founder records, and empty/incomplete non-required fields. Personal names and contact-like values are not reproduced here.
- Generated English and Bangla copy retains the earlier free-trial, written-permission, medical-data, and no-data-sale framing (for example `content/en.json:41-47,62-65,71-91`; Bangla equivalents at `content/bn.json:41-47,62-65,71-91`). These claims require actual-practice validation and conflict with the newer English S1 text in `site/index.html`.
- The S1 frozen-copy contact paragraph includes the required private-patient-data warning (`site/index.html:882`). The generated English/Bangla content and generated output do not contain that warning. Generated modal free text asks about a time-consuming task and does not warn against including patient details.
- Bangla workflow data in the frozen copy still makes trial/privacy statements (`site/index.html:1135-1160`). Its translation dictionaries also have legacy English lookup keys (`site/index.html:1291-1292`); edits to English source strings do not all match those keys. This can leave text in English when toggling the frozen copy, while hard-coded Bangla workflow entries still display old wording.
- `REVIEW.md` is expressly a native-review queue. All 202 rows remain marked “Needs native review.” No native review evidence was found.
- `site/index.html` contains updated English S1 copy, while `content/en.json` and `dist/index.html` contain earlier exploratory/trial copy. The generated English meta description also reflects the older exploratory wording (`content/en.json:3-4`, generated head), while the frozen copy’s title/description were updated separately.
- Visitors see English and Bangla strings in navigation, accessible labels, form validation/status text, calculator outputs, workflow tabs, modal states, title/description, and footer. There is no single canonical copy source across both implementations.
- The pages do not present verified founder roles/bios; generated markup uses a role placeholder (`content/en.json:67-70`, `content/bn.json:67-70`, and `build/render-page.mjs:55-57`).

### Personal information and sensitive values

Person-like or contact-like data exists in `content/site.json` founder records; the preserved demonstration HTML; and the historical string inventory in `CURRENT_STATE.md` (including a sample email-like string around line 846). Values are redacted and not repeated. Contact fields in current configuration are placeholders. No `.env`, key, credential, or secret-named files were found; a high-confidence inline-secret-pattern scan produced no candidates. This heuristic is not a formal secret scan or assurance.

## 9. SEO and discoverability

| Area | Actual finding |
| --- | --- |
| Titles/descriptions | Generated pages have one title and description each, but generated source copy is stale. Frozen copy has its own title/description. |
| Canonical and language alternates | Generated head includes canonical, `en`, `bn`, and `x-default`; values use `doctor.zunahr.com`. Frozen copy has no canonical or hreflang links. |
| Open Graph | Generated pages include locale, site name, title, description, and URL. No `og:image` is rendered, despite a social image asset. |
| Structured data | A JSON-LD partial exists, but `makePage` does not include it and `dist` contains no JSON-LD. |
| robots and sitemap | `public/robots.txt` allows all and templates a sitemap URL; generated `dist/robots.txt` and `dist/sitemap.xml` exist and point to the doctor domain. These files are tracked generated output; live indexing behaviour is unknown. |
| Headings and semantics | Static generated output has exactly one h1 per locale, labelled sections, navigation, form labels, outputs, and dialog. No browser or assistive-technology test was run. |
| Images | Generated images have alt attributes and width/height from the renderer (`build/render-page.mjs:37-44`). Frozen-copy images have alt text but no intrinsic dimensions in the inspected four occurrences. Loading attributes were not supplied by the renderer; it sets `decoding="async"`. |
| Internal links | Fragment targets in both generated pages resolve in static markup. No route crawl was possible. |
| AI crawlers | `robots.txt` has a global allow rule and no explicit AI-crawler-specific rules. No live crawler response was verified. |
| Organic content | No resource centre, research, comparisons, templates, or case-study routes exist. |

## 10. Functionality and quality findings

### Functionality

- Generated calculator and modal logic are present. The calculator computes a visitor-input arithmetic value. The configured WhatsApp placeholder causes submit logic to show its unavailable status rather than construct a usable customer contact route. Browser execution was not tested.
- Frozen-copy menu, language switch, tabs, calculator, and modal logic are present. The unused silk canvas code returns before activation because its element is absent. The language dictionary mismatch and stale Bangla workflow copy are statically visible.
- The generated modal has native `<dialog>`, required controls, a status error node, and open/close listeners. It has no server action. The success message is static inside the form and no post-submit success state is created; the expected successful branch navigates to WhatsApp.
- Generated source/template lookups are internally consistent by static inspection, but no build was run. `src/partials/jsonld.html` and `team.html` are not rendered.
- The local preview server was attempted once and failed before serving due environment `EPERM`. No alternative port or tool was tried. No browser was available in PATH and no browser test was performed.

### Responsive and accessibility

- The generated source has explicit breakpoints and a narrow-width button treatment; the frozen page uses Tailwind responsive classes and custom CSS. Prior handoff screenshots and responsive claims were not re-tested.
- Inputs have visible labels and required attributes; generated outputs are marked and calculator results use `aria-live="polite"`. The modal has an error with `role="status"`; focus trapping/return and keyboard flow were not tested.
- The frozen custom modal lacks native dialog semantics in its source pattern and does not visibly manage focus. The mobile menu button’s expanded state is not represented in the inspected handler.
- Focus outlines and reduced-motion rules exist in source CSS. Contrast and touch-target compliance across all rendered states remain unverified. No WCAG conformance claim is made.

### Performance and reliability

- Generated pages load local CSS, JS, font, and image assets; the page source references one CSS hash. Four old hashed CSS files remain unreferenced in `dist`.
- Frozen copy requests Tailwind and Google Fonts externally. It also embeds sizable inline code and encoded SVG texture.
- Source asset sizes are inventoried above; no Lighthouse, mobile network, load timing, page-weight command, or current screenshot measurement was run. Build-time page-weight logic exists but build was not run because it writes `dist/`.
- No live DNS, HTTPS, redirect, host availability, or deployed asset request was checked. Hosting may add behaviour not represented in the repository.

## 11. Security and privacy findings

- No authentication, backend, database, server form receiver, analytics SDK, cookie access, or API client was found in first-party source.
- Generated form fields are read with `FormData`; the phone destination is digit-validated and message content is `encodeURIComponent`-encoded before constructing the WhatsApp URL. Generated template user/config values are generally HTML-escaped; `raw()` is used for internally assembled markup (`build/render-page.mjs:9,15-26,49-79`). No dynamic third-party HTML is fetched.
- The generated free-text field and the frozen form’s selection/text fields can accept user-entered content; if a valid WhatsApp destination is configured, the code sends those values to WhatsApp in the URL. This is a third-party data transfer even though the site has no backend. Current destination values are placeholders, so actual delivery and data handling are not verified.
- The frozen copy includes an email field in the WhatsApp payload and a separate placeholder `mailto:` link. The generated page includes phone/free-text fields and a visible placeholder error path. Neither contact setup is launch-ready.
- Privacy copy in the JSON implementation claims limited data use, permission, no sale, and no site storage. It is not evidence of actual operational practice. The Goal 1-required private-patient warning is absent in generated output. The page has no collection disclosure beyond static copy and no consent/retention mechanism.
- The frozen copy writes only the language choice to localStorage according to source; generated code contains no storage call. No cookies or analytics code found.
- `public/_headers` only configures cache control. It contains no CSP, HSTS, referrer, permissions, or frame policy in the checked file. `dev.mjs` emits `X-Content-Type-Options: nosniff`, but no deployment headers beyond `_headers` were found. HTTPS is assumed in generated absolute URLs, not verified in hosting.
- No credential/token/private-key values were surfaced in this report. The heuristic scan found no high-confidence secret candidates and no env/credential filenames; the scan is not a certification or exhaustive security review.

## 12. Dependencies and execution architecture

- `package.json` is absent. `package-lock.json` is untracked and empty of packages; there is no declared npm dependency graph, command script, test script, or pinned Node version.
- Source uses Node built-ins (`node:fs/promises`, `node:path`, `node:url`, `node:crypto`, `node:http`) and browser-native APIs. `node_modules/` is absent from the inventory.
- Intended build from README is `node build.mjs`; it reads JSON, source partials/CSS/JS/assets, checks locale key parity, title/description lengths, selected contrast ratios, forbidden-copy patterns, script characters, placeholders, and page weight, then writes generated pages/assets/robots/manifest/sitemap into `dist/`. It was **not run** because it mutates tracked generated files.
- `node build.mjs --production` is documented to fail until contact and founder-role placeholders are resolved. This was not run.
- Intended preview is `node dev.mjs`, serving `dist/` on `127.0.0.1:4173` by default or `PORT`. A read-only start attempt failed with environment `EPERM`; it did not write files.
- No CI workflow, Cloudflare Pages project config, deployment script, CMS, environment file, or hosting ownership proof appears in the inventory. `_headers` is Cloudflare-style but alone does not establish deployment.
- No existing test script was available and no build/test command was run. Static source checks and file reads are not runtime testing.

## 13. Target-to-current traceability matrix

Status evaluates evidence in the repository against Goal 1 v1.1. Runtime facts remain unverified where identified.

| Target requirement | Current implementation | Evidence | Status | Gap or risk |
| --- | --- | --- | --- | --- |
| Referral-driven initial launch for Bangladeshi doctors/private chambers | Both content tracks address doctors/chambers; generated track has an older exploratory copy. | `site/index.html:450-520`; `content/en.json:19-48`; `dist/index.html:43-88` | Partially meets | Current served preview path and S1 frozen copy differ; no verified offer/contact. |
| Other business-owner audiences reserved for evidence-led future expansion | Existing generated copy is doctor-oriented; no other-sector routes found. | `content/en.json`; route inventory | Meets current scope | No evidence for when or what expansion should be. |
| Clear operational-improvement positioning, with no invented service | Page describes listening/task finding but also retains trial and unsupported data claims in generated content. | `content/en.json:34-65`; `site/index.html:520-640`; Goal 1 §4 | Partially meets | No documented validated offer, capability statement, or customer evidence. |
| Full referral journey and credibility | One-page overview, process, people, contact, calculator exist. | `dist/index.html`; `site/index.html` | Partially meets | No verified founder roles/bios; contact placeholders; no proposals or real evidence presented. No referral testing performed. |
| Validated offer and honest scope | Text describes free conversation/trial in generated content; frozen S1 describes conversation/proposal. | `content/en.json:41-48`; `site/index.html:450-520,882-902` | Unknown / requires validation | No customer validation or delivery evidence in repository; trial language conflicts with S1. |
| Accurate company and founder information | Company config and three founder entries exist; role copy remains placeholder/incomplete. | `content/site.json:1-18`; `content/en.json:67-70`; renderer `build/render-page.mjs:55-57` | Does not meet | Personal values redacted; factual role/bio verification absent. |
| Monitored, accurate contact method | WhatsApp, phone, email values are placeholders; page markup points to placeholder WhatsApp. | `content/site.json:3-5`; `src/partials/hero.html:9`; `dist/index.html:50`; `site/index.html:889,1264-1279` | Does not meet | Cannot confirm an active recipient or response owner; local runtime route unavailable. |
| Privacy-conscious enquiries, no patient data | Frozen contact paragraph has warning; generated version does not, and generated form accepts free text. | `site/index.html:882`; `src/partials/modal.html:6-17`; `content/en.json:62-91` | Partially meets | Warning not present in generated output; actual privacy practice and retention are unverified; form may transmit user-entered data to WhatsApp when configured. |
| Approved essential English and Bangla launch content; Bangla remains in S1 | Separate generated locales exist; 73 matching keys. Bangla review list has all 202 rows pending; frozen dictionary/workflow contains legacy wording. | `content/en.json`, `content/bn.json`; `REVIEW.md`; `site/index.html:1135-1160,1291-1353` | Partially meets | Copy presence is not approval. English S1 is not integrated into generated pages; Bangla is unreviewed. |
| Mobile/accessibility quality | CSS breakpoints, focus rules, labelled controls and reduced-motion rules exist. | `src/css/base.css:32-36,59-84`; component files; partials | Partially meets | No current browser, keyboard, screen-reader, contrast, or device test. |
| Useful process explanation and dependable interactive states | Process section, calculator, dialog, and language states exist in generated source. | `src/partials/how.html`, `calculator.html`, `modal.html`; `src/js/app.js` | Partially meets | Contact submit is blocked by placeholder; no browser test; no explicit validated offer. |
| Launch metadata and crawlable content | Static pages have title/description/canonical/hreflang/OG basics, one h1, robots and sitemap. | `src/partials/head.html`; `dist/index.html`; `public/robots.txt`; `dist/sitemap.xml` | Partially meets | Domain/copy stale relative to handoff; no `og:image`; JSON-LD partial unused; live crawlability unknown. |
| Practical guides/resource centre | No guide/resource routes. | `dist/` inventory; `build.mjs:50-53` | Not implemented (future) | No content architecture or published resources. |
| Original research with method and evidence | No research pages or records found. | Repository inventory | Not implemented (future) | No evidence materials. |
| Comparisons and decision resources | No comparison pages found. | Routes and file inventory | Not implemented (future) | None present. |
| Free tools/templates | A missed-visit arithmetic calculator exists; no downloadable templates found. | `src/partials/calculator.html`; `src/js/app.js:10-23` | Partially meets | Calculator’s audience value and assumptions are unvalidated; not a resource centre. |
| Real completed-work case studies | No case-study pages/content found. | `dist/`, `content/`, route inventory | Not implemented | No customer evidence; no fabricated case studies found in active generated source. |
| Contextual organic conversion and interested-not-ready paths | Current pages have direct CTA and calculator; no resource-linked funnel or download path. | `dist/index.html`; route inventory | Not implemented / future | No organic resources to connect. |
| Referral and organic measurement | No analytics/tracking integration. | Static source search; `.gitignore`/inventory | Not implemented | No baseline or event/report process identified. Absence of tracking is privacy-positive but does not satisfy measurement framework. |
| Content ownership, claim approval, translation review, evidence and corrections | Documentation includes a review checklist and `REVIEW.md`; no claim ledger/owner/evidence record or correction process found. | `CHECKLIST.md`; `REVIEW.md`; `REMOVED_CLAIMS.md` | Partially meets | Requirements exist in documents, but active ownership/governance records are not implemented. |
| Additional sectors when evidence supports | No non-doctor sector positioning is present. | Routes/content inventory | Not implemented (future) | Correctly not inferred from filenames; no validation evidence exists. |

## 14. Known issues and risks

1. **Split implementation:** the S1 page is outside the generated build path; `dev.mjs` serves older `dist` pages instead.
2. **Copy drift and claims:** JSON-generated pages preserve trial/data-handling claims that differ from current English S1 copy; the Bangla source remains older and unreviewed.
3. **Contact cannot be confirmed:** all configured contact values are placeholders. Generated form validation blocks WhatsApp submission for the current placeholder.
4. **Privacy mismatch:** generated form permits free-text content and lacks the required patient-data warning; third-party transfer would occur through WhatsApp if configured.
5. **Founder trust content incomplete:** roles/bios are placeholders or missing; no verified credentials or completed-work evidence is available in the audited project.
6. **Domain mismatch:** generated source/output uses the doctor subdomain while the S1 handoff records health for the frozen copy. Live domain state unknown.
7. **SEO gaps:** no rendered social image or JSON-LD; old hashed CSS files remain in output; no live search-console state.
8. **Environment evidence:** local server start was denied by the sandbox, so no HTTP/browser route or interaction result was captured.
9. **Documentation drift:** `CURRENT_STATE.md` is historical; AI_SYNC stage/language claims conflict with Goal 1’s retained S1 Bangla requirement.
10. **Package metadata:** untracked empty lockfile has no package manifest and no dependencies to lock.

## 15. Unknowns and additional evidence needed

- Whether `dist/` or the frozen copy is deployed, at which host, and what a public visitor currently receives.
- DNS, HTTPS, redirects, production response headers, asset responses, broken live links, and external service availability.
- Whether any hosting-layer analytics, injected scripts, secrets, or access controls exist outside this repository.
- Actual privacy/data-handling practice, legal review, collection/retention policy, contact monitoring ownership, and the recipient of a real WhatsApp message.
- Whether the offer and problem descriptions are validated with customers and match delivery capability.
- Verified founder roles/bios, credentials, and permission for publication of any personal details.
- Naturalness and accuracy of Bangla content; native review is pending.
- Browser-level errors, focus flow, responsive layouts, motion, contrast, screen-reader operation, and interaction behaviour.
- Current performance/page-weight and external requests in a deployed environment.
- Whether unreferenced CSS files are remnants of previous builds or have some external consumer; no tracked page references them.
- The historical S1 screenshot set’s exact capture setup/provenance and whether any pair constitutes valid proof; not re-tested here.

## 16. Audit limitations and checks not run

- This is a repository/static source review, not a penetration test, legal review, privacy certification, WCAG conformance assessment, or SEO ranking assessment.
- The browser was unavailable in PATH. The documented local server attempted to bind once but received `EPERM`; no alternate port/tool was attempted. No page was browser-rendered.
- `node build.mjs` and production build were not run because they write into tracked `dist/`. No package test script exists and no tests were run.
- No public network requests or live remote checks were made. External links, Google Fonts/Tailwind, and WhatsApp operation were not verified.
- Screenshot pixels were not compared. Existing ignored images were inventoried only.
- All first-party JS files were covered, including generated JS, inline scripts in both frozen/reference HTML documents, event attributes, builder code, and server code. `dist/assets/app.js` was byte-identical to the source; generated pages do not add another inline application script.
- Person-like and contact-like values found in source/history are omitted or redacted in this report. A heuristic secret scan found no high-confidence credential candidates; this is not a guarantee that no secret exists.

## 17. Completion and current position

At audit start, `git status` showed no tracked changes and no staged changes; only the already-untracked Goal 1 specification and `package-lock.json` were present. After report creation, `git status --short --branch` showed only those two pre-existing untracked files plus this audit report; there were still no staged or tracked changes. Final SHA-256 checks matched the pre-audit values for the protected original (`16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56`), frozen working copy (`1bc0ac8ac0cfa7e14326499f95a06b6c23416df4e2b1fecb56b0f6c0517fe4b1`), package-lock (`ddd1716e9e996055fbcd477684724edf78f6b6d97c7fa660556db57198582f16`), and Goal 1 spec (`ab7da8725ea4e0068e91931352c2d0f59b7c0165e486c128418dbb7c145fd6a8`). No source, content, asset, config, generated output, screenshot, lockfile, or existing document was changed. No build/test/install/commit/push was performed. The local `dev.mjs` attempt exited before serving and created no project file.

The full initial inventory covered 105 tracked files, two pre-existing untracked files, and 98 ignored PNGs. Every listed first-party application JS source was inspected, including inline script logic. The audit report is the sole file created by this Goal 2 audit. Final Git status confirms the two pre-existing untracked files plus `ZUNAHR_CURRENT_STATE_AUDIT_v1.md`, with tracked files otherwise unchanged.

**Current position:** a documented, static bilingual site project exists, but the local preview entry point serves a generated version that is separate from the S1 frozen-design copy. Referral launch readiness is not established because offer validation, verified company information, working contact, accurate privacy practice, approved Bangla, and referral-journey testing remain unproven. Long-term organic content and measurement capabilities are largely absent, as expected for future maturity levels. This audit identifies the gap; it does not propose or implement changes.
