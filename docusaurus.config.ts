import fs from 'fs';
import path from 'path';
import {themes as prismThemes} from 'prism-react-renderer';
import {GlobExcludeDefault} from '@docusaurus/utils';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {PluginOptions as LocalSearchOptions} from '@easyops-cn/docusaurus-search-local';

const isProd = process.env.NODE_ENV === 'production';
const devSearchDir = path.join(__dirname, '.cache', 'dev-local-search');
if (!isProd) {
  fs.mkdirSync(devSearchDir, {recursive: true});
}

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Quicker 文档',
  tagline: 'Quicker V2 使用说明与迁移指南',
  favicon: 'img/favicon.ico',
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/img/apple-touch-icon.png',
      },
    },
  ],
  // Drop the default "Docusaurus vX" generator meta from built HTML.
  ssrTemplate: `
<!DOCTYPE html>
<html <%~ it.htmlAttributes %>>
  <head>
    <meta charset="UTF-8">
    <script>
      (function () {
        var root = document.documentElement;
        try {
          // Only the explicit query. Do not key off iframe: Cursor / in-app
          // browsers also have window.self !== window.top.
          if (/(?:^|[?&])embed=1(?:&|$)/.test(location.search)) {
            root.setAttribute('data-qk-embed', '');
          }
        } catch (e) {}
        function apply() {
          root.style.setProperty('--qk-dpr', String(window.devicePixelRatio || 1));
        }
        apply();
        try {
          var mq;
          function watch() {
            apply();
            if (mq) mq.removeEventListener('change', watch);
            mq = window.matchMedia('(resolution: ' + (window.devicePixelRatio || 1) + 'dppx)');
            mq.addEventListener('change', watch);
          }
          watch();
        } catch (e) {}
      })();
    </script>
    <% it.metaAttributes.forEach((metaAttribute) => { %>
      <%~ metaAttribute %>
    <% }); %>
    <%~ it.headTags %>
    <% it.stylesheets.forEach((stylesheet) => { %>
      <link rel="stylesheet" href="<%= it.baseUrl %><%= stylesheet %>" />
    <% }); %>
    <% it.scripts.forEach((script) => { %>
      <script src="<%= it.baseUrl %><%= script %>" defer></script>
    <% }); %>
  </head>
  <body <%~ it.bodyAttributes %>>
    <%~ it.preBodyTags %>
    <div id="__docusaurus"><%~ it.appHtml %></div>
    <%~ it.postBodyTags %>
  </body>
</html>
`,

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // Windows Jenkins 工作目录的盘符大小写可能与 Git 不同；逐文件查询避免缓存路径匹配失败。
    experimental_vcs: 'git-ad-hoc',
  },

  // Set the production url of your site here
  url: 'https://docs.getquicker.net',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'QuickerOrg', // Usually your GitHub org/user name.
  projectName: 'docs.getquicker.net', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    mermaid: true,
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: 'filename',
        language: ['en', 'zh'],
        // docs-only mode: docs are served from `/`, not `/docs`.
        docsRouteBasePath: '/',
        indexBlog: false,
        indexPages: false,
        // Live UI previews dump param tables / enums into HTML; skip them so
        // the lunr index stays small and first search stays fast.
        ignoreCssSelectors: ['.qk-docs-preview', '.docusaurus-mermaid-container'],
      } satisfies LocalSearchOptions,
    ],
  ],
  plugins: ['./plugins/doc-gallery', './plugins/dev-local-search', './plugins/prefetch-previews', './plugins/docs-service-export'],
  clientModules: [
    './src/clientModules/quickerEmbedChrome.ts',
    './src/clientModules/prefetchSearchIndex.ts',
    './src/clientModules/prefetchDocPreviews.ts',
  ],
  staticDirectories: isProd
    ? ['static']
    : ['static', '.cache/dev-local-search'],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          async sidebarItemsGenerator({
            defaultSidebarItemsGenerator,
            ...args
          }) {
            const items = await defaultSidebarItemsGenerator(args);
            if (args.item.dirName !== '.') {
              return items;
            }

            type SidebarItem = (typeof items)[number];
            type CategoryItem = Extract<SidebarItem, {type: 'category'}>;

            const isCategoryLinkedTo = (
              item: SidebarItem,
              docId: string,
            ): item is CategoryItem =>
              item.type === 'category' &&
              item.link?.type === 'doc' &&
              item.link.id === docId;

            const isDocWithId = (item: SidebarItem, docId: string): boolean =>
              item.type === 'doc' && item.id === docId;

            const categoryContainsDocPrefix = (
              item: SidebarItem,
              prefix: string,
            ): item is CategoryItem =>
              item.type === 'category' &&
              item.items.some(
                (sub) => sub.type === 'doc' && sub.id.startsWith(prefix),
              );

            const insertRelative = (
              list: SidebarItem[],
              entry: SidebarItem | undefined,
              anchorId: string,
              position: 'before' | 'after',
            ): SidebarItem[] => {
              if (!entry) return list;
              const nextList = [...list];
              const idx = nextList.findIndex((it) => isDocWithId(it, anchorId));
              if (idx === -1) {
                nextList.push(entry);
              } else {
                nextList.splice(position === 'after' ? idx + 1 : idx, 0, entry);
              }
              return nextList;
            };

            const v2Index = items.findIndex((it) =>
              isCategoryLinkedTo(it, 'v2/index'),
            );
            if (v2Index === -1) {
              return items;
            }

            const v2Category = items[v2Index];
            if (v2Category.type !== 'category') {
              return items;
            }

            const installCategory = v2Category.items.find((it) =>
              isCategoryLinkedTo(it, 'v2/install/index'),
            );
            const featuresCategory = v2Category.items.find((it) =>
              isCategoryLinkedTo(it, 'v2/features/index'),
            );
            const migrationCategory = v2Category.items.find((it) =>
              isCategoryLinkedTo(it, 'v2/migration/index'),
            );
            const whatsNewCategory = v2Category.items.find((it) =>
              isCategoryLinkedTo(it, "v2/what's-new/index"),
            );
            if (
              !installCategory ||
              !featuresCategory ||
              !migrationCategory ||
              !whatsNewCategory
            ) {
              return items;
            }

            const actionPanelCategory = featuresCategory.items.find((it) =>
              isCategoryLinkedTo(it, 'v2/features/action-panel/index'),
            );
            if (!actionPanelCategory) {
              return items;
            }

            // 1. Move upgrade-and-rollback and load-action-page back into Quicker V2.
            const upgradeRollbackDoc = migrationCategory.items.find((it) =>
              isDocWithId(it, 'v2/migration/upgrade-and-rollback'),
            );
            const loadActionPageDoc = migrationCategory.items.find((it) =>
              isDocWithId(it, 'v2/migration/load-action-page'),
            );

            const nextInstallCategory: CategoryItem = {
              ...installCategory,
              items: insertRelative(
                installCategory.items,
                upgradeRollbackDoc,
                'v2/install/update',
                'after',
              ),
            };
            const nextActionPanelCategory: CategoryItem = {
              ...actionPanelCategory,
              items: insertRelative(
                actionPanelCategory.items,
                loadActionPageDoc,
                'v2/features/action-panel/faq',
                'before',
              ),
            };
            const getFeatureItemId = (item: SidebarItem): string | null => {
              if (item.type === 'doc') return item.id;
              if (item.type === 'category' && item.link?.type === 'doc') {
                return item.link.id;
              }
              return null;
            };

            const featuresItemsWithPanel = featuresCategory.items.map((it) =>
              isCategoryLinkedTo(it, 'v2/features/action-panel/index')
                ? nextActionPanelCategory
                : it,
            );
            const featureItemById = new Map<string, SidebarItem>();
            for (const item of featuresItemsWithPanel) {
              const id = getFeatureItemId(item);
              if (id) {
                featureItemById.set(id, item);
              }
            }

            const featureGroups: Array<{
              label: string;
              collapsed: boolean;
              itemIds: string[];
            }> = [
              {
                label: '运行动作与整理入口',
                collapsed: false,
                itemIds: [
                  'v2/features/action-panel/index',
                  'v2/features/scenes',
                  'v2/features/triggers/index',
                  'v2/features/floating-actions',
                  'v2/features/actions',
                  'v2/features/template-actions',
                  'v2/features/quick-operations',
                  'v2/features/basic-actions',
                  'v2/features/context-menu',
                ],
              },
              {
                label: '管理与保护动作',
                collapsed: true,
                itemIds: [
                  'v2/features/action-sharing',
                  'v2/features/action-history',
                  'v2/features/action-recyclebin',
                ],
              },
              {
                label: '日常工具',
                collapsed: true,
                itemIds: [
                  'v2/features/screenshot/index',
                  'v2/features/clipboard-history/index',
                  'v2/features/search',
                  'v2/features/text-editor',
                  'v2/features/file-managers',
                  'v2/features/displays-and-desktops',
                ],
              },
              {
                label: 'AI 与外部连接',
                collapsed: true,
                itemIds: [
                  'v2/features/ai/index',
                  'v2/features/software-connections/index',
                  'v2/features/remote-files',
                  'v2/features/http-websocket',
                ],
              },
              {
                label: '账号与设置',
                collapsed: true,
                itemIds: [
                  'v2/features/account-and-sync',
                  'v2/features/license',
                  'v2/features/settings',
                  'v2/features/tools',
                  'v2/features/batch-config-sharing',
                ],
              },
            ];

            const assignedFeatureIds = new Set<string>();
            const groupedFeatureItems: SidebarItem[] = featureGroups
              .map((group) => {
                const groupItems: SidebarItem[] = [];
                for (const id of group.itemIds) {
                  const match = featureItemById.get(id);
                  if (match) {
                    assignedFeatureIds.add(id);
                    groupItems.push(match);
                  }
                }
                return {
                  type: 'category' as const,
                  label: group.label,
                  collapsed: group.collapsed,
                  items: groupItems,
                };
              })
              .filter((group) => group.items.length > 0);

            const remainingFeatureItems = featuresItemsWithPanel.filter(
              (item) => {
                const id = getFeatureItemId(item);
                return !id || !assignedFeatureIds.has(id);
              },
            );

            const nextFeaturesCategory: CategoryItem = {
              ...featuresCategory,
              items: [...groupedFeatureItems, ...remainingFeatureItems],
            };

            const nextV2Items = v2Category.items
              .filter(
                (it) =>
                  !isCategoryLinkedTo(it, 'v2/migration/index') &&
                  !isCategoryLinkedTo(it, "v2/what's-new/index"),
              )
              .map((it) => {
                if (isCategoryLinkedTo(it, 'v2/install/index')) {
                  return nextInstallCategory;
                }
                if (isCategoryLinkedTo(it, 'v2/features/index')) {
                  return nextFeaturesCategory;
                }
                return it;
              });

            // 2. Refine what's-new: promote not-supported, merge actions sub-docs,
            //    keep only xaction-steps/index, and hide 34 stub pages from sidebar.
            const notSupportedDoc = whatsNewCategory.items.find((it) =>
              isDocWithId(it, "v2/what's-new/not-supported"),
            );
            const actionsSubCategory = whatsNewCategory.items.find((it) =>
              categoryContainsDocPrefix(it, "v2/what's-new/actions/"),
            );

            const refinedWhatsNewItems: SidebarItem[] = [];
            for (const it of whatsNewCategory.items) {
              if (isDocWithId(it, "v2/what's-new/not-supported")) continue;
              if (categoryContainsDocPrefix(it, "v2/what's-new/actions/")) continue;
              if (categoryContainsDocPrefix(it, "v2/what's-new/new-main-win/")) continue;
              if (categoryContainsDocPrefix(it, "v2/what's-new/others/")) continue;

              if (isDocWithId(it, "v2/what's-new/actions") && actionsSubCategory) {
                refinedWhatsNewItems.push({
                  type: 'category',
                  label: '动作存储、执行与调试',
                  collapsed: true,
                  link: {type: 'doc', id: "v2/what's-new/actions"},
                  items: actionsSubCategory.items,
                });
                continue;
              }

              if (
                isCategoryLinkedTo(it, "v2/what's-new/xaction-steps/index") ||
                categoryContainsDocPrefix(it, "v2/what's-new/xaction-steps/")
              ) {
                refinedWhatsNewItems.push({
                  type: 'doc',
                  id: "v2/what's-new/xaction-steps/index",
                  label: '组合动作模块新增与改进',
                });
                continue;
              }

              refinedWhatsNewItems.push(it);
            }

            const whatsNewRefined: CategoryItem = {
              type: 'category',
              label: '按主题深入了解 V2 变化',
              collapsed: true,
              link: whatsNewCategory.link,
              items: refinedWhatsNewItems,
            };

            // 3. Assemble top-level "从 1.x 升级" category in user-journey order.
            const whyUpgradeDoc = migrationCategory.items.find((it) =>
              isDocWithId(it, 'v2/migration/why-upgrade'),
            );
            const remainingMigrationItems = migrationCategory.items.filter(
              (it) =>
                !isDocWithId(it, 'v2/migration/upgrade-and-rollback') &&
                !isDocWithId(it, 'v2/migration/load-action-page') &&
                !isDocWithId(it, 'v2/migration/why-upgrade'),
            );

            const upgradeFromV1Category: CategoryItem = {
              type: 'category',
              label: '从 1.x 升级',
              collapsed: true,
              link: migrationCategory.link,
              items: [
                ...(whyUpgradeDoc ? [whyUpgradeDoc] : []),
                ...(notSupportedDoc ? [notSupportedDoc] : []),
                ...remainingMigrationItems,
                whatsNewRefined,
              ],
            };

            const next = [...items];
            next[v2Index] = {
              ...v2Category,
              items: nextV2Items,
            };
            next.splice(v2Index + 1, 0, upgradeFromV1Category);
            return next;
          },
          routeBasePath: '/',
          showLastUpdateTime: true,
          editUrl:
            'https://github.com/QuickerOrg/docs.getquicker.net/tree/main/',
          beforeDefaultRemarkPlugins: [
            [
              require('./plugins/remark-xaction-ssr-meta.js'),
              {siteDir: __dirname},
            ],
          ],
        },
        blog: false,
        pages: {
          exclude: [
            ...GlobExcludeDefault,
            ...(isProd ? ['**/lab/screenshot-review/**'] : []),
          ],
        },
        // Encode apostrophes in loc. The what's-new/ directory is not renamed
        // in this change; raw "'" in <loc> can break XML consumers / some edges.
        sitemap: {
          lastmod: 'date',
          createSitemapItems: async (params) => {
            const {defaultCreateSitemapItems, ...rest} = params;
            const items = await defaultCreateSitemapItems(rest);
            return items.map((item) => ({
              ...item,
              url: item.url.replaceAll("'", '%27'),
            }));
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/apple-touch-icon.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'v2-preview-pro-only',
      content:
        'V2 目前为 <strong>Preview 体验版</strong>，仅面向专业版用户（免费账号暂无法登录）。体验前请先阅读 <a href="/important-notice">安装前准备</a>。',
      backgroundColor: 'var(--quicker-announcement-bg)',
      textColor: 'var(--quicker-announcement-fg)',
      isCloseable: true,
    },
    navbar: {
      title: 'Quicker 文档',
      logo: {
        alt: 'Quicker',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {
          to: '/v2/getting-started',
          position: 'left',
          label: '开始使用',
        },
        {to: '/v2/features', label: '功能使用', position: 'left'},
        {to: '/v2/xaction', label: '组合动作', position: 'left'},
        {to: '/v2/script-action', label: '脚本动作', position: 'left'},
        {to: '/release-notes', label: '更新记录', position: 'left'},
        {type: 'search', position: 'right'},
        ...(!isProd
          ? [
              {
                to: '/lab/screenshot-review',
                label: '截图审核',
                position: 'right' as const,
              },
            ]
          : []),
        {
          href: 'https://getquicker.net',
          label: 'Quicker 官网',
          position: 'right',
        },
        {
          href: 'https://github.com/QuickerOrg/docs.getquicker.net',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {label: 'Quicker V2', to: '/v2'},
        {label: '更新记录', to: '/release-notes'},
        {label: '官网 V2', href: 'https://getquicker.net/V2'},
        {label: '1.x 文档', href: 'https://getquicker.net/KC'},
        {label: '讨论区', href: 'https://getquicker.net/QA'},
        {
          label: 'GitHub',
          href: 'https://github.com/QuickerOrg/docs.getquicker.net',
        },
      ],
      copyright: `© ${new Date().getFullYear()} Quicker`,
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
      options: {
        fontFamily:
          '"Microsoft YaHei UI", "PingFang SC", "Noto Sans CJK SC", sans-serif',
        flowchart: {
          curve: 'basis',
          padding: 12,
          nodeSpacing: 36,
          rankSpacing: 48,
          htmlLabels: true,
        },
      },
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      // Languages beyond prism-react-renderer defaults (TS/TSX already included).
      // Requires the `prismjs` package (Docusaurus peer / transitive).
      additionalLanguages: ['csharp', 'powershell', 'python', 'batch'],
    },
  } satisfies Preset.ThemeConfig,
  customFields: {
    // 后续 QuickerWeb 提供评论挂载页后，填入例如：
    // https://getquicker.net/V2Docs/Comments
    quickerCommentsBaseUrl: '',
    // Local screenshot-review API (tools/screenshot-replace/review-api.mjs). Dev only.
    ...(isProd
      ? {}
      : {screenshotReviewApiBase: 'http://127.0.0.1:3920'}),
  },
};

export default config;
