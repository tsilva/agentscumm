---
name: agentscumm_play-game
description: Play, finish or resume a named adventure game through ScummBench MCP. Solve puzzles using screenshots, recent gameplay, inventory and persistent notes.
---

# Play Game

Pursue the user's goal, normally the ending. Use only the built-in `scummbench`
MCP tools for gameplay. Read their current schemas. Never drive ScummWEB
directly or use a browser, spectator, or private engine state to play.
Keep one Codex thread per active game. Watch dashboard games in **Live runs**.

## Connect safely

1. Locate AgentSCUMM from this skill's real path. Require a committed, clean
   checkout with `git status --porcelain=v1 --untracked-files=all`. If dirty,
   show the paths and ask the user to commit. Never stash, hide, discard or
   commit work to pass this check. Sync the current branch once per task with
   its configured upstream using `git pull --no-rebase` under the user's Git
   transport rules. Stop on missing or ambiguous upstream, failed sync or
   conflicts. Recheck cleanliness and record the full HEAD and package identity.
2. Call `session(operation="status")`. Require `scummbench.mediated: true`,
   `scummbench.results_owner: scummbench`, `runtime: headless` and
   `inputVersion: 2`. Use `list_games` to identify the installed, launchable
   edition. Clarify only an ambiguous or unavailable selection.
3. Verify the running gateway's `scummbench.source_revision` against the
   actual ScummBench installation (see `scummbench paths`) and
   `sourceRevision` against the ScummWEB checkout at
   `scummbench.backbone_directory`. Check package names, clean Git status,
   full HEAD matching each loaded `commit_id`, and `dirty: false`.
   Ignore unused development checkouts. Stop if verification fails.
4. For a stale or dirty startup, explain the mismatch and risk of losing
   the game. Ask whether to restart this connection and continue. Without
   approval, preserve the session and stop. With approval, require clean
   sources, prefer `session(operation="reload")` while idle or reconnect
   through Codex, then recheck status and both revisions. Preserve settings,
   profiles and unrelated games. Never restart a shared dashboard or kill
   an unidentified process. Report an interrupted game as lost.

## Start or resume

Keep each game under the checkout's ignored `.local/<game-id>/<run-id>/`.
Use the catalog slug and a fresh lowercase UUID for a new run. Generate it
with `node -p "require('node:crypto').randomUUID()"`. Check that `/.local/`
is in the root .gitignore, `git check-ignore` excludes the path and
`git ls-files -- .local` is empty. Reject symlinks and directory collisions.
Keep private files out of Git.

- **Start** only on an idle connection. Create the directory, `memory.md`
  and a small `run.json` with the slug, UUID as `play_scope`, and starting
  player version and commit. Call
  `session(operation="start", game=SLUG, run_id=UUID)` once. Inspect the
  opening screenshot and check status. Match `scummbench.agent` label,
  version, commit and clean flag to this checkout. Save `sessionId` and
  the separate `scummbench.run_id` in the manifest.
- **Resume** by reading the existing manifest, notes and relevant images.
  Use the original `play_scope`, even if the directory name differs.
  If HTTP disconnected, use an idle connection and call
  `session(operation="resume", run_id=ORIGINAL_SCOPE, previous_session_id=ORIGINAL_SESSION_ID)`.
  Preserve the original player identity and record any later clean revision.
  Only a live game can resume. Never start over and call it a continuation.

Before input, verify ready status, mediation, game, `runId` equal to the play
scope, and `sessionId` matching the intended session. On resume, check the
original session identity and take a fresh screenshot before acting. Leave
other games alone. Never guess identifiers or use the dashboard run ID as
the play scope.

## Solve the game

Count calls from your own tool responses. Leave benchmark accounting to
the evaluator. If asked for cost, report a total only if supplied in the
session responses. Otherwise state that it was unavailable. Do not read
backend run files.

Use [feedback-based pruning](references/strategies/feedback-based-pruning.md)
unless the user requests [interaction ranking](references/strategies/interaction-ranking.md)
or [prerequisite testing](references/strategies/prerequisite-testing.md).
Record the strategy and keep it on resume unless asked to change it.

Work backward from the immediate goal. Pick the missing condition and a
move that could satisfy it or reveal the next step. Do this as part of
the action, without a planning call.

- **New room.** First locate people and ways through the room, including
  paths in the background. When safe, try a new route or ask about the
  obstacle before searching every object. If a click only walks partway,
  check for continued movement and aim at the far end of the path.
  Keep a short list of unexplored routes for later.
- **Blocked route.** Seek the missing prerequisite elsewhere. Before
  backtracking, check untried exits and people in the current room.
  Return for a side puzzle when there is a concrete link to your goal.
  Revisit a dialogue topic when new information changes what you can say.
- **Object puzzle.** Rank visible targets by the physical effect you
  need and their position relative to the obstacle. Try a plausible
  pickup or control. Follow what it reveals immediately. A blank hover
  is inconclusive. For a strong candidate, test one other part of its
  visible shape or use the intended verb directly before ruling it out.
  Compare independent hovers in one call.
- **Stalled search.** If the last few actions only identified scenery
  or repeated refusals, take a different route, try another area of
  the screen or talk to someone. Defer speculative item combinations.

