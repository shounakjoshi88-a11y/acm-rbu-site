"use client";

/**
 * Thread journey.
 *
 * Draws one continuous thread through every chapter. The approved paper boat
 * rides the thread: it follows the curve via getPointAtLength, banks with the
 * tangent, and swirls at each section marker before sailing on. No new copy.
 */

import { useEffect, useRef } from "react";
import "./journey.css";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Journey() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const bgRef = useRef<SVGPathElement>(null);
  const boatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current,
      path = pathRef.current,
      boat = boatRef.current;
    if (!wrap || !path || !boat) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let length = 0;
    let anchors: number[] = [];
    let top = 0,
      height = 1,
      startY = 0;
    let progress = 0;

    const measure = () => {
      const rect = wrap.getBoundingClientRect();
      top = rect.top + window.scrollY;
      height = Math.max(1, rect.height);
      wrap.style.height = `${height}px`;

      const parent = wrap.parentElement;
      const sections = Array.from(parent?.querySelectorAll<HTMLElement>("section[id]") ?? []);
      const hero = document.querySelector<HTMLElement>(".stage");
      const heroH = hero?.getBoundingClientRect().height ?? 0;
      startY = -heroH * 0.5;
      const w = rect.width;
      const panel = parent?.querySelector<HTMLElement>(".chapter__panel");
      const panelRight = panel ? panel.getBoundingClientRect().right - rect.left : w * 0.6;
      // two lanes just outside the panels, so the thread never crosses copy
      const limit = w - (w < 700 ? 46 : 14);
      const laneA = Math.min(limit, panelRight + 26);
      const laneB = Math.min(limit, panelRight + 164);
      const pts = sections.map((s, i) => {
        const r = s.getBoundingClientRect();
        const y = r.top + window.scrollY - top + r.height * 0.52;
        const x = i % 2 === 0 ? laneA : laneB;
        return { x, y };
      });
      if (pts.length < 2) return;

      // one continuous curve: begins in the book, then weaves the chapters
      let d = `M ${w * 0.5} ${startY}`;
      d += ` C ${w * 0.5} ${startY + (pts[0].y - startY) * 0.4}, ${laneA} ${pts[0].y - height * 0.06}, ${laneA} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1],
          b = pts[i],
          mid = (a.y + b.y) / 2;
        d += ` C ${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${b.y}`;
      }
      d += ` C ${pts[pts.length - 1].x} ${pts[pts.length - 1].y + height * 0.06}, ${laneA} ${height - height * 0.04}, ${laneA} ${height}`;
      path.setAttribute("d", d);
      bgRef.current?.setAttribute("d", d);

      length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      anchors = pts.map((p) => {
        // find the nearest length on the path to this anchor
        let best = 0,
          bestD = Infinity;
        for (let l = 0; l <= length; l += Math.max(2, length / 400)) {
          const q = path.getPointAtLength(l);
          const dist = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
          if (dist < bestD) {
            bestD = dist;
            best = l;
          }
        }
        return length > 0 ? best / length : 0;
      });
      wrap.querySelectorAll<SVGCircleElement>(".journey__node").forEach((n, i) => {
        n.setAttribute("cx", String(pts[i].x));
        n.setAttribute("cy", String(pts[i].y));
      });
    };

    const render = (ms: number) => {
      // keep the origami hero clean: thread appears only after the book
      wrap.style.opacity = String(clamp((window.scrollY - window.innerHeight * 0.5) / (window.innerHeight * 0.35)));
      const viewportCenter = window.scrollY + window.innerHeight * 0.45;
      progress = clamp((viewportCenter - top - startY) / (height - startY));
      // The thread weaves horizontally, so path length != vertical distance.
      // Find the length whose point sits at the viewport's document Y.
      const targetY = startY + progress * (height - startY);
      let lo = 0,
        hi = length;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < targetY) lo = mid;
        else hi = mid;
      }
      const at = clamp((lo + hi) / 2, 0, length);
      const drawn = length > 0 ? at / length : 0;
      path.style.strokeDashoffset = `${length - at}`;

      const p = path.getPointAtLength(at);
      const ahead = path.getPointAtLength(Math.min(length, at + 12));
      const tangent = (Math.atan2(ahead.y - p.y, ahead.x - p.x) * 180) / Math.PI;

      // swirl strength peaks at each section marker
      let swirl = 0;
      let nearest = -1,
        nearestD = 1;
      anchors.forEach((a, i) => {
        const dist = Math.abs(drawn - a);
        const s = Math.exp(-((dist / 0.032) ** 2));
        if (s > swirl) swirl = s;
        if (dist < nearestD) {
          nearestD = dist;
          nearest = i;
        }
      });
      const t = ms / 1000;
      // sail along the thread: align the boat's axis with the path tangent
      // (the thread mostly drops, so tangent ~90deg => boat reads vertical)
      // a gentle sail tilt keeps the front-view paper boat readable
      const align = clamp(tangent - 90, -24, 24);
      const spin = reduced ? 0 : swirl * Math.sin(t * 5.2) * 26;
      const scale = 0.42 + 0.58 * clamp(window.scrollY / Math.max(1, window.innerHeight * 0.9));
      // stay centred on the thread: swirl is a spin, not a drift
      const ox = 0;
      const oy = 0;

      const screenY = p.y + top - window.scrollY;
      boat.style.opacity = screenY > -120 && screenY < window.innerHeight + 120 ? "1" : "0";
      boat.style.transform = `translate3d(${p.x + ox}px, ${screenY + oy}px, 0) rotate(${align + spin}deg) scale(${scale})`;

      wrap.querySelectorAll<SVGCircleElement>(".journey__node").forEach((n, i) => {
        n.classList.toggle("is-active", i === nearest && nearestD < 0.04);
      });

      raf = requestAnimationFrame(render);
    };

    measure();
    window.addEventListener("resize", measure);
    // fonts/images can shift section heights; remeasure once settled
    const t1 = window.setTimeout(measure, 400);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.clearTimeout(t1);
    };
  }, []);

  return (
    <div className="journey" ref={wrapRef} aria-hidden="true">
      <svg className="journey__thread" width="100%" height="100%" preserveAspectRatio="none">
        <path ref={bgRef} className="journey__line-bg" />
        <path ref={pathRef} className="journey__line" />
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} className="journey__node" r="6" cx="0" cy="0" />
        ))}
      </svg>
      <div className="journey__boat" ref={boatRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/next/paper-boat.svg" alt="" width="110" height="60" />
      </div>
    </div>
  );
}
