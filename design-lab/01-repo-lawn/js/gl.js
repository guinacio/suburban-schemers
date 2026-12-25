/* Small WebGL2 helpers. No library: the page needs five shaders and nothing else. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  RL.lin = function (hex) {
    var n = parseInt(hex.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { return Math.pow(v / 255, 2.2); });
  };
  RL.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  RL.mix = function (a, b, t) { return a + (b - a) * t; };
  RL.smooth = function (a, b, v) { var t = RL.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  /* Repeatable random numbers, so the lawn is the same lawn every time. */
  RL.rng = function (s) {
    return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  };

  RL.program = function (gl, vs, fs) {
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\n' + src); gl.compileShader(s); return s;
    }
    var p = gl.createProgram(), v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error('shader: ' + (gl.getShaderInfoLog(v) || '') + (gl.getShaderInfoLog(f) || '') + (gl.getProgramInfoLog(p) || ''));
    }
    var o = { p: p, u: {} }, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS), unit = 0;
    gl.useProgram(p);
    for (var i = 0; i < n; i++) {
      var a = gl.getActiveUniform(p, i), name = a.name.replace(/\[0\]$/, ''), loc = gl.getUniformLocation(p, a.name);
      o.u[name] = { loc: loc, type: a.type, unit: -1 };
      if (a.type === gl.SAMPLER_2D) { o.u[name].unit = unit; gl.uniform1i(loc, unit++); }
    }
    return o;
  };

  /* Sets uniforms by name; names the program does not use are skipped. */
  RL.set = function (gl, prog, vals) {
    for (var k in vals) {
      var u = prog.u[k]; if (!u) continue; var v = vals[k];
      switch (u.type) {
        case gl.FLOAT: v.length ? gl.uniform1fv(u.loc, v) : gl.uniform1f(u.loc, v); break;
        case gl.INT: gl.uniform1i(u.loc, v); break;
        case gl.FLOAT_VEC2: gl.uniform2fv(u.loc, v); break;
        case gl.FLOAT_VEC3: gl.uniform3fv(u.loc, v); break;
        case gl.FLOAT_VEC4: gl.uniform4fv(u.loc, v); break;
        case gl.SAMPLER_2D: gl.activeTexture(gl.TEXTURE0 + u.unit); gl.bindTexture(gl.TEXTURE_2D, v); break;
      }
    }
  };

  RL.texture = function (gl, o) {
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    var f = o.filter || gl.LINEAR, w = o.wrap || gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, o.mips ? gl.LINEAR_MIPMAP_LINEAR : f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    if (o.canvas) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, o.canvas);
    else gl.texImage2D(gl.TEXTURE_2D, 0, o.internal || gl.RGBA8, o.w, o.h, 0, o.format || gl.RGBA, o.type || gl.UNSIGNED_BYTE, o.data || null);
    if (o.mips) gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  };

  /* Tileable value noise. R,G: broad clouds. B: fine. A: white noise. */
  RL.noise = function (gl) {
    var N = 256, d = new Uint8Array(N * N * 4), r = RL.rng(77);
    function layer(periods, amps, ch) {
      var acc = new Float32Array(N * N), lo = 9, hi = -9;
      periods.forEach(function (P, k) {
        var g = new Float32Array(P * P); for (var i = 0; i < g.length; i++) g[i] = r();
        var st = N / P;
        for (var y = 0; y < N; y++) {
          var fy = y / st, y0 = fy | 0, ty = fy - y0; ty = ty * ty * (3 - 2 * ty); var y1 = (y0 + 1) % P;
          for (var x = 0; x < N; x++) {
            var fx = x / st, x0 = fx | 0, tx = fx - x0; tx = tx * tx * (3 - 2 * tx); var x1 = (x0 + 1) % P;
            var a = g[y0 * P + x0], b = g[y0 * P + x1], c = g[y1 * P + x0], e = g[y1 * P + x1];
            acc[y * N + x] += amps[k] * (a + (b - a) * tx + (c - a) * ty + (a - b - c + e) * tx * ty);
          }
        }
      });
      for (var i = 0; i < acc.length; i++) { if (acc[i] < lo) lo = acc[i]; if (acc[i] > hi) hi = acc[i]; }
      for (i = 0; i < acc.length; i++) d[i * 4 + ch] = 255 * (acc[i] - lo) / (hi - lo);
    }
    layer([4, 8, 16, 32], [1, .6, .35, .18], 0);
    layer([4, 8, 16, 32], [1, .7, .4, .2], 1);
    layer([32, 64, 128], [1, .6, .35], 2);
    for (var i = 0; i < N * N; i++) d[i * 4 + 3] = r() * 255;
    return RL.texture(gl, { w: N, h: N, data: d, wrap: gl.REPEAT, mips: true });
  };
})(window.RL);
