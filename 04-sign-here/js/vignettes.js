/* Engraver's cuts. A scene is a list of shapes, nearest first; whatever is in front hides what is behind, line by line,
   as it has to be done on a plate, where there is no white ink. Shapes are filled with ruled lines, never with tone. */
(function () {
  'use strict';
  const R = window.Rose, { mix, clamp, smooth } = R, { sin, cos, min, max, abs, PI, hypot, floor, ceil, round, sqrt } = Math, TAU = PI * 2;
  const flat = p => { if (typeof p[0] === 'number') return p; const o = new Float32Array(p.length * 2); p.forEach((q, i) => { o[i * 2] = q[0]; o[i * 2 + 1] = q[1]; }); return o; };
  const boxOf = rings => { const b = [1e9, 1e9, -1e9, -1e9]; for (const r of rings) for (let i = 0; i < r.length; i += 2) { b[0] = min(b[0], r[i]); b[2] = max(b[2], r[i]); b[1] = min(b[1], r[i + 1]); b[3] = max(b[3], r[i + 1]); } return b; };
  const inside = (rings, x, y) => { let c = false; for (const p of rings) { const n = p.length; let ax = p[n - 2], ay = p[n - 1]; for (let i = 0; i < n; i += 2) { const bx = p[i], by = p[i + 1]; if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) c = !c; ax = bx; ay = by; } } return c; };
  const hash = (x, y) => { const s = sin(x * 127.1 + y * 311.7) * 43758.5453; return s - floor(s); };
  const noise = (x, y) => { const i = floor(x), j = floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); };
  /* shapes */
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const ell = (x, y, rx, ry, n = 48, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 >= TAU - .01 ? n : n - 1); return [x + rx * cos(a), y + ry * sin(a)]; });
  const curve = (P, closed, n = 8) => { const o = [], N = P.length, at = i => closed ? P[(i + N) % N] : P[clamp(i, 0, N - 1)]; for (let i = 0; i < (closed ? N : N - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } } if (!closed) o.push(P[N - 1]); return o; };
  const blob = (x, y, rx, ry, seed, k = 9, am = .16) => { const o = []; for (let i = 0; i < 90; i++) { const a = TAU * i / 90, r = 1 + am * abs(sin(a * k / 2 + seed)) + am * .5 * sin(a * 3 + seed * 2); o.push([x + rx * r * cos(a), y + ry * r * sin(a)]); } return o; };
  const at = (A, t) => { const f = clamp(t, 0, 1) * (A.length - 1), i = min(A.length - 2, floor(f)), u = f - i; return [mix(A[i][0], A[i + 1][0], u), mix(A[i][1], A[i + 1][1], u)]; };

  class Scene {
    constructor(w, h) { this.w = w; this.h = h; this.s = []; }
    /* p: outline or list of outlines (even-odd). h: list of {a angle, g gap, w width or f(x,y), j jitter}. s: contour width. k: draw with front-most `lines` */
    add(p, h, s, lines) { const rings = (p.length ? (typeof p[0][0] === 'number' ? [p] : p) : []).map(flat); this.s.push({ rings, box: boxOf(rings), hatch: h ? (Array.isArray(h) ? h : [h]) : [], stroke: s === undefined ? .7 : s, lines: lines || [], open: false }); return this; }
    /* lines alone, they hide nothing */
    draw(...lines) { this.s.push({ rings: [], box: null, hatch: [], stroke: 0, lines }); return this; }
    /* free = [x0,y0,x1,y1] in scene units (what may be seen) or a disc {x,y,r}; map(x,y) puts it on the sheet; k scales the widths */
    ink(pen, see, map, k) {
      const S = this.s, disc = see.r ? see : null, b = disc ? [see.x - see.r, see.y - see.r, see.x + see.r, see.y + see.r] : see;
      const seg = (x0, y0, x1, y1, w, front, step) => { /* one ruled line, minus everything in front of it */
        const L = hypot(x1 - x0, y1 - y0); if (L < .05) return; const dx = (x1 - x0) / L, dy = (y1 - y0) / L; let a = 0, e = L;
        if (disc) { const fx = x0 - disc.x, fy = y0 - disc.y, B = fx * dx + fy * dy, C = fx * fx + fy * fy - disc.r * disc.r, D = B * B - C; if (D <= 0) return; const q = sqrt(D); a = max(a, -B - q); e = min(e, -B + q); }
        else { for (const [p, d, lo, hi] of [[x0, dx, b[0], b[2]], [y0, dy, b[1], b[3]]]) { if (abs(d) < 1e-9) { if (p < lo || p > hi) return; } else { const t0 = (lo - p) / d, t1 = (hi - p) / d; a = max(a, min(t0, t1)); e = min(e, max(t0, t1)); } } }
        if (e - a < .05) return; let list = [[a, e]]; const lx = min(x0, x1), hx = max(x0, x1), ly = min(y0, y1), hy = max(y0, y1);
        for (const f of front) { const q = f.box; if (!q || q[2] < lx || q[0] > hx || q[3] < ly || q[1] > hy) continue; const T = R.cuts(f.rings, x0, y0, dx, dy); if (!T.length) continue; for (let i = 0; i + 1 < T.length; i += 2) { const c = T[i], d = T[i + 1], o = []; for (const [u, v] of list) { if (d <= u || c >= v) { o.push([u, v]); continue; } if (c > u) o.push([u, c]); if (d < v) o.push([d, v]); } list = o; if (!list.length) return; } }
        for (const [u, v] of list) { if (v - u < .12) continue; const fn = typeof w === 'function', n = fn ? max(1, ceil((v - u) / (step || 3))) : 1; pen.up(); for (let i = 0; i <= n; i++) { const t = mix(u, v, i / n), x = x0 + dx * t, y = y0 + dy * t, m = map(x, y); pen.to(m[0], m[1], max(0, fn ? w(x, y) : w) * k, 0); } }
      };
      const line = (P, w, front) => { for (let i = 0; i + 1 < P.length; i++) { const t = (i + .5) / P.length; seg(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], typeof w === 'function' ? w(t) : w, front); } };
      for (let i = 0; i < S.length; i++) { const f = S[i], front = S.slice(0, i).filter(q => q.box);
        for (const h of f.hatch) { const dx = cos(h.a || 0), dy = sin(h.a || 0), nx = -dy, ny = dx, q = f.box, cs = [[q[0], q[1]], [q[2], q[1]], [q[2], q[3]], [q[0], q[3]]]; const c = cs.map(p => p[0] * nx + p[1] * ny), l = cs.map(p => p[0] * dx + p[1] * dy), c0 = ceil((min(...c) - (h.o || 0)) / h.g) * h.g + (h.o || 0), c1 = max(...c), l0 = min(...l) - 1;
          for (let v = c0; v < c1; v += h.g) { const j = h.j ? (hash(v, 3.3) - .5) * h.j * h.g : 0, ox = nx * (v + j) + dx * l0, oy = ny * (v + j) + dy * l0; const T = R.cuts(f.rings, ox, oy + 1e-4, dx, dy); for (let t = 0; t + 1 < T.length; t += 2) seg(ox + dx * T[t], oy + dy * T[t], ox + dx * T[t + 1], oy + dy * T[t + 1], h.w, front, h.step); } }
        if (f.stroke) for (const r of f.rings) { const P = []; for (let j = 0; j < r.length; j += 2) P.push([r[j], r[j + 1]]); P.push(P[0]); line(P, f.stroke, front); }
        for (const [P, w] of f.lines) line(P, w, front);
      }
      return pen;
    }
  }

  /* ---------------------------------------------------------------- the house, with and without its lawn */
  function house(lawn) {
    const S = new Scene(400, 300), dark = { a: .9, g: 1.5, w: .85 }, soft = { a: 0, g: 3, w: .32 };
    const pane = (x, y, w, h, nx, ny) => { const q = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) q.push(rect(x + i * w / nx + .7, y + j * h / ny + .7, w / nx - 1.4, h / ny - 1.4)); S.add(q, { a: .9, g: 1.35, w: (X, Y) => .55 + .6 * noise(X * .2, Y * .3) }, .3); S.add(rect(x - 1.6, y - 1.6, w + 3.2, h + 3.2), null, .6); };
    const shut = (x, y, h) => S.add(rect(x, y, 6, h), { a: 0, g: 1.7, w: .95 }, .5);
    if (!lawn) {
      S.add(rect(84, 190, 50, 27), null, 1, [[[[89, 197], [129, 197]], 1.5], [[[89, 202.5], [126, 202.5]], .6], [[[89, 206], [128, 206]], .6], [[[89, 209.5], [116, 209.5]], .6]]).add(rect(107, 217, 4, 26), { a: 0, g: 1.4, w: .7 }, .7);
      /* one roll they left behind */
      const cy = 246, rl = []; for (let i = 0; i <= 70; i++) { const a = i / 70 * TAU * 2.6, r = 13 * (1 - i / 78); rl.push([246 + r * .82 * cos(a), cy + r * sin(a)]); }
      S.add(ell(246, cy, 11, 13.4), null, .9, [[rl, .7]]).add([[246, cy - 13.4], [292, cy - 16], [299, cy - 10], [301, cy + 2], [295, cy + 11], [246, cy + 13.4]], { a: -.05, g: 1.7, w: (x, y) => .35 + .8 * smooth(cy - 10, cy + 12, y) + .3 * noise(x * .5, y) }, .9);
      const hose = curve([[120, 262], [138, 250], [160, 256], [158, 238], [146, 226], [166, 214], [178, 220]], false, 10); S.draw([hose, 1.5]);
      for (const [x, y] of [[66, 236], [98, 256], [140, 206], [222, 214], [214, 254], [70, 206]]) S.add([[x, y - 13], [x + 8, y - 10.5], [x, y - 8]], { a: 0, g: 1, w: .8 }, .4).draw([[[x, y - 13], [x, y]], .7]);
    }
    /* shrubs */
    for (const [x, y, r, s] of [[121, 176, 9, 1], [138, 178, 7, 4], [224, 178, 7, 2], [241, 176, 9, 6]]) S.add(blob(x, y, r, r * .8, s, 9, .2), [{ a: .6, g: 1.7, w: (X, Y) => .3 + .8 * smooth(y - 6, y + 7, Y) }, { a: -.5, g: 2.4, w: .4 }], .6);
    /* door, portico */
    S.add(rect(148, 176, 64, 5), { a: 0, g: 1.7, w: .5 }, .8);
    for (const x of [153, 166, 189, 202]) S.add(rect(x, 126, 5, 50), { a: PI / 2, g: 1.25, w: X => .1 + .75 * smooth(x + 1, x + 5, X) }, .6);
    S.add([[146, 121], [180, 101], [214, 121]], { a: 0, g: 2, w: .4 }, 1).add(rect(148, 121, 64, 5), { a: 0, g: 1.6, w: .55 }, .8);
    S.add(rect(173, 138, 14, 38), [{ a: PI / 2, g: 1.3, w: 1 }], .7).add(rect(158, 126, 44, 50), [{ a: 0, g: 1.6, w: .75 }, { a: PI / 2, g: 1.9, w: .4 }], .4);
    for (const x of [119, 219]) { pane(x, 137, 22, 27, 2, 3); shut(x - 9, 136, 29); shut(x + 25, 136, 29); pane(x, 104, 22, 20, 2, 2); shut(x - 9, 103, 22); shut(x + 25, 103, 22); }
    S.add(rect(107, 95, 146, 6), { a: PI / 2, g: 1.5, w: .8 }, .4).add(rect(107, 95, 146, 83), [soft, { a: 0, g: 3, o: 1.5, w: x => .5 * smooth(200, 260, x) }], .9);
    S.add(rect(216, 36, 15, 26), [{ a: 0, g: 1.9, w: .5 }, { a: PI / 2, g: 3, w: .35 }], .8).add(rect(214, 33, 19, 4), { a: 0, g: 1.4, w: .5 }, .7);
    S.add([[99, 96], [261, 96], [243, 56], [117, 56]], [{ a: 1.18, g: 1.9, w: (x, y) => .45 + .55 * smooth(56, 98, y) }, { a: 0, g: 5, w: .7 }], 1.1);
    /* garage */
    const gd = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) gd.push(rect(268 + i * 13.6, 141 + j * 9.4, 11.6, 7.4)); S.add(gd, { a: 0, g: 1.5, w: .5 }, .4).add(rect(265, 138, 58, 40), { a: 0, g: 2.4, w: .3 }, .9);
    S.add(rect(253, 122, 82, 5), { a: PI / 2, g: 1.5, w: .8 }, .4).add(rect(253, 122, 82, 56), [{ a: 0, g: 3, w: .5 }], .9).add([[247, 122], [342, 122], [328, 98], [255, 98]], [{ a: 1.25, g: 1.9, w: .75 }, { a: 0, g: 5, w: .7 }], 1);
    /* ground */
    S.add(rect(-5, 268, 410, 7), { a: 0, g: 2, w: .5 }, .9).add(rect(-5, 275, 410, 30), [{ a: 0, g: 2.6, w: (x, y) => .3 + .5 * noise(x * .03, y) }], .5, Array.from({ length: 9 }, (_, i) => [[[i * 50 - 14, 268], [i * 52 - 22, 275]], .6]));
    S.add([[172, 180], [188, 180], [222, 268], [148, 268]], { a: 0, g: 6.5, w: .45 }, .9);
    S.add([[262, 179], [326, 179], [384, 268], [286, 268]], { a: 0, g: 5, w: (x, y) => .25 + .3 * noise(x * .1, y * .1) }, .9);
    const yard = [[62, 179], [300, 179], [300, 268], [28, 268]], mow = (P, n, dir) => { for (let i = 0; i < n; i++) { const a0 = i / n, a1 = (i + 1) / n, q = [at([P[0], P[1]], a0), at([P[0], P[1]], a1), at([P[3], P[2]], a1), at([P[3], P[2]], a0)]; const g = Math.atan2(q[3][1] - q[0][1], q[3][0] - q[0][0]); S.add(q, i & 1 ? [{ a: g, g: 1.5, w: .85 }, { a: 0, g: 3, w: .4 }] : [{ a: g, g: 2.3, w: .32 }], .3); } };
    if (lawn) mow(yard, 13); else S.add(yard, [{ a: .03, g: 1.9, j: .5, step: 2.4, w: (x, y) => { const p = (y - 179) / 89, n = noise(x * mix(.24, .1, p), y * mix(.7, .34, p)), c = noise(x * .035 + 9, y * .09); return mix(.62, .95, p) * clamp(n * 2.5 - .38 + c * .7, .12, 2.1); } }, { a: -.5, g: 3.6, j: .6, step: 2, w: (x, y) => 1.1 * clamp(noise(x * .2 + 40, y * .4) - .62, 0, 1) * 2.4 }], .9);
    mow([[-14, 179], [62, 179], [28, 268], [-70, 268]], 6); mow([[326, 179], [420, 179], [500, 268], [384, 268]], 7);
    /* the neighbours, who are fine */
    S.add(rect(6, 140, 12, 16), dark, .5).add(rect(30, 140, 12, 16), dark, .5).add(rect(-6, 124, 58, 55), { a: 0, g: 2.6, w: .35 }, .7).add([[-12, 125], [58, 125], [44, 100], [-12, 100]], { a: 1.2, g: 1.9, w: .7 }, .8);
    S.add(rect(366, 142, 12, 16), dark, .5).add(rect(354, 126, 60, 53), { a: 0, g: 2.6, w: .5 }, .7).add([[348, 127], [412, 127], [412, 102], [362, 102]], { a: 1.2, g: 1.9, w: .8 }, .8);
    const tree = (x, y, r, s) => { S.add(blob(x, y, r, r * 1.08, s, 13, .13), [{ a: .7, g: 1.9, step: 2.5, w: (X, Y) => .2 + 1.0 * smooth(-.7, 1, (X - x + (Y - y)) / r + noise(X * .22, Y * .22) * 1.4 - .8) }, { a: -.7, g: 2.7, step: 2.5, w: (X, Y) => .75 * smooth(.1, 1.2, (X - x + (Y - y)) / r) }], .7).add(rect(x - 3, y, 6, 178 - y), { a: PI / 2, g: 1.3, w: .8 }, .6); };
    tree(78, 118, 27, 1.3); tree(346, 88, 30, 4.1); tree(58, 92, 24, 2.2); tree(284, 72, 25, 5.5);
    sky(S, 180, 400, [[64, 34, 40, 9], [158, 20, 34, 7], [318, 32, 46, 9], [20, 62, 26, 6]]); return S;
  }
  function sky(S, h, w, clouds) { for (const [x, y, a, b] of clouds) S.add(curve([[x - a, y + b], [x - a * .8, y - b * .1], [x - a * .42, y - b * .5], [x - a * .12, y - b * 1.5], [x + a * .3, y - b * 1.1], [x + a * .5, y - b * .3], [x + a * .86, y - b * .2], [x + a, y + b], [x, y + b * 1.08]], true, 6), { a: 0, g: 2.4, w: (X, Y) => .5 * smooth(y - b * .2, y + b, Y) }, 0); S.add(rect(-10, -10, w + 20, h + 12), { a: 0, g: 2.4, w: (x, y) => mix(.95, .16, smooth(0, h * .95, y)) }, 0); }

  /* ---------------------------------------------------------------- the tower, and the helicopter leaving it */
  function copter(S, x, y, k, tilt) { const T = p => p.map(([a, b]) => { const c = cos(tilt), s = sin(tilt); return [x + (a * c - b * s) * k, y + (a * s + b * c) * k]; });
    S.draw([T([[-52, -17], [44, -20]]), 1.5 * k], [T([[-34, -20.5], [58, -16.5]]), .7 * k]); S.add(T(rect(-3, -18, 6, 6)), { a: 0, g: 1.2, w: .8 }, .7 * k);
    S.add(T(curve([[-2, -9], [-14, -8], [-22, 1], [-20, 8], [-8, 11], [-2, 11]], true, 6)), { a: .8, g: 1.5, w: .5 }, .8 * k);
    S.add(T(curve([[-23, 2], [-14, -10], [4, -13], [20, -9], [30, -5], [66, -6], [67, -2], [32, 3], [18, 12], [-6, 14], [-20, 11]], true, 6)), { a: tilt, g: 1.5, w: (X, Y) => .35 + .85 * smooth(y - 8 * k, y + 13 * k, Y) }, 1 * k); S.add(T([[60, -4], [66, -20], [72, -20], [69, -3]]), { a: .4, g: 1.3, w: .8 }, .8 * k); S.add(T(ell(69, -13, 6, 6, 20)), null, .5 * k); S.draw([T([[-20, 20], [20, 20], [25, 17]]), 1.1 * k], [T([[-8, 13], [-11, 20]]), .8 * k], [T([[11, 13], [13, 20]]), .8 * k]); }
  function tower() {
    const S = new Scene(280, 420); copter(S, 196, 52, .82, -.2);
    const A = [54, 128], Bp = [142, 150], C = [204, 122], D = [116, 104], fl = 330;
    S.add(ell(129, 127, 23, 8), null, .8, [[[[121, 124], [127, 131]], 1.1], [[[131, 122.5], [137, 129.5]], 1.1], [[[124, 127.6], [134, 126]], 1.1]]); S.add(ell(129, 127, 29, 10.5), null, .6); S.add([A, Bp, C, D], { a: -.42, g: 2.1, w: .4 }, 1);
    const face = (P, Q, drop, tone, cols, n) => { const q = [P, Q, [Q[0], Q[1] + drop], [P[0], P[1] + drop]]; const L = []; for (let i = 1; i <= n; i++) { const t = i / n, y0 = P[1] + drop * t, y1 = Q[1] + drop * t; const N = 14; for (let j = 0; j < N; j++) { const u = j / N, v = (j + 1) / N; L.push([[[mix(P[0], Q[0], u), mix(y0, y1, u)], [mix(P[0], Q[0], v), mix(y0, y1, v)]], i === 5 ? .3 : tone(u, t)]); } } for (let i = 1; i < cols; i++) { const u = i / cols, x = mix(P[0], Q[0], u), y = mix(P[1], Q[1], u); L.push([[[x, y], [x, y + drop]], .42]); } S.add(q, null, 1.1, L); };
    face(A, Bp, fl, (u, t) => clamp(.35 + 1.5 * smooth(.35, .8, noise(u * 2.4 + t * 1.7, t * 5)) * (1 - t * .2), .2, 1.9), 9, 92); face(Bp, C, fl, (u, t) => clamp(1.15 + 1.0 * noise(u * 2 + 5, t * 6 + 2) - .2, .4, 2.05), 7, 92);
    /* the car park */
    const cars = (x0, y0, n, m, dx, dy, ex, ey) => { const L = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const x = x0 + i * dx + j * ex, y = y0 + i * dy + j * ey; S.add([[x, y], [x + 7, y + 1.8], [x + 7, y + 4.4], [x, y + 2.6]], { a: .25, g: 1, w: .75 }, .5); } };
    cars(-16, 322, 8, 9, 9.2, 2.4, -3.4, 10.4); cars(212, 340, 9, 8, 9.2, -2.3, 2.4, 10.8);
    S.add([[-10, 300], [54, 318], [54, 430], [-10, 430]], { a: .25, g: 5.2, w: .3 }, .5).add([[204, 326], [290, 304], [290, 430], [204, 430]], { a: -.25, g: 5.4, w: .3 }, .5);
    for (const [x, y, w, h] of [[-8, 262, 26, 50], [18, 246, 22, 72], [236, 250, 24, 62], [262, 232, 30, 78]]) S.add(rect(x, y, w, h), [{ a: 0, g: 2.6, w: .7 }, { a: PI / 2, g: 5, w: .4 }], .7);
    sky(S, 330, 280, [[30, 90, 40, 9], [250, 128, 44, 10], [70, 34, 48, 10], [16, 200, 36, 8], [262, 210, 30, 7]]); return S;
  }

  /* ---------------------------------------------------------------- the arsenal */
  function gun() {
    const S = new Scene(400, 262), drop = (x, y, r) => S.add(curve([[x - r * 2.1, y - r * .5], [x - r * .2, y - r * .9], [x + r, y], [x - r * .1, y + r * .95]], true, 8), { a: 0, g: 1.3, w: (X, Y) => .3 + .6 * smooth(y - r, y + r, Y) }, .8);
    drop(352, 91, 4.4); drop(371, 95, 3.6); drop(386, 101, 2.8);
    S.add(ell(327, 90, 7, 7, 24), { a: 0, g: 1.5, w: (x, y) => .3 + .8 * smooth(84, 97, y) }, 1.1).add(rect(312, 86, 10, 8), { a: PI / 2, g: 1.6, w: .8 }, .9);
    for (const [x, r] of [[300, 15], [283, 21], [264, 27]]) S.add(ell(x, 90, 5.2, r, 40), { a: PI / 2, g: 1.5, w: (X, y) => .35 + .75 * smooth(-.4, 1, (y - 90) / r) }, 1.2);
    const wl = 96, body = curve([[88, 92], [92, 66], [114, 46], [146, 42], [178, 52], [210, 70], [250, 80], [312, 85], [312, 95], [250, 101], [222, 108], [204, 116], [195, 134], [188, 168], [184, 198], [172, 207], [134, 206], [124, 198], [131, 164], [130, 142], [112, 130], [96, 114]], true, 8);
    S.add(curve([[206, 118], [213, 122], [214, 130], [207, 139], [203, 137], [208, 128], [205, 122]], true, 5), { a: 0, g: 1.4, w: .9 }, .8);
    S.add([curve([[198, 114], [248, 101], [250, 124], [242, 142], [218, 151], [191, 148]], true, 8), curve([[207, 119], [239, 111], [240, 123], [234, 135], [216, 143], [199, 140]], true, 8)], { a: .8, g: 1.5, w: .9 }, .9);
    /* tank and plug */
    S.add(curve([[96, 42], [102, 27], [120, 23], [129, 35]], true, 6), { a: 1.1, g: 1.6, w: .85 }, 1.1).add(curve([[93, 58], [94, 43], [126, 32], [138, 43]], true, 6), { a: -.35, g: 1.6, w: .5 }, 1); S.draw([curve([[99, 40], [84, 44], [78, 60], [90, 74]], false, 8), 1.4]);
    const star = []; for (let i = 0; i < 10; i++) { const a = -PI / 2 + PI * i / 5, r = i & 1 ? 7.2 : 16.5; star.push([146 + r * cos(a), 80 + r * sin(a)]); } S.add(star, null, 1.3);
    const bub = [[112, 104, 2.8], [176, 101, 2], [206, 103, 1.6], [160, 150, 2], [152, 178, 2.6], [168, 128, 1.6], [122, 118, 1.6]]; for (const [x, y, r] of bub) S.add(ell(x, y, r, r, 18), null, .6);
    const ribs = []; for (let i = 0; i < 9; i++) ribs.push([[[137 + i * .2 - i * .6, 140 + i * 6.6], [181 - i * 1.3, 143 + i * 6.6]], 1.05]); ribs.push([curve([[90, 96], [130, 94], [180, 97], [226, 95], [256, 96]], false, 8), 1.1]);
    S.draw(...ribs); S.add(body, [{ a: 0, g: 1.75, step: 3, w: (x, y) => y > wl + 1.2 * sin(x * .12) ? .5 + .62 * smooth(wl, 108, y) * (x > 200 ? 1 : .55) + .5 * smooth(168, 188, x - (206 - y) * -.12) * (y > 112 ? 1 : 0) : .24 + .55 * smooth(66, 44, y) }, { a: -.95, g: 3.4, w: (x, y) => y > wl ? .34 : 0 }], 1.7);
    /* laurels */
    const leaf = (x, y, a, l) => { const c = cos(a), s = sin(a), P = (u, v) => [x + u * c - v * s, y + u * s + v * c]; const up = [], dn = []; for (let i = 0; i <= 12; i++) { const t = i / 12, w = sin(PI * Math.pow(t, .82)) * l * .2; up.push(P(t * l, -w)); dn.unshift(P(t * l, w)); } S.add([...up, ...dn], { a: a + .55, g: 1.5, step: 1.5, w: (X, Y) => { const v = -(X - x) * s + (Y - y) * c; return v > 0 ? .85 : .28; } }, .8, [[[P(0, 0), P(l * .94, 0)], .6]]); };
    for (const d of [-1, 1]) { const stem = curve([[200 + d * 10, 246], [200 + d * 70, 236], [200 + d * 124, 206], [200 + d * 156, 160], [200 + d * 164, 116]], false, 12); for (let i = 1; i < 13; i++) { const t = i / 13.2, p = at(stem, t), q = at(stem, t + .02), a = Math.atan2(q[1] - p[1], q[0] - p[0]); const l = mix(35, 23, t); leaf(p[0], p[1], a - .62, l); leaf(p[0], p[1], a + .62, l); } const e = at(stem, 1); leaf(e[0], e[1], -PI / 2 - d * .1, 24); S.draw([stem, 1.6]); }
    S.add(curve([[186, 240], [200, 246], [214, 240], [214, 254], [200, 249], [186, 254]], true, 5), { a: .8, g: 1.5, w: .8 }, .9);
    /* rays */
    const rays = []; for (let i = 0; i < 156; i++) { const a = TAU * i / 156, L = i % 2 ? 260 : i % 4 ? 260 : 260, r0 = 58; const c = cos(a), s = sin(a); rays.push([[[200 + r0 * c * 1.7, 118 + r0 * s], [200 + L * c * 1.7, 118 + L * s]], i % 2 ? .45 : 1.05]); } S.draw(...rays); return S;
  }

  /* ---------------------------------------------------------------- one row of the car park */
  function carFront(S, x, y, k) { const T = p => p.map(([a, b]) => [x + a * k, y + b * k]), M = p => p.map(([a, b]) => [-a, b]);
    const kid = curve([[-1.2, -21], [-6, -21.4], [-7.4, -17], [-5.6, -13.4], [-1.2, -13.6]], true, 5); for (const q of [kid, M(kid)]) S.add(T(q), { a: PI / 2, g: 1.35 * k, w: .7 * k }, .9 * k);
    for (const s of [-1, 1]) { for (const cx of [12.5, 20]) S.add(T(ell(s * cx, -17.6, 3.2, 3.2, 20)), { a: .7, g: 1.4 * k, w: .4 * k }, .8 * k); S.add(T(rect(s > 0 ? 8.6 : -24.4, -21.6, 15.8, 8)), null, .6 * k); }
    S.add(T(rect(-7, -10.6, 14, 4)), null, .7 * k).add(T(curve([[-27, -12.4], [-20, -11.6], [20, -11.6], [27, -12.4], [27.4, -5.4], [20, -3.6], [-20, -3.6], [-27.4, -5.4]], true, 4)), { a: 0, g: 1.5 * k, w: .55 * k }, .9 * k);
    for (const s of [-1, 1]) S.add(T(rect(s > 0 ? 19.6 : -26.6, -5, 7, 7)), { a: 0, g: 1.1 * k, w: 1 * k }, .7 * k);
    const scr = [[-17.6, -29], [-13, -40.6], [13, -40.6], [17.6, -29]]; S.add(T(scr), [{ a: -.9, g: 1.7 * k, w: X => { const u = (X - x) / k; return (abs(u + 4) < 3.2 || abs(u + 10) < 1.2 ? .18 : .85) * k; } }], .9 * k);
    for (const s of [-1, 1]) S.add(T([[s * 22, -31.4], [s * 26, -31.6], [s * 26, -27.6], [s * 21.4, -28]]), { a: 0, g: 1.3 * k, w: .7 * k }, .7 * k);
    S.add(T(curve([[-19, -29], [-14, -42.4], [-8, -44], [8, -44], [14, -42.4], [19, -29]], true, 4)), { a: 0, g: 1.6 * k, w: .4 * k }, 1 * k);
    S.add(T(curve([[-27, -9], [-27.6, -20], [-24, -27], [-18, -29.6], [18, -29.6], [24, -27], [27.6, -20], [27, -9], [22, -4], [-22, -4]], true, 4)), { a: 0, g: 1.7 * k, w: (X, Y) => (.25 + .5 * smooth(.35, .95, abs(X - x) / (27 * k)) + .25 * smooth(y - 26 * k, y - 12 * k, Y)) * k }, 1.2 * k, [[T([[-9, -22], [-13, -29]]), .6 * k], [T([[9, -22], [13, -29]]), .6 * k]]);
    S.add(T([[-30, 1.4], [-24, -2], [24, -2], [30, 1.4], [26, 3.4], [-26, 3.4]]), { a: 0, g: 1.1 * k, w: .9 * k }, 0); }
  function cars(W, H) { /* one tile, W wide; neighbours are included so that they hide each other properly */
    const S = new Scene(W, H), rows = [[H - 5, 1, 0], [H * .60, .74, .5], [H * .345, .55, 0], [H * .17, .41, .5]]; for (const [y, k, o] of rows) { const n = o || k > .9 ? 1 : 1; const q = H / 62 * k; for (let i = -1; i <= 2; i++) carFront(S, (i + o) * W, y, q); if (k < 1 && k > .5) for (let i = -1; i <= 2; i++) carFront(S, (i + o + .5) * W, y, q); if (k < .5) for (let i = -2; i <= 4; i++) carFront(S, (i * .5 + .25) * W, y, q); } return S; }

  /* ---------------------------------------------------------------- photographs of the applicants, at work */
  const strands = (S, inner, outer, K, w) => { const L = []; for (let i = 0; i <= K; i++) { const f = i / K, P = []; for (let j = 0; j <= 46; j++) { const t = j / 46, a = at(inner, t), b = at(outer, t), g = f + .018 * sin(t * 9 + i * 1.7); P.push([mix(a[0], b[0], g), mix(a[1], b[1], g)]); } L.push([P, t => w(f, t, i)]); } S.draw(...L); };
  const backdrop = S => S.add(rect(-300, -100, 1000, 600), { a: 0, g: 3.6, w: (x, y) => .28 + .55 * smooth(60, 190, hypot((x - 200) * .8, y - 150)) }, 0);
  function wig() { const S = new Scene(400, 320);
    for (const d of [-1, 1]) { const inner = curve([[200 + d * .6, 58], [200 + d * 19, 72], [200 + d * 42, 108], [200 + d * 49, 160], [200 + d * 45, 220], [200 + d * 47, 296]], false, 12), outer = curve([[200 + d * .6, 26], [200 + d * 40, 29], [200 + d * 72, 58], [200 + d * 88, 116], [200 + d * 97, 214], [200 + d * 106, 308]], false, 12);
      strands(S, inner, outer, 46, (f, t, i) => { const sh = 1 - .82 * Math.exp(-(((t - .27 - f * .05) / .055) ** 2)) - .35 * Math.exp(-(((t - .56) / .05) ** 2)); return (1.55 + .5 * sin(i * 2.3)) * sh * (t > .965 ? .5 : 1) * (.55 + .45 * smooth(0, .1, t)); }); S.add([...inner, ...outer.slice().reverse()], null, 1.2); }
    backdrop(S); return S; }
  function tache() { const S = new Scene(400, 320), y = 172;
    for (const d of [-1, 1]) { const top = curve([[200 + d * 2, y - 26], [200 + d * 26, y - 36], [200 + d * 62, y - 26], [200 + d * 94, y + 2], [200 + d * 112, y + 44], [200 + d * 116, y + 84]], false, 12), bot = curve([[200 + d * 2, y + 6], [200 + d * 24, y + 9], [200 + d * 50, y + 13], [200 + d * 72, y + 30], [200 + d * 86, y + 58], [200 + d * 112, y + 88]], false, 12);
      strands(S, top, bot, 34, (f, t, i) => (1.7 + .55 * sin(i * 2.1)) * (1 - .72 * Math.exp(-(((t - .30 - f * .1) / .07) ** 2))) * (.4 + .6 * smooth(1, .86, t)) * (.6 + .4 * smooth(0, .06, t))); S.add([...top, ...bot.slice().reverse()], null, 1.3); }
    backdrop(S); return S; }

  /* ---------------------------------------------------------------- the last road */
  function sunset() { const S = new Scene(400, 220), hx = 200, hy = 118, T = p => p.map(([a, b]) => [214 + a, 186 + b]);
    const head = (x, y, r, long) => { if (long) S.add(T(curve([[x - r * 1.1, y - r * .2], [x, y - r * 1.25], [x + r * 1.1, y - r * .2], [x + r * 1.35, y + r * 1.5], [x, y + r * 1.8], [x - r * 1.35, y + r * 1.5]], true, 6)), { a: PI / 2, g: 1.2, w: 1.05 }, .8); else { S.add(T(ell(x, y, r, r * 1.16, 28)), { a: .3, g: 1.2, w: 1 }, .8); S.add(T(rect(x - 2.4, y + r * .8, 4.8, 6)), { a: 0, g: 1.1, w: .8 }, .5); } };
    /* roof down: it sits in a roll behind the back seat; one hoop over the middle */
    S.add(T(curve([[-30, -31], [-32, -38], [-18, -41], [18, -41], [32, -38], [30, -31]], true, 6)), { a: 0, g: 1.4, w: .7 }, .9); S.add(T(rect(-9, -13.4, 18, 5.6)), null, .7); for (const s of [-1, 1]) S.add(T(rect(s > 0 ? 24 : -37, -25, 13, 8)), { a: PI / 2, g: 1.6, w: .8 }, .8);
    S.add(T(rect(-23, -27, 46, 10)), { a: 0, g: 2.4, w: .3 }, .6); S.add(T(curve([[-42, -8], [-43, -2], [43, -2], [42, -8]], true, 4)), { a: 0, g: 1.4, w: .9 }, .9);
    for (const s of [-1, 1]) S.add(T(rect(s > 0 ? 28 : -38, -4, 10, 10)), { a: 0, g: 1.1, w: 1 }, .8); S.add(T(curve([[-41, -8], [-41, -26], [-36, -33], [36, -33], [41, -26], [41, -8]], true, 5)), { a: 0, g: 1.7, w: (x, y) => .3 + .5 * smooth(20, 42, abs(x - 214)) }, 1.2);
    head(-15, -53, 7.4, false); head(15, -52, 6.8, true);
    const hoop = [curve([[-34, -36], [-31, -58], [-24, -64], [24, -64], [31, -58], [34, -36]], false, 6), curve([[30, -36], [27.5, -56], [21, -60], [-21, -60], [-27.5, -56], [-30, -36]], false, 6)]; S.add(T([...hoop[0], ...hoop[1]]), { a: PI / 2, g: 1.2, w: .8 }, .8);
    S.add(T([[-46, 6], [-38, 2], [38, 2], [46, 6], [38, 9], [-38, 9]]), { a: 0, g: 1.2, w: .9 }, 0);
    const road = [[hx - 3, hy], [hx + 3, hy], [430, 226], [40, 226]], dash = []; for (let i = 0; i < 6; i++) { const t0 = Math.pow(i / 6 + .06, 2.2), t1 = Math.pow(i / 6 + .14, 2.2), X = (t, e) => mix(hx, 235, t) + e * mix(.2, 5, t), Y = t => mix(hy, 226, t); dash.push([[X(t0, -1), Y(t0)], [X(t0, 1), Y(t0)], [X(t1, 1), Y(t1)], [X(t1, -1), Y(t1)]]); }
    S.add(dash, null, .5).add(road, { a: 0, g: 2.1, w: (x, y) => mix(.3, .85, smooth(hy, 226, y)) }, 1);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const t = Math.pow((i + 1) / 4.6, 2.1), x = s < 0 ? mix(hx - 3, 40, t) - 12 * t - 2 : mix(hx + 3, 430, t) + 12 * t + 2, y = mix(hy, 226, t), h = 46 * t; S.draw([[[x, y], [x, y - h]], 2.4 * t + .3], [[[x - 9 * t, y - h * .88], [x + 9 * t, y - h * .88]], 1.6 * t + .2]); }
    S.add([[-5, hy], [405, hy], [405, 230], [-5, 230]], [{ a: 0, g: 2.6, step: 4, w: (x, y) => .25 + .7 * noise(x * .04, y * .24) }], .8);
    S.add(curve([[-10, hy + 2], [-10, 92], [40, 84], [86, 98], [130, 104], [168, hy + 2]], true, 6), { a: .5, g: 1.9, w: .75 }, .8).add(curve([[232, hy + 2], [286, 100], [330, 90], [380, 80], [412, 88], [412, hy + 2]], true, 6), { a: -.5, g: 1.9, w: .75 }, .8);
    S.add(ell(hx, hy, 50, 50, 90), { a: 0, g: 3.3, w: (x, y) => mix(.3, 2.5, smooth(hy - 50, hy, y)) }, 1.1); const rays = []; for (let i = 0; i <= 74; i++) { const a = PI + PI * i / 74, r0 = 57, r1 = 330; rays.push([[[hx + r0 * cos(a), hy + r0 * sin(a)], [hx + r1 * cos(a), hy + r1 * sin(a)]], i % 2 ? .4 : 1.0]); } S.draw(...rays); return S; }

  /* ---------------------------------------------------------------- the company mark: a consolidator, consolidating */
  function mark() { const S = new Scene(300, 170); const globe = (x, y, r, tilt, K) => { const L = [], c = cos(tilt), s = sin(tilt), P = (a, b) => [x + a * c - b * s, y + a * s + b * c]; for (let i = 1; i < K; i++) { const e = r * cos(PI * i / K); L.push([Array.from({ length: 61 }, (_, j) => { const a = -PI / 2 + PI * j / 60; return P(e * cos(a), r * sin(a)); }), t => .55 + .9 * smooth(.2, .8, t) * (i > K / 2 ? .5 : 1)]); } for (let i = 1; i < K; i++) { const v = -r + 2 * r * i / K, h = sqrt(r * r - v * v), bow = r * .1; L.push([Array.from({ length: 41 }, (_, j) => { const u = j / 20 - 1; return P(h * u, v + bow * (1 - u * u) * (1 - abs(v) / r)); }), .6]); } S.add(ell(x, y, r, r, 100), null, 1.8, L); S.add(ell(x, y, r + 4, r + 4, 100), null, 0); };
    globe(196, 85, 70, -.4, 15); globe(104, 62, 38, .3, 10); globe(62, 122, 22, -.2, 8); return S; }

  /* ---------------------------------------------------------------- the share price */
  function fall(pen, w, h) { const K = 26, N = max(200, round(w / 3)); for (let k = 0; k < K; k++) { const f = k / (K - 1) - .5; pen.up(); for (let i = 0; i <= N; i++) { const u = i / N, d = smooth(.50, .80, u), wob = 1 - d, x = u * w; const y = mix(h * .30 - h * .07 * smooth(0, .46, u), h - 15, Math.pow(d, 1.35)) + wob * (h * .17 * cos(TAU * (u * 6.5 + f * .46)) + h * .02 * sin(u * 40)) + f * d * (1 - d) * h * .5; pen.to(x, y, mix(.95, .75, d), 0); } } return pen; }

  const make = { house: () => house(false), home: () => house(true), tower, gun, wig, tache, sunset, mark }, kept = {}; const scene = n => kept[n] || (kept[n] = make[n]());
  const SEE = { tower: { x: 142, y: 104, r: 92 }, home: { x: 184, y: 146, r: 112 } };
  window.Cuts = { tower, scene,
    /* a round picture on the face of the instrument */
    make(name, cx, cy, size) { const S = scene(name), d = SEE[name], k = (size / 2 - 1.5) / d.r; return S.ink(new window.Pen(1 << 14), d, (x, y) => [cx + (x - d.x) * k, cy + (y - d.y) * k], k); },
    /* a picture in a box of the form */
    place(name, r) {
      const V = '#2e1a5e', T = '#2a7c80'; if (name === 'fall') return [{ pen: fall(new window.Pen(1 << 13), r.w, r.h), ink: V }];
      if (name === 'cars') { const H = r.h, W = H * 1.02, S = cars(W, H), n = ceil(r.w / W) + 1; return [{ pen: S.ink(new window.Pen(1 << 14), [0, 0, W, H], (x, y) => [x, y], 1), ink: V, row: { n, dx: W } }]; }
      if (!make[name]) return null; const S = scene(name), fit = name === 'wig' || name === 'tache' || name === 'mark' ? 'in' : 'over', k = fit === 'in' ? min(r.w / 300, r.h / S.h) : max(r.w / S.w, r.h / S.h), ox = (r.w - S.w * k) / 2, oy = fit === 'in' ? (r.h - S.h * k) / 2 : (r.h - S.h * k) * (name === 'tower' ? .12 : .6);
      return [{ pen: S.ink(new window.Pen(1 << 15), [-ox / k, -oy / k, (r.w - ox) / k, (r.h - oy) / k], (x, y) => [ox + x * k, oy + y * k], k), ink: V }];
    } };
})();
