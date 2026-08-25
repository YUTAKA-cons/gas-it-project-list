/**
 * 各シートのヘッダー（項目名）を初期設定するスクリプト
 */
function initSheetHeaders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 各シート名と対応するヘッダー（1行目の項目名）の定義
  const sheetHeaderMap = {
    '案件一覧': [
      'No', '案件名', '案件概要', 'ステータス', '投資対象商品', '効果発現対象商品', 
      '投資分類', '費用負担コード', 'オーナー', '企画PM_本部', '企画PM_部', 
      '企画PM_課', '企画PM_担当者', '開発PM_本部', '開発PM_部', '開発PM_課', 
      '開発PM_担当者', '新規／改訂', '決裁番号', '企画開始日', '開発決裁予定日', 
      '開発開始日', 'リリース日', '資産償却開始日', '定性効果', '登録者', 
      '登録日時', '更新者', '更新日時', '変更履歴'
    ],
    '月別費用明細': [
      '案件No', '年月', '委託先', '開発形態', '予算', '見込', '実績', '更新者', '更新日時'
    ],
    '投資予算明細': [
      '案件No', '投資予算コード', 'CAPEX', '初期費用', 'ランニングコスト', '投資総額', '更新者', '更新日時'
    ],
    '定量効果': [
      '案件No', '年度', '企画決裁時_利益増', '企画決裁時_コスト削減', '企画決裁時_遺失利益', 
      '実績_利益増', '実績_コスト削減', '実績_遺失利益', '見込_利益増', '見込_コスト削減', 
      '見込_遺失利益', '更新者', '更新日時'
    ],
    'm_組織': [
      '本部', '部', '課', '追加日', '削除日'
    ],
    'm_商品サービス': [
      'サービス', '商品', 'システム', '追加日', '削除日'
    ],
    'm_BP': [
      'ID', '会社名', '追加日', '削除日'
    ],
    'm_投資分類': [
      '投資分類'
    ],
    'm_ステータス': [
      'ステータス'
    ]
  };

  // スクリプトの処理実行
  for (const [sheetName, headers] of Object.entries(sheetHeaderMap)) {
    // シートが存在しない場合は新規作成
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    // 1行目にヘッダーをセット
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setValues([headers]);

    // ヘッダーの装飾（背景色・太字・中央揃え・固定化など）
    headerRange.setBackground('#137333');  // テーマカラー（緑系）
    headerRange.setFontColor('#FFFFFF');    // 文字色：白
    headerRange.setFontWeight('bold');      // 太字
    headerRange.setHorizontalAlignment('center'); // 中央揃え
    
    // 1行目を固定枠に設定
    sheet.setFrozenRows(1);
  }

  SpreadsheetApp.getUi().alert('すべてのシートのヘッダー初期設定が完了しました！');
}