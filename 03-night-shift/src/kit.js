// Building kit: every place in town is made here, from code, and merged into a handful of meshes.
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide,
  Euler, Group, InstancedMesh, LinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry,
  Quaternion, SphereGeometry, SRGBColorSpace, Vector3,
} from 'three';

export const D = Math.PI / 180;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const mix = (a, b, u) => a + (b - a) * u;
export const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const span = (a, b, v) => clamp((v - a) / (b - a));
export const outBack = (u) => { const c = 1.4; u -= 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export const hash = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export const wob = (t, s = 0) => Math.sin(t * 1.7 + s * 5.1) * 0.6 + Math.sin(t * 2.9 + s * 2.3) * 0.4;

export const M = {
  solid: new MeshLambertMaterial({ vertexColors: true, flatShading: true }),
  lit: new MeshBasicMaterial({ vertexColors: true, fog: false }),
  glow: new MeshBasicMaterial({ vertexColors: true, transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false }),
  glass: new MeshLambertMaterial({ vertexColors: true, flatShading: true, transparent: true, opacity: 0.38, depthWrite: false, side: DoubleSide }),
};

// ---- lettering: one canvas holds every sign in town -------------------------------------------
const SW = 1024, SH = 1024;
const sheet = document.createElement('canvas'); sheet.width = SW; sheet.height = SH;
const signTex = new CanvasTexture(sheet); signTex.colorSpace = SRGBColorSpace; signTex.minFilter = LinearFilter; signTex.generateMipmaps = false;
M.sign = new MeshBasicMaterial({ map: signTex, vertexColors: true, side: DoubleSide, alphaTest: 0.35, fog: false });
const signs = []; let sx = 2, sy = 2, rowH = 0;
export function sign(text, o = {}) {
  const px = o.px || 56, font = o.font || 'B612', weight = o.weight || 700;
  const lines = text.split('\n');
  const w = Math.ceil(o.w || Math.max(...lines.map((l) => l.length)) * px * 0.74 + px * 0.5), h = Math.ceil(lines.length * px * 1.12 + px * 0.24);
  if (sx + w > SW) { sx = 2; sy += rowH + 2; rowH = 0; }
  const s = { text, lines, px, font, weight, fg: o.fg || '#fff', bg: o.bg || null, x: sx, y: sy, w, h, ratio: w / h };
  sx += w + 2; rowH = Math.max(rowH, h); signs.push(s);
  if (DEV && sy + h > SH) console.warn('sign sheet is full at', text);
  return s;
}
export function paintSigns() {
  const g = sheet.getContext('2d', { willReadFrequently: true }); g.clearRect(0, 0, SW, SH); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const s of signs) {
    if (s.bg) { g.fillStyle = s.bg; g.fillRect(s.x, s.y, s.w, s.h); }
    g.fillStyle = s.fg; g.font = `${s.weight} ${s.px}px ${s.font}, sans-serif`;
    s.lines.forEach((l, i) => g.fillText(l, s.x + s.w / 2, s.y + s.px * (0.68 + i * 1.12), s.w - 6));
  }
  signTex.needsUpdate = true;
}
// A small live display (floor number, television).
export function display(w, h, draw, gain = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true });
  const tex = new CanvasTexture(c); tex.colorSpace = SRGBColorSpace; tex.minFilter = tex.magFilter = LinearFilter; tex.generateMipmaps = false;
  const mat = new MeshBasicMaterial({ map: tex, fog: false }); mat.color.setScalar(gain);
  let last; const mesh = new Mesh(new PlaneGeometry(1, 1), mat);
  mesh.show = (state) => { const k = String(state); if (k !== last) { last = k; draw(g, state, w, h); tex.needsUpdate = true; } };
  return mesh;
}

// ---- geometry ----------------------------------------------------------------------------------
const cache = {};
const geo = {
  box: () => cache.box || (cache.box = new BoxGeometry(1, 1, 1).toNonIndexed()),
  cyl: (a, b, n, open) => { const k = `c${a.toFixed(3)}_${b.toFixed(3)}_${n}_${open ? 1 : 0}`; return cache[k] || (cache[k] = new CylinderGeometry(a, b, 1, n, 1, !!open).toNonIndexed()); },
  ball: (n) => cache['s' + n] || (cache['s' + n] = new SphereGeometry(1, n, Math.max(4, Math.round(n * 0.7))).toNonIndexed()),
  tap: (r) => { const k = 't' + r.toFixed(3); if (!cache[k]) { cache[k] = new CylinderGeometry(r * Math.SQRT1_2, Math.SQRT1_2, 1, 4, 1).toNonIndexed(); cache[k].rotateY(Math.PI / 4); } return cache[k]; },
  quad: () => cache.quad || (cache.quad = new PlaneGeometry(1, 1).toNonIndexed()),
};
const _m = new Matrix4(), _q = new Quaternion(), _e = new Euler(), _p = new Vector3(), _s = new Vector3(), _c = new Color(), _v = new Vector3();

