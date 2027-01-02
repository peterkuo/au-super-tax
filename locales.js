'use strict';

const messages = {
  en: {
    title: 'AU Super & Div 293 Calculator (FY 2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'AU Super & Div 293 (FY 2026–27)',
    appSub: 'ATO A$32,500 Cap · 15% Contributions Tax · A$250k Div 293 (+15%)',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'ATO FY 2026–27 (1 Jul 2026 – 30 Jun 2027): A$32,500 Concessional Cap · 5-Yr Carry-Forward (TSB < A$500k) · 15% Tax · A$250k Div 293 (+15%)',
    msTotal: 'Total Super Tax',
    msBase: 'Base 15% Tax',
    msDiv293: 'Div 293 (+15%)',
    inputsHeading: 'Income, Super & Carry-Forward (FY 2026–27)',
    resetBtn: 'Reset',
    presetDiv293Partial: 'Div 293 Partial',
    presetFullCap: 'Full $32.5k Cap',
    presetDiv293Full: 'Full Div 293',
    presetCarryFwd: 'Carry-Forward',
    lblIncome: 'Div 293 Income (AUD)',
    hintIncome: 'Taxable income + reportable fringe benefits + net investment losses excluding super (0–10,000,000 AUD, ungrouped).',
    lblSuper: 'Concessional Super (AUD)',
    hintSuper: 'Total before-tax super: employer 12% SG + salary sacrifice + personal deductible (0–1,000,000 AUD, ungrouped).',
    lblTsb: 'Prior 30 Jun TSB Status',
    tsbYes: 'Yes (TSB < $500k)',
    tsbNo: 'No (TSB ≥ $500k)',
    hintTsb: 'Total Super Balance (TSB) must be under A$500,000 on 30 June 2026 to apply 5-year carry-forward unused cap.',
    lblCarry: 'Carry-Forward Cap (AUD)',
    hintCarry: 'Unused concessional cap from prior 5 years (0–200,000 AUD, ungrouped). Applied only when TSB < A$500,000.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'FY 2026–27 Super Tax & Division 293 Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiTotal: 'Total Super Tax (Base + Div 293)',
    kpiBase: 'Base Contributions Tax (15%)',
    kpiDiv293: 'Division 293 Tax (+15%)',
    kpiCapRem: 'Concessional Cap Remaining',
    breakdownHeading: 'Itemized ATO FY 2026–27 Breakdown',
    rowEffCap: 'Effective Concessional Cap',
    rowCarryUsed: 'Usable Carry-Forward Applied',
    rowWithinCap: 'Low-Tax Super Within Cap',
    rowExcessCap: 'Excess Concessional (ECC)',
    rowCapRemaining: 'Remaining Cap Headroom',
    rowBaseTax: 'Base Contributions Tax (15%)',
    rowDiv293Combined: 'Div 293 Combined Income',
    rowDiv293Excess: 'Amount Over A$250,000 Threshold',
    rowDiv293Taxable: 'Div 293 Taxable Super',
    rowDiv293Tax: 'Division 293 Additional Tax (15%)',
    rowTotalTax: 'Total Super Contributions Tax',
    rowNetCredited: 'Net Low-Tax Super Credited',
    rowEffRate: 'Effective Tax Rate on Low-Tax Super',
    stSafe: 'Within FY 2026–27 concessional cap and at or below the A$250,000 Division 293 threshold (15% tax only).',
    stDiv293: 'Within concessional cap, but combined income exceeds A$250,000 — Division 293 (+15%) applies.',
    stOvercap: 'Exceeds effective concessional cap — excess contributions (ECC) are assessed at your marginal rate minus 15% offset.',
    stBoth: 'Both over concessional cap AND over A$250,000 — Division 293 (+15%) applies to low-tax contributions within cap.',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped AUD amounts with up to 2 decimal places.',
    sourcesHeading: 'Legal Basis (FY 2026–27) & Scope Limits',
    caveatText: 'Offline estimate under Australia ATO FY 2026–27 rules (1 Jul 2026 – 30 Jun 2027): A$32,500 concessional cap, 5-year carry-forward (TSB < A$500k), 15% contributions tax, and A$250,000 Division 293 threshold. Excess concessional contributions (ECC) are excluded from Div 293 and assessed separately at your marginal income tax rate with a 15% offset. Excludes non-concessional caps, defined benefit funds, and LISTO. Not formal tax advice.',
    aboutBody: '100% offline Australia ATO FY 2026–27 Superannuation Concessional Cap (A$32,500) & Division 293 (A$250,000 threshold) calculator with 5-year carry-forward support. Exact integer-cent arithmetic and zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '澳洲 Super 與 Div 293 試算 (FY 2026–27)',
    skipToMain: '跳至試算表單',
    appName: '澳洲 Super 與 Div 293 (FY 2026–27)',
    appSub: 'ATO A$32,500 上限 · 15% 提撥稅 · A$250k Div 293 (+15%)',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '澳洲 ATO FY 2026–27（2026-07-01 至 2027-06-30）：A$32,500 稅前上限 · 5 年遞延（TSB < A$500k）· 15% 基本稅 · A$250k Div 293（+15%）',
    msTotal: '退休金總稅額',
    msBase: '15% 基本稅',
    msDiv293: 'Div 293 (+15%)',
    inputsHeading: '所得、稅前退休金與遞延額度 (FY 2026–27)',
    resetBtn: '重設',
    presetDiv293Partial: '部分 Div 293',
    presetFullCap: '滿額 $32.5k',
    presetDiv293Full: '全額 Div 293',
    presetCarryFwd: '含遞延額度',
    lblIncome: 'Div 293 認定年所得（AUD）',
    hintIncome: '不含退休金之應稅所得＋申報附帶福利＋投資淨虧損（0–10,000,000 AUD，勿填逗號）。',
    lblSuper: '稅前退休金提撥（AUD）',
    hintSuper: '雇主 12% SG＋薪資犧牲＋個人可扣抵提撥總額（0–1,000,000 AUD，勿填逗號）。',
    lblTsb: '前年度 6/30 TSB 資格',
    tsbYes: '是（TSB < $500k）',
    tsbNo: '否（TSB ≥ $500k）',
    hintTsb: '2026 年 6 月 30 日退休金總餘額（TSB）須低於 A$500,000，方可啟用前 5 年未使用遞延額度。',
    lblCarry: '前 5 年遞延額度（AUD）',
    hintCarry: '前 5 財年未使用之稅前提撥上限（0–200,000 AUD，勿填逗號），僅在 TSB < A$500k 時生效。',
    saveToggle: '在此瀏覽器保存',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: 'FY 2026–27 退休金稅額與 Division 293 試算',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiTotal: '退休金總稅額（基本＋Div 293）',
    kpiBase: '基本提撥稅（15%）',
    kpiDiv293: 'Division 293 附加稅（+15%）',
    kpiCapRem: '剩餘稅前提撥上限',
    breakdownHeading: 'ATO FY 2026–27 逐項明細',
    rowEffCap: '有效稅前提撥上限',
    rowCarryUsed: '實際套用之遞延額度',
    rowWithinCap: '上限內低稅提撥額',
    rowExcessCap: '超額提撥（ECC）',
    rowCapRemaining: '剩餘可用上限額度',
    rowBaseTax: '基本提撥稅（15%）',
    rowDiv293Combined: 'Div 293 合併所得',
    rowDiv293Excess: '超過 A$250,000 門檻金額',
    rowDiv293Taxable: '應課 Div 293 退休金金額',
    rowDiv293Tax: 'Division 293 額外稅（15%）',
    rowTotalTax: '退休金提撥稅合計',
    rowNetCredited: '稅後淨入帳退休金（上限內）',
    rowEffRate: '上限內有效提撥稅率',
    stSafe: '未超過 FY 2026–27 稅前提撥上限，且未達 A$250,000 Division 293 門檻（僅課徵 15% 基本稅）。',
    stDiv293: '未超過提撥上限，但合併所得超過 A$250,000 — 觸發 Division 293 額外 15% 稅。',
    stOvercap: '已超過有效稅前提撥上限 — 超額提撥（ECC）將併入個人所得按邊際稅率課稅並扣抵 15% 稅額。',
    stBoth: '同時超過提撥上限與 A$250,000 門檻 — Division 293（+15%）僅針對上限內低稅提撥課徵。',
    errInvalidInput: '請檢查標示欄位 — 請輸入正確且不含逗號的 AUD 金額（最多 2 位小數）。',
    sourcesHeading: 'FY 2026–27 法源依據與適用範圍',
    caveatText: '離線試算澳洲稅務局（ATO）FY 2026–27（2026-07-01 至 2027-06-30）規則：A$32,500 稅前提撥上限、5 年未使用額度遞延（TSB < A$500k）、15% 提撥稅與 A$250,000 Division 293 門檻。超額提撥（ECC）不計入 Div 293，改依個人邊際稅率課稅（附 15% 稅額抵減）。不含稅後提撥上限、確定給付制基金與 LISTO，非正式稅務意見。',
    aboutBody: '100% 離線運作之澳洲 ATO FY 2026–27 退休金稅前上限（A$32,500）與 Division 293（A$250,000 門檻）試算工具，支援 5 年未使用額度遞延與精確整數分運算，零網路追蹤。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '目前已是最新版本。',
    updated: '已下載新版 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '單檔離線 HTML 快照（不自動連線更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿受限 — 請於下方手動複製。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '已更新欄位。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已修改已存資料。',
    reloadLatest: '重新載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料 — 請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
