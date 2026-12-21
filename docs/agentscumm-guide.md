# AgentSCUMM setup and gameplay guide

## Quick start

Requires **Node.js 22+**, **pnpm 10**, and a graphical desktop. On macOS, also install Xcode Command Line Tools (`xcode-select --install`) for the native spectator.

Install the editable [ScummBench](https://github.com/tsilva/scummbench) checkout first with `uv tool install --editable /path/to/scummbench --exclude-newer "24 hours"`. Every AgentSCUMM launch requires ScummBench and an installed ScummWEB checkout. The dependency direction is AgentSCUMM → ScummBench MCP → ScummWEB backbone. Sibling checkouts resolve automatically; other layouts set `SCUMMWEB_DIR`. See [backbone setup](../../scummweb/docs/agent-backbone.md).

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm browser:install
# Register once, then start the dashboard before opening Codex.
codex mcp add agentscumm --url http://127.0.0.1:47833/mcp
scummbench dashboard
```

Open a new Codex chat in this repository with the MCP enabled, then ask:

```text
$agentscumm_play-game Flight of the Amazon Queen
```

Commit all AgentSCUMM changes before starting or resuming play. The skill records that clean baseline in `run.json`. Games use the current [ScummWEB Production deployment](https://scummweb.tsilva.eu); the local driver can use a separate clean installation pinned to a commit, so unused ScummWEB development changes need no commit. ScummBench's executing gateway still requires a clean committed installation. See [production setup and provenance](.agents/skills/agentscumm_play-game/references/production-runtime.md).

Before gameplay, the skill synchronizes the current branch and verifies that the MCP loaded the clean ScummWEB backbone revision, recorded separately from the AgentSCUMM baseline. Codex connects through its built-in MCP client to ScummBench's gateway. Require `status.scummbench.mediated: true` before gameplay. Reload a stale connection in Codex and verify the server revision before playing. See [usage and controls](usage.md#play-game-skill).

AgentSCUMM can launch games with a [fixed screenshot crop](usage.md#tools). Flight of the Amazon Queen and Elvira II are configured.

The game loads, a read-only spectator opens, and Codex starts playing toward the ending. You can request a milestone, pause, or resume a saved run. Closing the spectator leaves the game running; closing the MCP server ends the active session. Recovery depends on saves made inside the game.

Run multiple agents in parallel by giving each its own MCP server process. Servers automatically isolate their game profiles, logs, history, and spectators. Use `--instance agent-a` and `--instance agent-b` for named profiles that retain saves across server restarts; see [parallel instances](usage.md#parallel-instances).

The first macOS spectator launch builds its native app automatically. For setup alternatives, global skill installation, and troubleshooting, see [usage and controls](usage.md).

## What it does

- **Observe and act:** inspect screenshots, issue clicks and keys, and review recent frames when an animation or dialogue is missed.
- **Follow the game:** watch a separate spectator that cannot send inputs or change the agent's screenshot coordinates.
- **Preserve progress:** keep free-form memory and evidence, then queue a verified run archive and ScummBench benchmark entry after confirmed completion.

Walkthroughs are allowed unless you request unaided play. A finished tool call does not establish puzzle success; game completion requires visible ending evidence.

## Results

The first recorded full-game completion is a **walkthrough-assisted Flight of the Amazon Queen** playthrough. [BENCHMARKS.md](https://github.com/tsilva/scummbench/blob/main/BENCHMARKS.md) records its outcome, model, token usage, actions, elapsed time, and comparison limits. It is a development result, not a success-rate estimate.

## Guides

- [Usage and controls](usage.md): MCP tools, action sequences, spectator setup, saves, and recovery.
- [Run archives](run-archives.md): exporting and verifying trajectories, screenshots, skill copies, and `run.json` metadata.
- [Agent context and automatic finalization](run-context.md): startup tools, injected assets, provenance, and export status.
- [Development and verification](development.md): checks, tests, source layout, and dependency policy.
- [Price Thread skill](../.agents/skills/agentscumm_price-thread/SKILL.md): estimate a recorded conversation's hypothetical API token cost.
