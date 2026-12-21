# AgentSCUMM

AgentSCUMM owns agent-side gameplay procedures, planning and memory. ScummWEB owns mechanical controls, observations and capture history. ScummBench owns the public MCP interface and the only spectator for dashboard-managed games. Watch those games in **Live runs** and never request a native viewer. All new gameplay must go through ScummBench. The local `scummbench dashboard` serves MCP at `http://127.0.0.1:47833/mcp`. Headless trials use `scummbench mcp` directly. AgentSCUMM has no server or launcher. ScummBench connects directly to the ScummWEB backbone and must never call back into AgentSCUMM. Verify `status.scummbench.mediated: true` before gameplay. ScummBench owns all benchmark results, including migrated historical records and verified canonical archive copies; there is no AgentSCUMM BENCHMARKS.md. Keep gameplay discovery, planning, and memory outside the MCP.

## Play a game

Use [$agentscumm_play-game](.agents/skills/agentscumm_play-game/SKILL.md) when the user asks to play, finish, continue, or resume a named ScummWEB game. The invocation ID is `agentscumm_play-game`; its display name is `agentscumm: Play Game`.

Default gameplay to `https://scummweb.tsilva.eu` for the current Production browser game. The mechanical backbone and ScummBench gateway still run locally. Prefer a separate clean ScummWEB driver installation pinned to a full commit; unused development checkouts may be dirty and need no commit. Require clean committed AgentSCUMM and the actual executing ScummBench/ScummWEB installations, with matching startup provenance. ScummBench's live website serves results, not hosted MCP. Keep deployed runtime observations separate from local driver revisions. For stale or dirty executable provenance, ask whether to restart the selected MCP connection and continue: yes authorizes its targeted restart and continuation; no stops the run. Follow the Play Game skill's installation/recovery procedures and preserve unrelated processes, profiles and development work.

The user-selected run layout is `.local/<game-id>/<run-id>/`. All gameplay memory, screenshots, logs, and other working artifacts may live there. This gameplay-specific layout overrides the general reference/QA/evidence subdirectory convention for these runs. Preserve Git exclusion and keep run data out of commits.

Before starting or resuming play, run `pnpm prepare:play` to automatically bump changed AgentSCUMM content and enforce the clean-commit gate (see docs/run-context.md). Record its package version and full commit as agent provenance separately from ScummWEB and ScummBench. The Play Game skill requires a clean AgentSCUMM checkout: the user must commit all staged, unstaged, and untracked changes. Once verified, initialize the working run directory and `run.json` with the full starting commit immediately, before startup-context capture or game interaction. Preserve the original baseline on resume and record later clean revisions as resume checkpoints. Never commit ignored run data to satisfy this gate.

