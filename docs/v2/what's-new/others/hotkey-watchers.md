---
title: 热键联动（V2 变化）
description: Quicker 2.x 热键联动相对 1.x 全局白名单的场景化改造与升级注意点摘要。
sidebar_position: 40
quickerDocKey: v2/what's-new/others/hotkey-watchers
comments: true
displayed_sidebar: docsSidebar
---

# 热键联动（V2 变化）

:::info[完整功能说明已合并至功能目录]
热键联动的按键序列配置与场景查找规则请查看主文档 **[热键联动](/v2/features/triggers/hotkey-watchers)**。本页仅保留相对 1.x 的变化与升级注意点。
:::

## 相对 1.x 的主要变化

- **按场景组织序列**：可在程序、网址等场景下配置两段按键序列；当前场景有启用且适用的同序列规则时，该场景优先。
- **窗口切换时连续识别**：输入第一段按键时前台切换不会简单整段丢弃，后续按键按当前可用场景链继续判断。

## 从 1.x 升级时需要注意

- 原有全局规则与进程过滤条件保留，不会自动拆分为程序或网址场景。
- 当前版本的停用和继承规则见[热键联动](/v2/features/triggers/hotkey-watchers/#按场景覆盖与禁用)。
- 在浏览器网址场景使用联动规则时，建议实测标签页切换确认来源符合预期，并避免与动作快捷键或扩展热键冲突。
