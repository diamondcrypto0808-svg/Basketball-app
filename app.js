// データストレージ
let appData = {
    players: [
        { id: 1, name: '田中 太郎', number: 7, position: 'PG', height: 178, weight: 72, ppg: 15.2, apg: 6.8 },
        { id: 2, name: '佐藤 健', number: 23, position: 'SG', height: 185, weight: 78, ppg: 18.5, apg: 3.2 },
        { id: 3, name: '鈴木 翔太', number: 10, position: 'SF', height: 192, weight: 85, ppg: 14.8, apg: 4.1 },
        { id: 4, name: '高橋 大輔', number: 15, position: 'PF', height: 198, weight: 92, ppg: 12.3, apg: 2.5 },
        { id: 5, name: '伊藤 誠', number: 33, position: 'C', height: 205, weight: 98, ppg: 16.7, apg: 1.8 },
        { id: 6, name: '渡辺 隼人', number: 5, position: 'PG', height: 175, weight: 70, ppg: 8.4, apg: 5.2 },
        { id: 7, name: '山本 拓海', number: 11, position: 'SG', height: 188, weight: 80, ppg: 11.6, apg: 2.9 },
        { id: 8, name: '中村 陸', number: 21, position: 'SF', height: 190, weight: 83, ppg: 9.8, apg: 3.5 },
        { id: 9, name: '小林 颯', number: 8, position: 'PF', height: 195, weight: 88, ppg: 10.2, apg: 2.1 },
        { id: 10, name: '加藤 蓮', number: 44, position: 'C', height: 203, weight: 95, ppg: 13.5, apg: 1.5 },
        { id: 11, name: '吉田 悠斗', number: 3, position: 'PG', height: 180, weight: 74, ppg: 7.2, apg: 4.8 },
        { id: 12, name: '山田 航', number: 25, position: 'SG', height: 183, weight: 76, ppg: 6.9, apg: 2.3 }
    ],
    practices: [
        { id: 1, type: 'team', date: '2026-05-12', time: '18:00', location: '市民体育館', menu: 'シュート練習、ディフェンス戦術、5対5スクリメージ' },
        { id: 2, type: 'share', date: '2026-05-14', time: '19:00', location: '県立体育館', menu: '他チームとの合同練習、実戦形式' },
        { id: 3, type: 'team', date: '2026-05-15', time: '18:00', location: '市民体育館', menu: 'フィジカルトレーニング、オフェンス戦術' }
    ],
    matches: [
        { id: 1, opponent: '横浜ドラゴンズ', date: '2026-05-12', time: '14:00', venue: '県立体育館', type: 'league', status: 'upcoming', ourScore: null, opponentScore: null },
        { id: 2, opponent: '大阪タイガース', date: '2026-04-28', time: '15:00', venue: '市民体育館', type: 'league', status: 'completed', ourScore: 78, opponentScore: 72 },
        { id: 3, opponent: '名古屋ファルコンズ', date: '2026-04-15', time: '13:00', venue: '名古屋アリーナ', type: 'tournament', status: 'completed', ourScore: 65, opponentScore: 70 },
        { id: 4, opponent: '福岡ホークス', date: '2026-05-20', time: '16:00', venue: '福岡体育館', type: 'friendly', status: 'upcoming', ourScore: null, opponentScore: null }
    ],
    meals: [
        { id: 1, playerId: 1, playerName: '田中 太郎', type: 'breakfast', date: '2026-05-09', calories: 650, protein: 35, notes: 'ご飯、納豆、焼き魚、味噌汁' },
        { id: 2, playerId: 2, playerName: '佐藤 健', type: 'lunch', date: '2026-05-09', calories: 850, protein: 45, notes: '鶏胸肉、玄米、サラダ、プロテイン' },
        { id: 3, playerId: 1, playerName: '田中 太郎', type: 'dinner', date: '2026-05-09', calories: 950, protein: 50, notes: 'ステーキ、野菜炒め、ご飯' }
    ],
    schedules: [
        { id: 1, title: '練習', date: '2026-05-12', time: '18:00', location: '市民体育館', type: 'practice' },
        { id: 2, title: '試合 vs 横浜ドラゴンズ', date: '2026-05-12', time: '14:00', location: '県立体育館', type: 'match' },
        { id: 3, title: 'シェア練習', date: '2026-05-14', time: '19:00', location: '県立体育館', type: 'practice' }
    ],
    activities: [
        { id: 1, icon: '🏀', text: '佐藤 健が試合で18得点を記録', time: '2時間前' },
        { id: 2, icon: '📝', text: '新しい練習メニューが追加されました', time: '5時間前' },
        { id: 3, icon: '👥', text: '山田 航が選手リストに追加されました', time: '1日前' },
        { id: 4, icon: '🍱', text: '田中 太郎が食事記録を更新', time: '2日前' }
    ]
};

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    renderHomeScreen();
});

