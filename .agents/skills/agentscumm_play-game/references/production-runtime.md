# Local runtime and source pins

ScummBench loads the selected ScummWEB checkout's headless worker from
`agent-backbone/src/headless.js`. Require the input-enabled engine and
the authorized extracted edition under the configured games root.

`https://scummbench.tsilva.eu` serves the results explorer. The current gateway
supports local dashboard HTTP and standalone stdio MCP. Its web
deployment does not establish which gateway code executes locally. Keep its
actual installation clean and committed, or use a separate clean installation
pinned to a full commit. A non-Git package without verifiable startup commit
provenance does not satisfy the current gate.

## Choose an installed driver

Use a clean, committed ScummWEB driver installation independent of ongoing
development. A full commit pins its mechanical code. Record game data provenance separately. Verify the installation's package name, locked
dependencies, full HEAD and cleanliness. Do not change the development checkout's
branch or discard, stash, hide or commit its work to prepare this installation.
An absent clean installation is a setup blocker, not a request to commit the
development checkout. Dependency installation follows the normal supply-chain
policy; never share mutable source files with the dirty checkout.

For dashboard MCP, configure the local ScummBench checkout's ignored
`.local/dashboard.json` with absolute `scummweb`, `playerDir` and `games` paths.
For standalone stdio use `scummbench mcp --player-dir "$PWD" --scummweb /absolute/installed/scummweb --games /absolute/games`.
Preserve existing service routes, profiles, scopes and saves. Never interrupt
other games to change shared settings.

Changing the driver directory requires host reconfiguration/reconnection;
`session(operation="reload")` reloads the existing selection and cannot
select a new directory or bypass its cleanliness check. Follow the
[restart procedure](codex-mcp.md), including its approval requirements.
Verify the replacement's `status.scummbench.backbone_directory`, startup commits,
mediation and preserved profile. Do not claim that editing this skill reconfigured
an already connected MCP process.
