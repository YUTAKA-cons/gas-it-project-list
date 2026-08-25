/**
 * Webアプリケーションの起点（GETリクエスト処理）
 * URLパラメータ ?page=xxx で表示するページを切り替え
 */
function doGet(e) {
  // SPA always serves index.html
  const template = HtmlService.createTemplateFromFile('index');
  template.appUrl = ScriptApp.getService().getUrl();
  return template.evaluate()
      .setTitle('システム開発案件管理')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * HTMLファイル内で別のファイルをインクルードするためのヘルパー
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * シートデータをオブジェクト配列に変換するユーティリティ
 */
function getSheetDataAsObjects(sheetName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  
  const headers = data[0];
  const result = [];
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = row[idx];
    });
    result.push(obj);
  }
  
  return result;
}

/**
 * 日付型かどうか判定して安全にフォーマットする
 */
function safeFormatDate(dateVal) {
  if (!dateVal) return '';
  if (dateVal instanceof Date) {
    return Utilities.formatDate(dateVal, "JST", "yyyy-MM-dd");
  }
  return String(dateVal);
}

/**
 * 案件一覧を取得 (軽量版)
 */
function getProjects() {
  const projects = getSheetDataAsObjects('案件一覧');
  
  // 紐付け処理
  const result = projects.map(prj => {
    // スプレッドシート側の項目名からフロントエンド側のプロパティ名にマッピング
    const p = {
      no: prj['No'] || '',
      name: prj['案件名'] || '',
      summary: prj['案件概要'] || '',
      status: prj['ステータス'] || '',
      investTarget: prj['投資対象商品'] || '',
      effectTarget: prj['効果発現対象商品'] || '',
      investClass: prj['投資分類'] || '',
      costCode: prj['費用負担コード'] || '',
      approvalNo: prj['決裁番号'] || '',
      owner: prj['オーナー'] || '',
      generalPm: prj['企画PM_本部'] || '', // デモ版の項目マッピング（仮）
      planHq: prj['企画PM_本部'] || '',
      planDep: prj['企画PM_部'] || '',
      planSec: prj['企画PM_課'] || '',
      planPerson: prj['企画PM_担当者'] || '',
      devHq: prj['開発PM_本部'] || '',
      devDep: prj['開発PM_部'] || '',
      devSec: prj['開発PM_課'] || '',
      devPerson: prj['開発PM_担当者'] || '',
      newOrMod: prj['新規／改訂'] || '',
      planStart: safeFormatDate(prj['企画開始日']),
      devApproval: safeFormatDate(prj['開発決裁予定日']),
      devStart: safeFormatDate(prj['開発開始日']),
      release: safeFormatDate(prj['リリース日']),
      depreciation: safeFormatDate(prj['資産償却開始日']),
      qualityEffect: prj['定性効果'] || '',
      
      monthlyCosts: [],
      investments: [],
      quantitativeEffects: []
    };
    
    return p;
  });
  
  return result;
}

/**
 * 案件データの保存（新規または更新）
 * @param {Object} project フロントエンドから送信された案件データ
 */
function saveProject(project) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ts = Utilities.formatDate(new Date(), "JST", "yyyy-MM-dd HH:mm:ss");
  const user = Session.getActiveUser().getEmail();
  
  // Noが空の場合は新規採番
  let isNew = false;
  if (!project.no) {
    isNew = true;
    const sheet = ss.getSheetByName('案件一覧');
    const data = sheet.getDataRange().getValues();
    let maxNum = 0;
    if (data.length > 1) {
      const noIdx = data[0].indexOf('No');
      if (noIdx >= 0) {
        for (let i = 1; i < data.length; i++) {
          const noStr = data[i][noIdx];
          if (noStr && noStr.startsWith('PRJ-')) {
            const num = parseInt(noStr.replace('PRJ-', ''), 10);
            if (!isNaN(num) && num > maxNum) {
              maxNum = num;
            }
          }
        }
      }
    }
    project.no = 'PRJ-' + String(maxNum + 1).padStart(3, '0');
  }
  
  // 1. 案件一覧の保存
  saveMainProject(ss, project, user, ts, isNew);
  
  // 2. 子テーブル（明細）の再構築（DELETE & INSERT）
  replaceChildData(ss, '月別費用明細', project.no, project.monthlyCosts || [], [
    '年月', '委託先', '開発形態', '予算', '見込', '実績'
  ], (mc) => [mc.yyyymm, mc.bpName, mc.contractType, mc.budget, mc.prospect, mc.actual], user, ts);
  
  replaceChildData(ss, '投資予算明細', project.no, project.investments || [], [
    '投資予算コード', 'CAPEX', '初期費用', 'ランニングコスト'
  ], (inv) => [inv.code, inv.capex, inv.initCost, inv.runCost], user, ts);
  
  replaceChildData(ss, '定量効果', project.no, project.quantitativeEffects || [], [
    '年度', '企画決裁時_利益増', '企画決裁時_コスト削減', '企画決裁時_遺失利益', 
    '見込_利益増', '見込_コスト削減', '見込_遺失利益',
    '実績_利益増', '実績_コスト削減', '実績_遺失利益'
  ], (ef) => [
    ef.year, ef.planProfit, ef.planCost, ef.planLoss,
    ef.expProfit, ef.expCost, ef.expLoss,
    ef.actProfit, ef.actCost, ef.actLoss
  ], user, ts);
  
  return project.no;
}

