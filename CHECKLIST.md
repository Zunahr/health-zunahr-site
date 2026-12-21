# Pre-launch checklist

- [ ] Verify and fill phone, WhatsApp, and email in `content/site.json`.
- [ ] Verify founder roles; replace their placeholders only with confirmed
  information.
- [ ] Add a registration number only if one exists and should be public.
- [ ] Confirm the data-handling text matches actual practice and written
  permission is obtained before any appointment times or phone numbers are
  handled.
- [ ] Have a native Bangla speaker review every Bengali string in `REVIEW.md`.
- [ ] Run `node build.mjs`; confirm locale parity, forbidden-copy checks,
  contrast ratios, script checks, and page weights below 250 KB.
- [ ] Run `node build.mjs --production` after verified placeholders are filled.
- [ ] Preview `/` and `/bn/` with `node dev.mjs` at 390 px and 1280 px. Check
  horizontal overflow, focus order, modal controls, calculator output, and
  reduced-motion behavior.
- [ ] Capture the English and Bangla dark pages at both target widths.
- [ ] Confirm no external runtime asset requests, patient data collection, or
  analytics have been introduced.
- [ ] Deploy `dist/` only after all preceding checks pass.
