// ==================== 游戏核心逻辑 ====================

let pieces = [];
let steps = 0;
let currentLayout = '横刀立马';
let gameWon = false;
let history = [];       // 撤销栈: [{pieces, steps, timerSec}]
let timerSec = 0;
let timerInterval = null;
let timerStarted = false;

// --- 棋盘工具 ---

function buildGrid() {
  const g = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  pieces.forEach(p => {
    for (let r = p.row; r < p.row + p.h; r++)
      for (let c = p.col; c < p.col + p.w; c++)
        g[r][c] = p.id;
  });
  return g;
}

function isOccupied(grid, row, col, excludeId) {
  if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return true;
  const v = grid[row][col];
  return v !== null && v !== excludeId;
}

function canMove(piece, dr, dc) {
  const grid = buildGrid();
  for (let r = piece.row; r < piece.row + piece.h; r++) {
    for (let c = piece.col; c < piece.col + piece.w; c++) {
      const nr = r + dr, nc = c + dc;
      if (isOccupied(grid, nr, nc, piece.id)) return false;
    }
  }
  return true;
}

// --- 初始化关卡 ---

function initPieces(layoutName) {
  if (layoutName === 'random') {
    let result = null;
    for (let i = 0; i < 50; i++) {
      result = generateRandomPuzzle(10);
      if (result) break;
    }
    if (!result) {
      currentLayout = '横刀立马';
      pieces = PRESET_LAYOUTS['横刀立马'].map(p => ({ ...p, row: p.row, col: p.col }));
    } else {
      pieces = result.pieces;
    }
  } else {
    pieces = PRESET_LAYOUTS[layoutName].map(p => ({ ...p, row: p.row, col: p.col }));
    currentLayout = layoutName;
  }
}

function resetGame(layoutName) {
  stopTimer();
  initPieces(layoutName);
  steps = 0;
  gameWon = false;
  history = [];
  timerSec = 0;
  timerStarted = false;
  document.getElementById('layoutSelector').textContent = currentLayout + ' ▾';
  render();
  saveProgress();
}

// --- 移动逻辑 ---

function movePiece(pieceId, dr, dc) {
  if (gameWon) return false;
  const piece = pieces.find(p => p.id === pieceId);
  if (!piece) return false;
  if (!canMove(piece, dr, dc)) return false;

  history.push({
    pieces: pieces.map(p => ({ ...p, row: p.row, col: p.col })),
    steps: steps,
    timerSec: timerSec,
  });

  piece.row += dr;
  piece.col += dc;
  steps++;
  if (!timerStarted) { startTimer(); timerStarted = true; }

  if (piece.id === 'caocao' && piece.row === GOAL_ROW && piece.col === GOAL_COL) {
    gameWon = true;
    stopTimer();
    onWin();
  }

  render();
  saveProgress();
  return true;
}

function undo() {
  if (history.length === 0 || gameWon) return false;
  const snap = history.pop();
  pieces = snap.pieces;
  steps = snap.steps;
  timerSec = snap.timerSec;
  render();
  saveProgress();
  return true;
}

// --- 计时器 ---

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    timerSec++;
    document.getElementById('timer').textContent = fmtTime(timerSec);
  }, 1000);
}

function stopTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
}

function fmtTime(s) {
  const m = Math.floor(s / 60), sec = s % 60;
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}

// --- 结算与重开 ---

function onWin() {
  updateBest();
  submitScoreToLeaderboard();
  refreshPersonalBest();
  clearProgress();
}

function restart() {
  if (gameWon) {
    resetGame(currentLayout);
    return;
  }
  resetGame(currentLayout);
}

// --- 关卡选择 ---

function showLevelPanel() {
  const panel = document.getElementById('levelPanel');
  const list = document.getElementById('levelList');
  const presetKeys = Object.keys(PRESET_LAYOUTS);

  list.innerHTML = presetKeys.map(name =>
    `<div class="level-item${name === currentLayout ? ' active' : ''}" data-layout="${name}" onclick="selectLayout('${name}')">
      <span class="emoji">📜</span> ${name}
    </div>`
  ).join('');

  const randItem = panel.querySelector('[data-layout="random"]');
  if (randItem) randItem.classList.toggle('active', currentLayout === 'random');

  panel.classList.remove('hidden');
}

function selectLayout(name) {
  document.getElementById('levelPanel').classList.add('hidden');
  if (name === currentLayout && !gameWon && steps === 0) return;
  currentLayout = name;
  resetGame(name);
}

function closeLevelPanel() {
  document.getElementById('levelPanel').classList.add('hidden');
}
