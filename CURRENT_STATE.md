# CURRENT_STATE — Stage S0, Step 1

Read-only audit captured 2026-12-21. No existing source, content, asset, or design file was edited, moved, formatted, or deleted for this step. `AI_SYNC.md` was updated as explicitly permitted, and this report was created; no other project files were changed. No build was run.

## Plan source read first

- The requested root file `ZUNAHR_HEALTH_SITE_PLAN_v3.md` is absent. The tagged source exists at `/home/mashhud/Downloads/ZUNAHR_HEALTH_SITE_PLAN_v3.md.pdf`; it was fully extracted with `pdftotext -layout` and read (151 extracted text lines). That PDF is treated as the source of truth.
- Plan rule: where repository content or earlier chat conflicts with v3, v3 wins. Conflicts and pending decisions are listed below.

## S0 inspection table

| Part | What it is | Status | Evidence |
| --- | --- | --- | --- |
| Plan file | Requested Markdown plan in repository root | broken | Root `.md` does not exist; tagged PDF in Downloads read completely, 151 extracted lines. |
| Required original path | `design/zunahr_doctors.html` | broken | File is missing; SHA-256 cannot be recorded at this path. No replacement or restoration was attempted. |
| Preserved reference | `design/original/zunahr_doctors.original.html` | matches original | SHA-256 `16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56`, mode `0444`; matches `/home/mashhud/Downloads/zunahr_doctors.html` exactly. |
| Working copy | `site/index.html` | changed | SHA-256 `d5bf7bf84b832dc616ef62f6d793bce7d3f0879fbb5598dad0328bae230efae4`; text, metadata, form behavior, and image references differ from preserved reference. |
| Original untouched status | Founder-design file identity | unknown | The stipulated path is missing. The preserved copy matches the untouched Downloads copy and is read-only, but no repo history exists to prove what happened to the missing path. |
| Git status and log | Repository tracking/history | broken | `git rev-parse`, `git status`, and `git log` fail: current folder is not a Git repository; no `.git` found within nearby search depth. |
| Batch 3 serial-slip files | Possible removed files | unknown | No matching serial-slip filenames found in this workspace or Downloads. With no Git history, removal timing and recovery cannot be established. |
| Batch 3 old fonts | Possible removed font assets | unknown | Current font directory contains the families listed below; no Source Sans, Source Serif, or Noto Bengali files found. `FONTS.md` says those are not part of this site, but this does not prove when/why they disappeared or whether Git can recover them. |
| Pages/routes | Generated site routes | changed | `build.mjs` and sitemap define `/` and `/bn/`, both on `doctor.zunahr.com`. The v3 plan says separate locale pages are moved to S5 and keeps a language toggle in the frozen page; current generated routing therefore conflicts with that stage description. |
| Frozen working page | Standalone `site/index.html` | changed | Single page with an in-page EN/BN toggle; accepts `?lang=en|bn`; language preference is written to `localStorage`. `dev.mjs` does not serve this file; it serves `dist/`. |
| Build source | `content/`, `src/`, `build.mjs` | changed | A second, static-CSS implementation builds English and Bangla pages. README describes doctor-facing two-route output, which predates v3’s S0/S1 decisions. |
| JavaScript | Inline scripts and `src/js/app.js` | changed | The frozen copy contains 34,164 bytes of inline JS and interactive copy. A second local JS bundle powers the generated output; full inventories follow. |
| External requests | Runtime resources/contact links | changed | Frozen copy retains the original Google Fonts and Tailwind CDN requests; generated `dist` is a separate local-assets implementation. WhatsApp links remain external click targets with placeholder number. The frozen-copy requests are not an S0 defect; v3 defers stack changes to later stages. |
| Visible copy and claims | English/Bangla strings, metadata, accessibility text | changed | Complete inventories follow. Current copy has no matches for the tested forbidden words/claim patterns; untouched reference still contains prohibited claims. Free-trial and privacy statements still require confirmation. |
| Class-by-class comparison | Ordered class attributes in preserved reference vs `site/index.html` | matches original | All 273 ordered class values match; SHA-256 of newline-joined list: `814cb2de16ee74d5ec03bc6c5cb586a853552c9e910fc5d665fc82c83b2f82c3`. Element order, `<style>` block, inline style attributes, and SVG path data also match. Full ordered comparison follows. |
| Images and fonts | Reference and active copies | changed | Reference embeds one identical logo four times; working copy references one local mark four times. Standalone copy lacks image dimensions; generated output has responsive local assets and dimensions. Frozen fonts are remote; generated fonts are local WOFF2 subsets. |
| Metadata | Title, description, lang, canonical, Open Graph, JSON-LD | changed | Standalone copy has title/description/lang only; no canonical, OG, favicon, or JSON-LD. Generated pages have title/description/lang/canonical/hreflang/OG and icons, but no `og:image` or JSON-LD element. |
| Form/contact | Inputs, behavior, targets | changed | Frozen copy asks name/email and select-based specialty/headache; submit opens `wa.me/[placeholder]`; footer links `mailto:[placeholder]`. Generated copy has name/phone/free-text specialty/headache and WhatsApp-only JS submit; placeholder triggers an unavailable message. No backend submission detected. |
| Privacy/data copy | Appointment time/phone handling | unknown | Page says written permission, no medical details, no sale; v3 requires a founder rules/practice check (D6). The required “Please do not send any private patient data” line is absent. Frozen confirmation says nothing is stored without clarifying it refers to form data; language preference is stored locally. |
| Domain/name | `doctor` vs `health`; `zunat` vs `zunahr` | broken | Current files, content, README, sitemap and canonicals consistently use `doctor.zunahr.com`; no `health.zunahr.com` found in repository. `zunat` typo not found. Founder later selected `health.zunahr.com` for D1; no migration has been performed. |
| Screenshot jobs | Baseline/after captures and background processes | changed | Both `screenshots/baseline/` and `screenshots/after/` contain all 32 expected states. No active headless Chromium/capture/dev-server process was found; only VS Code/Brave crashpad helpers. Prior text-masked comparison failed the 0.5% target (observed 33.6763–50.0036%). |
| Browser console | Console errors | unknown | The prior capture recorded no uncaught Runtime exceptions, but did not collect the browser console event stream; no verified “zero console errors” claim is possible. |
| Host/DNS/HTTPS | Cloudflare, redirect, live routes | unknown | No deployment/DNS/redirect configuration is present in the file inventory; local files cannot prove health/doctor DNS, HTTPS, or live response. |
| `CURRENT_STATE.md`, `AI_SYNC.md` | S0 audit outputs | changed | Created/updated only as allowed by this task; all other existing project files remain untouched in this stage. `AI_SYNC.md` records later D1–D4 answers and D5–D6 deferrals. |

## File tree and sizes at audit start

All regular files found under the project root (bytes; Git internals excluded; report files created by this S0 are not included in this initial snapshot):

| Bytes | Path |
| ---: | --- |
| 6372 | `AI_SYNC.md` |
| 1847 | `BRAND.md` |
| 1139 | `CHECKLIST.md` |
| 4876 | `FONTS.md` |
| 2971 | `README.md` |
| 3501 | `REMOVED_CLAIMS.md` |
| 32832 | `REVIEW.md` |
| 54540 | `assets/fonts/AnekBangla-Bengali-400.woff2` |
| 55392 | `assets/fonts/AnekBangla-Bengali-600.woff2` |
| 17812 | `assets/fonts/AnekBangla-Latin-400.woff2` |
| 17808 | `assets/fonts/AnekBangla-Latin-600.woff2` |
| 20896 | `assets/fonts/JetBrainsMono-Latin-500.woff2` |
| 4379 | `assets/fonts/OFL-Anek-Bangla.txt` |
| 4399 | `assets/fonts/OFL-JetBrains-Mono.txt` |
| 4402 | `assets/fonts/OFL-Plus-Jakarta-Sans.txt` |
| 13824 | `assets/fonts/PlusJakartaSans-Latin-400.woff2` |
| 14312 | `assets/fonts/PlusJakartaSans-Latin-600.woff2` |
| 14000 | `assets/fonts/PlusJakartaSans-Latin-800.woff2` |
| 1578 | `assets/img/film-grain.svg` |
| 11261 | `assets/img/icons/apple-touch-icon-180.png` |
| 1137 | `assets/img/icons/favicon-32.png` |
| 12374 | `assets/img/icons/icon-192.png` |
| 67139 | `assets/img/icons/icon-512.png` |
| 3966 | `assets/img/mark/zunahr-mark-128.webp` |
| 10260 | `assets/img/mark/zunahr-mark-256.webp` |
| 24972 | `assets/img/mark/zunahr-mark-512.webp` |
| 140342 | `assets/img/mark/zunahr-mark.webp` |
| 38535 | `assets/img/social/og-1200x630.jpg` |
| 12458 | `assets/img/wordmark/zunahr-wordmark-320.webp` |
| 31844 | `assets/img/wordmark/zunahr-wordmark-640.webp` |
| 55166 | `assets/img/wordmark/zunahr-wordmark-960.webp` |
| 10787 | `build.mjs` |
| 4595 | `build/assets.mjs` |
| 4658 | `build/render-page.mjs` |
| 6750 | `content/bn.json` |
| 3630 | `content/en.json` |
| 355 | `content/site.json` |
| 854491 | `design/original/zunahr_doctors.original.html` |
| 1947 | `dev.mjs` |
| 108 | `dist/_headers` |
| 11057 | `dist/assets/app.0253319e5823.css` |
| 15225 | `dist/assets/app.3493ef77697c.css` |
| 10583 | `dist/assets/app.7314ac069f76.css` |
| 10432 | `dist/assets/app.976f4fcf7748.css` |
| 11076 | `dist/assets/app.bc8eb5b01aa0.css` |
| 2427 | `dist/assets/app.js` |
| 54540 | `dist/assets/fonts/AnekBangla-Bengali-400.woff2` |
| 55392 | `dist/assets/fonts/AnekBangla-Bengali-600.woff2` |
| 17812 | `dist/assets/fonts/AnekBangla-Latin-400.woff2` |
| 17808 | `dist/assets/fonts/AnekBangla-Latin-600.woff2` |
| 20896 | `dist/assets/fonts/JetBrainsMono-Latin-500.woff2` |
| 4379 | `dist/assets/fonts/OFL-Anek-Bangla.txt` |
| 4399 | `dist/assets/fonts/OFL-JetBrains-Mono.txt` |
| 4402 | `dist/assets/fonts/OFL-Plus-Jakarta-Sans.txt` |
| 13824 | `dist/assets/fonts/PlusJakartaSans-Latin-400.woff2` |
| 14312 | `dist/assets/fonts/PlusJakartaSans-Latin-600.woff2` |
| 14000 | `dist/assets/fonts/PlusJakartaSans-Latin-800.woff2` |
| 1578 | `dist/assets/img/film-grain.svg` |
| 11261 | `dist/assets/img/icons/apple-touch-icon-180.png` |
| 1137 | `dist/assets/img/icons/favicon-32.png` |
| 12374 | `dist/assets/img/icons/icon-192.png` |
| 67139 | `dist/assets/img/icons/icon-512.png` |
| 3966 | `dist/assets/img/mark/zunahr-mark-128.webp` |
| 10260 | `dist/assets/img/mark/zunahr-mark-256.webp` |
| 24972 | `dist/assets/img/mark/zunahr-mark-512.webp` |
| 38535 | `dist/assets/img/social/og-1200x630.jpg` |
| 12458 | `dist/assets/img/wordmark/zunahr-wordmark-320.webp` |
| 31844 | `dist/assets/img/wordmark/zunahr-wordmark-640.webp` |
| 55166 | `dist/assets/img/wordmark/zunahr-wordmark-960.webp` |
| 13690 | `dist/bn/index.html` |
| 10243 | `dist/index.html` |
| 71 | `dist/robots.txt` |
| 396 | `dist/site.webmanifest` |
| 740 | `dist/sitemap.xml` |
| 108 | `public/_headers` |
| 69 | `public/robots.txt` |
| 172 | `public/site.webmanifest` |
| 1944113 | `screenshots/after/bn-1280-calc-default.png` |
| 1934009 | `screenshots/after/bn-1280-calc-max.png` |
| 1945332 | `screenshots/after/bn-1280-calc-min.png` |
| 1943925 | `screenshots/after/bn-1280-full.png` |
| 1109006 | `screenshots/after/bn-1280-modal.png` |
| 1944086 | `screenshots/after/bn-1280-tab-A.png` |
| 1943433 | `screenshots/after/bn-1280-tab-B.png` |
| 1948487 | `screenshots/after/bn-1280-tab-C.png` |
| 1109449 | `screenshots/after/bn-390-calc-default.png` |
| 1096958 | `screenshots/after/bn-390-calc-max.png` |
| 1085279 | `screenshots/after/bn-390-calc-min.png` |
| 1088153 | `screenshots/after/bn-390-full.png` |
| 772309 | `screenshots/after/bn-390-modal.png` |
| 1099092 | `screenshots/after/bn-390-tab-A.png` |
| 1086136 | `screenshots/after/bn-390-tab-B.png` |
| 1075145 | `screenshots/after/bn-390-tab-C.png` |
| 1848327 | `screenshots/after/en-1280-calc-default.png` |
| 1857957 | `screenshots/after/en-1280-calc-max.png` |
| 1841114 | `screenshots/after/en-1280-calc-min.png` |
| 1842428 | `screenshots/after/en-1280-full.png` |
| 1012505 | `screenshots/after/en-1280-modal.png` |
| 1866018 | `screenshots/after/en-1280-tab-A.png` |
| 1848969 | `screenshots/after/en-1280-tab-B.png` |
| 1854168 | `screenshots/after/en-1280-tab-C.png` |
| 1098764 | `screenshots/after/en-390-calc-default.png` |
| 1095114 | `screenshots/after/en-390-calc-max.png` |
| 1102684 | `screenshots/after/en-390-calc-min.png` |
| 1086980 | `screenshots/after/en-390-full.png` |
| 265799 | `screenshots/after/en-390-modal.png` |
| 1091378 | `screenshots/after/en-390-tab-A.png` |
| 1081602 | `screenshots/after/en-390-tab-B.png` |
| 1081098 | `screenshots/after/en-390-tab-C.png` |
| 1837526 | `screenshots/baseline/bn-1280-calc-default.png` |
| 1852986 | `screenshots/baseline/bn-1280-calc-max.png` |
| 1848331 | `screenshots/baseline/bn-1280-calc-min.png` |
| 1858308 | `screenshots/baseline/bn-1280-full.png` |
| 1189158 | `screenshots/baseline/bn-1280-modal.png` |
| 1867485 | `screenshots/baseline/bn-1280-tab-A.png` |
| 1861184 | `screenshots/baseline/bn-1280-tab-B.png` |
| 1838039 | `screenshots/baseline/bn-1280-tab-C.png` |
| 1146327 | `screenshots/baseline/bn-390-calc-default.png` |
| 1128284 | `screenshots/baseline/bn-390-calc-max.png` |
| 1128211 | `screenshots/baseline/bn-390-calc-min.png` |
| 1159119 | `screenshots/baseline/bn-390-full.png` |
| 898657 | `screenshots/baseline/bn-390-modal.png` |
| 1134757 | `screenshots/baseline/bn-390-tab-A.png` |
| 1145550 | `screenshots/baseline/bn-390-tab-B.png` |
| 1139658 | `screenshots/baseline/bn-390-tab-C.png` |
| 1673204 | `screenshots/baseline/en-1280-calc-default.png` |
| 1677877 | `screenshots/baseline/en-1280-calc-max.png` |
| 1668235 | `screenshots/baseline/en-1280-calc-min.png` |
| 1918578 | `screenshots/baseline/en-1280-full.png` |
| 1004212 | `screenshots/baseline/en-1280-modal.png` |
| 1671368 | `screenshots/baseline/en-1280-tab-A.png` |
| 1705750 | `screenshots/baseline/en-1280-tab-B.png` |
| 1671899 | `screenshots/baseline/en-1280-tab-C.png` |
| 1096763 | `screenshots/baseline/en-390-calc-default.png` |
| 1116727 | `screenshots/baseline/en-390-calc-max.png` |
| 1106875 | `screenshots/baseline/en-390-calc-min.png` |
| 1165436 | `screenshots/baseline/en-390-full.png` |
| 857855 | `screenshots/baseline/en-390-modal.png` |
| 1109737 | `screenshots/baseline/en-390-tab-A.png` |
| 1109171 | `screenshots/baseline/en-390-tab-B.png` |
| 1104693 | `screenshots/baseline/en-390-tab-C.png` |
| 113024 | `screenshots/bn-1280-dark.png` |
| 112806 | `screenshots/bn-1280-light.png` |
| 88823 | `screenshots/bn-390-dark.png` |
| 88886 | `screenshots/bn-390-light.png` |
| 111343 | `screenshots/en-1280-dark.png` |
| 112006 | `screenshots/en-1280-light.png` |
| 84074 | `screenshots/en-390-dark.png` |
| 85220 | `screenshots/en-390-light.png` |
| 145935 | `screenshots/en-390.png` |
| 101508 | `site/index.html` |
| 2810 | `src/css/base.css` |
| 857 | `src/css/components/button.css` |
| 2546 | `src/css/components/calculator.css` |
| 1296 | `src/css/components/footer.css` |
| 1518 | `src/css/components/header.css` |
| 2183 | `src/css/components/hero.css` |
| 1840 | `src/css/components/modal.css` |
| 445 | `src/css/components/note.css` |
| 1369 | `src/css/components/steps.css` |
| 713 | `src/css/components/team.css` |
| 1646 | `src/css/tokens.css` |
| 2427 | `src/js/app.js` |
| 1771 | `src/partials/calculator.html` |
| 634 | `src/partials/contact.html` |
| 168 | `src/partials/footer.html` |
| 1036 | `src/partials/head.html` |
| 674 | `src/partials/header.html` |
| 839 | `src/partials/hero.html` |
| 274 | `src/partials/how.html` |
| 60 | `src/partials/jsonld.html` |
| 1297 | `src/partials/modal.html` |
| 300 | `src/partials/privacy.html` |
| 260 | `src/partials/team.html` |
| 627 | `src/partials/what.html` |
| 176 | `src/partials/who.html` |

## Routes and page implementations

| Route/file | Content/behavior | Status/evidence |
| --- | --- | --- |
| `dist/index.html` / `/` | Generated English one-page site | Present; one `<h1>`; title/description, canonical, EN/BN alternate links, Open Graph metadata, local CSS/JS/assets; domain is `doctor.zunahr.com`. |
| `dist/bn/index.html` / `/bn/` | Generated Bangla one-page site | Present; one `<h1>`; Bangla `lang`, canonical/alternate/OG metadata and local assets; same doctor domain. |
| `site/index.html` | Frozen visual working copy with language toggle | Not a `build.mjs` input and not served by `dev.mjs`; its CTA/modal and content differ from `dist`. |
| `design/original/zunahr_doctors.original.html` | Read-only preserved reference | Present and hash-verified; original reference text still includes old claims. |
| Other routes | 404/static server behavior | `dev.mjs` serves files from `dist` and maps `/` or trailing slash to `index.html`; no custom 404, health-domain route or redirect rule found. |

