---
title: "公式识别"
description: "数学公式识别"
slug: "/v2/xaction/modules/mathocr"
sidebar_label: "公式识别"
sidebar_position: 20
quickerDocKey: "xaction/module/sys:mathocr"
comments: true
moduleKey: "sys:mathocr"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 49850606
legacyContentUpdatedAt: "2026-03-20T00:32:28.000Z"
---

# 公式识别

从图片识别数学公式。可以用 Quicker 得到 LaTeX，也可以用 Mathpix 识别图片或手写公式。普通文字请用 [基础OCR](/v2/xaction/modules/basic-ocr)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:mathocr" />

## 概述

**Quicker 公式识别**面向专业版，通过在线服务识别本地图片。无需 Q 豆，每个账号最多每 10 秒请求一次，目前不设次数上限。**Mathpix** 每次请求消耗 **0.015** Q 豆，价格可能随汇率波动。[什么是 Q 豆？](https://getquicker.net/KC/Kb/Article/933)

<ModuleParamPreview moduleKey="sys:mathocr" />

## 参数说明

**厂商接口**：

- **Quicker 公式识别**：上传图片变量或本地图片文件，需要 2.3.53 或更新版本。
- **图片识别(Mathpix)**：识别已有图片。
- **手写并识别(Mathpix)**：先出手写板，确认后再识别。

**公式图片**可使用图片变量或本地文件。Mathpix 图片识别还可接受图片网址。通过表达式传入路径或网址。

**失败后停止**：失败是否中止动作。默认开启。

## 输出

Quicker 返回 LaTeX、两种 LaTeX 附加格式和原始响应。Mathpix 支持下列格式，手写识别的部分格式可能为空。

- **是否成功**
- **Mathpix MD**：Mathpix Markdown。
- **Latex**
- **MathML**
- **AsciiMath**
- **Latex附加格式1**：两侧加 `$$`。
- **Latex附加格式2**：两侧加 `\begin{equation}` 与 `\end{equation}`。
- **原始响应**：当前服务返回的原始内容。

## 示例动作

<StepProgramView example="1bdedee6-4774-42d3-7697-08d950c2afd2" />

<ShareLinkCard
  code="1bdedee6-4774-42d3-7697-08d950c2afd2"
  title="公式识别"
  description="截图后识别公式"
  author="CL"
/>

## 限制与排障

图片变量为空、文件路径错误或网络不通时会失败。用 Quicker 识别时，可先把图片裁到单个公式。Mathpix 手写板取消也会返回失败。手动校对或导出 SVG、Word 公式请用[截图 OCR 结果窗](/v2/features/screenshot/ocr#formula-ocr)。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/basic-ocr',
      label: '基础OCR',
      description: '识别普通文字或表格，不是公式。',
    },
  ]}
/>

## 历史版本相关变化

- [2.3.53](/release-notes#2353)：增加专业版的 Quicker 在线公式识别。
