'use strict';
const assert = require('assert');
const G = require('./engine.js');

// 1. Seats: 1 to 3 humans allowed; 0 or 4 rejected.
assert.throws(() => G.createGame([]));
assert.throws(() => G.createGame(['red', 'marcus', 'nina', 'alex']));
assert.strictEqual(G.createGame(['red']).humans.length, 1);
assert.strictEqual(G.createGame(['red', 'nina', 'alex']).humans.length, 3);

// 2. Full all-bot game: every round runs, scores are numbers, result is one of three outcomes.
const bots = G.createGame(['red']); // one human, three blue bots
const total = G.ROUNDS.length;
for (let r = 0; r < total; r++) {
  const round = G.ROUNDS[bots.round];
  const blue = G.BLUE_SEATS.map((s, i) => G.botBlueAction(round, i));
  G.playRound(bots, round.redScript, blue);
}
assert.strictEqual(bots.round, total);
assert.ok(Number.isFinite(bots.redScore) && Number.isFinite(bots.blueScore));
assert.ok(['The Phantom', 'The Blue team', 'Draw'].includes(G.winner(bots)));
assert.throws(() => G.playRound(bots, 'hold', ['investigate']));

// 3. Trap round: containing the legitimate tool costs blue points.
const trapGame = G.createGame(['marcus']);
trapGame.round = 3; // round 4
const trapRes = G.playRound(trapGame, 'signed_script', ['contain', 'investigate']);
assert.strictEqual(trapRes.contained, false);
assert.ok(trapRes.blueDelta < 2, 'false containment must not score like a correct investigation');

// 4. Investigating the trap round scores, and containing does not.
const goodTrap = G.resolveRound(G.ROUNDS[3], 'signed_script', ['investigate']);
assert.strictEqual(goodTrap.blueDelta, 2);
assert.strictEqual(goodTrap.contained, false);

// 5. Loud red card plus query triggers detection.
const loud = G.resolveRound(G.ROUNDS[0], 'signed_script', ['query']);
assert.ok(loud.notes.some(n => n.includes('detection fired')));

// 6. Hold card with nothing acted on: red gets points.
const quiet = G.resolveRound(G.ROUNDS[1], 'hold', ['investigate']);
assert.ok(quiet.redDelta >= 1);

// 7. Correct containment in the checkmate round contains the threat and scores for blue.
const mate = G.resolveRound(G.ROUNDS[5], 'signed_script', ['contain', 'preserve']);
assert.strictEqual(mate.contained, true);
assert.ok(mate.blueDelta >= 7);

// 8. Unknown inputs are rejected.
assert.throws(() => G.resolveRound(G.ROUNDS[0], 'made_up_card', ['investigate']));

// 9. Bots miss subtle rounds and spot obvious ones.
assert.strictEqual(G.botBlueAction(G.ROUNDS[1], 0), 'investigate');
assert.strictEqual(G.botBlueAction(G.ROUNDS[0], 0), 'investigate');
assert.strictEqual(G.botBlueAction(G.ROUNDS[5], 0), 'preserve');
assert.strictEqual(G.botBlueAction(G.ROUNDS[5], 1), 'contain');

// 10. Containment alone is not enough: it does not stop the Phantom and costs Blue a point.
const alone = G.resolveRound(G.ROUNDS[0], 'trusted_update', ['contain']);
assert.strictEqual(alone.contained, false);
assert.ok(alone.blueDelta < 0);
assert.ok(alone.redDelta >= 2);

// 11. A Blue team that only ever contains loses to the Phantom.
const spam = G.createGame(['red']);
for (let r = 0; r < G.ROUNDS.length; r++) {
  const R = G.ROUNDS[spam.round];
  G.playRound(spam, R.redScript, ['contain', 'contain', 'contain']);
}
assert.strictEqual(G.winner(spam), 'The Phantom', 'only-contain must not win');

// 12. Blue with evidence still wins when it uses the right actions.
const sound = G.createGame(['red']);
for (let r = 0; r < G.ROUNDS.length; r++) {
  const R = G.ROUNDS[sound.round];
  G.playRound(sound, R.redScript, R.good.slice(0, 3).concat(['investigate', 'investigate']).slice(0, 3));
}
assert.ok(sound.blueScore > spam.blueScore, 'correct play must beat only-contain');

console.log('ok: all engine checks passed');
console.log('all-bot game result:', bots.redScore, 'red vs', bots.blueScore, 'blue ->', G.winner(bots));