`dev.mjs` defaults to `http://localhost:4173/`, but no server is currently running. It serves the already-existing `dist`, not `site/index.html`.

## JavaScript inventory

`site/index.html` contains 34,164 bytes of inline JS across the Tailwind configuration and browser scripts. `src/js/app.js` is a separate 2,427-byte bundle used by `dist`.

| Function / callback | Inputs | What it does | Events/triggers |
| --- | --- | --- | --- |
| Tailwind config object (inline script) | Theme configuration | Extends Tailwind colors and fonts; this is not a function. | Evaluated when the remote Tailwind CDN loads. |
| `toBn(v)` | Value/string | Replaces Western digits with Bengali digits. | Called by calculator formatting. |
| Digit-replacement callback inside `toBn` | One matched digit | Maps each Western digit to its Bengali equivalent. | `String.replace` inside `toBn`. |
| `fmtNum(n)` | Number | Localizes number using `bn-BD` when Bangla is selected. | Called by calculator outputs. |
| `closeMobileMenu()` | None | Adds `hidden` to mobile drawer. | Inline click handlers on mobile links/button. |
| `initSilkCanvas()` IIFE | None | Looks for `#silkRibbonCanvas`; returns immediately because no such canvas exists in the DOM. | Runs on script load; its inner handlers are unreachable in this page. |
| `resizeCanvas()` | None; reads parent size/device-pixel ratio | Would set canvas dimensions and transform. | Intended `resize` event, unreachable due missing canvas. |
| `drawSilkMesh()` | Captured width/height/time/pointer | Would render animated ribbon mesh and recurse via `requestAnimationFrame`. | Animation frame; unreachable due missing canvas. |
| Mobile-menu click callback | Click event | Toggles mobile drawer `hidden` class. | `#mobileMenuBtn` click. |
| Hero mousemove callback | Mouse event | Moves `#heroAura` based on pointer position. | `#top` mousemove. |
| Silk-canvas mousemove callback | Mouse event | Updates the stored pointer position used by `drawSilkMesh`. | Intended canvas-parent `mousemove`; unreachable because the canvas is absent. |
| `switchWorkflowTab(tabKey)` | `intake`, `backfill`, or `recall` key | Selects EN/BN dictionary, updates tab ARIA/classes/title/badge and injects three workflow cards. | Inline tab clicks; initialized with `intake`; called again on language change. |
| Workflow-step `.map` callback | One step object | Converts each dictionary step into the tab's card markup. | Called by `switchWorkflowTab` for the selected workflow. |
| `recalculateROI()` | Reads three range inputs (patients/week, fee, missed visits/week) | Computes monthly missed-visit value at 4.3 weeks, yearly amount, missed visits/year; updates labels and outputs. Patient count is displayed but not used in the formula. | `input` on all three sliders; initial load; language change. |
| `openAuditModal()` | None | Shows form, hides confirmation, locks body scrolling, reveals modal. | CTA/contact buttons. |
| `closeAuditModal()` | None | Hides modal and restores body scrolling. | Close buttons, backdrop click, Escape handler. |
| Modal backdrop click callback | Mouse event | Closes only when the backdrop itself is clicked. | `#auditModal` click. |
| Escape key callback | Keyboard event | Closes open modal on Escape. | Document `keydown`. |
| `handleAuditSubmit(event)` | Submit event; name, email, specialty select, headache select | Prevents default, composes a message, opens `https://wa.me/[placeholder]?text=...`, shows confirmation. | `#auditForm` submit. |
| `norm(x)` | String | Collapses whitespace and trims. | Translation lookup. |
| `trBn(x)` | String | Looks up normalized string in `I18N_BN`, falling back to original. | Translation helpers. |
| `translateDOM()` | Current DOM and locale | Replaces text nodes and supported attributes from locale map; updates title/description and adds/removes `.bn-text`. | Called by `setLang`. |
| Translation iteration callbacks | Text/attribute node or language button | Apply each dictionary replacement or update language-button state. | `translateDOM()` and language-button `forEach` setup. |
| `setLang(l, persist)` | Locale and persistence flag | Sets document language, translates DOM, refreshes workflow/calculator, ARIA state, optionally stores `zunahr-lang`, dispatches resize. | Language-button click; init from query/localStorage. |
| `initLang()` IIFE | `?lang=` and localStorage `zunahr-lang` | Chooses EN/BN and initializes Bangla if selected. | Script load. |
| Scroll-field `update()` IIFE | Scroll position/document height | Translates `#flowField` vertically and records scroll progress on `window.__flowP`. | Passive window scroll and resize; initial call. |
| Dot-wave `resize()` | Viewport size/device-pixel ratio | Resizes `#heroDotWave` canvas and computes point grid. | Initial call and window resize. |
| Dot-wave `h(x,y,t)` | Coordinates and animation time | Computes layered sine height field. | Called for each point by `frame`. |
| Dot-wave `frame(ms)` | Animation timestamp | Draws the animated dotted gradient wave on canvas. | Initial/requestAnimationFrame; one fixed frame when reduced motion is enabled. |
| Dot-wave `loop(ms)` | Animation timestamp | Calls `frame` while document visible and schedules next animation frame. | requestAnimationFrame loop; visibility state affects drawing. |
| Dot-wave resize callback | Resize event | Recomputes grid and draws fixed frame if reduced motion is enabled. | Window `resize`. |
| Visibility callback | `visibilitychange` event | Pauses/resumes wave drawing based on `document.hidden`. | Document `visibilitychange`. |
| `formatNumber(value)` in `src/js/app.js` | Number | Formats in `en-BD`/`bn-BD`. | Generated-page calculator. |
| `updateCalculator()` in `src/js/app.js` | Patient, missed, fee sliders | Caps missed count to patient count; computes monthly arithmetic; updates output nodes. | `input` on three sliders and initial load. |
| Generated modal callbacks in `src/js/app.js` | Click, form submit, field values | Open/close native dialog; validate WhatsApp digits; construct WhatsApp message and open/fallback to navigation. | CTA click, close click, backdrop click, submit. |

Additional inline event sources: `onclick` on mobile navigation, CTAs, tabs and modal controls; `onsubmit` on the frozen form; `input` on all three calculator sliders; language click listeners; scroll/resize/visibility listeners above. Reduced-motion handling only fixes the dot-wave frame; the CSS `animate-aura` pulse is not guarded by a reduced-motion media query.

## External requests, links, fonts and images

| Surface | Requests/links found | Assessment |
| --- | --- | --- |
| Preserved original / `site/index.html` | `https://fonts.googleapis.com` stylesheet and preconnect; `https://fonts.gstatic.com` preconnect; `https://cdn.tailwindcss.com` script. | Three external runtime hosts (Google Fonts stylesheet may fetch font files from gstatic; Tailwind CDN is a runtime dependency). |
| Frozen working-copy images | Four `../assets/img/mark/zunahr-mark.webp` references. | Local, same shared mark; 4 image elements have no width/height, srcset or sizes; alt is “Zunahr mark”. |
| Preserved original logo | Four identical embedded `data:image/webp` URIs. Each URI is 187,147 characters / 140,342 decoded bytes (SHA-256 `a3357271ae279dea470dc13e118175b42c2b2ca0592e1539ab858f7abf2fa3f2`); total decoded payload repeated four times. | Not a remote request; duplicated inline payload. |
| Frozen working-copy contact | `mailto:[placeholder]`; JS `window.open` to `https://wa.me/[placeholder]` with encoded message. | Outbound only on click/submit; neither is configured. |
| Generated `dist` resources | Local `assets/app.*.css`, `assets/app.js`, local WOFF2, logo/icon assets. | No external runtime asset URL found in rendered EN/BN pages. |
| Generated `dist` contact | Direct anchor to `https://wa.me/[placeholder]`; app JS builds WhatsApp URL from the form. | External destination, placeholder is invalid until configured. |
| Static CSS/data | Film-grain is data-URI SVG; reference contains `www.w3.org` namespace inside SVG data. | Embedded data, not a network request. |
| Tracking/backend | No analytics tag, beacon, remote API, or server submit in inspected code. Frozen language preference uses localStorage key `zunahr-lang`; generated app does not persist form fields. | No analytics/backend found; local language preference is stored by frozen copy. |
| Documentation URLs | `FONTS.md` lists Google Fonts GitHub download URLs. | Documentation/build instructions only, not page runtime requests. |

### Fonts

- Reference/frozen page loads Plus Jakarta Sans, JetBrains Mono and Anek Bangla from Google Fonts (requested CSS weights include several weights beyond the local subsets).
- `assets/fonts/` contains self-hosted Plus Jakarta Sans Latin 400/600/800, JetBrains Mono Latin 500, Anek Bangla Latin/Bengali 400/600, and all three OFL licences. No Source Sans, Source Serif or Noto Bengali files are present.
- Generated output includes the WOFF2 assets; this is the later static-delivery branch.

## Metadata, links, form behavior and accessibility

| Item | Preserved reference | `site/index.html` | Generated `dist` |
| --- | --- | --- | --- |
| `lang` | `en` | `en`, switched dynamically to `bn` | `en` at `/`, `bn` at `/bn/` |
| Title/description | Original marketing title/claiming description | `Zunahr | Patient serials and follow-up`; small-team learning description | Localized title/description from JSON |
| Canonical / hreflang | Missing | Missing | Canonical and EN/BN/x-default alternate links present |
| Open Graph | Missing | Missing | locale/site_name/title/description/url; no `og:image` |
| JSON-LD | Missing | Missing | No JSON-LD element rendered; `src/partials/jsonld.html` exists but is not in `makePage`’s partial list |
| Icons | Missing | Missing | favicon and Apple touch icon linked; webmanifest exists but no manifest link in inspected head |
| Heading | Reference contains a single h1 | One h1 | One h1 on each generated route |
| Alt text/dimensions | Four identical embedded marks; old alt labels | Four “Zunahr mark” alts; dimensions omitted | Responsive local marks/wordmarks with width/height and alt |
| Contact | Original email address link | `mailto:[placeholder]` plus modal requiring name/email/selects | WhatsApp CTA; modal name/phone/free-text specialty/headache; placeholder validation |
| Submit destination | Original behavior was audit/email-oriented | Builds a `wa.me/[placeholder]` URL; sends no email or backend request | `src/js/app.js` validates 8–15 digits, builds `wa.me`, opens/fallback navigates; placeholder displays error |
| Privacy reminder | Missing | Missing | Missing |
| Domain/subdomain | Original brand copy uses `zunahr.com` | `doctor.zunahr.com` and `zunahr.com` text | Canonical, sitemap, robots and footer use `doctor.zunahr.com` |

Observed unresolved generated data: phone, WhatsApp and email are `[placeholder]`; `content/en.json`/`bn.json` role placeholders render beside all three founders in `dist`. `site/index.html` shows the count “3” but no founder names/roles. `content/site.json` has Mashhud, Shafayet, Azmayen and no verified roles. No address or registration number is present.

## Visible string inventory

Inventory includes literal text nodes outside scripts/styles, accessibility/placeholder strings, active locale dictionaries, dynamic workflow data, and all localized JSON leaf values used to build the two routes. Entries are recorded exactly as found; repeated text nodes are retained where they appear.

### Untouched reference (English default) — 172 visible text nodes

| # | Text |
| --- | --- |
| 1 | ZUNAHR — Less admin, fuller schedules for private practice doctors |
| 2 | ZUNAHR |
| 3 | What it does |
| 4 | A day with Zunahr |
| 5 | Your numbers |
| 6 | Your specialty |
| 7 | HIPAA & SOC2 READY |
| 8 | EN |
| 9 | বাংলা |
| 10 | Book a free audit |
| 11 | 01 // What it does |
| 12 | 02 // A day with Zunahr |
| 13 | 03 // Your numbers |
| 14 | 04 // Your specialty |
| 15 | Book a free audit |
| 16 | BUILT FOR PRIVATE PRACTICE |
| 17 | Your front desk, handled |
| 18 | BEFORE THE VISIT |
| 19 | Intake and insurance, done |
| 20 | NEW PATIENTS |
| 21 | Booked after hours, too |
| 22 | FOR DOCTORS |
| 23 | \| |
| 24 | Solo practices, group clinics & specialists |
| 25 | Leave clinic on time. Keep your schedule full. |
| 26 | Zunahr handles the work that keeps you late: new-patient inquiries, intake forms, insurance checks, reminders, and billing follow-up. You spend your day with patients, not paperwork, and get back 14+ hours every week. |
| 27 | Get my free practice audit |
| 28 | → |
| 29 | → How much is admin costing me? |
| 30 | A TYPICAL DAY IN YOUR CLINIC |
| 31 | WORKING IN THE BACKGROUND |
| 32 | NEW-PATIENT REPLY TIME |
| 33 | 28 |
| 34 | sec |
| 35 | ↑ 3.4x more inquiries get booked |
| 36 | FEWER NO-SHOWS |
| 37 | -74 |
| 38 | % |
| 39 | Cancelled slots refilled from your waitlist |
| 40 | TIME BACK PER DOCTOR |
| 41 | 14.6 hrs a week no longer spent on admin |
| 42 | 360° |
| 43 | ZUNAHR |
| 44 | ZUNAHR.COM |
| 45 | HIPAA-compliant, BAA signed |
| 46 | • |
| 47 | 99.99% uptime |
| 48 | • |
| 49 | Syncs with your EHR |
| 50 | 360° |
| 51 | 01 // WHAT ZUNAHR TAKES OFF YOUR PLATE |
| 52 | Everything between a patient’s first message and their final payment, handled. |
| 53 | Zunahr works alongside your current EHR. Your staff learns nothing new, and nothing changes in how you practice medicine. |
| 54 | MODULE 01 |
| 55 | +42% NEW PATIENTS |
| 56 | More new patients, without more marketing work |
| 57 | Turn local searches and referral inquiries into booked appointments. Zunahr answers every inquiry within seconds by text, web chat or phone, day or night, and builds your Google reviews so the right patients find you. |
| 58 | → Google visibility & reviews |
| 59 | Booked in under 45 seconds |
| 60 | MODULE 02 |
| 61 | 92% OF FORMS DONE BEFORE THE VISIT |
| 62 | Patients arrive ready, with the chart already started |
| 63 | No more clipboards or phone tag. Patients complete their history, symptoms, photos and consent forms on their phone before they arrive. Zunahr verifies insurance and drafts a structured SOAP note in your EHR for you to review and sign. |
| 64 | → Insurance verified before they arrive |
| 65 | SOAP notes ready to sign |
| 66 | MODULE 03 |
| 67 | 74% FEWER NO-SHOWS |
| 68 | Fewer no-shows, fewer empty slots |
| 69 | Protect your chair time. Text reminders confirm attendance, and when a patient cancels, Zunahr offers the slot to matched patients on your waitlist and refills it within minutes. |
| 70 | → Cancelled slots refilled |
| 71 | No wasted appointment slots |
| 72 | MODULE 04 |
| 73 | 3.1x PATIENT LIFETIME VALUE |
| 74 | Get paid faster. Bring patients back. |
| 75 | Stop losing revenue to claim denials and forgotten follow-ups. Zunahr checks ICD-10/CPT claims before submission, texts patients an easy pay link, and sends 6-month and annual recall reminders for you. |
| 76 | → Claim checks & text-to-pay |
| 77 | Recall reminders sent for you |
| 78 | 02 // A DAY AT YOUR FRONT DESK |
| 79 | Here’s what your front desk does when Zunahr runs it. |
| 80 | New patient inquiry |
| 81 | Cancellation |
| 82 | After the visit |
| 83 | PIPELINE A // NEW PATIENT INQUIRY → ELIGIBILITY → EHR BOOKING |
| 84 | TOTAL ELAPSED: 38 SECONDS |
| 85 | 03 // WHAT YOUR CLINIC IS LEAVING ON THE TABLE |
| 86 | Enter your numbers. See what you’d get back. |
| 87 | Adjust your clinic’s current numbers to estimate the hours you’d reclaim each year and the new revenue from more bookings and fewer no-shows. |
| 88 | Weekly Patient Visits |
| 89 | 85 visits / wk |
| 90 | 20 (Solo practice) |
| 91 | 135 (Busy Clinic) |
| 92 | 250+ (Multi-doctor group) |
| 93 | Avg. Revenue Per Visit ($) |
| 94 | $260 |
| 95 | $100 (Primary Care) |
| 96 | $650 (Specialist) |
| 97 | $1,500 (Surgical / Aesthetic) |
| 98 | Hours of admin & charting per week |
| 99 | 18 hrs / wk |
| 100 | 5 hrs |
| 101 | 25 hrs |
| 102 | 45 hrs |
| 103 | ESTIMATED NEW REVENUE PER YEAR |
| 104 | +$284,440 |
| 105 | From roughly 25% more booked visits: new patients plus refilled cancellation slots. |
| 106 | YOUR TIME BACK |
| 107 | 684 hrs |
| 108 | / yr |
| 109 | About 17 full clinic weeks of admin time back |
| 110 | MONTHLY NEW REVENUE |
| 111 | +$23,703 |
| 112 | / mo |
| 113 | Estimate based on your numbers |
| 114 | Get a plan built around my numbers |
| 115 | → |
| 116 | 04 // BUILT AROUND YOUR SPECIALTY |
| 117 | Set up around how your specialty actually runs. |
| 118 | Whether you run a solo consultation practice or a multi-chair surgical and wellness center, Zunahr follows your clinical protocols and fits your EHR. |
| 119 | SPECIALTY 01 |
| 120 | Surgical, Ortho & Dermatology |
| 121 | Pre-op clearance checklists, follow-up on high-value procedure inquiries, photo-based triage, and post-procedure recovery check-ins. |
| 122 | SPECIALTY 02 |
| 123 | Dental, Aesthetics & MedSpa |
| 124 | Instant replies to Instagram and Google inquiries, deposits that cut last-minute cancellations, and automatic 6-month hygiene or treatment recalls. |
| 125 | SPECIALTY 03 |
| 126 | Concierge & Direct Primary Care |
| 127 | White-glove patient messaging, membership onboarding, lab-result follow-up scheduling, and recurring billing, all handled for you. |
| 128 | PATIENT DATA SECURITY & EHR COMPATIBILITY |
| 129 | HIPAA-compliant, BAA signed, and your patient data is never used to train AI. |
| 130 | All protected health information (PHI) is encrypted end-to-end (AES-256) in an isolated environment for your practice alone. Two-way HL7/FHIR sync works alongside your existing EHR. |
| 131 | Athenahealth |
| 132 | DrChrono |
| 133 | Elation |
| 134 | Jane App |
| 135 | Epic / FHIR |
| 136 | 05 // TRY IT ON YOUR PRACTICE |
| 137 | Take your evenings back. |
| 138 | Book a free 20-minute practice audit. We’ll map how patients find and reach you today, find where your front desk loses time and bookings, and give you a clear plan to fix it, live within 14 days. |
| 139 | Book Free Practice Audit → |
| 140 | → hello@zunahr.com |
| 141 | ZUNAHR |
| 142 | © 2026 ZUNAHR INC. |
| 143 | Source : zunahr.com |
| 144 | HIPAA / BAA Compliant |
| 145 | SOC2 Type II |
| 146 | What it does |
| 147 | Your numbers |
| 148 | 360° |
| 149 | ✕ |
| 150 | FREE 20-MINUTE PRACTICE AUDIT |
| 151 | Book your free practice audit |
| 152 | Get a plan for your specialty: where time and patients are slipping away, and how to win them back. |
| 153 | Your name (physician or practice director) |
| 154 | Work Email |
| 155 | Medical Specialty |
| 156 | Dermatology / Aesthetics |
| 157 | Dental / Orthodontics |
| 158 | Orthopedics / Surgical |
| 159 | Primary Care / Concierge |
| 160 | Cardiology / Internal Med |
| 161 | Multi-Specialty Group |
| 162 | Biggest priority right now |
| 163 | Bring in more new patients |
| 164 | Cut no-shows and refill my schedule |
| 165 | Spend less time on charting and admin |
| 166 | Take care of everything, front desk to billing |
| 167 | Book my free audit → |
| 168 | ✓ |
| 169 | Your audit is booked |
| 170 | Thank you. We’re preparing your practice audit. |
| 171 | SENT TO: |
| 172 | Return to Zunahr.com |

