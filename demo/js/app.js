// Dummy Data
const dummyProjects = [
    {
        no: 'PRJ-001',
        name: '次世代CRMシステム導入',
        summary: '営業部門向けの新CRMシステムの導入と既存データ移行',
        status: '開発中',
        investTarget: '社内業務システム',
        effectTarget: '全社',
        investClass: '戦略投資',
        costCode: 'CC-1001',
        owner: '山田 太郎',
        generalPm: '中村 四郎',
        planHq: '経営企画本部',
        planDep: 'IT企画部',
        planSec: 'システム企画課',
        planPerson: '佐藤 次郎',
        devHq: 'システム開発本部',
        devDep: '業務システム部',
        devSec: '開発第一課',
        devPerson: '鈴木 三郎',
        newOrMod: '新規',
        planStart: '2023-04-01',
        devApproval: '2023-06-15',
        devStart: '2023-07-01',
        release: '2024-03-31',
        depreciation: '2024-04-01',
        qualityEffect: '営業活動の効率化、顧客満足度の向上',
        quantitativeEffects: [
            { year: '2023', planProfit: 0, expProfit: 0, actProfit: 0, planCost: 5000000, expCost: 5000000, actCost: 4800000, planLoss: 0, expLoss: 0, actLoss: 0 },
            { year: '2024', planProfit: 10000000, expProfit: 12000000, actProfit: 0, planCost: 10000000, expCost: 10000000, actCost: 0, planLoss: 0, expLoss: 0, actLoss: 0 }
        ],
        investments: [
            { code: 'INV-A01', capex: 15000000, initCost: 5000000, runCost: 2500000 },
            { code: 'INV-A02', capex: 8000000, initCost: 1000000, runCost: 500000 }
        ],
        monthlyCosts: [
            { yyyymm: '2023-07', bpName: '株式会社システムズ', contractType: '請負', budget: 2000000, prospect: 2000000, actual: 2000000 },
            { yyyymm: '2023-08', bpName: '株式会社システムズ', contractType: '請負', budget: 2000000, prospect: 2200000, actual: 2150000 },
            { yyyymm: '2023-08', bpName: 'テックソリューションズ株式会社', contractType: '準委任', budget: 1500000, prospect: 1500000, actual: 1500000 }
        ]
    },
    {
        no: 'PRJ-002',
        name: 'ECサイトリニューアル',
        summary: 'UI/UXの改善およびモバイル対応強化のためのリニューアル',
        status: '企画中',
        investTarget: 'ECサイト',
        effectTarget: '一般顧客',
        investClass: '売上拡大',
        costCode: 'CC-1002',
        owner: '高橋 健太',
        generalPm: '',
        planHq: '営業本部',
        planDep: 'EC事業部',
        planSec: '企画課',
        planPerson: '伊藤 咲子',
        devHq: 'システム開発本部',
        devDep: 'デジタルサービス部',
        devSec: 'Web開発課',
        devPerson: '渡辺 一郎',
        newOrMod: '改訂',
        planStart: '2023-08-01',
        devApproval: '',
        devStart: '',
        release: '',
        depreciation: '',
        qualityEffect: 'コンバージョン率の向上',
        quantitativeEffects: [
            { year: '2024', planProfit: 20000000, expProfit: 20000000, actProfit: 0, planCost: 0, expCost: 0, actCost: 0, planLoss: 0, expLoss: 0, actLoss: 0 }
        ],
        investments: [
            { code: 'INV-B01', capex: 50000000, initCost: 10000000, runCost: 8000000 }
        ],
        monthlyCosts: []
    },
    {
        no: 'PRJ-003',
        name: '社内インフラ刷新',
        summary: 'クラウド移行とネットワークセキュリティの強化',
        status: '完了',
        investTarget: 'ITインフラ',
        effectTarget: '全社',
        investClass: '維持管理',
        costCode: 'CC-1003',
        owner: '小林 誠',
        generalPm: '加藤 俊介',
        planHq: 'システム開発本部',
        planDep: 'インフラ部',
        planSec: '第一課',
        planPerson: '田中 優',
        devHq: 'システム開発本部',
        devDep: 'インフラ部',
        devSec: '第二課',
        devPerson: '吉田 翔',
        newOrMod: '新規',
        planStart: '2022-10-01',
        devApproval: '2022-12-01',
        devStart: '2023-01-01',
        release: '2023-06-30',
        depreciation: '2023-07-01',
        qualityEffect: 'セキュリティインシデントのリスク低減、運用保守工数の削減',
        quantitativeEffects: [
            { year: '2023', planProfit: 0, expProfit: 0, actProfit: 0, planCost: 12000000, expCost: 12000000, actCost: 11000000, planLoss: 0, expLoss: 0, actLoss: 0 }
        ],
        investments: [
            { code: 'INV-C01', capex: 30000000, initCost: 8000000, runCost: 12000000 }
        ],
        monthlyCosts: [
            { yyyymm: '2023-01', bpName: '株式会社システムズ', contractType: '請負', budget: 5000000, prospect: 5000000, actual: 5000000 },
            { yyyymm: '2023-02', bpName: 'テックソリューションズ株式会社', contractType: '準委任', budget: 3000000, prospect: 3000000, actual: 3000000 }
        ]
    },
    {
        no: 'PRJ-004',
        name: 'AIチャットボット導入',
        summary: '顧客サポートの自動化・効率化',
        status: '開発中',
        investTarget: '顧客サポート',
        effectTarget: 'CS部門',
        investClass: '戦略投資',
        costCode: 'CC-1004',
        owner: '木村 洋子',
        generalPm: '',
        planHq: 'CS本部',
        planDep: '企画部',
        planSec: '第一課',
        planPerson: '山本 直樹',
        devHq: 'システム開発本部',
        devDep: 'AI推進部',
        devSec: '開発課',
        devPerson: '斉藤 学',
        newOrMod: '新規',
        planStart: '2023-06-01',
        devApproval: '2023-08-10',
        devStart: '2023-09-01',
        release: '2024-02-28',
        depreciation: '2024-03-01',
        qualityEffect: '問い合わせ対応時間の半減',
        quantitativeEffects: [
            { year: '2024', planProfit: 0, expProfit: 0, actProfit: 0, planCost: 20000000, expCost: 20000000, actCost: 0, planLoss: 0, expLoss: 0, actLoss: 0 }
        ],
        investments: [
            { code: 'INV-D01', capex: 12000000, initCost: 3000000, runCost: 1500000 }
        ],
        monthlyCosts: [
            { yyyymm: '2023-09', bpName: 'テックソリューションズ株式会社', contractType: '派遣', budget: 1000000, prospect: 1000000, actual: 0 }
        ]
    },
    {
        no: 'PRJ-005',
        name: '人事・給与システム統合',
        summary: 'M&Aに伴う子会社の人事システム統合',
        status: '企画中',
        investTarget: 'バックオフィス',
        effectTarget: '人事部',
        investClass: '維持管理',
        costCode: 'CC-1005',
        owner: '井上 肇',
        generalPm: '林 智子',
        planHq: '管理本部',
        planDep: '人事部',
        planSec: 'システム課',
        planPerson: '山口 裕二',
        devHq: 'システム開発本部',
        devDep: '業務システム部',
        devSec: '開発第二課',
        devPerson: '松本 剛',
        newOrMod: '改訂',
        planStart: '2023-09-01',
        devApproval: '',
        devStart: '',
        release: '',
        depreciation: '',
        qualityEffect: '人事情報の単一管理による管理工数削減',
        quantitativeEffects: [],
        investments: [
            { code: 'INV-E01', capex: 25000000, initCost: 6000000, runCost: 4000000 }
        ],
        monthlyCosts: []
    }
];

