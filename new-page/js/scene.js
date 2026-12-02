/* The unfold-city hero.
   The fold mechanism, paper shader and drawn surfaces are ported from
   reference/unfold; the rooms are the city in js/city.js and the scroll
   journey carries the boat out of the book and down through the page. */
import * as THREE from "../vendor/three.module.min.js";
import { N, L, H, smooth, dirOf, normalOf, focusOf, pageAngles, focusAngle, floorApex, roomOpenness, logicalOf } from "./fold.js";
import { bake } from "./sketch.js";
import { makePaperMaterial, INK } from "./paperMaterial.js";
import { ROOMS, COVER, BACK, paperBoat } from "./city.js";

const SIZE = 768;
const FONT = "Caveat, cursive";
const PAGE_GAP = 0.014;
const EDGE_STEPS = 12;
const INK_HEX = `#${INK.getHexString()}`;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const book = {
  f: N - 1,
  target: N - 1,
  open: 0,
  openTarget: 0,
  dragging: false,
  journey: 0,
};

/* --------------------------------------------------------------- textures -- */

function buildTextures() {
  const rooms = ROOMS.map((r, i) => ({
    left: bake(SIZE, 30 + i * 7, FONT, true, r.left),
    right: bake(SIZE, 31 + i * 7, FONT, true, r.right),
    floor: bake(SIZE, 32 + i * 7, FONT, true, r.floor),
    popups: r.popups.map((p, j) => bake(SIZE, 60 + i * 4 + j, FONT, false, p.draw, 7)),
  }));
  return {
    rooms,
    front: COVER,
    back: BACK,
    cover: bake(SIZE, 90, FONT, true, COVER.draw, 0),
    backCover: bake(SIZE, 91, FONT, true, BACK.draw, 0),
    boat: bake(SIZE, 99, FONT, false, (s) => paperBoat(s, 0.5, 0.5, 0.92), 6),
  };
}

/* ------------------------------------------------------------------ boot --- */