export class Kit {
  constructor() { this.parts = { solid: [], lit: [], glow: [], glass: [], sign: [] }; }
  // x,y,z is the centre. c: hex, or [hex, gain] for things that shine.
  put(g, x, y, z, sx, sy, sz, c, o = {}) {
    _e.set((o.rx || 0) * D, (o.ry || 0) * D, (o.rz || 0) * D, o.order || 'YXZ');
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e), _s.set(sx, sy, sz));
    if (o.pre) _m.premultiply(o.pre);
    const src = g.attributes.position, n = src.count, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const gain = Array.isArray(c) ? c[1] : 1; _c.set(Array.isArray(c) ? c[0] : c);
    let top = null; if (o.top != null) { top = new Color(Array.isArray(o.top) ? o.top[0] : o.top); const tg = Array.isArray(o.top) ? o.top[1] : 1; top.multiplyScalar(tg); }
    for (let i = 0; i < n; i++) {
      _v.set(src.getX(i), src.getY(i), src.getZ(i)); const u = clamp(_v.y + 0.5); _v.applyMatrix4(_m); _v.toArray(pos, i * 3);
      const r = _c.r * gain, gg = _c.g * gain, b = _c.b * gain;
      if (top) { col[i * 3] = mix(r, top.r, u); col[i * 3 + 1] = mix(gg, top.g, u); col[i * 3 + 2] = mix(b, top.b, u); } else { col[i * 3] = r; col[i * 3 + 1] = gg; col[i * 3 + 2] = b; }
    }
    const nrm = new Float32Array(g.attributes.normal.array); // flat shading recomputes these; kept for the shadow bias
    this.parts[o.m || 'solid'].push({ pos, col, nrm, uv: o.uv });
    return this;
  }
  // y is the bottom of the thing, which is how one thinks about furniture
  box(x, y, z, w, h, d, c, o) { return this.put(geo.box(), x, y + h / 2, z, w, h, d, c, o); }
  // a box that is k times as wide at the top as at the bottom (coats, lampshades, car roofs)
  tap(x, y, z, w, h, d, c, k = 1, o) { return this.put(geo.tap(k), x, y + h / 2, z, w, h, d, c, o); }
  cyl(x, y, z, r, h, c, o = {}) { const a = o.r2 ?? r, k = Math.max(r, a, 1e-4); return this.put(geo.cyl(a / k, r / k, o.n || 8, o.open), x, y + h / 2, z, k, h, o.rz2 || k, c, o); }
  ball(x, y, z, r, c, o = {}) { return this.put(geo.ball(o.n || 8), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); }
  quad(x, y, z, w, h, c, o) { return this.put(geo.quad(), x, y, z, w, h, 1, c, o); }
  sign(s, x, y, z, h, o = {}) {
    const w = o.w || h * s.ratio, u0 = s.x / SW, u1 = (s.x + s.w) / SW, v0 = 1 - (s.y + s.h) / SH, v1 = 1 - s.y / SH;
    const src = geo.quad().attributes.uv, uv = new Float32Array(src.count * 2);
    for (let i = 0; i < src.count; i++) { uv[i * 2] = mix(u0, u1, src.getX(i)); uv[i * 2 + 1] = mix(v0, v1, src.getY(i)); }
    return this.quad(x, y, z, w, h, o.c || '#ffffff', { ...o, m: 'sign', uv });
  }
  // a street lamp's cone of light, bright at the top
  cone(x, y, z, r, h, c, g = 0.5, o = {}) { for (const [f, q] of [[1, .22], [.78, .28], [.54, .32], [.3, .3]]) this.cyl(x, y, z, r * f, h, ['#000000', 1], { r2: r * f * (o.neck ?? 0.08), n: 16, open: true, m: 'glow', top: [c, g * q], ...o }); return this; }
  pool(x, z, r, c, g = 0.5, y = 0.02) { // a soft disc on the ground
    const n = 24;
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; _c.set(c).multiplyScalar(g);
      this.parts.glow.push({ pos: new Float32Array([x, y, z, x + Math.cos(b) * r, y, z + Math.sin(b) * r, x + Math.cos(a) * r, y, z + Math.sin(a) * r]), col: new Float32Array([_c.r, _c.g, _c.b, 0, 0, 0, 0, 0, 0]), nrm: new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0]) });
    }
    return this;
  }
  // a hill line: a filled polygon from y0 up to each height
  ridge(x0, step, hs, z, y0, c, top) {
    const a = new Color(c), b = new Color(top || c);
    for (let i = 0; i < hs.length - 1; i++) { const x = x0 + i * step, X = x + step, h = hs[i], H = hs[i + 1]; this.parts.lit.push({ pos: new Float32Array([x, y0, z, X, y0, z, X, H, z, x, y0, z, X, H, z, x, h, z]), col: new Float32Array([a, a, b, a, b, b].flatMap((q) => [q.r, q.g, q.b])), nrm: new Float32Array(18) }); }
    return this;
  }
  build(o = {}) {
    const group = new Group();
    for (const k in this.parts) {
      const list = this.parts[k]; if (!list.length) continue;
      const mesh = new Mesh(merge(list, k === 'sign'), M[k]);
      if (k === 'solid') { mesh.castShadow = o.cast !== false; mesh.receiveShadow = o.receive !== false; }
      if (k === 'glow') mesh.renderOrder = 5; if (k === 'glass') mesh.renderOrder = 4;
      group.add(mesh);
    }
    return group;
  }
}
function merge(list, uv) {
  let n = 0; for (const p of list) n += p.pos.length;
  const pos = new Float32Array(n), col = new Float32Array(n), nrm = new Float32Array(n), uvs = uv ? new Float32Array(n / 3 * 2) : null;
  let i = 0; for (const p of list) { pos.set(p.pos, i); col.set(p.col, i); nrm.set(p.nrm, i); if (uv) uvs.set(p.uv, i / 3 * 2); i += p.pos.length; }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('color', new BufferAttribute(col, 3)); g.setAttribute('normal', new BufferAttribute(nrm, 3));
  if (uv) g.setAttribute('uv', new BufferAttribute(uvs, 2));
  return g;
}
// one merged thing that can be moved around: kit(k => k.box(...))
export const thing = (fn, o) => { const k = new Kit(); fn(k); return k.build(o); };

