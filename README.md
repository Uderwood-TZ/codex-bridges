[![Codex Bridges — eleven open-source projects and twelve Windows plugins](docs/assets/preview.png)](https://uderwood-tz.github.io/codex-bridges/)

<div align="center">

**[Browse the catalog](https://uderwood-tz.github.io/codex-bridges/#catalog)** &nbsp;·&nbsp; **[中文安装指南](https://uderwood-tz.github.io/codex-bridges/zh/#marketplace)** &nbsp;·&nbsp; [26 秒演示](https://uderwood-tz.github.io/codex-bridges/zh/demo/) &nbsp;·&nbsp; [Release notes](CHANGELOG.md)

</div>

Pick a tool you already use and call it from a Codex conversation on Windows. [See how it works](https://uderwood-tz.github.io/codex-bridges/#how), then open a project’s installation guide for the PowerShell commands, sign-in steps and exact `@` mention for each project.

## Add the marketplace

Register all twelve choices in Codex for Windows with one PowerShell command. This only adds the catalog. Pick the plugins you want to install.

```powershell
codex plugin marketplace add Uderwood-TZ/codex-bridges
```

List the choices, then install one. This example uses OpenCode.

```powershell
codex plugin list --available --marketplace codex-bridges
codex plugin add opencode@codex-bridges
```

Already using a standalone bridge? Keep your current installation. The [catalog](https://uderwood-tz.github.io/codex-bridges/#marketplace) lets you switch between standalone and shared marketplace commands. Use one source per plugin to avoid duplicate tools.

## Choose a bridge

| Project | Access | Mention in Codex | Use it for |
| --- | --- | --- | --- |
| [Gemini Desktop](https://github.com/Uderwood-TZ/gemini-desktop-bridge) | Desktop | `@Gemini Desktop Bridge` | Chat with Gemini or hand off a longer Task. Check progress by job ID while you keep working. |
| [OpenCode](https://github.com/Uderwood-TZ/opencode-bridge) | CLI | `@OpenCode` | Run up to four coding jobs per MCP instance. Choose a model and resume a saved session later. |
| [DeepSeek](https://github.com/Uderwood-TZ/deepseek-web-bridge) | Web | `@DeepSeek` | Research a question with Deep Thinking and Smart Search on. Save the answer and available source links. |
| [OpenAI Personal](https://github.com/Uderwood-TZ/openai-personal-bridge) | API | `@OpenAI Personal` | Use the Responses API with your project key. Set the model and reasoning effort for each call. |
| [FreeLLMAPI](https://github.com/Uderwood-TZ/freellmapi-bridge) | API | `@FreeLLMAPI` | Discover free models from live catalogs, request maximum reasoning and switch routes on HTTP 429. |
| [Antigravity](https://github.com/Uderwood-TZ/antigravity-bridge) | CLI | `@Antigravity` | Get a second review of a local checkout through the Antigravity CLI. Use plan mode to investigate a bug. |
| [Grok](https://github.com/Uderwood-TZ/grok-web-bridge) | Web | `@Grok` | Use Build mode in a dedicated browser. Get the reply and a link to the original Grok conversation. |
| [Qianwen](https://github.com/Uderwood-TZ/qianwen-desktop-bridge) | Desktop | `@千问快速` / `@千问Go!` | Use Quick for research or Go! for longer tasks. Go! defaults to Standard on your local computer. |
| [Kimi](https://github.com/Uderwood-TZ/kimi-web-bridge) | Web | `@Kimi` | Send a draft for a fresh review with Standard reasoning. Save the reply as Markdown in its own folder. |
| [Capy](https://github.com/Uderwood-TZ/capy-desktop-bridge) | Desktop | `@Capy` | Check the ad-supported DeepSeek route before sending. Live tests verified the rejection path only. |
| [OriginPro 2027](https://github.com/Uderwood-TZ/origin-bridge) | Desktop | `@OriginPro 2027` | Plot two CSV or TSV columns in OriginPro. Save an editable OPJU project and a PNG preview. |

## Try a code review

If you have OpenCode configured, the example above installs its bridge. In a new Codex conversation, ask `@OpenCode` to check its status. Then try a review.

> `@OpenCode` Review the retry path in this repository. What happens if a write succeeds but its acknowledgement times out?

<details>
<summary>Installation commands for all twelve plugins</summary>

Run the marketplace command above once. Choose a row below and follow the linked project's setup guide.

| Setup guide | PowerShell |
| --- | --- |
| [Gemini Desktop](https://github.com/Uderwood-TZ/gemini-desktop-bridge#quick-start) | `codex plugin add gemini-desktop-bridge@codex-bridges` |
| [OpenCode](https://github.com/Uderwood-TZ/opencode-bridge#quick-start) | `codex plugin add opencode@codex-bridges` |
| [DeepSeek](https://github.com/Uderwood-TZ/deepseek-web-bridge#quick-start) | `codex plugin add deepseek-web@codex-bridges` |
| [OpenAI Personal](https://github.com/Uderwood-TZ/openai-personal-bridge#quick-start) | `codex plugin add openai-personal@codex-bridges` |
| [FreeLLMAPI](https://github.com/Uderwood-TZ/freellmapi-bridge#quick-start) | `codex plugin add freellmapi@codex-bridges` |
| [Antigravity](https://github.com/Uderwood-TZ/antigravity-bridge#quick-start) | `codex plugin add antigravity@codex-bridges` |
| [Grok](https://github.com/Uderwood-TZ/grok-web-bridge#quick-start) | `codex plugin add grok@codex-bridges` |
| [Qianwen Quick](https://github.com/Uderwood-TZ/qianwen-desktop-bridge#quick-start) | `codex plugin add qianwen-quick@codex-bridges` |
| [Qianwen Go!](https://github.com/Uderwood-TZ/qianwen-desktop-bridge#quick-start) | `codex plugin add qianwen-go@codex-bridges` |
| [Kimi](https://github.com/Uderwood-TZ/kimi-web-bridge#quick-start) | `codex plugin add kimi@codex-bridges` |
| [Capy](https://github.com/Uderwood-TZ/capy-desktop-bridge#quick-start) | `codex plugin add capy@codex-bridges` |
| [OriginPro 2027](https://github.com/Uderwood-TZ/origin-bridge#quick-start) | `codex plugin add origin@codex-bridges` |

For DeepSeek, Grok and Kimi, get the project's `authorize.py` and follow the sign-in steps. For OpenAI Personal, configure your own API key locally. Installing a plugin does not sign you in.

</details>

## What to expect

- The shared [manifest](.agents/plugins/marketplace.json) points to tagged releases in the original repositories. A new upstream version appears here when its reference is updated.
- If you use plugin-specific Codex settings, match the ID of the installed plugin. The shared marketplace uses the suffix `@codex-bridges`. Standalone examples use the project’s own suffix.
- [OriginPro 2027](https://uderwood-tz.github.io/codex-bridges/projects/origin/) is a desktop plugin for editable OPJU plots and PNG previews. It requires an existing licensed installation with COM automation.
- The bridges require Windows, Python 3.10 or newer, and Codex with local plugin support. Each provider manages its own accounts, availability and usage limits.
- The browser integrations use dedicated profiles. Sign in once in the temporary window, then run the finish command in the guide.
- [FreeLLMAPI](https://uderwood-tz.github.io/codex-bridges/projects/freellmapi/) needs a configured [gateway](https://github.com/tashfeenahmed/freellmapi). It defaults to `http://127.0.0.1:3001/v1`. For a trusted HTTPS endpoint, set `FREELLMAPI_BASE_URL`. Store the unified key locally in `FREELLMAPI_API_KEY`. The optional `FREELLMAPI_DASHBOARD_TOKEN` lets the plugin query `/api/fallback` for the model capabilities it needs to request the highest supported reasoning level automatically.
- OpenAI Personal uses your project's API quota. Qianwen Go! defaults to the local computer. Capy remains experimental.

## 中文

在 Windows 的 PowerShell 里运行下方命令，就能把 12 个插件加入 Codex 的可选列表。再按需安装其中一个。

```powershell
codex plugin marketplace add Uderwood-TZ/codex-bridges
```

例如，已配置 OpenCode 的用户可以运行 `codex plugin add opencode@codex-bridges`，再开一个对话，用 `@OpenCode` 查询状态。已有独立版的用户可以沿用原安装方式，避免重复安装。网页版的登录和 API 密钥配置请按各自的指南完成。

[中文目录](https://uderwood-tz.github.io/codex-bridges/zh/)收录了 11 个独立开源项目，共 12 个 Codex 插件。选择桌面版、网页版、命令行或 API，点击安装指南即可复制相应的 PowerShell 命令。千问快速与千问 Go! 共用一个仓库，各有独立入口。

[FreeLLMAPI 中文指南](https://uderwood-tz.github.io/codex-bridges/projects/freellmapi/#zh)介绍了托管网关的实时模型目录、最高档推理及限流自动切换。使用 `sync_models` 可以登记新线路。安装后，在新对话中选择 `@FreeLLMAPI`，用 `status` 和 `list_models` 检查连接及可用模型，再用 `ask` 提问。可在本机设置 `FREELLMAPI_DASHBOARD_TOKEN`，供插件查询模型能力并自动请求支持的最高推理档位。额度和费用以提供方为准。

The directory is independently maintained. Each linked project publishes its own code and release history. [MIT license](LICENSE)


The website uses [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) under the [SIL Open Font License](docs/assets/OFL.txt).
