/* Controls and the scroll journey for the unfold-city page. */
import { bootHero, book } from "./js/scene.js";
import { N, logicalOf } from "./js/fold.js";

const canvas = document.querySelector("[data-canvas]");
const wrap = document.querySelector(".canvas-wrap");
const label = document.querySelector("[data-room]");
const hint = document.querySelector("[data-hint]");
const openBtn = document.querySelector("[data-open]");
const prevBtn = document.querySelector("[data-prev]");
const nextBtn = document.querySelector("[data-next]");
const NAMES = ["The harbour", "The river", "The skyline", "The estuary"];

let open = false;
let room = 0;
let writing = false;

function setOpen(v) {
  open = v;
  book.openTarget = v ? 1 : 0;
  document.body.classList.toggle("is-open", v);
  if (openBtn) {
    openBtn.setAttribute("aria-expanded", String(v));
    openBtn.textContent = v ? "Close the book" : "Open the book";
  }
  if (hint) hint.textContent = v ? "drag to turn the pages" : "click the cover to open";
  sync();
}

function goTo(logical) {
  room = Math.max(0, Math.min(N - 1, logical));
  book.target = N - 1 - room;
  sync();
}

function sync() {
  if (label) label.textContent = open ? NAMES[room] : "";
  if (prevBtn) {
    prevBtn.disabled = !open || room === 0;
    prevBtn.setAttribute("aria-label", room === 0 ? "Close the book" : "Previous room");
  }
  if (nextBtn) {
    nextBtn.disabled = !open || room === N - 1;
    nextBtn.setAttribute("aria-label", open ? "Next room" : "Open the book");
  }
}

try {
  bootHero(canvas, (li) => {
    room = li;
    sync();
  });
} catch (err) {
  console.error("WebGL hero failed", err);
  document.documentElement.classList.add("no-webgl");
}

openBtn?.addEventListener("click", () => setOpen(!open));
prevBtn?.addEventListener("click", () => (room === 0 ? setOpen(false) : goTo(room - 1)));
nextBtn?.addEventListener("click", () => (open ? goTo(room + 1) : setOpen(true)));

window.addEventListener("keydown", (e) => {
  if (writing) return;
  if (e.key === "ArrowRight") open ? goTo(room + 1) : setOpen(true);
  else if (e.key === "ArrowLeft") {
    if (!open) return;
    room === 0 ? setOpen(false) : goTo(room - 1);
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    setOpen(!open);
  } else if (e.key === "Escape") setOpen(false);
});

const drag = { x: 0, startX: 0, active: false };
wrap?.addEventListener("pointerdown", (e) => {
  drag.x = e.clientX;
  drag.startX = e.clientX;
  drag.active = true;
  if (open) book.dragging = true;
  wrap.setPointerCapture?.(e.pointerId);
});
wrap?.addEventListener("pointermove", (e) => {
  if (!drag.active || !open) return;
  book.f = Math.max(0, Math.min(N - 1, book.f + (e.clientX - drag.x) / 170));
  drag.x = e.clientX;
});
const endDrag = (e) => {
  if (!drag.active) return;
  drag.active = false;
  book.dragging = false;
  const moved = Math.abs(e.clientX - drag.startX);
  if (!open) {
    if (moved < 6) setOpen(true);
    return;
  }
  if (moved < 6) return;
  goTo(N - 1 - Math.round(book.f));
};
wrap?.addEventListener("pointerup", endDrag);
wrap?.addEventListener("pointercancel", endDrag);

/* scroll carries the boat out of the book and along the river below */
function readScroll() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  /* the book gets the whole first screen to itself; the boat only leaves once
     the reader has actually scrolled past the hero */
  const start = window.innerHeight * 0.6;
  const p = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, max - start)));
  if (window.scrollY > 24 && !open) setOpen(true);
  book.journey = p;
  document.documentElement.style.setProperty("--journey", p.toFixed(4));
}
window.addEventListener("scroll", readScroll, { passive: true });
readScroll();

window.__page = { setOpen, goTo, state: () => ({ open, room, ...book }) };
