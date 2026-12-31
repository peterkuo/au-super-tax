# LAW-SPEC: Australia ATO Superannuation Concessional Cap (FY 2026–27) & Division 293 (`au-super-tax`)

## 1. Metadata & Effective Window
- **App Slug**: `au-super-tax`
- **Jurisdiction**: Australia (AU — Australian Taxation Office / ATO)
- **Statute / Scheme**: Income Tax Assessment Act 1997 — FY 2026–27 Concessional Contributions Cap (A$32,500), 5-Year Carry-Forward Unused Cap (TSB < A$500,000), 15% Contributions Tax, & Division 293 Additional 15% Tax (A$250,000 Threshold)
- **Active Law Window**: `2026-07-01` to `2027-06-30`
- **Review Due (`reviewDue`)**: `2027-06-01`
- **Currency & Rounding**: AUD (A$); exact integer cents rounded HALF_UP to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Australian Taxation Office (ATO) | Concessional Contributions Cap (FY 2025–26 A$30,000; FY 2026–27 A$32,500; Carry-Forward TSB < A$500,000) & 15% Super Tax | https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/concessional-contributions-cap |
| S2 | Australian Taxation Office (ATO) | Division 293 Tax on Concessional Contributions (A$250,000 Threshold, Additional 15%) | https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/division-293-tax-on-concessional-contributions-by-high-income-earners |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `div293IncomeAud` | money (AUD, 2dp) | `0.00` .. `10000000.00` | `240000.00` | Division 293 income (taxable income + reportable fringe benefits + net investment losses) excluding super contributions; ungrouped, non-negative, ≤ 2 decimal places. |
| `concessionalSuperAud` | money (AUD, 2dp) | `0.00` .. `1000000.00` | `30000.00` | Total before-tax concessional super contributions (employer 12% SG + salary sacrifice + personal deductible); ungrouped, non-negative, ≤ 2 decimal places. |
| `tsbUnder500k` | enum | `yes` \| `no` | `yes` | Whether Total Super Balance (TSB) was under A$500,000 on 30 June 2026 (required to apply 5-year carry-forward unused concessional cap, S1). |
| `carryForwardAud` | money (AUD, 2dp) | `0.00` .. `200000.00` | `0.00` | Unused concessional cap carried forward from the prior 5 financial years; applied only when `tsbUnder500k == "yes"`. |

### 3.2 Core Statutory Constants (FY 2026–27 Effective `2026-07-01`, S1, S2)
1. **Concessional Cap**: **`A$32,500.00`** for FY 2026–27 (indexed from `A$30,000` in FY 2025–26, S1).
2. **Carry-Forward Unused Cap**: If `tsbUnder500k == "yes"`, `effectiveCapAud = 32500.00 + carryForwardAud`; otherwise `effectiveCapAud = 32500.00` (S1).
3. **Standard Contributions Tax**: **`15%`** on low-tax concessional contributions within the effective cap (`baseSuperTaxAud = round2(min(concessionalSuperAud, effectiveCapAud) * 0.15)`, S1).
4. **Excess Concessional Contributions (ECC)**: `excessCapAud = max(0, concessionalSuperAud - effectiveCapAud)` — excluded from Division 293 low-tax contributions and assessed separately at the individual's marginal income tax rate with a 15% tax offset (S1, S2).
5. **Division 293 Tax (A$250,000 Threshold, S2)**:
   - `withinCapAud = min(concessionalSuperAud, effectiveCapAud)` (low-tax concessional contributions).
   - `div293CombinedIncomeAud = div293IncomeAud + withinCapAud`.
   - `div293ExcessOver250kAud = max(0, div293CombinedIncomeAud - 250000.00)`.
   - `div293TaxableAud = min(withinCapAud, div293ExcessOver250kAud)`.
   - `div293TaxAud = round2(div293TaxableAud * 0.15)`.

