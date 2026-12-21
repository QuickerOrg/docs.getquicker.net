---
title: 连续复制、合并与逐项粘贴
description: 按顺序收集和粘贴多条内容，合并文本到 Excel，或在临时悬浮窗反复点选。
sidebar_position: 3
quickerDocKey: v2/features/clipboard-history/batch
comments: true
---

# 连续复制、合并与逐项粘贴

**连续复制**按复制顺序收集内容。已有历史记录也可直接多选，按选取顺序加入队列，或放入临时悬浮窗。

## 连续复制 {/* #collect */}

点[剪贴板历史](./index.md#enable)工具栏的 **连续复制**，在原程序中逐项复制。收集窗口不抢输入焦点，支持文字、富文本、图片、文件和 Quicker 步骤。

<div style={{maxWidth: 400, padding: 8, border: "1px solid var(--ifm-color-emphasis-300)", borderRadius: 10, background: "white", margin: "1rem auto"}}>

![收集中，三条寄件资料按复制顺序排列，右下角是完成收集按钮](./img/batch.png)

</div>

点 **完成收集** 后可拖动排序、勾选部分条目或[存入收藏夹](./favorites.md)。悬浮窗按列表顺序输出。

## 连续粘贴队列 {/* #queue */}

点悬浮窗的编号列表按钮，或在历史列表中右键选 **加入连续粘贴队列**。屏幕上方显示进度和下一项，收起主面板也能使用。

<div style={{maxWidth: 454, padding: 8, border: "1px solid var(--ifm-color-emphasis-300)", borderRadius: 10, background: "white", margin: "1rem auto"}}>

![连续粘贴队列显示下一项和进度，可临时接管 Ctrl+V、回退、跳过或重置](./img/queue.png)

</div>

- 在目标输入框点 **粘贴下一项**，或勾选 **临时接管 Ctrl+V**，交替按 `Ctrl+V` 和 `Tab` 填表。队列不会自动切换输入框。
- 文字和图片可混排，一次复制的多个文件作为一项。最后一项发送或跳过后，队列结束，`Ctrl+V` 恢复普通粘贴。
- **常规 → 连续复制与粘贴** 可设置下一项快捷键。**队列期间按 Ctrl+V 逐项粘贴** 默认关闭，更改后也会应用到当前队列。

## 合并文本与 Excel 分列 {/* #merge */}

<div style={{maxWidth: 400, padding: 8, border: "1px solid var(--ifm-color-emphasis-300)", borderRadius: 10, background: "white", margin: "1rem auto"}}>

![完成收集后，底部的合并方式控制右侧的复制和粘贴](./img/merged.png)

</div>

| 入口 | 合并方式 |
| --- | --- |
| 连续复制、临时粘贴和收藏夹悬浮窗 | **Tab 分隔**粘贴到 Excel 的同一行多列，**换行分隔**填入多行。也支持空格、逗号、自定义分隔符、直接拼接和 JSON 数组 |
| 历史主列表多选 | 按行合并、按列合并、JSON 数组。内容带换行或可能被 Excel 识别为公式时，选 **按列（替换换行并转义公式）** |

合并后复制或粘贴的是纯文本。队列逐项粘贴，不使用分隔符。

## 临时粘贴悬浮窗 {/* #temporary */}

多选 2 至 100 条历史记录，右键选 **在悬浮窗中显示**。单击任意条目可反复粘贴，适合顺序不固定的表单。标题栏三角形可继续收集。

<div style={{maxWidth: 370, padding: 8, border: "1px solid var(--ifm-color-emphasis-300)", borderRadius: 10, background: "white", margin: "1rem auto"}}>

![临时粘贴窗口中有三条文字和一张图片，可单击任意一条](./img/temporary.png)

</div>

## 最近批次

连续复制窗口的时钟图标可打开 **最近批次**。临时粘贴窗口的组合不会自动保存为批次。

关闭 **连续复制时也记录到普通历史** 只影响「全部」中的单条记录。批次仍可保存，但只要包含未开启自动记录的类型，整批就只在本次窗口可用。
