# AU Super & Div 293 Calc (`au-super-tax`)

**Live App**: https://peterkuo.github.io/au-super-tax/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator for Australian taxpayers (`AU` region only) modeling **FY 2025–26 ATO superannuation rules**: **12% Superannuation Guarantee (SG)**, **$30,000 Concessional Cap**, **5-year carry-forward unused cap** (when Total Super Balance < $500,000 on 30 June 2025), and the **$250,000 Division 293 extra 15% tax threshold**.

> **Disclaimer**: For local estimation reference only — not official tax, superannuation, or financial advice. Calculations model FY 2025–26 Australian Taxation Office (ATO) rates, Stage 3 resident income tax brackets, 2% Medicare levy, and optional $250,000 Maximum Super Contribution Base (MSCB) SG cap.

## Features

- **Concessional Cap & Carry-Forward Headroom**: Enter your annual base salary (ex. super), extra concessional contributions (salary sacrifice or personal deductible), and prior 5-year unused carry-forward cap (with `TSB < $500k` eligibility toggle) to see remaining cap or excess contributions immediately.
- **Division 293 Extra 15% Tax Meter**: Computes combined Division 293 income (taxable income + low-tax contributions, excluding excess concessional contributions) against the **$250,000 threshold** and shows the exact extra 15% tax payable.
- **Estimated Net Tax Saved**: Compares total combined tax (personal Stage 3 income tax + 2% Medicare levy + 15% super tax + Div 293 tax) against $0 extra concessional contributions.
- **MSCB Toggle in Help (`?`)**: Switch between ATO's **Maximum Super Contribution Base ($250k/yr, $30,000 SG cap)** and uncapped 12% SG on full salary.
- **100% Local & Offline**: All numbers stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/au-super-tax/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
