import { N } from "./fold";

/**
 * Animation state shared between the DOM controls and the 3D scene.
 * Kept outside React so dragging and scrolling never re-render every frame.
 */
export const book = {
  f: N - 1,
  target: N - 1,
  open: 0,
  openTarget: 0,
  dragging: false,
  /** 0..1 — the boat's journey out of the book and down the page */
  journey: 0,
  zoom: 0,
  zoomTarget: 0,
  zoomAt: [0, 0.5, 0] as [number, number, number],
};
