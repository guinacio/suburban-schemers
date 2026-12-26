// Top row: the elevator, the company car park, the stairs.
import { Place } from './stage.js';
import { D, checker, clamp, display, hash, inside, lamp, mix, rabbit, rabbitLamps, sedan, sedanLamps, sign, smooth, span, swarm, thing, tl, wob } from './kit.js';

// ================================================================ CAM 1, the elevator
export function elevator() {
  const P = new Place('elevator', -120, -60), k = P.kit;
  const wood = '#8a4f2c', wood2 = '#6f3d22', brass = '#d8a54e';
  k.box(0, -.1, 1, 2.8, .1, 4.6, '#7d3b33'); k.box(0, 0, 0, 2.1, .012, 1.8, '#a4574a'); k.box(0, .012, 0, 1.9, .01, 1.6, '#7d3b33');
  // our own Globodyne mark, woven into the carpet: a world made of three slices that no longer line up
  for (const [dz, w, dx] of [[-.32, .74, .1], [0, .96, -.08], [.32, .74, .1]]) k.box(dx, .024, dz, w, .008, .2, '#e0a37e');
  k.box(0, 0, -1.2, 2.8, 2.7, .1, wood); k.box(0, .92, -1.13, 2.1, 1.12, .03, '#a9b6bd'); k.box(0, .9, -1.12, 2.2, .03, .05, brass); k.box(0, 2.03, -1.12, 2.2, .03, .05, brass);
  for (const x of [-.72, 0, .72]) k.box(x, .06, -1.13, .62, .72, .03, wood2);
  k.box(-1.35, 0, 1, .1, 2.7, 4.6, wood); for (const z of [-.7, .1, .9, 1.7]) k.box(-1.285, .06, z, .03, .72, .7, wood2), k.box(-1.285, .95, z, .03, 1.3, .7, wood2);
  k.cyl(-1.2, .86, -.0, .028, 2.4, brass, { rx: 90, n: 6 }).cyl(0, .86, -1.04, .028, 2.3, brass, { rz: 90, n: 6 });
  // door wall
  k.box(1.35, 0, 2.05, .1, 2.7, 2.6, wood); k.box(1.35, 0, -.98, .1, 2.7, .4, wood); k.box(1.35, 2.14, .0, .1, .56, 1.7, wood); k.box(1.28, 0, .78, .06, 2.16, .07, brass); k.box(1.28, 0, -.78, .06, 2.16, .07, brass); k.box(1.28, 2.12, 0, .06, .06, 1.62, brass);
  k.box(1.27, .95, 1.1, .03, .7, .26, '#c9b48a'); for (let i = 0; i < 10; i++) k.box(1.24, 1.02 + (i % 5) * .12, 1.05 + Math.floor(i / 5) * .1, .02, .05, .05, ['#ffdf9a', i === 7 ? 4 : .8], { m: 'lit' });
  // the lobby outside
  k.box(2.9, 0, -1.6, .1, 2.7, 6, ['#ffe3b8', .8], { m: 'lit' }); k.box(2.1, 0, -2.2, 1.6, 2.7, .1, ['#ffd49a', .5], { m: 'lit' }); k.box(2.1, -.1, 0, 1.5, .1, 4.4, '#b99a78');
  P.thing((c) => { c.box(0, 2.62, 1, 2.8, .1, 4.6, '#c9b48a'); for (const x of [-.6, .6]) for (const z of [-.5, .7, 1.9]) c.box(x, 2.58, z, .9, .03, .8, ['#fff0cf', 1.5], { m: 'lit' }); }, { cast: false });
  const leaf = [-1, 1].map(() => P.thing((c) => { c.box(0, 0, 0, .05, 2.12, .77, '#c4a066'); c.box(-.03, .2, 0, .02, 1.7, .5, '#d9b87c'); }));
  const num = P.add(display(64, 28, (g, s, w, h) => { const [f, d] = s.split(','); g.fillStyle = '#1a0903'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb454'; g.font = '22px "Departure Mono", monospace'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.fillText(f === '0' ? 'G' : f, 34, 14); g.beginPath(); if (d > 0) { g.moveTo(42, 19); g.lineTo(56, 19); g.lineTo(49, 8); } else if (d < 0) { g.moveTo(42, 9); g.lineTo(56, 9); g.lineTo(49, 20); } g.fill(); }, 1.9));
  num.position.set(-.05, 2.31, -1.1); num.scale.set(.92, .4, 1); k.box(-.05, 2.08, -1.13, 1, .46, .04, brass);
  const lone = P.thing((c) => { c.cyl(0, 0, 0, .05, .24, '#5a7a3a', { n: 6 }); c.cyl(0, .24, 0, .02, .1, '#5a7a3a', { n: 6 }); });

  const open = [[8.2, 10], [10.9, 12.4], [15.1, 16.8], [21, 23.4], [33, 35], [44.4, 46.4], [60, 62.2], [67, 69], [82, 84.4], [105.4, 107.6], [109.4, 111], [116.6, 119.4]];
  const FL = [[0, 0], [7.8, 51], [12.2, 51], [15, 0], [23.4, 0], [32.6, 23], [35, 23], [44, 7], [46.4, 7], [59.6, 40], [62.2, 40], [66.8, 3], [69, 3], [81.6, 38], [84.4, 38], [105.2, 0], [107.6, 0], [109.2, 6], [111, 6], [116.2, 51]];
  const floor = (t) => tl(t, FL);
  P.each((t) => {
    const o = inside(t, open, .45); leaf[0].position.set(1.33, 0, -.39 - o * .72); leaf[1].position.set(1.33, 0, .39 + o * .72); P.o = o;
    const f = floor(t), d = floor(t + .06) - f; num.show(`${Math.round(f)},${Math.abs(d) < .004 ? 0 : Math.sign(d)}`);
    lone.visible = t > 118.2 || t < 0; lone.position.set(-.7, 0, -.5);
  });

  // 21:00. The new Vice President of Communications.
  P.actor('dick', [[-9, -.1, .1, 'sing', { r: -10 }], [2.4, .3, .15, 'sing', { r: 14 }], [2.9, .3, .15, 'sing', { r: 14 }], [4.1, -.35, .0, 'sing', { r: -26 }], [4.9, -.35, 0, 'sing', { r: 330 }], [6.2, 0, .15, 'sing', { r: -4 }], [7.1, 0, .15, 'tie', { r: 84, b: .35 }], [8.6, 0, .15, 'walk', { r: 90 }], [9.7, 2.6, 0]]);
  // 21:44. The former Vice President of Communications.
  P.actor('dick', [[11.1, 2.7, 0, 'carry', { hold: 'box' }], [12.1, .15, .1, 'slumpStand', { r: 78, hold: 'box' }], [15.4, .15, .1, 'slumpStand', { r: 90, hold: 'box' }], [16.5, 2.7, 0]]);
  // Frank, who took ten million dollars and is going nowhere with it
  P.actor('frank', [[21.3, 2.7, 0, 'drunk', { hold: 'bottle' }], [22.8, -.5, -.3, 'drunk', { r: 30 }], [34.2, -.4, -.2, 'wave', { r: 90 }], [35.2, -.4, -.2, 'drunk', { r: 20 }], [47, -.72, -.72, 'slump', { r: 28, b: .7 }], [61.2, -.72, -.72, 'slump', { r: 28 }], [69, -.72, -.72, 'slump', { r: 10 }], [83, -.72, -.72, 'slump', { r: 40 }], [104.8, -.75, -.7, 'drunk', { r: 60, b: .7 }], [106.4, -.75, -.5, 'polite', { r: 90, b: .4 }], [108, -.75, -.5, 'point', { r: 80, b: .3 }], [108.9, -.75, -.5, 'shrug', { r: 60 }], [110.4, -.75, -.5, 'drunk', { r: 30 }], [116, -.3, -.2, 'tie', { r: 90, hold: '' }], [117.5, -.3, -.2, 'walk'], [118.6, 2.7, 0]]);
  P.actor('suit', [[33.4, 2.6, 0, 'look', { r: -90, hold: 'case' }], [34.8, 2.6, 0]]);
  P.actor('suit', [[44.6, 2.6, 0, 'walk', { hold: 'case' }], [45.6, .5, .3, 'polite', { r: 90 }], [60.2, .5, .3, 'walk'], [61.2, 2.7, 0]]);
  P.actor('polish', [[60.9, 2.7, .1, 'pushcart'], [61.9, .55, .35, 'mop', { r: 200, hold: 'mop' }], [64.4, .2, .5, 'mop', { r: 160 }], [66.4, .5, .35, 'polite', { r: 90 }], [67.4, .5, .35, 'pushcart'], [68.5, 2.7, 0]]);
  // 04:03. Nobody says anything.
  P.actor('cher', [[105.8, 2.7, .1, 'walk'], [106.9, .62, .12, 'polite', { r: 86, b: .3 }], [108.3, .62, .12, 'polite', { r: -60, turn: .5 }], [109, .62, .12, 'polite', { r: 90, turn: .3 }], [109.6, .62, .12, 'walk'], [110.3, 2.7, 0]]);
  P.actor('sonny', [[106, 2.7, -.2, 'walk'], [107.2, -.02, .42, 'polite', { r: 86, b: .3 }], [108.1, -.02, .42, 'polite', { r: -80, turn: .5 }], [109.1, -.02, .42, 'polite', { r: 90, turn: .3 }], [109.7, -.02, .42, 'walk'], [110.6, 2.7, 0]]);

  P.cam = { at: [-.62, 2.52, 3.25], to: [.13, 1.13, -.1], fov: 47 };
  P.sky = '#140a06'; P.fog = [20, 40];
  P.light = { hemi: ['#ffd9b0', '#6a3a28', .9], key: { from: [-.3, 2.55, 1.5], to: [.1, 0, -.3], a: 1.05, p: .8, c: '#ffe2b4', i: 34, far: 8 }, pts: [
    [(t) => { const f = floor(t) * .9; return [1.0, 2.5 - (f - Math.floor(f)) * 2.0, .02, '#fff2d0', 1.9 * (1 - P.o)]; }],
    [() => [1.9, 1.7, 0, '#ffe9c4', 9 * P.o]], [.0, 2.1, -.8, '#ffc98a', 1.6]] };
  P.look = { lift: [.17, .035, .03], tint: [1, .70, .55], chroma: .5, gain: 1.05 };
  return P.finish();
}

// ================================================================ CAM 2, the car park
export function carpark() {
  const P = new Place('car park', -40, -44), k = P.kit;
  k.box(0, -.1, -6, 60, .1, 44, '#4a4f57');
  const SX = (i) => -8.1 + i * 2.7;
  for (let i = 0; i < 8; i++) for (const z of [0, -5.4]) if (z === 0 || i < 5) k.box(SX(i) - 1.35, 0, z, .09, .012, 4.8, '#b9c0c6');
  k.box(0, 0, -2.7, 22, .012, .09, '#b9c0c6'); for (let i = 0; i < 6; i++) k.box(-9 + i * 4, 0, 5.6, 1.6, .012, .12, '#8d949a');
  // helipad
  k.cyl(6.6, 0, -8.6, 3.5, .03, '#5d636b', { n: 24 }); k.cyl(6.6, .012, -8.6, 3.2, .03, '#43484f', { n: 24 }); k.box(5.9, .03, -8.6, .3, .02, 2, '#d8dde0'); k.box(7.3, .03, -8.6, .3, .02, 2, '#d8dde0'); k.box(6.6, .03, -8.6, 1.4, .02, .3, '#d8dde0');
  lamp(k, -5.4, -2.7, 6.2, '#cfe4ff', .2, 1, 2.4); lamp(k, 9.9, -3, 6.2, '#cfe4ff', .2, -1, 2.4); lamp(k, 1.6, -11.4, 6.2, '#cfe4ff', .2, 1, 2.2);
  // the building
  k.box(-6, 0, -21, 40, 18, 2, '#39414d'); for (let i = 0; i < 14; i++) k.box(-24.6 + i * 2.8, 0, -19.95, .28, 18, .2, '#4a5462'); k.box(-6, 0, -19.6, 40, .5, .8, '#5a6472');
  k.box(-6.8, 0, -19.7, 5.4, 3, .3, ['#dff0ff', 1.15], { m: 'lit' }); for (const x of [-9.4, -8.1, -6.8, -5.5, -4.2]) k.box(x, 0, -19.5, .12, 3.1, .1, '#1c2230'); k.box(-6.8, 3.1, -18.6, 7, .22, 2.6, '#6a7584');
  k.sign(sign('GLOBODYNE', { px: 60 }), -3.2, 3.45, -18.2, 1.5, { c: ['#e6f3ff', 1.9] });
  const win = P.add(swarm(98, (c) => c.box(0, -.5, 0, 1, 1, 1, ['#e8f2ff', 1], { m: 'lit' }), 'lit'));
  const cars = P.add(swarm(24, (c) => sedan(c, '#a7afb8'))), lamps = P.add(swarm(24, (c) => { sedanLamps(c, 9); for (const s of [-1, 1]) c.box(s * .74, .56, 2.24, .3, .24, .05, ['#ffb45a', 9], { m: 'lit' }), c.box(s * .74, .56, -2.24, .34, .26, .05, ['#ffb45a', 9], { m: 'lit' }); }, 'lit'));
  const vw = P.thing((c) => rabbit(c)), vwl = P.thing((c) => rabbitLamps(c, 2.4)); vw.position.set(SX(4), 0, 0); vwl.position.copy(vw.position);
  const truck = P.thing((c) => { c.box(0, .5, -1.2, 1.9, .3, 3.6, '#c9ced2'); c.box(0, .5, 1.5, 1.9, 1, 1.7, '#dfe3e4'); c.tap(0, 1.5, 1.35, 1.8, .7, 1.3, '#1a1f28', .82); c.box(0, 2.16, 1.3, 1.45, .07, 1.05, '#dfe3e4'); c.box(0, .8, -1.6, .16, 1.5, .16, '#8a9096', { rx: -32 }); c.box(0, .75, -2.7, 1.5, .1, .5, '#8a9096'); for (const s of [-1, 1]) for (const z of [-1.7, 1.6]) c.cyl(s * .86, .36, z, .38, .26, '#0f1013', { rz: 90, n: 10 }); c.box(-.55, .72, 2.36, .3, .16, .04, ['#fff3d0', 5], { m: 'lit' }); c.box(.55, .72, 2.36, .3, .16, .04, ['#fff3d0', 5], { m: 'lit' }); });
  const beacon = P.thing((c) => c.box(0, 2.24, 1.3, .9, .16, .2, ['#ffb52e', 6], { m: 'lit' }));
  const heli = P.thing((c) => { c.ball(0, 1.5, .5, 1.15, '#d9dfe3', { sx: .82, sy: .85, sz: 1.35, n: 10 }); c.ball(0, 1.62, 1.1, .98, '#10151e', { sx: .8, sy: .72, sz: 1.05, n: 8 }); c.box(0, 1.6, -2.6, .3, .34, 4, '#d9dfe3'); c.box(0, 1.6, -4.5, .08, 1.3, .6, '#d9dfe3', { rx: -20 }); c.cyl(0, 2.4, .3, .1, .5, '#5a6069'); for (const s of [-1, 1]) { c.box(s * .8, .12, .3, .1, .1, 3.2, '#5a6069'); c.box(s * .7, .2, 1, .07, .7, .07, '#5a6069'); c.box(s * .7, .2, -.5, .07, .7, .07, '#5a6069'); } c.box(0, .7, 1.5, .24, .14, .24, ['#ffffff', 7], { m: 'lit' }); });
  const rotor = P.thing((c) => { c.box(0, 2.86, .3, 8.6, .05, .28, '#c5ccd2'); c.box(0, 2.86, .3, .28, .05, 8.6, '#c5ccd2'); }); const disc = P.thing((c) => c.cyl(0, 2.84, .3, 4.3, .02, ['#9fb2c4', .16], { n: 24, m: 'glow' }));
  const beam = P.thing((c) => c.cone(0, -6, 1.5, 2.6, 6.8, '#d9ecff', .5, { neck: .04 }));
  const paper = P.add(swarm(90, (c) => c.box(0, 0, 0, .24, .006, .32, '#eef2f4')));

  const TOW = [[22.5, 5], [36.5, 2], [48.5, 6], [73, 3], [81, 0], [103, 1]]; // [time, which bay]
  const flash = [[58.5, 59.2, 17], [60.3, 61, 9], [74, 75.6, 3], [86.2, 86.9, 10], [87.6, 88.3, 18], [92.6, 93.3, 21], [93.9, 94.6, 9], [95.1, 95.8, 1]];
  const lift = (t) => tl(t, [[7.8, 0], [8.8, .5], [10.4, 5], [12.6, 22]]);
  P.each((t) => {
    // Row A leaves one by one, B and C stay to be confused with
    let n = 0, tow = null;
    for (let i = 0; i < 8; i++) {
      const e = TOW.find((q) => q[1] === i); if (i === 4) { cars.hide(n); lamps.hide(n++); continue; }
      let x = SX(i), z = 0, r = 0, up = 0, gone = false;
      if (e) { const u = t - e[0]; if (u > 6.4) gone = true; else if (u > 0) tow = { e, u, x };
        if (!gone && u > 2.7) { const s = Math.pow(u - 2.7, 1.7) * 2.4, a = smooth(0, 4.2, s); r = -90 * a * D; const nx = x - Math.max(0, s - .9), nz = mix(2.2, 4.1, smooth(0, 1.6, s)); x = nx - Math.sin(r) * 2.2; z = nz - Math.cos(r) * 2.2; up = -.09; } else if (u > 1.9) up = -.09 * smooth(1.9, 2.6, u); }
      if (gone) cars.hide(n); else cars.put(n, x, up ? .16 : 0, z, 1, up, r, 0); lamps.hide(n); n++;
    }
    for (let i = 0; i < 5; i++) { cars.put(n, SX(i), 0, -5.4, 1, 0, Math.PI, 0); lamps.hide(n++); }
    for (let i = 0; i < 9; i++) { cars.put(n, -13.4 + i * 2.7, 0, -14, 1, 0, 0, 0); lamps.hide(n++); }
    for (const [a, b, i] of flash) if (t > a && t < b && Math.floor((t - a) * 7) % 2 === 0) { if (i < 8) lamps.put(i, SX(i), 0, 0); else if (i < 13) lamps.put(i, SX(i - 8), 0, -5.4, 1, 0, Math.PI, 0); else lamps.put(i, -13.4 + (i - 13) * 2.7, 0, -14); }
    cars.done(); lamps.done();
    truck.visible = beacon.visible = !!tow; P.beacon = 0;
    if (tow) { const { u, x } = tow, tx = u < 1.7 ? mix(17, x - 3.1, 1 - Math.pow(1 - u / 1.7, 2)) : x - 3.1 - (u > 2.7 ? Math.pow(u - 2.7, 1.7) * 2.4 : 0); truck.position.set(tx, 0, 4.1); truck.rotation.y = -Math.PI / 2; beacon.position.copy(truck.position); beacon.rotation.y = truck.rotation.y; P.beacon = Math.max(0, Math.sin(t * 11)); beacon.visible = P.beacon > .1; P.tx = tx; }
    const h = lift(t), on = t < 12.8; heli.visible = rotor.visible = on; disc.visible = on && t > 3; beam.visible = on && h > .4;
    for (const o of [heli, rotor, disc, beam]) { o.position.set(6.6 + smooth(1, 20, h) * 5, h, -8.6 + smooth(4, 22, h) * 5); o.rotation.set(-.12 * smooth(1, 6, h), -.7 - smooth(2, 16, h) * .8, 0); }
    rotor.rotation.order = 'YXZ'; rotor.rotation.y += t * mix(5, 23, smooth(0, 6, t)); P.h = h; P.heli = on;
    for (let i = 0; i < 90; i++) { // shredding night: what was in the filing cabinets
      const s = 7.6 + hash(i) * 3.4, u = t - s; if (u < 0 || u > 26) { paper.hide(i); continue; }
      const a = hash(i + 20) * 6.28 + u * (1.6 + hash(i + 3)) * Math.max(0, 1 - u / 9), R = 1.2 + hash(i + 60) * 9 * smooth(0, 5, u), air = Math.max(0, 1 - u / (4 + hash(i + 9) * 4));
      paper.put(i, 3.4 + Math.cos(a) * R - u * .06, .03 + Math.sin(air * Math.PI) * (1 + hash(i + 7) * 4.6), -4 + Math.sin(a) * R * .9, 1, air ? u * 3 + i : 0, i + u * air, air ? u * 2.2 + i : 0);
    } paper.done();
    for (let i = 0; i < 98; i++) { const c = i % 14, r = Math.floor(i / 14), off = 8 + hash(i * 1.7) * 86; if (t > off && i % 23 !== 4) win.hide(i); else win.put(i, -23.2 + c * 2.8, 6.6 + r * 1.9, -19.96, 1.9, 0, 0, 0, 1.05, .1); } win.done();
  });

  P.actor('jack', [[-9, -4.2, 9.5, 'walk', { hold: 'case caseL' }], [.0, -3.4, 6.4, 'walk'], [2.6, .9, 2.4, 'phone', { r: 60, hold: 'caseL' }], [3.6, .9, 2.4, 'walk', { hold: 'case caseL' }], [6.4, 4.9, -6.2, 'walk', { hold: 'case caseL' }], [7.4, 5.8, -8.2]]);
  P.actor('dick', [[16.4, -9.6, 4.6, 'carry', { hold: 'box' }], [17.6, -5.2, 4.4, 'look', { r: 160, hold: 'box' }], [18.5, -5.2, 4.4, 'slumpStand', { r: 20, hold: 'box' }], [19, -5.2, 4.4, 'carry'], [20.6, -3.2, 10]]);
  for (let i = 0; i < 6; i++) { const s = 19.6 + i * 2.1; P.actor(i % 3 === 1 ? 'manA' : 'suit', [[s, -6.6 + (i % 3) * .5, -18.6, 'carry', { hold: 'box' }], [s + 4.6, -11 + (i % 2) * .8, -8.4, 'carry'], [s + 7.8, -10.4 + (i % 2), 6]]); }
  P.actor('dick', [[33.4, -2, 10.5, 'walk', { hold: 'case' }], [34.9, 9, 4.2]]);
  P.actor('oz', [[32.8, -1, 10.5, 'walk'], [34.2, 9.4, 4.4]]);
  P.actor('dick', [[43.2, 9, 4.4, 'slumpStand'], [45.4, 1, 9.5]]);
  P.actor('suit', [[56.4, -10, 5, 'walk', { hold: 'keys' }], [58.4, -4.2, 3, 'point', { r: 170 }], [59.2, -4.2, 3, 'shrug', { r: 200 }], [60.1, -4.2, 3, 'walk', { hold: '' }], [61.6, -1.2, 3, 'lookDown', { r: 180 }], [63.4, -1.2, 3, 'slumpStand'], [66, 9.5, 5]]);
  P.actor('manB', [[70, 9, 7.4, 'walk', { hold: 'keys' }], [73.4, .8, 6.5, 'point', { r: 175, hold: 'keys' }], [74.6, .8, 6.5, 'look', { r: 200 }], [75.5, .8, 6.5, 'point', { r: 190 }], [76.2, .8, 6.5, 'flail', { r: 230 }], [77.6, .8, 6.5, 'walk'], [80, -10, 7.2]]);
  P.actor('manA', [[83.4, -10, 5.6, 'walk', { hold: 'keys' }], [86, -2.2, 3.4, 'point', { r: 170 }], [86.8, -2.2, 3.4, 'look', { r: 120 }], [87.5, -2.2, 3.4, 'point', { r: 190 }], [88.2, -2.2, 3.4, 'shrug', { r: 200 }], [89, -2.2, 3.4, 'walk', { hold: '' }], [91.6, 9.6, 5.8]]);
  // They cannot agree which car is theirs
  P.actor('cher', [[91.6, -1.4, 9.8, 'walk', { hold: 'keys' }], [92.5, -.6, 4.6, 'point', { r: 172 }], [93.2, -.6, 4.6, 'walk'], [93.8, -4.4, 3.2, 'point', { r: 150 }], [94.5, -4.4, 3.2, 'flail', { r: 100 }], [94.9, -4.4, 3.2, 'point', { r: 200 }], [95.4, -4.4, 3.2, 'walk'], [96.4, -9.8, 4.4]]);
  P.actor('sonny', [[91.8, -.4, 10.2, 'walk'], [93, 1.5, 3.1, 'arms', { r: -60, b: .3 }], [94.3, 1.5, 3.1, 'pointL', { r: 60 }], [95, 1.5, 3.1, 'walk'], [96.8, -9.8, 4.8]]);
  P.actor('cop', [[108.4, -10, 5.4, 'torch'], [111, -3.4, 5, 'look', { r: 170, hold: 'torch' }], [113, -3.4, 5, 'walk', { hold: 'torch' }], [116.6, 9.6, 5.4]]);
  P.actor('keeper', [[98, 9.5, 6.4, 'mop', { hold: 'mop' }], [103, 2, 5.6, 'mop'], [108, -5, 6.6, 'mop'], [112, -10, 7]]);

  P.town = true; P.cam = { at: [-5.8, 5.9, 12.8], to: [.5, .75, -2.2], fov: 38, pan: (t) => [wob(t * .16) * .9 * (1 - inside(t, [[90, 97]], 1.5))], tele: (t) => { const u = inside(t, [[91, 96.6]], .8); return [-.35 * u, -.55 * u, 1 - .2 * u]; } };
  P.sky = '#070b16'; P.fog = [26, 80];
  P.light = { hemi: ['#8fb0e6', '#262c3a', .9], key: { from: [5, 9.5, -13], to: [-1.2, 0, 2.5], a: .72, p: .7, c: '#dcebff', i: 1500, far: 40 }, pts: [
    [-1.5, 6.5, 7, '#dbe8ff', 95], [() => [P.tx || 0, 2.8, 4.4, '#ffb040', 46 * P.beacon]],
    [(t) => P.heli ? [6.6 + smooth(1, 20, P.h) * 5, Math.max(1.4, P.h), -5.6, '#eaf4ff', 26 + P.h * 9] : [-6.8, 2.5, -17.4, '#d9ecff', 30]]] };
  P.look = { lift: [.02, .05, .15], tint: [.70, .86, 1], chroma: .42, gain: 1.15 };
  return P.finish();
}

// ================================================================ CAM 3, the stairs
export function stairs() {
  const P = new Place('stairs', -120, 40), k = P.kit, N = 9, run = .5, rise = .265, X0 = -2.3, top = N * rise, X1 = X0 + N * run;
  const con = '#98a3a1', con2 = '#b3bdba', rail = '#3f4d4e';
  const ramp = (x) => clamp((x - X0 + .25) / (X1 - X0)) * top; P.ground = (x) => ramp(x);
  k.box(-4.4, -.3, 0, 4.2, .3, 2.6, con); k.box(X1 + 1.9, top - .3, 0, 3.8, .3, 2.6, con); k.box(X1 + 1.9, -.3, .9, 3.8, top, .5, '#5b6766');
  for (let i = 0; i < N; i++) { const x = X0 + i * run; k.box(x + run / 2, 0, 0, run, (i + 1) * rise, 2.2, con2); k.box(x + .035, (i + 1) * rise, 0, .07, .012, 2.2, '#f0dc78'); }
  k.box(0, -.3, -1.3, 14, 7, .1, '#a2b0ad'); k.box(-4.4, 0, -1.24, 4.2, 1.15, .02, '#54807c'); k.box(X1 + 1.9, top, -1.24, 3.8, 1.15, .02, '#54807c');
  k.box(X0 + N * run / 2, top * .5 + .02, -1.235, Math.hypot(N * run, top), 1.0, .02, '#54807c', { rz: Math.atan2(top, N * run) / D }); // the dado follows the stairs
  for (let i = 0; i < N; i++) k.box(X0 + i * run + run / 2, -.3, 1.12, run, (i + 1) * rise + .24, .05, i % 2 ? '#4d5c5b' : '#526261'); // the side of the flight, in shade
  k.box(-4.4, -.3, 1.32, 4.2, .28, .05, '#46534f');
  k.sign(sign('49', { px: 150, weight: 700 }), -.55, 2.95, -1.23, 1.5, { c: '#2f5f5c' });
  k.sign(sign('51', { px: 60 }), X1 + 1.45, top + 2.42, -1.2, .34, { c: ['#eafff8', 1.5] });
  // handrail and bars
  for (let i = 0; i <= N; i++) { const x = X0 + i * run; k.box(x, ramp(x - .02), -1.06, .035, .95, .035, rail); }
  k.box(X0 + N * run / 2, top / 2 + .95, -1.06, Math.hypot(N * run, top) + .1, .06, .06, '#e2b84c', { rz: Math.atan2(top, N * run) / D });
  // the door everybody wants
  const dx = X1 + 1.45; k.box(dx, top, -1.22, 1.24, 2.16, .06, '#2f3d3e'); k.box(dx, top, -1.2, 1.06, 2.05, .02, ['#e9fff6', 1.1], { m: 'lit' });
  const leaf = P.thing((c) => { c.box(.53, 0, 0, 1.06, 2.05, .05, '#4f6f6c'); c.box(.72, 1.3, .03, .28, .4, .02, ['#e9fff6', .9], { m: 'lit' }); c.box(.95, .98, .06, .05, .05, .1, '#d9c27a'); }); leaf.position.set(dx - .53, top, -1.16);
  k.box(-4.9, 2.7, -1.15, 1.6, .1, .12, '#c9d2cf'); k.box(-4.9, 2.64, -1.1, 1.5, .06, .08, ['#dcfff4', 4.5], { m: 'lit' }); k.box(X1 + .3, top + 2.35, -1.15, 1.2, .1, .12, '#c9d2cf'); k.box(X1 + .3, top + 2.29, -1.1, 1.1, .06, .08, ['#dcfff4', 4], { m: 'lit' });
  k.cyl(-5.4, .0, -1.0, .06, 5, '#b04a3a', { n: 6 }); k.box(-3.3, 1.35, -1.2, .5, .7, .12, '#b04a3a'); k.box(-3.3, 1.42, -1.13, .4, .5, .02, '#dfe9e4');
  k.box(X1 + 3.2, top, -.55, .95, 1.45, .9, '#8a7a5a'); // crate of empties
  const cooler = (c) => { c.cyl(0, -.24, 0, .165, .4, '#8fd4f4', { n: 10 }); c.cyl(0, .16, 0, .165, .08, '#8fd4f4', { r2: .06, n: 10 }); c.cyl(0, .24, 0, .055, .09, '#e8f6fb', { n: 8 }); c.cyl(0, -.1, 0, .172, .05, '#c4ecfb', { n: 10 }); };
  for (let i = 0; i < 6; i++) k.cyl(X1 + 2.9 + (i % 3) * .34, top + 1.45 + (i > 2 ? .4 : 0), -.55, .16, .36, '#8fd4f4', { n: 9 });
  const BT = [36.9, 37.8, 38.6, 39.3, 40, 40.6, 41.1, 41.5, 79, 79.7], REST = [-3.0, -3.45, -2.75, -3.9, -4.3, -3.3, -4.75, -5.2, -3.7, -4.1], bott = P.add(swarm(BT.length, cooler));
  P.each((t) => {
    BT.forEach((s, i) => {
      const u = t - s; if (u < -.35) return bott.hide(i); if (u < 0) return bott.hide(i);
      const v = 2.7 + hash(i) * .5, T = run * 2 / v, xs = X1 + .9 - v * u, z = .35 + (hash(i + 5) - .5) * .9, end = X0 - .15;
      if (xs > end) { const p = (u / T) % 1, y = ramp(xs + .1) + .17 + 4 * (.42 + hash(i + 2) * .34) * p * (1 - p); bott.put(i, xs, y, z, 1, 0, 0, u * 7 + i); }
      else { const tau = u - (X1 + .9 - end) / v, w = 1 - Math.exp(-tau * 2.6), x = mix(end, REST[i], w), hop = Math.abs(Math.sin(tau * 9)) * .4 * Math.exp(-tau * 4); bott.put(i, x, .17 + hop, z, 1, Math.PI / 2, 0, (x - end) * 5.5 + i, 1, 1); }
    }); bott.done();
    leaf.rotation.y = -1.9 * inside(t, [[33.9, 36], [42.6, 44.6], [42.9, 47.6], [61.2, 65.2], [109.6, 111.2], [112.6, 114.4]], .4);
  });
  const st = (i) => [X0 + i * run + .22, (i + 1) * rise - .29];
  // Four men in the same suit, waiting for nine o'clock
  const wait = (i, poses, q = {}) => { const [x, y] = st(i); P.actor(q.who || 'suit', poses.map(([t, p, o = {}], j, a) => [t, x, -.62, p, { r: o.r ?? -70, y, b: .4, ...o }]).concat([[q.end || 200, x, -.62, 'sit', { y }]]), { flat: 1, seatK: 1 }); };
  wait(1, [[-9, 'sitStep'], [6, 'sitWatch'], [9, 'sitStep'], [22, 'sitWatch'], [25, 'sitStep'], [36.6, 'sitStep', { r: 40 }], [44, 'sitStep'], [58, 'sitSleep']]);
  wait(3, [[-9, 'sitWatch'], [3, 'sitStep'], [15, 'sitWatch'], [17, 'sitStep'], [36.4, 'sitStep', { r: 50 }], [44, 'sitStep', { r: -40 }], [62.4, 'sitWatch', { r: 40 }], [65.6, 'sitStep', { r: -40 }], [70, 'sitSleep']]);
  wait(5, [[-9, 'sitStep'], [12, 'sitWatch'], [15, 'sitStep'], [36.2, 'sitStep', { r: 60 }], [44, 'sitStep'], [52, 'sitSleep']], { end: 112 });
  wait(7, [[-9, 'sitStep', { r: -40 }], [18, 'sitWatch'], [20, 'sitStep'], [36, 'sitStep', { r: 60 }], [44, 'sitWatch'], [47, 'sitStep'], [63, 'sitSleep']]);
  P.actor('suit', [[112, X0 + 2.7, -.3, 'stand', { r: -60 }], [113, X0 + 2.7, -.3, 'up', { b: .6 }], [114.6, X0 + 2.7, -.3, 'watch', { b: .5 }], [116.6, X0 + 2.7, -.3, 'lookUp'], [118, X0 + 2.7, -.3, 'walk'], [121, X1 + 3, 0, 'stand'], [200, X1 + 3, 0]]);
  // early evening: another candidate arrives, asks if this is the queue. It is.
  P.actor('suit', [[2, -6.5, .3, 'walk', { hold: 'case' }], [4.4, -2.9, .25, 'point', { r: 80 }], [5.6, -2.9, .25, 'shrug'], [6.6, -2.9, .25, 'hips', { r: 60 }], [12, -2.9, .25, 'watch'], [15, -2.9, .25, 'look'], [20, -2.9, .25, 'drink', { hold: 'cup' }], [34.2, -3.6, -.6, 'up', { r: 90, hold: '' }], [43, -3.6, -.6, 'shrug', { r: 90 }], [45, -3.6, -.6, 'walk'], [47, -6.6, 0]]);
  // The race
  P.actor('oz', [[34.2, -6.4, .2, 'walk'], [36.2, X1 + .55, .1, 'throw', { r: -90 }], [42.5, X1 + .7, .1, 'flail', { r: -90 }], [42.9, X1 + .7, -.1, 'walk'], [43.35, dx + .2, -.75, 'push', { r: 180 }], [44.3, dx + .2, -.8, 'walk'], [44.7, dx + .2, -1.6]]);
  P.actor('dick', [[35, -6.4, .5, 'walk'], [37.1, X0 + 1.9, .5, 'flail', { r: 90 }], [37.9, X0 - .2, .5, 'crouch', { r: 90 }], [38.35, X0 - .2, .5, 'walk'], [39.1, X0 + 2.0, .5, 'aim', { r: 90 }], [39.5, X0 + 2.0, .5, 'flail', { r: 90 }], [40.2, X0 + .2, .5, 'crouch', { r: 90 }], [40.7, X0 + .2, .5, 'push', { r: 90, hold: 'box' }], [42.7, X1 + .3, .5, 'push', { hold: '' }], [43.4, dx - .22, -.72, 'push', { r: 180 }], [44.3, dx - .22, -.8, 'walk'], [44.7, dx - .2, -1.6]]);
  // Neither of them got it
  P.actor('dick', [[45.4, dx, -1.0, 'slumpStand'], [46, X1 + .4, .45, 'slumpStand'], [49.4, -6.6, .45]]);
  P.actor('oz', [[47, dx, -1.0, 'slumpStand'], [47.7, X1 + .4, .45, 'slumpStand'], [50.4, X0 - .2, .45, 'lookDown', { r: 200 }], [51.6, X0 - .2, .45, 'carry', { hold: 'cooler' }], [53.4, -6.6, .45]]);
  // Next, please. Nobody is awake to be next.
  P.actor('womA', [[61.4, dx, -1.0, 'walk', { hold: 'clip' }], [62.2, X1 + .5, -.1, 'look', { r: -80, hold: 'clip' }], [63.4, X1 + .5, -.1, 'shrug', { r: -60, hold: 'clip' }], [64.3, X1 + .5, -.1, 'walk', { hold: 'clip' }], [65, dx, -1.0]]);
  P.actor('polish', [[70, -6.6, .4, 'mop', { hold: 'mop' }], [73, -2.6, .4, 'mop'], [80.2, -2.6, .4, 'lookUp', { r: 90 }], [82, -2.6, .4, 'shrug'], [83.4, -2.6, .4, 'mop'], [87, -6.6, .4]]);
  P.actor('cher', [[109.8, dx, -1.0, 'walk'], [110.2, X1 + .4, .4, 'walk'], [111.6, X0 - .1, .5, 'walk'], [112.2, -6.4, .5]]);
  P.actor('sonny', [[109.9, dx, -1.2, 'walk'], [110.5, X1 + .4, .1, 'walk'], [111.9, X0 - .1, .2, 'walk'], [112.5, -6.4, .3]]);
  P.actor('frank', [[118.4, dx, -1, 'drunk'], [119.2, X1 + .8, .2, 'drunk', { r: -60 }], [200, X1 + .8, .2]]);

  P.cam = { at: [-1.5, 4.0, 8.4], to: [.35, 1.92, 0], fov: 37 };
  P.sky = '#0d1a1a'; P.fog = [20, 60];
  P.light = { hemi: ['#d2efe8', '#3f5a58', .42], key: { from: [-4.6, 5.4, 3.6], to: [.5, 1.3, -.5], a: .62, p: .9, c: '#e4fff6', i: 190, far: 20, f: (t) => 1 - .16 * (Math.sin(t * 31) > .93 || Math.sin(t * 2.1) > .985) }, pts: [[-4.9, 2.4, -.5, '#d4fff0', 7], [X1 + .4, top + 2, -.5, '#d4fff0', 8], [dx, top + 1.2, -.7, '#e9fff6', 3]] };
  P.look = { lift: [.0, .095, .105], tint: [.72, .98, .91], chroma: .34 };
  return P.finish();
}
