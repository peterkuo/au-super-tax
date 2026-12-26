'use strict';

// FY 2025-26 Australian Taxation Office (ATO) Superannuation & Division 293 constants
const SG_RATE = 0.12;
const MSCB_QUARTERLY = 62500;
const MSCB_ANNUAL = MSCB_QUARTERLY * 4; // $250,000
const CONCESSIONAL_CAP = 30000;
const TSB_CARRY_LIMIT = 500000;
const DIV293_THRESHOLD = 250000;
const DIV293_RATE = 0.15;
const SUPER_TAX_RATE = 0.15;

// FY 2025-26 Australian resident individual income tax brackets (Stage 3)
function calcResidentIncomeTax(taxableIncome) {
  const inc = Math.max(0, taxableIncome);
  if (inc <= 18200) return 0;
  if (inc <= 45000) return (inc - 18200) * 0.16;
  if (inc <= 135000) return 4288 + (inc - 45000) * 0.30;
  if (inc <= 190000) return 31288 + (inc - 135000) * 0.37;
  return 51638 + (inc - 190000) * 0.45;
}

// Standard 2% Medicare levy with FY 2025-26 single low-income exemption & shade-in
function calcMedicareLevy(taxableIncome) {
  const inc = Math.max(0, taxableIncome);
  if (inc <= 28011) return 0;
  if (inc <= 35013) return (inc - 28011) * 0.10;
  return inc * 0.02;
}

function clampInt(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function normalizeConfig(raw = {}) {
  const salary = clampInt(raw.salary, 0, 2000000, 210000);
  const extraContrib = clampInt(raw.extraContrib, 0, Math.min(200000, salary), 4800);
  const carryForward = clampInt(raw.carryForward, 0, 180000, 0);
  const tsbEligible = raw.tsbEligible !== undefined ? Boolean(raw.tsbEligible) : true;
  const capSgAtMscb = raw.capSgAtMscb !== undefined ? Boolean(raw.capSgAtMscb) : true;
  return {
    schemaVersion: 1,
    salary,
    extraContrib,
    carryForward,
    tsbEligible,
    capSgAtMscb
  };
}

function evaluateCore(salary, extraContrib, carryForward, tsbEligible, capSgAtMscb) {
  const sgBase = capSgAtMscb ? Math.min(salary, MSCB_ANNUAL) : salary;
  const sg = Math.round(sgBase * SG_RATE);
  const totalConcessional = sg + extraContrib;

  const usableCarryForward = tsbEligible ? carryForward : 0;
  const effectiveCap = CONCESSIONAL_CAP + usableCarryForward;
  const capRemaining = effectiveCap - totalConcessional;
  const excessConcessional = Math.max(0, totalConcessional - effectiveCap);
  const lowTaxContrib = totalConcessional - excessConcessional;

  // Voluntary concessional contributions (salary sacrifice / personal deductible) reduce taxable income,
  // while any excess concessional contributions are added back to assessable income with a 15% tax offset.
  const taxableIncomeBeforeExcess = Math.max(0, salary - extraContrib);
  const assessableIncome = taxableIncomeBeforeExcess + excessConcessional;
  const incomeTax = Math.round(calcResidentIncomeTax(assessableIncome));
  const medicareLevy = Math.round(calcMedicareLevy(assessableIncome));
  const eccTaxOffset = Math.round(excessConcessional * SUPER_TAX_RATE);
  const netPersonalTax = Math.max(0, incomeTax + medicareLevy - eccTaxOffset);

  const superStandardTax = Math.round(totalConcessional * SUPER_TAX_RATE);

  // Division 293 income (surcharge income excl. reportable super) + low-tax concessional contributions
  const div293Income = assessableIncome + lowTaxContrib;
  const div293ThresholdHeadroom = DIV293_THRESHOLD - div293Income;
  const div293Excess = Math.max(0, div293Income - DIV293_THRESHOLD);
  const div293TaxableSuper = Math.min(div293Excess, lowTaxContrib);
  const div293Tax = Math.round(div293TaxableSuper * DIV293_RATE);

  const totalSuperTax = superStandardTax + div293Tax;
  const totalCombinedTax = netPersonalTax + totalSuperTax;

  return {
    salary,
    extraContrib,
    sgBase,
    sgCappedByMscb: capSgAtMscb && salary > MSCB_ANNUAL,
    sg,
    totalConcessional,
    usableCarryForward,
    effectiveCap,
    capRemaining,
    excessConcessional,
    lowTaxContrib,
    taxableIncomeBeforeExcess,
    assessableIncome,
    incomeTax,
    medicareLevy,
    eccTaxOffset,
    netPersonalTax,
    superStandardTax,
    div293Income,
    div293ThresholdHeadroom,
    div293Excess,
    div293TaxableSuper,
    div293Tax,
    totalSuperTax,
    totalCombinedTax
  };
}

function evaluateSuperTax(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const current = evaluateCore(
    config.salary,
    config.extraContrib,
    config.carryForward,
    config.tsbEligible,
    config.capSgAtMscb
  );
  const baseline = evaluateCore(
    config.salary,
    0,
    config.carryForward,
    config.tsbEligible,
    config.capSgAtMscb
  );
  const taxSavedVsZero = baseline.totalCombinedTax - current.totalCombinedTax;

  let status = 'safe';
  if (current.excessConcessional > 0 && current.div293Tax > 0) status = 'both';
  else if (current.excessConcessional > 0) status = 'overcap';
  else if (current.div293Tax > 0) status = 'div293';

  return {
    config,
    ...current,
    taxSavedVsZero,
    maxExtraForCap: Math.max(0, current.effectiveCap - current.sg),
    status
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    SG_RATE,
    MSCB_ANNUAL,
    CONCESSIONAL_CAP,
    TSB_CARRY_LIMIT,
    DIV293_THRESHOLD,
    DIV293_RATE,
    SUPER_TAX_RATE,
    calcResidentIncomeTax,
    calcMedicareLevy,
    normalizeConfig,
    evaluateSuperTax
  };
}
