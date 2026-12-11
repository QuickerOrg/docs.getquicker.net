---
title: "录制声音/语音识别"
description: "录制音频到文件或识别语音"
slug: "/v2/xaction/modules/recordsound"
sidebar_label: "录制声音/语音识别"
sidebar_position: 140
quickerDocKey: "xaction/module/sys:recordSound"
comments: true
moduleKey: "sys:recordSound"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 121815477
legacyContentUpdatedAt: "2025-11-16T15:11:27.000Z"
---

# 录制声音/语音识别

将麦克风或系统声音录成文件，或将口述内容识别为文字。可选择 Quicker 语音识别或讯飞短语音输入。只要播放提示音，用 [播放声音](/v2/xaction/modules/playsound)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:recordSound" />

## 概述

录音前请在 Windows 设置里打开麦克风权限：

![](./img/recordsound-001-96a38c9bda.png)

<ModuleParamPreview moduleKey="sys:recordSound" />

## 参数说明

**操作类型**：保存音频时选择「录制外部声音」或「录制正在播放的声音」。需要文字时，选择下方的 Quicker 语音操作，或使用「短语音输入」接入讯飞。

**失败后停止**：失败是否中止动作。默认开启。

### 录制外部声音

录麦克风，生成 `.wav`。

<ModuleParamPreview
  moduleKey="sys:recordSound"
  focusKeys={['operation', 'waveFormat', 'filePath', 'autoStartSeconds', 'silentStopSeconds', 'helpText']}
  values={{
    operation: 'record',
    waveFormat: '16000|1',
    filePath: '',
    autoStartSeconds: '0',
    silentStopSeconds: '3',
    helpText: '',
  }}
/>

**采样率和声道**：点开下拉看当前全部选项。

**文件保存路径**：

- 留空：存到系统 TEMP，并把实际路径写入输出。
- 目录路径：存在该目录，按时间自动生成文件名。
- 完整文件路径：写入该文件，已存在则覆盖。

**自动开始录音**：倒计时秒数。`0` 立即开始，`-1` 不自动开始。默认 `0`。

**静音停止秒数**：检测到音量较低持续多久后自动停止。小于 `1` 不检测。默认 `3`。

**提示文字**：显示在录音窗口里。

### 录制正在播放的声音

录某个软件正在播放的声音。保存路径、静音停止与上面相同。

<ModuleParamPreview
  moduleKey="sys:recordSound"
  focusKeys={['operation', 'filePath', 'silentStopSeconds', 'volumeGain', 'outputFilePath']}
  values={{operation: 'record_internal', filePath: '', silentStopSeconds: '3', volumeGain: '0'}}
  outputVars={{outputFilePath: 'outputFilePath'}}
/>

**音量增益倍率**：录制时的放大倍数。`1.0` 为原始音量，建议 `1.0`–`5.0`；`0` 或负数不做增益。默认 `0`。

### Quicker 语音识别 {/* #quicker-speech */}

先登录 Quicker 云账号，并允许 Windows 使用麦克风。运行语音操作时，桌面会显示录音指示。确认结束或达到自动结束条件后，录音会上传至 Quicker 识别。提交前可在录音指示中取消。

