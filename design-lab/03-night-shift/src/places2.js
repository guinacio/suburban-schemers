// Middle row: the convenience store, the Harpers' front yard, the bank.
import { Color } from 'three';
import { Place } from './stage.js';
import { D, Kit, checker, clamp, display, hash, inside, lamp, mix, sign, smooth, span, swarm, thing, tl, wob } from './kit.js';
import { Dog } from './dog.js';

const goods = ['#e8c85a', '#d97a4a', '#6fa8c9', '#8fbf6a', '#e9e3d0', '#b06a8a', '#5a7f9a', '#c9a05a'];
export function shelf(k, x, z, w, h, d, rows, seed, ry = 0) { // a rack of things nobody needs at one in the morning
  const c = Math.cos(ry * D), s = Math.sin(ry * D), at = (a, b) => [x + a * c + b * s, z - a * s + b * c];
  k.box(x, 0, z, w, h, .06, '#8a908a', { ry }); k.box(x, 0, z, w, .12, d, '#7a807a', { ry });
  for (let r = 0; r < rows; r++) { const y = .16 + r * (h - .1) / rows; k.box(x, y - .03, z, w, .03, d, '#c9cec6', { ry }); for (const side of [-1, 1]) { let a = -w / 2 + .1, i = 0; while (a < w / 2 - .1) { const q = hash(seed + r * 13 + i * 3.7 + side), ww = .1 + q * .09, hh = (h / rows) * (.45 + hash(q * 90) * .35), [px, pz] = at(a + ww / 2, side * d * .3); if (hash(q * 31) > .1) k.box(px, y, pz, ww * .9, hh, d * .3, goods[Math.floor(hash(q * 77 + Math.floor(i / 3)) * 8)], { ry }); a += ww; i++; } } }
}

