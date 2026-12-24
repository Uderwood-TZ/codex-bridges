[![Codex Bridges — nine open-source projects and ten Windows plugins](docs/assets/preview.png)](https://uderwood-tz.github.io/codex-bridges/)

<div align="center">

**[Browse the catalog](https://uderwood-tz.github.io/codex-bridges/)** &nbsp;·&nbsp; **[中文安装指南](https://uderwood-tz.github.io/codex-bridges/zh/)** &nbsp;·&nbsp; [Release notes](CHANGELOG.md)

</div>

Pick an AI tool you already use and call it from a Codex conversation on Windows. The [installation guide](https://uderwood-tz.github.io/codex-bridges/) gives you the PowerShell commands, sign-in steps and exact `@` mention for each project.

## Choose a bridge

| Project | Access | Mention in Codex | Use it for |
| --- | --- | --- | --- |
| [Gemini Desktop](https://github.com/Uderwood-TZ/gemini-desktop-bridge) | Desktop | `@Gemini Desktop Bridge` | Chat with Gemini or hand off a longer Task. Check progress by job ID while you keep working. |
| [OpenCode](https://github.com/Uderwood-TZ/opencode-bridge) | CLI | `@OpenCode` | Run up to four coding jobs per MCP instance. Choose a model and resume a saved session later. |
| [DeepSeek](https://github.com/Uderwood-TZ/deepseek-web-bridge) | Web | `@DeepSeek` | Research a question with Deep Thinking and Smart Search on. Save the answer and available source links. |
| [OpenAI Personal](https://github.com/Uderwood-TZ/openai-personal-bridge) | API | `@OpenAI Personal` | Use the Responses API with your project key. Set the model and reasoning effort for each call. |
| [Antigravity](https://github.com/Uderwood-TZ/antigravity-bridge) | CLI | `@Antigravity` | Get a second review of a local checkout through the Antigravity CLI. Use plan mode to investigate a bug. |
| [Grok](https://github.com/Uderwood-TZ/grok-web-bridge) | Web | `@Grok` | Use Build mode in a dedicated browser. Get the reply and a link to the original Grok conversation. |
| [Qianwen](https://github.com/Uderwood-TZ/qianwen-desktop-bridge) | Desktop | `@千问快速` / `@千问Go!` | Use Quick for research or Go! for longer tasks. Go! defaults to Standard on your local computer. |
| [Kimi](https://github.com/Uderwood-TZ/kimi-web-bridge) | Web | `@Kimi` | Send a draft for a fresh review with Standard reasoning. Save the reply as Markdown in its own folder. |
| [Capy](https://github.com/Uderwood-TZ/capy-desktop-bridge) | Desktop | `@Capy` | Check the ad-supported DeepSeek route before sending. Live tests verified the rejection path only. |

## Start with one plugin

For example, if you have OpenCode configured, install its bridge using PowerShell.

```powershell
codex plugin marketplace add Uderwood-TZ/opencode-bridge
codex plugin add opencode@opencode-bridge
```

In a new Codex conversation, ask `@OpenCode` to check its status. Then try a review.

> `@OpenCode` Review the retry path in this repository. What happens if a write succeeds but its acknowledgement times out?

## What to expect

- The bridges require Windows, Python 3.10 or newer, and Codex with local plugin support. Each provider manages its own accounts, availability and usage limits.
- The browser integrations use dedicated profiles. Sign in once in the temporary window, then run the finish command in the guide.
- OpenAI Personal uses your project's API quota. Qianwen Go! defaults to the local computer. Capy remains experimental.

## 中文

[中文目录](https://uderwood-tz.github.io/codex-bridges/zh/)收录了 9 个独立开源项目，共 10 个 Codex 插件。选择桌面版、网页版、命令行或 API，点击安装指南即可复制相应的 PowerShell 命令。千问快速与千问 Go! 共用一个仓库，各有独立入口。

The directory is independently maintained. Each linked project publishes its own code and release history. [MIT license](LICENSE)