// アプリ初期化
function initializeApp() {
    // 現在の日付を表示
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    dateElement.textContent = today.toLocaleDateString('ja-JP', options);

    // 統計情報を更新
    updateStats();

    // LocalStorageからデータを読み込み
    loadDataFromStorage();
}

// イベントリスナー設定
function setupEventListeners() {
    // ナビゲーション
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const screen = e.currentTarget.dataset.screen;
            switchScreen(screen);
        });
    });

    // タブナビゲーション
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.currentTarget.dataset.tab;
            switchTab(e.currentTarget, tab);
        });
    });

    // モーダル開閉
    document.getElementById('addPracticeBtn')?.addEventListener('click', () => openModal('practiceModal'));
    document.getElementById('addMatchBtn')?.addEventListener('click', () => openModal('matchModal'));
    document.getElementById('addPlayerBtn')?.addEventListener('click', () => openModal('playerModal'));
    document.getElementById('addMealBtn')?.addEventListener('click', () => openModal('mealModal'));

    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.currentTarget.dataset.modal;
            closeModal(modalId);
        });
    });

    // フォーム送信
    document.getElementById('practiceForm')?.addEventListener('submit', handlePracticeSubmit);
    document.getElementById('matchForm')?.addEventListener('submit', handleMatchSubmit);
    document.getElementById('playerForm')?.addEventListener('submit', handlePlayerSubmit);
    document.getElementById('mealForm')?.addEventListener('submit', handleMealSubmit);

    // 検索
    document.getElementById('playerSearch')?.addEventListener('input', handlePlayerSearch);

    // 分析タブ
    document.querySelectorAll('.analytics-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const analyticsType = e.currentTarget.dataset.analytics;
            switchAnalyticsTab(e.currentTarget, analyticsType);
        });
    });
}

