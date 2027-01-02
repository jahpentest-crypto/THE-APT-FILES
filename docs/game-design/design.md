# THE APT FILES: Red vs Blue (game design, draft 0.1)

**Goal:** let players experience both sides of Case File 001, *The Silent Phantom*. Red plays the Phantom and tries to reach the objective unseen. Blue plays Marcus, Nina and Alex and tries to catch the intrusion, contain it and keep the evidence.

This is a teaching game. It is not a live-hacking platform. Nothing in it touches a real system, and it has no code-writing or exploit-building mechanic.

## Core loop

Eight rounds, one per scene in File 001. Each round:
1. **Red** picks one action from the Phantom's menu. Each action is a card with an ATT&CK ID, a noise level and a stealth cost.
2. **Blue** receives a fictional telemetry feed for that round. The feed is scripted, with some random noise. Blue picks up to two actions from the team menu.
3. The round resolves. Points and the scene's caption are shown.

At the end, the game shows the real timeline next to each player's choices.

## Red: The Phantom

Red doesn't write code. Red picks from abstract action cards, such as:
- *Abuse a trusted update path* (T1195.002)
- *Use a valid account* (T1078)
- *Run a signed admin script* (T1059.001)
- *Send a slow outbound check-in* (T1041)

Each card describes a technique in plain words. No commands, tool strings or payloads appear in the game.

**Red wins** by reaching the File 001 objective without being contained.
**Red loses points** for noise. A card that is too loud, or repeated, gets flagged.

## Blue: The team

Blue's menu:
- **Investigate** (check a source)
- **Correlate** (connect two signals)
- **Query detection** (check whether a detection fired)
- **Contain** (isolate a host or revoke an account)
- **Preserve evidence** (keep logs before cleaning up)

**Blue scores** for a correct containment, for time to the first correct detection, and for preserved evidence.

**Blue loses points** for false containment. The key lesson from the comic is already built in: *"A legitimate administration tool can still be used in an intrusion. The tool name alone is not the verdict."* Blue is penalised for isolating a tool based on its name alone.

## Scene map (File 001)

| Round | Scene | Red card (ATT&CK) | Blue decision point |
|---|---|---|---|
| 1 | The build server | Abuse a trusted update path (T1195.002) | Spot unusual build-server activity early |
| 2 | The quiet morning | Slow outbound check-in (T1041) | Notice traffic drifting from its baseline |
| 3 | The borrowed key | Use a valid account (T1078) | Tell a valid login from a stolen one |
| 4 | A familiar tool | Run a signed admin script (T1059.001) | Judge the context, not the tool's name |
| 5 | The first anomaly | Correlate update host and identity activity | Bring independent signals together |
| 6 | Checkmate | Red pushes to the objective | Coordinate containment and evidence |
| 7 | The last light | Final beacon, then silence | Keep monitoring after containment |
| 8 | Debrief | — | Compare both timelines |

The scene titles, captions and ATT&CK IDs come straight from `season-data.js`, so the game stays in step with the comic.

## Scoring and debrief

- Each round gives points for the right choice and takes points for the wrong one.
- The debrief shows the real timeline, the ATT&CK IDs and a short "what Nina would check next" note.
- The game says plainly that it is practice, not a certification.

## Scope for the first version

- **One case (File 001)**, played single-player against a scripted Red, or hotseat with two people.
- **Static page, no accounts, no server.** Scores stay on the player's device. This keeps the site's strict security policy, which allows no outbound requests.
- **No leaderboard yet.** A leaderboard needs a backend, which would be a separate decision.
- **Fictional telemetry only**, generated from scripts. No real logs, no real hostnames, no real tools.

## Roadmap

1. **Paper prototype.** Test the cards and scoring with 5 to 10 people in a room. Expect to change the scoring after this.
2. **Browser MVP** for File 001, with a short playtest survey.
3. **More cases**, one season at a time.
4. **Isolated labs** (separate decision): each player gets a private, offline range with deliberately vulnerable targets. This needs hosting, abuse controls and a cost plan before it's built.

## Success measures

- Can players finish a round and say which signal told them what happened?
- Do players on the Blue side pause before isolating a legitimate tool?
- Do players want to play the other side?

## Open questions

- Should the first version have a single-player Red AI, or is hotseat enough?
- Who will run the paper playtests?
- Do you want a short "what you learned" card that players can share? It would be a good way to promote the comic.
