// Four pop-up worlds, drawn with the hand-drawn Sketch renderer.
//
// The origami engine in Book.tsx / fold.ts is untouched. Only the artwork that
// is baked onto the wall, floor and pop-up textures comes from here. The scenes
// are the four worlds from Paper_Wilderness_Storybook (1).html:
//   smoke village, steam city, electric dawn, infinite compute.
//
// Canvas conventions (0..1, y grows downwards):
//   left wall  - corner at x = 1, floor at y = 1
//   right wall - corner at x = 0, floor at y = 1
//   floor      - corner bottom-left (0,1), right wall along the bottom edge
//   pop-ups    - a square card standing on its bottom edge (y = 1)

import type { Pt, Sketch } from "./sketch";

export type PopUp = { size: number; at: [number, number]; draw: (s: Sketch) => void; halo?: number; track?: boolean };
export type Room = {
  name: string;
  mood: string;
  left: (s: Sketch) => void;
  right: (s: Sketch) => void;
  floor: (s: Sketch) => void;
  popups: PopUp[];
};

const P = (...xy: number[]): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < xy.length; i += 2) out.push([xy[i], xy[i + 1]]);
  return out;
};

function sky(s: Sketch, bands: string[]) {
  const h = 1 / bands.length;
  bands.forEach((c, i) => s.fill(P(0, i * h, 1, i * h, 1, (i + 1) * h, 0, (i + 1) * h), c, { mask: true }));
}
function hills(s: Sketch, y: number, amp: number, color: string, seed = 1) {
  const pts: Pt[] = [[0, 1]];
  for (let i = 0; i <= 24; i++) {
    const x = i / 24;
    pts.push([x, y + amp * (Math.sin(x * 9 + seed) * 0.5 + Math.sin(x * 21 + seed * 2) * 0.22)]);
  }
  pts.push([1, 1]);
  s.fill(pts, color, { mask: true });
}
function sun(s: Sketch, x: number, y: number, r: number, color: string) {
  s.glow(x, y, r * 2.6, color, 0.5);
  s.blob(x, y, r, r, color, { mask: true });
}
function windows(s: Sketch, x: number, y: number, w: number, h: number, cols: string[], p = 0.45) {
  for (let yy = y + 0.03; yy < y + h - 0.03; yy += 0.06) {
    for (let xx = x + 0.025; xx < x + w - 0.03; xx += 0.05) {
      if (s.r() < p) s.box(xx, yy, 0.035, 0.035, cols[(s.r() * cols.length) | 0], {});
    }
  }
}
function hut(s: Sketch, x: number, y: number, w: number, wall: string, roof: string) {
  s.box(x, y, w, w * 0.55, wall, {});
  s.fill(P(x - w * 0.1, y + 0.012, x + w * 0.5, y - w * 0.5, x + w * 1.1, y + 0.012), roof, { mask: true });
  s.box(x + w * 0.4, y + w * 0.26, w * 0.2, w * 0.29, "#8a6848", {});
  s.box(x + w * 0.12, y + w * 0.13, w * 0.14, w * 0.14, "#f7d87a", {});
}
function factory(s: Sketch, x: number, y: number, w: number, h: number, col: string) {
  s.box(x, y, w, h, col, {});
  for (let i = 0; i < 4; i++) {
    const xx = x + (i * w) / 4;
    s.fill(P(xx, y, xx + w / 8, y - h * 0.3, xx + w / 4, y), col, { mask: true });
  }
}
function chimney(s: Sketch, x: number, y: number, w: number, h: number, col: string) {
  s.fill(P(x, y, x + w, y, x + w * 0.8, y - h, x + w * 0.2, y - h), col, { mask: true });
}

/* ---------------------------- pop-up pieces ----------------------------- */

