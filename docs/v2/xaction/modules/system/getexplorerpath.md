---
title: "获取资源管理器路径/跳转路径"
description: "获取资源管理器的当前文件夹路径。"
slug: "/v2/xaction/modules/getexplorerpath"
sidebar_label: "获取资源管理器路径/跳转路径"
sidebar_position: 110
quickerDocKey: "xaction/module/sys:getExplorerPath"
comments: true
moduleKey: "sys:getExplorerPath"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 2131484
legacyContentUpdatedAt: "2022-11-12T12:00:34.000Z"
---

# 获取资源管理器路径/跳转路径

读取资源管理器当前目录，或让前台资源管理器跳到指定路径。要拿窗口里选中的文件，用 [获取选择的文件(夹)/选择特定文件](/v2/xaction/modules/getselectedfiles)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:getExplorerPath" />

## 概述

![](./img/getexplorerpath-001-f0c748b17a.png)

<ModuleParamPreview moduleKey="sys:getExplorerPath" />

## 参数说明

**操作类型**：获取路径、设置路径。

**路径**：仅 **设置路径**。要跳转到的目标目录。

**失败后停止**：失败是否中止动作。默认开启。

### 获取路径

<ModuleParamPreview
  moduleKey="sys:getExplorerPath"
  focusKeys={['operation', 'output', 'allPathList', 'lastPath']}
  values={{operation: 'getPath'}}
  outputVars={{output: 'currPath', allPathList: 'list', lastPath: 'recentPath'}}
/>

输出：

- **当前窗口路径**：当前具有焦点的资源管理器窗口路径。
- **所有打开的路径**：所有资源管理器窗口打开的路径列表。
- **最近访问的路径**：最近打开过的资源管理器窗口路径（在别的软件里也能取）。

### 设置路径

<ModuleParamPreview
  moduleKey="sys:getExplorerPath"
  focusKeys={['operation', 'path']}
  values={{operation: 'setPath', path: 'D:\\Tools\\oss-browser-win32-x64'}}
/>

让前台资源管理器跳到 **路径**。

## 输出

- **是否成功**：操作是否成功。
- 其余输出见上面「获取路径」。

## 示例

把另存为 / 打开对话框切到最近用过的资源管理器目录：

<StepProgramView example="b7a369da-ec8e-4d0f-764b-08d950c2afd2" />

<ShareLinkCard
  code="b7a369da-ec8e-4d0f-764b-08d950c2afd2"
  title="切换"
  description="另存、打开对话框，切换到最后打开的资源管理器目录"
  author="CL"
/>

## 限制与排障

使用自行接入的资源管理器时，先在设置中检查检测结果。「读取目录和选区」用于获取当前目录，「读取已打开目录」用于列出已打开的目录。只支持打开文件夹的程序无法提供这些信息。

读取能力取决于[所用文件管理器](/v2/features/settings/#file-managers)。在已识别的 Arke 窗口中，「当前窗口路径」和「最近访问的路径」均取活动窗格的目录，「所有打开的路径」取该窗口的标签和窗格目录。Quicker 需以普通权限运行，当前窗格也需要打开实际文件系统目录。

「设置路径」使用 Windows 资源管理器窗口，目标目录需要存在。要用第三方程序打开目录，可以检查[打开文件夹设置](/v2/features/settings/#file-managers)。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/getselectedfiles',
      label: '获取选择的文件(夹)/选择特定文件',
      description: '读或改窗口里选中的文件。',
    },
    {
      href: '/v2/xaction/modules/selectfileinexplorer',
      label: '在资源管理器中定位文件',
      description: '打开所在目录并选中文件。',
    },
  ]}
/>
