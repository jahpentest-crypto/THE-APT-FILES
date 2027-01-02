# THE APT FILES: Red vs Blue (game design, draft 0.1)

**Goal:** let players experience both sides of Case File 001, *The Silent Phantom*. Red plays the Phantom and tries to reach the objective unseen. Blue plays Marcus, Nina and Alex and tries to catch the intrusion, contain it and keep the evidence.

This is a teaching game. It is not a live-hacking platform. Nothing in it touches a real system, and it has no code-writing or exploit-building mechanic.

## Seats and players

A session has **four seats**: the Phantom (Red), Marcus, Nina and Alex (Blue).

- Any seat can be played by a person or by a **bot**.
- A session can have **one to three people**. The remaining seats are bots, so there is always at least one bot.
- Players can pick their seat, or the game can assign one.
- A solo player can take any seat and play against bots in the others.

## Bots (simulated players)

Bots play by the same rules and use the same menus as people. They are not a separate attack engine.

- **Phantom bot:** follows the File 001 storyline, with a few scripted branches and some randomness. It only picks from the action cards, so it can't plan new attacks.
- **Blue bots:** follow a fixed rule set, such as "investigate the flagged signal first" and "preserve evidence before containing." They never use the full feed, so they can't solve the case unusually fast.
- **No AI model in the first version.** Rule-based bots are predictable, easy to test and free to run. A language model could later act as a coach or a hint system, but not as an attacker.
- **Difficulty** is set by how many signals the bots notice and how often they make the wrong containment call.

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

- **One case (File 001)**, playable from one player up to three people, with bots filling the remaining seats.
- **Static page, no accounts, no server.** Scores stay on the player's device. This keeps the site's strict security policy, which allows no outbound requests.
- **No leaderboard yet.** A leaderboard needs a backend, which would be a separate decision.
- **Fictional telemetry only**, generated from scripts. No real logs, no real hostnames, no real tools.

## Safety model

The game borrows the safety principles behind hands-on training platforms. Right now the game is fully offline, so most of these apply to the future live range.

- **Isolation:** the game runs fully offline in the browser. A live range would get its own offline network with no route to the internet or to real systems.
- **Curated content:** staff write every card, log line and scenario. Players choose from fixed menus, not open-ended input.
- **Clear rules:** a short code of conduct in the game says what's allowed: practise on the fictional case only, no attempts on real systems, no sharing of anything that could be misused. Players who break it lose their place in the session.
- **Monitoring and abuse controls:** for any online or shared version, the team must be able to review reports and shut a session or account down quickly.
- **Age and consent:** any future live range needs an age policy and explicit consent before sharing data.
- **Review before each new case:** a second reviewer checks every new case for realism that could be misused before it ships.

## Not in scope

- **No live systems.** Nothing in the game connects to a real host, service or network.
- **No phishing infrastructure.** The game has no mail server, no sending, no tracking links and no real domains. Phishing lessons appear as a **simulated inbox** inside the game. Players sort fictional messages and explain the red flags.
- **No exploit server or exploit authoring.** Players never write or run exploit code.
- **No outside red-team tooling or tradecraft as a source.** The game's content comes from MITRE ATT&CK and D3FEND and from the comic's own fiction.
- **No autonomous AI attacker.**

Hands-on, live-range training is a separate project. Its prerequisites are a legal review, isolated and offline infrastructure, authorisation rules, abuse controls and a cost plan. It won't be built from this design.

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

- Default: the simulated inbox belongs in File 002 (*The Dream Job Trap*), which is a recruiter phishing story. File 001 stays the first playable case. Confirm or change this.

- Should bot difficulty be chosen by the player, or scale with the number of people in the session?
- Who will run the paper playtests?
- Do you want a short "what you learned" card that players can share? It would be a good way to promote the comic.
