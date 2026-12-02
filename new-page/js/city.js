/* The four spreads of the pop-up book: a city built out of paper.
   Drawings are made with the hand-drawn renderer in sketch.js — no image files.
   Conventions match the reference: walls have their corner at x=1 (left) or
   x=0 (right), floor corner at bottom-left, pop-ups stand on y=1. */

const SEA = "#dbe7f4";
const DEEP = "#c3d6ea";
const SKY = "#f3ece0";
const STONE = "#e5dfd3";
const BRICK = "#e8d6c9";
const GLASS = "#d9e6f0";
const LAMP = "#f6e7bc";
const LEAF = "#d8e6d2";

function waves(s, y0, y1, count = 9) {
  s.washAll(SEA, 0.55);
  for (let i = 0; i < count; i++) {
    const y = y0 + ((y1 - y0) * i) / count;
    const pts = [];
    for (let k = 0; k <= 24; k++) {
      const x = 0.02 + (k / 24) * 0.96;
      pts.push([x, y + Math.sin(k * 0.7 + i * 1.3) * 0.008]);
    }
    s.stroke(pts, { w: 1.5, alpha: 0.4 + (i % 3) * 0.12, rough: 0.8 });
  }
}

function gull(s, x, y, w = 0.035) {
  s.stroke([[x - w, y - w * 0.3], [x, y], [x + w, y - w * 0.35]], { w: 1.8, rough: 0.7 });
}

function building(s, x, y, w, h, color) {
  s.box(x, y - h, w, h, color, { w: 2, mask: true });
  const cols = Math.max(2, Math.round(w / 0.045));
  const rows = Math.max(2, Math.round(h / 0.055));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (s.r() > 0.35) continue;
      s.box(x + 0.009 + (c * (w - 0.018)) / cols, y - h + 0.012 + (r * (h - 0.02)) / rows, (w - 0.018) / cols * 0.5, (h - 0.02) / rows * 0.42, LAMP, { w: 0.7, alpha: 0.8 });
    }
  }
}

function crane(s, x, y, h) {
  s.line(x, y, x, y - h, { w: 2.2, mask: true });
  s.line(x - 0.08, y - h, x + 0.24, y - h, { w: 2.2, mask: true });
  s.line(x + 0.2, y - h, x + 0.2, y - h * 0.45, { w: 1.2, alpha: 0.8, mask: true });
  s.line(x - 0.05, y - h * 0.45, x, y - h * 0.45, { w: 4, alpha: 0.7 });
  s.stroke([[x, y], [x - 0.07, y - h * 0.55], [x + 0.02, y - h]], { w: 1, alpha: 0.5 });
}

function bridge(s, y, span = 0.9) {
  const x0 = (1 - span) / 2;
  const x1 = x0 + span;
  s.stroke([[x0, y + 0.06], [x1, y + 0.06]], { w: 3, mask: true });
  s.stroke([[x0, y], [x1, y]], { w: 3, mask: true });
  for (let x = x0; x <= x1 + 1e-6; x += span / 14) s.line(x, y, x, y + 0.06, { w: 1.1, alpha: 0.7 });
  const top = y - 0.2;
  s.stroke([[x0, top], [x1, top]], { w: 2.2 });
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const x = x0 + t * span;
    const sag = Math.sin(t * Math.PI) * 0.16;
    s.line(x, top - 0.02, x, y - sag, { w: 0.9, alpha: 0.65 });
  }
  s.stroke(Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return [x0 + t * span, top - 0.02 - Math.sin(t * Math.PI) * 0.05];
  }), { w: 1.8 });
  s.box(x0 - 0.018, top - 0.06, 0.036, y - top + 0.1, STONE, { w: 2, mask: true });
  s.box(x1 - 0.018, top - 0.06, 0.036, y - top + 0.1, STONE, { w: 2, mask: true });
}

export function littleBoat(s, cx, cy, k = 1) {
  const L = 0.09 * k;
  const Hh = 0.07 * k;
  const hull = [[cx - L, cy], [cx - L * 0.45, cy - Hh], [cx, cy], [cx + L * 0.45, cy - Hh], [cx + L, cy], [cx + L * 0.7, cy + Hh * 0.45], [cx - L * 0.7, cy + Hh * 0.45]];
  s.sticker(hull, 4, 0.2);
  s.stroke(hull, { closed: true, w: 2.1, mask: true });
  s.line(cx, cy, cx, cy + Hh * 0.45, { w: 1.2, alpha: 0.6 });
}