### 3.3 Exact Calculation Algorithm
```text
baseCapAud = 32500.00
usableCarryForwardAud = (tsbUnder500k == "yes") ? carryForwardAud : 0.00
effectiveCapAud = baseCapAud + usableCarryForwardAud
withinCapAud = min(concessionalSuperAud, effectiveCapAud)
excessCapAud = max(0, concessionalSuperAud - effectiveCapAud)
capRemainingAud = max(0, effectiveCapAud - concessionalSuperAud)
baseSuperTaxAud = roundHalfUp2(withinCapAud * 0.15)
div293CombinedIncomeAud = div293IncomeAud + withinCapAud
div293ExcessOver250kAud = max(0, div293CombinedIncomeAud - 250000.00)
div293HeadroomAud = max(0, 250000.00 - div293CombinedIncomeAud)
div293TaxableAud = min(withinCapAud, div293ExcessOver250kAud)
div293TaxAud = roundHalfUp2(div293TaxableAud * 0.15)
totalSuperTaxAud = baseSuperTaxAud + div293TaxAud
netSuperCreditedAud = withinCapAud - totalSuperTaxAud
effectiveSuperTaxRateBps = (withinCapAud > 0) ? roundHalfUp(totalSuperTaxAud * 10000 / withinCapAud) : 0
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Income A$100k, Super A$15k -> below A$250k -> Base 15% = A$2,250, Div 293 = A$0)**: `div293IncomeAud=100000.00, concessionalSuperAud=15000.00, carryForwardAud=0.00, withinCapAud=15000.00, excessCapAud=0.00, baseSuperTaxAud=2250.00, div293TaxAud=0.00, totalSuperTaxAud=2250.00` (S1).
2. **Case 2 (Income A$240k + Super A$30k = A$270k -> A$20k over A$250k -> Div 293 = 20k × 15% = A$3,000, Base = A$4,500)**: `div293IncomeAud=240000.00, concessionalSuperAud=30000.00, carryForwardAud=0.00, withinCapAud=30000.00, excessCapAud=0.00, baseSuperTaxAud=4500.00, div293TaxableAud=20000.00, div293TaxAud=3000.00, totalSuperTaxAud=7500.00` (S2).
3. **Case 3 (Income A$280k + Super A$30k -> full A$30k caught by Div 293 -> Base A$4,500 + Div 293 A$4,500 = A$9,000)**: `div293IncomeAud=280000.00, concessionalSuperAud=30000.00, carryForwardAud=0.00, withinCapAud=30000.00, baseSuperTaxAud=4500.00, div293TaxableAud=30000.00, div293TaxAud=4500.00, totalSuperTaxAud=9000.00` (S2).
4. **Case 4 (FY 2026–27 full cap A$32,500, Income A$150k -> Excess A$0, Base 15% = A$4,875, Div 293 = A$0)**: `div293IncomeAud=150000.00, concessionalSuperAud=32500.00, carryForwardAud=0.00, withinCapAud=32500.00, excessCapAud=0.00, capRemainingAud=0.00, baseSuperTaxAud=4875.00, div293TaxAud=0.00, totalSuperTaxAud=4875.00` (S1).
5. **Case 5 (Exceeds FY 2026–27 cap: Super A$35,000 -> Excess A$2,500, Base 15% on A$32,500 = A$4,875)**: `div293IncomeAud=150000.00, concessionalSuperAud=35000.00, carryForwardAud=0.00, withinCapAud=32500.00, excessCapAud=2500.00, baseSuperTaxAud=4875.00, div293TaxAud=0.00` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia ATO FY 2026-27 concessional cap (A$32,500), 15% super tax, and Division 293 A$250,000 threshold across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B2 | `implementation-bug` | Runtime `calc.js` hardcodes FY 2025-26 $30,000 concessional cap instead of FY 2026-27 $32,500, failing Cases 4-5; kept as DRAFT (HIGH priority). | S1, S2 |
| 2026-12-31 | calculator-kit v1.2 Upgrade | `verified-enacted-in-force` | Fixed T1-URGENT FY 2026-27 A$32,500 concessional cap in single-source-of-truth `descriptor.json` (`au-super-tax-fy2026-27`), compiled `calc.js` via `compile-calc.mjs`, verified all 5 spot checks + 34 independent hand-calculated Oracles on `v1.1.0-shell`. | S1, S2 |
