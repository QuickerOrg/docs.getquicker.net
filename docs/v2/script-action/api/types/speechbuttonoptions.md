---
title: "SpeechButtonOptions"
description: "SpeechButtonOptions的成员、参数和使用约定。"
quickerDocKey: v2/script-action/api/types/speechbuttonoptions
comments: false
sidebar_position: 10
---

{/* script-api:start */}

常驻语音按钮外观设置，仅本次运行有效，不能返回或写入State。

## 构造

```csharp
SpeechButtonOptions(string? Text = null, string? Hint = null, int Size = 48, string? Color = null, bool ToggleMode = false)
```

## 属性

| 属性 | 类型 | 说明 |
|---|---|---|
| `Text` | `string?` | 按钮文字；null显示圆形话筒，填写后显示胶囊按钮，最多32字符。 |
| `Hint` | `string?` | 按钮下方的提示文字，可留空，最多200字符。 |
| `Size` | `int` | 按钮高度，32–96个WPF逻辑像素，默认48。 |
| `Color` | `string?` | 空闲主题色，null使用默认色，或填写#RRGGBB；不能关闭录音状态指示。 |
| `ToggleMode` | `bool` | 默认短按后自动结束、长按松开结束；true改为点一次开始、再点一次结束。 |

{/* script-api:end */}
