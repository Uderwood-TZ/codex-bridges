# Changelog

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
