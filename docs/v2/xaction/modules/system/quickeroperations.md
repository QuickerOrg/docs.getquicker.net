---
title: "Quicker操作"
description: "调用Quicker的某个功能"
slug: "/v2/xaction/modules/quickeroperations"
sidebar_label: "Quicker操作"
sidebar_position: 200
quickerDocKey: "xaction/module/sys:quickeroperations"
comments: true
moduleKey: "sys:quickeroperations"
docStatus: "reviewed"
metadataGeneratedAt: "2026-08-24 20:01:39"
legacyDocId: 3884756
legacyContentUpdatedAt: "2024-08-20T01:16:01.000Z"
---

# Quicker操作

在动作里调用 Quicker 自己的功能（面板、搜索框、轮盘、设置、加载动作页等）。要弹出自定义界面，用 [多字段表单](/v2/xaction/modules/form)、[自定义操作窗](/v2/xaction/modules/custompanel)、[自定义窗口](/v2/xaction/modules/customwindow) 或 [WebView2浏览器窗口](/v2/xaction/modules/webview2)。

## 当前模块定义

<XActionModuleMeta moduleKey="sys:quickeroperations" />

## 概述

换 **类型** 后只显示该操作需要的参数。常见组合：先 **显示面板**，稍等再 **加载动作页**，把面板切到指定页。

选择「打开暂存区」，可按本机保存的窗口模式打开[本机动作暂存区](/v2/features/action-panel/action-drafts)。

<ModuleParamPreview moduleKey="sys:quickeroperations" />

## 设置页与悬浮分组管理 {/* #management-2325 */}

**显示设置窗口** 可填写“设置页面标识”，直接打开指定页面；留空沿用默认页面。页面标识示例：`BasicInfo`、`SearchSettings`、`ScreenCaptureSettings`。

类型增加 **打开悬浮分组管理**，用于从动作进入悬浮分组管理窗口。旧动作已有操作继续按原值执行；使用新操作的动作需在 2.3.25 或更高版本运行。

## 获取最近使用的动作列表 {/* #recent-actions-2338 */}

**类型** 可选 **获取最近使用的动作列表**。可用它制作“最近运行”菜单：先读取列表，再交给[显示菜单](/v2/xaction/modules/showmenu)或用户选择步骤，最后把选中的动作 ID 交给[运行动作](/v2/xaction/modules/runaction)。读取列表本身不会执行动作。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  values={{type: 'GetRecentActions'}}
  focusKeys={['type', 'recentActionIds', 'recentActionItems']}
/>

| 输出 | 内容 |
| --- | --- |
| 动作 ID 列表 | 最近运行的已安装动作 ID，最近的在前、去重，最多 30 条。 |
| 操作项列表 | 与 ID 列表同序，包含图标、标题、说明及返回用的动作 ID，可用于显示菜单或用户选择。 |

会排除当前调用动作、根动作和已失效动作，不包含暂存区动作。没有可用记录时，两项都输出空列表；制作菜单时请先判断列表是否为空。这里读取的是最近运行记录，不是最近打开编辑器的动作。

:::caution[版本要求]
使用此操作的动作需要 Quicker 2.3.38 或更高版本。同步或分享给旧设备前，请确认版本；旧版不能执行这一操作。
:::

## 参数说明

**类型**：要调用的 Quicker 功能，见下面各节。

**失败后停止**：失败是否中止动作。默认开启。

### 显示面板

显示面板窗口。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'activatePointWindow', 'followMousePosition', 'stopIfFail', 'isSuccess']}
  values={{
    type: 'showPanel',
    activatePointWindow: 'false',
    followMousePosition: 'true',
    stopIfFail: 'true',
  }}
/>

**自动激活鼠标位置窗口**：是否先激活指针下的窗口。默认关闭。

**跟随鼠标位置**：面板是否跟到指针附近。默认开启。

### 显示搜索框 / 关闭搜索框

**显示搜索框** 弹出搜索框，并可预填搜索词（常填某个搜索功能的触发词）。详见 [从搜索框给动作传递参数](/v2/xaction/guides/search-adv)。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'searchText', 'stopIfFail']}
  values={{type: 'showSearch', searchText: '', stopIfFail: 'true'}}
/>

