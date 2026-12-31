# LAW-SPEC: Australia ATO Superannuation Concessional Cap (FY 2026–27) & Division 293 (`au-super-tax`)

## 1. Metadata & Effective Window
- **App Slug**: `au-super-tax`
- **Jurisdiction**: Australia (AU — Australian Taxation Office / ATO)
- **Statute / Scheme**: Income Tax Assessment Act 1997 — FY 2026–27 Concessional Contributions Cap (A$32,500), 15% Contributions Tax, & Division 293 Additional 15% Tax (A$250,000 Threshold)
- **Active Law Window**: `2026-07-01` to `2027-06-30`
- **Review Due (`reviewDue`)**: `2027-06-01`
- **Currency & Rounding**: AUD (A$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Australian Taxation Office (ATO) | Concessional Contributions Cap (FY 2025–26 A$30,000; FY 2026–27 A$32,500) & 15% Super Tax | https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/concessional-contributions-cap |
| S2 | Australian Taxation Office (ATO) | Division 293 Tax on Concessional Contributions (A$250,000 Threshold, Additional 15%) | https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/division-293-tax-on-concessional-contributions-by-high-income-earners |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `div293IncomeAud` | number | `>= 0` | `240000` | Division 293 income (taxable income + reportable fringe benefits + net investment losses) excluding super contributions. |
| `concessionalSuperAud` | number | `>= 0` | `30000` | Total before-tax super contributions (employer 12% SG + salary sacrifice + personal deductible). |

### 3.2 Core Statutory Constants (FY 2026–27 Effective `2026-07-01`, S1, S2)
1. **Concessional Cap**: **`A$32,500`** for FY 2026–27 (indexed from `A$30,000` in FY 2025–26).
2. **Standard Contributions Tax**: **`15%`** on concessional contributions up to cap (`baseSuperTax = round2(min(concessionalSuperAud, cap) * 0.15)`).
3. **Division 293 Tax (A$250,000 Threshold, S2)**:
   - `excessOver250k = max(0, div293IncomeAud + concessionalSuperAud - 250000)`.
   - `div293Taxable = min(concessionalSuperAud, excessOver250k)`.
   - `div293TaxAud = round2(div293Taxable * 0.15)`.

### 3.3 Exact Calculation Algorithm
```text
cap = 32500
withinCap = min(concessionalSuperAud, cap)
excessCap = max(0, concessionalSuperAud - cap)
baseSuperTaxAud = round2(withinCap * 0.15)
div293Taxable = min(withinCap, max(0, div293IncomeAud + withinCap - 250000))
div293TaxAud = round2(div293Taxable * 0.15)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Income A$100k, Super A$15k -> below A$250k -> Base 15% = A$2,250, Div 293 = A$0)**: `div293IncomeAud=100000, concessionalSuperAud=15000, baseSuperTaxAud=2250, div293TaxAud=0` (S1).
2. **Case 2 (Income A$240k + Super A$30k = A$270k -> A$20k over A$250k -> Div 293 = 20k × 15% = A$3,000, Base = A$4,500)**: `div293IncomeAud=240000, concessionalSuperAud=30000, baseSuperTaxAud=4500, div293TaxAud=3000` (S2).
3. **Case 3 (Income A$280k + Super A$30k -> full A$30k caught by Div 293 -> Base A$4,500 + Div 293 A$4,500 = A$9,000)**: `div293IncomeAud=280000, concessionalSuperAud=30000, baseSuperTaxAud=4500, div293TaxAud=4500` (S2).
4. **Case 4 (FY 2026-27 full cap A$32,500, Income A$150k -> Excess A$0, Base 15% = A$4,875, Div 293 = A$0)**: `div293IncomeAud=150000, concessionalSuperAud=32500, excessCap=0, baseSuperTaxAud=4875, div293TaxAud=0` (S1).
5. **Case 5 (Exceeds FY 2026-27 cap: Super A$35,000 -> Excess A$2,500)**: `div293IncomeAud=150000, concessionalSuperAud=35000, excessCap=2500` (S1).

## 5. Uncertainties & Open Questions
- **Runtime OUTDATED_YEAR (HIGH)**: `calc.js:7,14-21` hardcodes FY 2025-26 `$30,000` concessional cap and 16% income tax bracket instead of FY 2026-27 `$32,500` cap and 15% bracket, failing Case 4 (`$2,500` excess vs `$0`) and Case 5 (`$5,000` excess vs `$2,500`) while Div 293 `$250k` threshold matches Cases 1-3.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia ATO FY 2026-27 concessional cap (A$32,500), 15% super tax, and Division 293 A$250,000 threshold across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B2 | `implementation-bug` | Runtime `calc.js` hardcodes FY 2025-26 $30,000 concessional cap instead of FY 2026-27 $32,500, failing Cases 4-5; kept as DRAFT (HIGH priority). | S1, S2 |
