// What stands between the places: rooftops, windows, the tower. Seen from the yard, the car park, the green and the road out.
import { Group } from 'three';
import { Kit, hash } from './kit.js';
import { Place } from './stage.js';
import { Dog } from './dog.js';
import { D, clamp, mix, rabbit, rabbitLamps, sign, smooth, span, swarm, thing, tl } from './kit.js';
import { CatmullRomCurve3, Vector3 } from 'three';

export function town() {
  const k = new Kit(); k.box(0, -.32, 0, 700, .1, 700, '#23262b');
  const free = (x, z) => Math.hypot(x, z) > 17 && Math.hypot(x + 40, z + 44) > 36 && Math.hypot(x - 60, z - 8) > 21 && !(x > 74);
  for (let i = 0, n = 0; n < 150 && i < 900; i++) {
    const x = Math.round((hash(i) * 260 - 150) / 11) * 11 + hash(i + 5) * 3, z = Math.round((hash(i + 900) * 230 - 170) / 13) * 13; if (!free(x, z)) continue; n++;
    const w = 6 + hash(i + 7) * 3, h = 3 + hash(i + 8) * 2.6, d = 6; k.box(x, -.2, z, w, h, d, ['#4a4a4e', '#55504a', '#44494f'][i % 3]); k.tap(x, h - .2, z, w + .8, 1.9, d + .8, '#2c2b2f', .35);
    for (let j = 0; j < 3; j++) if (hash(i * 5 + j) > .42) k.box(x - w * .3 + j * w * .3, .8 + (h > 4.4 && j % 2 ? 2 : 0), z + d / 2 + .03, .9, 1, .04, ['#ffdc9a', .55 + hash(i + j) * .6], { m: 'lit' });
    if (i % 4 === 0) { k.box(x + w * .7, -.2, z + 4, .1, 5, .1, '#2c2b2f'); k.box(x + w * .7, 4.8, z + 4, .5, .14, .3, ['#ffd9a0', 3.4], { m: 'lit' }); }
    if (i % 3 === 0) for (let j = 0; j < 3; j++) k.ball(x - w * .7 + hash(j + i), 1.8 + j * .8, z + 2.6, 1.5, '#26302a', { n: 6 });
  }
  // the tower where everybody used to work
  k.box(-52, 0, -84, 20, 62, 16, '#343b46'); k.box(-52, 62, -84, 14, 4, 10, '#2c323c'); for (let r = 0; r < 24; r++) for (let c = 0; c < 9; c++) if (hash(r * 11 + c * 3) > .74) k.box(-60.4 + c * 2.1, 6 + r * 2.3, -75.9, 1.5, 1.2, .1, ['#dfeaff', .9], { m: 'lit' });
  k.box(-52, 66, -84, .3, 9, .3, '#2c323c'); k.ball(-52, 75.4, -84, .5, ['#ffb07a', 6], { m: 'lit', n: 6 });
  const g = new Group(); g.add(k.build({ cast: false })); return g;
}

