// ==================== 关卡数据 ====================
// 每个方块: { id, type, name, row, col, w, h }
// type: 'caocao'(2x2) | 'shu'(1x2竖) | 'heng'(2x1横) | 'bing'(1x1)
// 终局状态: 曹操在 (GOAL_ROW, GOAL_COL)

const ROWS = 5, COLS = 4;
const GOAL_ROW = 3, GOAL_COL = 1;

const PRESET_LAYOUTS = {
  '横刀立马': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:0,col:1,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:0,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:2,col:0,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:2,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:3,col:1,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:3,col:2,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:0,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:3,w:1,h:1},
  ],
  '近在咫尺': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:2,w:2,h:2},
    {id:'guanyu',type:'shu',name:'关羽',row:0,col:1,w:1,h:2},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:2,col:0,w:1,h:2},
    {id:'machao',type:'heng',name:'马超',row:0,col:2,w:2,h:1},
    {id:'huangzhong',type:'shu',name:'黄忠',row:3,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:3,col:1,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:3,col:2,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:1,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:2,w:1,h:1},
  ],
  '兵分三路': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:0,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:0,col:0,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:2,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:0,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:2,col:2,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:2,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:3,col:0,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:3,col:1,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:2,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:3,w:1,h:1},
  ],
  '层层设防': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:3,col:1,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:0,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:2,col:0,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:2,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:0,col:1,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:0,col:2,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:0,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:3,w:1,h:1},
  ],
  '指挥若定': [
    {id:'caocao',type:'caocao',name:'曹操',row:0,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:3,col:1,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:2,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:2,col:0,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:0,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:4,col:0,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:4,col:1,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:2,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:3,w:1,h:1},
  ],
  '将拥曹营': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:0,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:0,col:1,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:3,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:2,col:2,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:2,col:3,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:3,col:0,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:0,col:0,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:3,col:1,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:1,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:3,w:1,h:1},
  ],
  '前呼后拥': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:4,col:0,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:2,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:0,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:0,col:0,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:2,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:0,col:1,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:0,col:2,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:3,col:1,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:2,w:1,h:1},
  ],
  '云遮雾障': [
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:4,col:0,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:0,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:2,col:0,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:2,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:0,col:1,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:0,col:2,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:3,col:1,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:3,col:2,w:1,h:1},
  ],
};

// 终局布局（曹操在底部出口，其余方块为曹操清出路径）
const GOAL_PIECES = [
  {id:'caocao',type:'caocao',name:'曹操',row:GOAL_ROW,col:GOAL_COL,w:2,h:2},
  {id:'guanyu',type:'heng',name:'关羽',row:0,col:0,w:2,h:1},
  {id:'zhangfei',type:'shu',name:'张飞',row:0,col:2,w:1,h:2},
  {id:'zhaoyun',type:'shu',name:'赵云',row:0,col:3,w:1,h:2},
  {id:'machao',type:'shu',name:'马超',row:2,col:0,w:1,h:2},
  {id:'huangzhong',type:'shu',name:'黄忠',row:2,col:3,w:1,h:2},
  {id:'bing1',type:'bing',name:'兵',row:1,col:0,w:1,h:1},
  {id:'bing2',type:'bing',name:'兵',row:1,col:1,w:1,h:1},
  {id:'bing3',type:'bing',name:'兵',row:4,col:0,w:1,h:1},
  {id:'bing4',type:'bing',name:'兵',row:4,col:3,w:1,h:1},
];

// ==================== 逆推打乱（随机挑战） ====================

function overlap(a, b) {
  return !(a.row + a.h <= b.row || a.row >= b.row + b.h ||
           a.col + a.w <= b.col || a.col >= b.col + b.w);
}

function inverseCanMove(pieces, idx, dr, dc) {
  const p = pieces[idx];
  const nr = p.row + dr, nc = p.col + dc;
  if (nr < 0 || nr + p.h > ROWS || nc < 0 || nc + p.w > COLS) return false;
  const moved = { ...p, row: nr, col: nc };
  for (let i = 0; i < pieces.length; i++) {
    if (i === idx) continue;
    if (overlap(moved, pieces[i])) return false;
  }
  return true;
}

function assignShuNames(ps) {
  const shuNames = ['张飞', '赵云', '马超', '黄忠'];
  let ni = 0;
  ps.forEach(p => { if (p.type === 'shu') { p.name = shuNames[ni] || '将'; ni++; } });
}

function generateRandomPuzzle(minSteps) {
  let cur = GOAL_PIECES.map(p => ({ ...p, row: p.row, col: p.col }));
  let moves = 0;
  const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];

  while (moves < minSteps) {
    const candidates = [];
    for (let pi = 0; pi < cur.length; pi++) {
      for (const [dr, dc] of dirs) {
        if (inverseCanMove(cur, pi, dr, dc)) {
          candidates.push({ pi, dr, dc });
        }
      }
    }
    if (candidates.length === 0) break;
    const { pi, dr, dc } = candidates[Math.floor(Math.random() * candidates.length)];
    cur[pi].row += dr;
    cur[pi].col += dc;
    moves++;
  }

  if (moves < minSteps) return null;
  const cc = cur.find(p => p.id === 'caocao');
  if (cc.row === GOAL_ROW && cc.col === GOAL_COL) return null;

  assignShuNames(cur);
  return { pieces: cur, steps: moves };
}
