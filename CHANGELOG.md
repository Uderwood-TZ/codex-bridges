# Changelog

## 1.5.0

### FreeLLMAPI discovers live models

- Updated the marketplace to [FreeLLMAPI Bridge 1.2.1](https://github.com/Uderwood-TZ/freellmapi-bridge/releases/tag/v1.2.1). Includes the fix for closing rejected HTTP responses during failover. All other plugin versions remain unchanged.
- Replaced fixed model counts with instructions for checking current availability, inspecting previous outcomes and registering newly discovered models. See the [English and Chinese guide](https://uderwood-tz.github.io/codex-bridges/projects/freellmapi/).
- Documented when a model needs an explicit selection and how maximum reasoning and rate-limit failover interact.

### 中文更新

- FreeLLMAPI 升级到 1.2.1，其他插件版本保持不变。中英文目录和指南更新了实时模型发现、免费条件与新线路登记说明。
- 用户可以查看自动可选和仅可点名的模型，区分当前可见与近期调用结果。默认仍请求网关可用的最高推理档。

## 1.4.1

### FreeLLMAPI 1.1.0

- The marketplace now installs [FreeLLMAPI Bridge 1.1.0](https://github.com/Uderwood-TZ/freellmapi-bridge/releases/tag/v1.1.0). The other 11 plugin references are unchanged.
- The [updated guide](https://uderwood-tz.github.io/codex-bridges/projects/freellmapi/) explains the 13 managed candidates, how to see which are ready, and how the bridge handles maximum reasoning when a provider has its own default.
- The English and Chinese directories now explain automatic switching after HTTP 429. A managed automatic request can reach both OVH and Kilo. Explicit model selections stay pinned by default.

### 中文更新

- 插件市场升级到 FreeLLMAPI Bridge 1.1.0，其他 11 个插件的版本不变。
- 中英文目录与安装指南增加 13 条托管候选线路、最高推理档位、实时可用性和 429 限流切换说明。自动模式可能将同一个问题发往 OVH 和 Kilo。点名模型时默认不切换。

## 1.4.0

### FreeLLMAPI joins the API category

- **Install one new plugin.** The [marketplace](https://uderwood-tz.github.io/codex-bridges/#marketplace) now includes `freellmapi` from [freellmapi-bridge v1.0.0](https://github.com/Uderwood-TZ/freellmapi-bridge/tree/v1.0.0/plugins/freellmapi). Windows users who have added Codex Bridges can run `codex plugin add freellmapi@codex-bridges`. All 11 existing IDs and source versions stay unchanged.
- **Check the gateway before sending a prompt.** The [FreeLLMAPI guide](https://uderwood-tz.github.io/codex-bridges/projects/freellmapi/) shows how to check `status`, view `list_models` and send a question with `ask`. Providers determine availability, limits and costs.
- **Configure your own access.** The gateway defaults to `http://127.0.0.1:3001/v1`. Use `FREELLMAPI_BASE_URL` for a trusted HTTPS endpoint and set the unified key locally in `FREELLMAPI_API_KEY`. No provider credentials are included. The optional `FREELLMAPI_DASHBOARD_TOKEN` lets the bridge query `/api/fallback` for the model capabilities needed to request the highest supported reasoning level automatically.
- **Find the right installation command.** Both homepages now list 12 plugins across 11 projects. Filtering by API shows FreeLLMAPI and OpenAI Personal. The counter shows projects and plugins separately, so the two Qianwen entries are counted correctly. The new bilingual guide is in the sitemap and linked from OpenAI Personal.

### 新增 FreeLLMAPI 插件

- **安装入口。** 插件市场新增 [freellmapi-bridge v1.0.0](https://github.com/Uderwood-TZ/freellmapi-bridge/tree/v1.0.0/plugins/freellmapi)。已添加合集的用户可运行 `codex plugin add freellmapi@codex-bridges`。原有 11 个插件的 ID 和锁定版本均未变动。
- **使用方法。** 在新对话中选择 `@FreeLLMAPI`，先通过 `status` 和 `list_models` 检查网关与模型列表，再用 `ask` 提问。模型可用性、额度和费用取决于网关和提供方。
- **连接设置。** [中文指南](https://uderwood-tz.github.io/codex-bridges/projects/freellmapi/#zh)说明了默认本机地址、可信 HTTPS 网关地址 `FREELLMAPI_BASE_URL` 和网关统一密钥 `FREELLMAPI_API_KEY`。可选的 `FREELLMAPI_DASHBOARD_TOKEN` 用于查询 `/api/fallback`。取得模型能力信息后，插件才能自动请求该模型支持的最高推理档位。插件不附带提供方密钥。
- **查找插件。** 中英文首页共收录 11 个项目、12 个插件。API 筛选项包含 FreeLLMAPI 和 OpenAI Personal。筛选结果分别显示项目数与插件数，千问的两个入口分别计数。新增的双语详情页已加入站点地图，并与 OpenAI Personal 互相链接。

## 1.3.0

### A new home for 11 Windows plugins

- **Find a plugin.** The English and Chinese homepages open with five original floating illustrations. The main button jumps to the [plugin directory](https://uderwood-tz.github.io/codex-bridges/#catalog). Filter the 10 open-source projects by desktop, web, CLI or API. Qianwen Quick and Qianwen Go! share one project and have separate plugin IDs.
- **Choose an installation path.** The navigation takes you directly to the [marketplace command](https://uderwood-tz.github.io/codex-bridges/#marketplace). After adding the marketplace, tick the checkbox to see shorter install commands. Existing standalone installations can stay in place.
- **Follow an example.** The new [26-second video](https://uderwood-tz.github.io/codex-bridges/zh/demo/) uses the updated interface and Chinese captions. It shows where to copy the marketplace command, open the OpenCode guide and check the connection in a new conversation. The final QR code opens the Chinese marketplace instructions.
- **Navigate on smaller screens.** Both homepages, all ten guides and the video page share a compact mobile menu. The header changes from dark to light as you scroll. The language switch on the homepage preserves direct links to sections, and the artwork respects reduced motion.
- **Compatibility.** This release changes the website and documentation only. All 11 plugin IDs, pinned sources and runtime settings are unchanged. No reinstall is required.

### 新版插件目录

- **快速找插件。** 中英文首页采用黑色首屏和五幅原创动态图形。点击「浏览 11 个插件」即可进入[插件目录](https://uderwood-tz.github.io/codex-bridges/zh/#catalog)，按桌面版、网页版、CLI 或 API 筛选 10 个开源项目。千问快速和千问 Go! 共用一个项目，各有独立入口。
- **按安装方式复制命令。** 从导航栏进入[添加插件市场](https://uderwood-tz.github.io/codex-bridges/zh/#marketplace)，添加后勾选「我已添加合集」，各项目会显示对应的简短安装命令。已经装好独立版的用户可以保留现有安装。
- **跟着新版界面操作。** 重新录制了带中文字幕的 [26 秒演示](https://uderwood-tz.github.io/codex-bridges/zh/demo/)，以 OpenCode 为例，展示如何添加插件市场、复制安装命令和在新对话中检查连接。片尾二维码可直达中文安装说明。
- **手机浏览。** 中英文首页、10 个详情页和演示页统一使用折叠菜单。滚动到浅色区域时导航栏随页面变色。在首页切换语言能保留当前章节链接，开启系统的减少动态效果选项后插图保持静止。
- **兼容性。** 本版只更新网站和文档。11 个插件的标识、锁定的源码版本及运行设置均保持不变，无需重装。

### Checks / 验证

Tested both languages at 320, 393, 768, 1024 and 1440 px. Checks covered navigation, all five filter states, standalone and marketplace commands, all ten project guides and 1080p video playback. Decoded the final QR code from the rendered MP4.

在五种屏幕宽度下检查了中英文网页，覆盖导航、五种筛选状态、两套安装命令、全部详情页和 1080p 视频播放。另从最终视频中解码核对了片尾二维码。

## 1.2.1

### Plugin directory update

- OriginPro 2027 stays in the desktop category with its own guide. For a registered marketplace, install `origin@codex-bridges`. Users with a standalone installation can keep it.
- Removed the two research articles from the catalog, its navigation and its sitemap. Their former addresses now forward readers to the standalone research site.
- Preserved all eleven plugin IDs, pinned source tags, installation commands and runtime defaults. This release only updates the directory and documentation.

### 中文更新

合集仅展示插件。OriginPro 2027 继续作为桌面插件提供，原有科研内容移至独立网站，旧地址保留跳转。11 个插件的安装标识和运行版本保持不变。

## 1.2.0

### Plot scientific data from Codex

- Added [Origin Bridge](https://github.com/Uderwood-TZ/origin-bridge) v1.1.0 to the shared marketplace. With the catalog registered, use `codex plugin add origin@codex-bridges`. The existing ten plugin sources keep their original release tags.
- The directory now lists eleven plugins from ten repositories. Open any project title for a bilingual setup guide and an example. The shared install switch still leaves separate browser sign-in and API setup steps intact.
- Added two research guides with paper links and scripts for [LNN-PINN](https://uderwood-tz.github.io/codex-bridges/projects/lnn-pinn/) and [PICS](https://uderwood-tz.github.io/codex-bridges/projects/pics/). Both are standalone PDE research projects. Use [OriginPro](https://uderwood-tz.github.io/codex-bridges/projects/origin/) to plot a two-column CSV after export.
- Added dedicated project URLs to the sitemap and updated the [installation walkthrough](https://uderwood-tz.github.io/codex-bridges/zh/demo/) for eleven choices. The video shows the catalog and the CLI results. It does not install all plugins.

### 中文更新

加入 OriginPro 2027 绘图插件。现在共 10 个桥接仓库、11 个可选插件。点击项目标题即可查看独立指南。新增 LNN-PINN 和 PICS 算例复现入口，两个科研项目可独立运行。

## 1.1.0

### Shared marketplace for Windows

- Register one community marketplace with `codex plugin marketplace add Uderwood-TZ/codex-bridges`. Run `codex plugin list --available --marketplace codex-bridges` to see the ten choices. Install only the plugins you want, for example `codex plugin add opencode@codex-bridges`.
- The [manifest](https://github.com/Uderwood-TZ/codex-bridges/blob/v1.1.0/.agents/plugins/marketplace.json) points to tagged plugin folders in nine upstream repositories. Qianwen Quick and Qianwen Go! remain separate entries. Each project keeps its own code and release history.
- Both the [English catalog](https://uderwood-tz.github.io/codex-bridges/#marketplace) and the [Chinese catalog](https://uderwood-tz.github.io/codex-bridges/zh/#marketplace) let you switch the setup commands after adding the shared marketplace. The standalone instructions remain available. The switch only changes the commands shown on the page.
- Existing installations can stay as they are. Avoid installing the same bridge twice. Plugin-specific settings for new shared installs use `@codex-bridges`. Web sign-in, API keys and provider permissions are still configured separately.
- [Watch the 26-second guide](https://uderwood-tz.github.io/codex-bridges/zh/demo/) or [download the silent 1080p MP4](https://uderwood-tz.github.io/codex-bridges/zh/demo/codex-bridges-zh.mp4). The Chinese walkthrough uses the catalog and a formatted summary of the CLI results to show how to choose OpenCode.

### Checks

Codex CLI listed ten unique entries from the manifest in a temporary configuration override. All nine remote release tags matched the checked source revisions. Tested both languages at seven viewport widths, five filters, both sets of setup commands and the copy buttons. The test did not install plugins or call provider accounts.

### 中文更新

新增统一插件市场。一次添加即可查看 10 个插件，已有独立版无需重装。中英文目录支持切换安装方式，网页版保留登录步骤。新增 [26 秒中文演示](https://uderwood-tz.github.io/codex-bridges/zh/demo/)，以 OpenCode 为例说明如何添加市场、查找插件和复制安装命令。

## 1.0.0

- Published a bilingual directory of nine Windows projects with ten Codex plugin mentions.
- Added filters for desktop apps, web chat, command-line agents and API access. Each project links to its source code and setup guide.
- Matched the installation commands to the public marketplace manifests. Web sign-in and return to the background are separate steps.
- Checked both languages at seven viewport widths, all five filter states, and all nine installation dialogs. Tested copy actions against the expected commands in an isolated browser.