// ================================================================ all nine cameras, for once
export function road() {
  const P = new Place('road out', 420, 0), k = P.kit;
  const pts = [[-34, 9.5], [-20, 6.6], [-9, 4.2], [0, 2.7], [6, .3], [9, -5.4], [9.4, -14], [5.2, -26], [.6, -42], [3.4, -62], [15, -88], [27, -122], [34, -165]].map(([x, z]) => new Vector3(x, 0, z)), C = new CatmullRomCurve3(pts, false, 'centripetal'), LEN = C.getLength();
  const at = (u) => C.getPointAt(clamp(u)), tan = (u) => C.getTangentAt(clamp(u));
  // sky in bands, one long gradient
  const bands = [[-8, '#ffe2a0'], [9, '#ffc06c'], [22, '#f98e5e'], [40, '#d56f76'], [64, '#8d6190'], [96, '#4c5689'], [150, '#27345f'], [330, '#161d38']]; for (let i = 0; i < bands.length - 1; i++) k.box(20, bands[i][0], -240, 620, bands[i + 1][0] - bands[i][0], .1, [bands[i][1], 1.08], { m: 'lit', top: [bands[i + 1][1], 1.0] });
  const SX = 51, sun = P.thing((c) => c.cyl(0, 0, 0, 12.5, .1, ['#fff3c4', 2.7], { rx: 90, n: 40, m: 'lit' }));
  for (const [x, y, w, h, c] of [[-60, 47, 90, 2.4, '#f7a27a'], [-34, 52, 56, 1.8, '#c9788a'], [84, 39, 84, 2.2, '#ffc08a'], [30, 60, 66, 2.0, '#b0708f'], [-92, 34, 60, 1.6, '#ffb884'], [104, 70, 70, 2.6, '#8a6596'], [-10, 30, 44, 1.2, '#ffd08e'], [-70, 78, 80, 2.4, '#6f5f92']]) { k.box(x, y, -232, w, h, .1, [c, 1.05], { m: 'lit' }); k.box(x + w * .12, y + h, -232, w * .56, h * .8, .1, [c, 1.0], { m: 'lit' }); k.box(x - w * .1, y - h * .7, -232, w * .5, h * .7, .1, [c, 1.12], { m: 'lit' }); }
  const ridge = (z, base, amp, lo, hi, seed, step) => k.ridge(-300, step, [...Array(Math.ceil(620 / step))].map((_, i) => base + amp * (.5 + .5 * Math.sin(i * step * .031 + seed) * Math.cos(i * step * .013 + seed * 2)) + (hash(i + seed) - .5) * amp * .24), z, -6, lo, hi);
  ridge(-218, 7, 17, '#e08a72', '#b4627c', 1.2, 13); ridge(-200, 3, 13, '#b8687a', '#855079', 3.4, 10); ridge(-184, 1.5, 8, '#7c5468', '#5c4468', 5.2, 7);
  k.box(0, -.32, -60, 700, .1, 300, '#5d6a3a');
  // the fields are the same nine greens as the lawn
  const G = ['#8fae4a', '#6d8f3c', '#a9b65e', '#5a7f46', '#86a53a', '#74985f', '#b4b86a', '#4f7a3a', '#9aa24a']; for (let i = 0; i < 26; i++) for (let j = 0; j < 9; j++) { const x = -96 + i * 9 + (j % 2) * 4, z = -10 - j * 15; const q = hash(i * 9 + j); k.box(x, -.24, z, 8.7, .1 + q * .05, 14.4, G[Math.floor(q * 9)]); }
  // town behind them, on the left, with the lights still on
  for (let i = 0; i < 54; i++) { const x = -62 + hash(i) * 50, z = -118 + hash(i + 60) * 40, w = 4 + hash(i + 3) * 3, h = 2.4 + hash(i + 4) * 2.6; k.box(x, -.2, z, w, h, 5, '#5b465c'); k.tap(x, h - .2, z, w + .6, 1.7, 5.6, '#47374e', .3); if (hash(i + 9) > .4) k.box(x, .9, z + 2.53, .8, .8, .04, ['#ffe2a8', 1.1], { m: 'lit' }); }
  k.box(-41, 0, -126, 11, 38, 9, '#5d4868'); k.box(-41, 38, -126, 7, 2.6, 6, '#4f3d5c'); k.box(-41, 40, -126, .3, 7, .3, '#4f3d5c'); for (let r = 0; r < 14; r++) for (let c = 0; c < 5; c++) if (hash(r * 7 + c) > .84) k.box(-45 + c * 2, 5 + r * 2.3, -121.4, 1.1, .9, .05, ['#ffe2a8', 1.1], { m: 'lit' });
  // the road
  const N = 150, W = 3.1; for (let i = 0; i < N; i++) { const a = at(i / N), b = at((i + 1) / N), m = a.clone().lerp(b, .5), L = a.distanceTo(b), r = Math.atan2(b.x - a.x, b.z - a.z) / D; k.box(m.x, -.1, m.z, W * 2, .09, L * 1.12, i % 2 ? '#55505a' : '#524d57', { ry: r }); const n = tan(i / N), sx = -n.z, sz = n.x; for (const s of [-1, 1]) k.box(m.x + sx * W * .93 * s, -.008, m.z + sz * W * .93 * s, .12, .006, L * 1.12, '#e6dcc0', { ry: r }); if (i % 3 === 0) k.box(m.x, -.008, m.z, .14, .006, L * 1.3, '#f2cf5a', { ry: r }); k.box(m.x + sx * (W + .5), -.13, m.z + sz * (W + .5), 1.1, .08, L * 1.2, '#8d7a4e', { ry: r }); k.box(m.x - sx * (W + .5), -.13, m.z - sz * (W + .5), 1.1, .08, L * 1.2, '#8d7a4e', { ry: r }); }
  // poles and wires, which is how you can tell the nine pictures are one
  const pole = []; for (let i = 0; i < 13; i++) { const u = .02 + i * .078, p = at(u), n = tan(u); pole.push([p.x + n.z * (W + 2.6), p.z - n.x * (W + 2.6)]); }
  for (const [x, z] of pole) { k.cyl(x, -.2, z, .13, 8.4, '#3f2f33', { r2: .09, n: 6 }); k.box(x, 7.5, z, 2.0, .13, .13, '#3f2f33'); k.box(x, 6.9, z, 1.5, .11, .11, '#3f2f33'); }
  for (let i = 0; i < pole.length - 1; i++) for (const o of [-.85, .85]) { const [x0, z0] = pole[i], [x1, z1] = pole[i + 1], S = 9; for (let j = 0; j < S; j++) { const f = (q) => [mix(x0, x1, q) + o, 7.62 - 4 * q * (1 - q) * .9, mix(z0, z1, q)], a = f(j / S), b = f((j + 1) / S), v = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = v.length(), th = .022 + Math.max(0, -a[2]) * .0009; k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, th, th, L * 1.02, '#33262d', { ry: Math.atan2(v.x, v.z) / D, rx: -Math.asin(v.y / L) / D }); } }
  k.box(-6.2, -.2, -3.4, .14, 2.1, .14, '#4a3a3a'); k.box(-3.0, -.2, -3.4, .14, 2.1, .14, '#4a3a3a'); k.box(-4.6, 1.5, -3.4, 4.3, 1.72, .1, '#efe6cc'); k.sign(sign('LEAVING TOWN\nTHANK YOU FOR YOUR PATIENCE', { px: 40, fg: '#33424a', bg: '#efe6cc' }), -4.6, 2.36, -3.33, 1.42, { w: 4.1 });
  for (let i = 0; i < 240; i++) { const u = hash(i) * .45, p = at(u), n = tan(u), s = hash(i + 7) > .5 ? 1 : -1, o = W + 1.2 + hash(i + 90) * 5; k.tap(p.x - n.z * o * s, -.2, p.z + n.x * o * s, .08 + hash(i) * .1, .3 + hash(i + 3) * .55, .06, i % 3 ? '#a59a4e' : '#c9b262', .1, { rz: (hash(i + 5) - .5) * 30 }); }

  const car = P.add(new Group()), body = thing((c) => { rabbit(c, '#f2e2b4'); c.box(0, 1.2, -1.42, 1.1, .1, .78, '#4a3524'); c.box(0, 1.3, -1.42, 1.12, .06, .8, '#8fc24a'); }), lamps = thing((c) => rabbitLamps(c, 2)); car.add(body, lamps);
  const who = [P.actor('dickWig', [[110, .36, .16, 'drive', { r: 0, y: .42 }], [125.6, .36, .16, 'driveSing', { r: 0 }], [131.4, .36, .16]], { flat: 1 }), P.actor('dick', [[131.4, .36, .16, 'drive1', { r: 0, y: .42 }], [132.8, .36, .16, 'drive', { r: 0 }], [400, .36, .16]], { flat: 1 }), P.actor('jane', [[110, -.36, .12, 'ride', { r: 0, y: .46 }], [131.3, -.36, .12, 'rideLook', { r: 0 }], [133.4, -.36, .12, 'ride'], [400, -.36, .12]], { flat: 1 }), P.actor('billy', [[110, -.36, -.72, 'joy', { r: 0, y: .74 }], [400, -.36, -.72]], { flat: 1 })]; who.forEach((a) => car.add(a.root));
  const dog = new Dog([[110, .38, -.72, 'stand', 0], [400, .38, -.72, 'stand', 0]]); dog.fly = true; car.add(dog.root); P.each((t) => { dog.at(t); dog.root.position.y = .72; });
  const wig = P.thing((c) => { c.ball(0, .3, 0, .22, '#0b0a10', { sy: 1.3 }); c.tap(0, -.55, -.05, .44, .9, .16, '#0b0a10', 1); c.box(-.18, -.35, .06, .1, .7, .16, '#121018'); c.box(.18, -.35, .06, .1, .7, .16, '#121018'); c.box(0, .3, .2, .25, .03, .03, ['#fff2c4', 2], { m: 'lit' }); });
  const birds = P.add(swarm(9, (c) => { c.box(-.5, 0, 0, 1, .06, .22, '#3f2a3f', { rz: 20 }); c.box(.5, 0, 0, 1, .06, .22, '#3f2a3f', { rz: -20 }); }));
  const U = (t) => tl(t, [[122, .085], [124.7, .128], [128.4, .2], [130.6, .29], [134.4, .5], [142, .93]], false), smoothU = (t) => (U(t - .5) + U(t - .25) + U(t) + U(t + .25) + U(t + .5)) / 5;
  P.each((t) => {
    const u = smoothU(t), p = at(u), q = tan(u); car.position.set(p.x - q.z * 1.2, 0, p.z + q.x * 1.2); car.rotation.set(0, Math.atan2(q.x, q.z), 0); car.position.y = Math.abs(Math.sin(t * 9)) * .02; car.visible = t > 122; const far = 1; car.scale.setScalar(far);
    sun.position.set(SX, tl(t, [[119, 3], [138, 17]], false), -236);
    const w = t - 131.4, w0 = at(smoothU(131.4)); wig.visible = w > 0; if (w > 0) { const f = clamp(w / 2.9), e = 1 - (1 - f) * (1 - f); wig.position.set(mix(w0.x, 1.7, e), f < 1 ? 1.75 + 3.1 * f * 2 * (1 - f) + (1 - f) * .1 - f * 1.55 + Math.abs(Math.sin(f * 9)) * .2 * f * (1 - f) : .2, mix(w0.z, 5.6, e)); wig.rotation.set(f * 12.2 + (1 - f) * 0, f * 5.2, f < 1 ? Math.sin(f * 14) * .7 : 0); if (f >= 1) wig.rotation.set(-1.3 + Math.sin(t * 5) * .03, 5.2, .1); }
    for (let i = 0; i < 9; i++) birds.put(i, -40 + (t - 118) * 3.4 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 3.2, 33 + Math.ceil(i / 2) * 1.5 * -1 + Math.sin(t * .6) * .5, -120 + Math.ceil(i / 2) * 2, 1, 0, 0, 0, 1 + Math.sin(t * 7 + i) * .9); birds.done();
  });
  P.cam = { at: [-1.0, 2.35, 15.5], to: [3.4, 3.2, -10], fov: 41 }; P.sky = '#ffc98a'; P.fog = [60, 330];
  P.light = { hemi: ['#ffdcc0', '#8d7280', 1.9], key: { from: [19, 13, -24], to: [0, 0, 1.5], a: .62, p: .9, c: '#ffc080', i: 5200, far: 60 }, pts: [[-6, 5, 14, '#ffd9c0', 210], [8, 4, 10, '#ffcfa8', 120]] };
  P.look = { lift: [0, 0, 0], tint: [1, 1, 1], gain: 1.12 }; P.far = 700;
  return P.finish();
}
