// ==================== 启动入口 ====================

// 暴露到全局作用域，供 HTML onclick 使用
window.showLevelPanel = showLevelPanel;
window.selectLayout = selectLayout;
window.closeLevelPanel = closeLevelPanel;

function startGame() {
  document.getElementById('loading').style.display = 'none';
  document.getElementById('app').style.display = '';

  if (!loadProgress()) {
    resetGame(currentLayout);
  } else {
    bestEl.textContent = getBest() === 0 ? '—' : String(getBest());
    refreshPersonalBest();
    render();
  }

  document.getElementById('btnUndo').addEventListener('click', () => { if (undo()) render(); });
  document.getElementById('btnRestart').addEventListener('click', restart);

  window.addEventListener('resize', () => {
    if (!gameWon) render();
  });

  // 关卡选择面板遮罩点击关闭
  document.getElementById('levelPanel').addEventListener('click', function (e) {
    if (e.target === this) closeLevelPanel();
  });
}

if (typeof GamePlatform !== 'undefined') {
  GamePlatform.init();
  GamePlatform.mountGate({ gameId: 'huarongdao' }).then(() => {
    startGame();
  }).catch(() => { startGame(); });
} else {
  startGame();
}
