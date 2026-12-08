# 组合动作模块文档维护

本目录用于将 Quicker 程序导出的当前模块定义与 1.x 使用说明合并为 2.0 文档。

## 内容边界

- `data/xaction/` 保存结构化模块数据（`catalog.json`、`modules/*.json`）。**参数事实只在这里。**
- `data/xaction/modules-index.ts` 供站点组件按 `moduleKey` 异步读取单个模块 JSON（由 sync 写入）。不要静态 import 整份 `catalog.json`。
- `docs/v2/xaction/modules/` 是用户页：正文手写；参数 UI 用一行组件挂上即可：

  ```md
  ## 当前模块定义

  <XActionModuleMeta moduleKey="sys:csscript" />
  ```

- 页面不需要再维护参数表，也不需要 `xaction-metadata` 标记 / `metadataHash`。
- 参数 UI：[`src/components/XActionModuleMeta`](../../src/components/XActionModuleMeta)。
- 页面身份以 `moduleKey` 和 `quickerDocKey` 为准。

## 同步新版本

`docs:xaction:sync` 的主要作用是**刷新 `data/xaction`**（以及新建缺页、迁入旧正文）。已有页面上的组件标签不会再被「参数表」覆盖。

同步器优先读取导出包的 `catalog.json`，保留参数原文、默认值类型、控制字段和结构化显示条件；仅在旧导出包没有 JSON 时兼容 Markdown 导入。有 JSON 但存在导出错误、数量不符或未知版本时停止同步，不回退到可能不完整的 Markdown。

Quicker 导出命令为 `Tools/docs/Export-StepMetadataDocs.ps1`，现在通过主仓 `Tools/dev/build.ps1` 隔离构建输出，并在全部导出测试成功后提供 `export-dir.txt`。输入参数的 `DefaultValue` 是运行时缺省值，`NewStepDefaultValue` 是新建步骤初始值，两者分别保存。`VisibleWhen` 按明确的字段 Key 判断，优先于旧的条件列表；页面不执行 `VisibleExpression`，无法判断的条件保持可见。

导出及站点数据省略为 `false` 的元数据标志、空说明、空条件列表和重复的字符串默认值文本（数值文本仍保留精度）。缺失标志按 `false`、缺失列表按空列表读取；模块的 `inputs` / `outputs` 数组仍保留。实际参数默认值 `false` / `0` 保留类型，新建步骤默认值的空字符串仍保留（可能用于覆盖运行时默认值）。差异报告按相同规则归一化旧数据，精简格式本身不算模块变更。

已有页面的人工标题、摘要和正文保留；`metadataGeneratedAt` 保留页面原始记录，当前参数导出时间以 `data/xaction/catalog.json` 的 `generatedAt` 为准。

首页只更新 `XActionLanding` 的统计数据，已有分类摘要保留。已有模块按 Key 查找页面，分类变化不导致跳过或搬动正文；新分类和 Key 改名造成的页面冲突会在写入前报错。同一导出包重复同步不会清空上次差异报告。校验器会比对总目录与单模块 JSON 的完整内容，并报告改名后遗留的数据文件。

```powershell
node tools/xaction-docs/sync.mjs `
  --generated "D:\path\to\Quicker模块文档_yyyyMMdd_HHmmss" `
  --legacy "D:\path\to\QuickerDocs\online\markdown\help"
```

增量同步（只刷新 `data/xaction`、更新已有模块页、为缺页写 stub）可以省略 `--legacy`，此时不会覆盖概念/教程正文：

```powershell
node tools/xaction-docs/sync.mjs --generated "D:\path\to\Quicker模块文档_yyyyMMdd_HHmmss"
```

从 Quicker 仓手动触发：Actions → **Docs xaction sync**（`check` 只对照漂移，`import` 向本仓开 PR，不推 `main`）。本仓 PR 会跑 `docs:xaction:check` / `docs:xaction:test`。

若要从旧标记迁移到「仅组件」：

```powershell
npm run docs:xaction:rewrite-meta
```

然后：

```powershell
npm run docs:xaction:check
npm run docs:xaction:test
npm run build
```

## 导出、同步与发布的分工

维护入口由本仓 `AGENTS.md` 的“组合动作模块文档”一节约定，再按本文执行。更新发布版本文档时，以已发布标签对应的源码快照为基线；是否重新导出由模块定义的变化和核对需要决定，不要求每次发布无条件重导出。

### Quicker 侧：从真实模块定义导出

`Tools/docs/Export-StepMetadataDocs.ps1` 是常规入口：设置 `STEP_METADATA_EXPORT_DIR`，通过 `Tools/dev/build.ps1 -Test` 执行 `StepMetadataDocumentExportTests`。其中的 `ExportStepMetadataDocuments` 创建真实的 `StepRunnerService`，由 `StepMetadataDocumentExportService` 读取注册模块并生成 `catalog.json`、模块 Markdown 等文件。

这里的测试既负责验证，也作为受控的导出入口。未设置 `STEP_METADATA_EXPORT_DIR` 时，该导出用例按未配置处理，不会在普通测试中自动生成文档。导出失败、模块为空或存在导出错误时不能继续同步；成功标记 `export-dir.txt` 指向本次导出目录，调用方以此定位输入。

若在已持有租约的独立工作树中直接调用构建脚本，应保留相同的环境变量与测试筛选，并传入自己的 `-LeaseToken`；这是常规入口的等价调用，不是另一套导出机制。

### 文档侧：导入事实数据，保留使用说明

`node tools/xaction-docs/sync.mjs --generated <导出目录>` 消费上一阶段的结果，刷新 `data/xaction/catalog.json`、`modules/*.json`、索引和 `changes.json`。内部测试模块 `sys:test` 会被过滤，因此程序导出数与用户文档模块数可能不同。

人工维护模块页的用法、示例、限制和排障；`<XActionModuleMeta moduleKey="…" />` 根据模块 Key 加载同步后的单模块 JSON，呈现参数和选项。页面原有 `metadataGeneratedAt` 不作为当前参数数据的新旧依据，当前导出时间以总目录的 `generatedAt` 为准。

同步后的 `docs:xaction:check` / `docs:xaction:test` 检查仓库数据与页面的一致性，不会自行读取最新 Quicker 源码；还需按本文要求完成站点构建。提交、推送以及发布均需相应授权。

### 云端入口与网站发布

Quicker 仓的 `Docs xaction sync` workflow 是上述本地导出、同步工具的可选云端封装：`check` 报告差异，`import` 创建文档 PR，不直接发布网站。本地维护可以完成相同的数据更新，不依赖该 workflow 运行。

文档变更进入 `main` 后，正式站由 Jenkins 构建并通过 MSDeploy 发布到 IIS；Cloudflare Pages 有独立构建。导出成功、同步成功、Git 提交成功和正式站生效是四个不同阶段，发布后仍需检查正式域名的实际页面。

## AI 维护流程

1. 参数变更：先看 `data/xaction/changes.json` 与对应 `modules/*.json`。
2. 用法/示例：只改模块页人工正文。
3. 页面上的 `<XActionModuleMeta />` 一般不用动；`moduleKey` 与 front matter 保持一致即可。

## 当前限制

- 旧版正文迁移不代表已逐项 2.0 实机验证。
- 删除/重命名模块需人工处理；工具只报告，不自动删页。
