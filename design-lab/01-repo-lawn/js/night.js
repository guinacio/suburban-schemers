/* Scene B: two in the morning. Four lawns, twelve squares, one yard. Then the light comes up. */
window.RL = window.RL || {};
(function (RL) {
  'use strict';
  var doc = document, $ = function (id) { return doc.getElementById(id); };
  var KINDS = ['putting', 'fussy', 'plastic', 'grave'];
  /* height, width, untidiness, clumping / stripe width, stripe strength / gloss */
  var GRASS = {
    putting: { bl: [8.5, 1.9, .16, .18], st: [.8, .6, 34, .55], gloss: .08 },
    fussy: { bl: [17, 2.5, .12, .12], st: [0, 1, 30, .95], gloss: .10 },
    plastic: { bl: [14, 3.7, .30, .10], st: [1, 0, 900, .55], gloss: .42 },
    grave: { bl: [30, 2.6, .95, 1.2], st: [.5, .8, 200, .15], gloss: .04 }
  };
  var SAY = {
    putting: ['He putts.', 'He will suspect moles.', 'He will suspect more moles.', 'The course is closed.'],
    fussy: ['He uses scissors.', 'He will notice.', 'He will notice twice.', 'He will need to sit down.'],
    plastic: ['Plastic. The price is still on.', 'It did not feel a thing.', 'It still has not.', 'It is as healthy as ever.'],
    grave: ['We are sorry about this one.', 'Sorry.', 'So sorry.', 'Dick has apologised to God. So have we.']
  };
  var NAME = { putting: 'the putting green', fussy: 'the perfect lawn', plastic: 'the plastic lawn', grave: 'the graveyard' };
  /* Which square goes where when nobody has an opinion (id = plot * 3 + j). No grass sits next to itself, and the
     four squares with something in them (j = 0) go in the band between the two words, so the words stay readable. */
  var WIDE = [4, 7, 10, 1, 0, 9, 3, 6, 8, 2, 11, 5], TALL = [7, 10, 4, 0, 3, 1, 11, 6, 9, 5, 2, 8];

  RL.Night = function (E, L, wants) {                      /* E may be null: then this only knows where things go */
    var N = this; N.E = E; N.L = L; N.wants = wants; N.state = 'dark'; N.torch = { x: 0, y: 0, tx: 0, ty: 0, on: 0, set: false }; if (E) { N.water = new RL.Crumbs(E, 900); N.crumbs = new RL.Crumbs(E, 420); }
    N.stage = $('stage-b'); N.sec = $('night'); N.done = 0; N.wet = 0; N.sprinkle = -1; N.sods = []; N.build();
  };
  var P = RL.Night.prototype;

  P.build = function () {
    var N = this, i = 0;
    N.plots = KINDS.map(function (k) { var el = doc.querySelector('[data-plot=' + k + ']'); return { kind: k, el: el, cap: el.querySelector('p'), say: el.querySelector('span'), taken: 0 }; });
    KINDS.forEach(function (k, p) {
      for (var j = 0; j < 3; j++) (function (id) {
        var b = doc.createElement('button'); b.type = 'button'; b.className = 'sod'; b.setAttribute('aria-label', 'Cut a square from ' + NAME[k]); b.tabIndex = id ? -1 : 0;
        N.plots[p].el.appendChild(b);
        var s = { id: id, kind: k, plot: p, j: j, el: b, x: 0, y: 0, z: 0, rot: 0, tx: 0, ty: 0, st: 'home', slot: -1, r: RL.rng(id * 91 + 5) };
        s.jx = (s.r() - .5) * 2; s.jy = (s.r() - .5) * 2; s.jr = (s.r() - .5) * .062; N.sods.push(s);
        b.addEventListener('pointerdown', function (e) { N.grab(s, e); });
        b.addEventListener('click', function (e) { if (e.detail === 0) N.send(s, -1, true); });
        b.addEventListener('focus', function () { N.look(s.hx, s.hy); N.roam(s); if (b.matches(':focus-visible')) N.pin(); });
        b.addEventListener('keydown', function (e) { N.keys(s, e); });
      })(i++);
    });
    N.stage.addEventListener('pointermove', function (e) { var r = N.stage.getBoundingClientRect(); N.look(e.clientX - r.left, e.clientY - r.top); if (N.held) N.drag(e.clientX - r.left, e.clientY - r.top); }, { passive: true });
    N.stage.addEventListener('pointerdown', function (e) { var r = N.stage.getBoundingClientRect(); N.look(e.clientX - r.left, e.clientY - r.top); }, { passive: true });
    addEventListener('pointerup', function () { if (N.held) N.drop(); });
    addEventListener('pointercancel', function () { if (N.held) { var s = N.held; N.held = null; s.st = 'back'; s.t = 0; N.from(s); N.wants(); } });
  };

  /* ---------- plan of the street ---------- */
  P.plan = function (W, H) {
    var N = this, tall = W <= 760 || W / H < .8, S = N.L.S; N.W = W; N.H = H; N.tall = tall;
    var c = N.c = tall ? Math.min(W * .166, H * (W > 760 ? .095 : .081)) : Math.min(W * .132, H * .212), gx = tall ? 3 : 4, gy = tall ? 4 : 3;
    N.gx = gx; N.gw = gx * c; N.gh = gy * c; N.x0 = W / 2 - N.gw / 2; N.y0 = (tall ? H * .548 : H * .525) - N.gh / 2; N.cy = N.y0 + N.gh / 2;
    N.zoom = Math.min((tall ? .95 : .80) * W / N.gw, (tall ? .8 : .86) * H / N.gh);
    N.S = (tall ? .60 : .74 * S);
    var lx = tall ? N.x0 - 13 : N.x0 - Math.min(40, W * .021), TAG = 88, half = 3 * (c + 1) + TAG + 20, mid = (tall ? N.cy : H / 2), g = tall ? 6 : 12, top = tall ? mid - half : -30, bot = tall ? mid + half : H + 30;
    N.areas = [[-20, top, lx, mid - g], [W - lx, top, W + 20, mid - g], [-20, mid + g, lx, bot], [W - lx, mid + g, W + 20, bot]];
    /* three squares each; the words take the fourth corner */
    var skip = [3, 2, 1, 0];
    N.plots.forEach(function (p, i) {
      var a = N.areas[i], ax = Math.max(0, a[0]), aw = Math.min(W, a[2]) - ax, ay = Math.max(0, a[1]), ah = Math.min(H, a[3]) - ay, k = 0, cells = [];
      if (tall) { var up = i < 2, ty = up ? a[1] + TAG + 8 : a[1] + 7; for (k = 0; k < 3; k++) cells.push([ax + aw / 2, ty + c / 2 + k * (c + 1)]); p.capAt = [ax + (i % 2 ? 5 : 4), up ? a[1] + 6 : ty + 3 * (c + 1) + 5, Math.min(aw - 9, 176)]; }
      else {
        /* the inner column stands clear of the yard; the outer one may run off the edge of the window */
        var hem = Math.min(c * .1, Math.max(6, (aw - 2 * c) / 2)), left = i % 2 === 0, by = i < 2 ? a[3] - 2 * c - hem : a[1] + hem;
        for (var q = 0; q < 4; q++) {
          var inner = (q % 2 === 1) === left, cx = left ? a[2] - hem - (inner ? .5 : 1.5) * c - (inner ? 0 : 2) : a[0] + hem + (inner ? .5 : 1.5) * c + (inner ? 0 : 2), cy = by + (q >> 1) * (c + 2) + c / 2;
          if (q === skip[i]) p.capAt = [cx - c * .47, cy - c * .47, c * .94]; else if (inner) cells.unshift([cx, cy]); else cells.push([cx, cy]);          /* the one with something in it goes where it can be seen */
        }
      }
      p.cap.style.cssText = 'left:' + p.capAt[0] + 'px;top:' + p.capAt[1] + 'px;width:' + p.capAt[2] + 'px'; p.cells = cells; p.mid = [p.capAt[0] + p.capAt[2] / 2, p.capAt[1] + 30];
    });
    N.sods.forEach(function (s) {
      var q = N.plots[s.plot].cells[s.j]; s.hx = q[0]; s.hy = q[1]; s.el.style.cssText = 'left:' + (q[0] - c / 2) + 'px;top:' + (q[1] - c / 2) + 'px;width:' + c + 'px;height:' + c + 'px';
      if (s.st === 'home') { s.x = s.hx; s.y = s.hy; } else if (s.slot >= 0) { var t = N.slotAt(s.slot, s); s.x = t[0]; s.y = t[1]; s.st = 'laid'; s.z = 0; }
    });
    N.stage.classList.toggle('tall', tall); N.stage.style.setProperty('--c', c + 'px'); N.stage.style.setProperty('--gridh', N.gh + 'px'); N.stage.style.setProperty('--gridy', N.y0 + 'px'); N.stage.style.setProperty('--gridw', N.gw + 'px'); N.stage.style.setProperty('--top', (tall ? top : N.y0) + 'px');
    if (!N.torch.set) { N.torch.tx = N.torch.x = N.sods[0].hx + c * .3; N.torch.ty = N.torch.y = N.sods[0].hy + c * .2; }
    if (!N.sheet) N.sprites();
  };
  /* the two words, as they will be mown across the squares */
  P.words = function (scale) { var N = this, t = N.tall; return RL.words(N.gw, N.gh, ['NICE', 'LAWN'], scale, { x: N.gw * .012, y: N.gh * .03, w: N.gw * .976, h: N.gh * .94, gap: N.gh * .06, sp: N.gw * (t ? .035 : .045) }); };

  P.layout = function (W, H, density, px, keep) {
    var N = this, E = N.E, gl = E.gl, c, tall; N.plan(W, H); c = N.c; tall = N.tall; N.thick = Math.pow(density, -.42) * 1.12;

    /* blades: one shared patch for the squares (random order, so any prefix is an even lawn), one field per neighbour */
    var r = RL.rng(17), gS = 3.25 * N.S / N.zoom / Math.sqrt(density), n = N.n = Math.min(12000, Math.round(c * c / (gS * gS))), pos = new Float32Array(n * 2), rnd = new Uint8Array(n * 4), i;
    var k = Math.ceil(Math.sqrt(n)), order = []; for (i = 0; i < n; i++) order.push(i); for (i = n - 1; i > 0; i--) { var o = r() * (i + 1) | 0, t = order[i]; order[i] = order[o]; order[o] = t; }
    for (i = 0; i < n; i++) { var q = order[i]; pos[i * 2] = (q % k + r()) / k; pos[i * 2 + 1] = ((q / k | 0) + r()) / Math.ceil(n / k); }
    for (i = 0; i < n * 4; i++) rnd[i] = r() * 256;
    E.freeField(N.f); N.f = E.field(pos, rnd);
    (N.fs || []).forEach(function (f) { E.freeField(f); });
    N.fs = N.areas.map(function (a, i) {
      var g = 3.25 * N.S * (KINDS[i] === 'grave' ? 1.45 : 1.2) / Math.sqrt(density), sc = RL.scatter(a[0], a[1], a[2], a[3], g, 0, 60 + i), p2 = [], r2 = [], m = 0, h = c / 2, cells = N.plots[i].cells;
      for (var j = 0; j < sc.pos.length / 2; j++) {
        var x = sc.pos[j * 2], y = sc.pos[j * 2 + 1], hit = false;
        for (var q = 0; q < 3; q++) if (Math.abs(x - cells[q][0]) < h && Math.abs(y - cells[q][1]) < h) { hit = true; break; }
        if (hit) continue; p2.push(x, y); for (q = 0; q < 4; q++) r2.push(sc.rnd[j * 4 + q]); m++;
      }
      return E.field(new Float32Array(p2), new Uint8Array(r2));
    });
    /* flowers on the graveyard's first square */
    E.freeField(N.fl); var pl = new RL.Planter(8), F = 34 * N.S;
    for (i = 0; i < 7; i++) { var fx = .13 + (i % 4) * .05 + pl.rand() * .03, fy = .62 + (i >> 2) * .06 + pl.rand() * .03; for (var w = 0; w < 26; w++) pl.blade(fx, fy, i % 3 === 1 ? 4 : 5, w * 2.4, .3 + pl.rand() * .65, 7 + pl.rand() * 4); for (w = 0; w < 3; w++) pl.blade(fx, fy, 6, 2.2 + pl.rand() * .7, .9, 26); }
    N.fl = pl.field(E);
    if (N.mask) gl.deleteTexture(N.mask);
    N.mask = RL.texture(gl, { canvas: N.words(1000 / Math.max(N.gw, N.gh)), mips: true });
    if (!N.atlasT) N.atlasT = RL.texture(gl, { canvas: N.sheet, mips: true });
    N.px = px; if (!keep && N.gr) { E.freeGround(N.gr); N.gr = null; }
    N.length(); N.stale = true;
  };
  P.slotAt = function (i, s) { var N = this, c = N.c; return [N.x0 + (i % N.gx + .5) * c + s.jx * c * .013, N.y0 + ((i / N.gx | 0) + .5) * c + s.jy * c * .013]; };

  /* bare soil, the raked NICE, and Dick's string lines */
  P.ground = function () {
    var N = this, W = N.W, H = N.H, sc = Math.min(N.px * N.zoom * .9, Math.sqrt(3.4e6 / (W * H))), a = new RL.Art(W, H, Math.min(sc, 2)), c = N.c, x, y, k = a.c, gl = N.E.gl;
    /* thatch under the neighbours' grass, except where a square will come up */
    k.fillStyle = '#1a3312'; N.areas.forEach(function (q, i) { k.fillStyle = ['#23512a', '#12330f', '#0b5a34', '#3a4419'][i]; var h = c / 2; k.save(); k.beginPath(); k.rect(q[0], q[1], q[2] - q[0], q[3] - q[1]); N.plots[i].cells.forEach(function (e) { k.rect(e[0] - h + 1, e[1] - h + 1, c - 2, c - 2); }); k.clip('evenodd'); k.fillRect(q[0], q[1], q[2] - q[0], q[3] - q[1]); k.restore(); });
    a.avoid = N.areas.map(function (q) { return { x: q[0], y: q[1], w: q[2] - q[0], h: q[3] - q[1] }; }); a.roots(W * H / 9000, 0, 0, W, H);
    k.strokeStyle = 'rgba(240,238,226,.92)'; k.lineWidth = Math.max(1.1, c * .012); k.setLineDash([c * .05, c * .018]);
    for (x = 0; x <= N.gx; x++) { k.beginPath(); k.moveTo(N.x0 + x * c, N.y0 - 5); k.lineTo(N.x0 + x * c, N.y0 + N.gh + 5); k.stroke(); }
    for (y = 0; y <= 12 / N.gx; y++) { k.beginPath(); k.moveTo(N.x0 - 5, N.y0 + y * c); k.lineTo(N.x0 + N.gw + 5, N.y0 + y * c); k.stroke(); }
    var rk = RL.texture(gl, { canvas: RL.words(N.gw, N.gh, ['NICE', ''], 900 / N.gw, { x: 0, y: N.gh * .02, w: N.gw, h: N.gh * .96, gap: N.gh * .06, sp: N.gw * .05 }) });
    if (N.gr) N.E.freeGround(N.gr);
    N.gr = N.E.bake([0, 0, W, H], { scale: sc, S: N.S * .62, sun: RL.norm([-.62, -.50, .50]), dec: a.dec, hgt: a.hgt, rake: rk, rakeRect: [N.x0, N.y0, N.gw, N.gh], rakeDir: [.72, .69] });
    gl.deleteTexture(rk);
  };

  /* flag, cup, price tag, polite sign, flat gravestone */
  P.sprites = function () {
    var c = doc.createElement('canvas'), k; c.width = 1024; c.height = 512; k = c.getContext('2d'); k.textAlign = 'center'; k.textBaseline = 'alphabetic';
    var A = this.atlas = {};
    /* flag 0,0 200x400 */
    A.flag = [0, 0, 200, 400]; k.fillStyle = '#e9ece4'; k.fillRect(24, 10, 8, 388); k.fillStyle = '#9ba198'; k.fillRect(30, 10, 3, 388);
    k.fillStyle = '#ff2f87'; k.beginPath(); k.moveTo(32, 12); k.bezierCurveTo(80, -4, 110, 40, 190, 34); k.lineTo(184, 120); k.bezierCurveTo(120, 128, 90, 96, 32, 122); k.fill(); k.fillStyle = '#fff'; k.font = '400 74px "Dela Gothic One"'; k.fillText('9', 104, 96);
    /* cup */
    A.cup = [210, 0, 120, 120]; k.fillStyle = '#e8eae2'; k.beginPath(); k.arc(270, 60, 56, 0, 7); k.fill(); k.fillStyle = '#0b0f0a'; k.beginPath(); k.arc(270, 62, 47, 0, 7); k.fill();
    /* price tag */
    A.tag = [340, 0, 300, 170]; k.fillStyle = '#f6f5ee'; k.beginPath(); k.moveTo(344, 85); k.lineTo(392, 6); k.lineTo(634, 6); k.lineTo(634, 164); k.lineTo(392, 164); k.closePath(); k.fill();
    k.fillStyle = '#1c1d18'; k.beginPath(); k.arc(376, 85, 12, 0, 7); k.lineWidth = 4; k.strokeStyle = '#8d8f86'; k.stroke(); k.fillStyle = '#2f5a3c'; k.fill(); k.fillStyle = '#1c1d18'; k.font = '800 76px "National Park"'; k.fillText('$4.99', 515, 92); k.font = '700 30px "National Park"'; k.fillText('PER SQUARE', 515, 136);
    /* sign */
    A.sign = [650, 0, 250, 260]; k.fillStyle = '#c9b48b'; k.fillRect(765, 120, 20, 140); k.fillStyle = '#f7f6f0'; k.fillRect(652, 4, 246, 128); k.fillStyle = '#1c1d18'; k.font = '800 44px "National Park"'; k.fillText('KEEP OFF', 775, 58); k.font = '700 34px "National Park"'; k.fillText('thank you', 775, 104);
    /* stone */
    A.stone = [210, 270, 440, 230]; var g = k.createLinearGradient(210, 270, 650, 500); g.addColorStop(0, '#b9bab3'); g.addColorStop(1, '#96988f'); k.fillStyle = g; k.fillRect(210, 270, 440, 230); k.strokeStyle = '#7b7d74'; k.lineWidth = 7; k.strokeRect(226, 286, 440, 198);
    k.fillStyle = '#3c3e38'; k.textAlign = 'left'; k.font = '400 88px "Dela Gothic One"'; k.fillText('BELOVED', 250, 385); k.font = '700 40px "National Park"'; k.fillText('and undisturbed', 254, 448);
    this.sheet = c;
  };

  /* ---------- how long the section is: it closes up as soon as the yard is full ---------- */
  P.length = function () {
    var N = this; N.t0 = .42; N.per = .19; var end = N.t0 + 12 * N.per + .15;
    N.dawn = N.doneAt === undefined ? end : Math.min(end, N.doneAt + .22);
    var h = Math.round((N.dawn + 1.95 + 1) * N.H) + 'px'; if (N.sec.style.height !== h) N.sec.style.height = h;
  };

  /* ---------- hands ---------- */
  P.look = function (x, y) { this.torch.follow = null; this.torch.tx = x; this.torch.ty = y; this.torch.set = true; this.torch.busy = 0; this.wants(); };
  P.empty = function () { var used = {}, out = []; this.sods.forEach(function (s) { if (s.slot >= 0) used[s.slot] = 1; }); for (var i = 0; i < 12; i++) if (!used[i]) out.push(i); return out; };
  P.from = function (s) { s.fx = s.x; s.fy = s.y; s.fz = s.z; s.fr = s.rot; s.t = 0; };
  P.grab = function (s, e) {
    if (s.st !== 'home' || this.state !== 'work' || (e.button && e.button > 0)) return; var N = this, r = N.stage.getBoundingClientRect();
    N.held = s; s.st = 'held'; s.t = 0; s.px = e.clientX - r.left; s.py = e.clientY - r.top; s.sx = s.px; s.sy = s.py; s.ox = s.x - s.px; s.oy = s.y - s.py; N.dust(s.x, s.y, 14); N.wants();
  };
  P.drag = function (x, y) { this.held.px = x; this.held.py = y; };
  P.drop = function () {
    var s = this.held, N = this; N.held = null; if (Math.hypot(s.px - s.sx, s.py - s.sy) < 12) { s.st = 'home'; N.send(s, -1); return; }
    var best = -1, bd = 1e9; N.empty().forEach(function (i) { var q = N.slotAt(i, s), d = Math.hypot(q[0] - s.x, q[1] - s.y); if (d < bd) { bd = d; best = i; } });
    s.st = 'home'; N.send(s, best);
  };
  P.send = function (s, slot, key) {
    var N = this; if (s.st !== 'home' || this.state !== 'work' && this.state !== 'dawn') return;
    if (slot < 0) { var free = N.empty(); slot = (N.tall ? TALL : WIDE).indexOf(s.id); if (free.indexOf(slot) < 0) slot = free[0]; }
    s.slot = slot; s.quarter = turned(s);
    N.torch.follow = s; N.torch.hold = true; N.from(s); s.st = 'fly'; s.el.disabled = true; N.done++; N.dust(s.x, s.y, 12);
    var p = N.plots[s.plot]; p.taken++; p.say.textContent = SAY[p.kind][p.taken];
    var left = 12 - N.done; $('count').textContent = left > 1 ? left + ' squares to go.' : left ? 'One more.' : 'That is all of them.';
    if (!left) { doc.querySelector('.lazy').textContent = 'It will be light soon. Do keep scrolling.'; N.doneAt = N.at; N.length(); }
    if (N.done === 7) N.sprinkle = 0;
    if (key) { var nx = N.near(s); if (nx) { N.roam(nx); nx.el.focus({ preventScroll: true }); } else { $('tally').tabIndex = -1; $('tally').focus({ preventScroll: true }); } } else if (s.el.tabIndex === 0) { var o = N.near(s); if (o) N.roam(o); }
    N.wants();
  };
  function turned(s) { return (s.id * 7 + s.slot) % 4 === 1 && s.j ? Math.PI / 2 : 0; }
  /* a photograph instead of an evening: n squares already laid */
  P.pose = function (n) {
    var N = this, pat = N.tall ? TALL : WIDE; N.done = n; N.plots.forEach(function (p) { p.taken = 0; });
    N.sods.forEach(function (s) {
      var i = pat.indexOf(s.id), q; s.slot = -1; s.st = 'home'; s.x = s.hx; s.y = s.hy; s.z = s.rot = 0; if (i >= n) return;
      s.slot = i; q = N.slotAt(i, s); s.st = 'laid'; s.x = q[0]; s.y = q[1]; s.rot = s.jr + turned(s); N.plots[s.plot].taken++;
    });
    N.plots.forEach(function (p) { p.say.textContent = SAY[p.kind][p.taken]; });
    $('count').textContent = (12 - n) + ' squares to go.';
  };
  P.near = function (s) { var b = null, d = 1e9; this.sods.forEach(function (o) { if (o !== s && o.st === 'home') { var q = Math.hypot(o.hx - s.hx, o.hy - s.hy); if (q < d) { d = q; b = o; } } }); return b; };
  P.roam = function (s) { this.sods.forEach(function (o) { o.el.tabIndex = o === s ? 0 : -1; }); };
  /* arriving by keyboard: stand in the middle of the scene, not at its edge */
  P.pin = function () { var N = this; requestAnimationFrame(function () { var y = N.sec.offsetTop; if (scrollY < y) scrollTo(0, y + 2); }); };
  P.keys = function (s, e) {
    var v = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (!v) return; e.preventDefault(); var b = null, d = 1e9;
    this.sods.forEach(function (o) { if (o === s || o.st !== 'home') return; var x = o.hx - s.hx, y = o.hy - s.hy, al = x * v[0] + y * v[1], ac = Math.abs(x * v[1]) + Math.abs(y * v[0]); if (al < 8) return; var q = al + ac * 2.2; if (q < d) { d = q; b = o; } });
    if (b) b.el.focus({ preventScroll: true });
  };
  P.dust = function (x, y, n) { var N = this, r = N.crumbs.r, h = N.c / 2; for (var i = 0; i < n; i++) { var e = r() * 4 | 0, u = (r() * 2 - 1) * h, sx = e < 2 ? u : (e === 2 ? -h : h), sy = e < 2 ? (e ? h : -h) : u; N.crumbs.emit(x + sx, y + sy, 2, sx * (.4 + r()), sy * (.4 + r()), 60 + r() * 170, (1.2 + r() * r() * 4.5) * N.S * 1.4); } };

  /* ---------- time ---------- */
  P.away = function () { };
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  P.frame = function (dt, t, now) {
    var N = this, busy = false, T = N.torch, W = N.W, H = N.H, c = N.c, i; N.at = Math.max(0, t);
    /* once the van has gone, somebody turns a torch on */
    if (t < -.6) T.on = 0;
    var wantOn = t > -.12 ? 1 : 0; if (N.state === 'dark' && t > -.12) N.state = 'work';
    if (T.on !== wantOn) { T.on += (wantOn - T.on) * Math.min(1, dt * 7); if (Math.abs(T.on - wantOn) < .01) T.on = wantOn; busy = true; }
    /* readers who only scroll: Dick manages */
    var due = Math.min(12, Math.floor((t - N.t0) / N.per) + 1);
    if (N.done < due && !N.held) {
      N.wait = (N.wait || 0) - dt; busy = true;
      if (N.wait <= 0) { var pat = N.tall ? TALL : WIDE, slot = N.empty()[0], s = N.sods.filter(function (o) { return o.st === 'home' && o.id === pat[slot]; })[0] || N.sods.filter(function (o) { return o.st === 'home'; })[0]; if (s) { N.send(s, slot); N.wait = due - N.done > 2 ? .05 : .16; } }
    }
    var k = RL.clamp((t - N.dawn) / .85, 0, 1), day = N.day = RL.smooth(0, 1, k), zk = RL.smooth(.12, 1, k), mow = N.mow = RL.clamp((t - N.dawn - .80) / .72, 0, 1);
    if (k > 0 && N.state === 'work') N.state = 'dawn'; if (k <= 0 && N.state === 'dawn') N.state = 'work';
    $('dark').classList.toggle('gone', k > .16);
    N.z = 1 + (N.zoom - 1) * zk;

    /* squares */
    var fly = new Float32Array(8), nf = 0;
    N.sods.forEach(function (s) {
      if (s.st === 'held') {
        s.t += dt; var gx = s.px + s.ox, gy = s.py + s.oy - 10, q = 1 - Math.exp(-dt * 16), vx = (gx - s.x) * q; s.x += vx; s.y += (gy - s.y) * q; s.z += (c * .34 - s.z) * (1 - Math.exp(-dt * 14)); s.rot += (RL.clamp(vx * .02, -.16, .16) - s.rot) * .2; busy = true;
      } else if (s.st === 'fly' || s.st === 'back') {
        s.t += dt / (s.st === 'back' ? .3 : .46); var e = ease(Math.min(1, s.t)), to = s.st === 'back' ? [s.hx, s.hy] : N.slotAt(s.slot, s), tr = s.st === 'back' ? 0 : s.jr + s.quarter;
        s.x = RL.mix(s.fx, to[0], e); s.y = RL.mix(s.fy, to[1], e); s.rot = RL.mix(s.fr, tr, e); s.z = s.fz * (1 - e) + Math.sin(Math.PI * Math.min(1, s.t)) * c * .62; busy = true;
        if (s.t >= 1) { s.x = to[0]; s.y = to[1]; s.z = 0; s.rot = tr; if (s.st === 'fly') { s.st = 'laid'; s.sq = 1; N.dust(s.x, s.y, 16); } else s.st = 'home'; }
      }
      if (s.sq > 0) { s.sq = Math.max(0, s.sq - dt * 5); busy = true; }
      if (s.z > .5 && nf < 2) { fly.set([s.x + s.z * .30, s.y + s.z * .34, c * .5, RL.clamp(s.z / c, .02, 1)], nf * 4); nf++; }
    });
    N.fly = fly;
    if (T.follow) { T.tx = T.follow.x; T.ty = T.follow.y; if (N.done === 12 && T.follow.st === 'laid') { T.tx = W / 2; T.ty = N.cy; } }
    var fx = T.tx - T.x, fy = T.ty - T.y; if (Math.abs(fx) + Math.abs(fy) > .4) { var f = 1 - Math.exp(-dt * 13); T.x += fx * f; T.y += fy * f; busy = true; }

    /* 2:15, the sprinklers */
    if (N.sprinkle >= 0 && N.sprinkle < 7 && k < .5) {
      if (N.sprinkle === 0) $('ask').innerHTML = 'That is the sprinklers at number 11. The Harpers had been washing in them. We did not like to say.';
      N.sprinkle += dt; busy = true; var a = N.areas[1], hx = (Math.max(0, a[0]) + Math.min(W, a[2])) / 2, hy = (Math.max(0, a[1]) + a[3]) / 2, r = N.water.r;
      if (N.sprinkle < 5.6) for (i = 0; i < 9; i++) { var an = N.sprinkle * 2.1 + (i % 3) * 2.094 + r() * .10, v = (.55 + r() * .75) * c * 1.75; N.water.emit(hx, hy, 6, Math.cos(an) * v, Math.sin(an) * v, 330 * N.S * (1.1 + r() * .35), (1.1 + r() * 1.5) * Math.max(1, N.S * 1.3)); }
      N.wet = Math.min(1, N.wet + dt * .4);
    }
    if (N.water.step(dt, 700)) busy = true; if (N.crumbs.step(dt, 1100)) busy = true;
    /* the mower: unseen, but it throws */
    if (mow > 0 && mow < 1 && N.lastMow !== undefined && Math.abs(mow - N.lastMow) > .0005) { var mx = N.x0 + mow * N.gw, rr = N.crumbs.r; for (i = 0; i < 6; i++) { N.crumbs.emit(mx + rr() * 6, N.y0 + rr() * N.gh, 8, 20 + rr() * 90, (rr() - .5) * 60, 60 + rr() * 120, (1 + rr() * 1.6) * N.S); N.crumbs.d[(N.crumbs.i + N.crumbs.N - 1) % N.crumbs.N * 5 + 4] = .9; } busy = true; }
    N.lastMow = mow;
    /* the plant tags catch the light when the torch comes by */
    N.plots.forEach(function (p) { var l = Math.round(T.on * 20 * Math.exp(-Math.pow(Math.hypot(T.x - p.mid[0], T.y - p.mid[1]) / (N.tall ? 90 : 1.15 * c), 2))) / 20; if (l !== p.lit) { p.lit = l; p.cap.style.setProperty('--lit', l); } });
    /* nothing has moved since the last picture: the browser can slide that one up the window by itself */
    var sig = [day, N.z, mow, T.on, T.x, T.y].join(); if (busy || N.stale || sig !== N.sig) N.draw(); N.sig = sig; N.stale = false; return busy;
  };

  /* ---------- light ---------- */
  function mix3(a, b, t) { return [RL.mix(a[0], b[0], t), RL.mix(a[1], b[1], t), RL.mix(a[2], b[2], t)]; }
  P.uniforms = function () {
    var N = this, W = N.W, H = N.H, d = N.day || 0, z = N.z || 1, T = N.torch, D = 3300 * Math.max(N.S, .5) / z;
    var cy = RL.mix(H / 2, N.cy, RL.clamp((z - 1) / (N.zoom - 1 || 1), 0, 1));
    return {
      uView: [W, H], uCam: [W / 2, cy, z], uEye: [W / 2, cy + D * .5, D], uNoise: N.E.noise, uMask: N.mask, uMaskR: [N.x0, N.y0, N.gw, N.gh], uS: N.S / z, uThick: N.thick, uPx: N.E.px,
      uSun: RL.norm(d < .02 ? [.35, -.55, .75] : [-.62, -.50, .50]), uSunC: d < .02 ? [.105, .170, .205] : mix3([.0, .0, .0], [2.75, 2.42, 1.90], RL.smooth(.1, 1, d)), uSky: mix3([.040, .072, .086], [.27, .38, .50], RL.smooth(0, .9, d)),
      uTorch: [T.x, T.y, (N.tall ? 92 : 205 * Math.max(.8, N.L.S)), 2.5 * T.on * (1 - RL.smooth(0, .4, d))], uTorchP: [W / 2 + (T.x - W / 2) * .35, H * 1.12, N.tall ? 260 : 430], uTorchC: [1.0, .90, .70],
      uFence: [0, 0, 1, 0], uFly: N.fly || new Float32Array(8), uLet: [.70, .71], uMow: N.mow > 0 ? 1 : 0, uFront: [N.x0 - 14 + (N.mow || 0) * (N.gw + 28), 7], uWater: 0,
      uRa: [0, 0, 0, 0], uRb: [0, 0, 0, 0], uRv: [0, 0, 0, 0], uAx: [1, 0], uDusk: [1e6, 2e6, 0, 0], uTint: [1, 1, 1], uTh: 13 * N.S
    };
  };
  P.draw = function () {
    var N = this, E = N.E, gl = E.gl, U = N.uniforms(), c = N.c, z = N.z || 1, p, i; N.U = U;
    E.begin(); if (N.gr) E.ground(N.gr, U); gl.bindVertexArray(E.empty);
    /* contact shadows and the holes the squares came out of */
    p = E.prog.shade; gl.useProgram(p.p); RL.set(gl, p, U); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    N.sods.forEach(function (s) {
      if (s.st !== 'home') { RL.set(gl, p, { uBox: [s.hx, s.hy, c * .5, c * .5], uSoft: 3, uDark: .5 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      if (s.st === 'laid') { RL.set(gl, p, { uBox: [s.x + 4 * N.S, s.y + 5 * N.S, c * .5, c * .5], uSoft: 8 * N.S, uDark: .72 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    });
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
    /* neighbours */
    var night = (N.day || 0) < .98 || z < 1.6, lay = 6 * N.S;
    p = E.prog.sod; gl.useProgram(p.p); RL.set(gl, p, U);
    N.fs.forEach(function (f, i) {
      var g = GRASS[KINDS[i]]; RL.set(gl, p, { uSod: [.5, .5, 1, 0], uSodL: [0, 0, 0, 0], uHome: [.5, .5, 0, 0], uBl: g.bl, uStripe: g.st, uGloss: g.gloss + (i === 1 ? N.wet * .35 : 0), uPal: RL.PAL[KINDS[i]], uMow: 0, uS: N.S, uThick: N.thick * 1.16 });
      E.blades(p, f, 0, f.n);
    });
    /* squares */
    var n = Math.min(N.n, Math.round(N.n * (z * z) / (N.zoom * N.zoom)));
    N.sods.forEach(function (s) {
      var g = GRASS[s.kind], sq = s.sq > 0 ? Math.sin(s.sq * 3.14) * 5 * N.S : 0, sod = [s.x, s.y, c * (s.st === 'home' ? 1 : .992), s.rot], up = (s.st === 'laid' ? lay - sq : s.z + (s.st === 'home' ? 0 : lay)), L = [up, s.st === 'fly' || s.st === 'held' ? -.10 * Math.min(1, s.z / 20) : 0, s.st === 'fly' ? .12 * Math.min(1, s.z / 20) : 0, 0]; s.up = up;
      var V = { uSod: sod, uSodL: L, uHome: [s.hx + s.id * 311, s.hy + s.id * 173, 0, 0], uBl: g.bl, uStripe: g.st, uGloss: g.gloss, uPal: RL.PAL[s.kind] };
      if (s.st === 'home') V.uHome = [s.hx, s.hy, 0, 0];
      p = E.prog.slab; gl.useProgram(p.p); RL.set(gl, p, U); RL.set(gl, p, V); gl.bindVertexArray(E.empty); gl.drawArrays(gl.TRIANGLES, 0, s.st === 'home' ? 6 : 30);
      p = E.prog.sod; gl.useProgram(p.p); RL.set(gl, p, V); RL.set(gl, p, { uMow: s.st === 'laid' ? U.uMow : 0, uS: U.uS, uThick: U.uThick }); E.blades(p, N.f, 0, n);
      if (s.kind === 'grave' && s.j === 0) { RL.set(gl, p, { uMow: 0, uS: N.S * .62 }); E.blades(p, N.fl, 0, N.fl.n); }
    });
    N.things(U);
    N.crumbs.draw(U); U.uWater = 1; N.water.draw(U); gl.bindVertexArray(null);
  };
  P.things = function (U) {
    var N = this, E = N.E, gl = E.gl, p = E.prog.sprite, A = N.atlas, c = N.c, pass, d = N.day || 0; gl.useProgram(p.p); RL.set(gl, p, U); RL.set(gl, p, { uTex: N.atlasT }); gl.bindVertexArray(E.empty);
    function uv(a, w) { return [a[0] / 1024, a[1] / 512, a[2] * (w || 1) / 1024, a[3] / 512]; }
    function put(a, O, X, Y, Nr, dark, w) { RL.set(gl, p, { uO: O, uX: X, uY: Y, uUV: uv(a, w), uNr: Nr, uDark: dark || 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    N.sods.forEach(function (s) {
      if (s.j) return; var cs = Math.cos(s.rot), sn = Math.sin(s.rot), at = function (x, y) { x *= c; y *= c; return [s.x + x * cs - y * sn, s.y + x * sn + y * cs]; }, z = s.up + 7 * N.S, X = function (l, h) { return [cs * l * c, sn * l * c, h || 0]; }, Y = function (l) { return [-sn * l * c, cs * l * c, 0]; }, flat = [0, 0, 1], o, oy = 0;
      if (N.tall && s.slot >= 0) { oy = [0, .30, -.30, 0][s.slot / 3 | 0] * (s.st === 'fly' ? Math.min(1, s.t) : 1); }
      var stand = function (a, x, y, w, h) {
        var piv = a === A.flag ? .14 : .5;
        var b = at(x, y), top = h * c; if (d > .3) { var su = U.uSun, kx = -su[0] / su[2] * top, ky = -su[1] / su[2] * top; gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); put(a, [b[0] + kx - w * c * piv, b[1] + ky, z], [w * c, 0, 0], [-kx, -ky, 0], flat, .40 * d); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); }
        /* drawn upright: x across, z up, leaning back a little so it reads from above */
        put(a, [b[0] - w * c * piv, b[1] - top * .34, z + top], [w * c, 0, 0], [0, top * .34, -top], RL.norm([-.2, .35, .9]));
      };
      if (s.kind === 'putting') { o = at(-.02, .02 + oy); put(A.cup, [o[0] - .085 * c, o[1] - .085 * c, z - 2 * N.S], [.17 * c, 0, 0], [0, .17 * c, 0], flat); stand(A.flag, .05, .06 + oy, .36, .80); }
      if (s.kind === 'plastic') { o = at(-.27, -.15 + oy); put(A.tag, [o[0], o[1], z + 12 * U.uS], X(.54), Y(.306), flat); }
      if (s.kind === 'fussy') stand(A.sign, 0, .22 + oy, .50, .46);
      if (s.kind === 'grave') { o = at(-.16, -.17 + oy); put(A.stone, [o[0], o[1], z + 17 * U.uS], X(.66), Y(.345), flat, 0, .84); }
    });
  };
})(window.RL);
