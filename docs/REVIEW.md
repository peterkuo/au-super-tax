# 產品評審報告（多觀點評審團 2.0）— `au-super-tax`

- **評審日期**：2026-12-27（批次 B6-A｜英語系地區特化 AU）
- **綜合評分**：**91 / 100**（🏆 **推薦轉正候選 `candidate90`**｜建議補齊 `R105` 後過 `PERSONA-QA` 摘除 Beta）
- **核心定位**：澳洲（`AU`）ATO FY2025–26 12% SG、$30,000 Concessional Cap、5 年 Carry-forward（TSB < $500k）與 $250,000 Division 293 額外 15% 稅雷達試算。

## 五維評分表

| 維度 | 分數 | 關鍵依據 |
|---|---:|---|
| 價值與痛點 | 94 | 精準破解「本薪不到 $250k 仍踩 Div 293」與 MSCB 上限盲點，並提供一鍵 `Fill cap` 算出實質節稅額 |
| 視覺與品味 | 92 | 無印暖紙＋深綠極簡克制，桌機首屏即可看見 `FY 2025–26 Cap & Div 293 Threshold Radar` 雙軌進度條 |
| 互動與易用 | 90 | `$120k/$190k/$230k/$280k` 快捷與 `Fill cap` 極貼心；手機頂列 `Automatic` 折行（97px）微瑕 |
| 工程與穩定 | 89 | 0 錯誤、0 CDN、離線單檔完整；缺全域 `R105 !important`（live 0 違規） |
| 合規與導流 | 91 | `R110` 全 PASS（`#moreApps` 在「？」底、`#share` 在「？」頂）、免責與 FY25–26 依據明確 |

## 規範底線核查（R105 / R110 / R042 / 地區策略）
- **R105 (`[hidden]`)**：⚠️ 缺全域 `[hidden] { display: none !important; }`（實機 `hidViol=0`）。
- **R110 / R042 雙導流**：✅ PASS（`#moreApps`、`#feedback`、`#share` 皆收於「？」彈窗內）。
- **硬地區策略**：✅ 尊重 `data-region="AU"` 單語英文 UI 與 `KNOWLEDGE.md` 不硬塞基金費／Spouse Offset／MLS 的 80/20 邊界。

## 實機截圖觀察（桌機 1280×800 ＋ 手機 390×844）
- **桌機**：頂列 44px，頁長精實（`shRatio=1.38`），首屏完整呈現 `$0` 剩餘額度、`$14,800 below $250k`、`+$1,536` 淨節稅、輸入區與下方雙軌雷達。
- **手機**：`ovX=false`，`smallBtn=0`，首屏完整呈現核心三項數字與收入快捷鍵；唯頂列 `Automatic` 折行拉高至 97px。

## Top 3 高槓桿建議（優先序）
1. **補上全域 `R105`**：於 `style.css` 加入 `[hidden] { display: none !important; }`。
2. **收斂手機頂列 `#language`**：AU 單語 UI 將 `Automatic` 收進「？」彈窗，讓手機首屏更緊湊。
3. **維持現有 `Fill cap` 亮點**：轉正前跑一次 `PERSONA-QA` 驗證高薪 MSCB 開關互動即可摘除 Beta。