### Frozen working copy (English default) — 171 visible text nodes

| # | Text |
| --- | --- |
| 1 | Zunahr \| Patient serials and follow-up |
| 2 | ZUNAHR |
| 3 | What we do |
| 4 | How we work |
| 5 | No-shows |
| 6 | Who we are |
| 7 | CHATTOGRAM, BD |
| 8 | EN |
| 9 | বাংলা |
| 10 | Contact |
| 11 | 01 // What we do |
| 12 | 02 // How we work |
| 13 | 03 // No-shows |
| 14 | 04 // Who we are |
| 15 | Contact |
| 16 | A SMALL TEAM IN CHATTOGRAM |
| 17 | Serials, made simple |
| 18 | FIRST WE LISTEN |
| 19 | Listen. Pick one fix. |
| 20 | DATA CARE |
| 21 | Times and phones only |
| 22 | SMALL TEAM |
| 23 | \| |
| 24 | Based in Chattogram, Bangladesh |
| 25 | Patient serials and follow-up, made simple. |
| 26 | We are a small team in Chattogram. We are learning how doctors manage patient serials and follow-up, and working with them on the one thing that costs the most time. |
| 27 | Talk to us on WhatsApp |
| 28 | → |
| 29 | → Missed appointments cost? |
| 30 | FREE FIRST CONVERSATION |
| 31 | CHATTOGRAM |
| 32 | 15-MINUTE CONVERSATION |
| 33 | 15 |
| 34 | min |
| 35 | Free conversation |
| 36 | FOUNDERS |
| 37 | 3 |
| 38 | A small team in Chattogram |
| 39 | 1 |
| 40 | CITY: CHATTOGRAM |
| 41 | Z |
| 42 | ZUNAHR |
| 43 | zunahr.com |
| 44 | Appointment times only |
| 45 | • |
| 46 | Permission |
| 47 | • |
| 48 | No data sold |
| 49 | Z |
| 50 | 01 // WHAT WE DO |
| 51 | We listen, find one task, and fix it with you. |
| 52 | We start by listening to how your chamber handles patient serials and where follow-up takes most effort. |
| 53 | SERIALS |
| 54 | 01 LISTEN |
| 55 | Patient serials, made simple |
| 56 | We listen to how your chamber handles patient serials, where follow-up fits, and which task takes the most time. We ask what you have tried before discussing one small change together. No medical details are needed. |
| 57 | Serials |
| 58 | We listen first |
| 59 | FOLLOW-UP |
| 60 | 02 FIND |
| 61 | One follow-up task |
| 62 | After listening to your current process, we work with you to identify the follow-up task that takes the most time. We talk through how it is handled today and whether one small change is worth trying. |
| 63 | Follow-up |
| 64 | One task |
| 65 | ONE FIX |
| 66 | 03 FIX |
| 67 | One fix, in writing |
| 68 | We agree in writing on one small fix and a free trial period. The doctor and our team decide what the trial covers, what changes, and when to review whether it helped. |
| 69 | Free trial |
| 70 | Agreed in writing |
| 71 | DATA |
| 72 | 04 KEEP IT SAFE |
| 73 | Patient data, handled simply |
| 74 | With the doctor’s written permission, we use only appointment times and phone numbers. We never request or use medical details, and we do not sell data. We agree what is needed before starting. |
| 75 | Written permission |
| 76 | No data sold |
| 77 | 02 // HOW WE WORK |
| 78 | A simple illustration of how we begin together. |
| 79 | Booking |
| 80 | Missed visit |
| 81 | Follow-up |
| 82 | A // BOOKING |
| 83 | ILLUSTRATION ONLY |
| 84 | 03 // MISSED APPOINTMENTS |
| 85 | What do missed appointments cost you? |
| 86 | Example values, change them. This is arithmetic on your own numbers. It does not promise what we can recover. |
| 87 | Patients per week |
| 88 | 85 / wk |
| 89 | 20 |
| 90 | 135 |
| 91 | 250 |
| 92 | Fee per visit (BDT) |
| 93 | 1000 |
| 94 | 500 BDT |
| 95 | 1,000 BDT |
| 96 | 2,000 BDT |
| 97 | Missed appointments per week |
| 98 | 5 / wk |
| 99 | 2 |
| 100 | 5 |
| 101 | 10 |
| 102 | MISSED VALUE / MONTH (BDT) |
| 103 | 21,500 |
| 104 | At 4.3 weeks per month. |
| 105 | YEAR VALUE BDT |
| 106 | 258,000 |
| 107 | / yr |
| 108 | Calculated from your values |
| 109 | MISSED / YEAR |
| 110 | 260 |
| 111 | / yr |
| 112 | Based on your values |
| 113 | Free conversation |
| 114 | → |
| 115 | 04 // WHO WE ARE |
| 116 | How we handle patient data |
| 117 | We listen to how your chamber handles serials and follow-up, then choose the task that takes the most time and agree on one fix together in writing. |
| 118 | PRACTICE |
| 119 | Solo practices |
| 120 | We listen to how your practice handles serials and follow-up, then choose one fix together. Any trial is agreed in writing. |
| 121 | PRACTICE |
| 122 | Small clinics |
| 123 | We listen to how your clinic handles serials and follow-up, then choose one fix together. Any trial is agreed in writing. |
| 124 | PRACTICE |
| 125 | Specialist chambers |
| 126 | We listen to your chamber’s process, then choose one task to improve together. Any trial is agreed in writing. |
| 127 | HOW WE HANDLE PATIENT DATA |
| 128 | We never ask for medical details. |
| 129 | We use appointment times and phone numbers only with the doctor’s written permission. We never ask for or use medical details. We do not sell data or exceed our agreed scope. |
| 130 | Times only |
| 131 | Phones |
| 132 | Written |
| 133 | No med |
| 134 | Not sold |
| 135 | 05 // CONTACT |
| 136 | Free conversation |
| 137 | Book a free 15-minute conversation. We’ll listen to how your chamber handles patient serials and follow-up, then discuss one task that takes the most time. No medical details are needed. |
| 138 | Free conversation |
| 139 | [email] |
| 140 | ZUNAHR |
| 141 | © 2026 Zunahr |
| 142 | doctor.zunahr.com |
| 143 | Chattogram |
| 144 | Bangladesh |
| 145 | What we do |
| 146 | No-shows |
| 147 | Z |
| 148 | ✕ |
| 149 | FREE 15-MINUTE CONVERSATION |
| 150 | Book a free conversation |
| 151 | Tell us how your chamber handles patient serials and follow-up, and which task takes the most time. |
| 152 | Your name |
| 153 | Email |
| 154 | Specialty |
| 155 | Solo practice |
| 156 | Small clinic |
| 157 | Specialist chamber |
| 158 | Something else |
| 159 | Not sure |
| 160 | Other |
| 161 | Biggest headache |
| 162 | Patient serials |
| 163 | Missed appointments |
| 164 | Follow-up |
| 165 | Other |
| 166 | Free conversation → |
| 167 | ✓ |
| 168 | Message ready |
| 169 | Opens WhatsApp; nothing is stored here. |
| 170 | UNSAVED |
| 171 | Back to Zunahr |

### Generated route / (English) — 74 visible text nodes

| # | Text |
| --- | --- |
| 1 | Zunahr — Patient serials and follow-up |
| 2 | What we do |
| 3 | How we work |
| 4 | Missed appointments |
| 5 | Who we are |
| 6 | Contact |
| 7 | বাংলা |
| 8 | A small team in Chattogram |
| 9 | Patient serials and follow-up, made simple. |
| 10 | We are learning how doctors manage patient serials and follow-up, and working with them on the one thing that costs the most time. |
| 11 | Talk to us on WhatsApp |
| 12 | What do missed appointments cost me? |
| 13 | 01 |
| 14 | Listen |
| 15 | 02 |
| 16 | Find one task |
| 17 | 03 |
| 18 | Agree in writing |
| 19 | 01 |
| 20 | What we do |
| 21 | Serials |
| 22 | We listen to how your chamber handles patient serials. |
| 23 | Follow-up |
| 24 | We find the one follow-up task that costs you the most time. |
| 25 | One fix, in writing |
| 26 | We work with you on that one thing, free for a trial period agreed in writing, without medical details. |
| 27 | 02 |
| 28 | How we work |
| 29 | We begin by listening. Together, we choose one task and write down what the trial includes. |
| 30 | 03 |
| 31 | What do missed appointments cost you? |
| 32 | Use your own figures to see the arithmetic for missed visits. |
| 33 | Example values, change them |
| 34 | Patients per week |
| 35 | 40 |
| 36 | Missed appointments per week |
| 37 | 4 |
| 38 | Fee per visit (BDT) |
| 39 | 500 |
| 40 | Missed appointments per month × fee |
| 41 | 17.2 × 500 |
| 42 | 8,600 |
| 43 | BDT / month |
| 44 | Based on 4.3 weeks per month. |
| 45 | This is arithmetic on your own numbers. It does not promise what we can recover. |
| 46 | 04 |
| 47 | How we handle patient data |
| 48 | Only with the doctor's written permission, we use appointment times and phone numbers. We never use medical details, and we do not sell data. |
| 49 | Who we are |
| 50 | Mashhud |
| 51 | [Role] |
| 52 | Shafayet |
| 53 | [Role] |
| 54 | Azmayen |
| 55 | [Role] |
| 56 | 05 |
| 57 | Book a free 15-minute conversation |
| 58 | Start a conversation |
| 59 | Phone |
| 60 | [placeholder] |
| 61 | WhatsApp |
| 62 | [placeholder] |
| 63 | Email |
| 64 | [placeholder] |
| 65 | × |
| 66 | A conversation with Zunahr |
| 67 | Name |
| 68 | Phone or WhatsApp |
| 69 | Specialty |
| 70 | Biggest headache |
| 71 | Continue to WhatsApp |
| 72 | This opens WhatsApp with your message. Nothing is stored on this site. |
| 73 | The WhatsApp contact link is still a placeholder. Please contact the team directly. |
| 74 | © 2026 Zunahr · doctor.zunahr.com · Chattogram, Bangladesh |

### Generated route /bn/ (Bangla) — 74 visible text nodes

| # | Text |
| --- | --- |
| 1 | Zunahr — রোগীর সিরিয়াল ও ফলো-আপ |
| 2 | আমরা যা করি |
| 3 | আমরা যেভাবে কাজ করি |
| 4 | রোগী না এলে |
| 5 | আমরা কারা |
| 6 | যোগাযোগ |
| 7 | English |
| 8 | চট্টগ্রামের একটি ছোট দল |
| 9 | রোগীর সিরিয়াল ও ফলো-আপ—সহজভাবে। |
| 10 | ডাক্তাররা রোগীর সিরিয়াল ও ফলো-আপ কীভাবে সামলান, আমরা তা জানার চেষ্টা করছি। যে কাজটি সবচেয়ে বেশি সময় নেয়, সেটি নিয়ে তাঁদের সঙ্গে কাজ করছি। |
| 11 | WhatsApp-এ কথা বলুন |
| 12 | রোগী না এলে কত খরচ হয়? |
| 13 | ০১ |
| 14 | শুনি |
| 15 | ০২ |
| 16 | একটি কাজ খুঁজি |
| 17 | ০৩ |
| 18 | লিখিতভাবে ঠিক করি |
| 19 | ০১ |
| 20 | আমরা যা করি |
| 21 | রোগীর সিরিয়াল |
| 22 | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, আমরা তা শুনি। |
| 23 | ফলো-আপ |
| 24 | ফলো-আপের কোন একটি কাজে আপনার সবচেয়ে বেশি সময় যায়, তা আমরা খুঁজে দেখি। |
| 25 | একটি সমাধান, লিখিতভাবে |
| 26 | চিকিৎসার তথ্য ছাড়াই, লিখিতভাবে ঠিক করা পরীক্ষামূলক সময়ের জন্য আমরা আপনার সঙ্গে সেই একটি কাজের সমাধান করি—কোনো খরচ ছাড়া। |
| 27 | ০২ |
| 28 | আমরা যেভাবে কাজ করি |
| 29 | আগে আপনার কথা শুনি। তারপর একসঙ্গে একটি কাজ বেছে নিয়ে পরীক্ষামূলকভাবে কী করা হবে, তা লিখে রাখি। |
| 30 | ০৩ |
| 31 | রোগী না এলে আপনার কত খরচ হয়? |
| 32 | নিজের হিসাব দিয়ে না-আসা রোগীর জন্য অঙ্কটি দেখুন। |
| 33 | উদাহরণের মান—নিজের হিসাব দিয়ে বদলে নিন |
| 34 | সপ্তাহে রোগীর সংখ্যা |
| 35 | 40 |
| 36 | সপ্তাহে অনুপস্থিত অ্যাপয়েন্টমেন্ট |
| 37 | 4 |
| 38 | প্রতি ভিজিটের ফি (টাকা) |
| 39 | 500 |
| 40 | মাসে অনুপস্থিত অ্যাপয়েন্টমেন্ট × ফি |
| 41 | 17.2 × 500 |
| 42 | 8,600 |
| 43 | টাকা / মাস |
| 44 | মাসে ৪.৩ সপ্তাহ ধরে হিসাব। |
| 45 | এটি আপনার দেওয়া সংখ্যার গাণিতিক হিসাব। কতটা ফেরত পাওয়া যাবে, তার কোনো প্রতিশ্রুতি নয়। |
| 46 | ০৪ |
| 47 | রোগীর তথ্য আমরা যেভাবে সামলাই |
| 48 | শুধু ডাক্তারের লিখিত অনুমতি থাকলে আমরা অ্যাপয়েন্টমেন্টের সময় ও ফোন নম্বর ব্যবহার করি। চিকিৎসার তথ্য কখনো ব্যবহার করি না, তথ্য বিক্রিও করি না। |
| 49 | আমরা কারা |
| 50 | Mashhud |
| 51 | [ভূমিকা] |
| 52 | Shafayet |
| 53 | [ভূমিকা] |
| 54 | Azmayen |
| 55 | [ভূমিকা] |
| 56 | ০৫ |
| 57 | বিনা খরচে ১৫ মিনিট কথা বলুন |
| 58 | কথা শুরু করুন |
| 59 | ফোন |
| 60 | [placeholder] |
| 61 | WhatsApp |
| 62 | [placeholder] |
| 63 | ইমেইল |
| 64 | [placeholder] |
| 65 | × |
| 66 | Zunahr-এর সঙ্গে কথা বলুন |
| 67 | নাম |
| 68 | ফোন বা WhatsApp |
| 69 | বিশেষত্ব |
| 70 | সবচেয়ে সময়সাপেক্ষ কাজ |
| 71 | WhatsApp-এ এগিয়ে যান |
| 72 | আপনার বার্তাসহ WhatsApp খুলবে। এই সাইটে কোনো তথ্য জমা থাকে না। |
| 73 | WhatsApp যোগাযোগের ঠিকানাটি এখনও অস্থায়ী। অনুগ্রহ করে সরাসরি দলের সঙ্গে যোগাযোগ করুন। |
| 74 | © ২০২৬ Zunahr · doctor.zunahr.com · চট্টগ্রাম, বাংলাদেশ |

### Reference attributes — alt/title/ARIA/placeholder strings

| Element | Attribute | Value |
| --- | --- | --- |
| nav | aria-label | Primary Navigation |
| img | alt | Zunahr Chrome Silver Z Logo |
| div | aria-label | Language / ভাষা |
| button | aria-label | Toggle Menu |
| img | alt | Zunahr Emblem |
| div | aria-label | Automation Workflows |
| img | alt | Zunahr Chrome Z Emblem |
| img | alt | Zunahr Logo |
| button | aria-label | Close Modal |
| input | placeholder | Dr. Elena Vance, MD |
| input | placeholder | dr.vance@clinic.com |

### Frozen-copy attributes — alt/title/ARIA/placeholder strings

| Element | Attribute | Value |
| --- | --- | --- |
| nav | aria-label | Primary Navigation |
| img | alt | Zunahr mark |
| div | aria-label | Language / ভাষা |
| button | aria-label | Toggle Menu |
| img | alt | Zunahr mark |
| div | aria-label | Patient follow-up |
| img | alt | Zunahr mark |
| img | alt | Zunahr mark |
| button | aria-label | Close Modal |
| input | placeholder | [name] |
| input | placeholder | [email placeholder] |

### Reference: I18N_BN (135 English-to-Bangla entries)

