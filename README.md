# Flibbertigibbeting for VS Code

> The isEven for loading screens, now in your editor.

Replace boring loading indicators with whimsical, delightful messages powered by [flibbertigibbeting.dev](https://flibbertigibbeting.dev).

![Status bar preview](images/preview.gif)

## Features

- 🎯 **Subtle delight** - A tiny sparkle of joy in your status bar
- 🤖 **AI-powered "agentic" messages** - CLI-style whimsy like "Discombobulating..." and "Cogitating..."
- 🔄 **Auto-refresh** - New message every 30 seconds (configurable)
- 🎨 **Multiple categories** - tech, whimsical, existential, sci-fi, and more
- ⚡ **Zero config** - Works out of the box

## Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "Flibbertigibbeting"
4. Click Install

Or install via command line:
```bash
code --install-extension flibbertigibbeting.flibbertigibbeting
```

## Usage

Once installed, you'll see a rotating message in your status bar. That's it!

### Commands

- **Flibbertigibbeting: Get New Message** - Fetch a fresh message immediately
- **Flibbertigibbeting: Toggle Status Bar** - Show/hide the status bar item

### Settings

| Setting | Default | Description |
|---------|---------|-------------|
| `flibbertigibbeting.enabled` | `true` | Enable/disable the extension |
| `flibbertigibbeting.category` | `"agentic"` | Message category (agentic, tech, whimsical, existential, scifi, systems) |
| `flibbertigibbeting.refreshInterval` | `30000` | How often to fetch a new message (ms) |
| `flibbertigibbeting.showOnlyWhenBusy` | `false` | Only show when VS Code is busy |

## Categories

- **agentic** - CLI-style whimsy (AI-generated): "Discombobulating...", "Cogitating..."
- **tech** - Developer humor: "Mass-assigning blame...", "Compiling excuses..."
- **whimsical** - Playful and magical: "Caffeinating the hamsters..."
- **existential** - Deep thoughts: "Questioning my life choices..."
- **scifi** - Sci-fi references: "Reversing the entropy..."
- **systems** - Classic computing: "Reticulating splines..."

## API

This extension is powered by the free [flibbertigibbeting.dev API](https://flibbertigibbeting.dev/docs). No API key required.

## Contributing

Issues and PRs welcome at [github.com/flibbertigibbeting/flibbertigibbeting-vscode](https://github.com/flibbertigibbeting/flibbertigibbeting-vscode).

## License

MIT

---

Made with ✨ by [flibbertigibbeting.dev](https://flibbertigibbeting.dev)
