/* Page for the Red vs Blue prototype. DOM APIs and textContent only: no innerHTML, no eval, no network. */
(function () {
  'use strict';
  var G = window.APTGame;
  var app = document.getElementById('app');
  var state = null;

  function el(tag, text, cls) {
    var n = document.createElement(tag);
    if (text !== undefined && text !== null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }

  function clear() { while (app.firstChild) app.removeChild(app.firstChild); }

  function button(label, onClick, cls) {
    var b = el('button', label, cls || 'choice');
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }

  function panel(title) {
    var s = el('section', null, 'panel');
    s.appendChild(el('h2', title));
    app.appendChild(s);
    return s;
  }

  function seatName(seat) {
    return { red: 'The Phantom', marcus: 'Marcus', nina: 'Nina', alex: 'Alex' }[seat];
  }

  // Step 1: choose human seats (one to three), with a conduct notice.
  function showSetup() {
    clear();
    var p = panel('Choose your seats');
    p.appendChild(el('p', 'Pick one to three seats to play yourself. Bots take the rest, so at least one seat is always automated.'));
    var chosen = {};
    var list = el('div', null, 'seats');
    G.SEATS.forEach(function (seat) {
      var label = el('label', null, 'seat');
      var box = el('input');
      box.type = 'checkbox';
      box.checked = seat === 'red';
      chosen[seat] = box.checked;
      box.addEventListener('change', function () { chosen[seat] = box.checked; });
      label.appendChild(box);
      label.appendChild(document.createTextNode(' ' + seatName(seat)));
      list.appendChild(label);
    });
    p.appendChild(list);

    var notice = el('div', null, 'conduct');
    notice.appendChild(el('h3', 'Code of conduct'));
    [
      'Practise on the fictional case only.',
      'Do not try to apply these moves to real systems, accounts or people.',
      'Blue: do not isolate a tool because of its name. Check the context first.',
      'If a session is not working for you, leave it. Stay kind to other players.'
    ].forEach(function (line) { notice.appendChild(el('p', line)); });
    p.appendChild(notice);

    var err = el('p', '', 'error');
    p.appendChild(err);
    p.appendChild(button('Start the case', function () {
      var humans = G.SEATS.filter(function (s) { return chosen[s]; });
      try {
        state = G.createGame(humans);
      } catch (e) {
        err.textContent = e.message;
        return;
      }
      showBriefing();
    }, 'primary'));
  }

  function showBriefing() {
    clear();
    var p = panel('Case File 001: The Silent Phantom');
    p.appendChild(el('p', 'Seven rounds, one per scene. The Phantom tries to reach the objective unseen. Blue tries to catch the intrusion, contain it and keep the evidence.'));
    p.appendChild(el('p', 'Humans: ' + state.humans.map(seatName).join(', ') + '. Bots: ' + G.SEATS.filter(function (s) { return G.isBot(state, s); }).map(seatName).join(', ') + '.', 'muted'));
    p.appendChild(button('Begin round 1', showRound, 'primary'));
  }

  function showRound() {
    if (state.round >= G.ROUNDS.length) return showDebrief();
    var round = G.ROUNDS[state.round];
    clear();
    var p = panel('Round ' + round.id + ': ' + round.scene);
    p.appendChild(el('p', round.feed, 'feed'));
    if (G.isBot(state, 'red')) {
      p.appendChild(el('p', 'The Phantom is choosing a move in the shadows.', 'muted'));
      p.appendChild(button('Reveal the Blue turn', function () { blueTurn(round, null); }));
    } else {
      p.appendChild(el('p', 'The Phantom, choose one move:'));
      Object.keys(G.RED_CARDS).forEach(function (key) {
        var card = G.RED_CARDS[key];
        var label = card.attack ? card.label + ' (' + card.attack + ')' : card.label;
        p.appendChild(button(label, function () { blueTurn(round, key); }));
      });
    }
  }

  // Blue picks for each blue seat. Humans choose in turn; bots pick by rule.
  // redCard is null while Red is still to be chosen by a human (not used here).
  function blueTurn(round, redChoice) {
    var redCard = redChoice || round.redScript;
    var picks = [];
    var idx = 0;

    function nextSeat() {
      if (idx >= G.BLUE_SEATS.length) return finishRound(round, redCard, picks);
      var seat = G.BLUE_SEATS[idx];
      if (G.isBot(state, seat)) {
        picks.push(G.botBlueAction(round, idx));
        idx += 1;
        return nextSeat();
      }
      clear();
      var p = panel(seatName(seat) + ': your move');
      p.appendChild(el('p', round.feed, 'feed'));
      p.appendChild(el('p', 'Choose one action for this round.'));
      Object.keys(G.BLUE_ACTIONS).forEach(function (key) {
        p.appendChild(button(G.BLUE_ACTIONS[key].label, function () {
          picks.push(key);
          idx += 1;
          nextSeat();
        }));
      });
    }
    nextSeat();
  }

  function finishRound(round, redCard, picks) {
    var result = G.playRound(state, redCard, picks);
    clear();
    var p = panel('Round ' + round.id + ' result');
    var card = G.RED_CARDS[redCard];
    p.appendChild(el('p', 'Phantom move: ' + (card.attack ? card.label + ' (' + card.attack + ')' : card.label)));
    p.appendChild(el('p', 'Blue actions: ' + picks.map(function (k) { return G.BLUE_ACTIONS[k].label; }).join('; ')));
    result.notes.forEach(function (n) { p.appendChild(el('p', n, 'note')); });
    p.appendChild(el('p', 'Round points: Phantom ' + signed(result.redDelta) + ', Blue ' + signed(result.blueDelta) + '.', 'muted'));
    p.appendChild(el('p', 'Total: Phantom ' + state.redScore + ', Blue ' + state.blueScore + '.', 'score'));
    p.appendChild(el('p', round.caption, 'caption'));
    p.appendChild(button(state.round >= G.ROUNDS.length ? 'Open the debrief' : 'Next round', showRound, 'primary'));
  }

  function showDebrief() {
    clear();
    var p = panel('Debrief');
    p.appendChild(el('p', 'Winner: ' + G.winner(state) + '. Final score: Phantom ' + state.redScore + ', Blue ' + state.blueScore + '.', 'score'));
    var list = el('ol', null, 'timeline');
    state.history.forEach(function (h) {
      var li = el('li');
      var round = G.ROUNDS[h.round - 1];
      var card = G.RED_CARDS[h.redCard];
      li.appendChild(el('strong', 'Round ' + h.round + ': ' + h.scene + '. '));
      li.appendChild(document.createTextNode('Phantom: ' + card.label + (card.attack ? ' (' + card.attack + ')' : '') + '. Blue: ' + h.blueActions.map(function (k) { return G.BLUE_ACTIONS[k].label; }).join('; ') + '. '));
      li.appendChild(el('em', round.caption));
      list.appendChild(li);
    });
    p.appendChild(list);
    p.appendChild(el('p', 'This is practice, not a certification. Real cases are messier, and the best defenders check the context before they act.', 'muted'));
    p.appendChild(button('Play again', showSetup, 'primary'));
  }

  function signed(n) { return (n > 0 ? '+' : '') + n; }

  showSetup();
})();