// 画面切り替え
function switchScreen(screenName) {
    // すべての画面を非表示
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // すべてのナビボタンを非アクティブ
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 選択された画面を表示
    const targetScreen = document.getElementById(`${screenName}Screen`);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }

    // 選択されたナビボタンをアクティブ
    const activeBtn = document.querySelector(`[data-screen="${screenName}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }

    // 画面ごとのレンダリング
    switch (screenName) {
        case 'home':
            renderHomeScreen();
            break;
        case 'practice':
            renderPracticeScreen();
            break;
        case 'match':
            renderMatchScreen();
            break;
        case 'players':
            renderPlayersScreen();
            break;
        case 'nutrition':
            renderNutritionScreen();
            break;
        case 'analytics':
            renderAnalyticsScreen();
            break;
    }
}

// タブ切り替え
function switchTab(button, tab) {
    button.parentElement.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    button.classList.add('active');

    if (tab === 'team' || tab === 'share') {
        renderPracticeScreen(tab);
    }
}

// 分析タブ切り替え
function switchAnalyticsTab(button, analyticsType) {
    button.parentElement.querySelectorAll('.analytics-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    button.classList.add('active');
    renderAnalyticsScreen(analyticsType);
}

// モーダル開閉
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        
        // 食事モーダルの場合、選手リストを更新
        if (modalId === 'mealModal') {
            updateMealPlayerSelect();
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        // フォームをリセット
        const form = modal.querySelector('form');
        if (form) form.reset();
    }
}

// ホーム画面レンダリング
function renderHomeScreen() {
    renderScheduleList();
    renderActivityList();
}

// スケジュールリストレンダリング
function renderScheduleList() {
    const container = document.getElementById('scheduleList');
    if (!container) return;

    container.innerHTML = appData.schedules.map(schedule => `
        <div class="schedule-item">
            <div class="schedule-header">
                <span class="schedule-title">${schedule.title}</span>
                <span class="schedule-time">${schedule.time}</span>
            </div>
            <div class="schedule-location">
                📍 ${schedule.location}
            </div>
        </div>
    `).join('');
}

// アクティビティリストレンダリング
function renderActivityList() {
    const container = document.getElementById('activityList');
    if (!container) return;

    container.innerHTML = appData.activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">${activity.icon}</div>
            <div class="activity-content">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// 練習画面レンダリング
function renderPracticeScreen(filter = 'team') {
    const container = document.getElementById('practiceList');
    if (!container) return;

    const filteredPractices = appData.practices.filter(p => p.type === filter);

    container.innerHTML = filteredPractices.map(practice => `
        <div class="practice-card">
            <div class="practice-header">
                <span class="practice-type ${practice.type}">${practice.type === 'team' ? 'チーム練習' : 'シェア練習'}</span>
                <span class="practice-date">${formatDate(practice.date)}</span>
            </div>
            <div class="practice-details">
                <div class="practice-info">⏰ ${practice.time}</div>
                <div class="practice-info">📍 ${practice.location}</div>
            </div>
            <div class="practice-menu">
                <strong>メニュー:</strong> ${practice.menu}
            </div>
        </div>
    `).join('');
}

// 試合画面レンダリング
function renderMatchScreen() {
    const container = document.getElementById('matchList');
    if (!container) return;

    container.innerHTML = appData.matches.map(match => {
        const isCompleted = match.status === 'completed';
        const isWin = isCompleted && match.ourScore > match.opponentScore;
        const statusClass = isCompleted ? (isWin ? 'win' : 'loss') : 'upcoming';
        const statusText = isCompleted ? (isWin ? '勝利' : '敗北') : '予定';

        return `
            <div class="match-card">
                <span class="match-status ${statusClass}">${statusText}</span>
                <div class="match-teams">
                    <div class="team">
                        <div class="team-name">我がチーム</div>
                        ${isCompleted ? `<div class="team-score">${match.ourScore}</div>` : ''}
                    </div>
                    <div class="vs">VS</div>
                    <div class="team">
                        <div class="team-name">${match.opponent}</div>
                        ${isCompleted ? `<div class="team-score">${match.opponentScore}</div>` : ''}
                    </div>
                </div>
                <div class="match-info">
                    <div class="match-detail">📅 ${formatDate(match.date)} ${match.time}</div>
                    <div class="match-detail">📍 ${match.venue}</div>
                    <div class="match-detail">🏆 ${getMatchTypeLabel(match.type)}</div>
                </div>
            </div>
        `;
    }).join('');
}

// 選手画面レンダリング
function renderPlayersScreen(searchQuery = '') {
    const container = document.getElementById('playersGrid');
    if (!container) return;

    let filteredPlayers = appData.players;
    if (searchQuery) {
        filteredPlayers = appData.players.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    container.innerHTML = filteredPlayers.map(player => `
        <div class="player-card">
            <div class="player-number">${player.number}</div>
            <div class="player-avatar">🏀</div>
            <div class="player-name">${player.name}</div>
            <div class="player-position">${player.position}</div>
            <div class="player-stats">
                <div class="player-stat">
                    <span class="stat-value-small">${player.ppg}</span>
                    <span class="stat-label-small">PPG</span>
                </div>
                <div class="player-stat">
                    <span class="stat-value-small">${player.apg}</span>
                    <span class="stat-label-small">APG</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 食事管理画面レンダリング
function renderNutritionScreen() {
    const container = document.getElementById('mealList');
    if (!container) return;

    container.innerHTML = appData.meals.map(meal => `
        <div class="meal-card">
            <div class="meal-header">
                <span class="meal-type">${getMealTypeLabel(meal.type)}</span>
                <span class="meal-player-name">${meal.playerName}</span>
            </div>
            <div class="meal-details">
                <span>📅 ${formatDate(meal.date)}</span>
                <span>🔥 ${meal.calories} kcal</span>
                <span>💪 ${meal.protein}g タンパク質</span>
            </div>
            ${meal.notes ? `<div style="margin-top: 8px; font-size: 13px; color: #6c757d;">${meal.notes}</div>` : ''}
        </div>
    `).join('');
}

// データ分析画面レンダリング
function renderAnalyticsScreen(type = 'performance') {
    const detailsContainer = document.getElementById('analyticsDetails');
    if (!detailsContainer) return;

    if (type === 'performance') {
        renderPerformanceChart();
        detailsContainer.innerHTML = `
            <div class="analytics-item">
                <span class="analytics-label">平均得点</span>
                <span class="analytics-value">12.8点</span>
            </div>
            <div class="analytics-item">
                <span class="analytics-label">平均アシスト</span>
                <span class="analytics-value">3.5回</span>
            </div>
            <div class="analytics-item">
                <span class="analytics-label">シュート成功率</span>
                <span class="analytics-value">45.2%</span>
            </div>
        `;
    } else if (type === 'attendance') {
        renderAttendanceChart();
        detailsContainer.innerHTML = `
            <div class="analytics-item">
                <span class="analytics-label">平均出席率</span>
                <span class="analytics-value">92%</span>
            </div>
            <div class="analytics-item">
                <span class="analytics-label">今月の練習回数</span>
                <span class="analytics-value">12回</span>
            </div>
        `;
    } else if (type === 'stats') {
        renderStatsChart();
        detailsContainer.innerHTML = `
            <div class="analytics-item">
                <span class="analytics-label">総試合数</span>
                <span class="analytics-value">24試合</span>
            </div>
            <div class="analytics-item">
                <span class="analytics-label">勝利数</span>
                <span class="analytics-value">18勝</span>
            </div>
            <div class="analytics-item">
                <span class="analytics-label">敗北数</span>
                <span class="analytics-value">6敗</span>
            </div>
        `;
    }
}

// パフォーマンスチャート
let performanceChart = null;

function renderPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (performanceChart) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['4月1週', '4月2週', '4月3週', '4月4週', '5月1週'],
            datasets: [{
                label: '平均得点',
                data: [68, 72, 75, 78, 82],
                borderColor: '#ff6b35',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: {
                            family: "'Noto Sans JP', sans-serif"
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 60
                }
            }
        }
    });
}