const tree = (s: Sketch) => {
  s.shape(P(0.46, 0.78, 0.54, 0.78, 0.55, 1, 0.45, 1), "#6b4a30", { mask: true });
  const FP = ["#86a458", "#4a7a45", "#2f5a38", "#1f3d2c"];
  for (let t = 0; t < 5; t++) {
    const y = 0.06 + t * 0.15;
    const w = 0.12 + t * 0.075;
    const pts = P(0.5, y, 0.5 - w, y + 0.21, 0.5 - w * 0.55, y + 0.21, 0.5 - w * 0.9, y + 0.27, 0.5 + w * 0.9, y + 0.27, 0.5 + w * 0.55, y + 0.21, 0.5 + w, y + 0.21);
    s.shape(pts, FP[t] ?? FP[0], { mask: true });
    s.line(0.5 - w * 0.6, y + 0.16, 0.5 + w * 0.6, y + 0.16, { w: 1, alpha: 0.35 });
  }
};
const windmill = (s: Sketch) => {
  s.shape(P(0.39, 0.32, 0.61, 0.32, 0.57, 1, 0.43, 1), "#d8c29c", { mask: true });
  s.shape(P(0.45, 0.06, 0.55, 0.06, 0.55, 0.16, 0.45, 0.16), "#9c5a46", { mask: true });
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + 0.22;
    const ca = Math.cos(a), sa = Math.sin(a);
    const px = -sa, py = ca;
    const tip = [0.5 + ca * 0.36, 0.12 + sa * 0.36];
    s.shape(P(0.5 + px * 0.02, 0.12 + py * 0.02, tip[0] + px * 0.06, tip[1] + py * 0.06, tip[0] - px * 0.05, tip[1] - py * 0.05), "#f6ecd4", { mask: true });
    s.line(0.5, 0.12, tip[0], tip[1], { w: 2 });
  }
  s.blob(0.5, 0.12, 0.035, 0.035, "#3a2a20", {});
};
const boat = (s: Sketch) => {
  s.shape(P(0.5, 0.08, 0.5, 0.52, 0.16, 0.52), "#fffaf0", { mask: true });
  s.shape(P(0.5, 0.08, 0.84, 0.52, 0.5, 0.52), "#e4d6b8", { mask: true });
  s.shape(P(0.08, 0.58, 0.92, 0.58, 0.78, 0.9, 0.22, 0.9), "#f3ead6", { mask: true });
  s.line(0.08, 0.58, 0.92, 0.58, { w: 3 });
  s.line(0.5, 0.08, 0.5, 0.52, { w: 1.5, alpha: 0.6 });
};
const train = (s: Sketch) => {
  s.box(0.2, 0.35, 0.62, 0.3, "#2f2c2e", {});
  s.box(0.05, 0.2, 0.24, 0.45, "#8f3a32", {});
  [0.25, 0.5, 0.75].forEach((x) => s.blob(x,0.78,0.09,0.09,"#26242a",{}));
  s.line(0.16, 0.78, 0.84, 0.78, { w: 3 });
  for (let i = 0; i < 4; i++) s.blob(0.7 - i * 0.08, 0.16 - i * 0.04, 0.05, 0.04, `rgba(235,230,225,${0.8 - i * 0.18})`, {});
};
const gear = (s: Sketch) => {
  const pts: Pt[] = [];
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10;
    const r = i % 2 ? 0.32 : 0.42;
    pts.push([0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r]);
  }
  s.fill(pts, "#5a4a3c", { mask: true });
  s.blob(0.5,0.5,0.12,0.12,"#bda684",{});
};
const crt = (s: Sketch) => {
  s.box(0.1, 0.08, 0.8, 0.65, "#d8d0b8", {});
  s.box(0.18, 0.16, 0.64, 0.44, "#0f2a1a", {});
  for (let i = 0; i < 4; i++) s.line(0.23, 0.24 + i * 0.08, 0.35 + (i * 0.11) % 0.3, 0.24 + i * 0.08, { w: 4, alpha: 0.9 });
  s.box(0.2, 0.78, 0.6, 0.16, "#c9c1a8", {});
};
const mainframe = (s: Sketch) => {
  s.box(0.1, 0.03, 0.8, 0.94, "#8f9aa3", {});
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) s.box(0.16 + j * 0.14, 0.5 + i * 0.07, 0.07, 0.04, (i + j) % 3 ? "#4a3f1e" : "#ffd24a", {});
};
const monolith = (s: Sketch) => {
  s.box(0.2, 0.02, 0.6, 0.96, "#1b2147", {});
  for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) s.box(0.28 + j * 0.14, 0.1 + i * 0.07, 0.06, 0.03, (i + j) % 2 ? "#6ff" : "#f6f", {});
};
const orb = (s: Sketch) => {
  s.glow(0.5, 0.5, 0.4, "#6a5cff", 0.7);
  s.blob(0.5,0.5,0.22,0.22,"#6a5cff",{});
  s.blob(0.43,0.43,0.11,0.11,"#a79bff",{});
  s.blob(0.38,0.38,0.05,0.05,"#fffaf0",{});
};

