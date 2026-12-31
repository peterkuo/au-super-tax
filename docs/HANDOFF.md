# HANDOFF — au-super-tax

- **Status**: `PUBLISHED_AND_UPDATED` (`v003` — T1-URGENT FY 2026–27 fix + `calculator-kit v1.2` upgrade pushed to `origin/main`)
- **Updated**: `2026-12-31`
- **Version**: `v003` (`version.js` + `tools/test-profile.json` `checkedVersion: "v003"`)
- **Shell**: `calculator-kit v1.2` on locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS, 5/5 spot checks)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates PASS via `run-all-gates.mjs au-super-tax` (34 independent hand-calculated Oracles, 7 R230 checks, `stability-lint` 0 error / 0 warn, CDP desktop/mobile/print `validMetrics: true, overflow: false`)
- **Independent Jury 2.2 Audit**: **R1 PASS — 98/100** (0 P0, 0 P1; 30/30 Statutory, 29/30 UI/UX, 20/20 Hygiene/Privacy, 19/20 Bilingual/A11y)

## T1-URGENT Statutory Remediation Summary
- Fixed legacy FY 2025–26 hardcoded `$30,000` concessional cap bug in `calc.js` by migrating to single-source-of-truth `tools/calculator-kit/descriptor.json` (`au-super-tax-fy2026-27`, effective `2026-07-01` to `2027-06-30`) with FY 2026–27 **A$32,500** concessional cap, 5-year carry-forward eligibility (`TSB < A$500,000`), 15% base contributions tax on within-cap super, and A$250,000 Division 293 additional 15% tax threshold.
- Compiled `calc.js` via `compile-calc.mjs`, expanded 34 hand-calculated Oracles + R230 probes via `expand-oracles.mjs`, and upgraded UI to bilingual `en` + `zh-TW` on locked `v1.1.0-shell`.
