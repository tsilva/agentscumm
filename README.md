<p align="center">
  <img src="logo.png" alt="AgentSCUMM Cursor Detective logo" width="256" />
  <br />
  <!-- repo-tagline:start -->
  <strong>🕹️ An AI agent harness for solving classic point-and-click adventures 🧭</strong>
  <!-- repo-tagline:end -->
</p>

<p align="center">
  <a href="https://github.com/tsilva/agentscumm/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/tsilva/agentscumm/ci.yml?branch=main&amp;label=CI" alt="CI workflow status on main" /></a>
  <a href="https://github.com/tsilva/agentscumm/blob/main/package.json"><img src="https://img.shields.io/badge/Node.js-%E2%89%A522-blue" alt="Node.js ≥22" /></a>
</p>

# AgentSCUMM

AgentSCUMM lets Codex play adventure games hosted by ScummWEB through
ScummBench MCP. Codex handles puzzle solving and keeps notes between sessions.

## Quick start

Requires **Node.js 22+**, **pnpm 10** and **Python 3**. AgentSCUMM runs without a window. ScummBench runs games headlessly and freezes game time between calls.

Install the editable [ScummBench](https://github.com/tsilva/scummbench) checkout first with `uv tool install --editable /path/to/scummbench --exclude-newer "24 hours"`. Every AgentSCUMM launch requires ScummBench and a local ScummWEB checkout with the input-enabled engine and extracted games under `.local/replay/games/<target>/`. The dependency direction is AgentSCUMM → ScummBench MCP → ScummWEB backbone. Sibling checkouts resolve automatically; other layouts set `SCUMMWEB_DIR`. See [backbone setup](https://github.com/tsilva/scummweb/blob/main/docs/agent-backbone.md).

From the repository root

```sh
pnpm install --frozen-lockfile
# Register once, then start the dashboard before opening Codex.
codex mcp add scummbench --url http://127.0.0.1:47833/mcp
scummbench dashboard
```

Call `session(operation="status")` and start a game only after it reports `status.scummbench.mediated: true`.
Open the printed dashboard URL and select the game under **Live runs** to watch. Closing the tab leaves the game running.
See [current benchmark results](https://github.com/tsilva/scummbench/blob/main/BENCHMARKS.md)
and [gameplay and runtime settings](docs/usage.md).

[Read the agentscumm setup and gameplay guide](docs/agentscumm-guide.md) for the full reference.