const dummyBPs = [
    { id: 'BP-001', name: '株式会社システムズ', addDate: '2020-04-01', delDate: '' },
    { id: 'BP-002', name: 'テックソリューションズ株式会社', addDate: '2021-06-15', delDate: '' },
    { id: 'BP-003', name: 'グローバルITパートナーズ', addDate: '2019-10-01', delDate: '2023-12-31' },
];

// Current State
let currentProject = null;
let editingEffects = []; // モーダル内で編集中の定量効果

// Utilities
const formatNum = (num) => {
    if (num === null || num === undefined || num === '') return '';
    return Number(num).toLocaleString('ja-JP');
};
const parseNum = (str) => {
    if (!str) return 0;
    return Number(str.toString().replace(/,/g, '')) || 0;
};

// 契約方式の選択肢作成ヘルパー関数
function getContractOptions(selected) {
    const types = ['内製', '準委任', '派遣', '請負'];
    return types.map(t => `<option value="${t}" ${t === selected ? 'selected' : ''}>${t}</option>`).join('');
}

// DOM Elements
const navItems = document.querySelectorAll('#nav-menu li');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('page-title');
const navDetail = document.getElementById('nav-detail');
const btnNewProject = document.getElementById('btn-new-project');

const dateFields = [
    { id: 'dt-plan-start', tlId: 'tl-plan-start' },
    { id: 'dt-dev-approval', tlId: 'tl-dev-approval' },
    { id: 'dt-dev-start', tlId: 'tl-dev-start' },
    { id: 'dt-release', tlId: 'tl-release' },
    { id: 'dt-depreciation', tlId: 'tl-depreciation' }
];

