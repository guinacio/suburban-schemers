// Bottom row: the head shop, the coffee shop, the seventh green and the people buried next to it.
import { Place } from './stage.js';
import { D, checker, clamp, hash, inside, lamp, mix, sign, smooth, span, swarm, thing, tl, wob } from './kit.js';

const lava = ['#ff7ad0', '#ffb04a', '#8ae0ff', '#c58aff', '#a8ff8a'];
// ================================================================ CAM 7, the head shop
export function headshop() {
  const P = new Place('head shop', -120, 220), k = P.kit;
  k.box(0, -.1, 0, 9, .1, 8, '#5a3a4c'); for (let i = 0; i < 5; i++) k.box(.4, .002 + i * .004, .5, 3.6 - i * .66, .004, 2.5 - i * .46, ['#a8506e', '#e0a05a', '#6a4a8a', '#d97aa0', '#e8d08a'][i], { ry: 4 });
  k.box(0, 0, -2.9, 9, 3.4, .1, '#6d4460'); k.box(-3.6, 0, 0, .1, 3.4, 7, '#5f3b55'); k.box(3.7, 0, -1.4, .1, 3.4, 3, '#5f3b55');
  // tapestry with a sun that has seen things
  k.box(3.62, .9, -1.3, .03, 1.9, 1.9, '#d98a4a'); k.cyl(3.59, 1.85, -1.3, .55, .03, '#f2d06a', { rz: 90, n: 16 }); for (let i = 0; i < 12; i++) k.box(3.58, 1.82 + Math.sin(i * .524) * .74, -1.3 + Math.cos(i * .524) * .74, .02, .07, .2, '#f2d06a', { rx: -i * 30 });
  // the wall of glass
  for (let r = 0; r < 3; r++) { const y = .95 + r * .68; k.box(-.75, y - .05, -2.68, 4.7, .05, .36, '#8a5a3a'); for (let i = 0; i < 15; i++) { const x = -2.95 + i * .315, q = hash(i * 3.1 + r * 17), c = lava[Math.floor(q * 5)]; if ((i + r * 2) % 5 === 1) { k.cyl(x, y, -2.68, .1, .12, '#c9b48a', { r2: .06, n: 8 }); k.cyl(x, y + .12, -2.68, .06, .3, [c, .55], { r2: .045, n: 8, m: 'lit' }); k.cyl(x, y + .42, -2.68, .055, .08, '#c9b48a', { r2: .02, n: 8 }); P.blobs = (P.blobs || []).concat([[x, y + .14, c, q]]); } else { k.ball(x, y + .09, -2.68, .09, [c, .7], { n: 7, m: 'lit' }); k.cyl(x, y + .12, -2.68, .03, .22 + q * .22, [c, .85], { n: 6, m: 'lit' }); } } }
  k.box(-.75, .0, -2.72, 4.7, .85, .3, '#7a4a3a'); for (let i = 0; i < 6; i++) k.box(-2.7 + i * .78, .1, -2.55, .7, .64, .03, '#94604a');
  k.sign(sign('PEACE\n& QUITE', { px: 60, fg: '#ffd9f0' }), -2.35, 3.02, -2.82, .52, { c: ['#fff', 1.8] });
  // the door with the beads
  k.box(2.45, 0, -2.86, 1.36, 2.4, .08, '#8a5a3a'); k.box(2.45, 0, -2.84, 1.12, 2.26, .06, ['#ffb870', .55], { m: 'lit' }); const beads = P.add(swarm(13 * 9, (c) => c.ball(0, 0, 0, .05, '#ffd0a0', { n: 5, sy: 1.5 })));
  // counter
  k.box(-2.35, 0, -.2, .7, .98, 2.7, '#7a4a3a'); k.box(-2.35, .98, -.2, .82, .05, 2.8, '#c98a5a'); k.box(-1.98, .12, -.2, .03, .7, 2.5, ['#ff9ad8', .55], { m: 'lit' }); for (let i = 0; i < 5; i++) k.cyl(-1.95, .2, -1.2 + i * .5, .05, .34, lava[i], { n: 6 }); k.box(-2.4, 1.03, -.95, .4, .24, .36, '#3a2a34'); k.cyl(-2.3, 1.03, .75, .11, .1, '#e8d08a', { r2: .15, n: 10 });
  k.box(2.9, 0, 1.6, 1.1, .4, .9, '#a8506e'); k.box(3.3, .3, 1.6, .3, .6, .9, '#a8506e');
  // table with twelve in a row, which is asking for it
  k.box(.0, .72, .15, 3.4, .06, .62, '#c98a5a'); for (const x of [-1.6, 1.6]) for (const z of [-.08, .38]) k.box(x, 0, z, .08, .72, .08, '#8a5a3a'); k.sign(sign('YOU BREAK IT, NO WORRIES', { px: 30, fg: '#3a1a2c', bg: '#ffe9c9' }), .0, .6, .47, .17);
  const N = 12, X = (i) => -1.5 + i * .27, T0 = 60.5, step = .155;
  const pipe = (c) => (q) => { q.cyl(0, 0, 0, .1, .1, c, { r2: .085, n: 9 }); q.ball(0, .13, 0, .095, [c, .9], { n: 8, m: 'lit' }); q.cyl(0, .16, 0, .035, .52, [c, 1.0], { n: 7, m: 'lit' }); q.cyl(0, .67, 0, .045, .03, [c, 1.5], { n: 7, m: 'lit' }); q.cyl(.09, .14, 0, .016, .15, [c, .8], { n: 5, rz: -40, m: 'lit' }); };
  const pipes = [...Array(N)].map((_, i) => P.thing(pipe(lava[i % 5]))), bits = P.add(swarm(N * 6, (c) => c.tap(0, -.05, 0, .1, .1, .02, ['#ffc4ec', 1.0], .1, { m: 'lit' }), 'lit'));
  const blobs = P.add(swarm(P.blobs.length * 2, (c) => c.ball(0, 0, 0, .042, ['#fff2d8', 2.4], { n: 6, m: 'lit' }), 'lit')), shade = P.thing((c) => { c.cyl(0, -1.05, 0, .008, 1.1, '#2a1a24', { n: 4 }); c.cyl(0, -1.32, 0, .42, .3, '#e8b05a', { r2: .16, n: 12, open: true }); c.ball(0, -1.24, 0, .11, ['#ffe9b0', 5], { m: 'lit' }); c.cone(0, -3.5, 0, 1.6, 2.25, '#ffb0d8', .22, { neck: .22 }); }); shade.position.set(.4, 3.5, .3);
  const smoke = P.add(swarm(46, (c) => c.ball(0, 0, 0, 1, ['#d9a0c8', .016], { n: 10, m: 'glow' }), 'glow'));
  P.each((t) => {
    for (let i = 0; i < N; i++) {
      const m = pipes[i], s = T0 + i * step, back = t > 64.2; m.visible = true; m.rotation.z = 0; m.position.set(X(i), .78, .15);
      if (i < N - 1) { const u = span(s, s + .3, t); m.rotation.z = -u * u * 82 * D; const f = t - s - .3; if (f > 0) { m.visible = f < .1; for (let j = 0; j < 6; j++) { const a = hash(i * 6 + j) * 6.28, v = .5 + hash(i + j * 9), land = .55 + hash(j + i) * .25, q = Math.min(f, land), z = .15 + .3 + Math.abs(Math.sin(a)) * v * q * 1.3; bits.put(i * 6 + j, X(i) + .3 + Math.cos(a) * v * q, Math.max(.03, .8 + 1.2 * v * q - 4.6 * q * q), z, 1.3, a + q * 9, a * 2, q * 12); } } else for (let j = 0; j < 6; j++) bits.hide(i * 6 + j); }
      else { const w = t > T0 + i * step; if (t > 62.55 && !back) m.visible = false; else if (w && !back) m.rotation.z = -span(62.2, 62.6, t) * 1.0; if (back) { const u = span(68.6, 69.3, t), wob2 = t > 66.6 && t < 68.6 ? Math.sin((t - 66.6) * 14) * .05 * (t - 66.6) : 0; m.rotation.z = -wob2 - u * u * 1.45; const f = t - 69.3; m.visible = f < .1; for (let j = 0; j < 6; j++) { if (f <= 0) { bits.hide(i * 6 + j); continue; } const q = Math.min(f, .6), a = j * 1.1; bits.put(i * 6 + j, 1.7 + Math.cos(a) * q, Math.max(.03, .8 + q - 4.6 * q * q), .5 + Math.abs(Math.sin(a)) * q, 1.3, a + q * 9, a, q * 11); } } else for (let j = 0; j < 6; j++) bits.hide(i * 6 + j); }
    }
    if (t > 90) { const g = smooth(90, 97, t); for (let i = 0; i < N * 6; i++) if (hash(i) < g) bits.hide(i); } bits.done();
    P.blobs.forEach(([x, y, c, q], i) => { for (let j = 0; j < 2; j++) { const u = (t * (.06 + q * .05) + q * 7 + j * .5) % 1, h = .5 - .5 * Math.cos(u * 6.283); blobs.put(i * 2 + j, x, y + h * .22, -2.64, 1, 0, 0, 0, .8 + .7 * Math.sin(u * 6.283) ** 2); } }); blobs.done();
    const push = inside(t, [[57.4, 58.8], [72.8, 74.4], [78, 79.4], [7.8, 9.2], [26, 27.4], [101, 102.4]], .3);
    for (let i = 0; i < 13; i++) for (let j = 0; j < 9; j++) { const x = 1.95 + i * .083, off = push * (i < 6.5 ? -1 : 1) * (.1 + j * .035) + Math.sin(t * 1.7 + i) * .004 * j; beads.put(i * 9 + j, x + off, 2.2 - j * .235, -2.74, 1); } beads.done();
    shade.rotation.z = .07 * Math.sin(t * 1.3) + .16 * Math.sin(t * 5) * Math.exp(-Math.max(0, t - 60.4) * .5) * (t > 60.4 ? 1 : 0);
    for (let i = 0; i < 46; i++) { const u = (t * .06 + hash(i)) % 1; smoke.put(i, -2.6 + Math.sin(u * 5 + i) * .4 + u * 3.4, 1.7 + u * 1.3 + hash(i + 8) * .3, -.6 + hash(i + 3) * 1.4, .08 + u * .4, 0, 0, 0); } smoke.done();
  });
  P.actor('hippie', [[-9, -2.95, -.2, 'smoke', { r: 80 }], [8.4, -2.95, -.2, 'wave', { r: 100 }], [10, -2.95, -.2, 'smoke', { r: 70 }], [28, -2.95, -.2, 'strum', { r: 80 }], [46, -2.95, -.2, 'smoke', { r: 90 }], [58.4, -2.95, -.2, 'wave', { r: 80 }], [59.3, -2.95, -.2, 'lookUp', { r: 80, b: .4 }], [60.7, -2.95, -.2, 'look', { r: 80 }], [62.7, -2.95, -.2, 'clap', { r: 80 }], [64.6, -2.95, -.2, 'wave', { r: 70 }], [66, -2.95, -.2, 'smoke', { r: 90 }], [69.3, -2.95, -.2, 'shrug', { r: 90 }], [70.6, -2.95, -.2, 'sleep', { r: 90, b: .8 }], [89, -2.95, -.2, 'walk'], [90, -2.6, 1.7, 'walk'], [91, .2, 1.1, 'mop', { r: 200, hold: 'mop' }], [94, 1.6, 1.1, 'mop', { r: 170, hold: 'mop' }], [98, 1.6, 1.1, 'walk', { hold: 'mop' }], [100, -2.95, 1.7, 'walk'], [101, -2.95, -.2, 'strum', { r: 80 }], [116.4, -2.95, -.2, 'up', { r: 90 }], [200, -2.95, -.2]]);
  P.actor('womB', [[7.8, 2.45, -3.4, 'walk'], [10, .9, -1.6, 'reach', { r: 190 }], [12, .9, -1.6, 'hips', { r: 190 }], [16, .9, -1.6, 'walk'], [17.6, -1.5, -.2, 'offer', { r: -90 }], [21, -1.5, -.2, 'smoke', { r: -80 }], [25.4, -1.5, -.2, 'walk'], [27.4, 2.45, -3.4]]);
  P.actor('manA', [[-9, 1.7, 1.2, 'read', { r: 190 }], [6, 1.7, 1.2, 'lookUp', { r: 200 }], [12, 1.7, 1.2, 'read', { r: 170 }], [24, 1.7, 1.2, 'walk'], [26.8, 2.45, -3.4]]);
  P.actor('womA', [[30, 4.4, 1.2, 'walk'], [32, 1.2, 1.1, 'hips', { r: 190 }], [36, 1.2, 1.1, 'offer', { r: 185 }], [38, 1.2, 1.1, 'lookDown', { r: 185 }], [44, 1.2, 1.1, 'walk'], [46.4, 4.6, 1.6]]);
  P.actor('dickCoat', [[57.5, 2.45, -3.4, 'walk'], [59, -1.35, .15, 'speak', { r: -88 }], [60.3, -1.35, .15, 'flail', { r: 60, b: .14, turn: .16 }], [60.75, -1.35, .15, 'reach'], [61.1, -1.6, .95, 'reach', { b: .12 }], [62.2, -.35, .95, 'dive', { r: 90, b: .2 }], [62.55, -.1, 1.0, 'dive', { r: 90, hold: 'glassp' }], [63.2, .2, 1.0, 'carry', { r: 90, hold: 'glassp', b: .35 }], [63.5, .2, 1.0, 'carry', { hold: 'glassp' }], [64.0, 1.4, 1.0, 'offer', { r: 185, hold: 'glassp' }], [64.25, 1.4, 1.0, 'stay', { r: 185, hold: '' }], [65, 1.4, 1.0, 'stay', { r: 180 }], [65.4, 1.8, 1.3, 'walk'], [66, 4.8, 1.2]]);
  P.actor('janeCoat', [[57.8, 2.45, -3.4, 'walk'], [59.4, -.7, -.9, 'speak', { r: -70 }], [60.8, -.7, -.9, 'arms', { r: 40 }], [62.7, -.7, -.9, 'offer', { r: -76 }], [63.6, -.7, -.9, 'walk', { hold: 'sack' }], [64.4, .9, -1.1, 'watch', { r: 40, hold: 'sack' }], [65.1, .9, -1.1, 'walk', { hold: 'sack' }], [66.3, 4.8, -.2]]);
  P.actor('ozRob', [[72.9, 2.45, -3.4, 'walk', { hold: 'dark' }], [74.2, .5, 1.0, 'flail', { r: -90, hold: 'dark', b: .12 }], [74.8, .0, 1.0, 'fallen', { r: -90, b: .14, hold: '' }], [76.6, 0, 1.0, 'sorry', { r: -90, b: .4 }], [77.2, 0, 1.0, 'walk'], [79, 2.45, -3.4]]);
  P.actor('debRob', [[73.1, 2.45, -3.4, 'walk', { hold: 'dark' }], [74.6, -1.3, -.5, 'aim2', { r: -90, hold: 'dark' }], [75.4, -1.3, -.5, 'look', { r: 60, hold: '' }], [76, -1.3, -.5, 'hips', { r: 40 }], [77.4, -1.3, -.5, 'walk'], [79.2, 2.45, -3.4]]);
  P.actor('manB', [[101.2, 2.45, -3.4, 'walk'], [103.2, .8, .95, 'hips', { r: 180 }], [106, .8, .95, 'strum', { r: 200 }], [200, .8, .95]]);

  P.cam = { at: [-.35, 2.95, 5.0], to: [.02, 1.22, -.6], fov: 45 };
  P.sky = '#1a0a18'; P.fog = [14, 40];
  P.light = { hemi: ['#ffb0e0', '#5a2a4a', .55], key: { from: [.5, 3.3, 1.9], to: [.2, .3, -.3], a: 1.02, p: .9, c: '#ffd8b8', i: 52, far: 9 }, pts: [[-.8, 1.7, -1.9, '#ff9ae0', 7], [2.45, 1.3, -2.2, '#ffb060', 3.4], [-2.6, 1.9, .9, '#c58aff', 3.6]] };
  P.look = { lift: [.16, .03, .125], tint: [1, .72, .90], chroma: .62 };
  return P.finish();
}

