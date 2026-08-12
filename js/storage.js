// ==================== 本地存储 + 天梯榜 ====================

const BEST_KEY = 'huarongdao_best';
const PROGRESS_KEY = 'huarongdao_progress';
const DATA_VERSION = 1; // 递增此版本号以清除旧脏数据

// --- 本地最佳记录 ---

function getBest() {
  try {
    const v = parseInt(localStorage.getItem(BEST_KEY));
    const ver = parseInt(localStorage.getItem('huarongdao_ver'));
    // 版本不匹配说明是旧脏数据，清除
    if (ver !== DATA_VERSION) {
      clearAllLocalData();
      return 0;
    }
    return v || 0;
  } catch (e) { return 0; }
}

function clearAllLocalData() {
  try {
    localStorage.removeItem(BEST_KEY);
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.setItem('huarongdao_ver', String(DATA_VERSION));
  } catch (e) {}
}

function updateBest() {
  const cur = getBest();
  if (cur === 0 || steps < cur) {
    try { localStorage.setItem(BEST_KEY, String(steps)); } catch (e) {}
    bestEl.textContent = String(steps);
  }
}

// --- 进度存取 ---

function saveProgress() {
  if (gameWon || pieces.length === 0) { clearProgress(); return; }
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({
      layout: currentLayout,
      pieces: pieces.map(p => ({ ...p })),
      steps, history: history.map(h => ({
        pieces: h.pieces.map(p => ({ ...p })),
        steps: h.steps, timerSec: h.timerSec
      })),
      timerSec, timerStarted
    }));
  } catch (e) {}
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || !d.pieces || !Array.isArray(d.pieces)) return false;
    currentLayout = d.layout || '横刀立马';
    pieces = d.pieces; steps = d.steps || 0; timerSec = d.timerSec || 0;
    timerStarted = d.timerStarted || false;
    history = d.history || [];
    if (timerStarted && !gameWon) startTimer();
    document.getElementById('layoutSelector').textContent = layoutDisplayName(currentLayout) + ' ▾';
    return true;
  } catch (e) { return false; }
}

function clearProgress() {
  try { localStorage.removeItem(PROGRESS_KEY); } catch (e) {}
}

// --- 天梯榜接入 ---

function submitScoreToLeaderboard() {
  if (typeof GamePlatform !== 'undefined' && GamePlatform.submitScore) {
    GamePlatform.submitScore('huarongdao', steps).catch(() => {});
  }
}

async function refreshPersonalBest() {
  let local = getBest();
  let cloud = 0;
  if (typeof GamePlatform !== 'undefined' && GamePlatform.getMyScores) {
    try {
      const items = await GamePlatform.getMyScores('huarongdao', 200);
      if (items && items.length > 0) {
        for (const it of items) if (it.score < cloud || cloud === 0) cloud = it.score;
      }
    } catch (e) {}
  }
  const best = local === 0 ? cloud : cloud === 0 ? local : Math.min(local, cloud);
  bestEl.textContent = best === 0 ? '—' : String(best);
}