| English key | Bangla value |
| --- | --- |
| HIPAA & SOC2 READY | HIPAA ও SOC2 প্রস্তুত |
| sec | সেকেন্ড |
| MODULE 01 | মডিউল ০১ |
| MODULE 02 | মডিউল ০২ |
| MODULE 03 | মডিউল ০৩ |
| 74% FEWER NO-SHOWS | ৭৪% কম না-আসা |
| MODULE 04 | মডিউল ০৪ |
| Weekly Patient Visits | সাপ্তাহিক রোগী ভিজিট |
| 135 (Busy Clinic) | ১৩৫ (ব্যস্ত ক্লিনিক) |
| Avg. Revenue Per Visit ($) | প্রতি ভিজিটে গড় আয় ($) |
| $100 (Primary Care) | $১০০ (প্রাথমিক চিকিৎসা) |
| $650 (Specialist) | $৬৫০ (বিশেষজ্ঞ) |
| $1,500 (Surgical / Aesthetic) | $১,৫০০ (সার্জারি / অ্যাস্থেটিক) |
| 5 hrs | ৫ ঘণ্টা |
| 25 hrs | ২৫ ঘণ্টা |
| 45 hrs | ৪৫ ঘণ্টা |
| MONTHLY NEW REVENUE | মাসিক নতুন আয় |
| SPECIALTY 01 | বিশেষত্ব ০১ |
| Surgical, Ortho & Dermatology | সার্জারি, অর্থোপেডিক্স ও চর্মরোগ |
| SPECIALTY 02 | বিশেষত্ব ০২ |
| Dental, Aesthetics & MedSpa | ডেন্টাল, অ্যাস্থেটিক্স ও মেডস্পা |
| SPECIALTY 03 | বিশেষত্ব ০৩ |
| Concierge & Direct Primary Care | কনসিয়ের্জ ও ডিরেক্ট প্রাইমারি কেয়ার |
| Book Free Practice Audit → | বিনামূল্যে প্র্যাকটিস অডিট বুক করুন → |
| © 2026 ZUNAHR INC. | © ২০২৬ ZUNAHR INC. |
| Source : zunahr.com | সূত্র : zunahr.com |
| HIPAA / BAA Compliant | HIPAA / BAA-সম্মত |
| SOC2 Type II | SOC2 টাইপ II |
| Work Email | কর্মক্ষেত্রের ইমেইল |
| Medical Specialty | চিকিৎসা-বিশেষত্ব |
| Dermatology / Aesthetics | চর্মরোগ / অ্যাস্থেটিক্স |
| Dental / Orthodontics | ডেন্টাল / অর্থোডন্টিক্স |
| Orthopedics / Surgical | অর্থোপেডিক্স / সার্জারি |
| Primary Care / Concierge | প্রাইমারি কেয়ার / কনসিয়ের্জ |
| Cardiology / Internal Med | কার্ডিওলজি / ইন্টারনাল মেডিসিন |
| Multi-Specialty Group | মাল্টি-স্পেশালিটি গ্রুপ |
| Return to Zunahr.com | Zunahr.com-এ ফিরে যান |
| 28 | ২৮ |
| -74 | -৭৪ |
| What it does | কী করে |
| A day with Zunahr | Zunahr-এর একটি দিন |
| Your numbers | আপনার হিসাব |
| Your specialty | আপনার বিশেষত্ব |
| Book a free audit | বিনামূল্যে অডিট বুক করুন |
| 01 // What it does | ০১ // কী করে |
| 02 // A day with Zunahr | ০২ // Zunahr-এর একটি দিন |
| 03 // Your numbers | ০৩ // আপনার হিসাব |
| 04 // Your specialty | ০৪ // আপনার বিশেষত্ব |
| BUILT FOR PRIVATE PRACTICE | প্রাইভেট প্র্যাকটিসের জন্য তৈরি |
| Your front desk, handled | আপনার ফ্রন্ট ডেস্ক, সামলানো |
| BEFORE THE VISIT | ভিজিটের আগে |
| Intake and insurance, done | ইনটেক ও বিমা যাচাই সম্পন্ন |
| NEW PATIENTS | নতুন রোগী |
| Booked after hours, too | চেম্বারের সময়ের পরেও বুকিং |
| FOR DOCTORS | ডাক্তারদের জন্য |
| Solo practices, group clinics & specialists | একক প্র্যাকটিস, গ্রুপ ক্লিনিক ও বিশেষজ্ঞ |
| Leave clinic on time. Keep your schedule full. | সময়মতো চেম্বার ছাড়ুন। সিডিউল ভরা রাখুন। |
| Zunahr handles the work that keeps you late: new-patient inquiries, intake forms, insurance checks, reminders, and billing follow-up. You spend your day with patients, not paperwork, and get back 14+ hours every week. | যে কাজগুলো আপনাকে দেরি করিয়ে দেয়—নতুন রোগীর জিজ্ঞাসা, ইনটেক ফর্ম, বিমা যাচাই, রিমাইন্ডার আর বিলিংয়ের ফলো-আপ—সেগুলো Zunahr সামলায়। আপনার দিন কাটে রোগীদের সঙ্গে, কাগজপত্রে নয়; প্রতি সপ্তাহে ফিরে পান ১৪+ ঘণ্টা। |
| Get my free practice audit | আমার বিনামূল্যে প্র্যাকটিস অডিট নিন |
| → How much is admin costing me? | → অ্যাডমিন কাজে আমার কত ক্ষতি হচ্ছে? |
| A TYPICAL DAY IN YOUR CLINIC | আপনার ক্লিনিকের একটি সাধারণ দিন |
| WORKING IN THE BACKGROUND | পেছনে কাজ করছে |
| NEW-PATIENT REPLY TIME | নতুন রোগীকে উত্তর দেওয়ার সময় |
| ↑ 3.4x more inquiries get booked | ↑ ৩.৪ গুণ বেশি জিজ্ঞাসা বুকিংয়ে রূপ নেয় |
| FEWER NO-SHOWS | কম না-আসা রোগী |
| Cancelled slots refilled from your waitlist | বাতিল হওয়া স্লট ওয়েটলিস্ট থেকে পূরণ |
| TIME BACK PER DOCTOR | প্রতি ডাক্তারের ফিরে পাওয়া সময় |
| 14.6 hrs a week no longer spent on admin | অ্যাডমিন কাজে আর সপ্তাহে ১৪.৬ ঘণ্টা যায় না |
| ZUNAHR.COM | ZUNAHR.COM |
| HIPAA-compliant, BAA signed | HIPAA-সম্মত, BAA স্বাক্ষরিত |
| 99.99% uptime | ৯৯.৯৯% আপটাইম |
| Syncs with your EHR | আপনার EHR-এর সঙ্গে সিঙ্ক |
| 01 // WHAT ZUNAHR TAKES OFF YOUR PLATE | ০১ // Zunahr আপনার কাঁধ থেকে যা নামিয়ে দেয় |
| Everything between a patient’s first message and their final payment, handled. | রোগীর প্রথম বার্তা থেকে শেষ পেমেন্ট পর্যন্ত সবকিছু সামলানো। |
| Zunahr works alongside your current EHR. Your staff learns nothing new, and nothing changes in how you practice medicine. | Zunahr আপনার বর্তমান EHR-এর পাশাপাশি কাজ করে। আপনার স্টাফকে নতুন কিছু শিখতে হয় না, আর আপনার চিকিৎসা-পদ্ধতিতেও কিছু বদলায় না। |
| +42% NEW PATIENTS | +৪২% নতুন রোগী |
| More new patients, without more marketing work | বাড়তি মার্কেটিং ছাড়াই আরও নতুন রোগী |
| Turn local searches and referral inquiries into booked appointments. Zunahr answers every inquiry within seconds by text, web chat or phone, day or night, and builds your Google reviews so the right patients find you. | স্থানীয় সার্চ আর রেফারেলের জিজ্ঞাসাকে বুক করা অ্যাপয়েন্টমেন্টে বদলে দিন। দিনে-রাতে যেকোনো সময় টেক্সট, ওয়েব চ্যাট বা ফোনে Zunahr কয়েক সেকেন্ডেই সাড়া দেয়, আর আপনার Google রিভিউ বাড়ায়—যাতে সঠিক রোগীরা আপনাকে খুঁজে পান। |
| → Google visibility & reviews | → Google-এ দৃশ্যমানতা ও রিভিউ |
| Booked in under 45 seconds | ৪৫ সেকেন্ডের কমে বুকিং |
| 92% OF FORMS DONE BEFORE THE VISIT | ৯২% ফর্ম ভিজিটের আগেই পূরণ |
| Patients arrive ready, with the chart already started | রোগী প্রস্তুত হয়ে আসেন, চার্ট আগেই শুরু |
| No more clipboards or phone tag. Patients complete their history, symptoms, photos and consent forms on their phone before they arrive. Zunahr verifies insurance and drafts a structured SOAP note in your EHR for you to review and sign. | ক্লিপবোর্ড আর বারবার ফোন করার ঝামেলা শেষ। আসার আগেই রোগী মোবাইলে নিজের ইতিহাস, উপসর্গ, ছবি ও সম্মতিপত্র পূরণ করেন। Zunahr বিমা যাচাই করে আপনার EHR-এ গুছিয়ে SOAP নোটের খসড়া লিখে রাখে—আপনি দেখে সই করবেন। |
| → Insurance verified before they arrive | → রোগী আসার আগেই বিমা যাচাই |
| SOAP notes ready to sign | সই করার জন্য প্রস্তুত SOAP নোট |
| Fewer no-shows, fewer empty slots | কম না-আসা, কম খালি স্লট |
| Protect your chair time. Text reminders confirm attendance, and when a patient cancels, Zunahr offers the slot to matched patients on your waitlist and refills it within minutes. | আপনার চেম্বারের সময় রক্ষা করুন। টেক্সট রিমাইন্ডারে উপস্থিতি নিশ্চিত হয়; কেউ বাতিল করলে Zunahr মিলে যাওয়া ওয়েটলিস্ট রোগীদের স্লটটি অফার করে কয়েক মিনিটেই পূরণ করে। |
| → Cancelled slots refilled | → বাতিল স্লট আবার পূরণ |
| No wasted appointment slots | কোনো অ্যাপয়েন্টমেন্ট স্লট নষ্ট নয় |
| 3.1x PATIENT LIFETIME VALUE | ৩.১ গুণ রোগীর লাইফটাইম ভ্যালু |
| Get paid faster. Bring patients back. | দ্রুত পেমেন্ট পান। রোগীদের ফিরিয়ে আনুন। |
| Stop losing revenue to claim denials and forgotten follow-ups. Zunahr checks ICD-10/CPT claims before submission, texts patients an easy pay link, and sends 6-month and annual recall reminders for you. | ক্লেইম প্রত্যাখ্যান আর ভুলে যাওয়া ফলো-আপে আয় হারানো বন্ধ করুন। জমা দেওয়ার আগে Zunahr ICD-10/CPT ক্লেইম যাচাই করে, রোগীকে সহজ পেমেন্ট লিংক টেক্সট করে এবং ৬ মাস ও বার্ষিক রিকল রিমাইন্ডার পাঠায়। |
| → Claim checks & text-to-pay | → ক্লেইম যাচাই ও টেক্সট-টু-পে |
| Recall reminders sent for you | রিকল রিমাইন্ডার আপনার হয়ে পাঠানো |
| 02 // A DAY AT YOUR FRONT DESK | ০২ // আপনার ফ্রন্ট ডেস্কের একটি দিন |
| Here’s what your front desk does when Zunahr runs it. | Zunahr চালালে আপনার ফ্রন্ট ডেস্ক যা করে, দেখুন। |
| New patient inquiry | নতুন রোগীর জিজ্ঞাসা |
| Cancellation | বাতিল |
| After the visit | ভিজিটের পর |
| 03 // WHAT YOUR CLINIC IS LEAVING ON THE TABLE | ০৩ // আপনার ক্লিনিক যা হাতছাড়া করছে |
| Enter your numbers. See what you’d get back. | আপনার সংখ্যা দিন। দেখুন কী ফিরে পাবেন। |
| Adjust your clinic’s current numbers to estimate the hours you’d reclaim each year and the new revenue from more bookings and fewer no-shows. | আপনার ক্লিনিকের বর্তমান সংখ্যাগুলো বদলে দেখুন—বছরে কত ঘণ্টা ফিরে পাবেন, আর বেশি বুকিং ও কম না-আসা থেকে কত নতুন আয় হবে, তার একটি আনুমানিক ধারণা পাবেন। |
| 20 (Solo practice) | ২০ (একক প্র্যাকটিস) |
| 250+ (Multi-doctor group) | ২৫০+ (একাধিক ডাক্তারের গ্রুপ) |
| Hours of admin & charting per week | সপ্তাহে অ্যাডমিন ও চার্টিংয়ের ঘণ্টা |
| ESTIMATED NEW REVENUE PER YEAR | বছরে আনুমানিক নতুন আয় |
| From roughly 25% more booked visits: new patients plus refilled cancellation slots. | প্রায় ২৫% বেশি বুক করা ভিজিট থেকে: নতুন রোগী ও পূরণ হওয়া বাতিল স্লট। |
| YOUR TIME BACK | আপনার ফিরে পাওয়া সময় |
| Estimate based on your numbers | আপনার সংখ্যার ভিত্তিতে আনুমানিক |
| Get a plan built around my numbers | আমার সংখ্যা অনুযায়ী পরিকল্পনা নিন |
| 04 // BUILT AROUND YOUR SPECIALTY | ০৪ // আপনার বিশেষত্ব অনুযায়ী সাজানো |
| Set up around how your specialty actually runs. | আপনার বিশেষত্ব যেভাবে চলে, সেভাবেই সাজানো। |
| Whether you run a solo consultation practice or a multi-chair surgical and wellness center, Zunahr follows your clinical protocols and fits your EHR. | আপনি একক কনসালটেশন চেম্বার চালান বা একাধিক চেয়ারের সার্জিক্যাল ও ওয়েলনেস সেন্টার—Zunahr আপনার ক্লিনিক্যাল প্রোটোকল মেনে চলে এবং আপনার EHR-এর সঙ্গে মানিয়ে যায়। |
| Pre-op clearance checklists, follow-up on high-value procedure inquiries, photo-based triage, and post-procedure recovery check-ins. | অপারেশনের আগের ক্লিয়ারেন্স চেকলিস্ট, উচ্চমূল্যের প্রসিজিওরের জিজ্ঞাসায় ফলো-আপ, ছবি-ভিত্তিক ট্রায়াজ এবং প্রসিজিওরের পরে সুস্থতার খোঁজ। |
| Instant replies to Instagram and Google inquiries, deposits that cut last-minute cancellations, and automatic 6-month hygiene or treatment recalls. | Instagram ও Google-এর জিজ্ঞাসায় তাৎক্ষণিক উত্তর, শেষ মুহূর্তের বাতিল কমাতে ডিপোজিট এবং ৬ মাস পরপর হাইজিন বা চিকিৎসার স্বয়ংক্রিয় রিকল। |
| White-glove patient messaging, membership onboarding, lab-result follow-up scheduling, and recurring billing, all handled for you. | রোগীর বার্তায় ব্যক্তিগত যত্ন, সদস্যপদ অনবোর্ডিং, ল্যাব রিপোর্টের পর ফলো-আপের সময় নির্ধারণ এবং পুনরাবৃত্ত বিলিং—সবই আপনার হয়ে সামলানো। |
| PATIENT DATA SECURITY & EHR COMPATIBILITY | রোগীর তথ্যের নিরাপত্তা ও EHR সামঞ্জস্য |
| HIPAA-compliant, BAA signed, and your patient data is never used to train AI. | HIPAA-সম্মত, BAA স্বাক্ষরিত, আর আপনার রোগীর তথ্য কখনও AI প্রশিক্ষণে ব্যবহৃত হয় না। |
| All protected health information (PHI) is encrypted end-to-end (AES-256) in an isolated environment for your practice alone. Two-way HL7/FHIR sync works alongside your existing EHR. | সকল সুরক্ষিত স্বাস্থ্য তথ্য (PHI) শুধু আপনার প্র্যাকটিসের জন্য আলাদা পরিবেশে এন্ড-টু-এন্ড এনক্রিপ্টেড (AES-256)। দ্বিমুখী HL7/FHIR সিঙ্ক আপনার বিদ্যমান EHR-এর পাশাপাশি কাজ করে। |
| 05 // TRY IT ON YOUR PRACTICE | ০৫ // আপনার প্র্যাকটিসে চালিয়ে দেখুন |
| Take your evenings back. | আপনার সন্ধ্যাগুলো ফিরিয়ে নিন। |
| Book a free 20-minute practice audit. We’ll map how patients find and reach you today, find where your front desk loses time and bookings, and give you a clear plan to fix it, live within 14 days. | ২০ মিনিটের একটি বিনামূল্যে প্র্যাকটিস অডিট বুক করুন। আজ রোগীরা কীভাবে আপনাকে খুঁজে পান ও যোগাযোগ করেন তা আমরা দেখব, ফ্রন্ট ডেস্কে কোথায় সময় ও বুকিং হারাচ্ছে তা খুঁজে বের করব, এবং ১৪ দিনের মধ্যে চালু করার মতো একটি স্পষ্ট পরিকল্পনা দেব। |
| FREE 20-MINUTE PRACTICE AUDIT | ২০ মিনিটের বিনামূল্যে প্র্যাকটিস অডিট |
| Book your free practice audit | আপনার বিনামূল্যে প্র্যাকটিস অডিট বুক করুন |
| Get a plan for your specialty: where time and patients are slipping away, and how to win them back. | আপনার বিশেষত্বের জন্য একটি পরিকল্পনা পান: কোথায় সময় আর রোগী হাতছাড়া হচ্ছে, আর কীভাবে ফিরিয়ে আনবেন। |
| Your name (physician or practice director) | আপনার নাম (ডাক্তার বা প্র্যাকটিস পরিচালক) |
| Biggest priority right now | এই মুহূর্তের সবচেয়ে বড় অগ্রাধিকার |
| Book my free audit → | আমার বিনামূল্যে অডিট বুক করুন → |
| Your audit is booked | আপনার অডিট বুক হয়েছে |
| Thank you. We’re preparing your practice audit. | ধন্যবাদ। আমরা আপনার প্র্যাকটিস অডিট প্রস্তুত করছি। |
| SENT TO: | পাঠানো হয়েছে: |
| Bring in more new patients | নতুন রোগী বাড়ান |
| Cut no-shows and refill my schedule | না-আসা কমান ও সিডিউল ভরুন |
| Spend less time on charting and admin | চার্টিং ও অ্যাডমিনে কম সময় দিন |
| Take care of everything, front desk to billing | ফ্রন্ট ডেস্ক থেকে বিলিং পর্যন্ত সবকিছু সামলান |

### Reference: I18N_ATTR_BN (5 English-to-Bangla entries)

| English key | Bangla value |
| --- | --- |
| Automation Workflows | অটোমেশন ওয়ার্কফ্লো |
| Toggle Menu | মেনু খুলুন বা বন্ধ করুন |
| Primary Navigation | প্রধান নেভিগেশন |
| Close Modal | বন্ধ করুন |
| Dr. Elena Vance, MD | ডা. এলেনা ভ্যান্স, MD |

### Reference: English workflow tab content (4 displayed fields)

| Scenario/field | String |
| --- | --- |
| intake.title | A // NEW PATIENT INQUIRY → INSURANCE CHECK → BOOKED |
| intake.badge | BOOKED IN 38 SECONDS |
| backfill.title | B // CANCELLATION → WAITLIST → SLOT REFILLED |
| backfill.badge | REVENUE RECOVERED: $480 |

### Reference: Bangla workflow tab content (4 displayed fields)

| Scenario/field | String |
| --- | --- |
| intake.title | ক // নতুন রোগীর জিজ্ঞাসা → বিমা যাচাই → বুকিং সম্পন্ন |
| intake.badge | ৩৮ সেকেন্ডে বুকিং সম্পন্ন |
| backfill.title | খ // বাতিল → ওয়েটলিস্ট → স্লট আবার পূরণ |
| backfill.badge | পুনরুদ্ধার হওয়া আয়: $৪৮০ |

### Frozen working copy: I18N_BN (153 English-to-Bangla entries)