// ================================================================ CAM 8, the coffee shop, from across the pavement
export function coffee() {
  const P = new Place('coffee shop', -120, 280), k = P.kit;
  const brick = '#5a4630', dark = '#2c241a';
  // facade
  k.box(-5.4, 0, -.2, 4.4, 6, .4, brick); k.box(5.7, 0, -.2, 4.2, 6, .4, brick); k.box(.2, 3.05, -.2, 7, 3, .4, brick); k.box(-.6, 0, -.1, 5.2, .52, .3, '#6d5434'); for (let i = 0; i < 40; i++) k.box(-7 + hash(i) * 14, 3.9 + hash(i + 50) * 2, .02, .34, .1, .02, i % 2 ? '#6d553a' : '#4a3826');
  for (const x of [-3.2, -.6, 2.0, 2.42, 3.6]) k.box(x, 0, 0, .1, 3.05, .14, dark); k.box(.2, 2.96, 0, 6.9, .12, .16, dark); k.box(-.6, .5, .02, 5.3, .08, .24, '#8a6c44');
  k.box(.2, 3.12, .12, 6.9, .82, .1, '#3a2c1c'); k.sign(sign('BEAN COUNTERS', { px: 60, fg: '#fff0c0' }), .2, 3.53, .19, .66, { c: ['#fff', 1.9] });
  for (let i = 0; i < 12; i++) k.box(-3.0 + i * .575, 3.02, .55, .56, .05, 1.0, i % 2 ? '#d9b04a' : '#f0e4c0', { rx: 16 }); // awning
  // inside
  k.box(.2, -.02, -2.1, 7, .04, 4, '#8a6a42'); k.box(.2, 0, -4.05, 7, 3.1, .1, ['#f2cf86', .82], { m: 'lit' }); k.box(-3.25, 0, -2, .1, 3.1, 4, '#a8824e'); k.box(3.65, 0, -2, .1, 3.1, 4, '#a8824e'); k.box(.2, 3.0, -2, 7, .06, 4, '#6d5434');
  for (let i = 0; i < 3; i++) { k.box(-1.9 + i * 1.3, 1.9, -3.95, 1.16, .74, .05, '#2c241a'); for (let j = 0; j < 4; j++) k.box(-1.98 + i * 1.3 + hash(i + j) * .1, 2.02 + j * .14, -3.91, .6 + hash(i * 3 + j) * .3, .04, .02, '#e8d8a8'); }
  k.box(-2.1, 0, -2.2, .7, 1.04, 2.7, '#4a3420'); k.box(-2.1, 1.04, -2.2, .84, .06, 2.8, '#d9b070'); k.box(-2.15, 1.1, -3.1, .6, .5, .7, '#c9ccc4'); k.cyl(-2.15, 1.6, -3.1, .1, .2, '#8a8f88', { n: 8 }); k.box(-2.05, 1.1, -1.5, .3, .24, .34, '#30281c'); k.cyl(-1.86, 1.1, -1.98, .08, .2, ['#ffe9a8', .7], { n: 8, m: 'lit' }); k.sign(sign('TIPS', { px: 40, fg: '#2c241a', bg: '#fff3d0' }), -1.76, 1.2, -1.97, .1);
  for (const x of [-.9, 1.1]) { k.cyl(x, 2.36, -1.7, .3, .24, '#3a2c1c', { r2: .08, n: 10 }); k.cyl(x, 2.6, -1.7, .012, .4, dark, { n: 4 }); k.ball(x, 2.36, -1.7, .1, ['#ffe9b8', 5], { m: 'lit' }); }
  k.cyl(.0, 0, -.62, .05, .76, dark, { n: 6 }); k.cyl(.0, .76, -.62, .42, .05, '#c99a5a', { n: 14 }); k.cyl(1.3, 0, -.62, .05, .76, dark, { n: 6 }); k.cyl(1.3, .76, -.62, .42, .05, '#c99a5a', { n: 14 });
  k.sign(sign('NOW\nHIRING\n0', { px: 40, fg: '#2c241a', bg: '#fff3d0' }), -2.7, 1.1, .1, .62);
  // street
  k.box(0, -.1, 1.5, 20, .1, 3, '#7a6a4c'); for (let i = 0; i < 12; i++) k.box(-9 + i * 1.6, .002, 1.5, .03, .004, 3, '#5a4c34'); k.box(0, -.12, 3.05, 20, .12, .16, '#94825c'); k.box(0, -.22, 7, 30, .1, 8, '#33291c');
  k.pool(-.6, 1.5, 3.2, '#ffd886', .62, .012); lamp(k, -4.6, 2.5, 5, '#ffe2a0', .34, .7, 2);
  k.box(-3.9, .42, 1.0, 1.5, .06, .44, '#6d4a2a'); k.box(-3.9, .66, .8, 1.5, .4, .05, '#6d4a2a'); for (const x of [-4.5, -3.3]) k.box(x, 0, .95, .06, .44, .4, dark);
  k.box(4.5, 0, .8, .5, 1.1, .45, '#4f6a8a'); k.box(4.5, .55, 1.04, .4, .4, .03, '#f0ead4'); k.cyl(4.0, 0, 2.3, .16, .6, '#c9a03a', { n: 8 }); k.ball(4.0, .66, 2.3, .15, '#c9a03a', { n: 7 });
  const door = P.thing((c) => { c.box(-.54, 0, 0, 1.08, .3, .06, dark); c.box(-.54, 2.86, 0, 1.08, .1, .06, dark); c.box(-.03, 0, 0, .08, 2.94, .06, dark); c.box(-1.05, 0, 0, .08, 2.94, .06, dark); c.box(-.96, 1.0, .06, .05, .5, .06, '#e8d08a'); c.box(-.96, 1.0, -.06, .05, .5, .06, '#e8d08a'); }); door.position.set(3.55, 0, .0); const plate = P.thing((c) => c.sign(sign('PUSH', { px: 50, fg: '#2c241a', bg: '#fff3d0' }), -.5, 1.5, .05, .2)); plate.position.copy(door.position);
  const steam = P.add(swarm(10, (c) => c.ball(0, 0, 0, 1, ['#ffe9c0', .06], { n: 6, m: 'glow' }), 'glow')); const paper = P.thing((c) => c.box(0, 0, 0, .4, .1, .28, '#f0ead4')); const chairs = P.add(swarm(3, (c) => { c.box(0, 0, 0, .42, .05, .42, '#6d4a2a'); c.box(0, .03, -.2, .42, .46, .04, '#6d4a2a'); for (const x of [-.18, .18]) for (const z of [-.18, .18]) c.box(x, -.44, z, .04, .44, .04, '#6d4a2a'); }));
  P.each((t) => {
    const jam = t > 72.5 && t < 73.7 ? .05 * Math.sin(t * 28) : 0; const o = inside(t, [[4.4, 6], [16.4, 18], [30.4, 32], [41, 42.6], [53, 54.6], [66.8, 68.8], [73.75, 75.3], [82.4, 84.2], [88.4, 90], [97.4, 99]], .35); door.rotation.y = plate.rotation.y = 1.45 * o + jam;
    for (let i = 0; i < 10; i++) { const u = (t * .35 + i / 10) % 1; steam.put(i, -2.15 + Math.sin(u * 6 + i) * .1, 1.85 + u * .9, -3.0, .08 + u * .2); } steam.done();
    const pu = span(111.4, 112.1, t); paper.visible = t > 111.4; paper.position.set(mix(7, 1.4, pu), .05 + 1.6 * pu * (1 - pu) * 2, mix(3, .4, pu)); paper.rotation.set(0, .4 + pu * 9, pu < 1 ? pu * 6 : 0);
    [[-.55, -.62], [.62, -.62], [1.9, -.62]].forEach(([x, z], i) => { const up = smooth(100 + i * 1.2, 100.6 + i * 1.2, t); chairs.put(i, up > .5 && i < 2 ? x + .55 : x, .46 + up * .82, z, 1, up * Math.PI, i ? -1.3 : 1.3, 0); }); chairs.done();
  });
  P.actor('barista', [[-9, -2.75, -1.7, 'mop', { r: 90 }], [6.8, -2.75, -1.7, 'offer', { r: 90 }], [8.4, -2.75, -1.7, 'stand', { r: 180 }], [18.6, -2.75, -1.7, 'offer', { r: 90 }], [21, -2.75, -1.7, 'read', { r: 90 }], [33, -2.75, -1.7, 'offer', { r: 90 }], [35, -2.75, -1.7, 'arms', { r: 90 }], [43.5, -2.75, -1.7, 'offer', { r: 90 }], [46, -2.75, -1.7, 'phone', { r: 60 }], [56, -2.75, -1.7, 'offer', { r: 90 }], [58, -2.75, -1.7, 'read', { r: 90 }], [66, -2.75, -1.7, 'offer', { r: 90 }], [69.7, -2.75, -1.7, 'up', { r: 90, b: .16 }], [70.6, -2.75, -1.7, 'offer', { r: 90, hold: 'cup' }], [71.6, -2.75, -1.7, 'up', { r: 90, hold: '' }], [74.6, -2.75, -1.7, 'shrug', { r: 80 }], [76, -2.75, -1.7, 'arms', { r: 90 }], [84.6, -2.75, -1.7, 'up', { r: 90 }], [86.4, -2.75, -1.7, 'shrug', { r: 90 }], [90, -2.75, -1.7, 'read', { r: 90 }], [98.4, -2.75, -1.7, 'walk'], [99.8, -.6, -1.4, 'work', { r: 0 }], [101.2, .6, -1.4, 'work', { r: 0 }], [103, 2, -1.4, 'mop', { r: 270, hold: 'mop' }], [109, -.4, -1.7, 'mop', { r: 90, hold: 'mop' }], [114, -.4, -1.7, 'drink', { r: 10, hold: 'cup' }], [200, -.4, -1.7]]);
  // the evening trade
  P.actor('manB', [[-9, -.55, -.62, 'sitSip', { r: 80 }], [14, -.55, -.62, 'sitRead', { r: 80 }], [36, -.55, -.62, 'sitSip', { r: 80 }], [69.7, -.55, -.62, 'sitUp', { r: 150, b: .16 }], [75, -.55, -.62, 'sitSip', { r: 80 }], [84.3, -.55, -.62, 'sitUp', { r: 60, b: .3 }], [86.2, -.55, -.62, 'sitSip', { r: 40 }], [96, -.55, -.62, 'walk'], [98.4, 3, .5, 'walk'], [100.6, 9, 1.6]]);
  P.actor('womA', [[-9, .62, -.62, 'sitRead', { r: -80 }], [16, .62, -.62, 'walk'], [17.6, 3, .4, 'walk'], [20, -9, 1.6]]);
  P.actor('lady', [[2, 8, 1.6, 'walk'], [4.8, 3, .5, 'walk'], [6.6, -1.2, -1.7, 'offer', { r: -90 }], [9, -1.2, -1.7, 'walk', { hold: 'cup' }], [11, .62, -1.3, 'stand', { r: -40 }], [14, .62, -1.3, 'walk'], [16.8, 3, .5, 'walk'], [19, 8, 1.4]]);
  P.actor('manA', [[28, -8, 1.6, 'walk'], [30.8, 3, .5, 'walk'], [32.4, -1.2, -1.7, 'offer', { r: -90 }], [35, -1.2, -1.7, 'walk', { hold: 'cup' }], [37, 1.95, -.62, 'sitSip', { r: -80 }], [69.7, 1.95, -.62, 'sitUp', { r: -100, b: .16 }], [73.2, 1.95, -1, 'up', { r: 60 }], [73.6, 1.95, -.8, 'hip', { r: 40, b: .15 }], [74.6, 1.95, -.8, 'wave', { r: 30 }], [75.8, 1.95, -.62, 'sitSip', { r: -80 }], [84.3, 1.95, -.62, 'sitUp', { r: -100, b: .3 }], [86.2, 1.95, -.62, 'sitSip', { r: 0 }], [104, 1.95, -.62, 'walk'], [105, 3, .5, 'walk'], [107.6, -8, 1.6]]);
  P.actor('womB', [[38.6, 8, 1.6, 'walk'], [41.4, 3, .5, 'walk'], [43, -1.2, -1.7, 'offer', { r: -90 }], [46, -1.2, -1.7, 'phone', { r: 20, hold: '' }], [51, -1.2, -1.7, 'walk'], [53.4, 3, .5, 'walk'], [56, -8, 1.4]]);
  // the queue
  P.actor('womA', [[60, 9, 1.6, 'walk'], [62.6, 3, .5, 'walk'], [64, -1.2, -1.7, 'stand', { r: -90 }], [66.2, -1.2, -1.7, 'offer', { r: -90 }], [67.8, -1.2, -1.7, 'drink', { r: -90, hold: 'cup' }], [69.7, -1.2, -1.7, 'upSip', { r: -90, b: .16 }], [74.8, -1.2, -1.7, 'walk', { hold: 'cup' }], [77, 3, .6, 'walk'], [79, 9, 1.2]]);
  P.actor('suit', [[62, 9, 1.6, 'walk'], [64.4, 3, .5, 'walk'], [65.4, -.35, -1.7, 'watch', { r: -90 }], [69.7, -.35, -1.7, 'up', { r: -90, b: .16 }], [74.8, -.35, -1.7, 'stand', { r: -90 }], [79, -1.2, -1.7, 'offer', { r: -90 }], [84.3, -1.2, -1.7, 'up', { r: -90, b: .3 }], [86.2, -1.2, -1.7, 'arms', { r: -90 }], [92, -1.2, -1.7, 'walk'], [94, 3, .5, 'walk'], [97, -9, 1.6]]);
  P.actor('dickCoat', [[65.3, -8, 1.7, 'walk'], [67.2, 3, .6, 'walk'], [68.1, .55, -1.7, 'watch', { r: -90 }], [69.2, .55, -1.7, 'speak', { r: -90, b: .15 }], [70.2, .55, -1.7, 'walk'], [70.6, -.75, -1.15, 'offer', { r: -100 }], [71.3, -.75, -1.15, 'drink', { r: -60, hold: 'cup' }], [71.9, -.75, -1.15, 'walk', { hold: 'cup' }], [72.5, 2.75, -.55, 'pull', { r: 10, hold: '' }], [73.75, 2.75, -.55, 'walk'], [74.4, 3, .6, 'walk'], [75.4, 9, 1.8]]);
  P.actor('janeCoat', [[65.6, -8, 1.4, 'walk'], [67.6, 3, .6, 'walk'], [68.5, 1.35, -1.75, 'stand', { r: -90 }], [69.4, 1.35, -1.75, 'arms', { r: -90 }], [70.2, 1.35, -1.75, 'walk', { hold: 'tray' }], [70.8, .1, -1.15, 'tray', { r: -120, hold: 'tray' }], [71.6, .5, -1.1, 'tray', { r: 30, hold: 'tray' }], [72.3, .5, -1.1, 'walk', { hold: 'tray' }], [72.9, 2.1, -1.4, 'arms', { r: 50 }], [73.9, 2.1, -1.4, 'walk'], [74.7, 3, .5, 'walk'], [75.7, 9, 1.6]]);
  // a lawn goes by
  P.actor('dickSod', [[83.8, 8, 1.9, 'carry', { hold: 'turf' }], [85, 1.2, 1.9, 'carry', { hold: 'turf' }], [85.5, -.6, 1.9, 'nod', { r: 180, hold: 'turf' }], [85.9, -.6, 1.9, 'carry', { hold: 'turf' }], [87.1, -9, 1.9]]);
  P.actor('janeSod', [[84.1, 8, 1.5, 'carry', { hold: 'turf' }], [86, 1.0, 1.5, 'carry', { hold: 'turf' }], [87.7, -9, 1.5]]);
  P.actor('ozRob', [[81.4, -8, 1.6, 'walk', { hold: 'dark' }], [83, 3, .6, 'walk'], [84.1, .4, -1.6, 'aim2', { r: -90, hold: 'dark', b: .15 }], [86.2, .4, -1.6, 'slumpStand', { r: -90, hold: '' }], [87.6, .4, -1.6, 'walk'], [89, 3, .6, 'walk'], [91, 9, 1.7]]);
  P.actor('debRob', [[81.7, -8, 1.3, 'walk', { hold: 'dark' }], [83.4, 3, .6, 'walk'], [84.3, 1.2, -1.6, 'aim2', { r: -90, hold: 'dark' }], [86.0, 1.2, -1.6, 'hips', { r: -90, hold: '' }], [87.8, 1.2, -1.6, 'walk'], [89.2, 3, .6, 'walk'], [91.3, 9, 1.4]]);
  P.actor('billy', [[110.2, -9, 2.2, 'walk'], [111.3, .5, 2.2, 'throwP', { r: 180 }], [111.8, .5, 2.2, 'walk'], [113, 9, 2.2]]);

  P.cam = { at: [-1.0, 2.35, 7.6], to: [.12, 1.78, -.2], fov: 42 };
  P.sky = '#120d06'; P.fog = [16, 50];
  P.light = { hemi: ['#ffe6a8', '#3a2c18', .34], key: { from: [-.4, 2.85, -2.6], to: [-.2, 0, 3.2], a: 1.15, p: .5, c: '#ffe0a0', i: 74, far: 14 }, pts: [[-.4, 2.3, -1.9, '#ffe0a0', 7], [-3.9, 4.6, 2.9, '#ffe2a0', 26], [.2, 3.5, 1.2, '#ffdf9a', 4]] };
  P.look = { lift: [.10, .075, .015], tint: [1, .925, .62], chroma: .5, gain: 1.22 };
  return P.finish();
}

