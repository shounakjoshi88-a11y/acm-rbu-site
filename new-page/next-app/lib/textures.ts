import * as THREE from "three";
import { bake } from "./sketch";
import { drawBackCover, drawFrontCover } from "./rooms";
import { SCENES } from "./claudeScenes";

export type PathFn = (t: number) => { u: number; v: number; y: number; z?: number; rot?: number; sc?: number; op?: number };
type RoomTextures = {
  left: THREE.Texture;
  right: THREE.Texture;
  floor: THREE.Texture;
  popups: THREE.Texture[];
  paths?: (PathFn | undefined)[];
  motions?: number[];
};
export type BookTextures = { rooms: RoomTextures[]; front: THREE.Texture; back: THREE.Texture; tick?: (t: number) => void };

const WALL = 1024;
const POP = 512;

/**
 * Artwork is the Canvas2D code from Paper_Wilderness_Storybook (1).html,
 * copied verbatim into lib/claudeScenes.ts. The origami engine is unchanged.
 * paperMaterial reads rgb = wash and a = 0.5 for opaque paper, so scene pixels
 * get a = 128; animated sprites are re-encoded every frame from their own
 * draw(t) functions.
 */
function encode(canvas: HTMLCanvasElement, size: number, opaque: boolean): Uint8Array {
  const tmp = document.createElement("canvas");
  tmp.width = tmp.height = size;
  const c = tmp.getContext("2d", { willReadFrequently: true })!;
  c.clearRect(0, 0, size, size);
  c.drawImage(canvas, 0, 0, size, size);
  const img = c.getImageData(0, 0, size, size).data;
  const out = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const src = (size - 1 - y) * size * 4; // DataTexture is not flipped
    const dst = y * size * 4;
    for (let x = 0; x < size; x++) {
      const s = src + x * 4;
      const d = dst + x * 4;
      out[d] = img[s];
      out[d + 1] = img[s + 1];
      out[d + 2] = img[s + 2];
      out[d + 3] = opaque || img[s + 3] > 40 ? 128 : 0;
    }
  }
  return out;
}

function makeTexture(data: Uint8Array, size: number): THREE.DataTexture {
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

function fromCanvas(canvas: HTMLCanvasElement, size: number, opaque: boolean) {
  return makeTexture(encode(canvas, size, opaque), size);
}

type Sprite = HTMLCanvasElement & { draw?: (t: number) => unknown };

/** A sprite that redraws itself; returns its texture and per-frame updater. */
function animatedSprite(canvas: Sprite, motion: { value: number }) {
  const size = Math.max(canvas.width, canvas.height);
  const tex = makeTexture(new Uint8Array(size * size * 4), size);
  const update = (t: number) => {
    const o = canvas.draw?.(t) as { pos?: number } | undefined;
    if (o && typeof o.pos === "number") motion.value = o.pos;
    const data = tex.image.data as Uint8Array;
    data.set(encode(canvas, size, false));
    tex.needsUpdate = true;
  };
  update(0);
  return { tex, update };
}

export function buildTextures(font: string): BookTextures {
  // village, steam, electric dawn, paper-boat journey (the HTML's own order)
  const sceneOrder = [0, 1, 2, 4];
  const scenes = sceneOrder.map((i) => SCENES[i]());
  const ticks: ((t: number) => void)[] = [];

  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const rooms = scenes.map((scene) => {
    const paths: (PathFn | undefined)[] = [];
    const motions: number[] = [];
    const popups = (scene.tr ?? []).map((t: { c: Sprite; path?: PathFn }, j: number) => {
      // keep path sprites on the page: loop the source motion inside the floor
      paths.push(t.path ? (time) => {
        const T = time % 18;
        if (T < 10) {
          // follow the painted river: riverXY(s) = (s - off, s + off)
          const q = clamp((T - 1) / 9);
          const s = 0.02 + 0.96 * (0.7 * q + 0.3 * q * q * (3 - 2 * q));
          const off = 0.1 * Math.sin(4 * Math.PI * s);
          return {
            u: clamp(s - off, 0.08, 0.92),
            v: clamp(s + off, 0.08, 0.92),
            y: 0,
            rot: Math.cos(4 * Math.PI * s) * 5 + Math.sin(time * 2) * 2,
            op: 1,
          };
        }
        const q = clamp((T - 10) / 1.6);
        return { u: 0.9, v: clamp(0.9 + q * 0.05, 0.9, 0.95), y: q * 45, rot: 30 * q, op: 1 };
      } : undefined);
      const motion = { value: 0 };
      motions.push(motion.value);
      if (t.c.draw) {
        const a = animatedSprite(t.c, motion);
        ticks.push((time) => { a.update(time); motions[j] = motion.value; });
        return a.tex;
      }
      return fromCanvas(t.c, POP, false);
    });
    return {
      left: fromCanvas(scene.b, WALL, true),
      right: fromCanvas(scene.l, WALL, true),
      floor: fromCanvas(scene.f, WALL, true),
      popups,
      paths,
      motions,
    };
  });

  return {
    rooms,
    front: bake(WALL, 7, font, true, drawFrontCover),
    back: bake(WALL, 8, font, true, drawBackCover),
    tick: (t: number) => ticks.forEach((fn) => fn(t)),
  };
}
