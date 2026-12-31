'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "au-super-tax",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AU",
    "jurisdiction": "Australia — Australian Taxation Office (ATO)",
    "taxYear": 2027,
    "effectiveFrom": "2026-07-01",
    "effectiveTo": "2027-06-30",
    "reviewDue": "2027-06-01",
    "authority": "Australian Taxation Office (ATO)",
    "officialUrl": "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/concessional-contributions-cap",
    "checkedAt": "2026-12-31",
    "timeZone": "Australia/Sydney",
    "sources": [
      "ATO — Concessional Contributions Cap for FY 2026–27 (1 Jul 2026 – 30 Jun 2027): A$32,500 general cap, 5-year carry-forward eligibility if Total Super Balance (TSB) < A$500,000 on 30 June 2026, and standard 15% contributions tax.",
      "ATO — Division 293 Tax on Concessional Contributions: additional 15% tax on low-tax concessional contributions above the A$250,000 combined income threshold."
    ],
    "exclusions": [
      "Does not model personal income tax brackets, Medicare Levy, or exact marginal tax on excess concessional contributions (ECC) — ECC is flagged separately so you can assess marginal tax minus the 15% ATO offset.",
      "Does not calculate non-concessional contributions caps, defined benefit notional taxed contributions, or Low Income Super Tax Offset (LISTO)."
    ],
    "assumptions": [
      "All AUD amounts are computed in exact integer cents (1 AUD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Excess concessional contributions above the effective cap are excluded from Division 293 low-tax contributions per ITAA 1997 s 293-25."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "au-super-tax-fy2026-27",
      "from": "2026-07-01",
      "toExclusive": "2027-07-01",
      "paramsRef": "auFy2026_27"
    }
  ],
  "format": {
    "currency": "AUD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "div293IncomeAud",
      "type": "money",
      "min": "0",
      "max": "1000000000",
      "default": "240000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "concessionalSuperAud",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "30000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "tsbUnder500k",
      "type": "enum",
      "options": [
        "yes",
        "no"
      ],
      "default": "yes",
      "privacy": "private",
      "required": true
    },
    {
      "id": "carryForwardAud",
      "type": "money",
      "min": "0",
      "max": "20000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "auFy2026_27": {
      "zero": "0",
      "one": "1",
      "hundred": "100",
      "tenThousand": "10000",
      "baseCapCents": "3250000",
      "div293ThresholdCents": "25000000",
      "superTaxRatePct": "15",
      "div293RatePct": "15",
      "validTsbTable": {
        "yes": "1",
        "no": "1"
      },
      "isTsbEligibleTable": {
        "yes": "1",
        "no": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "guardIncome",
      "op": "round.clamp",
      "args": [
        "$in.div293IncomeAud"
      ],
      "hardMin": "0",
      "hardMax": "1000000000",
      "errorField": "div293IncomeAud"
    },
    {
      "id": "guardSuper",
      "op": "round.clamp",
      "args": [
        "$in.concessionalSuperAud"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "concessionalSuperAud"
    },
    {
      "id": "guardCarry",
      "op": "round.clamp",
      "args": [
        "$in.carryForwardAud"
      ],
      "hardMin": "0",
      "hardMax": "20000000",
      "errorField": "carryForwardAud"
    },
    {
      "id": "tsbValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validTsbTable",
        "$in.tsbUnder500k"
      ]
    },
    {
      "id": "guardTsb",
      "op": "round.clamp",
      "args": [
        "$n.tsbValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "tsbUnder500k"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "tsbEligibleNum",
      "op": "lookup.exact",
      "args": [
        "$p.isTsbEligibleTable",
        "$in.tsbUnder500k"
      ],
      "requires": [
        "$n.guardTsb"
      ]
    },
    {
      "id": "tsbEligible",
      "op": "logic.eq",
      "args": [
        "$n.tsbEligibleNum",
        "$p.one"
      ]
    },
    {
      "id": "usableCarryRaw",
      "op": "logic.if",
      "args": [
        "$n.tsbEligible",
        "$in.carryForwardAud",
        "$n.zeroVal"
      ],
      "requires": [
        "$n.guardCarry"
      ]
    },
    {
      "id": "usableCarryForwardAud",
      "op": "math.add",
      "args": [
        "$n.usableCarryRaw",
        "$p.zero"
      ]
    },
    {
      "id": "effectiveCapAud",
      "op": "math.add",
      "args": [
        "$p.baseCapCents",
        "$n.usableCarryForwardAud"
      ]
    },
    {
      "id": "withinCapAud",
      "op": "math.min",
      "args": [
        "$in.concessionalSuperAud",
        "$n.effectiveCapAud"
      ],
      "requires": [
        "$n.guardSuper"
      ]
    },
    {
      "id": "excessCapDiff",
      "op": "math.sub",
      "args": [
        "$in.concessionalSuperAud",
        "$n.effectiveCapAud"
      ],
      "requires": [
        "$n.guardSuper"
      ]
    },
    {
      "id": "excessCapAud",
      "op": "math.max",
      "args": [
        "$n.excessCapDiff",
        "$p.zero"
      ]
    },
    {
      "id": "capRemDiff",
      "op": "math.sub",
      "args": [
        "$n.effectiveCapAud",
        "$in.concessionalSuperAud"
      ],
      "requires": [
        "$n.guardSuper"
      ]
    },
    {
      "id": "capRemainingAud",
      "op": "math.max",
      "args": [
        "$n.capRemDiff",
        "$p.zero"
      ]
    },
    {
      "id": "baseSuperTaxAud",
      "op": "math.mulDivRound",
      "args": [
        "$n.withinCapAud",
        "$p.superTaxRatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "div293CombinedIncomeAud",
      "op": "math.add",
      "args": [
        "$in.div293IncomeAud",
        "$n.withinCapAud"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "div293OverDiff",
      "op": "math.sub",
      "args": [
        "$n.div293CombinedIncomeAud",
        "$p.div293ThresholdCents"
      ]
    },
    {
      "id": "div293ExcessOver250kAud",
      "op": "math.max",
      "args": [
        "$n.div293OverDiff",
        "$p.zero"
      ]
    },
    {
      "id": "div293HeadroomDiff",
      "op": "math.sub",
      "args": [
        "$p.div293ThresholdCents",
        "$n.div293CombinedIncomeAud"
      ]
    },
    {
      "id": "div293HeadroomAud",
      "op": "math.max",
      "args": [
        "$n.div293HeadroomDiff",
        "$p.zero"
      ]
    },
    {
      "id": "div293TaxableAud",
      "op": "math.min",
      "args": [
        "$n.withinCapAud",
        "$n.div293ExcessOver250kAud"
      ]
    },
    {
      "id": "div293TaxAud",
      "op": "math.mulDivRound",
      "args": [
        "$n.div293TaxableAud",
        "$p.div293RatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "totalSuperTaxAud",
      "op": "math.add",
      "args": [
        "$n.baseSuperTaxAud",
        "$n.div293TaxAud"
      ]
    },
    {
      "id": "netSuperCreditedAud",
      "op": "math.sub",
      "args": [
        "$n.withinCapAud",
        "$n.totalSuperTaxAud"
      ]
    },
    {
      "id": "hasExcessCap",
      "op": "logic.gt",
      "args": [
        "$n.excessCapAud",
        "$p.zero"
      ]
    },
    {
      "id": "hasDiv293",
      "op": "logic.gt",
      "args": [
        "$n.div293TaxAud",
        "$p.zero"
      ]
    },
    {
      "id": "withinCapIsZero",
      "op": "logic.eq",
      "args": [
        "$n.withinCapAud",
        "$p.zero"
      ]
    },
    {
      "id": "safeWithinCapDenom",
      "op": "logic.if",
      "args": [
        "$n.withinCapIsZero",
        "$p.one",
        "$n.withinCapAud"
      ]
    },
    {
      "id": "effRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalSuperTaxAud",
        "$p.tenThousand",
        "$n.safeWithinCapDenom"
      ]
    },
    {
      "id": "effRateBpsIf",
      "op": "logic.if",
      "args": [
        "$n.withinCapIsZero",
        "$n.zeroVal",
        "$n.effRateRaw"
      ]
    },
    {
      "id": "effectiveSuperTaxRateBps",
      "op": "math.add",
      "args": [
        "$n.effRateBpsIf",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "totalSuperTaxAud",
      "ref": "$n.totalSuperTaxAud",
      "type": "money",
      "primary": true
    },
    {
      "id": "baseSuperTaxAud",
      "ref": "$n.baseSuperTaxAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "div293TaxAud",
      "ref": "$n.div293TaxAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "withinCapAud",
      "ref": "$n.withinCapAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "excessCapAud",
      "ref": "$n.excessCapAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "capRemainingAud",
      "ref": "$n.capRemainingAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveCapAud",
      "ref": "$n.effectiveCapAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "usableCarryForwardAud",
      "ref": "$n.usableCarryForwardAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "div293CombinedIncomeAud",
      "ref": "$n.div293CombinedIncomeAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "div293ExcessOver250kAud",
      "ref": "$n.div293ExcessOver250kAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "div293HeadroomAud",
      "ref": "$n.div293HeadroomAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "div293TaxableAud",
      "ref": "$n.div293TaxableAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "netSuperCreditedAud",
      "ref": "$n.netSuperCreditedAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveSuperTaxRateBps",
      "ref": "$n.effectiveSuperTaxRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "hasExcessCap",
      "ref": "$n.hasExcessCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "hasDiv293",
      "ref": "$n.hasDiv293",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
