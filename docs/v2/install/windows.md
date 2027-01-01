---
title: 安装 Quicker V2
description: 在 64 位 Windows 上下载并安装 Quicker V2，以及首次启动要注意的事项。
sidebar_position: 10
quickerDocKey: v2/install/windows
comments: true
---

# 安装 Quicker V2

从官网 **V2 页面**下载安装包，在受支持的 64 位 Windows 上安装。V2 与 1.x 使用不同的运行平台和数据目录，不能当成同一个程序的换皮升级，也**不能同时安装**。

## 系统要求

- **系统**：仅支持 [.NET 10 官方支持的 Windows](https://github.com/dotnet/core/blob/main/release-notes/10.0/supported-os.md)。Windows 7、8、8.1 不能安装。普通用户建议使用仍受支持的 Windows 11，并按电脑的处理器架构选择安装包。
- **架构**：提供 **x64** 和 **ARM64** 原生安装包。Intel/AMD 的普通 64 位电脑选 x64；Windows on ARM 电脑选 ARM64。32 位 Windows 不能安装或运行。
- **账号**：新用户需登录或注册云账号；已有本机离线账号可继续使用，见[账号与同步](/v2/features/account-and-sync#登录之后会发生什么)。

更细的运行时、Office/COM 位数和脚本兼容性见 [运行平台与兼容性](/v2/what's-new/platform-and-compatibility.md)。

## 下载和安装

1. 从[官网 V2 页面](https://getquicker.net/V2)下载安装器。安装器会按系统选择 x64 或 ARM64。Windows on ARM 电脑如果要手动安装，可从 [ARM64 版本记录](https://getquicker.net/V2/Versions?arch=arm64&platform=windows&framework=net10)下载完整 MSI。
2. 下载独立安装器 `.exe` 后，首次安装可点击 **一键安装Quicker及依赖组件**。若看到完整模式，请按[安装器说明](./installer.md)操作。下载完整 `.msi` 时，按向导完成安装。若提示缺少 [.NET 10 桌面运行时](https://dotnet.microsoft.com/download/dotnet/10.0)，选择与 Quicker 安装包相同架构的 x64 或 ARM64 桌面运行时，安装后再打开 Quicker。
3. 若 Windows SmartScreen 或浏览器拦截，先确认文件来自上述官网，再选择保留并继续。

**不要**从 [https://getquicker.net/Download](https://getquicker.net/Download) 下载。那个页面目前提供的是 Quicker **1.x**，不是 V2。

不要从不明镜像或转发网盘下载。本机若已安装 1.x，先按[从 V1 迁移](/v2/migration/from-v1.md)备份并卸载，再装 V2。安装完成后，可点击一键安装完成页上的 **启动 Quicker**，也可从开始菜单或桌面快捷方式启动。

## 首次启动

1. 启动 Quicker，按提示登录或注册云账号；已有本机离线账号可从账号选择窗口进入。
2. 默认用**鼠标中键**弹出面板。需要调整时，打开 **设置 → 面板、搜索与悬浮 → 弹出方式**。
3. 已登录账号若仍看到旧面板，按 [动作面板使用说明](/v2/features/action-panel/usage#启用新面板窗口) 切到新版主窗口。

接着看 [开始使用](/v2/getting-started.md)。要从 1.x 迁数据，先完成 1.x 同步和备份，再安装 V2，步骤见 [从 V1 迁移](/v2/migration/from-v1.md)。

## 后续更新与卸载

- 更新程序：见[更新 Quicker V2](./update.md)，其中包含内置升级流程和[安装日志位置](./update.md#2328--安装日志)。
- 卸载或重新安装：见[卸载 Quicker V2](./uninstall.md)，先确认是否需要保留本机数据。

## 限制与排障

- 看到“安装向导提前结束”：按[安装失败排查步骤](./troubleshooting.md)记录详细日志。
- 装不上：先核对 Windows 版本和是否为 64 位。1.x 能运行，不代表这台电脑能跑 V2。
- 装完打不开：确认没有用 32 位兼容方式启动，并查看是否被安全软件隔离。
- 1.x 与 V2 不能同时安装（浏览器扩展会冲突）。V2 不会把旧的 `quicker.db` 当作日常存储继续写入。
- 动作会在 Quicker 进程内加载 DLL、COM 或 Office 组件时，原生依赖也必须匹配当前 Quicker 进程的 x64 或 ARM64 架构；纯托管库还需兼容所用 .NET 版本。

## 相关链接

<RelatedDocs
  items={[
    {
      href: '/v2/getting-started',
      label: '开始使用',
      description: '面板、动作和第一条组合动作',
    },
    {
      href: "/v2/what's-new/platform-and-compatibility",
      label: '运行平台与兼容性',
      description: '.NET 10、x64 / ARM64 和组件架构',
    },
    {
      href: '/v2/migration/from-v1',
      label: '从 V1 迁移',
      description: '备份、验证顺序和只读旧动作',
    },
    {
      href: '/v2/troubleshooting',
      label: '常见问题',
      description: '启动、面板和动作排障',
    },
  ]}
/>

## 历史版本相关变化

以下为与本页相关的重要变化，当前用法以正文为准。

- [2.3.33](/release-notes#2333--录屏编辑ocr-模式与窗口滑动)：新用户使用云账号登录，已有本机离线账号可继续使用。
- [2.3.31](/release-notes#2331--windows-arm64ocr-结果窗与录屏声音)：提供 x64 与 ARM64 原生安装包。

更早记录与完整修复列表见[更新记录](/release-notes)。