**预置的搜索内容**：预先放入搜索框的文字。仅 **显示搜索框**、**使用当前动作进行实时搜索**、**使用指定动作进行实时搜索** 时出现。

<PreviewMarks marks={[{key: 'searchText', label: '预置搜索词'}]}>
  <ModuleParamPreview
    moduleKey="sys:quickeroperations"
    focusKeys={['type', 'searchText', 'stopIfFail', 'isSuccess']}
    values={{type: 'showSearch', searchText: 'ff', stopIfFail: 'true'}}
  />
</PreviewMarks>

**关闭搜索框**：关掉已经打开的搜索框。

### 显示轮盘菜单 (点击)

以点击模式显示轮盘：出现后要点选动作，而不是滑动选择。若轮盘设置里开启了「非滑动方式触发式显示扩展圈」，这样触发的轮盘会把扩展圈铺在屏幕上。轮盘本身的说明见 [轮盘菜单](/v2/features/triggers/circle-menu)。

<PreviewMarks
  marks={[
    {key: 'exe', label: '场景标识；可点右侧按钮选择，留空时加载前台窗口场景'},
  ]}
>
  <ModuleParamPreview
    moduleKey="sys:quickeroperations"
    focusKeys={['type', 'exe', 'stopIfFail', 'isSuccess']}
    values={{type: 'showCircleMenu', exe: '', stopIfFail: 'true'}}
  />
</PreviewMarks>

**场景标识**：可指定场景关联的 exe 文件名（场景与动作管理左侧列表）。留空则按当前场景。

<ShareLinkCard
  code="7efc668c-a749-4a8c-fc16-08d978b0ec35"
  title="显示轮盘菜单"
  description="以点击模式打开轮盘"
  author="CL"
/>

### 显示选中文本工具条

让 [选中文本工具条](/v2/features/triggers/text-selection-toolbar) 按当前选区弹出。2.x 用它替代 1.x 的文本悬浮窗；托盘或设置里若仍看到旧入口，对应的就是本操作。

![](./img/quickeroperations-008-67f551cba7.png)

### 暂停与恢复 {/* #禁用启用 */}

选择 **暂停Quicker** 或 **恢复Quicker** 可以明确设定状态，重复执行会保持目标状态。需要在两种状态间切换时，选择 **切换暂停状态**。后者与以下入口对应：

- 托盘菜单的「暂停」「恢复」；
  ![](./img/quickeroperations-005-2e2c5ff3db.png)
- 双击托盘图标；
- 「暂停/恢复 Quicker」快捷键。

明确暂停或恢复需要 2.3.53 或更新版本。暂停期间的自动运行和事件触发可分别在[功能快捷键](/v2/features/settings#功能快捷键)配置。

### 运行最后使用的动作

再跑一次「最后使用的动作」。不建议依赖：这个记录可能被别的操作改掉。

### 启动App语音输入

已过时。安卓客户端已不再维护。

### 停止运行中的动作

停掉所有正在跑的动作，等同于「停止运行动作」快捷键。

### 重新加载键鼠挂钩

重新加载键盘和鼠标挂钩，等同于托盘菜单或对应功能快捷键。

### 重置键盘状态

键盘状态和实际按键不一致时，清掉仍显示为按下的键。等同于对应托盘菜单。可用「键盘状态」窗口查看。

![](./img/quickeroperations-006-96636ee68f.png)

### 显示仪表盘窗口 / 显示设置窗口

**显示仪表盘窗口**：打开仪表盘。需要时可填 **场景标识**，打开该场景的仪表盘。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'exe', 'stopIfFail']}
  values={{type: 'showDashboardWindow', exe: '', stopIfFail: 'true'}}
/>

**显示设置窗口**：打开设置。等同于主界面入口或托盘菜单。

![](./img/quickeroperations-009-d9d483b170.png)

![](./img/quickeroperations-010-79b445d8dc.png)

<a id="显示场景与动作管理窗口" />

### 显示场景、动作与触发管理窗口

打开场景、动作与触发管理。需要时可填 **场景标识**，自动切到该场景。

选择 **显示场景、动作与触发管理窗口** 可管理场景与规则；它与管理动作本体的 **设置 → 动作 → 全部动作** 是不同入口。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'exe', 'stopIfFail']}
  values={{type: 'showExeSettingWindow', exe: '', stopIfFail: 'true'}}
