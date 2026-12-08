---
title: "子程序"
description: "子程序把步骤和变量封成自定义模块；分动作内、公共、网络共享三类。"
slug: "/v2/xaction/concepts/subprogram"
sidebar_position: 140
quickerDocKey: "xaction/concepts/subprogram"
comments: true
docStatus: reviewed
legacyDocId: 4144243
legacyContentUpdatedAt: "2025-06-06T03:33:32.000Z"
---

# 子程序

子程序像函数：把一组步骤和变量封成自定义模块。复杂动作才需要它——复用一段功能，或把大问题拆小。

![](./img/subprogram-001-1b76aae5f7.png)

| 类型 | 范围 | 存放 |
| --- | --- | --- |
| 动作内 | 仅当前动作 | 动作内部 |
| 公共 | 你的任意动作 | 动作外部，可同步 |
| 网络共享 | 网站子程序库 | 搜索后拖进步骤 |

用法和普通模块一样：拖到步骤列表，再设输入输出。

<ActionEditorPreview
  focus="toolbox"
  toolboxTab="flow"
  toolboxSearch="子程序"
  toolboxSelected="sys:subprogram"
  actionTitle="调用子程序"
  actionDescription="从工具箱拖入运行子程序"
  caption="将「运行子程序」拖到步骤列表（示意，悬停可暂停）"
  data={{steps: []}}
  dragDemo={{
    moduleKey: 'sys:subprogram',
    targetSlot: 'steps',
    afterData: {
      steps: [{key: 'sys:subprogram'}],
    },
  }}
/>

<ModuleParamPreview
  moduleKey="sys:subprogram"
  focusKeys={['subProgram']}
/>

## 定义与参数

子程序也由步骤和变量组成。它的变量和主程序**彼此独立**：每次运行都会初始化。可以和主程序用同名变量（尽量别这样）。传入列表、词典等复杂对象时，两边指向同一对象，子程序里改了主程序也会变。

给变量打上输入 / 输出标记，外部才能传值和拿结果。开始时给输入变量赋值；结束后把输出变量读回主程序。

<ActionEditorPreview
  caption="带用途标记的变量"
  focus="variables"
  data={{steps: []}}
  actionTitle="子程序示例"
  actionDescription="输入输出变量"
  variables={[
    {name: 'inputText', type: 'Text', usage: ['in']},
    {name: 'result', type: 'Text', usage: ['out']},
    {name: 'temp', type: 'Text'},
  ]}
  selectedVar="inputText"
/>

改了作为输入/输出的变量名后，请打开调用它的「运行子程序」步骤，重新绑参数。

<VariableDefPreview
  name="inputText"
  typeLabel="文本"
  remark="子程序输入"
/>

定义输入参数时，代码样式的输入可选择代码语言；参数较多时，也可使用高级分组整理调用界面。它们只影响调用者看到和编辑参数的方式，不改变变量名、输入 / 输出标记或传值规则。

## 动作内子程序

只存在当前动作里。编辑器有单独标签：列表、新建、从网址/文件导入、清理未使用。

![](./img/subprogram-008-86881f079c.png)

右键可高亮调用它的步骤（只高亮已展开的）、转成公共子程序、删除。

打开方式：列表上的打开钮、步骤行上的打开钮，或双击名称。

公共或网络子程序也可从步骤右键转成动作内，以便改内部定义。列表上还能重命名、复制、建副本；复制后可到别的动作的子程序列表空白处粘贴。

### 检查内嵌子程序的来源更新

对于保留有效分享来源的动作内子程序，可在子程序列表中右键选择 **检查来源更新**。

1. 先保存正在编辑的子程序并返回主程序，结束调试或 AI 回合。
2. 检查来源更新。发现新版后，核对确认框中的来源、版本、更新说明、步骤和变量数量，以及输入输出参数变化摘要。
3. 确认后替换该子程序的正文，保留本地名称和身份。随后检查调用它的步骤，按需重新绑定参数，再试运行并保存动作。

更新会覆盖本地对正文的修改，不会自动合并；需要保留修改时，请取消并先创建副本。确认框只是变化摘要，不是完整逐步差异。应用后可在主程序中撤销或重做本次更新，调用步骤的参数不会自动改写。

没有有效来源、只读、受保护或使用服务器正文的子程序不能通过此入口覆盖更新；来源存在使用限制或缺少许可信息时也会拒绝。按提示登录、升级客户端或从子程序库重新导入。检查、下载失败或取消时不应用更新；等待期间如果目标内容或编辑状态已变化，需要重新检查。

## 公共子程序

在 **设置 → 动作 → 公共子程序** 中可筛选、新建、编辑、整理分组，或查找哪些动作正在引用子程序。需要修改或删除时先检查引用，详见[管理公共子程序](/v2/features/settings#公共子程序)。

新建公共子程序后按 `Ctrl+S` 保存。

如果同一公共子程序需要以多套参数独立运行，可将它设为[动作模板](/v2/features/template-actions)，再分别创建动作。

**不要分享含恶意内容的子程序，否则会停用帐号。**

## 网络共享

库地址：[https://getquicker.net/Share/SubPrograms](https://getquicker.net/Share/SubPrograms)

不会经管理员审核，用前请自己看内容。发现恶意子程序可发 197906@qq.com，奖励 1 年专业版兑换码。

可导入为动作内再改，或在「共享」标签搜索后直接拖进步骤。右键可查看定义或导入。拖进步骤列表后的网络共享子程序步骤也能右键 **查看定义**，预览的是当前步骤引用的版本；要修改时仍需导入或转成动作内子程序。

![](./img/subprogram-018-895314019a.png)

### 检查网络共享子程序更新

在网络共享子程序步骤上右键选择 **检查更新**，可以检查可用的新版本。发现更新后，确认即可将步骤引用切换到新版本。

统一更新目录的服务端版本信息会缓存 5 分钟。作者刚发布新版本时，可能暂时查不到更新，请等待约 5 分钟后重试；连续点击“检查更新”不会立即刷新缓存。

## 限制与排障

- 子程序变量默认互不影响；列表/词典按引用传，改了会回到主程序。
- 高亮调用步骤时，折叠着的步骤不会亮。
- 改了 IO 变量名却没重绑「运行子程序」，外部会传错或拿不到结果。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/xaction/modules/subprogram',
      label: '运行子程序',
      description: '步骤上怎么调子程序',
    },
    {
      href: '/v2/xaction/concepts/variables',
      label: '变量',
      description: '输入/输出标记',
    },
    {
      href: '/v2/xaction/concepts/visibility-expression',
      label: '可见性表达式',
      description: '按参数显示或隐藏输入',
    },
    {
      href: '/v2/xaction/concepts/xaction-editor',
      label: '动作编辑器的使用',
      description: '子程序树在编辑器里的位置',
    },
  ]}
/>

## 历史版本相关变化

以下为与本页相关的重要变化，当前用法以正文为准。

- [2.3.0](/release-notes#230--脚本动作与截图设置-ai)：动作内子程序可检查来源更新。
- [2.2.20](/release-notes#2220--显示器录屏与-ai)：子程序输入可指定代码语言与高级分组。
- [2.1.26](/release-notes/archive-2-1-2-2)：网络共享子程序步骤可查看其引用版本的定义。

更早记录与完整修复列表见[更新记录](/release-notes)。
