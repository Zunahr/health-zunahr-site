# Initial website pre-launch checklist

- [x] Canonical maintained source is the generated bilingual `content/` + `src/` + `build/` architecture.
- [x] English and Bangla essential page strings have matching keys and are generated at `/` and `/bn/`.
- [x] The rendered site has no enquiry form, patient-data capture, analytics, or local/session storage.
- [x] Explicit patient-information warning is present in both locales.
- [x] No public price, unverified founders, testimonial, trial, or guaranteed result is emitted.
- [x] Build and static-output checks pass (`node build.mjs --production`; `node tests/verify.mjs`).
- [ ] Verify the exact registered domain and production hostname/hosting configuration.
- [ ] Provide and verify a monitored business WhatsApp number; test the direct link and generic encoded message.
- [ ] Confirm offer scope and all company, privacy, and operational facts before publishing.
- [ ] Obtain native-speaker review and founder approval of every launch Bangla string.
- [ ] Review the generated English and Bangla pages in a browser at 390px and 1280px; check overflow, visual hierarchy, and layout.
- [ ] Test keyboard navigation, menu open/close, focus order, screen-reader labels, contrast, and reduced motion in a browser.
- [ ] Review production headers, HTTPS, canonical URLs, sitemap and robots after host configuration.
- [ ] Prepare and review deployment rollback; deploy only with explicit founder authorization.
- [ ] Verify production routes and contact behavior after authorized deployment.

No public launch has been performed by this implementation work. Static build success does not satisfy the open contact, human review, visual/browser, or deployment gates.
