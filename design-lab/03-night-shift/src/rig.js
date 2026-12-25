// The cast. One jointed figure, many wardrobes, no faces. Every pose is a pure function of tape time.
import { Group, Mesh } from 'three';
import { D, Kit, clamp, hash, mix, smooth } from './kit.js';

const SKIN = '#c99b7a', SKIN2 = '#a8764f', INK = '#14151a', WHITE = '#e9e6dc';

// h height, sh shoulder width, top/leg/shoe colours, hair, then extras drawn by name
const CAST = {
  dick:      { h: 2.06, sh: .47, top: '#59657a', leg: '#4d586b', hair: 'short', hc: '#241a12', shirt: 1 },
  dickMask:  { h: 2.06, sh: .47, top: '#20242c', leg: '#30353f', extra: ['pom'], pomc: '#e8e2d0' },
  dickCoat:  { h: 2.06, sh: .5, top: '#b79c6c', leg: '#3a3a40', hair: 'short', hc: '#241a12', extra: ['trench', 'fedora', 'scram'] },
  dickSod:   { h: 2.06, sh: .47, top: '#2c3a33', leg: '#3b3a34', extra: ['beanie', 'lamp'] },
  cher:      { h: 2.06, sh: .42, top: '#9fb8c4', leg: '#c99b7a', sleeve: SKIN, extra: ['cher'], shoe: '#cfd8dc' },
  dickWig:   { h: 2.06, sh: .47, top: '#59657a', leg: '#4d586b', shirt: 1, extra: ['wig'] },
  dickTowel: { h: 2.06, sh: .46, top: SKIN, leg: SKIN, sleeve: SKIN, hair: 'short', hc: '#241a12', extra: ['towel', 'cap'], shoe: SKIN },
  jane:      { h: 1.66, sh: .37, top: '#e6e0d2', leg: '#3f3a4a', hair: 'bob', hc: '#a9743f', extra: ['skirt'] },
  janeMask:  { h: 1.66, sh: .37, top: '#20242c', leg: '#30353f', extra: ['pom'], pomc: '#d9a04a' },
  janeCoat:  { h: 1.66, sh: .4, top: '#b79c6c', leg: '#3a3a40', hair: 'bob', hc: '#a9743f', extra: ['trench', 'fedora', 'scram'] },
  janeSod:   { h: 1.66, sh: .37, top: '#e6e0d2', leg: '#3b3a34', extra: ['beanie'] },
  sonny:     { h: 1.66, sh: .42, top: '#8a5a33', leg: '#6a4a78', hair: 'bowl', hc: '#2a1c12', extra: ['fur', 'tache', 'flare'] },
  oz:        { h: 1.8, sh: .52, girth: 1.25, top: '#59657a', leg: '#4d586b', hair: 'short', hc: '#6b5a48', shirt: 1 },
  ozRob:     { h: 1.8, sh: .52, girth: 1.25, top: '#7d8f4e', leg: '#7d8f4e', extra: ['bagHead', 'stripe'] },
  debRob:    { h: 1.68, sh: .4, girth: 1.1, top: '#a8587a', leg: '#a8587a', extra: ['bagHead', 'stripe'] },
  suit:      { h: 1.86, sh: .46, top: '#59657a', leg: '#4d586b', hair: 'short', hc: '#2a221c', shirt: 1 },
  jack:      { h: 1.88, sh: .54, girth: 1.12, top: '#23252e', leg: '#23252e', hair: 'short', hc: '#1c1917', shirt: 1 },
  frank:     { h: 1.78, sh: .47, girth: 1.18, top: '#6d6152', leg: '#4c463e', hair: 'bald', hc: '#8d8478', shirt: 2 },
  mower:     { h: 1.8, sh: .5, girth: 1.1, top: '#7f9a4c', leg: '#54704a', extra: ['cap'], capc: '#e3dfc8' },
  clerk:     { h: 1.78, sh: .43, top: '#d8dcd0', leg: '#454a55', hair: 'short', hc: '#1d1712', extra: ['apron'], apc: '#4b7d5e' },
  lady:      { h: 1.5, sh: .4, girth: 1.2, top: '#8f7fa8', leg: '#6d6480', hair: 'bun', hc: '#e4e2dc', extra: ['skirt', 'longcoat'] },
  hippie:    { h: 1.84, sh: .42, top: '#b87f3a', leg: '#5a6a8c', hair: 'long', hc: '#8a5a2c' },
  barista:   { h: 1.72, sh: .4, top: '#e2ddcf', leg: '#2f2d30', hair: 'bun', hc: '#3a2416', extra: ['apron'], apc: '#3d2c22' },
  manA:      { h: 1.8, sh: .47, top: '#8a8f96', leg: '#50545c', hair: 'short', hc: '#3d2f22', skin: SKIN2 },
  manB:      { h: 1.72, sh: .48, girth: 1.3, top: '#6f7f8e', leg: '#40444d', hair: 'bald', hc: '#4a3b2e' },
  womA:      { h: 1.68, sh: .38, top: '#b7b1a0', leg: '#4a4550', hair: 'bob', hc: '#2a1a12', extra: ['skirt'] },
  womB:      { h: 1.62, sh: .39, top: '#7c8c84', leg: '#565b63', hair: 'long', hc: '#4a2f1c', skin: SKIN2 },
  polish:    { h: 1.64, sh: .41, girth: 1.12, top: '#9aa6b8', leg: '#7a8598', hair: 'bun', hc: '#241712', extra: ['apron'], apc: '#d6d9dc', skin: SKIN2 },
  guard:     { h: 1.76, sh: .5, girth: 1.3, top: '#7c86a0', leg: '#2b2f3d', hair: 'none', extra: ['cop'], copc: '#2b2f3d' },
  cop:       { h: 1.84, sh: .5, girth: 1.1, top: '#2b3246', leg: '#22273a', hair: 'none', extra: ['cop'], copc: '#1d2233' },
  billy:     { h: 1.22, sh: .32, top: '#d9a04a', leg: '#55607a', hair: 'bowl', hc: '#4a2f1c' },
  golfer:    { h: 1.78, sh: .47, girth: 1.15, top: '#d9d3b8', leg: '#a89a78', hair: 'none', extra: ['cap'], capc: '#f0ece0' },
  keeper:    { h: 1.78, sh: .48, top: '#5c5a4a', leg: '#45443a', hair: 'none', extra: ['cap'], capc: '#77735c' },
};

