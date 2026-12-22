# Current project handoff
**Updated:** 2026-12-22

## Current implementation state
The generated static architecture is the only maintained website source: `content/en.json`, `content/bn.json`, `content/site.json`, `src/`, `build/`, and `build.mjs`. It outputs English at `/` and Bangla at `/bn/`. The S1 working copy and original are unchanged, preserved references only.

The public page now presents the approved doctor/chamber operational-improvement approach, a four-step process, privacy warning, bilingual navigation, and a contact section. Legacy tabs, calculator, modal, and form are no longer rendered or loaded. Their old partial/CSS logic remains on disk as historical work.

## Verified work
- Production-mode static build: passed.
- Locale key parity: 57 matching keys.
- Static output verification: passed for routes, hreflang/canonical metadata, local asset references, sitemap, robots, privacy wording, lack of forms/tracking/storage.
- JavaScript and build module syntax checks: passed.
- Generated output has small static page payloads (build reports ~21.7 KB EN and ~25.5 KB BN HTML+CSS+JS).
- Output tests exercise responsive menu open/close and Escape behavior with a DOM stub, validate WhatsApp URL encoding using a synthetic test value, check reduced-motion/focus CSS, and reject mixed English terminology in Bangla visible copy.
- Static hosting headers include a restrictive CSP, no-sniff, referrer policy, and disabled camera/microphone/geolocation. These are prepared configuration, not verified live response headers.
- Protected original SHA-256: `16d3ab70b4cbb2bd9229698090ad19a3c9b38bae3e4d9f304c43c11cc2a97c56`.
- Preserved S1 working copy SHA-256: `1bc0ac8ac0cfa7e14326499f95a06b6c23416df4e2b1fecb56b0f6c0517fe4b1`.

## Open launch gates
1. Verified monitored WhatsApp business number is absent; the page intentionally has no direct contact link until provided.
2. Bangla needs native-speaker review.
3. Founder must verify offer, company, privacy, and public claims.
4. The preview server is running at `http://localhost:4173/` and both localized routes return HTTP 200. Browser visual, responsive, keyboard, and assistive-technology review is still unverified; no browser tool is available.
5. Domain registration/hosting/DNS and production configuration remain unknown; no publication or DNS action was taken.
6. Implementation changes are being prepared on `s1-words`; branch creation is not needed. The existing upstream matched the local base before staging.

## Build
Run `node build.mjs --production` followed by `node tests/verify.mjs`. Build completion is not launch approval. The demo server is running on port 4173 for this founder demonstration. Do not deploy before the external gates and explicit authorization.

See `DECISION_REGISTER.md`, `RESEARCH_AND_EVIDENCE_REGISTER.md`, `DELIVERABLE_INDEX.md`, and `AI_SYNC.md`.