// Many small copies of one thing (paper, droplets, turf). set(i, x,y,z, scale, rx,ry,rz)
export function swarm(count, fn, mat = 'solid') {
  const k = new Kit(); fn(k); const src = k.build(); const m0 = src.children[0];
  const mesh = new InstancedMesh(m0.geometry, m0.material, count); mesh.frustumCulled = false;
  mesh.castShadow = m0.castShadow; mesh.receiveShadow = m0.receiveShadow; mesh.renderOrder = m0.renderOrder;
  const e = new Euler(), q = new Quaternion(), p = new Vector3(), s = new Vector3(), m = new Matrix4();
  mesh.put = (i, x, y, z, sc = 1, rx = 0, ry = 0, rz = 0, sy = sc, sz = sc) => { m.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s.set(sc, sy, sz)); mesh.setMatrixAt(i, m); };
  mesh.hide = (i) => { m.makeScale(0, 0, 0); mesh.setMatrixAt(i, m); };
  mesh.done = () => { mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; };
  for (let i = 0; i < count; i++) mesh.hide(i);
  return mesh;
}

// piecewise timeline: tl(t, [[0, 1], [4, 1], [5, 0]]) holds its ends; ease between points
export function tl(t, p, e = true) { if (t <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (t < p[i][0]) { const u = (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return mix(p[i - 1][1], p[i][1], e ? u * u * (3 - 2 * u) : u); } return p[p.length - 1][1]; }
export const inside = (t, list, r = .35) => { let v = 0; for (const [a, b] of list) v = Math.max(v, Math.min(smooth(a, a + r, t), 1 - smooth(b - r, b, t))); return v; };

// ---- props shared by several streets -------------------------------------------------------------
export function sedan(k, c = '#9aa2ab') { // the company car. Everyone has one. No badge.
  k.box(0, .3, 0, 1.74, .42, 4.4, c); k.tap(0, .7, 0, 1.72, .16, 4.36, c, .95); k.tap(0, .84, -.22, 1.56, .5, 2.5, '#141820', .74); k.box(0, 1.31, -.25, 1.12, .045, 1.72, c);
  for (const s of [-1, 1]) { k.box(s * .55, .84, -.25, .06, .5, .09, c, { rz: s * 14 }); for (const z of [-1.4, 1.42]) k.cyl(s * .78, .33, z, .32, .2, '#101114', { rz: 90, n: 10 }), k.cyl(s * .89, .33, z, .17, .02, '#a9b0b6', { rz: 90, n: 6 }); }
  k.box(-.11, .5, 2.2, .17, .18, .05, '#1a1c20'); k.box(.11, .5, 2.2, .17, .18, .05, '#1a1c20'); k.box(0, .22, 2.2, 1.6, .1, .1, '#23262b'); k.box(0, .22, -2.2, 1.6, .12, .1, '#23262b');
}
export function sedanLamps(k, g = 3) { for (const s of [-1, 1]) for (const x of [.44, .66]) k.box(s * x, .52, 2.22, .16, .14, .04, ['#fff3d0', g], { m: 'lit' }), k.box(s * x, .56, -2.21, .2, .13, .04, ['#ff8a4a', g * .7], { m: 'lit' }); }
export function rabbit(k, c = '#e9e0c0') { // small, square, open, with the hoop
  k.box(0, .3, 0, 1.6, .5, 3.7, c); k.tap(0, .78, 1.15, 1.56, .12, 1.36, c, .93); k.box(0, .78, -1.45, 1.54, .13, .8, c);
  k.box(0, .8, .0, 1.5, .03, 2.0, '#2a2420'); k.box(0, .76, .1, 1.3, .12, .5, '#5a4636'); k.box(0, .8, -.18, 1.3, .52, .13, '#6b5340', { rx: -9 }); k.box(0, .8, -.98, 1.3, .46, .14, '#6b5340', { rx: -9 });
  for (const s of [-1, 1]) { k.box(s * .75, .8, -.05, .07, .16, 2.1, c); k.box(s * .72, .85, .6, .05, .62, .05, '#22242a', { rx: -30 }); k.box(s * .7, .85, -.42, .07, .72, .09, c); for (const z of [-1.18, 1.2]) k.cyl(s * .72, .3, z, .3, .18, '#121316', { rz: 90, n: 10 }), k.cyl(s * .82, .3, z, .16, .02, '#c9c6ba', { rz: 90, n: 6 }); }
  k.box(0, 1.5, -.42, 1.46, .08, .09, c); k.box(0, 1.38, .44, 1.46, .05, .05, '#22242a'); k.quad(0, 1.14, .6, 1.4, .56, '#a9c4cc', { rx: -30, m: 'glass' });
  k.box(0, .46, 1.86, 1.3, .2, .03, '#1d1f24'); k.box(0, .24, 1.88, 1.6, .12, .1, '#26282d'); k.box(0, .24, -1.88, 1.6, .12, .1, '#26282d'); k.tap(0, .9, -1.42, 1.42, .3, .66, '#4a4038', .9);
}
export function rabbitLamps(k, g = 3) { for (const s of [-1, 1]) k.cyl(s * .5, .56, 1.88, .12, .03, ['#fff3d0', g], { rx: 90, n: 10, m: 'lit' }), k.box(s * .58, .56, -1.86, .26, .16, .03, ['#ff8a4a', g * .5], { m: 'lit' }); }
export function lamp(k, x, z, h, c, g = .5, arm = 0, r = 2.6) {
  k.cyl(x, 0, z, .07, h, '#3a3d42', { r2: .045, n: 6 }); k.box(x + arm / 2, h, z, Math.abs(arm) + .1, .06, .06, '#3a3d42'); k.box(x + arm, h - .06, z, .5, .1, .24, '#3a3d42');
  k.box(x + arm, h - .1, z, .42, .05, .2, [c, 7], { m: 'lit' }); k.cone(x + arm, 0, z, r, h - .08, c, .17 * g * 2); k.pool(x + arm, z, r * 1.15, c, .2 * g * 2);
}
export function checker(k, x0, z0, nx, nz, s, a, b, y = 0) { for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) k.box(x0 + (i + .5) * s, y - .05, z0 + (j + .5) * s, s * .985, .05, s * .985, (i + j) % 2 ? a : b); }