// Navigation Logic (SPA Routing for Index.html only)
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        const targetId = item.getAttribute('data-target');
        
        // 案件詳細のみSPAライクに表示切り替え（index.html内）
        if (targetId === 'page-detail' || targetId === 'page-list') {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            if (pages.length > 0) {
                pages.forEach(page => page.classList.remove('active'));
                const targetPage = document.getElementById(targetId);
                if (targetPage) targetPage.classList.add('active');
            }
            
            if (pageTitle) pageTitle.textContent = item.querySelector('span').textContent;
            
            if (targetId === 'page-list' && btnNewProject) {
                btnNewProject.style.display = 'inline-flex';
                if (navDetail) navDetail.style.display = 'none';
            } else if (btnNewProject) {
                btnNewProject.style.display = 'none';
            }
        }
        // 他（hrefが設定されているリンク）はそのまま遷移させる
    });
});

// Sidebar Toggle
const btnMenu = document.getElementById('btn-menu');
const sidebar = document.querySelector('.sidebar');
if (btnMenu && sidebar) {
    btnMenu.addEventListener('click', () => {
        sidebar.classList.toggle('show');
    });
}

// Render Project List
function renderProjectList() {
    const tbody = document.querySelector('#table-list tbody');
    tbody.innerHTML = '';
    
    dummyProjects.forEach(prj => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${prj.no}</td>
            <td class="font-medium">${prj.name}</td>
            <td><span class="badge status-${prj.status}">${prj.status}</span></td>
            <td>${prj.owner}</td>
            <td>${prj.generalPm || '-'}</td>
            <td>${prj.planPerson}</td>
            <td>${prj.devPerson}</td>
            <td>${prj.release || '-'}</td>
            <td>
                <button class="btn btn-icon btn-sm" onclick="openDetail('${prj.no}')" title="詳細編集">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Update Timeline UI
function updateTimeline() {
    const today = new Date();

    dateFields.forEach((field, index) => {
        const inputElem = document.getElementById(field.id);
        const inputVal = inputElem.value;
        const tlItem = document.getElementById(field.tlId);
        
        tlItem.classList.remove('active', 'completed');
        
        if (inputVal) {
            const itemDate = new Date(inputVal);
            if (itemDate <= today) {
                tlItem.classList.add('completed');
            } else {
                tlItem.classList.add('active');
            }
        }

        if (index > 0) {
            const prevField = dateFields[index - 1];
            const prevInputVal = document.getElementById(prevField.id).value;
            const line = tlItem.previousElementSibling; 
            
            if (line && line.classList.contains('timeline-line')) {
                if (prevInputVal && inputVal) {
                    line.classList.add('active');
                } else {
                    line.classList.remove('active');
                }
            }
        }
    });
}

// Render Sub Tables & Effect Summary
function renderSubTables(project) {
    if (!project) return;
    
    // 1. Investments
    const tbodyInv = document.querySelector('#table-investments tbody');
    tbodyInv.innerHTML = '';
    let totalCapex = 0, totalInit = 0, totalRun = 0;

    (project.investments || []).forEach((inv, idx) => {
        totalCapex += parseNum(inv.capex);
        totalInit += parseNum(inv.initCost);
        totalRun += parseNum(inv.runCost);

        tbodyInv.innerHTML += `
            <tr>
                <td><input type="text" value="${inv.code}" class="w-full bg-transparent border-0 outline-none inv-input" data-idx="${idx}" data-prop="code"></td>
                <td><input type="text" value="${formatNum(inv.capex)}" class="w-full bg-transparent border-0 outline-none text-right inv-input" data-idx="${idx}" data-prop="capex"></td>
                <td><input type="text" value="${formatNum(inv.initCost)}" class="w-full bg-transparent border-0 outline-none text-right inv-input" data-idx="${idx}" data-prop="initCost"></td>
                <td><input type="text" value="${formatNum(inv.runCost)}" class="w-full bg-transparent border-0 outline-none text-right inv-input" data-idx="${idx}" data-prop="runCost"></td>
                <td class="text-center"><button type="button" class="btn btn-icon btn-sm btn-del-inv" data-idx="${idx}"><i class="fa-solid fa-trash text-muted"></i></button></td>
            </tr>
        `;
    });
    document.getElementById('total-inv-capex').textContent = formatNum(totalCapex);
    document.getElementById('total-inv-init').textContent = formatNum(totalInit);
    document.getElementById('total-inv-run').textContent = formatNum(totalRun);

    // 2. Monthly Costs (Grouped by BP)
    const tbodyMon = document.querySelector('#table-monthly-costs tbody');
    tbodyMon.innerHTML = '';
    
    const groups = {};
    (project.monthlyCosts || []).forEach((mc, idx) => {
        if (!groups[mc.bpName]) groups[mc.bpName] = { budget: 0, prospect: 0, actual: 0, items: [] };
        groups[mc.bpName].items.push({ ...mc, originalIdx: idx });
        groups[mc.bpName].budget += parseNum(mc.budget);
        groups[mc.bpName].prospect += parseNum(mc.prospect);
        groups[mc.bpName].actual += parseNum(mc.actual);
    });

    let grandBudget = 0, grandProspect = 0, grandActual = 0;

    Object.keys(groups).forEach(bpName => {
        const subBudget = groups[bpName].budget;
        const subProspect = groups[bpName].prospect;
        const subActual = groups[bpName].actual;
        const items = groups[bpName].items;

        grandBudget += subBudget;
        grandProspect += subProspect;
        grandActual += subActual;

        tbodyMon.innerHTML += `
            <tr class="group-header">
                <td><i class="fa-solid fa-building mr-2"></i> ${bpName}</td>
                <td></td>
                <td class="text-right">${formatNum(subBudget)}</td>
                <td class="text-right">${formatNum(subProspect)}</td>
                <td class="text-right">${formatNum(subActual)}</td>
                <td class="text-center">
                    <button type="button" class="btn btn-icon btn-sm bg-white btn-add-bp-month" data-bp="${bpName}" title="月追加"><i class="fa-solid fa-plus"></i></button>
                    <button type="button" class="btn btn-icon btn-sm bg-white btn-del-bp-group" data-bp="${bpName}" title="支払先削除"><i class="fa-solid fa-trash text-muted"></i></button>
                </td>
            </tr>
        `;

        items.forEach((mc, i) => {
            const idx = mc.originalIdx;
            tbodyMon.innerHTML += `
                <tr class="group-row">
                    <td><input type="month" value="${mc.yyyymm}" class="w-full bg-transparent border-0 outline-none mon-input" data-idx="${idx}" data-prop="yyyymm"></td>
                    <td>
                        <select class="w-full bg-transparent border-0 outline-none mon-input" data-idx="${idx}" data-prop="contractType">
                            <option value="">-</option>
                            ${getContractOptions(mc.contractType)}
                        </select>
                    </td>
                    <td><input type="text" value="${formatNum(mc.budget)}" class="w-full bg-transparent border-0 outline-none text-right mon-input" data-idx="${idx}" data-prop="budget"></td>
                    <td><input type="text" value="${formatNum(mc.prospect)}" class="w-full bg-transparent border-0 outline-none text-right mon-input" data-idx="${idx}" data-prop="prospect"></td>
                    <td><input type="text" value="${formatNum(mc.actual)}" class="w-full bg-transparent border-0 outline-none text-right mon-input" data-idx="${idx}" data-prop="actual"></td>
                    <td class="text-center w-12"><button type="button" class="btn btn-icon btn-sm border-0 btn-del-mon" data-idx="${idx}"><i class="fa-solid fa-trash text-muted"></i></button></td>
                </tr>
            `;
        });
    });

    document.getElementById('total-monthly-budget').textContent = formatNum(grandBudget);
    document.getElementById('total-monthly-prospect').textContent = formatNum(grandProspect);
    document.getElementById('total-monthly-actual').textContent = formatNum(grandActual);

    // 3. Effect Summary
    renderEffectSummary(project);
    
    // 4. Bind Input Events for Sub Tables
    bindSubTableEvents();
}

function bindSubTableEvents() {
    // 投資明細入力
    document.querySelectorAll('.inv-input').forEach(input => {
        input.addEventListener('change', (e) => {
            if (!currentProject) return;
            const idx = e.target.getAttribute('data-idx');
            const prop = e.target.getAttribute('data-prop');
            let val = e.target.value;
            if (prop !== 'code') {
                val = parseNum(val);
                e.target.value = formatNum(val);
            }
            currentProject.investments[idx][prop] = val;
            renderSubTables(currentProject); // 再計算・再描画
        });
    });
    
    // 投資明細削除
    document.querySelectorAll('.btn-del-inv').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!currentProject) return;
            const idx = e.currentTarget.getAttribute('data-idx');
            currentProject.investments.splice(idx, 1);
            renderSubTables(currentProject);
        });
    });
    
    // 月別費用入力
    document.querySelectorAll('.mon-input').forEach(input => {
        input.addEventListener('change', (e) => {
            if (!currentProject) return;
            const idx = e.target.getAttribute('data-idx');
            const prop = e.target.getAttribute('data-prop');
            let val = e.target.value;
            if (prop === 'budget' || prop === 'prospect' || prop === 'actual') {
                val = parseNum(val);
                e.target.value = formatNum(val);
            }
            currentProject.monthlyCosts[idx][prop] = val;
            renderSubTables(currentProject); // 再計算・再描画
        });
    });
    // 月別費用 月追加 (特定のBP)
    document.querySelectorAll('.btn-add-bp-month').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!currentProject) return;
            const bpName = e.currentTarget.getAttribute('data-bp');
            // 同じBPの一番下の月を取得して翌月にするなど工夫できるが、シンプルに空データ追加
            let nextMonth = '';
            const bpCosts = currentProject.monthlyCosts.filter(m => m.bpName === bpName);
            if (bpCosts.length > 0) {
                const lastYm = bpCosts[bpCosts.length - 1].yyyymm; // e.g. "2023-08"
                if (lastYm) {
                    let date = new Date(lastYm + '-01');
                    date.setMonth(date.getMonth() + 1);
                    nextMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                }
            }
            
            // 直前の契約方式を引き継ぐ
            let lastContract = '';
            if (bpCosts.length > 0) {
                lastContract = bpCosts[bpCosts.length - 1].contractType || '';
            }

            currentProject.monthlyCosts.push({
                yyyymm: nextMonth,
                bpName: bpName,
                contractType: lastContract,
                budget: 0, prospect: 0, actual: 0
            });
            renderSubTables(currentProject);
        });
    });
    
    // 月別費用 行削除
    document.querySelectorAll('.btn-del-mon').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!currentProject) return;
            const idx = e.currentTarget.getAttribute('data-idx');
            currentProject.monthlyCosts.splice(idx, 1);
            renderSubTables(currentProject);
        });
    });
    
    // 月別費用 グループ（支払先）削除
    document.querySelectorAll('.btn-del-bp-group').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!currentProject) return;
            const bpName = e.currentTarget.getAttribute('data-bp');
            if (confirm(`支払先「${bpName}」の月別費用をすべて削除しますか？`)) {
                currentProject.monthlyCosts = currentProject.monthlyCosts.filter(m => m.bpName !== bpName);
                renderSubTables(currentProject);
            }
        });
    });

}