function quay(s, x, y, w) {
  s.box(x, y - 0.1, w, 0.1, STONE, { w: 2 });
  for (let i = 0; i < 5; i++) s.line(x + (i * w) / 5, y - 0.1, x + (i * w) / 5, y, { w: 1, alpha: 0.5 });
  for (let i = 0; i < 3; i++) {
    const bx = x + 0.05 + i * (w / 3);
    s.box(bx, y - 0.16, 0.012, 0.06, BRICK, { w: 1.5 });
    s.box(bx - 0.008, y - 0.17, 0.028, 0.012, STONE, { w: 1.2 });
  }
}

function tree(s, x, y, h) {
  s.line(x, y, x, y - h * 0.45, { w: 2 });
  s.blob(x, y - h * 0.68, h * 0.16, h * 0.3, LEAF, { w: 1.8 });
}

function sky(s, color = SKY) {
  s.washAll(color, 0.45);
}

function cityStrip(s, y, colors) {
  for (let i = 0; i < 9; i++) {
    const w = 0.07 + s.r() * 0.05;
    building(s, 0.02 + i * 0.107, y, w, 0.14 + s.r() * 0.3, colors[i % colors.length]);
  }
}

/* The exact paper boat from svg art, redrawn on the hand-drawn renderer so the
   cover and the sailing boat are the same object the reader saw as an SVG. */
const BOAT = {
  L: [42 / 900, 129 / 480],
  VL: [350 / 900, 371 / 480],
  C: [434 / 900, 106 / 480],
  VR: [525 / 900, 371 / 480],
  R: [854 / 900, 116 / 480],
  BR: [693 / 900, 445 / 480],
  BL: [179 / 900, 441 / 480],
  B: [440 / 900, 447 / 480],
};

export function paperBoat(s, cx = 0.5, cy = 0.52, k = 0.62) {
  const p = ([x, y]) => [cx + (x - 0.5) * k, cy + (y - 0.5) * k];
  const L = p(BOAT.L), VL = p(BOAT.VL), C = p(BOAT.C), VR = p(BOAT.VR);
  const R = p(BOAT.R), BR = p(BOAT.BR), BL = p(BOAT.BL), B = p(BOAT.B);
  const CV = [C[0], VL[1]];
  s.shape([L, VL, C, VR, R, BR, B, BL], "#f8f1e4", { w: 1.6, closed: true, mask: true });
  s.shape([VL, VR, B], "#e8dfce", { w: 1, closed: true });
  s.shape([L, VL, B, BL], "#fbf6ec", { w: 1.2, closed: true });
  s.shape([VR, R, BR, B], "#f2e8d7", { w: 1.2, closed: true });
  s.shape([C, VL, CV], "#fffdf7", { w: 1.2, closed: true });
  s.shape([C, VR, CV], "#eee5d5", { w: 1.2, closed: true });
  s.line(C[0], C[1], CV[0], CV[1], { w: 1.1, alpha: 0.7 });
  s.line(VL[0], VL[1], B[0], B[1], { w: 1.1, alpha: 0.5 });
  s.line(VR[0], VR[1], B[0], B[1], { w: 1.1, alpha: 0.5 });
  s.line(C[0], C[1], VL[0], VL[1], { w: 1.5, alpha: 0.9 });
  s.line(L[0], L[1], VL[0], VL[1], { w: 1.5, alpha: 0.9 });
  s.line(VR[0], VR[1], R[0], R[1], { w: 1.5, alpha: 0.9 });
}

/* ------------------------------------------------------------------ rooms -- */

const harbour = {
  name: "The harbour",
  mood: "where the river meets the sea",
  left(s) {
    sky(s);
    bridge(s, 0.86, 0.94);
    gull(s, 0.24, 0.2); gull(s, 0.42, 0.13, 0.026); gull(s, 0.68, 0.22);
  },
  right(s) {
    sky(s);
    cityStrip(s, 0.82, [STONE, BRICK, GLASS, STONE]);
    crane(s, 0.72, 0.82, 0.42);
    gull(s, 0.3, 0.16); gull(s, 0.5, 0.1);
  },
  floor(s) {
    waves(s, 0.2, 1, 11);
    littleBoat(s, 0.32, 0.42, 0.8);
    littleBoat(s, 0.7, 0.66, 0.6);
  },
  popups: [
    { size: 0.42, at: [0.24, 0.2], draw(s) { littleBoat(s, 0.5, 0.62, 3.4); } },
    { size: 0.34, at: [0.62, 0.14], draw(s) { crane(s, 0.5, 0.9, 0.62); } },
  ],
};

