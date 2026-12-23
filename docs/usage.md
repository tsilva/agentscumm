# Usage and controls

Run commands from the repository root. For installation and a first playthrough, start with the [README](../README.md#quick-start).

## Connect to ScummBench

Follow the [setup guide](agentscumm-guide.md). Register one MCP named
`scummbench` at `http://127.0.0.1:47833/mcp`. Use a local input-enabled ScummWEB
build and extracted game directories. Set paths in ScummBench's ignored
`.local/dashboard.json` before startup if the defaults do not apply.

```json
{"games":"/absolute/games","scummweb":"/absolute/scummweb","playerDir":"/absolute/agentscumm"}
```

The games root defaults to `SCUMMBENCH_HEADLESS_GAMES` or
`<scummweb>/.local/replay/games`. Each edition has its own target directory.

## Spectator setup

Watching is optional. Open **Live runs** in the local dashboard. No AgentSCUMM
window, app bundle, browser installation or separate server is needed.

## Tools

Call `session(operation="status")` for the status object. Check
`status.scummbench.mediated`, both source revisions and `status.runtime`.
Select a launchable slug from `list_games`. Start with `session`, passing
`operation="start"`, `game` and the prepared `run_id`. The start response includes the
opening screenshot.
Use `session(operation="close")` to end a session.

## Game controls

Use `act(actions=[...])` with 1 to 32 ordered gestures and zero-based screenshot coordinates. Check `inputVersion: 2` before sending input. Every gesture releases all buttons and keys. The clock freezes between calls.

| Tuple | Effect |
| --- | --- |
| `["mm",x,y]` | Hover and allow time for feedback |
| `["mc",x,y,mode?]` | Click with left (default), right, middle, double, long or menu |
| `["md",x1,y1,x2,y2,button?]` | Drag from the first point to the second with left (default), right or middle |
| `["kp",key,ms?]` | Tap or hold one key or an array of up to eight simultaneous keys |
| `["kt",text]` | Type up to 256 printable ASCII characters, tabs or newlines. A newline presses Enter |
| `["w",ms]` | Advance game time by up to 10000 ms |
| `["s"]` | Observe without advancing time |

Use named keys such as `Enter`, `Escape`, `Insert` and `NumpadAdd`. Prefix a name from the session's static `controls` list with `@` to use its game binding. For example, where advertised, `["kp",["@run","@forward"],500]` holds both for half a second. For a hold menu (`menu: true`), use `["mc",x,y,"menu"]`, inspect the image, then click the desired icon or press Escape to cancel. The engine handles the native button, timing and release. If status shows `menuOpen: true`, inspect the preview with `["s"]`, choose an icon or press Escape.

Every batch returns the final view and any earlier explicit captures in order. A trailing `["s"]` is the final capture. Identical frames can return `unchanged`. A lone `["s"]` always returns an image. Allow up to eight explicit captures and 20000 ms of scheduled time including gesture overhead. Group predictable steps only. Stop before a choice that depends on an image.

After a lost reply, check the original session and use `session(operation="recover")` before another action to retrieve the last result. Verify the current scene with a lone screenshot. Never automatically repeat uncertain input. An error with a completed prefix confirms only that many gestures.

The dashboard can reattach a live game with `session(operation="resume", run_id=scope, previous_session_id=sessionId)`. An explicit close ends the game. Closing records a replay trace for diagnostics.

### Automatic session costs

Use one Codex thread per active game. Use the working manifest's
`preflight_scope` and `play_scope` as the respective start `run_id` values.
ScummBench's local collector reads the exact bound rollout under
`CODEX_HOME` (default `~/.codex`).
The helper saves a private thread binding under `.local/usage-scopes/`.
A resume refreshes the binding and retains the original play scope.

The collector takes a baseline on start, checks response IDs and cumulative
token counts, and sends new calls with normal MCP requests. Only model,
service tier and token counts go into the usage records. The collector does
not forward the thread, prompts, local paths or response IDs for accounting.
Close the session normally to collect the last delta. All recorded responses
in that thread between start and close count, including unrelated work.
The separate conversation archive covers a different time window.

ScummBench applies its dated OpenAI rates automatically, assuming standard
processing when the tier is absent. Its local price override still works.
The private manifest records API-equivalent USD, excluding unmeasured tool costs
and taxes. Missing or inconsistent telemetry, an unsupported price or an
interrupted session leaves the total unknown. No manual usage tool is needed.
A new game reads the current committed agent version without a dashboard restart.

Keep the dashboard process running for HTTP sessions. Its browser tab can close. Open the loopback
URL printed by the dashboard command to watch each game's frames and submitted actions.

## Parallel instances

Use separate connections, threads and scopes. Standalone stdio also works.
For each connection, run the following command from AgentSCUMM.

```sh
scummbench mcp --player-dir "$PWD" --games /absolute/games
```

Use `session(operation="reload")` only while idle. Check the new startup
commits. Reconnect the host for a new tool schema or installation path.

## Evaluator telemetry and stop conditions

The launcher accepts an evaluator-only condition before the MCP client starts a
game. For example, Queen's hotel laundry/downstairs room is room 71 in the
supported engine build:

```sh
scummbench mcp --player-dir "$PWD" --data-dir /absolute/trial \
  --stop-condition '{"all":[{"variable":"engine_id","equals":"queen"},{"variable":"room_id","equals":71},{"variable":"room_ready","equals":true}]}'
```

Launch the game through the usual MCP `session` tool after connecting. Each trial needs a
fresh directory for its private `runs/` journal, `variables.jsonl`,
`result.json` and terminal `result.json.png`.

Conditions are a nonempty `all` list of typed predicates. Room conditions
accept `engine_id` (string), `room_id` (integer), `room_name` (string), and
`room_ready` (boolean). Room snapshots include `schema_version` and
`native_time_ms`. ScummWEB must provide native evaluation hooks.
At the opening and after each input or wait, the evaluator reads queued
transitions. Missing required samples, queue overflow or invalid telemetry
block verification. No screenshot matching substitutes for native evidence.

A match stops delivery before the next tuple. The player sees
`{"phase":"ended"}`, any earlier requested captures and the terminal view. Close the
session and verify the private receipt, source revision, session ID, action
count and terminal image. The PNG shows the boundary after detection.
Closing early or exiting cleanly cannot establish success.

Keep evaluator files and browser/runtime inspection outside the player's tool
access when requiring evaluator-only information. Separate files and omitted MCP
fields do not isolate a player with unrestricted filesystem/browser access.

### Game variables

A runtime that publishes game variables exposes them as indexed banks.
Queen provides `game_state` with 211 signed integer slots. For example, slot
93 tracks the hotel escape sequence. To stop on a write from `0` to `1`,
pass this condition to the launcher:

```sh
--stop-condition '{"all":[{"variable":"engine_id","equals":"queen"},{"variable":"game_state.93","from":0,"equals":1}]}'
```

Omit `from` to match the value in a baseline or after any write. A baseline
after loading a save can satisfy equality. A predicate with `from` requires
an actual write. Variable predicates can be combined with other indexed
predicates and `engine_id`. Each condition supports one `from` predicate.
Room conditions are evaluated separately because room readiness describes
the last presented frame. Invalid slots, incompatible value types, and
runtimes without the game variable feed fail explicitly.

The evaluator log contains periodic `variables` rows with a `game_variables`
snapshot, plus every `game_variables_baseline` and `game_variables_change`
record in native order. A baseline replaces all banks. Each change includes
its bank, zero-based index, previous and new values, and native time. Query
the latest sampled value or watch the write history from outside the game:

```sh
jq -r 'select(.event == "variables" and .game_variables) | .game_variables.game_state[93]' variables.jsonl | tail -1
tail -F variables.jsonl | jq --unbuffered -c 'select(.event == "game_variables_change" and .bank == "game_state" and .index == 93)'
```

Variable success receipts include the matching native record as
`game_variable_match` and the bank snapshot at that point as `game_variables`.
Use the pinned runtime and game data when interpreting slot numbers.

### Story progress

Headless MCP recordings are diagnostic. Only report verified story progress
when the archive contains matching native samples. Keep historical evidence
and map revisions intact.

## Play Game skill

Use [$agentscumm_play-game](../.agents/skills/agentscumm_play-game/SKILL.md), displayed as **agentscumm: Play Game**, and name a game:

```text
$agentscumm_play-game Flight of the Amazon Queen
```

New runs use feedback-based pruning by default. To choose another
[catalog strategy](../.agents/skills/agentscumm_play-game/references/strategies.md),
include its ID or name in the request.

```text
$agentscumm_play-game Flight of the Amazon Queen using interaction-ranking
```

The skill records the selected instructions with the run and reuses them on resume
unless you choose a different strategy.

Codex launches the game and works toward its ending. Watch the run in the ScummBench dashboard. It keeps free-form memory, screenshots, references, and other working data in ignored `.local/<game-id>/<run-id>/`. Discovery, planning, and memory stay outside the MCP. You can ask it to resume a live run or stop at a chosen milestone; completion requires evidence from the game.

The repository owns the skill under `.agents/skills/agentscumm_play-game/`.

Before play, verify `status.scummbench.mediated: true`; missing ScummBench blocks gameplay. The skill requires a clean AgentSCUMM checkout synchronized with its upstream. The local ScummWEB driver can use a separate clean installation pinned to a full commit; unused development changes need no commit. Compare the executing installation at `status.scummbench.backbone_directory` with `status.sourceRevision.commit_id`, requiring repository `scummweb` and a clean startup. The actual ScummBench gateway must also be clean and committed; its public results site has no hosted gameplay MCP. See [local setup](../.agents/skills/agentscumm_play-game/references/production-runtime.md) and [Codex MCP recovery](../.agents/skills/agentscumm_play-game/references/codex-mcp.md).

Use ScummBench's MCP tools for all gameplay input and observations. Local run records and web research, including walkthroughs, remain available to support gameplay. Only the original live connection can resume a run.

The [MCP preflight](../.agents/skills/agentscumm_play-game/SKILL.md#test-mcp-tools-before-a-new-run) checks the three player tools in a disposable session. A failed check stops play and reports the failing operation. A pass starts a fresh game under a separate scope.

Play Game captures startup context and automatically queues verified run export and a local benchmark entry after observing the ending. The finalizer waits for that gameplay turn to finish so its final reply and usage are included. Its `finalization.json` receipt distinguishes queued work, success and archival failures; see [automatic finalization](run-context.md#automatic-finalization).

## Price Thread skill

Use [$agentscumm_price-thread](../.agents/skills/agentscumm_price-thread/SKILL.md), displayed as **agentscumm: Price Thread**, to estimate what a Codex conversation's recorded model-token usage would cost through the OpenAI API:

```text
$agentscumm_price-thread Calculate the API cost of my Flight of the Amazon Queen conversation.
```

The skill identifies the conversation, snapshots its recorded usage, resolves the models and reasoning efforts used, and fetches current official pricing. Its Python standard-library helper deduplicates response records, checks cumulative coverage, and prices each request using the applicable context band. Cached input and reasoning output are counted once. Reports include the usage cutoff and any assumed processing tier. Missing telemetry or unsupported pricing produces an explicit limitation instead of an invented total. No API key, gameplay session, or paid model request is required; the estimate preserves recorded cache usage and excludes unmeasured tool charges and taxes.

The skill is discoverable inside this repository. Test the helper with:

```sh
python3 -B -m unittest discover -s .agents/skills/agentscumm_price-thread/tests -v
```
