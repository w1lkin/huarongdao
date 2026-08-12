// ==================== 渲染 ====================

const stepsEl = document.getElementById('steps');
const bestEl = document.getElementById('best');

function render() {
  stepsEl.textContent = steps;
  document.getElementById('timer').textContent = fmtTime(timerSec);

  const board = document.getElementById('board');
  const boardRect = board.getBoundingClientRect();
  const cs = getComputedStyle(board);
  const gapX = parseFloat(cs.columnGap) || 4;
  const gapY = parseFloat(cs.rowGap) || 4;
  const padLeft = parseFloat(cs.paddingLeft) || 4;
  const padTop = parseFloat(cs.paddingTop) || 4;
  const padRight = parseFloat(cs.paddingRight) || 4;
  const padBottom = parseFloat(cs.paddingBottom) || 4;
  const gridW = boardRect.width - padLeft - padRight;
  const gridH = boardRect.height - padTop - padBottom;
  const cellW = (gridW - gapX * (COLS - 1)) / COLS;
  const cellH = (gridH - gapY * (ROWS - 1)) / ROWS;

  pieceContainer.innerHTML = '';

  const frag = document.createDocumentFragment();
  pieces.forEach(p => {
    const el = document.createElement('div');
    el.className = 'piece ' + p.type;
    el.dataset.id = p.id;
    el.textContent = p.name;
    el.style.position = 'absolute';
    el.style.left = (padLeft + p.col * (cellW + gapX)) + 'px';
    el.style.top = (padTop + p.row * (cellH + gapY)) + 'px';
    el.style.width = (p.w * cellW + (p.w - 1) * gapX) + 'px';
    el.style.height = (p.h * cellH + (p.h - 1) * gapY) + 'px';
    frag.appendChild(el);
  });
  pieceContainer.appendChild(frag);

  updateUndoButton();

  if (gameWon) {
    showWinOverlay();
  }
}

function updateUndoButton() {
  const btn = document.getElementById('btnUndo');
  btn.style.opacity = (history.length > 0 && !gameWon) ? '1' : '0.4';
}

function showWinOverlay() {
  const existing = document.querySelector('.overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = `
    <div class="overlay-title">🎉 通关！</div>
    <div class="overlay-score">
      步数: <strong>${steps}</strong><br>
      用时: <strong>${fmtTime(timerSec)}</strong>
    </div>
    <button class="overlay-btn" id="overlayRestart">再来一局</button>
  `;
  document.getElementById('boardWrapper').appendChild(overlay);

  overlay.querySelector('#overlayRestart').addEventListener('click', () => {
    overlay.remove();
    resetGame(currentLayout);
  });
}