/**
 * 案件一覧シートへの保存処理
 */
function saveMainProject(ss, p, user, ts, isNew) {
  const sheet = ss.getSheetByName('案件一覧');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  const rowData = [];
  headers.forEach(h => {
    switch (h) {
      case 'No': rowData.push(p.no); break;
      case '案件名': rowData.push(p.name); break;
      case '案件概要': rowData.push(p.summary); break;
      case 'ステータス': rowData.push(p.status); break;
      case '投資対象商品': rowData.push(p.investTarget); break;
      case '効果発現対象商品': rowData.push(p.effectTarget); break;
      case '投資分類': rowData.push(p.investClass); break;
      case '費用負担コード': rowData.push(p.costCode); break;
      case '決裁番号': rowData.push(p.approvalNo); break;
      case 'オーナー': rowData.push(p.owner); break;
      case '企画PM_本部': rowData.push(p.generalPm || p.planHq); break; // 仮マッピング
      case '企画PM_部': rowData.push(p.planDep); break;
      case '企画PM_課': rowData.push(p.planSec); break;
      case '企画PM_担当者': rowData.push(p.planPerson); break;
      case '開発PM_本部': rowData.push(p.devHq); break;
      case '開発PM_部': rowData.push(p.devDep); break;
      case '開発PM_課': rowData.push(p.devSec); break;
      case '開発PM_担当者': rowData.push(p.devPerson); break;
      case '新規／改訂': rowData.push(p.newOrMod); break;
      case '企画開始日': rowData.push(p.planStart); break;
      case '開発決裁予定日': rowData.push(p.devApproval); break;
      case '開発開始日': rowData.push(p.devStart); break;
      case 'リリース日': rowData.push(p.release); break;
      case '資産償却開始日': rowData.push(p.depreciation); break;
      case '定性効果': rowData.push(p.qualityEffect); break;
      case '更新者': rowData.push(user); break;
      case '更新日時': rowData.push(ts); break;
      default: rowData.push(''); // その他は一旦空
    }
  });

  if (isNew) {
    const regIdx = headers.indexOf('登録者');
    const regTsIdx = headers.indexOf('登録日時');
    if (regIdx >= 0) rowData[regIdx] = user;
    if (regTsIdx >= 0) rowData[regTsIdx] = ts;
    sheet.appendRow(rowData);
  } else {
    // 既存行を検索して更新
    const noIdx = headers.indexOf('No');
    for (let i = 1; i < data.length; i++) {
      if (data[i][noIdx] === p.no) {
        // 登録情報を保持
        const regIdx = headers.indexOf('登録者');
        const regTsIdx = headers.indexOf('登録日時');
        if (regIdx >= 0) rowData[regIdx] = data[i][regIdx];
        if (regTsIdx >= 0) rowData[regTsIdx] = data[i][regTsIdx];
        
        sheet.getRange(i + 1, 1, 1, headers.length).setValues([rowData]);
        break;
      }
    }
  }
}

/**
 * 明細データの差し替え（対象案件Noのデータを一旦削除し、再挿入）
 */