// 出席率チャート
function renderAttendanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (performanceChart) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['4月1週', '4月2週', '4月3週', '4月4週', '5月1週'],
            datasets: [{
                label: '出席率 (%)',
                data: [88, 92, 95, 90, 93],
                backgroundColor: '#667eea',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: {
                            family: "'Noto Sans JP', sans-serif"
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 80,
                    max: 100
                }
            }
        }
    });
}

// 統計チャート
function renderStatsChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (performanceChart) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['勝利', '敗北'],
            datasets: [{
                data: [18, 6],
                backgroundColor: ['#4caf50', '#f44336'],
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        font: {
                            family: "'Noto Sans JP', sans-serif"
                        }
                    }
                }
            }
        }
    });
}

// フォーム送信ハンドラー
function handlePracticeSubmit(e) {
    e.preventDefault();
    
    const newPractice = {
        id: Date.now(),
        type: document.getElementById('practiceType').value,
        date: document.getElementById('practiceDate').value,
        time: document.getElementById('practiceTime').value,
        location: document.getElementById('practiceLocation').value,
        menu: document.getElementById('practiceMenu').value
    };

    appData.practices.push(newPractice);
    saveDataToStorage();
    closeModal('practiceModal');
    renderPracticeScreen();
    
    // アクティビティに追加
    addActivity('📝', '新しい練習が追加されました', 'たった今');
}

function handleMatchSubmit(e) {
    e.preventDefault();
    
    const newMatch = {
        id: Date.now(),
        opponent: document.getElementById('opponent').value,
        date: document.getElementById('matchDate').value,
        time: document.getElementById('matchTime').value,
        venue: document.getElementById('matchVenue').value,
        type: document.getElementById('matchType').value,
        status: 'upcoming',
        ourScore: null,
        opponentScore: null
    };

    appData.matches.push(newMatch);
    saveDataToStorage();
    closeModal('matchModal');
    renderMatchScreen();
    
    addActivity('🏀', `新しい試合が追加されました: vs ${newMatch.opponent}`, 'たった今');
}