function renderEffectSummary(project) {
    let sum = {
        planProfit: 0, expProfit: 0, actProfit: 0,
        planCost: 0, expCost: 0, actCost: 0,
        planLoss: 0, expLoss: 0, actLoss: 0
    };

    (project.quantitativeEffects || []).forEach(ef => {
        sum.planProfit += parseNum(ef.planProfit);
        sum.expProfit += parseNum(ef.expProfit);
        sum.actProfit += parseNum(ef.actProfit);
        sum.planCost += parseNum(ef.planCost);
        sum.expCost += parseNum(ef.expCost);
        sum.actCost += parseNum(ef.actCost);
        sum.planLoss += parseNum(ef.planLoss);
        sum.expLoss += parseNum(ef.expLoss);
        sum.actLoss += parseNum(ef.actLoss);
    });

    document.getElementById('sum-plan-profit').textContent = formatNum(sum.planProfit);
    document.getElementById('sum-exp-profit').textContent = formatNum(sum.expProfit);
    document.getElementById('sum-act-profit').textContent = formatNum(sum.actProfit);
    document.getElementById('sum-plan-cost').textContent = formatNum(sum.planCost);
    document.getElementById('sum-exp-cost').textContent = formatNum(sum.expCost);
    document.getElementById('sum-act-cost').textContent = formatNum(sum.actCost);
    document.getElementById('sum-plan-loss').textContent = formatNum(sum.planLoss);
    document.getElementById('sum-exp-loss').textContent = formatNum(sum.expLoss);
    document.getElementById('sum-act-loss').textContent = formatNum(sum.actLoss);
}

