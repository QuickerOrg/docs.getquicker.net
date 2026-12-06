---
title: "激活进程主窗口"
description: "找到指定进程的主窗口并使其显示在前台。"
slug: "/v2/xaction/modules/activateprocessmainwindow"
sidebar_label: "激活进程主窗口"
sidebar_position: 120
quickerDocKey: "xaction/module/sys:activateProcessMainWindow"
comments: true
moduleKey: "sys:activateProcessMainWindow"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-29 16:36:01"
legacyDocId: 2131596
legacyContentUpdatedAt: "2022-06-14T05:58:37.000Z"
---

# 激活进程主窗口

找到指定进程的主窗口并提到前台。进程还没启动时，可按 **程序路径** 自动打开。只要窗口句柄、不要按进程找，用 [窗口操作](/v2/xaction/modules/windowoperations)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:activateProcessMainWindow" />

## 概述

如果符合条件的窗口已经在前台，步骤会直接成功。否则，填写了 **热键** 时会先尝试用该热键唤出窗口。热键未能唤出时，Quicker 会在指定进程中查找候选，优先考虑可见窗口，再考虑符合条件的隐藏窗口。填写的 **窗口类名** 和 **窗口标题** 会在查找和验证窗口时用于筛选。

<ModuleParamPreview moduleKey="sys:activateProcessMainWindow" />

## 参数说明

**进程名称/pid**：要激活的进程。进程名通常是 exe 去掉 `.exe`，如记事本是 `notepad`。可按住输入框右侧的窗口工具拖到目标窗口：

![](./img/activateprocessmainwindow-002-d898ebff74.gif)

**热键**：选填。使用目标软件自己注册的全局唤出快捷键，格式见 [模拟按键B](/v2/xaction/modules/sendkeys)。

**窗口类名**：选填。按窗口类名筛选候选，支持正则。

**窗口标题**：选填。按窗口标题筛选候选，支持正则。

**程序路径**：选填。仅在指定进程未运行时按此路径启动程序，再等待出现符合条件的窗口。

**失败后停止**：失败是否中止动作。默认开启。

## 输出

- **是否成功**：是否找到并激活了主窗口。
- **PID**：进程 ID。
- **主窗口句柄**：窗口句柄。
- **主窗口标题**：窗口标题。

## 限制与排障

进程已运行但没有合适的窗口，或选中的窗口未能置前时，本步骤会失败，不会按「程序路径」再启动。托盘程序唤出和输入异常的排查方法见[运行或打开：激活已有窗口](/v2/xaction/modules/run/#激活已有窗口)。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/checkprocessexists',
      label: '检查程序已启动/获取进程信息',
      description: '先确认进程在不在。',
    },
    {
      href: '/v2/xaction/modules/windowoperations',
      label: '窗口操作',
      description: '已有句柄时移动、置顶或设为前台。',
    },
    {
      href: '/v2/xaction/modules/sendkeys',
      label: '模拟按键B',
      description: '热键格式与本模块「热键」相同。',
    },
  ]}
/>
