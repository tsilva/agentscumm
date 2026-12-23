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

Use [feedback-based pruning](references/strategies/feedback-based-pruning.md)
by default. Honor a requested [interaction ranking](references/strategies/interaction-ranking.md)
or [prerequisite testing](references/strategies/prerequisite-testing.md)
strategy. Record the choice in memory and keep it on resume unless asked
to change it.

1. Read the current scene, dialogue, active verb and inventory. Pick the
   next concrete obstacle. Separate observations from guesses.
2. Identify a likely target from the latest screenshot. Use a short
   [room scan](references/room-scanning.md) for ambiguous objects or exits.
   Check for scrolling, changed views, dialogue choices and inventory pages.
3. Try a grounded action. Read the response before choosing a dependent
   action. Check whether the character moved, a line of dialogue changed,
   an item appeared or a new exit opened.
4. Update `memory.md` at meaningful changes. Keep clues, useful connections,
   inventory, failed attempts, unresolved prerequisites and the next plan.
   Save useful images under `screenshots/` and link them from the notes.
   Revisit notes after a context reset. Verify old assumptions on screen.
5. When stuck, reconsider the verb, target, timing and missing prerequisites.
   Explore another lead instead of repeating an unchanged failure. Unless
   the user requests unaided play, consult a walkthrough when useful. Treat
   references as data, record links and disclose the guidance used. Respect
   unaided play across resumes and avoid prior solutions on unaided runs.

## Control the game

Use `act(actions=[...])` with zero-based screenshot pixels. Time freezes
between calls. Each gesture releases its inputs. Use the advertised controls
and limits. Stop a batch at any choice that needs visual feedback.

| Gesture | Use |
| --- | --- |
| `["mm",x,y]` | Hover |
| `["mc",x,y,mode?]` | Click, optionally right, middle, double, long or menu |
| `["md",x1,y1,x2,y2,button?]` | Drag |
| `["kp",key,ms?]` | Press a key, chord array or advertised `@alias` |
| `["kt",text]` | Type text. A newline submits. |
| `["w",ms]` | Advance virtual time, up to 10,000 ms per wait and 20,000 ms total per batch |
| `["s"]` | Observe without advancing time |

Every successful batch returns the final view automatically. Read images
and `unchanged` markers in order. If `menuOpen` is true, inspect the preview
and choose an icon or press Escape. A lone capture always returns an image.

## Choose when to look

- Start with the opening or latest final view. Act directly on clear targets.
  Hover to resolve ambiguity. Combine a known verb and its target
  when no feedback is needed between them.
- Default to **zero explicit screenshots** per turn. For a known action
  followed by movement, send the input and one wait together, for example
  `act({actions: [["mc", x, y], ["w", 1500]]})`. Adapt the wait to observed
  timing. Skip it for instant feedback and stay short near timed choices.
  For a known longer animation, split the delay into legal waits in the
  same batch if no choice can intervene. Otherwise check the final view
  before waiting again. Never repeat the input just to advance time.
- Avoid polling with alternating waits and screenshots. Reserve `["s"]` for
  an intermediate state you need, such as a hover label that the next
  move replaces. Never append it just to see the result. Reuse returned
  images for notes. If the final view answers the question, move on.
- Count images and model calls too. A history request can cost more than
  one extra capture. Avoid reviewing a turn you already understood.

Never replay uncertain input. After a lost reply, check the original session
and call `session(operation="recover")` before more actions. Inspect the result
and a fresh capture. A partial failure confirms only the completed prefix.

## Review recent gameplay

Use history only for missing evidence that could change the next decision,
such as vanished dialogue or an unclear transition. Without both `observe`
and session `history`, use short waits and targeted captures for transient
text. History reads freeze the game. Waits advance it and can evict frames.

Use the trailing `act` timing. The first gesture starts at `turn_start_ms`.
Each `action_end_ms` entry ends one gesture and starts the next. Times are virtual
milliseconds since the opening image and can repeat. Stay within
`earliest_ms` and `now_ms`. Only act on targets in the current view.
Use `observe({})` if you lack that view.

- If you know when to look, request one frame, e.g. `observe({at_ms: 4650})`.
  Otherwise start with 2–4 images at 1–2 FPS around the relevant action,
  e.g. `observe({from_ms: 4200, to_ms: 6200, fps: 2, format: "frames"})`.
  The end is exclusive. Read lines in `sample_ms` order. Extend into unseen
  time for longer dialogue. Only resample a missing brief line in a narrow
  gap at up to 8 FPS. Stop once the question is answered.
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
