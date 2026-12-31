/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.auSuperTaxCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('au-super-tax: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "au-super-tax-fy2026-27",
    region: "AU",
    taxYear: 2027,
    effectiveFrom: "2026-07-01",
    effectiveTo: "2027-06-30",
    reviewDue: "2027-06-01",
    authority: "Australian Taxation Office (ATO)",
    officialUrl: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/concessional-contributions-cap",
    currency: "AUD",
    timeZone: "Australia/Sydney"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'au-super-tax-state-v2',
    mirrorV2: 'au-super-tax-mirror-v2',
    optIn: 'au-super-tax-optin-v2',
    optInGen: 'au-super-tax-optingen-v2',
    lang: 'au-super-tax-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "div293IncomeAud": "240000.00",
  "concessionalSuperAud": "30000.00",
  "tsbUnder500k": "yes",
  "carryForwardAud": "0.00"
});

  const PRESETS = Object.freeze({
  "div293Partial": {
    "div293IncomeAud": "240000.00",
    "concessionalSuperAud": "30000.00",
    "tsbUnder500k": "yes",
    "carryForwardAud": "0.00"
  },
  "fullCap32500": {
    "div293IncomeAud": "150000.00",
    "concessionalSuperAud": "32500.00",
    "tsbUnder500k": "yes",
    "carryForwardAud": "0.00"
  },
  "div293Full": {
    "div293IncomeAud": "280000.00",
    "concessionalSuperAud": "30000.00",
    "tsbUnder500k": "yes",
    "carryForwardAud": "0.00"
  },
  "carryForward": {
    "div293IncomeAud": "180000.00",
    "concessionalSuperAud": "42500.00",
    "tsbUnder500k": "yes",
    "carryForwardAud": "10000.00"
  }
});

  const DEFAULT_EVAL_DATE = '2026-07-15';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeAuSuperTax: evaluate,
    evaluateRuntimeWithDrafts
  });
});
