/* A small plate press. One WebGL2 canvas draws lists of lines, nothing else.
   Every point carries two positions and two widths (pattern A, pattern B) and the moment at which it changes
   from one to the other, so the whole certificate can be redrawn by moving a single number from 0 to 1.
   Ink is laid down with MIN blending: a line crossing another line of the same plate does not get darker. */
(function () {
  'use strict';
  const F = 8; // floats per point: ax ay bx by wa wb when start
  const PART = 512; // points in one part: parts outside the window are not drawn
  const { min, max } = Math;

  /* ---- Pen: where the generators write ---------------------------------------------------------------- */
  class Pen {
    constructor(n = 4096) { this.d = new Float32Array(n * 5); this.n = 0; this.s = 1; }
    up() { this.s = 1; }
    to(x, y, w, t) {
      let i = this.n * 5; if (i + 5 > this.d.length) { const e = new Float32Array(this.d.length * 2); e.set(this.d); this.d = e; }
      const d = this.d; d[i] = x; d[i + 1] = y; d[i + 2] = w; d[i + 3] = t || 0; d[i + 4] = this.s; this.s = 0; this.n++;
    }
  }

  /* Two pens with the same number of points become one plate. */
  function zip(a, b) {
    b = b || a; const n = a.n, o = new Float32Array(n * F), p = a.d, q = b.n === n ? b.d : a.d;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const parts = [];
    for (let i = 0, j = 0, k = 0; i < n; i++, j += 5, k += F) {
      if (i && i % PART === 0) { parts.push([x0, y0, x1, y1]); x0 = min(p[j], q[j], p[j - 5], q[j - 5]); x1 = max(p[j], q[j], p[j - 5], q[j - 5]); y0 = min(p[j + 1], q[j + 1], p[j - 4], q[j - 4]); y1 = max(p[j + 1], q[j + 1], p[j - 4], q[j - 4]); }
      const ax = p[j], ay = p[j + 1], bx = q[j], by = q[j + 1];
      o[k] = ax; o[k + 1] = ay; o[k + 2] = bx; o[k + 3] = by; o[k + 4] = p[j + 2]; o[k + 5] = q[j + 2]; o[k + 6] = q[j + 3]; o[k + 7] = p[j + 4];
      if (ax < x0) x0 = ax; if (bx < x0) x0 = bx; if (ax > x1) x1 = ax; if (bx > x1) x1 = bx;
      if (ay < y0) y0 = ay; if (by < y0) y0 = by; if (ay > y1) y1 = ay; if (by > y1) y1 = by;
    }
    if (n) parts.push([x0, y0, x1, y1]);
    return { data: o, n, parts, box: parts.reduce((a, b) => [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])], [1e9, 1e9, -1e9, -1e9]) };
  }

  const VS = `#version 300 es
  precision highp float;
  uniform highp sampler2D uLines; /* two texels a point; no attributes, the vertex number says which piece of which line this is */
  const int CORNER[6] = int[6](0, 1, 2, 2, 1, 3);
  uniform vec4 uCam;   /* scale*cos, scale*sin, x, y : units to css px */
  uniform vec2 uOrg, uRes; uniform float uDpr, uT, uSoft, uScale, uGain, uMinW;
  uniform vec4 uLens;  /* x y radius bulge, css px */
  uniform vec4 uPush;  /* push xy, plate sign, swell */
  out vec2 vP; flat out vec4 vS; flat out vec2 vH; out float vM;
  float ease(float x){ return x*x*(3.-2.*x); }
  vec3 place(vec4 p, vec4 q){
    float m = ease(clamp((uT*(1.+uSoft) - q.z)/uSoft, 0., 1.));
    vec2 u = mix(p.xy, p.zw, m) + uOrg;
    vec2 c = vec2(u.x*uCam.x - u.y*uCam.y, u.x*uCam.y + u.y*uCam.x) + uCam.zw;
    vec2 d = c - uLens.xy; float r = uLens.z; float f = exp(-dot(d,d)/(r*r));
    float l = length(d) + .001; c += uPush.xy*uPush.z*f + d*(uLens.w*f) + d/l*(uLens.w*24.*sin(l*.062)*f);
    float w = mix(q.x, q.y, m) * (1. + uPush.w*4.*m*(1.-m));
    return vec3(c*uDpr, w*uScale*uGain*uDpr);
  }
  vec4 get(int i){ return texelFetch(uLines, ivec2(i & 2047, i >> 11), 0); }
  void main(){
    int k = gl_VertexID / 6, corner = CORNER[gl_VertexID - k * 6]; k *= 2; vec4 p0 = get(k), q0 = get(k + 1), p1 = get(k + 2), q1 = get(k + 3);
    if (q1.w > .5 || (q0.x + q1.x + q0.y + q1.y) <= 0.) { gl_Position = vec4(2.,2.,2.,1.); return; }
    vec3 a = place(p0,q0), b = place(p1,q1);
    if (a.z + b.z <= .001) { gl_Position = vec4(2.,2.,2.,1.); return; }
    float ha = max(a.z, a.z > .001 ? uMinW : 0.)*.5, hb = max(b.z, b.z > .001 ? uMinW : 0.)*.5;
    vec2 t = b.xy - a.xy; float L = length(t); t = L > .0001 ? t/L : vec2(1.,0.); vec2 n = vec2(-t.y, t.x);
    float h = max(ha, hb) + .75;
    float along = (corner & 1) == 0 ? -h : L + h; float side = (corner & 2) == 0 ? -h : h;
    vec2 P = a.xy + t*along + n*side;
    vP = P; vS = vec4(a.xy, b.xy); vH = vec2(ha, hb);
    gl_Position = vec4(P.x/uRes.x*2.-1., 1.-P.y/uRes.y*2., 0., 1.);
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec2 vP; flat in vec4 vS; flat in vec2 vH; uniform vec4 uInk; out vec4 o;
  void main(){
    vec2 d = vS.zw - vS.xy, e = vP - vS.xy; float q = dot(d,d); float t = q > .000001 ? clamp(dot(e,d)/q, 0., 1.) : 0.;
    float r = length(e - d*t), h = mix(vH.x, vH.y, t);
    float c = clamp(min(r+.5, h) - max(r-.5, -h), 0., 1.) * uInk.a;
    if (c <= .004) discard;
    o = vec4(mix(vec3(1.), uInk.rgb, c), 1.);
  }`;

  let slow; /* undefined until somebody has looked */
  function software(gl) { if (!gl) return false; let r = String(gl.getParameter(gl.RENDERER)); const x = /^WebKit/.test(r) && gl.getExtension('WEBGL_debug_renderer_info'); if (x) r = String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)); const l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return /swiftshader|llvmpipe|basic render|software/i.test(r); }

  const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

  class Press {
    constructor(canvas, paper) {
      this.c = canvas; this.paper = hex(paper); this.plates = []; this.dpr = 1; this.w = this.h = 1; this.lost = false; this.moves = 0;
      const open = c => c.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
      /* Without a graphics card the lines are still drawn by WebGL, but off the page, and copied into a plain canvas that the browser can show without waiting. */
      if (slow === undefined) slow = software(open(document.createElement('canvas'))); if (slow) { this.g = document.createElement('canvas'); this.x = canvas.getContext('2d', { alpha: false }); }
      const own = this.g || canvas, gl = this.gl = open(own);
      if (gl) this.init(); else this.x = this.x || canvas.getContext('2d', { alpha: false });
      own.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; });
      own.addEventListener('webglcontextrestored', () => { this.lost = false; this.init(); for (const p of this.plates) if (p.lines) { p.tex = null; this.upload(p); } this.onrestore && this.onrestore(); });
    }
    init() {
      const gl = this.gl, sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(o)); return o; };
      const p = this.p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
      this.u = {}; for (const n of ['uCam', 'uOrg', 'uRes', 'uDpr', 'uT', 'uSoft', 'uScale', 'uGain', 'uMinW', 'uLens', 'uPush', 'uInk']) this.u[n] = gl.getUniformLocation(p, n);
      gl.enable(gl.BLEND); gl.blendEquation(gl.MIN); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST);
    }
    /* opts: ink, inkB, soft, sign (which way it gives under the pointer), minW, space */
    plate(lines, opts) { const p = Object.assign({ ink: '#2e1a5e', soft: .12, sign: 1, minW: 0, gain: 1, org: [0, 0], swell: 0, on: true, alpha: 1 }, opts); p.i = hex(p.ink); p.ib = p.inkB ? hex(p.inkB) : p.i; this.plates.push(p); this.fill(p, lines); return p; }
    fill(p, lines) { p.lines = lines; if (this.gl) this.upload(p); }
    upload(p) { /* the points go into a texture, 1024 to a row */
      const gl = this.gl, rows = Math.max(1, Math.ceil(p.lines.n / 1024)), full = new Float32Array(rows * 1024 * F); full.set(p.lines.data.subarray(0, p.lines.n * F));
      if (!p.tex) p.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, p.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 2048, rows, 0, gl.RGBA, gl.FLOAT, full);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    patch(rect) { const p = { rect, on: true }; this.plates.push(p); return p; }
    drop(p) { const i = this.plates.indexOf(p); if (i >= 0) this.plates.splice(i, 1); if (this.gl && p.tex) { this.gl.deleteTexture(p.tex); p.tex = null; } }
    size(w, h, dpr) { const W = Math.round(w * dpr), H = Math.round(h * dpr); this.w = w; this.h = h; this.dpr = dpr; for (const c of [this.c, this.g]) if (c && (c.width !== W || c.height !== H)) { c.width = W; c.height = H; } }

    /* view(plate) returns null to skip it, one place {s, r, x, y, clip:[y0,y1]} (units to css px on this canvas) or a list of places.
       A plate with a `rect` function is not a plate: it is a patch of clean paper laid down before the next one. */
    draw(view, st, now) {
      if (this.lost) return; if (this.pending && !now) { this.stale = true; return; } /* one picture at a time */ const gl = this.gl; if (!gl) return this.draw2d(view, st);
      const u = this.u, D = this.dpr, H = this.c.height, patch = (r) => { const y0 = Math.max(0, Math.round((r.clip ? Math.max(r.y, r.clip[0]) : r.y) * D)), y1 = Math.min(H, Math.round((r.clip ? Math.min(r.y + r.h, r.clip[1]) : r.y + r.h) * D)), x0 = Math.max(0, Math.round(r.x * D)), x1 = Math.min(this.c.width, Math.round((r.x + r.w) * D)); if (y1 <= y0 || x1 <= x0) return; const c = typeof r.color === 'string' ? hex(r.color) : r.color || this.paper; gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, H - y1, x1 - x0, y1 - y0); gl.clearColor(c[0], c[1], c[2], 1); gl.clear(gl.COLOR_BUFFER_BIT); };
      gl.useProgram(this.p); gl.disable(gl.SCISSOR_TEST); gl.viewport(0, 0, this.c.width, H); gl.clearColor(this.paper[0], this.paper[1], this.paper[2], 1); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.uRes, this.c.width, H); gl.uniform1f(u.uDpr, D);
      const L = st.lens, m = 90; let drawn = 0;
      for (const p of this.plates) {
        if (!p.on) continue; if (p.rect) { const r = p.rect(); if (r) for (const q of Array.isArray(r) ? r : [r]) patch(q); continue; }
        if (p.lines.n < 2) continue; const vs = view(p); if (!vs) continue; let ready = false;
        for (const v of Array.isArray(vs) ? vs : [vs]) {
          const b = p.lines.box, o0 = p.org[0], o1 = p.org[1], cy0 = v.clip ? Math.max(0, v.clip[0]) : 0, cy1 = v.clip ? Math.min(this.h, v.clip[1]) : this.h; if (cy1 <= cy0) continue;
          if (!v.r && ((b[2] + o0) * v.s + v.x < -m || (b[3] + o1) * v.s + v.y < cy0 - m || (b[0] + o0) * v.s + v.x > this.w + m || (b[1] + o1) * v.s + v.y > cy1 + m)) continue;
          const T = p.T !== undefined ? p.T : st.T || 0;
          if (!ready) { ready = true; gl.uniform2f(u.uOrg, o0, o1); gl.uniform1f(u.uT, T); gl.uniform1f(u.uSoft, p.soft); gl.uniform1f(u.uGain, p.gain); gl.uniform1f(u.uMinW, p.minW * D);
            gl.uniform4f(u.uLens, L.x, L.y, L.r, L.bulge * p.sign); gl.uniform4f(u.uPush, L.px, L.py, p.sign, p.swell);
            const k = Math.min(1, Math.max(0, (T - .1) / .8)), I = p.i, J = p.ib; gl.uniform4f(u.uInk, I[0] + (J[0] - I[0]) * k, I[1] + (J[1] - I[1]) * k, I[2] + (J[2] - I[2]) * k, p.alpha); gl.bindTexture(gl.TEXTURE_2D, p.tex); }
          if (v.clip) { gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.round(H - cy1 * D), this.c.width, Math.round((cy1 - cy0) * D)); } else gl.disable(gl.SCISSOR_TEST);
          gl.uniform4f(u.uCam, Math.cos(v.r || 0) * v.s, Math.sin(v.r || 0) * v.s, v.x, v.y); gl.uniform1f(u.uScale, v.s);
          const N = p.lines.n - 1, run = (a, z) => { const n = min(z * PART, N) - a * PART; if (n <= 0) return; gl.drawArrays(gl.TRIANGLES, a * PART * 6, n * 6); drawn += n; };
          if (v.r) { run(0, p.lines.parts.length); continue; } let a = -1; p.lines.parts.forEach((q, i, A) => { const see = (q[2] + o0) * v.s + v.x > -m && (q[0] + o0) * v.s + v.x < this.w + m && (q[3] + o1) * v.s + v.y > cy0 - m && (q[1] + o1) * v.s + v.y < cy1 + m; if (see && a < 0) a = i; if (a >= 0 && (!see || i === A.length - 1)) { run(a, see ? i + 1 : i); a = -1; } });
        }
      }
      gl.disable(gl.SCISSOR_TEST); this.drawn = drawn; if (this.g) this.copy();
    }
    copy() {
      const gl = this.gl, w = this.c.width, h = this.c.height, row = w * 4, b = gl.createBuffer(), n = this.moves;
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, row * h, gl.STREAM_READ); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
      const ready = () => { if (gl.isContextLost()) return; if (gl.clientWaitSync(s, 0, 0) === gl.TIMEOUT_EXPIRED) { setTimeout(ready, 4); return; } gl.deleteSync(s);
        if (n === this.moves && w === this.c.width && h === this.c.height) { const im = this.x.createImageData(w, h), up = new Uint8Array(row * h); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, up); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); for (let y = 0; y < h; y++) im.data.set(up.subarray(y * row, y * row + row), (h - 1 - y) * row); this.x.putImageData(im, 0, 0); }
        gl.deleteBuffer(b); this.pending = false; if (this.stale) { this.stale = false; this.onrestore && this.onrestore(); } }; this.pending = true; setTimeout(ready, 0);
    }
    /* the canvas is about to stand dy css px lower on the paper: what is already printed stays where it was */
    moved(dy) {
      if (!this.g) return; this.moves++; const x = this.x, w = this.c.width, h = this.c.height, d = Math.round(dy * this.dpr); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
      if (Math.abs(d) < h) x.drawImage(this.c, 0, -d); x.fillStyle = `rgb(${this.paper.map(v => v * 255 | 0)})`; if (d > 0) x.fillRect(0, Math.max(0, h - d), w, d); else x.fillRect(0, 0, w, Math.min(h, -d));
    }
    /* No WebGL2: the same lines, drawn once by the 2D canvas. Stands still, stays sharp. */
    draw2d(view, st, ctx, dpr) {
      const x = ctx || this.x; dpr = dpr || this.dpr; if (!x) return; const T = st.T || 0;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.fillStyle = `rgb(${this.paper.map(v => v * 255 | 0)})`; x.fillRect(0, 0, x.canvas.width, x.canvas.height); x.globalCompositeOperation = 'darken'; x.lineCap = 'round';
      const w = x.canvas.width, h = x.canvas.height;
      for (const p of this.plates) {
        if (!p.on) continue;
        if (p.rect) { const r = p.rect(); x.globalCompositeOperation = 'source-over'; if (r) for (const q of Array.isArray(r) ? r : [r]) { const y0 = q.clip ? Math.max(q.y, q.clip[0]) : q.y, y1 = q.clip ? Math.min(q.y + q.h, q.clip[1]) : q.y + q.h; if (y1 > y0) { x.fillStyle = typeof q.color === 'string' ? q.color : `rgb(${this.paper.map(v => v * 255 | 0)})`; x.fillRect(q.x * dpr, y0 * dpr, q.w * dpr, (y1 - y0) * dpr); } } x.globalCompositeOperation = 'darken'; continue; }
        if (p.lines.n < 2) continue; const vs = view(p); if (!vs) continue;
        const t = p.T !== undefined ? p.T : T, end = t > .5, d = p.lines.data, I = end ? p.ib : p.i, o0 = p.org[0], o1 = p.org[1], A = end ? 2 : 0, Wo = end ? 5 : 4; x.strokeStyle = `rgb(${I.map(c => c * 255 | 0)})`;
        for (const v of Array.isArray(vs) ? vs : [vs]) {
          const k = v.s * dpr, vx = v.x * dpr, vy = v.y * dpr; x.save(); if (v.clip) { x.beginPath(); x.rect(0, v.clip[0] * dpr, w, (v.clip[1] - v.clip[0]) * dpr); x.clip(); } let lw = -1; x.beginPath();
          for (let i = 0, n = (p.lines.n - 1) * F; i < n; i += F) { const j = i + F; if (d[j + 7] > .5) continue; const wd = (d[i + Wo] + d[j + Wo]) / 2 * k; if (wd <= .02) continue; const ya = (d[i + A + 1] + o1) * k + vy, yb = (d[j + A + 1] + o1) * k + vy; if (Math.max(ya, yb) < 0 || Math.min(ya, yb) > h) continue;
            const q = Math.max(.25, Math.round(wd * 6) / 6); if (q !== lw) { x.stroke(); x.beginPath(); lw = q; x.lineWidth = q; } x.moveTo((d[i + A] + o0) * k + vx, ya); x.lineTo((d[j + A] + o0) * k + vx + .001, yb); }
          x.stroke(); x.restore();
        }
      }
    }
  }
  window.Pen = Pen; window.zip = zip; window.Press = Press;
})();
