/* THE APT FILES — static reader. Story strings are treated as text, never HTML. */
(() => {
  "use strict";
  const data = window.APT_SEASON;
  const intel = window.APT_INTEL;
  const $ = (selector, root = document) => root.querySelector(selector);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };
  const APPROVED_HOSTS = new Set(["attack.mitre.org", "d3fend.mitre.org", "owasp.org", "top10.owasp.org"]);

  // Every file across every season, in reading order. Each keeps a link to its season.
  const episodes = data.seasons.flatMap((season) => season.episodes.map((episode) => ({
    ...episode, season, scenes: episode.pages.flatMap((page) => page.scenes), // one scene per reader page
  })));

  let activeSeason = "all";
  let currentEpisode = 0;
  let currentPage = 0;

  const safeEpisode = (index) => Number.isInteger(index) && index >= 0 && index < episodes.length;
  const pad2 = (n) => String(n).padStart(2, "0");

  // ATT&CK IDs are stored in the data; names come from the catalogue and URLs are derived from the ID.
  function attackName(id) {
    return data.attack[id] || id;
  }
  function attackUrl(id) {
    const [technique, sub] = id.split(".");
    return `https://attack.mitre.org/techniques/${technique}/${sub ? `${sub}/` : ""}`;
  }

  function makeLink(label, url, className, newTab = false) {
    let parsed;
    try {
      parsed = new URL(url, window.location.href);
    } catch {
      return el("span", className, label);
    }
    if (parsed.protocol !== "https:" || !APPROVED_HOSTS.has(parsed.hostname)) {
      return el("span", className, label);
    }
    const a = el("a", className, label);
    a.href = parsed.href;
    if (newTab) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function visibleEpisodes(query) {
    return episodes.filter((episode) => {
      if (activeSeason !== "all" && episode.season.number !== activeSeason) return false;
      if (!query) return true;
      const searchable = [
        episode.title, episode.subtitle, episode.threat, episode.threatLens, episode.season.title,
        episode.summary, ...episode.tags,
        ...episode.pages.flatMap((page) => page.scenes.flatMap((scene) => [
          scene.title, scene.setting, scene.caption,
          ...scene.techniques.map((id) => `${id} ${attackName(id)}`),
        ])),
      ].join(" ").toLocaleLowerCase();
      return searchable.includes(query);
    });
  }

  function renderSeasonTabs() {
    const tabs = $("#season-tabs");
    tabs.replaceChildren();
    const options = [{ value: "all", label: "ALL FILES" }, ...data.seasons.map((season) => ({
      value: season.number,
      label: `SEASON ${pad2(season.number)}`,
    }))];
    options.forEach((option) => {
      const button = el("button", "season-tab", option.label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(activeSeason === option.value));
      button.addEventListener("click", () => {
        activeSeason = option.value;
        renderSeasonTabs();
        renderSeasonBanner();
        renderEpisodeGrid($("#episode-search").value);
      });
      tabs.append(button);
    });
  }

  function coverImage(name, alt, className, width, height) {
    const img = el("img", className);
    img.alt = alt;
    img.width = width;
    img.height = height;
    img.loading = "lazy";
    img.addEventListener("error", () => img.remove(), { once: true });
    img.src = `assets/covers/${name}.webp`;
    return img;
  }

  function renderSeasonBanner() {
    const banner = $("#season-banner");
    const season = data.seasons.find((item) => item.number === activeSeason);
    banner.replaceChildren();
    banner.hidden = !season;
    if (!season) return;
    const text = el("div", "banner-text");
    text.append(el("p", "banner-kicker", `SEASON ${pad2(season.number)}`), el("h3", "", season.title), el("p", "banner-tagline", season.tagline));
    banner.append(coverImage(`s${season.number}`, `Season ${season.number} artwork: ${season.title}`, "banner-art", 1264, 480), text);
  }

  function renderEpisodeGrid(filter = "") {
    const grid = $("#episode-grid");
    const query = filter.trim().toLocaleLowerCase();
    const list = visibleEpisodes(query);
    grid.replaceChildren();
    list.forEach((episode) => {
      const index = episodes.indexOf(episode);
      const card = el("article", "episode-card");
      const top = el("div", "card-top");
      top.append(el("span", "issue", `FILE ${episode.number}`), el("span", "season-chip", `S${pad2(episode.season.number)}`));
      const cover = el("div", "card-cover");
      const plate = el("div", "cover-plate");
      plate.append(el("h3", "", episode.title), el("p", "subtitle", episode.threat));
      cover.append(coverImage(episode.number, `Cover artwork for ${episode.title}`, "cover-art", 480, 672), top, plate);
      card.append(cover,
        el("p", "summary", episode.summary));
      const tags = el("div", "card-tags");
      episode.tags.slice(0, 3).forEach((tag) => tags.append(el("span", "card-tag", tag)));
      card.append(tags);
      const open = el("button", "card-open", `OPEN FILE ${episode.number}  →`);
      open.type = "button";
      open.addEventListener("click", () => openEpisode(index));
      card.append(open);
      grid.append(card);
    });
    const count = list.length;
    $("#result-count").textContent = `${count} ${count === 1 ? "FILE" : "FILES"}`;
    $("#no-results").hidden = count !== 0;
  }

  // Seasons whose illustrated panels exist in assets/panels/ (file name: <episode>-<scene>.webp).
  // Other seasons fall back to the vector renderer.
  const ILLUSTRATED_SEASONS = new Set([1, 2, 3, 4, 5]);

  function renderArt(episode, scene) {
    const vector = () => (window.APT_PANELS ? window.APT_PANELS.render(scene) : document.createTextNode(""));
    if (!ILLUSTRATED_SEASONS.has(episode.season.number)) return vector();
    const img = el("img", "panel-art panel-ink");
    img.alt = scene.setting;
    img.width = 800;
    img.height = 520;
    img.addEventListener("error", () => img.replaceWith(vector()), { once: true });
    img.src = `assets/panels/${episode.number}-${scene.number}.webp`;
    return img;
  }

  // Technical readout: simulated log lines, then telemetry, hunt idea, and D3FEND links per technique.
  function renderConsole(episode, scene) {
    const box = el("section", "console");
    box.setAttribute("aria-label", "Technical readout");
    const bar = el("header", "console-bar");
    bar.append(el("span", "", `SOC CONSOLE // FILE ${episode.number}-${scene.number}`), el("span", "", "SIMULATED TELEMETRY"));
    box.append(bar);
    const lines = intel.logs[`${episode.number}-${scene.number}`];
    if (lines) {
      const log = el("div", "console-log");
      lines.forEach((line) => log.append(el("p", /ALERT|CHECK|HOLD|MISSING|NONE|UNKNOWN|differs|suspicious|COPY NOW/.test(line) ? "hot" : "", line)));
      box.append(log);
    }
    if (scene.techniques.length === 0) {
      box.append(el("p", "console-tech console-none", "NO ATTACKER TECHNIQUE HERE: this page is about response and recovery."));
    }
    scene.techniques.forEach((id) => {
      const info = intel.techniques[id];
      const row = el("div", "console-tech");
      row.append(makeLink(`ATT&CK ${id} · ${attackName(id)}`, attackUrl(id), "tech-chip", true));
      if (info) {
        const facts = el("dl", "console-facts");
        facts.append(el("dt", "", "TELEMETRY"), el("dd", "", info.source), el("dt", "", "HUNT FOR"), el("dd", "", info.hunt));
        const counter = el("dd", "");
        info.d3fend.forEach((d3) => {
          const [name, slug] = intel.d3fend[d3];
          counter.append(makeLink(`${d3} ${name}`, `https://d3fend.mitre.org/technique/d3f:${slug}/`, "d3-chip", true));
        });
        facts.append(el("dt", "", "D3FEND"), counter);
        row.append(facts);
      }
      box.append(row);
    });
    return box;
  }

  function renderScene(episode, scene) {
    const card = el("article", "scene-card");
    const head = el("header", "scene-head");
    head.append(el("span", "scene-no", `SCENE ${pad2(scene.number)}`));
    head.append(el("h3", "", scene.title));
    card.append(head);

    const faces = intel.faces[`${episode.number}-${scene.number}`];
    const illustrated = ILLUSTRATED_SEASONS.has(episode.season.number) && Array.isArray(faces);
    const art = el("div", "scene-art");
    art.append(renderArt(episode, scene));
    card.append(art);

    if (illustrated) {
      window.APT_LETTERING.attach(art, scene, faces);
    } else {
      const copy = el("div", "scene-copy");
      copy.append(el("p", "scene-caption", scene.caption));
      copy.append(el("p", "scene-setting", scene.setting));
      const dialogue = el("div", "dialogue-list");
      scene.dialogue.forEach(([speaker, line]) => {
        const bubble = el("div", speaker === "SFX" ? "speech sfx" : "speech");
        if (speaker !== "SFX") bubble.append(el("strong", "", speaker));
        bubble.append(document.createTextNode(line));
        dialogue.append(bubble);
      });
      copy.append(dialogue);
      card.append(copy);
    }
    card.append(renderConsole(episode, scene));

    const note = el("div", "defender-note");
    note.append(el("b", "", "DEFENDER’S FIELD NOTE  "));
    note.append(document.createTextNode(scene.defender));
    card.append(note);
    return card;
  }

  function renderReader() {
    if (!safeEpisode(currentEpisode)) currentEpisode = 0;
    const episode = episodes[currentEpisode];
    if (!episode || episode.scenes.length === 0) {
      $("#comic-page").replaceChildren(el("p", "no-results", "This case file is unavailable."));
      return;
    }
    currentPage = Math.min(Math.max(currentPage, 0), episode.scenes.length - 1);
    $("#reader-file-number").textContent = `SEASON ${pad2(episode.season.number)} · FILE ${episode.number}`;
    $("#reader-title").textContent = episode.title.toUpperCase();
    $("#reader-summary").textContent = `${episode.summary} ${episode.runtime} read.`;
    $("#page-label").textContent = `PAGE ${currentPage + 1} OF ${episode.scenes.length}`;
    $("#progress-fill").style.width = `${((currentPage + 1) / episode.scenes.length) * 100}%`;
    $("#prev-page").disabled = currentPage === 0;
    $("#next-page").disabled = currentPage === episode.scenes.length - 1;

    $("#next-page-bottom").hidden = currentPage === episode.scenes.length - 1;

    const comic = $("#comic-page");
    comic.replaceChildren();
    comic.append(renderScene(episode, episode.scenes[currentPage]));

    const dots = $("#page-dots");
    dots.replaceChildren();
    episode.scenes.forEach((_, pageIndex) => {
      const dot = el("button", "page-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to page ${pageIndex + 1}`);
      dot.setAttribute("aria-current", String(pageIndex === currentPage));
      dot.addEventListener("click", () => {
        currentPage = pageIndex;
        renderReader();
      });
      dots.append(dot);
    });
    $("#reader-note").textContent = `${episode.threat} · ${episode.threatLens}. ${episode.basis}`;
    const last = currentEpisode === episodes.length - 1;
    $("#next-episode").textContent = last ? "RETURN TO FILE 001  →" : "NEXT FILE  →";
    $("#next-episode").setAttribute("aria-label", last ? "Return to first episode" : "Open next episode");
    document.title = `FILE ${episode.number}: ${episode.title} — THE APT FILES`;
  }

  // After turning a page, bring the top of the new comic into view if it has scrolled away.
  function showPageTop() {
    const toolbar = $(".reader-toolbar");
    if (toolbar.getBoundingClientRect().top < 0) toolbar.scrollIntoView({ behavior: "auto", block: "start" });
  }

  function openEpisode(index) {
    if (!safeEpisode(index)) return;
    currentEpisode = index;
    currentPage = 0;
    renderReader();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#reader").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  function renderCast() {
    const grid = $("#cast-grid");
    grid.replaceChildren();
    data.characters.forEach((character, index) => {
      const card = el("article", "cast-card");
      card.append(el("span", "cast-number", `CAST MEMBER 0${index + 1}`));
      card.append(el("h3", "", character.name));
      card.append(el("p", "cast-role", character.role));
      card.append(el("p", "", character.bio));
      card.append(el("p", "look", `VISUAL: ${character.look}`));
      grid.append(card);
    });
  }

  function renderSources() {
    const list = $("#source-list");
    list.replaceChildren();
    data.sources.forEach((source) => list.append(makeLink(source.label, source.url, "", true)));
  }

  function renderOwasp() {
    const grid = $("#owasp-grid");
    grid.replaceChildren();
    data.owasp.forEach(([id, title, detail]) => {
      const item = el("article", "owasp-item");
      item.append(el("span", "owasp-id", id));
      const body = el("div");
      body.append(el("h3", "", title), el("p", "", detail));
      item.append(body);
      grid.append(item);
    });
  }

  $("#episode-search").addEventListener("input", (event) => renderEpisodeGrid(event.currentTarget.value));
  $("#prev-page").addEventListener("click", () => {
    if (currentPage > 0) { currentPage -= 1; renderReader(); showPageTop(); }
  });
  const nextPage = () => {
    const episode = episodes[currentEpisode];
    if (episode && currentPage < episode.scenes.length - 1) { currentPage += 1; renderReader(); showPageTop(); }
  };
  $("#next-page").addEventListener("click", nextPage);
  $("#next-page-bottom").addEventListener("click", nextPage);
  $("#next-episode").addEventListener("click", () => {
    openEpisode(currentEpisode === episodes.length - 1 ? 0 : currentEpisode + 1);
  });
  $("#hero-read").addEventListener("click", () => openEpisode(0));

  renderSeasonTabs();
  renderEpisodeGrid();
  renderReader();
  renderCast();
  renderSources();
  renderOwasp();
})();
