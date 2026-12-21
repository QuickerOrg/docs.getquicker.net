---
title: 剪贴板历史
description: 按粘贴目标程序查找和置顶记录，用 Win+V 快速粘贴，连续复制、合并文本、打开收藏夹悬浮窗和复用 Quicker 步骤。
sidebar_position: 1
quickerDocKey: v2/features/clipboard-history
comments: true
---

# 剪贴板历史

启用剪贴板历史后，Quicker 会自动记录复制过的文字、图片和文件路径，方便随时查找和再次粘贴。

你可以按目标程序查看和置顶粘贴过的内容，也可以将多条记录逐项粘贴、合并粘贴或放入悬浮窗。历史中的图片可直接贴图或识别文字，Quicker 动作步骤也能预览和复用。

<div style={{maxWidth: 630, padding: 8, border: "1px solid var(--ifm-color-emphasis-300)", borderRadius: 10, background: "white", margin: "1rem auto"}}>

![剪贴板历史主面板，左侧按程序和类型筛选，右上角可打开设置或切换到独立窗口](./img/history.png)

</div>

## 启用与打开 {/* #enable */}

在[新版主面板](../action-panel/usage.md#启用新面板窗口)左侧点 **… 更多功能 → 可用功能 → 剪贴板历史**，启用后从侧栏打开。右上角的齿轮打开剪贴板设置，箭头可在面板和独立窗口之间切换。

:::caution

默认关闭。启用后，复制内容和粘贴目标程序等信息以**明文**保存在本机当前 Quicker 账号下，不参与云同步。[设置排除规则](./privacy.md#pause)

:::

## 查找与粘贴 {/* #find */}

主列表默认单击选中、双击执行。可按内容、拼音或来源应用搜索，悬停预览长文和图片。右键可[选择粘贴格式](./find.md#format)、[处理图片和文件或将内容传给动作](./tools.md)。

### 用 Win+V 快速粘贴

在 **剪贴板设置 → 常规** 开启后，按 `Win+V` 调出快速粘贴窗口。选择[当前程序](./find.md#program)可查看在该程序中粘贴过的内容，例如在编程工具中常用的提示词。

## 批量粘贴 {/* #queue */}

[连续复制](./batch.md)按复制顺序收集内容，也可以直接多选历史记录。按顺序填表用**连续粘贴队列**，一次填入 Excel 多列用**按列合并**，需要反复点选时用**临时粘贴悬浮窗**。

## 固定与收藏 {/* #favorites */}

单条记录可全局固定或只在指定程序中置顶。[收藏夹](./favorites.md)支持命名、排序、关联程序和独立悬浮，还能生成 Quicker 动作。

## 记录与清理 {/* #privacy */}

工具栏可暂停采集。普通历史默认保留 7 天，固定、程序置顶和收藏夹内容不会自动清理。[查看容量、清空范围与备份](./privacy.md#retention)

## 常见问题

- [刚复制的内容没有出现](./privacy.md#diagnose)
- [查找未复制到剪贴板的截图、识别结果或录屏](../screenshot/media-history.md#capture-panel)
- [回退旧版前的数据兼容说明](/v2/migration/upgrade-and-rollback/#panel-plugins-2366)

## 历史版本相关变化

- [2.3.66](/release-notes/#2366) 新增剪贴板历史面板插件。