export function bootHero(canvas, onRoom) {
  const tex = buildTextures();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(0, 2, 10);
  camera.zoom = 200;

  /* the book itself */
  const bookRoot = new THREE.Group();
  scene.add(bookRoot);

  const frontGeo = new THREE.PlaneGeometry(L, H).translate(L / 2, H / 2, 0);
  const backGeo = new THREE.PlaneGeometry(L, H).rotateY(Math.PI).translate(L / 2, H / 2, 0);

  const pageMats = Array.from({ length: N + 1 }, (_, k) => ({
    front: makePaperMaterial(k === N ? tex.cover : tex.rooms[logicalOf(k)].right, { seed: k * 2, flat: k === N }),
    back: makePaperMaterial(k === 0 ? tex.backCover : tex.rooms[logicalOf(k - 1)].left, { seed: k * 2 + 1, flat: k === 0 }),
  }));

  const pageRefs = [];
  const pageGroup = new THREE.Group();
  bookRoot.add(pageGroup);
  for (let k = 0; k <= N; k++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(frontGeo, pageMats[k].front));
    g.add(new THREE.Mesh(backGeo, pageMats[k].back));
    /* a hand-wobbled outline around the page */
    const pts = [];
    const corners = [[0, 0], [L, 0], [L, H], [0, H], [0, 0]];
    for (let s = 0; s < 4; s++) {
      const [x1, y1] = corners[s];
      const [x2, y2] = corners[s + 1];
      for (let j = 0; j < 16; j++) {
        const t = j / 16;
        const o = 0.004 * (Math.sin((k + 1) * 3.1 + (s * 16 + j) * 0.7) * 0.6 + Math.sin((k + 1) * 1.7 + (s * 16 + j) * 1.9) * 0.4);
        pts.push(new THREE.Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 0));
        void o;
      }
    }
    pts.push(pts[0].clone());
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: INK_HEX, transparent: true, opacity: 0.65 })));
    pageGroup.add(g);
    pageRefs.push(g);
  }

  const floors = [];
  const floorGroup = new THREE.Group();
  bookRoot.add(floorGroup);
  for (let p = 0; p < N; p++) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(18), 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]), 2));
    const mat = makePaperMaterial(tex.rooms[logicalOf(p)].floor, { side: THREE.DoubleSide, seed: 40 + p });
    floorGroup.add(new THREE.Mesh(geo, mat));
    floors.push({ geo, mat });
  }

  const popups = [];
  const popupGroup = new THREE.Group();
  bookRoot.add(popupGroup);
  for (let p = 0; p < N; p++) {
    const list = ROOMS[logicalOf(p)].popups.map((spec, j) => {
      const outer = new THREE.Group();
      const hinge = new THREE.Group();
      const geo = new THREE.PlaneGeometry(spec.size, spec.size).translate(0, spec.size / 2, 0);
      const mat = makePaperMaterial(tex.rooms[logicalOf(p)].popups[j], {
        side: THREE.DoubleSide, blankBack: true, seed: 60 + p * 4 + j, flat: 0.85, transparent: true,
      });
      hinge.add(new THREE.Mesh(geo, mat));
      outer.add(hinge);
      popupGroup.add(outer);
      return { spec, outer, hinge, mat };
    });
    popups.push(list);
  }

  /* the boat that leaves the book */
  const boatMat = makePaperMaterial(tex.boat, { side: THREE.DoubleSide, flat: 0.7, transparent: true, seed: 12 });
  /* the vessel needs more presence than a wall: warmer paper and denser ink */
  boatMat.uniforms.uPaper.value = new THREE.Color(0.94, 0.88, 0.77);
  boatMat.uniforms.uInkAmt.value = 1.25;
  const boat = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), boatMat);
  boat.visible = false;
  scene.add(boat);

  /* a ribbon of water the boat sails along */
  const riverMat = new THREE.MeshBasicMaterial({ map: tex.rooms[3].floor, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false });
  const river = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 5), riverMat);
  river.rotation.x = -Math.PI / 2;
  river.position.set(L / 2, -0.02, 1.2);
  scene.add(river);

  /* ------------------------------------------------------------ behaviour -- */

  let VW = 1;
  let VH = 1;
  function resize() {
    VW = Math.max(2, window.innerWidth);
    VH = Math.max(2, window.innerHeight);
    renderer.setSize(VW, VH, false);
    /* R3F's orthographic camera uses a pixel-sized frustum; match that so the
       pixel-based zoom below frames the book the same way. */
    camera.left = -VW / 2;
    camera.right = VW / 2;
    camera.top = VH / 2;
    camera.bottom = -VH / 2;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const target = new THREE.Vector3();
  let lastRoom = -1;

  function frame(dtRaw) {
    const dt = Math.min(dtRaw, 1 / 20);
    if (!book.dragging) book.f += (book.target - book.f) * (1 - Math.exp(-dt * 7));
    book.open += (book.openTarget - book.open) * (1 - Math.exp(-dt * 7));
    if (Math.abs(book.openTarget - book.open) < 1e-4) book.open = book.openTarget;

    const f = book.f;
    const e = smooth(book.open);
    const phi = pageAngles(f, book.open);

    for (let k = 0; k <= N; k++) {
      const g = pageRefs[k];
      const n = normalOf(phi[k]);
      const off = (k - N / 2) * PAGE_GAP * (1 - e);
      g.rotation.y = -phi[k];
      g.position.set(n[0] * off, 0, n[2] * off);
      const rf = k === N ? 1 : focusOf(k, f) * e;
      const rb = k === 0 ? 1 : focusOf(k - 1, f) * e;
      pageMats[k].front.uniforms.uReveal.value = rf;
      pageMats[k].back.uniforms.uReveal.value = rb;
      pageMats[k].front.uniforms.uInkAmt.value = k === N ? 1 : 0.55 + 0.45 * rf;
      pageMats[k].back.uniforms.uInkAmt.value = k === 0 ? 1 : 0.55 + 0.45 * rb;
    }

    for (let p = 0; p < N; p++) {
      const a = phi[p];
      const b = phi[p + 1];
      const A = dirOf(a).map((v) => v * L);
      const B = dirOf(b).map((v) => v * L);
      const P = floorApex(a, b);
      const arr = floors[p].geo.attributes.position.array;
      [ [0, 0, 0], A, P, [0, 0, 0], P, B ].forEach((v, i) => {
        arr[i * 3] = v[0];
        arr[i * 3 + 1] = v[1] + 0.0005;
        arr[i * 3 + 2] = v[2];
      });
      floors[p].geo.attributes.position.needsUpdate = true;
      floors[p].geo.computeVertexNormals();
      floors[p].geo.computeBoundingSphere();
      const fr = focusOf(p, f) * e;
      floors[p].mat.uniforms.uReveal.value = fr;
      floors[p].mat.uniforms.uInkAmt.value = 0.5 + 0.5 * fr;

      const open = roomOpenness(phi, p);
      const rise = smooth((open - 0.965) / 0.035) * smooth((book.open - 0.96) / 0.04);
      const mid = (a + b) / 2;
      const dA = dirOf(a);
      const dB = dirOf(b);
      popups[p].forEach((pu, j) => {
        const vis = smooth((rise - j * 0.3) / (1 - j * 0.3 + 1e-3));
        pu.outer.visible = vis > 0.01;
        const [s, t] = pu.spec.at;
        pu.outer.position.set((dA[0] * s + dB[0] * t) * L, 0.001, (dA[2] * s + dB[2] * t) * L);
        pu.outer.rotation.y = Math.PI / 2 - mid;
        pu.hinge.scale.y = 0.9 + 0.1 * vis;
        pu.mat.uniforms.uOpacity.value = vis;
        pu.mat.uniforms.uReveal.value = fr;
      });
    }

    /* camera: front of the cover when shut, into the focused room when open */
    const gF = focusAngle(phi, f);
    const j = book.journey;
    /* as the boat leaves, the camera swings back to a front view so the boat
       stays in frame and reads as the thing leading the reader onward */
    const roomYaw = Math.PI / 2 + (gF - Math.PI / 2) * e;
    const yaw = roomYaw + (Math.PI / 2 - roomYaw) * smooth(j);
    const pitch = THREE.MathUtils.degToRad(8 + 24 * e + 10 * j);
    const dF = dirOf(gF);
    target.set(L / 2 + (dF[0] * 0.45 - L / 2) * e, H / 2 + (0.5 - H / 2) * e, dF[2] * 0.45 * e);
    /* the boat leaves the spread and the camera follows it out */
    const bx = L / 2 + Math.sin(j * Math.PI * 2.2) * 0.18;
    const by = 0.45 + j * 0.5;
    const bz = 0.35 + j * 1.6;
    boat.visible = e > 0.7 && j > 0.01;
    boat.position.set(bx, by, bz);
    boat.rotation.y = -0.14 + Math.sin(j * 5) * 0.18;
    boat.rotation.z = Math.sin(j * 7) * 0.05;
    boat.scale.setScalar(0.9 + j * 1.7);
    boatMat.uniforms.uReveal.value = 1;
    boatMat.uniforms.uOpacity.value = Math.min(1, j * 8);
    target.x += (bx - target.x) * j;
    target.y += (by - target.y) * j;
    bookRoot.position.y = -j * 1.6;
    bookRoot.scale.setScalar(1 - j * 0.4);
    riverMat.opacity = Math.max(0, Math.min(0.45, j * 1.2 - 0.1));
    river.scale.y = 0.6 + j * 1.5;
    river.position.z = 1.2 + j * 2.2;

    camera.position.set(
      target.x + Math.cos(yaw) * Math.cos(pitch) * 10,
      target.y + Math.sin(pitch) * 10,
      target.z + Math.sin(yaw) * Math.cos(pitch) * 10,
    );
    camera.lookAt(target);
    const viewH = 1.7 + 1.0 * e + j * 0.8;
    const narrow = VW < 640;
    const viewW = (narrow ? 1.35 : 1.9) + (narrow ? 1.0 : 1.2) * e + j * 1.2;
    camera.zoom = Math.min(VH / viewH, VW / viewW);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);

    const li = logicalOf(Math.round(book.f));
    if (li !== lastRoom && book.open > 0.5) {
      lastRoom = li;
      if (onRoom) onRoom(li);
    }
  }

  let raf = 0;
  let last = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!last) last = now;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    frame(dt);
  }
  loop(performance.now());

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else { last = 0; raf = requestAnimationFrame(loop); }
  });

  /* QA handle, same idea as the chapter's stage */
  window.__book = {
    open(v = true) { book.openTarget = v ? 1 : 0; },
    goTo(logical) { book.target = Math.max(0, Math.min(N - 1, N - 1 - logical)); },
    journey(v) { book.journey = Math.max(0, Math.min(1, v)); },
    state: () => ({ ...book }),
    debug: () => ({ calls: renderer.info.render.calls, children: scene.children.length, zoom: camera.zoom, position: camera.position.toArray(), target: target.toArray(), visible: [pageGroup.visible, floorGroup.visible, popupGroup.visible, boat.visible], boatPos: boat.position.toArray(), boatNdc: boat.position.clone().project(camera).toArray(), boatScale: boat.scale.x }),
  };

  if (reduced) {
    book.open = 1;
    book.openTarget = 1;
    book.journey = 0.15;
    cancelAnimationFrame(raf);
    frame(0);
  }

  return tex;
}
