/* Five pictures instead of a film: before, during, after, two in the morning, morning.
   With WebGL they are photographs of the real scene. Without it, they are painted here by hand, on a 2D canvas. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  /* s: {E, L, N, A, W, H, art, bake}. Returns a list of small jobs, so the page can be read while they dry. */
  RL.stills = function (s) {
    var E = s.E, L = s.L, N = s.N, A = s.A;
    if (!E) return painted(s);
    function snap(id) { E.print($(id)); }
    function night(n, day) { N.pose(n); N.day = day; N.mow = day; N.z = day ? N.zoom : 1; N.torch.on = 1; N.torch.x = N.x0 + N.gw * .56; N.torch.y = N.cy + N.c * .5; N.draw(); }
    return [
      function () { L.ground(s.bake, s.art); L.draw(L.roll(A.from, 0)); snap('still-lawn'); },
      function () { L.draw(L.roll(L.len * (L.tall ? .60 : .58), 0)); snap('still-roll'); L.draw(L.roll(A.to, 0)); snap('still-bare'); L.freeGround(); },
      function () { N.ground(); night(12, 1); snap('still-morning'); night(7, 0); snap('still-night'); lamps(N); }
    ];
  };
  function lamps(N) { N.plots.forEach(function (p) { p.cap.style.setProperty('--lit', .35); }); }

  /* ------------------------------------------------------------------ by hand ---- */
  var T = 512, soil, stone;
  function field() { return new Float32Array(T * T); }
  /* smooth noise that repeats every T */
  function noise(out, cells, amp, r) {
    var g = [], i, x, y; for (i = 0; i < cells * cells; i++) g.push(r()); var s = cells / T;
    for (y = 0; y < T; y++) { var v = y * s, y0 = v | 0, fy = v - y0, y1 = (y0 + 1) % cells; fy = fy * fy * (3 - 2 * fy);
      for (x = 0; x < T; x++) { var u = x * s, x0 = u | 0, fx = u - x0, x1 = (x0 + 1) % cells; fx = fx * fx * (3 - 2 * fx);
        out[y * T + x] += amp * ((g[y0 * cells + x0] * (1 - fx) + g[y0 * cells + x1] * fx) * (1 - fy) + (g[y1 * cells + x0] * (1 - fx) + g[y1 * cells + x1] * fx) * fy); } }
  }
  function lumps(out, n, r0, r1, amp, r) {
    var top = field(); while (n--) {
      var cx = r() * T | 0, cy = r() * T | 0, R = r0 + r() * r() * (r1 - r0), a = r() * 6.28, q = 1 + r() * .5, h = amp * R / r1;
      for (var y = -R | 0; y <= R; y++) for (var x = -R | 0; x <= R; x++) {
        var ex = (x * Math.cos(a) + y * Math.sin(a)) * q, ey = y * Math.cos(a) - x * Math.sin(a), d = 1 - (ex * ex + ey * ey) / (R * R); if (d <= 0) continue;
        var i = ((cy + y) & 511) * T + ((cx + x) & 511), v = h * Math.sqrt(d); if (v > top[i]) top[i] = v;
      }
    }
    for (var k = 0; k < top.length; k++) out[k] += top[k];
  }
  function tiles() {
    if (soil) return; var r = RL.rng(77); soil = field(); stone = field();
    noise(soil, 5, 9, r); noise(soil, 13, 7, r); lumps(soil, 110, 8, 30, 20, r); lumps(soil, 2600, 3, 8, 7, r); lumps(soil, 15000, 1.4, 3, 3, r);
    noise(stone, 6, 3, r); noise(stone, 60, 1.6, r); noise(stone, 190, 1.8, r); lumps(stone, 6000, 1, 2.4, .9, r);
  }
  function pixels(c, w, h) { if (c.width === w && c.height === h) return c.getContext('2d').getImageData(0, 0, w, h).data; var t = document.createElement('canvas'); t.width = w; t.height = h; var k = t.getContext('2d'); k.drawImage(c, 0, 0, w, h); return k.getImageData(0, 0, w, h).data; }

  /* The ground shader, on the processor: heights first, then the sun. o: {w, h, top, S, art, rake, path, joint, bed, dusk} */
  RL.relief = function (k, o) {
    tiles(); var w = Math.round(o.w), h = Math.round(o.h), n = w * h, H = new Float32Array(n), M = new Uint8Array(n), x, y, i, j;
    var z = pixels(o.art.hgt, w, h), d = pixels(o.art.dec, w, h), rk = o.rake && pixels(o.rake, w, h), P = o.path, B = o.bed, J = o.joint || [0, 1e5];
    for (y = 0, i = 0; y < h; y++) for (x = 0; x < w; x++, i++) {
      var wy = y + o.top, t = ((wy | 0) & 511) * T + (x & 511), v = soil[t], m = 0, g = stone[t];
      if (rk) { var a = rk[i * 4] / 255, c = rk[i * 4 + 1] / 255; if (a > .02) { var q = (x * .72 + wy * .69 + g * 1.5) / 13; q = Math.abs(q - Math.floor(q) - .5) * 2; v = v * (1 - a) + a * (v * .35 + 5 + q * 11); m = a > .5 ? 3 : 0; } if (c > .02 && a < .5) v = v * (1 - .55 * c) + 8 * c; }
      if (P && P[2] > P[0]) {
        var e = Math.min(x - P[0], wy - P[1], P[2] - x, P[3] - wy); if (B) e = Math.min(e, Math.max(B[0] - x, B[1] - wy, x - B[2], wy - B[3])); e += g * .5 - 2;
        if (e > 0) { var al = (J[0] ? wy : x) / J[1] + .35, jx = J[1] * (.5 - Math.abs(al - Math.floor(al) - .5)); e = Math.min(e, jx) / 7; v = e < 1 ? 24 * e : 24 + g * (rk ? 1 - .7 * c : 1); m = 1; }
      }
      if (z[i * 4 + 3] > 127) { var dh = z[i * 4] * .204, so = z[i * 4 + 1] * .204 + (v - 14) * .5; if (dh > so) { v = dh + 10; m = 2; } else if (so + 10 > v) v = so + 10; }
      H[i] = v; M[i] = m;
    }
    var img = k.createImageData(w, h), O = img.data;
    for (y = 0, i = 0; y < h; y++) {
      var up = y ? -w : 0, dn = y < h - 1 ? w : 0, f = 1; if (o.dusk) f = 1 - .955 * RL.smooth(o.dusk[0], o.dusk[1], y + o.top);
      for (x = 0; x < w; x++, i++) {
        var l = x ? -1 : 0, rt = x < w - 1 ? 1 : 0, hh = H[i], nx = RL.clamp((H[i + l] - H[i + rt]) * .42, -1.6, 1.6), ny = RL.clamp((H[i + up] - H[i + dn]) * .42, -1.6, 1.6), len = Math.sqrt(nx * nx + ny * ny + 1);
        var li = (-.52 * nx - .60 * ny + .61) / len, vis = 1; if (li < 0) li = 0;
        for (j = 2; j < 26; j += j < 8 ? 2 : 5) { var sx = x - (j * .66 | 0), sy = y - (j * .75 | 0); if (sx < 0 || sy < 0) break; if (H[sy * w + sx] > hh + j * .78 + 1.5) { vis = .16; break; } }
        var cr, cg, cb, mt = M[i], p = i * 4;
        if (mt === 2) { cr = d[p]; cg = d[p + 1]; cb = d[p + 2]; }
        else if (mt === 1) { cr = 172; cg = 172; cb = 162; }
        else { var u = RL.clamp((hh - 8) / 26, 0, 1); cr = 54 + 62 * u; cg = 38 + 45 * u; cb = 27 + 31 * u; if (mt === 3) { cr *= 1.12; cg *= 1.12; cb *= 1.12; } if (d[p + 3] > 60 && z[p + 3] < 9) { cr = d[p] * .8; cg = d[p + 1] * .8; cb = d[p + 2] * .8; } }
        var L = li * vis * 1.35, A = .30, R = Math.sqrt((L + A * .82) * f), G = Math.sqrt((L * .95 + A) * f), U = Math.sqrt((L * .80 + A * 1.22) * f);
        O[p] = cr * R; O[p + 1] = cg * G; O[p + 2] = cb * U; O[p + 3] = 255;
      }
    }
    k.putImageData(img, 0, -(o.pad || 0));
  };

  /* dark, dark lit, mid, light, mown dark, mown light */
  var INK = {
    harper: ['#1d3a10', '#2c5a1a', '#4d8428', '#86a83c', '#94ae44', '#dcea96'], putting: ['#1c4a22', '#2c6d2c', '#4b9440', '#8fbb58', '#a2bd60', '#e6f3b0'], fussy: ['#0c2a10', '#15431a', '#246026', '#3c7c33', '#6fa84c', '#b9e08a'],
    plastic: ['#064a2a', '#0a6d3b', '#12934f', '#3cb975', '#74d69a', '#d6f8df'], grave: ['#30390f', '#55612a', '#83803a', '#b0a052', '#c4b26a', '#f0e6b4']
  }, NB = 18;
  function ramp(a, b, t) { var p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = function (s) { return Math.round(RL.mix(p >> s & 255, q >> s & 255, t)); }; return 'rgb(' + f(16) + ',' + f(8) + ',' + f(0) + ')'; }
  /* o: {x, y, w, h, kind, step, len, wid, mask(x, y), stripe(x, y) -> 0..1, wild, seed} */
  function grass(k, o) {
    var r = RL.rng(o.seed || 1), ink = INK[o.kind], cols = [], i, lay, x, y; k.save(); k.fillStyle = ink[0]; k.fillRect(o.x, o.y, o.w, o.h);
    for (i = 0; i < NB; i++) { var t = i / (NB - 1); cols.push(t < .5 ? ramp(ink[1], ink[2], t * 2) : ramp(ink[2], ink[3], t * 2 - 1)); } for (i = 0; i < NB; i++) cols.push(ramp(ink[4], ink[5], i / (NB - 1)));
    k.lineCap = 'butt'; k.lineWidth = o.wid;
    var ph = r() * 9;
    for (lay = 0; lay < 4; lay++) {
      var ps = cols.map(function () { return new Path2D(); }), st = o.step * 2;
      for (y = o.y + (lay >> 1) * o.step; y < o.y + o.h; y += st) for (x = o.x + (lay & 1) * o.step; x < o.x + o.w; x += st) {
        var bx = x + r() * st, by = y + r() * st; if (bx > o.x + o.w || by > o.y + o.h) continue;
        var m = o.mask ? o.mask(bx, by) : 0, cl = Math.sin(bx * .021 / o.scale + ph) * Math.cos(by * .017 / o.scale + ph * 2) * .5 + .5, s = o.stripe ? o.stripe(bx, by) : .5, an, b, ln;
        if (m) { an = .75 + (r() - .5) * .9; b = .42 + r() * .5 + s * .12 - (o.mask(bx - o.len * .9, by - o.len) ? 0 : .5); ln = o.len * .62; }
        else { an = s > .5 ? 3.7 : -.75; an += (r() - .5) * (1.1 + o.wild * 3) + cl * o.wild; b = .12 + s * .24 + cl * .28 + r() * .40; ln = o.len * (.8 + r() * .5); }
        var q = (m ? NB : 0) + RL.clamp(b * NB | 0, 0, NB - 1), p = ps[q]; p.moveTo(bx, by); p.lineTo(bx + Math.cos(an) * ln, by + Math.sin(an) * ln);
      }
      ps.forEach(function (p, c) { k.strokeStyle = cols[c]; k.stroke(p); });
    }
    k.restore();
  }
  function reader(c, sx, sy, ox, oy) { var w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; return function (x, y) { var i = (x - ox) * sx | 0, j = (y - oy) * sy | 0; return i >= 0 && j >= 0 && i < w && j < h && d[(j * w + i) * 4] > 127; }; }
  RL.dandelion = function (k, x, y, s, seed) {
    var r = RL.rng(seed + 3), i, a; k.save(); k.translate(x, y); k.lineCap = 'round';
    for (i = 0; i < 11; i++) { a = i / 11 * 6.28 + r() * .4; k.strokeStyle = i % 2 ? '#4f8a3c' : '#6da851'; k.lineWidth = 5 * s; k.beginPath(); k.moveTo(0, 0); k.lineTo(Math.cos(a) * 24 * s, Math.sin(a) * 24 * s); k.stroke(); }
    for (var h = 0; h < 2; h++) { var hx = (r() - .5) * 22 * s, hy = (r() - .5) * 18 * s; for (i = 0; i < 40; i++) { a = r() * 6.28; k.strokeStyle = r() > .5 ? '#f4c81e' : '#dc9a08'; k.lineWidth = 1.8 * s; k.beginPath(); k.moveTo(hx, hy); k.lineTo(hx + Math.cos(a) * 9 * s, hy + Math.sin(a) * 9 * s); k.stroke(); } }
    k.restore();
  };

  function painted(s) {
    var L = s.L, N = s.N, W = s.W, H = s.H, S = L.S, lawn, bare;
    function plate(id) { var c = $(id); c.width = W; c.height = H; return c.getContext('2d'); }
    function photo(id, c) { plate(id).drawImage(c, 0, 0); }
    function sheet() { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
    function before() {
      lawn = sheet(); bare = sheet(); var a = s.art(L), k = bare.getContext('2d'), g = lawn.getContext('2d'), sw = 128 * S;
      RL.relief(k, { w: W, h: H, top: 0, S: S, art: a, rake: a.rake, path: L.path, joint: L.joint }); g.drawImage(bare, 0, 0);
      g.save(); g.beginPath(); g.rect(0, 0, L.tall ? L.vEnd : W, L.tall ? H : L.vEnd); g.clip();
      grass(g, { x: 0, y: 0, w: W, h: H, kind: 'harper', step: 3.4 * S, len: 15 * S, wid: 2.5 * S, scale: S, wild: .25, seed: 3, mask: reader(RL.words(W, H, ['NICE', 'LAWN'], 1, L.box), 1, 1, 0, 0), stripe: function (x, y) { return ((x * .655 + y * .755) / sw | 0) % 2 ? .8 : .2; } });
      g.restore(); photo('still-lawn', lawn);
    }
    /* the same sums as the real roll: every strip of the picture looks up which strip of lawn it is */
    function during() {
      var c = sheet(), k = c.getContext('2d'), r = L.roll(L.len * (L.tall ? .60 : .58), 0), v = L.vEnd, ax = L.tall, u, x, g;
      k.drawImage(bare, 0, 0);
      var strip = function (from, to) { if (ax) k.drawImage(lawn, 0, from, v, 1, 0, to, v, 1.6); else k.drawImage(lawn, from, 0, 1, v, to, 0, 1.6, v); };
      k.save(); k.beginPath(); ax ? k.rect(0, r.uL, W, H) : k.rect(r.uL, 0, W, H); k.clip(); k.drawImage(lawn, 0, 0); k.restore();
      var top = r.cx + r.R * Math.sin(r.al), k1 = r.rf * r.al + r.ls;
      for (x = r.uL; x > top; x--) { u = r.uL - (r.uL - x) / (r.uL - top) * k1; if (u >= 0) strip(u, x); }
      for (x = top; x > r.cx - r.R; x--) { u = r.uL - k1 - r.R * (r.al - Math.asin(RL.clamp((x - r.cx) / r.R, -1, 1))); if (u >= 0) strip(u, x); }
      g = ax ? k.createLinearGradient(0, r.cx - r.R, 0, r.uL + 60 * S) : k.createLinearGradient(r.cx - r.R, 0, r.uL + 60 * S, 0);
      [[0, .55], [.10, .12], [.24, 0], [.42, .10], [.62, .42], [.86, .34], [1, 0]].forEach(function (q) { g.addColorStop(q[0], 'rgba(4,14,2,' + q[1] + ')'); });
      k.fillStyle = g; ax ? k.fillRect(0, r.cx - r.R, v, r.uL + 60 * S - r.cx + r.R) : k.fillRect(r.cx - r.R, 0, r.uL + 60 * S - r.cx + r.R, v);
      /* the end of the roll, and its shadow on the path */
      k.save(); if (ax) k.translate(v, r.cx); else k.translate(r.cx, v); if (ax) k.rotate(-Math.PI / 2);
      k.fillStyle = 'rgba(6,10,18,.5)'; k.beginPath(); k.ellipse(r.R * .5, r.R * .34, r.R * 1.2, r.R * .5, .2, 0, 7); k.fill(); k.scale(1, .42);
      k.fillStyle = '#5a4030'; k.beginPath(); k.arc(0, 0, r.R, 0, 7); k.fill(); k.strokeStyle = '#4c7d25'; k.lineWidth = r.T * .32; k.beginPath();
      for (var p = 0; p < r.R / r.T * 6.283 - 3; p += .1) { u = r.R - 2 - p / 6.283 * r.T; k.lineTo(Math.cos(p) * u, Math.sin(p) * u); } k.stroke(); k.restore();
      photo('still-roll', c);
    }
    function street(id, n, day) {
      N.pose(n); var c = sheet(), k = c.getContext('2d'), z = day ? N.zoom : 1, art = new RL.Art(W, H, 1), q = N.c; art.roots(W * H / 9000, 0, 0, W, H);
      RL.relief(k, { w: W, h: H, top: 300, S: S, art: art });
      k.translate(W / 2, day ? H / 2 : N.cy); k.scale(z, z); k.translate(-W / 2, -N.cy);
      k.strokeStyle = 'rgba(240,238,226,.8)'; k.lineWidth = 1.2 / z; for (var i = 0; i <= N.gx; i++) { k.beginPath(); k.moveTo(N.x0 + i * q, N.y0 - 5); k.lineTo(N.x0 + i * q, N.y0 + N.gh + 5); k.stroke(); } for (i = 0; i <= 12 / N.gx; i++) { k.beginPath(); k.moveTo(N.x0 - 5, N.y0 + i * q); k.lineTo(N.x0 + N.gw + 5, N.y0 + i * q); k.stroke(); }
      var KIND = { putting: [8, 1.8, .2], fussy: [11, 2.2, .05], plastic: [9, 3, .4], grave: [19, 2.2, 1] }, U = N.S * (day ? 1.25 / z : 1), mask = day && reader(N.words(2), 2, 2, N.x0, N.y0);
      function turf(kind, x, y, w, h, m, seed) { var g = KIND[kind]; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); grass(k, { x: x, y: y, w: w, h: h, kind: kind, step: 3.2 * U, len: g[0] * U, wid: g[1] * 1.15 * U, scale: U * .5, wild: g[2], seed: seed, mask: m, stripe: kind === 'fussy' ? function (a) { return (a / (q * .25) | 0) % 2 ? .95 : .1; } : null }); k.restore(); }
      /* the neighbours: one good yard of each, repeated */
      N.areas.forEach(function (a, i) {
        var t = document.createElement('canvas'), g, kind = N.plots[i].kind, P = 300, b = KIND[kind]; t.width = t.height = P; g = t.getContext('2d');
        grass(g, { x: 0, y: 0, w: P, h: P, kind: kind, step: 3.4 * N.S, len: b[0] * N.S, wid: b[1] * 1.3 * N.S, scale: N.S * .5, wild: b[2], seed: 40 + i, stripe: kind === 'fussy' ? function (x) { return (x / 25 | 0) % 2 ? .95 : .1; } : null });
        k.fillStyle = k.createPattern(t, 'repeat'); k.fillRect(a[0], a[1], a[2] - a[0], a[3] - a[1]);
      });
      N.sods.forEach(function (o) { if (o.st === 'home') return; k.fillStyle = 'rgba(12,8,5,.93)'; k.fillRect(o.hx - q / 2, o.hy - q / 2, q, q); });
      N.sods.forEach(function (o) {
        if (o.st !== 'home') { k.save(); k.shadowColor = 'rgba(0,0,0,.7)'; k.shadowBlur = 9 * z; k.shadowOffsetX = 5 * z; k.shadowOffsetY = 6 * z; k.fillStyle = '#23180f'; k.fillRect(o.x - q / 2, o.y - q / 2, q, q + 3); k.restore(); turf(o.kind, o.x - q / 2, o.y - q / 2, q, q, mask || null, o.id + 1); }
      });
      N.sods.forEach(function (o) {
        if (o.j) return; var A = N.atlas, b = o.y + (N.tall && o.slot >= 0 ? [0, .30, -.30, 0][o.slot / 3 | 0] * q : 0), put = function (a, x, y, w, h) { k.save(); k.shadowColor = 'rgba(0,0,0,.55)'; k.shadowBlur = 3 * z; k.shadowOffsetX = 4 * z; k.shadowOffsetY = 5 * z; k.drawImage(N.sheet, a[0], a[1], a[2], a[3], o.x + x * q, b + y * q, w * q, h * q); k.restore(); };
        if (o.kind === 'putting') { put(A.cup, -.10, -.06, .17, .17); put(A.flag, 0, -.62, .34, .68); } if (o.kind === 'plastic') put(A.tag, -.27, -.15, .54, .306); if (o.kind === 'fussy') put(A.sign, -.25, -.2, .5, .46); if (o.kind === 'grave') put([210, 270, 370, 230], -.16, -.17, .60, .375);
      });
      k.setTransform(1, 0, 0, 1, 0, 0);
      if (!day) { var tx = N.x0 + N.gw * .56, ty = N.cy + q * .5, g = k.createRadialGradient(tx, ty, 0, tx, ty, Math.max(W, H) * .62), R = N.tall ? .16 : .19; g.addColorStop(0, '#fff3d6'); g.addColorStop(R * .7, '#c9b489'); g.addColorStop(R * 1.25, '#2f3f42'); g.addColorStop(1, '#16252a'); k.globalCompositeOperation = 'multiply'; k.fillStyle = g; k.fillRect(0, 0, W, H); }
      photo(id, c);
    }
    return [before, during, function () { photo('still-bare', bare); lawn = bare = null; }, function () { street('still-morning', 12, 1); }, function () { street('still-night', 7, 0); lamps(N); }];
  }
})(window.RL);
