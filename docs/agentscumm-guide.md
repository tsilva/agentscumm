# AgentSCUMM setup and gameplay guide

## Quick start

Requires **Node.js 22+**, **pnpm 10** and **Python 3**. AgentSCUMM runs without a window. ScummBench runs games headlessly and freezes game time between calls.

Install the editable [ScummBench](https://github.com/tsilva/scummbench) checkout first with `uv tool install --editable /path/to/scummbench --exclude-newer "24 hours"`. Every AgentSCUMM launch requires ScummBench and a local ScummWEB checkout with the input-enabled engine and extracted games under `.local/replay/games/<target>/`. The dependency direction is AgentSCUMM → ScummBench MCP → ScummWEB backbone. Sibling checkouts resolve automatically; other layouts set `SCUMMWEB_DIR`. See [backbone setup](../../scummweb/docs/agent-backbone.md).

From the repository root:

```sh
pnpm install --frozen-lockfile
# Register once, then start the dashboard before opening Codex.
codex mcp add scummbench --url http://127.0.0.1:47833/mcp
scummbench dashboard
```

Open a new Codex chat in this repository with the MCP enabled, then ask:

```text
$agentscumm_play-game Flight of the Amazon Queen
```

Commit all AgentSCUMM changes before starting or resuming play. The skill records that clean baseline in `run.json`. Use a clean local ScummWEB installation pinned to a full commit. ScummBench's executing gateway still requires a clean committed installation. See [local setup and provenance](../.agents/skills/agentscumm_play-game/references/production-runtime.md).

Before gameplay, the skill synchronizes the current branch and verifies that the MCP loaded the clean ScummWEB backbone revision, recorded separately from the AgentSCUMM baseline. Codex connects through its built-in MCP client to ScummBench's gateway. Require `status.scummbench.mediated: true` before gameplay. Reload a stale connection in Codex and verify the server revision before playing. See [usage and controls](usage.md#play-game-skill).

Use the [seven gestures and observations](usage.md#game-controls) to play and request images.

Open the URL printed by `scummbench dashboard` and select the game under **Live runs**. Codex plays toward the ending. You can request a milestone, pause, or resume a live run. Closing the tab leaves the game running. Keep the dashboard process and MCP connection alive during play. Closing the session discards the in-memory game.

Each agent needs a separate MCP connection. They share the dashboard, which isolates profiles, logs and history. Use the short run ID to distinguish games with the same title. See [parallel instances](usage.md#parallel-instances) for standalone options.

For setup alternatives and troubleshooting, see [usage and controls](usage.md).

## What it does

- Capture one or more screenshots between mouse, keyboard and wait inputs.
- Watch in the read-only ScummBench dashboard without affecting the agent's input or screenshot coordinates.
- Keep free-form memory and evidence, then queue a verified run archive and ScummBench benchmark entry after confirmed completion.

Walkthroughs are allowed unless you request unaided play. A finished tool call does not establish puzzle success; game completion requires visible ending evidence.

## Results

The first recorded full-game completion is a **walkthrough-assisted Flight of the Amazon Queen** playthrough. [BENCHMARKS.md](https://github.com/tsilva/scummbench/blob/main/BENCHMARKS.md) records its outcome, model, token usage, actions, elapsed time, and comparison limits. It is a development result, not a success-rate estimate.

## Guides

- [Usage and controls](usage.md): MCP tools, action sequences, spectator setup, saves, and recovery.
- [Run archives](run-archives.md): exporting and verifying trajectories, screenshots, skill copies, and `run.json` metadata.
- [Agent context and automatic finalization](run-context.md): startup tools, injected assets, provenance, and export status.
- [Development and verification](development.md): checks, tests, source layout, and dependency policy.
- [Price Thread skill](../.agents/skills/agentscumm_price-thread/SKILL.md): estimate a recorded conversation's hypothetical API token cost.