const EXTRA = {
  pom: { head: (k, H, s) => { k.ball(0, H * .5, 0, H * .56, '#2b3140', { sx: .92, sz: .98 }); k.box(0, H * .5, H * .38, H * .62, H * .17, H * .2, SKIN); k.cyl(0, H * .7, 0, H * .55, H * .16, '#454d63', { r2: H * .52 }); k.ball(0, H * 1.18, 0, H * .24, s.pomc, { n: 6 }); } },
  beanie: { head: (k, H) => { k.ball(0, H * .62, -.01, H * .5, '#20242c', { sy: .82, sz: 1.06 }); k.cyl(0, H * .56, 0, H * .52, H * .16, '#343a48'); } },
  lamp: { head: (k, H) => { k.cyl(0, H * .62, H * .5, .05, .05, ['#fff6d8', 5], { rx: 90, n: 6, m: 'lit' }); k.cone(0, H * .1 - 1.6, H * .5 + 1.3, .55, 2.4, '#fff0c8', .16, { rx: -52, neck: .05 }); } },
  fedora: { head: (k, H) => { k.cyl(0, H * .74, 0, H * .92, H * .07, '#5b4a36', { n: 10 }); k.cyl(0, H * .8, 0, H * .54, H * .42, '#6a563e', { r2: H * .44 }); k.cyl(0, H * .8, 0, H * .55, H * .1, INK, { r2: H * .54 }); k.box(0, H * .44, H * .43, H * .82, H * .17, H * .1, INK); } },
  cap: { head: (k, H, s) => { k.ball(0, H * .66, 0, H * .52, s.capc || '#bfe0d8', { sy: .72 }); if (s.capc) k.box(0, H * .64, H * .55, H * .72, H * .06, H * .5, s.capc); else k.cyl(0, H * .58, 0, H * .56, H * .1, '#9cc4ba'); } },
  cop: { head: (k, H, s) => { k.cyl(0, H * .68, 0, H * .5, H * .2, s.copc); k.cyl(0, H * .86, 0, H * .52, H * .16, s.copc, { r2: H * .68 }); k.box(0, H * .68, H * .52, H * .66, H * .05, H * .36, INK); k.box(0, H * .84, H * .56, H * .14, H * .14, .02, ['#fff', 1.3], { m: 'lit' }); } },
  scram: { head: (k, H) => { k.box(0, H * .04, H * .52, H * .36, H * .3, H * .2, '#22252b'); k.box(H * .08, H * .16, H * .64, .035, .035, .02, ['#9dffb0', 4], { m: 'lit' }); } },
  bagHead: { head: (k, H) => { k.tap(0, -.02, 0, H * 1.02, H * 1.22, H * .92, '#c4a473', 1.04); k.box(-H * .2, H * .5, H * .47, H * .16, H * .14, .02, INK); k.box(H * .2, H * .5, H * .47, H * .16, H * .14, .02, INK); } },
  tache: { head: (k, H) => { k.box(0, H * .22, H * .47, H * .62, H * .15, H * .14, '#1c120b'); k.box(-H * .3, H * .1, H * .45, H * .12, H * .2, H * .12, '#1c120b'); k.box(H * .3, H * .1, H * .45, H * .12, H * .2, H * .12, '#1c120b'); } },
  trench: { hips: (k, s, L) => { k.tap(0, -L * .62, 0, s.sh * 1.3, L * .68, .42, '#a98f61', .66); k.box(0, -.02, 0, s.sh * .86, .07, .3, '#6e5a38'); }, torso: (k, s, T) => { k.box(0, T * .82, .1, s.sh * .7, .1, .16, '#c9b083'); k.box(0, T * .1, .15, .02, T * .6, .02, '#6e5a38'); } },
  longcoat: { hips: (k, s, L) => k.tap(0, -L * .72, 0, s.sh * 1.35, L * .8, .46, '#8f7fa8', .72) },
  skirt: { hips: (k, s, L) => k.tap(0, -L * .5, 0, s.sh * 1.06, L * .56, .3, s.leg, .82) },
  apron: { hips: (k, s, L) => k.tap(0, -L * .34, .05, s.sh * .84, L * .42, .24, s.apc, .9), torso: (k, s, T) => k.box(0, 0, .13, s.sh * .6, T * .72, .05, s.apc) },
  stripe: { torso: (k, s, T) => k.box(0, T * .5, 0, s.sh * 1.02, .06, .3, WHITE) },
  towel: { hips: (k, s, L) => k.tap(0, -L * .42, 0, s.sh * .95, L * .52, .32, '#e8e6da', .82) },
  flare: { shin: (k, s, L) => k.tap(0, -L * .5, .01, .25, L * .4, .27, s.leg, .55) },
  fur: { torso: (k, s, T) => { for (let i = 0; i < 46; i++) { const a = hash(i) * 6.283, y = T * (.02 + hash(i + 50) * .86), w = s.sh * (.36 + y / T * .16); k.box(Math.cos(a) * w, y, Math.sin(a) * .16, .11, .1, .1, i % 3 ? '#a9793f' : '#d8b074', { rx: hash(i + 9) * 90, rz: hash(i + 5) * 90 }); } } },
  cher: {
    head: (k, H) => {
      k.ball(0, H * .92, -.03, H * .62, '#08080c', { sy: 1.35, sx: .98 }); k.tap(0, -.92, -.13, .44, 1.2, .13, '#08080c', 1.0);
      k.box(-H * .5, -.42, .02, .1, .84, .17, '#0b0b10'); k.box(H * .5, -.42, .02, .1, .84, .17, '#0b0b10'); k.box(0, H * .86, H * .42, H * .7, .03, .04, ['#fff2c4', 2.2], { m: 'lit' });
    },
    hips: (k, s, L) => { k.tap(0, -L * .93, 0, .56, L * .98, .44, '#8fb2c2', .6); glitter(k, 44, .27, L, .22); },
    torso: (k, s, T) => { k.tap(0, 0, 0, .3, T * .84, .23, '#a9c6d2', 1.2); for (let i = 0; i < 16; i++) k.box((hash(i) - .5) * .32, hash(i + 7) * T * .8, .135, .032, .032, .01, ['#ffffff', 2 + hash(i + 3) * 3], { m: 'lit' }); },
  },
};
function glitter(k, n, w, L, d) { for (let i = 0; i < n; i++) { const a = hash(i) * 3.6 - .25, y = -hash(i + 40) * L * .92, f = .62 + -y / L * .42; k.box(Math.cos(a) * w * f, y, Math.sin(a) * d * f + .01, .035, .035, .02, ['#ffffff', 1.4 + hash(i + 8) * 3.4], { m: 'lit' }); } }

