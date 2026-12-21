# Codex MCP setup and recovery

Install the editable ScummBench checkout and register the URL once.

```sh
uv tool install --editable /path/to/scummbench --exclude-newer "24 hours"
codex mcp add agentscumm --url http://127.0.0.1:47833/mcp
```

Start `scummbench dashboard` before connecting Codex and leave the process running.
Use its printed MCP URL, with `tool_timeout_sec` at least 60. The browser tab is
optional. Each connection owns an isolated worker. Use `agentscumm` tools for
`status`, `session`, `observe` and `act`. For headless operation use
`scummbench mcp --player-dir "$PWD" -- [backbone arguments]` from AgentSCUMM
as the stdio command. Preserve old save profiles via standalone `--data-dir`.

Ordinary play selects `https://scummweb.tsilva.eu` and a separate pinned local
driver installation. See [production runtime and source pins](production-runtime.md)
for registration, directory selection and deployment provenance. A dirty unused
ScummWEB development checkout does not block play. ScummBench's public website
does not supply a hosted gameplay gateway.

## User-approved restart

If the selected gateway or driver reports a stale commit or dirty startup revision, show the mismatch and ask whether to restart this MCP connection and continue. Wait: yes authorizes the restart and continuation; no stops the run. Reuse approval already given for that same mismatch. Before a restart, require clean committed AgentSCUMM and the actual selected ScummBench and ScummWEB installations. Committing files does not refresh processes already running.

After approval:

1. Identify the selected connection using `status.instanceId`, `serverPid`, `dataDir` and the local parent/child process relationship. Resolve the gateway process as well as its backbone; restarting only the backend leaves an older gateway loaded. Verify process identity again immediately before a targeted termination, since PIDs can be reused. Do not stop another instance or profile.
2. Save any active progress through MCP and record its run ID, slot and profile. Preserve the existing endpoint, arguments, configuration, data directory and saves.
3. For unchanged installations, prefer the exposed `mcp_runtime(operation="reload")` while idle. Save and close an active session first, preserving its run ID for Continue. A different driver path requires supported host reconfiguration/reconnection, preserving the other settings. If stopping the identified connection's processes is necessary, the user's yes authorizes that targeted termination. Reconnect the selected HTTP client through the host. Never restart a shared dashboard to reload one worker. Do not use `pkill`, `killall`, a direct backbone, a detached replacement, or a separate shell MCP client for gameplay. Termination alone does not establish that the host will reconnect.
4. Call `status` through the replacement built-in connection. Require ScummBench mediation and clean startup commits matching both the ScummBench and ScummWEB checkouts; keep AgentSCUMM's clean baseline separate. Record the verified provenance and continue the requested playthrough automatically.

If no supported host relaunch path is available, report the missing capability and leave the run resumable. Do not terminate a working connection merely to discover whether it might auto-reconnect. Do not claim successful relaunch without a status response from the replacement connection.

For persistent or isolated saves, configure `--instance NAME` or `--data-dir PATH` on the server command. To resume a previous run, reuse its original data directory and pass its recorded `run_id` to `session` with `mode: "continue"`. Historical fallback runs stored the data directory at `RUN_DIRECTORY/browser` and the save-scope ID in `RUN_DIRECTORY/run-scope.json`. Keep that profile intact and check that its previous owner has exited before connecting. Older unscoped saves use Continue without a run ID.

Require `status.scummbench.mediated: true` on every new gameplay connection. ScummBench connects directly to ScummWEB's backbone. Do not launch the retired AgentSCUMM `src/server.js` or bypass ScummBench. Preserve existing live connections until their sessions finish; new connections use the dashboard endpoint.
