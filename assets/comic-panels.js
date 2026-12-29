/* THE APT FILES — classic comic panel renderer (hero and villain style).
 * Draws each scene as an inked SVG panel: articulated heroes and a villain in
 * dynamic poses, cross-hatched shading, Ben-Day dots, speed lines and sound effects.
 * Built only with DOM APIs (createElementNS / setAttribute / textContent):
 * no innerHTML, no inline style attributes, no external images. Decorative (aria-hidden). */
(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#0b0d12";
  const YELLOW = "#ffd23f";
  const RED = "#e5232d";
  const WHITE = "#fff7e0";
  const FONT = "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif";

  const PALETTES = {
    red: { sky: "#7d1424", mid: "#e0373f", light: "#ffb3a8" },
    gold: { sky: "#6b4010", mid: "#e8a33a", light: "#fff0b8" },
    blue: { sky: "#0b2a52", mid: "#2a7fd1", light: "#bfe3ff" },
    violet: { sky: "#261a55", mid: "#7159b8", light: "#dcd2ff" },
  };
  const SFX = ["POW!", "BIFF!", "WHAM!", "KRAK!", "ZAP!", "BAM!", "THWIP!", "BOOM!"];

  // Costumes are original designs. Roles come from the speakers in each scene.
  const COSTUMES = {
    lead: { style: "cowl", suit: "#1f4fb8", dark: "#0f2a66", accent: "#e5232d", skin: "#c68a5b", glove: "#e5232d", boot: "#1b1b22", cape: "hero", emblem: true, eye: YELLOW, hair: "#1b1b1f", glasses: true },
    nina: { style: "cowl", suit: "#11807a", dark: "#0a4d49", accent: YELLOW, skin: "#8d5a3b", glove: YELLOW, boot: "#1b1b22", cape: "hero", emblem: true, eye: YELLOW, hair: "#2b1d12" },
    alex: { style: "helmet", suit: "#f2c230", dark: "#b88a10", accent: "#1f56c9", skin: "#6b4a33", glove: "#1f56c9", boot: "#1b1b22", headset: true, goggles: "#1f56c9", hair: "#1b1b1f" },
    tac: { style: "helmet", suit: "#4f6b34", dark: "#2e4220", accent: RED, skin: "#c68a5b", glove: "#2e4220", boot: "#22251c", pouches: true, goggles: "#0b0d12" },
    civ: { style: "plain", suit: "#9fc7e8", dark: "#4f7aa0", accent: "#223344", pants: "#223344", skin: "#d9a077", glove: "#d9a077", boot: "#222", hair: "#5a3a22" },
    suit: { style: "plain", suit: "#5b5f6b", dark: "#33363f", accent: RED, pants: "#2b2e36", skin: "#b07a55", glove: "#b07a55", boot: "#15151a", hair: "#1b1b1f", glasses: true, tie: true },
    villain: { style: "hood", suit: "#17112a", dark: "#07050d", accent: "#8a3fd6", pants: "#07050d", skin: "#2a1d18", glove: "#2a1d18", boot: "#07050d", cape: "villain", eye: "#ff3b3b", coat: true },
  };

  // Pose angles in degrees from "straight down" (0), positive = forward (+x).
  // Arms: front/back shoulder pairs [upper, lower]. Legs: [thigh, shin].
  const POSES = {
    stand: { af: [12, 4], ab: [-14, -6], lf: [6, 2], lb: [-8, -4] },
    punch: { af: [80, 92], ab: [-28, -112], lf: [34, 8], lb: [-28, -30] },
    alarm: { af: [160, 176], ab: [-150, -172], lf: [18, 14], lb: [-18, -14] },
    type: { af: [62, 96], ab: [58, 100], lf: [6, 2], lb: [-6, -2] },
    point: { af: [96, 98], ab: [-10, -22], lf: [8, 4], lb: [-10, -6] },
    lunge: { af: [70, 40], ab: [-46, -84], lf: [46, 14], lb: [-26, -44] },
  };

  let uid = 0;
  const rad = (deg) => (deg * Math.PI) / 180;
  const hash = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const make = (tag, attrs, parent) => {
    const node = document.createElementNS(NS, tag);
    if (attrs) for (const key of Object.keys(attrs)) node.setAttribute(key, String(attrs[key]));
    if (parent) parent.appendChild(node);
    return node;
  };
  const label = (parent, str, attrs) => {
    const node = make("text", attrs, parent);
    node.textContent = str;
    return node;
  };

  // Limb as an inked stroke: dark outline first, then the coloured limb on top.
  function strokePath(g, pts, width, color) {
    const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    make("path", { d, fill: "none", stroke: INK, "stroke-width": width + 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    make("path", { d, fill: "none", stroke: color, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  }

  function arm(g, shoulder, angles, c, shade) {
    const [sx, sy] = shoulder;
    const [a, b] = angles;
    const ex = sx + 46 * Math.sin(rad(a));
    const ey = sy + 46 * Math.cos(rad(a));
    const wx = ex + 42 * Math.sin(rad(b));
    const wy = ey + 42 * Math.cos(rad(b));
    strokePath(g, [[sx, sy], [ex, ey], [wx, wy]], 17, shade);
    make("circle", { cx: wx.toFixed(1), cy: wy.toFixed(1), r: 9, fill: c.glove, stroke: INK, "stroke-width": 4 }, g);
  }

  function leg(g, hip, angles, c, shade) {
    const [hx, hy] = hip;
    const [t, s] = angles;
    const kx = hx + 66 * Math.sin(rad(t));
    const ky = hy + 66 * Math.cos(rad(t));
    const ax = kx + 62 * Math.sin(rad(s));
    const ay = ky + 62 * Math.cos(rad(s));
    strokePath(g, [[hx, hy], [kx, ky], [ax, ay]], 22, shade);
    make("ellipse", { cx: (ax + 8).toFixed(1), cy: (ay + 5).toFixed(1), rx: 14, ry: 7, fill: c.boot, stroke: INK, "stroke-width": 4 }, g);
  }

  function cape(g, c) {
    if (c.cape === "villain") {
      make("path", { d: "M-34 -140 C-96 -110 -112 20 -96 122 L-58 96 C-64 30 -42 -58 -10 -112 Z", fill: c.dark, stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, g);
    } else if (c.cape === "hero") {
      make("path", { d: "M-30 -138 C-70 -110 -84 -40 -70 22 L-40 4 C-44 -50 -30 -90 -8 -112 Z", fill: c.accent, stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, g);
    }
  }

  function torso(g, c, uidHatch) {
    if (c.coat) {
      make("path", { d: "M-34 -142 Q0 -152 34 -142 L46 24 L-46 24 Z", fill: c.suit, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      make("path", { d: "M0 -150 L34 -142 L46 24 L0 24 Z", fill: `url(#${uidHatch})`, opacity: 0.6 }, g);
      make("path", { d: "M-34 -142 L-6 -40 L-24 24", fill: "none", stroke: c.accent, "stroke-width": 4 }, g);
      make("circle", { cx: 0, cy: -118, r: 7, fill: c.accent, stroke: INK, "stroke-width": 3 }, g);
      return;
    }
    const plain = c.style === "plain";
    const d = plain ? "M-28 -142 Q0 -150 28 -142 L24 -70 L-24 -70 Z" : "M-36 -142 Q0 -152 36 -142 L28 -72 L-28 -72 Z";
    make("path", { d, fill: c.suit, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    make("path", { d: plain ? "M0 -148 L28 -142 L24 -70 L0 -70 Z" : "M0 -150 L36 -142 L28 -72 L0 -72 Z", fill: `url(#${uidHatch})`, opacity: 0.55 }, g);
    if (!plain) {
      make("rect", { x: -28, y: -80, width: 56, height: 12, fill: c.accent, stroke: INK, "stroke-width": 3 }, g);
    } else {
      make("rect", { x: -26, y: -80, width: 52, height: 10, fill: c.accent, stroke: INK, "stroke-width": 3 }, g);
    }
    if (c.emblem) {
      make("polygon", { points: "0,-134 11,-126 9,-110 0,-102 -9,-110 -11,-126", fill: YELLOW, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    }
    if (c.pouches) {
      make("rect", { x: -24, y: -124, width: 14, height: 16, fill: c.dark, stroke: INK, "stroke-width": 3 }, g);
      make("rect", { x: 10, y: -124, width: 14, height: 16, fill: c.dark, stroke: INK, "stroke-width": 3 }, g);
    }
    if (c.tie) {
      make("polygon", { points: "0,-140 6,-132 0,-100 -6,-132", fill: c.accent, stroke: INK, "stroke-width": 2 }, g);
    }
  }

  function head(g, c) {
    make("rect", { x: -9, y: -166, width: 18, height: 20, fill: c.skin, stroke: INK, "stroke-width": 4 }, g);
    if (c.style === "cowl") {
      make("ellipse", { cx: 0, cy: -184, rx: 22, ry: 25, fill: c.suit, stroke: INK, "stroke-width": 6 }, g);
      make("path", { d: "M-22 -190 L-2 -184 L22 -190 L20 -196 L-2 -194 L-22 -198 Z", fill: c.dark, stroke: INK, "stroke-width": 3 }, g);
      make("ellipse", { cx: -10, cy: -181, rx: 7, ry: 3.8, fill: c.eye, stroke: INK, "stroke-width": 2 }, g);
      make("ellipse", { cx: 10, cy: -181, rx: 7, ry: 3.8, fill: c.eye, stroke: INK, "stroke-width": 2 }, g);
      return;
    }
    if (c.style === "helmet") {
      make("ellipse", { cx: 0, cy: -170, rx: 17, ry: 11, fill: c.skin, stroke: INK, "stroke-width": 4 }, g);
      make("path", { d: "M-26 -178 Q0 -224 26 -178 L26 -170 L-26 -170 Z", fill: c.suit, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      make("rect", { x: -20, y: -186, width: 40, height: 11, fill: c.goggles, stroke: INK, "stroke-width": 3 }, g);
      make("path", { d: "M-6 -186 L-6 -175 M6 -186 L6 -175", stroke: INK, "stroke-width": 2 }, g);
      if (c.headset) {
        make("path", { d: "M-27 -178 Q-27 -216 0 -216 Q27 -216 27 -178", fill: "none", stroke: INK, "stroke-width": 5 }, g);
        make("path", { d: "M27 -178 Q36 -150 14 -152", fill: "none", stroke: INK, "stroke-width": 5 }, g);
      }
      return;
    }
    if (c.style === "hood") {
      make("path", { d: "M-22 -184 L-36 -236 L-6 -204 Z", fill: c.dark, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      make("path", { d: "M22 -184 L36 -236 L6 -204 Z", fill: c.dark, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      make("path", { d: "M-26 -178 Q-28 -216 0 -218 Q28 -216 26 -178 Q14 -198 0 -194 Q-14 -198 -26 -178 Z", fill: c.dark, stroke: INK, "stroke-width": 5 }, g);
      make("ellipse", { cx: 0, cy: -178, rx: 19, ry: 20, fill: "#050308" }, g);
      make("circle", { cx: -9, cy: -181, r: 9, fill: c.eye, opacity: 0.35 }, g);
      make("circle", { cx: 9, cy: -181, r: 9, fill: c.eye, opacity: 0.35 }, g);
      make("circle", { cx: -9, cy: -181, r: 3.8, fill: c.eye }, g);
      make("circle", { cx: 9, cy: -181, r: 3.8, fill: c.eye }, g);
      return;
    }
    // plain (civilians and executives)
    make("ellipse", { cx: 0, cy: -182, rx: 21, ry: 24, fill: c.skin, stroke: INK, "stroke-width": 5 }, g);
    make("path", { d: "M-22 -186 Q-24 -216 0 -216 Q24 -216 22 -186 Q14 -200 0 -202 Q-14 -200 -22 -186 Z", fill: c.hair, stroke: INK, "stroke-width": 4 }, g);
    make("circle", { cx: -8, cy: -181, r: 2.4, fill: INK }, g);
    make("circle", { cx: 8, cy: -181, r: 2.4, fill: INK }, g);
    make("path", { d: "M-7 -166 Q0 -161 7 -166", fill: "none", stroke: INK, "stroke-width": 3 }, g);
    if (c.glasses) {
      make("rect", { x: -16, y: -187, width: 13, height: 10, fill: "none", stroke: INK, "stroke-width": 3 }, g);
      make("rect", { x: 3, y: -187, width: 13, height: 10, fill: "none", stroke: INK, "stroke-width": 3 }, g);
    }
  }

  // One figure in local coordinates (hip at 0,0; head top near -216; feet near +130).
  function figure(parent, o) {
    const c = COSTUMES[o.role];
    const p = POSES[o.pose] || POSES.stand;
    const hipY = o.baseY - 130 * o.s;
    const g = make("g", { transform: `translate(${o.x} ${hipY.toFixed(1)}) scale(${(o.flip * o.s).toFixed(3)} ${o.s})` }, parent);
    const pants = c.pants || c.dark;
    cape(g, c);
    leg(g, [-12, 0], p.lb, { boot: c.boot }, pants);
    arm(g, [-34, -138], p.ab, c, c.dark);
    torso(g, c, o.hatch);
    leg(g, [12, 0], p.lf, { boot: c.boot }, pants);
    arm(g, [34, -138], p.af, c, c.suit);
    head(g, c);
    return g;
  }

    function starburst(parent, cx, cy, r, seed, fill, word) {
    const pts = [];
    const n = 16;
    for (let i = 0; i < n * 2; i += 1) {
      const rr = i % 2 ? r * 0.58 : r * (0.82 + 0.25 * hash(seed + i));
      const a = (Math.PI * i) / n + hash(seed) * 0.4;
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
    }
    make("polygon", { points: pts.join(" "), fill, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, parent);
    label(parent, word, { x: cx, y: cy + 6, "text-anchor": "middle", fill: INK, "font-family": FONT, "font-size": 15, transform: `rotate(-8 ${cx} ${cy})` });
  }

  function speedLines(parent, cx, cy, count, seed, color) {
    for (let i = 0; i < count; i += 1) {
      const a = hash(seed + i * 3.1) * Math.PI * 2;
      const r1 = 70 + hash(seed + i * 7.3) * 40;
      const r2 = r1 + 60 + hash(seed + i * 5.9) * 90;
      make("line", {
        x1: (cx + r1 * Math.cos(a)).toFixed(1), y1: (cy + r1 * Math.sin(a)).toFixed(1),
        x2: (cx + r2 * Math.cos(a)).toFixed(1), y2: (cy + r2 * Math.sin(a)).toFixed(1),
        stroke: color, "stroke-width": 3, "stroke-linecap": "round", opacity: 0.22,
      }, parent);
    }
  }

  // Backdrops (logical 400 wide, h tall). Ground line near the bottom.
  const backdrops = {
    soc(g, P, h) {
      [[24, 18], [150, 18], [276, 18]].forEach(([x, y], i) => {
        make("rect", { x, y, width: 100, height: 62, fill: "#0d1620", stroke: INK, "stroke-width": 6 }, g);
        make("polyline", { points: `${x + 8},${y + 46} ${x + 26},${y + 32} ${x + 40},${y + 42} ${x + 60},${y + 12} ${x + 76},${y + 28} ${x + 92},${y + 10}`, fill: "none", stroke: i === 1 ? RED : YELLOW, "stroke-width": 4 }, g);
      });
      make("rect", { x: 0, y: h - 58, width: 400, height: 58, fill: "#0a1424", stroke: INK, "stroke-width": 5 }, g);
    },
    server(g, P, h) {
      const vx = 200;
      const vy = h * 0.42;
      [[0, 0, 0], [400, 0, 400]].forEach(([x1, y1]) => make("line", { x1, y1: 0, x2: vx, y2: vy, stroke: INK, "stroke-width": 2, opacity: 0.4 }, g));
      [[24], [318]].forEach(([x]) => {
        make("rect", { x, y: 20, width: 58, height: h - 60, fill: "#1c2431", stroke: INK, "stroke-width": 6 }, g);
        for (let i = 0; i < 6; i += 1) {
          const y = 34 + i * 30;
          make("rect", { x: x + 6, y, width: 46, height: 20, fill: "#263247", stroke: INK, "stroke-width": 3 }, g);
          make("circle", { cx: x + 14, cy: y + 10, r: 3.5, fill: i % 2 ? "#7cfc8a" : RED }, g);
        }
      });
      make("rect", { x: 0, y: h - 40, width: 400, height: 40, fill: "#0a1424", stroke: INK, "stroke-width": 5 }, g);
    },
    phish(g, P, h) {
      make("path", { d: "M300 0 L300 26 Q334 26 334 58 Q334 90 300 90 Q284 90 284 76", fill: "none", stroke: INK, "stroke-width": 8, "stroke-linecap": "round" }, g);
      make("rect", { x: 22, y: 40, width: 220, height: 150, fill: WHITE, stroke: INK, "stroke-width": 6 }, g);
      make("path", { d: "M22 40 L132 118 L242 40", fill: "none", stroke: INK, "stroke-width": 6 }, g);
      make("rect", { x: 254, y: 150, width: 120, height: 36, fill: RED, stroke: INK, "stroke-width": 4, transform: "rotate(-8 314 168)" }, g);
      label(g, "PHISH!", { x: 314, y: 176, "text-anchor": "middle", fill: WHITE, "font-family": FONT, "font-size": 24, transform: "rotate(-8 314 168)" }, g);
      make("rect", { x: 0, y: h - 36, width: 400, height: 36, fill: P.sky, stroke: INK, "stroke-width": 4 }, g);
    },
    cloud(g, P, h) {
      make("path", { d: "M52 96 Q50 60 90 62 Q102 22 150 34 Q186 8 218 40 Q262 34 270 76 Q306 80 300 110 Q296 128 262 128 L92 128 Q46 128 52 96 Z", fill: "#eaf6ff", stroke: INK, "stroke-width": 6 }, g);
      make("rect", { x: 300, y: 120, width: 70, height: 60, fill: YELLOW, stroke: INK, "stroke-width": 5 }, g);
      make("path", { d: "M310 120 V106 Q335 84 360 106 V120", fill: "none", stroke: INK, "stroke-width": 7 }, g);
      make("rect", { x: 0, y: h - 40, width: 400, height: 40, fill: "#1a1240", stroke: INK, "stroke-width": 5 }, g);
    },
    ics(g, P, h) {
      make("path", { d: "M200 20 L164 200 M200 20 L236 200 M176 100 L224 100 M168 150 L232 150 M160 200 L240 200 M200 20 L178 100 L222 150 M200 20 L222 100 L178 150", fill: "none", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, g);
      make("circle", { cx: 70, cy: 60, r: 40, fill: "#11181f", stroke: INK, "stroke-width": 6 }, g);
      make("line", { x1: 70, y1: 60, x2: 92, y2: 40, stroke: YELLOW, "stroke-width": 5, "stroke-linecap": "round" }, g);
      make("rect", { x: 0, y: h - 34, width: 400, height: 34, fill: YELLOW, stroke: INK, "stroke-width": 4 }, g);
      for (let x = -10; x < 400; x += 22) make("line", { x1: x, y1: h - 34, x2: x + 14, y2: h, stroke: INK, "stroke-width": 8 }, g);
    },
    ransom(g, P, h) {
      make("path", { d: "M150 90 V60 Q190 20 230 60 V90", fill: "none", stroke: INK, "stroke-width": 12 }, g);
      make("rect", { x: 120, y: 86, width: 140, height: 112, fill: "#c81e2b", stroke: INK, "stroke-width": 7 }, g);
      make("circle", { cx: 190, cy: 130, r: 11, fill: INK }, g);
      make("rect", { x: 40, y: 18, width: 220, height: 46, fill: INK, stroke: RED, "stroke-width": 4 }, g);
      label(g, "00:59:59", { x: 150, y: 52, "text-anchor": "middle", fill: YELLOW, "font-family": FONT, "font-size": 30 }, g);
      make("rect", { x: 0, y: h - 40, width: 400, height: 40, fill: "#3a0a10", stroke: INK, "stroke-width": 5 }, g);
    },
    bank(g, P, h) {
      make("circle", { cx: 290, cy: 110, r: 84, fill: "#3d4a5c", stroke: INK, "stroke-width": 9 }, g);
      make("circle", { cx: 290, cy: 110, r: 52, fill: "none", stroke: INK, "stroke-width": 6 }, g);
      for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI * i) / 3;
        make("line", { x1: 290, y1: 110, x2: 290 + 46 * Math.cos(a), y2: 110 + 46 * Math.sin(a), stroke: "#c9d3de", "stroke-width": 7, "stroke-linecap": "round" }, g);
      }
      [0, 1, 2].forEach((i) => make("ellipse", { cx: 56, cy: h - 60 - i * 12, rx: 24, ry: 9, fill: YELLOW, stroke: INK, "stroke-width": 4 }, g));
      make("rect", { x: 0, y: h - 30, width: 400, height: 30, fill: "#2a1e10", stroke: INK, "stroke-width": 5 }, g);
    },
    boardroom(g, P, h) {
      make("rect", { x: 96, y: 14, width: 200, height: 96, fill: "#0d1620", stroke: INK, "stroke-width": 6 }, g);
      [[116, 50], [146, 34], [176, 66], [206, 26], [236, 54], [266, 40]].forEach(([x, hh], i) => {
        make("rect", { x, y: 100 - hh, width: 18, height: hh, fill: i % 2 ? RED : YELLOW, stroke: INK, "stroke-width": 2 }, g);
      });
      make("path", { d: `M30 ${h - 54} L370 ${h - 54} L350 ${h - 34} L50 ${h - 34} Z`, fill: "#4a2e1d", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    },
  };

  // Who appears in a scene, and in what role, comes from the speakers in its dialogue.
  const HERO_ROLE = { MARCUS: "lead", NINA: "nina", ALEX: "alex" };
  const VILLAINS = new Set(["PHANTOM", "THE PHANTOM", "ATTACKER", "BROKER"]);
  const CIVILIANS = new Set(["DANIEL", "VICTIM", "CALLER", "STUDENT", "HELPDESK", "SUPPORT", "DEVELOPER"]);
  const TEAM = new Set(["ANALYST", "ENGINEER", "NIGHT LEAD", "NETWORK LEAD", "LEAD", "OFFICER"]);
  const POSE_ORDER = ["punch", "alarm", "type"];

  function castFor(scene) {
    const speakers = [];
    scene.dialogue.forEach(([who]) => {
      if (who !== "SFX" && who !== "NARRATOR" && who !== "NOTE" && !speakers.includes(who)) speakers.push(who);
    });
    const hasVillain = speakers.some((who) => VILLAINS.has(who));
    const heroes = [];
    speakers.forEach((who) => {
      if (VILLAINS.has(who)) return;
      let role = HERO_ROLE[who] || (CIVILIANS.has(who) ? "civ" : TEAM.has(who) ? "tac" : "suit");
      if (!heroes.some((h) => h.role === role && role !== "civ" && role !== "suit" && role !== "tac")) heroes.push({ role });
    });
    if (!heroes.length) heroes.push({ role: "lead" });
    const limited = heroes.slice(0, 3);
    limited.forEach((h, i) => { h.pose = POSE_ORDER[i] || "stand"; });
    if (hasVillain) return { villain: { role: "villain", pose: scene.mood === "red" ? "lunge" : "point" }, heroes: limited };
    return { villain: null, heroes: limited };
  }

  // Build a panel. opts: { width, height, cast, title, caption } — defaults give the 400x260 scene panel.
  function build(scene, opts = {}) {
    uid += 1;
    const W = opts.width || 400;
    const H = opts.height || 260;
    const h = (400 * H) / W;
    const P = PALETTES[scene.mood] || PALETTES.blue;
    const svgAttrs = { viewBox: `0 0 400 ${h.toFixed(1)}`, preserveAspectRatio: "xMidYMid slice", role: "img", "aria-hidden": "true", focusable: "false", class: opts.class || "panel-art" };
    if (opts.width) { svgAttrs.width = W; svgAttrs.height = H; }
    const svg = make("svg", svgAttrs, null);
    const defs = make("defs", null, svg);
    const dotsId = `ben-${uid}`;
    const hatchId = `hatch-${uid}`;
    const dots = make("pattern", { id: dotsId, patternUnits: "userSpaceOnUse", width: 8, height: 8 }, defs);
    make("circle", { cx: 4, cy: 4, r: 1.6, fill: INK, opacity: 0.3 }, dots);
    const hatch = make("pattern", { id: hatchId, patternUnits: "userSpaceOnUse", width: 6, height: 6, patternTransform: "rotate(-35)" }, defs);
    make("line", { x1: 0, y1: 0, x2: 0, y2: 6, stroke: INK, "stroke-width": 2 }, hatch);

    make("rect", { x: 0, y: 0, width: 400, height: h, fill: P.sky }, svg);
    make("rect", { x: 0, y: 0, width: 400, height: h, fill: `url(#${dotsId})` }, svg);
    make("ellipse", { cx: 330, cy: 40, rx: 150, ry: 110, fill: P.mid, opacity: 0.45 }, svg);

    const fieldG = make("g", null, svg);
    const key = backdrops[scene.panel] ? scene.panel : "soc";
    backdrops[key](fieldG, P, h);
    speedLines(svg, 200, h * 0.5, 14, scene.number * 11 + 3, WHITE);

    const cast = opts.cast || castFor(scene);
    const baseY = h - (opts.bottom || 18);
    const s = opts.scale || 0.6;
    const heroes = cast.heroes;
    const n = heroes.length;
    let xs;
    if (opts.xs) {
      xs = opts.xs;
    } else if (cast.villain) {
      xs = n === 1 ? [120] : n === 2 ? [70, 180] : [50, 130, 210];
    } else {
      xs = n === 1 ? [200] : n === 2 ? [130, 270] : [90, 200, 310];
    }
    const bodyG = make("g", null, svg);
    const villainX = opts.villainX || 330;
    heroes.forEach((hero, i) => {
      figure(bodyG, { role: hero.role, pose: hero.pose, x: xs[i], baseY, s, flip: 1, hatch: hatchId });
    });
    if (cast.villain) {
      figure(bodyG, { role: "villain", pose: cast.villain.pose, x: villainX, baseY, s: s * 1.02, flip: -1, hatch: hatchId });
    }

    if (!opts.noSfx) {
      const sfx = SFX[(scene.number - 1) % SFX.length];
      const bx = scene.number % 2 ? 350 : 52;
      starburst(svg, bx, 40, 40, scene.number * 17, scene.mood === "gold" ? RED : YELLOW, sfx);
    }
    if (opts.title) {
      label(svg, opts.title, { x: 200, y: 52, "text-anchor": "middle", fill: YELLOW, stroke: INK, "stroke-width": 8, "paint-order": "stroke", "font-family": FONT, "font-size": 46 });
    }
    if (opts.caption) {
      make("rect", { x: 0, y: h - 46, width: 400, height: 46, fill: INK }, svg);
      label(svg, opts.caption, { x: 200, y: h - 14, "text-anchor": "middle", fill: YELLOW, "font-family": FONT, "font-size": 26 });
    }
    make("rect", { x: 3, y: 3, width: 394, height: h - 6, fill: "none", stroke: INK, "stroke-width": 8 }, svg);
    return svg;
  }

  window.APT_PANELS = {
    render: (scene) => build(scene),
    build,
    cast: castFor,
  };
})();