const HAIR = {
  short: (k, H, c) => { k.ball(0, H * .66, -.02, H * .5, c, { sy: .74, sz: 1.06 }); k.box(0, H * .3, -H * .34, H * .8, H * .4, H * .3, c); },
  bob: (k, H, c) => { k.ball(0, H * .6, -.02, H * .58, c, { sy: .84 }); k.tap(0, H * .02, -.05, H * 1.24, H * .62, H * .86, c, .92); },
  bowl: (k, H, c) => { k.ball(0, H * .62, 0, H * .6, c, { sy: .8 }); k.cyl(0, H * .3, -.03, H * .58, H * .34, c, { r2: H * .6 }); },
  long: (k, H, c) => { k.ball(0, H * .62, -.01, H * .55, c, { sy: .8 }); k.tap(0, -H * .7, -.09, H * 1.1, H * 1.34, H * .5, c, .95); },
  bun: (k, H, c) => { k.ball(0, H * .62, -.02, H * .52, c, { sy: .8 }); k.ball(0, H * 1.02, -.07, H * .26, c, { n: 6 }); },
  bald: (k, H, c) => k.cyl(0, H * .36, -.02, H * .49, H * .2, c),
  none: () => {},
};

EXTRA.wig = { head: EXTRA.cher.head };
const baked = {};
function bake(name) {
  if (baked[name]) return baked[name];
  const s = CAST[name], g = s.girth || 1, skin = s.skin || SKIN, L = s.h * .5, T = s.h * .285, H = Math.max(.34, s.h * .175), sl = s.sleeve || s.top, ex = (s.extra || []).map((e) => EXTRA[e]);
  const uA = s.h * .165, fA = s.h * .15, lw = .15 * Math.sqrt(g);
  const part = (fn) => { const k = new Kit(); fn(k); return k.build(); };
  const run = (slot, k, ...a) => ex.forEach((e) => e[slot] && e[slot](k, ...a));
  return baked[name] = {
    s, L, T, H, uA, fA, lw,
    hips: part((k) => { k.tap(0, -.1, 0, s.sh * .72 * g, .2, .25 * g, s.leg, 1); if (s.shirt) k.tap(0, -.2, 0, s.sh * .84 * g, .26, .28 * g, s.top, .92); run('hips', k, s, L); }),
    torso: part((k) => {
      k.tap(0, 0, 0, s.sh * .74 * g, T, .24 * g, s.top, 1 + .36 / g); k.box(0, T - .05, 0, s.sh * .98, .09, .2, s.top);
      if (s.shirt) { const z = .125 * g + .03; k.tap(0, T * .28, z, .03, T * .74, .05, WHITE, 7); if (s.shirt === 1) k.box(0, T * .3, z + .03, .055, T * .66, .02, '#7a3b34'); else k.box(.03, T * .12, z + .03, .055, T * .6, .02, '#5a4a30', { rz: 16 }); }
      k.cyl(0, T, 0, .07, .1, skin); run('torso', k, s, T);
    }),
    head: part((k) => {
      if (!ex.includes(EXTRA.pom) && !ex.includes(EXTRA.bagHead)) { k.ball(0, H * .5, 0, H * .5, skin, { sx: .86, sz: .92 }); k.box(0, H * .34, H * .46, H * .13, H * .2, H * .16, skin); }
      (HAIR[s.hair || 'none'])(k, H, s.hc); run('head', k, H, s);
    }),
    uarm: part((k) => { k.ball(0, 0, 0, lw * .56, sl, { n: 6 }); k.cyl(0, -uA, 0, lw * .42, uA, sl, { r2: lw * .52, n: 6 }); }),
    farm: part((k) => { k.cyl(0, -fA, 0, lw * .36, fA, sl, { r2: lw * .43, n: 6 }); if (s.shirt) k.cyl(0, -fA - .01, 0, lw * .4, .04, WHITE, { n: 6 }); k.ball(0, -fA - .05, 0, .068, skin, { n: 6, sy: 1.25 }); }),
    thigh: part((k) => k.cyl(0, -L * .5, 0, lw * .5, L * .5, s.leg, { r2: lw * .64, n: 6 })),
    shin: part((k) => { k.ball(0, 0, 0, lw * .5, s.leg, { n: 6 }); k.cyl(0, -L * .47, 0, lw * .4, L * .47, s.leg, { r2: lw * .5, n: 6 }); k.box(0, -L * .5, .055, .12, .075, .29, s.shoe || INK); run('shin', k, s, L); }),
  };
}
const clone = (g) => { const n = new Group(); for (const m of g.children) { const c = new Mesh(m.geometry, m.material); c.castShadow = m.castShadow; c.receiveShadow = m.receiveShadow; c.renderOrder = m.renderOrder; n.add(c); } return n; };

