# Production runtime and source pins

## What executes where

Ordinary play uses `https://scummweb.tsilva.eu` for the deployed browser shell,
ScummVM engine and game delivery. `--base-url` chooses that origin; it does not
replace the local mechanical driver. ScummBench launches the local
`agent-backbone/src/server.js` from the ScummWEB installation selected by
`SCUMMWEB_DIR` or `scummbench mcp --scummweb PATH -- ...`.

`https://scummbench.tsilva.eu` serves the results explorer. The current gateway
supports local stdio MCP, not a hosted gameplay connection at that URL. Its web
deployment does not establish which gateway code executes locally. Keep its
actual installation clean and committed, or use a separate clean installation
pinned to a full commit. A non-Git package without verifiable startup commit
provenance does not satisfy the current gate.

## Choose an installed driver

Use a clean, committed ScummWEB driver installation independent of ongoing
development. A full commit pins its mechanical code; it need not match the
Production application's commit. Verify the installation's package name, locked
dependencies, full HEAD and cleanliness. Do not change the development checkout's
branch or discard, stash, hide or commit its work to prepare this installation.
An absent clean installation is a setup blocker, not a request to commit the
development checkout. Dependency installation follows the normal supply-chain
policy; never share mutable source files with the dirty checkout.

For a new Codex MCP registration, the supported selection is:

```sh
codex mcp add agentscumm --env SCUMMWEB_DIR=/absolute/installed/scummweb -- \
  node "$PWD/src/index.js" --base-url https://scummweb.tsilva.eu
```

Run that initial-registration example from AgentSCUMM. For an existing connection,
preserve all existing arguments, approved service routing, environment bindings,
instance/data directory and saves; change only the selected driver/origin.
AgentSCUMM forwards arguments after ScummBench's separator, so `--scummweb`
cannot be passed through its `src/index.js`; use `SCUMMWEB_DIR` there.

Changing the driver directory requires host reconfiguration/reconnection;
`mcp_runtime(operation="reload")` reloads the existing selection and cannot
select a new directory or bypass its cleanliness check. Follow the
[restart procedure](codex-mcp.md), including its approval and save requirements.
Verify the replacement's `status.scummbench.backbone_directory`, startup commits,
mediation and preserved profile. Do not claim that editing this skill reconfigured
an already connected MCP process.

## Record the served runtime

Before each fresh launch or Continue, verify `list_games.baseUrl` equals the
selected origin. After the run directory is initialized, retrieve that origin's
public `/runtime-version.json` with a bounded read-only HTTP request; keep its raw
response, retrieval time and URL in the run directory and reference it in memory.
After readiness, verify `status.url` has the same origin. Game observations and
inputs still use the built-in MCP connection exclusively.

The manifest advertises content versions for `/scummvm.html`, `/scummvm.js` and
`/scummvm.wasm`. Record it separately from local driver and gateway startup
commits. It is a deployment observation, not proof of the loaded page's exact
bytes, a full Production source commit, or a game-asset checksum audit. Missing
or invalid metadata stays explicitly unknown; do not substitute local files or
block otherwise verified play solely for that observation gap.

The Production alias follows deployments; it is not an immutable version lock.
Recheck on resume/relaunch, append new observations, and disclose changes without
replacing earlier provenance. Never restart a live game just to adopt a newer
deployment. Only claim a fixed served version when an immutable deployment URL
or loaded-runtime evidence actually verifies it; preserve an explicitly selected
origin rather than silently switching to such a URL.
