/* The timeline: native scroll in, one picture out. Draws only when something has changed. */
(function (RL) {
  'use strict';
  var doc = document, root = doc.documentElement, $ = function (id) { return doc.getElementById(id); };
  var still = root.classList.contains('still');
  var E, L, N, M, W, H, small, raf = 0, last = 0, jobs = [], spent = [], A = { u: null, drop: 0, shake: 0, landed: false }, ptr = { x: -1, y: -1 };
  /* quality steps: [internal scale, blade density] */
  var Q = [[1, 1], [.8, 1], [.68, .66], [.55, .5], [.42, .34]], q = 0, gaps = [], slow = 0;

  function wants() { if (!raf && !still) raf = requestAnimationFrame(frame); }

  var BAKE = 1.6;                                              /* the ground is baked finer than it is shown: that is its antialiasing */

  /* ---------- layout ---------- */
  function measure() { W = root.clientWidth; H = $(still ? 'still-lawn' : 'stage-a').clientHeight; small = W <= 760; }
  function scale() { return Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.1e6 / (W * H))) * Q[q][0]; }
  function layout() {
    /* whole pixels, or a hair of nothing shows where one length of ground meets the next */
    ['news', 'rest'].forEach(function (id) { var e = $(id); e.style.minHeight = ''; e.style.minHeight = Math.ceil(e.getBoundingClientRect().height) + 'px'; });
    measure(); if (E) { E.size(W, H, scale()); L.layout(W, H, Q[q][1]); } else L.plan(W, H);
    var r0 = L.roll(0), e; A.from = -34 * L.S;
    A.to = L.len; for (var i = 0; i < 6; i++) { e = L.roll(A.to); A.to += (L.tall ? L.H + e.R + 50 : L.W - e.R * .55) - e.cx; }
    A.travel = $('lawn').offsetHeight / H - 1; A.hold = .28; A.tug = .30; A.rest = L.tall ? .7 : .95; A.u = null;
    if (E) N.layout(W, H, Q[q][1], E.px / Q[q][0]); else N.plan(W, H);
    M.plan(W, H, L.tall, devicePixelRatio || 1); if (still) M.pose();
  }

  /* ---------- the ground under everything ---------- */
  function box(el, base) { var r = el.getBoundingClientRect(), b = base.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; }
  function pipeX() { return box(doc.querySelector('[data-prop=pipe]'), $('yard')).x; }
  /* The yard is one piece of ground in three lengths; the middle one stays under you while the share price falls.
     Things are placed in soil coordinates: down from the top of the yard, as if nothing ever stood still. */
  function yard() { var off = 0, l = ['news', 'stage-c', 'rest'].map(function (id) { var e = $(id), p = { el: e, off: off, h: e.offsetHeight }; off += p.h; return p; }); l.h = off; return l; }
  function find(l, sel) { var e = typeof sel === 'string' ? $('yard').querySelector(sel) : sel, p = l.filter(function (p) { return p.el.contains(e); })[0], b = box(e, p.el); b.y += p.off; return b; }

  function lawnArt(l) {
    var a = new RL.Art(W, H, E ? BAKE : 1), S = l.S, st = $('under'), px = pipeX(), r = (small ? 8.5 : 14 * S), y0 = l.box.y + (l.box.h - l.box.gap) / 2 + l.box.gap * .5;
    [a.c, a.z].forEach(function (k) { k.beginPath(); k.rect(0, 0, l.tall ? l.vEnd : W, l.tall ? H : l.vEnd); k.clip(); });
    a.avoid = texts(st, st); a.roots(W * H / 9000, 0, 0, W, H);
    a.pipe(small ? [[-30, y0 + 4], [W * .42, y0 + 4], [W * .42, y0 - 12], [px, y0 - 12], [px, H + 40]]
      : [[-30, y0 + 34 * S], [W * .17, y0 + 34 * S], [W * .17, y0 - 22 * S], [W * .30, y0 - 22 * S], [W * .30, y0 + 22 * S], [W * .43, y0 + 22 * S], [W * .43, y0 - 44 * S], [px, y0 - 44 * S], [px, H + 40]], r);
    a.worm(small ? W * .3 : W * .335, small ? l.box.y + l.box.h * .53 : l.box.y + l.box.h * .30, small ? .42 : .62 * S, .5);
    var g = box(doc.querySelector('[data-prop=gun]'), st); a.gun(g.x, g.y, small ? .60 : .92 * S, small ? -.35 : -.42);
    var bk = L.roll(A.to, 0).back - 34 * S, bx = l.tall ? l.box : { x: -W * .012, y: l.box.y, w: bk + W * .012, h: l.box.h, gap: l.box.gap, sp: l.box.sp * .8 };   /* clear of where the roll comes to rest */
    var rk = RL.words(W, H, ['NICE', ''], .7, bx); calm(rk.getContext('2d'), a.avoid.concat([{ x: 0, y: l.box.y + 10, w: l.tall ? l.vEnd : W, h: (l.box.h - l.box.gap) / 2 - 20 }]));
    return { dec: a.dec, hgt: a.hgt, rake: rk };
  }

  /* the soil is tamped flat where there is something to read */
  function texts(sec, base) { 
    var out = [], b = base.getBoundingClientRect(), r = doc.createRange();
    sec.querySelectorAll('.note,.say,blockquote,figcaption,.letter p,.letter h2').forEach(function (e) { r.selectNodeContents(e); [].forEach.call(r.getClientRects(), function (q) { if (q.width > 6) out.push({ x: q.left - b.left, y: q.top - b.top, w: q.width, h: q.height }); }); });
    return out;
  }
  function calm(k, list) { k.save(); k.globalCompositeOperation = 'lighten'; k.fillStyle = k.shadowColor = '#0f0'; k.shadowBlur = 44; k.shadowOffsetX = 9000; list.forEach(function (b) { k.fillRect(b.x - 9000 / .7 - 6, b.y - 2, b.w + 12, b.h + 4); }); k.restore(); }

  /* Sections in normal flow get their ground painted once, in slices, by the same shaders. */
  function ground(sec, o) {
    var h = sec.offsetHeight, step = 480, pad = 24, off = o.off || 0, sc = E ? Math.min(E.px / Q[q][0], 1.5) : 1, fine = E ? BAKE : 1;
    sec.querySelectorAll(':scope > .slice').forEach(function (c) { c.remove(); });
    for (var y = 0; y < h; y += step) (function (y) {
      jobs.push(function () {
        var hh = Math.min(step + 2, h - y), hp = hh + pad * 2, c = doc.createElement('canvas'), art = new RL.Art(W, hp, fine),   /* baked a little over the edge, and laid with a lap, so that no seam shows */
          rk = doc.createElement('canvas'), k = rk.getContext('2d');
        c.width = Math.round(W * sc); c.height = Math.round(hh * sc); c.style.cssText = 'top:' + y + 'px;width:' + W + 'px;height:' + hh + 'px'; c.className = 'slice'; c.setAttribute('aria-hidden', 'true');
        rk.width = Math.round(W * .7); rk.height = Math.round(hp * .7); k.fillRect(0, 0, rk.width, rk.height); k.scale(.7, .7); k.fillStyle = '#fff';
        [art.c, art.z, k].forEach(function (x) { x.translate(0, pad - y - off); }); art.avoid = texts(sec, sec); art.avoid.forEach(function (b) { b.y += off; });
        o.art(art, k, sec); if (o.calm) calm(k, art.avoid);
        if (!E) { RL.relief(c.getContext('2d'), { w: W, h: hp, pad: pad, top: o.top + y - pad, S: L.S, art: art, rake: rk, path: o.path, joint: o.joint, bed: o.bed, dusk: o.dusk }); if (o.plants) o.plants(null, sec, c.getContext('2d'), y); sec.insertBefore(c, sec.firstChild); return; }
        var gl = E.gl, rt = RL.texture(gl, { canvas: rk }), rect = [0, o.top + y - pad, W, hp], was = E.px;
        var g = E.bake(rect, { scale: fine, S: L.S, sun: L.sun, dec: art.dec, hgt: art.hgt, rake: rt, rakeRect: rect, rakeDir: [.72, .69], path: o.path, joint: o.joint, bed: o.bed });
        E.size(W, hh, sc); E.begin();
        var U = L.uniforms(o.roll || { uL: 0, R: 0, al: 0, rf: 0, ls: 0, T: 0, cx: 0, cz: 0, arc: 0 });
        U.uView = [W, hh]; U.uCam = [W / 2, o.top + y + hh / 2, 1]; U.uDusk = o.dusk || U.uDusk; U.uTint = o.tint || U.uTint; if (o.sunC) { U.uSunC = o.sunC; U.uSky = o.sky; } if (o.noFence) U.uFence = [0, 0, 1, 0];
        E.ground(g, U); if (o.plants) o.plants(U, sec);
        E.print(c);
        E.freeGround(g); gl.deleteTexture(rt); sec.insertBefore(c, sec.firstChild);
        E.size(W, H, was); redraw();
      });
    })(y);
  }

  function yardArt(a, k, l) {
    var h = l.h, px = pipeX(), S = L.S, u = W / 1440, r = small ? 8.5 : 14 * S, g, sg = find(l, '[data-prop=sign]'), clip = [a.c, a.z], up = L.tall, y0 = small ? 104 : 124;
    a.fine = 24; a.roots(W * h / 11000, 0, 80, W, h - 80);
    /* the pipe goes on under the path, and then under the election */
    clip.forEach(function (c) { c.save(); c.beginPath(); if (up) c.rect(0, 0, W, h); else c.rect(0, 64, W, h); c.clip(); });
    a.pipe(up ? [[px, -40], [px, y0], [W + 60, y0]] : [[px, -40], [px, sg.y]], r); clip.forEach(function (c) { c.restore(); });
    a.sign(sg.x, sg.y, up ? W * .0046 : 2.95 * u, up ? -.13 : -.10);
    g = find(l, '[data-prop=worm]'); a.worm(g.x, g.y, small ? 1.5 : 2.7 * u, small ? -.5 : -1.05);
    g = find(l, '[data-prop=collar]'); a.collar(g.x, g.y, small ? 1.55 : 3.1 * u, -.34);
    l[2].el.querySelectorAll('.stones li').forEach(function (li, i) { var b = find(l, li); a.stone(b.x + b.w / 2, b.y + b.h / 2, b.w, b.h, 40 + i * 7, small ? 20 : 34 * u); if (i === 2) a.crack(b.x + b.w * .86, b.y - 4, b.w * .05, b.h + 8, small ? 2.4 : 4 * u); });
    var z = find(l, '.zero'); k.font = '400 200px "Dela Gothic One"'; var m = k.measureText('0'); k.save(); k.translate(z.x, z.y + z.h);
    k.scale(z.w / (m.actualBoundingBoxRight + m.actualBoundingBoxLeft), z.h / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)); k.fillText('0', m.actualBoundingBoxLeft, -m.actualBoundingBoxDescent); k.restore();
  }
  function afterArt(a, k, sec) { a.roots(W * sec.offsetHeight / 14000, 0, 0, W, sec.offsetHeight); }
  /* the five dandelions, returned and replanted, in a row */
  function plants(U, sec, flat, y0) {
    var b = box(sec.querySelector('.bed'), sec), pl = new RL.Planter(21), i, x, y, s = 1.35, gl, p, f;
    if (flat) { for (i = 0; i < 5; i++) RL.dandelion(flat, b.x + b.w * (i + .5) / 5, b.y + b.h * .5 - y0, s, i); return; }
    gl = E.gl; p = E.prog.blade;
    for (i = 0; i < 5; i++) { x = b.x + b.w * (i + .5) / 5; y = 9000 + b.y + b.h * .5; pl.dandelion(x, y, s); }
    f = pl.field(E); gl.useProgram(p.p); RL.set(gl, p, U); RL.set(gl, p, { uMow: 0, uRa: [-1e5, 0, .9, 1], uRv: [-1e6, 1e6, -1e6, 1e6], uS: Math.max(L.S, .72), uEye: [b.x + b.w / 2, 9000 + b.y + 1100, 3300] }); E.blades(p, f, 0, f.n); E.freeField(f);
  }

  function grounds() {
    if (!still) { jobs.length = 0; L.freeGround(); jobs.push(function () { L.ground(BAKE, lawnArt); redraw(); }); }
    var l = yard(), h = l.h;
    l.forEach(function (p, i) {
      ground(p.el, { off: p.off, top: H + p.off, path: L.tall ? [L.vEnd, -90, W + 60, H + 58] : L.path, joint: L.joint, art: function (a, k) { yardArt(a, k, l); }, calm: true, roll: i || L.tall ? null : L.roll(A.to, 0), dusk: [H + h - 1.35 * innerHeight, H + h - .28 * innerHeight, 0, 0], tint: [.030, .052, .062] });
    });
    /* and one rehearsal of the night, unseen, so that its first real picture is not a cold start */
    if (!still) jobs.push(function () { N.ground(); }, function () { N.draw(); redraw(); });
    var af = $('after'), b = box(af.querySelector('.bed-wrap'), af);
    ground(af, { top: 9000, noFence: true, path: [-60, 9002, W + 60, 9000 + af.offsetHeight + 90], bed: [b.x < 40 ? -90 : b.x, 9000 + b.y, W + 90, 9000 + af.offsetHeight + 120], art: afterArt, calm: true, plants: plants, sunC: [2.5, 2.3, 1.95], sky: [.30, .40, .50] });
  }
  /* one at a time, and never the next before the graphics card has let go of the last */
  function work() { if (!jobs.length) return; if (E && E.drying) { setTimeout(work, 16); return; } var j = jobs.shift(); var t0 = performance.now(); j(); spent.push(Math.round(performance.now() - t0)); if (jobs.length) setTimeout(work, 30); }

  /* ---------- scene A ---------- */
  function rollTarget(t) {                                    /* t: scroll in screens */
    var S = L.S, a = A.from; if (t <= A.hold) return a;
    var k = (t - A.hold) / A.tug; if (k < 1) return a + (62 * S) * (1 - Math.pow(1 - k, 3)) * .8;      /* it does not want to come */
    var span = A.travel - A.rest - A.hold - A.tug; k = RL.clamp((t - A.hold - A.tug) / span, 0, 1);
    var e = k < .12 ? k * k / .24 : k - .06; e /= .94;                                                    /* then it gives */
    return RL.mix(a + 50 * S, A.to, e);
  }
  var note = $('notice'), under = $('under');
  function sceneA(dt, top) {
    var t = top / H, target = rollTarget(t), busy = false, S = L.S;
    if (A.u === null) { A.u = target; A.landed = target >= A.to - 1; A.drop = A.landed ? 0 : 13 * S; A.v = 0; }
    var before = A.u, lagged = target - A.u;
    A.u += lagged * (1 - Math.exp(-dt * 9)); if (Math.abs(target - A.u) < .3) A.u = target; else busy = true;
    var moved = A.u - before;
    /* the notice is taken away first: it would be rude to roll over it */
    note.classList.toggle('pulled', t > .1);
    if (!L.gr && jobs.length) { work(); }
    /* arrival: the roll is set down, and it is heavier than they said */
    if (!A.landed && A.u > A.to - 3) { A.landed = true; A.v = 0; }
    if (A.landed && A.u < A.to - 60 * S) { A.landed = false; }
    if (A.landed && A.drop > 0) {
      A.v += 2600 * S * dt; A.drop -= A.v * dt; busy = true;
      if (A.drop <= 0) { A.drop = 0; if (A.v > 150) { thump(); A.v = 0; } }
    } else if (!A.landed && A.drop < 13 * S) { A.drop = Math.min(13 * S, A.drop + 60 * dt); busy = true; }
    var r = L.roll(A.u, A.drop); A.r = r;
    if (Math.abs(moved) > .2) crumble(r, moved);
    if (L.crumbs.step(dt)) busy = true;
    if (gust(dt, t)) busy = true;
    if (L.wake.step(dt)) busy = true;
    A.shake *= Math.exp(-dt * 7); if (Math.abs(A.shake) > .15) busy = true; else A.shake = 0;
    /* uncover the words exactly where the roll has passed */
    var D = L.eye[2], e = L.axis ? L.eye[1] : L.eye[0], edge = e + (r.back + 3 - e) * D / (D - r.R);
    under.style.clipPath = L.axis ? 'inset(0 0 ' + Math.max(0, H - edge).toFixed(1) + 'px 0)' : 'inset(0 ' + Math.max(0, W - edge).toFixed(1) + 'px 0 0)';
    under.style.visibility = edge < 0 ? 'hidden' : 'visible';
    L.draw(r, [0, A.shake * Math.sin(last * .06)]);
    return busy;
  }
  /* one breath of wind when the page opens, so that nobody takes the lawn for a photograph */
  function gust(dt, t) {
    if (A.wind === undefined) A.wind = t < .05 ? -.5 : 9; if (A.wind > 1) return false;
    var a = Math.max(0, A.wind), b = A.wind += dt / 1.25, D = W + H * .8 + 400, i; if (b <= 0) return true;
    for (i = 0; i < 7; i++) { var y = H * (i + .5) / 7, x = -200 - y * .55 + Math.sin(i * 2.4) * 70; L.wake.push(x + a * D, y - 14, x + b * D, y, H / 9, .34 + .16 * Math.sin(i * 1.7 + b * 9)); }
    return true;
  }
  function thump() {
    var S = L.S, r = L.roll(A.to, 0), i, R = L.crumbs.r; A.shake = 9 * S;
    for (i = 0; i < 90; i++) { var a = R() * 6.283, v = 60 + R() * 260; put(L.tall ? H + 10 : r.cx - r.R * (.3 + R() * .5), R() * L.vEnd, 3, -Math.abs(Math.cos(a)) * v * (L.tall ? .6 : 1.3), Math.sin(a) * v * .7, 130 + R() * 330, (2 + R() * R() * 9) * S); }
  }
  function put(u, v, z, du, dv, dz, s) { L.axis ? L.crumbs.emit(v, u, z, dv, du, dz, s) : L.crumbs.emit(u, v, z, du, dv, dz, s); }
  function crumble(r, moved) {
    var R = L.crumbs.r, n = Math.min(14, Math.abs(moved) * .22 + R()) | 0, S = L.S, dir = moved > 0 ? 1 : -1;
    if (r.cx < -r.R) return;
    for (var i = 0; i < n; i++) {
      if (R() < .30) put(r.cx + (R() * 2 - 1) * r.R, L.vEnd + 1 + R() * 5, R() * r.R * 1.2, (R() - .5) * 40, 10 + R() * 46, 0, (2 + R() * R() * 7) * S);
      else put(r.cx - r.R * (.55 + R() * .42), R() * L.vEnd, 4 + R() * r.R * .5, -dir * R() * 90, (R() - .5) * 50, R() * 60, (1.8 + R() * R() * 8) * S);
    }
  }
  function redraw() { if (still) return; N.stale = true; if (A.r && onA()) L.draw(A.r, [0, 0]); else wants(); }
  function onA() { return scrollY < $('lawn').offsetHeight; }

  /* ---------- frames ---------- */
  function frame(now) {
    raf = 0; var gap = now - last, dt = gap > 0 && gap < 60 ? gap / 1000 : .016; last = now;
    var y = Math.max(0, scrollY), busy = false, nt = $('night'), pr = $('price');
    if (y < $('lawn').offsetHeight) { if (N) N.away(); home($('stage-a')); busy = sceneA(dt, y); }
    else if (y + H > pr.offsetTop && y < pr.offsetTop + pr.offsetHeight) { M.frame(dt, (y - pr.offsetTop) / H); gaps = []; wants(); return; }
    else if (N && y + H > nt.offsetTop && y < nt.offsetTop + nt.offsetHeight) { home($('stage-b')); busy = N.frame(dt, (y - nt.offsetTop) / H, now); }
    if (busy) { judge(gap); wants(); } else gaps = [];
  }
  function home(stage) { if (E.canvas.parentNode !== stage) { stage.insertBefore(E.canvas, stage.firstChild); N.stale = true; } }
  /* a slow machine gets fewer, thicker blades and fewer pixels */
  function judge(gap) {
    if (gap > 900 || gap <= 0 || jobs.length) return; gaps.push(gap); if (gaps.length < (gaps[0] > 90 ? 5 : 31)) return;
    var m = gaps.sort(function (a, b) { return a - b; })[gaps.length >> 1]; gaps = [];
    /* a sleepy graphics card needs a moment to wake: one slow second is forgiven, two are not */
    if (m <= 27) { slow = 0; return; } if (m < 60 && !slow++) return; slow = 0;
    if (q < Q.length - 1) { var d0 = Q[q][1]; q = Math.min(Q.length - 1, q + (m > 90 ? 3 : m > 45 ? 2 : 1)); if (Q[q][1] === d0) { E.size(W, H, scale()); N.stale = true; return; } var u = A.u, d = A.drop, ld = A.landed, gr = L.gr; L.gr = null; E.size(W, H, scale()); L.layout(W, H, Q[q][1]); L.gr = gr; A.u = u; A.drop = d; A.landed = ld; if (N) N.layout(W, H, Q[q][1], E.px / Q[q][0], true); }
  }

  /* ---------- hands ---------- */
  function hand(e) {
    var r = $('stage-a').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (onA() && A.r && ptr.x >= 0 && Math.hypot(x - ptr.x, y - ptr.y) < 400) {
      var p = L.axis ? y : x; if (p > A.r.uL - 60) { L.wake.push(ptr.x, ptr.y, x, y, 58 * Math.max(L.S, .7), 1); wants(); }
    }
    ptr.x = x; ptr.y = y;
  }

  /* reduced motion, or no WebGL: five pictures and the same words, in order */
  function stills() { var idle = !jobs.length; jobs = RL.stills({ E: E, L: L, N: N, A: A, W: W, H: H, art: lawnArt, bake: BAKE }); grounds(); if (idle) work(); }

  /* decided before anything is shown: a film, stills, or painted stills */
  try { E = new RL.Engine($('gl')); } catch (e) { if (window.console) console.info(e.message); E = null; }
  if (!E || !E.gl) { E = null; still = true; root.classList.add('still', 'flat'); }
  root.classList.add('on');

  function boot() {
    L = E ? new RL.Lawn(E) : Object.create(RL.Lawn.prototype); N = new RL.Night(E, L, wants); M = new RL.Price($('stage-c'), $('flags'), still ? null : wants);
    var tm, w0, h0; function again(fn) { w0 = W; h0 = H; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { measure(); if (W === w0 && Math.abs(H - h0) < 2) return; w0 = W; h0 = H; layout(); fn(); }, 160); }); }
    layout();
    if (still) { stills(); again(stills); RL.debug = { spent: spent, E: E }; return; }
    if (scrollY < 5) L.ground(BAKE, lawnArt);
    var painted = !!L.gr, gr = L.gr; L.gr = null; grounds(); if (painted) { L.gr = gr; jobs.shift(); }
    wants(); setTimeout(work, 120);
    addEventListener('scroll', wants, { passive: true });
    addEventListener('pointermove', hand, { passive: true });
    addEventListener('touchmove', function (e) { hand(e.touches[0]); }, { passive: true });
    addEventListener('touchstart', function (e) { ptr.x = -1; hand(e.touches[0]); }, { passive: true });
    again(function () { grounds(); wants(); work(); });
    doc.addEventListener('visibilitychange', function () { if (!doc.hidden) wants(); });
    E.canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); location.reload(); });
    RL.debug = { spent: spent, gaps: function () { return gaps.slice(); }, A: A, L: L, E: E, N: N, M: M, q: function () { return q; } };
  }
  /* both faces are painted into canvases once, at boot, so both have to be here first */
  Promise.all([doc.fonts.load('400 200px "Dela Gothic One"', 'NICELAWN0VOTE'), doc.fonts.load('800 76px "National Park"', '$4.99 KEEP OFF')]).then(boot, boot);
})(window.RL);