// ---- things they carry ---------------------------------------------------------------------------
const PROPS = {
  gun: ['R', (k) => { k.box(0, -.09, .12, .07, .1, .34, ['#7dff9a', .9], { m: 'lit' }); k.box(0, -.2, .02, .06, .14, .08, ['#ffb03a', .9], { m: 'lit' }); k.cyl(0, .0, .06, .06, .12, ['#ffcf5a', .9], { m: 'lit', n: 6 }); }],
  gunL: ['L', (k) => { k.box(0, -.09, .12, .06, .09, .3, INK); k.box(0, -.18, .02, .05, .12, .07, INK); }],
  dark: ['R', (k) => { k.box(0, -.09, .12, .06, .09, .3, INK); k.box(0, -.18, .02, .05, .12, .07, INK); }],
  bags: ['C', (k) => { for (const x of [-.19, .19]) { k.tap(x, -.24, .36, .31, .5, .25, '#d9b98a', 1.05); k.ball(x - .06, .28, .34, .09, '#9fc46a', { n: 6 }); k.box(x + .07, .2, .38, .06, .26, .06, '#e8d9b0', { rz: 12 }); } }],
  box: ['C', (k) => { k.box(0, -.16, .4, .56, .32, .38, '#c9a876'); k.box(0, .15, .4, .58, .02, .4, '#8e7146'); k.cyl(.12, .16, .4, .08, .12, '#7a5238'); for (let i = 0; i < 6; i++) k.box(.12 + Math.cos(i) * .06, .26, .4 + Math.sin(i) * .06, .04, .3, .02, '#6fae5a', { rz: Math.cos(i) * 34, rx: Math.sin(i) * 34 }); k.box(-.14, .14, .4, .2, .2, .03, WHITE, { rz: 8 }); }],
  turf: ['C', (k) => { for (let i = 0; i < 3; i++) { k.box(0, -.12 + i * .1, .46, .82, .04, .7, '#4a3524'); k.box(0, -.08 + i * .1, .46, .84, .05, .72, i % 2 ? '#7fbf4e' : '#96cc5c'); } }],
  sod: ['C', (k) => { k.box(0, -.1, .46, .8, .06, .72, '#4a3524'); k.box(0, -.04, .46, .82, .06, .74, '#8ac556'); }],
  telly: ['C', (k) => { k.box(0, -.24, .42, .78, .58, .46, '#4a4440'); k.box(-.06, -.17, .66, .56, .44, .02, '#a9c4c0'); k.box(.3, -.1, .66, .07, .07, .03, '#d9c27a'); k.cyl(.0, .34, .4, .012, .34, '#8d97a0', { rz: 24, n: 4 }); k.cyl(.0, .34, .4, .012, .34, '#8d97a0', { rz: -24, n: 4 }); }],
  roll: ['C', (k) => { k.cyl(-.6, .34, .02, .24, 1.2, '#4a3524', { rz: -90, n: 10 }); k.cyl(-.62, .34, .02, .2, 1.24, '#86bf52', { rz: -90, n: 10 }); }],
  clip: ['L', (k) => { k.box(0, -.1, .1, .28, .02, .38, '#7a5a34', { rx: -20 }); k.box(0, -.08, .1, .24, .02, .32, WHITE, { rx: -20 }); }],
  bottle: ['R', (k) => { k.cyl(0, -.16, .05, .05, .24, '#5a7a3a', { n: 6 }); k.cyl(0, .08, .05, .02, .12, '#5a7a3a', { n: 6 }); }],
  cup: ['R', (k) => { k.cyl(0, -.1, .06, .045, .15, '#f2efe4', { r2: .06, n: 7 }); k.cyl(0, .04, .06, .064, .02, '#6b4a30', { n: 7 }); }],
  case: ['R', (k) => k.box(0, -.52, 0, .12, .36, .5, '#3a2a1c')],
  caseL: ['L', (k) => k.box(0, -.52, 0, .12, .36, .5, '#3a2a1c')],
  cooler: ['C', (k) => { k.cyl(0, .28, .2, .17, .46, '#8fd0ee', { n: 10, rz: 90 }); }],
  spade: ['R', (k) => { k.cyl(0, -.7, .04, .022, 1.2, '#9a7a4c', { n: 5 }); k.box(0, -.98, .04, .24, .3, .03, '#b9c0c4'); }],
  torch: ['R', (k) => { k.cyl(0, -.1, .1, .05, .28, INK, { rx: 90, n: 6 }); k.cone(0, -.1, 1.7, .7, 3, '#fff0c8', .22, { rx: -90, neck: .06 }); }],
  mop: ['R', (k) => { k.cyl(0, -.86, .06, .02, 1.7, '#c9b27a', { n: 5, rx: -14 }); k.box(0, -.95, .28, .42, .12, .2, '#d9d6c8'); }],
  mag: ['R', (k) => { k.box(-.12, -.06, .1, .22, .3, .015, '#e2d7b4', { rx: -50, ry: 12 }); k.box(.1, -.06, .1, .22, .3, .015, '#d6c79a', { rx: -50, ry: -12 }); }],
  keys: ['R', (k) => { k.box(0, -.1, .06, .05, .1, .04, INK); k.box(0, -.05, .1, .03, .03, .02, ['#ff9a5a', 5], { m: 'lit' }); }],
  sponge: ['R', (k) => { k.box(0, -.12, .05, .14, .1, .1, '#ffe08a'); k.cyl(0, -.1, -.1, .02, .5, '#c9a876', { n: 5, rx: 90 }); }],
  club: ['R', (k) => { k.cyl(-.12, -.92, .1, .014, .95, '#d8dcdf', { n: 5, rz: -4 }); k.box(-.14, -.96, .14, .05, .06, .16, '#d8dcdf'); }],
  form: ['R', (k) => k.box(0, -.12, .1, .24, .01, .32, ['#fffbe8', 1.15], { rx: -40, m: 'lit' })],
  pen: ['R', (k) => k.cyl(0, -.12, .05, .012, .18, INK, { n: 5, rx: 30 })],
  tray: ['L', (k) => { k.box(0, -.06, .14, .44, .025, .34, '#8a6a42'); for (let i = 0; i < 5; i++) k.box(-.15 + i * .075, -.03, .1 + (i % 2) * .08, .1, .045, .07, i % 2 ? '#3a2a1c' : '#6b4a30'); }],
  sack: ['L', (k) => { k.ball(0, -.34, 0, .2, '#cfc3a2', { n: 7, sy: 1.15 }); k.cyl(0, -.14, 0, .05, .1, '#cfc3a2', { n: 6, r2: .1 }); }],
  gnome: ['C', (k) => { k.cyl(0, -.12, .32, .11, .24, '#5a7aa8', { n: 7 }); k.ball(0, .18, .32, .09, SKIN, { n: 6 }); k.cyl(0, .22, .32, .1, .28, '#e07a4a', { r2: .01, n: 7 }); }],
  glassp: ['C', (k) => { k.cyl(0, -.18, .4, .1, .16, '#ff9ae0', { n: 8, m: 'glass' }); k.cyl(0, -.04, .4, .04, .6, ['#ffb0ea', .8], { n: 7, m: 'lit' }); }],
  hand: ['C', (k) => { const c = '#33200f'; k.box(.05, -.05, .15, .17, .18, .02, c); for (let i = 0; i < 4; i++) k.box(-.02 + i * .05, .13, .15, .036, .16, .02, c, { rz: 10 - i * 7 }); k.box(.17, .02, .15, .11, .04, .02, c, { rz: 30 }); }],
  suds: ['C', (k) => { for (let i = 0; i < 9; i++) k.ball((hash(i) - .5) * .44, hash(i + 4) * .55 - .2, .14 + hash(i + 2) * .06, .05 + hash(i + 6) * .05, '#ffffff', { n: 5 }); }],
};

