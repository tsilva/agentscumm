<p align="center">
  <img src="logo.png" alt="AgentSCUMM Cursor Detective logo" width="256" />
  <br />
  <!-- repo-tagline:start -->
  <strong>🕹️ A Codex skill for solving point-and-click adventures 🧭</strong>
  <!-- repo-tagline:end -->
</p>

<p align="center">
  <a href="https://github.com/tsilva/agentscumm/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/tsilva/agentscumm/ci.yml?branch=main&amp;label=CI" alt="CI workflow status on main" /></a>
</p>

# AgentSCUMM

Codex plays a game through ScummBench, reads the screenshots and keeps notes
on clues, inventory and puzzles. You can ask it to solve a single puzzle or
play through to the ending. With a compatible ScummBench gateway, Codex
can revisit missed dialogue in recent frames without advancing the game.
Clients that accept video can also request short clips.

## Play

Use a clean AgentSCUMM checkout with [ScummBench and a local ScummWEB game](https://github.com/tsilva/scummbench/blob/main/docs/first-run.md#start-from-agentscumm).
AgentSCUMM needs no installation. Register the local MCP once, then start
the dashboard before opening Codex.

```sh
codex mcp add scummbench --url http://127.0.0.1:47833/mcp
scummbench dashboard
```

Open this repository in Codex and ask the [Play Game skill](.agents/skills/agentscumm_play-game/SKILL.md)
to play an installed game.

```text
$agentscumm_play-game Finish Flight of the Amazon Queen without a walkthrough.
```

Watch in **Live runs** at the printed dashboard URL. The game freezes between
inputs. To pause, leave the session and dashboard running. Ask Codex to
continue in the same thread. Notes and screenshots stay in
`.local/<game-id>/<run-id>/`. Only a live game can resume.

[Development log](DEVLOG.md)
