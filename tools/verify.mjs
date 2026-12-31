import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="AU"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msTotalVal"/);
  assert.match(html, /id="msBaseVal"/);
  assert.match(html, /id="msDiv293Val"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT FY 2026-27 A$32,500 concessional cap & Division 293 regression guards', () => {
  const c4 = calc.computeAuSuperTax({ ...BASE_DEFAULTS, div293IncomeAud: '150000.00', concessionalSuperAud: '32500.00' }, { evaluationDate: '2026-07-15' });
  assert.equal(c4.ok, true);
  assert.equal(c4.excessCapAud, 0, 'FY26-27 A$32,500 must have $0 excess (not legacy $30,000 cap)');
  assert.equal(c4.baseSuperTaxAud, 487500);
  assert.equal(c4.div293TaxAud, 0);

  const c5 = calc.computeAuSuperTax({ ...BASE_DEFAULTS, div293IncomeAud: '150000.00', concessionalSuperAud: '35000.00' }, { evaluationDate: '2026-07-15' });
  assert.equal(c5.ok, true);
  assert.equal(c5.excessCapAud, 250000, 'FY26-27 A$35,000 must have A$2,500 excess (not A$5,000)');

  const c2 = calc.computeAuSuperTax({ ...BASE_DEFAULTS, div293IncomeAud: '240000.00', concessionalSuperAud: '30000.00' }, { evaluationDate: '2026-07-15' });
  assert.equal(c2.ok, true);
  assert.equal(c2.baseSuperTaxAud, 450000);
  assert.equal(c2.div293TaxAud, 300000);
  assert.equal(c2.totalSuperTaxAud, 750000);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeAuSuperTax AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeAuSuperTax(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal AUD, negative values, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, div293IncomeAud: '-1.00' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, div293IncomeAud: '10000000.01' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, div293IncomeAud: '240,000.00' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, div293IncomeAud: '240000.123' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, concessionalSuperAud: '-1.00' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, concessionalSuperAud: '1000000.01' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, concessionalSuperAud: '32,500.00' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, concessionalSuperAud: '32500.123' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, tsbUnder500k: 'true' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, carryForwardAud: '-5.00' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, carryForwardAud: '200000.01' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS, carryForwardAud: '10,000.00' }, '2026-07-15'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2026-06-30'],
    [{ ...BASE_DEFAULTS }, '2027-07-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeAuSuperTax(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('au-super-tax', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/au-super-tax/');
  assert.equal(shell.getCleanShareUrl('au-super-tax', { protocol: 'https:', origin: 'https://example.test', pathname: '/au-super-tax/' }), 'https://example.test/au-super-tax/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, tsbUnder500k: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeAuSuperTax(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
