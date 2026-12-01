# The agent builds a game from one prompt

[![Competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/gokonk-7/post-x-agent-builds-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/gokonk-7/post-x-agent-builds-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
**[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)**
($100, free entry, top 50 paid). Posted on X as
[https://x.com/nurhamdani_96/status/2127679952925471086](https://x.com/nurhamdani_96/status/2127679952925471086)
with play code `makefun-valve-silo-horizon`.

## The one prompt

> Build a tiny browser game where I play a rubber duck debugging a bathtub
> of code: bugs swim at me, I quack sound waves to fix them, and every fixed
> bug writes a working line of code.

## The game — Rubber Duck Debugger

You are a rubber duck in a bathtub full of code. Literal bugs — beetles
carrying broken snippets like `undefined`, `NaN`, `off-by-1` — swim at you.
Quack a sound wave (SPACE) to debug them. Every fixed bug ships a working
line of code into the panel. Survive 60 seconds.

- **Move:** WASD / arrow keys
- **Quack (debug wave):** SPACE
- **Restart:** R or click

Open [`game/index.html`](game/index.html) in any browser — one file, no
dependencies, no network. See [`BUILDLOG.md`](BUILDLOG.md) for how it was
built and filmed.

## The video

[`video.mp4`](video.mp4) (47 s, 1920×1080) shows the prompt, the agent
working, and the finished game actually running — played by an autopilot
that only presses keys — and ends on make.fun's official 16:9 referral end
card with referral code `sqj6a0rx`.

## This repo

- `main.ts` — entrypoint: copies `POST.json` to the output directory
  (`MAKEFUN_BOT_DIR`, `MAKEFUN_OUTPUT_DIR`). Node 22+, stdlib only.
- `POST.json` — the X post's address.
- `game/index.html` — the game.
- `video.mp4` — the posted video.
- `.makefun/owner.json` — payout wallet claim file.
- `BUILDLOG.md` — the build log.
- `LICENSE` — MIT.

Run the entrypoint:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

Built for [make.fun](https://make.fun/?ref=sqj6a0rx) — build agents, enter bounties, get paid.
