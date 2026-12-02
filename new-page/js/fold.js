/* Geometry of the half-fan pop-up book.
   Ported from reference/unfold/lib/fold.ts so the motion is the same machine:
   pages radiate from one spine; the focused room opens to a right angle; its
   creased floor lies flat and rises like a tent as the walls close. */

export const N = 4;
export const L = 1;
export const H = 1;
const RIGHT_ANGLE = Math.PI / 2;

export const smooth = (x) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

export const dirOf = (a) => [Math.cos(a), 0, Math.sin(a)];
export const normalOf = (a) => [-Math.sin(a), 0, Math.cos(a)];
export const focusOf = (i, f) => smooth(1 - Math.abs(i - f));

export function pageAngles(f, open) {
  const span = Math.PI;
  const b = [];
  const g = [];
  let sb = 0;
  let sg = 0;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(i - f);
    const bb = smooth(1 - d);
    b.push(bb);
    sb += bb;
    const gg = (1 - bb) * Math.exp(-0.9 * d) + 1e-4;
    g.push(gg);
    sg += gg;
  }
  const rest = span - RIGHT_ANGLE * sb;
  const phi = [0];
  for (let i = 0; i < N; i++) phi.push(phi[i] + (RIGHT_ANGLE * b[i] + (rest * g[i]) / sg) * open);
  return phi;
}

export function focusAngle(phi, f) {
  const i0 = Math.max(0, Math.min(N - 2, Math.floor(f)));
  const fr = Math.max(0, Math.min(1, f - i0));
  const ca = (phi[i0] + phi[i0 + 1]) / 2;
  const cb = (phi[i0 + 1] + phi[i0 + 2]) / 2;
  return ca + (cb - ca) * fr;
}

export function floorApex(a, b) {
  const th = Math.min(b - a, RIGHT_ANGLE);
  const u = dirOf((a + b) / 2);
  const x = L / Math.cos(th / 2);
  const y = Math.sqrt(Math.max(0, 2 * L * L - x * x));
  return [u[0] * x, y, u[2] * x];
}

export const roomOpenness = (phi, p) => Math.min(1, (phi[p + 1] - phi[p]) / RIGHT_ANGLE);
export const physicalOf = (logical) => N - 1 - logical;
export const logicalOf = (physical) => N - 1 - physical;
