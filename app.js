// ===== Global State =====
let userData = {
    name: '',
    targetScore: 0,
    targetPtn: '',
    targetJurusan: '',
    tryouts: []
};

let scoreChart = null;
let radarChart = null;

// ===== DOM Elements =====
const splashScreen = document.getElementById('splash-screen');
const loginScreen = document.getElementById('login-screen');
const mainApp = document.getElementById('main-app');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved user data
    const saved = localStorage.getItem('utbkTrackerData');
    if (saved) {
        userData = JSON.parse(saved);
    }

    // Show splash screen for 2.5 seconds
    setTimeout(() => {
        splashScreen.classList.add('fade-out');
        setTimeout(() => {
            splashScreen.classList.add('hidden');
            if (userData.name) {
                showMainApp();
            } else {
                loginScreen.classList.remove('hidden');
                populatePtnSelect('target-ptn', 'target-jurusan');
            }
        }, 500);
    }, 2500);

    // Setup event listeners
    setupEventListeners();
});

// ===== Event Listeners =====
function setupEventListeners() {
    // Login form
    document.getElementById('login-form').addEventListener('submit', handleLogin);

    // Navigation (sidebar)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', handleNavigation);
    });

    // Navigation (mobile bottom nav)
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.addEventListener('click', handleMobileNavigation);
    });

    // Menu toggle (mobile)
    document.getElementById('menu-toggle').addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    // Logout
    document.getElementById('logout-btn').addEventListener('click', handleLogout);

    // Prediksi form
    document.getElementById('prediksi-form').addEventListener('submit', handlePrediksiUpdate);

    // Try out form
    document.getElementById('tryout-form').addEventListener('submit', handleTryoutSubmit);

    // PTN select changes
    document.getElementById('target-ptn').addEventListener('change', (e) => {
        populateJurusanSelect(e.target.value, 'target-jurusan');
    });

    document.getElementById('new-target-ptn').addEventListener('change', (e) => {
        populateJurusanSelect(e.target.value, 'new-target-jurusan');
    });
}

// ===== PTN & Jurusan Selects =====
function populatePtnSelect(selectId, jurusanSelectId) {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">Pilih Perguruan Tinggi</option>';
    
    // Sort PTN names alphabetically
    const ptnNames = Object.keys(PTN_DATABASE).sort();
    
    ptnNames.forEach(ptn => {
        const option = document.createElement('option');
        option.value = ptn;
        option.textContent = ptn;
        select.appendChild(option);
    });
}

function populateJurusanSelect(ptnName, selectId) {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="">Pilih Jurusan</option>';
    select.disabled = true;

    if (!ptnName || !PTN_DATABASE[ptnName]) return;

    const jurusanList = Object.keys(PTN_DATABASE[ptnName].jurusan).sort();
    
    jurusanList.forEach(jurusan => {
        const data = PTN_DATABASE[ptnName].jurusan[jurusan];
        const option = document.createElement('option');
        option.value = jurusan;
        option.textContent = `${jurusan} (PG: ${data.pg})`;
        select.appendChild(option);
    });

    select.disabled = false;
}

// ===== Login Handler =====
function handleLogin(e) {
    e.preventDefault();
    
    const name = document.getElementById('user-name').value.trim();
    const targetScore = parseInt(document.getElementById('target-score').value);
    const targetPtn = document.getElementById('target-ptn').value;
    const targetJurusan = document.getElementById('target-jurusan').value;

    if (!name || !targetScore || !targetPtn || !targetJurusan) {
        showToast('Mohon lengkapi semua data!', 'error');
        return;
    }

    userData = {
        name,
        targetScore,
        targetPtn,
        targetJurusan,
        tryouts: generateSampleTryouts()
    };

    saveUserData();
    loginScreen.classList.add('hidden');
    showMainApp();
    showToast('Selamat datang, ' + name + '!', 'success');
}

