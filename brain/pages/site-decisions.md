---
id: site-decisions
title: "原形饮食站点决策"
category: decision
status: active
tags: [vitepress, content]
created: "2026-12-28T19:48:55"
updated: "2026-12-28T20:28:10"
---

<!-- compiled_truth -->
# 补充决策
- 菜谱以独立文章形式发布（来历、判准核验、做法、营养成分），由 data/dishes 数据驱动动态路由 recipes/dishes/[dish]；通过 published 标志控制上线，页面不标数量、不放占位页。
- 首批仅上线 10 道世界主流菜系代表菜（后续在数据里加 published: true 逐步放出）。
- 辅料红线：盐 <=5g/日；烹调油 25–30g/日且选单一好脂肪；精制糖不摄入，含精制糖食品不占每周深加工额度。
- 定位表述：原形判准并非新发明，是传统菜系（地中海、日式、中式清蒸白灼、印度整粒香料、北欧盐渍等）共通做法的提炼。
- UI 规范：不解释设计理由；按压 scale(0.97)、hover 仅限精细指针、prefers-reduced-motion 降级、焦点可见。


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
