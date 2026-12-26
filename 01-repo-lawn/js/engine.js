/* The renderer: owns the GL context, the shaders, the noise, and the draw calls every scene shares. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  var G = RL.glsl;

  RL.PAL = {
    harper:  ['#15300d', '#357026', '#6f9230', '#b7d060', '#b39d60', '#e9f5b5'],
    putting: ['#17481f', '#3f8a3c', '#79ae49', '#dcf0a0', '#a9b56d', '#d8ffe0'],
    fussy:   ['#0a260f', '#17521f', '#2a6b26', '#93c866', '#5d8a42', '#c9f0a0'],
    plastic: ['#054a2a', '#0c8447', '#179a4e', '#86dfa2', '#0d8a48', '#ffffff'],
    grave:   ['#262e11', '#5f6f2b', '#8f863c', '#e2d79a', '#d8c18a', '#f0e6b8']
  };
  var flat = function (list) { var a = []; list.forEach(function (h) { a.push.apply(a, RL.lin(h)); }); return new Float32Array(a); };
  for (var k in RL.PAL) RL.PAL[k] = flat(RL.PAL[k]);

  function software(gl) {
    var r = String(gl.getParameter(gl.RENDERER)), x = /^WebKit/.test(r) && gl.getExtension('WEBGL_debug_renderer_info');
    if (x) r = String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL));
    if (!/swiftshader|llvmpipe|basic render|software/i.test(r)) return false;
    x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true;
  }

  RL.Engine = function (canvas) {
    /* without a graphics card a film would run at two frames a second: those readers get the painted pictures instead */
    var gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true, alpha: false, antialias: true, depth: true, powerPreference: 'default', preserveDrawingBuffer: false });
    if (!gl || software(gl)) return null;
    var E = this;
    E.gl = gl; E.canvas = canvas;
    E.prog = {
      blade: RL.program(gl, RL.bladeVS(false), RL.bladeFS),
      sod: RL.program(gl, RL.bladeVS(true), RL.bladeFS),
      sheet: RL.program(gl, RL.sheetVS, RL.sheetFS),
      disc: RL.program(gl, RL.discVS, RL.discFS),
      crumb: RL.program(gl, RL.crumbVS, RL.crumbFS),
      slab: RL.program(gl, RL.slabVS, RL.slabFS),
      shade: RL.program(gl, RL.shadeVS, RL.shadeFS),
      sprite: RL.program(gl, RL.spriteVS, RL.spriteFS),
      height: RL.program(gl, RL.quadVS, RL.heightFS),
      bake: RL.program(gl, RL.quadVS, RL.groundFS),
      ground: RL.program(gl, RL.groundVS, RL.groundLitFS)
    };
    E.noise = RL.noise(gl);
    E.blank = RL.texture(gl, { w: 1, h: 1, data: new Uint8Array(4) });
    E.empty = gl.createVertexArray();
    gl.clearColor(.01, .012, .006, 1);
    return E;
  };
  var P = RL.Engine.prototype;

  /* ---- fields of blades: 2 floats position, 4 bytes random, 4 bytes "kind" ---- */
  P.field = function (pos, rnd, kind) {
    var gl = this.gl, n = pos.length / 2, vao = gl.createVertexArray(), bufs = [];
    gl.bindVertexArray(vao);
    function buf(data) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); bufs.push(b); return b; }
    var f = { vao: vao, n: n, bufs: bufs, p: buf(pos), r: buf(rnd), k: kind ? buf(kind) : null, off: -1 };
    for (var i = 0; i < 3; i++) if (i < 2 || kind) { gl.enableVertexAttribArray(i); gl.vertexAttribDivisor(i, 1); }
    this._point(f, 0); gl.bindVertexArray(null);
    return f;
  };
  /* WebGL2 has no base instance, so a sub-range is drawn by moving the attribute pointers. */
  P._point = function (f, start) {
    if (f.off === start) return; var gl = this.gl; f.off = start;
    gl.bindBuffer(gl.ARRAY_BUFFER, f.p); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, start * 8);
    gl.bindBuffer(gl.ARRAY_BUFFER, f.r); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 4, start * 4);
    if (f.k) { gl.bindBuffer(gl.ARRAY_BUFFER, f.k); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 4, start * 4); }
  };
  P.freeField = function (f) { if (!f) return; var gl = this.gl; f.bufs.forEach(function (b) { gl.deleteBuffer(b); }); gl.deleteVertexArray(f.vao); };
  P.blades = function (prog, f, start, count) {
    if (count <= 0) return; var gl = this.gl;
    gl.bindVertexArray(f.vao); this._point(f, start);
    if (!f.k) gl.vertexAttrib4f(2, 0, 0, 0, 0);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 7, count);
  };

  P.size = function (cssW, cssH, scale) {
    var w = Math.round(cssW * scale), h = Math.round(cssH * scale), c = this.canvas;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.px = scale;
  };
  P.begin = function () {
    var gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  };

  /* copy the picture just drawn into a 2D canvas, without making anybody wait for the graphics card */
  P.print = function (c) {
    var E = this, gl = this.gl, w = this.canvas.width, h = this.canvas.height, b = gl.createBuffer(), s, k = c.getContext('2d'); c.width = w; c.height = h;
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, w * h * 4, gl.STREAM_READ); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); E.drying = (E.drying || 0) + 1;
    (function wait() {
      if (gl.isContextLost()) return; if (gl.clientWaitSync(s, 0, 0) === gl.TIMEOUT_EXPIRED) { setTimeout(wait, 12); return; }
      var im = k.createImageData(w, h), row = w * 4, up = new Uint8Array(row * h), y; gl.deleteSync(s); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, up); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.deleteBuffer(b);
      for (y = 0; y < h; y++) im.data.set(up.subarray(y * row, y * row + row), (h - 1 - y) * row); k.putImageData(im, 0, 0); E.drying--;
    })();
  };

  /* ---- ground ----
     rect: world x,y,w,h. o: {scale, S, path:[x0,y0,x1,y1], joint:[axis,every], dec, hgt (canvases), rake, rakeRect, rakeDir, sun} */
  P.bake = function (rect, o) {
    var gl = this.gl, w = Math.max(2, Math.round(rect[2] * o.scale)), h = Math.max(2, Math.round(rect[3] * o.scale)), E = this;
    function target(list) {
      var fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      list.forEach(function (t, i) { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0); });
      gl.drawBuffers(list.map(function (t, i) { return gl.COLOR_ATTACHMENT0 + i; })); return fb;
    }
    var hT = RL.texture(gl, { w: w, h: h, filter: gl.NEAREST }), A = RL.texture(gl, { w: w, h: h }), N = RL.texture(gl, { w: w, h: h });
    var dc = o.dec ? RL.texture(gl, { canvas: o.dec }) : E.blank, dh = o.hgt ? RL.texture(gl, { canvas: o.hgt }) : E.blank;
    var f1 = target([hT]);
    gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, w, h); gl.bindVertexArray(E.empty);
    var U = { uRect: rect, uS: o.S, uPx: o.scale, uNoise: E.noise, uDecH: dh, uDecC: dc, uHgt: hT, uSunB: o.sun, uPath: o.path || [0, 0, 0, 0], uPathJ: o.joint || [0, 1e5], uBed: o.bed || [0, 0, 0, 0],
      uRake: o.rake || E.blank, uRakeR: o.rakeRect || [0, 0, 0, 0], uRakeD: o.rakeDir || [1, 0] };
    gl.useProgram(E.prog.height.p); RL.set(gl, E.prog.height, U); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var f2 = target([A, N]);
    gl.useProgram(E.prog.bake.p); RL.set(gl, E.prog.bake, U); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f1); gl.deleteFramebuffer(f2); gl.deleteTexture(hT);
    if (o.dec) gl.deleteTexture(dc); if (o.hgt) gl.deleteTexture(dh);
    return { rect: rect, a: A, n: N };
  };
  P.freeGround = function (g) { if (g) { this.gl.deleteTexture(g.a); this.gl.deleteTexture(g.n); } };
  P.ground = function (g, U) {
    var gl = this.gl, p = this.prog.ground; gl.useProgram(p.p); RL.set(gl, p, U); RL.set(gl, p, { uRect: g.rect, uA: g.a, uN: g.n });
    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(this.empty); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST);
  };

  /* jittered grid of blades, sorted along `axis` (0 = x, 1 = y) so the roll can skip what is wound up */
  RL.scatter = function (x0, y0, x1, y1, g, axis, seed) {
    var r = RL.rng(seed || 5), a0 = axis ? y0 : x0, a1 = axis ? y1 : x1, b0 = axis ? x0 : y0, b1 = axis ? x1 : y1;
    var nc = Math.ceil((a1 - a0) / g), nr = Math.ceil((b1 - b0) / g), n = nc * nr, pos = new Float32Array(n * 2), rnd = new Uint8Array(n * 4), i = 0;
    for (var c = 0; c < nc; c++) for (var q = 0; q < nr; q++, i++) {
      var a = a0 + (c + r()) * g, b = b0 + (q + r()) * g;
      pos[i * 2] = axis ? b : a; pos[i * 2 + 1] = axis ? a : b;
      rnd[i * 4] = r() * 256; rnd[i * 4 + 1] = r() * 256; rnd[i * 4 + 2] = r() * 256; rnd[i * 4 + 3] = r() * 256;
    }
    return { pos: pos, rnd: rnd, a0: a0, g: g, rows: nr, cols: nc,
      range: function (lo, hi) { var s = RL.clamp(Math.floor((lo - a0) / g), 0, nc), e = RL.clamp(Math.ceil((hi - a0) / g), 0, nc); return [s * nr, Math.max(0, e - s) * nr]; } };
  };
  /* a list of hand-placed blades */
  RL.Planter = function (seed) { this.p = []; this.r = []; this.k = []; this.rand = RL.rng(seed || 9); };
  RL.Planter.prototype.blade = function (x, y, kind, ang, lean, len) {
    var r = this.rand; this.p.push(x, y); this.r.push(r() * 256, r() * 256, r() * 256, r() * 256);
    this.k.push(kind, ((ang / 6.2831853) % 1 + 1) % 1 * 255, RL.clamp(lean, 0, 1) * 255, RL.clamp(len / 64, 0, 1) * 255);
  };
  RL.Planter.prototype.dandelion = function (x, y, s) {
    var r = this.rand, i, n = 9 + r() * 4 | 0;
    for (i = 0; i < n; i++) this.blade(x, y, 1, i / n * 6.283 + r() * .5, .9, (24 + r() * 14) * s);
    for (var h = 0; h < 1 + r() * 2; h++) {
      var hx = x + (r() - .5) * 26 * s, hy = y + (r() - .5) * 22 * s;
      for (i = 0; i < 46; i++) this.blade(hx, hy, 2, r() * 6.283, .35 + r() * .62, (7 + r() * 4) * s);
    }
  };
  RL.Planter.prototype.daisy = function (x, y, s) {
    for (var i = 0; i < 13; i++) this.blade(x, y, 4, i / 13 * 6.283, .92, 9 * s);
    for (i = 0; i < 8; i++) this.blade(x, y, 2, i, .3, 4 * s);
  };
  RL.Planter.prototype.field = function (E) { return E.field(new Float32Array(this.p), new Uint8Array(this.r), new Uint8Array(this.k)); };
})(window.RL);
