'use strict';

// (A)-class Australia-specific app: Beta UI supports English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "AU Super & Div 293",
    "regionBadge": "AU Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & ATO Rules",
    "close": "Close",
    "share": "Share",
    "shareCopied": "Link copied to share.",
    "shareFailed": "Unable to share automatically. Copy the page address from your browser.",
    "heroLabel": "Concessional cap remaining",
    "heroOverLabel": "Excess over concessional cap",
    "subMetric": "12% SG {sg} · Effective cap {cap}",
    "div293RowLabel": "Division 293 extra tax (15%)",
    "div293Under": "{amt} below $250k threshold",
    "div293Over": "{amt} over $250k · on {taxable} super",
    "savedRowLabel": "Est. net tax saved (vs $0 extra)",
    "statusSafe": "Within cap · No Div 293",
    "statusDiv293": "Div 293 applies (+15%)",
    "statusOvercap": "Over concessional cap",
    "statusBoth": "Over cap & Div 293",
    "salaryLabel": "Annual base salary (ex. super, AUD)",
    "extraLabel": "Extra concessional (salary sacrifice / personal)",
    "fillCap": "Fill cap",
    "carryLabel": "Carry-forward unused cap (prior 5 yrs)",
    "tsbEligible": "TSB < $500k (30 Jun 2025)",
    "tsbHintOn": "Carry-forward active: +{amt} added to $30,000 cap",
    "tsbHintOff": "TSB ≥ $500k: carry-forward unused cap cannot be claimed",
    "chartTitle": "FY 2025–26 Cap & Div 293 Threshold Radar",
    "legendSg": "12% SG",
    "legendExtra": "Extra",
    "legendExcess": "Excess / Div 293",
    "meterCap": "Concessional Cap",
    "meterDiv293": "Div 293 Income",
    "bdSg": "Employer SG (12%)",
    "bdDiv293Inc": "Div 293 income",
    "bdSuperTax": "Total super tax",
    "bdPersonalTax": "Income tax + Medicare",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (AU FY 2025–26 ATO rules: 12% SG, $30k cap, $250k Div 293). Not official tax or financial advice.",
    "mscbHeading": "Employer SG Cap (MSCB)",
    "mscbOn": "Cap SG at $250k MSCB ($30,000 max SG)",
    "mscbOff": "Uncapped 12% SG on full salary",
    "mscbNote": "For FY 2025–26, ATO Maximum Super Contribution Base is $62,500/quarter ($250,000/yr), capping mandatory 12% SG at $30,000. Some employers voluntarily pay SG above MSCB. Stage 3 resident tax brackets and 2% Medicare levy are used for net savings.",
    "regionHeading": "Applicable Region & Disclaimer",
    "regionNotice": "Designed strictly for Australian Taxation Office (ATO) FY 2025–26 superannuation rules (Australia / AU): 12% Superannuation Guarantee, $30,000 concessional cap, 5-year carry-forward eligibility when Total Super Balance < $500,000 on 30 June 2025, and $250,000 Division 293 extra 15% tax threshold. Estimates run 100% locally on your device and are not official tax, legal, or financial advice.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "AU Super & Div 293 Calc (FY 2025-26)\nSalary: {salary} · 12% SG: {sg} · Extra: {extra}\nEffective Cap: {cap} · Remaining: {remaining}\nDiv 293 Income: {div293Inc} · Div 293 Tax (15%): {div293Tax}\nEst. net tax saved vs $0 extra: {saved}"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