Use the latest view, active verb, dialogue and inventory. Separate facts
from guesses. On meaningful changes, append clues, inventory changes,
useful targets, failed approaches and the next lead to `memory.md`.
Link evidence under `screenshots/`. Use direct file writes for notes
and images. Avoid shell here-documents in restricted environments.
When practical, save notes alongside the next tool call. Check full results
locally and send only relevant fields, images and errors into context.
Keep a short summary of goals, inventory and open clues. Reuse results
without sending the same images or full logs back into context.
After a context reset or revisit, retrieve only relevant notes and images.
Verify targets again if the view, inventory page or controls changed.

Apply refusals to the whole idea. Changing the verb, coordinates or item
without new evidence still counts as the same attempt. If speech or motion
is still blocking input, allow it to finish before the next gesture.
Check the active verb and target before correcting a confirmed miss.
After two attempts without a new clue or state change, leave that
obstacle. Return when you can say what changed.

When allowed, consult a walkthrough if useful and disclose the guidance.
In unaided runs never consult walkthroughs or prior solutions.

## Control the game

Use `act(actions=[...])` with zero-based screenshot pixels. Time freezes
between calls. Gestures release their inputs. Stop before any choice
that depends on new feedback.

| Gesture | Use |
| --- | --- |
| `["mm",x,y]` | Hover |
| `["mc",x,y,mode?]` | Click, optionally right, middle, double, long or menu |
| `["md",x1,y1,x2,y2,button?]` | Drag |
| `["kp",key,ms?]` | Press a key, chord array or advertised `@alias` |
| `["kt",text]` | Type text. A newline submits. |
| `["w",ms]` | Advance time, at most 10,000 ms per wait and 20,000 ms total per batch |
| `["s"]` | Observe without advancing time |

Read images and `unchanged` markers in order. The final view is automatic.
Default to no explicit screenshots. A lone capture always returns an image.
If `menuOpen` is true, inspect the preview and choose an icon or press Escape.

Never replay uncertain input. After a lost reply, check the original session
and call `session(operation="recover")` before more actions. Inspect the result
and a fresh capture. A partial failure confirms only the completed prefix.

## Match observation to the scene

Prefer one `act` per decision. For movement, inventory, verb selection
and ordinary interactions, use just the automatic final view. Avoid
checking each step. An intermediate capture is useful when a specific
transient clue could change your plan. For speech, time a single capture
to the likely reply, e.g. `["w",1400],["s"],["w",2600]` for a line that
appears after a second and clears by four. Adjust to the observed pace.

- **Exploring.** Act on clear targets. If labels would change the plan, batch
  two independent hovers with one capture between them. Reuse known
  labels. Expand a [room scan](references/room-scanning.md) only when useful.
- **Acting or walking.** Batch the known verb, target and travel time.
  Include time for the interaction to finish. Skip waits for instant
  feedback. If still moving, allow the remaining travel time. If idle
  and unchanged, check the target or route before waiting again.
- **Dialogue.** Read the options. When replies advance automatically and
  the next choice waits for input, select and allow one exchange in the
  same call. With history, try 6–8 seconds and capture the likely reply
  partway through. Adjust up to 10 seconds for long answers. Read the
  dialogue before choosing again.
- **Cutscenes.** With history, advance uninterrupted scenes 8–10 seconds,
  then up to two waits totaling 20 seconds if safe. Reassess on return
  of control. Never send a speculative click to skip a scene.

Keep waits short near timed choices, unknown controls and interruptible
events. Only use long waits when history is available and no decision
can expire. Without history, allow time to read speech in the batch.

## Review recent gameplay

Use history only with both `observe` and session `history`. Before a read,
identify a missed clue or line and what it could change. If the current
view settles the question, act on it. Do not review routine movement,
known refusals or successful actions just to confirm them.

Use the trailing `act` timing in virtual milliseconds since the opening.
The first gesture begins at `turn_start_ms`. Each `action_end_ms` entry
ends one gesture and starts the next. Times can repeat. Read within
`earliest_ms` and `now_ms` before a wait evicts evidence.
History reads leave the game parked. Only act on the current view.

- Use `observe({at_ms: 4650})` for one missing moment, or `observe({})`
  if the current view is unavailable. For a missing line, try one frame near
  the middle of the gap. For a longer exchange, sample at 1 FPS, e.g.
  `observe({from_ms: 4200, to_ms: 8200, fps: 1, format: "frames"})`.
  Use actual bounds. The end is exclusive. For a cutscene, start at
  0.5 FPS around the transition. Start with 2–3 images, read in
  `sample_ms` order and extend into unseen time if needed. Increase
  to 2–8 FPS only inside a gap with missing text or motion. Stop as
  soon as you have the evidence. Reuse results for notes.
- For motion, request the same range with `format: "video"` when the client
  and model can inspect an embedded MP4. Confirm you can see the action.
  A resource URI, base64 string, timestamps or a tool success alone cannot
  establish what happened. If the clip is inaccessible, use PNGs for that
  interval and record the limitation. Never print the media blob.
- Keep requests small. Omit `to_ms` to read through the current time. Split
  large windows or lower FPS on a size error. History holds up to a minute
  and may be shorter. Never replay a gesture to recover missing media.

## Finish or pause

Continue through ordinary setbacks until the goal, a user limit, a pause
or a concrete blocker. Verify an ending through explicit evidence such as
an epilogue or credits. Save and inspect the ending image, then record the
outcome in memory. Close only the completed game with
`session(operation="close")` unless asked to keep it active. Leave the
dashboard running. On pause, a partial goal, missing evidence or a blocker,
preserve the live session and the next step. Closing a game ends it.

Report the outcome, relevant assistance, evidence or blocker, and run
directory. State whether the game remains live and flag any failed close.