// ================================================================ CAM 9, the seventh green
export function green() {
  const P = new Place('seventh green', 60, 8), k = P.kit;
  k.box(0, -.14, 0, 60, .1, 50, '#59615a'); k.cyl(-1.6, -.05, -.2, 3.9, .07, '#a3aca0', { n: 28, rz2: 3.1 }); k.cyl(-1.6, -.06, -.2, 4.5, .05, '#78827a', { n: 28, rz2: 3.6 }); k.cyl(-4.3, -.03, 3.0, 1.5, .03, '#c9cdc4', { n: 14, rz2: .8 });
  // the graves
  k.box(2.5, .0, -1, .05, .06, 9, '#3a3f3c'); k.box(2.5, .74, -1, .05, .05, 9, '#30352f'); for (let i = 0; i < 30; i++) { const z = -5.4 + i * .3; if (z > .3 && z < 1.4) continue; k.box(2.5, 0, z, .035, .92, .035, '#30352f'); k.tap(2.5, .92, z, .07, .1, .07, '#30352f', .1); } for (const z of [.3, 1.5]) k.box(2.5, 0, z, .1, 1.2, .1, '#30352f');
  k.box(5.6, -.06, -.6, 6, .06, 9, '#6a736a');
  const stones = [[3.5, -.35, 0], [4.7, -.2, 1], [5.9, -.45, 0], [3.4, -2.3, 2], [4.6, -2.4, 0], [5.9, -2.5, 1], [3.7, -4.2, 0], [5.2, -4.3, 0], [6.8, -1.2, 2]];
  for (const [x, z, s] of stones) { const l = (hash(x) - .5) * 7; if (s === 0) { k.box(x, 0, z, .62, .7, .14, '#b9beb6', { rz: l }); k.cyl(x, .39, z, .31, .14, '#b9beb6', { rx: 90, rz: l, n: 14 }); } else if (s === 1) { k.box(x, 0, z, .62, .18, .3, '#a5aba2'); k.box(x, .18, z, .14, 1.05, .12, '#c5cac2'); k.box(x, .8, z, .56, .14, .12, '#c5cac2'); } else { k.box(x, 0, z, .7, .42, .5, '#a5aba2'); k.tap(x, .42, z, .5, 1.3, .36, '#c5cac2', .5); k.ball(x, 1.86, z, .17, '#c5cac2', { n: 7 }); } k.box(x, -.02, z + 1.0, .74, .05, 1.5, '#7b867b'); }
  k.sign(sign('BELOVED\nEMPLOYEE', { px: 34, fg: '#4a504a' }), 3.5, .5, -.27, .26);
  // trees and a mown edge
  for (const [x, z, h] of [[-6.8, -5, 4.6], [-4.6, -7, 5.4], [-1.4, -8, 4.4], [1.6, -7.6, 5.6], [7.4, -5.6, 5.2], [4.4, -8.6, 4.6], [9.4, -3, 4]]) { k.cyl(x, 0, z, .16, h * .4, '#262b27', { n: 6 }); for (let j = 0; j < 5; j++) k.ball(x + (hash(x + j) - .5) * 1.5, h * .55 + hash(z + j) * h * .3, z + (hash(j * 3 + x) - .5) * 1.2, 1.0 + hash(j + x) * .5, j % 2 ? '#2f3631' : '#262c28', { n: 7 }); }
  k.cyl(-1.35, .0, -.35, .1, .03, '#101210', { n: 12 }); const flag = P.thing((c) => { c.cyl(0, 0, 0, .025, 2.35, '#eef0ea', { n: 6 }); }), cloth = [0, 1, 2, 3].map((i) => P.thing((c) => c.box(.11, -.2, 0, .23, .42 - i * .04, .02, '#f4f6f0')));
  k.sign(sign('7', { px: 60, fg: '#30352f' }), -4.6, .62, 1.2, .34); k.box(-4.6, 0, 1.17, .4, .82, .04, '#d9dcd4');
  const cut = [], hole = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const x = -4.0 + c * .82, z = -1.9 + r * .82; if (Math.hypot((x + 1.6) / 3.5, (z + .2) / 2.7) < .95 && !(Math.abs(x + 1.35) < .5 && Math.abs(z + .35) < .5)) cut.push([x, z]); }
  const holes = P.add(swarm(cut.length + 1, (c) => { c.box(0, .03, 0, .8, .012, .8, '#262a26'); c.box(0, .042, -.385, .8, .012, .03, '#c5cbc0'); c.box(-.385, .042, 0, .03, .012, .8, '#8b948a'); })), sod = P.add(swarm(12, (c) => { c.box(0, 0, 0, .78, .05, .72, '#3a3f39'); c.box(0, .05, 0, .8, .05, .74, '#c5ccc0'); }));
  const barrow = P.thing((c) => { c.tap(0, .38, 0, .7, .34, .9, '#8b918b', 1.2); c.cyl(0, .22, .72, .22, .1, '#1a1d1a', { rz: 90, n: 10 }); for (const s of [-1, 1]) c.box(s * .3, .42, -.75, .05, .05, 1.1, '#6a706a'); for (const s of [-1, 1]) c.box(s * .28, .0, -.45, .05, .42, .05, '#6a706a'); });
  const mist = P.add(swarm(14, (c) => c.cyl(0, 0, 0, 1, .02, ['#e4efe4', .05], { n: 14, m: 'glow' }), 'glow')); const fox = P.thing((c) => { c.box(0, .24, 0, .18, .18, .5, '#d9dcd4'); c.box(0, .34, .32, .16, .15, .18, '#d9dcd4'); c.tap(0, .32, .42, .08, .08, .14, '#8b918b'); for (const s of [-1, 1]) c.tap(s * .06, .48, .3, .06, .1, .04, '#d9dcd4', .1), c.box(s * .045, .41, .415, .03, .03, .02, ['#ffffff', 6], { m: 'lit' }), c.box(s * .06, 0, .18, .05, .26, .05, '#8b918b'), c.box(s * .06, 0, -.18, .05, .26, .05, '#8b918b'); c.box(0, .26, -.46, .12, .13, .46, '#f0f2ec', { rx: 12 }); });
  const owl = P.thing((c) => { c.ball(0, .16, 0, .14, '#c5ccc0', { sy: 1.3, n: 7 }); c.ball(0, .38, 0, .12, '#d9dcd4', { n: 7 }); for (const s of [-1, 1]) c.box(s * .05, .39, .11, .04, .04, .02, ['#ffffff', 5], { m: 'lit' }); });
  const ball = P.thing((c) => c.ball(0, .05, 0, .07, ['#ffffff', 1.6], { n: 8, m: 'lit' }));
  const ORDER = cut.map((q, i) => [q, hash(i * 7.7) * .3 + (q[0] + 4) * .5]).sort((a, b) => a[1] - b[1]).map((q) => q[0]), at = (i) => 76 + i * .19;
  const foxP = (t) => { for (const [a, b, z] of [[24, 30.5, -2.4], [51.5, 58, 1.7], [89, 95, .9]]) if (t > a && t < b) return [mix(-8, 8.5, (t - a) / (b - a)), z + Math.sin(t * 1.2) * .3, 1]; return null; };
  P.each((t) => {
    ORDER.forEach(([x, z], i) => { const u = span(at(i), at(i) + .16, t); if (u > 0) holes.put(i, x, 0, z, u); else holes.hide(i); });
    const g = t > 81.0 && t < 82.5; if (g) holes.put(cut.length, 3.5, .0, .75, .9); else holes.hide(cut.length); holes.done();
    const n = Math.min(12, Math.floor(Math.max(0, t - 76.4) * 2.2)), bx = tl(t, [[74.4, -7], [75.8, .75], [83.2, .75], [84.2, -7]]), bv = t > 74.4 && t < 84.2; barrow.visible = bv; barrow.position.set(bx, 0, 2.0); barrow.rotation.y = t > 83.2 ? -Math.PI / 2 : Math.PI / 2;
    for (let i = 0; i < 12; i++) { if (bv && i < n) sod.put(i, bx + (i % 2 ? .04 : -.03), .7 + i * .1, 2.0 + (hash(i) - .5) * .1, 1, 0, (hash(i + 3) - .5) * .4 + barrow.rotation.y, 0); else sod.hide(i); } sod.done();
    const held = false; flag.position.set(-1.35, 0, -.35); let px = -1.35, pz = -.35; cloth.forEach((c, i) => { const w = Math.sin(t * 3.4 - i * .9) * .34; c.position.set(px, 2.32 - i * .015, pz); c.rotation.y = w; px += Math.cos(w) * .22; pz -= Math.sin(w) * .22; });
    for (let i = 0; i < 14; i++) { const x = ((hash(i) * 22 + t * (.12 + hash(i + 4) * .14)) % 22) - 11; mist.put(i, x, .12 + hash(i + 8) * .5, -5 + hash(i + 2) * 7, 2 + hash(i + 6) * 2.6, 0, 0, 0, 1, .7 + hash(i)); } mist.done();
    const f = foxP(t); fox.visible = !!f; if (f) { const stop = 0; fox.position.set(f[0], Math.abs(Math.sin(t * 9)) * .05, f[1]); fox.rotation.y = Math.PI / 2 - Math.cos(t * 1.2) * .3; }
    owl.position.set(4.7, 1.2, -.2); owl.visible = t < 80.4 || t > 100; owl.rotation.y = Math.sin(t * .5) > .3 ? 1.1 : Math.sin(t * .5) < -.4 ? -1.2 : .1;
    // a man in a suit has been putting since nine. He has not sunk one.
    const cyc = t < 24 ? ((t + 9) % 5.5) : t > 108 ? ((t - 108.4) % 5) : 9; ball.visible = t < 26 || t > 108; const v = span(1.6, 3.0, cyc), e = 1 - (1 - v) * (1 - v); ball.position.set(mix(.15, -2.3, e), 0, mix(.75, -.72, e) + Math.sin(e * 3) * .16);
  });
  P.actor('suit', [[-9, .38, .92, 'putt', { r: 200, hold: 'club' }], [6.6, .38, .92, 'slumpStand', { r: 230 }], [8, .38, .92, 'putt', { r: 200, hold: 'club' }], [17.6, .38, .92, 'lookUp', { r: 220, hold: 'club' }], [19, .38, .92, 'putt', { r: 200, hold: 'club' }], [24.2, .38, .92, 'shrug', { r: 200, hold: '' }], [26, .38, .92, 'walk', { hold: 'club' }], [30, -8, 2.4]]);
  P.actor('keeper', [[34, 8.8, 1, 'walk', { hold: 'torch' }], [38, 3.6, 1.7, 'look', { r: -90, hold: 'torch' }], [41, 3.6, 1.7, 'walk', { hold: 'torch' }], [44, -.2, 1.4, 'look', { r: 200, hold: 'torch' }], [47, -.2, 1.4, 'walk', { hold: 'torch' }], [50.6, -8, .5]]);
  // Somebody from Accounts lays his desk to rest. The box stays for the night.
  P.actor('suit', [[57.4, 8.8, 1.9, 'carry', { hold: 'box' }], [60.4, 3.5, 1.3, 'look', { r: 180, hold: 'box' }], [61.6, 3.5, 1.3, 'crouch', { r: 180, hold: 'box' }], [62.2, 3.5, 1.3, 'lookDown', { r: 180, hold: '' }], [65, 3.5, 1.3, 'pray', { r: 180 }], [68.6, 3.5, 1.3, 'walk'], [72, 8.8, 1.9]]);
  const desk = P.thing((c) => { c.box(0, 0, 0, .5, .3, .36, '#b9beb6'); c.cyl(.1, .3, 0, .07, .1, '#6a706a'); for (let i = 0; i < 5; i++) c.box(.1 + (hash(i) - .5) * .12, .38, (hash(i + 3) - .5) * .1, .03, .26, .03, '#dfe4da', { rz: (hash(i + 6) - .5) * 40 }); }); desk.position.set(3.5, .0, .42); P.each((t) => { desk.visible = t > 62.1; });
  P.actor('dickSod', [[74.6, -7, 1.5, 'walk', { hold: 'spade' }], [75.8, -3.6, .6, 'dig', { r: 160, hold: 'spade' }], [77.2, -2.6, .5, 'dig', { r: 200, hold: 'spade' }], [78.4, -1.0, .7, 'dig', { r: 150, hold: 'spade' }], [79.6, .4, .5, 'dig', { r: 200, hold: 'spade' }], [80.3, .4, .5, 'walk', { hold: 'spade' }], [80.9, 3.5, 1.45, 'carry', { r: 180, hold: 'sod', b: .3 }], [81.4, 3.5, 1.45, 'lookUp', { r: 180, hold: 'sod', b: .35 }], [82, 3.5, 1.45, 'offer', { r: 180, hold: 'sod' }], [82.45, 3.5, 1.45, 'pat', { r: 180, hold: '' }], [83.0, 3.5, 1.45, 'pray', { r: 180, b: .3 }], [84, 3.5, 1.45, 'walk', { b: .3 }], [85, -8, 2.4]]);
  P.actor('janeSod', [[74.4, -8, 2.0, 'pushcart'], [75.8, -.2, 2.2, 'arms', { r: 150 }], [76.6, -.6, 1.4, 'carry', { hold: 'sod' }], [77.6, .4, 2.0, 'offer', { r: 60, hold: '' }], [78.1, -.4, 1.4, 'carry', { hold: 'sod' }], [79.1, .4, 2.0, 'offer', { r: 60, hold: '' }], [80, .1, 1.7, 'hips', { r: 90 }], [81.4, .1, 1.7, 'watch', { r: 80 }], [82.6, .1, 1.7, 'arms', { r: 80 }], [83.1, .1, 2.2, 'pushcart', { r: -90 }], [84.2, -8, 2.0]]);
  P.actor('keeper', [[96, 8.8, 1.4, 'walk', { hold: 'torch' }], [98.6, .6, 1.9, 'lookDown', { r: 220, hold: 'torch' }], [100, .6, 1.9, 'look', { r: 220, hold: 'torch' }], [102, .6, 1.9, 'hips', { r: 200, hold: '' }], [104, .6, 1.9, 'shrug', { r: 200 }], [105.4, .6, 1.9, 'walk', { hold: 'torch' }], [108, -8, 2.2]]);
  P.actor('golfer', [[104.6, 8.8, 2.0, 'walk', { hold: 'club' }], [107.4, 1.3, 1.6, 'lookDown', { r: 220, hold: 'club' }], [108.2, .38, .92, 'putt', { r: 200, hold: 'club' }], [200, .38, .92]]);

  P.town = true; P.cam = { at: [-.9, 3.5, 8.6], to: [.55, 1.02, -1.2], fov: 42, pan: (t) => [wob(t * .11, 2) * .35] };
  P.sky = '#1d2420'; P.fog = [12, 46];
  P.light = { hemi: ['#dfe9df', '#4a524c', .62], key: { from: [5.5, 8, 4.6], to: [-.4, 0, -.9], a: .66, p: .8, c: '#ffffff', i: 620, far: 30 }, pts: [[0, 5, 9, '#ffffff', 26]] };
  P.look = { lift: [.055, .075, .065], tint: [.88, .955, .89], chroma: .06, warp: .22 };
  return P.finish();
}
