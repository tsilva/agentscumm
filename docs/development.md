# Development and verification

Run commands from the repository root.

```sh
pnpm check
pnpm test
```

`pnpm check` parses the Python scripts, tests and skill helpers.
`pnpm test` exercises run preparation, versioning, conversation export,
tuple accounting, legacy archives, finalization and research scoring.
Use an installed ScummBench CLI for the local registry checks.
These tests need no browser, desktop, game assets or model requests.

## Runtime ownership

AgentSCUMM owns skills, memory and run evidence. ScummBench implements the
MCP and dashboard. Run `pnpm check` and `pnpm test` there for protocol tests.
ScummWEB owns gesture timing and release, screenshots, the engine and native telemetry.
Use `pnpm check:backbone` and `pnpm test:backbone` there. See the
[backbone guide](https://github.com/tsilva/scummweb/blob/main/docs/agent-backbone.md)
for additional integration checks.

## Story progress integration

[ScummWEB owns the maps and tracker](https://github.com/tsilva/scummweb/blob/main/docs/game-progress.md).
The agent archives available progress samples separately from gameplay.
Use the [map author skill](../.agents/skills/agentscumm_game-internals-map-author/SKILL.md)
for research with private evaluator logs outside player observations.

Dependency policy uses pnpm's 24-hour minimum release age and blocks exotic transitive dependency sources. Lifecycle scripts are disabled.

Project considerations and future work live in the ignored root `INBOX.md`. Imported source notes remain in ignored `.local/repo-inbox/`; local-only material requires independent backup.

The repository-owned `agentscumm_autoresearch` skill coordinates one round of up
to three isolated players and uses its standard-library `scripts/research.py`
helper to prepare and score evidence. `pnpm test:autoresearch` runs synthetic
evidence tests without launching games or calling models. They cover isolated
starting manifests, windowless launch settings, opt-in endpoint arguments,
clean-checkout refusal, pending processes, canceled trailing actions, replay accounting, failed/late/unverified
trials, ties, runtime drift, and fresh round lineage. `pnpm test` includes them.
See the skill for the user-confirmed round boundary and actual gameplay procedure.
Player-facing experiment instructions must be generic strategies usable in any
room, without solution hints, hardcoded gameplay recipes, or prior gameplay
discoveries. Each trial has a separate ScummBench live feed.
The coordinator reviews those protocol requirements separately from the helper's
mechanical scoring checks.
