/* The reader's engraving. The bank's lathe ran on a sine; from here on every ornament on the sheet is cut with the reader's stroke.
   Echo(L, cam, strokes) returns
     steps the work, in pieces of a few milliseconds, to be called in order; after the last one these are full:
     to    plates with the same number of points as the bank's, so that a line can travel from the old pattern to the new one
     more  plates that did not exist before: the ground (echoes of the stroke, all the way to the border) and the garland round the figure */
(function () {
  'use strict';
  const R = window.Rose, { mix, clamp, smooth, TAU } = R, { hypot, sin, cos, min, max, abs, round, floor, sqrt, atan2, PI } = Math;

  /* ---- the ground: lines at equal distance from the stroke, like rings from something dropped in water ---- */
  function distance(strokes, G) {
    const S = []; for (const s of strokes) { let a = null; s.forEach((p, i) => { if (!a) { a = p; if (s.length === 1) S.push([p.x, p.y, .01, 0, 1e-4]); return; } const l = hypot(p.x - a.x, p.y - a.y); if (l < 7 && i < s.length - 1) return; S.push([a.x, a.y, p.x - a.x, p.y - a.y, l * l || 1e-4]); a = p; }); }
    const { nx, ny, cell, x0, y0 } = G, D = new Float32Array(nx * ny), X = new Float32Array(nx * ny), Y = new Float32Array(nx * ny);
    for (let j = 0, q = 0; j < ny; j++) for (let i = 0; i < nx; i++, q++) { const x = x0 + i * cell, y = y0 + j * cell; let m = 1e12, fx = 0, fy = 0;
      for (let k = 0; k < S.length; k++) { const s = S[k]; let t = ((x - s[0]) * s[2] + (y - s[1]) * s[3]) / s[4]; t = t < 0 ? 0 : t > 1 ? 1 : t; const ex = s[0] + s[2] * t, ey = s[1] + s[3] * t, d = (ex - x) * (ex - x) + (ey - y) * (ey - y); if (d < m) { m = d; fx = ex; fy = ey; } }
      D[q] = sqrt(m); X[q] = fx; Y[q] = fy; }
    return { D, X, Y };
  }
  /* marching squares, linked into long lines. put(x, y, start, level) */
  function contours(F, G, gap, off, put) {
    const { nx, ny, cell, x0, y0 } = G, by = new Map(), H = nx * ny;
    const seg = (l, a, b) => { let m = by.get(l); if (!m) by.set(l, m = new Map()); const add = (p, q) => { const e = m.get(p); if (e) e.push(q); else m.set(p, [q]); }; add(a, b); add(b, a); };
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const q = j * nx + i, a = F[q], b = F[q + 1], c = F[q + nx + 1], d = F[q + nx], lo = min(a, b, c, d), hi = max(a, b, c, d);
      for (let l = Math.ceil((lo - off) / gap); l * gap + off < hi; l++) { const v = l * gap + off, A = a > v, B = b > v, C = c > v, E = d > v, e = []; if (A !== B) e.push(q * 2); if (B !== C) e.push((q + 1) * 2 + 1); if (E !== C) e.push((q + nx) * 2); if (A !== E) e.push(q * 2 + 1); if (e.length === 2) seg(l, e[0], e[1]); else if (e.length === 4) { seg(l, e[0], e[1]); seg(l, e[2], e[3]); } } }
    const at = (e, v) => { const q = e >> 1, r = e & 1 ? q + nx : q + 1, f = clamp((v - F[q]) / (F[r] - F[q] || 1e-6), 0, 1), i = q % nx, j = (q / nx) | 0; return [x0 + (i + (e & 1 ? 0 : f)) * cell, y0 + (j + (e & 1 ? f : 0)) * cell, f < .5 ? q : r]; };
    for (const [l, m] of by) { const v = l * gap + off, seen = new Set(), walk = s => { let p = s, first = true; while (p !== undefined && !seen.has(p)) { seen.add(p); const w = at(p, v); put(w[0], w[1], first, v, w[2]); first = false; const nb = m.get(p); p = nb.find(k => !seen.has(k)); if (p === undefined && nb.length > 1 && nb.includes(s)) { const z = at(s, v); put(z[0], z[1], false, v, z[2]); } } };
      for (const [p, nb] of m) if (nb.length === 1 && !seen.has(p)) walk(p); for (const p of m.keys()) if (!seen.has(p)) walk(p); }
  }

  /* ---- the stroke along a straight run: K lines, from the stroke through a flat line to its mirror image ---- */
  function script(pen, cam, o) { const dx = o.x1 - o.x0, dy = o.y1 - o.y0, len = hypot(dx, dy), tx = dx / len, ty = dy / len, P = len / o.n;
    for (let k = 0; k < o.K; k++) { const g = round(k / (o.K - 1) * (o.lines - 1)) / (o.lines - 1) * 2 - 1, G = Math.sign(g) * Math.pow(abs(g), .86); pen.up(); for (let i = 0; i <= o.N; i++) { const a = i / o.N * o.n + (o.shift || 0), j = floor(a), s = a - j, f = j & 1, z = f ? 1 - s : s, u = clamp((j - (o.shift || 0) + s + (f ? -1 : 1) * cam.sx(z) * abs(G)) * P, 0, len), d = o.h * cam.sy(z) * G, x = o.x0 + tx * u - ty * d, y = o.y0 + ty * u + tx * d; pen.to(x, y, o.w * o.mask(x, y), o.at(x, y)); } } }
  /* the stroke wound m times round a point: from a plain circle to the full hand */
  function wreath(pen, cam, o) { for (let k = 0; k < o.K; k++) { const f = o.K > 1 ? k / (o.K - 1) : 1, g = mix(o.g0 === undefined ? .1 : o.g0, 1, f); pen.up(); for (let i = 0; i <= o.n; i++) { const a = i / o.n * o.m, j = min(floor(a), o.m - 1), s = a - j, fl = o.mirror && (j & 1), z = fl ? 1 - s : s, th = TAU / o.m * (j + s + (fl ? -1 : 1) * cam.sx(z) * g) - PI / 2, r = o.r - (o.up || 1) * o.a * cam.sy(z) * g + (o.spread || 0) * (f - .5), x = o.x + r * cos(th), y = o.y + r * sin(th); pen.to(x, y, o.w * (o.mask ? o.mask(x, y) : 1), o.at(x, y, i / o.n)); } } }

  /* a cartouche (a circle on its way to being a rectangle), walked at even speed */
  function cartouche(cx, cy, rx, ry, p) { const N = 1440, X = [], Y = [], S = [0]; for (let i = 0; i <= N; i++) { const a = TAU * i / N - PI / 2, c = cos(a), s = sin(a), k = Math.pow(Math.pow(abs(c), p) + Math.pow(abs(s), p), -1 / p); X.push(cx + rx * c * k); Y.push(cy + ry * s * k); if (i) S.push(S[i - 1] + hypot(X[i] - X[i - 1], Y[i] - Y[i - 1])); }
    const T = S[N], f = u => { u = (u - floor(u)) * T; let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (S[m] <= u) a = m; else b = m; } const t = (u - S[a]) / (S[b] - S[a] || 1); return [mix(X[a], X[b], t), mix(Y[a], Y[b], t)]; }; f.length_ = T; f.at = (u, d) => { const q = f(u), a = f(u - .004), b = f(u + .004), tx = b[0] - a[0], ty = b[1] - a[1], l = hypot(tx, ty) || 1; return [q[0] + ty / l * d, q[1] - tx / l * d]; }; return f; }

  function Echo(L, cam, strokes) {
    const P = {}, more = [], steps = [], pen = n => P[n] || (P[n] = new window.Pen(1 << 14)), h = cam.hand, C0 = L.corner, C = C0 * 1.27, I = L.inset, B = L.band, c0 = I + B / 2, cx1 = L.w - c0, cy1 = L.h - c0, S = L.sign, st = window.Face.stencil(L);
    const reach = max(hypot(S.x, S.y), hypot(L.w - S.x, S.y), hypot(S.x, L.h - S.y), hypot(L.w - S.x, L.h - S.y)), at = (x, y) => clamp(hypot(x - S.x, y - S.y) / reach * .94, 0, 1);
    const corners = [[c0, c0], [cx1, c0], [cx1, cy1], [c0, cy1]], open = (x, y) => { for (const [a, b] of corners) if ((x - a) ** 2 + (y - b) ** 2 < (C - 1) ** 2) return 0; return 1; };

    /* 1. the ground */
    const x0 = I + B + 8, y0 = I + B + 8, x1 = L.w - x0, y1 = L.h - y0, cell = 5, G = { x0, y0, cell, nx: floor((x1 - x0) / cell) + 1, ny: floor((y1 - y0) / cell) + 1 }, n = G.nx * G.ny; let E = null; steps.push(() => { E = distance(strokes, G); });
    const cx = h.cx, cy = h.cy, lobes = h.lobes;
    const relief = (dir, ph) => { const F = new Float32Array(n); for (let q = 0; q < n; q++) { const x = x0 + (q % G.nx) * cell, y = y0 + ((q / G.nx) | 0) * cell, d = E.D[q], th = atan2(y - cy, x - cx) / TAU; F[q] = d - h.swing * smooth(30, 300, d) * cam.W(lobes * th + ph); } return F; };
    for (const [name, dir, ph, off, w, o] of [['echoT', 1, 0, 0, 1.15, { ink: '#2a7c80', sign: 1.15 }], ['echoV', -1, .5, 4, .8, { ink: '#6d61a3', sign: -.55 }]]) steps.push(() => {
      const a = new window.Pen(1 << 15), b = new window.Pen(1 << 15);
      contours(relief(dir, ph), G, 8, off, (x, y, first, v, q) => { if (first) { a.up(); b.up(); } const t = at(x, y); a.to(E.X[q], E.Y[q], 0, t); b.to(x, y, w * (.62 + .38 * cos(v * TAU / 96)) * smooth(2, 14, v) * st(x, y), t); });
      more.push([name, a, b, Object.assign({ soft: .16, swell: .5 }, o)]);
    });

    /* 2. the border */
    steps.push(() => {
    const side = [[c0, c0, cx1, c0, L.nx], [cx1, c0, cx1, cy1, L.ny], [cx1, cy1, c0, cy1, L.nx], [c0, cy1, c0, c0, L.ny]];
    for (const [ax, ay, bx, by, m] of side) { const len = hypot(bx - ax, by - ay), k = max(2, round(len / h.motif)), e = { x0: ax, y0: ay, x1: bx, y1: by, n: k, N: m * L.q, K: 17, lines: h.lines, h: B / 2 - 6, w: .62, mask: open, at };
      script(pen('bandV'), cam, e); script(pen('bandT'), cam, Object.assign({}, e, { shift: .5 })); }
    for (const [cx, cy] of corners) { const w = (x, y, a) => clamp(at(cx, cy) * .78 + (a || 0) * .22, 0, 1), v = pen('cornV'), t = pen('cornT');
      wreath(v, cam, { x: cx, y: cy, r: C * .70, a: C * .22, m: h.turns, K: 10, n: 312, w: .6, at: w, mirror: h.turns % 2 === 0 }); wreath(t, cam, { x: cx, y: cy, r: C * .30, a: C * .17, m: h.turns, K: 6, n: 208, w: .6, at: w, mirror: h.turns % 2 === 0 }); R.circle(v, cx, cy, C, 1.8, 120, w); R.circle(v, cx, cy, C - 3.4, .6, 120, w); }

    });

    /* 3. the rings that were under the signature go out past the figure */
    steps.push(() => {
    const Q = L.wide, ring = (k, p) => cartouche(Q.x, Q.y, Q.rx + k, Q.ry + k, Q.p), gt = pen('greatT'), tint = (x, y) => (x > x0 && x < x1 && y > y0 && y < y1 ? 1 : 0) * mix(.06, 1, st(x, y));
    const belt = (pen, k, amp, waves, K, n, w) => { const f = ring(k); for (let i = 0; i < K; i++) { const back = i & 1, ph = (i >> 1) / (K / 2); pen.up(); for (let j = 0; j <= n; j++) { const a = j / n, p = f.at(a, amp * cam.V(back ? -a * waves + ph : a * waves + ph)); pen.to(p[0], p[1], w * tint(p[0], p[1]), at(p[0], p[1])); } } };
    belt(gt, Q.out, 13, h.belt, 16, 528, .62); /* rings: old net, two old circles' worth of points, small net */
    const line = (pen, k, w, n) => { const f = ring(k); pen.up(); for (let j = 0; j <= n; j++) { const p = f(j / n); pen.to(p[0], p[1], w * tint(p[0], p[1]), at(p[0], p[1])); } };
    line(gt, Q.out - 17, .8, 400); belt(gt, Q.in, 11, h.belt, 12, 396, .55);

    /* the garland: the hand itself, at about its own size, all the way round */
    const f = ring(0), m = clamp(round(f.length_ / h.w / 2.5) * 2, 4, 14), K = 11, q = 230, W = 1 / m, rise = clamp(h.rise * f.length_ / m, Q.a * .3, Q.a), a = new window.Pen(1 << 14), b = new window.Pen(1 << 14), dim = window.Face.stencil(L, 'near');
    for (let j = 0; j < m; j++) for (let k = 0; k < K; k++) { const u = k / (K - 1), g = 1, fl = j & 1, nib = (u - 1) * 30; a.up(); b.up();
      for (let i = 0; i <= q; i++) { const s = i / q, z = fl ? 1 - s : s, p = cam.path(z), e = f.at(W * (j + s + (fl ? -1 : 1) * cam.fx(z) * g) + (fl ? -1 : 1) * nib * .55 / f.length_, -rise * cam.fy(z) * g + nib * .8), t = clamp(((j + (m >> 1)) % m) / m * .5 + s * .22 + (1 - u) * .10, 0, 1), inn = e[0] > x0 && e[0] < x1 && e[1] > y0 && e[1] < y1; a.to(p.x, p.y, p.air ? 0 : .7, t); b.to(e[0], e[1], inn ? (k === K - 1 ? 1.7 : .62) * mix(.10, 1, dim(e[0], e[1])) : 0, t); } }
    more.push(['bloom', a, b, { ink: '#3a1f86', soft: .3, sign: -.6, swell: .35 }]);

    });

    /* 4. the seal */
    steps.push(() => {
    const M = L.medal; if (M.r) { const w = (x, y, a) => clamp(at(M.x, M.y) * .74 + (a || 0) * .2, 0, 1), v = pen('medalV'), t = pen('medalT'), d = (M.r - M.win) / 2, mm = h.turns * 2;
      wreath(v, cam, { x: M.x, y: M.y, r: M.win + d * .92, a: d * .74, m: mm, K: 14, n: 720, w: .62, at: w, mirror: true }); wreath(t, cam, { x: M.x, y: M.y, r: M.win + d * 1.12, a: d * .74, up: -1, m: mm, K: 12, n: 440, w: .62, at: w, mirror: true });
      wreath(v, cam, { x: M.x, y: M.y, r: M.r + 4, a: 9, g0: .7, m: mm * 2, K: 2, n: 1600, w: .6, at: w, mirror: true }); for (const [r, q] of [[M.win, 1.8], [M.win + 3.6, .5], [M.r - 5, .5], [M.r - 7.5, 1]]) R.circle(v, M.x, M.y, r, q, 240, w); }
    });
    return { to: P, more, steps };
  }
  window.Echo = Echo;
})();
