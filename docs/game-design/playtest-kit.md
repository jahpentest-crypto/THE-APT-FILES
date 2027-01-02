# Red vs Blue: paper playtest kit (File 001)

**Goal:** find out whether people understand the game, enjoy both sides, and learn the right lesson. Run this before the browser version is promoted.

**Group size:** 3 to 4 people per table, 2 tables at most. Plan for 60 to 75 minutes.

## What you need

- Printed **Phantom cards** (one sheet, cut into five cards):
  - *Abuse a trusted update path* (T1195.002), noise 1
  - *Use a valid account* (T1078), noise 1
  - *Run a signed admin script* (T1059.001), noise 2
  - *Send a slow outbound check-in* (T1041), noise 1
  - *Hold still and wait*, noise 0
- Printed **Blue action cards** (one set per Blue player):
  - Investigate the source
  - Correlate two signals
  - Query the detection
  - Contain the host or account
  - Preserve evidence
- The **round sheet**: seven rounds, each with the feed text, the obvious or subtle flag and the scoring rules. Take these from `game/engine.js`.
- A scoring pad and pens.
- Printed **feedback forms** (one per player).
- A timer (optional).

## Roles

- **Facilitator:** reads the round feed aloud, keeps score, and never gives hints during play.
- **The Phantom:** one person picks a card each round. Hidden choices are written down, not shown.
- **Blue team:** up to three people, one per seat (Marcus, Nina, Alex). Each picks one action per round.
- **Observer (optional):** notes anything the players say out loud.

## Run the session

1. **Read the conduct card** aloud (from the game's code of conduct). Make sure every player agrees before starting.
2. **Brief the case** in two sentences: "The Phantom tries to reach the objective unseen. Blue tries to catch the intrusion, contain it and keep the evidence."
3. **Play rounds 1 to 7.** For each round:
   - Read the feed aloud. Say whether it is obvious or subtle only if the rules say to.
   - The Phantom writes a card face-down.
   - Blue members each write one action face-down.
   - Reveal both. Score by the rules in `engine.js`.
   - Read the caption.
4. **Debrief** (10 minutes): show the real timeline and ask the questions below.
5. **Hand out feedback forms.** Players fill them in on their own.

## Facilitator rules

- Do not explain the scoring during play. Players should learn it from the results.
- Do not say whether a move was right.
- If players ask what a card "really does", answer with the card text only. Do not explain tools or commands.
- If a player gets upset or wants to stop, let them stop. Thank them, and do not continue without them.

## Debrief questions

- When did you first feel sure what was happening? What told you?
- Did anyone contain something based on its name? What changed your mind, or didn't it?
- Which round was the hardest? Why?
- As the Phantom, which move would you choose again? Which did you regret?
- Would you play this again? Which side?

## Feedback form (one per player)

1. Which side did you play?
2. Did you understand the rules after round 1? (Yes / Partly / No)
3. Which round felt unfair? Why?
4. Did the game teach you something about detection or response? What?
5. Rate the fun: 1 (dull) to 5 (great).
6. Rate the realism: 1 (not realistic) to 5 (very realistic).
7. Anything you would change?
8. Optional: your role or experience (for example, student, SOC analyst, red teamer, other). Do not put your name or contact details on this form.

## Fixed issue to check

Earlier, a Blue team that only picked *Contain* could win. Containment now needs evidence: at least one correct investigative action in the same round. A contain-only team loses. Check that the facilitator's score sheet applies this rule, and write down any table that still finds a way to win by containing alone.

## What we're looking for

- At least **7 of 10** players can say what happened in the round without help.
- Players on the Blue side **pause before containing a legitimate tool**.
- At least **half** of players want to play the other side.
- No player is upset by the game. Any complaint is recorded, not dismissed.

## After the session

- Record the scores, any rule questions, and the feedback in a plain text file.
- Do not record names, contact details or photos. Store only the anonymous forms.
- List the three changes you would make first, then decide whether to fix the containment exploit before the next test.
