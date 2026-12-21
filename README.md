# docs.getquicker.net

**在线文档：<https://docs.getquicker.net>**

Quicker 文档站，使用 [Docusaurus](https://docusaurus.io/) 生成静态网站。

## 安装

```powershell
npm ci
```

## 本地开发

```powershell
npm run start
```

本地开发服务器默认运行在 `http://localhost:3000/`。

## 构建

```powershell
npm run build
```

构建产物输出到 `build/`。

提示框标题用 `:::caution[标题]`，结束标记 `:::` 单独占一行。演示语法时请用代码块或行内代码。

运行 `npm run build` 后会自动检查全部 HTML 页面。如果正文中仍显示提示框标记，构建会失败并列出对应页面。可用 `node tools/check-admonitions.mjs` 复查已有产物，检查器的回归测试已纳入 `npm run check:all`。

## 发布

正式域名由 Jenkins 任务 `docs.getquicker.net` 构建，并通过 MSDeploy 发布到 IIS；Cloudflare Pages 同时提供独立部署：

- GitHub 仓库：`QuickerOrg/docs.getquicker.net`
- 生产分支：`main`
- 构建命令：`npm run build`
- 构建输出目录：`build`
- 正式地址：`https://docs.getquicker.net`

推送到 `main` 后会触发 Jenkins 正式发布及 Cloudflare Pages 构建。正式站是否生效，以 Jenkins 构建结果及正式域名实际页面为准；不能用 Pages 预览成功替代正式站验证。

## 目录

- `docs/`: Markdown/MDX 文档内容。
- `src/`: Docusaurus 站点代码、主题覆盖和 React 组件。
- `static/`: 原样复制到构建输出的图片、下载文件等静态资源。
- `data/xaction/`: 组合动作模块的机器可读元数据，供同步器、校验器和 AI 使用。
- `tools/xaction-docs/`: 从 Quicker 导出结果同步和校验模块文档的工具。

组合动作文档更新后，除完整构建外还应运行：

```powershell
npm run docs:xaction:check
npm run docs:xaction:test
```

从 Quicker 当前模块表同步时，可省略 1.x `--legacy`：

```powershell
npm run docs:xaction:sync -- --generated "D:\path\to\Quicker模块文档_yyyyMMdd_HHmmss"
```

也可在 `QuickerOrg/Quicker` 的 Actions 里手动跑 **Docs xaction sync**。本仓相关 PR 会跑模块校验 workflow。

## 评论接入

每篇文档可在 frontmatter 中声明稳定的评论标识：

```md
---
quickerDocKey: v2/install/windows
comments: true
---
```

后续 QuickerWeb 提供评论挂载页后，在 `docusaurus.config.ts` 的 `customFields.quickerCommentsBaseUrl` 中填写评论页地址。
