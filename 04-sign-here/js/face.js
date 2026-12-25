/* The face of the instrument: what is engraved on it and where. Units are the sheet's own (1600 x 800 lying, 800 x 1600 standing).
   build(layout, cam) returns one Pen per plate. Called with the bank's cam at the start and with the reader's cam after signing. */
(function () {
  'use strict';
  const R = window.Rose, { mix, smooth, clamp } = R, { hypot, sin, cos, min, max, PI, abs } = Math, TAU = R.TAU;

  const LAND = {
    id: 'L', w: 1600, h: 800, inset: 34, band: 56, corner: 47,
    name: [{ t: 'First National Bank of Elsewhere', size: 36.6, x: 136, y: 147 }],
    figure: [{ t: '$400,000,000', size: 250, x: 118, y: 374 }], fgap: 3.6,
    medal: { x: 244, y: 567, r: 119, win: 84 },
    sign: { x: 760, y: 505, w: 560, h: 200 }, great: { x: 760, y: 402, r: 288 }, wide: { x: 800, y: 401, rx: 590, ry: 216, p: 2.7, a: 98, out: 78, in: -70 }, q: 44,
    payee: { x: 1092, y: 466, size: 28, lead: 37 },
    clear: [[600, 160, 176, 16], [480, 412, 240, 14], [500, 483, 170, 13], [500, 509, 300, 16], [1092, 384, 400, 14], [1092, 424, 60, 12], [1092, 554, 260, 76], [1086, 440, 428, 104], [118, 402, 214, 26], [480, 584, 150, 14], [1262, 664, 220, 26]],
    nx: 18, ny: 8
  };
  const PORT = {
    id: 'P', w: 800, h: 1600, inset: 26, band: 48, corner: 40,
    name: [{ t: 'First National', size: 40, x: 104, y: 150 }, { t: 'Bank of', size: 40, x: 104, y: 194 }, { t: 'Elsewhere', size: 40, x: 104, y: 238 }],
    figure: [{ t: '$400,', size: 300, x: 88, y: 538 }, { t: '000,', size: 300, x: 88, y: 780 }, { t: '000', size: 300, x: 88, y: 1022 }], fgap: 4.5,
    medal: { x: 606, y: 1402, r: 84, win: 58 },
    sign: { x: 400, y: 1180, w: 560, h: 220 }, great: { x: 400, y: 890, r: 312 }, wide: { x: 400, y: 760, rx: 232, ry: 560, p: 2.7, a: 96, out: 66, in: -84 }, q: 44,
    payee: { x: 104, y: 1360, size: 27, lead: 35 },
    clear: [[566, 850, 150, 200], [104, 1040, 230, 26], [104, 1078, 440, 16], [130, 1190, 540, 40], [104, 1236, 260, 14], [104, 1326, 60, 14], [104, 1440, 380, 66], [98, 1336, 420, 98]],
    nx: 8, ny: 18
  };

  const glyphsOf = (list, font, o) => list.flatMap(l => R.set(font, l.t, l.size, Object.assign({ x: l.x, y: l.y }, o)));

  /* stencil: 1 = full tint, 0 = none. Lighter where something has to be read. */
  const kept = {};
  function stencil(L, near) { const id = L.id + (near || ''); if (kept[id]) return kept[id]; const fig = glyphsOf(L.figure, 'fig', {}), name = glyphsOf(L.name, 'dip', {}), M = L.medal;
    return kept[id] = R.stencil(L.w, L.h, .5, x => {
      x.filter = 'blur(2px)'; x.beginPath(); R.trace(x, fig); x.lineWidth = near ? 3 : 9; x.stroke(); x.fill('evenodd'); if (!near) { x.lineWidth = 7; x.translate(8, 8); x.stroke(); x.translate(-8, -8); }
      x.beginPath(); R.trace(x, name); x.lineWidth = 9; x.stroke(); x.fill();
      x.globalAlpha = near ? .94 : .8; for (const [a, b, c, d] of L.clear || []) { x.fillRect(a - 6, b - 3, c + 12, d + 6); } x.globalAlpha = 1;
      if (M.r) { x.beginPath(); x.arc(M.x, M.y, M.r - 2, 0, TAU); x.fill(); }
    });
  }

  function build(L) {
    const cam = R.bankCam;
    const P = {}; const pen = (n) => P[n] || (P[n] = new window.Pen(1 << 15));
    const S = L.sign, Q = L.great, reach = max(hypot(S.x, S.y), hypot(L.w - S.x, S.y), hypot(S.x, L.h - S.y), hypot(L.w - S.x, L.h - S.y));
    const far = (x, y) => hypot(x - S.x, y - S.y) / reach;
    const at = (x, y) => clamp(far(x, y) * .94, 0, 1);
    const wind = (cx, cy) => { const d = far(cx, cy) * .72; return (x, y, a) => clamp(d + a * .24, 0, 1); };
    const fig = glyphsOf(L.figure, 'fig', {}), name = glyphsOf(L.name, 'dip', {});
    const I = L.inset, B = L.band, x0 = I + B + 10, y0 = I + B + 10, x1 = L.w - x0, y1 = L.h - y0, M = L.medal;

    const st = stencil(L);

    /* 1. two fields of long waves, one in each ink: together they make the watered silk */
    const waves = (dir, off, amp, w0) => ({ x0, y0, x1, y1, gap: 5, step: 8,
      h: (x, y) => { const d = hypot(x - S.x, (y - S.y)), sw = Math.exp(-(d * d) / (Q.r * Q.r * 1.7)); return off + amp * (cam.W(x / 236 + dir * y / 230) * (1 - sw * .5)) + 14 * sw * sin(d / 17) * .35; },
      width: (x, y) => { const m = .62 + .38 * sin(x / 236 * TAU + dir * y / 230 * TAU + .9); return w0 * m * st(x, y); }, at });
    R.field(pen('silkT'), waves(1, 0, 9, .62));
    R.field(pen('silkV'), waves(-1, 2.5, 9, .42));

    /* 2. the border: two twisted ribbons between rules, a run of loops inside, four corner rosettes */
    const c0 = I + B / 2, cx1 = L.w - c0, cy1 = L.h - c0, h = B / 2 - 5, C = L.corner;
    const clear = (x, y) => { for (const [a, b] of [[c0, c0], [cx1, c0], [c0, cy1], [cx1, cy1]]) if ((x - a) ** 2 + (y - b) ** 2 < (C - 1) ** 2) return 0; return 1; };
    const side = [[c0, c0, cx1, c0, L.nx], [cx1, c0, cx1, cy1, L.ny], [cx1, cy1, c0, cy1, L.nx], [c0, cy1, c0, c0, L.ny]];
    for (const [ax, ay, bx, by, n] of side) {
      const e = { x0: ax, y0: ay, x1: bx, y1: by, n, h, K: 17, q: L.q, mask: clear, at };
      R.band(pen('bandV'), cam, Object.assign({ w: .62, fan: .46 }, e)); R.band(pen('bandT'), cam, Object.assign({ w: .62, fan: .46, back: true, ph: .04 }, e));
    }
    const rv = pen('rules'), box = (d, w) => { const a = I + d, b = L.w - I - d, c = L.h - I - d; const one = (p, q, r, s) => { rv.up(); for (let i = 0; i <= 160; i++) { const x = mix(p, r, i / 160), y = mix(q, s, i / 160); rv.to(x, y, w * clear(x, y), at(x, y)); } }; one(a, a, b, a); one(b, a, b, c); one(b, c, a, c); one(a, c, a, a); };
    box(0, 2.2); box(3.6, .5); box(B - 3.6, .5); box(B, 1.5);
    const li = I + B + 13;
    for (const [ax, ay, bx, by, n] of [[li, li, L.w - li, li, L.nx * 4], [L.w - li, li, L.w - li, L.h - li, L.ny * 4], [L.w - li, L.h - li, li, L.h - li, L.nx * 4], [li, L.h - li, li, li, L.ny * 4]]) R.loops(pen('loops'), cam, { x0: ax, y0: ay, x1: bx, y1: by, n, h: 13, K: 2, q: 22, w: .55, mask: clear, at });
    for (const [cx, cy] of [[c0, c0], [cx1, c0], [cx1, cy1], [c0, cy1]]) {
      const w = wind(cx, cy); R.net(pen('cornV'), cam, { x: cx, y: cy, r0: C * .44, r1: C * .95, N: 12, K: 10, w: .5, at: w, q: 26 }); R.net(pen('cornT'), cam, { x: cx, y: cy, r0: C * .12, r1: C * .56, N: 8, K: 6, w: .5, at: w, q: 26 });
      R.circle(pen('cornV'), cx, cy, C, 1.6, 120, w); R.circle(pen('cornV'), cx, cy, C - 3, .5, 120, w);
    }

    /* 3. the great rosette under the place of signature */
    const gm = (x, y) => (x > x0 && x < x1 && y > y0 && y < y1 ? 1 : 0) * mix(.10, 1, st(x, y)), gw = wind(Q.x, Q.y), g = pen('greatT'), gv = pen('greatV'), q = { x: Q.x, y: Q.y, mask: gm, at: gw };
    R.lace(gv, cam, Object.assign({}, q, { r: Q.r * .95, a: Q.r * .05, m: 48, K: 2, w: .55, q: 40, mirror: true }));
    R.net(g, cam, Object.assign({}, q, { r0: Q.r * .74, r1: Q.r * .92, N: 24, K: 16, w: .6 }));
    R.circle(gv, Q.x, Q.y, Q.r * .725, .8, 400, gw); R.circle(gv, Q.x, Q.y, Q.r * .935, .8, 400, gw);
    R.lace(gv, cam, Object.assign({}, q, { r: Q.r * .57, a: Q.r * .125, m: 12, K: 11, w: .55, mirror: true }));
    R.circle(g, Q.x, Q.y, Q.r * .425, .8, 400, gw);
    R.net(g, cam, Object.assign({}, q, { r0: Q.r * .24, r1: Q.r * .41, N: 18, K: 12, w: .55 }));

    /* 4. the medallion */
    if (M.r) { const w = wind(M.x, M.y), v = pen('medalV'), t = pen('medalT');
      R.net(v, cam, { x: M.x, y: M.y, r0: M.win + 5, r1: M.r - 22, N: 30, K: 14, w: .6, at: w, q: 24 }); R.net(t, cam, { x: M.x, y: M.y, r0: M.win + 20, r1: M.r - 7, N: 20, K: 12, w: .62, e: 3, L: 20, at: w });
      R.lace(v, cam, { x: M.x, y: M.y, r: M.r + 3, a: 9, m: 40, K: 2, w: .55, at: w, q: 40, mirror: true });
      for (const [r, wd] of [[M.win, 1.8], [M.win + 3.6, .5], [M.r - 5, .5], [M.r - 7.5, 1]]) R.circle(v, M.x, M.y, r, wd, 240, w); }

    /* 5. the figure: contour, white line, burin lines that carry a pattern of their own, block shadow */
    const f = pen('figure'), fg = L.fgap, em = L.figure[0].size; R.outline(f, fig, 1.5, at);
    const top = L.figure[0].y - em * .77, ch = em * .77;
    R.shade(f, fig, fg, 3.2, (x, y, d) => { if (d < 3.4) return 0; const row = ((y - top) / ch) % 1.0, q = .5 + .25 * (cam.W(x / 62 + y / 104) + cam.W(x / 62 - y / 104)); const edge = smooth(3.4, 8, d); return fg * clamp(mix(.95, .30 + .62 * q, edge) * mix(.82, 1, smooth(0, 1, abs(row))), .14, .96); }, at, 0);
    R.shadow(pen('drop'), fig, { depth: em * .068, gap: 1.8, w: .75, off: 3, taper: .5, at });

    /* 6. the bank's name */
    const nm = pen('name'); R.solid(nm, name, 1.2, at); R.shadow(pen('ndrop'), name, { depth: 6.4, gap: 1.5, w: .6, off: 1.2, at });
    return P;
  }
  /* the two names on the payee line, and the plate that carries the change from one to the other */
  function payee(L) {
    const y = L.payee, one = (list) => { const a = new window.Pen(8192), b = new window.Pen(8192), g = list.map((t, i) => ({ t, size: y.size, x: y.x, y: y.y + i * y.lead })), G = glyphsOf(g, 'dip', {}); const at = (x, yy) => clamp((x - y.x) / 400 * .7 + (yy - y.y + 30) / 110 * .3, 0, 1); R.solid(a, G, .95, at); R.shadow(b, G, { depth: 5, gap: 1.4, w: .55, off: 1, at }); return [a, b]; };
    return { from: one(['Jack', 'McCallister', 'Personally']), to: one(['Globodyne', 'Employees\u2019', 'Pension Fund']) };
  }
  const gone = (pen) => { const o = new window.Pen(16); o.d = pen.d.slice(); o.n = pen.n; for (let i = 0; i < o.n; i++) o.d[i * 5 + 2] = 0; return o; };
  const INK = { V: '#2e1a5e', T: '#2a7c80', L: '#6d61a3', P: '#4c9296' };
  const PLATES = { /* order of printing */
    silkT: { ink: INK.T, sign: 1.15, soft: .10 }, silkV: { ink: INK.L, sign: -.55, soft: .10 }, greatT: { ink: INK.T, sign: .9, soft: .2, swell: .8 }, greatV: { ink: INK.L, sign: -.6, soft: .2, swell: .8 },
    bandT: { ink: INK.T, sign: .9 }, bandV: { ink: INK.V, sign: .6 }, loops: { ink: INK.T, sign: .8 }, rules: { ink: INK.V, sign: .55 }, cornT: { ink: INK.T, soft: .2 }, cornV: { ink: INK.V, sign: .6, soft: .2 },
    medalT: { ink: INK.T, soft: .2, sign: .9 }, medalV: { ink: INK.V, soft: .2, sign: .6 }, drop: { ink: INK.T, sign: .8 }, figure: { ink: INK.V, sign: .5, swell: .25 }, ndrop: { ink: INK.T, sign: .5 }, name: { ink: INK.V, sign: .45 }
  };
  window.Face = { LAND, PORT, build, stencil, payee, gone, PLATES, INK };
})();