| English key | Bangla value |
| --- | --- |
| What we do | কী করি |
| How we work | কাজের ধরন |
| Missed appointments | মিস অ্যাপয়েন্টমেন্ট |
| Who we are | আমরা কারা |
| Contact | যোগাযোগ |
| CHATTOGRAM, BANGLADESH | চট্টগ্রাম, বাংলাদেশ |
| A SMALL TEAM IN CHATTOGRAM | চট্টগ্রামের একটি ছোট দল |
| Serials, made simple | রোগীর সিরিয়াল সহজ করি |
| FIRST WE LISTEN | আগে শুনি |
| Listen first. Pick one fix. | আগে শুনি, তারপর একটি বিষয় বেছে নিই। |
| DATA CARE | তথ্য |
| Times and phones only | শুধু সময় ও ফোন নম্বর |
| Based in Chattogram, Bangladesh | আমরা চট্টগ্রাম, বাংলাদেশে আছি |
| Patient serials and follow-up, made simple. | রোগীর সিরিয়াল ও ফলো-আপ সহজ করি। |
| We are a small team in Chattogram. We are learning how doctors manage patient serials and follow-up, and working with them on the one thing that costs the most time. | আমরা চট্টগ্রামের একটি ছোট দল। চিকিৎসকেরা রোগীর সিরিয়াল ও ফলো-আপ কীভাবে সামলান, তা শিখছি এবং তাঁদের সঙ্গে মিলে সবচেয়ে বেশি সময় নেওয়া একটি কাজ সহজ করছি। |
| Talk to us on WhatsApp | হোয়াটসঅ্যাপে কথা বলুন |
| → Missed appointments cost? | → অ্যাপয়েন্টমেন্ট মিস হলে খরচ কত? |
| FREE FIRST CONVERSATION | বিনামূল্যের প্রথম আলাপ |
| CHATTOGRAM | চট্টগ্রাম |
| 15-MINUTE CONVERSATION | ১৫ মিনিটের আলাপ |
| min | মিনিট |
| Free conversation | বিনামূল্যের আলাপ |
| FOUNDERS | প্রতিষ্ঠাতা |
| A small team in Chattogram | চট্টগ্রামের ছোট দল |
| 1 | ১ |
| CITY: CHATTOGRAM | শহর: চট্টগ্রাম |
| Z | জেড |
| doctor.zunahr.com | doctor.zunahr.com |
| Appointment times only | শুধু সময় |
| Written permission | লিখিত অনুমতি |
| No data sold | তথ্য বিক্রি হয় না |
| 01 // WHAT WE DO | ০১ // আমরা যা করি |
| We listen, find one task, and fix it with you. | আমরা শুনি, একটি কাজ খুঁজি এবং আপনার সঙ্গে মিলে সমাধান করি। |
| We start by listening to how your chamber handles patient serials. | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, তা শুনে আমরা শুরু করি। |
| SERIALS | সিরিয়াল |
| FOLLOW-UP | ফলো-আপ |
| ONE FIX | সমাধান |
| DATA | তথ্য |
| 01 LISTEN | ০১ শুনি |
| Patient serials, made simple | রোগীর সিরিয়াল সহজভাবে |
| We listen to how your chamber handles patient serials. | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, তা আমরা শুনি। |
| Serials | সিরিয়াল |
| We listen first | আগে আমরা শুনি |
| 02 FIND | ০২ খুঁজি |
| One follow-up task | একটি ফলো-আপের কাজ |
| We find the one follow-up task that costs you the most time. | ফলো-আপের যে কাজটি সবচেয়ে বেশি সময় নেয়, সেটি আমরা খুঁজি। |
| Follow-up | ফলো-আপ |
| One task | একটি কাজ |
| 03 FIX | ০৩ সমাধান |
| One fix, in writing | লিখিতভাবে একটি সমাধান |
| We fix that one thing with you, free for a trial period, agreed in writing. | লিখিত সম্মতিতে, বিনা খরচে পরীক্ষামূলক সময়ের জন্য সেই একটি কাজ আপনার সঙ্গে মিলে সহজ করি। |
| Free trial | বিনামূল্যের পরীক্ষা |
| Agreed in writing | লিখিত সম্মতি |
| 04 KEEP IT SAFE | ০৪ তথ্যের যত্ন |
| Patient data, handled simply | রোগীর তথ্যের যত্ন |
| We use appointment times and phone numbers only, never medical details. | আমরা শুধু অ্যাপয়েন্টমেন্টের সময় ও ফোন নম্বর ব্যবহার করি, চিকিৎসার তথ্য নয়। |
| No medical details | চিকিৎসার তথ্য নয় |
| 02 // HOW WE WORK | ০২ // আমরা যেভাবে কাজ করি |
| A simple example of our process. | আমাদের কাজের একটি সহজ উদাহরণ। |
| Booking | বুকিং |
| Missed visit | মিস |
| 03 // MISSED APPOINTMENTS | ০৩ // মিস হওয়া অ্যাপয়েন্টমেন্ট |
| What do missed appointments cost you? | মিস হলে খরচ কত? |
| Example values, change them. This is arithmetic on your own numbers. It does not promise what we can recover. | উদাহরণ হিসেবে দেওয়া মান বদলে নিন। এটি আপনার দেওয়া সংখ্যার হিসাব; কতটা ফেরত পাওয়া যাবে তার প্রতিশ্রুতি নয়। |
| Patients per week | প্রতি সপ্তাহে রোগী |
| Fee per visit (BDT) | প্রতি ভিজিটের ফি (BDT) |
| Missed appointments per week | সপ্তাহে মিস অ্যাপয়েন্টমেন্ট |
| 500 BDT | ৫০০ BDT |
| 1,000 BDT | ১,০০০ BDT |
| 2,000 BDT | ২,০০০ BDT |
| VALUE OF MISSED APPOINTMENTS / MONTH | মাসে মিস হওয়া অ্যাপয়েন্টমেন্টের মূল্য |
| At 4.3 weeks per month. | মাসে ৪.৩ সপ্তাহ ধরে। |
| VALUE OF MISSED APPOINTMENTS / YEAR | বছরে মিস হওয়া অ্যাপয়েন্টমেন্টের মূল্য |
| Calculated from your values | আপনার দেওয়া মান থেকে হিসাব |
| MISSED VISITS / YEAR | বছরে মিস হওয়া ভিজিট |
| Based on your values | আপনার দেওয়া মানের ভিত্তিতে |
| 04 // WHO WE ARE | ০৪ // আমরা কারা |
| How we handle patient data | রোগীর তথ্য আমরা যেভাবে সামলাই |
| We start by listening and picking one fix together. | আমরা আগে শুনি, তারপর একসঙ্গে একটি বিষয় বেছে নিই। |
| PRACTICE | চেম্বার |
| Solo practices | একক চিকিৎসকের চেম্বার |
| Small clinics | ছোট ক্লিনিক |
| Specialist chambers | বিশেষজ্ঞের চেম্বার |
| We start by listening and picking one fix. | আমরা আগে শুনি, তারপর একটি বিষয় বেছে নিই। |
| HOW WE HANDLE PATIENT DATA | রোগীর তথ্য আমরা যেভাবে সামলাই |
| We never ask for medical details. | আমরা কখনো চিকিৎসার তথ্য চাই না। |
| We use appointment times and phone numbers only, never medical details, only with the doctor’s written permission. We do not sell data. | চিকিৎসকের লিখিত অনুমতি নিয়ে আমরা শুধু অ্যাপয়েন্টমেন্টের সময় ও ফোন নম্বর ব্যবহার করি, চিকিৎসার তথ্য নয়। আমরা তথ্য বিক্রি করি না। |
| Times only | শুধু সময় |
| Phones | ফোন নম্বর |
| Written | লিখিত |
| No med | চিকিৎসার তথ্য নয় |
| Not sold | বিক্রি হয় না |
| 05 // CONTACT | ০৫ // যোগাযোগ |
| Let’s talk. | চলুন কথা বলি। |
| Book a free 15-minute conversation. | বিনামূল্যে ১৫ মিনিট কথা বলুন। |
| [email placeholder] | [ইমেইল [placeholder]] |
| © 2026 Zunahr | © ২০২৬ Zunahr |
| Chattogram, Bangladesh | চট্টগ্রাম, বাংলাদেশ |
| Message ready | বার্তা প্রস্তুত |
| Opens WhatsApp; nothing is stored here. | WhatsApp-এ বার্তাটি খুলবে; এখানে তথ্য জমা থাকে না। |
| UNSAVED | সংরক্ষিত নয় |
| on this site | এই সাইটে |
| Back to Zunahr | Zunahr-এ ফিরুন |
| FREE 15-MINUTE CONVERSATION | বিনামূল্যে ১৫ মিনিটের আলাপ |
| Book a free conversation | বিনামূল্যে কথা বলুন |
| Tell us how your chamber handles serials and follow-up. | আপনার চেম্বারে সিরিয়াল ও ফলো-আপ কীভাবে সামলানো হয়, বলুন। |
| Your name | আপনার নাম |
| Email | ইমেইল |
| Specialty | বিশেষত্ব |
| Solo practice | একক চেম্বার |
| Small clinic | ছোট ক্লিনিক |
| Specialist chamber | বিশেষজ্ঞের চেম্বার |
| Something else | অন্য কিছু |
| Not sure | নিশ্চিত নই |
| Other | অন্যান্য |
| Biggest headache | সবচেয়ে বড় অসুবিধা |
| Patient serials | রোগীর সিরিয়াল |
| Free conversation → | বিনামূল্যে কথা বলুন → |
| ILLUSTRATION ONLY | শুধু উদাহরণ |
| 15 | ১৫ |
| 3 | ৩ |
| Listen. Pick one fix. | আগে শুনি; একটি ঠিক করি |
| SMALL TEAM | ছোট দল |
| No-shows | অনুপস্থিতি |
| We start by listening to how your chamber handles patient serials and where follow-up takes most effort. | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয় এবং ফলো-আপে কোন কাজে বেশি সময় লাগে, তা শুনে আমরা শুরু করি। |
| We begin by listening to how your chamber handles patient serials. We ask about the process, where follow-up fits, and which task feels most time-consuming. No medical details are needed. | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, তা আগে শুনি। প্রক্রিয়াটি, ফলো-আপের সঙ্গে এর সম্পর্ক এবং কোন কাজে সবচেয়ে বেশি সময় যায়—এসব বুঝি। চিকিৎসার তথ্যের প্রয়োজন নেই। |
| After listening to your current process, we work with you to identify the follow-up task that takes the most time. We talk through how it is handled today and whether one small change is worth trying. | আপনার বর্তমান কাজের ধরন শুনে, ফলো-আপের যে কাজটি সবচেয়ে বেশি সময় নেয় তা একসঙ্গে চিহ্নিত করি। কাজটি এখন কীভাবে হয় এবং ছোট কোনো পরিবর্তন কাজে লাগবে কি না, তা আলোচনা করি। |
| Together, we choose one small fix and agree in writing on a free trial period. The doctor and our team decide what the trial covers before we begin. | আমরা একসঙ্গে একটি ছোট সমাধান বেছে নিয়ে বিনামূল্যের পরীক্ষামূলক সময় লিখিতভাবে ঠিক করি। শুরু করার আগে ডাক্তার ও আমাদের দল মিলে পরীক্ষার বিষয় নির্ধারণ করেন। |
| With the doctor’s written permission, we use only appointment times and phone numbers. We never request or use medical details, and we do not sell data. We agree what is needed before starting. | ডাক্তারের লিখিত অনুমতি নিয়ে আমরা শুধু অ্যাপয়েন্টমেন্টের সময় ও ফোন নম্বর ব্যবহার করি। চিকিৎসার তথ্য চাই না বা ব্যবহার করি না, তথ্য বিক্রিও করি না। শুরু করার আগে প্রয়োজনীয় বিষয় একমত হয়ে নিই। |
| A simple illustration of how we begin together. | কাজ শুরুর সহজ একটি চিত্র। |
| We listen to how your chamber handles serials and follow-up, then choose the task that takes the most time and agree on one fix together. | আপনার চেম্বারে রোগীর সিরিয়াল ও ফলো-আপ কীভাবে চলে, তা শুনি। সবচেয়ে বেশি সময় নেওয়া কাজটি একসঙ্গে বেছে নিই। |
| We listen to how your practice handles serials and follow-up, then choose one fix together. Any trial is agreed in writing. | আপনার চেম্বারে সিরিয়াল ও ফলো-আপ কীভাবে চলে, তা শুনে একসঙ্গে একটি সমাধান বেছে নিই। পরীক্ষামূলক কাজ লিখিতভাবে ঠিক করি। |
| We listen to how your clinic handles serials and follow-up, then choose one fix together. Any trial is agreed in writing. | আপনার ক্লিনিকে সিরিয়াল ও ফলো-আপ কীভাবে চলে, তা শুনে একসঙ্গে একটি সমাধান বেছে নিই। পরীক্ষামূলক কাজ লিখিতভাবে ঠিক করি। |
| We listen to your chamber’s process, then choose one task to improve together. Any trial is agreed in writing. | আপনার চেম্বারের কাজের ধরন শুনে একসঙ্গে উন্নতির জন্য একটি কাজ বেছে নিই। পরীক্ষামূলক কাজ লিখিতভাবে ঠিক করি। |
| Book a free 15-minute conversation. We’ll listen to how your chamber handles patient serials and follow-up, then discuss one task that takes the most time. No medical details are needed. | বিনামূল্যে ১৫ মিনিট কথা বলুন। আপনার চেম্বারে রোগীর সিরিয়াল ও ফলো-আপ কীভাবে চলে, আমরা শুনব। সবচেয়ে বেশি সময় নেওয়া কাজটি নিয়ে আলোচনা করব; চিকিৎসার তথ্যের প্রয়োজন নেই। |
| Tell us how your chamber handles patient serials and follow-up, and which task takes the most time. | আপনার চেম্বারে রোগীর সিরিয়াল ও ফলো-আপ কীভাবে চলে এবং কোন কাজে সবচেয়ে বেশি সময় যায়, বলুন। |
| 03 // No-shows | ০৩ // অনুপস্থিতি |
| CHATTOGRAM, BD | চট্টগ্রাম, বাংলাদেশ |
| zunahr.com | zunahr.com |
| Permission | অনুমতি |
| MISSED VALUE / MONTH (BDT) | মাসিক মূল্য (BDT) |
| YEAR VALUE BDT | বছরের মূল্য BDT |
| MISSED / YEAR | মিস / বছর |
| [email] | [ইমেইল] |
| We listen to how your chamber handles patient serials, where follow-up fits, and which task takes the most time. We ask what you have tried before discussing one small change together. No medical details are needed. | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, ফলো-আপ কোথায় আসে এবং কোন কাজে সবচেয়ে বেশি সময় যায়—তা শুনি। আগে কী চেষ্টা করেছেন জেনে, একসঙ্গে একটি ছোট পরিবর্তন নিয়ে কথা বলি। চিকিৎসার তথ্যের দরকার নেই। |
| We agree in writing on one small fix and a free trial period. The doctor and our team decide what the trial covers, what changes, and when to review whether it helped. | ছোট সমাধান ও বিনামূল্যের পরীক্ষামূলক সময় লিখিতভাবে ঠিক করি। পরীক্ষায় কী থাকবে, কী বদলাবে এবং কখন পর্যালোচনা হবে—ডাক্তার ও আমাদের দল মিলে তা স্থির করেন। |
| We listen to how your chamber handles serials and follow-up, then choose the task that takes the most time and agree on one fix together in writing. | আপনার চেম্বারে সিরিয়াল ও ফলো-আপ কীভাবে চলে, তা শুনে সবচেয়ে বেশি সময় নেওয়া কাজটি বেছে নিই। একটি সমাধানে একমত হয়ে লিখিতভাবে ঠিক করি। |
| We use appointment times and phone numbers only with the doctor’s written permission. We never ask for or use medical details. We do not sell data or exceed our agreed scope. | ডাক্তারের লিখিত অনুমতি থাকলেই আমরা অ্যাপয়েন্টমেন্টের সময় ও ফোন নম্বর ব্যবহার করি। চিকিৎসার তথ্য চাই না বা ব্যবহার করি না। তথ্য বিক্রি করি না, আর সম্মত সীমার বাইরে যাই না। |
| 01 // What we do | ০১ // কাজ |
| 02 // How we work | ০২ // কাজের ধরন |
| 04 // Who we are | ০৪ // আমরা কারা |
| Chattogram | চট্টগ্রাম |
| Bangladesh | বাংলাদেশ |

### Frozen working copy: I18N_ATTR_BN (8 English-to-Bangla entries)

| English key | Bangla value |
| --- | --- |
| Primary Navigation | প্রধান নেভিগেশন |
| Toggle Menu | মেনু খুলুন বা বন্ধ করুন |
| Language / ভাষা | ভাষা |
| Close Modal | বন্ধ করুন |
| Zunahr mark | Zunahr-এর চিহ্ন |
| Patient follow-up | রোগীর ফলো-আপ |
| [name] | [নাম] |
| [email placeholder] | [ইমেইল [placeholder]] |

### Frozen working copy: English workflow tab content (22 displayed fields)

| Scenario/field | String |
| --- | --- |
| intake.title | A // BOOKING |
| intake.badge | ILLUSTRATION ONLY |
| intake.step1.tag | LISTEN |
| intake.step1.label | YOU EXPLAIN |
| intake.step1.detail | We begin by listening to how your chamber handles patient serials. You can describe your current process in your own words; no medical details are needed. |
| intake.step2.tag | FIND |
| intake.step2.label | WE LISTEN |
| intake.step2.detail | Together we identify the one follow-up task that takes the most time. We discuss how your chamber handles it and one small change to try. |
| intake.step3.tag | FIX |
| intake.step3.label | ONE SMALL CHANGE |
| intake.step3.detail | We agree in writing on one small fix and a free trial period before we begin. Together, we decide what the trial covers. |
| backfill.title | B // MISSED VISIT |
| backfill.badge | ILLUSTRATION ONLY |
| backfill.step1.tag | LISTEN |
| backfill.step1.label | A VISIT IS MISSED |
| backfill.step1.detail | Tell us how your chamber handles missed visits and follow-up. We listen to your process, without medical details. |
| backfill.step2.tag | FIND |
| backfill.step2.label | WE FIND ONE TASK |
| backfill.step2.detail | We listen to how your chamber handles follow-up, identify the most time-consuming task, and discuss one small change together. |
| backfill.step3.tag | FIX |
| backfill.step3.label | WE AGREE TO TRY |
| backfill.step3.detail | We agree in writing on one small fix and a free trial period. Together, we decide the trial’s scope before we begin. |

### Frozen working copy: Bangla workflow tab content (22 displayed fields)

| Scenario/field | String |
| --- | --- |
| intake.title | ক // বুকিং |
| intake.badge | বাস্তব তথ্য নয় |
| intake.step1.tag | শুনি |
| intake.step1.label | আপনি বলুন |
| intake.step1.detail | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, তা আগে শুনি। আপনার বর্তমান প্রক্রিয়াটি নিজের ভাষায় বলতে পারেন; চিকিৎসার তথ্যের প্রয়োজন নেই। |
| intake.step2.tag | খুঁজি |
| intake.step2.label | আমরা শুনি |
| intake.step2.detail | একসঙ্গে বেশি সময় নেওয়া ফলো-আপের কাজটি খুঁজি। চেম্বারে কীভাবে হয়, তা শুনে একটি ছোট পরিবর্তনের কথা বলি। |
| intake.step3.tag | ঠিক করি |
| intake.step3.label | একটি ছোট পরিবর্তন |
| intake.step3.detail | শুরু করার আগে একটি ছোট সমাধান ও বিনামূল্যের পরীক্ষামূলক সময় লিখিতভাবে ঠিক করি। পরীক্ষার বিষয় একসঙ্গে নির্ধারণ করি। |
| backfill.title | খ // অনুপস্থিত ভিজিট |
| backfill.badge | বাস্তব তথ্য নয় |
| backfill.step1.tag | শুনি |
| backfill.step1.label | ভিজিট হয়নি |
| backfill.step1.detail | রোগী না এলে আপনার চেম্বারে কীভাবে সামলানো হয়, তা বলুন। চিকিৎসার তথ্য ছাড়াই আমরা শুনি। |
| backfill.step2.tag | খুঁজি |
| backfill.step2.label | একটি কাজ খুঁজি |
| backfill.step2.detail | ফলো-আপের ধরন শুনে সবচেয়ে বেশি সময় নেওয়া কাজটি চিহ্নিত করি এবং একসঙ্গে একটি ছোট পরিবর্তনের কথা বলি। |
| backfill.step3.tag | ঠিক করি |
| backfill.step3.label | চেষ্টায় সম্মত |
| backfill.step3.detail | একটি ছোট সমাধান ও বিনামূল্যের পরীক্ষামূলক সময় লিখিতভাবে ঠিক করি। শুরু করার আগে পরীক্ষার সীমা একসঙ্গে স্থির করি। |

