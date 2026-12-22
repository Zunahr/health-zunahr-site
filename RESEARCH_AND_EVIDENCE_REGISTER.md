# Research and evidence register
**Updated:** 2026-12-22

## Evidence applied
- Latest founder decisions supplied in the implementation mandate govern audience, positioning, architecture, privacy, interaction scope, SEO and deployment boundaries.
- Existing S1 screenshots were inspected as design references; they were not current-build captures and do not establish visual parity.
- Local source and generated output were inspected. Existing architecture uses Node built-ins and local assets/fonts.
- `node build.mjs --production`: passed, reporting 57 matching locale keys and no configured WhatsApp destination.
- `node tests/verify.mjs`: passed for route output, metadata, privacy notice, no forms/tracking/storage, assets, sitemap, robots and manifest.
- The static-output test also exercises mobile menu state and Escape behavior through a DOM stub, tests generic WhatsApp message encoding with a synthetic number (no real number), checks reduced-motion/focus CSS and flags unexpected Latin terminology in visible Bangla copy.
- Static response-header configuration is prepared in `public/_headers`; live delivery of those headers is unverified.
- `node --check src/js/app.js`, `node --check build.mjs`, and `node --check build/render-page.mjs`: passed.
- The unprivileged attempt to start `node dev.mjs` failed with `listen EPERM`; under the reviewed local-server escalation it runs on 4173. English, Bangla, JS and CSS routes returned HTTP 200. No browser capture or visual review was performed.
- Current branch: `s1-words`; its upstream matched the pre-commit local HEAD. Git writes use the reviewed escalation. The original design and working-copy hashes match the recorded values.

## Not established
- Native Bangla review or founder approval of final localized copy.
- Business WhatsApp/email identity, monitoring, and successful delivery.
- Customer-validated offer or commercial outcomes.
- Live production deployment, exact registrar/host, DNS state, HTTPS, response headers, or rollback.
- Rendered visual quality at 390px and 1280px, browser console, keyboard, screen-reader, real-device performance, or accessibility conformance.
- Security certification, legal compliance, or privacy-provider behavior.

## Interpretation
Automated output checks establish deterministic static properties only. They do not replace human language review, browser interaction testing, production verification, or business approval.
