/* The share price, staked out in the yard: survey flags, builder's string, and the shadow of somebody leaving.
   One light 2D canvas over the painted soil. The same drawing serves the film, reduced motion and the painted version. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  /* one stake each: x and y (shares of the window), how proudly it flies (1 to 0), how far it leans (radians),
     and how far the reader has scrolled, in screens, when it is planted */
  var WIDE = [[-.022, .412, 1, -.03, -.62], [.084, .398, .96, .02, -.52], [.190, .406, 1, -.02, -.42], [.296, .380, .98, .03, -.32], [.402, .388, 1, .00, -.20],
    [.502, .505, .62, .10, .10], [.584, .615, .42, .17, .34], [.660, .705, .26, .25, .58], [.728, .775, .10, .36, .80], [.794, .830, .5, .05, 1.0]];
  var TALL = [[-.05, .452, 1, -.03, -.55], [.12, .438, .96, .02, -.42], [.29, .446, 1, -.02, -.30], [.455, .428, .98, .03, -.18],
    [.585, .540, .60, .10, .12], [.680, .645, .28, .17, .42], [.755, .735, .12, .26, .74], [.965, .852, .5, .05, 1.0]];
  var STRIPS = 20, SUN = [.56, .66], PINK = [], i;                       /* a shadow falls this far for every pixel of height */
  for (i = 0; i <= 24; i++) (function (t) { var a = [150, 6, 72], b = [255, 47, 135], c = [255, 178, 212], f = t < .62 ? t / .62 : (t - .62) / .38, p = t < .62 ? a : b, q = t < .62 ? b : c; PINK.push('rgb(' + p.map(function (v, n) { return Math.round(v + (q[n] - v) * f); }).join(',') + ')'); })(i / 24);

  RL.Price = function (stage, canvas, wants) {
    var P = this; P.stage = stage; P.c = canvas; P.k = canvas.getContext('2d'); P.words = [].slice.call(stage.querySelectorAll('[data-from]')); P.time = 0; P.dust = []; P.r = RL.rng(31); P.heli = -1; P.flags = [];
    if (!wants) return; stage.classList.add('live'); var px, py;
    stage.addEventListener('pointermove', function (e) { var b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (px !== undefined) P.touch(px, py, x, y); px = x; py = y; wants(); }, { passive: true });
  };
  var P = RL.Price.prototype;

  P.plan = function (W, H, small, dpr) {                                  /* small: taller than wide */
    var A = this, was = A.flags; A.W = W; A.H = H; A.small = small; A.h = small ? Math.min(H * .20, W * .42) : Math.min(H * .275, W * .21); A.u = A.h / 250;
    A.D = 2.45 * H; A.ex = W / 2; A.ey = H * .5 + A.D * .9;                 /* the eye is south of the yard, so upright things lean up the page */
    A.px = Math.min(dpr, 2, Math.sqrt(2.2e6 / (W * H))); A.c.width = Math.round(W * A.px); A.c.height = Math.round(H * A.px);
    A.flags = (small ? TALL : WIDE).map(function (f, i, all) {
      var o = was[i] || { f: 0, a: 0, v: 0, q: 0, qv: 0, top: 0, tv: 0, on: false }; o.x = f[0] * W; o.y = f[1] * H; o.proud = f[2]; o.lean = f[3]; o.at = f[4]; o.last = i === all.length - 1; o.i = i;
      var s = (A.ey + 60) / (A.ey - o.y); o.z0 = A.D * (1 - 1 / s) + 30; return o;
    });
    /* the three moments with something to say: the first fall, the departure, the end */
    function first(p) { for (var i = 0; A.flags[i].proud > p; i++); return A.flags[i]; } A.key = { fall: first(.9), left: first(.3), end: A.flags[A.flags.length - 1] };
  };
  P.to = function (x, y, z) { var s = this.D / (this.D - z); return [this.ex + (x - this.ex) * s, this.ey + (y - this.ey) * s]; };

  /* ---------- time ---------- */
  P.frame = function (dt, t) {
    var A = this, F = A.flags, n = F.length, i, o, w; if (!A.seen && t > 1.1) A.pose(); A.seen = true; A.time += dt;
    for (i = 0; i < n; i++) {
      o = F[i]; w = t >= o.at; if (w && !o.on && i && F[i - 1].f < .5) w = false;                          /* one after the other, however fast the reader is */
      if (w !== o.on) { o.on = w; if (o === A.key.left && A.heli < 0) A.heli = w ? 0 : -1; }
      if (w && o.f < 1) { o.f += dt / .42; if (o.f >= 1) { o.f = 1; A.land(o); } } else if (!w && o.f > 0) { o.f = Math.max(0, o.f - dt / .30); o.top = o.tv = 0; }
      o.v += (-(o.a) * 210 - o.v * 5.5) * dt; o.a += o.v * dt; o.qv += (-o.q * 620 - o.qv * 5) * dt; o.q += o.qv * dt;
      if (o.last && o.f === 1 && o.top < 1) {                                                              /* the last one does not hold */
        o.tv += (.55 + Math.sin(o.top * 1.45) * 11) * dt; o.top += o.tv * dt;
        if (o.top >= 1) { if (o.tv > .7) { A.puff(o.x + A.h * .5 * A.dir(), o.y, 26, A.h * .5); o.tv *= -.24; o.top = .999; if (i) F[i - 1].v += 1.6; } else { o.top = 1; o.tv = 0; } }
      }
    }
    if (A.heli >= 0) { A.heli += dt / 3.4; if (A.heli > 1) A.heli = 2; } if (A.heli === 2 && !A.key.left.on) A.heli = -1;
    for (i = A.dust.length; i--;) { o = A.dust[i]; o[5] -= 900 * A.u * dt; o[0] += o[3] * dt; o[1] += o[4] * dt; o[2] += o[5] * dt; if (o[2] < 0) A.dust.splice(i, 1); }
    A.words.forEach(function (e) { var f = A.key[e.dataset.from]; e.classList.toggle('on', f.on && f.f > .8 && (!f.last || f.top > .5)); });
    A.draw(); return true;
  };
  P.land = function (o) { var A = this, F = A.flags; o.v += 3.4 * (o.i % 2 ? 1 : -1); o.qv += 420 * A.u; if (F[o.i - 1]) F[o.i - 1].v += 1.1; if (F[o.i + 1]) F[o.i + 1].qv -= 200 * A.u; A.puff(o.x, o.y, 16, 10); };
  P.puff = function (x, y, n, wide) { var r = this.r, u = this.u; if (this.dust.length < 150) while (n--) { var a = r() * 6.283, v = (30 + r() * 150) * u; this.dust.push([x + (r() - .5) * wide * 2, y + (r() - .5) * 12, 1, Math.cos(a) * v, Math.sin(a) * v * .8, (90 + r() * 240) * u, (1.4 + r() * r() * 5) * u, r()]); } };
  /* a hand through the string */
  P.touch = function (x0, y0, x, y) {
    var A = this, F = A.flags; F.forEach(function (o, i) {
      if (o.f < 1) return; var a = A.tie(o), p = A.to(a[0], a[1], a[2]); if (Math.abs(x - p[0]) < 60 * A.u && Math.abs(y - p[1]) < 120 * A.u && !o.last) o.v += RL.clamp((x - x0) * .05, -1.4, 1.4);
      if (!i || F[i - 1].f < 1) return; var b = A.tie(F[i - 1]), q = A.to(b[0], b[1], b[2]), u = RL.clamp((x - q[0]) / (p[0] - q[0] || 1), 0, 1), l = q[1] + (p[1] - q[1]) * u + 24 * A.u; if (u > 0 && u < 1 && (y0 - l) * (y - l) <= 0) o.qv += RL.clamp((y - y0) * 26, -520, 520) * A.u;
    });
  };
  /* everything planted, nothing moving */
  P.pose = function () { this.flags.forEach(function (o) { o.on = true; o.f = 1; o.a = o.v = o.q = o.qv = 0; o.top = o.last ? 1 : 0; }); this.words.forEach(function (e) { e.classList.add('on'); }); this.time = 2.2; this.heli = -1; this.dust = []; this.draw(); };

  /* ---------- the things themselves ---------- */
  P.dir = function () { return this.small ? -1 : 1; };                                                    /* which way there is room to fall over */
  P.pole = function (o) {                                                                                 /* foot, and the direction it points */
    var l = o.lean + o.a * .09, z = o.f < 1 ? o.z0 * (1 - o.f * o.f) : 0, t = o.top, a = l * (1 - t) + t * 1.5708, d = this.dir(), dx = o.last ? d : 1, dy = o.last ? .16 * d * -1 : .25, m = Math.hypot(dx, dy);
    return { b: [o.x, o.y, z], p: [Math.sin(a) * dx / m, Math.sin(a) * dy / m, Math.cos(a)] };
  };
  P.tie = function (o) { var q = this.pole(o), s = this.h * .60; return [q.b[0] + q.p[0] * s, q.b[1] + q.p[1] * s, q.b[2] + q.p[2] * s]; };
  P.wash = function (o) { var A = this, h = A.at; if (!h) return 0; var d = Math.hypot(o.x - h[0], o.y - h[1]) / (A.W * (A.small ? .7 : .34)); return Math.exp(-d * d); };
  P.cloth = function (o, Q) {
    var A = this, H = A.h, cw = H * .64, ch = H * .41, t = A.time, w = A.wash(o), proud = Math.min(1, o.proud + w * .8), fall = 1 - o.f, flat = o.top, d = A.dir(), th = -.10 + Math.sin(t * .7 + o.i * 1.3) * .10 + w * .25, T = [], B = [], S = [], c = [0, 0, 0], j;
    var fx = Math.cos(th) * (1 - flat) + -.10 * flat, fy = Math.sin(th) * (1 - flat) + 1 * flat, m = Math.hypot(fx, fy) || 1; fx /= m; fy /= m;
    var tip = [Q.b[0] + Q.p[0] * H, Q.b[1] + Q.p[1] * H, Q.b[2] + Q.p[2] * H], amp = H * (.035 + .055 * proud + .05 * w) * (1 - flat * .75), sp = (5.4 + 9 * w) * (flat ? .0 : 1), droop = (1 - proud) * 1.32 * (1 - flat), up = fall * 1.1 * (o.on ? 1 : -.4);
    for (j = 0; j <= STRIPS; j++) {
      var r = j / STRIPS, a = droop * (1 - Math.exp(-4 * r)) - up * r, ph = 6.8 * r - t * sp + o.i * 2.1, wv = Math.sin(ph) * amp * Math.min(1, r * 1.7), w2 = Math.sin(ph - .55) * amp * Math.min(1, r * 1.7);
      if (j) { c[0] += fx * Math.cos(a) * cw / STRIPS; c[1] += fy * Math.cos(a) * cw / STRIPS; c[2] -= Math.sin(a) * cw / STRIPS; }
      var e = flat * (3 + 3 * Math.sin(r * 9 + 1)), g = -fy, k = fx;
      T.push([tip[0] + c[0] + g * wv, tip[1] + c[1] + k * wv + (flat ? 0 : wv * .25), Math.max(e, tip[2] + c[2])]);
      B.push([tip[0] - Q.p[0] * ch + c[0] * .97 + g * w2 + flat * d * Math.sin(r * 5) * 7, tip[1] - Q.p[1] * ch + c[1] * .97 + k * w2, Math.max(e, tip[2] - Q.p[2] * ch + c[2])]);
      /* vinyl: a soft fold and a hard glint */
      var fold = flat ? Math.sin(r * 9 + 1.6) : Math.cos(ph); S.push(RL.clamp(.54 + fold * .26 * (.7 + .4 * (1 - proud)) + Math.pow(Math.max(0, Math.cos(flat ? r * 9 + .5 : ph - .5)), 14) * .34 - .08 * droop, 0, 1));
    }
    return { T: T, B: B, S: S };
  };
  function area(p) { var a = 0, i, n = p.length; for (i = 0; i < n; i++) { var q = p[(i + 1) % n]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a; }
  /* shadows are poured into one path, all wound the same way, so that where two cross it gets no darker */
  function pour(k, p) { var i, n = p.length; if (area(p) < 0) p.reverse(); k.moveTo(p[0][0], p[0][1]); for (i = 1; i < n; i++) k.lineTo(p[i][0], p[i][1]); k.closePath(); }
  function sh(q) { return [q[0] + q[2] * SUN[0], q[1] + q[2] * SUN[1]]; }
  function bar(a, b, r) { var dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1; dx *= r / m; dy *= r / m; return [[a[0] - dy, a[1] + dx], [b[0] - dy, b[1] + dx], [b[0] + dy, b[1] - dx], [a[0] + dy, a[1] - dx]]; }

  P.string = function (o, pr) {                                                                            /* from the stake before to this one */
    var A = this, a = pr ? A.tie(pr) : [-A.W * .12, o.y - 6, A.h * .60], b = A.tie(o), L = Math.hypot(b[0] - a[0], b[1] - a[1]), slack = o.last ? .30 * A.h : A.h * (.10 + .20 * (1 - o.proud)) + Math.min(L * .16, 40 * A.u), out = [], i;
    slack += (1 - o.f) * A.h * .5; for (i = 0; i <= 14; i++) { var u = i / 14, s = 4 * u * (1 - u), z = a[2] + (b[2] - a[2]) * u - slack * s + o.q * (.35 * Math.sin(u * 9.42) + s), y = a[1] + (b[1] - a[1]) * u, x = a[0] + (b[0] - a[0]) * u; if (z < 1.5) { x += Math.sin(u * 17) * 7 * A.u * s; y += Math.cos(u * 13) * 9 * A.u * s; z = 1.5; } out.push([x, y, z]); }
    return out;
  };
  function trace(k, p) { k.beginPath(); k.moveTo(p[0][0], p[0][1]); for (var i = 1; i < p.length - 1; i++) k.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); k.lineTo(p[i][0], p[i][1]); }

  /* Mr. McCallister, leaving. We only ever saw the shadow. */
  P.copter = function (k) {
    var A = this, W = A.W, H = A.H, t = A.heli; A.at = null; if (t < 0 || t > 1) return;
    var R = A.small ? W * .74 : W * .30, x = RL.mix(-R * 1.3, W + R * 1.5, t), y = RL.mix(H * 1.02, -H * .10 - R * .4, t), an = Math.atan2(-H * 1.12 - R * .4, W + R * 2.8), c = Math.cos(an), s = Math.sin(an), i; A.at = [x, y];
    function at(u, v) { return [x + (u * c - v * s) * R, y + (u * s + v * c) * R]; } function oval(u, v, a, b) { var p = []; for (var i = 0; i < 22; i++) p.push(at(u + Math.cos(i / 22 * 6.2832) * a, v + Math.sin(i / 22 * 6.2832) * b)); return p; }
    k.beginPath(); pour(k, oval(.10, 0, .36, .150)); pour(k, [at(-.18, -.075), at(-.18, .075), at(-1.02, .028), at(-1.02, -.028)]); pour(k, [at(-.93, -.17), at(-.83, -.17), at(-.88, .17), at(-.98, .17)]);
    pour(k, bar(at(-.16, .215), at(.42, .215), R * .014)); pour(k, bar(at(-.16, -.215), at(.42, -.215), R * .014)); [-.04, .24].forEach(function (u) { pour(k, bar(at(u, -.21), at(u, .21), R * .010)); });
    pour(k, bar(at(-1.0, -.15), at(-1.0, .12), R * .012));
    for (i = 0; i < 4; i++) { var a = t * 58 + i * 1.5708; pour(k, bar(at(.08, 0), at(.08 + Math.cos(a), Math.sin(a)), R * .026)); }
    k.fillStyle = 'rgba(8,3,1,.66)'; k.fill(); k.strokeStyle = 'rgba(8,3,1,.22)'; k.lineWidth = 9 * A.u; k.lineJoin = 'round'; k.stroke();
    k.beginPath(); pour(k, oval(.08, 0, 1, 1)); k.fillStyle = 'rgba(8,3,1,.20)'; k.fill();
  };

  /* the folds, as one gradient along the cloth, as long as the cloth does not double back on itself */
  function dye(k, C, T, B) {
    var m = T.map(function (t, j) { return [(t[0] + B[j][0]) / 2, (t[1] + B[j][1]) / 2]; }), a = m[0], b = m[STRIPS], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, g, was = -1; C.bent = L < 400;
    if (C.bent) return PINK[14]; g = k.createLinearGradient(a[0], a[1], b[0], b[1]);
    m.forEach(function (p, j) { var u = RL.clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L, 0, 1); if (u < was) u = was; was = u; g.addColorStop(u, PINK[Math.round(C.S[j] * 24)]); }); return g;
  }

  P.draw = function () {
    var A = this, k = A.k, u = A.u, H = A.h, F = A.flags, live = F.filter(function (o) { return o.f > 0; }), i, j; k.setTransform(A.px, 0, 0, A.px, 0, 0); k.clearRect(0, 0, A.W, A.H); k.lineJoin = 'round';
    A.copter(k);
    live.forEach(function (o) { o.Q = A.pole(o); o.C = A.cloth(o, o.Q); o.G = A.string(o, F[o.i - 1]); });
    /* shadows */
    k.beginPath();
    live.forEach(function (o) {
      var q = o.Q, tip = [q.b[0] + q.p[0] * H, q.b[1] + q.p[1] * H, q.b[2] + q.p[2] * H], p = o.C.T.map(sh); for (j = STRIPS; j >= 0; j--) p.push(sh(o.C.B[j])); pour(k, p); pour(k, bar(sh(q.b), sh(tip), 2.2 * u));
      if (o.top > .6) { p = o.C.T.map(function (v) { return [v[0] + 5 * u, v[1] + 7 * u]; }); for (j = STRIPS; j >= 0; j--) p.push([o.C.B[j][0] + 5 * u, o.C.B[j][1] + 8 * u]); pour(k, p); }
    });
    k.fillStyle = 'rgba(9,4,2,.56)'; k.fill(); k.strokeStyle = 'rgba(9,4,2,.5)'; k.lineWidth = 2 * u; live.forEach(function (o) { trace(k, o.G.map(sh)); k.stroke(); });
    /* where each one went in */
    live.forEach(function (o) { if (o.f < 1) return; k.fillStyle = 'rgba(12,6,3,.75)'; k.beginPath(); k.ellipse(o.x + 2 * u, o.y + 1, 11 * u, 5.5 * u, .1, 0, 6.3); k.fill(); });
    live.forEach(function (o) {
      var q = o.Q, P0 = A.to(q.b[0], q.b[1], q.b[2]), P1 = A.to(q.b[0] + q.p[0] * H, q.b[1] + q.p[1] * H, Math.max(3, q.b[2] + q.p[2] * H)), g = o.G.map(function (v) { return A.to(v[0], v[1], v[2]); }), T = o.C.T.map(function (v) { return A.to(v[0], v[1], v[2]); }), B = o.C.B.map(function (v) { return A.to(v[0], v[1], v[2]); });
      /* the string: chalk white, laid in three strands */
      trace(k, g); k.lineCap = 'round'; k.strokeStyle = '#a89f86'; k.lineWidth = 4.2 * u; k.stroke(); k.strokeStyle = '#fffbea'; k.lineWidth = 2.7 * u; k.stroke();
      /* the wire */
      k.beginPath(); k.moveTo(P0[0], P0[1]); k.lineTo(P1[0], P1[1]); k.strokeStyle = '#5d625c'; k.lineWidth = 5.2 * u; k.stroke(); k.beginPath(); k.moveTo(P0[0] - .9 * u, P0[1]); k.lineTo(P1[0] - .9 * u, P1[1]); k.strokeStyle = '#dfe4da'; k.lineWidth = 2.6 * u; k.stroke();
      /* the cloth: a flat pink underneath, then a strip for every fold */
      k.beginPath(); k.moveTo(T[0][0], T[0][1]); for (j = 1; j <= STRIPS; j++) k.lineTo(T[j][0], T[j][1]); for (j = STRIPS; j >= 0; j--) k.lineTo(B[j][0], B[j][1]); k.closePath(); k.fillStyle = dye(k, o.C, T, B); k.fill();
      for (j = 0; o.C.bent && j < STRIPS; j++) { var v = Math.min(j + 2, STRIPS); k.beginPath(); k.moveTo(T[j][0], T[j][1]); k.lineTo(T[j + 1][0], T[j + 1][1]); if (v > j + 1) k.lineTo(T[j + 1][0] + (T[v][0] - T[j + 1][0]) * .3, T[j + 1][1] + (T[v][1] - T[j + 1][1]) * .3), k.lineTo(B[j + 1][0] + (B[v][0] - B[j + 1][0]) * .3, B[j + 1][1] + (B[v][1] - B[j + 1][1]) * .3); k.lineTo(B[j + 1][0], B[j + 1][1]); k.lineTo(B[j][0], B[j][1]); k.closePath(); k.fillStyle = PINK[Math.round(o.C.S[j] * 24)]; k.fill(); }
      /* the hem that holds it to the wire, and the knot */
      k.beginPath(); k.moveTo(T[0][0], T[0][1]); k.lineTo(B[0][0], B[0][1]); k.strokeStyle = PINK[6]; k.lineWidth = 7 * u; k.lineCap = 'butt'; k.stroke(); k.strokeStyle = PINK[15]; k.lineWidth = 3.4 * u; k.stroke();
      var n = g[g.length - 1], dx = P1[0] - P0[0], dy = P1[1] - P0[1], m = Math.hypot(dx, dy) || 1; k.beginPath(); for (j = -1; j < 2; j++) { k.moveTo(n[0] + dx / m * j * 4 * u - dy / m * 5.5 * u, n[1] + dy / m * j * 4 * u + dx / m * 5.5 * u); k.lineTo(n[0] + dx / m * j * 4 * u + dy / m * 5.5 * u, n[1] + dy / m * j * 4 * u - dx / m * 5.5 * u); } k.strokeStyle = '#fffbea'; k.lineWidth = 3 * u; k.stroke();
    });
    A.dust.forEach(function (d) { var p = A.to(d[0], d[1], d[2]); k.fillStyle = d[7] > .5 ? '#6b4a34' : '#432b1c'; k.fillRect(p[0], p[1], d[6], d[6]); });
  };
})(window.RL);
