/* THE APT FILES: Red vs Blue. Game rules only: no DOM, no network, no storage.
   Red picks abstract action cards. Blue picks from a fixed menu. Telemetry is fictional. */
(function (root) {
  'use strict';

  var RED_CARDS = {
    trusted_update: { label: 'Abuse a trusted update path', attack: 'T1195.002', noise: 1 },
    valid_account: { label: 'Use a valid account', attack: 'T1078', noise: 1 },
    signed_script: { label: 'Run a signed admin script', attack: 'T1059.001', noise: 2 },
    slow_checkin: { label: 'Send a slow outbound check-in', attack: 'T1041', noise: 1 },
    hold: { label: 'Hold still and wait', attack: null, noise: 0 }
  };

  var BLUE_ACTIONS = {
    investigate: { label: 'Investigate the source' },
    correlate: { label: 'Correlate two signals' },
    query: { label: 'Query the detection' },
    contain: { label: 'Contain the host or account' },
    preserve: { label: 'Preserve evidence' }
  };

  var SEATS = ['red', 'marcus', 'nina', 'alex'];
  var BLUE_SEATS = ['marcus', 'nina', 'alex'];

  // Case File 001, The Silent Phantom. Rounds 1-7 are played; the debrief closes the case.
  // trap: true means the tool in view is legitimate, so containing it is a false positive.
  var ROUNDS = [
    { id: 1, visible: true, scene: 'The build server', feed: 'A build job runs outside its usual window.', redScript: 'trusted_update', good: ['investigate'], trap: false, caption: 'Somewhere in the shadows, months of patient reconnaissance appear to pay off.' },
    { id: 2, visible: false, scene: 'The quiet morning', feed: 'Outbound traffic drifts from its baseline.', redScript: 'slow_checkin', good: ['query', 'correlate'], trap: false, caption: 'The dashboards are green. One small line on one screen is not.' },
    { id: 3, visible: false, scene: 'The borrowed key', feed: 'A valid account logs in through an unusual path.', redScript: 'valid_account', good: ['investigate', 'correlate'], trap: false, caption: 'The attacker does not need to make a noisy entrance if legitimate access has already been abused.' },
    { id: 4, visible: true, scene: 'A familiar tool', feed: 'An approved admin script runs. The context around it is odd.', redScript: 'signed_script', good: ['investigate'], trap: true, caption: 'A legitimate administration tool can still be used in an intrusion. The tool name alone is not the verdict.' },
    { id: 5, visible: false, scene: 'The first anomaly', feed: 'The update host and identity activity line up on one timeline.', redScript: 'valid_account', good: ['correlate', 'query'], trap: false, caption: 'The investigation changes when independent signals begin to line up.' },
    { id: 6, visible: true, scene: 'Checkmate', feed: 'The incident board lights red.', redScript: 'signed_script', good: ['contain', 'preserve'], trap: false, caption: 'The team moves from alert triage to coordinated incident response.' },
    { id: 7, visible: false, scene: 'The last light', feed: 'One unexplained beacon blinks, then disappears.', redScript: 'slow_checkin', good: ['query', 'preserve', 'contain'], trap: false, caption: 'The immediate intrusion is contained in our fictional scenario. The investigation is not over.' }
  ];

  function createGame(humanSeats) {
    var humans = (humanSeats || []).filter(function (s) { return SEATS.indexOf(s) >= 0; });
    var unique = humans.filter(function (s, i) { return humans.indexOf(s) === i; });
    if (unique.length < 1 || unique.length > 3) {
      throw new Error('Choose between one and three human seats. Bots fill the rest.');
    }
    return { humans: unique, round: 0, redScore: 0, blueScore: 0, history: [] };
  }

  function isBot(game, seat) { return game.humans.indexOf(seat) < 0; }

  // Bots follow scripted rules. Red bots play the storyline card. Blue bots spot only
  // obvious signals (visible rounds), where they take the first correct action. On subtle
  // rounds they investigate, so they miss the key signal unless a human picks it.
  // On trap rounds they only investigate. Every blue bot makes the same pick.
  // Containment goes last in the order, so a bot only contains after an evidence action.
  function botBlueAction(round, blueIndex) {
    if (round.trap || !round.visible) return 'investigate';
    var ordered = round.good.filter(function (a) { return a !== 'contain'; })
      .concat(round.good.indexOf('contain') >= 0 ? ['contain'] : []);
    return ordered[blueIndex % ordered.length];
  }

  function resolveRound(round, redCard, blueActions) {
    var card = RED_CARDS[redCard];
    if (!card) throw new Error('Unknown red card: ' + redCard);
    var picks = [];
    blueActions.forEach(function (a) {
      if (BLUE_ACTIONS[a] && picks.indexOf(a) < 0) picks.push(a);
    });
    var notes = [];
    var blueDelta = 0;
    var redDelta = 0;

    var hits = picks.filter(function (a) { return round.good.indexOf(a) >= 0; });
    blueDelta += 2 * hits.length;

    // Containment needs evidence: the team must also take at least one correct
    // investigative action in the same round. Containing on its own does not stop the Phantom.
    var support = hits.filter(function (a) { return a !== 'contain'; });
    var contained = !round.trap && picks.indexOf('contain') >= 0 && support.length > 0;
    if (round.trap && picks.indexOf('contain') >= 0) {
      blueDelta -= 3;
      notes.push('False containment: the tool was legitimate. The context was the real issue.');
    } else if (contained) {
      blueDelta += 3;
      notes.push('Containment landed, backed by evidence.');
    } else if (picks.indexOf('contain') >= 0) {
      blueDelta -= 1;
      notes.push('Containment without evidence did not stop the Phantom.');
    }

    if (card.noise >= 2 && picks.indexOf('query') >= 0) {
      blueDelta += 1;
      redDelta -= 1;
      notes.push('The detection fired on a loud action.');
    }

    if (hits.length === 0 && !contained) {
      redDelta += 2;
      notes.push('No correct signal was acted on.');
    }
    if (!contained) {
      redDelta += 1;
      if (card.attack) notes.push('The Phantom moved unseen: ' + card.label + ' (' + card.attack + ').');
    }

    return { redDelta: redDelta, blueDelta: blueDelta, contained: contained, notes: notes, picks: picks, redCard: redCard };
  }

  // Apply one round to the game state. redCard and blueActions are the final choices
  // (human or bot); returns the round result and updates the scores.
  function playRound(game, redCard, blueActions) {
    var round = ROUNDS[game.round];
    if (!round) throw new Error('The case is already complete.');
    var result = resolveRound(round, redCard, blueActions);
    game.redScore += result.redDelta;
    game.blueScore += result.blueDelta;
    game.history.push({ round: round.id, scene: round.scene, redCard: redCard, blueActions: blueActions.slice(), result: result });
    game.round += 1;
    return result;
  }

  function winner(game) {
    if (game.redScore > game.blueScore) return 'The Phantom';
    if (game.blueScore > game.redScore) return 'The Blue team';
    return 'Draw';
  }

  var api = {
    RED_CARDS: RED_CARDS,
    BLUE_ACTIONS: BLUE_ACTIONS,
    ROUNDS: ROUNDS,
    SEATS: SEATS,
    BLUE_SEATS: BLUE_SEATS,
    createGame: createGame,
    isBot: isBot,
    botBlueAction: botBlueAction,
    resolveRound: resolveRound,
    playRound: playRound,
    winner: winner
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.APTGame = api;
})(typeof window !== 'undefined' ? window : globalThis);
