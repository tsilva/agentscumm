# Codex MCP setup and recovery

Install the editable ScummBench checkout and register the URL once.

```sh
uv tool install --editable /path/to/scummbench --exclude-newer "24 hours"
codex mcp add scummbench --url http://127.0.0.1:47833/mcp
```

Start `scummbench dashboard` before connecting Codex and leave the process running.
Use its printed MCP URL, with `tool_timeout_sec` at least 60. The browser tab is
optional. Each connection owns an isolated worker. Use `scummbench` tools for
`list_games`, `session` and `act`. Read status with `session(operation="status")`. For standalone operation use
`scummbench mcp --player-dir "$PWD" --games /absolute/games` from AgentSCUMM
as the stdio command.

See [local runtime and source pins](production-runtime.md) for directory selection. A dirty unused
ScummWEB development checkout does not block play. ScummBench's public website
does not supply a hosted gameplay gateway.

## User-approved restart

If the selected gateway or driver reports a stale commit or dirty startup revision, show the mismatch and ask whether to restart this MCP connection and continue. Wait: yes authorizes the restart and continuation; no stops the run. Reuse approval already given for that same mismatch. Before a restart, require clean committed AgentSCUMM and the actual selected ScummBench and ScummWEB installations. Committing files does not refresh processes already running.

After approval:

1. Identify the selected connection using `serverPid`, `dataDir` and the local parent/child process relationship. Resolve the gateway process as well as its backbone; restarting only the backend leaves an older gateway loaded. Verify process identity again immediately before a targeted termination, since PIDs can be reused. Do not stop another instance or profile.
2. Explain that restarting discards an active game before requesting approval. Preserve run evidence, configuration and unrelated sessions.
3. For unchanged installations, prefer `session(operation="reload")` while idle. A different driver path requires supported host reconfiguration/reconnection, preserving the other settings. If stopping the identified connection's processes is necessary, the user's yes authorizes that targeted termination. Reconnect the selected HTTP client through the host. Never restart a shared dashboard to reload one worker. Do not use `pkill`, `killall`, a direct backbone, a detached replacement, or a separate shell MCP client for gameplay. Termination alone does not establish that the host will reconnect.
4. Call `session(operation="status")` through the replacement built-in connection. Require ScummBench mediation and clean startup commits matching both the ScummBench and ScummWEB checkouts; keep AgentSCUMM's clean baseline separate. Record the verified provenance and report any lost session.

If no supported host relaunch path is available, report the missing capability and leave the run resumable. Do not terminate a working connection merely to discover whether it might auto-reconnect. Do not claim successful relaunch without a status response from the replacement connection.

Only a still-connected game can resume. Preserve old save profiles as historical data.