### content/en.json — 73 locale values

| Key path | String |
| --- | --- |
| meta.title | Zunahr — Patient serials and follow-up |
| meta.description | A small team in Chattogram learning how doctors manage patient serials and follow-up. |
| meta.ogLocale | en_BD |
| meta.fontPreload | PlusJakartaSans-Latin-400.woff2 |
| header.homeAria | Zunahr home |
| header.what | What we do |
| header.how | How we work |
| header.calculator | Missed appointments |
| header.who | Who we are |
| header.contact | Contact |
| header.languageLabel | বাংলা |
| header.languageAria | Read this page in Bangla |
| header.logoAlt | Zunahr |
| hero.eyebrow | A small team in Chattogram |
| hero.headline | Patient serials and follow-up, made simple. |
| hero.support | We are learning how doctors manage patient serials and follow-up, and working with them on the one thing that costs the most time. |
| hero.cta | Talk to us on WhatsApp |
| hero.secondaryCta | What do missed appointments cost me? |
| hero.stepsAria | How we start |
| hero.step1Num | 01 |
| hero.step2Num | 02 |
| hero.step3Num | 03 |
| hero.step1 | Listen |
| hero.step2 | Find one task |
| hero.step3 | Agree in writing |
| hero.markAlt | Zunahr mark |
| what.number | 01 |
| what.title | What we do |
| what.serialsTitle | Serials |
| what.serialsCopy | We listen to how your chamber handles patient serials. |
| what.followupTitle | Follow-up |
| what.followupCopy | We find the one follow-up task that costs you the most time. |
| what.fixTitle | One fix, in writing |
| what.fixCopy | We work with you on that one thing, free for a trial period agreed in writing, without medical details. |
| how.number | 02 |
| how.title | How we work |
| how.copy | We begin by listening. Together, we choose one task and write down what the trial includes. |
| calculator.number | 03 |
| calculator.title | What do missed appointments cost you? |
| calculator.description | Use your own figures to see the arithmetic for missed visits. |
| calculator.patientsLabel | Patients per week |
| calculator.missedLabel | Missed appointments per week |
| calculator.feeLabel | Fee per visit (BDT) |
| calculator.exampleValues | Example values, change them |
| calculator.monthlyLabel | Missed appointments per month × fee |
| calculator.monthlyUnit | BDT / month |
| calculator.formula | Based on 4.3 weeks per month. |
| calculator.note | This is arithmetic on your own numbers. It does not promise what we can recover. |
| privacy.number | 04 |
| privacy.title | How we handle patient data |
| privacy.copy | Only with the doctor's written permission, we use appointment times and phone numbers. We never use medical details, and we do not sell data. |
| who.title | Who we are |
| who.rolePlaceholder | [Role] |
| contact.number | 05 |
| contact.title | Book a free 15-minute conversation |
| contact.cta | Start a conversation |
| contact.phoneLabel | Phone |
| contact.whatsappLabel | WhatsApp |
| contact.emailLabel | Email |
| contact.registrationLabel | Registration |
| modal.title | A conversation with Zunahr |
| modal.nameLabel | Name |
| modal.phoneLabel | Phone or WhatsApp |
| modal.specialtyLabel | Specialty |
| modal.specialtyPlaceholder | Your specialty |
| modal.headacheLabel | Biggest headache |
| modal.headachePlaceholder | What takes the most time? |
| modal.submit | Continue to WhatsApp |
| modal.close | Close |
| modal.confirmation | This opens WhatsApp with your message. Nothing is stored on this site. |
| modal.unavailable | The WhatsApp contact link is still a placeholder. Please contact the team directly. |
| footer.copyright | © 2026 Zunahr · doctor.zunahr.com · Chattogram, Bangladesh |
| footer.logoAlt | Zunahr |

### content/bn.json — 73 locale values

| Key path | String |
| --- | --- |
| meta.title | Zunahr — রোগীর সিরিয়াল ও ফলো-আপ |
| meta.description | চট্টগ্রামের একটি ছোট দল—ডাক্তারদের রোগীর সিরিয়াল ও ফলো-আপের কাজ বোঝার চেষ্টা করছে। |
| meta.ogLocale | bn_BD |
| meta.fontPreload | AnekBangla-Bengali-400.woff2 |
| header.homeAria | Zunahr-এর মূল পাতায় ফিরুন |
| header.what | আমরা যা করি |
| header.how | আমরা যেভাবে কাজ করি |
| header.calculator | রোগী না এলে |
| header.who | আমরা কারা |
| header.contact | যোগাযোগ |
| header.languageLabel | English |
| header.languageAria | এই পাতাটি ইংরেজিতে পড়ুন |
| header.logoAlt | Zunahr |
| hero.eyebrow | চট্টগ্রামের একটি ছোট দল |
| hero.headline | রোগীর সিরিয়াল ও ফলো-আপ—সহজভাবে। |
| hero.support | ডাক্তাররা রোগীর সিরিয়াল ও ফলো-আপ কীভাবে সামলান, আমরা তা জানার চেষ্টা করছি। যে কাজটি সবচেয়ে বেশি সময় নেয়, সেটি নিয়ে তাঁদের সঙ্গে কাজ করছি। |
| hero.cta | WhatsApp-এ কথা বলুন |
| hero.secondaryCta | রোগী না এলে কত খরচ হয়? |
| hero.stepsAria | কাজ শুরুর ধাপ |
| hero.step1Num | ০১ |
| hero.step2Num | ০২ |
| hero.step3Num | ০৩ |
| hero.step1 | শুনি |
| hero.step2 | একটি কাজ খুঁজি |
| hero.step3 | লিখিতভাবে ঠিক করি |
| hero.markAlt | Zunahr-এর প্রতীক |
| what.number | ০১ |
| what.title | আমরা যা করি |
| what.serialsTitle | রোগীর সিরিয়াল |
| what.serialsCopy | আপনার চেম্বারে রোগীর সিরিয়াল কীভাবে সামলানো হয়, আমরা তা শুনি। |
| what.followupTitle | ফলো-আপ |
| what.followupCopy | ফলো-আপের কোন একটি কাজে আপনার সবচেয়ে বেশি সময় যায়, তা আমরা খুঁজে দেখি। |
| what.fixTitle | একটি সমাধান, লিখিতভাবে |
| what.fixCopy | চিকিৎসার তথ্য ছাড়াই, লিখিতভাবে ঠিক করা পরীক্ষামূলক সময়ের জন্য আমরা আপনার সঙ্গে সেই একটি কাজের সমাধান করি—কোনো খরচ ছাড়া। |
| how.number | ০২ |
| how.title | আমরা যেভাবে কাজ করি |
| how.copy | আগে আপনার কথা শুনি। তারপর একসঙ্গে একটি কাজ বেছে নিয়ে পরীক্ষামূলকভাবে কী করা হবে, তা লিখে রাখি। |
| calculator.number | ০৩ |
| calculator.title | রোগী না এলে আপনার কত খরচ হয়? |
| calculator.description | নিজের হিসাব দিয়ে না-আসা রোগীর জন্য অঙ্কটি দেখুন। |
| calculator.patientsLabel | সপ্তাহে রোগীর সংখ্যা |
| calculator.missedLabel | সপ্তাহে অনুপস্থিত অ্যাপয়েন্টমেন্ট |
| calculator.feeLabel | প্রতি ভিজিটের ফি (টাকা) |
| calculator.exampleValues | উদাহরণের মান—নিজের হিসাব দিয়ে বদলে নিন |
| calculator.monthlyLabel | মাসে অনুপস্থিত অ্যাপয়েন্টমেন্ট × ফি |
| calculator.monthlyUnit | টাকা / মাস |
| calculator.formula | মাসে ৪.৩ সপ্তাহ ধরে হিসাব। |
| calculator.note | এটি আপনার দেওয়া সংখ্যার গাণিতিক হিসাব। কতটা ফেরত পাওয়া যাবে, তার কোনো প্রতিশ্রুতি নয়। |
| privacy.number | ০৪ |
| privacy.title | রোগীর তথ্য আমরা যেভাবে সামলাই |
| privacy.copy | শুধু ডাক্তারের লিখিত অনুমতি থাকলে আমরা অ্যাপয়েন্টমেন্টের সময় ও ফোন নম্বর ব্যবহার করি। চিকিৎসার তথ্য কখনো ব্যবহার করি না, তথ্য বিক্রিও করি না। |
| who.title | আমরা কারা |
| who.rolePlaceholder | [ভূমিকা] |
| contact.number | ০৫ |
| contact.title | বিনা খরচে ১৫ মিনিট কথা বলুন |
| contact.cta | কথা শুরু করুন |
| contact.phoneLabel | ফোন |
| contact.whatsappLabel | WhatsApp |
| contact.emailLabel | ইমেইল |
| contact.registrationLabel | নিবন্ধন |
| modal.title | Zunahr-এর সঙ্গে কথা বলুন |
| modal.nameLabel | নাম |
| modal.phoneLabel | ফোন বা WhatsApp |
| modal.specialtyLabel | বিশেষত্ব |
| modal.specialtyPlaceholder | আপনার বিশেষত্ব লিখুন |
| modal.headacheLabel | সবচেয়ে সময়সাপেক্ষ কাজ |
| modal.headachePlaceholder | কোন কাজে সবচেয়ে বেশি সময় যায়? |
| modal.submit | WhatsApp-এ এগিয়ে যান |
| modal.close | বন্ধ করুন |
| modal.confirmation | আপনার বার্তাসহ WhatsApp খুলবে। এই সাইটে কোনো তথ্য জমা থাকে না। |
| modal.unavailable | WhatsApp যোগাযোগের ঠিকানাটি এখনও অস্থায়ী। অনুগ্রহ করে সরাসরি দলের সঙ্গে যোগাযোগ করুন। |
| footer.copyright | © ২০২৬ Zunahr · doctor.zunahr.com · চট্টগ্রাম, বাংলাদেশ |
| footer.logoAlt | Zunahr |

### Reference: runtime title/description strings

| Constant | String |
| --- | --- |
| TITLE_BN | ZUNAHR — প্রাইভেট প্র্যাকটিসের ডাক্তারদের জন্য কম অ্যাডমিন, ভরা সিডিউল |
| DESC_BN | Zunahr প্রাইভেট প্র্যাকটিসের ডাক্তারদের হয়ে রোগীর জিজ্ঞাসা, ইনটেক, বিমা যাচাই, রিমাইন্ডার ও বিলিংয়ের ফলো-আপ সামলায়—যাতে আপনার দিন কাটে রোগীদের সঙ্গে। |

### Frozen working copy: runtime title/description strings

| Constant | String |
| --- | --- |
| TITLE_BN | Zunahr — রোগীর সিরিয়াল ও ফলো-আপ সহজভাবে |
| DESC_BN | চট্টগ্রামের একটি ছোট দল চিকিৎসকদের রোগীর সিরিয়াল ও ফলো-আপ সামলানোর ধরন শিখছে এবং সবচেয়ে সময়সাপেক্ষ একটি কাজে তাঁদের সঙ্গে কাজ করছে। |

## Forbidden words, claims and script findings

| Check | Current working/build copy | Untouched reference |
| --- | --- | --- |
| forbidden compliance / standards / words | No match in scanned visible/localized copy | ['AI', 'Automation', 'BAA', 'CPT', 'EHR', 'FHIR', 'HIPAA', 'HL7', 'ICD-10', 'INC', 'INSURANCE', 'Insurance', 'SOAP', 'SOC2', 'insurance'] |
| percentages | No match in scanned visible/localized copy | ['25%', '42%', '74%', '92%', '99.99%', '২৫%', '৪২%', '৭৪%', '৯২%', '৯৯.৯৯%'] |
| second/hour claims | No match in scanned visible/localized copy | ['14.6 hrs', '18 hrs', '25 hrs', '38 SECONDS', '45 hrs', '45 seconds', '5 hrs', '684 hrs'] |
| testimonials/awards/certificates/revenue | No match in scanned visible/localized copy | ['REVENUE', 'Revenue', 'revenue'] |
| multiplier claims | No match in scanned visible/localized copy | ['3.1x', '3.4x'] |
| USD amounts | No match in scanned visible/localized copy | ['$1', '$2', '$4', '$6', '$১', '$৪', '$৬'] |
| EHR/product names | No match in scanned visible/localized copy | ['Athenahealth', 'DrChrono', 'Elation', 'Epic', 'Google', 'Jane App'] |

- The untouched reference itself contains banned compliance/compatibility language and unsupported performance/revenue claims. `REMOVED_CLAIMS.md` already categorizes the removed claims; the original is preserved, not deployed as current copy.
- The current visible/localized copies do not match the tested forbidden-word/percentage/multiplier/seconds-hours/testimonial patterns. Source comments and external stylesheet configuration are not visible copy.
- Unverified current claims to confirm: “free for a trial period” / “free trial” appears in `site/index.html` and both JSON locales, while the plan’s goal describes a paid ৳20,000 fix after a free conversation and does not establish a free trial.
- Data promises (“only with written permission”, never use medical details, no data sold) need D6 founder/rules verification. The plan specifically says the prior Medical Council claim is unverified and must not be repeated.
- Calculator outputs are arithmetic from user-entered values, not verified recovered revenue; the default estimate is illustrative. The patient-count slider is displayed but not used in the formula.
- “Nothing is stored here/on this site” is used for the form confirmation, but the frozen page stores the language choice in localStorage. It is not storing form data; the copy could be read too broadly.
- The required “Please do not send any private patient data” contact-area line is absent. The current modal’s email field/select menus also differ from the newer JSON/build modal fields; this requires a founder decision before S1, not an S0 edit.
- Bangla review is not complete. `REVIEW.md` has 202 entries but no evidence of native-speaker approval.

### Script audit

| Copy | Result |
| --- | --- |
| English locale values | Bengali characters present as language-toggle label only where intended; no unexpected writing system detected. |
| Bangla locale values | No unexpected writing system detected; Latin brand/domain/WhatsApp/BDT tokens and punctuation remain intentional. |

“BDT”, “WhatsApp”, “Zunahr”, domains, and Latin digits in Bangla are mixed-language brand/financial labels rather than wrong-script glyphs. Bengali copy still needs native review.

## Class-by-class original/working-copy comparison

Ordered `class="…"` attributes: original=273, working=273, identical=True; list SHA-256 `814cb2de16ee74d5ec03bc6c5cb586a853552c9e910fc5d665fc82c83b2f82c3`. Element order identical=True; inline `<style>` text identical=True; inline style attributes identical=True; SVG path attributes identical=True.

the comparison below prints each attribute value in document order; `equal` is the direct pairwise result.