/* ------------------------------- rooms ---------------------------------- */

const village: Room = {
  name: "炊烟村落",
  mood: "smoke rises over the fields",
  left: (s) => {
    sky(s, ["#f2b78a", "#f8d6a4", "#fdeccb"]);
    sun(s, 0.72, 0.4, 0.08, "#f8df92");
    hills(s, 0.55, 0.08, "#d3a48d", 1);
    hills(s, 0.68, 0.07, "#a9a17f", 3);
    for (let i = 0; i < 4; i++) hut(s, 0.08 + i * 0.23, 0.7 + (i % 2) * 0.02, 0.12, "#e3cfa8", "#b08a52");
    tree(s);
  },
  right: (s) => {
    sky(s, ["#f2b78a", "#f8d6a4", "#fdeccb"]);
    hills(s, 0.6, 0.09, "#d3a48d", 4);
    hills(s, 0.74, 0.06, "#8fae66", 7);
    for (let i = 0; i < 4; i++) hut(s, 0.06 + i * 0.24, 0.78 - (i % 2) * 0.03, 0.11, "#d6bd92", "#9a7440");
    for (let i = 0; i < 8; i++) s.blob(0.12 + i * 0.1, 0.4 - (i % 3) * 0.05, 0.04, 0.02, "rgba(255,250,240,.45)", {});
  },
  floor: (s) => {
    s.fill(P(0, 0, 1, 0, 1, 1, 0, 1), "#8fb35e", { mask: true });
    ["#d6bf6a", "#a8c46a", "#d6bf6a", "#9bbd62"].forEach((c, i) => s.fill(P(0.38, i * 0.24, 1, i * 0.24, 1, i * 0.24 + 0.16, 0.38, i * 0.24 + 0.16), c, {}));
    s.stroke(P(0.08, 0.08, 0.34, 0.32, 0.24, 0.7, 0.5, 0.98), { w: 18, alpha: 0.5 });
    s.blob(0.2, 0.82, 0.1, 0.06, "#78b2b8", { mask: true });
    for (let i = 0; i < 60; i++) s.line(s.r(), s.r(), s.r(), s.r(), { w: 1, alpha: 0.25 });
  },
  popups: [
    { size: 0.42, at: [0.8, 0.16], draw: tree },
    { size: 0.3, at: [0.38, 0.72], draw: windmill },
    { size: 0.24, at: [0.16, 0.86], draw: boat },
  ],
};

