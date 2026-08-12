// ==================== 存储 ====================

const PROGRESS_KEY = 'huarongdao_progress';

// --- 游戏进度存取（localStorage，仅用于断点续玩） ---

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

// --- 天梯榜接入（全部走云端数据库） ---

function submitScoreToLeaderboard() {
  if (typeof GamePlatform !== 'undefined' && GamePlatform.submitScore) {
    GamePlatform.submitScore('huarongdao', steps).catch(() => {});
  }
}

async function refreshPersonalBest() {
  let cloud = 0;
  if (typeof GamePlatform !== 'undefined' && GamePlatform.getMyScores) {
    try {
      const items = await GamePlatform.getMyScores('huarongdao', 200);
      if (items && items.length > 0) {
        for (const it of items) if (it.score < cloud || cloud === 0) cloud = it.score;
      }
    } catch (e) {}
  }
  bestEl.textContent = cloud === 0 ? '—' : String(cloud);
}