/>

![](./img/quickeroperations-012-67df0b89e5.png)

### 关闭所有悬浮按钮

关掉所有悬浮动作和动作页。

### 加载动作页

把指定动作页加载到当前面板。在场景与动作管理里复制动作页 ID。

![](./img/quickeroperations-013-c3c5bfffb5.png)

**动作页ID**：必填。

### 加载场景动作（锁定切换）

手动切到某个应用程序（或自定义虚拟应用），加载它的动作页并锁定。锁定等同于按下锁定按钮。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'exe', 'sceneGroup', 'stopIfFail']}
  values={{type: 'loadExeProfiles', exe: '', sceneGroup: '', stopIfFail: 'true'}}
/>

**场景标识**：场景关联的 exe 文件名。

**切换到分组**：加载后在新版面板里切到此分组。留空按场景默认；填「未分组」切到未分组。仅锁定 / 不锁定这两种加载场景动作时出现。

![](./img/quickeroperations-014-2c2294b4ab.png)

![](./img/quickeroperations-015-6e7f1a2a63.png)

要让加载动作页时面板跟着鼠标：先 **显示面板**（可开 **跟随鼠标位置**）→ 稍等 → 再加载动作页或场景动作。

![](./img/quickeroperations-016-78395b31e8.png)

### 加载场景动作（不锁定切换）

同样加载场景动作页，但不锁定切换。参数与上一节相同（**场景标识**、**切换到分组**）。

### 锁定/解锁 动作页自动切换

在操作列表中选择「锁定/解锁面板自动切换」，效果与面板上的锁定切换按钮相同。

![](./img/quickeroperations-015-6e7f1a2a63.png)

### 编辑动作

打开指定动作或公共子程序的编辑窗口。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'actionId', 'stopIfFail']}
  values={{type: 'editAction', actionId: '测试动作20240108', stopIfFail: 'true'}}
/>

**动作ID或名称** 可填：

- 动作 ID
- 动作名称（名称必须唯一）
- `%%` 公共子程序 id
- `%%` 公共子程序名称

右键动作 → 信息 可查看 ID。用名称时不能有重名。

### 获取最后打开编辑器的动作

本操作需要 Quicker 2.2.24 或更新版本；旧版无法识别，分享动作或在多台电脑使用前请确认版本。

用于重新打开刚才编辑过的动作，例如从 AI 回答复制代码后回到对应编辑器。将「类型」选为「获取最后打开编辑器的动作」，把输出的动作 ID 保存到文本变量，再传给下一步「编辑动作」的「动作ID或名称」。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'lastEditedActionId', 'isSuccess']}
  values={{type: 'GetLastEditedAction'}}
/>

记录按**打开或重新激活编辑器**的顺序计算，不按保存时间或运行动作的时间计算。普通动作编辑器与「外观与关联」编辑器均计入；关闭编辑器或取消编辑仍保留记录；预览、只读编辑、暂存草稿、未安装动作和公共子程序不计入。查询会跳过已删除或不属于当前账号的动作，也不会改变编辑记录、运行历史或动作保存时间。

记录只保留本次启动 Quicker 期间最近打开的最多 30 个不同动作，重启后清空；如果最后编辑的是查询工具自身，也会返回它自身的 ID。没有可用记录时，动作 ID 为空且步骤失败。需要自行提示时，可关闭本步骤的「失败后停止」，检查「步骤是否成功」后再决定是否打开编辑器。

### 重启Quicker / 退出Quicker

**重启Quicker**：重启软件。

**退出Quicker**：关闭软件。

### 推送服务：设置为活动客户端

多台电脑连同一推送服务时，把当前电脑设为默认客户端。

### 使用当前动作进行实时搜索

编写带实时搜索的动作时，用来触发搜索或更新搜索词。可填 **预置的搜索内容**。

### 使用指定动作进行实时搜索

用另一个动作做实时搜索，并填入搜索词。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'actionId', 'searchText', 'stopIfFail']}
  values={{
    type: 'SearchWithCertainAction',
    actionId: '测试动作20240108',
    searchText: '',
    stopIfFail: 'true',
  }}
/>

**动作ID或名称**：要用来搜索的动作。

**预置的搜索内容**：放入搜索框的词。

