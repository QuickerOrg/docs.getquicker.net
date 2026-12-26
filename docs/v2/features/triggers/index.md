---
title: 触发方式
description: 选择 Quicker 的手动和自动触发方式，了解快捷键、手势、轮盘、定时运行和事件触发的配置入口。
sidebar_position: 1
quickerDocKey: v2/features/triggers
comments: true
---

# 触发方式

<HashRedirect
  fromPath="/v2/features/triggers"
  routes={[
    {to: '/v2/features/triggers/automatic-triggers', hashes: ['usb-events-2336']},
  ]}
/>

动作是「做什么」，触发是「什么时候、用什么输入把它跑起来」。同一个动作可以挂在面板、快捷键、手势、轮盘等多种入口上；从某个入口移除规则，不会删除动作本身。

快捷键、手势等手动触发规则可在 **场景、动作与触发** 中按全局、程序、网址或子场景配置，更具体的场景可以覆盖或禁用上级规则。启动后运行、定时运行和事件触发在 **设置 → 自动触发** 中配置。

```mermaid
flowchart LR
  input[按键或划动] --> scene[识别当前场景]
  scene --> rule[匹配触发规则]
  rule --> action[执行动作]
```

## 怎么选

| 习惯 | 更合适的入口 |
| --- | --- |
| 鼠标不离开当前窗口，画一下就执行 | [鼠标手势](./mouse-gestures.md)、[轮盘菜单](./circle-menu.md) |
| 键盘不离手 | [动作快捷键](./action-hotkeys.md)、[扩展热键](./powerkeys.md)、[文本指令](./text-commands.md) |
| 划词后立刻处理 | [选中文本工具条](./text-selection-toolbar.md) |
| 按住左键再配合其它键 | [左键辅助](./left-button-plus.md) |
| 短按、划动、角落或边界 | [高级鼠标触发](./advanced-mouse-triggers.md) |
| 弹出一排动作再点 | [动作面板](/v2/getting-started)（默认中键等） |
| 按选中的文本、图片或文件显示操作菜单 | [内容上下文菜单](../context-menu.md) |
| 把常用动作留在桌面上随时点 | [悬浮动作](../floating-actions.md) |
| Quicker 启动后或到达指定时间运行 | [自动运行动作](./automatic-triggers.md#自动运行动作) |
| USB 连接、蓝牙断开等事件发生时运行 | [事件触发](./automatic-triggers.md#事件触发) |

下面这段演示是鼠标手势的运行时画面：移入可自己画，移出后自动播放几条常见轨迹。

<GestureTriggerDemo />

完整配置步骤见 [鼠标手势](./mouse-gestures.md)。

## 触发方式一览

| 触发方式 | 一句话 | 文档 |
| --- | --- | --- |
| 鼠标手势 | 按住键并移动画出轨迹，匹配后执行动作 | [使用说明](./mouse-gestures.md) |
| 选中文本工具条 | 划词后在指针附近显示候选操作 | [使用说明](./text-selection-toolbar.md) |
| 动作快捷键 | 全局或按场景绑定组合键到动作 | [使用说明](./action-hotkeys.md) |
| 扩展热键 | 引导键 + 第二键，适合字母键扩展 | [使用说明](./powerkeys.md) |
| 热键联动 | 监听一段或两段快捷键再执行 | [使用说明](./hotkey-watchers.md) |
| 文本指令 | 输入缩写或正则匹配后执行 | [使用说明](./text-commands.md) |
| 按键双击 | 双击某键触发 | [使用说明](./key-double-click.md) |
| 左键辅助 | 按住左键再配合其它键或滚轮 | [使用说明](./left-button-plus.md) |
| 轮盘菜单 | 在指针周围用方向选动作 | [使用说明](./circle-menu.md) |
| 高级鼠标触发 | 短按、长按、划动、角落、边界摩擦等 | [使用说明](./advanced-mouse-triggers.md) |
| 动作面板 | 弹出面板再点动作 | [开始使用](/v2/getting-started)、[新面板](/v2/features/action-panel/usage) |
| 滚轮触发动作 | 在悬浮按钮等位置用滚轮连续调用 | [教程](/v2/xaction/guides/scroll-trigger) |

手动规则的管理入口见各功能页。配置启动、定时和设备事件规则，请参阅[自动触发](./automatic-triggers.md)。

## 按程序路径限制触发 {/* #trigger-process-paths */}

在规则提供的 **适用程序**、白名单或黑名单中，可填写程序名、绝对目录或可执行文件的完整路径。填写 `D:\Games` 可匹配其子目录中的程序，填写 `D:\Games\One\game.exe` 可限定到这个可执行文件。

路径匹配取决于触发时获取的目标窗口。无法取得执行文件路径时，仍可匹配名单中的程序名。场景管理页的预览可能只有程序名，配置后请切换到目标程序实际触发一次。使用路径的设备需升级到 2.3.54 或更高版本，见[多设备与回退说明](/v2/migration/upgrade-and-rollback#template-actions-and-process-paths-2354)。

<a id="usb-events-2336" />

USB 设备连接、断开的配置和筛选方法见[USB 设备事件](./automatic-triggers.md#usb-events-2336)。

<a id="开发版键盘触发黑名单" />
<a id="程序黑名单与全屏禁用" />

## 程序黑名单与全屏禁用

在设置中搜索「禁用Quicker的应用程序」，配置不希望触发的进程；需要时启用全屏禁用，并设置全屏例外。黑名单页可分别选择将这些限制应用于 **扩展热键、动作快捷键、按键双击、热键联动**；还可选择 **文本指令**。

要只限制 Windows 桌面或任务栏，可在程序黑名单中从窗口选取对应区域，或从添加菜单选择「桌面」或「任务栏」。资源管理器窗口可单独按程序添加。

启用全屏禁用后，可再开启 **全屏禁用仅对主显示器生效**。该选项默认关闭，关闭时仍对所有显示器生效；开启后，按目标全屏窗口所在显示器判断，副屏全屏程序不再触发这项全局限制，不按鼠标所在屏幕判断。高级鼠标触发规则自己设置的全屏禁用不受此选项影响。

混用旧客户端前，请查看[全屏禁用的兼容说明](/v2/migration/upgrade-and-rollback#recording-and-fullscreen-2334)。

动作快捷键、按键双击、热键联动以及新增的文本指令开关默认关闭，升级不会自动让现有键盘规则失效。只开启需要限制的类型：前台程序命中黑名单，或触发全屏禁用且不在例外中时，该类键盘触发暂停；离开后按当前规则恢复。

文本指令自身的白名单优先，命中的程序可豁免上述统一限制；完整条件和旧设备保存影响见[文本指令的统一黑名单](/v2/features/triggers/text-commands#global-blacklist-2338)。

动作快捷键暂停时会释放对应的系统快捷键注册，避免继续占用组合键。按键双击和热键联动会取消尚未完成的按键序列；已经触发的动作不会因此中止。未被全局限制时，各功能自身的进程条件与场景规则继续生效。

这些开关不包含暂停、打开设置等 **Quicker 功能快捷键**，也不会统一禁止自动运行或其他触发方式。排查某个动作仍在运行时，先确认它实际使用的触发入口。

混用旧客户端前，请查看[键盘触发限制的兼容说明](/v2/migration/upgrade-and-rollback#232-键盘黑名单与悬浮分组)。

<a id="开发中单击-ctrl-弹出面板" />

### 单击 Ctrl 弹出面板

黑名单页中，控制单击 Ctrl 是否遵循程序黑名单的开关为 **单击Ctrl弹出面板**。开启后，在黑名单程序中单击 Ctrl 不再弹出面板；它不会开启“单击 Ctrl 键”这个面板触发方式，触发方式仍需在面板弹出设置中配置。

无论此开关是否开启，已生效的全屏禁用都会阻止单击 Ctrl 弹出面板。**面板全局快捷键不受此项影响**；不要用它判断动作快捷键或其他键盘触发是否已暂停。

## 远程输入兼容 {/* #remote-input */}

如果在被控电脑上直接操作可以触发动作，换成远程控制就不行，可以让 Quicker 识别远控软件发送的鼠标或键盘输入。

1. 在被控电脑上打开 Quicker 面板菜单，选择「诊断与修复 → 远程输入兼容」。
2. 用远控软件在窗口空白处按住右键移动后松开。要检查键盘，则按下并松开要测试的键。
3. 点击「刷新标记」，选中刚才操作对应的记录，点击「按用户输入处理」。回到目标程序，重试同一个动作。

列表只显示尚未兼容的输入标记。鼠标和键盘要分别测试。规则仅保存在被控电脑上，匹配的输入也能进入录制，请只添加能确认来源的标记。仍无法触发时，检查对应的引导键、应用黑名单和全屏限制。

## 统一管理与排障

1. 点击面板顶栏或侧栏的 **场景、动作与触发** 按钮，也可从设置中的规则管理入口打开。
2. 左侧选场景，右侧按 **键盘触发** / **鼠标触发** 等标签编辑规则。
3. 误触发或场景不对时：看 **「更多」→「诊断与修复」→「动作运行与触发记录」→「触发记录」**（本次运行约 30 分钟内的记录），并可配合 **当前场景诊断**，核对触发时的程序、场景和操作。
4. 快捷键冲突：在 **设置 → 功能快捷键** 页的相关功能中打开 **快捷键占用查询**，也可直接搜索此名称。

设置中的规则管理入口会先打开 **场景、动作与触发管理** 的全局场景；修改特定程序或网址的规则时，进入后再切换场景。管理动作本体请使用 **设置 → 动作 → 全部动作**。

场景继承与禁用语义见 [场景与触发方式（V2 变化）](/v2/what's-new/scenes-and-triggers)。

### 停用或删除本地规则会发生什么

| 触发方式 | 停用本地匹配项 | 删除本地匹配项 |
| --- | --- | --- |
| [动作快捷键](./action-hotkeys.md)、[热键联动](./hotkey-watchers.md)、[文本指令](./text-commands.md)、[按键双击](./key-double-click.md)、[鼠标手势](./mouse-gestures.md) | 跳过停用项。当前场景没有可接管的匹配规则时，继续查找上级。 | 当前场景没有可接管的匹配规则时，继续查找上级。 |

各类规则匹配的条件不同。要让某个程序完全避免触发，请检查实际生效的上级规则和该功能的适用程序设置。

排查时，先在目标窗口打开 **当前场景诊断**，确认程序、标题或网址对应的场景。回到规则管理器检查「显示继承的规则」里的来源，再确认该触发方式是否启用了[程序黑名单与全屏禁用](#程序黑名单与全屏禁用)。如果「触发记录」已有本次操作，接着查看对应的[动作运行记录](../tools.md#动作运行与触发记录)。

<a id="开发版搜索操作类型" />

## 选择操作类型

点击操作类型按钮后显示 **多级菜单**，按分类展开后选择目标操作。菜单只提供当前编辑场景可用的操作类型。

还可在管理窗口内使用 [AI 助手配置设置和触发规则](/v2/features/ai-and-agent#设置与场景窗口中的-ai-助手)。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/features/triggers/mouse-gestures',
      label: '鼠标手势',
      description: '轨迹、场景绑定与常见协作',
    },
    {
      href: '/v2/features/triggers/circle-menu',
      label: '轮盘菜单',
      description: '圈层、可视子动作与来源切换',
    },
    {
      href: '/v2/features/triggers/text-selection-toolbar',
      label: '选中文本工具条',
      description: '划词后显示候选操作',
    },
    {
      href: '/v2/features/triggers/action-hotkeys',
      label: '动作快捷键',
      description: '按场景绑定系统组合键',
    },
    {
      href: '/v2/features/triggers/powerkeys',
      label: '扩展热键',
      description: '引导键策略、校准与诊断',
    },
    {
      href: '/v2/features/triggers/hotkey-watchers',
      label: '热键联动',
      description: '单段或两段按键序列',
    },
    {
      href: '/v2/features/triggers/text-commands',
      label: '文本指令',
      description: '缩写或正则匹配后执行',
    },
    {
      href: '/v2/features/triggers/key-double-click',
      label: '按键双击',
      description: '不拦截原键的双击触发',
    },
    {
      href: '/v2/features/triggers/advanced-mouse-triggers',
      label: '高级鼠标触发',
      description: '短按、划动、角落，以及启动轮盘/手势',
    },
    {
      href: '/v2/features/triggers/left-button-plus',
      label: '左键辅助',
      description: '按住左键再配合其它键',
    },
    {
      href: "/v2/what's-new/scenes-and-triggers",
      label: '场景与触发方式',
      description: 'V2 统一管理与诊断',
    },
  ]}
/>

## 历史版本相关变化

- [2.3.62](/release-notes/#2362) 新增「远程输入兼容」，可分别识别远控鼠标和键盘输入。

- [2.3.38](/release-notes#2338--文本指令黑名单最近动作与面板入口)：文本指令可选用统一程序黑名单与全屏禁用。
- [2.3.34](/release-notes#2334--录前智能缩放标题排序与冲突确认)：全屏禁用可选择仅对主显示器生效。
- [2.3.2](/release-notes#232--窗口助手键盘黑名单与布局改进)：动作快捷键、按键双击和热键联动可分别遵循统一限制。

更早记录与完整修复列表见[更新记录](/release-notes)。
