---
id: site-decisions
title: "原形饮食站点决策"
category: decision
status: active
tags: [vitepress, content]
created: "2026-12-28T19:48:55"
updated: "2026-12-28T20:28:43"
---

<!-- compiled_truth -->
# 原形饮食站点：关键决策

- 框架 VitePress 1.6，站点根为仓库根；theme 以纸墨绿白与细线为主，克制装饰。
- 结构：theory（判准、三条内核、辅料与用量、边界、为什么恒定）、recipes（菜系页 + 独立菜谱文章）、posts（原形食记博客体）、menus（日常/减脂/增肌/大运动量/每周一份）。
- 菜谱独立成文（来历、判准核验、做法、营养成分），由 data/dishes 数据驱动动态路由 recipes/dishes/[dish]，published 标志控制上线；界面不标数量。
- 基础辅料白名单封闭：水、盐、单一谷物粉、酵母、单一来源好脂肪、单一酸、单一香辛料与香草；盐 <=5g/日；烹调油 25–30g/日；精制糖不摄入；复合酱、精制糖、淀粉、预混粉不通过。
- 深加工每周一份，含精制糖食品不占额度。
- 定位：判准提炼自传统菜系（地中海、日式、中式清蒸白灼、印度整粒香料、北欧盐渍），非新发明；菜系仅调味参数，目标仅调占比与窗口。
- UI：不解释设计理由，只呈现读者需要的信息；按压 scale(0.97)，hover 限精细指针，prefers-reduced-motion 降级，焦点可见。


## Timeline

- time: 2026-12-28T19:48:55
  kind: decision
  summary: "Created this page: 原形饮食站点决策"
  source: created via brain create-page
  affects: [site-decisions]

- time: 2026-12-28T19:48:55
  kind: decision
  summary: "站点结构、技术选型与辅料白名单口径"
  source: brain update-truth
  affects: [site-decisions]

- time: 2026-12-28T20:28:10
  kind: decision
  summary: "独立菜谱文章与发布节奏、盐油糖红线、传统菜系定位、UI 交互规范"
  source: brain update-truth
  affects: [site-decisions]

- time: 2026-12-28T20:28:43
  kind: decision
  summary: "站点结构、用量上限术语、独立菜谱文章与 UI 规范"
  source: brain update-truth
  affects: [site-decisions]
