// ==================== 存储 ====================

const PROGRESS_KEY = 'huarongdao_progress';

// --- 游戏进度存取（localStorage，仅用于断点续玩） ---

function saveProgress() {
  if (gameWon || pieces.length === 0) { clearProgress(); return; }
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({
      layout: currentLayout,
      levelKey: activeLevelKey || null,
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
    activeLevelKey = d.levelKey || (currentLayout === 'random' ? null : LAYOUT_LEVEL_KEYS[currentLayout]) || 'level1';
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
    // 分关卡天梯：meta.difficulty 记录关卡 key（levelN）
    const levelKey = currentLevelKey();
    const meta = levelKey ? { difficulty: levelKey } : undefined;
    GamePlatform.submitScore('huarongdao', steps, meta).catch(() => {});
  }
}

async function refreshPersonalBest() {
  let cloud = 0;
  const levelKey = currentLevelKey();
  if (typeof GamePlatform !== 'undefined' && GamePlatform.getMyScores) {
    try {
      const items = await GamePlatform.getMyScores('huarongdao', 200);
      if (items && items.length > 0) {
        for (const it of items) {
          // 只统计当前关卡的记录（meta.difficulty 匹配）
          let meta = it.meta;
          if (typeof meta === 'string') { try { meta = JSON.parse(meta); } catch (e) { meta = null; } }
          if (levelKey && meta && meta.difficulty && meta.difficulty !== levelKey) continue;
          if (it.score < cloud || cloud === 0) cloud = it.score;
        }
      }
    } catch (e) {}
  }
  bestEl.textContent = cloud === 0 ? '—' : String(cloud);
}
