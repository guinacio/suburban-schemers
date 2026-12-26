/* What a lawn hides. Every prop is painted twice: once as colour, once as height (R = height, G = how much soil
   is heaped on it, B = kept clean). The ground shader buries, lights and shadows them from that. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  var PI2 = Math.PI * 2;

  RL.Art = function (w, h, scale) {
    var A = this; A.w = w; A.h = h; A.s = scale;
    function mk() { var c = document.createElement('canvas'); c.width = Math.max(2, Math.round(w * scale)); c.height = Math.max(2, Math.round(h * scale)); return c; }
    A.dec = mk(); A.hgt = mk(); A.c = A.dec.getContext('2d'); A.z = A.hgt.getContext('2d');
    A.c.scale(scale, scale); A.z.scale(scale, scale); A.r = RL.rng(12); A.avoid = [];
  };
  var P = RL.Art.prototype;
  function hv(h, soil, clean) { return 'rgb(' + Math.round(h * 255) + ',' + Math.round((soil || 0) * 255) + ',' + (clean ? 255 : 0) + ')'; }

  P.at = function (x, y, rot, sc, fn) {
    var A = this; [A.c, A.z].forEach(function (k) { k.save(); k.translate(x, y); k.rotate(rot || 0); k.scale(sc || 1, sc || 1); }); fn.call(A); A.c.restore(); A.z.restore();
  };
  /* round-section tube along a path */
  P.tube = function (path, r, col, h, soil) {
    var c = this.c, z = this.z; [c, z].forEach(function (k) { k.lineCap = 'round'; k.lineJoin = 'round'; });
    c.strokeStyle = col; c.lineWidth = r * 2; c.stroke(path);
    for (var i = 0, n = this.fine || 8; i <= n; i++) { var f = i / n; z.strokeStyle = hv(h * (.25 + .75 * Math.sqrt(1 - (1 - f) * (1 - f))), soil); z.lineWidth = r * 2 * Math.max(.05, 1 - f); z.stroke(path); }
  };
  /* flat-topped plate with a rounded edge */
  P.plate = function (path, bevel, col, h, soil, clean) {
    var c = this.c, z = this.z; c.fillStyle = col; c.fill(path);
    z.save(); z.clip(path); z.fillStyle = typeof soil === 'object' && soil ? soil : hv(h, soil, clean); z.fill(path);
    if (!(typeof soil === 'object' && soil)) for (var n = this.fine || 8, i = n; i > 0; i--) { var f = i / (n + 1); z.strokeStyle = hv(h * (.3 + .7 * Math.sqrt(1 - (1 - f) * (1 - f))), soil, clean); z.lineWidth = bevel * 2 * i / n; z.stroke(path); }
    z.restore();
  };
  P.hollow = function (path, h, soil) { this.z.fillStyle = hv(h, soil || 0); this.z.fill(path); };

  /* fine pale roots left behind when the sod is cut */
  P.roots = function (n, x, y, w, h) {                     /* colour only: they lie flat in the soil */
    var c = this.c, r = this.r; c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var px = x + r() * w, py = y + r() * h, a = r() * PI2, L = 7 + r() * r() * 40, b = (r() - .5) * 20, p = new Path2D();
      if (this.avoid.some(function (q) { return px > q.x - 34 && px < q.x + q.w + 34 && py > q.y - 26 && py < q.y + q.h + 26; })) continue;
      p.moveTo(px, py); p.quadraticCurveTo(px + Math.cos(a) * L * .5 - Math.sin(a) * b, py + Math.sin(a) * L * .5 + Math.cos(a) * b, px + Math.cos(a) * L, py + Math.sin(a) * L);
      c.strokeStyle = r() > .86 ? '#4c6426' : 'rgb(' + (150 + r() * 50 | 0) + ',' + (120 + r() * 40 | 0) + ',' + (82 + r() * 30 | 0) + ')';
      var lw = .6 + r() * .9; c.lineWidth = lw; c.stroke(p);
    }
  };
  P.worm = function (x, y, s, rot) {
    this.at(x, y, rot, s, function () {
      var p = new Path2D('M-70 8C-52-26-26-22-10 4S30 34 44 6 76-20 92-6');
      this.tube(p, 6.5, '#b77767', .66, 0); var c = this.c; c.save(); c.setLineDash([1.2, 4]); c.lineCap = 'butt'; c.strokeStyle = 'rgba(90,40,34,.55)'; c.lineWidth = 12; c.stroke(p); c.restore();
      c.lineCap = 'round'; c.strokeStyle = '#d79c88'; c.lineWidth = 13.5; c.stroke(new Path2D('M-8 7L2 17'));
    });
  };
  /* the boy's squirt gun */
  P.gun = function (x, y, s, rot) {
    this.at(x, y, rot, s, function () {
      var c = this.c, z = this.z, col = '#79c7a4', dk = '#3f8f74';
      var grip = new Path2D('M46 6C50 34 60 66 74 96 77 104 71 112 62 112L32 112C24 112 20 106 18 98 10 64 4 40 2 8Z');
      this.plate(grip, 10, col, .72, 0);
      var guard = new Path2D('M-46 10C-46 44-22 54 14 50'); this.tube(guard, 5, col, .5, 0);
      var trig = new Path2D('M-10 8C-6 20-12 28-20 34'); this.tube(trig, 5.5, dk, .55, 0);
      var body = new Path2D('M-128-30L-112-34-104-46-6-46C10-60 52-60 66-46L84-44C94-42 98-34 97-24L94 0C93 10 86 14 76 14L-60 14C-72 14-78 8-84-2L-128-8C-134-10-134-28-128-30Z');
      this.plate(body, 15, col, .86, 0);
      var noz = new Path2D('M-146-26L-126-26-126-12-146-12Z'); this.plate(noz, 4, dk, .62, 0);
      var cap = new Path2D('M60-62L90-62 92-44 58-44Z'); this.plate(cap, 6, '#e9e6d8', .8, 0);
      c.strokeStyle = 'rgba(28,92,72,.55)'; c.lineWidth = 2.6;
      ['M-96-20L-8-20', 'M-96-10L-20-10', 'M22 34L52 34', 'M26 48L56 48', 'M30 62L60 62', 'M34 76L64 76'].forEach(function (d) { var p = new Path2D(d); c.stroke(p); z.strokeStyle = hv(.6); z.lineWidth = 2.6; z.stroke(p); });
      c.fillStyle = 'rgba(190,240,220,.45)'; c.fill(new Path2D('M8-36C24-46 50-44 60-34 62-22 58-10 48-4L14-4C4-12 2-26 8-36Z'));
    });
  };
  /* the dog's collar, with the box that does it */
  P.collar = function (x, y, s, rot) {
    this.at(x, y, rot, s, function () {
      var c = this.c; var p = new Path2D(); p.ellipse(0, 0, 92, 62, 0, 0, PI2);
      this.tube(p, 10, '#26252a', .5, 0); c.save(); c.setLineDash([5, 4]); c.lineWidth = 1.4; c.strokeStyle = '#8d8b92'; c.stroke(p); c.restore();
      var box = new Path2D(); box.roundRect(-38, 40, 76, 46, 9); this.plate(box, 8, '#3a393f', .84, 0, 1);
      var lens = new Path2D(); lens.arc(24, 54, 4.6, 0, PI2); this.plate(lens, 3, '#8dff9e', .9, 0, 1);
      c.fillStyle = '#d8d6cf'; c.font = '700 13px "National Park", sans-serif'; c.textAlign = 'center'; c.fillText('1  2  3', -8, 60); c.fillStyle = '#ff2f87'; c.fillRect(1.5, 66, 12, 3);
      c.fillStyle = '#d8d6cf'; c.font = '600 9px "National Park", sans-serif'; c.fillText('SHOCK', -8, 79);
      var bk = new Path2D(); bk.roundRect(-20, -74, 40, 25, 4); this.plate(bk, 5, '#b9bab4', .72, 0); var hole = new Path2D(); hole.roundRect(-11, -67, 22, 11, 2); this.plate(hole, 1, '#26252a', .5, 0);
    });
  };
  /* a yard sign from the year 2000, mostly still in the yard */
  P.sign = function (x, y, s, rot) {
    this.at(x, y, rot, s, function () {
      var c = this.c, z = this.z, p = new Path2D(), g = z.createLinearGradient(-60, -80, 40, 120); p.rect(-160, -104, 320, 208);
      g.addColorStop(0, hv(.74, 0)); g.addColorStop(.45, hv(.72, .22)); g.addColorStop(.72, hv(.70, .60)); g.addColorStop(1, hv(.6, 1));
      this.plate(p, 3, '#dcdcd2', .7, g);
      c.save(); c.clip(p); c.fillStyle = '#33506f'; c.fillRect(-160, -104, 320, 124); c.fillStyle = '#e6e5da'; c.textAlign = 'center';
      c.font = '400 96px "Dela Gothic One", sans-serif'; c.save(); c.scale(.92, 1); c.fillText('VOTE', 0, 5); c.restore();
      c.fillStyle = '#33506f'; c.font = '800 33px "National Park", sans-serif'; c.fillText('NOVEMBER 7, 2000', 0, 60);
      c.fillStyle = 'rgba(40,40,30,.10)'; for (var i = -160; i < 160; i += 7) c.fillRect(i, -104, 2, 208); c.restore();
    });
  };
  /* stepping stone; the DOM sets the words on it */
  P.stone = function (x, y, w, h, seed, bevel) {
    var r = RL.rng(seed), n = 22, pts = [], i;
    for (i = 0; i < n; i++) { var a = (i + r() * .6) / n * PI2, sx = Math.cos(a), sy = Math.sin(a), k = Math.pow(Math.pow(Math.abs(sx), 5) + Math.pow(Math.abs(sy), 5), -1 / 5); pts.push([x + sx * k * w / 2 * (.975 + r() * .03), y + sy * k * h / 2 * (.955 + r() * .05)]); }
    var p = new Path2D(), m = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, s = m(pts[n - 1], pts[0]); p.moveTo(s[0], s[1]);
    for (i = 0; i < n; i++) { var e = m(pts[i], pts[(i + 1) % n]); p.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]); }
    var v = 134 + r() * 16 | 0; this.plate(p, bevel || 15, 'rgb(' + (v - 2) + ',' + (v + 2) + ',' + (v - 3) + ')', .84, 0, 1);
  };
  /* a crack down a stone: the client is recovering, the stone is not */
  P.crack = function (x, y, w, h, t) {
    var r = RL.rng(8), p = new Path2D(), n = 13, q = [], i; for (i = 0; i <= n; i++) q.push([x + (r() - .5) * w + Math.sin(i * .7) * w * .5, y + h * i / n]);
    p.moveTo(q[0][0], q[0][1]); q.forEach(function (v) { p.lineTo(v[0], v[1]); }); for (i = n; i >= 0; i--) p.lineTo(q[i][0] + t * (.35 + 1.1 * r()), q[i][1] + (r() - .5) * t); p.closePath();
    this.c.fillStyle = '#2b2119'; this.c.fill(p); this.hollow(p, .30, 0);
  };
  P.tubeRect = function (x, y, r, h) {
    var c = this.c, z = this.z; c.fillStyle = '#dadcd3'; c.fillRect(x - r, y, r * 2, h);
    for (var i = 0; i <= 8; i++) { var f = i / 8; z.fillStyle = hv(.3 + .7 * Math.sqrt(1 - (1 - f) * (1 - f)), 0, 1); var w = r * Math.max(.05, 1 - f); z.fillRect(x - w, y, w * 2, h); }
  };
  /* PVC through a list of points, with fittings at the corners */
  P.pipe = function (pts, r, cap) {
    var p = new Path2D(), i, A = this; p.moveTo(pts[0][0], pts[0][1]);
    function reach(i) { return Math.min(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])) / 2; }
    for (i = 1; i < pts.length - 1; i++) p.arcTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], Math.min(r * 2.1, reach(i)));
    p.lineTo(pts[i][0], pts[i][1]); A.tube(p, r, '#c4c8bd', .9, 0);
    function u(a, b) { var d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }
    for (i = 1; i < pts.length - 1; i++) {
      var a = u(pts[i], pts[i - 1]), b = u(pts[i], pts[i + 1]), q = new Path2D(), k = Math.min(r * 3.1, reach(i)), R = Math.min(r * 2.1, k * .95); q.moveTo(pts[i][0] + a[0] * k, pts[i][1] + a[1] * k); q.arcTo(pts[i][0], pts[i][1], pts[i][0] + b[0] * k, pts[i][1] + b[1] * k, R); q.lineTo(pts[i][0] + b[0] * k, pts[i][1] + b[1] * k);
      A.c.lineCap = A.z.lineCap = 'butt'; A.c.strokeStyle = '#d9dcd2'; A.c.lineWidth = r * 2.7; A.c.stroke(q);
      for (var f = 0; f <= 6; f++) { A.z.strokeStyle = hv(1 * (.3 + .7 * Math.sqrt(1 - Math.pow(1 - f / 6, 2)))); A.z.lineWidth = r * 2.7 * Math.max(.06, 1 - f / 6); A.z.stroke(q); }
      [a, b].forEach(function (d) { var x = pts[i][0] + d[0] * k, y = pts[i][1] + d[1] * k, t = new Path2D(); t.moveTo(x - d[1] * r * 1.3, y + d[0] * r * 1.3); t.lineTo(x + d[1] * r * 1.3, y - d[0] * r * 1.3); A.c.strokeStyle = 'rgba(96,70,140,.55)'; A.c.lineWidth = 4; A.c.stroke(t); });
    }
    if (cap) { var e = pts[pts.length - 1], h = new Path2D(); h.arc(e[0], e[1], r * .72, 0, PI2); A.plate(h, 2, '#17110c', .6, 0, 1); }
  };
})(window.RL);
