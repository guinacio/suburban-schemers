/* Scene A: the front lawn, the headline, and the roll. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  var NOFLY = new Float32Array(8);
  var FACE = '"Dela Gothic One"', KERN = { LA: -.16, AW: -.24, WN: -.04 };

  /* The headline as a mask. rect in world px; words stretch to fill their rows, like road markings. */
  RL.words = function (W, H, lines, scale, box) {
    var c = document.createElement('canvas'); c.width = Math.round(W * scale); c.height = Math.round(H * scale);
    var x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#fff'; x.scale(scale, scale);
    var n = lines.length, gap = box.gap, rh = (box.h - gap * (n - 1)) / n;
    lines.forEach(function (t, i) {
      if (!t) return; x.font = '400 200px ' + FACE;
      var th = x.measureText('H').actualBoundingBoxAscent, y = box.y + rh * (i + 1) + gap * i, pen = box.x, sp = box.sp;
      var gl = t.split('').map(function (ch, j) { var m = x.measureText(ch); return { ch: ch, l: m.actualBoundingBoxLeft, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, k: j ? KERN[t[j - 1] + ch] || 0 : 0 }; });
      var sum = 0, ks = 0; gl.forEach(function (g) { sum += g.w; ks += g.k; });
      var sx = (box.w - sp * (gl.length - 1)) / (sum + ks * 100);
      gl.forEach(function (g, j) { pen += j ? sp + g.k * 100 * sx : 0; x.save(); x.translate(pen, y); x.scale(sx, rh / th); x.fillText(g.ch, g.l, 0); x.restore(); pen += g.w * sx; });
    });
    return c;
  };

  RL.Lawn = function (E) { this.E = E; this.wake = new RL.Wake(E.gl); this.crumbs = new RL.Crumbs(E); };
  var P = RL.Lawn.prototype;

  /* where everything lies; no GL needed */
  P.plan = function (W, H) {
    var L = this, tall = W / H < .8;
    var S = tall ? RL.clamp(Math.sqrt(W * H / 1296000) * 1.12, .5, .8) : RL.clamp(Math.sqrt(W * H / 1296000), .7, 1.3);
    L.W = W; L.H = H; L.S = S; L.tall = tall; L.axis = tall ? 1 : 0;
    L.pathW = tall ? 30 : RL.clamp(H * .115, 72, 128);
    L.vEnd = (tall ? W : H) - L.pathW; L.len = tall ? H : W;
    L.path = tall ? [L.vEnd, -90, W + 60, 1e5] : [-60, L.vEnd, W + 60, H + 64]; L.joint = tall ? [1, 230] : [0, 330 * S];
    L.R1 = tall ? 84 : 152 * S; L.R0 = L.R1 * .56; L.T = tall ? 15 : 24 * S;
    /* camera stands over the path end of the roll */
    var D = 3300 * Math.max(S, .7);
    L.eye = tall ? [W / 2 + D * .5, H / 2 + D * .12, D] : [W / 2, H / 2 + D * .52, D];
    L.sun = RL.norm([-.52, -.60, .60]);
    L.fence = tall ? [-34 * S, 150 * S, 112 * S, .5] : [-46 * S, 196 * S, 118 * S, .5];
    var lw = tall ? L.vEnd : W, lh = tall ? H : L.vEnd;
    L.box = tall ? { x: -7, y: 26, w: lw + 3, h: lh - 26 - Math.max(198, H * .23), gap: 26, sp: 13 } : { x: -W * .02, y: 20 * S, w: W * 1.04, h: lh - 52 * S, gap: 58 * S, sp: 66 * S };
  };
  P.layout = function (W, H, density) {
    var E = this.E, gl = E.gl, L = this, S, tall; L.plan(W, H); S = L.S; tall = L.tall;
    E.freeField(L.f); E.freeField(L.x); if (L.mask) gl.deleteTexture(L.mask);
    var g = 3.25 * S / Math.sqrt(density), pre = 560 * S;
    var sc = L.sc = tall ? RL.scatter(-24, -pre, L.vEnd, H + 260 * S, g, 1) : RL.scatter(-pre, -40, W + 260 * S, L.vEnd, g, 0);
    L.f = E.field(sc.pos, sc.rnd); L.thick = Math.pow(density, -.42);
    L.plant();

    L.maskC = RL.words(W, H, ['NICE', 'LAWN'], Math.min(1, 1100 / Math.max(W, H)), L.box);
    L.mask = RL.texture(gl, { canvas: L.maskC, mips: true });
    L.wake.layout(W, H);
  };
  P.freeGround = function () { if (this.gr) { this.E.freeGround(this.gr); this.gr = null; } };

  /* clippings the mower dropped, and the weeds nobody mentioned */
  P.plant = function () {
    var L = this, p = new RL.Planter(31), r = p.rand, S = L.S, W = L.tall ? L.vEnd : L.W, H = L.tall ? L.H : L.vEnd, i, n = W * H / (900 * S * S);
    for (i = 0; i < n; i++) p.blade(r() * W, r() * H, 3, r() * 6.283, .95, 9 + r() * 12);
    var weeds = L.tall ? [[.2, .045], [.82, .49], [.12, .9], [.6, .95], [.42, .5]] : [[.262, .455], [.957, .885], [.045, .9], [.705, .06], [.482, .93]];
    weeds.forEach(function (w) { p.dandelion(w[0] * W, w[1] * H, 1); });
    for (i = 0; i < 16; i++) { var c = i % 2 ? [.33, .93] : [.93, .5]; p.daisy(W * c[0] + (r() - .5) * 150 * S, H * c[1] + (r() - .5) * 70 * S, .9); }
    L.x = p.field(L.E);
  };

  /* bake the ground under the lawn; called when idle, or at the latest when the roll arrives */
  P.ground = function (scale, art) {
    var L = this, a = art(L); L.freeGround();
    var rk = RL.texture(L.E.gl, { canvas: a.rake });
    L.gr = L.E.bake([0, 0, L.W, L.H], { scale: scale, S: L.S, sun: L.sun, dec: a.dec, hgt: a.hgt, rake: rk, rakeRect: [0, 0, L.W, L.H], rakeDir: [.72, .69],
      path: L.path, joint: L.joint });
    L.E.gl.deleteTexture(rk);
  };

  /* where the roll is, from how much sod is wound. lift: how far it is off the ground (the drop at the end) */
  P.roll = function (uL, drop) {
    var L = this, S = L.S, al = 52 * Math.PI / 180, T = L.T, pre = -L.R0 * 4;
    var k = RL.clamp((uL - pre) / (L.len - pre), 0, 1), R = Math.sqrt(L.R0 * L.R0 + (L.R1 * L.R1 - L.R0 * L.R0) * k), rf = R * .42, z = (drop || 0);
    var ls = (R - T + z + R * Math.cos(al) - rf * (1 - Math.cos(al))) / Math.sin(al);
    var cx = uL - (rf + R) * Math.sin(al) - ls * Math.cos(al);
    return { uL: uL, R: R, al: al, rf: rf, ls: ls, T: T, cx: cx, cz: R - T + z, back: cx - R, arc: rf * al + ls + R * (al + 1.95) };
  };
  P.span = function () { var r = this.roll(0); return -r.cx; };         /* lift-off line to roll centre */

  P.uniforms = function (r) {
    var L = this, E = L.E;
    return {
      uView: [L.W, L.H], uCam: [L.W / 2, L.H / 2, 1], uEye: L.eye, uNoise: E.noise, uMask: L.mask, uWake: L.wake.tex, uS: L.S, uMow: 1, uFront: [1e6, 1], uFly: NOFLY, uWater: 0, uThick: L.thick,
      uSun: L.sun, uSunC: L.sunC || [2.65, 2.38, 1.82], uSky: L.sky || [.26, .37, .50], uTorch: [0, 0, 1, 0], uTorchP: [0, 0, 100], uTorchC: [0, 0, 0], uFence: L.fence,
      uStripe: [.655, .755, 128 * L.S * (L.tall ? .8 : 1), .56], uBl: [21, 2.7, .34, .62], uLet: [.655, .755], uMaskR: [0, 0, L.W, L.H], uPal: RL.PAL.harper, uGloss: .10,
      uAx: L.axis ? [0, 1] : [1, 0], uRa: [r.uL, r.R, r.al, r.rf], uRb: [r.ls, r.T, r.cx, r.cz], uRv: [-60, L.vEnd, -9999, L.len + 250 * L.S], uDusk: [1e6, 2e6, 0, 0], uTint: [1, 1, 1], uArc: r.arc, uTurn: r.uL / r.R, uPx: E.px
    };
  };
  P.draw = function (r, sh) {
    var L = this, E = L.E, gl = E.gl, U = L.uniforms(r), p, len = L.len; if (sh) { U.uCam[0] += sh[0]; U.uCam[1] += sh[1]; }
    E.begin(); L.wake.upload();
    if (L.gr) E.ground(L.gr, U);
    p = E.prog.blade; gl.useProgram(p.p); RL.set(gl, p, U);
    var rg = L.sc.range(Math.max(-30, Math.min(r.uL - r.arc, len)), len + (r.uL > len - 40 ? 260 * L.S : 30));
    E.blades(p, L.f, rg[0], rg[1]);
    E.blades(p, L.x, 0, L.x.n);
    p = E.prog.sheet; gl.useProgram(p.p); RL.set(gl, p, U); gl.bindVertexArray(E.empty);
    for (var i = 0; i < 3; i++) { RL.set(gl, p, { uPart: i }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 244); }
    if (r.cx > -r.R * 2) { p = E.prog.disc; gl.useProgram(p.p); RL.set(gl, p, U); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    L.crumbs.draw(U);
    gl.bindVertexArray(null);
  };

  RL.norm = function (v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };

  /* ---- the wake: a coarse field of springs the pointer pushes through ---- */
  RL.Wake = function (gl) { this.gl = gl; this.live = false; };
  RL.Wake.prototype.layout = function (W, H) {
    var gl = this.gl, c = 9; this.c = c; this.w = Math.ceil(W / c); this.h = Math.ceil(H / c); this.W = W; this.H = H;
    var n = this.w * this.h; this.s = new Float32Array(n * 4); this.b = new Int8Array(n * 2); this.live = false; this.dirty = true;
    if (this.tex) gl.deleteTexture(this.tex);
    this.tex = RL.texture(gl, { w: this.w, h: this.h, internal: gl.RG8_SNORM, format: gl.RG, type: gl.BYTE, data: this.b });
  };
  RL.Wake.prototype.push = function (x0, y0, x1, y1, rad, force) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < .5) return; var ux = dx / L, uy = dy / L, c = this.c, s = this.s;
    var ax = Math.max(0, (Math.min(x0, x1) - rad) / c | 0), bx = Math.min(this.w - 1, (Math.max(x0, x1) + rad) / c | 0);
    var ay = Math.max(0, (Math.min(y0, y1) - rad) / c | 0), by = Math.min(this.h - 1, (Math.max(y0, y1) + rad) / c | 0), f = Math.min(1, L / 26) * force;
    for (var j = ay; j <= by; j++) for (var i = ax; i <= bx; i++) {
      var px = (i + .5) * c - x0, py = (j + .5) * c - y0, t = RL.clamp((px * ux + py * uy), 0, L), qx = px - ux * t, qy = py - uy * t, d = Math.hypot(qx, qy);
      if (d >= rad) continue; var k = 1 - d / rad; k = k * k * (3 - 2 * k) * f; var o = (j * this.w + i) * 4, inv = d > .5 ? 1 / d : 0;
      /* parted to both sides, dragged along the middle */
      var tx = ux * .62 + qx * inv * .62, ty = uy * .62 + qy * inv * .62;
      s[o] += (tx * 1.1 - s[o]) * k; s[o + 1] += (ty * 1.1 - s[o + 1]) * k; s[o + 2] *= 1 - k; s[o + 3] *= 1 - k;
    }
    this.live = true;
  };
  RL.Wake.prototype.step = function (dt) {
    if (!this.live) return false; var s = this.s, b = this.b, e = 0, n = s.length / 4, m = Math.max(1, Math.ceil(dt / .02)), h = dt / m;
    while (m--) for (var i = 0, o = 0; i < n; i++, o += 4) {
      if (s[o] === 0 && s[o + 1] === 0 && s[o + 2] === 0) continue;
      s[o + 2] += (-26 * s[o] - 5.2 * s[o + 2]) * h; s[o + 3] += (-26 * s[o + 1] - 5.2 * s[o + 3]) * h;
      s[o] += s[o + 2] * h; s[o + 1] += s[o + 3] * h;
      var en = Math.abs(s[o]) + Math.abs(s[o + 1]) + Math.abs(s[o + 2]) * .1 + Math.abs(s[o + 3]) * .1;
      if (en < .006) s[o] = s[o + 1] = s[o + 2] = s[o + 3] = 0; else if (en > e) e = en;
    }
    for (i = 0; i < n; i++) { b[i * 2] = RL.clamp(s[i * 4] * 90, -127, 127); b[i * 2 + 1] = RL.clamp(s[i * 4 + 1] * 90, -127, 127); }
    this.live = e > 0; this.dirty = true; return true;
  };
  RL.Wake.prototype.upload = function () {
    if (!this.dirty) return; var gl = this.gl; this.dirty = false; gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.w, this.h, gl.RG, gl.BYTE, this.b);
  };

  /* ---- soil falling off the roll ---- */
  RL.Crumbs = function (E, max) {
    var gl = E.gl, N = max || 420; this.E = E; this.N = N; this.d = new Float32Array(N * 5); this.v = new Float32Array(N * 3); this.on = new Uint8Array(N); this.i = 0; this.n = 0; this.r = RL.rng(3);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); this.b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, this.d.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 20, 16); gl.bindVertexArray(null);
  };
  RL.Crumbs.prototype.emit = function (x, y, z, vx, vy, vz, size) {
    var i = this.i; this.i = (i + 1) % this.N; this.n = Math.max(this.n, i + 1); var d = this.d, o = i * 5;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = size; d[o + 4] = this.r(); this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz; this.on[i] = 1; this.live = true;
  };
  RL.Crumbs.prototype.step = function (dt, g) {
    if (!this.live) return false; var any = false, d = this.d, v = this.v;
    for (var i = 0; i < this.n; i++) if (this.on[i]) {
      var o = i * 5, q = i * 3; v[q + 2] -= (g || 1500) * dt; d[o] += v[q] * dt; d[o + 1] += v[q + 1] * dt; d[o + 2] += v[q + 2] * dt;
      if (d[o + 2] < 0) { d[o + 2] = 0; if (v[q + 2] < -120) { v[q + 2] *= -.26; v[q] *= .5; v[q + 1] *= .5; } else { this.on[i] = 0; if (g) d[o + 3] = 0; continue; } }
      any = true;
    }
    this.live = any; return true;
  };
  RL.Crumbs.prototype.clear = function () { this.n = this.i = 0; this.on.fill(0); this.live = false; };
  RL.Crumbs.prototype.draw = function (U) {
    if (!this.n) return; var gl = this.E.gl, p = this.E.prog.crumb; gl.useProgram(p.p); RL.set(gl, p, U); gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.d.subarray(0, this.n * 5)); gl.drawArrays(gl.POINTS, 0, this.n);
  };
})(window.RL);
