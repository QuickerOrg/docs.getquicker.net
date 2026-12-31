---
title: 更新记录
description: 查看 Quicker V2 完整版本记录、下载入口，以及本站按版本补充的使用说明。
sidebar_position: 1
quickerDocKey: v2/release-notes
comments: true
---

# 更新记录

<HashRedirect
  fromPath="/release-notes"
  routes={[
    {
      to: '/release-notes/archive-2-1-2-2',
      hashes: [
        '更多文档补充',
        '2216--悬浮分组与截图工具栏',
        '2215--面板与贴图细节',
        '2214--自由格子与表单',
        '2213--长截图与自由格子',
        '2212--备份api-与截图',
        '2211--触发与运行记录',
        '早期文档补充',
        '2210--面板轮盘与编辑器',
        '229--软件连接与场景',
        '228--贴图与截图修复',
        '227--截图外观与回退',
        '226--悬浮动作与分组',
        '225--连接管理与贴图',
        '224--软件连接与-ocr-结果窗',
        '222223--分享安装与截图提示',
        '221--分享录屏与等待步骤',
        '2129220--主窗口贴图与步骤编辑',
      ],
    },
  ]}
/>

<div className="release-notes-hero">
  <p className="release-notes-hero__eyebrow">QUICKER V2 · 文档更新</p>
  <p className="release-notes-hero__lead">这里按版本整理本站新增或修订的使用说明。软件每版的完整新增、修复、注意事项及安装包校验值，请查看官网版本记录。</p>
  <div className="release-notes-hero__actions">
    <a className="button button--primary" href="https://getquicker.net/v2/versions">查看完整版本记录 ↗</a>
    <a className="button button--outline button--primary" href="https://getquicker.net/V2">下载 Quicker V2 ↗</a>
  </div>
  <p className="release-notes-hero__footnote">版本是否已开放下载，以官网为准；仍提供 1.x 的 <code>/Download</code> 页面不适用于 V2。</p>
</div>

