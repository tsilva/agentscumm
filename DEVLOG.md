# AgentSCUMM development log

Flight of the Amazon Queen · GPT-6.3 Astra · 80 action calls per run

| Version · commit | What changed and why | Observed result | Milestones/$ |
|---|---|---|---:|
| 0.4.22 `0c42469` | Check exits and talk to people before backtracking. If hovering shows no label, try another spot to avoid missing a small target. | Both runs reached Lola’s dressing room. | 2.783 |
| 0.4.21 `cc8853b` | Work backward from a blocked goal. After two failed attempts, look for the missing clue or item elsewhere. | One run reached Lola. The other never reached the lobby. | 1.952 |
| 0.4.20 `69ca389` | Use the final screen for routine actions. After a clear refusal, follow a new lead to avoid wasting turns on retries. | Both runs reached the lobby, averaging 137 images each. | 1.965 |
| 0.4.19 `452473d` | Capture brief replies during the action so the agent can read them without requesting past frames. | In one run, history requests fell from 16 to 4, but images rose from 160 to 200. | 1.664 |
| 0.4.18 `6c6e7cc` | Match waits to walking, speech and cutscenes so the agent checks the screen when something is likely to have changed. | The baseline run reached 6 milestones. | 1.952 |

Higher is better. Each score divides total screen-verified milestones by total estimated API cost in USD.