// ================================================================ CAM 4, the convenience store
export function store() {
  const P = new Place('convenience store', -120, 100), k = P.kit;
  checker(k, -4, -3, 11, 9, .75, '#cfd6c8', '#aab5a4'); k.box(0, -.12, 0, 9, .07, 8, '#7f8a7a');
  // glass front
  k.box(-2.5, 0, -3.05, 3, 3, .12, '#93a08f'); k.box(0, 2.45, -3.05, 8, .55, .12, '#93a08f'); k.box(1.4, 0, -3.05, 5.4, .3, .12, '#6d7a6b');
  for (const x of [-1, .85, 1.95, 3.9]) k.box(x, .3, -3.05, .08, 2.2, .1, '#3f4a40'); k.quad(-.05, 1.38, -3.02, 1.8, 2.1, '#4f6a60', { m: 'glass' }); k.quad(2.95, 1.38, -3.02, 1.8, 2.1, '#4f6a60', { m: 'glass' });
  k.sign(sign('OPEN\n24 HR', { px: 44, fg: '#ffb6a0' }), 2.95, 1.85, -2.98, .72, { ry: 180, c: ['#ffffff', 2.4] });
  k.sign(sign('SLUSH 99c', { px: 34, fg: '#1d3a22', bg: '#f4e27a' }), -.1, 2.12, -2.97, .24); k.sign(sign('2 HOT DOGS\n1 PRICE', { px: 30, fg: '#1d3a22', bg: '#eef2dc' }), -2.0, 2.3, -2.96, .5);
  // fridges along the left wall
  k.box(-4.05, 0, 0, .1, 3, 7, '#93a08f'); for (let i = 0; i < 4; i++) { const z = -2.3 + i * .98; k.box(-3.86, .1, z, .4, 2.2, .94, ['#d8fff0', 1.05], { m: 'lit' }); for (let r = 0; r < 4; r++) { k.box(-3.68, .2 + r * .52, z, .16, .03, .9, '#7f8f86'); for (let j = 0; j < 6; j++) k.cyl(-3.68, .23 + r * .52, z - .36 + j * .145, .052, .3, goods[(r * 3 + i + (j >> 1)) % 8], { n: 6 }); } k.box(-3.6, .1, z + .47, .05, 2.2, .04, '#3f4a40'); }
  // counter
  k.box(-1.95, 0, -.25, .78, 1, 3.1, '#6f8f78'); k.box(-1.95, 1, -.25, .9, .06, 3.2, '#dfe4d6'); k.box(-1.54, .15, -.25, .03, .7, 2.9, '#e2c65a'); k.sign(sign('GOOD EVENING', { px: 40, fg: '#2d4a33' }), -1.52, .52, -.2, .3, { ry: 90 });
  k.box(-2.0, 1.06, .45, .44, .26, .4, '#30363a'); k.box(-2.06, 1.3, .45, .1, .16, .36, '#cfe8c0', { rz: 18 }); k.cyl(-1.72, 1.06, -1.3, .1, .3, '#dcefe6', { n: 8 }); k.ball(-1.72, 1.3, -1.3, .12, '#e08a5a', { n: 6, sy: .6 }); k.box(-1.75, 1.06, 1.02, .2, .12, .16, '#e9e3d0');
  // slush machine
  k.box(-.35, 0, -2.6, 1.1, .95, .6, '#6f8f78'); for (const [x, c] of [[-.6, '#6fd0ff'], [-.1, '#ffd05a']]) { k.box(x, .95, -2.6, .42, .3, .5, '#c9d0c6'); k.cyl(x, 1.25, -2.6, .19, .42, [c, 1.3], { n: 10, m: 'lit' }); k.cyl(x, 1.67, -2.6, .2, .06, '#30363a', { n: 10 }); }
  shelf(k, 2.75, .7, 2.3, 1.35, .6, 3, 3, 90); shelf(k, .7, 2.75, 1.9, 1.05, .6, 3, 11, 6);
  k.box(3.5, 0, -2.2, .6, 1.2, .5, '#6d7a6b'); for (let i = 0; i < 3; i++) k.box(3.48, .4 + i * .3, -1.92, .5, .26, .03, '#ece8d8', { rx: -12 }); k.sign(sign('GLOBODYNE\nFINE, SAYS\nGLOBODYNE', { px: 24, fg: '#1b1d1b', bg: '#ece8d8' }), 3.48, 1.13, -1.88, .3, { rx: -12, w: .5 });
  P.thing((c) => { c.box(0, 3, .2, 9, .1, 7, '#c3ccbd'); for (const x of [-2.4, 0, 2.4]) c.box(x, 2.97, -.2, .34, .03, 4.6, ['#f2ffe8', 2.4], { m: 'lit' }); }, { cast: false });
  // outside
  k.box(0, -.14, -4.2, 12, .1, 2.2, '#6a7468'); k.box(0, -.24, -8.5, 30, .1, 6.6, '#363d38'); k.box(0, -.15, -5.35, 12, .12, .14, '#a9b3a4'); lamp(k, 3.7, -5, 4.6, '#f2ffdc', .5, -.9, 2);
  for (let i = 0; i < 7; i++) { const h = 3 + hash(i) * 4; k.box(-9 + i * 3.4, 0, -13 - hash(i + 3) * 3, 3.2, h, 2, '#1f2a24'); for (let j = 0; j < 5; j++) if (hash(i * 7 + j) > .5) k.box(-10 + i * 3.4 + (j % 3) * .9, 1 + Math.floor(j / 2) * 1.2, -11.9 - hash(i + 3) * 3, .4, .55, .05, ['#ffe9a8', .8], { m: 'lit' }); }
  const door = P.thing((c) => { c.box(.52, 0, 0, 1.04, .12, .05, '#3f4a40'); c.box(.52, 2.28, 0, 1.04, .12, .05, '#3f4a40'); c.box(.03, 0, 0, .07, 2.4, .06, '#3f4a40'); c.box(1.02, 0, 0, .07, 2.4, .06, '#3f4a40'); c.box(.92, .95, .06, .05, .34, .05, '#e8e2c8'); c.quad(.52, 1.2, 0, 1, 2.2, '#4f6a60', { m: 'glass' }); }); door.position.set(.88, 0, -3.02);
  const car = P.thing((c) => { c.box(0, .3, 0, 3.6, .5, 1.6, '#cfc6a2'); c.tap(-.15, .8, 0, 1.9, .55, 1.45, '#1c2420', .8); c.box(-.15, 1.33, 0, 1.5, .05, 1.16, '#cfc6a2'); for (const x of [-1.15, 1.15]) for (const z of [-.72, .72]) c.cyl(x, .3, z, .3, .18, '#14171a', { rx: 90, n: 9 }); c.box(1.8, .5, .5, .05, .15, .3, ['#ff8a4a', 2.4], { m: 'lit' }); c.box(-1.8, .5, .5, .05, .15, .3, ['#fff3d0', 4], { m: 'lit' }); });
  const boot = P.thing((c) => c.box(.42, 0, 0, .84, .06, 1.4, '#cfc6a2'));
  const gun = P.thing((c) => { c.box(0, 0, 0, .34, .1, .07, ['#7dff9a', .9], { m: 'lit' }); c.box(-.12, -.14, 0, .08, .14, .06, ['#ffb03a', .9], { m: 'lit' }); });
  const drops = P.add(swarm(26, (c) => c.ball(0, 0, 0, .035, ['#bff4ff', 2.2], { n: 5, m: 'lit' }), 'lit')), puddle = P.thing((c) => c.cyl(0, .004, 0, .5, .012, ['#c9f2ee', .55], { n: 14, m: 'lit' })); const wet = P.thing((c) => { c.box(0, 0, .1, .36, .62, .03, '#f0cf3a', { rx: 14 }); c.box(0, 0, -.1, .36, .62, .03, '#f0cf3a', { rx: -14 }); });
  const keys = P.thing((c) => { c.box(0, 1.07, 0, .12, .03, .07, '#1b1d1b'); c.cyl(.1, 1.06, 0, .06, .02, ['#ffcf5a', 1.2], { n: 8, m: 'lit' }); }); keys.position.set(-1.62, 0, -.72);
  const cat = P.thing((c) => { c.ball(0, .13, 0, .13, '#e0a45a', { sx: 1.9, n: 7 }); c.ball(.27, .23, 0, .1, '#e0a45a', { n: 6 }); c.tap(.24, .3, .05, .05, .08, .03, '#e0a45a', .1); c.tap(.24, .3, -.05, .05, .08, .03, '#e0a45a', .1); c.box(-.36, .1, 0, .3, .05, .05, '#e0a45a', { rz: 30 }); });
  const tvb = [-3.05, 2.42, -2.35]; k.box(tvb[0] - .2, tvb[1] - .42, tvb[2] - .2, 1.22, .9, .5, '#1d2320', { ry: 42 }); k.box(tvb[0], 2.8, tvb[2] - .1, .1, .3, .1, '#1d2320');
  const tv = P.add(display(96, 72, news, 1.35)); tv.position.set(tvb[0] - .2 + .185, tvb[1] + .03, tvb[2] - .2 + .205); tv.scale.set(1.08, .76, 1); tv.rotation.set(0, 42 * D, 0, 'YXZ');

  const doors = [[20, 21.6], [45, 47], [49.9, 51.6], [53.4, 54.6], [57.6, 58.4], [58.9, 59.8], [62.8, 64.6], [68.7, 70.2], [88, 89.4], [95, 96.4], [117.2, 118.8]];
  P.each((t) => {
    door.rotation.y = -1.5 * inside(t, doors, .35); // swings out on the pavement
    const drive = smooth(54.6, 58.4, t); car.position.set(.9 - drive * drive * 14 + (t < 18 ? 40 : 0), -.14, -6.7); car.visible = t > 18 && t < 58.4 || t > 116.6; if (t > 116.6) car.position.x = mix(12, .9, smooth(116.6, 117.6, t)); boot.visible = car.visible; boot.position.set(car.position.x + 1.02, .68, -6.7); boot.rotation.z = 1.15 * inside(t, [[51.2, 53.4]], .3);
    for (let i = 0; i < 26; i++) { const s = 47.2 + i * .05, u = t - s; if (u < 0 || u > .62) { drops.hide(i); continue; } drops.put(i, -.55 - 1.7 * u, 1.38 + .5 * u - 4.4 * u * u * .5, -.55 + (hash(i) - .5) * .06, 1); } drops.done();
    const p = smooth(47.6, 49, t) * (1 - smooth(72, 81, t)); puddle.scale.set(Math.max(.001, p), 1, Math.max(.001, p * .7)); puddle.position.set(-1.1, 0, -.5); puddle.visible = p > .01; wet.visible = t > 71.4 && t < 98; wet.position.set(-.75, 0, .35);
    gun.visible = false; keys.visible = t > 47 && t < 58.7;
    cat.visible = t > 99.5 && t < 115.6; const cx = tl(t, [[99.5, -1.7], [103, .7], [106, .7], [109.5, -1.1], [114.4, -1.1], [115.6, 1.6]]); cat.position.set(-1.9, 1.06 + Math.abs(Math.sin(t * 7)) * .02, cx * -.55 + .1); cat.rotation.y = Math.PI / 2;
    tv.show(t < 14 ? `fall ${Math.floor(t * 4)}` : t < 115.8 ? `old ${Math.floor(t * 2)}` : `jack ${Math.floor(t * 3)}`);
  });

  P.actor('clerk', [[-9, -2.75, -.1, 'read', { r: 90, hold: 'mag' }], [20.6, -2.75, -.1, 'wave', { r: 130 }], [22, -2.75, -.1, 'read', { r: 90, hold: 'mag' }], [39, -2.75, -.1, 'mop', { r: 90, hold: '' }], [44, -2.75, -.1, 'offer'], [46.4, -2.75, -.1, 'up', { r: 100, b: .16 }], [48.3, -2.75, -.1, 'lookDown', { r: 100, b: .5 }], [49.2, -2.75, -.1, 'hips', { r: 110 }], [51.9, -2.75, -.1, 'offer', { r: 90 }], [52.8, -2.75, -.1, 'arms', { r: 100 }], [55.2, -2.75, -.1, 'shrug', { r: 90 }], [56, -2.75, -.1, 'wave', { r: 80 }], [58.2, -2.75, -.1, 'point', { r: 110, b: .15 }], [59.4, -2.75, -.1, 'read', { r: 90, hold: 'mag' }], [63.6, -2.75, -.1, 'up', { r: 105, hold: '' }], [65.2, -2.75, -.1, 'shrug', { r: 105 }], [66.2, -2.75, -.1, 'point', { r: 130 }], [67.6, -2.75, -.1, 'arms', { r: 100 }], [70.6, -2.75, -.1, 'walk'], [71, -2.75, 1.9, 'walk'], [72, -.7, 1.5, 'mop', { r: 200, hold: 'mop' }], [74, -.7, 1.5, 'mop', { r: 200 }], [75, -.6, .5, 'mop', { r: 210 }], [82, -.6, .5, 'walk', { hold: 'mop' }], [83, -.7, 1.5, 'walk'], [84.4, -2.75, 1.9, 'walk'], [85.4, -2.75, -.1, 'read', { r: 90, hold: 'mag' }], [91.6, -2.75, -.1, 'offer', { hold: '' }], [94, -2.75, -.1, 'read', { hold: 'mag' }], [98, -2.75, -.1, 'sleep', { r: 90, hold: '', b: .8 }], [116.4, -2.75, -.1, 'lookUp', { r: 170, b: .3 }], [117.6, -2.75, -.1, 'up', { r: 170 }], [200, -2.75, -.1]]);
  P.actor('lady', [[20.4, 1.45, -4, 'walk'], [22, 1.6, -1, 'look', { r: 80 }], [25, 1.7, -.2, 'walk'], [27, 1.9, .9, 'reach', { r: 90 }], [28.4, 1.9, .9, 'watch'], [31, 1.9, .9, 'walk'], [32.4, 1.7, 1.8, 'watch', { r: 170 }], [37, 1.7, 1.8, 'walk'], [39.4, -1.05, .6, 'offer', { r: -90 }], [44.4, -1.05, .6, 'carry', { r: -90, hold: 'bags' }], [46.6, -1.05, .6, 'carry', { r: 160, hold: 'bags' }], [48.9, -1.05, .6, 'offer', { r: 110, hold: '' }], [49.6, -1.05, .6, 'stand', { r: 130 }], [50.1, -1.05, .6, 'walk'], [52, 1.42, -3, 'walk'], [52.7, .7, -5.1, 'wave', { r: 90 }], [54.2, .7, -5.1, 'walk'], [54.7, .5, -5.9]]);
  P.actor('dickMask', [[45.1, 1.45, -4.4, 'sneak'], [46.5, -.3, -.55, 'aimShy', { r: -84, hold: 'gun', b: .16 }], [48.5, -.3, -.55, 'look', { r: 0, hold: 'gun' }], [48.9, -.55, .35, 'offer', { r: -60, hold: '' }], [49.5, -.55, .35, 'carry', { r: -20, hold: 'bags' }], [49.9, -.55, .35, 'carry'], [51.0, 1.42, -3.1, 'carry'], [51.8, 2.0, -5.2, 'offer', { r: 190, hold: 'bags' }], [52.6, 2.0, -5.2, 'wave', { r: -90, hold: '' }], [53.4, 2.0, -5.2, 'walk'], [54.6, -.3, -.4, 'point', { r: -84, b: .16 }], [55.1, -.3, -.4, 'pat2', { r: -84 }], [56, -.3, -.4, 'shrug', { r: -60 }], [56.7, -.3, -.4, 'walk'], [57.6, 1.2, -3.4], ]);
  P.actor('dickMask', [[58, 1.4, -4, 'walk'], [58.6, -1.1, -.7, 'reach', { r: -90, b: .12 }], [58.9, -1.1, -.7, 'walk', { hold: 'keys' }], [59.7, 1.4, -4.4]]);
  P.actor('janeMask', [[45.4, 1.45, -4.6, 'walk'], [46.9, .75, -1.5, 'hips', { r: -80 }], [47.8, .75, -1.5, 'arms', { r: -70 }], [48.7, .75, -1.5, 'watch', { r: -20 }], [50.2, .75, -1.5, 'walk'], [51, -.1, -1.95, 'offer', { r: 200 }], [51.6, -.1, -1.95, 'walk', { hold: 'cup' }], [52, -1.05, -.9, 'offer', { r: -90, hold: 'cup' }], [52.9, -1.05, -.9, 'drink', { r: -40, hold: 'cup' }], [55.2, -.9, -1.2, 'drink', { r: 60 }], [56.6, -.9, -1.2, 'walk', { hold: 'cup' }], [57.9, 1.4, -4.2]]);
  P.actor('ozRob', [[62.9, 1.45, -4.2, 'walk', { hold: 'dark' }], [63.8, -.4, -.5, 'aim2', { r: -90, hold: 'dark', b: .15 }], [65.3, -.4, -.5, 'shrug', { r: -90 }], [66.4, -.4, -.5, 'look', { r: 60 }], [67.8, -.4, -.5, 'slumpStand', { r: 40 }], [68.6, -.4, -.5, 'walk', { hold: '' }], [70, 1.45, -4.4]]);
  P.actor('debRob', [[63.1, 1.45, -4.6, 'walk', { hold: 'dark' }], [64.4, .5, -.9, 'aim2', { r: -90, hold: 'dark' }], [65.9, .5, -.9, 'hips', { r: -120, hold: '' }], [67.2, .3, -.7, 'point', { r: -80 }], [68.3, .3, -.7, 'walk'], [69.4, 1.45, -4.4]]);
  P.actor('manB', [[88, 1.45, -4.2, 'walk'], [90, .6, -.6, 'polite', { r: -90 }], [91, .6, -.6, 'walk'], [91.6, -1.0, -.3, 'offer', { r: -90 }], [93.4, -1.0, -.3, 'drink', { hold: 'cup', r: 40 }], [95, -1.0, -.3, 'walk', { hold: 'cup' }], [96.3, 1.45, -4.2]]);
  P.actor('lady', [[117.4, 1.45, -4.2, 'walk'], [118.8, .4, -1.4, 'lookUp', { r: -75 }], [119.4, .4, -1.4, 'up', { r: -75 }], [200, .4, -1.4]]);
  P.actor('womB', [[1, 1.45, -4.2, 'walk'], [3, 1.7, .4, 'reach', { r: 90 }], [5, 1.7, .4, 'watch'], [9, 1.7, .4, 'walk'], [10.6, -1.0, -.2, 'offer', { r: -90 }], [13, -1.0, -.2, 'lookUp', { r: -130 }], [16, -1.0, -.2, 'walk', { hold: 'cup' }], [18, 1.45, -4.4]]);
  P.actor('manA', [[-9, -.35, -1.9, 'drink', { r: 160, hold: 'cup' }], [7, -.35, -1.9, 'lookUp', { r: -110 }], [15, -.35, -1.9, 'slumpStand', { r: 100 }], [17.4, -.35, -1.9, 'walk'], [19.4, 1.45, -4.4]]);

  P.cam = { at: [2.55, 2.85, 3.75], to: [-.42, 1.12, -1.55], fov: 49 };
  P.sky = '#0b120e'; P.fog = [14, 50];
  P.light = { hemi: ['#e6ffdc', '#5f7a58', .5], key: { from: [1.2, 2.9, 2.0], to: [-.9, .2, -.9], a: 1.0, p: .7, c: '#f3ffe6', i: 46, far: 12, f: (t) => 1 - .22 * (Math.sin(t * 37) > .95) }, pts: [[-3.1, 1.6, -1.0, '#d0fff0', 5], [1.8, 3.8, -4.6, '#f2ffdc', 60], [-2.6, 2.3, -1.6, '#cfe8ff', 1.5]] };
  P.look = { lift: [.03, .10, .03], tint: [.86, 1, .72], chroma: .5 };
  return P.finish();
}
// Late television. The price at nine o'clock; an old film; and the man reading a page somebody has handed him.
function news(g, s, w, h) {
  const [k, n] = s.split(' '), i = +n; g.fillStyle = '#0b1420'; g.fillRect(0, 0, w, h);
  if (k === 'fall') { g.strokeStyle = '#2b4560'; for (let y = 8; y < 60; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = '#eafcff'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= Math.min(96, 20 + i * 1.6); x += 3) { const y = 14 + hash(x) * 5 + (x > 38 ? Math.min(46, (x - 38) * 1.9) : 0); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.fillStyle = '#eafcff'; g.fillRect(0, 62, w, 10); g.fillStyle = '#0b1420'; g.font = '700 9px B612,sans-serif'; g.fillText('GLOBODYNE 0.00', 4, 70); }
  else if (k === 'old') { const v = 40 + 30 * hash(i); g.fillStyle = `rgb(${v + 70},${v + 90},${v + 120})`; g.fillRect(0, 0, w, h); g.fillStyle = '#10151d'; g.beginPath(); g.arc(34 + 3 * Math.sin(i), 32, 12, 0, 7); g.fill(); g.fillRect(20, 44, 30, 30); g.beginPath(); g.arc(66, 34 + 2 * Math.sin(i * 1.4), 10, 0, 7); g.fill(); g.fillRect(55, 45, 24, 30); }
  else { g.fillStyle = '#d6ecff'; g.fillRect(0, 0, w, h); g.fillStyle = '#23252e'; g.beginPath(); g.arc(48 + (i % 2), 20, 9, 0, 7); g.fill(); g.fillRect(34, 30, 28, 26); g.fillStyle = '#7a5a34'; g.fillRect(28, 44, 40, 18); g.fillStyle = '#fff'; g.fillRect(40, 36, 16, 10); g.fillStyle = '#16233a'; g.fillRect(0, 58, w, 14); g.fillStyle = '#fff'; g.font = '700 11px B612,sans-serif'; g.fillText('$400,000,000', 7, 69); }
}

// ================================================================ CAM 5, the Harpers' front yard
export function yard() {
  const P = new Place('front yard', 0, 0), k = P.kit;
  const siding = '#d9c9a6', trim = '#f2ead6';
  k.box(0, -.12, 4, 40, .1, 40, '#3f3a34'); // everything under the town
  k.box(-.4, -.04, -1.2, 9, .05, 6.4, '#5a3d27'); for (let i = 0; i < 46; i++) k.ball(-4.5 + hash(i) * 8.2, .0, -3.9 + hash(i + 90) * 5.2, .05 + hash(i + 9) * .09, i % 3 ? '#6b4a30' : '#4a3120', { n: 5, sy: .6 }); // bare soil
  k.cyl(-2.4, .015, -1.4, .035, 3.4, '#cfcabb', { rz: 90, ry: 24, n: 6 }); k.ball(-3.6, .07, -.3, .09, '#d9e05a', { n: 7 }); k.box(2.9, .01, -2.6, .3, .05, .12, '#d97a4a', { ry: 40 });
  for (let i = 0; i < 6; i++) k.box(1.1, 0, -3.5 + i * .98, .92, .03, .9, '#b9ae98'); k.box(0, -.02, 2.05, 40, .06, 1.2, '#a89e8a'); for (let i = 0; i < 16; i++) k.box(-15 + i * 2, .042, 2.05, .04, .006, 1.2, '#7a7264'); k.box(0, -.06, 2.75, 40, .1, .16, '#c2b79f'); k.box(0, -.1, 6, 40, .05, 6.4, '#46413b');
  // house: 4 windows, one porch, worth less than they owe on it
  k.box(-.6, 0, -6.2, 8.8, 3.5, 3.4, siding); for (let i = 0; i < 13; i++) k.box(-.6, .25 + i * .26, -4.485, 8.8, .03, .03, '#b7a783');
  k.put(roof(), -.6, 4.55, -6.0, 9.8, 2.1, 5.0, '#6a4a3a'); k.box(-.6, 3.45, -4.0, 9.8, .14, 1.1, trim); k.box(-3.3, 4.2, -6, .8, 2.4, .8, '#8a5a44');
  k.box(1.1, 0, -4.42, 1.2, 2.3, .1, trim); k.box(1.1, .05, -4.36, .94, 2.1, .06, '#7a3f2c'); k.box(1.1, 1.5, -4.32, .6, .4, .02, ['#ffd58a', 1.8], { m: 'lit' }); k.box(1.1, 0, -4.0, 1.7, .16, .8, '#cbbfa5'); k.box(1.1, 2.5, -3.95, 2.0, .12, 1.1, trim); for (const x of [.24, 1.96]) k.box(x, .1, -3.5, .1, 2.45, .1, trim); k.box(1.62, 1.95, -4.3, .14, .22, .14, ['#ffe2a0', 6], { m: 'lit' });
  for (const [x, w] of [[-2.6, 2.1], [3.0, 1.1]]) { k.box(x, .85, -4.45, w + .24, 1.55, .08, trim); k.box(x, .97, -4.39, w, 1.3, .04, ['#ffc873', x < 0 ? 1.0 : .75], { m: 'lit' }); k.box(x, .97, -4.36, .05, 1.3, .03, trim); k.box(x, 1.6, -4.36, w, .05, .03, trim); }
  k.box(3.55, 0, 1.05, .08, 1.05, .08, trim); k.box(3.55, 1.0, 1.05, .22, .24, .42, '#8d97a0'); k.sign(sign('HARPER', { px: 40, fg: '#2a2018' }), 3.55, 1.12, 1.27, .13);
  k.sign(sign('2000', { px: 50, fg: '#fff', bg: '#34508a' }), 5.6, .55, 1.0, .42); k.sign(sign('EITHER ONE', { px: 34, fg: '#34508a', bg: '#f2ead6' }), 5.6, .26, 1.0, .2, { w: .72 }); k.box(5.6, 0, .97, .03, .3, .03, '#ddd');
  // next door
  k.box(8.0, -.02, -1.2, 8.2, .06, 6.4, '#5f9a3c'); for (let i = 0; i < 8; i++) if (i % 2) k.box(4.4 + i * 1.0, .0, -1.2, 1, .045, 6.4, '#6fae48'); for (let i = 0; i < 9; i++) k.ball(3.95, .2, -4 + i * .62, .3, i % 2 ? '#3f6b30' : '#4a7a38', { n: 6, sy: .9 }); k.box(9.4, 0, -6.4, 7, 3.2, 3.4, '#a9b0a0'); k.box(8.2, 1, -4.65, 1.2, 1.1, .04, ['#ffdf9e', .8], { m: 'lit' });
  k.cyl(5.3, 0, -.9, .05, .3, '#8d97a0', { n: 6 });
  lamp(k, -4.9, 2.2, 5.6, '#ffb45a', .32, .9, 2.8);
  const COL = [-3.9, -2.9, -1.9, -.9, .1, 2.1, 3.1], ROW = [1, 0, -1, -2, -3], START = [12.9, 16.6, 20.3, 14.7, 24.9, 18.4, 22.1], PACE = [.78, .78, .78, .78, 1, .78, .78];
  const sod = P.add(swarm(35, (c) => { c.box(0, 0, 0, .985, .07, .985, '#ffffff'); })); const col = new Color(), greens = ['#8fc24a', '#6d9f3c', '#a9cc5e', '#5a8f46', '#86b53a', '#74a860', '#b4c86a', '#4f8a3a', '#9ab04a'];
  for (let i = 0; i < 35; i++) sod.setColorAt(i, col.set('#79b043'));
  const rolls = [0, 1].map(() => P.thing((c) => { c.cyl(0, -.5, 0, .5, 1, '#4f3522', { n: 12 }); c.cyl(0, -.51, 0, .42, 1.02, '#7db346', { n: 12 }); c.cyl(0, -.52, 0, .27, 1.04, '#4f3522', { n: 12 }); c.cyl(0, -.53, 0, .15, 1.06, '#7db346', { n: 10 }); }));
  const truck = P.thing((c) => { c.box(0, .55, 0, 4, .2, 1.9, '#7d8a5a'); for (const z of [-.92, .92]) c.box(0, .75, z, 4, .5, .06, '#8f9c68'); c.box(-2.95, .5, 0, 1.6, 1.0, 1.9, '#a9b680'); c.tap(-2.85, 1.5, 0, 1.3, .7, 1.7, '#20241c', .85); for (const x of [-2.9, .9]) c.cyl(x, .4, -.9, .4, .26, '#141512', { rx: 90, n: 10 }), c.cyl(x, .4, .9, .4, .26, '#141512', { rx: 90, n: 10 }); });
  const load = [0, 1, 2, 3, 4, 5].map((i) => P.thing((c) => { c.cyl(0, -.55, 0, .3, 1.1, '#4f3522', { n: 10 }); c.cyl(0, -.56, 0, .24, 1.12, '#7db346', { n: 10 }); c.cyl(0, -.57, 0, .12, 1.14, '#4f3522', { n: 8 }); })), box = P.thing((c) => { c.box(0, 0, 0, .56, .32, .38, '#c9a876'); for (let i = 0; i < 6; i++) c.box(.12 + Math.cos(i) * .06, .4, Math.sin(i) * .06, .04, .3, .02, '#6fae5a', { rz: Math.cos(i) * 34, rx: Math.sin(i) * 34 }); });
  const water = P.add(swarm(120, (c) => c.box(0, 0, 0, .035, .035, .035, ['#fff0cf', 1.9], { m: 'lit' }), 'lit')), hole = P.thing((c) => { c.ball(0, .05, 0, .3, '#3a2616', { n: 8, sy: .4 }); c.ball(.4, .08, .1, .2, '#6b4a30', { n: 6, sy: .7 }); });
  const gn = P.thing((c) => { c.cyl(0, 0, 0, .12, .26, '#5a7aa8', { n: 7 }); c.ball(0, .34, 0, .1, '#c99b7a', { n: 6 }); c.cyl(0, .38, 0, .11, .3, '#e8a05a', { r2: .01, n: 7 }); }); gn.position.set(4.7, 0, .7);
  // which square is where, and when it came home
  const LAY = [...Array(35)].map((_, i) => 86.9 + (Math.floor(i / 5) * .62 + (i % 5) * .13) * 1.02 + hash(i) * .25);
  P.each((t) => {
    for (let i = 0; i < 35; i++) {
      const c = Math.floor(i / 5), r = i % 5, off = START[c] + (r * .32 + .1) * PACE[c], on = LAY[i];
      if (t < off) { sod.setColorAt(i, col.set((c + 0) % 2 ? '#6fa53e' : '#82b94a')); sod.put(i, COL[c], .03, ROW[r]); }
      else if (t > on) { const d = 1 - span(on, on + .22, t); sod.setColorAt(i, col.set(greens[Math.floor(hash(i * 3.3) * 9)])); sod.put(i, COL[c] + (hash(i) - .5) * .08, .03 + d * .8, ROW[r] + (hash(i + 4) - .5) * .08, 1, d * .5, (hash(i + 2) - .5) * .14, 0); }
      else sod.hide(i);
    } sod.done();
    rolls.forEach((m) => m.visible = false);
    START.forEach((s, c) => { const u = (t - s) / (1.7 * PACE[c]); if (u < 0 || t > s + 2.15 * PACE[c]) return; const m = rolls[c % 2], v = clamp(u), R = .1 + .3 * Math.sqrt(v); m.visible = true; m.scale.set(R * 2, 1, R * 2); m.position.set(COL[c], R + .02, 1.5 - v * 5); m.rotation.set(0, v * 22, Math.PI / 2, 'ZYX'); });
    const go = smooth(28, 31, t), come = 1 - span(9.8, 11.5, t); truck.visible = t > 9.8 && t < 31; truck.position.set(4.3 + go * go * 12 - come * come * 18, 0, 4.1); truck.rotation.y = Math.PI;
    load.forEach((m, i) => { m.visible = truck.visible && t > [15.8, 17.6, 19.5, 21.3, 23.2, 25][i]; m.position.set(truck.position.x - 1.3 + (i % 3) * .66 + (i > 2 ? .3 : 0), 1.0 + (i > 2 ? .5 : 0), 4.1); m.rotation.x = Math.PI / 2; });
    box.visible = t > 23.4 && t < 33.5; box.position.set(.95, .03, 1.0);
    const sp = Math.max(inside(t, [[28.4, 34.4]], .3), inside(t, [[60, 66]], .3), inside(t, [[100, 108]], .3));
    for (let i = 0; i < 120; i++) { if (sp < .02) { water.hide(i); continue; } const ph = (t * 1.5 + hash(i)) % 1, a = hash(i + 7) * .5 + Math.floor(i / 30) * 1.571 + (t - ph / 1.5) * 1.9, R = ph * 2.7 * sp; water.put(i, 5.3 + Math.cos(a) * R, .3 + (4.6 * ph * (1 - ph * .98)) * .42 * sp, -.9 + Math.sin(a) * R, 1 + hash(i + 2)); } water.done();
    hole.visible = t > 40 && t < 86; hole.position.set(-2.2, 0, .2); hole.scale.setScalar(smooth(39, 54, t) + .001); gn.visible = t < 95.4;
  });

  // The landscapers, who could not be nicer about it
  const crew = (cols, tone) => { let K = []; for (const c of cols) { const s = START[c], x = COL[c]; K.push([s - .3, x, 2.2, 'work', { r: 180 }], [s, x, 1.95, 'work', { r: 180 }], [s + 1.33, x, -2.95, 'crouch', { r: 180 }], [s + 1.68, x, -2.95, 'carry', { hold: 'roll' }]); K.push([s + 2.65, c > 4 ? 3.0 : x + .5, 1.6, 'carry', { hold: 'roll' }], [s + 3.1, 3.7, 2.9, 'offer', { r: 0, hold: '' }], [s + 3.3, 3.7, 2.9, 'walk', { hold: '' }]); } return K; };
  const a = crew([0, 1, 2]), b = crew([3, 5, 6]);
  P.actor('mower', [[11.6, 3.6, 3.1, 'walk'], ...a, [24.2, .1, 2.1, 'work', { r: 180 }], [24.9, .1, 1.95, 'work', { r: 180 }], [26.6, .1, -2.95, 'crouch', { r: 180 }], [27, .1, -2.95, 'carry', { hold: 'roll' }], [28, 2.0, 1.6, 'carry', { hold: 'roll' }], [28.4, 3.6, 3.1]].sort((p, q) => p[0] - q[0]));
  P.actor('mower', [[11.8, 4.2, 3.1, 'walk'], [12.7, -.9, 2.4, 'hips', { r: 150 }], [13.9, -.9, 2.4, 'hips', { r: 150 }], ...b, [26.8, 2.6, 2.2, 'wave', { r: -100 }], [28.2, 2.6, 2.2, 'walk'], [28.9, 3.6, 3.1]].sort((p, q) => p[0] - q[0]));
  P.actor('mower', [[11.6, 3.0, 3.1, 'walk', { hold: 'clip' }], [12.4, 1.1, .7, 'offer', { r: 180, hold: 'clip' }], [14.6, 1.1, .7, 'watch', { r: 180, hold: 'clip' }], [15.9, 1.1, .7, 'wave', { r: 190, hold: 'clip' }], [17, 1.1, 1.0, 'read', { r: -60, hold: 'clip' }], [22.9, 1.1, 1.0, 'sorry', { r: -80, hold: 'clip' }], [23.9, 1.1, 1.0, 'point', { r: -84, hold: 'clip' }], [25.3, 1.1, 1.0, 'clap', { r: -84 }], [27, 1.1, 1.0, 'wave', { r: -90 }], [28, 1.1, 1.0, 'walk'], [29, 3.6, 3.1]]);
  P.actor('jane', [[-9, 1.1, -.3, 'arms', { r: 0 }], [5, 1.1, -.3, 'hips', { r: -40 }], [10.6, 1.1, -.3, 'look', { r: 40 }], [12.8, 1.1, -.3, 'write', { r: 0, hold: 'pen' }], [15, 1.1, -.3, 'hips', { r: -40, hold: '' }], [17.6, 1.1, -.3, 'walk'], [18.4, 1.1, -2.2, 'arms', { r: -10 }], [19.4, 1.1, -2.2, 'wave', { r: -30 }], [20.6, 1.1, -2.2, 'stand', { r: -20 }], [24.4, 1.1, -2.2, 'shrug', { r: -20 }], [26, 1.1, -2.2, 'arms', { r: -20 }], [27.6, 1.1, -2.2, 'walk'], [28.2, .3, -1.2, 'stand', { r: -10 }], [29.4, .3, -1.2, 'walk'], [31, 1.1, -4.5]]);
  P.actor('dick', [[19.8, -7, 2.05, 'carry', { hold: 'box' }], [21.6, -.7, 2.05, 'look', { r: 190, hold: 'box' }], [22.3, -.7, 2.05, 'walk', { hold: 'box' }], [22.8, .1, .5, 'lookDown', { r: 160 }], [23.4, .1, .5, 'shrug', { r: 80, hold: '' }], [24, .1, .5, 'lookDown', { r: 90 }], [24.3, .1, .5, 'stepOffL', { r: 90, b: .3 }], [24.75, .1, .5, 'stepOffR', { r: 90, b: .3 }], [25.15, .1, .5, 'walk'], [25.55, -.95, .1, 'sorry', { r: 90 }], [26.4, -.95, .1, 'look', { r: 40 }], [28.1, -.95, .1, 'slumpStand', { r: 10 }], [29, -.95, .1, 'walk'], [30.2, 1.1, -4.5]]);
  P.actor('dickTowel', [[30.4, 1.1, -4.4, 'walk', { hold: 'sponge' }], [31.3, 2.6, -1.8, 'sneak', { hold: 'sponge' }], [32.0, 5.0, -.5, 'scrub', { r: -30, hold: 'sponge suds' }], [33.0, 5.0, -.5, 'scrub2', { r: 60 }], [34, 5.0, -.5, 'scrub', { r: 170 }], [34.6, 5.0, -.5, 'flail', { r: -80 }], [34.9, 5.0, -.5, 'walk'], [36.6, 1.1, -4.4]]);
  // Blanca goes home with the television and a receipt
  P.actor('womB', [[43, 1.1, -4.4, 'carry', { hold: 'telly' }], [45.4, 1.1, .6, 'offer', { r: 170, hold: 'telly' }], [46.4, 1.1, .6, 'nod', { r: 170, hold: 'telly' }], [47.4, 1.1, .6, 'carry', { hold: 'telly' }], [51, 8, 2.2]]);
  P.actor('jane', [[44, 1.1, -3.6, 'arms', { r: 0 }], [46.2, 1.1, -3.6, 'wave', { r: 10 }], [49.6, 1.1, -3.6, 'walk'], [50.4, 1.1, -4.6]]);
  P.actor('billy', [[36.4, 1.1, -4.4, 'walk'], [37.6, 1.1, -3.0, 'sitStep', { r: -20 }], [58, 1.1, -3.0, 'wave', { r: 40 }], [60, 1.1, -3.0, 'walk'], [61.4, 4.6, -.2, 'up', { r: 60 }], [65.6, 4.6, -.2, 'walk'], [67.4, 1.1, -3.0, 'sitSleep', { r: -10 }], [86, 1.1, -3.0, 'up', { r: -10, b: .5 }], [87.6, 1.1, -3.0, 'sitStep', { r: -10 }], [93, 1.1, -3.0, 'walk'], [94, 1.1, -4.5]], { seatK: .8 });
  const dog = new Dog([[34, 1.1, -4.4, 'run'], [35.4, -2.0, .4, 'dig', -70], [54, -2.0, .4, 'run'], [55.2, 2.4, 1.2, 'run'], [56.4, -3, -2.4, 'run'], [57.8, .4, -2.4, 'sit', 30], [60.4, .4, -2.4, 'run'], [61.6, 5.4, .4, 'run'], [62.4, 6.2, -1.6, 'run'], [63.2, 4.6, -1.4, 'run'], [64, 5.8, .2, 'run'], [66, 4.8, .1, 'run'], [67.6, .3, -2.7, 'sleep', 60], [86.4, .3, -2.7, 'sit', 20], [92.4, .3, -2.7, 'run'], [93.6, -2.4, -.4, 'sleep', 40], [101.4, -2.4, -.4, 'sit', 80], [104, -2.4, -.4, 'run'], [105.4, 2.6, -.6, 'run'], [106.8, -3.4, .6, 'run'], [108.2, .4, 1.8, 'sit', 0], [200, .4, 1.8, 'sit', 0]]); P.add(dog.root); P.each((t) => dog.at(t));
  // Turf, by hand, in the dark
  P.actor('dickSod', [[86, .4, 6, 'carry', { hold: 'turf' }], [86.8, -2.6, 1.4, 'work', { r: 180, hold: '' }], [87.6, -3.3, -1.6, 'pat', { r: 200 }], [88.2, -3.3, -1.6, 'walk', { hold: 'sod' }], [88.6, -1.6, -.4, 'pat', { r: 150, hold: '' }], [89.3, -1.6, -.4, 'walk', { hold: 'sod' }], [89.8, .1, -1.8, 'pat', { r: 120, hold: '' }], [90.5, .1, -1.8, 'walk', { hold: 'sod' }], [91, 2.4, -.6, 'pat', { r: 180, hold: '' }], [91.7, 2.4, -.6, 'walk'], [92.2, 1.45, .45, 'reach2', { r: -84 }], [93, 1.45, .5, 'hips', { r: -40 }], [94, 1.45, .5, 'walk'], [95, 1.1, -4.4]]);
  P.actor('janeSod', [[86.1, 1.2, 6.2, 'carry', { hold: 'turf' }], [87, -.8, 1.3, 'offer', { r: -60, hold: 'sod' }], [88, -.8, 1.3, 'work', { r: 190, hold: '' }], [89, .1, .4, 'work', { r: 170 }], [90, 1.9, .8, 'offer', { r: 160, hold: 'sod' }], [91, 1.9, .8, 'work', { r: 160, hold: '' }], [91.8, .75, .55, 'arms', { r: 80 }], [92.9, .75, .55, 'lookDown', { r: -38, hold: 'hand' }], [94, .75, .55, 'walk', { hold: 'hand' }], [95.2, 1.1, -4.4]]);
  P.actor('debRob', [[93.4, 10, .9, 'sneak'], [95.2, 5.0, .9, 'crouch', { r: -90 }], [95.6, 5.0, .9, 'carry', { hold: 'gnome' }], [97.4, 10, 1.4]]);
  P.actor('ozRob', [[93.6, 11, 2.1, 'sneak'], [95.4, 6.4, 2.1, 'look', { r: 180 }], [96, 6.4, 2.1, 'walk'], [97.6, 11, 2.2]]);
  P.actor('womA', [[70, 10, 2.1, 'walk'], [73.4, 2.6, 2.1, 'lookDown', { r: 190 }], [75, 2.6, 2.1, 'shrug', { r: 190 }], [76, 2.6, 2.1, 'walk'], [79.6, -7, 2.1]]);
  P.actor('womA', [[109, -7, 2.1, 'walk'], [111.6, -1.4, 2.1, 'lookDown', { r: 180 }], [112.6, -1.4, 2.1, 'clap', { r: 180 }], [114, -1.4, 2.1, 'walk'], [117, 8, 2.1]]);
  P.actor('billy', [[113, 1.1, -4.4, 'walk', { hold: 'case' }], [114.8, 1.1, 1.6, 'look', { r: 0, hold: 'case' }], [116, 1.1, 1.6, 'wave', { r: -50 }], [200, 1.1, 1.6]]);

  P.town = true; P.cam = { at: [-2.5, 4.05, 8.5], to: [.55, 1.0, -1.7], fov: 42, pan: (t) => [1.7 * inside(t, [[30.6, 36], [60.6, 66], [93.6, 97.6]], 1.2)] };
  const night = new Color('#0a0a14'), dawn = new Color('#8a5a4a'), sky = new Color(); P.sky = (t) => sky.copy(night).lerp(dawn, smooth(104, 122, t) * .8); P.fog = [24, 90];
  P.light = { hemi: ['#ffcf9a', '#4a3424', .62], key: { from: [-4.2, 6.4, 4.4], to: [1.0, 0, -1.8], a: .74, p: .75, c: '#ffc074', i: 640, far: 24 }, pts: [[1.5, 2.2, -3.6, '#ffd89a', 5], [-2.6, 1.9, -3.4, '#ffc873', 6], [6.2, 4.6, 1.5, '#ffbe78', 34]] };
  P.look = { lift: [.15, .058, .015], tint: [1, .76, .42], chroma: .56 };
  return P.finish();
}
let _roof; function roof() { if (_roof) return _roof; const k = new Kit(); // a plain gable, as a unit solid
  const a = [-.5, -.5, .5], b = [.5, -.5, .5], c = [.5, .5, 0], d = [-.5, .5, 0], e = [-.5, -.5, -.5], f = [.5, -.5, -.5], tri = [a, b, c, a, c, d, f, e, d, f, d, c, e, a, d, b, f, c, a, e, f, a, f, b].flat();
  const pos = { count: tri.length / 3, array: new Float32Array(tri) }; const n = new Float32Array(tri.length).fill(0); for (let i = 1; i < n.length; i += 3) n[i] = 1; return _roof = { attributes: { position: { count: pos.count, array: pos.array, getX: (i) => pos.array[i * 3], getY: (i) => pos.array[i * 3 + 1], getZ: (i) => pos.array[i * 3 + 2] }, normal: { array: n } } }; }

// ================================================================ CAM 6, Ameribanx
export function bank() {
  const P = new Place('ameribanx', -120, 160), k = P.kit;
  checker(k, -6, -4, 12, 8, 1, '#e6e0ea', '#b9b0c4'); k.box(0, -.15, 0, 14, .1, 11, '#8f86a0');
  k.box(0, 0, -4.1, 12.4, 4.6, .2, '#cfc6d6'); k.box(0, 0, -3.98, 12.4, 1.1, .06, '#8f7f9c'); k.box(-6.1, 0, 0, .2, 4.6, 9, '#c4bacd'); k.box(6.1, 0, 0, .2, 4.6, 9, '#c4bacd');
  for (const x of [-5.0, 1.75]) { k.cyl(x, 0, -3.5, .36, 4.4, '#efe9f0', { n: 10, r2: .3 }); k.cyl(x, 0, -3.5, .5, .24, '#d9d0de', { n: 10 }); k.cyl(x, 3.9, -3.5, .34, .3, '#d9d0de', { n: 10, r2: .54 }); }
  k.sign(sign('AMERIBANX', { px: 60 }), -1.6, 3.2, -3.9, .9, { c: '#4a3560' });
  // tellers
  k.box(-1.6, 0, -2.5, 6.0, 1.08, .6, '#7a5a6a'); k.box(-1.6, 1.08, -2.5, 6.2, .07, .78, '#f0eaf0'); for (let i = 0; i < 3; i++) { const x = -3.6 + i * 2; k.box(x, .12, -2.18, 1.7, .8, .04, '#8f6c7c'); for (let j = 0; j < 9; j++) if (j < 3 || j > 5) k.box(x - .8 + j * .2, 1.15, -2.55, .025, .9, .025, '#e0b45a'); k.box(x, 2.04, -2.55, 1.75, .07, .07, '#e0b45a'); k.box(x, 1.15, -2.3, .34, .02, .2, '#3a3040'); } for (const x of [-4.6, -2.6, -.6, 1.4]) k.box(x, 1.12, -2.55, .1, 1.1, .1, '#e0b45a');
  // the vault
  k.cyl(4.0, 1.75, -3.95, 1.5, .2, '#8d8698', { rx: 90, n: 24 }); const vault = P.thing((c) => { c.cyl(0, -.14, 0, 1.32, .28, '#c9c4d4', { rx: 90, n: 24 }); c.cyl(0, -.14, .17, 1.08, .1, '#aaa3b8', { rx: 90, n: 24 }); for (let i = 0; i < 12; i++) { const a = i * 30 * D; c.cyl(Math.cos(a) * 1.18, Math.sin(a) * 1.18 - .1, .16, .07, .1, '#e0b45a', { rx: 90, n: 6 }); } }); vault.position.set(4.0, 1.75, -3.75);
  const wheel = P.thing((c) => { for (let i = 0; i < 5; i++) c.box(0, 0, 0, .07, .62, .07, '#e0b45a', { rz: i * 72, pre: null }); c.cyl(0, -.06, 0, .16, .14, '#e0b45a', { rx: 90, n: 8 }); }); wheel.position.set(4.0, 1.75, -3.42);
  // the queue
  const POSTS = [[-2.6, .9], [-.6, .9], [1.4, .9], [-2.6, -.5], [-.6, -.5], [1.4, -.5]]; for (const [x, z] of POSTS) { k.cyl(x, 0, z, .17, .05, '#e0b45a', { n: 10 }); k.cyl(x, .05, z, .035, .95, '#e0b45a', { n: 6 }); k.ball(x, 1.02, z, .07, '#e0b45a', { n: 6 }); }
  const rope = (x0, x1, z) => { for (let i = 0; i < 8; i++) { const u = (i + .5) / 8, s = (u) => .9 - .26 * 4 * u * (1 - u); k.box(mix(x0, x1, u), s(u) - .03, z, (x1 - x0) / 8 + .02, .055, .055, '#7a4a8a', { rz: Math.atan2(s((i + 1) / 8) - s(i / 8), (x1 - x0) / 8) / D }); } }; rope(-2.6, -.6, .9); rope(-.6, 1.4, .9); rope(-2.6, -.6, -.5); rope(-.6, 1.4, -.5);
  k.sign(sign('PLEASE WAIT\nTO BE SERVED', { px: 30, fg: '#3a3040', bg: '#fff8ea' }), 1.4, 1.36, .92, .4); k.box(1.4, 1.02, .9, .03, .2, .03, '#e0b45a');
  // desk for customers who need to write something
  k.box(-4.1, 0, 2.1, 1.7, .74, .9, '#7a5a6a'); k.box(-4.1, .74, 2.1, 1.85, .06, 1.05, '#a27c8c'); k.cyl(-4.75, .8, 1.85, .04, .36, '#e0b45a', { n: 6 }); k.box(-4.6, 1.12, 1.95, .5, .1, .2, '#4f8a5a'); k.box(-4.6, 1.09, 1.95, .44, .03, .16, ['#eaffd8', 5], { m: 'lit' }); k.box(-3.95, .8, 2.15, .34, .01, .44, ['#fffbe8', 1.0], { m: 'lit' }); k.box(-4.1, 0, 1.2, .5, .5, .5, '#5a4452');
  k.box(-5.2, 0, -.9, .55, .5, .55, '#5a4452'); k.box(-5.48, .5, -.9, .08, .6, .55, '#5a4452'); // the bank guard's chair. He still has one.
  k.box(5.98, 0, .9, .06, 2.6, 1.7, ['#ffe9cf', .55], { m: 'lit' }); k.box(5.94, 0, .9, .06, 2.6, .08, '#6a5a78'); k.box(-5.98, 0, 1.1, .06, 2.6, 1.7, ['#cfd8ff', .5], { m: 'lit' }); k.box(-5.94, 0, 1.1, .06, 2.6, .08, '#6a5a78');
  for (let i = 0; i < 3; i++) { k.cyl(3.6 + i * .0, 0, 2.7, .3, .4, '#8a6a4a', { n: 8 }); k.ball(3.6 + (hash(i) - .5) * .4, .9 + hash(i + 2) * .4, 2.7 + (hash(i + 5) - .5) * .4, .4, '#5a8a5a', { n: 6 }); }
  const machine = P.thing((c) => { c.cyl(0, .02, 0, .3, .16, '#e8e2ee', { n: 14 }); c.box(0, .18, 0, .3, .26, .3, '#6a78b0'); c.box(0, .3, -.35, .05, .95, .05, '#4a4458', { rx: 28 }); c.box(0, 1.06, -.62, .5, .05, .06, '#4a4458'); });
  const shine = P.thing((c) => c.cyl(0, .004, 0, .62, .008, ['#f6f0ff', .2], { n: 18, m: 'glow' })), ray = P.thing((c) => { c.quad(1.4, 2.4, .4, 9, 2.3, ['#ffcf9a', .16], { m: 'glow', rz: 24, ry: 0 }); c.pool(-1.2, .2, 2.6, '#ffcf9a', .35); });

  const path = (t) => { const a = t * .42; return [Math.sin(a) * 2.3 + 1.4 + Math.sin(a * 2.3) * .4, 2.3 + Math.sin(a * 2) * .75, Math.atan2(Math.cos(a) * 2.3, Math.cos(a * 2) * 1.5) / D]; };
  const K = []; for (let t = -9; t < 92.4; t += .75) { if (t > 58 && t < 71) continue; const [x, z] = path(t); K.push([t, x, z, t > 21 && t < 27 ? 'twirl' : 'pushcart']); }
  const cut = K.findIndex((q) => q[0] > 60), k1 = K.slice(0, cut), k2 = K.slice(cut); k1.push([59.6, 7, 1]); k2.unshift([69.6, 7, 1, 'pushcart']); k2.push([93, 5.2, 1.4, 'walk'], [94.2, 7.4, 1]);
  const p1 = P.actor('polish', k1), p2 = P.actor('polish', k2);
  P.each((t) => {
    const p = t < 65 ? p1 : p2, on = p.root.visible; machine.visible = shine.visible = on; if (on) { const r = p.root.rotation.y, x = p.x + Math.sin(r) * .95, z = p.z + Math.cos(r) * .95; machine.position.set(x, 0, z); machine.rotation.y = r; shine.position.set(x, 0, z); shine.scale.setScalar(1 + .1 * Math.sin(t * 9)); }
    ray.visible = t > 110; wheel.rotation.z = -tl(t, [[2, 0], [103, 0], [110.6, 0], [112, 4]]); vault.rotation.y = 0;
    P.cop = inside(t, [[100.4, 105.2]], .2) * (Math.sin(t * 15) > 0 ? 1 : -1);
  });
  P.actor('guard', [[-9, -5.0, -.9, 'sitSleep', { r: 84 }], [41, -5.0, -.9, 'sitStep', { r: 84 }], [44, -5.0, -.9, 'sitSleep', { r: 84 }], [74, -4.3, -.9, 'stand', { r: 84, b: .6 }], [75, -4.3, -.9, 'walk'], [78, 3.3, -1.4, 'look', { r: 200 }], [80, 3.3, -1.4, 'pull', { r: 180 }], [81.6, 3.3, -1.4, 'hips', { r: 60 }], [83, 3.3, -1.4, 'walk'], [86.4, -4.3, -.9, 'stand', { r: 84 }], [87, -5.0, -.9, 'sitSleep', { r: 84, b: .5 }], [200, -5.0, -.9]], { seatK: 1 });
  P.actor('womA', [[-9, -1.6, -3.2, 'read', { r: 0 }], [14, -1.6, -3.2, 'stand', { r: 20 }], [30, -1.6, -3.2, 'watch', { r: 0 }], [34, -1.6, -3.2, 'walk'], [36, -5.4, -3.2]]);
  P.actor('manA', [[92.8, -5.4, -3.2, 'walk'], [94.8, -1.6, -3.2, 'polite', { r: 0 }], [98, -1.6, -3.2, 'up', { r: 0, b: .15 }], [104, -1.6, -3.2, 'wave', { r: 40 }], [105.4, -1.6, -3.2, 'polite', { r: 0 }], [115.4, -1.6, -3.2, 'write', { r: 0 }], [117.6, -1.6, -3.2, 'phone', { r: 20 }], [200, -1.6, -3.2]]);
  // Two robberies, one bank, and the ropes
  P.actor('cher', [[96.2, 7.4, 1.2, 'walk'], [97.1, 2.0, 1.5, 'walk'], [97.6, 1.9, .2, 'walk'], [98.4, -1.5, .2, 'aim', { r: 180, hold: 'dark', b: .16 }], [99, -1.5, .2, 'aim2', { r: -96, hold: 'dark', b: .15 }], [100.1, -1.5, .2, 'doorL', { r: -96, hold: '' }], [100.9, -1.5, .2, 'polite', { r: 180, b: .16 }], [102.3, -1.5, .2, 'walk'], [103, -4.0, .9, 'walk'], [103.3, -5.2, 2.3, 'door', { r: 80 }], [105, -5.2, 2.3, 'wave', { r: 90 }], [105.6, -5.2, 2.3, 'walk'], [106.4, -7.4, 1.2]]);
  P.actor('sonny', [[96.5, 7.4, 1.4, 'walk'], [97.7, 1.95, 1.4, 'walk'], [98.2, 1.8, .2, 'walk'], [98.8, -.6, .2, 'aim2', { r: -96, hold: 'dark' }], [100.1, -.6, .2, 'shrug', { r: -96, hold: '' }], [100.9, -.6, .2, 'polite', { r: 180, b: .16 }], [104.6, -.6, .2, 'offer', { r: 180 }], [105.1, -.6, .2, 'walk', { hold: 'sack' }], [106, -4.8, 1.2, 'walk', { hold: 'sack' }], [106.4, -7.4, 1.2]]);
  P.actor('ozRob', [[96.8, -7.4, 1, 'walk', { hold: 'dark' }], [97.9, -3.6, -.3, 'aim2', { r: 120, hold: 'dark', b: .15 }], [100, -3.6, -.3, 'sorry', { r: 90 }], [100.8, -3.6, -.3, 'up', { r: -50, b: .12, hold: '' }], [102.7, -3.6, -.3, 'up', { r: -60 }], [104.7, -7.4, 1.1]]);
  P.actor('debRob', [[97.1, -7.4, 1.3, 'walk', { hold: 'dark' }], [98.4, -3.5, .9, 'aim2', { r: 94, hold: 'dark' }], [100.1, -3.5, .9, 'hips', { r: 60, hold: '' }], [100.8, -3.5, .9, 'up', { r: -60, b: .12 }], [102.4, -3.5, .9, 'up', { r: -80 }], [104.2, -7.4, 1.1]]);
  P.actor('cop', [[100.4, -7.4, 1.2, 'walk', { hold: 'dark' }], [101.2, -4.9, .1, 'aim2', { r: 90, hold: 'dark' }], [102.8, -4.9, .1, 'walk'], [104, -5.0, .8, 'walk'], [105.2, -7.4, 1.1]]);
  P.actor('cop', [[100.6, -7.4, 1.6, 'walk', { hold: 'dark' }], [101.5, -4.6, 2.0, 'aim2', { r: 110, hold: 'dark' }], [102.4, -4.6, 2.0, 'point', { r: -70, hold: '' }], [103.8, -4.6, 1.8, 'walk'], [105, -7.4, 1.2]]);
  // Morning. One form, one signature, one very good hand
  P.actor('jack', [[110.8, 7.4, 1, 'walk', { hold: 'case' }], [112, .9, -1.55, 'walk', { hold: 'case' }], [112.3, -1.0, -1.65, 'write', { r: 180, hold: 'pen' }], [113, -1.0, -1.65, 'write', { r: 104, hold: 'pen' }], [114.2, -1.0, -1.65, 'arms', { r: 180, hold: '' }], [116.4, -1.0, -1.65, 'watch', { r: 90 }], [117.2, -1.0, -1.65, 'walk', { hold: 'case' }], [119.4, 7.4, .9]]);
  P.actor('dick', [[111.4, 7.4, 1.3, 'walk', { hold: 'form' }], [112.7, .1, -1.6, 'desk', { r: 90, hold: 'form', b: .2 }], [114.1, .1, -1.6, 'walk', { hold: 'form' }], [114.9, -3.0, 1.5, 'offer', { r: -60, hold: 'form' }], [115.4, -3.0, 1.5, 'walk', { hold: 'form' }], [116.1, -1.95, -1.6, 'offer', { r: 180, hold: 'form' }], [116.9, -1.95, -1.6, 'hips', { r: 160, hold: '' }], [117.6, -1.95, -1.6, 'walk'], [118.6, -4.8, .9, 'run2'], [119.4, -7.6, 1.1]]);
  P.actor('jane', [[110.6, -7.4, 1.2, 'walk'], [111.6, -4.1, 1.35, 'sitWrite', { r: 0, hold: 'pen' }], [115.2, -4.1, 1.35, 'offer', { r: 60, hold: 'form' }], [115.8, -4.1, 1.35, 'watch', { hold: '' }], [118.4, -4.1, 1.35, 'walk'], [119.5, -7.6, 1.1]]);

  P.cam = { at: [2.6, 4.1, 6.5], to: [-.72, 1.02, -.9], fov: 45, tele: (t) => { const u = inside(t, [[97.8, 104.8]], 1), v = inside(t, [[111.6, 116.8]], 1); return [-.9 * u - 1.0 * v, -.05 * v, 1 - .16 * u - .24 * v]; } };
  P.sky = '#141020'; P.fog = [20, 60];
  P.light = { hemi: ['#ece2ff', '#5f5274', .42], key: { from: [3.2, 6.4, 3.4], to: [-1.4, 0, -.7], a: .72, p: .8, c: '#fbf2ff', i: 330, far: 18 }, pts: [[-4.4, 1.5, 2.1, '#fff2cc', 2.6], [-1.6, 2.7, -2.7, '#ffeecf', 5], [() => P.cop ? [-5.2, 2.2, 1.2, P.cop > 0 ? '#6a8cff' : '#ff9a7a', 60] : [5.0, 2, .9, '#ffe2c0', 6]]] };
  P.look = { lift: [.075, .05, .16], tint: [.91, .86, 1], chroma: .42 };
  return P.finish();
}
