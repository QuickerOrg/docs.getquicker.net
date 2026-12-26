---
title: 鼠标手势（V2 变化）
description: Quicker 2.x 鼠标手势相对 1.x 的收笔识别、场景继承与阈值换算说明摘要。
sidebar_position: 70
quickerDocKey: v2/what's-new/others/mouse-gestures
comments: true
displayed_sidebar: docsSidebar
---

# 鼠标手势（V2 变化）

:::info[完整功能说明已合并至功能目录]
鼠标手势轨迹绘制、延迟设置与手势管理请查看主文档 **[鼠标手势](/v2/features/triggers/mouse-gestures)**。本页仅保留相对 1.x 的变化与升级核对项。
:::

## 相对 1.x 的主要变化

- **收笔与长轨迹改进**：改善收笔抖动识别及长轨迹绘制流畅度，支持单条手势独立延迟与场景级覆盖/禁用。
- **快捷设置入口**：手势绘制后可移动到屏幕顶部角落快速进入手势管理或设置。

## 从 1.x 升级时需要注意

- 原有手势图形、程序动作、按键子动作与外观设置全部保留；旧匹配阈值按兼容方式换算，升级后手感保持连贯。
- 旧程序覆盖规则进入场景继承链。当前版本的停用和继承规则见[鼠标手势](/v2/features/triggers/mouse-gestures/#按场景覆盖与禁用)。
