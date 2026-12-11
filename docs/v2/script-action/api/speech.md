---
title: "qk.Speech：语音输入"
description: "qk.Speech：语音输入的成员、参数和使用约定。"
quickerDocKey: v2/script-action/api/speech
comments: false
sidebar_position: 10
---

登录后可用 `qk.Speech.Recognize()` 获取一次口述结果。只有返回非空文字时才继续输入或保存。需要连续口述时，让常驻按钮把每次识别结果传给回调，例如：

```csharp
qk.Speech.ShowButton(text => qk.Keyboard.Type(text));
```

按钮打开期间脚本会等待，关闭按钮后继续执行。录音提交后会上传至 Quicker 识别。请检查会调用此接口的脚本和触发规则，尤其是自动运行动作。详见[录音模式与上传说明](/v2/xaction/modules/recordsound#quicker-speech)。

脚本打开的常驻按钮与组合动作使用相同的[拖动及录音操作](/v2/xaction/modules/recordsound#quicker-speech)。

{/* script-api:start */}

将录音上传至 Quicker 进行云端语音识别，共用全局录音和桌面指示。须登录云账号；文本方法返回最终文字，无文字返回空字符串，失败报SOUND_FAILED。

<a id="speech-recognize" />

## Speech.Recognize

```csharp
string Recognize(double silenceSeconds = 1.5)
```

开始录音，说话后静音结束并返回最终文字；未开口等待8秒，采集最长118秒。

| 参数声明 | 说明 |
|---|---|
| `double silenceSeconds = 1.5` | 说话后静音秒数，0.3–10之间的有限值，默认1.5秒。 |

返回类型：`string`。空值、用户取消和异常行为以成员及域说明为准。

<a id="speech-start" />

## Speech.Start

```csharp
void Start()
```

开始全局录音，设备就绪后返回；脚本结束后仍继续，由End或Cancel控制。118秒后停止采集并等待手动提交。

返回类型：`void`。空值、用户取消和异常行为以成员及域说明为准。

<a id="speech-end" />

## Speech.End

```csharp
string End()
```

结束当前录音并等待文字，或人工重试保留的失败录音；无会话报SOUND_FAILED。停止脚本仅退出等待。

返回类型：`string`。空值、用户取消和异常行为以成员及域说明为准。

<a id="speech-cancel" />

## Speech.Cancel

```csharp
void Cancel()
```

取消并删除当前录音，无录音时无操作；停止后的finally中仅取消本次脚本最近绑定的会话，不误停后来录音。

返回类型：`void`。空值、用户取消和异常行为以成员及域说明为准。

<a id="speech-toggle" />

## Speech.Toggle

```csharp
string Toggle()
```

无会话则开始并返回空字符串；录音中结束并返回文字；准备中取消；收尾、上传或失败保留时提示繁忙。同热键使用须允许动作多实例。

返回类型：`string`。空值、用户取消和异常行为以成员及域说明为准。

<a id="speech-showbutton" />

## Speech.ShowButton

```csharp
void ShowButton(Action<string> onText, SpeechButtonOptions? options = null)
```

显示不抢焦点的常驻语音按钮，直到窗口关闭；每次识别完成在原脚本线程调用处理函数，重复文字也会调用。识别和处理串行执行，处理失败保留文字供重试。需为常驻使用配置合适的动作时限。

| 参数声明 | 说明 |
|---|---|
| `Action<string> onText` | 本次文字的处理函数；可以调用其他qk方法，不可在其中再次ShowButton。 |
| `SpeechButtonOptions? options = null` | 按钮文字、提示、大小、空闲主题色和开关模式。 |

返回类型：`void`。空值、用户取消和异常行为以成员及域说明为准。

{/* script-api:end */}