function handlePlayerSubmit(e) {
    e.preventDefault();
    
    const newPlayer = {
        id: Date.now(),
        name: document.getElementById('playerName').value,
        number: parseInt(document.getElementById('playerNumber').value),
        position: document.getElementById('playerPosition').value,
        height: parseInt(document.getElementById('playerHeight').value),
        weight: parseInt(document.getElementById('playerWeight').value),
        ppg: 0,
        apg: 0
    };

    appData.players.push(newPlayer);
    saveDataToStorage();
    closeModal('playerModal');
    renderPlayersScreen();
    updateStats();
    
    addActivity('👥', `${newPlayer.name}が選手リストに追加されました`, 'たった今');
}

function handleMealSubmit(e) {
    e.preventDefault();
    
    const playerId = parseInt(document.getElementById('mealPlayer').value);
    const player = appData.players.find(p => p.id === playerId);
    
    const newMeal = {
        id: Date.now(),
        playerId: playerId,
        playerName: player.name,
        type: document.getElementById('mealType').value,
        date: document.getElementById('mealDate').value,
        calories: parseInt(document.getElementById('mealCalories').value),
        protein: parseInt(document.getElementById('mealProtein').value),
        notes: document.getElementById('mealNotes').value
    };

    appData.meals.push(newMeal);
    saveDataToStorage();
    closeModal('mealModal');
    renderNutritionScreen();
    
    addActivity('🍱', `${player.name}が食事記録を更新`, 'たった今');
}

// 選手検索
function handlePlayerSearch(e) {
    const query = e.target.value;
    renderPlayersScreen(query);
}

// 食事モーダルの選手セレクト更新
function updateMealPlayerSelect() {
    const select = document.getElementById('mealPlayer');
    if (!select) return;

    select.innerHTML = appData.players.map(player => 
        `<option value="${player.id}">${player.name}</option>`
    ).join('');
}

// アクティビティ追加
function addActivity(icon, text, time) {
    appData.activities.unshift({ id: Date.now(), icon, text, time });
    if (appData.activities.length > 10) {
        appData.activities = appData.activities.slice(0, 10);
    }
    saveDataToStorage();
    renderActivityList();
}

// 統計情報更新
function updateStats() {
    document.getElementById('playerCount').textContent = appData.players.length;
    
    const completedMatches = appData.matches.filter(m => m.status === 'completed');
    const wins = completedMatches.filter(m => m.ourScore > m.opponentScore).length;
    const winRate = completedMatches.length > 0 ? Math.round((wins / completedMatches.length) * 100) : 0;
    document.getElementById('winRate').textContent = `${winRate}%`;
    
    const upcomingMatches = appData.matches.filter(m => m.status === 'upcoming');
    if (upcomingMatches.length > 0) {
        const nextMatch = upcomingMatches[0];
        const matchDate = new Date(nextMatch.date);
        const today = new Date();
        const diffTime = matchDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        document.getElementById('nextMatch').textContent = `${diffDays}日後`;
    } else {
        document.getElementById('nextMatch').textContent = '未定';
    }
}

// ユーティリティ関数
function formatDate(dateString) {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
    const weekday = weekdays[date.getDay()];
    return `${month}月${day}日(${weekday})`;
}

function getMatchTypeLabel(type) {
    const labels = {
        'league': 'リーグ戦',
        'tournament': 'トーナメント',
        'friendly': '練習試合'
    };
    return labels[type] || type;
}

function getMealTypeLabel(type) {
    const labels = {
        'breakfast': '朝食',
        'lunch': '昼食',
        'dinner': '夕食',
        'snack': '間食'
    };
    return labels[type] || type;
}

// データ永続化
function saveDataToStorage() {
    localStorage.setItem('basketballAppData', JSON.stringify(appData));
}

function loadDataFromStorage() {
    const stored = localStorage.getItem('basketballAppData');
    if (stored) {
        appData = JSON.parse(stored);
        updateStats();
    }
}
