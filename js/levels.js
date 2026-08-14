// ==================== 关卡数据 ====================
// 每个方块: { id, type, name, row, col, w, h }
// type: 'caocao'(2x2) | 'shu'(1x2竖) | 'heng'(2x1横) | 'bing'(1x1)
// 终局状态: 曹操在 (GOAL_ROW, GOAL_COL)

const ROWS = 5, COLS = 4;
const GOAL_ROW = 3, GOAL_COL = 1;

const PRESET_LAYOUTS = {
  '横刀立马': [
    {id:'caocao',type:'caocao',name:'曹操',row:0,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:2,col:1,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:0,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:2,col:0,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:0,col:3,w:1,h:2},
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
    {id:'caocao',type:'caocao',name:'曹操',row:1,col:1,w:2,h:2},
    {id:'guanyu',type:'heng',name:'关羽',row:3,col:1,w:2,h:1},
    {id:'zhangfei',type:'shu',name:'张飞',row:1,col:0,w:1,h:2},
    {id:'zhaoyun',type:'shu',name:'赵云',row:1,col:3,w:1,h:2},
    {id:'machao',type:'shu',name:'马超',row:3,col:0,w:1,h:2},
    {id:'huangzhong',type:'shu',name:'黄忠',row:3,col:3,w:1,h:2},
    {id:'bing1',type:'bing',name:'兵',row:0,col:0,w:1,h:1},
    {id:'bing2',type:'bing',name:'兵',row:0,col:1,w:1,h:1},
    {id:'bing3',type:'bing',name:'兵',row:4,col:1,w:1,h:1},
    {id:'bing4',type:'bing',name:'兵',row:4,col:2,w:1,h:1},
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

// ==================== 关卡编号映射（与天梯 difficulty 一致） ====================
// PRESET_LAYOUTS 的键顺序即关卡顺序：第1关=横刀立马，第2关=近在咫尺，以此类推
const LAYOUT_LEVEL_KEYS = Object.keys(PRESET_LAYOUTS).reduce((map, name, i) => {
  map[name] = 'level' + (i + 1);
  return map;
}, {});

// 根据当前关卡返回天梯 difficulty 标识（随机挑战按实际抽取的关卡归属）
function currentLevelKey() {
  return activeLevelKey || null;
}

// ==================== 随机挑战（从预设关卡中随机选取） ====================

function getRandomPreset() {
  const names = Object.keys(PRESET_LAYOUTS);
  const name = names[Math.floor(Math.random() * names.length)];
  return { name, pieces: PRESET_LAYOUTS[name].map(p => ({ ...p, row: p.row, col: p.col })) };
}