const steam: Room = {
  name: "钢铁蒸汽",
  mood: "the age of steam",
  left: (s) => {
    sky(s, ["#a39890", "#cbbba5", "#e8d8bb"]);
    sun(s, 0.76, 0.32, 0.06, "#f3e4c6");
    hills(s, 0.62, 0.04, "#a99c92", 6);
    for (let i = 0; i < 5; i++) factory(s, i * 0.2 - 0.04, 0.66, 0.18, 0.1, i % 2 ? "#8d8179" : "#463d38");
    chimney(s, 0.2, 0.7, 0.04, 0.24, "#8a5a4a");
    chimney(s, 0.62, 0.7, 0.04, 0.3, "#8a5a4a");
    for (let i = 0; i < 10; i++) s.blob(0.18 + i * 0.07, 0.42 - (i % 3) * 0.06, 0.05, 0.03, "rgba(90,80,72,.18)", {});
  },
  right: (s) => {
    sky(s, ["#a39890", "#cbbba5", "#e8d8bb"]);
    hills(s, 0.6, 0.05, "#a99c92", 2);
    for (let i = 0; i < 5; i++) factory(s, i * 0.21 - 0.04, 0.7, 0.19, 0.12, i % 2 ? "#8d8179" : "#463d38");
    [0.3, 0.66].forEach((x, i) => {
      const pts: Pt[] = [];
      for (let k = 0; k < 20; k++) {
        const a = (k * Math.PI) / 10;
        const r = k % 2 ? 0.06 : 0.09;
        pts.push([x + Math.cos(a) * r, 0.86 + Math.sin(a) * r - i * 0.08]);
      }
      s.fill(pts, i ? "#6a5846" : "#4f453c", { mask: true });
    });
  },
  floor: (s) => {
    s.fill(P(0, 0, 1, 0, 1, 1, 0, 1), "#85796b", { mask: true });
    for (let i = 0; i < 60; i++) s.box(s.r(), s.r(), 0.02, 0.01, ["#6f655a", "#9a8e7e", "#5f564d"][(s.r() * 3) | 0], {});
    s.line(0, 0.56, 1, 0.56, { w: 3 });
    s.line(0, 0.72, 1, 0.72, { w: 3 });
    for (let x = 0.02; x < 1; x += 0.04) s.line(x, 0.55, x, 0.73, { w: 1, alpha: 0.5 });
  },
  popups: [
    { size: 0.5, at: [0.55, 0.1], draw: train },
    { size: 0.18, at: [0.8, 0.7], draw: gear },
    { size: 0.14, at: [0.68, 0.86], draw: gear },
  ],
};

const dawn: Room = {
  name: "电子黎明",
  mood: "the first electric morning",
  left: (s) => {
    sky(s, ["#2b3a6b", "#6a5a93", "#e2917e"]);
    for (let i = 0; i < 40; i++) s.star(s.r(), s.r() * 0.5, 0.008, { alpha: 0.7 });
    hills(s, 0.66, 0.03, "#3b3a6a", 7);
    for (let i = 0; i < 6; i++) {
      const x = i * 0.18 - 0.04;
      const h = 0.16 + ((i * 0.11) % 0.22);
      s.box(x, 0.82 - h, 0.14, h, i % 2 ? "#232850" : "#1b2044", {});
      windows(s, x, 0.82 - h, 0.14, h, ["#ffd98a", "#8fe4ff"], 0.45);
    }
  },
  right: (s) => {
    sky(s, ["#2b3a6b", "#6a5a93", "#e2917e"]);
    hills(s, 0.68, 0.04, "#3b3a6a", 3);
    for (let i = 0; i < 6; i++) {
      const x = i * 0.18 - 0.04;
      const h = 0.14 + ((i * 0.13) % 0.24);
      s.box(x, 0.84 - h, 0.14, h, i % 2 ? "#232850" : "#1b2044", {});
      windows(s, x, 0.84 - h, 0.14, h, ["#ffd98a", "#8fe4ff"], 0.4);
    }
    s.stroke(P(0.72, 0.82, 0.78, 0.2, 0.84, 0.82), { w: 3 });
  },
  floor: (s) => {
    s.fill(P(0, 0, 1, 0, 1, 1, 0, 1), "#1d5a45", { mask: true });
    const paths = [
      P(0, 0.16, 0.4, 0.16, 0.48, 0.24, 1, 0.24),
      P(0, 0.32, 0.26, 0.32, 0.34, 0.4, 0.34, 0.62, 1, 0.62),
      P(0, 0.8, 0.56, 0.8, 0.64, 0.72, 1, 0.72),
    ];
    paths.forEach((p) => s.stroke(p, { w: 5 }));
    [[0.4, 0.16], [0.48, 0.24], [0.26, 0.32], [0.7, 0.6], [0.55, 0.8]].forEach(([x, y]) => s.blob(x,y,0.03,0.03,"#e8c870",{}));
  },
  popups: [
    { size: 0.28, at: [0.55, 0.4], draw: crt },
    { size: 0.25, at: [0.82, 0.14], draw: mainframe },
  ],
};