// Open Detail Page (Empty template if no projectNo is passed)
window.openDetail = function(projectNo = null) {
    if (projectNo) {
        currentProject = dummyProjects.find(p => p.no === projectNo);
    } else {
        // Create an empty template for new project
        currentProject = {
            no: '',
            name: '',
            summary: '',
            status: '企画中',
            investTarget: '',
            effectTarget: '',
            investClass: '',
            costCode: '',
            owner: '',
            generalPm: '',
            planHq: '',
            planDep: '',
            planSec: '',
            planPerson: '',
            devHq: '',
            devDep: '',
            devSec: '',
            devPerson: '',
            newOrMod: '新規',
            planStart: '',
            devApproval: '',
            devStart: '',
            release: '',
            depreciation: '',
            qualityEffect: '',
            quantitativeEffects: [],
            investments: [],
            monthlyCosts: []
        };
    }
    
    if (!currentProject) return;
    
    // Basic Info
    document.getElementById('dt-no').value = currentProject.no;
    document.getElementById('dt-name').value = currentProject.name;
    document.getElementById('dt-status').value = currentProject.status;
    document.getElementById('dt-new-or-mod').value = currentProject.newOrMod;
    document.getElementById('dt-invest-class').value = currentProject.investClass;
    document.getElementById('dt-invest-target').value = currentProject.investTarget;
    document.getElementById('dt-effect-target').value = currentProject.effectTarget;
    document.getElementById('dt-summary').value = currentProject.summary;
    
    // Cost Code (Moved to Right Column)
    document.getElementById('dt-cost-code').value = currentProject.costCode;
    
    // PM Info / Members
    document.getElementById('dt-owner').value = currentProject.owner;
    document.getElementById('dt-general-pm').value = currentProject.generalPm;
    document.getElementById('dt-plan-person').value = currentProject.planPerson;
    document.getElementById('dt-dev-person').value = currentProject.devPerson;
    
    // Schedule (Timeline)
    document.getElementById('dt-plan-start').value = currentProject.planStart;
    document.getElementById('dt-dev-approval').value = currentProject.devApproval;
    document.getElementById('dt-dev-start').value = currentProject.devStart;
    document.getElementById('dt-release').value = currentProject.release;
    document.getElementById('dt-depreciation').value = currentProject.depreciation;
    
    // Quality Effect
    document.getElementById('dt-quality-effect').value = currentProject.qualityEffect;
    
    updateTimeline();
    renderSubTables(currentProject);
    
    pageTitle.textContent = projectNo ? '案件詳細' : '新規案件';
    navDetail.style.display = 'flex';
    navDetail.click();
};

