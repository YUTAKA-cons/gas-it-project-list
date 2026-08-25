document.addEventListener('DOMContentLoaded', () => {
    // dashboard.html 以外では実行しない
    if (!document.getElementById('page-dashboard')) return;

    initDashboard();
});

function initDashboard() {
    // dummyProjects は app.js でグローバルに定義されている前提
    if (typeof dummyProjects === 'undefined') {
        console.error('dummyProjects is not defined.');
        return;
    }

    // 1. KPIの計算
    const totalProjects = dummyProjects.length;
    let activeProjects = 0;
    let totalInvestment = 0;
    let totalEffect = 0;

    // グラフ用データ
    const portfolioCounts = {};
    const statusCounts = {};

    dummyProjects.forEach(p => {
        // 進行中（完了・中止以外）をカウント
        if (p.status !== '完了' && p.status !== '中止') {
            activeProjects++;
        }

        // ステータス分布
        statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;

        // ポートフォリオ分布
        portfolioCounts[p.investClass] = (portfolioCounts[p.investClass] || 0) + 1;

        // 投資額集計（ランニングコスト＋CAPEX など、今年度の予算として簡易計算）
        (p.investments || []).forEach(inv => {
            totalInvestment += (inv.capex + inv.initCost + inv.runCost);
        });

        // 定量効果集計
        (p.quantitativeEffects || []).forEach(ef => {
            totalEffect += (ef.planProfit || 0) + (ef.planCost || 0);
        });
    });

    // KPI描画
    document.getElementById('kpi-active-projects').textContent = activeProjects;
    document.getElementById('kpi-total-projects').textContent = `全 ${totalProjects} 案件中`;
    document.getElementById('kpi-total-investment').textContent = formatNum(totalInvestment);
    document.getElementById('kpi-total-effect').textContent = formatNum(totalEffect);


    // 2. グラフの描画 (Chart.js)
    drawPortfolioChart(portfolioCounts);
    drawStatusChart(statusCounts);

    // 3. 注目案件リストの描画 (投資額でソートしてトップ5)
    drawTopProjectsList();
}

function drawPortfolioChart(dataMap) {
    const ctx = document.getElementById('chart-portfolio').getContext('2d');
    const labels = Object.keys(dataMap);
    const data = Object.values(dataMap);

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#2563eb', // Blue
                    '#10b981', // Green
                    '#f59e0b', // Yellow
                    '#8b5cf6', // Purple
                    '#ef4444'  // Red
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                }
            },
            cutout: '70%'
        }
    });
}

function drawStatusChart(dataMap) {
    const ctx = document.getElementById('chart-status').getContext('2d');
    const labels = Object.keys(dataMap);
    const data = Object.values(dataMap);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '案件数',
                data: data,
                backgroundColor: '#3b82f6',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function drawTopProjectsList() {
    const tbody = document.querySelector('#table-top-projects tbody');
    tbody.innerHTML = '';

    // 案件ごとに総投資額と見込み効果を計算して配列にまとめる
    const list = dummyProjects.map(p => {
        let invTotal = 0;
        (p.investments || []).forEach(inv => invTotal += (inv.capex + inv.initCost + inv.runCost));
        
        let effTotal = 0;
        (p.quantitativeEffects || []).forEach(ef => effTotal += (ef.planProfit || 0) + (ef.planCost || 0));

        return {
            id: p.no,
            status: p.status,
            name: p.name,
            category: p.investClass,
            investment: invTotal,
            effect: effTotal
        };
    });

    // 投資額が大きい順にソートし、上位5件を取得
    list.sort((a, b) => b.investment - a.investment);
    const top5 = list.slice(0, 5);

    top5.forEach(item => {
        const tr = document.createElement('tr');
        
        // ステータスバッジのクラス判定
        let badgeClass = 'status-planning';
        if (item.status === '開発中') badgeClass = 'status-dev';
        else if (item.status === '完了') badgeClass = 'status-done';
        
        tr.innerHTML = `
            <td>${item.id}</td>
            <td><span class="status-badge ${badgeClass}">${item.status}</span></td>
            <td class="font-medium">${item.name}</td>
            <td>${item.category}</td>
            <td class="text-right">${formatNum(item.investment)}</td>
            <td class="text-right text-green">${formatNum(item.effect)}</td>
        `;
        tbody.appendChild(tr);
    });
}
