# au-super-tax 接手紀錄

## 專案定位與地區標記
- **產品名稱**：AU Super & Div 293 Calc（中文：澳洲 Super 與 Div 293 試算）
- **Slug / 預定 Repo**：`au-super-tax` / `peterkuo/au-super-tax`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`AU`**（Australia），公開清單 `webApps` 投遞標記 **`data-region="AU"`**。
- **語系政策**：Beta 期產品內文 UI 支援 `en`（其餘首選語系依規則自動回退 `en`）；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並註明適用澳洲（AU）。
- **目前版本**：**`v001 · Beta`**（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置零 CDN 單檔 `offline.html`。
- `offline.html` 僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）兩筆外部白名單連結，含完整 MIT License；`id="share"` 依 R053 置於「？」說明彈窗頂端，守住主頁極簡。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs au-super-tax --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs au-super-tax
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**已完成本機獨立 Git 初始化與乾淨提交，待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線發布解耦規範，本對話不執行 `gh repo create` 或 `git push`）。
- **預定公開儲存庫**：`https://github.com/peterkuo/au-super-tax`（Public，主分支 `main`）
- **預定 Pages 正式網址**：`https://peterkuo.github.io/au-super-tax/`（`main` `/` 根目錄部署，HTTPS 強制）
- **公開清單投遞規格**：**(A) 類硬地區限定**、`data-region="AU"`、`Beta` 標籤、雙語/18 語目錄名稱見 `tools/directory-names.json`。
- **Local 測試清單**：已透過 `catalog.mjs --add au-super-tax "AU Super & Div 293 Calc"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` FY 2025-26 ATO 12% SG / $30k Cap / Carry-forward TSB < $500k / $250k MSCB / $250k Div 293 邊界測試、`(A)` 類 `en` 語系回退、18 語系 `directory-names.json`、雙導流連結白名單、離線單檔與 SW 一致性、無孤兒控制項）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs au-super-tax --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs au-super-tax`（於 `concurrency-gate` 保護下）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`file://offline.html`、`$230k` 觸發 Div 293 `$1,140`、`Fill cap` 填滿 `$2,400`、`Reset`+`Undo`、`?` 彈窗 `#share` 與 MSCB 切換）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據 ATO FY 2025–26 法規常數：12% Superannuation Guarantee (SG)、$30,000 Concessional Cap、TSB < $500,000（2025-06-30）5 年 carry-forward 資格、$250,000 Division 293 額外 15% 稅門檻、MSCB $62,500/季（$250,000/年，可於「？」切換開關）、Stage 3 澳洲居民所得稅級距與 2% Medicare Levy。

## 已知限制與下一步
- 本試算以單身居民標準 2% Medicare Levy 與單純薪資情境為基準，未含私保附加費（MLS）、配偶提撥抵減或 HECS/HELP 還款調整。
- 待 **GH 發布員** 依序建倉、推送、啟用 GitHub Pages 並投遞 `directory-queue`（標註 `data-region="AU"` 與 `Beta`）。
- 日後轉正（移除 `Beta`）前須補齊 5 角色黑盒假人驗貨（Persona QA）並依 `languages.md` 評估 18 語系擴充。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T19:36:55.956Z
- **GitHub 儲存庫**：https://github.com/peterkuo/au-super-tax（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/au-super-tax/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs au-super-tax --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