| # | Original class value | Working-copy class value | Equal |
| --- | --- | --- | --- |
| 1 | scroll-smooth | scroll-smooth | True |
| 2 | bg-onyx text-alabaster selection:bg-cyanfluid selection:text-white | bg-onyx text-alabaster selection:bg-cyanfluid selection:text-white | True |
| 3 | absolute inset-0 liquid-ribbon-glow opacity-60 animate-aura pointer-events-none | absolute inset-0 liquid-ribbon-glow opacity-60 animate-aura pointer-events-none | True |
| 4 | absolute inset-0 film-grain opacity-60 | absolute inset-0 film-grain opacity-60 | True |
| 5 | fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4 | fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4 | True |
| 6 | max-w-7xl mx-auto rounded-2xl bg-onyx/75 backdrop-blur-xl border border-alabaster/15 px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl | max-w-7xl mx-auto rounded-2xl bg-onyx/75 backdrop-blur-xl border border-alabaster/15 px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl | True |
| 7 | flex items-center gap-3 group focus:outline-none | flex items-center gap-3 group focus:outline-none | True |
| 8 | chrome-z-mark w-8 h-8 sm:w-9 sm:h-9 shrink-0 | chrome-z-mark w-8 h-8 sm:w-9 sm:h-9 shrink-0 | True |
| 9 | text-xl sm:text-2xl font-extrabold tracking-tighter text-alabaster group-hover:text-white transition | text-xl sm:text-2xl font-extrabold tracking-tighter text-alabaster group-hover:text-white transition | True |
| 10 | hidden md:flex items-center gap-7 text-xs font-mono uppercase tracking-widest text-alabaster/75 | hidden md:flex items-center gap-7 text-xs font-mono uppercase tracking-widest text-alabaster/75 | True |
| 11 | hover:text-alabaster transition py-1 | hover:text-alabaster transition py-1 | True |
| 12 | hover:text-alabaster transition py-1 | hover:text-alabaster transition py-1 | True |
| 13 | hover:text-alabaster transition py-1 | hover:text-alabaster transition py-1 | True |
| 14 | hover:text-alabaster transition py-1 | hover:text-alabaster transition py-1 | True |
| 15 | flex items-center gap-3 | flex items-center gap-3 | True |
| 16 | hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slateblue/20 border border-slateblue/40 text-[11px] font-mono tracking-wider text-alabaster/85 | hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slateblue/20 border border-slateblue/40 text-[11px] font-mono tracking-wider text-alabaster/85 | True |
| 17 | w-2 h-2 rounded-full bg-emerald-400 animate-pulse | w-2 h-2 rounded-full bg-emerald-400 animate-pulse | True |
| 18 | lang-switch | lang-switch | True |
| 19 | hidden sm:inline-block px-4 sm:px-5 py-2.5 rounded-xl bg-alabaster text-onyx font-semibold text-xs sm:text-sm tracking-tight hover:bg-white transition shadow-lg cursor-pointer | hidden sm:inline-block px-4 sm:px-5 py-2.5 rounded-xl bg-alabaster text-onyx font-semibold text-xs sm:text-sm tracking-tight hover:bg-white transition shadow-lg cursor-pointer | True |
| 20 | md:hidden p-2 rounded-xl border border-alabaster/20 text-alabaster hover:bg-alabaster/10 | md:hidden p-2 rounded-xl border border-alabaster/20 text-alabaster hover:bg-alabaster/10 | True |
| 21 | w-5 h-5 | w-5 h-5 | True |
| 22 | hidden md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-onyx/95 backdrop-blur-xl border border-alabaster/15 p-5 shadow-2xl | hidden md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-onyx/95 backdrop-blur-xl border border-alabaster/15 p-5 shadow-2xl | True |
| 23 | flex flex-col gap-3 font-mono text-xs uppercase tracking-widest text-alabaster/85 | flex flex-col gap-3 font-mono text-xs uppercase tracking-widest text-alabaster/85 | True |
| 24 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | True |
| 25 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | True |
| 26 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | True |
| 27 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | py-2 px-3 rounded-lg hover:bg-alabaster/10 | True |
| 28 | sm:hidden text-left py-2 px-3 rounded-lg bg-alabaster text-onyx font-semibold normal-case tracking-normal | sm:hidden text-left py-2 px-3 rounded-lg bg-alabaster text-onyx font-semibold normal-case tracking-normal | True |
| 29 | relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 overflow-hidden | relative min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 overflow-hidden | True |
| 30 | absolute inset-0 film-grain opacity-75 | absolute inset-0 film-grain opacity-75 | True |
| 31 | relative z-10 max-w-7xl w-full mx-auto pt-4 sm:pt-6 | relative z-10 max-w-7xl w-full mx-auto pt-4 sm:pt-6 | True |
| 32 | grid grid-cols-2 sm:grid-cols-3 gap-4 px-5 py-3.5 rounded-2xl bg-onyx/45 backdrop-blur-md border border-alabaster/10 text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-alabaster/75 leading-relaxed | grid grid-cols-2 sm:grid-cols-3 gap-4 px-5 py-3.5 rounded-2xl bg-onyx/45 backdrop-blur-md border border-alabaster/10 text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] text-alabaster/75 leading-relaxed | True |
| 33 | block text-alabaster font-medium | block text-alabaster font-medium | True |
| 34 | text-alabaster/55 | text-alabaster/55 | True |
| 35 | hidden sm:block text-center | hidden sm:block text-center | True |
| 36 | block text-alabaster font-medium | block text-alabaster font-medium | True |
| 37 | text-alabaster/55 | text-alabaster/55 | True |
| 38 | text-right | text-right | True |
| 39 | block text-alabaster font-medium | block text-alabaster font-medium | True |
| 40 | text-alabaster/55 | text-alabaster/55 | True |
| 41 | relative z-10 max-w-7xl w-full mx-auto my-auto py-12 sm:py-16 | relative z-10 max-w-7xl w-full mx-auto my-auto py-12 sm:py-16 | True |
| 42 | grid grid-cols-1 lg:grid-cols-12 gap-8 items-end | grid grid-cols-1 lg:grid-cols-12 gap-8 items-end | True |
| 43 | lg:col-span-7 space-y-6 scrim | lg:col-span-7 space-y-6 scrim | True |
| 44 | inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-onyx/60 border border-alabaster/20 backdrop-blur-md | inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-onyx/60 border border-alabaster/20 backdrop-blur-md | True |
| 45 | font-mono text-[11px] uppercase tracking-widest text-cyanfluid font-semibold | font-mono text-[11px] uppercase tracking-widest text-cyanfluid font-semibold | True |
| 46 | text-alabaster/30 | text-alabaster/30 | True |
| 47 | font-mono text-[11px] uppercase tracking-widest text-alabaster/80 | font-mono text-[11px] uppercase tracking-widest text-alabaster/80 | True |
| 48 | text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-alabaster | text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-alabaster | True |
| 49 | flex items-start gap-4 sm:gap-5 max-w-2xl pt-1 | flex items-start gap-4 sm:gap-5 max-w-2xl pt-1 | True |
| 50 | chrome-z-mark w-11 h-11 sm:w-13 sm:h-13 shrink-0 mt-0.5 | chrome-z-mark w-11 h-11 sm:w-13 sm:h-13 shrink-0 mt-0.5 | True |
| 51 | text-sm sm:text-base text-alabaster/85 leading-relaxed font-normal | text-sm sm:text-base text-alabaster/85 leading-relaxed font-normal | True |
| 52 | flex flex-wrap items-center gap-4 pt-2 | flex flex-wrap items-center gap-4 pt-2 | True |
| 53 | px-6 py-3.5 rounded-xl bg-alabaster text-onyx font-bold text-sm tracking-tight hover:bg-white transition shadow-xl flex items-center gap-2.5 cursor-pointer | px-6 py-3.5 rounded-xl bg-alabaster text-onyx font-bold text-sm tracking-tight hover:bg-white transition shadow-xl flex items-center gap-2.5 cursor-pointer | True |
| 54 | px-5 py-3.5 rounded-xl bg-onyx/65 hover:bg-onyx/90 border border-alabaster/25 text-alabaster font-mono text-xs uppercase tracking-wider transition flex items-center gap-2 | px-5 py-3.5 rounded-xl bg-onyx/65 hover:bg-onyx/90 border border-alabaster/25 text-alabaster font-mono text-xs uppercase tracking-wider transition flex items-center gap-2 | True |
| 55 | lg:col-span-5 | lg:col-span-5 | True |
| 56 | rounded-2xl bg-onyx/75 backdrop-blur-xl border border-alabaster/15 p-5 sm:p-6 shadow-2xl space-y-4 | rounded-2xl bg-onyx/75 backdrop-blur-xl border border-alabaster/15 p-5 sm:p-6 shadow-2xl space-y-4 | True |
| 57 | flex items-center justify-between border-b border-alabaster/10 pb-3 | flex items-center justify-between border-b border-alabaster/10 pb-3 | True |
| 58 | font-mono text-[11px] uppercase tracking-widest text-alabaster/65 | font-mono text-[11px] uppercase tracking-widest text-alabaster/65 | True |
| 59 | px-2.5 py-0.5 rounded-full bg-cyanfluid/20 border border-cyanfluid/40 text-cyan-300 font-mono text-[10px] | px-2.5 py-0.5 rounded-full bg-cyanfluid/20 border border-cyanfluid/40 text-cyan-300 font-mono text-[10px] | True |
| 60 | grid grid-cols-2 gap-3 | grid grid-cols-2 gap-3 | True |
| 61 | rounded-xl bg-alabaster/[0.04] border border-alabaster/10 p-3.5 | rounded-xl bg-alabaster/[0.04] border border-alabaster/10 p-3.5 | True |
| 62 | block font-mono text-[10px] uppercase tracking-wider text-alabaster/55 | block font-mono text-[10px] uppercase tracking-wider text-alabaster/55 | True |
| 63 | text-2xl sm:text-3xl font-bold text-alabaster mt-1 block | text-2xl sm:text-3xl font-bold text-alabaster mt-1 block | True |
| 64 | text-sm font-mono text-cyan-300 ml-1 | text-sm font-mono text-cyan-300 ml-1 | True |
| 65 | text-[11px] text-emerald-400 font-mono mt-1 block | text-[11px] text-emerald-400 font-mono mt-1 block | True |
| 66 | rounded-xl bg-alabaster/[0.04] border border-alabaster/10 p-3.5 | rounded-xl bg-alabaster/[0.04] border border-alabaster/10 p-3.5 | True |
| 67 | block font-mono text-[10px] uppercase tracking-wider text-alabaster/55 | block font-mono text-[10px] uppercase tracking-wider text-alabaster/55 | True |
| 68 | text-2xl sm:text-3xl font-bold text-alabaster mt-1 block | text-2xl sm:text-3xl font-bold text-alabaster mt-1 block | True |
| 69 | text-sm font-mono text-amber-400 ml-0.5 | text-sm font-mono text-amber-400 ml-0.5 | True |
| 70 | text-[11px] text-alabaster/65 font-mono mt-1 block | text-[11px] text-alabaster/65 font-mono mt-1 block | True |
| 71 | rounded-xl bg-slateblue/15 border border-slateblue/30 p-3.5 flex items-center justify-between | rounded-xl bg-slateblue/15 border border-slateblue/30 p-3.5 flex items-center justify-between | True |
| 72 | block font-mono text-[10px] uppercase tracking-wider text-alabaster/60 | block font-mono text-[10px] uppercase tracking-wider text-alabaster/60 | True |
| 73 | text-sm font-semibold text-alabaster | text-sm font-semibold text-alabaster | True |
| 74 | font-mono text-xs text-alabaster/80 bg-onyx/60 px-2.5 py-1 rounded-lg border border-alabaster/15 | font-mono text-xs text-alabaster/80 bg-onyx/60 px-2.5 py-1 rounded-lg border border-alabaster/15 | True |
| 75 | relative z-10 max-w-7xl w-full mx-auto pt-4 | relative z-10 max-w-7xl w-full mx-auto pt-4 | True |
| 76 | relative editorial-hairline-x pt-2 | relative editorial-hairline-x pt-2 | True |
| 77 | select-none font-extrabold uppercase tracking-[-0.045em] text-alabaster leading-[0.84] text-[18.2vw] xl:text-[13.5rem] text-center sm:text-left | select-none font-extrabold uppercase tracking-[-0.045em] text-alabaster leading-[0.84] text-[18.2vw] xl:text-[13.5rem] text-center sm:text-left | True |
| 78 | mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-alabaster/15 scrim | mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-alabaster/15 scrim | True |
| 79 | font-mono text-xs text-alabaster/75 tracking-widest | font-mono text-xs text-alabaster/75 tracking-widest | True |
| 80 | px-5 py-2 rounded-full border border-alabaster/30 bg-onyx/50 backdrop-blur-md flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-[11px] text-alabaster/85 tracking-wider | px-5 py-2 rounded-full border border-alabaster/30 bg-onyx/50 backdrop-blur-md flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-[11px] text-alabaster/85 tracking-wider | True |
| 81 | hidden sm:inline text-alabaster/35 | hidden sm:inline text-alabaster/35 | True |
| 82 | hidden sm:inline text-alabaster/35 | hidden sm:inline text-alabaster/35 | True |
| 83 | font-mono text-lg sm:text-xl font-semibold text-alabaster tracking-tight | font-mono text-lg sm:text-xl font-semibold text-alabaster tracking-tight | True |
| 84 | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | True |
| 85 | relative z-10 max-w-7xl mx-auto | relative z-10 max-w-7xl mx-auto | True |
| 86 | flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-alabaster/15 scrim | flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-alabaster/15 scrim | True |
| 87 | space-y-3 max-w-2xl | space-y-3 max-w-2xl | True |
| 88 | inline-flex items-center gap-2 px-3 py-1 rounded-full bg-alabaster/[0.06] border border-alabaster/15 font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold | inline-flex items-center gap-2 px-3 py-1 rounded-full bg-alabaster/[0.06] border border-alabaster/15 font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold | True |
| 89 | text-3xl sm:text-5xl font-extrabold tracking-tight text-alabaster leading-[1.08] | text-3xl sm:text-5xl font-extrabold tracking-tight text-alabaster leading-[1.08] | True |
| 90 | text-sm sm:text-base text-alabaster/85 max-w-md leading-relaxed font-medium | text-sm sm:text-base text-alabaster/85 max-w-md leading-relaxed font-medium | True |
| 91 | grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-12 | grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-12 | True |
| 92 | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | True |
| 93 | flex items-center justify-between mb-6 | flex items-center justify-between mb-6 | True |
| 94 | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-alabaster text-onyx | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-alabaster text-onyx | True |
| 95 | font-mono text-xs text-alabaster/60 | font-mono text-xs text-alabaster/60 | True |
| 96 | text-2xl font-bold tracking-tight text-alabaster mb-3 | text-2xl font-bold tracking-tight text-alabaster mb-3 | True |
| 97 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | True |
| 98 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | True |
| 99 | text-alabaster font-semibold | text-alabaster font-semibold | True |
| 100 | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | True |
| 101 | flex items-center justify-between mb-6 | flex items-center justify-between mb-6 | True |
| 102 | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-cyanfluid text-white | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-cyanfluid text-white | True |
| 103 | font-mono text-xs text-alabaster/60 | font-mono text-xs text-alabaster/60 | True |
| 104 | text-2xl font-bold tracking-tight text-alabaster mb-3 | text-2xl font-bold tracking-tight text-alabaster mb-3 | True |
| 105 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | True |
| 106 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | True |
| 107 | text-alabaster font-semibold | text-alabaster font-semibold | True |
| 108 | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | True |
| 109 | flex items-center justify-between mb-6 | flex items-center justify-between mb-6 | True |
| 110 | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-alabaster text-onyx | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-alabaster text-onyx | True |
| 111 | font-mono text-xs text-alabaster/60 | font-mono text-xs text-alabaster/60 | True |
| 112 | text-2xl font-bold tracking-tight text-alabaster mb-3 | text-2xl font-bold tracking-tight text-alabaster mb-3 | True |
| 113 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | True |
| 114 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | True |
| 115 | text-alabaster font-semibold | text-alabaster font-semibold | True |
| 116 | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | group rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 sm:p-9 shadow-2xl hover:border-cyanfluid/60 transition-all duration-300 flex flex-col justify-between | True |
| 117 | flex items-center justify-between mb-6 | flex items-center justify-between mb-6 | True |
| 118 | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-cyanfluid text-white | font-mono text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-cyanfluid text-white | True |
| 119 | font-mono text-xs text-alabaster/60 | font-mono text-xs text-alabaster/60 | True |
| 120 | text-2xl font-bold tracking-tight text-alabaster mb-3 | text-2xl font-bold tracking-tight text-alabaster mb-3 | True |
| 121 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | text-sm sm:text-base text-alabaster/75 leading-relaxed mb-6 | True |
| 122 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | pt-4 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-alabaster/60 | True |
| 123 | text-alabaster font-semibold | text-alabaster font-semibold | True |
| 124 | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | True |
| 125 | relative z-10 max-w-7xl mx-auto space-y-24 | relative z-10 max-w-7xl mx-auto space-y-24 | True |
| 126 | flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 scrim | flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 scrim | True |
| 127 | space-y-3 | space-y-3 | True |
| 128 | font-mono text-xs uppercase tracking-widest text-cyan-300 | font-mono text-xs uppercase tracking-widest text-cyan-300 | True |
| 129 | text-3xl sm:text-5xl font-extrabold tracking-tight text-alabaster | text-3xl sm:text-5xl font-extrabold tracking-tight text-alabaster | True |
| 130 | inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-alabaster/[0.05] border border-alabaster/15 | inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-alabaster/[0.05] border border-alabaster/15 | True |
| 131 | workflow-tab px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider bg-alabaster text-onyx font-semibold transition cursor-pointer | workflow-tab px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider bg-alabaster text-onyx font-semibold transition cursor-pointer | True |
| 132 | workflow-tab px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider text-alabaster/75 hover:text-alabaster transition cursor-pointer | workflow-tab px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider text-alabaster/75 hover:text-alabaster transition cursor-pointer | True |
| 133 | workflow-tab px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider text-alabaster/75 hover:text-alabaster transition cursor-pointer | workflow-tab px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider text-alabaster/75 hover:text-alabaster transition cursor-pointer | True |
| 134 | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-6 sm:p-8 shadow-2xl | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-6 sm:p-8 shadow-2xl | True |
| 135 | flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-alabaster/10 | flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-alabaster/10 | True |
| 136 | flex items-center gap-3 | flex items-center gap-3 | True |
| 137 | w-2.5 h-2.5 rounded-full bg-cyan-400 | w-2.5 h-2.5 rounded-full bg-cyan-400 | True |
| 138 | font-mono text-xs sm:text-sm uppercase tracking-wider text-alabaster font-semibold | font-mono text-xs sm:text-sm uppercase tracking-wider text-alabaster font-semibold | True |
| 139 | font-mono text-xs px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 | font-mono text-xs px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 | True |
| 140 | grid grid-cols-1 md:grid-cols-3 gap-5 mt-6 | grid grid-cols-1 md:grid-cols-3 gap-5 mt-6 | True |
| 141 | scroll-mt-28 | scroll-mt-28 | True |
| 142 | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden | True |
| 143 | absolute inset-0 film-grain opacity-40 | absolute inset-0 film-grain opacity-40 | True |
| 144 | relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center | relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center | True |
| 145 | lg:col-span-6 space-y-7 | lg:col-span-6 space-y-7 | True |
| 146 | space-y-2 | space-y-2 | True |
| 147 | font-mono text-xs uppercase tracking-widest text-amber-400 | font-mono text-xs uppercase tracking-widest text-amber-400 | True |
| 148 | text-2xl sm:text-4xl font-extrabold tracking-tight text-alabaster | text-2xl sm:text-4xl font-extrabold tracking-tight text-alabaster | True |
| 149 | text-sm text-alabaster/70 | text-sm text-alabaster/70 | True |
| 150 | space-y-2.5 | space-y-2.5 | True |
| 151 | flex justify-between items-center font-mono text-xs | flex justify-between items-center font-mono text-xs | True |
| 152 | uppercase tracking-wider text-alabaster/80 | uppercase tracking-wider text-alabaster/80 | True |
| 153 | text-base font-bold text-cyan-300 | text-base font-bold text-cyan-300 | True |
| 154 | zunahr-slider | zunahr-slider | True |
| 155 | flex justify-between text-[10px] font-mono text-alabaster/45 | flex justify-between text-[10px] font-mono text-alabaster/45 | True |
| 156 | space-y-2.5 | space-y-2.5 | True |
| 157 | flex justify-between items-center font-mono text-xs | flex justify-between items-center font-mono text-xs | True |
| 158 | uppercase tracking-wider text-alabaster/80 | uppercase tracking-wider text-alabaster/80 | True |
| 159 | text-base font-bold text-cyan-300 | text-base font-bold text-cyan-300 | True |
| 160 | zunahr-slider | zunahr-slider | True |
| 161 | flex justify-between text-[10px] font-mono text-alabaster/45 | flex justify-between text-[10px] font-mono text-alabaster/45 | True |
| 162 | space-y-2.5 | space-y-2.5 | True |
| 163 | flex justify-between items-center font-mono text-xs | flex justify-between items-center font-mono text-xs | True |
| 164 | uppercase tracking-wider text-alabaster/80 | uppercase tracking-wider text-alabaster/80 | True |
| 165 | text-base font-bold text-amber-300 | text-base font-bold text-amber-300 | True |
| 166 | zunahr-slider | zunahr-slider | True |
| 167 | flex justify-between text-[10px] font-mono text-alabaster/45 | flex justify-between text-[10px] font-mono text-alabaster/45 | True |
| 168 | lg:col-span-6 space-y-4 | lg:col-span-6 space-y-4 | True |
| 169 | rounded-2xl bg-onyx/60 backdrop-blur-md border border-cyanfluid/40 p-6 sm:p-7 | rounded-2xl bg-onyx/60 backdrop-blur-md border border-cyanfluid/40 p-6 sm:p-7 | True |
| 170 | font-mono text-[11px] uppercase tracking-widest text-cyan-300 block | font-mono text-[11px] uppercase tracking-widest text-cyan-300 block | True |
| 171 | text-4xl sm:text-5xl font-extrabold text-alabaster tracking-tight mt-2 | text-4xl sm:text-5xl font-extrabold text-alabaster tracking-tight mt-2 | True |
| 172 | text-xs text-alabaster/65 mt-2 font-mono | text-xs text-alabaster/65 mt-2 font-mono | True |
| 173 | grid grid-cols-1 sm:grid-cols-2 gap-4 | grid grid-cols-1 sm:grid-cols-2 gap-4 | True |
| 174 | rounded-2xl bg-alabaster/[0.05] border border-alabaster/15 p-5 | rounded-2xl bg-alabaster/[0.05] border border-alabaster/15 p-5 | True |
| 175 | font-mono text-[10px] uppercase tracking-widest text-alabaster/60 block | font-mono text-[10px] uppercase tracking-widest text-alabaster/60 block | True |
| 176 | text-2xl sm:text-3xl font-bold text-alabaster mt-1.5 | text-2xl sm:text-3xl font-bold text-alabaster mt-1.5 | True |
| 177 | text-xs font-mono text-amber-400 font-normal | text-xs font-mono text-amber-400 font-normal | True |
| 178 | text-[11px] text-alabaster/55 mt-1 block | text-[11px] text-alabaster/55 mt-1 block | True |
| 179 | rounded-2xl bg-alabaster/[0.05] border border-alabaster/15 p-5 | rounded-2xl bg-alabaster/[0.05] border border-alabaster/15 p-5 | True |
| 180 | font-mono text-[10px] uppercase tracking-widest text-alabaster/60 block | font-mono text-[10px] uppercase tracking-widest text-alabaster/60 block | True |
| 181 | text-2xl sm:text-3xl font-bold text-emerald-400 mt-1.5 | text-2xl sm:text-3xl font-bold text-emerald-400 mt-1.5 | True |
| 182 | text-xs font-mono text-alabaster/60 font-normal | text-xs font-mono text-alabaster/60 font-normal | True |
| 183 | text-[11px] text-alabaster/55 mt-1 block | text-[11px] text-alabaster/55 mt-1 block | True |
| 184 | w-full py-4 rounded-2xl bg-alabaster text-onyx font-bold text-sm hover:bg-white transition flex items-center justify-center gap-2 shadow-lg cursor-pointer | w-full py-4 rounded-2xl bg-alabaster text-onyx font-bold text-sm hover:bg-white transition flex items-center justify-center gap-2 shadow-lg cursor-pointer | True |
| 185 | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | True |
| 186 | absolute inset-0 film-grain opacity-45 | absolute inset-0 film-grain opacity-45 | True |
| 187 | relative z-10 max-w-7xl mx-auto | relative z-10 max-w-7xl mx-auto | True |
| 188 | max-w-3xl space-y-3 mb-14 scrim | max-w-3xl space-y-3 mb-14 scrim | True |
| 189 | inline-block px-3 py-1 rounded-full bg-alabaster/[0.06] border border-alabaster/15 font-mono text-[11px] uppercase tracking-widest text-alabaster font-semibold | inline-block px-3 py-1 rounded-full bg-alabaster/[0.06] border border-alabaster/15 font-mono text-[11px] uppercase tracking-widest text-alabaster font-semibold | True |
| 190 | text-3xl sm:text-5xl font-extrabold tracking-tight text-alabaster leading-[1.08] | text-3xl sm:text-5xl font-extrabold tracking-tight text-alabaster leading-[1.08] | True |
| 191 | text-sm sm:text-base text-alabaster/80 leading-relaxed | text-sm sm:text-base text-alabaster/80 leading-relaxed | True |
| 192 | grid grid-cols-1 md:grid-cols-3 gap-6 | grid grid-cols-1 md:grid-cols-3 gap-6 | True |
| 193 | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 shadow-2xl | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 shadow-2xl | True |
| 194 | font-mono text-xs text-cyan-300 font-semibold uppercase tracking-wider | font-mono text-xs text-cyan-300 font-semibold uppercase tracking-wider | True |
| 195 | text-xl font-bold text-alabaster mt-2 mb-2.5 | text-xl font-bold text-alabaster mt-2 mb-2.5 | True |
| 196 | text-sm text-alabaster/75 leading-relaxed | text-sm text-alabaster/75 leading-relaxed | True |
| 197 | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 shadow-2xl | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 shadow-2xl | True |
| 198 | font-mono text-xs text-cyan-300 font-semibold uppercase tracking-wider | font-mono text-xs text-cyan-300 font-semibold uppercase tracking-wider | True |
| 199 | text-xl font-bold text-alabaster mt-2 mb-2.5 | text-xl font-bold text-alabaster mt-2 mb-2.5 | True |
| 200 | text-sm text-alabaster/75 leading-relaxed | text-sm text-alabaster/75 leading-relaxed | True |
| 201 | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 shadow-2xl | rounded-3xl bg-onyx/55 backdrop-blur-xl border border-alabaster/15 p-7 shadow-2xl | True |
| 202 | font-mono text-xs text-cyan-300 font-semibold uppercase tracking-wider | font-mono text-xs text-cyan-300 font-semibold uppercase tracking-wider | True |
| 203 | text-xl font-bold text-alabaster mt-2 mb-2.5 | text-xl font-bold text-alabaster mt-2 mb-2.5 | True |
| 204 | text-sm text-alabaster/75 leading-relaxed | text-sm text-alabaster/75 leading-relaxed | True |
| 205 | md:col-span-3 rounded-3xl bg-onyx/60 backdrop-blur-xl text-alabaster p-7 sm:p-9 border border-alabaster/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 | md:col-span-3 rounded-3xl bg-onyx/60 backdrop-blur-xl text-alabaster p-7 sm:p-9 border border-alabaster/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 | True |
| 206 | space-y-2 max-w-2xl | space-y-2 max-w-2xl | True |
| 207 | flex items-center gap-2.5 | flex items-center gap-2.5 | True |
| 208 | w-2.5 h-2.5 rounded-full bg-emerald-400 | w-2.5 h-2.5 rounded-full bg-emerald-400 | True |
| 209 | font-mono text-xs uppercase tracking-widest text-alabaster/75 | font-mono text-xs uppercase tracking-widest text-alabaster/75 | True |
| 210 | text-xl sm:text-2xl font-bold tracking-tight | text-xl sm:text-2xl font-bold tracking-tight | True |
| 211 | text-xs sm:text-sm text-alabaster/70 | text-xs sm:text-sm text-alabaster/70 | True |
| 212 | flex flex-wrap gap-2.5 font-mono text-xs | flex flex-wrap gap-2.5 font-mono text-xs | True |
| 213 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | True |
| 214 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | True |
| 215 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | True |
| 216 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | True |
| 217 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | px-3.5 py-2 rounded-xl bg-alabaster/10 border border-alabaster/15 | True |
| 218 | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | relative text-alabaster py-20 sm:py-28 px-4 sm:px-8 overflow-hidden | True |
| 219 | absolute inset-0 film-grain opacity-50 | absolute inset-0 film-grain opacity-50 | True |
| 220 | relative z-10 max-w-7xl mx-auto | relative z-10 max-w-7xl mx-auto | True |
| 221 | flex items-start justify-between gap-8 | flex items-start justify-between gap-8 | True |
| 222 | space-y-4 max-w-3xl scrim | space-y-4 max-w-3xl scrim | True |
| 223 | font-mono text-xs uppercase tracking-widest text-ashlight | font-mono text-xs uppercase tracking-widest text-ashlight | True |
| 224 | text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-alabaster | text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-alabaster | True |
| 225 | chrome-z-mark hidden sm:block w-16 h-16 lg:w-20 lg:h-20 shrink-0 | chrome-z-mark hidden sm:block w-16 h-16 lg:w-20 lg:h-20 shrink-0 | True |
| 226 | mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center | mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center | True |
| 227 | lg:col-span-6 space-y-6 scrim | lg:col-span-6 space-y-6 scrim | True |
| 228 | text-sm sm:text-base text-alabaster/90 leading-relaxed max-w-xl | text-sm sm:text-base text-alabaster/90 leading-relaxed max-w-xl | True |
| 229 | flex flex-wrap items-center gap-5 font-mono text-xs sm:text-sm | flex flex-wrap items-center gap-5 font-mono text-xs sm:text-sm | True |
| 230 | px-6 py-3.5 rounded-xl bg-alabaster text-onyx font-sans font-bold text-sm hover:bg-white transition shadow-2xl cursor-pointer | px-6 py-3.5 rounded-xl bg-alabaster text-onyx font-sans font-bold text-sm hover:bg-white transition shadow-2xl cursor-pointer | True |
| 231 | inline-flex items-center gap-2 text-alabaster hover:text-amber-200 transition | inline-flex items-center gap-2 text-alabaster hover:text-amber-200 transition | True |
| 232 | mt-20 pt-8 border-t border-alabaster/20 flex flex-col md:flex-row items-center justify-between gap-4 scrim | mt-20 pt-8 border-t border-alabaster/20 flex flex-col md:flex-row items-center justify-between gap-4 scrim | True |
| 233 | flex items-center gap-3 | flex items-center gap-3 | True |
| 234 | chrome-z-mark w-8 h-8 shrink-0 | chrome-z-mark w-8 h-8 shrink-0 | True |
| 235 | text-2xl font-extrabold tracking-tighter text-alabaster | text-2xl font-extrabold tracking-tighter text-alabaster | True |
| 236 | font-mono text-xs text-alabaster/70 | font-mono text-xs text-alabaster/70 | True |
| 237 | px-6 py-2.5 rounded-full border border-alabaster/40 bg-onyx/35 backdrop-blur-md flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-[11px] text-alabaster/90 | px-6 py-2.5 rounded-full border border-alabaster/40 bg-onyx/35 backdrop-blur-md flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-[11px] text-alabaster/90 | True |
| 238 | flex items-center gap-5 font-mono text-xs text-alabaster/80 | flex items-center gap-5 font-mono text-xs text-alabaster/80 | True |
| 239 | hover:text-white transition | hover:text-white transition | True |
| 240 | hover:text-white transition | hover:text-white transition | True |
| 241 | text-lg font-bold text-alabaster | text-lg font-bold text-alabaster | True |
| 242 | hidden fixed inset-0 z-50 modal-backdrop bg-onyx/80 flex items-center justify-center p-4 | hidden fixed inset-0 z-50 modal-backdrop bg-onyx/80 flex items-center justify-center p-4 | True |
| 243 | relative w-full max-w-lg rounded-3xl bg-[#1D1D1F] border border-alabaster/20 p-6 sm:p-8 shadow-2xl text-alabaster | relative w-full max-w-lg rounded-3xl bg-[#1D1D1F] border border-alabaster/20 p-6 sm:p-8 shadow-2xl text-alabaster | True |
| 244 | absolute top-5 right-5 w-9 h-9 rounded-full bg-alabaster/10 hover:bg-alabaster/20 flex items-center justify-center text-alabaster transition cursor-pointer | absolute top-5 right-5 w-9 h-9 rounded-full bg-alabaster/10 hover:bg-alabaster/20 flex items-center justify-center text-alabaster transition cursor-pointer | True |
| 245 | inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyanfluid/20 border border-cyanfluid/40 font-mono text-[10px] uppercase tracking-widest text-cyan-300 mb-3 | inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyanfluid/20 border border-cyanfluid/40 font-mono text-[10px] uppercase tracking-widest text-cyan-300 mb-3 | True |
| 246 | text-2xl sm:text-3xl font-extrabold tracking-tight | text-2xl sm:text-3xl font-extrabold tracking-tight | True |
| 247 | text-xs sm:text-sm text-alabaster/70 mt-1.5 mb-6 | text-xs sm:text-sm text-alabaster/70 mt-1.5 mb-6 | True |
| 248 | space-y-4 | space-y-4 | True |
| 249 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | True |
| 250 | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster placeholder-alabaster/35 focus:outline-none focus:border-cyanfluid | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster placeholder-alabaster/35 focus:outline-none focus:border-cyanfluid | True |
| 251 | grid grid-cols-1 sm:grid-cols-2 gap-4 | grid grid-cols-1 sm:grid-cols-2 gap-4 | True |
| 252 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | True |
| 253 | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster placeholder-alabaster/35 focus:outline-none focus:border-cyanfluid | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster placeholder-alabaster/35 focus:outline-none focus:border-cyanfluid | True |
| 254 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | True |
| 255 | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster focus:outline-none focus:border-cyanfluid | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster focus:outline-none focus:border-cyanfluid | True |
| 256 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | block font-mono text-[11px] uppercase tracking-wider text-alabaster/75 mb-1.5 | True |
| 257 | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster focus:outline-none focus:border-cyanfluid | w-full px-4 py-3 rounded-xl bg-onyx border border-alabaster/20 text-sm text-alabaster focus:outline-none focus:border-cyanfluid | True |
| 258 | w-full py-3.5 mt-2 rounded-xl bg-alabaster text-onyx font-bold text-sm hover:bg-white transition shadow-xl cursor-pointer | w-full py-3.5 mt-2 rounded-xl bg-alabaster text-onyx font-bold text-sm hover:bg-white transition shadow-xl cursor-pointer | True |
| 259 | hidden text-center py-6 space-y-4 | hidden text-center py-6 space-y-4 | True |
| 260 | w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto text-2xl font-bold | w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto text-2xl font-bold | True |
| 261 | text-2xl font-extrabold text-alabaster | text-2xl font-extrabold text-alabaster | True |
| 262 | text-sm text-alabaster/80 leading-relaxed max-w-md mx-auto | text-sm text-alabaster/80 leading-relaxed max-w-md mx-auto | True |
| 263 | p-4 rounded-2xl bg-onyx border border-alabaster/15 font-mono text-xs text-alabaster/75 | p-4 rounded-2xl bg-onyx border border-alabaster/15 font-mono text-xs text-alabaster/75 | True |
| 264 | text-cyan-300 | text-cyan-300 | True |
| 265 | px-6 py-2.5 rounded-xl bg-alabaster text-onyx font-semibold text-xs uppercase tracking-wider hover:bg-white transition cursor-pointer | px-6 py-2.5 rounded-xl bg-alabaster text-onyx font-semibold text-xs uppercase tracking-wider hover:bg-white transition cursor-pointer | True |
| 266 | rounded-2xl bg-alabaster/[0.05] border border-alabaster/12 p-5 flex flex-col justify-between | rounded-2xl bg-alabaster/[0.05] border border-alabaster/12 p-5 flex flex-col justify-between | True |
| 267 | flex items-center justify-between font-mono text-[11px] mb-3 | flex items-center justify-between font-mono text-[11px] mb-3 | True |
| 268 | text-cyan-300 font-semibold | text-cyan-300 font-semibold | True |
| 269 | text-alabaster/55 | text-alabaster/55 | True |
| 270 | text-base font-bold text-alabaster mb-2 | text-base font-bold text-alabaster mb-2 | True |
| 271 | text-xs sm:text-sm text-alabaster/70 leading-relaxed | text-xs sm:text-sm text-alabaster/70 leading-relaxed | True |
| 272 | text-xs font-mono text-alabaster/60 font-normal | text-xs font-mono text-alabaster/60 font-normal | True |
| 273 | text-xs font-mono text-amber-400 font-normal | text-xs font-mono text-amber-400 font-normal | True |

## Screenshots and stuck-process status

| Folder/state set | Count | Evidence |
| --- | ---: | --- |
| `screenshots/baseline/` | 32 PNGs | EN/BN × 390/1280 × full, tabs A/B/C, calculator default/min/max, modal. |
| `screenshots/after/` | 32 PNGs | Same state names/dimensions. |
| Legacy root screenshots | 9 PNGs | Older EN/BN light/dark and `en-390.png`; not the frozen-design state set. |
| Current screenshot/browser jobs | 0 | No Chromium capture or dev-server process found; VS Code and Brave crashpad handlers remain. |

Prior text-masked baseline/after verification reported all 32 states over threshold: approximately 33.6763%–50.0036% unmasked changed pixels, not <0.5%. Current screenshot folders are complete, but pixel proof is a failure, not a pass.

## Site/domain string audit

| Evidence source | Observed value | Plan comparison |
| --- | --- | --- |
| `content/site.json` | `doctor.zunahr.com` | Conflicts with v3 D1 default `health.zunahr.com`; D1 open. |
| README / prior AI_SYNC / footer / sitemap / robots / canonical / OG | `doctor.zunahr.com` | Existing project follows earlier doctor-domain state; v3 wins after D1 answer. |
| Repository search | No `health.zunahr.com`; no `zunat` spelling found | No evidence of a domain migration or spelling error in repo. |
| Downloaded plan PDF | `health.zunahr.com`, “Zunahr”; D1 lists `health` as default | Plan evidence favors health but explicitly asks for founder confirmation. |
| Hosting/DNS/redirect | None found in files | `zunahr.com` redirect and live DNS/HTTPS remain unverified. |

## Short summary: fine / broken / unknown

- **Fine:** The preserved reference copy is read-only and hash-matches the founder download. The working page preserves all 273 reference class attributes, styles, SVG paths, and element order. Both generated locale routes exist, use local build assets, and have one h1. The 32+32 requested screenshot files exist; no stuck capture process is active.
- **Broken / conflicts:** `design/zunahr_doctors.html` and the root Markdown plan are missing; no project Git metadata exists. Existing implementation and docs use the `doctor` subdomain, while the founder selected `health` for D1; no migration has been performed. Current route/stack branches conflict with v3 stage sequencing. A paid-fix versus free-trial statement is unverified; contact/privacy copy requirements remain incomplete. No JSON-LD/OG image is rendered in `dist`.
- **Unknown:** Batch 3 deletion/recovery status for serial-slip assets and old fonts; console-level errors; live DNS/HTTPS/redirect status; legal rules and actual data-handling practices; founder roles/bios; native review of Bangla.

## D1–D6 decisions from v3 (responses received after audit capture)

| ID | Plan decision and default | Repository evidence / founder response |
| --- | --- | --- |
| D1 | Subdomain: `doctor.zunahr.com` or `health.zunahr.com`? Default: `health.zunahr.com`; spell `Zunahr`, not `zunat`; update every file once, in one commit. | Founder selected `health.zunahr.com`. Existing references still use doctor; no Git repo exists to make/verify the required commit. No migration performed. |
| D2 | Hero headline/supporting line; default “Patient serials and follow-up, made simple.” and the plan’s proposed supporting line; natural Bangla. | Founder accepted the plan default. Existing headline matches, supporting copy differs; no change made. |
| D3 | Show ৳20,000 price? Default: no; written proposal after free conversation. | Founder selected no price. Existing copy still contains an unverified “free trial” statement. |
| D4 | Contact form that emails enquiries? Default: no; WhatsApp link only. | Founder selected WhatsApp only. No UI/source change made; frozen modal still collects email and generated page has a phone/free-text modal. |
| D5 | Founder names, roles, photos: real names and one true sentence each; no invented titles; paragraph preferred over empty cards. | Founder deferred; no verified roles, bios, or photos to provide yet. |
| D6 | Bangladesh rules for promoting to doctors and handling patient data; founder check before launch; unverified Medical Council claim must not be repeated. | Founder says not yet verified and deferred. Do not broaden privacy/legal claims. |

## Stage S1 — not started

The user explicitly said not to start S1. D1–D4 were answered; D5–D6 were deferred. Wait for a new explicit instruction before changing source. The plan's one-commit migration is also blocked by the absence of Git metadata. No source, layout, or build change is authorized by the answers alone.

## Exact read-only resume commands

```sh
cd /home/mashhud/Documents/Zunahr
pdftotext -layout /home/mashhud/Downloads/ZUNAHR_HEALTH_SITE_PLAN_v3.md.pdf -
sha256sum design/original/zunahr_doctors.original.html site/index.html
git status --short --branch  # expected to fail until this directory is placed in its real Git repository
```

**STOP:** S0 Step 1 is complete. D1–D4 are decided and D5–D6 are deferred. Do not start S1.