本站还提供 [V2 安装说明](/v2/install/windows)、[从 1.x 迁移](/v2/migration/from-v1)和相对 1.x 的 [V2 重要变化](/v2/what's-new/)。下方只列文档补充过的版本，不代替官网更新记录。

## 升级前先看

:::caution[2.3.36 · 表格联网与录屏按键提示]
表格识别改为本地识字＋在线表格处理，会上传原图和识字结果，需要有效会员及事先同意，首版仅支持 x64。录屏实时按键提示不再自动检测密码框；录制敏感输入前请暂停录屏或关闭按键提示。规则同步、会话整理与回退影响见[2.3.36 升级与回退](/v2/migration/upgrade-and-rollback#text-and-table-2336)。
:::

:::caution[后台屏幕录制的默认范围已变化]
升级到 **2.1.23 或更高版本**时，后台屏幕录制步骤的默认录制范围改为“主屏幕”。已明确保存录制范围的动作不受影响；其他旧动作请打开并确认录制范围，避免录到不符合预期的屏幕区域。
:::

多设备使用、降级或回退前，请阅读[升级与回退](/v2/migration/upgrade-and-rollback)。各版本的具体风险也在下方对应条目中标出。

本站已补充到 **2.3.76**。安装包是否可下载及客户端何时收到更新，以官网版本记录为准。

## 近期文档补充

### 2.3.76 · 安全马赛克、剪贴板预览与轮盘整理 {/* #2376 */}

- [Quicker 截图](/v2/features/screenshot/capture-pro/#马赛克与智能马赛克)的马赛克工具可用不透明色块遮盖敏感内容，智能马赛克默认使用这一效果。细小标注更容易拖动，桌面边界异常时也能启动交互截图。修复贴图跨不同缩放比例的屏幕拖动时可能卡死的问题（[#753](https://github.com/QuickerOrg/Quicker2-issues/issues/753)）。
- [剪贴板悬停预览](/v2/features/clipboard-history/find/#filter)可直接滚动正文、缩放图片或点击标签切换格式。使用 Ctrl+滚轮，按指针所在区域调整列表或文字预览字号。主面板的[剪贴板查看器](/v2/features/tools/#clipboard-viewer)可实时查看当前系统剪贴板的格式和预览。
- [轮盘设置](/v2/features/triggers/circle-menu/#circle-menu-pages)可拖动页码调整顺序，[可视子动作](/v2/features/triggers/circle-menu/#可视子动作)支持多选删除。修复窄窗中轮盘预览和滚动条反复抖动的问题。
- [最近访问的场景](/v2/features/scenes/#recent-scenes)可从场景搜索框旁打开，并恢复该场景上次查看的设置页。[「使用新面板窗口（推荐）」开关](/v2/features/action-panel/usage/#启用新面板窗口)移到基础选项的首行。
- [窗口界面控制(FlaUI)](/v2/xaction/modules/flauiautomation/#win32)使用 Win32 定位后，可通过 UI Automation 尝试设置焦点和鼠标点击等操作。修复同时首次执行多个「运行Python代码」步骤时可能崩溃，以及多行输入框的文本工具回填、取色或选点失败后还原窗口的问题。
- 降低快速截图选框、屏幕取色和选点、录屏键鼠提示以及鼠标手势轨迹和文字提示的绘制开销。
- 回退前需留意安全马赛克偏好和最近访问记录。跨设备运行动作时，请核对 Win32 补充操作的最低版本，详见[升级与回退](/v2/migration/upgrade-and-rollback/#changes-2376)。

### 2.3.75 · 快速粘贴留窗、图文拖放与轮盘翻页 {/* #2375 */}

- [Win+V 快速粘贴](/v2/features/clipboard-history/find/#quick-keep-open)可开启「本次留窗」，方便连续粘贴。条目按钮悬浮显示，正文不会因按钮出现而重新换行。
- [剪贴板历史](/v2/features/clipboard-history/tools/#drag-history)可一起拖出多张图片或图文混排记录。目标应用可按支持的格式接收图文或文件。
- [轮盘菜单](/v2/features/triggers/circle-menu/#local-page-cycle)可设置滚轮仅在当前程序或窗口场景内循环，默认关闭。滚轮翻页保留多页轮盘中已配置的空页，并降低轮盘引线的图形内存占用。
- [新版主面板](/v2/features/action-panel/usage/)修复自由布局中跨分组交换动作的问题。[文本菜单](/v2/features/context-menu/#文本搜索服务)只配置一个搜索引擎时，可从一级菜单直接打开。
- 修复文本窗口追加内容与文末编辑的撤销记录冲突、热键联动窗口被编辑器撑宽，以及步骤编辑器展开输入变量列表时未及时刷新或丢失当前选择的问题。
- 修复 Win32 控件拾取被组框挡住、读取删除时间为空的同步项失败，以及集合表达式直接传给局部函数时未按参数的列表类型处理的问题。
- 回退到 2.3.74 后重存场景可能清除轮盘翻页偏好。涉及多设备时，请查看[升级与回退](/v2/migration/upgrade-and-rollback/#changes-2375)。

### 2.3.74 · 快速粘贴、回收站与原生控件 {/* #2374 */}

- 启用剪贴板插件后，`Win+V` 默认打开[快速粘贴窗口](/v2/features/clipboard-history/find/#quick)。远程控制时可允许模拟按键触发（[#752](https://github.com/QuickerOrg/Quicker2-issues/issues/752)）。[复制提示](/v2/features/clipboard-history/#notice)可选择屏幕四角，并遵循全屏禁用设置。
- [回收站](/v2/features/action-recyclebin/#restore-local)可恢复本机仍保留的应用场景配置、公共子程序和全局文本指令。误删场景后，请先查看回收站，再重新配置该应用。
- [窗口界面控制(FlaUI)](/v2/xaction/modules/flauiautomation/#win32)支持按住 `Shift` 拾取 Win32 原生控件，可填写输入框、切换复选框、选择单选框或调用按钮。
- [轮盘菜单](/v2/features/triggers/circle-menu/#circle-menu-pages)可用滚轮循环翻页。在[场景、动作与触发管理](/v2/features/scenes/)中，触发规则未启用时可从提示直达对应设置项。
- [贴图](/v2/features/screenshot/pin-window/)可在完成标注时复制图片并保留贴图，默认关闭（[反馈 #43426](https://getquicker.net/QA/Question/43426)）。
- 修复[操作 Excel 工作簿](/v2/xaction/modules/excelobjects/)时可能隐藏或退出用户正在使用的 Excel 窗口，以及缓存写入失败时 Windows 应用搜索结果未更新的问题。
- 回退前请记下本机剪贴板偏好。旧版保存设置的影响及 Win32 动作兼容要求见[升级与回退](/v2/migration/upgrade-and-rollback/#changes-2374)。

### 2.3.73 · 多页轮盘、旧面板布局与图片处理 {/* #2373 */}

- [轮盘菜单](/v2/features/triggers/circle-menu/#circle-menu-pages) 可为全局和各场景配置多页。打开后用滚轮翻页或查看上级来源。沿同一方向划过不同圈层时，可视子动作的切换和松键选取更稳定。
- 在新面板中可[应用旧面板布局并恢复](/v2/features/action-panel/classic-layout/#一键应用旧面板布局)。应用后可通过顶部圆点或滚轮翻页。
- 组合动作可用[交互截图](/v2/xaction/modules/screen-capture-pro/#capture-context-image)直接处理图片上下文中的整张图，也可在[发送文本到窗口](/v2/xaction/modules/outputtext/)时选择保留到 Quicker 剪贴板历史。
- [便捷粘贴](/v2/features/clipboard-history/find/#hold-paste)窗口增加边框和阴影。录屏预览跨不同缩放比例的屏幕拖动时，修复了闪烁和跳动。
- 使用多页轮盘前，请先升级会编辑轮盘的同步设备。旧客户端回写的影响及备份方法见[升级与回退](/v2/migration/upgrade-and-rollback/#changes-2373)。

### 2.3.72 · 剪贴板拖放、自定义按钮与文字卡片 {/* #2372 */}

- 剪贴板历史和 Win+V 快速粘贴可[拖出文字、图片和文件记录](/v2/features/clipboard-history/tools/#drag-history)，也可[批量拖入收藏夹](/v2/features/clipboard-history/favorites/#drag-to-favorites)。可自定义[条目按钮](/v2/features/clipboard-history/find/#row-buttons)并添加 Quicker 动作。独立历史窗口会记住位置和大小。
- 修复快速粘贴切换条目时右键菜单可能无法打开的问题，减少剪贴板文字暂时读不到时的漏记。列表第十条显示为 10，仍可按数字键 0 粘贴。[#735](https://github.com/QuickerOrg/Quicker2-issues/issues/735)
- 剪贴板文字新增[文字卡片](/v2/features/clipboard-history/tools/#text-card)样式。截图选区边框更细，修复首次开启贴图[局部显示](/v2/features/screenshot/pin-window/#显示与局部显示)时可能仍显示整张图的问题。
- 问问 AI 改善正文显示清晰度，减少滚动重绘，并修复选中文字时的批注定位。
- 修复 Windows 应用及文件搜索的 Internet 快捷方式图标，创建打开此类快捷方式的动作时也会保留专属图标。[#751](https://github.com/QuickerOrg/Quicker2-issues/issues/751)
- [功能快捷键](/v2/features/settings/#功能快捷键)可关闭停止动作时的提示。[新版主面板](/v2/features/action-panel/usage/)记住文字分组栏宽度。桌面组合动作的常用步骤、采集历史中的截图与识别图标已更新。
- 回退到 2.3.71 或混用旧版设备前，请查看[设置保留与贴图备份](/v2/migration/upgrade-and-rollback/#changes-2372)。

### 2.3.71 · AI 整理面板与双列快速粘贴 {/* #2371 */}

- 内置 AI 助手和 MCP 可[整理指定场景的新版面板](/v2/features/action-panel/usage/#ai-panel-arrangement)，支持批量调整分组、按使用情况排序、预览确认和本机撤销。公开反馈见 [#748](https://github.com/QuickerOrg/Quicker2-issues/issues/748)。
- [AI 工作台](/v2/features/ai-and-agent#ask-quicker-docs)可查阅 Quicker 官方使用文档。[动作右键菜单](/v2/features/actions/#pin-action-menu-commands)可把常用命令固定到首层，新版面板的分组菜单可分别选择保留动作或连同动作本体一起删除。
- [快速粘贴](/v2/features/clipboard-history/find/#quick-favorites)可同时显示常用收藏夹，悬停记录时可用复制、固定和删除按钮。「快速粘贴窗口」动作可指定初始显示。[便捷粘贴](/v2/features/clipboard-history/find/#hold-paste)可按住修饰键连续点击粘贴。
- [长截图](/v2/features/screenshot/long-capture/#编辑拼接结果)改善了带固定头尾的内部滚动列表拼接，并在从「打开 Quicker 截图」进入时，按截图设置处理完成结果。
- 使用旧动作页工具、混用旧设备或回退前，请查看[兼容与备份说明](/v2/migration/upgrade-and-rollback/#changes-2371)。

### 2.3.70 · 便捷粘贴与彩色预览 {/* #2370 */}

- [便捷粘贴](/v2/features/clipboard-history/find/#hold-paste)可通过快捷键选中最近记录，松开修饰键粘贴。Win+V 快速粘贴可在多选文本后[选择合并方式](/v2/features/clipboard-history/find/#quick)。
- [剪贴板悬停预览](/v2/features/clipboard-history/find/#filter)在切换格式时保持尺寸，可显示带色 HTML 和 Markdown 内容。图片缩放只作用于本次预览。来源程序退出后仍可通过[本机路径](/v2/features/clipboard-history/privacy/)显示应用图标。
- [剪贴板动作](/v2/features/clipboard-history/tools/#内置动作与快捷键)在添加到鼠标手势时会先打开参数编辑。[代码编辑器](/v2/features/text-editor/)新增使用文档入口。
- 动作菜单移除「粘贴为链接动作」。可在目标场景用[同时添加到这里](/v2/features/action-panel/usage/#复制后同时添加与删除关联)共享同一个动作。修复规则列表用 Shift 多选时触发输入法切换的问题。[#744](https://github.com/QuickerOrg/Quicker2-issues/issues/744)
- 回退前请参阅[便捷粘贴设置的保留方法](/v2/migration/upgrade-and-rollback/#changes-2370)。

### 2.3.69 · 按序号粘贴、连续填表与快速测试 {/* #2369 */}

- [剪贴板动作](/v2/features/clipboard-history/tools/#内置动作与快捷键)可按复制顺序粘贴第 N 条，鼠标手势可显示待粘贴的内容摘要。[连续粘贴](/v2/features/clipboard-history/batch/#queue)可从最近记录启动，并在每项粘贴后发送指定按键。
- [Win+V 快速粘贴](/v2/features/clipboard-history/find/#quick)可在输入光标附近打开。剪贴板历史可合并 QQ 分阶段提供的同一条正文。修复从表达式编辑器复制后缺少来源的问题。[#735](https://github.com/QuickerOrg/Quicker2-issues/issues/735)
- [贴图翻译](/v2/features/screenshot/image-translate/#贴图)支持按住 `Ctrl+Tab` 对照原图。从轮盘菜单、鼠标手势或动作菜单触发截图时，先等待触发界面隐藏。
- [多步骤输入](/v2/features/basic-actions/#测试多步骤输入)可跳过测试倒计时，测试后自动恢复仍最小化的编辑器。[普通多行编辑器](/v2/features/text-editor/#常用快捷键速查)恢复 `Shift+Enter` 换行。[#739](https://github.com/QuickerOrg/Quicker2-issues/issues/739)
- 降级或在多台电脑使用剪贴板动作前，见[2.3.69 升级与回退](/v2/migration/upgrade-and-rollback/#changes-2369)。

### 2.3.68 · 剪贴板预览、贴图翻译与侧栏排序 {/* #2368 */}

- [剪贴板历史](/v2/features/clipboard-history/find/#filter)可切换悬停预览的格式，用组合键和滚轮调整字号或图片大小。从 QQ 重新复制的内容可[按原格式粘贴](/v2/features/clipboard-history/find/#format)。
- [贴图翻译](/v2/features/screenshot/image-translate/#贴图)可按住 Tab 对照原图，并复制全部原文、译文或双语对照。点击翻译会直接发送请求，在线服务可能消耗额度。[优化截图速度](/v2/features/screenshot/capture-pro/)开启时，远程桌面首次截图可更快开始框选。
- 新版主面板的[左侧导航入口](/v2/features/action-panel/usage/#sidebar-navigation-order)可拖动排序，顺序随账号同步。嵌入主面板的插件页沿用主面板背景。
- 修复未修改内容关闭弹出编辑器后选区和滚动位置丢失、长文折行时定位不准的问题。[多字段表单](/v2/xaction/modules/form/)的多行文本框可用 Shift+Enter 换行。[#739](https://github.com/QuickerOrg/Quicker2-issues/issues/739)
- [搜索窗口](/v2/features/search/#查找与运行)可用上下方向键预览网络搜索建议，按 Esc 恢复之前的输入。[#740](https://github.com/QuickerOrg/Quicker2-issues/issues/740)
- 修复重新开启 Windows 蓝牙后部分设备的[连接状态触发](/v2/features/triggers/automatic-triggers/#bluetooth-disconnect-2348)可能无法恢复的问题。[#686](https://github.com/QuickerOrg/Quicker2-issues/issues/686)
- AI 助手对话的汉字间距略有加宽。组合动作的[问问AI](/v2/xaction/modules/askai/)步骤补充了使用说明入口。
- 回退前请备份剪贴板历史、收藏和本机设置。多设备排序以及 QQ 原格式的影响见[2.3.68 升级与回退](/v2/migration/upgrade-and-rollback/#changes-2368)。

### 2.3.67 · 面板页、快速粘贴与在线图片翻译 {/* #2367 */}

- [面板页](/v2/features/action-panel/pages/)可把多个场景放在同一页，按标签切换。每页可单独调整布局与交互，未调整的项目跟随主面板。
- [快速粘贴](/v2/features/clipboard-history/find/#quick)支持数字键粘贴前十条记录、打开完整面板继续查看。在「全部」中可用多个关键词同时搜索历史和收藏夹。
- 右键记录可以[模拟输入、把文字或图片粘贴为文件、显示二维码或贴到屏幕](/v2/features/clipboard-history/tools/#text)。可按需开启[复制提示](/v2/features/clipboard-history/#notice)。修复 QQ 一次复制可能被重复收集的问题。
- [图片翻译](/v2/features/screenshot/image-translate/)可使用 Quicker 在线服务进行中英文互译，支持切换引擎、对照原图和采用译图。使用在线服务前请留意上传内容与图片额度。
- 截图首次框选提速，减少标注、重选时的白闪和工具栏位置跳动。[采集历史](/v2/features/screenshot/media-history/#capture-panel)支持双击预览截图和滚轮切换分类。
- [运行其它动作](/v2/features/basic-actions/#链接与运行其它动作)可直接搜索目标动作。[下载文件](/v2/xaction/modules/download/#输出)可判断是否由用户取消。[蓝牙设备触发](/v2/features/triggers/automatic-triggers/#bluetooth-disconnect-2348)会在设备暂未就绪时重试获取。
- 准备回退或混用版本时，请先阅读[面板页、剪贴板设置与译图的兼容说明](/v2/migration/upgrade-and-rollback/#changes-2367)。

### 2.3.66 · 剪贴板历史、采集历史与在线语言检测 {/* #2366 */}

- 新版主面板的「更多功能」可按需启用[剪贴板历史](/v2/features/clipboard-history/)和[采集历史](/v2/features/screenshot/media-history/#capture-panel)。前者支持连续复制、逐项粘贴和收藏夹，后者集中查找截图、OCR 正文和录屏。两项默认关闭，升级或回退前请查看[数据兼容说明](/v2/migration/upgrade-and-rollback/#panel-plugins-2366)。
- [OCR](/v2/features/screenshot/ocr/) 可翻译手动修订的文档排版结果。组合动作的[机器翻译/词典](/v2/xaction/modules/translation/#detect)可在线检测文本的主语言。脚本动作可调用 [qk.Text.DetectLanguage](/v2/script-action/api/text/#textdetectlanguage)。
- [场景、动作与触发](/v2/features/action-panel/usage/#跨场景整理)中可按 Delete 确认删除选中的面板动作，Shift+Delete 跳过确认。暂存区取消了超过 30 天未活动的清理提示。
- 修复 AI 助手等待回答时，发送新消息后上一次任务偶尔仍继续执行的问题。

### 2.3.65 · 截图保存、编辑器与第三方资源管理器 {/* #2365 */}

- [Quicker 截图](/v2/features/screenshot/capture-pro/#悬停高亮与框选)可在确认选区前按快捷键直接复制、贴图或打开保存窗口。开启「复制时附带 PNG 文件」后可减少复制大图的等待。[保存图片](/v2/features/screenshot/capture-pro/#save-image)可选择定位、复制文件或复制路径，主按钮记住上次所选操作。保存窗口在后台估算文件大小。回退前请查看[截图保存偏好](/v2/migration/upgrade-and-rollback/#capture-save-follow-up-2365)。
- [文本编辑器](/v2/features/text-editor/)恢复 `Shift+Enter` 确认已选中的补全项，表达式编辑器可高亮匹配的括号。相邻查找结果分别高亮，正文缩放时查找栏字号保持固定。 [#733](https://github.com/QuickerOrg/Quicker2-issues/issues/733)
- [文本窗口](/v2/xaction/modules/showtext/#快捷键)中，`Tab` 可替换一行中的部分选区，选中整行或跨行时用于缩进。[脚本编辑器](/v2/script-action/editor/#symbols)改进脚本内方法的定义和引用查找，悬浮提示可显示方法注释。
- [HTTP请求](/v2/xaction/modules/http/)在读取响应时也响应取消与超时。[下载文件](/v2/xaction/modules/download/)可随动作取消，并按未收到数据的间隔判断超时。[多步骤输入](/v2/xaction/modules/inputscript/#编辑窗口)可直接删除空白的「输入文本」步骤。 [#2299](https://github.com/cuiliang/Quicker/issues/2299)
- [内容上下文菜单](/v2/features/context-menu/#处理选中文字)按选区显示大小写转换，Base64 解码支持带空格或换行的内容。修复「软件更新」区域的更新通道下拉框被裁切的问题。
- [第三方资源管理器](/v2/features/settings/#file-managers)使用 Quicker 当前运行权限调用。需要普通权限时，请以普通权限启动 Quicker。

### 2.3.64 · 规则动作、脚本导航与截图选区 {/* #2364 */}

- [命令工具生成的动作](/v2/features/scenes/#rule-actions)可直接拖放或粘贴到轮盘、手势和触发规则。移除规则时可选择是否同时删除动作。多设备使用前请查看[规则动作组和窗口对象的回退说明](/v2/migration/upgrade-and-rollback/#rules-2364)。
- [脚本编辑器](/v2/script-action/editor/#symbols)支持搜索符号、转到定义和查找引用。选中代码后可请 [AI 助手](/v2/script-action/assistant/#一轮修改后的检查)解释或修改，再查看修改前后的对照。
- [Quicker 截图](/v2/features/screenshot/capture-pro/#capture-size-2325)可按住 `Shift` 拖出正方形，双击比例直接应用。[屏幕找字](/v2/xaction/modules/searchbmp)使用本地 OCR 时固定选择标准模型。
- [自定义窗口](/v2/xaction/modules/customwindow/#输出)在不等待关闭时可返回窗口对象。[设置边框颜色](/v2/xaction/modules/windowoperations/#设置边框颜色)补充了系统版本要求。

### 2.3.63 · 文本编辑器与旧面板兼容 {/* #2363 */}

- [脚本动作编辑器](/v2/script-action/editor/#source-search-2322)说明如何从右键菜单或通过 `Shift+Alt+F` 格式化代码。
- [自定义窗口](/v2/xaction/modules/customwindow/#text-editor)提供 `qk:TextEditor` 的 XAML 绑定示例。需要回退或与旧版设备混用时，请先看[窗口兼容说明](/v2/migration/upgrade-and-rollback/#custom-window-2363)。
- [动作面板](/v2/features/action-panel/usage/#启用新面板窗口)补充旧面板和动作页入口的恢复条件及设置位置。
- [高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers/#远程控制时的鼠标触发)、[文件管理器](/v2/features/settings/#file-managers)和[录屏预览](/v2/features/screenshot/screen-recording/#recording-edit-2333)补充了远控拖动、普通权限启动及导出画质的使用说明。

### 2.3.62 · 文件管理器接入与远程输入兼容 {/* #2362 */}

- [文件管理器设置](/v2/features/settings/#file-managers)说明如何添加支持协议的程序、测试连接和验证窗口。动作可按程序支持的功能[读取目录](/v2/xaction/modules/getexplorerpath)或[获取选中文件](/v2/xaction/modules/getselectedfiles)。回退前请[备份本机接入列表](/v2/migration/upgrade-and-rollback/#file-managers-2362)。
- [远程输入兼容](/v2/features/triggers/#remote-input)介绍如何在被控电脑上识别远控软件的鼠标和键盘输入。
- [高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers/#仅使用规则黑名单)说明如何用 `[LOCAL]` 让指定规则只使用自己的黑名单。
- [轮盘菜单](/v2/features/triggers/circle-menu/#按-f2-编辑指向的动作)说明用 F2 编辑规则父场景动作时会影响哪些程序。
- [AI 助手](/v2/features/ai-and-agent/#annotate-workbench-replies)补充在动作编辑器中引用回答和给选中文字添加批注的方法。
- [布尔判断表达式助手](/v2/xaction/concepts/expression-adv/#布尔表达式助手)补充判断变量和参数变量的筛选示例。

### 2.3.61 · 常驻场景、暂存动作与 Pulse {/* #2361 */}

- [动作面板](/v2/features/action-panel/usage/#全局区)补充常驻场景的添加、移除、排序，以及从「场景、动作与触发管理」切换常驻显示的操作。
- [轮盘菜单](/v2/features/triggers/circle-menu/#可视子动作)说明如何在轮盘保持打开时重复执行可视子动作，以及怎样为只有标题的父项添加首个子动作。
- [本机动作暂存区](/v2/features/action-panel/action-drafts/#draft-action-id)说明按动作 ID 搜索、运行和查询，以及复制到面板和「保留到场景」的区别。
- [文件管理器设置](/v2/features/settings/#file-managers)补充 Pulse 的单项定位、打开文件夹和路径限制，也说明如何查找当前账号正在运行的第三方文件管理器。
- [AI 指令与记忆](/v2/features/ai/memory/#暂停使用记忆)说明关闭记忆后，已保存的用户指令仍会应用。
- [升级与回退](/v2/migration/upgrade-and-rollback/#pulse-and-draft-actions-2361)列出回退前需要保留的 Pulse 设置，以及暂存动作引用的版本要求。

### 2.3.60 · 长按左键语音输入与第三方文件管理器 {/* #2360 */}

- [左键辅助](/v2/features/triggers/left-button-plus/#hold-to-dictate)可在本机开启长按左键听写。按住不动开始录音，松开后提交给 Quicker 识别。组合动作和脚本的 Quicker 语音识别取消了单独的上传授权提示与撤回入口。详见[语音识别用法](/v2/xaction/modules/recordsound#quicker-speech)。
- [文件管理器](/v2/features/settings/#file-managers)可选 X-Dir、Arke 或 Files 定位单个项目，也可单独开启用所选程序打开文件夹。组合动作可读取 Arke 当前窗格的目录和选中文件。
- [搜索](/v2/features/search/#send-path-to-file-dialog)优化了路径送入文件对话框的目标识别，并修复文件搜索结果的右键菜单卡顿。
- [组合动作编辑器](/v2/xaction/concepts/xaction-editor/#referenced-action-preview)可预览固定目标动作的图标和名称，并直接打开该动作。
- [外部助手与 MCP](/v2/features/ai/mcp-and-external-agents/#mcp-action-open-failure)会区分动作打开失败的原因，并保留已有工作副本供读取和备份。
- 修复录屏标注文字的数字键被拦截，以及浏览器控制的 MV3 后台脚本回调成功后仍超时的问题。提示消息文字跟随全局界面字体。
- 修复等待局域网 WebSocket 证书时，可能阻塞蓝牙事件监听等后台服务启动的问题。 [#686](https://github.com/QuickerOrg/Quicker2-issues/issues/686)
- [升级与回退](/v2/migration/upgrade-and-rollback/#speech-and-file-managers-2360)说明录音上传行为变化和回退时如何保留本机偏好。

### 2.3.59 · AI 模型参数、贴图快捷键与扩展热键 {/* #2359 */}

- [AI 服务](/v2/features/ai/services-and-models/#additional-request-parameters)可为模型配置附加请求参数，例如服务商托管搜索。[设置助手](/v2/features/ai-and-agent/#232--窗口助手)可用 `@` 引用已保存的动作。 [#723](https://github.com/QuickerOrg/Quicker2-issues/issues/723)
- [贴图窗口](/v2/features/screenshot/pin-window/#pin-interaction-2324)可绑定穿透和自动折叠快捷键。[屏幕选字](/v2/features/screenshot/screen-text-selection/#结果工具条)的结果工具条更靠近鼠标松手点。
- [扩展热键](/v2/features/triggers/powerkeys/#copy-rules)可选择如何粘贴重复规则。[程序黑名单](/v2/features/triggers/#程序黑名单与全屏禁用)可分别从窗口选取桌面和任务栏。 [#724](https://github.com/QuickerOrg/Quicker2-issues/issues/724)
- [升级与回退](/v2/migration/upgrade-and-rollback/#ai-model-params-2359)补充模型参数同步及 AI 动作草稿的兼容说明。

### 2.3.58 · 快速截图后运行动作、屏幕选字与左键辅助 {/* #2358 */}

- [高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers/#quick-capture-after)可为每条快速截图规则指定目标动作。截图完成后，目标动作会收到图片和选区。
- [Quicker 截图](/v2/features/screenshot/capture-pro/#capture-copy-and-sync-2320)复制时附带的 PNG 使用较短的时间戳文件名，同秒生成的文件用序号区分。
- [屏幕选字](/v2/features/screenshot/screen-text-selection/#使用范围与排障)在本地识别可能漏行时尝试扩展范围重试，并改善复制时的跨行合并。
- [左键辅助](/v2/features/triggers/left-button-plus/#一次按住连续执行)的多键序列可混用字母、数字、标点、空格和小键盘按键。
- [新版动作面板](/v2/features/action-panel/usage/#窗口尺寸)的标题栏空白处更容易拖动。组合动作编辑器修复了单击嵌套步骤时列表可能跳动并误拖步骤的问题。 [#721](https://github.com/QuickerOrg/Quicker2-issues/issues/721)
- [2.3.58 升级与回退](/v2/migration/upgrade-and-rollback/#mouse-rules-2358)说明两类新触发规则在 2.3.57 中的限制和保留配置的方法。

### 2.3.57 · 登录自启动、工作台批注与贴图复制 {/* #2357 */}

- [开机自启动](/v2/features/settings/#quicker-startup)可在默认的 Windows 启动项与计划任务之间切换。
- [AI 工作台](/v2/features/ai-and-agent/#annotate-workbench-replies)在调整窗口大小或重开对话时重新定位未发送的批注。带评论的引用显示评论图标。
- [贴图窗口](/v2/features/screenshot/pin-window/#pin-interaction-2324)对无选区的文本贴图默认复制全文，右键可复制为图片。[显示当前组贴图](/v2/features/screenshot/pin-window/#pin-groups-2322)更名后明确了显示范围，批量显示时保留当前窗口焦点。
- [新版动作面板](/v2/features/action-panel/usage/#自由格子布局)按格子位置排列，并修复同组内拖动动作可能失败的问题。[AI 服务](/v2/features/ai/services-and-models/)的可用模型列表可按输入筛选，并用键盘选择。
- [HTTP 与 WebSocket 服务](/v2/features/http-websocket/#https-域名与地址)会复用本机的有效安全证书，获取证书失败后会在网络恢复时重试。
- [录屏](/v2/features/screenshot/screen-recording/)修复裁剪后导出到含中文的目录时声音可能提前结束、录屏混音可能丢失尾段的问题。「关于」页的图标资源链接也已修复。
- [2.3.57 升级与回退](/v2/migration/upgrade-and-rollback/#startup-and-workbench-2357)说明计划任务自启动和本机批注定位的兼容边界。

### 2.3.56 · 自动触发分组、表单按钮与 AI 回答引用 {/* #2356 */}

- [自动运行动作与事件触发](/v2/features/triggers/automatic-triggers#automatic-trigger-rule-groups)可搜索、按分组筛选，也可用右键批量移动规则。
- [多字段表单](/v2/xaction/modules/form)的自定义按钮可加图标和悬停说明。打开步骤较多的动作时，编辑器按可见范围加载顶层步骤。调试时公共子程序的输入记录去重。[#717](https://github.com/QuickerOrg/Quicker2-issues/issues/717) · [#716](https://github.com/QuickerOrg/Quicker2-issues/issues/716)
- [AI 工作台](/v2/features/ai-and-agent#annotate-workbench-replies)可对回答片段添加评论，并随下一条消息发送。
- [检查程序已启动/获取进程信息](/v2/xaction/modules/checkprocessexists)按进程名查询时，单项输出使用匹配列表首项。[#714](https://github.com/QuickerOrg/Quicker2-issues/issues/714)
- [Markdown 动图](/v2/features/settings#markdown-动图)自动播放，原有的三项 GIF 外观设置已移除。
- 修复空格作为扩展热键引导键时 Acrobat 无法单按空格滚动、音频设备事件可能阻塞播放、公式对照预览裁切。Windows 应用目录读取失败时，应用搜索仍会扫描其它来源。[#694](https://github.com/QuickerOrg/Quicker2-issues/issues/694)
- [2.3.56 升级与回退](/v2/migration/upgrade-and-rollback#trigger-groups-and-ai-drafts-2356)说明规则分组、AI 草稿和同名进程查询的兼容边界。

### 2.3.55 · 外观、WebP 与触发规则 {/* #2355 */}

- [面板外观](/v2/features/settings#面板外观)说明浅色、深色配色的启用方法，以及如何只恢复配色和背景。旧外观库、外观分享和旧预置风格入口已退出 V2。
- [Quicker 截图](/v2/features/screenshot/capture-pro#保存为-webp)可保存无损 WebP。[写入图片文件](/v2/xaction/modules/writeimagefile)、[图片处理](/v2/xaction/modules/imgprocess)和[远程文件](/v2/features/remote-files)支持 WebP 输出。Markdown 支持播放 GIF 和动态 WebP。
- [截图文字识别](/v2/features/screenshot/ocr#截图内选字与全文编辑)可在复制时合并多行，[公式结果](/v2/features/screenshot/ocr#formula-ocr)可复制带右编号的 Markdown。录屏修复了裁剪后导出可能丢失音频的问题。
- [动作快捷键](/v2/features/triggers/action-hotkeys#从动作入口编辑已有规则)可启停已有规则，按实际生效范围提示同键冲突，录入时会提示小键盘回车不受支持。[#710](https://github.com/QuickerOrg/Quicker2-issues/issues/710) · [#709](https://github.com/QuickerOrg/Quicker2-issues/issues/709) · [#705](https://github.com/QuickerOrg/Quicker2-issues/issues/705)
- [扩展热键](/v2/features/triggers/powerkeys#copy-rules)可复制为新规则。[触发与引用](/v2/features/actions#trigger-and-reference-2336)把高级鼠标触发和左键辅助列在「直接触发」中。[#706](https://github.com/QuickerOrg/Quicker2-issues/issues/706) · [#708](https://github.com/QuickerOrg/Quicker2-issues/issues/708)
- [动作编辑器](/v2/xaction/concepts/xaction-editor#子程序和变量)支持横向滚动子程序标签，修复嵌套步骤点击，并恢复多线程步骤组失败时的提示。模板动作可在可编辑下拉框输入自定义值。[#712](https://github.com/QuickerOrg/Quicker2-issues/issues/712) · [#713](https://github.com/QuickerOrg/Quicker2-issues/issues/713) · [#711](https://github.com/QuickerOrg/Quicker2-issues/issues/711) · [#704（运行动作输入框对齐）](https://github.com/QuickerOrg/Quicker2-issues/issues/704)
- [新版动作面板](/v2/features/action-panel/usage#场景标签和分组)可同时显示程序场景与附加场景。[轮盘菜单](/v2/features/triggers/circle-menu)可预览引用动作的图标。[分享动作](/v2/features/action-sharing#分享或更新动作)会恢复上次保存的分享范围。
- [AI 工作台](/v2/features/ai/mcp-and-external-agents#tool-budget-and-mcp-2331)会为新对话沿用上次手动选择的每轮工具调用额度，新建公共子程序时即可打开窗口助手。
- [2.3.55 升级与回退](/v2/migration/upgrade-and-rollback#appearance-webp-and-local-preferences-2355)说明旧外观 ID、WebP 格式与新增本机偏好的影响。

### 2.3.54 · 动作模板与程序路径触发 {/* #2354 */}

- [动作模板与模板动作](/v2/features/template-actions)介绍如何将公共子程序设为可复用的模板，为不同动作保存各自的参数，以及如何编辑和调试。
- [按程序路径限制触发](/v2/features/triggers/#trigger-process-paths)说明如何按绝对目录或完整 exe 路径限制触发。[动作快捷键](/v2/features/triggers/action-hotkeys#从动作入口编辑已有规则)支持将待删除规则与其它改动一起保存。[#694](https://github.com/QuickerOrg/Quicker2-issues/issues/694) · [#703](https://github.com/QuickerOrg/Quicker2-issues/issues/703)
- [Quicker 截图](/v2/features/screenshot/capture-pro#capture-history-2325)在支持手动调整的模式下可直接拖动或缩放恢复的选区。[OCR 结果窗](/v2/features/screenshot/ocr#结果窗)的界面文字跟随默认字体。
- [2.3.54 升级与回退](/v2/migration/upgrade-and-rollback#template-actions-and-process-paths-2354)说明混用旧版时的模板动作和路径匹配限制。

### 2.3.53 · 在线 OCR、公式识别与暂停设置 {/* #2353 */}

- [截图文字识别与表格](/v2/features/screenshot/ocr)补充专业版 OCR 引擎自动选择、在线专用语种和纯在线表格用法。[基础 OCR](/v2/xaction/modules/basic-ocr)说明旧版百度 Quicker 帐号选项已隐藏，已有动作仍可使用。
- [截图公式识别](/v2/features/screenshot/ocr#formula-ocr)介绍专业版免费服务、原图对照、子式编辑、复制 Word 公式及图像导出。[公式识别步骤](/v2/xaction/modules/mathocr)补充同一服务的动作参数和调用间隔。
- [Quicker 截图](/v2/features/screenshot/capture-pro)加快 HDR 颜色校正。[图片、贴图与录屏历史管理](/v2/features/screenshot/media-history)可双击切换贴图组，并修复系统重启后贴图恢复失败。[录屏预览](/v2/features/screenshot/screen-recording)支持拖边调节大小。
- [功能快捷键](/v2/features/settings#功能快捷键)可分别配置暂停时是否继续自动运行动作和事件触发。[Quicker 操作](/v2/xaction/modules/quickeroperations)和简单动作可明确暂停或恢复。[#631](https://github.com/QuickerOrg/Quicker2-issues/issues/631)
- [外观设置](/v2/features/settings#默认字体)可调整 Quicker 的默认界面字体，仪表盘快捷键移至「1.x兼容功能」。软件同版修复步骤编辑器的勾选间距及任务栏遮挡问题、混合缩放下 AI 窗口越界、WebView2 首屏刷新后停在空白页和亮度提示消失时的黑块。[#701](https://github.com/QuickerOrg/Quicker2-issues/issues/701) · [#700](https://github.com/QuickerOrg/Quicker2-issues/issues/700)
- 旧版保存可能清除新版暂停规则或 OCR 等本机偏好，新公式引擎及明确暂停、恢复操作也有最低版本要求。[2.3.53 升级与回退](/v2/migration/upgrade-and-rollback#ocr-and-pause-2353)

### 2.3.52 · 高级鼠标规则分组与 AI 配置同步 {/* #2352 */}

- [高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers#mouse-rule-groups)支持为全局和场景规则分组，以及按引导键筛选。优先级相同的规则按分组和组内顺序匹配。
- [AI 服务](/v2/features/ai/services-and-models#ai-config-sync)可在单台电脑上暂停同步服务、模型和模型分配，恢复时可选择保留哪套配置。
- [常驻语音按钮](/v2/xaction/modules/recordsound#quicker-speech)可直接拖动，首次录音后收起初始提示。
- [WebView2 浏览器窗口](/v2/xaction/modules/webview2)的普通、多标签和多列窗口增加页面加载动画。
- [显示图片](/v2/xaction/modules/showimage)修复读取云盘或共享文件时可能卡住界面的问题。[#699](https://github.com/QuickerOrg/Quicker2-issues/issues/699)
- [简单动作的模拟输入](/v2/features/quick-operations#常用类型)可保存仅含空格的模拟按键B内容。[#695](https://github.com/QuickerOrg/Quicker2-issues/issues/695)
- [本地 OCR](/v2/features/screenshot/ocr)的文字和表格识别需要 0.3.9 或更新版本的本机组件。
- 旧客户端保存鼠标规则可能清除分组，回退也可能重新同步本机 AI 配置。[2.3.52 升级与回退](/v2/migration/upgrade-and-rollback#mouse-groups-and-ai-sync-2352)

### 2.3.51 · 语音输入与独立暂存区 {/* #2351 */}

- [录制声音/语音识别](/v2/xaction/modules/recordsound#quicker-speech)和[脚本动作](/v2/script-action/api/speech)可在静音后结束识别，也可跨动作开始、结束或取消录音。常驻语音按钮能将每次识别的文字交给子程序或脚本处理。当时首次上传需另外同意，可在「基本工具」撤回。现行方式见 [2.3.60](#2360)。
- [本机动作暂存区](/v2/features/action-panel/action-drafts)可在主面板和独立窗口之间切换，也可通过功能快捷键、组合动作或脚本打开。
- [文本窗口](/v2/xaction/modules/showtext)追加内容时可保留阅读位置、光标和选区。翻译语言代码、浏览器事件名和哈希算法恢复自定义输入。
- [桌面录屏](/v2/features/screenshot/screen-recording)在录制期间静默处理音频回退，预览时可查看音轨故障。截图工具栏分组按钮的快捷键提示跟随当前操作。
- 修复深色模式下动作直达词名称难以辨认的问题，缩小亮度调节提示的两侧留白并将数值居中。[直达词反馈 #692](https://github.com/QuickerOrg/Quicker2-issues/issues/692) · [亮度提示反馈 #691](https://github.com/QuickerOrg/Quicker2-issues/issues/691)
- 回退前可先记下暂存区快捷键和窗口模式。[2.3.51 兼容提醒](/v2/migration/upgrade-and-rollback#drafts-and-speech-2351)

### 2.3.50 · 分组背景、规则复制与 AI 推理档位 {/* #2350 */}

- [动作面板](/v2/features/action-panel/usage#group-navigation)补充分组背景开关、单组标题与导航标识，并说明磁贴比例及触发键文字颜色。
- [扩展热键](/v2/features/triggers/powerkeys#copy-rules)说明场景分组筛选、多选复制规则，以及跨场景、引导键粘贴时的冲突与数量限制。
- [AI 服务与模型](/v2/features/ai/services-and-models#action-reasoning)补齐 Off、Min、Extra、Max 等默认档位及组合动作按次覆盖；同步六个 AI 模块的参数定义和用法。
- [贴图窗口](/v2/features/screenshot/pin-window)说明从右键菜单新建组并移入当前贴图；[显示器](/v2/features/displays-and-desktops)说明亮度浮层的紧凑布局、系统阴影及悬停手柄。软件同版改进远程鼠标触发、动作执行时的界面响应及 Office VBA 环境判断，完整修复记录见官网。
- **升级与回退**：[2.3.50 兼容提醒](/v2/migration/upgrade-and-rollback#panel-and-reasoning-2350)区分 AI 精确默认值被旧版保存覆盖的风险、动作参数的最低版本，以及分组背景未知字段的保留边界。

### 2.3.49 · 面板上下文设置与扩展热键分组

- [相关场景合并显示](/v2/features/action-panel/usage#2317--合并显示父子场景动作)补充“面板设置”中的上下文场景选项，说明父场景顺序与分组来源标注；[分组导航](/v2/features/action-panel/usage#group-navigation)同步顶部圆点行的精简显示。软件同版减少场景切换时的按钮创建和重复布局开销。
- [扩展热键](/v2/features/triggers/powerkeys#global-groups-2349)补充全局规则底部分组标签、横向滚动，以及紧凑键盘预览中的配置边框和数量标识。
- [事件触发](/v2/features/triggers/automatic-triggers#事件触发)说明编辑类型后列表描述和提示会同步刷新；完整修复记录见官网。

### 2.3.48 · 蓝牙断开原因与模型名称

- [蓝牙事件](/v2/features/triggers/automatic-triggers#bluetooth-disconnect-2348)说明关闭电脑蓝牙时的断开触发、断开原因参数及无法区分外设关机原因的边界。
- [模型选择](/v2/features/ai/prompt-library-and-sessions#session-recovery-2326)补充输入栏优先显示自定义模型名称、悬停查看 API 模型 ID；[面板设置](/v2/features/action-panel/usage#panel-layout)同步自由格子单组下隐藏创建动作磁贴选项。
- [Shell文件操作](/v2/xaction/modules/shelloperation#显示系统上下文菜单)补充跨目录文件菜单修复。软件同版修复轮盘图标和标题空白、贴图富文本点击异常，完整记录见官网。

### 2.3.47 · 面板设置、合并标签与分组导航

- [面板设置](/v2/features/action-panel/usage#视图选项)说明独立工具窗口、布局与外观标签，以及流式和自由格子模式下的适用选项；[合并标签](/v2/features/action-panel/usage#panel-layout)说明全局优先、上下文优先及当前页搜索范围。
- [分组导航](/v2/features/action-panel/usage#group-navigation)说明四种导航、单组禁用隐藏、文字栏调宽和区域初始 500ms 的悬停切组；[数字切标签](/v2/features/action-panel/usage#digit-scene-tabs)说明默认关闭、鼠标区域编号和搜索／动作触发键优先级。
- [保存范围](/v2/features/action-panel/usage#panel-preferences-sync)区分账号同步偏好与当前实例的分组栏宽度；[外部 MCP](/v2/features/ai/mcp-and-external-agents#settings-write-2347)补充设置写入与原生页面定位。
- [悬浮动作](/v2/features/floating-actions#紧凑半透明和名称显示)说明主题底色；软件同版还修正了面板中键关闭、底色与图文间距、字典空参数重载，并减少闲置状态更新开销，完整修复记录见官网。
- **升级与回退**：[2.3.47 注意事项](/v2/migration/upgrade-and-rollback#panel-settings-2347)说明旧客户端保存和同步对合并布局及选中文字配色的影响。

### 2.3.46 · 截图加速资源与显示变化

- [截图速度与资源占用](/v2/features/screenshot/capture-pro#capture-speed-2342)补充锁屏、远程桌面重连或显示变化后内存与线程持续增长的修复及临时关闭方式。

### 2.3.45 · 问问AI步骤、图片对话与路径导航

- [问问AI](/v2/xaction/modules/askai)说明从组合动作交付问题与材料、默认手动发送、自动发送费用及成功结果的含义；[AI 助手](/v2/features/ai-and-agent#ask-ai-2345)同步每轮 20 个内容附件的限制。
- [AI 交互对话](/v2/xaction/modules/ai-chat#images-2345)补充图片发送、历史图片恢复、模型切换及回复引用；[脚本 AI API](/v2/script-action/api/ai#aiopenassistant)同步打开助手的调用入口。
- [文件对话框路径](/v2/script-action/api/uia#uiasetdialogpath)说明本地目录直接导航及默认不提交文件的边界；[动作日志](/v2/features/tools#action-log-search-2345)补充动作搜索和同名来源区分；[截图](/v2/features/screenshot/capture-pro#悬停与滚轮)补充吸附动画及设置分组选择。
- **升级与回退**：[2.3.45 注意事项](/v2/migration/upgrade-and-rollback#ai-images-2345)说明旧版续聊可能缺少历史图片上下文，以及新步骤的最低版本要求。

### 2.3.44 · 整场景移动与树形场景选择

- [整场景移动](/v2/features/action-panel/usage#move-scene-2344)说明从 **面板动作** 右键菜单，将全部分组和动作入口移到父场景或其它场景；补充分组属性、空分组、同步范围和部分失败后的处理。
- [动作面板常见问题](/v2/features/action-panel/faq)补充浏览器父场景的选择方法，并校正跨场景同名分组的处理说明；[保留暂存动作](/v2/features/action-panel/action-drafts#保留为正式动作)同步树形目标选择入口。
- [搜索排障](/v2/features/search#排障)补充自定义程序目录深度无效时，仅跳过该条目录的行为。

### 2.3.43 · 截图快捷键、面板重新迁移与菜单编辑

- [截图快捷键](/v2/features/screenshot/capture-pro#capture-shortcuts-2340)补充默认命令的改绑、清除、单项恢复与整体恢复区别；[截图资源占用](/v2/features/screenshot/capture-pro#capture-speed-2342)说明首次截图关闭后才准备加速资源。
- [按旧动作页重建面板](/v2/features/action-panel/usage#rebuild-from-legacy-2343)补齐预览、备份、同步范围和恢复保护；[维护工具](/v2/features/settings#维护工具)补充入口。
- [内容上下文菜单](/v2/features/context-menu#list-editor-2343)补充搜索服务和“移动到”目标的列表编辑、拖动排序与图标推荐；[问问 AI](/v2/features/ai-and-agent#从搜索选区与菜单提问)补充选区读取失败时使用剪贴板及图片路径预览。
- **升级与回退**：[快捷键兼容](/v2/migration/upgrade-and-rollback#capture-shortcuts-2343)说明回退后部分键位可能停用；[面板重新迁移](/v2/migration/upgrade-and-rollback#panel-rebuild-2343)说明覆盖范围及恢复前提。

### 2.3.42 · 截图速度与设置直达动作

- [截图速度](/v2/features/screenshot/capture-pro#capture-speed-2342)说明默认开启的速度优化、本机资源占用与关闭方式，并补充远程标注卡顿和文字框切换、撤销行为的改进。
- [设置直达动作](/v2/features/settings#navigation-actions-2342)说明从帮助按钮复制设置页动作，以及携带场景复制或拖入轮盘的操作。
- [动作面板](/v2/features/action-panel/usage)补充旧面板按钮逐个收起、浏览器父场景排序和同步转圈修复；[会话历史](/v2/features/ai/prompt-library-and-sessions#conversation-history-2340)补充旧设置会话的删除修复；[动作分享](/v2/features/action-sharing)补充更新说明编辑器入口和字数限制。
- **升级与回退**：[2.3.42 注意事项](/v2/migration/upgrade-and-rollback#capture-speed-2342)说明旧版保存本机配置可能清除截图速度的关闭偏好，以及重新设置与备份方式。

### 2.3.41 · 选字固定动作、标注样式与设置导航

- [屏幕选字](/v2/features/screenshot/screen-text-selection#pinned-actions-2341)补充最多 3 个固定动作的添加、排序、删除与文本交付，并说明跨屏 Ctrl+C、内置文本菜单和两行选字排版。
- [截图与贴图](/v2/features/screenshot/capture-pro#arrow-and-polyline-2341)补充箭头圆角、折线起止样式及交换两端；说明 OCR 历史列表随打开入口展开或收起。
- [设置导航](/v2/features/settings#navigation-2341)补充分类标题切换与直达链接；[左键辅助](/v2/features/triggers/left-button-plus#hold-time-2341)区分辅助键长按触发时间与左键保持时间。
- [面板入口](/v2/features/action-panel/usage#scene-button-2338)补充旧面板窄宽度下的菜单收纳；[AI 助手](/v2/features/ai/prompt-library-and-sessions#workspace-recovery-2341)补充工作目录与路径恢复修复。
- **升级与回退**：[2.3.41 注意事项](/v2/migration/upgrade-and-rollback#screen-text-and-settings-2341)说明旧版保存和同步对新增长按时间、本机标注样式及导航偏好的影响，并明确固定动作在 2.3.40 的保留边界。

### 2.3.40 · 提示词库、会话管理与截图文字编辑

- [AI 提示词库](/v2/features/ai/prompt-library-and-sessions#prompt-library-2340)补充按场景管理、快捷命令、账号同步及冲突处理；[会话历史](/v2/features/ai/prompt-library-and-sessions#conversation-history-2340)说明集中预览、归档、恢复和永久删除的范围。
- [截图与贴图](/v2/features/screenshot/capture-pro)补充自定义快捷键、录屏 `Alt+F10`、文字局部格式与对齐、OCR 智能排版和 Agent 版本要求；[基础 OCR](/v2/xaction/modules/basic-ocr#输出)说明新的“智能合并结果”输出。
- [设置导航](/v2/features/settings)、[隐藏分组标题](/v2/features/action-panel/usage#hide-group-titles-2340)、[动作快捷键](/v2/features/triggers/action-hotkeys)和[屏幕选字](/v2/features/screenshot/screen-text-selection)同步到本版入口与操作方式；[表格行编辑](/v2/xaction/concepts/tablevar#管理表格数据)补充多行文本与编辑器回填。
- **升级与回退**：[2.3.40 注意事项](/v2/migration/upgrade-and-rollback#prompts-and-ocr-2340)说明旧提示词不自动导入、旧版重存文字样式和 OCR 快照的影响，以及普通键选字规则的版本要求。

### 2.3.39 · 选字自动复制、设置导航与面板菜单

- [屏幕选字](/v2/features/screenshot/screen-text-selection#自定义引导键和触发规则)补充“显示工具栏并复制文字”、与内置预设的关系、识别等待和连续正文漏选修复；[截图与贴图](/v2/features/screenshot/capture-pro)补充圆尾内凹实心箭头和贴图工具条表格识别入口。
- [设置导航](/v2/features/settings)说明固定分组栏与页面列表；[面板菜单](/v2/features/action-panel/usage#工具菜单)修正取消“工具”中转层后的入口，说明全局触发规则与侧栏入口。
- [调试记录](/v2/xaction/concepts/debug)补充分支递归展开、折叠及过滤限制；[远程文件](/v2/features/remote-files#webdav)补充 WebDAV 签名直链下载；[AI 模型](/v2/features/ai/services-and-models)补充 Gemini 工具调用后的 HTTP 400 修复。
- [脚本窗口 API](/v2/script-action/api/window)和[JavaScript 自动化](/v2/xaction/modules/automationscript#权限用户接管和输入安全)修正目标提权窗口的旧限制，明确实际操作仍受 Windows 权限约束。
- **升级与回退**：[2.3.39 注意事项](/v2/migration/upgrade-and-rollback#text-and-arrow-2339)说明新选字后处理的最低版本，以及回退保存箭头偏好后的恢复方式。

### 2.3.38 · 文本指令黑名单、最近动作与面板入口

- [文本指令](/v2/features/triggers/text-commands#global-blacklist-2338)补充统一黑名单、全屏禁用、默认关闭和自身白名单优先；[Win 拖动规则](/v2/features/triggers/advanced-mouse-triggers#drag-priority-2338)修正辅助功能预设与自定义规则的优先级，并同步选字、框选截图指南。
- [Quicker操作](/v2/xaction/modules/quickeroperations#recent-actions-2338)新增获取最近动作列表的使用方式和版本要求；[输入法状态](/v2/xaction/modules/imecontrol#限制与排障)说明未知状态、恢复基线和切换未确认提示；[调试报告](/v2/xaction/concepts/debug)补充 JSON 显示与报告标题。
- [面板顶栏入口](/v2/features/action-panel/usage#scene-button-2338)说明单击打开全局、Ctrl＋单击打开当前程序动作页；[触发与引用](/v2/features/actions#trigger-and-reference-2336)补充位置和运行参数，说明动作侧窗口选择入口。
- [AI 助手](/v2/features/ai/prompt-library-and-sessions#整理会话与保留输入)补充删除会话受阻时的处理方式，并说明输入框换行修复；截图指南补充 Alt 热键启动修复。
- **升级与回退**：[2.3.38 注意事项](/v2/migration/upgrade-and-rollback#triggers-and-recent-actions-2338)说明旧设备保存开关、拖动规则优先级和新增动作操作的兼容限制。

### 2.3.37 · 框选贴图、选字关联动作与规则分类

- [Win＋Alt 框选截图并贴图](/v2/features/screenshot/capture-pro#win-alt-capture-2337)补充开关、默认关闭、编辑工具条和规则冲突说明；[高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers)补充截图后展开工具条及按类型管理规则。
- [屏幕选字](/v2/features/screenshot/screen-text-selection#text-actions-2337)补充问问 AI、文本关联动作菜单、关联条件和下载识别组件时的行为；[截图标注](/v2/features/screenshot/capture-pro)补充铅笔平滑、智能马赛克遮盖与关闭贴图按钮。
- [触发与引用](/v2/features/actions#trigger-and-reference-2336)、[动作快捷键](/v2/features/triggers/action-hotkeys#从动作入口编辑已有规则)及[扩展热键](/v2/features/triggers/powerkeys#按引导键查看场景规则)补充类型筛选、动作参数、删除规则与更换引导键。
- [助手字号](/v2/features/ai/prompt-library-and-sessions#assistant-font-2337)补充输入框同步缩放、本机分别记忆输入与内容字号；[React 界面](/v2/xaction/modules/reactui#window-controls-2337)补充窗口按钮、拉伸与首次聚焦，模块参数及脚本 API 按同一发布快照重新导出。
- **升级与回退**：[2.3.37 注意事项](/v2/migration/upgrade-and-rollback#capture-and-font-2337)说明旧设备保存设置对新开关和本机字号的影响，以及新增截图后处理的版本要求。

### 2.3.36 · 屏幕拖选文字、在线表格与会话整理

- 新增[屏幕拖选文字](/v2/features/screenshot/screen-text-selection)指南，介绍 Win＋左键预设、引导键配置、复制／编辑／翻译、结果工具条和冲突排查；[高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers#text-and-capture-2336)补充附加修饰键与快速截图后处理。
- [在线表格识别](/v2/features/screenshot/ocr#hybrid-table-2336)说明本地识字与上传处理的区别、会员和 x64 限制、模式选择、长表恢复及手动列宽；同步修正[基础 OCR](/v2/xaction/modules/basic-ocr#hybrid-table-step-2336)及脚本接口中的旧离线说明。
- [OCR 结果窗口](/v2/features/screenshot/ocr#ocr-window-and-translation-2336)补充默认关闭的窗口复用及人工译文保护；[截图吸附](/v2/features/screenshot/capture-pro#capture-snap-2336)补充自动吸附开关与整窗轮廓；[录屏提示](/v2/features/screenshot/screen-recording#recording-key-privacy-2336)明确敏感输入保护方式。
- [触发与引用](/v2/features/actions#trigger-and-reference-2336)说明集中管理、快捷编辑和来源定位；[规则动作列表](/v2/features/scenes#rule-action-list-2336)介绍轮盘、手势配置中的候选筛选；[USB 事件](/v2/features/triggers/automatic-triggers#usb-events-2336)说明连接周期、过滤及设备标识边界。
- [AI 会话引用与整理](/v2/features/ai/prompt-library-and-sessions#conversation-reference-2336)补充 `@` 引用、彩色标签、关联动作筛选、草稿恢复及整表复制；修正旧文中“草稿不保留任何引用”的描述。
- [显示菜单](/v2/xaction/modules/showmenu#toolbar-2336)补充横向工具条与脚本接口；[搜索计算器](/v2/features/search#calculator-power-2336)补充 `^^` 乘方；[Mastercam](/v2/features/software-connections/software/mastercam)补充按年度查看在线实例。
- 组合动作参数和脚本 API 按同一发布快照重新导出，补齐早期参考数据遗漏；同时修正已存在参数却仍写“尚未同步”的旧说明。已有 [CPU 渲染切换](/v2/what's-new/platform-and-compatibility#界面或远程桌面显示异常)说明继续适用。
- **升级与回退**：[2.3.36 注意事项](/v2/migration/upgrade-and-rollback#text-and-table-2336)说明联网迁移、旧设备保存和同步新规则的风险，以及会话整理和草稿引用的本机备份要求。

### 2.3.34 · 录前智能缩放、标题排序与冲突确认

- [录屏说明](/v2/features/screenshot/screen-recording#recording-auto-zoom-2334)补充录前智能缩放的条件、后期按键提示、取消后的草稿恢复，以及更新历史成品与另存原片的区别。
- [面板排序](/v2/features/action-panel/usage#调整动作顺序)补充“按标题排序”；[全屏禁用](/v2/features/triggers#程序黑名单与全屏禁用)补充仅限主显示器的选项与多屏判断范围。
- [AI 动作冲突处理](/v2/features/action-panel/action-drafts#234--外部助手恢复编辑副本)说明打开时备份刷新、保存覆盖前的明确确认，以及完全控制和无确认通道的边界。
- [升级与回退](/v2/migration/upgrade-and-rollback#recording-and-fullscreen-2334)说明旧版保存录屏方案、旧设备同步全屏限制偏好的影响。跨设备同步通知、悬浮按钮置顶和匿名对象跨脚本读取等修复见[官网完整记录](https://getquicker.net/V2/Versions)。

### 2.3.33 · 录屏编辑、OCR 模式与窗口滑动

- [编辑录屏与智能缩放](/v2/features/screenshot/screen-recording#recording-edit-2333)补充预览与历史入口、首尾截取、画面裁切、保存方案和 MP4 导出；说明点击轨迹、默认关闭的智能缩放与原片保留边界。
- [截图 OCR 默认模式](/v2/features/screenshot/ocr#ocr-result-mode-2333)说明原图选字、打开结果窗口和直接复制全文，及右键切换、Ctrl 临时开窗和账号同步；[结果窗](/v2/features/screenshot/ocr#结果窗)补充识别历史和图片复制菜单。
- [高级鼠标触发](/v2/features/triggers/advanced-mouse-triggers#window-drag-2333)新增按住滑动移动、缩放窗口的配置方法、左键修饰键限制和取消行为。
- [动作分享](/v2/features/action-sharing#如何选择发布格式)修正新分享和更新分享的默认格式；[停止步骤](/v2/xaction/modules/stop#参数说明)补充并行分支停止整个动作的修复与取消边界。
- [账号说明](/v2/features/account-and-sync#登录之后会发生什么)、安装与入门页明确新用户暂不开放本机离线入口，已有账号继续可用。
- **升级与回退**：[2.3.33 注意事项](/v2/migration/upgrade-and-rollback#recording-and-account-2333)说明录屏工程的本机备份、历史清理和旧版维护限制，以及 OCR 模式和新鼠标操作的版本边界。轮盘重绘、拖放图标、编辑器等待、悬浮分组和 AI 流式兼容等修复见[官网完整记录](https://getquicker.net/V2/Versions)。

### 2.3.32 · 模型上下文、贴图右键与播放音量

- [AI 模型上下文设置](/v2/features/ai/services-and-models#model-capacity-2332)补充服务端容量识别、常见值选择、未知模型添加及手动上限的优先级。
- [贴图右键操作](/v2/features/screenshot/pin-window#pin-right-button-2332)说明局部显示开关、关闭后使用右键鼠标手势及账号同步；[截图与取字](/v2/features/screenshot/capture-pro#capture-response-2332)补充准备速度、重复识别复用和结果窗重新截图修复。
- [播放声音](/v2/xaction/modules/playsound)补充 0～4 音量倍率、静音和失真边界；[脚本接口](/v2/script-action/api/sys#sysplaysound)同步参数说明。
- **升级与回退**：[2.3.32 注意事项](/v2/migration/upgrade-and-rollback#model-capacity-and-sound-2332)说明旧客户端保存或同步 AI 设置的影响，以及音量倍率的最低版本要求。规则列表显示、外部程序路径查询和更新识别修复见[官网完整记录](https://getquicker.net/V2/Versions)。

### 2.3.31 · Windows ARM64、OCR 结果窗与录屏声音

- [安装说明](/v2/install/windows)新增 Windows ARM64 原生包入口；[更新与组件](/v2/install/update#arm64-update-2331)说明按架构选择主程序、OCR 和补全服务，及原生依赖限制。
- [OCR 结果窗](/v2/features/screenshot/ocr#结果窗)更新原生页面、独立原图校对、标准模型和方向检测重新识别流程；[多张贴图](/v2/features/screenshot/pin-window#pin-multi-select-2331)说明 Ctrl 点选与当前组全选。
- [桌面录屏](/v2/features/screenshot/screen-recording#recording-2331)说明新的系统声音范围、主音量与录音音量的区别，以及不支持时的回退。
- [AI 与 MCP](/v2/features/ai/mcp-and-external-agents#tool-budget-and-mcp-2331)补充每轮工具额度、上下文快捷设置和默认关闭的附加功能。
- [WebSocket 文件后处理](/v2/features/http-websocket#file-receive-actions)标注正式版本，补充文件复制、定位和一次复制多个文件的协议；[亮度浮层](/v2/features/displays-and-desktops#显示器)更新默认关闭规则。
- [步骤详情](/v2/xaction/concepts/edit-step-param#extra-assignment-summary-2331)补充额外赋值摘要；[子程序](/v2/xaction/modules/subprogram)注明跳过调试输出的修复。
- **升级与回退**：[2.3.31 注意事项](/v2/migration/upgrade-and-rollback#ocr-and-arm64-2331)说明录音范围、旧版保存 OCR 校对副本和设置的影响，以及更换架构前的备份与兼容检查。

### 2.3.30 · 窗口背景确认、跨动作录屏与文本指令整理

- [AI 窗口背景](/v2/features/ai-and-agent#window-context-2330)说明默认点击确认、三种本机关联方式，以及空白新对话的侧栏显示规则。
- [后台屏幕录制](/v2/xaction/modules/screen-recording#会话什么时候结束)补充跨动作运行控制、保存会话 ID、显式停止及脚本调用示例。
- [文本指令](/v2/features/triggers/text-commands#批量复制到其它场景)补充全局与场景互相复制、重复项处理、全局生效范围和场景分组管理。
- [贴图右下角缩放](/v2/features/screenshot/pin-window#pin-corner-zoom-2330)说明拖动、取消与适用状态；[脚本选中文件](/v2/script-action/api/selection#selected-files-2330)补充文件管理器兼容和剪贴板影响。
- [Mastercam](/v2/features/software-connections/software/mastercam)补充 2022 安装检测修复；搜索高亮、补全及其他修复见[官网完整记录](https://getquicker.net/V2/Versions)。
- **升级与回退**：[窗口背景和录屏注意事项](/v2/migration/upgrade-and-rollback#window-context-2330)说明旧版自动关联及偏好清除，以及后台录屏需显式停止的行为变化。

### 2.3.29 · 图片标签、标注快捷操作与步骤配置清理

- [图片、贴图与录屏管理](/v2/features/screenshot/media-history#图片与录屏历史管理)更新当前导航、图片标签、来源程序筛选、标签内新截图、文字识别及大图入口。
- [标注快捷操作](/v2/features/screenshot/capture-pro#annotation-copy-2329)补充 Shift 等宽高绘制和 Ctrl+D 复制标注。
- [AI 图片保存](/v2/features/ai/prompt-library-and-sessions#save-reply-image-2329)说明回复完成后的下载按钮及图片右键另存为。
- [动作历史与备份](/v2/features/action-history#backup-restore-2329)说明自动备份分类修复、按准确来源版本恢复和只读恢复限制。
- [步骤参数保存](/v2/xaction/concepts/edit-step-param#step-save-cleanup-2329)说明操作切换后的无效绑定清理范围；模块参数预览同步当前发布快照。
- **升级注意**：[步骤运行行为与回退](/v2/migration/upgrade-and-rollback#step-and-image-library-2329)列出残留参数停读、无意义输出停写及保存同步后的配置恢复边界，并说明图片标签的本机存储范围。

### 2.3.28 · 场景规则整理、动作引用与 MCP 接入

- [文本指令](/v2/features/triggers/text-commands#移动到父场景)补充批量复制粘贴、移动到父场景、重复项跳过及继承影响；指令引用的动作不会一起复制或移动。
- [动作面板](/v2/features/action-panel/usage#2328--定位最近动作与引用到助手)补充最近动作定位、场景动作列表复制 ID 和引用到侧边 AI 助手。
- [软件连接](/v2/features/software-connections/install-and-manage#2328--怎样判断版本兼容)按连接包声明判断兼容范围，补充 Mastercam 2022 包及验证边界，不将检测到的年度等同于已适配。
- [内置升级](/v2/install/update#2328--安装日志)补充安装日志位置和缓存复用说明。
- **升级注意**：[MCP 客户端接入同意](/v2/migration/upgrade-and-rollback#mcp-client-consent-2328)独立于完全控制，无人值守任务需先手动完成接入确认。
- AI 正文图片、对话排序、截图扩展热键、贴图定位及设计器撤销等修复见[官网完整记录](https://getquicker.net/V2/Versions)。

### 2.3.27 · AI 指令与记忆、状态迁移与响应超时

- [AI 使用](/v2/features/ai)现集中提供服务配置、助手操作与[AI 指令与记忆](/v2/features/ai/memory)专页；说明共享与本机范围、默认启用、整理、撤销、导入导出和隐私边界。
- [响应超时](/v2/features/ai/services-and-models#response-timeout-2327)：首次响应与输出间隔分别设置，持续流式输出不受固定总时长限制，压缩摘要沿用相同规则。
- [1.x 动作状态迁移](/v2/migration/from-v1#action-state-migration-2327)：按动作选择、对比新旧状态，覆盖前自动备份；已有 V2 状态的动作默认不选中。
- [窗口贴图](/v2/features/screenshot/pin-window#窗口贴图缩放)支持双击关闭和缩放右键菜单；截图、贴图与录屏补充工具提示。
- **升级与回退**：共享指令与记忆明文上传，本机内容不随账号同步；回退后保存 AI 设置会丢失新版超时配置。迁移旧状态会替换所选动作当前状态。请先阅读[本版注意事项](/v2/migration/upgrade-and-rollback#ai-memory-and-timeout-2327)及迁移页中的覆盖说明。
- 轮盘跨屏定位、亮度浮层等待、规则列表刷新、表达式兼容与子菜单显示等修复见[官网完整记录](https://getquicker.net/V2/Versions)。

### 2.3.26 · 长截图保存、通用标签与 AI 会话恢复

- [长截图直接保存](../v2/features/screenshot/long-capture.md#long-capture-save-2326)：采集工具栏增加保存按钮，`Ctrl` 点击使用系统“另存为”；取消或保存失败后保留拼接内容。
- [通用场景标签显示](../v2/features/action-panel/usage.md#common-scene-tab-2326)：可关闭通用标签常驻显示，默认开启，随账号同步；说明兜底显示与旧版使用边界。
- [AI 会话恢复与图片原图](/v2/features/ai/prompt-library-and-sessions#session-recovery-2326)：暂存动作转正后原聊天可继续，失效模型引用尝试恢复，图片附件使用系统查看器打开原图；访问权限与冲突检查仍保留。
- [暂存动作悬浮](../v2/features/action-panel/action-drafts.md#float-saved-draft-2326)：修复编辑器保存后仍无法悬浮，说明首次保存及使用已保存内容的边界。（[#634](https://github.com/QuickerOrg/Quicker2-issues/issues/634)）
- 面板触发键名称完整显示、内嵌网页子框架桥接、React 界面取消结果和亮度浮层闪烁等修复，见[官网完整版本记录](https://getquicker.net/V2/Versions)。（[#636](https://github.com/QuickerOrg/Quicker2-issues/issues/636)、[#633](https://github.com/QuickerOrg/Quicker2-issues/issues/633)、[#609](https://github.com/QuickerOrg/Quicker2-issues/issues/609)）

### 2.3.25 · 截图现场、尺寸约束与 AI 编辑

- [截图现场与选区恢复](../v2/features/screenshot/capture-pro.md#capture-history-2325)：逗号/句号浏览截图现场，N / M 在当前画面恢复选区；说明完整底图的本机保存范围、容量与关闭方式。
- [尺寸与比例约束](../v2/features/screenshot/capture-pro.md#capture-size-2325)：选区可保持固定像素尺寸或比例，并随历史恢复尺寸模式；补充取色格式记忆、撤销按钮右键重做和贴图组显隐动作。
- [AI 在线图库](/v2/features/ai-and-agent#icons-and-editing-2325)可由助手搜索或打开候选窗口选择；[设计器助手](../v2/xaction/concepts/xaction-editor.md#designer-configuration-2325)可编辑动作菜单、运行选项和关联配置，冲突时可覆盖或放弃，检查后仍需保存。
- [Quicker操作](../v2/xaction/modules/system/quickeroperations.md#management-2325)补充指定设置页和悬浮分组管理入口；[SOLIDWORKS 软件连接](../v2/features/software-connections/software/solidworks.md)兼容范围扩展到 2018–2026，并说明真机验证边界。
- **升级与回退**：完整底图可能包含选区外的敏感内容；旧版保存可能清除新版尺寸模式与取色格式。请先阅读[本版注意事项](../v2/migration/upgrade-and-rollback.md#capture-and-ai-2325)。

### 2.3.24 · 贴图交互、脚本文本工具与步骤参数

- [贴图自动折叠、复制与缩放](/v2/features/screenshot/pin-window#pin-interaction-2324)：默认关闭的逐张自动折叠、复制按钮双击成功后关闭、文字优先复制与鼠标锚点缩放。
- [脚本文本工具](../v2/script-action/tutorials/text-tools.md)：输入框及表单可使用内置和自定义工具，说明全文/选区替换、取消和停止边界。
- [交互截图](../v2/xaction/modules/image/screen-capture-pro.md#参数说明)的“操作”支持变量输入；[鼠标输入](../v2/xaction/modules/basic/mouse.md#通用参数)、[运行脚本](../v2/xaction/modules/basic/runscript.md#参数说明)等步骤补齐实际生效参数的配置入口。（[#626](https://github.com/QuickerOrg/Quicker2-issues/issues/626)）
- 场景禁用轮盘菜单或手势后不再拦截原生拖拽，AI 编辑动作时改善参数与文本保留；完整修复记录见[官网版本记录](https://getquicker.net/v2/versions)。（[#628](https://github.com/QuickerOrg/Quicker2-issues/issues/628)）
- **升级与回退**：浏览器步骤保存会清理不适用的元素选择器，旧版保存本地库可能丢弃自动折叠偏好；详见[本版注意事项](../v2/migration/upgrade-and-rollback.md#pin-and-step-inputs-2324)。

### 2.3.23 · 脚本 .NET、截图布局与文件收发

- [脚本动作](../v2/script-action/language.md)开放 .NET 类型，方法修饰符可自动忽略；[安全说明](../v2/script-action/security.md)同步调整为当前执行权限和停止边界。
- [截图工具栏](../v2/features/screenshot/capture-pro.md#toolbar-layout-2323)统一整理更多菜单，保存后立即刷新当前普通截图；恢复默认可正确保存，指定贴图组可重新显示全部未关闭贴图。
- [WebSocket 文件接收目录](../v2/features/http-websocket.md#receive-directory-2323)可按本机设置，连续接收合并通知，发送二进制文件显示进度。
- [AI 工具结果与草稿确认](/v2/features/ai-and-agent#tool-results-2323)说明检查、保存和设置跳转的结果，以及草稿外观修改的确认范围。
- 修复快捷键截图下拉框提前收起、OCR 小窗滚动、悬浮分组打开、轮盘边界滚轮和 AI 参数初始化卡死等问题；调整滑块数字框宽度，并修正 V2 帮助入口。（[#606](https://github.com/QuickerOrg/Quicker2-issues/issues/606)、[#623](https://github.com/QuickerOrg/Quicker2-issues/issues/623)）完整记录见[官网版本记录](https://getquicker.net/v2/versions)。
- **升级与回退**：安装和导入的脚本不再逐项确认能力；新 .NET 调用可能无法在旧版运行，早期 AI 配置读取路径退役。请先阅读[本版注意事项](../v2/migration/upgrade-and-rollback.md#script-and-settings-2323)。

### 2.3.22 · 截图工具栏、脚本编辑与 AI 工具

- [截图工具栏布局](/v2/features/screenshot/capture-pro#toolbar-layout-2322)：在设置中调整顺序、主栏与更多菜单、分组和默认项，随账号同步；保存后对新开的截图和贴图生效。
- [贴图组与图片预览](/v2/features/screenshot/pin-window#pin-groups-2322)：快捷切组、调整组顺序及创建指定组切换动作；预览栏可拖动调整宽度。组和图片仍只保存在本机。
- [OCR 识别与选字](/v2/features/screenshot/ocr#ocr-selection-2322)：优先使用已安装的中文识别引擎，改善逐字选字及本地失败后的提示。
- [脚本编辑器](/v2/script-action/editor#source-search-2322)支持查找、替换和代码折叠；[多字段表单](/v2/xaction/modules/form#slider-buttons-2322)的滑块增加步进按钮。（[#606](https://github.com/QuickerOrg/Quicker2-issues/issues/606)）
- [AI 来源动作与用量](/v2/features/ai-and-agent#source-and-usage-2322)：按权限编辑来源组合动作，分析运行记录；统计动作调用和模型测试的用量。（[#613](https://github.com/QuickerOrg/Quicker2-issues/issues/613)）
- [CorelDRAW 连接](/v2/features/software-connections/software/coreldraw#catalogs-2322)：补充原生命令和自动化 API 目录、模板使用限制及旧版 x64 兼容范围。
- [自定义 MCP 升级](/v2/features/ai/mcp-and-external-agents#自定义-mcp-集成的写入方式)：移除 `quicker_eval`，读取改用专用工具；停止运行和合并预览使用独立工具。同步及回退边界见[升级与回退](/v2/migration/upgrade-and-rollback#toolbar-and-mcp-2322)。
- 修复贴图 Ctrl 拖出无法置入 Photoshop、工作台空会话、搜索说明过长和摘要恢复等问题。（[#611](https://github.com/QuickerOrg/Quicker2-issues/issues/611)、[#620](https://github.com/QuickerOrg/Quicker2-issues/issues/620)、[#621](https://github.com/QuickerOrg/Quicker2-issues/issues/621)、[#608](https://github.com/QuickerOrg/Quicker2-issues/issues/608)）完整记录见[官网版本记录](https://getquicker.net/v2/versions)。

### 2.3.20 · 截图同步、气泡标注与助手图标

- [截图复制与同步](/v2/features/screenshot/capture-pro#capture-copy-and-sync-2320)：复制时可附带 PNG 文件，Ctrl 点击保存打开系统“另存为”；截图操作偏好和全局快捷键随账号同步，目录与 HDR 等设备设置仍保留在本机。
- [气泡与连续标注](/v2/features/screenshot/capture-pro#annotation-tools-2320)：调整气泡文字、边框、底色及尖角，使用方形和白色描边序号；尺寸线按上一条比例预填，铅笔按 Shift 连续点击连线。（[#605](https://github.com/QuickerOrg/Quicker2-issues/issues/605)）
- [助手图标与执行详情](/v2/features/ai-and-agent#icons-and-tool-details-2320)：为所选动作生成并应用图标，导入 PNG、JPEG 和 SVG；按结果、输入和调用记录查看详情。补充离线图标的使用边界。
- [本地 OCR 空闲保活](/v2/features/screenshot/ocr#local-ocr-keepalive-2320)：未配置时默认 5 分钟退出，0 表示常驻，已有值保留；[亮度快捷操作](/v2/features/displays-and-desktops#显示器)默认显示浮层。
- [升级与回退](/v2/migration/upgrade-and-rollback#capture-sync-and-icons-2320)：首次导入、旧客户端同步截图快捷键、标注样式及 SVG 外链兼容注意事项。
- 修复窗口贴图按 R 恢复报错、Windows 应用内部进程查找和问问 AI 多窗口目标跟随等问题。（[#607](https://github.com/QuickerOrg/Quicker2-issues/issues/607)、[#603](https://github.com/QuickerOrg/Quicker2-issues/issues/603)）完整记录见[官网版本记录](https://getquicker.net/v2/versions)。

### 2.3.19 · 截图标注与 AI 窗口背景

- [Quicker 截图的新标注工具](/v2/features/screenshot/capture-pro#annotation-tools-2319)：尺寸、角度、引出线与局部放大；更新工具分组、数字键说明及截图 AI 的当前快捷键。[全局快捷键](/v2/features/screenshot/capture-pro#capture-name-and-hotkey-2319)可直接打开截图，2.3.19 仅本机生效，2.3.20 起随账号同步。
- [AI 窗口背景与欢迎示例](/v2/features/ai-and-agent#window-context-2319)：核对来源、重新读取或取消背景，先显示问问 AI 窗口再补入选区；说明路径、网址及选中文字随提问发送的范围。
- [AI 服务可稍后补全](/v2/features/ai/services-and-models#incomplete-connections-2319)：保存未完成连接、区分不可用与保存失败，不影响其他有效服务。
- [文本变量](/v2/xaction/concepts/variables#2319--文本变量的空默认值)统一使用空字符串作为缺省初值；表达式可[获取动作数据目录](/v2/xaction/concepts/standard#expression-action-data-directory)，基础绘图类型兼容问题已修复。
- [升级与回退](/v2/migration/upgrade-and-rollback#preferences-and-ai-2319)：说明旧版保存截图偏好、按键动作页显示选择、AI 背景及不完整服务时的影响。

### 2.3.18 · 截图多选、工作台做事与表达式兼容

- [截图确认与外观记忆](/v2/features/screenshot/capture-pro#capture-confirm-actions)：确认后组合执行复制、自动保存、贴图和运行动作；图钉复制与各项外观记忆分别控制。[识字浮层](/v2/features/screenshot/ocr#open-full-ocr)可带着已编辑文字打开完整 OCR 窗口。
- [让工作台直接帮忙做事](/v2/features/ai-and-agent#desktop-tasks-2318)：查找本机文件和程序、执行一次性操作，说明目标窗口、批准和自定义 MCP 写入方式。
- [悬浮缩放](/v2/features/floating-actions#调整按钮大小)与[侧栏拖放](/v2/features/action-panel/usage#sidebar-shortcut-drag)：拖动右下角缩放悬浮按钮或整组，在面板侧栏排序和放置动作；[文字图标](/v2/xaction/concepts/use-icon-in-actions#2317--编辑动作的文字图标)支持手动换行。
- [升级与回退](/v2/migration/upgrade-and-rollback#capture-preferences-2318)：截图偏好回退后再次保存会丢失新版选项；旧表达式引擎已移除，直接调用其程序集的脚本需调整。同步修正排障和迁移页中已过时的开关指引。
- 修复 DeepSeek 思考模式的历史回传、规则编辑重复、轮盘悬停展开、JSON 数值运算、截图阴影及面板留白等问题。完整版本说明见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.3.17 · 问问 AI、场景合并与截图

- [问问 AI](/v2/features/ai-and-agent#2317--问问-ai-入口与文件操作)：从搜索、选中文本工具条及图片、文件菜单提问，在独立小窗继续对话；说明文件操作的确认与备份提示。
- [合并显示父子场景动作](/v2/features/action-panel/usage#2317--合并显示父子场景动作)：在新面板中按来源连续显示相关场景动作，默认关闭，原场景数据不移动。
- [编辑文字图标](/v2/xaction/concepts/use-icon-in-actions#2317--编辑动作的文字图标)：设置文字、字体、颜色和背景；在线分享时转换为图片，旧版直接导入原始动作有兼容限制。
- [HDR 截图颜色校正](/v2/features/screenshot/capture-pro#2317--hdr-截图颜色校正实验性)：为 HDR 屏幕提供默认关闭的实验选项，说明适用入口与回落情况。
- [升级与回退](/v2/migration/upgrade-and-rollback#2317--相关场景显示与文字图标)：说明旧版对面板合并设置及原始文字图标的兼容范围。
- 完整修复记录见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.3.15 · 截图 AI、会话目录与分卷更新

- [截图 AI 提问](/v2/features/screenshot/capture-pro#2315--截图-ai-提问)：点击 AI 按钮或按 `i`，选择模型并发送截图问题；用 `/` 选择历史问题和示例，说明窗口标题与进程名随请求发送的范围。
- [会话独立工作目录与文件操作](/v2/features/ai/prompt-library-and-sessions#2315--会话独立工作目录与文件操作)：空闲会话可换目录并保留历史，后台任务沿用启动目录；回复文件链接提供打开、复制、另存和附件操作，话题可标记未读，处理过程可整体折叠。
- [分卷下载与缓存复用](/v2/install/update#2315--分卷下载与缓存复用)：复用校验通过的安装文件，准备失败时回退完整包，说明首次更新及手动安装边界。
- [升级与回退](/v2/migration/upgrade-and-rollback#2315--会话目录与截图-ai-历史)：回退旧版可能无法接续新版会话上下文，保存本机状态可能清除截图问题历史，需提前保留重要内容。
- 修复动作预览中无法向 AI 提问分析内容、悬浮分组失去置顶后点击不能恢复的问题；改进 AI 服务启停和模型提示，服务设置保存失败时恢复原开关状态。完整修复记录见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.3.14 · 模型能力与用途分配

- [服务与模型设置](/v2/features/ai/services-and-models#服务连接与模型分开管理)补充助手允许选择工具调用能力未知的模型、明确不支持时仍不可选，以及模型旁的用途分配入口。

### 2.3.13 · 动作数据目录、桌面 AI 与存储调整

- [动作数据文件夹](/v2/xaction/concepts/standard#动作数据文件夹)：说明设计目的、组合动作与脚本入口、创建目录、适用场景、分享和备份边界，以及删除时回收和手动恢复。补充[获取系统或动作信息](/v2/xaction/modules/getsysinfo)的新输出。（[#594](https://github.com/QuickerOrg/Quicker2-issues/issues/594)）
- [交互截图单次参数与结束方式](/v2/xaction/modules/screen-capture-pro#2313--单次截图参数与结束方式)：本次鼠标指针、确认快存模板和 PNG/JPEG 格式，按实际出口处理后续步骤；[自定义工具栏](/v2/features/screenshot/toolbar-script)改用独立编辑窗口，并修复图片图标黑块。
- [桌面 AI 与 MCP 接入](/v2/features/ai/mcp-and-external-agents#2313--桌面入口与-mcp-接入)：统一桌面预览、编辑和分享确认，说明当前会话输入历史及回复保存重试；MCP 提供 AI 自动配置、HTTP 和 stdio 三种接入指引。
- [检查和下载依赖](/v2/xaction/modules/dependencycheck)：新包写入应用数据目录，继续识别旧包，后续步骤应使用实际输出路径。[清理旧浏览器数据副本](/v2/features/tools#清理旧浏览器数据副本)说明浏览器按目录迁移后的清理入口与限制。
- [升级与回退](/v2/migration/upgrade-and-rollback#2313--动作文件与浏览器数据)：动作文件不包含在内置备份中；浏览器新旧副本独立变化，回退前需手动备份，清理旧副本不经过回收站。
- 修复远程文件账号候选列表刷新、AutoCAD 连接依赖加载、带引号匿名成员名称的表达式兼容，以及部分输入、焦点和快捷键异常，并缩小安装包。完整条目见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.3.11 · 变量读写检索与标注样式

- [调试报告](/v2/xaction/concepts/debug#variable-access-2311)补充作用域、变量名和读取／赋值筛选、步骤参数定位，以及表达式引用不保证实际读取的限制。
- [助手输入与历史编辑](/v2/features/ai/prompt-library-and-sessions#markdown-input-2311)补充 Markdown 输入、发送与换行按键，以及历史消息附件的归属。
- [标注样式](/v2/features/screenshot/capture-pro#annotation-style-2311)补充各工具独立记忆的阴影、矩形与椭圆线型；[回退说明](/v2/migration/upgrade-and-rollback#annotation-style-2311)补充旧版保存本机工具样式的影响。

### 2.3.9 · AI 动作编写、截图撕边与录屏操作

- [AI 编写、搜索与管理动作](/v2/features/ai-and-agent#239--编写搜索与管理动作)：工作台与 MCP 支持脚本动作和常用基础动作，按需求选择类型，扩展搜索排序、行内运行编辑、复制、引用查询和历史恢复；明确保存冲突和真实试跑的边界。
- [截图撕边](/v2/features/screenshot/capture-pro#239--截图撕边)：选择作用边、深度和齿宽，与边框和阴影组合；外观参数分开调整，窗口吸附按可见边框和圆角裁切。（[需求反馈](https://getquicker.net/QA/Question/42473)）
- [录屏指针与预览删除](/v2/xaction/modules/screen-recording-ui#239--鼠标指针与预览删除)：录制中切换鼠标指针、在预览中放弃本次录制；删除失败保留预览，已另存文件不受影响。
- [升级与回退](/v2/migration/upgrade-and-rollback#239--截图外观与录屏默认提示)：首次录屏默认显示点击与滚轮，旧选择保留；回退旧版并保存截图设置会清除撕边偏好，截图文件不受影响。
- 恢复动作面板“粘贴为链接动作”，加载场景时切回动作面板；修复 React 表单保存与回车提交、后台朗读失败无提示等问题。完整修复见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.3.8 · 动作隐藏、远程目录删除与表达式兼容

- [隐藏不常用动作](/v2/features/action-panel/usage#238--隐藏不常用动作)：分别从最近使用 / 最近活动及动作搜索中隐藏，在动作管理中恢复；设置随账号同步，不影响快捷键等运行入口。
- [远程目录删除](/v2/xaction/modules/remotefile#238--删除目录)：支持 WebDAV 和 S3，默认只删空目录，递归删除前需确认范围。（[#588](https://github.com/QuickerOrg/Quicker2-issues/issues/588)）
- [动作信息表达式](/v2/xaction/concepts/expression-adv#237--读取动作的只读信息)：改用 `_context.ActionIcon`、`_context.ActionTitle`、`_context.ActionDescription`，已有 `_context.Action.Icon` 等写法需手动调整。
- [升级与回退](/v2/migration/upgrade-and-rollback#238--动作隐藏与远程目录删除)：旧设备不应用隐藏设置，也不能运行新的目录删除操作；需要这些能力时请先升级对应设备。
- AI 对话显示当前模型，发送消息后收起脚本最近运行卡片；脚本编辑器“最小化运行”等待 2.5 秒后开始。完整修复见[官网版本记录](https://getquicker.net/V2/Versions)。

<a id="开发中--api-配置贴图主题与动作信息" />

### 2.3.7 · AI 保存、API 配置与贴图主题

以下说明依据 2.3.7 发布快照。使用 2.3.6 或更早版本时，仍按对应旧版说明操作。

- [API 配置弹窗](/v2/features/ai/services-and-models#237--api-配置弹窗)：在对话内添加服务与模型，区分自动保存、能力测试和对话模型选择，不再隐式填入默认模型或改写模型分配。
- [模型不可用与 Claude 授权](/v2/features/ai/mcp-and-external-agents#237--api-配置与外部助手授权)：按停用、凭据和工具能力分别排查，Claude 同一安装布局的版本/构建可复用 MCP 同意。
- [纯文本与主题](/v2/xaction/modules/pinimage#237--纯文本与主题)：同步最新参数，说明纯文本不自动识别内容、自动来源的简化选项和旧颜色参数退役；原配色需重新检查。
- [只读动作信息](/v2/xaction/concepts/expression-adv#237--读取动作的只读信息)：用 `_context.Action` 读取 ID、标题、图标和说明，保留旧 ID/标题入口，不能修改或读取内部完整动作对象。
- [已有动作的保存流程](/v2/features/ai-and-agent#237--保存已有动作)：同一项目的聊天复用工作内容，保存按权限直接提交原动作；内容冲突时保留修改，新建动作仍需保留到场景。
- [升级与回退](/v2/migration/upgrade-and-rollback#237--贴图主题与-ai-保存)：检查停用的自定义颜色、明确选择 API 模型，并确认 AI 保存已生效的范围。
- 改善变量列表与输入法组字，统一内置图标配色，限制动作安装说明区域高度；完整修复条目见[官网版本记录](https://getquicker.net/V2/Versions)。

<a id="开发中--设置入口与步骤参数" />

### 2.3.6 · 设置入口与步骤参数

- [查找和修改设置](/v2/what's-new/tools-and-experience#查找和修改设置)：正在编辑单行输入时，点击桌面设置页空白处可移开焦点并提交。
- [设置助手范围](/v2/features/ai-and-agent#236--统一设置入口与助手范围)：统一使用桌面已开放的项目，服务连接及远程文件账号列表只读，设置卡片点击后才打开页面。
- [旧参数与子程序接口](/v2/xaction/concepts/edit-step-param#236--旧参数与子程序接口)：确认编辑时清理已删除的接口；区分普通参数键名大小写兼容与子程序准确名称匹配，不批量清理其他动作。
- 创建场景提示菜单可对当前程序或所有程序关闭提示；设置页面卡顿、变量菜单「创建变量」图标等修复见[官网版本记录](https://getquicker.net/V2/Versions)。

<a id="开发中--手动内存回收结果" />

- [手动内存回收结果](/v2/features/tools#236--查看手动内存回收结果)：用 Ctrl + 右键设置按钮查看前后托管内存，区分该数值与进程总占用。

### 2.3.5 · 完全控制、贴图与更新流程

- [完全控制与工具恢复](/v2/features/ai-and-agent#235--完全控制与工具恢复)：已启用的工具直接执行，MCP 继承全局完全控制；需要逐次确认时改用「请求批准」。普通工具错误可修正后继续尝试。
- [AI 自动保存与密钥更换](/v2/features/ai/services-and-models#235--自动保存与密钥更换)：离开编辑控件或切换服务时自动保存，明确说明更换、取消更换和清除 API Key 的操作。
- [文字与 HTML 贴图](/v2/xaction/modules/pinimage#235--文字与-html-贴图)：改善文字生成速度、深色配色和透明背景；HTML 统一静态离线渲染，依赖网络或脚本的内容需先转换。
- [应用内更新](/v2/install/update#应用内更新)：更新包保留原名及下载文件，修复等待退出的权限问题，并说明文件占用状态的处理。
- [诊断报告进度](/v2/features/tools#235--诊断报告进度)：说明压缩、上传进度与预计时间，以及最终成功状态的判断。

### 2.3.4 · 对话模型、脚本助手与 MSI 更新

- [会话模型与恢复](/v2/features/ai/prompt-library-and-sessions#234--会话模型与恢复)：对话独立保存模型，新对话复用最近选择；说明不可用模型与压缩失败的处理。
- [批量修改设置与触发规则](/v2/features/ai-and-agent#234--批量修改设置与触发规则)：提交前复核当前值，检查逐项结果，部分保存不会自动回滚。
- [外部助手恢复编辑副本](/v2/features/action-panel/action-drafts#234--外部助手恢复编辑副本)：先保全内容，以当前已保存动作作为恢复基础。
- [脚本提示词加载方式](/v2/script-action/assistant#234--提示词加载方式)：完整或按需加载（实验），本机保存，新会话生效；[最近运行卡片](/v2/script-action/assistant#234--收起最近运行卡片)可关闭。
- [MSI 更新模式](/v2/install/update#应用内更新)：展示安装进度，取消或失败时尝试恢复原版本；[诊断报告](/v2/features/tools#收集诊断报告)改用进程快照，报告 ZIP 不加密。
- [面板空白处创建与粘贴](/v2/features/action-panel/usage#234--在空白处创建和粘贴)、[OpenCode 连接](/v2/features/ai/services-and-models#234--opencode-连接兼容)与[语音识别账号说明](/v2/xaction/modules/recordsound)已更新。表达式 LINQ 结果类型、深色悬浮动作闪白及文字图标等修复见[官网版本记录](https://getquicker.net/v2/versions)。

<a id="开发中--诊断脚本排查与暂存权限" />

### 2.3.3 · 诊断报告、本地补全测试与工具菜单

- [工具菜单](/v2/features/action-panel/usage#工具菜单)按更新与组件、数据管理、诊断与修复、开发与导出分组；原来的工具入口请到对应子菜单中查找，例如「动作运行与触发记录」「当前场景诊断」在「诊断与修复」下。
- [收集诊断报告](/v2/features/tools#收集诊断报告)：说明完整进程内存与日志的采集、同意上传、报告编号，以及上传失败后的 ZIP 重传。自我诊断提示不会自动上传。
- [测试本地补全](/v2/features/tools#测试本地补全)：检查实际组件路径，用独立服务验证启动、补全和表达式诊断；测试不会改变设置或自动开启本地补全。本地补全组件独立于主程序安装包，安装版遇到补全连接失败时先将组件更新到 0.1.5。
- [脚本错误与运行分析](/v2/script-action/assistant#引用错误与运行分析)：区分引用诊断、分析已有记录与用户点击后真实执行的“运行并分析”。AI 不会自行运行脚本。
- [回答助手的问题](/v2/features/ai-and-agent#回答助手的问题)：窗口内单选点击确认并前进，最后一题可提交全部答案；多选与自由输入的确认方式另有说明。
- [分享暂存动作的编辑权限](/v2/features/action-panel/action-drafts#编辑分享动作的暂存项)：读取真实来源内容、保留只读和禁止再分享限制；来源失败时不以空内容代替。
- [悬浮分组菜单](/v2/features/floating-actions#分组菜单入口调整)：进程绑定和窗口跟随集中到同一子菜单，单成员菜单精简显示选项。
- [单击 Ctrl 弹出面板](/v2/features/triggers#单击-ctrl-弹出面板)：将对应开关移到黑名单页，说明程序黑名单、全屏禁用和面板全局快捷键的区别。
- [远程文件路径与结果](/v2/xaction/modules/remotefile#路径与批处理结果)：同步最新导出的参数说明，补充根目录相对路径、完整目标文件名、目录传输与批处理结果判断；这是对已有操作的澄清。

### 2.3.2 · 窗口助手、键盘黑名单与布局改进

- [窗口助手](/v2/features/ai-and-agent#232--窗口助手)：设置 / 场景助手开放附件与截图；设计器、脚本、设置 / 场景助手可继续历史会话、改名、归档或删除。载入历史不会回退当前动作和设置。
- [服务商与模型分配](/v2/features/ai/services-and-models#232--服务商与模型分配)：重整设置入口，管理模型能力、探测或手动确认，并调整各任务场景的候选顺序。
- [键盘触发黑名单](/v2/features/triggers#程序黑名单与全屏禁用)：动作快捷键、按键双击、热键联动可分别选择遵循全局黑名单和全屏禁用，新增开关默认关闭。
- [悬浮分组](/v2/features/floating-actions#保存备份与恢复)：默认启用分组；异常旧布局可从空布局继续，首次保存前备份原文件。
- [外部文件拖放](/v2/features/action-panel/usage#232--外部文件拖放)：改善跨权限拖放创建动作；流式布局支持多文件，自由格子仅接收空格中的单文件。
- [多圈轮盘](/v2/features/triggers/circle-menu#232--轮盘基准尺寸)：按两圈基准说明尺寸，更多圈自动缩放，同次弹出切换来源保持统一尺度。
- [设置多词搜索](/v2/features/settings#232--按路径组合搜索词)：用分类路径和选项标题组合定位，例如「黑名单 快捷键」。

- 补充[管理员启动与输出捕获限制](/v2/xaction/modules/run#限制与排障)，更新模块参数目录；升级、同步和回退边界见[升级与回退](/v2/migration/upgrade-and-rollback#232-键盘黑名单与悬浮分组)。

### 2.3.1 · AI 助手附件、按账号存放与暂存文件

- [AI 本机数据按账号存放](/v2/features/account-and-sync#ai-本机数据按账号存放)：AI 配置、会话、动作日志和运行历史改为按账号存放；升级后首个启动的账号接收旧数据副本。多账号用户请先看[升级与回退](/v2/migration/upgrade-and-rollback#231-ai-数据按账号存放与密钥同步)，确认要保留旧数据的账号和回退影响。
- [在设备间同步 API 密钥](/v2/features/ai/services-and-models#在设备间同步-api-密钥)：可选同步 API 密钥和自定义请求头，默认关闭；开启后会上传到 Quicker 服务器。建议所有设备升级后再启用。
- [组合动作与脚本动作的 AI 助手](/v2/features/ai-and-agent#模型附件与提问)：按对话选择模型和推理强度，添加或粘贴附件、截图与选择窗口，逐题回答助手提问；[脚本助手](/v2/script-action/assistant#先确认需求再修改)新建脚本或新增行为前先确认需求。开启完全控制时可[直接写回原动作](/v2/features/ai-and-agent#动作保存与对话入口)，新对话可一键引用最近修改的动作。
- [本机动作暂存区](/v2/features/action-panel/action-drafts#从文件导入与导出)支持从文件导入、导出动作，以及[手动备份和版本说明](/v2/features/action-panel/action-drafts#手动备份和版本说明)；点击 **＋** 先选择创建组合动作或脚本动作。
- [自定义操作窗](/v2/xaction/modules/custompanel#运行时编辑操作窗定义)新增「编辑操作窗定义」「按定义显示操作窗」，可在动作运行时打开设计器并按返回的定义显示窗口。
- [检查路径/获取文件信息](/v2/xaction/modules/checkpathexists#区分路径不存在与查询失败)可选择查询失败后继续，需先检查是否成功和是否存在。
- 截图与贴图：[截图内选字与全文编辑](/v2/features/screenshot/ocr#截图内选字与全文编辑)、[序号旁的文字说明](/v2/features/screenshot/capture-pro#序号旁的文字说明)、改版的[图片与录屏历史管理](/v2/features/screenshot/media-history#图片与录屏历史管理)，以及[窗口贴图缩放](/v2/features/screenshot/pin-window#窗口贴图缩放)。
- [设置搜索](/v2/features/settings#搜索并定位设置)按页面组织结果并定位到选项；[窗口检查器](/v2/features/tools#查看控件树与取消选择)支持展开全部、展开分支和刷新节点，控件选择器可按 `Esc` 取消。
- [轮盘设置页](/v2/features/triggers/circle-menu#在设置中选择和编辑位置)单击只选中位置，双击或 `F2` 再编辑；[文本指令](/v2/features/triggers/text-commands#多条指令同时匹配)恢复较长指令优先匹配；[选择操作类型](/v2/features/triggers#选择操作类型)恢复为多级菜单。
- [完整分享窗口](/v2/features/action-sharing#如何选择发布格式)新分享和更新时默认勾选兼容发布格式。WebDAV 目录查询与 301 跳转、长步骤编辑窗顶部出屏、Everything 修改时间排序等修复见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.3.0 · 脚本动作与截图/设置 AI

- 新增 [脚本动作](/v2/script-action)：用 C# 语法编写动作，通过内置 API 处理文本、文件、网络、窗口和键鼠，并可调用其他动作与公共子程序。编辑器支持 AI 辅助、代码检查、断点与单步调试、运行轨迹和变量变化查看；可最小化后延迟运行。安全与授权见 [脚本动作安全与授权](/v2/script-action/security)；回退注意见[升级与回退](/v2/migration/upgrade-and-rollback#230-脚本动作)。
- [设置与场景窗口中的 AI 助手](/v2/features/ai-and-agent#设置与场景窗口中的-ai-助手)：可用自然语言协助调整设置和触发规则。
- [内嵌子程序](/v2/xaction/concepts/subprogram#检查内嵌子程序的来源更新)支持从来源检查和应用更新，并可撤销、重做更新。
- [长截图自动滚动](/v2/features/screenshot/long-capture#长截图自动滚动)与速度调整；选区外增加采集状态提示。
- [二维码与条形码](/v2/features/screenshot/capture-pro#二维码与条形码)识别扩展为多种常见码制；自动预览优先快速显示，手动识别执行完整扫描。
- 选择操作类型时支持搜索和分类筛选（完整说明见[官网版本记录](https://getquicker.net/V2/Versions)）。

### 2.2.26 · 动作编辑 AI 分析、上下文菜单与入口整合

- [动作编辑窗口 AI](/v2/features/ai-and-agent#用-ai-编写和修改动作)支持「运行并分析」：可查看最近运行结果、定位失败步骤并分析运行问题。
- [上下文菜单](/v2/features/context-menu#挑选上下文菜单的内容)可按文本、图片、文件分别调整内置功能显隐；「管理关联动作」支持自动显示或手动挑选并调整顺序。
- [轮盘菜单](/v2/features/triggers/circle-menu#按-f2-编辑指向的动作)显示时可按 `F2` 编辑鼠标指向的动作（默认开启，可在轮盘设置中关闭）；已有 F2 子动作及 F2 重复触发设置优先。回退注意见[升级与回退](/v2/migration/upgrade-and-rollback#2226-轮盘-f2-编辑指向的动作)。
- 「动作管理」整合到 **设置 → 动作 → 全部动作**，「公共子程序管理」整合到 **设置 → 动作 → 公共子程序**；独立公共子程序窗口已移除。原「场景与动作」管理窗口更名为 **场景、动作与触发**。按键双击管理入口移至 **设置 → 功能快捷键**，原有数据沿用。入口说明见[动作面板](/v2/features/action-panel/usage#侧边栏快捷按钮)、[按键双击](/v2/features/triggers/key-double-click)。
- [AI 对话](/v2/features/ai/prompt-library-and-sessions#对话界面)合并展示同轮程序变更，支持撤销已记录完整快照的整轮修改，并保留新对话与输入草稿；粘贴附件与图片文字识别改为按需处理。
- 录屏鼠标点击提示改为中空圆环；旧 C# 脚本 `Marshal.GetActiveObject` 编译失败等修复见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.2.25 · 设置改版、设计器 AI 与截图增强

- [设置窗口](/v2/migration/upgrade-and-rollback#2225-设置窗口改版与本机界面状态)改为树形导航，支持搜索并定位具体设置项；选项修改通常立即生效，不再提供整页「应用／撤销」。找不到原位置时可用搜索；无效或尚未提交的输入会在离页时提示。
- [动作编辑窗口](/v2/features/ai-and-agent#在设计器内修改)在配置好 AI 参数后，可点右上角 AI 按钮或按 `Ctrl+J` 打开面板，用 AI 编写和修改当前动作。
- [动作面板](/v2/features/action-panel/usage#移动或复制动作)拖动动作时，悬停在场景标签上即可切换场景，便于跨场景整理。
- [Quicker 截图](/v2/features/screenshot/capture-pro#预选截图区域与快捷出口)所有操作均可使用预选截图区域；「框选即出图」和快速保存可同时选择复制到剪贴板、截图后贴图。
- [HTML 贴图](/v2/features/screenshot/pin-window#贴图窗口截图后)加强自动识别、剪贴板等来源的隔离，阻止其中的页面脚本；动作作者明确选择 HTML 模式时仍保留脚本能力。
- 分享更新列表找不到仅限 V2 的子程序（#553）、事件触发最低版本提示反复弹出（#552）等修复见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.2.24 · Quicker操作、自定义操作窗设计与 AI 对话

- [Quicker操作](/v2/xaction/modules/quickeroperations#获取最后打开编辑器的动作)新增「获取最后打开编辑器的动作」，可取得本次启动期间最近打开或重新激活编辑器的已安装动作 ID，便于接续编辑。使用该类型的动作需要 **2.2.24 或更高版本**，详见[升级注意](/v2/migration/upgrade-and-rollback#2224-获取最后打开编辑器的动作)。
- [自定义操作窗](/v2/xaction/modules/custompanel#可视化设计窗)可从步骤编辑窗口的「设计」按钮打开可视化设计窗，编辑按钮、分组和布局并实时预览；操作项定义使用变量或表达式时不可用。操作项编辑窗口按操作类型显示相关字段，路径可选文件，多行脚本更便于编辑。
- [AI 对话](/v2/features/ai/prompt-library-and-sessions#对话界面)支持选中文字后「添加到对话」作为引用；模型菜单可切换上下文窗口大小；侧栏可收起、展开并记住状态。
- 截图编号标注字体更清晰；修复轮盘菜单子动作扩展圈触发距离与命中优先级，以及长截图结束编辑、关闭贴图后残留窗口或占用内存的问题。完整改动见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.2.23 · 浏览器通用分享、侧边栏与贴图标题

- 分享动作可选[「浏览器通用」适用软件](/v2/features/action-sharing#适用软件与浏览器通用)，可在 Chrome、Edge、Firefox 等支持的浏览器动作页中找到同一动作；从浏览器通用场景分享时默认选此分类。更新已有分享时若原适用软件为非法值需重选，详见[升级注意](/v2/migration/upgrade-and-rollback#2223-分享适用软件与浏览器通用)。
- [主面板侧边栏快捷按钮](/v2/features/action-panel/usage#侧边栏快捷按钮)按可用高度显示更多，放不下的收进「更多」。
- [贴图窗口](/v2/features/screenshot/pin-window#贴图窗口截图后)标题不再随内容变化；图片标题改在窗口内（图片下方）显示。
- 步骤选中轮廓更清晰且保留底色；锁屏时悬浮分组不显示；托盘程序激活误报等多窗口的修复。完整改动见[官网版本记录](https://getquicker.net/V2/Versions)。

### 2.2.22 · 列表编辑、提示消息与长截图

- [管理和排序列表](/v2/xaction/modules/managelist#用子程序自定义添加和编辑)支持通过子程序自定义添加、编辑列表项，可用多字段表单处理复杂内容。使用该能力的动作需要 **2.2.22 或更高版本**，详见[升级注意](/v2/migration/upgrade-and-rollback#2222-列表项自定义子程序与提示消息默认设置)。
- [提示消息](/v2/xaction/modules/notify#默认位置与停留时间)可在「设置 → 模块功能选项」配置默认显示位置和停留时间，并随账号同步；步骤里单独指定的位置或时长仍优先。
- [表单多选列表](/v2/xaction/modules/form#多选列表已选标签图标)的已选标签会显示选项图标。
- [长截图](/v2/features/screenshot/long-capture#长截图编辑)支持「重来」；截图、贴图和录屏标注中 `Ctrl+Shift+Z` 改为重做，「清空全部标注」改用 `Shift+Delete`，详见[快捷键说明](/v2/features/screenshot/capture-pro#快捷键一览)。
- 主面板「最新动作」会包含在编辑器中打开查看过的动作；更多对话框可用 `Esc` 取消。完整改动见[官网版本记录](https://getquicker.net/V2/Versions)。
- 补充[列表自定义编辑的变量类型和表单示例](/v2/xaction/modules/managelist#用子程序自定义添加和编辑)、[键鼠脚本提示选项](/v2/xaction/modules/automationscript#提示选项)，以及[Agent 对话文件导入导出和步骤加入对话](/v2/features/ai-and-agent)。

### 2.2.21 · 代码补全与动作面板

- [代码补全服务](/v2/xaction/concepts/xaction-editor#代码补全服务)默认在线提供，也可在「设置 → 动作设计」安装本地组件。在线补全会向服务器发送编辑中的代码等信息，详见[升级注意](/v2/migration/upgrade-and-rollback#2221-代码补全服务)。
- [文本窗口](/v2/xaction/modules/showtext#记住上次位置和大小)可记住上次的位置和大小。
- [动作面板](/v2/features/action-panel/usage#复制后同时添加与删除关联)补充了复制后「同时添加到这里」及删除时查看场景关联位置的说明。

### 2.2.20 · 显示器、录屏与 AI

- 新增[显示器与虚拟桌面步骤](/v2/features/displays-and-desktops)及其参数说明。包含这些步骤的动作需要 **2.2.20 或更高版本**客户端，详见[升级注意](/v2/migration/upgrade-and-rollback#2220-显示器与虚拟桌面步骤)。
- 补充[子程序输入参数的代码语言与高级分组](/v2/xaction/modules/subprogram#输入参数)，以及[屏幕录制](/v2/xaction/modules/screen-recording-ui#参数说明)和[后台屏幕录制](/v2/xaction/modules/screen-recording#参数说明)的 FFmpeg 编码参数。
- 补充[AI 对话导入导出与侧边设计器](/v2/features/ai-and-agent)，以及[贴图窗口按 `Y` 切换阴影、右键菜单调整](/v2/features/screenshot/pin-window#移动模式)。

### 2.2.18 · 远程文件与工作区

- 补充[远程文件（WebDAV）步骤及本机账号限制](/v2/xaction)、[远程文件账号入口和 HTTP / WebSocket 设置迁移](/v2/features/software-connections)。跨设备或可能回退时，请先看[远程文件账号与 AI 助手工作区注意](/v2/migration/upgrade-and-rollback#2218-远程文件账号与-ai-助手工作区)。
- 补充[主面板自由格子边缘插队、工具菜单及未配置程序提示](/v2/features/action-panel/usage)、[软件桥接命令工具的动作拖放与 Photoshop 分类筛选](/v2/features/software-connections/command-tool)、[触发规则粘贴顺序与批量删除](/v2/features/triggers/advanced-mouse-triggers#规则列表筛选)。
- 补充[AI 助手正式版工作区选择、历史对话目录恢复和导出后打开文件夹](/v2/features/ai-and-agent)，以及[贴图穿透时从工具栏拖动与定位](/v2/features/screenshot/pin-window#贴图窗口截图后)。网络子程序、焦点切换和贴图工具栏等其他修复见官网完整记录。

### 2.2.17 · 贴图、录屏与运行记录

- 补充[贴图鼠标穿透及独立工具条](/v2/features/screenshot/pin-window#贴图窗口截图后)、[录屏预览焦点和播放速度](/v2/features/screenshot/capture-pro#结束方式)、[本机 FFmpeg 实时录屏](/v2/features/screenshot/capture-pro#截图-pro-设置页)。交互截图步骤框选后可直接截图、复制、贴图、保存或识别；完整改动见[官网版本记录](https://getquicker.net/V2/Versions)。
- 补充[提示消息保持 1 秒](/v2/xaction/modules/notify)、[Everything 通信接口替代服务](/v2/xaction/modules/everythingsearch)、[动作日志并入运行记录窗口](/v2/features/tools#动作运行与触发记录)。
- 补充[浏览器父场景归属的管理与同步](/v2/features/scenes#作为浏览器程序与父场景归属)、[Mastercam 第三方 FT 命令筛选](/v2/features/software-connections/software/mastercam)。选择窗口会跳过鼠标穿透覆盖层；Windows 应用拖放启动参数、显示菜单子程序生命周期等修复见[官网版本记录](https://getquicker.net/V2/Versions)。

## 早期版本补充归档（2.1.29–2.2.16）

为保持本页聚焦近期版本，**2.2.16 及更早（2.1.29–2.2.16）** 的文档补充已移至 [2.1–2.2 版本更新归档](./archive-2-1-2-2.md)。

本站只补充操作中会遇到的差异。软件各版本的完整改动和校验值始终以 [官网版本记录](https://getquicker.net/v2/versions)为准。
