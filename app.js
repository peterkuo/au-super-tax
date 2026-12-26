'use strict';

const el = id => document.getElementById(id);
const storageKey = 'au-super-tax.language';
const stateKey = 'au-super-tax.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  salary: 210000,
  extraContrib: 4800,
  carryForward: 0,
  tsbEligible: true,
  capSgAtMscb: true
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatAud(amount) {
  const rounded = Math.round(amount);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  return (rounded < 0 ? '−$' : '$') + abs;
}

function formatCompactAud(amount) {
  const k = amount / 1000;
  return Number.isInteger(k) ? '$' + k + 'k' : '$' + k.toFixed(1) + 'k';
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle + ' Calc';
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'au-super-tax', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderRadar(result) {
  const svg = el('radarSvg');
  if (!svg) return;
  const t = messages[currentLang()];
  const W = 640;
  const padL = 18;
  const padR = 18;
  const barW = W - padL - padR;
  const nodes = [];

  // Row 1: Concessional Cap Meter
  const capMax = Math.max(result.effectiveCap, result.totalConcessional, 45000) * 1.08;
  const capX = v => padL + Math.max(0, Math.min(1, v / capMax)) * barW;
  const y1 = 38;
  const h1 = 22;

  nodes.push(svgEl('text', { x: padL, y: 24, fill: '#252f28', 'font-size': 12, 'font-weight': 700 }, t.meterCap));
  nodes.push(svgEl('text', { x: W - padR, y: 24, 'text-anchor': 'end', fill: '#5b665e', 'font-size': 11.5 },
    `${formatAud(result.totalConcessional)} / ${formatAud(result.effectiveCap)}`));

  nodes.push(svgEl('rect', { x: padL, y: y1, width: barW, height: h1, rx: 6, fill: '#ebe8dd' }));

  const sgWithin = Math.min(result.sg, result.effectiveCap);
  const extraWithin = Math.max(0, Math.min(result.totalConcessional, result.effectiveCap) - sgWithin);
  const wSg = Math.max(0, capX(sgWithin) - padL);
  const wExtra = Math.max(0, capX(sgWithin + extraWithin) - capX(sgWithin));
  const wExcess = Math.max(0, capX(result.totalConcessional) - capX(result.effectiveCap));

  if (wSg > 0) nodes.push(svgEl('rect', { x: padL, y: y1, width: wSg, height: h1, rx: 4, fill: '#2f5746' }));
  if (wExtra > 0) nodes.push(svgEl('rect', { x: padL + wSg, y: y1, width: wExtra, height: h1, rx: 2, fill: '#6b917f' }));
  if (wExcess > 0) nodes.push(svgEl('rect', { x: capX(result.effectiveCap), y: y1, width: wExcess, height: h1, rx: 4, fill: '#a63429' }));

  const baseCapX = capX(CONCESSIONAL_CAP);
  nodes.push(svgEl('line', { x1: baseCapX, y1: y1 - 4, x2: baseCapX, y2: y1 + h1 + 4, stroke: '#252f28', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
  nodes.push(svgEl('text', { x: baseCapX, y: y1 + h1 + 16, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 10.5 }, '$30k'));

  if (result.effectiveCap > CONCESSIONAL_CAP) {
    const effX = capX(result.effectiveCap);
    nodes.push(svgEl('line', { x1: effX, y1: y1 - 4, x2: effX, y2: y1 + h1 + 4, stroke: '#2f5746', 'stroke-width': 2 }));
    nodes.push(svgEl('text', { x: effX, y: y1 + h1 + 16, 'text-anchor': 'middle', fill: '#2f5746', 'font-size': 10.5, 'font-weight': 700 },
      formatCompactAud(result.effectiveCap)));
  }

  // Row 2: Division 293 Income vs $250k Threshold
  const dMax = Math.max(result.div293Income, DIV293_THRESHOLD, 320000) * 1.06;
  const dX = v => padL + Math.max(0, Math.min(1, v / dMax)) * barW;
  const y2 = 112;
  const h2 = 22;

  nodes.push(svgEl('text', { x: padL, y: 98, fill: '#252f28', 'font-size': 12, 'font-weight': 700 }, t.meterDiv293));
  nodes.push(svgEl('text', { x: W - padR, y: 98, 'text-anchor': 'end', fill: result.div293Tax > 0 ? '#a63429' : '#5b665e', 'font-size': 11.5, 'font-weight': result.div293Tax > 0 ? 700 : 400 },
    `${formatAud(result.div293Income)} / $250,000`));

  nodes.push(svgEl('rect', { x: padL, y: y2, width: barW, height: h2, rx: 6, fill: '#ebe8dd' }));

  const div293BaseWidth = Math.max(0, dX(Math.min(result.div293Income, DIV293_THRESHOLD)) - padL);
  const div293OverWidth = Math.max(0, dX(result.div293Income) - dX(DIV293_THRESHOLD));
  if (div293BaseWidth > 0) {
    nodes.push(svgEl('rect', { x: padL, y: y2, width: div293BaseWidth, height: h2, rx: 4, fill: '#2f5746' }));
  }
  if (div293OverWidth > 0) {
    nodes.push(svgEl('rect', { x: dX(DIV293_THRESHOLD), y: y2, width: div293OverWidth, height: h2, rx: 4, fill: '#a63429' }));
  }

  const thrX = dX(DIV293_THRESHOLD);
  nodes.push(svgEl('line', { x1: thrX, y1: y2 - 4, x2: thrX, y2: y2 + h2 + 4, stroke: '#252f28', 'stroke-width': 1.8, 'stroke-dasharray': '3 3' }));
  nodes.push(svgEl('text', { x: thrX, y: y2 + h2 + 16, 'text-anchor': 'middle', fill: '#252f28', 'font-size': 10.5, 'font-weight': 700 }, '$250k Div 293'));

  svg.replaceChildren(...nodes);
}

function render() {
  const t = messages[currentLang()];
  const result = evaluateSuperTax(state);
  state = result.config;

  const pill = el('statusPill');
  const statusMap = {
    safe: t.statusSafe,
    div293: t.statusDiv293,
    overcap: t.statusOvercap,
    both: t.statusBoth
  };
  pill.dataset.status = result.status;
  pill.textContent = statusMap[result.status];

  if (result.capRemaining >= 0) {
    el('heroLabel').textContent = t.heroLabel;
    el('capRemainingVal').textContent = formatAud(result.capRemaining);
  } else {
    el('heroLabel').textContent = t.heroOverLabel;
    el('capRemainingVal').textContent = formatAud(result.excessConcessional);
  }

  el('subMetric').textContent = t.subMetric
    .replace('{sg}', formatAud(result.sg))
    .replace('{cap}', formatAud(result.effectiveCap));

  const dTaxNode = el('div293TaxVal');
  dTaxNode.textContent = formatAud(result.div293Tax);
  dTaxNode.className = 'num ' + (result.div293Tax > 0 ? 'danger-text' : 'accent-text');

  el('div293Detail').textContent = result.div293Excess > 0
    ? t.div293Over.replace('{amt}', formatAud(result.div293Excess)).replace('{taxable}', formatAud(result.div293TaxableSuper))
    : t.div293Under.replace('{amt}', formatAud(result.div293ThresholdHeadroom));

  const savedNode = el('taxSavedVal');
  savedNode.textContent = (result.taxSavedVsZero > 0 ? '+' : '') + formatAud(result.taxSavedVsZero);
  savedNode.className = 'num ' + (result.taxSavedVsZero >= 0 ? 'accent-text' : 'danger-text');

  for (const btn of document.querySelectorAll('[data-salary]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.salary) === state.salary));
  }
  el('tsbBtn').setAttribute('aria-pressed', String(state.tsbEligible));
  el('tsbHint').textContent = state.tsbEligible
    ? t.tsbHintOn.replace('{amt}', formatAud(state.carryForward))
    : t.tsbHintOff;

  for (const btn of document.querySelectorAll('[data-mscb]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.mscb === '1') === state.capSgAtMscb));
  }

  const salaryInput = el('salary');
  if (document.activeElement !== salaryInput) salaryInput.value = String(state.salary);
  el('salaryRange').value = String(Math.max(40000, Math.min(400000, state.salary)));

  const extraInput = el('extraContrib');
  if (document.activeElement !== extraInput) extraInput.value = String(state.extraContrib);
  el('extraRange').value = String(Math.min(60000, state.extraContrib));

  const carryInput = el('carryForward');
  if (document.activeElement !== carryInput) carryInput.value = String(state.carryForward);
  carryInput.disabled = !state.tsbEligible;

  el('bdSg').textContent = formatAud(result.sg);
  el('bdDiv293Inc').textContent = formatAud(result.div293Income);
  el('bdSuperTax').textContent = formatAud(result.totalSuperTax);
  el('bdPersonalTax').textContent = formatAud(result.netPersonalTax);

  renderRadar(result);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

for (const btn of document.querySelectorAll('[data-salary]')) {
  btn.onclick = () => updateState({ salary: Number(btn.dataset.salary) });
}

el('salaryDown').onclick = () => updateState({ salary: state.salary - 5000 });
el('salaryUp').onclick = () => updateState({ salary: state.salary + 5000 });
el('salary').oninput = () => {
  const v = Number(el('salary').value);
  if (Number.isFinite(v) && v >= 0) updateState({ salary: v });
};
el('salary').onblur = () => { el('salary').value = String(state.salary); };
el('salaryRange').oninput = () => updateState({ salary: Number(el('salaryRange').value) });

el('extraDown').onclick = () => updateState({ extraContrib: Math.max(0, state.extraContrib - 1000) });
el('extraUp').onclick = () => updateState({ extraContrib: state.extraContrib + 1000 });
el('extraContrib').oninput = () => {
  const v = Number(el('extraContrib').value);
  if (Number.isFinite(v) && v >= 0) updateState({ extraContrib: v });
};
el('extraContrib').onblur = () => { el('extraContrib').value = String(state.extraContrib); };
el('extraRange').oninput = () => updateState({ extraContrib: Number(el('extraRange').value) });

el('fillCapBtn').onclick = () => {
  const res = evaluateSuperTax(state);
  updateState({ extraContrib: res.maxExtraForCap });
};

el('tsbBtn').onclick = () => updateState({ tsbEligible: !state.tsbEligible });
el('carryDown').onclick = () => updateState({ carryForward: Math.max(0, state.carryForward - 2000) });
el('carryUp').onclick = () => updateState({ carryForward: state.carryForward + 2000 });
el('carryForward').oninput = () => {
  const v = Number(el('carryForward').value);
  if (Number.isFinite(v) && v >= 0) updateState({ carryForward: v });
};
el('carryForward').onblur = () => { el('carryForward').value = String(state.carryForward); };

for (const btn of document.querySelectorAll('[data-mscb]')) {
  btn.onclick = () => updateState({ capSgAtMscb: btn.dataset.mscb === '1' });
}

el('share').onclick = async () => {
  const t = messages[currentLang()];
  const shareUrl = location.protocol === 'file:' ? 'https://peterkuo.github.io/au-super-tax/' : location.href.split('#')[0];
  try {
    if (navigator.share) {
      await navigator.share({ title: t.appTitle, url: shareUrl });
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t.shareCopied);
      return;
    }
    showToast(t.shareFailed);
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    showToast(t.shareFailed);
  }
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = evaluateSuperTax(state);
  const text = t.summaryTemplate
    .replace('{salary}', formatAud(res.salary))
    .replace('{sg}', formatAud(res.sg))
    .replace('{extra}', formatAud(res.extraContrib))
    .replace('{cap}', formatAud(res.effectiveCap))
    .replace('{remaining}', formatAud(res.capRemaining))
    .replace('{div293Inc}', formatAud(res.div293Income))
    .replace('{div293Tax}', formatAud(res.div293Tax))
    .replace('{saved}', (res.taxSavedVsZero > 0 ? '+' : '') + formatAud(res.taxSavedVsZero));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
