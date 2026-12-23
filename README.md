# SFX MCP

Sound effects from real CC0 recordings, for AI agents and the terminal.

[![Demo: a game Claude made, old sounds vs. SFX MCP](demo.jpg)](demo.mp4)

*1 min: a game Claude made, old sounds next to SFX MCP.*

~1,600 named sounds (`door-kick-open`, `footstep-snow`, `transition-whoosh`, ...) rendered to WAV. Ask again for a different take, or search the recordings and layer your own.

## Install

Requires Node 20+.

```sh
npm install -g --allow-git=root github:superwheat/sfx-mcp
claude mcp add sfx -- sfx mcp
```

Other MCP clients:

```sh
sfx mcp --config
```

## Terminal

```sh
sfx generate door-kick-open
sfx generate footstep-snow 42 4   # seed 42, 4 takes
sfx search "metal hit" splash
```

## Recordings

Downloaded automatically the first time a sound needs them (FFmpeg too, if you don't have it), or fetch all 2.6 GB upfront:

```sh
sfx download
```

All recordings are CC0. Sources are in [`samples/`](samples/).
