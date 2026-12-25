/* The rose engine. Every ornament is a function of a CAM, the way a real engine-turning lathe follows a brass disc.
   cam.W(u)  one period of a wave, u in 0..1, result in -1..1
   cam.px(s), cam.py(s)  one period of a closed looping path (what is added to a straight run), about -1..1
   The bank's cam is a sine. The reader's cam is the reader's signature. Same lathe, same settings, other cam. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, { sin, cos, abs, min, max, hypot, floor, round, sqrt, atan2, PI } = Math;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

  const bankCam = { W: u => cos(TAU * u), px: s => .30 * sin(TAU * s), py: s => cos(TAU * s) };

  /* A cam from a drawn path: resample by length, close the period, keep the first harmonics. */
  function camFrom(strokes) {
    let P = []; for (const s of strokes) for (const p of s) P.push(p);
    const along = () => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y)); return L; };
    let L = along(); if (L[L.length - 1] < 16) { const { x, y } = P[0]; P = Array.from({ length: 61 }, (_, i) => ({ x: x + 22 * sin(TAU * i / 60), y: y - 22 * cos(TAU * i / 60) })); L = along(); } /* a dot is a very small circle */
    const T = L[L.length - 1];
    const N = 512, X = new Float64Array(N), Y = new Float64Array(N); let j = 0;
    for (let i = 0; i < N; i++) { const l = T * i / N; while (j < L.length - 2 && L[j + 1] < l) j++; const f = (l - L[j]) / ((L[j + 1] - L[j]) || 1); X[i] = mix(P[j].x, P[j + 1].x, f); Y[i] = mix(P[j].y, P[j + 1].y, f); }
    const x0 = X[0], y0 = Y[0], ex = P[P.length - 1].x - x0, ey = P[P.length - 1].y - y0; let lo = 1e9, hi = -1e9; for (const v of X) { lo = min(lo, v); hi = max(hi, v); } const wide = max(hi - lo, 1);
    for (let i = 0; i < N; i++) { X[i] = (X[i] - x0 - ex * i / N) / wide; Y[i] = (Y[i] - y0 - ey * i / N) / wide; }
    const H = 64, four = (A) => { const c = []; for (let h = 0; h <= H; h++) { let a = 0, b = 0; for (let i = 0; i < N; i++) { const q = TAU * h * i / N; a += A[i] * cos(q); b += A[i] * sin(q); } c.push([2 * a / N, 2 * b / N]); } c[0][0] /= 2; return c; };
    const cx = four(X), cy = four(Y);
    const table = (c, top, fall) => { const M = 1024, t = new Float32Array(M + 1); for (let i = 0; i < M; i++) { let v = 0; for (let h = 1; h <= top; h++) v += (c[h][0] * cos(TAU * h * i / M) + c[h][1] * sin(TAU * h * i / M)) * fall(h); t[i] = v; } t[M] = t[0]; return t; };
    const read = (t, k, o) => u => { u -= floor(u); const q = u * 1024, i = q | 0; return ((t[i] + (t[i + 1] - t[i]) * (q - i)) - o) * k; };
    const span = t => { let a = 1e9, b = -1e9; for (const v of t) { a = min(a, v); b = max(b, v); } return [a, b]; };
    const fine = h => 1 / (1 + (h / 44) ** 4), fx = table(cx, H, fine), fy = table(cy, H, fine), [fa, fb] = span(fy), [ga, gb] = span(fx);
    /* the slow wave for the nets: low harmonics only, so that the nets stay calm */
    const tw = table(cy, 6, h => 1 / (1 + (h / 2.4) ** 4)), [wa, wb] = span(tw); const wAmp = (wb - wa) / 2, own = clamp(wAmp / .05, 0, 1); const w0 = read(tw, 1 / max(wAmp, 1e-4), (wa + wb) / 2);
    /* the same path with the corners taken off, for ornaments the size of a coin */
    const cut = h => 1 / (1 + (h / 11) ** 4), ux = table(cx, 18, cut), uy = table(cy, 18, cut), [ua, ub] = span(ux), [oa, ob] = span(uy);
    /* a livelier wave for the belts, and what the hand is like: how often it turns, how wide, how high */
    const tv = table(cy, 14, h => 1 / (1 + (h / 9) ** 4)), [va, vb] = span(tv), vAmp = (vb - va) / 2;
    let yl = 1e9, yh = -1e9, xl = 1e9, xh = -1e9; for (const p of P) { yl = min(yl, p.y); yh = max(yh, p.y); xl = min(xl, p.x); xh = max(xh, p.x); }
    let ups = 0, dir = 0, last = P[0].y; const step = max((yh - yl) * .22, 6); for (const p of P) { const d = p.y - last; if (abs(d) < step) { if (dir * d > 0) last = p.y; continue; } if (Math.sign(d) !== dir) { ups++; dir = Math.sign(d); } last = p.y; }
    const beats = clamp(ups / 2, 1, 14), loop = (ub - ua) / 2 * beats, hand = { beats, loop, lines: clamp(2 * round(17 / (1 + 1.5 * max(0, loop - .2)) / 2) + 1, 11, 17), w: clamp(xh - xl, 120, 620), h: yh - yl, cx: (xl + xh) / 2, cy: (yl + yh) / 2, rise: (fb - fa) / 2, lobes: clamp(round(26 / beats), 4, 14), swing: min(clamp(16 + 90 * (fb - fa), 20, 46), 330 / clamp(26 / beats, 4, 14)), motif: clamp(74 + beats * 24, 96, 230), turns: clamp(round(16 / beats), 3, 9), belt: clamp(round(80 / beats), 8, 44) };
    return { hand, W: u => own * w0(u) + (1 - own) * cos(TAU * u) * .5, V: read(tv, 1 / max(vAmp, .02), (va + vb) / 2), sx: read(ux, min(1, .6 / max(ub, -ua, 1e-3)), 0), sy: read(uy, 2 / max(ob - oa, .04), (oa + ob) / 2), fx: read(fx, min(1, .95 / max(gb, -ga, 1e-3)), 0), fy: read(fy, 2 / max(fb - fa, .02), (fa + fb) / 2) };
  }

  /* ---- rings ------------------------------------------------------------------------------------------ */
  /* K lines swing between two circles N times a turn. Half of them run the other way, so the net is symmetrical. */
  function net(pen, cam, o) {
    const n = o.n || o.N * (o.q || 22), K = o.K;
    for (let k = 0; k < K; k++) { const back = k & 1, ph = (k >> 1) / (K / 2) + (o.ph || 0); pen.up();
      for (let i = 0; i <= n; i++) { const a = i / n, th = TAU * a + (o.rot || 0), e = (o.e || 0) * cos((o.L || 1) * th), u = o.N * a, v = cam.W(back ? -u + ph : u + ph);
        const r = mix(o.r0 + e, o.r1 + e * (o.eo === undefined ? 1 : o.eo), .5 + .5 * v); const x = o.x + r * cos(th), y = o.y + r * sin(th); pen.to(x, y, (o.w || .5) * (o.mask ? o.mask(x, y) : 1), o.at ? o.at(x, y, a, k / K) : 0); } }
  }
  /* The looping path runs round the ring m times. K lines go from a plain circle to the full path. */
  function lace(pen, cam, o) {
    const q = o.q || 72, K = o.K, m = o.m, W = TAU / m;
    for (let k = 0; k < K; k++) { const f = K > 1 ? k / (K - 1) : 1, g = mix(o.f0 === undefined ? .12 : o.f0, 1, f); pen.up();
      for (let j = 0; j < m; j++) { const flip = o.mirror && (j & 1); for (let i = j ? 1 : 0; i <= q; i++) { const s = i / q, z = flip ? 1 - s : s; let dx = cam.px(z) * g; if (flip) dx = -dx;
        const th = W * (j + s + dx) + (o.rot || 0), r = o.r + (o.up || 1) * o.a * cam.py(z) * g + (o.spread || 0) * (f - .5), x = o.x + r * cos(th), y = o.y + r * sin(th);
        pen.to(x, y, (o.w || .5) * (o.wf ? mix(o.wf, 1, f) : 1) * (o.mask ? o.mask(x, y) : 1), o.at ? o.at(x, y, (j + s) / m, f) : 0); } } }
  }
  function circle(pen, x, y, r, w, n, at) { pen.up(); n = n || max(48, round(r * 2)); for (let i = 0; i <= n; i++) { const a = TAU * i / n, X = x + r * cos(a), Y = y + r * sin(a); pen.to(X, Y, w, at ? at(X, Y, i / n, 0) : 0); } }

  /* ---- a band along a straight run: twisted ribbons -------------------------------------------------- */
  function band(pen, cam, o) { /* from (x0,y0) to (x1,y1), half height h, n periods, K lines */
    const dx = o.x1 - o.x0, dy = o.y1 - o.y0, L = hypot(dx, dy), tx = dx / L, ty = dy / L, q = o.q || 30, N = o.n * q;
    for (let k = 0; k < o.K; k++) { const ph = (o.ph || 0) + k * (o.fan || .5) / o.K; pen.up();
      for (let i = 0; i <= N; i++) { const a = i / N, d = o.h * cam.W((o.back ? -1 : 1) * a * o.n + ph), x = o.x0 + tx * a * L - ty * d, y = o.y0 + ty * a * L + tx * d; pen.to(x, y, (o.w || .5) * (o.mask ? o.mask(x, y) : 1), o.at ? o.at(x, y, a, k / o.K) : 0); } }
  }
  function loops(pen, cam, o) { /* the looping path along a straight run */
    const dx = o.x1 - o.x0, dy = o.y1 - o.y0, L = hypot(dx, dy), tx = dx / L, ty = dy / L, q = o.q || 44, P = L / o.n;
    for (let k = 0; k < o.K; k++) { const f = o.K > 1 ? k / (o.K - 1) : 1, g = mix(.15, 1, f); pen.up();
      for (let j = 0; j < o.n; j++) { const flip = j & 1; for (let i = j ? 1 : 0; i <= q; i++) { const s = i / q, z = flip ? 1 - s : s, u = (j + s + (flip ? -1 : 1) * cam.px(z) * g) * P, d = o.h * (cam.py(z) * g * .5 + (o.lift || 0) * f), x = o.x0 + tx * u - ty * d, y = o.y0 + ty * u + tx * d; pen.to(x, y, (o.w || .5) * (o.mask ? o.mask(x, y) : 1), o.at ? o.at(x, y, (j + s) / o.n, f) : 0); } } }
  }
  function rule(pen, x0, y0, x1, y1, w, n, at) { pen.up(); n = n || 1; for (let i = 0; i <= n; i++) { const x = mix(x0, x1, i / n), y = mix(y0, y1, i / n); pen.to(x, y, w, at ? at(x, y, i / n, 0) : 0); } }

  /* ---- a field of lines with a relief under it -------------------------------------------------------- */
  function field(pen, o) { /* o.h(x,y,i) height, o.width(x,y,i) */
    const nx = round((o.x1 - o.x0) / (o.step || 4)), n = floor((o.y1 - o.y0) / o.gap);
    for (let i = 0; i <= n; i++) { const y0 = o.y0 + i * o.gap; pen.up(); for (let j = 0; j <= nx; j++) { const x = mix(o.x0, o.x1, j / nx), y = y0 + o.h(x, y0, i); const inside = y > o.y0 - .01 && y < o.y1 + .01; pen.to(x, clamp(y, o.y0, o.y1), inside ? o.width(x, y, i) : 0, o.at ? o.at(x, y, j / nx, i / n) : 0); } }
  }

  /* ---- engraved lettering from traced outlines -------------------------------------------------------- */
  const G = window.GLYPHS;
  function set(font, text, size, o = {}) { /* returns glyph rings in units, laid out from x,y (baseline) */
    const k = size / 1000, out = []; let x = o.x || 0; const tr = (o.track || 0) * size;
    for (const ch of text) { if (ch === ' ') { x += (o.space || .42) * size; continue; } const g = G[font][ch]; if (!g) continue; const rings = []; for (let r = 1; r < g.length; r++) { const a = g[r], p = new Float32Array(a.length); for (let i = 0; i < a.length; i += 2) { p[i] = x + a[i] * k; p[i + 1] = (o.y || 0) + a[i + 1] * k; } rings.push(p); }
      let bx = [1e9, 1e9, -1e9, -1e9]; for (const p of rings) for (let i = 0; i < p.length; i += 2) { bx[0] = min(bx[0], p[i]); bx[2] = max(bx[2], p[i]); bx[1] = min(bx[1], p[i + 1]); bx[3] = max(bx[3], p[i + 1]); }
      out.push({ ch, x, adv: g[0] * k, rings, box: bx }); x += g[0] * k + tr; }
    out.width = x - (o.x || 0) - tr; return out;
  }
  /* where the line through (ox,oy) in direction (dx,dy) enters and leaves the glyph */
  function cuts(rings, ox, oy, dx, dy) { const T = []; for (const p of rings) { const n = p.length; let ax = p[n - 2], ay = p[n - 1], da = (ax - ox) * dy - (ay - oy) * dx; for (let i = 0; i < n; i += 2) { const bx = p[i], by = p[i + 1], db = (bx - ox) * dy - (by - oy) * dx; if ((da > 0) !== (db > 0)) { const f = da / (da - db); T.push((ax + (bx - ax) * f - ox) * dx + (ay + (by - ay) * f - oy) * dy); } ax = bx; ay = by; da = db; } } return T.sort((a, b) => a - b); }
  function dist(rings, x, y) { let m = 1e9; for (const p of rings) { const n = p.length; let ax = p[n - 2], ay = p[n - 1]; for (let i = 0; i < n; i += 2) { const bx = p[i], by = p[i + 1], ex = bx - ax, ey = by - ay, t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1), 0, 1), d = (ax + ex * t - x) ** 2 + (ay + ey * t - y) ** 2; if (d < m) m = d; ax = bx; ay = by; } } return sqrt(m); }
  function outline(pen, glyphs, w, at) { for (const g of glyphs) for (const p of g.rings) { pen.up(); for (let i = 0; i <= p.length; i += 2) { const x = p[i % p.length], y = p[(i + 1) % p.length]; pen.to(x, y, w, at ? at(x, y, 0, 0) : 0); } } }
  /* horizontal burin lines inside the letters; width(x,y,d) may use the distance d to the edge */
  function shade(pen, glyphs, gap, step, width, at, inset = 0) {
    for (const g of glyphs) { const y0 = Math.ceil(g.box[1] / gap) * gap; for (let y = y0; y < g.box[3]; y += gap) { const T = cuts(g.rings, 0, y + 1e-4, 1, 0); for (let i = 0; i + 1 < T.length; i += 2) { const a = T[i] + inset, b = T[i + 1] - inset; if (b - a < .2) continue; const n = max(1, round((b - a) / step)); pen.up(); for (let j = 0; j <= n; j++) { const x = mix(a, b, j / n); pen.to(x, y, width(x, y, width.length > 2 ? dist(g.rings, x, y) : 0), at ? at(x, y, 0, 0) : 0); } } } }
  }
  /* solid ink: lines closer than they are wide */
  function solid(pen, glyphs, gap, at) { shade(pen, glyphs, gap, 1e6, () => gap * 1.7, at, gap * .85); outline(pen, glyphs, gap * .8, at); }
  /* the block shadow behind engraved figures: lines run the way the light falls */
  function shadow(pen, glyphs, o) { const q = Math.SQRT1_2, D = o.depth; for (const g of glyphs) { const b = g.box, c0 = b[0] - b[3], c1 = b[2] - b[1]; for (let c = Math.ceil(c0 / o.gap) * o.gap; c < c1; c += o.gap) { /* x - y = c */
      const T = cuts(g.rings, c + 1e-4, 0, q, q); for (let i = 0; i + 1 < T.length; i += 2) { const a = T[i + 1] + (o.off || 0); let e = T[i + 1] + D; if (i + 2 < T.length) e = min(e, T[i + 2] - (o.off || 0)); if (e - a < .3) continue; pen.up(); for (let j = 0; j <= 2; j++) { const t = mix(a, e, j / 2), x = c + t * q, y = t * q; pen.to(x, y, o.w * (o.taper ? mix(1, o.taper, j / 2) : 1), o.at ? o.at(x, y, 0, 0) : 0); } } } } }

  /* ---- a soft stencil: the tint is lighter where something has to be read ------------------------------ */
  function stencil(w, h, k, paint) { const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.scale(k, k); x.fillStyle = x.strokeStyle = '#fff'; x.lineJoin = 'round'; paint(x); const d = x.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height; return (px, py) => { const i = clamp(px * k | 0, 0, W - 1), j = clamp(py * k | 0, 0, H - 1); return 1 - d[(j * W + i) * 4] / 255; }; }
  function trace(x, glyphs) { for (const g of glyphs) for (const p of g.rings) { x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); } }

  window.Rose = { TAU, clamp, mix, smooth, bankCam, camFrom, net, lace, circle, band, loops, rule, field, set, cuts, dist, outline, shade, solid, shadow, stencil, trace };
})();
