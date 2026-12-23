# AgentSCUMM

Use [$agentscumm_play-game](.agents/skills/agentscumm_play-game/SKILL.md)
when asked to play, finish, continue or resume a game. Its display name is
`agentscumm: Play Game`. Keep puzzle solving, strategy and memory in the skill.

Use only Codex's built-in ScummBench MCP connection for gameplay. Check
`session(operation="status")` and require `status.scummbench.mediated: true`
before play. ScummBench connects to ScummWEB. Never drive the engine directly.
Watch dashboard games in **Live runs**. Leave the dashboard and unrelated
sessions running.

Follow the skill's clean checkout, runtime verification and restart rules.
ScummBench reads the player name and version from `package.json` and the
commit from Git. There is no AgentSCUMM build or package install.

Use a separate Codex thread per active game. Keep notes, session identifiers
and screenshots in the ignored `.local/<game-id>/<run-id>/` directory.
Preserve existing private runs and saves. Never commit gameplay data.

## Development log

In each change commit, add one short [DEVLOG](DEVLOG.md) row with what
changed and why. Use the version or subject until the hash is known.
Mark unmeasured results pending. Once measured, update that row with
the tested hash, run count and aggregate result. Keep raw evidence private.
Results-only commits update existing rows.
