---
title: "在资源管理器中定位文件"
description: "在资源管理器中选中文件"
slug: "/v2/xaction/modules/selectfileinexplorer"
sidebar_label: "在资源管理器中定位文件"
sidebar_position: 190
quickerDocKey: "xaction/module/sys:SelectFileInExplorer"
comments: true
moduleKey: "sys:SelectFileInExplorer"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 2131870
legacyContentUpdatedAt: "2022-11-12T12:17:59.000Z"
---

# 在资源管理器中定位文件

打开文件所在目录，并在资源管理器里选中该文件或文件夹。已经打开着窗口、只想改选中项，用 [获取选择的文件(夹)/选择特定文件](/v2/xaction/modules/getselectedfiles)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:SelectFileInExplorer" />

## 概述

<ModuleParamPreview moduleKey="sys:SelectFileInExplorer" />

运行时会请求打开所在目录并定位目标。定位使用[默认的资源管理器软件](/v2/features/settings/#file-managers)，自定义「打开所在位置」命令优先。X-Dir、Arke、Files 和 Pulse 可接收单项定位请求。使用 Pulse 时，路径需为带盘符的绝对路径。

![](./img/selectfileinexplorer-002-a80c04e0f4.png)

## 参数说明

**路径**：要定位的文件或文件夹完整路径。

**失败后停止**：失败是否中止动作。默认开启。

## 输出

- **是否成功**反映本步骤是否完成。使用第三方文件管理器时，程序接受定位请求后仍需以实际窗口选中结果为准。

## 限制与排障

路径必须存在。只改当前（或指定句柄的）资源管理器选中项、不新开窗口时，用「设置选择的文件」。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/getselectedfiles',
      label: '获取选择的文件(夹)/选择特定文件',
      description: '读取或设置当前窗口里的选中项。',
    },
    {
      href: '/v2/xaction/modules/getexplorerpath',
      label: '获取资源管理器路径/跳转路径',
      description: '读取或跳转资源管理器当前目录。',
    },
  ]}
/>
