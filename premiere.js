/* THE APT FILES — premiere trailer. A motion comic built from the site's own art.
 * DOM APIs and textContent only. Sound is synthesised locally and plays only if the viewer asks for it. */
(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const panel = (id) => `assets/panels/${id}.webp`;
  const season = (n) => `assets/covers/s${n}.webp`;

  // art: picture (none = black card), focus: horizontal centre of interest in %, line: caption, who: speaker, move: camera
  const SHOTS = [
    { ms: 3200, line: "2:14 A.M.", card: "clock", hit: 1 },
    { ms: 3000, art: panel("001-3"), focus: 72, line: "The dashboards are green.", move: "in" },
    { ms: 3000, art: panel("001-1"), focus: 40, line: "The dashboards are wrong.", move: "left", hit: 2 },
    { ms: 2800, art: season(1), focus: 47, line: "He doesn’t break in.", move: "in" },
    { ms: 3000, art: panel("001-5"), focus: 55, line: "He logs in.", move: "push", hit: 2 },
    { ms: 2700, art: season(2), focus: 70, line: "He follows the money.", move: "right", hit: 1 },
    { ms: 2700, art: season(3), focus: 37, line: "He waits in the cold.", move: "in", hit: 1 },
    { ms: 2700, art: season(4), focus: 50, line: "He rides the cloud.", move: "left", hit: 1 },
    { ms: 650, art: panel("012-2"), focus: 45, cut: true, hit: 1 },
    { ms: 650, art: panel("028-1"), focus: 45, cut: true, hit: 1 },
    { ms: 650, art: panel("003-5"), focus: 60, cut: true, hit: 1 },
    { ms: 650, art: panel("035-1"), focus: 50, cut: true, hit: 1 },
    { ms: 650, art: panel("040-1"), focus: 50, cut: true, hit: 1 },
    { ms: 3000, art: panel("033-1"), focus: 30, line: "Then every screen turns red.", move: "push", hit: 2 },
    { ms: 2600, line: "Who answers the call?", card: "ask" },
    { ms: 2700, art: panel("008-1"), focus: 70, who: "MARCUS", line: "Evidence first.", move: "in", hit: 1 },
    { ms: 2700, art: panel("021-2"), focus: 60, who: "NINA", line: "Resemblance is not proof.", move: "right", hit: 1 },
    { ms: 2700, art: panel("017-1"), focus: 65, who: "ALEX", line: "The traffic says otherwise.", move: "left", hit: 1 },
    { ms: 3000, art: season(5), focus: 65, group: true, line: "Three defenders. Forty cases. One shadow.", move: "in", hit: 2 },
    { ms: 3000, art: panel("016-2"), focus: 70, who: "THE PHANTOM", line: "You closed one door.", move: "push", hit: 1 },
  ];
  const playlist = reduced ? SHOTS.filter((shot) => !shot.cut) : SHOTS;
  const total = playlist.reduce((sum, shot) => sum + shot.ms, 0);

  const stage = $("#stage");
  const film = $("#film");
  const caption = $("#caption");
  const bar = $("#film-bar");
  const pauseButton = $("#pause");
  const soundButton = $("#sound");

  let index = -1;
  let timer = 0;
  let startedAt = 0;
  let left = 0;
  let paused = false;

  const sound = (() => {
    let ctx = null;
    let master = null;
    let noise = null;
    const start = () => {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (ctx) { ctx.resume(); return; }
      ctx = new Audio();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 170;
      const drone = ctx.createGain();
      drone.gain.value = 0.16;
      [55, 55.6, 82.4].forEach((hz) => {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.value = hz;
        osc.connect(filter);
        osc.start();
      });
      filter.connect(drone).connect(master);
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i += 1) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length) ** 6;
    };
    const hit = (power) => {
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const boom = ctx.createOscillator();
      const gain = ctx.createGain();
      boom.frequency.setValueAtTime(power > 1 ? 120 : 90, now);
      boom.frequency.exponentialRampToValueAtTime(32, now + 0.5);
      gain.gain.setValueAtTime(0.35 * power, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5 + power * 0.4);
      boom.connect(gain).connect(master);
      boom.start(now);
      boom.stop(now + 1.4);
      const crack = ctx.createBufferSource();
      const crackGain = ctx.createGain();
      crack.buffer = noise;
      crackGain.gain.value = 0.12 * power;
      crack.connect(crackGain).connect(master);
      crack.start(now);
    };
    return {
      start,
      hit,
      hold: () => { if (ctx) ctx.suspend(); },
      on: () => Boolean(ctx) && ctx.state === "running",
    };
  })();
  let wantSound = false;

  function labelSound() {
    soundButton.textContent = wantSound ? "SOUND ON" : "SOUND OFF";
    soundButton.setAttribute("aria-pressed", String(wantSound));
  }

  function show(shot) {
    film.replaceChildren();
    if (shot.art) {
      const img = document.createElement("img");
      img.alt = "";
      img.src = shot.art;
      img.className = `shot ${shot.move && !reduced ? `move-${shot.move}` : ""}`;
      if (shot.group) img.classList.add("shot-group"); // keep all three heroes in frame on phones
      img.style.objectPosition = `${shot.focus}% 12%`;
      img.style.transformOrigin = `${shot.focus}% 25%`;
      img.style.animationDuration = `${shot.ms + 400}ms`;
      film.append(img);
    }
    caption.className = `caption ${shot.card ? `caption-card caption-${shot.card}` : ""} ${shot.who ? "caption-voice" : ""}`;
    caption.replaceChildren();
    if (shot.line) {
      if (shot.who) {
        const who = document.createElement("b");
        who.textContent = shot.who;
        caption.append(who);
      }
      const line = document.createElement("span");
      line.textContent = shot.line;
      caption.append(line);
    }
    if (shot.hit) sound.hit(shot.hit);
  }

  function wait(ms) {
    left = ms;
    startedAt = performance.now();
    timer = window.setTimeout(next, ms);
  }

  function next() {
    index += 1;
    if (index >= playlist.length) { finish(); return; }
    show(playlist[index]);
    const done = playlist.slice(0, index + 1).reduce((sum, shot) => sum + shot.ms, 0);
    bar.style.width = `${(done / total) * 100}%`;
    wait(playlist[index].ms);
  }

  function setPaused(value) {
    if (stage.dataset.state !== "playing" || paused === value) return;
    paused = value;
    stage.classList.toggle("is-paused", paused);
    pauseButton.textContent = paused ? "PLAY" : "PAUSE";
    if (paused) {
      window.clearTimeout(timer);
      left = Math.max(200, left - (performance.now() - startedAt));
      sound.hold();
    } else {
      if (wantSound) sound.start();
      wait(left);
    }
  }

  function play(withSound) {
    window.clearTimeout(timer);
    wantSound = withSound;
    labelSound();
    if (withSound) sound.start(); else sound.hold();
    index = -1;
    paused = false;
    pauseButton.textContent = "PAUSE";
    stage.classList.remove("is-paused");
    stage.dataset.state = "playing";
    stage.scrollIntoView({ block: "start" });
    pauseButton.focus({ preventScroll: true });
    next();
  }

  function finish() {
    window.clearTimeout(timer);
    sound.hit(2);
    window.setTimeout(() => { if (stage.dataset.state === "ended") sound.hold(); }, 1600);
    film.replaceChildren();
    caption.replaceChildren();
    stage.dataset.state = "ended";
    $("#read-now").focus({ preventScroll: true });
  }

  $("#play-sound").addEventListener("click", () => play(true));
  $("#play-silent").addEventListener("click", () => play(false));
  $("#replay").addEventListener("click", () => play(wantSound));
  $("#skip").addEventListener("click", finish);
  pauseButton.addEventListener("click", () => setPaused(!paused));
  soundButton.addEventListener("click", () => {
    wantSound = !wantSound;
    labelSound();
    if (wantSound && !paused) sound.start(); else sound.hold();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && stage.dataset.state === "playing") finish();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) setPaused(true); });

  // Load the art early, so no cut lands on an empty frame.
  playlist.forEach((shot) => { if (shot.art) new Image().src = shot.art; });
})();