// ---- poses ---------------------------------------------------------------------------------------
// degrees. al/ar: [forward, out, elbow, inward]. ll/lr: [forward, out, knee]. px lean, ry twist, rz tilt, h: head [nod, turn, tilt], sq squat, y hip offset (m), pitch whole body
const s1 = Math.sin;
export const POSES = {
  stand: (t, a) => ({ px: s1(t * 1.3 + a.seed) * 1.5, al: [s1(t * 1.1 + a.seed) * 3, 6, 8], ar: [s1(t * 1.2 + a.seed) * 3, 6, 8], h: [0, s1(t * .7 + a.seed) * 12, 0] }),
  walk: () => ({}),
  sneak: (t) => ({ sneak: 1, px: 24, al: [55, 18, 95, 10], ar: [55, 18, 95, 10], h: [-14, s1(t * 4) * 32, 0], sq: 18 }),
  up: (t, a) => ({ al: [168, 16, 14], ar: [168, 16, 14], h: [0, s1(t * 1.4 + a.seed) * 14, 0] }),
  upSip: (t, a) => { const u = smooth(.3, .6, s1(t * 1.6 + a.seed * 3)); return { al: [168, 14, 10], ar: [mix(160, 78, u), 10, mix(16, 128, u), 14 * u], h: [-16 * u, 0, 0] }; },
  aim: (t) => ({ ar: [88, -4, 4], al: [10, 26, 74, 30], px: 4, h: [4, 0, 0], ll: [14, 3, 4], lr: [-12, 3, 4] }),
  aimShy: (t) => ({ ar: [72 + s1(t * 9) * 5, -6, 22], al: [40, 12, 100, 20], px: -6, sq: 8, h: [6, s1(t * 3) * 26, 0] }),
  aim2: (t) => ({ ar: [86, -12, 2, 10], al: [86, -12, 2, 10], px: 8, sq: 14, ry: s1(t * 2) * 12 }),
  look: (t) => ({ al: [4, 8, 10], ar: [4, 8, 10], ry: s1(t * 2.2) * 16, h: [6, s1(t * 2.2) * 58, 0] }),
  lookDown: () => ({ al: [2, 10, 10], ar: [2, 10, 10], px: 10, h: [42, 0, 0] }),
  lookUp: () => ({ al: [2, 10, 10], ar: [2, 10, 10], px: -8, h: [-46, 0, 0] }),
  watch: () => ({ al: [58, 4, 96, 34], ar: [2, 6, 8], h: [34, 14, 0], px: 4 }),
  carry: () => ({ al: [34, 8, 66, 16], ar: [34, 8, 66, 16], px: -7 }),
  offer: () => ({ al: [52, 6, 28, 10], ar: [52, 6, 28, 10], px: 14, h: [10, 0, 0] }),
  shoulderL: () => ({ al: [150, 22, 78, 24], ar: [6, 10, 12], rz: 6 }),
  door: () => ({ ar: [84, 34, 6], al: [30, 42, 24], px: 10, h: [8, 24, 0] }),
  doorL: () => ({ al: [84, 34, 6], ar: [30, 42, 24], px: 10, h: [8, -24, 0] }),
  pull: (t) => ({ al: [74, -4, 10 + 14 * s1(t * 14)], ar: [74, -4, 10 + 14 * s1(t * 14)], px: -16 + 7 * s1(t * 14), ll: [22, 4, 14], lr: [-6, 4, 14], sq: 10 }),
  push: () => ({ al: [84, -4, 18], ar: [84, -4, 18], px: 26, ll: [30, 2, 30], lr: [-26, 2, 6] }),
  point: () => ({ ar: [92, 0, 2], al: [4, 8, 14], px: 4, h: [4, 0, 0] }),
  pointL: () => ({ al: [92, 6, 2], ar: [4, 8, 14], px: 4, h: [4, 0, 0] }),
  wave: (t) => ({ ar: [160, 18 + 22 * s1(t * 11), 26], al: [4, 8, 10], h: [0, 0, 6] }),
  shrug: () => ({ al: [16, 34, 98, -58], ar: [16, 34, 98, -58], h: [4, 0, 16], y: .02 }),
  sorry: () => ({ al: [46, 0, 94, 34], ar: [46, 0, 94, 34], px: 22, h: [24, 0, 0] }),
  hips: () => ({ al: [-14, 44, 96, 52], ar: [-14, 44, 96, 52], px: -3 }),
  clap: (t) => ({ al: [66, 0, 44, 20 + 14 * s1(t * 22)], ar: [66, 0, 44, 20 + 14 * s1(t * 22)] }),
  arms: () => ({ al: [36, 14, 104, 56], ar: [30, 14, 104, 56], px: -4 }),
  phone: () => ({ ar: [70, 18, 142, 20], al: [6, 8, 14], h: [0, 0, -10] }),
  read: (t, a) => ({ ar: [42, 0, 74, 20], al: [42, 0, 74, 20], h: [32, s1(t * .9 + a.seed) * 6, 0], px: 5 }),
  drink: (t, a) => { const u = smooth(-.1, .5, s1(t * 1.15 + a.seed)); return { ar: [mix(20, 82, u), 8, mix(40, 126, u), 18], al: [4, 8, 10], h: [-26 * u, 0, 0], px: -5 * u }; },
  drunk: (t) => { const u = smooth(.2, .7, s1(t * .9)); return { rz: s1(t * 1.3) * 9, px: 7 + s1(t * .8) * 6, ar: [mix(14, 84, u), 10, mix(36, 128, u), 18], al: [s1(t * 1.6) * 18, 20, 20], h: [mix(16, -24, u), s1(t) * 14, s1(t * 1.3) * 10], sq: 6 }; },
  slump: (t) => ({ seat: .06, px: 18 + s1(t * 1.2) * 2, ll: [78, 10, 12], lr: [70, 14, 4], al: [10, 22, 22], ar: [18, 26, 20], h: [36 + s1(t * 1.2) * 3, 10, 14] }),
  sit: (t, a) => ({ seat: .5, ll: [86, 5, 86], lr: [86, 5, 86], al: [28, 4, 44, 10], ar: [28, 4, 44, 10], h: [6, s1(t * .8 + a.seed) * 22, 0] }),
  sitStep: (t, a) => ({ seat: .32, ll: [104, 6, 92], lr: [96, 6, 84], px: 14, al: [54, 2, 40, 22], ar: [54, 2, 40, 22], h: [8, s1(t * .9 + a.seed * 4) * 26, 0] }),
  sitWatch: (t, a) => ({ seat: .32, ll: [104, 6, 92], lr: [96, 6, 84], px: 10, al: [60, 2, 96, 34], ar: [54, 2, 40, 22], h: [36, 14, 0] }),
  sitSleep: (t, a) => ({ seat: .5, ll: [80, 8, 76], lr: [84, 10, 80], px: 6 + s1(t * 1.4 + a.seed) * 3, al: [26, 8, 88, 44], ar: [22, 8, 88, 44], h: [44 + s1(t * 1.4 + a.seed) * 4, 0, 12] }),
  sitWrite: (t) => ({ seat: .5, ll: [86, 5, 86], lr: [86, 5, 86], px: 16, ar: [44 + 3 * s1(t * 13), 2, 52, 10 + 9 * s1(t * 4.1)], al: [46, 6, 58, 24], h: [30, 0, 8] }),
  write: (t) => ({ px: 14, ar: [44 + 3 * s1(t * 14), 2, 54, 6 + 10 * s1(t * 5)], al: [40, 10, 64, 26], h: [28, 0, 6] }),
  drive: () => ({ seat: .3, ll: [78, 4, 50], lr: [78, 4, 50], al: [64, 4, 14], ar: [64, 4, 14] }),
  ride: (t) => ({ seat: .3, ll: [80, 4, 56], lr: [80, 4, 56], al: [20, 38, 70], ar: [30, 4, 40], h: [-6, s1(t * 1.6) * 18, 0] }),
  driveSing: (t) => ({ seat: .3, ll: [78, 4, 50], lr: [78, 4, 50], ar: [64, 4, 14], al: [150 + 16 * s1(t * 6), 30, 20], px: -6, ry: 8 * s1(t * 6), h: [-20, 10 * s1(t * 3), 8 * s1(t * 6)] }),
  drive1: () => ({ seat: .3, ll: [78, 4, 50], lr: [78, 4, 50], ar: [64, 4, 14], al: [150, 10, 96, 20], px: 4, h: [4, 30, 0] }),
  rideLook: (t) => ({ seat: .3, ll: [80, 4, 56], lr: [80, 4, 56], al: [96, 40, 40], ar: [30, 4, 40], ry: 40, h: [-4, 60, 0] }),
  joy: (t) => ({ seat: .16, ll: [70, 6, 60], lr: [70, 6, 60], al: [166, 22 + 12 * s1(t * 9), 10], ar: [166, 22 + 12 * s1(t * 9 + 1), 10], h: [-14, 0, 0] }),
  crouch: (t) => ({ sq: 62, px: 36, al: [62, 6, 20, 8], ar: [62, 6, 20, 8], h: [-4, 0, 0] }),
  work: (t) => ({ sq: 58, px: 44 + 6 * s1(t * 8), al: [66 + 12 * s1(t * 8), 6, 24, 8], ar: [66 + 12 * s1(t * 8 + .6), 6, 24, 8], h: [4, 0, 0] }),
  dig: (t) => { const u = s1(t * 7); return { px: 24 + 12 * u, sq: 16 + 8 * u, ar: [48 + 14 * u, 2, 34, 12], al: [58 + 10 * u, 6, 26, 26], h: [16, 0, 0] }; },
  kneel: () => ({ kn: 1, px: 8, al: [34, 6, 40, 12], ar: [34, 6, 40, 12], h: [22, 0, 0] }),
  pat: (t) => ({ kn: 1, px: 42, al: [58, 6, 14], ar: [58 + 16 * Math.max(0, s1(t * 13)), 6, 10], h: [10, 0, 0] }),
  pray: () => ({ kn: 1, px: 4, al: [54, 0, 104, 40], ar: [54, 0, 104, 40], h: [-34, 0, 0] }),
  scrub: (t) => ({ ar: [128, 26, 124 + 16 * s1(t * 10), 22], al: [150, 30, 60 + 8 * s1(t * 10)], ry: 14 * s1(t * 5), rz: 6 * s1(t * 5), h: [-16, 0, 8] }),
  scrub2: (t) => ({ al: [60, 14, 116 + 18 * s1(t * 11), 38], ar: [166, 20, 20], ry: -14 * s1(t * 5.5), h: [-24, 0, -6] }),
  mop: (t) => ({ ar: [34 + 10 * s1(t * 4), 6, 30, 14], al: [52 + 12 * s1(t * 4), 2, 36, 30], ry: 26 * s1(t * 4), px: 12, h: [18, 0, 0] }),
  pushcart: () => ({ al: [46, 4, 26], ar: [46, 4, 26], px: 10, h: [8, 0, 0] }),
  flail: (t) => ({ al: [130 + 40 * s1(t * 17), 40, 30], ar: [130 + 40 * s1(t * 17 + 2), 40, 30], px: 12, h: [-8, 0, 0] }),
  reach: () => ({ al: [116, 4, 4], ar: [116, 4, 4], px: 34, h: [-26, 0, 0], ll: [30, 2, 24], lr: [-34, 2, 4] }),
  dive: () => ({ al: [168, 6, 4], ar: [168, 6, 4], pitch: 68, h: [-30, 0, 0], ll: [-6, 4, 10], lr: [-16, 4, 24], y: -.1 }),
  throw: (t) => { const u = (t * 1.4) % 1, w = u < .55 ? smooth(0, .55, u) : 1 - smooth(.55, .8, u); return { al: [mix(40, 172, w), 6, 36], ar: [mix(40, 172, w), 6, 36], px: mix(20, -14, w), h: [6, 0, 0] }; },
  // singing in the elevator, and he has the arms for it
  sing: (t) => {
    const b = t * 2.1, i = Math.floor(b) % 8, u = smooth(0, .45, b % 1), hop = Math.abs(s1(b * Math.PI)) * .05;
    const K = [[[20, 70, 20], [168, 20, 8], -14, 10], [[168, 20, 8], [20, 70, 20], 14, 10], [[92, 86, 0], [92, 86, 0], 0, -16], [[60, 30, 120], [60, 30, 120], 0, 14], [[10, 40, 90], [120, 60, 10], -18, 0], [[120, 60, 10], [10, 40, 90], 18, 0], [[172, 40, 0], [172, 40, 0], 0, -24], [[40, 10, 100], [40, 10, 100], 0, 24]];
    const A = K[(i + 7) % 8], B = K[i], m3 = (a, b2) => a.map((v, j) => mix(v, b2[j], u)), side = mix(A[2], B[2], u);
    return { al: m3(A[0], B[0]), ar: m3(A[1], B[1]), rz: side * .7, ry: side * 1.3, px: mix(A[3], B[3], u) * .6, h: [-14 + mix(A[3], B[3], u) * .4, side, -side * .6], sq: 10 + 8 * s1(b * Math.PI) ** 2, y: hop, ll: [side * .9, 7, Math.max(0, side)], lr: [-side * .9, 7, Math.max(0, -side)] };
  },
  tie: (t) => ({ al: [48, 0, 118, 40], ar: [48, 0, 118 + 6 * s1(t * 9), 40], h: [-12, 0, 0], px: -3 }),
  slumpStand: () => ({ al: [34, 8, 66, 16], ar: [34, 8, 66, 16], px: 12, h: [38, 0, 6], sq: 6 }),
  polite: (t, a) => ({ al: [22, 2, 30, 34], ar: [22, 2, 30, 34], px: -1, h: [-10, s1(t * 1.1 + a.seed) * 7, 0] }),
  stepOffL: () => ({ ll: [44, 26, 64], rz: -8, al: [12, 62, 10], ar: [12, 62, 10], h: [40, 0, 0] }),
  stepOffR: () => ({ lr: [44, 26, 64], rz: 8, al: [12, 62, 10], ar: [12, 62, 10], h: [40, 0, 0] }),
  smoke: (t, a) => { const u = smooth(.0, .5, s1(t * .9 + a.seed)); return { ar: [mix(30, 74, u), 8, mix(50, 128, u), 18], al: [30, 10, 90, 50], h: [-22 * u, 0, 6], px: -4 * u, rz: s1(t * .9) * 3 }; },
  strum: (t) => ({ ar: [34, 10, 84 + 10 * s1(t * 9), 52], al: [40, 40, 78, 20], px: 4, rz: 5 * s1(t * 2.2), h: [14 + 9 * s1(t * 4.5), 12, 0], sq: 5 }),
  speak: (t) => ({ ar: [58 + 12 * s1(t * 6), 24, 74], al: [20, 34, 60], px: 5, h: [2, s1(t * 3) * 14, 0] }),
  stay: () => ({ al: [74, 14, 20], ar: [74, 14, 20], px: 12, sq: 12, h: [6, 0, 0] }),
  fallen: () => ({ pitch: -74, al: [150, 40, 20], ar: [120, 60, 30], ll: [40, 14, 20], lr: [70, 10, 40], y: -.15 }),
  sitSip: (t, a) => { const u = smooth(.2, .7, s1(t * .8 + a.seed * 2)); return { seat: .5, ll: [86, 5, 86], lr: [86, 5, 86], px: 6, ar: [mix(40, 76, u), 8, mix(56, 126, u), 18], al: [40, 10, 60, 24], h: [mix(10, -14, u), s1(t * .5) * 20, 0] }; },
  sitRead: (t) => ({ seat: .5, ll: [86, 5, 86], lr: [86, 5, 86], px: 4, ar: [54, 4, 62, 14], al: [54, 4, 62, 14], h: [22 + s1(t) * 4, 0, 0] }),
  sitUp: (t, a) => ({ seat: .5, ll: [86, 5, 86], lr: [86, 5, 86], al: [166, 14, 14], ar: [166, 14, 14], h: [0, s1(t * 1.4 + a.seed) * 16, 0] }),
  hip: () => ({ al: [166, 14, 14], ar: [166, 14, 14], rz: 24, ll: [0, 14, 0], lr: [0, -8, 0] }),
  tray: () => ({ al: [62, 0, 40, 14], ar: [40, 20, 60], px: 12, h: [12, 0, 0] }),
  nod: () => ({ al: [34, 8, 66, 16], ar: [34, 8, 66, 16], px: 16, h: [20, 0, 0] }),
  throwP: (t) => ({ ar: [mix(20, 150, smooth(0, .3, t % 1)), 20, 20], al: [10, 10, 20], px: 8 }),
  sleep: (t) => ({ px: 58 + s1(t * 1.3) * 2, al: [104, 14, 70, 60], ar: [104, 14, 70, 60], h: [26, 40, 0], sq: 10 }),
  pat2: (t) => ({ ar: [20 + 12 * s1(t * 15), 16, 70, 40 * s1(t * 7)], al: [20 - 12 * s1(t * 15), 16, 70, 40], px: 10, h: [40, 24 * s1(t * 6), 0] }),
  reach2: () => ({ ar: [74, -6, 6, 4], al: [4, 8, 10], px: 6, h: [10, 0, 0] }),
  desk: (t) => ({ px: 82, al: [60, 12, 40], ar: [90, 6, 10], sq: 6, h: [-20, 0, 0] }),
  run2: () => ({}),
  twirl: (t) => ({ al: [120, 50, 20], ar: [120, 50, 20], ry: 24 * s1(t * 5), rz: 10 * s1(t * 5), h: [-20, 0, 10 * s1(t * 5)] }),
  swing: (t) => ({ px: 26, al: [44, -8, 6], ar: [44, -8, 6], sq: 10, ry: 40 * s1(t * 2.4), h: [18, 0, 0] }),
  putt: (t) => { const u = s1(t * 3); return { px: 34, al: [40, -10 + 10 * u, 8], ar: [40, -10 - 10 * u, 8], sq: 12, h: [30, 0, 0] }; },
};

