/* ==========================================================================
   The page, kept alive.

   One observer does the arriving: the pieces of every section are revealed
   when they reach the reader, staggered by their place in the group. On top of
   that, each section gets the gesture that belongs to it — the record counts
   up, the roll drifts against the page, the closer keeps a light that follows
   the pointer.

   None of this is needed to read the page: the targets are declared in the
   stylesheet, motion is dropped entirely under prefers-reduced-motion, and the
   markup keeps its real text until a counter actually runs. If this file never
   loads, html.js falls back to html.no-motion and everything is simply there.
   ========================================================================== */

/* the safety net for the stylesheet's initial state */
window.__motion = true;

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduced) {
  const GROUPS = [
    ".sect__head",
    ".stats li",
    ".grid6 li",
    ".log__item",
    ".people li",
    ".join > *",
    ".roll",
  ];

  const targets = GROUPS.flatMap((sel) => [...document.querySelectorAll(sel)]);

  /* stagger inside each group, so a list arrives as a list */
  for (const el of targets) {
    const group = [...el.parentElement.children].filter((n) => targets.includes(n));
    el.style.setProperty("--i", String(Math.max(0, group.indexOf(el))));
  }

  const ease = (t) => 1 - Math.pow(1 - t, 3);

  /* the figures count up rather than appear: on a record section the difference
     between "1300" and a number arriving at 1300 is the whole point */
  const counters = [...document.querySelectorAll(".stats li")].map((li) => {
    const n = li.querySelector(".stats__n");
    return n ? { li, n, end: Number(n.textContent.replace(/[^\d]/g, "")) } : null;
  });

  function countUp({ n, end }) {
    if (!Number.isFinite(end) || end <= 0) return;
    const started = performance.now();
    const dur = 1250;
    const step = (now) => {
      const t = Math.min(1, (now - started) / dur);
      n.textContent = String(Math.round(end * ease(t)));
      if (t < 1) requestAnimationFrame(step);
      else n.textContent = String(end);
    };
    n.textContent = "0";
    requestAnimationFrame(step);
  }

  const revealed = new Set();

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        el.classList.add("is-in");
        revealed.add(el);
        const counter = counters.find((c) => c && c.li === el);
        if (counter) countUp(counter);
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  for (const el of targets) io.observe(el);

  /* ------------------------------------------------- the headline splits -- */

  /* The headline is set a word at a time: each word rides up out of its own
     mask, on a long power-style curve, and the stagger does the rest. It is
     the only place on the page type moves, so it can afford to be the loudest
     gesture here. */
  function splitHeadline(el, delay = 0) {
    if (!el || el.dataset.split === "done") return;
    const words = el.textContent.trim().split(/\s+/);
    el.dataset.split = "done";
    el.textContent = "";
    el.classList.add("split");

    words.forEach((word, i) => {
      const mask = document.createElement("span");
      mask.className = "w";
      const inner = document.createElement("span");
      inner.className = "wi";
      inner.textContent = word;
      inner.style.setProperty("--wi", String(i));
      mask.appendChild(inner);
      el.appendChild(mask);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });

    setTimeout(() => el.classList.add("is-in"), delay);
  }

  splitHeadline(document.querySelector(".hero h1"), 260);

  /* ------------------------------------------------------------- the roll -- */

  /* each frame of the strip drifts a little against the page as it passes, so
     the band reads as a window onto something rather than a row of stickers */
  const drifters = [...document.querySelectorAll(".roll__strip img")];
  let queued = false;

  function drift() {
    queued = false;
    const vh = window.innerHeight || 1;
    drifters.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -180 || r.top > vh + 180) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh; /* -1 .. 1 */
      /* alternate the sideways push, so the strip opens and closes as it
         passes instead of sliding as one slab */
      const dir = i % 2 ? 1 : -1;
      el.style.setProperty("--py", `${(-p * 30).toFixed(1)}px`);
      el.style.setProperty("--px", `${(p * 16 * dir).toFixed(1)}px`);
    });

    /* the lens at the top of the page draws how far down you are */
    const max = document.documentElement.scrollHeight - vh;
    const seen = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty("--p", seen.toFixed(4));
  }

  if (drifters.length) {
    const ask = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(drift);
    };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask, { passive: true });
    drift();
  }

  /* ------------------------------------------------------------ the closer -- */

  /* the dark band keeps a light in it that follows the pointer across it */
  const closer = document.querySelector(".sect--join");
  if (closer) {
    closer.addEventListener(
      "pointermove",
      (ev) => {
        const r = closer.getBoundingClientRect();
        closer.style.setProperty("--mx", `${((ev.clientX - r.left) / r.width) * 100}%`);
        closer.style.setProperty("--my", `${((ev.clientY - r.top) / r.height) * 100}%`);
      },
      { passive: true }
    );
  }
}