// Modal Logic for Quantitative Effects
const modalEffect = document.getElementById('modal-effect');

function openEffectModal() {
    if (!currentProject) return;
    
    // Deep copy for editing
    editingEffects = JSON.parse(JSON.stringify(currentProject.quantitativeEffects || []));
    renderEffectModalTable();
    modalEffect.classList.add('active');
}

function closeEffectModal() {
    modalEffect.classList.remove('active');
}

function renderEffectModalTable() {
    const tbody = document.querySelector('#table-effects tbody');
    tbody.innerHTML = '';
    
    editingEffects.forEach((ef, index) => {
        // Profit Row
        let trProfit = document.createElement('tr');
        trProfit.innerHTML = `
            <td rowspan="3" style="vertical-align: top; padding-top: 16px;">
                <input type="text" value="${ef.year}" data-idx="${index}" data-prop="year" class="compact-input w-20 text-center effect-input" placeholder="yyyy">
            </td>
            <td>利益増</td>
            <td><input type="text" value="${formatNum(ef.planProfit)}" data-idx="${index}" data-prop="planProfit" class="compact-input text-right effect-input"></td>
            <td><input type="text" value="${formatNum(ef.expProfit)}" data-idx="${index}" data-prop="expProfit" class="compact-input text-right effect-input"></td>
            <td><input type="text" value="${formatNum(ef.actProfit)}" data-idx="${index}" data-prop="actProfit" class="compact-input text-right effect-input"></td>
            <td rowspan="3" style="vertical-align: top; padding-top: 12px; text-align: center;">
                <button class="btn btn-icon btn-sm btn-del-effect" data-idx="${index}"><i class="fa-solid fa-trash text-muted"></i></button>
            </td>
        `;
        // Cost Row
        let trCost = document.createElement('tr');
        trCost.innerHTML = `
            <td>コスト削減</td>
            <td><input type="text" value="${formatNum(ef.planCost)}" data-idx="${index}" data-prop="planCost" class="compact-input text-right effect-input"></td>
            <td><input type="text" value="${formatNum(ef.expCost)}" data-idx="${index}" data-prop="expCost" class="compact-input text-right effect-input"></td>
            <td><input type="text" value="${formatNum(ef.actCost)}" data-idx="${index}" data-prop="actCost" class="compact-input text-right effect-input"></td>
        `;
        // Loss Row
        let trLoss = document.createElement('tr');
        trLoss.innerHTML = `
            <td>遺失利益</td>
            <td><input type="text" value="${formatNum(ef.planLoss)}" data-idx="${index}" data-prop="planLoss" class="compact-input text-right effect-input"></td>
            <td><input type="text" value="${formatNum(ef.expLoss)}" data-idx="${index}" data-prop="expLoss" class="compact-input text-right effect-input"></td>
            <td><input type="text" value="${formatNum(ef.actLoss)}" data-idx="${index}" data-prop="actLoss" class="compact-input text-right effect-input"></td>
        `;
        
        tbody.appendChild(trProfit);
        tbody.appendChild(trCost);
        tbody.appendChild(trLoss);
    });

    // Binding delete buttons
    document.querySelectorAll('.btn-del-effect').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.getAttribute('data-idx');
            editingEffects.splice(idx, 1);
            renderEffectModalTable();
        });
    });

    // Binding inputs to update data model
    document.querySelectorAll('.effect-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const idx = e.target.getAttribute('data-idx');
            const prop = e.target.getAttribute('data-prop');
            let val = e.target.value;
            if (prop !== 'year') {
                val = parseNum(val);
                e.target.value = formatNum(val); // Re-format on blur
            }
            editingEffects[idx][prop] = val;
        });
    });
}