const F = ['y', 'px', 'ry', 'rz', 'h0', 'h1', 'h2', 'al0', 'al1', 'al2', 'al3', 'ar0', 'ar1', 'ar2', 'ar3', 'll0', 'll1', 'll2', 'lr0', 'lr1', 'lr2', 'pitch', 'armed'];
function flat(name, t, a, out, L) {
  const p = (POSES[name] || POSES.stand)(t, a), g = (k, i) => (p[k] ? p[k][i] || 0 : 0);
  let y = p.y || 0, ll = p.ll ? p.ll.slice() : [0, 3, 0], lr = p.lr ? p.lr.slice() : [0, 3, 0];
  if (p.sq) { ll = [ll[0] + p.sq, ll[1], ll[2] + p.sq * 2]; lr = [lr[0] + p.sq, lr[1], lr[2] + p.sq * 2]; y -= L * (1 - Math.cos(p.sq * D)); }
  if (p.kn) { ll = [6, 6, 92]; lr = [2, 6, 92]; y -= L * .47; }
  if (p.seat != null) y = L * p.seat * (a.seatK || 1) - L + (p.seat < .2 ? .14 : 0);
  const v = [y, p.px || 0, p.ry || 0, p.rz || 0, g('h', 0), g('h', 1), g('h', 2), g('al', 0), g('al', 1), g('al', 2), g('al', 3), g('ar', 0), g('ar', 1), g('ar', 2), g('ar', 3), ...ll.map((x) => x || 0), ...lr.map((x) => x || 0), p.pitch || 0, p.al ? 1 : 0];
  for (let i = 0; i < F.length; i++) out[i] = v[i];
  out.seated = p.seat != null || p.kn; out.sneak = p.sneak;
  return out;
}