Use the working manifest’s `preflight_scope` and `play_scope` as the respective MCP start `run_id` values when available. Keep each active game in its own Codex thread. ScummBench reads the clean agent identity on each new session and collects usage automatically from the prepared scope. Verify the session identity against the prepared commit before input. Close the session normally to finalize the dashboard total. See [automatic session costs](docs/usage.md#automatic-session-costs).

Final conversation archives use the user-selected `runs/<game-id>/<yyyymmdd>-<run-id>/` layout. Keep `/runs/` Git-ignored. Use `scripts/export-run.py` to preserve the complete Codex rollout as `trajectory.jsonl`, externalize all embedded screenshots into `screenshots/`, and write verified `run.json`. The date is the conversation's start date in Europe/Lisbon; the default run ID is its conversation UUID. Screenshot references use stable content-based IDs; `screenshots/index.json` retains original session/frame IDs. Follow `docs/run-archives.md` for the run-export procedure. Export as completed only after explicit game-ending evidence and a finished conversation turn; preparatory snapshots remain `in_progress`. Never interrupt or restart a live game to export it.

Include recorded Git commit IDs in `run.json`: preserve the conversation checkout revision and AgentSCUMM server startup revisions separately from the export checkout. Preserve dirty-state flags where available; never infer a missing startup revision from the current checkout or treat a conversation checkout as proof of the deployed game's version.

Every new run export must store measured input tokens, output tokens and cached input tokens, plus the API-equivalent model-token total in USD at current official provider rates for the exact model(s) used. Preserve the rates, source/retrieval date, context bands, usage cutoff and tier assumptions in `run.json`. The exporter fetches supported official pricing automatically; unavailable pricing remains explicitly null with a reason, never zero or a substituted model. See `docs/run-archives.md` for accounting, supported telemetry and explicit rate-file overrides.

Run exports must also bundle referenced skill directories under `skills/`, with supporting files and a verified checksum/reference manifest. Use the exporter's `--skill /path/to/SKILL.md` option for additional skills or unresolved named references. Report missing references explicitly. Export-time copies must never be represented as verified historical versions; preserve the provenance distinction and do not claim that a conversation archive alone guarantees reproducible gameplay.

Use `run.json` as the run manifest. Track available-at-start tools, including non-MCP capabilities, separately from observed use, and index recorded initial prompt assets. Missing inventory remains unknown; do not substitute this chat's tools for a historical run's capabilities. See `docs/run-context.md` for startup declarations and asset provenance. Maintain ScummBench's `BENCHMARKS.md` with verified aggregate results, assistance, outcomes and comparison limits; historical rows now belong to ScummBench too; keep full private runs out of the public log.

The Play Game skill must capture startup context. After verifying the ending and saving the evidence, it leaves the dashboard running, closes any standalone spectator through its own MCP connection unless requested otherwise, and automatically queues `scripts/finalize-run.py`. Its bounded local worker waits for the exact gameplay turn's completion, exports and verifies the run, then registers the result in ScummBench's `BENCHMARKS.md` using `scummbench register-archive` idempotently. Verified archives form the local MLflow queue. Deliver them to the configured private tracker on an explicit `flush-mlflow` or `publish-mlflow` request. Report queued work as queued until `finalization.json` confirms success. Let the gameplay turn finish before checking the finalizer. Keep Git pushes and public publication outside this bookkeeping.

Before gameplay, the skill synchronizes AgentSCUMM's current branch with its configured upstream and records its clean commit separately from the selected local driver and gateway revisions. Compare `status.sourceRevision` with the actual ScummWEB driver installation, not an unused development checkout or the Production source revision. Follow the skill's restart approval and replacement verification procedure when needed. Routine read-only local inspection is preauthorized. Preserve saves, server configuration and unrelated sessions. Unverifiable executable provenance blocks gameplay.

The gameplay skill uses AgentSCUMM's standard MCP tools through Codex’s built-in client for game input and observations. Local run records and web research such as walkthroughs remain allowed. Other browser work follows the user's normal Brave preference.

## Autoresearch a gameplay strategy

Use [$agentscumm_autoresearch](.agents/skills/agentscumm_autoresearch/SKILL.md)
for one research round comparing up to three parallel gameplay subagents. Its
display name is `agentscumm: Autoresearch`. The first task is fixed to Flight of
the Amazon Queen's opening hotel and a launcher-configured laundry-room endpoint.
Rank verified successes by total submitted primitive actions, report evidence
and limitations, then wait for explicit user confirmation before another round.
Each trial owns an isolated MCP process/profile and ignored run directory.
Experiment conditions do not change normal launch or Play Game defaults.
Creating or editing the skill alone does not start gameplay.

Experiment instructions must be generic strategies applicable to any room.
Never supply room-specific solution hints, object combinations, coordinates,
hardcoded action recipes, or prior gameplay discoveries in player-facing
briefs, strategies, references, or dispatches. Each experiment must run with its
own visible AgentSCUMM spectator window; hidden trials are not valid comparisons.

## Price a conversation

Use [$agentscumm_price-thread](.agents/skills/agentscumm_price-thread/SKILL.md) to evaluate a Codex conversation's recorded token usage and calculate its hypothetical OpenAI API cost with the models actually used and current official rates. Its display name is `agentscumm: Price Thread`. This read-only analysis is separate from gameplay and requires no model API key. Report the usage cutoff, cache breakdown, context bands, and any processing-tier assumption; missing telemetry or pricing must remain explicit.

## Author a game internals map

Use [$agentscumm_game-internals-map-author](.agents/skills/agentscumm_game-internals-map-author/SKILL.md)
when the user asks to author or verify a map in ScummWEB's `data/game-internals/`.
Trace native state to the target edition and verify the milestone rules with
ScummWEB's tracker and AgentSCUMM telemetry as appropriate.