function addEffectYear() {
    let nextYear = new Date().getFullYear().toString();
    if (editingEffects.length > 0) {
        let lastYear = editingEffects[editingEffects.length - 1].year;
        if (!isNaN(lastYear)) {
            nextYear = (parseInt(lastYear) + 1).toString();
        }
    }

    editingEffects.push({
        year: nextYear,
        planProfit: 0, expProfit: 0, actProfit: 0,
        planCost: 0, expCost: 0, actCost: 0,
        planLoss: 0, expLoss: 0, actLoss: 0
    });
    renderEffectModalTable();
}

function saveEffects() {
    if (currentProject) {
        currentProject.quantitativeEffects = JSON.parse(JSON.stringify(editingEffects));
        renderEffectSummary(currentProject);
    }
    closeEffectModal();
}

// Render BP List
function renderBPList() {
    const tbody = document.querySelector('#table-bp tbody');
    tbody.innerHTML = '';
    
    dummyBPs.forEach(bp => {
        const isDeleted = bp.delDate !== '';
        const tr = document.createElement('tr');
        if(isDeleted) {
            tr.style.opacity = '0.5';
        }
        
        tr.innerHTML = `
            <td>${bp.id}</td>
            <td class="font-medium ${isDeleted ? 'line-through' : ''}">${bp.name}</td>
            <td>${bp.addDate}</td>
            <td>${bp.delDate || '-'}</td>
            <td>
                <button class="btn btn-icon btn-sm" title="編集">
                    <i class="fa-solid fa-pen"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function populateBPSelect() {
    const selectNewBp = document.getElementById('select-new-bp');
    if (selectNewBp) {
        selectNewBp.innerHTML = '';
        dummyBPs.forEach(bp => {
            if (bp.delDate === '') {
                const option = document.createElement('option');
                option.value = bp.name;
                option.textContent = bp.name;
                selectNewBp.appendChild(option);
            }
        });
    }
}

// Event Listeners
dateFields.forEach(field => {
    document.getElementById(field.id).addEventListener('change', updateTimeline);
});

if (document.getElementById('btn-detail-cancel')) {
    document.getElementById('btn-detail-cancel').addEventListener('click', () => {
        document.querySelector('[data-target="page-list"]').click();
    });
}

if (document.getElementById('btn-detail-save')) {
    document.getElementById('btn-detail-save').addEventListener('click', () => {
        alert('保存しました。（モックアップのためデータは更新されません）');
        document.querySelector('[data-target="page-list"]').click();
    });
}

if (document.getElementById('btn-new-project')) {
    document.getElementById('btn-new-project').addEventListener('click', () => {
        openDetail(null);
    });
}

// Add Sub-table rows (Global Buttons)
if (document.getElementById('btn-add-monthly')) {
    document.getElementById('btn-add-monthly').addEventListener('click', () => {
        if (!currentProject) return;
        const selectNewBp = document.getElementById('select-new-bp');
        const bpName = selectNewBp.value;
        if (bpName) {
            // 重複チェックは行わず、選択された支払先を新規行として追加
            currentProject.monthlyCosts.push({
                yyyymm: '',
                bpName: bpName,
                contractType: '',
                budget: 0, prospect: 0, actual: 0
            });
            renderSubTables(currentProject);
        } else {
            alert('支払先を選択してください。');
        }
    });
}

if (document.getElementById('btn-add-investment')) {
    document.getElementById('btn-add-investment').addEventListener('click', () => {
        if (!currentProject) return;
        currentProject.investments.push({
            code: '',
            capex: 0, initCost: 0, runCost: 0
        });
        renderSubTables(currentProject);
    });
}

if (document.getElementById('btn-add-bp')) {
    document.getElementById('btn-add-bp').addEventListener('click', () => {
        const bpName = prompt('追加する新しい支払先名を入力してください:');
        if (bpName) {
            const newId = 'BP-' + String(dummyBPs.length + 1).padStart(3, '0');
            const today = new Date().toISOString().split('T')[0];
            dummyBPs.push({ id: newId, name: bpName, addDate: today, delDate: '' });
            renderBPList();
        }
    });
}

// Modal Events
if (document.getElementById('btn-open-effect-modal')) {
    document.getElementById('btn-open-effect-modal').addEventListener('click', openEffectModal);
    document.getElementById('btn-close-effect').addEventListener('click', closeEffectModal);
    document.getElementById('btn-cancel-effect').addEventListener('click', closeEffectModal);
    document.getElementById('btn-add-effect-year').addEventListener('click', addEffectYear);
    document.getElementById('btn-save-effect').addEventListener('click', saveEffects);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // 案件一覧 / 詳細画面の初期化
    if (document.getElementById('table-list')) {
        renderProjectList();
        populateBPSelect();
        // 初期画面としてリストを表示（index.htmlの場合）
        const navList = document.querySelector('[data-target="page-list"]');
        if (navList) navList.click();
    }
    
    // 支払先登録画面の初期化
    if (document.getElementById('table-bp')) {
        renderBPList();
    }
});
