import * as THREE from "three";
import { bake } from "./sketch";
import { drawBackCover, drawFrontCover } from "./rooms";
import { SCENES } from "./claudeScenes";

type RoomTextures = { left: THREE.Texture; right: THREE.Texture; floor: THREE.Texture; popups: THREE.Texture[] };
export type BookTextures = { rooms: RoomTextures[]; front: THREE.Texture; back: THREE.Texture };

const WALL = 1024;
const POP = 512;

/**
 * The scene artwork is the Canvas2D code from Paper_Wilderness_Storybook (1).html,
 * copied verbatim in lib/claudeScenes.ts. It is baked straight into Three.js
 * textures; the origami fold, camera and controls are unchanged.
 *
 * paperMaterial expects rgb = wash colour and a = 0.5 for opaque paper
 * (higher alpha is read as pen ink), so opaque scene pixels get a = 128.
 */
function fromCanvas(canvas: HTMLCanvasElement, size: number, opaque: boolean): THREE.DataTexture {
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
  const tex = new THREE.DataTexture(out, size, size, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

export function buildTextures(font: string): BookTextures {
  // village, steam, electric dawn, paper-boat journey (the HTML's own order)
  const sceneOrder = [0, 1, 2, 4];
  const scenes = sceneOrder.map((i) => SCENES[i]());
  const rooms = scenes.map((scene) => ({
    left: fromCanvas(scene.b, WALL, true),
    right: fromCanvas(scene.l, WALL, true),
    floor: fromCanvas(scene.f, WALL, true),
    popups: (scene.tr ?? []).map((t: { c: HTMLCanvasElement }) => fromCanvas(t.c, POP, false)),
  }));
  return {
    rooms,
    front: bake(WALL, 7, font, true, drawFrontCover),
    back: bake(WALL, 8, font, true, drawBackCover),
  };
}
