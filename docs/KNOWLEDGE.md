# au-super-tax 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `au-super-tax` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓澳洲薪資族與高收入族群在手機上 1 秒看懂 2025–26 年度 **12% SG**、**$30,000 Concessional Cap**、**5 年 carry-forward（TSB < $500k）** 與 **$250,000 Division 293 額外 15% 稅門檻**，避免在未滿 $250k 本薪時意外踩線，或精算加碼 salary sacrifice 的實際節稅幅度。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定 (`AU`)**：僅針對澳洲（AU）ATO 2025–26 財年 Superannuation 與 Division 293 法規設計，公開清單標記 `data-region="AU"`。
- **語系規則（Beta 期）**：產品內文 UI 支援英文（`en`），其餘語系回退 `en`；公開清單 `tools/directory-names.json` 維持全 18 語系並註明澳洲。
- **雙導流與分享分流**：`id="moreApps"`（`https://peterkuo.github.io/webApps/`）僅放「？」彈窗底部；本 App 屬純個人試算工具，依 R053 將 `id="share"` 放「？」彈窗頂端，守住主頁極簡。
- **100% 本機試算＋明確免責**：所有收入與退休金試算只存本機 `localStorage`，零上傳、零外部 CDN，並在主畫面結果區與「？」頁面明示「僅供本機試算參考，非正式法律／稅務／財務意見」。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「12% Superannuation Guarantee (SG), $30k Concessional Cap, carry-forward unused cap, and $250k Division 293 extra 15% tax threshold (FY 2025-26 ATO rules)」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜為何「本薪低於 $250k」仍會被課 Division 293，且 Salary Sacrifice 降不了 Div 293｜ATO 計算 Div 293 門檻時是看「應稅所得（不含可扣抵退休金）＋ 低稅退休金提撥（含 12% SG 與額外 salary sacrifice）」。本薪 $230k 加上 12% SG $27,600 後合計 $257,600，已超出 $250k 門檻 $7,600；且做 salary sacrifice 只是把應稅所得轉為低稅退休金提撥，兩者相加總和不變（唯超過 Concessional Cap 的 Excess 會被拉回應稅所得並從低稅提撥扣除）。
- `2026-12-27`｜MSCB（Maximum Super Contribution Base）影響｜FY 2025–26 每季上限 $62,500（年 $250,000），雇主法定強制 SG 最高為 $30,000；但部分高薪雇主仍依全薪給付 12% SG。因此「？」彈窗提供 `MSCB Cap / Uncapped 12% SG` 切換，預設開啟 ATO 法定上限。
- `2026-12-27`｜離線封存與 `localStorage` 限制｜`tools/history.mjs` 要求離線封存檔僅能呼叫 `localStorage.getItem/setItem/removeItem`（不可含 `localStorage.clear()`），且不可含 `#moreApps` 與 `#feedback` 以外的外部 `href`/`src`；SVG 圖表與按鈕圖示一律採內聯 DOM 繪製。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-27`｜雙軌 SVG 進度雷達（Cap Meter + Div 293 Meter）｜用純內聯 SVG 同時呈現 Concessional Cap 使用率（SG 12% + Extra vs $30k/Carry-forward）與 Div 293 綜合所得 vs $250k 紅線，零外部相依、離線 100% 可用。

### 🚫 故意不做／已否決方案
- 不納入各別退休基金的投資管理費、配偶提撥抵減（Spouse Offset）、政府共提（Co-contribution）與 MLS 私保附加費（屬個人財稅細節，納入會大幅膨脹表單並模糊 12% SG / $30k Cap / Div 293 主軸）。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