export class Actor {
  // keys: [t, x, z, pose, { r heading, y, hold, b blend, e ease, run }]  from this key until the next one
  constructor(who, keys, o = {}) {
    const B = this.B = bake(who); this.who = who; this.o = o; this.seed = hash(who.length + keys[0][0] * 3.1 + keys[0][1]) * 6; this.seatK = o.seatK;
    this.k = keys.map(([t, x, z, pose, q = {}]) => ({ t, x, z, pose: pose || 'walk', ...q }));
    const K = this.k; let d = 0, r = K[0].r ?? 0, hold = '', y = 0;
    K.forEach((k, i) => {
      const n = K[i + 1]; k.d = d; k.len = n ? Math.hypot(n.x - k.x, n.z - k.z) : 0; d += k.len; k.move = k.len > .03;
      if (k.r == null) k.r = k.move ? Math.atan2(n.x - k.x, n.z - k.z) / D : r; r = k.r;
      if (k.hold == null) k.hold = hold; hold = k.hold; if (k.y == null) k.y = y; y = k.y;
      k.v = n ? k.len / (n.t - k.t) : 0;
    });
    this.t0 = K[0].t; this.t1 = K[K.length - 1].t;
    const N = (g) => (g ? clone(g) : new Group()), root = this.root = new Group(), tilt = this.tilt = new Group(), hips = this.hips = N(B.hips), torso = this.torso = N(B.torso), head = this.head = N(B.head);
    root.add(tilt); tilt.add(hips); hips.add(torso); torso.add(head); head.position.y = B.T + .07;
    const arm = (sx) => { const u = N(B.uarm), f = N(B.farm); u.position.set(sx * B.s.sh * .52, B.T - .06, 0); f.position.y = -B.uA; f.rotation.order = 'YXZ'; u.add(f); torso.add(u); const hand = new Group(); hand.position.y = -B.fA - .05; f.add(hand); return { u, f, hand }; };
    const leg = (sx) => { const u = N(B.thigh), f = N(B.shin); u.position.set(sx * B.s.sh * .22 * (B.s.girth || 1), 0, 0); f.position.y = -B.L * .5; u.add(f); hips.add(u); return { u, f }; };
    this.aL = arm(1); this.aR = arm(-1); this.lL = leg(1); this.lR = leg(-1);
    const chest = new Group(); chest.position.y = B.T * .5; torso.add(chest);
    this.props = {}; const slot = { R: this.aR.hand, L: this.aL.hand, C: chest };
    for (const k of K) for (const p of k.hold.split(' ')) if (p && !this.props[p]) {
      if (DEV && !PROPS[p]) { console.warn('no prop', p); continue; }
      const kit = new Kit(); PROPS[p][1](kit); const g = this.props[p] = kit.build(); slot[PROPS[p][0]].add(g);
      if (PROPS[p][0] !== 'C' && !/case|sack/.test(p)) g.rotation.x = 90 * D; // tools point out of the fist, luggage hangs from it
    }
    this.a = new Float32Array(F.length); this.b = new Float32Array(F.length);
  }
  at(t, ground) {
    const K = this.k, on = t >= this.t0 && t < this.t1; this.root.visible = on; if (!on) return false;
    let i = 0; while (i < K.length - 2 && t >= K[i + 1].t) i++;
    const k = K[i], n = K[i + 1], pr = K[i - 1]; let u = clamp((t - k.t) / (n.t - k.t)); if (k.e) u = smooth(0, 1, u);
    const x = mix(k.x, n.x, u), z = mix(k.z, n.z, u), w = pr ? smooth(0, k.b || .24, t - k.t) : 1;
    let r = k.r; if (pr) { let dr = ((k.r - pr.r + 540) % 360) - 180; r = pr.r + dr * smooth(0, k.turn || .26, t - k.t); }
    const y = mix(k.y, k.move || n.y !== k.y ? n.y : k.y, u) + (ground ? ground(x, z) : 0);
    this.root.position.set(x, y, z); this.root.rotation.y = r * D; this.x = x; this.z = z;
    const L = this.B.L, a = this.leg(flat(k.pose, t, this, this.a, L), k, u, t);
    if (w < 1) { const b = this.leg(flat(pr.pose, t, this, this.b, L), pr, 1, t); for (let j = 0; j < F.length; j++) a[j] = mix(b[j], a[j], w); }
    this.hips.position.y = L + a[0]; this.tilt.rotation.x = a[21] * D; this.torso.rotation.set(a[1] * D, a[2] * D, a[3] * D); this.head.rotation.set(a[4] * D, a[5] * D, a[6] * D);
    this.aL.u.rotation.set(-a[7] * D, 0, a[8] * D); this.aL.f.rotation.set(-a[9] * D, -a[10] * D, 0);
    this.aR.u.rotation.set(-a[11] * D, 0, -a[12] * D); this.aR.f.rotation.set(-a[13] * D, a[14] * D, 0);
    this.lL.u.rotation.set(-a[15] * D, 0, a[16] * D); this.lL.f.rotation.x = a[17] * D; this.lR.u.rotation.set(-a[18] * D, 0, -a[19] * D); this.lR.f.rotation.x = a[20] * D;
    const h = ' ' + k.hold + ' '; for (const p in this.props) this.props[p].visible = h.includes(' ' + p + ' ');
    return true;
  }
  leg(a, k, u, t) { // walking is a function of the distance covered, so the tape can run backwards
    if (!k.move || a.seated) return a;
    const v = k.v, L = this.B.L, run = smooth(2.9, 4.4, v), d = k.d + k.len * u, cyc = L * mix(1.75, 2.9, run) * (a.sneak ? .9 : 1), ph = d / cyc * 6.2832, A = mix(27, 50, run), Kn = a.sneak ? 96 : mix(46, 88, run), s = Math.sin(ph), c = Math.cos(ph);
    const back = a.sneak ? 26 : 0;
    a[15] = A * s + Math.max(0, c) * (Kn * .34) + back * Math.max(0, c); a[17] = 8 + Kn * Math.max(0, c); a[18] = -A * s + Math.max(0, -c) * (Kn * .34) + back * Math.max(0, -c); a[20] = 8 + Kn * Math.max(0, -c);
    a[0] += -.03 + Math.abs(c) * mix(.045, .1, run); a[2] += s * mix(7, 13, run);
    if (!a[22]) { a[1] += mix(4, 17, run); a[7] = -A * s * .95; a[11] = A * s * .95; a[8] = a[12] = 7; a[9] = a[13] = mix(20, 84, run); a[4] = mix(0, -8, run); } else a[1] += run * 8;
    return a;
  }
}
export { bake };
