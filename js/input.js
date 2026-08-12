// ==================== 交互处理（滑动手势 + 点击） ====================

const pieceContainer = document.getElementById('pieceContainer');
pieceContainer.style.pointerEvents = 'auto';

let pointerDownInfo = null;

function shakePiece(el) {
  if (el.classList.contains('shake')) return;
  el.classList.add('shake');
  el.addEventListener('animationend', function handler() {
    el.classList.remove('shake');
    el.removeEventListener('animationend', handler);
  });
}

function findMovableDir(piece) {
  const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  for (const [dr, dc] of dirs) {
    if (canMove(piece, dr, dc)) return [dr, dc];
  }
  return null;
}

pieceContainer.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.piece');
  if (!el || gameWon) return;
  e.preventDefault();
  pointerDownInfo = {
    pieceId: el.dataset.id,
    el: el,
    startX: e.clientX,
    startY: e.clientY,
    time: Date.now()
  };
});

pieceContainer.addEventListener('pointermove', (e) => {
  if (!pointerDownInfo || gameWon) return;
  e.preventDefault();
});

pieceContainer.addEventListener('pointerup', (e) => {
  if (!pointerDownInfo || gameWon) { pointerDownInfo = null; return; }

  const { pieceId, el, startX, startY, time } = pointerDownInfo;
  pointerDownInfo = null;

  const piece = pieces.find(p => p.id === pieceId);
  if (!piece) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  const dist = Math.sqrt(dx * dx + dy * dy);

  // 滑动超过 8px → 按滑动方向移动
  if (dist > 8) {
    const absDx = Math.abs(dx), absDy = Math.abs(dy);
    let dr = 0, dc = 0;
    if (absDx > absDy) {
      dc = dx > 0 ? 1 : -1;
    } else {
      dr = dy > 0 ? 1 : -1;
    }
    if (!movePiece(pieceId, dr, dc)) {
      shakePiece(el);
    }
    return;
  }

  // 过滤长按
  if (Date.now() - time > 500) return;

  // 短点击 → 自动检测第一个可行方向
  const dir = findMovableDir(piece);
  if (dir) {
    movePiece(pieceId, dir[0], dir[1]);
  } else {
    shakePiece(el);
  }
});

pieceContainer.addEventListener('pointercancel', () => {
  pointerDownInfo = null;
});