const river = {
  name: "The river",
  mood: "the boat's own channel",
  left(s) {
    sky(s);
    quay(s, 0.08, 0.86, 0.62);
    cityStrip(s, 0.76, [BRICK, STONE, GLASS, BRICK]);
    tree(s, 0.8, 0.78, 0.24);
  },
  right(s) {
    sky(s);
    quay(s, 0.12, 0.88, 0.7);
    for (let i = 0; i < 4; i++) s.blob(0.2 + i * 0.19, 0.3 + (i % 2) * 0.08, 0.07, 0.1, LEAF, { w: 1.6 });
    littleBoat(s, 0.56, 0.62, 0.8);
  },
  floor(s) {
    waves(s, 0.12, 1, 13);
    littleBoat(s, 0.5, 0.38, 0.9);
    littleBoat(s, 0.22, 0.72, 0.6);
    littleBoat(s, 0.78, 0.6, 0.5);
  },
  popups: [
    { size: 0.4, at: [0.28, 0.16], draw(s) { littleBoat(s, 0.5, 0.6, 3.2); } },
    { size: 0.38, at: [0.58, 0.2], draw(s) { bridge(s, 0.78, 0.86); } },
  ],
};

const skyline = {
  name: "The skyline",
  mood: "towers on the far bank",
  left(s) {
    sky(s, "#eee9f2");
    for (let i = 0; i < 7; i++) building(s, 0.02 + i * 0.14, 0.92, 0.1 + s.r() * 0.04, 0.3 + s.r() * 0.48, [GLASS, STONE, BRICK][i % 3]);
    crane(s, 0.2, 0.92, 0.5);
    crane(s, 0.74, 0.92, 0.36);
  },
  right(s) {
    sky(s, "#eee9f2");
    s.stroke([[0.02, 0.68], [0.98, 0.58]], { w: 3 });
    s.stroke([[0.02, 0.74], [0.98, 0.64]], { w: 3 });
    for (let i = 0; i < 12; i++) s.line(0.04 + i * 0.08, 0.66 - i * 0.008, 0.04 + i * 0.08, 0.74 - i * 0.008, { w: 1, alpha: 0.6 });
    cityStrip(s, 0.94, [STONE, GLASS, BRICK, STONE]);
  },
  floor(s) {
    s.washAll(STONE, 0.5);
    for (let i = 0; i < 7; i++) s.line(0, 0.1 + i * 0.14, 1, 0.1 + i * 0.14, { w: 1.2, alpha: 0.5 });
    for (let i = 0; i < 7; i++) s.line(0.08 + i * 0.14, 0, 0.08 + i * 0.14, 1, { w: 1.2, alpha: 0.5 });
    littleBoat(s, 0.6, 0.5, 0.5);
  },
  popups: [
    { size: 0.44, at: [0.2, 0.18], draw(s) { building(s, 0.32, 0.9, 0.36, 0.72, GLASS); } },
    { size: 0.36, at: [0.6, 0.12], draw(s) { crane(s, 0.5, 0.9, 0.66); } },
  ],
};

const estuary = {
  name: "The estuary",
  mood: "where the boat leaves the book",
  left(s) {
    sky(s);
    bridge(s, 0.88, 0.98);
    gull(s, 0.2, 0.18); gull(s, 0.44, 0.12); gull(s, 0.7, 0.2);
  },
  right(s) {
    sky(s);
    s.blob(0.78, 0.24, 0.1, 0.1, LAMP, { w: 1.8 });
    s.line(0.78, 0.34, 0.78, 0.74, { w: 2 });
    s.box(0.74, 0.74, 0.08, 0.1, STONE, { w: 1.8 });
    gull(s, 0.35, 0.3); gull(s, 0.55, 0.2);
  },
  floor(s) {
    waves(s, 0.05, 1, 14);
    littleBoat(s, 0.5, 0.32, 1.1);
    littleBoat(s, 0.18, 0.7, 0.5);
    littleBoat(s, 0.84, 0.6, 0.45);
  },
  popups: [
    { size: 0.46, at: [0.3, 0.2], draw(s) { littleBoat(s, 0.5, 0.6, 3.6); } },
  ],
};

/* Logical order of the spreads the reader pages through. */
export const ROOMS = [harbour, river, skyline, estuary];

export const COVER = {
  draw(s) {
    sky(s);
    s.washAll("#f5efe3", 0.6);
    paperBoat(s, 0.5, 0.52, 0.62);
    s.text("ACM RBU", 0.5, 0.2, 0.05, { weight: 800 });
    s.line(0.22, 0.24, 0.78, 0.24, { w: 1.4, alpha: 0.5 });
    s.text("a city folded on the river", 0.5, 0.86, 0.028, { weight: 500 });
  },
};

export const BACK = {
  draw(s) {
    s.washAll("#f1eadc", 0.7);
    s.stroke(s.rectPts(0.08, 0.1, 0.84, 0.8), { w: 2, closed: true });
    s.text("Ramdeobaba University", 0.5, 0.34, 0.04, { weight: 700 });
    s.text("Nagpur · est. 2018", 0.5, 0.46, 0.026, { weight: 500 });
  },
};