当前版本的语音操作会直接录音和提交，无需单独授权上传。只运行你信任且确实需要语音识别的动作，尤其要检查配置为自动运行的动作或来自分享平台的动作。需要阻止自动录音时，请停用相关动作的触发规则。旧版上传授权记录的影响见[升级与回退](/v2/migration/upgrade-and-rollback/#speech-and-file-managers-2360)。

只需要将口述文字输入当前窗口时，也可配置[长按左键语音输入](/v2/features/triggers/left-button-plus/#hold-to-dictate)。

| 想完成的操作 | 步骤设置 |
|---|---|
| 说完后自动取得文字 | 选择「Quicker语音：自动结束并识别」。开口后持续静音达到设定时间（默认 1.5 秒），即结束录音并提交识别。 |
| 用不同动作控制一段录音 | 在第一个动作选择「开始录音」，在另一个动作选择「结束并识别」。要丢弃这段录音，使用「取消录音」。 |
| 用同一个动作开始和结束 | 选择「切换录音」。首次运行开始录音，再次运行结束并取回文字。 |
| 连续口述多段文字 | 选择「显示常驻按钮」，指定含文本输入参数 `text` 的处理子程序。短按后说话可自动结束，长按说话则松开结束。每次成功识别都会调用子程序，关闭按钮后继续后面的步骤。 |

自动识别、结束和切换操作都应先判断输出「有文字」，再输入或保存识别结果。开始或取消录音成功时也可能没有文字。手动录音达到 118 秒会停止采集，等待手动提交。识别失败时，可在录音指示窗口重试或删除录音。

用鼠标按住常驻按钮并移动即可调整位置。说话时保持鼠标不动，长按录音后松开结束。首次开始录音后，按钮空闲时会收起初始提示。

#### 示例动作

这两个动作适用于 Quicker 2.3.51 及以上版本。试用前，先把光标放在要输入文字的位置。

- **直接听写**。短按常驻按钮，说完停顿后自动识别；也可以按住说话、松开识别。动作通过子程序把识别结果粘贴到当前窗口。想改变每次听写后的处理方式，可以从这个子程序改起。[常驻语音输入按钮](https://getquicker.net/Sharedaction?code=6a43b1ab-ac26-4fdb-8bce-4e5efd077e15)
- **口述后输入译文**。运行动作并说话，识别出的原文会交给翻译步骤，最后通过输入法将译文送到当前窗口。[语音识别并翻译输入](https://getquicker.net/Sharedaction?code=75c1dd6c-20e6-47f2-b4c6-97123ef40e1e)

### 短语音输入

使用 [讯飞语音听写（流式版）](https://console.xfyun.cn/services/iat)，把约 60 秒内的语音转成文字。

<ModuleParamPreview
  moduleKey="sys:recordSound"
  focusKeys={['operation', 'silentStopSeconds', 'helpText', 'vendorAccount', 'speechContent']}
  values={{operation: 'short_voice_input', silentStopSeconds: '3', helpText: 'hi，请输入指令。'}}
  outputVars={{speechContent: 'text'}}
/>

**服务商账号**：自备账号时，在讯飞后台开通「动态修正」，按下面格式填写（不要多余空格）。专业版身份不代表可无限免费使用服务；留空时能否取得认证，以服务端实际返回为准，失败时查看「错误」输出。

```text
APPID:3e2c9c06
APIKey:cd64XXXXXXXXXXXXXXXXXXXXXXXXXXX
APISecret:MGEXXXXXXXXXXXXXXXXXXXXXXXXX
```

![](./img/recordsound-005-d38bea7c6b.png)

## 输出

- **是否成功**
- **文件保存路径**：仅两种录音。实际写入的音频路径。
- **语音文字内容**：仅短语音输入。
- **错误**：仅短语音输入。失败原因。

## 限制与排障

Windows 未开麦克风权限时录不到外部声音。短语音依赖讯飞服务，账号格式不对或未开通动态修正会失败，看 **错误** 输出。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/playsound',
      label: '播放声音',
      description: '播放提示音或朗读文本。',
    },
    {
      href: '/v2/xaction/modules/audiocontrol',
      label: '音频设备',
      description: '切换默认输入/输出设备。',
    },
  ]}
/>

## 历史版本相关变化

- [2.3.60](/release-notes/#2360)：Quicker 语音识别取消单独的录音上传授权和撤回入口。
- [2.3.52](/release-notes#2352)：常驻语音按钮支持直接拖动，首次录音后收起初始提示。
- [2.3.51](/release-notes#2351)：新增 Quicker 语音识别，支持静音后自动识别、跨动作控制录音和常驻语音按钮。

更早记录与完整修复列表见[更新记录](/release-notes)。
