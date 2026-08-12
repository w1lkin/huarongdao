# 华容道

经典三国华容道滑块解谜游戏。

## 玩法

- 4 列 × 5 行棋盘，10 个方块（曹操 2×2、竖将×4、横将×1、兵卒×4）
- 滑动或点击方块移动，将曹操移至底部出口即通关
- 8 个预设经典关卡 + 随机挑战
- 天梯榜按通关步数排名（越少越好）

## 技术

- 纯静态 HTML/CSS/JS，零依赖
- `js/` 目录按功能拆分（levels / game / input / render / storage / main）
- 集成 GamePlatform SDK（登录门控 + 天梯榜）
- 部署于 Cloudflare Pages：`huarongdao-77e.pages.dev`

## 本地运行

```bash
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```
