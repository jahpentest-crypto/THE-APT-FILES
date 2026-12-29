/* THE APT FILES — comic lettering. Places caption boxes and speech bubbles over a panel,
 * keeps them off faces and off each other, and draws tails to the speaker.
 * DOM APIs and textContent only. On narrow screens the lettering flows below the art. */
(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const WIDE = 620;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
    * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const grow = (r, by) => ({ x: r.x - by, y: r.y - by, w: r.w + by * 2, h: r.h + by * 2 });

  function build(scene, faces) {
    const layer = el("div", "lettering");
    const tails = document.createElementNS(NS, "svg");
    tails.setAttribute("class", "tails");
    tails.setAttribute("aria-hidden", "true");
    layer.append(tails);
    const items = [];
    const add = (node, kind, face) => { layer.append(node); items.push({ node, kind, face }); };
    add(el("p", "box caption-box", scene.caption), "caption");
    scene.dialogue.forEach(([speaker, line]) => {
      if (speaker === "SFX") return add(el("p", "box sfx-box", line), "sfx");
      if (speaker === "NARRATOR" || speaker === "NOTE") return add(el("p", "box caption-box narrator-box", line), "narrator");
      const face = faces.find(([name]) => name === speaker);
      const bubble = el("p", face ? "box bubble" : "box bubble bubble-off");
      bubble.append(el("strong", "", speaker), document.createTextNode(line));
      return add(bubble, "speech", face);
    });
    return { layer, tails, items, faces };
  }

  function place({ layer, tails, items, faces }) {
    const W = layer.clientWidth;
    const H = layer.clientHeight;
    tails.replaceChildren();
    tails.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const heads = faces.map(([, x, y, r]) => {
      const radius = (r / 100) * W;
      return { x: (x / 100) * W - radius * 0.8, y: (y / 100) * H - radius, w: radius * 1.6, h: radius * 2.1 };
    });
    const pad = W * 0.012;
    // Beam search: plan every box in the panel together, so early bubbles leave room for later ones.
    const STEPS = 18;
    let plans = [{ cost: 0, placed: [] }];
    items.forEach((item) => {
      const w = item.node.offsetWidth;
      const h = item.node.offsetHeight;
      const inset = item.kind === "sfx" ? W * 0.03 : pad; // sound effects are tilted, so they need more room
      const spots = [];
      for (let row = 0; row <= STEPS; row += 1) {
        for (let col = 0; col <= STEPS; col += 1) {
          const r = { x: inset + ((W - w - inset * 2) * col) / STEPS, y: inset + ((H - h - inset * 2) * row) / STEPS, w, h, item };
          r.base = heads.reduce((sum, head) => sum + (overlap(r, head) / (W * H)) * 9000, 0);
          if (item.kind === "caption") r.base += ((r.x + r.y * 2) / W) * 60;
          else if (item.kind === "narrator") r.base += ((W - w - r.x + (H - h - r.y) * 2) / W) * 60;
          else {
            if (item.face) {
              const fx = (item.face[1] / 100) * W;
              const fy = (item.face[2] / 100) * H;
              r.base += (Math.hypot(r.x + w / 2 - fx, (r.y + h / 2 - fy) * 0.8) / W) * 60;
            } else r.base += (Math.min(r.x, W - w - r.x) / W) * 30;
            // Prefer the edges, so the middle of the picture stays open.
            r.base += (Math.min(r.y, H - h - r.y) / H) * 22;
          }
          spots.push(r);
        }
      }
      const next = [];
      plans.forEach((plan) => {
        const previous = plan.placed.filter((p) => p.item.kind === "speech").pop();
        const lastNote = plan.placed.filter((p) => p.item.kind === "narrator").pop();
        const options = spots.map((r) => {
          let cost = plan.cost + r.base;
          plan.placed.forEach((p) => { cost += (overlap(grow(r, pad * 0.7), p) / (W * H)) * 60000; });
          if (item.kind === "speech" && previous) {
            // Reading order: each speaker comes below the last one, or level with it and to the right.
            const above = r.y + r.h / 2 < previous.y;
            const leftOnRow = r.x < previous.x + previous.w * 0.5 && r.y < previous.y + previous.h * 0.6;
            if (above || leftOnRow) cost += 150;
          }
          if (item.kind === "narrator" && lastNote && r.y < lastNote.y + lastNote.h) cost += 150;
          return { cost, r };
        }).sort((a, b) => a.cost - b.cost).slice(0, 24);
        options.forEach(({ cost, r }) => next.push({ cost, placed: [...plan.placed, r] }));
      });
      plans = next.sort((a, b) => a.cost - b.cost).slice(0, 60);
    });
    plans[0].placed.forEach((r) => {
      r.item.node.style.left = `${(r.x / W) * 100}%`;
      r.item.node.style.top = `${(r.y / H) * 100}%`;
      if (r.item.face) tail(tails, r, r.item.face, W, H);
    });
  }

  function tail(svg, r, [, fxp, fyp, frp], W, H) {
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const mouthX = (fxp / 100) * W;
    const mouthY = (fyp / 100) * H + (frp / 100) * W * 0.4;
    const dx = mouthX - cx;
    const dy = mouthY - cy;
    const distance = Math.hypot(dx, dy) || 1;
    // Point where the line to the mouth leaves the bubble, and a tip that stops short of the face.
    const edge = Math.min(r.w / 2 / (Math.abs(dx) || 0.001), r.h / 2 / (Math.abs(dy) || 0.001));
    if (edge >= 1) return;
    const reach = Math.max(edge * distance + W * 0.02, Math.min(distance - (frp / 100) * W * 0.85, edge * distance + W * 0.11));
    const base = W * 0.013;
    const bx = cx + dx * edge * 0.9;
    const by = cy + dy * edge * 0.9;
    const px = (-dy / distance) * base;
    const py = (dx / distance) * base;
    const shape = document.createElementNS(NS, "polygon");
    shape.setAttribute("points", [[bx + px, by + py], [cx + (dx / distance) * reach, cy + (dy / distance) * reach], [bx - px, by - py]]
      .map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" "));
    svg.append(shape);
  }

  window.APT_LETTERING = {
    attach(frame, scene, faces) {
      const set = build(scene, faces);
      frame.append(set.layer);
      let last = 0;
      const update = () => {
        const width = frame.clientWidth;
        if (!width || width === last) return;
        last = width;
        const wide = width >= WIDE;
        frame.classList.toggle("lettered", wide);
        if (wide) place(set);
        else {
          set.tails.replaceChildren();
          set.items.forEach(({ node }) => { node.style.left = ""; node.style.top = ""; });
        }
      };
      queueMicrotask(update); // lay out as soon as the page is attached, then follow size changes
      new ResizeObserver(update).observe(frame);
    },
  };
})();
