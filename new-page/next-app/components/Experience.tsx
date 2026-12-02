"use client";

/**
 * Paper storybook engine.
 *
 * Replaces the previous Three.js fold with the self-contained CSS-3D +
 * Canvas2D pop-up book from `Paper_Wilderness_Storybook.html`, ported
 * verbatim-ish but SCOPED to `.paper-storybook` so it can't clobber the
 * scrollable ACM chapters. The file's own 4 scenes are used as-is.
 *
 * Controls from the source are kept: click cover to open, prev/next arrows,
 * ArrowLeft/ArrowRight, Space/Enter, horizontal swipe, reduced-motion.
 * IN ADDITION, window scroll also drives `pos` (target 0..3), and a paper
 * boat rides the page with scroll.
 *
 * NOTE: this port has NOT been visually verified (no image/screenshot input
 * in this environment). Build + DOM checks only.
 */

import { useEffect, useRef } from "react";
import { HandUnderline } from "./Hand";
import "./paper-storybook.css";

export default function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T | null;

    /* ---------------- helpers (verbatim from source) ---------------- */
    const cv = (w: number, h: number) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      return c;
    };
    const rng = (a: number) => () => {
      a |= 0;
      a = (a + 1831565813) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | a)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const PW = 520,
      PH = 416,
      FS = 512;
    const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const lg = (c: CanvasRenderingContext2D, y0: number, y1: number, st: string[]) => {
      const g = c.createLinearGradient(0, y0, 0, y1);
      st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s));
      return g;
    };

    function streaks(c: CanvasRenderingContext2D, seed: number, n: number) {
      const r = rng(seed);
      c.save();
      c.strokeStyle = "rgba(255,255,255,.5)";
      c.lineCap = "round";
      for (let i = 0; i < n; i++) {
        const x = r() * PW * 2,
          y = 10 + r() * PH * 0.3,
          l = 30 + r() * 80;
        c.lineWidth = 1 + r() * 1.6;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + l, y - l * 0.1);
        c.stroke();
      }
      c.restore();
    }
    function grain(c: CanvasRenderingContext2D, w: number, h: number, seed: number, n: number) {
      const r = rng(seed);
      for (let i = 0; i < n; i++) {
        c.fillStyle = r() < 0.5 ? "rgba(255,255,255,.08)" : "rgba(70,40,30,.07)";
        c.fillRect(r() * w, r() * h, 2 + r() * 3, 1 + r() * 2);
      }
    }
    function ridge(c: CanvasRenderingContext2D, y: number, amp: number, col: string, seed: number, fr: number) {
      const r = rng(seed),
        a = r() * 9,
        b = r() * 9,
        d = r() * 9;
      c.beginPath();
      c.moveTo(0, PH);
      for (let x = 0; x <= PW * 2; x += 4) {
        const t = x / fr;
        c.lineTo(x, y - amp * (0.5 + 0.3 * Math.sin(t + a) + 0.2 * Math.sin(2.3 * t + b) + 0.12 * Math.sin(5.1 * t + d)));
      }
      c.lineTo(PW * 2, PH);
      c.fillStyle = col;
      c.fill();
    }
    function firs(c: CanvasRenderingContext2D, seed: number, x0: number, x1: number, y: number, h0: number, h1: number, col: string, n: number) {
      const r = rng(seed);
      c.fillStyle = col;
      for (let i = 0; i < n; i++) {
        const x = x0 + r() * (x1 - x0),
          h = h0 + r() * (h1 - h0);
        for (let k = 0; k < 3; k++) {
          const ay = y - h + k * h * 0.26,
            hw = h * 0.11 * (1 + k * 0.55);
          c.beginPath();
          c.moveTo(x, ay);
          c.lineTo(x - hw, ay + h * 0.42);
          c.lineTo(x + hw, ay + h * 0.42);
          c.fill();
        }
      }
    }
    function mist(c: CanvasRenderingContext2D, y: number, h: number, a: number, w = PW * 2) {
      const g = c.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, "rgba(255,245,235,0)");
      g.addColorStop(0.5, `rgba(255,245,235,${a})`);
      g.addColorStop(1, "rgba(255,245,235,0)");
      c.fillStyle = g;
      c.fillRect(0, y, w, h);
    }
    function sun(c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, glow: string) {
      const g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 3.2);
      g.addColorStop(0, glow);
      g.addColorStop(1, "rgba(255,230,180,0)");
      c.fillStyle = g;
      c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
      c.fillStyle = col;
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
    function ink(c: CanvasRenderingContext2D, w: number, h: number, seed: number) {
      const r = rng(seed);
      c.strokeStyle = "#4a3b3b";
      c.lineCap = "round";
      for (let p = 0; p < 2; p++) {
        c.lineWidth = p ? 1.2 : 3;
        c.beginPath();
        const j = () => (r() - 0.5) * (p ? 3 : 2.4);
        c.moveTo(j() + 1, j() + 1);
        for (const [x, y] of [[w, 0], [w, h], [0, h], [0, 0]] as [number, number][]) {
          c.lineTo(x + j(), y + j());
        }
        c.stroke();
      }
      c.lineWidth = 2.6;
      c.beginPath();
      const pts = [[1, 1], [w - 1, 1], [w - 1, h - 1], [1, h - 1], [1, 1]];
      pts.forEach((qq, i) => {
        if (!i) return c.moveTo(qq[0], qq[1]);
        const a = pts[i - 1];
        for (let k = 1; k <= 8; k++) {
          const t = k / 8;
          c.lineTo(a[0] + (qq[0] - a[0]) * t + (r() - 0.5) * 2.2, a[1] + (qq[1] - a[1]) * t + (r() - 0.5) * 2.2);
        }
      });
      c.stroke();
    }
    function spark(seed: number, col: string, n: number, x0 = 0, y0 = 0, w = FS, h = FS) {
      const c = cv(FS, FS),
        g = c.getContext("2d")!,
        r = rng(seed);
      g.fillStyle = col;
      for (let i = 0; i < n; i++) {
        g.beginPath();
        g.ellipse(x0 + r() * w, y0 + r() * h, 2 + r() * 6, 0.9 + r() * 1.2, 0, 0, 7);
        g.fill();
      }
      c.className = "sp" + (seed % 2 ? " b" : "");
      c.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
      return c;
    }
    const FP = ["#1f3d2c", "#2f5a38", "#4a7a45", "#86a458"];
    function tree(seed: number, w: number, h: number, pal: string[]) {
      const c = cv(w, h),
        x = c.getContext("2d")!,
        r = rng(seed),
        cx = w >> 1,
        T = 9,
        base = h - 13;
      x.fillStyle = "#4a3126";
      x.fillRect(cx - 4, h - 16, 8, 16);
      x.fillStyle = "#6d4b33";
      x.fillRect(cx, h - 15, 4, 15);
      x.fillStyle = "#2e1f19";
      x.fillRect(cx - 4, h - 16, 1, 16);
      for (let t = 0; t < T; t++) {
        const ty = 3 + (t * (base - 3)) / (T + 0.6),
          th = ((base - 3) / T) * 1.9,
          mw = 4 + (t * (w / 2 - 6)) / (T - 1);
        for (let i = -Math.round(mw); i <= Math.round(mw); i++) {
          const a = Math.abs(i) / mw,
            y0 = Math.round(ty + Math.pow(a, 1.05) * th * 0.55),
            yb = Math.min(base + 5, Math.round(ty + th + a * 5 + 2 * Math.abs(Math.sin(i * 0.9 + t * 1.7)) + (r() - 0.5) * 2));
          if (a > 0.88 && r() < 0.35) continue;
          for (let y = y0; y <= yb; y++) {
            const u = (i / mw + 1) / 2,
              vv = (y - y0) / Math.max(1, yb - y0),
              l = (1 - u) * 0.5 + (1 - vv) * 0.35 + (r() - 0.5) * 0.35 - (y > yb - 2 ? 0.35 : 0);
            x.fillStyle = pal[l > 0.62 ? 3 : l > 0.4 ? 2 : l > 0.2 ? 1 : 0];
            x.fillRect(cx + i, y, 1, 1);
          }
        }
      }
      const d = x.getImageData(0, 0, w, h),
        a = d.data,
        o = new Uint8ClampedArray(a);
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const k = (j * w + i) * 4 + 3;
          if (a[k]) continue;
          if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([p, qq]) => {
            const ii = i + p,
              jj = j + qq;
            return ii >= 0 && jj >= 0 && ii < w && jj < h && a[(jj * w + ii) * 4 + 3] > 0;
          })) {
            o[k - 3] = 22;
            o[k - 2] = 38;
            o[k - 1] = 25;
            o[k] = 255;
          }
        }
      d.data.set(o);
      x.putImageData(d, 0, 0);
      return c;
    }
    // a small paper boat that sails on the waterfall pond inside the book
    function boatCard(): DeerCanvas {
      const c = cv(64, 44) as DeerCanvas,
        x = c.getContext("2d")!;
      c.draw = (t) => {
        const bob = Math.sin(t * 2.1) * 1.6,
          drift = Math.sin(t * 0.7) * 3;
        x.clearRect(0, 0, 64, 44);
        x.save();
        x.translate(drift, bob);
        x.fillStyle = "#fdfaf3";
        x.beginPath();
        x.moveTo(6, 27);
        x.lineTo(58, 27);
        x.lineTo(47, 38);
        x.lineTo(17, 38);
        x.closePath();
        x.fill();
        x.fillStyle = "#e9dfcd";
        x.beginPath();
        x.moveTo(32, 8);
        x.lineTo(17, 27);
        x.lineTo(32, 27);
        x.closePath();
        x.fill();
        x.fillStyle = "#f6f0e3";
        x.beginPath();
        x.moveTo(32, 8);
        x.lineTo(47, 27);
        x.lineTo(32, 27);
        x.closePath();
        x.fill();
        x.strokeStyle = "rgba(47,109,246,.55)";
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(6, 27);
        x.lineTo(58, 27);
        x.moveTo(32, 8);
        x.lineTo(32, 38);
        x.stroke();
        x.restore();
        return { pos: 0, dir: 1 };
      };
      return c;
    }

    // source deer(): a tiny animated pixel deer that walks in on the scene
    type DeerCanvas = HTMLCanvasElement & { draw?: (t: number) => { pos: number; dir: number } };
    function deer(): DeerCanvas {
      const c = cv(40, 30) as DeerCanvas,
        x = c.getContext("2d")!;
      c.draw = (t) => {
        const T = t % 20,
          sm = (a: number) => a * a * (3 - 2 * a),
          sg = (p: number, q: number) => cl((T - p) / (q - p));
        let g = 0,
          pos = 0,
          dir = 1,
          walk = 0;
        if (T < 3) g = 1;
        else if (T < 4) g = 1 - sm(sg(3, 4));
        else if (T < 8.5) {
          walk = T >= 5 ? 1 : 0;
          pos = sm(sg(5, 8.5));
        } else if (T < 9.5) {
          pos = 1;
          g = sm(sg(8.5, 9.5));
        } else if (T < 13) {
          pos = 1;
          g = 1;
        } else if (T < 14) {
          pos = 1;
          g = 1 - sm(sg(13, 14));
        } else if (T < 15) pos = 1;
        else if (T < 18.5) {
          walk = 1;
          pos = 1 - sm(sg(15, 18.5));
        } else if (T >= 19.5) g = sm(sg(19.5, 20));
        if (T >= 14.5 && T < 19.5) dir = -1;
        if (T < 3) pos = 0;
        if (T >= 8.5 && T < 15) pos = 1;
        x.clearRect(0, 0, 40, 30);
        const f = (col: string, a: number, b: number, w: number, h: number) => {
          x.fillStyle = col;
          x.fillRect(a, b, w, h);
        };
        const ph = t * 9,
          s1 = walk ? Math.round(Math.sin(ph) * 2) : 0,
          s2 = -s1;
        f("#7a4e30", 9 + s2, 22, 2, 7);
        f("#7a4e30", 23 + s2, 22, 2, 7);
        f("#8a5a38", 13 + s1, 22, 2, 7);
        f("#8a5a38", 27 + s1, 22, 2, 7);
        f("#c0804e", 8, 12, 20, 10);
        f("#d49a64", 10, 12, 16, 3);
        f("#f1dcc0", 11, 19, 13, 3);
        f("#f1dcc0", 5, 12 + (Math.sin(t * 6) > 0.6 ? 1 : 0), 3, 3);
        const hx = Math.round(29 + 3 * g),
          hy = Math.round(8 + 13 * g) + (g > 0.9 ? Math.round(Math.sin(t * 10)) : 0);
        for (let i = 0; i <= 4; i++) {
          const q = i / 4;
          f("#c0804e", Math.round(24 + (hx - 26) * q), Math.round(10 + (hy - 9) * q), 5, 5);
        }
        f("#c0804e", hx - 3, hy - 2, 7, 5);
        f("#2b1d16", hx + 3, hy, 2, 2);
        f("#2b1d16", hx, hy - 1, 1, 1);
        const ea = T % 3.2 < 0.25 ? 1 : 0;
        f("#e8d9bd", hx - 4, hy - 4 + ea, 2, 3);
        f("#e8d9bd", hx - 1, hy - 5, 2, 4);
        x.fillStyle = "#f3e5c8";
        [[13, 14], [17, 15], [21, 14], [15, 17]].forEach(([a, b]) => x.fillRect(a, b, 1, 1));
        return { pos, dir };
      };
      return c;
    }

    function grass(g: CanvasRenderingContext2D, seed: number, x0: number, y0: number, w: number, h: number, cols: string[], n: number) {
      const r = rng(seed);
      for (let i = 0; i < n; i++) {
        g.strokeStyle = cols[(r() * cols.length) | 0];
        g.lineWidth = 1.2;
        const x = x0 + r() * w,
          y = y0 + r() * h;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (r() - 0.5) * 5, y - 4 - r() * 9);
        g.stroke();
      }
    }
    function split(P: HTMLCanvasElement) {
      return [0, 1].map((i) => {
        const c = cv(PW, PH);
        c.getContext("2d")!.drawImage(P, i * PW, 0, PW, PH, 0, 0, PW, PH);
        ink(c.getContext("2d")!, PW, PH, 7 + i);
        return c;
      });
    }

    /* ---------------- scenes (verbatim from source) ---------------- */
    type Scene = {
      t: string;
      e: string;
      l: HTMLCanvasElement;
      b: HTMLCanvasElement;
      f: HTMLCanvasElement;
      fx: () => (HTMLCanvasElement | HTMLElement)[];
      tr?: { c: DeerCanvas; u: number; v: number; w: number; flat?: boolean }[];
      bg: number;
      ink: string;
      paper: string;
      fish?: number;
      birds?: number;
      rings?: number;
      mx?: number;
    };

    const SC: (() => Scene)[] = [
      () => {
        const P = cv(PW * 2, PH),
          c = P.getContext("2d")!;
        c.fillStyle = lg(c, 0, PH * 0.75, ["#e48a6c", "#f0a67a", "#f7d09c"]);
        c.fillRect(0, 0, PW * 2, PH);
        streaks(c, 3, 16);
        sun(c, PW * 1.58, PH * 0.5, 26, "#f8df92", "rgba(255,214,150,.5)");
        ridge(c, PH * 0.6, 95, "#b96b80", 3, 95);
        ridge(c, PH * 0.72, 80, "#8c5a79", 4, 70);
        ridge(c, PH * 0.8, 70, "#5f4a6d", 5, 60);
        c.fillStyle = lg(c, PH * 0.8, PH, ["#2f8fa9", "#2a86a3"]);
        c.fillRect(0, PH * 0.8, PW * 2, PH * 0.2);
        c.fillStyle = "rgba(255,255,255,.35)";
        const r = rng(9);
        for (let i = 0; i < 90; i++) c.fillRect(r() * PW * 2, PH * 0.82 + r() * PH * 0.18, 4 + r() * 10, 1.4);
        grain(c, PW * 2, PH, 1, 1500);
        c.strokeStyle = "#3a2a3d";
        c.lineWidth = 2.2;
        c.lineCap = "round";
        ([[0.12, 0.3], [0.3, 0.2], [0.46, 0.36], [0.7, 0.28], [0.92, 0.34], [1.22, 0.24], [1.45, 0.4]] as [number, number][]).forEach(([x, y], i) => {
          const X = x * PW,
            Y = y * PH,
            s = 5 + (i % 3) * 2;
          c.beginPath();
          c.moveTo(X - s, Y - s * 0.4);
          c.quadraticCurveTo(X - s * 0.4, Y - s * 0.6, X, Y);
          c.quadraticCurveTo(X + s * 0.4, Y - s * 0.6, X + s, Y - s * 0.4);
          c.stroke();
        });
        const [l, b] = split(P),
          f = cv(FS, FS),
          g = f.getContext("2d")!;
        g.fillStyle = lg(g, 0, FS, ["#2f8fa9", "#2386a2", "#1b6d8a"]);
        g.fillRect(0, 0, FS, FS);
        g.strokeStyle = "rgba(190,235,240,.18)";
        g.lineWidth = 1.4;
        for (let i = 0; i < 70; i++) {
          const qq = rng(i + 4);
          g.beginPath();
          const x = qq() * FS,
            y = qq() * FS;
          g.moveTo(x, y);
          g.lineTo(x + 10 + qq() * 28, y);
          g.stroke();
        }
        const sy = (x: number) => FS * (0.92 - 0.36 * Math.pow(1 - x / FS, 1.4)) + Math.sin(x / 17) * 7 + Math.sin(x / 5) * 1.5;
        g.beginPath();
        g.moveTo(0, FS + 9);
        for (let x = 0; x <= FS; x += 5) g.lineTo(x, sy(x));
        g.lineTo(FS, FS + 9);
        g.closePath();
        g.lineWidth = 9;
        g.strokeStyle = "rgba(200,240,240,.55)";
        g.stroke();
        g.fillStyle = lg(g, FS * 0.55, FS, ["#58783a", "#3f5a2f", "#33482a"]);
        g.fill();
        g.fillStyle = "rgba(120,160,70,.55)";
        const q = rng(5);
        for (let i = 0; i < 40; i++) g.fillRect(q() * FS * 0.7, FS * 0.7 + q() * FS * 0.3, 6 + q() * 14, 2);
        grass(g, 6, 0, FS * 0.62, FS * 0.8, FS * 0.38, ["#a5c260", "#7ea24c", "#2f4a26"], 260);
        g.fillStyle = "#e8e3d0";
        ([[0.07, 0.9], [0.2, 0.82], [0.36, 0.93]] as [number, number][]).forEach(([x, y]) => {
          g.beginPath();
          g.arc(x * FS, y * FS, 2.2, 0, 7);
          g.fill();
        });
        g.strokeStyle = "rgba(230,250,250,.85)";
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(FS * 0.58, FS * 0.68, 15, 5, 0, 0, 7);
        g.stroke();
        g.globalAlpha = 0.4;
        g.beginPath();
        g.ellipse(FS * 0.58, FS * 0.68, 28, 10, 0, 0, 7);
        g.stroke();
        g.globalAlpha = 1;
        g.fillStyle = "#262533";
        ([[0.55, 0.28], [0.66, 0.3], [0.4, 0.16]] as [number, number][]).forEach(([x, y]) => {
          g.beginPath();
          g.ellipse(x * FS, y * FS, 10, 3.4, 0, 0, 7);
          g.fill();
        });
        return { t: "落日湖湾", e: "Sunset Bay", l, b, f, fx: () => [spark(2, "rgba(255,255,255,.85)", 70, 0, 0, FS, FS * 0.7), spark(3, "rgba(255,240,200,.8)", 50, 0, 0, FS, FS * 0.7)], fish: 1, birds: 1, tr: [{ c: tree(11, 88, 136, FP), u: 0.82, v: 0.14, w: 0.55 }], bg: 0, ink: "#4a3b3b", paper: "#cdbfb5" };
      },
      () => {
        const P = cv(PW * 2, PH),
          c = P.getContext("2d")!;
        c.fillStyle = lg(c, 0, PH * 0.75, ["#e6a58f", "#efbfa2", "#f4d8bd"]);
        c.fillRect(0, 0, PW * 2, PH);
        streaks(c, 5, 10);
        sun(c, PW * 0.85, PH * 0.3, 17, "#f8e6cb", "rgba(255,230,200,.5)");
        ridge(c, PH * 0.52, 90, "#bd93a7", 6, 110);
        firs(c, 1, 0, PW * 2, PH * 0.52, 16, 26, "#a98399", 26);
        mist(c, PH * 0.4, PH * 0.2, 0.35);
        ridge(c, PH * 0.66, 100, "#8f7c9b", 7, 80);
        firs(c, 2, 0, PW * 2, PH * 0.64, 22, 36, "#7d6e8d", 60);
        mist(c, PH * 0.55, PH * 0.2, 0.4);
        ridge(c, PH * 0.84, 90, "#6d7b7e", 8, 65);
        firs(c, 3, 0, PW * 2, PH * 0.8, 30, 52, "#566e69", 90);
        const g = c.createLinearGradient(0, PH * 0.7, 0, PH);
        g.addColorStop(0, "rgba(220,215,190,0)");
        g.addColorStop(1, "rgba(196,196,160,.95)");
        c.fillStyle = g;
        c.fillRect(0, PH * 0.7, PW * 2, PH * 0.3);
        grain(c, PW * 2, PH, 2, 1500);
        const [l, b] = split(P),
          f = cv(FS, FS),
          h = f.getContext("2d")!;
        h.fillStyle = lg(h, 0, FS, ["#bcc09c", "#9aa97f", "#7d9170"]);
        h.fillRect(0, 0, FS, FS);
        const q = rng(3);
        for (let i = 0; i < 30; i++) {
          h.fillStyle = `rgba(${q() < 0.5 ? "210,220,170" : "80,110,70"},.22)`;
          h.beginPath();
          h.ellipse(q() * FS, q() * FS, 20 + q() * 50, 8 + q() * 20, 0, 0, 7);
          h.fill();
        }
        grass(h, 4, 0, 0, FS, FS, ["#a9bf7a", "#6d8a58", "#587547"], 520);
        h.strokeStyle = "#b58a5e";
        h.lineWidth = 34;
        h.lineCap = "round";
        h.beginPath();
        h.moveTo(FS * 0.15, FS * 0.95);
        h.bezierCurveTo(FS * 0.3, FS * 0.7, FS * 0.6, FS * 0.9, FS * 0.95, FS * 0.6);
        h.stroke();
        h.strokeStyle = "#d0a878";
        h.lineWidth = 20;
        h.stroke();
        h.fillStyle = "#f3cfd0";
        for (let i = 0; i < 14; i++) {
          h.beginPath();
          h.arc(q() * FS, q() * FS, 2, 0, 7);
          h.fill();
        }
        return { t: "晨雾杉林", e: "Misty Fir Forest", l, b, f, fx: () => [], mx: 1, tr: [{ c: tree(21, 88, 136, FP), u: 0.8, v: 0.16, w: 0.52 }, { c: deer(), u: 0.4, v: 0.3, w: 0.26 }], bg: 1, ink: "#4b4a3c", paper: "#c8c9b8" };
      },
      () => {
        const P = cv(PW * 2, PH),
          c = P.getContext("2d")!;
        c.fillStyle = lg(c, 0, PH * 0.7, ["#5b9fa2", "#86bbb3", "#b4d3c4"]);
        c.fillRect(0, 0, PW * 2, PH);
        streaks(c, 8, 18);
        ridge(c, PH * 0.5, 110, "#76979f", 11, 120);
        mist(c, PH * 0.38, PH * 0.18, 0.3);
        ridge(c, PH * 0.62, 80, "#5a8472", 12, 75);
        firs(c, 4, 0, PW * 2, PH * 0.6, 12, 20, "#46705e", 70);
        ridge(c, PH * 0.78, 60, "#456f58", 13, 60);
        firs(c, 5, 0, PW * 0.9, PH * 0.76, 26, 44, "#35604c", 28);
        c.fillStyle = "#6a9060";
        c.fillRect(0, PH * 0.92, PW * 2, PH);
        const X = PW * 1.6,
          cx = PW * 1.74;
        c.beginPath();
        c.moveTo(X, PH);
        c.lineTo(X, PH * 0.48);
        c.bezierCurveTo(X + 8, PH * 0.3, X + 30, PH * 0.26, X + 60, PH * 0.24);
        c.lineTo(PW * 2, PH * 0.2);
        c.lineTo(PW * 2, PH);
        c.fillStyle = lg(c, PH * 0.2, PH, ["#456a46", "#35573b", "#2d4a35"]);
        c.fill();
        const r = rng(14);
        for (let i = 0; i < 260; i++) {
          c.strokeStyle = r() < 0.5 ? "rgba(20,45,30,.45)" : "rgba(130,175,100,.35)";
          c.lineWidth = 1.3;
          const x = X + r() * (PW * 2 - X),
            y = PH * 0.28 + r() * PH * 0.7;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + (r() - 0.5) * 3, y + 10 + r() * 26);
          c.stroke();
        }
        for (let i = 0; i < 40; i++) {
          c.fillStyle = r() < 0.5 ? "#5f9a55" : "#7db05f";
          c.beginPath();
          c.arc(X + 30 + r() * (PW * 2 - X - 30), PH * 0.22 + r() * 14, 5 + r() * 9, 0, 7);
          c.fill();
        }
        const wg = c.createLinearGradient(0, PH * 0.26, 0, PH);
        wg.addColorStop(0, "rgba(240,252,250,.9)");
        wg.addColorStop(1, "rgba(200,238,240,.95)");
        c.fillStyle = wg;
        c.fillRect(cx, PH * 0.26, PW * 0.055, PH * 0.74);
        mist(c, PH * 0.8, PH * 0.22, 0.7, PW * 2);
        grain(c, PW * 2, PH, 4, 1500);
        const [l, b] = split(P),
          f = cv(FS, FS),
          g = f.getContext("2d")!;
        g.fillStyle = lg(g, 0, FS, ["#7a9a4c", "#6a8e48", "#5b8044"]);
        g.fillRect(0, 0, FS, FS);
        grass(g, 7, 0, 0, FS, FS, ["#a5c26a", "#5a8040", "#2f4f2b"], 700);
        g.beginPath();
        g.ellipse(FS * 0.8, FS * 0.3, FS * 0.38, FS * 0.44, 0, 0, 7);
        g.lineWidth = 12;
        g.strokeStyle = "#3a8f8a";
        g.stroke();
        g.fillStyle = lg(g, 0, FS * 0.7, ["#35b0b8", "#2c9fae"]);
        g.fill();
        g.lineWidth = 3;
        g.strokeStyle = "rgba(210,250,245,.6)";
        g.stroke();
        return { t: "青崖飞瀑", e: "Cliff & Waterfall", l, b, f, fx: () => [spark(2, "rgba(255,255,255,.9)", 80, FS * 0.4, 0, FS * 0.6, FS * 0.6), spark(3, "rgba(220,255,250,.8)", 60, FS * 0.4, 0, FS * 0.6, FS * 0.6)], rings: 1, tr: [{ c: tree(31, 88, 136, FP), u: 0.76, v: 0.14, w: 0.42 }, { c: boatCard(), u: 0.62, v: 0.7, w: 0.34, flat: true }], bg: 2, ink: "#3c4a46", paper: "#bccac0" };
      },
      () => {
        const P = cv(PW * 2, PH),
          c = P.getContext("2d")!;
        c.fillStyle = lg(c, 0, PH, ["#1b2744", "#2b3d63", "#4a5a80"]);
        c.fillRect(0, 0, PW * 2, PH);
        const r = rng(5);
        c.fillStyle = "rgba(255,255,255,.8)";
        for (let i = 0; i < 90; i++) c.fillRect(r() * PW * 2, r() * PH * 0.6, 1 + r() * 1.4, 1 + r() * 1.4);
        sun(c, PW * 1.55, PH * 0.28, 22, "#f4f1e2", "rgba(220,230,255,.45)");
        ridge(c, PH * 0.62, 80, "#53628a", 31, 110);
        ridge(c, PH * 0.74, 70, "#3a4a72", 32, 80);
        ridge(c, PH * 0.86, 50, "#27375a", 33, 60);
        mist(c, PH * 0.7, PH * 0.2, 0.22);
        grain(c, PW * 2, PH, 6, 1000);
        const [l, b] = split(P),
          f = cv(FS, FS),
          g = f.getContext("2d")!;
        g.fillStyle = lg(g, 0, FS, ["#1d3f4a", "#1a3b3f", "#153038"]);
        g.fillRect(0, 0, FS, FS);
        for (let i = 0; i < 46; i++) {
          g.fillStyle = `rgba(${(60 + r() * 40) | 0},${(130 + r() * 50) | 0},${(80 + r() * 30) | 0},.85)`;
          g.beginPath();
          g.ellipse(r() * FS, r() * FS, 12 + r() * 16, 6 + r() * 8, 0, 0, 7);
          g.fill();
        }
        const lo = (x: number, y: number) => {
          g.fillStyle = "rgba(255,240,140,.25)";
          g.beginPath();
          g.arc(x, y, 40, 0, 7);
          g.fill();
          g.fillStyle = "#f2e86a";
          for (let a = 0; a < 8; a++) {
            g.beginPath();
            g.ellipse(x + Math.cos(a * 0.785) * 9, y + Math.sin(a * 0.785) * 5, 7, 3.5, a * 0.785, 0, 7);
            g.fill();
          }
        };
        lo(FS * 0.5, FS * 0.55);
        lo(FS * 0.27, FS * 0.3);
        return { t: "月下荷塘", e: "Moonlit Lotus Pond", l, b, f, fx: () => [spark(2, "rgba(250,255,160,.95)", 26), spark(3, "rgba(200,230,255,.7)", 40)], tr: [], bg: 3, ink: "#e4ebf5", paper: "#7f8fa8" };
      },
    ];
    const ORD = [1, 2, 0, 3];

    /* ---------------- 3D math (verbatim) ---------------- */
    const dir = (a: number): [number, number, number] => {
      a *= Math.PI / 180;
      return [Math.cos(a), 0, -Math.sin(a)];
    };
    const sub = (p: number[], qq: number[]) => p.map((v, i) => v - qq[i]);
    const crs = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const mat = (e1: number[], e2: number[]) => {
      const n = crs(e1, e2);
      return `matrix3d(${e1[0]},${e1[1]},${e1[2]},0,${e2[0]},${e2[1]},${e2[2]},0,${n[0]},${n[1]},${n[2]},0,0,0,0,1)`;
    };
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const back = (t: number) => {
      const c = 1.7;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    };

    function fan(p: number) {
      const th: number[] = [],
        g: number[] = [],
        ph: number[] = [];
      for (let r = 0; r < 4; r++) th[r] = 14 + 76 * cl(1 - Math.abs(r - p));
      for (let r = 0; r < 3; r++) g[r] = 3 + 22 * cl(1 - Math.abs(p - (r + 0.5)) / 1.6);
      let s = 0;
      for (let r = 0; r < 4; r++) {
        ph[2 * r] = s;
        ph[2 * r + 1] = s + th[r];
        s = ph[2 * r + 1] + (g[r] || 0);
      }
      const b = (r: number) => (ph[2 * r] + ph[2 * r + 1]) / 2,
        i = Math.min(2, Math.floor(cl(p, 0, 3))),
        c = b(i) + (b(i + 1) - b(i)) * (cl(p, 0, 3) - i);
      return ph.map((v) => v - 90 - c);
    }

    /* ---------------- DOM scaffolding (scoped) ---------------- */
    const mkd = (cls: string, p: Element | null, t = "div") => {
      const d = document.createElement(t);
      d.className = cls;
      p?.append(d);
      return d;
    };

    const rm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    const cam = q(".ps-cam")!,
      book = q(".ps-book")!,
      sh = q(".ps-sh")!,
      ttl = q(".ps-ttl")!,
      pv = q(".ps-pv")! as HTMLButtonElement,
      nx = q(".ps-nx")! as HTMLButtonElement,
      cvEl = q(".ps-cv")!,
      stage = q(".ps-stage")!,
      boat = q(".ps-boat"),
      bgs = Array.from(root.querySelectorAll<HTMLElement>(".ps-bg"));

    let S0 = 300,
      H0 = 288;
    const size = () => {
      const rect = stage.getBoundingClientRect();
      const W = rect.width || window.innerWidth,
        H = rect.height || window.innerHeight;
      S0 = Math.min(W * 0.34, H * 0.4, 340);
      H0 = S0 * 0.96;
      root.style.setProperty("--S", S0 + "px");
      root.style.setProperty("--H", H0 + "px");
    };
    window.addEventListener("resize", size);
    size();

    const ORDS = ORD.map((i) => SC[i]());
    const pages: HTMLElement[] = [];
    const rooms: { s: Scene; t1: HTMLElement; t2: HTMLElement; cards: { c: DeerCanvas; u: number; v: number; w: number; flat?: boolean; wrap: HTMLElement; st: HTMLElement; sd: HTMLElement }[] }[] = [];

    function mkPage(s: Scene, right: boolean) {
      const pg = mkd("pg", book),
        fa = mkd("fa", pg),
        fb = mkd("fb", pg),
        sc = right ? fa : fb,
        pl = right ? fb : fa;
      pg.style.setProperty("--pc", "var(--paper)");
      pg.style.setProperty("--ink", "var(--ink-c)");
      sc.classList.add("scn");
      pl.classList.add("pp");
      if (!right) sc.style.filter = "brightness(.93)";
      sc.append(right ? s.b : s.l);
      return { pg, sc };
    }

    function floorNodes(s: Scene) {
      const c = cv(FS, FS);
      c.getContext("2d")!.drawImage(s.f, 0, 0);
      const n: (HTMLCanvasElement | HTMLElement)[] = [c, ...s.fx()];
      if (s.rings)
        for (let i = 0; i < 3; i++) {
          const d = mkd("rg", null, "i");
          d.style.cssText = `left:80%;top:20%;animation-delay:${-i * 1.13}s`;
          n.push(d);
        }
      if (s.fish)
        for (let i = 0; i < 4; i++) {
          const d = mkd("fs", null, "i");
          d.style.cssText = `left:${25 + i * 14}%;top:${40 + ((i * 12) % 36)}%;animation-delay:${-i * 1.7}s`;
          n.push(d);
        }
      if (s.mx) {
        const m = mkd("", null);
        m.style.cssText = "position:absolute;inset:0;background:radial-gradient(ellipse at 30% 40%,rgba(255,250,240,.3),transparent 60%);animation:ps-tw 6s ease-in-out infinite alternate";
        n.push(m);
      }
      return n;
    }

    ORDS.forEach((s) => {
      ink(s.f.getContext("2d")!, FS, FS, 11);
      const Lp = mkPage(s, false),
        Rp = mkPage(s, true),
        t1 = mkd("tri tl", book),
        t2 = mkd("tri tr", book);
      t1.append(...floorNodes(s));
      t2.append(...floorNodes(s));
      if (s.rings) {
        const w = mkd("wf", Rp.sc, "i");
        w.style.cssText = "left:74.2%;top:26%;width:5.2%;height:74%";
      }
      if (s.birds)
        for (let i = 0; i < 6; i++) {
          const d = mkd("bd", Rp.sc, "i");
          d.style.cssText = `top:${14 + ((i * 5.5) % 24)}%;animation-delay:${-i * 2.1}s;animation-duration:${11 + (i % 3) * 2}s;scale:${0.8 + (i % 3) * 0.25}`;
        }
      const cards = (s.tr || []).map((t) => {
        const wrap = mkd("cd", book),
          sd = mkd("sdw", wrap, "i"),
          st = mkd("st", wrap);
        sd.style.setProperty("--sw", `calc(var(--S)*${t.w * 0.7})`);
        t.c.style.width = `calc(var(--S)*${t.w})`;
        st.append(t.c);
        return { ...t, wrap, st, sd };
      });
      rooms.push({ s, t1, t2, cards });
      pages.push(Lp.pg, Rp.pg);
    });

    // source cover page inside the book (separate from the clickable .ps-cv)
    const coverPg = mkd("pg", book),
      cfa = mkd("fa", coverPg),
      cfb = mkd("fb pp", coverPg);
    cfb.setAttribute("aria-hidden", "true");
    coverPg.style.setProperty("--pc", "#e4dcc4");
    coverPg.style.setProperty("--ink", "#3c4a46");
    cfa.innerHTML = '<div class="cvc">ACM RBU<svg viewBox="0 0 7 9" shape-rendering="crispEdges"><path d="M3 0h1v1H3zM2 1h3v1H2zM1 2h5v1H1zM2 3h3v1H2zM1 4h5v1H1zM0 5h7v1H0zM3 6h1v3H3z"/></svg></div>';

    /* ---------------- state + frame loop ---------------- */
    let pos = 0,
      vel = 0,
      target = 0,
      openP = 0,
      opened = false,
      t0o = 0,
      last = 0,
      yawM = 0,
      pitM = 0,
      ty = 0,
      tp = 0,
      shown = -1,
      tmode = "";
    let journey = 0; // scroll 0..1, also drives paper boat
    let raf = 0;

    function frame(ms: number) {
      const dt = Math.min(0.05, (ms - last) / 1000 || 0.016);
      last = ms;
      if (opened && openP < 1) openP = Math.min(1, (ms - t0o) / (rm ? 1 : 2600));
      const e = openP,
        Ef = (a: number, b: number) => ease(cl((e - a) / (b - a)));
      if (rm) {
        pos = target;
        vel = 0;
      } else {
        const w = 8.5;
        vel += ((target - pos) * w * w - 2 * w * vel) * dt;
        pos += vel * dt;
        if (Math.abs(target - pos) < 1e-4 && Math.abs(vel) < 1e-3) {
          pos = target;
          vel = 0;
        }
      }
      yawM += (ty - yawM) * 0.06;
      pitM += (tp - pitM) * 0.06;
      const ph = fan(pos),
        tilt = 30 * Ef(0.12, 0.75) + pitM,
        rn = Math.round(pos),
        d = Math.abs(pos - rn),
        lift = rm ? 0 : 22 * Math.sin(Math.PI * cl(d * 2));
      cam.style.transform = `translate3d(0,${(rm ? 0 : Math.sin(ms / 1300) * 4) - lift}px,0) rotateX(${-tilt}deg) rotateY(${yawM * (e > 0.5 ? 1 : 0)}deg)`;
      book.style.transform = `translate3d(${(-S0 / 2) * (1 - Ef(0, 0.45))}px,${H0 / 2}px,${-S0 * 0.62 * Ef(0.1, 0.7)}px)`;
      const PHI: number[] = [];
      for (let k = 0; k < 8; k++) {
        const Ek = ease(cl((e - 0.1 - 0.012 * k) / 0.55)),
          f = ph[k] * Ek;
        PHI[k] = f;
        pages[k].style.transform = `translateZ(${-(k + 1) * 0.8 * (1 - Ek)}px) rotateY(${f}deg)`;
        pages[k].style.setProperty("--vl", (0.9 * cl(Math.abs((k >> 1) - pos) * 1.15)).toFixed(3));
      }
      // source: the in-book cover swings open and fades as e grows
      coverPg.style.transform = `translateZ(2px) rotateY(${-172 * ease(cl(e * 2.1))}deg)`;
      coverPg.style.opacity = String(1 - cl((e - 0.5) / 0.25));
      coverPg.style.display = e > 0.8 ? "none" : "";
      let kA = 0;
      const tt = ms / 1000;
      rooms.forEach((rm_, r) => {
        const fL = PHI[2 * r],
          fR = PHI[2 * r + 1],
          th = ((fR - fL) * Math.PI) / 180,
          u = dir(fL),
          v = dir(fR),
          m = dir((fL + fR) / 2),
          c = Math.cos(th / 2),
          rho = S0 / Math.max(c, 0.05),
          h = Math.sqrt(Math.max(0, 2 * S0 * S0 - rho * rho)),
          A = u.map((qq) => qq * S0),
          B = v.map((qq) => qq * S0),
          D = [rho * m[0], -h, rho * m[2]];
        rm_.t1.style.transform = mat(sub(D, A).map((qq) => qq / S0), u);
        rm_.t2.style.transform = mat(v, sub(D, B).map((qq) => qq / S0));
        const fo = cl(e * 5) * (1 - cl(Math.abs(r - pos) * 1.15)),
          vis = fo > 0.01 ? "" : "none";
        rm_.t1.style.opacity = rm_.t2.style.opacity = String(fo);
        rm_.t1.style.display = rm_.t2.style.display = vis;
        const deg = (th * 180) / Math.PI,
          k = cl((deg - 76) / 14);
        if (r === rn) kA = k;
        rm_.cards.forEach((t) => {
          let vv = t.v;
          if (t.c.draw) {
            const o = t.c.draw(tt);
            vv += o.pos * 0.28;
            t.c.style.transform = `translateX(-50%) scaleX(${o.dir})`;
          }
          const px = S0 * (t.u * u[0] + vv * v[0]),
            pz = S0 * (t.u * u[2] + vv * v[2]);
          t.wrap.style.display = k > 0.01 ? "" : "none";
          const leave = cl(window.scrollY / Math.max(1, window.innerHeight));
          t.wrap.style.transform = `translate3d(${px}px,${t.flat ? leave * 90 : 0}px,${pz}px)`;
          t.wrap.style.opacity = t.flat ? String(1 - cl(leave * 1.3)) : "1";
          t.st.style.transform = t.flat
            ? `rotateX(${tilt - 35}deg) scale(${0.001 + back(k)})`
            : `rotateX(${tilt * k + 90 * (1 - k)}deg) scale(${0.001 + back(k)})`;
          t.sd.style.opacity = String(t.flat ? 0 : k * cl(1 - Math.abs(r - pos) * 2));
        });
      });
      sh.style.opacity = String((0.12 + 0.8 * (1 - kA)) * cl(e * 4) * cl(1 - Math.abs(pos - rn)));
      sh.style.transform = `translate3d(0,2px,${S0 * 0.62}px) rotateX(90deg)`;
      const wc = 1 - Ef(0, 0.5),
        ops = [0, 0, 0, 0];
      ops[2] += wc;
      rooms.forEach((r_, i) => (ops[r_.s.bg] += (1 - wc) * cl(1 - Math.abs(pos - i))));
      bgs.forEach((b_, i) => (b_.style.opacity = String(cl(ops[i]))));
      const s = rooms[rn].s;
      const want = `${s.e} · ${s.t}`;
      if (want !== tmode) {
        tmode = want;
        ttl.textContent = want;
      }
      ttl.className = opened ? "ps-ttl" : "ps-ttl c";
      const so = opened ? (e < 0.4 ? 1 - cl(e / 0.2) : cl((e - 0.4) / 0.3)) : 1;
      ttl.style.opacity = String(so * (1 - cl(d * 3.2)));
      if (rn !== shown) {
        shown = rn;
        root!.style.setProperty("--ink", rooms[rn].s.ink);
        root!.style.setProperty("--ink-c", rooms[rn].s.ink);
        root!.style.setProperty("--paper", rooms[rn].s.paper);
      }
      pv.style.opacity = opened && target > 0 ? "" : "0.14";
      nx.style.opacity = opened && target >= 3 ? "0.14" : "";
      // paper boat rides with scroll journey
      if (boat) {
        boat.style.transform = `translate3d(${(journey - 0.5) * 160}px,${(1 - journey) * 18}px,0) rotate(${(journey - 0.5) * 7}deg)`;
        boat.style.opacity = String(cl(e * 4));
      }
      raf = requestAnimationFrame(frame);
    }

    /* ---------------- controls (source) + scroll ---------------- */
    function go(d: number) {
      if (!opened) {
        openBook();
        return;
      }
      target = cl(target + d, 0, 3);
    }
    function openBook() {
      if (opened) return;
      opened = true;
      t0o = performance.now();
      cvEl.classList.add("h");
      cam.classList.add("v");
    }

    const onCvClick = () => openBook();
    const onPv = (ev: Event) => {
      ev.stopPropagation();
      go(-1);
    };
    const onNx = (ev: Event) => {
      ev.stopPropagation();
      go(1);
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "ArrowRight") go(1);
      else if (ev.key === "ArrowLeft") go(-1);
      else if (ev.key === " " || ev.key === "Enter") {
        ev.preventDefault();
        go(1);
      }
    };

    let sx = 0,
      sy = 0,
      mv = 0;
    const onDown = (e: PointerEvent) => {
      sx = e.clientX;
      sy = e.clientY;
      mv = 0;
    };
    const onMove = (e: PointerEvent) => {
      mv = Math.max(mv, Math.abs(e.clientX - sx));
      ty = (e.clientX / window.innerWidth - 0.5) * 14;
      tp = (e.clientY / window.innerHeight - 0.5) * -6;
    };
    const onUp = (e: PointerEvent) => {
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 60 && Math.abs(e.clientY - sy) < 80) go(dx < 0 ? 1 : -1);
      else if (mv < 8) go(1);
    };

    // scroll drives `pos` IN ADDITION to arrows/keyboard/swipe
    let scrollFromUser = false;
    const onScroll = () => {
      const y = window.scrollY;
      const start = window.innerHeight * 0.6;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      journey = max > start ? cl((y - start) / (max - start)) : 0;
      if (y > 24 && !opened) openBook();
      // scroll contributes a fractional nudge; only when not mid-arrow-drag
      if (opened) {
        scrollFromUser = true;
        // hero scroll (0..1) maps to book pages 0..3 across first ~3 viewports
        const heroSpan = window.innerHeight * 3;
        const sp = cl(y / heroSpan, 0, 1) * 3;
        target = cl(sp, 0, 3);
      }
    };
    void scrollFromUser;

    cvEl.addEventListener("click", onCvClick);
    pv.addEventListener("click", onPv);
    nx.addEventListener("click", onNx);
    window.addEventListener("keydown", onKey);
    stage.addEventListener("pointerdown", onDown as EventListener);
    window.addEventListener("pointermove", onMove as EventListener);
    stage.addEventListener("pointerup", onUp as EventListener);
    window.addEventListener("scroll", onScroll, { passive: true });

    cam.classList.remove("v");
    raf = requestAnimationFrame(frame);
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      cvEl.removeEventListener("click", onCvClick);
      pv.removeEventListener("click", onPv);
      nx.removeEventListener("click", onNx);
      window.removeEventListener("keydown", onKey);
      stage.removeEventListener("pointerdown", onDown as EventListener);
      window.removeEventListener("pointermove", onMove as EventListener);
      stage.removeEventListener("pointerup", onUp as EventListener);
      window.removeEventListener("scroll", onScroll);
      // remove generated children
      book.querySelectorAll(".pg,.tri,.cd").forEach((n) => n.remove());
    };
  }, []);

  return (
    <main className="stage paper-storybook" ref={rootRef}>
      <header className="topbar">
        <div className="wordmark">
          ACM RBU
          <HandUnderline />
        </div>
        <nav className="modes" aria-label="Page style">
          <a className="modes__btn" href="/" aria-label="Back to the classic page">Classic page</a>
          <span className="modes__btn modes__btn--on" aria-current="page">City fold</span>
        </nav>
      </header>

      <div className="ps-wrap">
        {/* backgrounds (verbatim palette) */}
        <div className="ps-bg" style={{ background: "radial-gradient(ellipse at 50% 40%,#ecd0ae,#d3ab94 80%)" }} />
        <div className="ps-bg" style={{ background: "radial-gradient(ellipse at 50% 40%,#e4d9bd,#c9bc9d 80%)" }} />
        <div className="ps-bg" style={{ background: "radial-gradient(ellipse at 50% 40%,#bdd4c6,#8fb1a3 85%)" }} />
        <div className="ps-bg" style={{ background: "radial-gradient(ellipse at 50% 40%,#2c4260,#101c30 85%)" }} />

        {/* cover */}
        <div className="ps-cv">
          <div className="cvc">
            ACM RBU
            <svg viewBox="0 0 7 9" shapeRendering="crispEdges"><path d="M3 0h1v1H3zM2 1h3v1H2zM1 2h5v1H1zM2 3h3v1H2zM1 4h5v1H1zM0 5h7v1H0zM3 6h1v3H3z" /></svg>
          </div>
        </div>

        <div className="ps-stage" aria-label="Paper storybook">
          <div className="ps-cam v">
            <div className="ps-book">
              <div className="ps-sh" />
            </div>
          </div>
        </div>

        <button className="ar ps-pv" aria-label="Previous page"><svg viewBox="0 0 46 18"><path d="M44 9H3M10 2 3 9l7 7" /></svg></button>
        <button className="ar ps-nx" aria-label="Next page"><svg viewBox="0 0 46 18"><path d="M2 9h41M36 2l7 7-7 7" /></svg></button>
        <div className="ps-ttl">Open the book</div>
      </div>

      <footer className="caption"><div className="room-mood">tap the cover to open · scroll or use arrows</div></footer>
    </main>
  );
}

