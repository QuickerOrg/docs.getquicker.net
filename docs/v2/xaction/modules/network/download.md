---
title: "下载文件"
description: "下载网络文件(请勿用于下载大文件)"
slug: "/v2/xaction/modules/download"
sidebar_label: "下载文件"
sidebar_position: 70
quickerDocKey: "xaction/module/sys:download"
comments: true
moduleKey: "sys:download"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 2920312
legacyContentUpdatedAt: "2024-03-27T01:41:35.000Z"
---

# 下载文件

从网络下载较小的、可公开访问的文件。不要用来下大文件。需要自定义方法、请求体或拿响应头时，用 [HTTP请求](/v2/xaction/modules/http)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:download" />

## 概述

<ModuleParamPreview moduleKey="sys:download" />

## 参数说明

**网址**：文件地址。

**保存文件夹**：保存位置。不填则用系统「下载」文件夹。

**保存文件名**：不填时按响应文件名或 URL 推断；再不行就用时间生成。已存在时可能覆盖或失败，除非打开自动重命名。

**UserAgent**：可选。

**请求头**：通常不用。每行 `Name:Value`。从浏览器复制后请删掉不必要的头。

```text
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8
Accept-Language: zh-CN,zh;q=0.9
Referer: https://example.com/
```

**Cookie**：通常不用。例如 `name=value; other=value`。

**超时秒数**：等待响应或两次收到数据之间的最长时间，默认 `10` 秒。下载时每次收到数据都会重新计时，持续传输的下载可以超过这个时长。填 `0` 关闭这个超时限制。

**忽略HTTPS证书验证**：是否忽略无效证书。默认关闭。

**显示进度条**：是否显示下载进度，默认关闭。可从进度提示取消下载，停止动作也会中止正在进行的下载。

**如果文件已存在，自动重命名下载的文件**：在文件名后加 `_序号`。关掉则会覆盖。

**失败后停止**：失败是否中止动作。默认开启。

## 输出

- **是否成功**
- **是否由用户取消**（`isCancelled`）表示用户是否在进度窗口中取消下载。启用 **显示进度条** 后，可以用这个结果区别主动取消和网络失败，避免在用户取消后自动重试。
- **文件路径**：完整保存路径。
- **内容MD5**：响应 `Content-MD5`。不是每个服务器都给。
- **ETag**：响应 `ETag`，会去掉前后双引号。通常与文件 MD5 一致，但不是每个服务器都给。
- **下载大小**：字节数。

## 如何从浏览器获取请求头或 Cookie

**Cookie**

- 方法 1：用下面的动作复制当前网页 Cookie。
- 方法 2：按下面步骤从开发者工具里复制。

<StepProgramView example="bbf0a162-6f95-46fb-1e7a-08dbbf546dec" />

<ShareLinkCard
  code="bbf0a162-6f95-46fb-1e7a-08dbbf546dec"
  title="复制当前网页Cookie"
  description="用扩展取出当前页 Cookie，方便填进下载或 HTTP 请求"
  author="CL"
/>

**请求头**

![](./img/download-002-103616bba4.png)

1. F12 打开开发者工具，切到 Network（网络）。
2. 勾选 Preserve log（保留日志）。
3. F5 或再点一次链接。
4. 选状态码 200、类型为 document 的请求。
5. 右侧 Headers 里找到 Request Headers，切到 Raw。
6. 复制需要的行，删掉多余头，贴进本模块或 HTTP 请求。

## 限制与排障

只适合小文件。证书报错可临时打开 **忽略HTTPS证书验证**。需要登录态时补 **Cookie** / **请求头**。同名文件被覆盖时，打开自动重命名。下载可跟随 HTTP 重定向。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/http',
      label: 'HTTP请求',
      description: '要 POST、自定义请求体或拿完整响应时用这个。',
    },
  ]}
/>

<a id="更新历史" />

## 历史版本相关变化

- [2.3.67](/release-notes/#2367)：新增「是否由用户取消」输出。
- [2.3.65](/release-notes/#2365)：下载可随动作取消，超时按未收到数据的间隔计时。
- 2.1.27：恢复旧版重定向兼容规则，并避免大文件跳转时的额外缓冲。
- 1.42.23 增加内容 MD5、ETag。