// ===== Generate Sample Try Outs =====
function generateSampleTryouts() {
    const today = new Date();
    const tryouts = [];
    
    for (let i = 4; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - (i * 7));
        
        const baseScore = 550 + (4 - i) * 15 + Math.floor(Math.random() * 20);
        
        tryouts.push({
            name: `Try Out #${5 - i}`,
            date: date.toISOString().split('T')[0],
            scores: {
                pu: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20),
                ppu: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20),
                pbm: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20),
                pk: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20),
                lbi: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20),
                lbe: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20),
                pm: Math.min(1000, baseScore + Math.floor(Math.random() * 40) - 20)
            }
        });
    }
    
    return tryouts;
}

// ===== Show Main App =====
function showMainApp() {
    mainApp.classList.remove('hidden');
    
    // Update display name
    document.getElementById('display-name').textContent = userData.name.split(' ')[0];
    
    // Setup countdown
    startCountdown();
    
    // Populate prediksi form
    populatePtnSelect('new-target-ptn', 'new-target-jurusan');
    
    // Update all dashboard data
    updateDashboard();
    
    // Initialize charts
    initCharts();
    
    // Update history
    updateHistory();
}

// ===== Countdown Timer =====
function startCountdown() {
    const utbkDate = new Date('2026-05-02T00:00:00');
    
    function updateCountdown() {
        const now = new Date();
        const diff = utbkDate - now;
        
        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 60000);
}

// ===== Update Dashboard =====
function updateDashboard() {
    // Update target info
    document.getElementById('target-jurusan-display').textContent = userData.targetJurusan;
    document.getElementById('target-ptn-display').textContent = userData.targetPtn;
    document.getElementById('target-score-display').textContent = userData.targetScore;
    
    // Calculate current average score
    const latestTryout = userData.tryouts[userData.tryouts.length - 1];
    const currentScore = latestTryout ? calculateAverage(latestTryout.scores) : 0;
    document.getElementById('current-score').textContent = Math.round(currentScore);
    
    // Calculate chance
    const passingGrade = getPassingGrade();
    const chance = calculateChance(currentScore, passingGrade);
    updateChanceRing(chance);
    
    // Update gap analysis
    updateGapAnalysis(currentScore);
    
    // Update subtest scores
    updateSubtestCards();
    
    // Update prediction display
    document.getElementById('passing-grade').textContent = passingGrade;
    document.getElementById('your-score').textContent = Math.round(currentScore);
    document.getElementById('prediction-status').textContent = 
        currentScore >= passingGrade ? '✅ Di Atas PG' : '⚠️ Masih di Bawah PG';
}

// ===== Get Passing Grade =====
function getPassingGrade() {
    const ptn = PTN_DATABASE[userData.targetPtn];
    if (!ptn) return 600;
    
    const jurusan = ptn.jurusan[userData.targetJurusan];
    if (!jurusan) return 600;
    
    return jurusan.pg;
}

// ===== Calculate Average =====
function calculateAverage(scores) {
    const values = Object.values(scores);
    return values.reduce((a, b) => a + b, 0) / values.length;
}

// ===== Calculate Chance =====
function calculateChance(currentScore, passingGrade) {
    if (currentScore >= passingGrade + 50) return 95;
    if (currentScore >= passingGrade + 30) return 85;
    if (currentScore >= passingGrade + 10) return 75;
    if (currentScore >= passingGrade) return 65;
    if (currentScore >= passingGrade - 20) return 50;
    if (currentScore >= passingGrade - 50) return 35;
    if (currentScore >= passingGrade - 80) return 20;
    return 10;
}

// ===== Update Chance Ring =====
function updateChanceRing(chance) {
    const ring = document.getElementById('chance-ring');
    const valueEl = document.getElementById('chance-value');
    
    // Animate the number
    let current = 0;
    const increment = chance / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= chance) {
            current = chance;
            clearInterval(timer);
        }
        valueEl.textContent = Math.round(current);
    }, 20);
    
    // Animate the ring
    const circumference = 314; // 2 * PI * 50
    const offset = circumference - (chance / 100) * circumference;
    
    setTimeout(() => {
        ring.style.strokeDashoffset = offset;
    }, 100);
}