function replaceChildData(ss, sheetName, projectNo, items, itemHeaders, mapFunc, user, ts) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return;
  
  const data = sheet.getDataRange().getValues();
  if (data.length > 1) {
    const noIdx = data[0].indexOf('案件No');
    // 後ろから削除していく（行ズレ防止）
    for (let i = data.length - 1; i >= 1; i--) {
      if (data[i][noIdx] === projectNo) {
        sheet.deleteRow(i + 1);
      }
    }
  }
  
  if (!items || items.length === 0) return;
  
  const headers = data[0];
  const newRows = items.map(item => {
    const row = new Array(headers.length).fill('');
    const noIdx = headers.indexOf('案件No');
    const updUserIdx = headers.indexOf('更新者');
    const updTsIdx = headers.indexOf('更新日時');
    
    if (noIdx >= 0) row[noIdx] = projectNo;
    if (updUserIdx >= 0) row[updUserIdx] = user;
    if (updTsIdx >= 0) row[updTsIdx] = ts;
    
    const vals = mapFunc(item);
    itemHeaders.forEach((h, idx) => {
      const hIdx = headers.indexOf(h);
      if (hIdx >= 0) {
        row[hIdx] = vals[idx];
      }
    });
    
    return row;
  });
  
  sheet.getRange(sheet.getLastRow() + 1, 1, newRows.length, headers.length).setValues(newRows);
}

/**
 * 支払先（BP）一覧を取得
 */
function getBPs() {
  const bps = getSheetDataAsObjects('m_BP');
  return bps.map(bp => ({
    id: bp['ID'] || '',
    name: bp['会社名'] || '',
    addDate: safeFormatDate(bp['追加日']),
    delDate: safeFormatDate(bp['削除日'])
  }));
}

/**
 * 支払先（BP）一覧を一括保存
 */
function saveBPs(bpList) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('m_BP');
  if (!sheet) return;
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  if (data.length > 1) {
    sheet.getRange(2, 1, data.length - 1, headers.length).clearContent();
  }
  
  if (!bpList || bpList.length === 0) return;
  
  const newRows = bpList.map(bp => {
    return headers.map(h => {
      switch (h) {
        case 'ID': return bp.id;
        case '会社名': return bp.name;
        case '追加日': return bp.addDate;
        case '削除日': return bp.delDate;
        default: return '';
      }
    });
  });
  
  sheet.getRange(2, 1, newRows.length, headers.length).setValues(newRows);
}

/**
 * マスターデータ（投資分類、商品等）を取得
 */
function getMasterData() {
  const data = {
    investClasses: [],
    products: []
  };
  
  const investData = getSheetDataAsObjects('m_投資分類');
  data.investClasses = investData.map(r => r['投資分類']).filter(v => v);
  
  const productData = getSheetDataAsObjects('m_商品サービス');
  // 削除日が入っていないものに絞り、「商品」列を抽出
  data.products = productData.filter(r => !r['削除日']).map(r => r['商品']).filter(v => v);
  
  return data;
}

/**
 * 案件の詳細情報（サブテーブル）のみを取得
 */
function getProjectDetail(projectNo) {
  if (!projectNo) return null;
  const monthlyCostsAll = getSheetDataAsObjects('月別費用明細');
  const investmentsAll = getSheetDataAsObjects('投資予算明細');
  const quantitativeEffectsAll = getSheetDataAsObjects('定量効果');
  
  return {
    monthlyCosts: monthlyCostsAll.filter(m => m['案件No'] === projectNo).map(m => ({
      yyyymm: safeFormatDate(m['年月']).substring(0, 7) || m['年月'] || '',
      bpName: m['委託先'] || '',
      contractType: m['開発形態'] || '',
      budget: m['予算'] || 0,
      prospect: m['見込'] || 0,
      actual: m['実績'] || 0
    })),
    investments: investmentsAll.filter(inv => inv['案件No'] === projectNo).map(inv => ({
      code: inv['投資予算コード'] || '',
      capex: inv['CAPEX'] || 0,
      initCost: inv['初期費用'] || 0,
      runCost: inv['ランニングコスト'] || 0
    })),
    quantitativeEffects: quantitativeEffectsAll.filter(ef => ef['案件No'] === projectNo).map(ef => ({
      year: ef['年度'] || '',
      planProfit: ef['企画決裁時_利益増'] || 0,
      planCost: ef['企画決裁時_コスト削減'] || 0,
      planLoss: ef['企画決裁時_遺失利益'] || 0,
      expProfit: ef['見込_利益増'] || 0,
      expCost: ef['見込_コスト削減'] || 0,
      expLoss: ef['見込_遺失利益'] || 0,
      actProfit: ef['実績_利益増'] || 0,
      actCost: ef['実績_コスト削減'] || 0,
      actLoss: ef['実績_遺失利益'] || 0
    }))
  };
}