### 显示剪贴板上下文菜单

按当前剪贴板内容弹出内容上下文菜单。

### 切换主题（专业版功能） {/* #加载外观切换主题专业版功能 */}

为 Quicker 切换浅色、深色或跟随系统的主题模式。需要专业版。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'theme', 'isSuccess']}
  values={{
    type: 'LoadSkin',
  }}
/>

使用已有「加载外观」步骤时，请设置 **主题模式**。旧外观 ID 仅供 Quicker 1.x 使用，V2 中只填写外观 ID 会执行失败。

**主题模式**：不改变、跟随 Windows、浅色、暗色、切换浅色和暗色。

### 悬浮动作(专业版功能)

把指定动作悬浮到某个位置。需要专业版。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'actionId', 'position', 'stopIfFail', 'isSuccess']}
  values={{type: 'FloatAction', actionId: '', position: '200,200', stopIfFail: 'true'}}
/>

**动作ID或名称**：要悬浮的动作。

**位置**：`left,top` 坐标，默认 `200,200`。

输出 **窗口句柄**：悬浮窗口的句柄。

### 切换所有悬浮按钮显示

统一改悬浮动作的显示：全部隐藏、全部显示，或按活动进程自动切换。

<ModuleParamPreview
  moduleKey="sys:quickeroperations"
  focusKeys={['type', 'viewMode', 'isSuccess']}
  values={{type: 'ToggleFloatButtons', viewMode: 'ByProcess'}}
/>

**显示状态**：隐藏全部、自动(按关联进程切换)、显示全部、切换隐藏和自动。默认「自动(按关联进程切换)」。

### 显示或隐藏所有图片窗口

在需要时隐藏或恢复所有图片窗口。

### 删除当前动作

删除当前动作。可配合右键菜单做自定义删除（例如先清本地数据再删）。

### 根据ID获取动作信息

在 **动作ID或名称** 中填写完整动作 ID，可以读取正式动作或[本机暂存动作](/v2/features/action-panel/action-drafts/#draft-action-id)的信息。有相同 ID 时优先读取正式动作。

## 输出

- **步骤是否成功**：本步是否完成。
- **动作ID**：仅 **获取最后打开编辑器的动作**（2.2.24+）。
- **动作标题** / **动作图标** / **动作描述**：仅 **根据ID获取动作信息**。
- **窗口句柄**：仅 **悬浮动作(专业版功能)**。

## 限制与排障

- **运行最后使用的动作** 的目标可能被其它操作改掉，不要当稳定入口。
- **启动App语音输入** 已过时。
- 加载动作页后面板不跟鼠标：先显示面板并打开 **跟随鼠标位置**，稍等再加载。
- 用名称编辑或搜索动作时，名称必须唯一；获取动作信息只能填 ID。
- **获取最后打开编辑器的动作** 只覆盖本次启动期间的编辑访问，重启后为空；不要把它当成跨次启动的持久「最后编辑」。
- **加载外观/切换主题**、**悬浮动作** 需要专业版。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/guides/search-adv',
      label: '从搜索框给动作传递参数',
      description: '搜索框预填词、把参数交给动作。',
    },
    {
      href: '/v2/features/triggers/text-selection-toolbar',
      label: '选中文本工具条',
      description: '2.x 替代文本悬浮窗的选区工具条。',
    },
    {
      href: "/v2/features/triggers/circle-menu",
      label: '轮盘菜单',
      description: '点击模式与扩展圈的说明。',
    },
    {
      href: '/v2/xaction/modules/runaction',
      label: '运行动作',
      description: '直接跑另一个动作，而不是调 Quicker 界面。',
    },
  ]}
/>

<a id="更新历史" />

## 历史版本相关变化

以下为与本页相关的重要变化，当前用法以正文为准。

- [2.3.38](/release-notes#2338--文本指令黑名单最近动作与面板入口)：可读取最近使用动作列表。
- [2.3.25](/release-notes#2325--截图现场尺寸约束与-ai-编辑)：扩展设置页与悬浮分组管理操作。
- [2.2.26](/release-notes#2226--动作编辑-ai-分析上下文菜单与入口整合)：管理窗口名称统一为场景、动作与触发管理。

完整发布信息见[更新记录](/release-notes)。
