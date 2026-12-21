---
title: "机器翻译/词典"
description: "在线翻译、查询英汉词典或检测文本语言。登录后单独使用 Quicker 翻译免费，有每日额度和频率限制。第三方及混合翻译按原规则计费。"
slug: "/v2/xaction/modules/translation"
sidebar_label: "机器翻译/词典"
sidebar_position: 30
quickerDocKey: "xaction/module/sys:translation"
comments: true
moduleKey: "sys:translation"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 49614304
legacyContentUpdatedAt: "2025-03-17T14:58:05.000Z"
---

# 机器翻译/词典

可以翻译文字、查英汉词典，或只检测一段文字的主语言。OpenAI 兼容的翻译提示也可以用 [AI 调用](/v2/xaction/modules/ai)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:translation" />

## 概述

需要联网。登录后单独使用 Quicker 翻译免费，有每日额度和频率限制。第三方及混合翻译按原规则计费。[购买 Q豆](https://getquicker.net/Member/Buy?productId=3)。

专业版日常轻量使用会赠送一些 Q豆：

- 2021-07-23 起：在**官网**续费/购买专业版，赠送实付金额的 5%。
- 2021-07-23 前的专业版账号：剩余天数 × 0.008，最多 30 个。
- 2025-03-17 起：专业版翻译消耗按 5 折计费。

<ModuleParamPreview moduleKey="sys:translation" />

## 参数说明

**操作类型**：单厂商文字翻译、多厂商文字翻译、英汉词典、检测语言（在线）。

**待处理的文本或单词** 可填写要翻译或检测的正文，也可填写要查的单词。

**源语言** / **目标语言**：翻译时可从列表选择，也可输入翻译服务支持的语言代码。源语言选择 `Auto` 时直接交给翻译服务判断。查词典或只检测语言时无需选择这两项。

**厂商**：仅单厂商。见下方列表。

**厂商列表**：仅多厂商。英文逗号分隔的厂商标识。

**失败后停止**：失败是否中止动作。默认开启。

## 输出

- **是否成功**
- **结果文本**：译文。多厂商时会拼在一起。
- **原始响应**：仅单厂商、词典。厂商返回的原始内容，通常是 JSON。
- **各厂商翻译结果**：仅多厂商。词典，Key 是厂商标识。
- **各厂商原始响应**：仅多厂商。词典，Value 通常是 JSON。
- **消耗点数**：仅翻译。单位是 0.0001 Q豆。

## 检测语言（在线） {/* #detect */}

如果只想根据语种选择后续步骤，无需先翻译。登录 Quicker，选择 **检测语言（在线）**，将待判断的正文传入 **待处理的文本或单词**，把 **语言代码** 保存到文本变量。检测会将原文发送到在线服务，请先确认内容适合上传。

例如，输入 `Thank you for your help.`，可根据返回的 `en` 转到英文处理分支。中文和日文分别为 `zh`、`ja`。无法判断时返回 `und`，可提示用户手动选择。此操作不输出译文。

## 单厂商翻译

调用一家接口。

<ModuleParamPreview
  moduleKey="sys:translation"
  focusKeys={['operation', 'text', 'srcLang', 'dstLang', 'vendor', 'resultText', 'rawData', 'costPoints']}
  values={{operation: 'single', vendor: 'Youdao'}}
  outputVars={{resultText: 'text'}}
/>

## 多厂商翻译

<ModuleParamPreview
  moduleKey="sys:translation"
  focusKeys={['operation', 'text', 'srcLang', 'dstLang', 'vendorList', 'resultText', 'vendorResult']}
  values={{
    operation: 'multiple',
    text: '获取本月剩余天数或本月已过去天数_今天菜里有肉...',
    srcLang: 'Auto',
    dstLang: 'Auto',
    vendorList: 'Youdao,Baidu,Tencent,Caiyun',
  }}
  outputVars={{resultText: 'text'}}
/>

**厂商列表** 可用标识：

- `Baidu` 百度
- `Tencent` 腾讯
- `Youdao` 有道
- `Aliyun` 阿里云
- `Google` 谷歌
- `Caiyun` 彩云
- `Xunfei` 讯飞（旧稿写已不支持，不建议再用）
- `XunfeiNiutrans` 讯飞 2 代（小牛）
- `Quicker` Quicker 自有服务（登录后单独使用有免费额度）

**结果文本** 会按厂商分段拼在一起，例如：

![](./img/translation-003-3df4cdfca9.png)

## 英汉词典

查一个英文单词，或用英文逗号分隔多个单词（一个和多个的返回格式不同）。数据来自 [ECDICT](https://github.com/skywind3000/ECDICT)。本接口免费。

<ModuleParamPreview
  moduleKey="sys:translation"
  focusKeys={['operation', 'text', 'resultText', 'rawData']}
  values={{operation: 'en2zh_dict', text: 'Quick'}}
/>

查一个单词时，**原始响应** 是该词的 JSON，常见字段：

| 字段 | 含义 |
| --- | --- |
| word | 单词 |
| phonetic | 音标 |
| definition | 英文释义，每行一条 |
| translation | 中文释义，每行一条 |
| pos | 词性，用 `/` 分隔 |
| tag | 标签，如 zk/gk/cet4，空格分隔 |
| bnc / frq | 词频顺序 |
| exchange | 时态、复数等，用 `/` 分隔 |

查多个单词（如 `hello,China`）时，**结果文本** 类似：

![](./img/translation-005-bfda51bd65.png)

**原始响应** 是各单词信息的 JSON 数组。

## 费用与购买

- 计费单位是 Q豆，约 1 元 ≈ 1 Q豆。
- 每个字符（含空格、标点）计 1 个字符。多厂商时每家都计。
- 最多可欠费 0.1 Q豆。
- 谷歌：1 Q豆 = 5000 字符；彩云：1 Q豆 = 20000 字符；其它：1 Q豆 = 10000 字符。
- 最低计费 0.0001 Q豆。失败偶尔也会扣费。
- 单独使用 Quicker 翻译有每日额度和频率限制，多厂商混合翻译按原规则计费。
- 2025-03-17 起专业版 5 折。

在会员中心看余额；需要时 [单独购买 Q豆](https://getquicker.net/Member/Buy?productId=3)。历史账单保留 30 天。

![](./img/translation-006-5378fa1fb2.png)

## 厂商限制

各家对语言组合、单次字符数有自己的上限，请查官方文档。

Quicker 翻译基于 [MTranServer](https://github.com/xxnuo/MTranServer)，效果中等，语言较多。不直接支持的组合会经英文中转（如中译日 = 中译英再英译日）。

<StepProgramView example="a10d3f7c-6eca-4a4e-16a8-08dd656169a1" />

<ShareLinkCard
  code="a10d3f7c-6eca-4a4e-16a8-08dd656169a1"
  title="简单翻译"
  description="用 Quicker 接口翻译选中文本"
  author="CL"
/>

## 隐私

翻译、查词和在线语言检测均需发送输入内容。处理隐私信息前，请确认允许将其发送到相应服务。

## 示例动作

<ShareLinkCard
  items={[
    {
      code: '3b4e1cbc-9fbc-4686-764f-08d950c2afd2',
      title: '一译',
      description: '单引擎翻译',
      author: 'CL',
    },
    {
      code: '2376e6a5-b5d9-4afb-7655-08d950c2afd2',
      title: '多译',
      description: '多引擎翻译',
      author: 'CL',
    },
    {
      code: '9fdf152f-dd42-482e-767a-08d950c2afd2',
      title: '查词',
      description: '查询英文单词含义',
      author: 'CL',
    },
    {
      code: '7d6dcc8c-2a1f-41d3-35e5-08d95890efa9',
      title: '有道翻译',
      description: '有道词典 API 翻译或查词',
      author: 'CL',
    },
  ]}
/>

## 限制与排障

余额不足会失败。多厂商时每家都扣费，列表不要随便加很多家。讯飞一代接口旧稿已标明不支持。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/ai',
      label: 'AI 调用',
      description: '用提示词做翻译，走 OpenAI 兼容接口。',
    },
  ]}
/>

<a id="更新历史" />

## 历史版本相关变化

- [2.3.66](/release-notes/#2366)：新增「检测语言（在线）」操作，返回主语言代码。