/**
 * ダッシュボード用の集計データを取得
 */
function getDashboardData() {
  const projects = getSheetDataAsObjects('案件一覧');
  const investments = getSheetDataAsObjects('投資予算明細');
  const quantitativeEffects = getSheetDataAsObjects('定量効果');
  
  let activeProjects = 0;
  let totalInvestment = 0;
  let totalEffect = 0;
  const portfolioCounts = {};
  const statusCounts = {};
  const topProjects = [];
  
  projects.forEach(p => {
    const no = p['No'];
    if (!no) return;
    const status = p['ステータス'] || '未定';
    const investClass = p['投資分類'] || '未分類';
    
    if (status !== '完了' && status !== '中止') {
      activeProjects++;
    }
    
    statusCounts[status] = (statusCounts[status] || 0) + 1;
    portfolioCounts[investClass] = (portfolioCounts[investClass] || 0) + 1;
    
    let pInv = 0;
    investments.filter(inv => inv['案件No'] === no).forEach(inv => {
      pInv += (Number(inv['CAPEX']) || 0) + (Number(inv['初期費用']) || 0) + (Number(inv['ランニングコスト']) || 0);
    });
    
    let pEff = 0;
    quantitativeEffects.filter(ef => ef['案件No'] === no).forEach(ef => {
      pEff += (Number(ef['企画決裁時_利益増']) || 0) + (Number(ef['企画決裁時_コスト削減']) || 0);
    });
    
    totalInvestment += pInv;
    totalEffect += pEff;
    
    topProjects.push({
      id: no,
      status: status,
      name: p['案件名'] || '',
      category: investClass,
      investment: pInv,
      effect: pEff
    });
  });
  
  topProjects.sort((a, b) => b.investment - a.investment);
  
  return {
    totalProjects: projects.length,
    activeProjects: activeProjects,
    totalInvestment: totalInvestment,
    totalEffect: totalEffect,
    portfolioCounts: portfolioCounts,
    statusCounts: statusCounts,
    top5: topProjects.slice(0, 5)
  };
}

/**
 * ユーティリティ: 既存のUUIDをPRJ連番に一括変換する
 * ※ GASエディタから手動実行用
 */
function fixUUIDToSequential() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = {
    '案件一覧': 'No',
    '月別費用明細': '案件No',
    '投資予算明細': '案件No',
    '定量効果': '案件No'
  };
  
  // まず案件一覧のUUIDを抽出し、対応するPRJ番号をマッピングする
  const mainSheet = ss.getSheetByName('案件一覧');
  const mainData = mainSheet.getDataRange().getValues();
  const noIdx = mainData[0].indexOf('No');
  
  let maxNum = 0;
  for (let i = 1; i < mainData.length; i++) {
    const noStr = mainData[i][noIdx];
    if (noStr && noStr.startsWith('PRJ-')) {
      const num = parseInt(noStr.replace('PRJ-', ''), 10);
      if (!isNaN(num) && num > maxNum) maxNum = num;
    }
  }
  
  const uuidToPrj = {};
  
  for (let i = 1; i < mainData.length; i++) {
    const noStr = mainData[i][noIdx];
    if (noStr && noStr.length > 20 && noStr.includes('-') && !noStr.startsWith('PRJ-')) {
      maxNum++;
      const newNo = 'PRJ-' + String(maxNum).padStart(3, '0');
      uuidToPrj[noStr] = newNo;
    }
  }
  
  if (Object.keys(uuidToPrj).length === 0) {
    Logger.log("置換対象のUUIDはありませんでした。");
    return;
  }
  
  for (const [sheetName, colName] of Object.entries(sheets)) {
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) continue;
    
    const data = sheet.getDataRange().getValues();
    const colIdx = data[0].indexOf(colName);
    if (colIdx < 0) continue;
    
    const updates = [];
    for (let i = 1; i < data.length; i++) {
      const val = data[i][colIdx];
      if (uuidToPrj[val]) {
        updates.push({row: i + 1, col: colIdx + 1, val: uuidToPrj[val]});
      }
    }
    
    updates.forEach(u => {
      sheet.getRange(u.row, u.col).setValue(u.val);
    });
  }
  
  Logger.log("UUIDからPRJ連番への置換が完了しました。");
}