// ===== Update Gap Analysis =====
function updateGapAnalysis(currentScore) {
    const targetScore = userData.targetScore;
    const gap = targetScore - currentScore;
    const progress = Math.min(100, (currentScore / targetScore) * 100);
    
    document.getElementById('gap-progress-fill').style.width = progress + '%';
    
    const messageEl = document.getElementById('gap-message');
    if (gap <= 0) {
        messageEl.innerHTML = `<strong>🎉 Keren!</strong> Kamu sudah melampaui target!`;
    } else {
        messageEl.innerHTML = `Kamu perlu menambah <strong>${Math.round(gap)} poin</strong> lagi!`;
    }
}

// ===== Update Subtest Cards =====
function updateSubtestCards() {
    const grid = document.getElementById('subtest-grid');
    const latestTryout = userData.tryouts[userData.tryouts.length - 1];
    const prevTryout = userData.tryouts[userData.tryouts.length - 2];
    
    if (!latestTryout) {
        grid.innerHTML = '<p>Belum ada data try out</p>';
        return;
    }
    
    let html = '';
    
    Object.keys(SUBTEST_NAMES).forEach(key => {
        const score = latestTryout.scores[key];
        const prevScore = prevTryout ? prevTryout.scores[key] : score;
        const diff = score - prevScore;
        const trendClass = diff >= 0 ? 'up' : 'down';
        const trendIcon = diff >= 0 
            ? '<svg viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12L12 5L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none"><path d="M12 5V19M19 12L12 19L5 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        
        html += `
            <div class="subtest-card">
                <div class="subtest-name">${SUBTEST_NAMES[key]}</div>
                <div class="subtest-score">${score}</div>
                <div class="subtest-trend ${trendClass}">
                    ${trendIcon}
                    <span>${diff >= 0 ? '+' : ''}${diff}</span>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
}

// ===== Initialize Charts =====
function initCharts() {
    initScoreChart();
    initRadarChart();
}

// ===== Score Trend Chart =====
function initScoreChart() {
    const ctx = document.getElementById('scoreChart').getContext('2d');
    
    const labels = userData.tryouts.map(t => t.name);
    const data = userData.tryouts.map(t => Math.round(calculateAverage(t.scores)));
    
    if (scoreChart) {
        scoreChart.destroy();
    }
    
    scoreChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Rata-rata Skor',
                data: data,
                borderColor: '#5C5C5C',
                backgroundColor: 'rgba(92, 92, 92, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#5C5C5C',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }, {
                label: 'Target',
                data: labels.map(() => userData.targetScore),
                borderColor: '#4CAF50',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            family: "'Plus Jakarta Sans', sans-serif"
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(92, 92, 92, 0.9)',
                    titleFont: {
                        family: "'Plus Jakarta Sans', sans-serif",
                        size: 14
                    },
                    bodyFont: {
                        family: "'Plus Jakarta Sans', sans-serif",
                        size: 13
                    },
                    padding: 12,
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    min: 400,
                    max: 800,
                    grid: {
                        color: 'rgba(92, 92, 92, 0.1)'
                    },
                    ticks: {
                        font: {
                            family: "'Plus Jakarta Sans', sans-serif"
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            family: "'Plus Jakarta Sans', sans-serif"
                        }
                    }
                }
            }
        }
    });
}

// ===== Radar Chart =====
function initRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    const latestTryout = userData.tryouts[userData.tryouts.length - 1];
    
    if (!latestTryout) return;
    
    const labels = Object.keys(SUBTEST_SHORT).map(k => SUBTEST_SHORT[k]);
    const data = Object.keys(SUBTEST_SHORT).map(k => latestTryout.scores[k]);
    
    if (radarChart) {
        radarChart.destroy();
    }
    
    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Skor Terbaru',
                data: data,
                borderColor: '#5C5C5C',
                backgroundColor: 'rgba(92, 92, 92, 0.2)',
                borderWidth: 2,
                pointBackgroundColor: '#5C5C5C',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                r: {
                    min: 400,
                    max: 800,
                    ticks: {
                        stepSize: 100,
                        font: {
                            family: "'Plus Jakarta Sans', sans-serif",
                            size: 10
                        }
                    },
                    pointLabels: {
                        font: {
                            family: "'Plus Jakarta Sans', sans-serif",
                            size: 12,
                            weight: '600'
                        }
                    },
                    grid: {
                        color: 'rgba(92, 92, 92, 0.1)'
                    }
                }
            }
        }
    });
}

// ===== Update History =====
function updateHistory() {
    const historyList = document.getElementById('history-list');
    
    if (userData.tryouts.length === 0) {
        historyList.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--color-secondary);">Belum ada riwayat try out</p>';
        return;
    }
    
    let html = '';
    
    // Reverse to show newest first
    [...userData.tryouts].reverse().forEach(tryout => {
        const avg = Math.round(calculateAverage(tryout.scores));
        const date = new Date(tryout.date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
        
        html += `
            <div class="history-item">
                <div class="history-info">
                    <h4>${tryout.name}</h4>
                    <p>${date}</p>
                </div>
                <div class="history-score">${avg}</div>
            </div>
        `;
    });
    
    historyList.innerHTML = html;
}

// ===== Navigation =====
function handleNavigation(e) {
    e.preventDefault();
    
    // Update active nav item (sidebar)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    e.currentTarget.classList.add('active');
    
    // Also update mobile nav
    const page = e.currentTarget.dataset.page;
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });
    
    // Show corresponding page
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    document.getElementById(`page-${page}`).classList.add('active');
    
    // Close sidebar on mobile
    closeSidebar();
}

// ===== Mobile Navigation =====
function handleMobileNavigation(e) {
    e.preventDefault();
    
    // Update active mobile nav item
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    e.currentTarget.classList.add('active');
    
    // Also update sidebar nav
    const page = e.currentTarget.dataset.page;
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });
    
    // Show corresponding page
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    document.getElementById(`page-${page}`).classList.add('active');
}

// ===== Sidebar Toggle =====
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
}

function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

// ===== Logout =====
function handleLogout() {
    if (confirm('Yakin ingin keluar?')) {
        localStorage.removeItem('utbkTrackerData');
        userData = {
            name: '',
            targetScore: 0,
            targetPtn: '',
            targetJurusan: '',
            tryouts: []
        };
        mainApp.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        document.getElementById('login-form').reset();
        populatePtnSelect('target-ptn', 'target-jurusan');
    }
}

// ===== Prediksi Update =====
function handlePrediksiUpdate(e) {
    e.preventDefault();
    
    const newScore = document.getElementById('new-target-score').value;
    const newPtn = document.getElementById('new-target-ptn').value;
    const newJurusan = document.getElementById('new-target-jurusan').value;
    
    if (newScore) userData.targetScore = parseInt(newScore);
    if (newPtn) userData.targetPtn = newPtn;
    if (newJurusan) userData.targetJurusan = newJurusan;
    
    saveUserData();
    updateDashboard();
    initCharts();
    
    showToast('Target berhasil diupdate!', 'success');
}

// ===== Try Out Submit =====
function handleTryoutSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('tryout-name').value.trim();
    const date = document.getElementById('tryout-date').value;
    
    const scores = {
        pu: parseInt(document.getElementById('score-pu').value),
        ppu: parseInt(document.getElementById('score-ppu').value),
        pbm: parseInt(document.getElementById('score-pbm').value),
        pk: parseInt(document.getElementById('score-pk').value),
        lbi: parseInt(document.getElementById('score-lbi').value),
        lbe: parseInt(document.getElementById('score-lbe').value),
        pm: parseInt(document.getElementById('score-pm').value)
    };
    
    // Validate scores
    for (const key in scores) {
        if (isNaN(scores[key]) || scores[key] < 0 || scores[key] > 1000) {
            showToast('Nilai harus antara 0-1000!', 'error');
            return;
        }
    }
    
    userData.tryouts.push({
        name,
        date,
        scores
    });
    
    // Keep only last 10 tryouts
    if (userData.tryouts.length > 10) {
        userData.tryouts = userData.tryouts.slice(-10);
    }
    
    saveUserData();
    updateDashboard();
    initCharts();
    updateHistory();
    
    // Reset form
    document.getElementById('tryout-form').reset();
    
    showToast('Try out berhasil disimpan!', 'success');
    
    // Navigate to dashboard
    document.querySelector('[data-page="dashboard"]').click();
}

// ===== Save User Data =====
function saveUserData() {
    localStorage.setItem('utbkTrackerData', JSON.stringify(userData));
}

// ===== Toast Notification =====
function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