const compute: Room = {
  name: "无限算力",
  mood: "a sky of connected minds",
  left: (s) => {
    s.fill(P(0, 0, 1, 0, 1, 1, 0, 1), "#231a5c", { mask: true });
    for (let i = 0; i < 70; i++) s.star(s.r(), s.r() * 0.7, 0.006, { alpha: 0.8 });
    const nodes: Pt[] = Array.from({ length: 24 }, () => [s.r(), s.r() * 0.72] as Pt);
    nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => {
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.22) s.line(a[0], a[1], b[0], b[1], { w: 1, alpha: 0.35 });
    }));
    nodes.forEach(([x, y]) => s.blob(x,y,0.008,0.008,"rgba(180,250,255,.9)",{}));
    s.glow(0.78, 0.42, 0.18, "#ffb46b", 0.8);
  },
  right: (s) => {
    s.fill(P(0, 0, 1, 0, 1, 1, 0, 1), "#231a5c", { mask: true });
    for (let i = 0; i < 60; i++) s.star(s.r(), s.r() * 0.7, 0.006, { alpha: 0.8 });
    for (let i = 0; i < 9; i++) {
      const x = i * 0.12 - 0.02;
      const h = 0.1 + ((i * 0.07) % 0.18);
      s.box(x, 0.84 - h, 0.09, h, i % 2 ? "#2a3d8f" : "#12163a", {});
      windows(s, x, 0.84 - h, 0.09, h, ["#7ff", "#f6f"], 0.4);
    }
  },
  floor: (s) => {
    s.fill(P(0, 0, 1, 0, 1, 1, 0, 1), "#0b1240", { mask: true });
    for (let i = 0; i <= 12; i++) {
      s.line(i / 12, 0, i / 12, 1, { w: 1, alpha: 0.28 });
      s.line(0, i / 12, 1, i / 12, { w: 1, alpha: 0.28 });
    }
    for (let k = 1; k < 5; k++) s.circle(0.5, 0.5, k * 0.09, { w: 2, alpha: 0.5 });
  },
  popups: [
    { size: 0.16, at: [0.82, 0.2], draw: monolith },
    { size: 0.22, at: [0.46, 0.46], draw: orb, halo: 0.2 },
  ],
};

// Pop-up geometry mirrors the source scenes' `tr` arrays; the artwork itself
// is baked from the source canvases in lib/textures.ts.
const villageSpread: Room = { ...village, popups: [
  { size: 0.46, at: [0.84, 0.16], draw: tree },
  { size: 0.26, at: [0.42, 0.74], draw: windmill },
] };
const steamSpread: Room = { ...steam, popups: [
  { size: 0.5, at: [0.55, 0.04], draw: train, track: true },
  { size: 0.17, at: [0.82, 0.72], draw: gear },
  { size: 0.12, at: [0.7, 0.86], draw: gear },
] };
const dawnSpread: Room = { ...dawn, popups: [
  { size: 0.26, at: [0.55, 0.4], draw: crt },
  { size: 0.24, at: [0.82, 0.14], draw: mainframe },
] };
const boatSpread: Room = { ...compute, name: "纸舟远行", mood: "the paper boat sails away", popups: [
  { size: 0.4, at: [0.86, 0.1], draw: tree },
  { size: 0.2, at: [0.1, 0.1], draw: boat },
] };

export const ROOMS: Room[] = [villageSpread, steamSpread, dawnSpread, boatSpread];

export function drawFrontCover(s: Sketch) {
  s.rect(0.07, 0.07, 0.86, 0.86, { w: 3 });
  s.text("ACM RBU", 0.5, 0.42, 0.14, { align: "center" });
  const heart: Pt[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * Math.PI * 2;
    heart.push([0.5 + (Math.sin(t) ** 3) * 0.06, 0.56 - ((13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16) * 0.05]);
  }
  s.stroke(heart, { w: 2.4, closed: true });
}

export function drawBackCover(s: Sketch) {
  s.rect(0.07, 0.07, 0.86, 0.86, { w: 3 });
}


