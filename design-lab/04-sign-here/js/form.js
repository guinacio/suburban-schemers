/* The page: a camera over the sheet, a pointer that bends the lines, a pen, and the moment after. */
(function () {
  'use strict';
  const $ = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const R = window.Rose, Face = window.Face, { mix, clamp, smooth } = R, { hypot, abs, min, max, sin, cos, PI, round, exp } = Math;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'); const now = () => performance.now();
  const root = document.documentElement, body = document.body;

  /* ================= the press ================= */
  const PAPER = '#e3e4ee', CLEAR = '#eeeef5', DESK = '#1f1a33';
  const canvas = $('#plate'), press = new window.Press(canvas, PAPER);
  const st = { T: 0, lens: { x: -9999, y: -9999, r: 150, bulge: 0, px: 0, py: 0 } };
  let L = null, vw = 0, vh = 0, dpr = 1, mg = 0, CH = 0, base = 0, anchor = 0, fixed = null, dirty = true;

  /* two crops of one face */
  const front = { el: $('#front'), view: $('#front .view'), face: $('#face'), cam: { s: 1, x: 0, y: 0 } };
  const sign = { el: $('#sign'), view: $('#sign .view'), face: null, cam: { s: 1, x: 0, y: 0 } };
  sign.face = front.face.cloneNode(true); sign.face.removeAttribute('id'); sign.face.setAttribute('aria-hidden', 'true'); sign.face.classList.add('second'); $$('h1', sign.face).forEach(h => h.remove()); sign.view.insertBefore(sign.face, $('#pad'));
  const stages = [front, sign];
  const F = {}; /* plates of the face, by name */
  const flow = []; /* plates of the schedules */

  const snap = (s, gap) => { const q = round(gap * s * dpr) / (gap * dpr); return q > 0 && abs(q / s - 1) < .1 ? q : s; };

  /* ---- wheels ---- */
  const TOKENS = '$400,002,238.04'.split(''); const START = 40000223804, END = 223804;
  for (const box of $$('.wheels')) for (const t of TOKENS) { const s = document.createElement('span'); if (/\d/.test(t)) { const i = document.createElement('i'); i.textContent = '01234567890'; i.innerHTML = [...'01234567890'].join('<br>'); s.append(i); } else { s.className = 's'; s.textContent = t; } box.append(s); }
  const wheelSets = $$('.wheels').map(b => [...b.children]);
  const wheel = TOKENS.map(t => /\d/.test(t) ? { pos: +t, from: +t, blank: false } : { sep: t, blank: false });
  function showWheels() { for (const set of wheelSets) set.forEach((s, i) => { const w = wheel[i]; if (w.sep) { s.style.opacity = w.blank ? 0 : 1; return; } const p = ((w.pos % 10) + 10) % 10; s.firstChild.style.transform = `translateY(${-p * 58}px)`; s.firstChild.style.opacity = w.blank ? 0 : 1; }); }
  const FINAL = '$000,002,238.04'.split('');

  /* ================= building ================= */
  /* The bank's engraving is made once. After signing, Echo cuts the same plates again with the reader's stroke. */
  let hand0 = null; /* what the reader did: { cam, strokes } */
  const bank = {}; const bankFace = () => bank[L.id] || (bank[L.id] = Face.build(L));
  const plateOf = (k, lines, o) => { F[k] = press.plate(lines, Object.assign({ space: 'face' }, o)); };
  function redraw(then) { const A = bankFace(), E = window.Echo(L, hand0.cam, hand0.strokes), put = () => {
      for (const k in Face.PLATES) { if (/^(figure|drop|name|ndrop|rules)$/.test(k) || !F[k]) continue; const B = E.to[k], fits = B && B.n === A[k].n; if (B && !fits) console.warn('Echo: point count of', k); press.fill(F[k], window.zip(A[k], fits ? B : Face.gone(A[k]))); }
      for (const [k, a, b, o] of E.more) { if (F[k]) press.drop(F[k]); plateOf(k, window.zip(a, b), k === 'bloom' ? Object.assign({ T: st.bloom || 0 }, o) : o); }
      press.plates.sort((a, b) => rank(a) - rank(b)); dirty = true; };
    if (!then) { E.steps.forEach(f => f()); put(); return; }
    const work = [...E.steps, put, then], next = () => { work.shift()(); if (work.length) setTimeout(next, 12); }; next(); }
  function buildFace() {
    const A = bankFace();
    for (const k in F) press.drop(F[k]); for (const k in F) delete F[k];
    const add = plateOf;
    for (const k in Face.PLATES) if (A[k]) add(k, window.zip(A[k]), Face.PLATES[k]);
    const y = Face.payee(L), I = Face.INK, soft = .18; add('payS0', window.zip(y.from[1], Face.gone(y.from[1])), { ink: I.T, soft, T: st.pay || 0 }); add('payS1', window.zip(Face.gone(y.to[1]), y.to[1]), { ink: I.T, soft, T: st.pay || 0 }); add('pay0', window.zip(y.from[0], Face.gone(y.from[0])), { ink: I.V, soft, sign: .5, T: st.pay || 0, swell: .5 }); add('pay1', window.zip(Face.gone(y.to[0]), y.to[0]), { ink: I.V, soft, sign: .5, T: st.pay || 0, swell: .5 });
    const M = L.medal; if (M.r && window.Cuts.tower) { /* the picture in the medallion */
      const a = window.Cuts.make('tower', M.x, M.y, M.win * 2, 'disc'), b = window.Cuts.make('home', M.x, M.y, M.win * 2, 'disc'); add('pic0', window.zip(a, Face.gone(a)), { ink: I.V, soft: .3, sign: .5, T: st.pic || 0 }); add('pic1', window.zip(Face.gone(b), b), { ink: I.V, soft: .3, sign: .5, T: st.pic || 0 }); }
    add('model', window.zip(modelInk(1.25)), { ink: '#9f97cb', sign: .3 }); F.model.on = !st.done; F.model.only = 'sign';
    add('ink', window.zip(inkLines()), { ink: '#17123a', sign: 0 });
    if (hand0) redraw(); dirty = true;
  }

  /* security tint and edge ornament of the schedules: one tile each, repeated down the page */
  function buildFlow() {
    for (const p of flow) press.drop(p); flow.length = 0;
    const lead = press.plates.splice(0); /* flow plates go under the face plates, order does not matter elsewhere */
    const add = (lines, o) => { const p = press.plate(lines, Object.assign({ space: 'flow' }, o)); flow.push(p); return p; };
    const small = vw < 720, gap = small ? 6 : 7, n = 48, H = gap * n, W = small ? 190 : 300, W0 = 0, step = small ? 8 : 11;
    const tile = (dir, off, w) => { const p = new window.Pen(1 << 14), nx = Math.ceil(vw / step); for (let i = 0; i < n; i++) { p.up(); for (let j = 0; j <= nx; j++) { const x = j * step, u = x / W + dir * i / n; p.to(x, i * gap + off + 12 * cos(R.TAU * u), w * (.62 + .38 * sin(R.TAU * u + .8)), 0); } } return p; };
    add(window.zip(tile(1, 0, .95)), { ink: '#7fb0b6', sign: 1.1, tile: H }); add(window.zip(tile(-1, gap / 2, .75)), { ink: '#b3add3', sign: -.6, tile: H });
    const m = parseFloat(getComputedStyle($('.sec')).paddingLeft);
    if (m > 60) { const w = m * .62, x = m * .27, per = w * 1.62, bank = R.bankCam, v = new window.Pen(1 << 13), t = new window.Pen(1 << 13), e = { x0: x, y0: 0, x1: x, y1: per * 2, n: 2, h: w / 2 - 5, K: 18, q: 34 };
      R.band(v, bank, Object.assign({ w: 1.1, fan: .46 }, e)); R.band(t, bank, Object.assign({ w: 1.1, fan: .46, back: true, ph: .04 }, e)); R.rule(v, x - w / 2, 0, x - w / 2, per * 2, 2.6, 40); R.rule(v, x + w / 2, 0, x + w / 2, per * 2, 2.6, 40); R.rule(v, x + w / 2 - 5, 0, x + w / 2 - 5, per * 2, .9, 40); R.rule(v, x - w / 2 + 5, 0, x - w / 2 + 5, per * 2, .9, 40);
      R.loops(t, bank, { x0: x + w / 2 + 9, y0: 0, x1: x + w / 2 + 9, y1: per * 2, n: 12, h: 13, K: 2, q: 22, w: 1 });
      add(window.zip(t), { ink: Face.INK.T, sign: .9, tile: per * 2 }); add(window.zip(v), { ink: Face.INK.V, sign: .6, tile: per * 2 }); }
    /* pictures */
    rects.length = 0; const patch = press.patch(() => rects.filter(r => r.el.offsetParent !== null).map(r => ({ x: r.f.left, y: r.f.top - base, w: r.f.width, h: r.f.height, color: CLEAR }))); flow.push(patch);
    pictures($$('main .cut').filter(c => !c.closest('#sign'))); flow.push(...press.plates.filter(p => !flow.includes(p)));
    press.plates.push(...lead);
  }

  const rects = [];
  function pictures(list) {
    const add = (lines, o) => press.plate(lines, Object.assign({ space: 'flow' }, o));
    for (const el of list) { const b = el.getBoundingClientRect(); if (!b.width) continue; const q = (el.closest('.fld, .fig, .cars') || el).getBoundingClientRect(), r = { el, x: b.left, y: b.top + scrollY, w: b.width, h: b.height, f: { left: q.left, top: q.top + scrollY, width: q.width, height: q.height } }; rects.push(r); const kind = el.dataset.cut;
      if (kind === 'model') { const S = L.sign, s = min(r.w / S.w, r.h / 170); add(window.zip(modelInk(1)), { ink: '#17123a', sign: .4, owner: r, at: { s, x: r.x + r.w / 2 - S.x * s, y: r.y + r.h * .70 - S.y * s } }); continue; }
      const made = window.Cuts.place(kind, r); if (made) for (const q of made) add(window.zip(q.pen), { ink: q.ink || Face.INK.V, sign: q.sign === undefined ? .5 : q.sign, owner: r, at: { s: 1, x: r.x, y: r.y }, row: q.row, clipTo: r }); }
  }
  /* the form has grown or shrunk somewhere (a corrected line, a remark): move the pictures with the paper */
  function settle() { if (root.scrollHeight === docH) return; boxes(); for (const r of rects) { const b = r.el.getBoundingClientRect(); if (!b.width) continue; const dy = b.top + scrollY - r.y; if (abs(dy) < .5) continue; r.y += dy; r.f.top += dy; for (const p of flow) if (p.owner === r) p.at.y += dy; } aim(); hang(); dirty = true; wake(); }
  /* the reverse of the form appears after signing; everything above it stays where it was */
  function unfold() { const n = press.plates.length; pictures($$('#back .cut')); flow.push(...press.plates.slice(n)); boxes(); press.plates.sort((a, b) => rank(a) - rank(b)); }

  /* where a plate stands on the canvas right now */
  function view(p) {
    if (p.space === 'face') { const out = []; for (const s of stages) { if (p.only && stages.indexOf(s) !== (p.only === 'sign' ? 1 : 0)) continue; const v = s.box; if (!v || v.b < base || v.t > base + CH) continue; out.push({ s: s.cam.s, x: s.cam.x, y: s.cam.y + v.at - base, clip: [max(v.at, v.t) - base, min(v.at + vh, v.b) - base] }); } return out.length ? out : null; }
    const top = front.box.b, bot = sign.box.t;
    if (p.tile) { const out = []; for (const [a, b] of [[top, dark[0]], [dark[1], bot], [sign.box.b, docH]]) { const clip = [max(a - base, 0), min(b - base, CH)]; if (clip[1] <= clip[0]) continue; const f = Math.floor((base + clip[0] - 20) / p.tile), g = Math.ceil((base + clip[1] + 20) / p.tile); for (let i = f; i < g; i++) out.push({ s: 1, x: 0, y: i * p.tile - base, clip }); } return out; }
    const a = p.at, c = p.clipTo; const one = { s: a.s, x: a.x, y: a.y - base, clip: c ? [c.y - base, c.y + c.h - base] : undefined };
    if (p.row) { const out = []; for (let i = 0; i < p.row.n; i++) out.push({ s: 1, x: a.x + i * p.row.dx, y: a.y - base, clip: one.clip }); return out; } return one;
  }

  let docH = 0, dark = [0, 0]; /* no paper to print on while the form is lost */
  const under = press.patch(() => { const out = []; for (const s of stages) { const v = s.box; if (!v || v.b < base || v.t > base + CH) continue; const clip = [v.at - base, v.at + vh - base]; out.push({ x: 0, y: clip[0], w: vw, h: vh, color: DESK }, { x: s.cam.x + 5, y: s.cam.y + v.at - base + 7, w: L.w * s.cam.s, h: L.h * s.cam.s, color: '#120e22', clip }, { x: s.cam.x, y: s.cam.y + v.at - base, w: L.w * s.cam.s, h: L.h * s.cam.s, color: PAPER, clip }); } return out; });

  function measure() {
    vw = root.clientWidth; vh = $('#front .view').clientHeight; const D = window.devicePixelRatio || 1; mg = round(vh * .34); CH = vh + 2 * mg; dpr = min(D, 2); while (vw * CH * dpr * dpr > 9.5e6 && dpr > 1) dpr -= .1; if (D < 1) dpr = 1;
    const next = vw / vh > .98 ? Face.LAND : Face.PORT, fresh = next !== L; L = next; body.classList.toggle('port', L.id === 'P');
    press.size(vw, CH, dpr); canvas.style.height = CH + 'px'; return fresh;
  }
  function boxes() { docH = root.scrollHeight; dark = [$('#lost').offsetTop + 60, $('#proof').offsetTop + $('#proof').offsetHeight]; for (const s of stages) { const t = s.el.offsetTop, b = t + s.el.offsetHeight; s.box = { t, b, at: clamp(scrollY, t, b - vh) }; } }

  /* ================= the camera ================= */
  const cams = {
    front(p) { if (L.id === 'L') { const s = snap(vh / 463, L.fgap), x0 = -62 * s, x1 = vw - 1572 * s, y0 = -66 * s, y1 = -min(214, 800 - vh / s) * s; return { s, x: mix(x0, min(x0, x1), p), y: mix(y0, y1, smooth(.5, 1, p)) }; }
      const s = vw / 520, h = vh / s, y0 = -min(84, max(0, 1600 - h)), y1 = -max(0, 1600 - h); return { s, x: mix(-44, -250, smooth(0, .6, p)) * s, y: mix(y0, y1, smooth(.15, 1, p)) * s }; },
    pad() { if (L.id === 'L') { const s = snap(min(vh / 463, vw / 640), L.fgap); return { s, x: vw / 2 - L.sign.x * s, y: vh * .565 - L.sign.y * s }; } const s = vw / 610; return { s, x: vw / 2 - L.sign.x * s, y: vh * .56 - L.sign.y * s }; },
    whole() { if (L.id === 'L') { const s = snap(min((vw - min(90, vw * .06)) / 1600, (vh - 150) / 800), L.fgap); return { s, x: round((vw - 1600 * s) / 2), y: round((vh - 800 * s) / 2 - 16) }; } const s = min((vw - 24) / 800, (vh - 104) / 1600); return { s, x: (vw - 800 * s) / 2, y: 14 }; }
  };
  function setFace(s, c) { s.cam = c; s.face.style.transform = `translate(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px) scale(${c.s.toFixed(5)})`; }
  let zoom = 0; /* 0 = at the signature line, 1 = the whole sheet */
  function aim() {
    const f = front.box, p = clamp((scrollY - f.t) / max(1, f.b - f.t - vh), 0, 1); if (scrollY <= f.b + CH) setFace(front, cams.front(p));
    const a = cams.pad(), b = cams.whole(), k = zoom, s = a.s * Math.pow(b.s / a.s, k), j = abs(a.s - b.s) < 1e-4 ? k : (a.s - s) / (a.s - b.s); setFace(sign, { s: k === 1 ? b.s : s, x: mix(a.x, b.x, j) + shake.x, y: mix(a.y, b.y, j) + shake.y });
  }
  const shake = { x: 0, y: 0 };

  /* the canvas hangs still behind a stage and travels with the paper everywhere else */
  function hang() {
    const y = scrollY, s = stages.find(s => y >= s.box.t && y <= s.box.b - vh) || null;
    if (s) { if (fixed !== s) { pin('fixed', -mg, y - mg); fixed = s; } base = y - mg; }
    else { const top = clamp(y - mg, -mg, max(0, docH - CH)); if (fixed || abs(top - anchor) > mg * .62) { anchor = top; pin('absolute', anchor, anchor); fixed = null; } base = anchor; }
  }
  /* put back in the page each time it is moved: a new box in the layout, not an old one that jumped */
  function pin(how, top, onPaper) { press.moved(onPaper - base); canvas.style.position = how; canvas.style.top = top + 'px'; body.insertBefore(canvas, body.firstChild); dirty = true; }

  /* ================= the pointer bends the paper's lines ================= */
  const ptr = { x: -9999, y: -9999, on: 0, vx: 0, vy: 0, seen: 0 }, spr = { x: 0, y: 0, u: 0, v: 0, b: 0, roll: 0 };
  addEventListener('pointermove', e => { const t = now(), dt = max(8, t - ptr.seen); if (ptr.on && t - ptr.seen < 120) { ptr.vx = (e.clientX - ptr.x) / dt; ptr.vy = (e.clientY - ptr.y) / dt; } ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = 1; ptr.seen = t; wake(); }, { passive: true });
  document.addEventListener('pointerleave', () => { ptr.on = 0; wake(); });
  /* a focus ring round the pad is for the keyboard */
  addEventListener('pointerdown', () => body.classList.add('byhand'), true); addEventListener('keydown', () => body.classList.remove('byhand'), true);
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') { ptr.on = 0; wake(); } });
  addEventListener('pointercancel', () => { ptr.on = 0; wake(); });
  let lastY = scrollY, moving = false, lite = false, late = 0; /* lite: a machine that cannot bend 300,000 lines in a frame leaves them straight */
  function bend(dt) {
    if (calm.matches || lite) { const l = st.lens; l.bulge = l.px = l.py = 0; return false; } const dy = scrollY - lastY; lastY = scrollY; const k = dt / 16.7;
    const ax = clamp(ptr.vx * 52, -78, 78), ay = clamp(ptr.vy * 52, -78, 78); ptr.vx *= Math.pow(.72, k); ptr.vy *= Math.pow(.72, k);
    spr.u += ((ax - spr.x) * .13) * k; spr.v += ((ay - spr.y) * .13) * k; spr.u *= Math.pow(.80, k); spr.v *= Math.pow(.80, k); spr.x += spr.u * k; spr.y += spr.v * k;
    spr.b += ((ptr.on ? .24 : 0) - spr.b) * .12 * k; spr.roll += (clamp(-dy * .22, -10, 10) - spr.roll) * .22 * k;
    const l = st.lens, live = ptr.on || spr.b > .002; l.x = ptr.x; l.y = fixed ? ptr.y + mg : ptr.y + scrollY - base; l.r = clamp(vw * .125, 90, 210); l.bulge = spr.b; l.px = spr.x; l.py = spr.y;
    if (!live || abs(spr.roll) > .6) { l.x = vw / 2; l.y = (fixed ? mg : scrollY - base) + vh / 2; l.r = max(vw, vh) * 1.2; l.bulge = 0; l.px = 0; l.py = spr.roll; }
    const e = abs(spr.x) + abs(spr.y) + abs(spr.u) + abs(spr.v) + abs(spr.roll) + abs(ptr.vx) * 10 + abs(ptr.vy) * 10, b = abs((ptr.on ? .24 : 0) - spr.b); if (e < .12) spr.x = spr.y = spr.u = spr.v = spr.roll = 0; return e >= .12 || b > .004;
  }

  /* ================= the pen ================= */
  const pad = $('#pad'), nudge = $('#nudge'), remark = $('#remark'), slip = $('#slip'), tools = $('#tools'), done = $('#done'), result = $('#result');
  const B = { open: $('#bopen'), jane: $('#bjane'), clear: $('#bclear'), hand: $('#bhand'), leave: $('#bleave'), print: $('#bprint'), again: $('#bagain') };
  let strokes = [], cur = null, tries = 0, byJane = false, busy = false, inked = null;
  /* Model of the signature, in units, origin at the middle of the line. A tall J, a low fast wave, a line under all of it. */
  const MODEL = [[[-238, -58], [-226, -84], [-190, -104], [-158, -108], [-142, -100], [-150, -66], [-168, -10], [-186, 36], [-206, 58], [-222, 44], [-206, 16], [-160, -8], [-122, -30], [-104, -58], [-94, -70], [-94, -44], [-96, -6], [-84, -34], [-68, -66], [-58, -62], [-60, -30], [-56, -4], [-40, -12], [-24, -26], [-34, -30], [-42, -14], [-30, -2], [-8, -16], [22, -64], [44, -92], [36, -98], [12, -70], [2, -28], [12, -4], [36, -10], [50, -24], [44, -26], [40, -8], [54, -4], [72, -48], [88, -98], [82, -104], [72, -60], [72, -8], [84, -8], [104, -60], [118, -104], [111, -108], [102, -60], [104, -8], [118, -6], [128, -20], [136, -8], [150, -16], [166, -10], [184, -18], [214, -14], [246, -24], [262, -40], [250, -52], [206, -30], [120, 6], [10, 28], [-90, 36], [-120, 30], [-90, 18], [40, 22], [180, 20], [268, 8]]];
  function spline(P, n = 14) { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; const t0 = 0, t1 = t0 + Math.pow(hypot(b[0] - a[0], b[1] - a[1]) || 1, .5), t2 = t1 + Math.pow(hypot(c[0] - b[0], c[1] - b[1]) || 1, .5), t3 = t2 + Math.pow(hypot(d[0] - c[0], d[1] - c[1]) || 1, .5); for (let j = 0; j < n; j++) { const t = mix(t1, t2, j / n), q = k => { const A1 = (t1 - t) / (t1 - t0) * a[k] + (t - t0) / (t1 - t0) * b[k], A2 = (t2 - t) / (t2 - t1) * b[k] + (t - t1) / (t2 - t1) * c[k], A3 = (t3 - t) / (t3 - t2) * c[k] + (t - t2) / (t3 - t2) * d[k], B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2, B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3; return (t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2; }; o.push({ x: q(0), y: q(1) }); } } const e = P[P.length - 1]; o.push({ x: e[0], y: e[1] }); return o; }
  const modelPath = () => MODEL.map(s => spline(s).map(p => ({ x: p.x + L.sign.x, y: p.y + L.sign.y })));

  /* pointed pen: thick coming down, thin going up, thinner the faster it goes */
  function nib(pen, s, k) {
    const n = s.length; if (!n) return; pen.up(); if (n === 1 || (n === 2 && hypot(s[1].x - s[0].x, s[1].y - s[0].y) < .5)) { pen.to(s[0].x, s[0].y, 8 * k, 0); pen.to(s[0].x + .01, s[0].y, 8 * k, 0); return; }
    let w = 1.1, len = 0; const Ls = [0]; for (let i = 1; i < n; i++) Ls.push(len += hypot(s[i].x - s[i - 1].x, s[i].y - s[i - 1].y));
    for (let i = 0; i < n; i++) { const a = s[max(0, i - 2)], b = s[min(n - 1, i + 2)], dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy) || 1, down = max(0, (dy * .94 + dx * .12) / d), sp = s[i].v || 0; let q = 1.0 + 5.1 * Math.pow(down, 1.25) / (1 + sp * .32) + .7 * (1 - min(1, sp * .8)); if (s[i].p) q *= .45 + s[i].p * 1.15; w += (q - w) * .24; const e = min(Ls[i], len - Ls[i]); pen.to(s[i].x, s[i].y, max(.5, w * mix(.32, 1, smooth(0, 9 * k, e))) * k, 0); }
  }
  const inkK = () => 1 / (cams.pad().s) * clamp(vw / 760, .72, 1.12);
  function inkLines() { const p = new window.Pen(2048); for (const s of strokes) nib(p, s.fine || s, inkK()); if (!p.n) { p.to(0, 0, 0, 0); } return p; }
  function modelInk(k) { const p = new window.Pen(4096); for (const s of modelPath()) nib(p, s.map(q => ({ x: q.x, y: q.y, v: .5 })), k * .62); return p; }
  function ink() { if (F.ink) { press.fill(F.ink, window.zip(inkLines())); dirty = true; wake(); } }

  const toUnits = e => { const r = sign.view.getBoundingClientRect(), c = sign.cam; return { x: (e.clientX - r.left - c.x) / c.s, y: (e.clientY - r.top - c.y) / c.s }; };
  /* raw samples to an even, smooth path */
  function refine(s) { const P = s.raw; if (P.length < 2) { s.fine = P.slice(); return; } let q = P.map(p => ({ ...p })); for (let k = 0; k < 2; k++) q = q.map((p, i) => i && i < q.length - 1 ? { ...p, x: p.x * .5 + (q[i - 1].x + q[i + 1].x) * .25, y: p.y * .5 + (q[i - 1].y + q[i + 1].y) * .25 } : p);
    const stp = 1.5 / sign.cam.s, o = [q[0]]; let mx = q[0].x, my = q[0].y; for (let i = 1; i < q.length; i++) { const a = q[i - 1], b = q[i], nx = i < q.length - 1 ? (a.x + b.x) / 2 : b.x, ny = i < q.length - 1 ? (a.y + b.y) / 2 : b.y; const n = max(1, round(hypot(nx - mx, ny - my) / stp)); for (let j = 1; j <= n; j++) { const t = j / n, u = 1 - t; o.push({ x: u * u * mx + 2 * u * t * a.x + t * t * nx, y: u * u * my + 2 * u * t * a.y + t * t * ny, v: mix(a.v, b.v, t), p: a.p ? mix(a.p, b.p || a.p, t) : 0 }); } mx = nx; my = ny; } s.fine = o; }
  function down(x, y, t, p) { cur = { raw: [{ x, y, t, v: 0, p }] }; strokes.push(cur); refine(cur); cur.t0 = t; }
  function move(x, y, t, p) { const r = cur.raw, a = r[r.length - 1], d = hypot(x - a.x, y - a.y); if (d * sign.cam.s < 1.2) return; const v = d * sign.cam.s / max(1, t - a.t); r.push({ x, y, t, v: a.v * .6 + v * .4, p }); }
  function up() { if (!cur) return; refine(cur); cur.t1 = now(); cur = null; ink(); state(); }
  const canSign = () => !busy && !st.done;
  pad.addEventListener('pointerdown', e => { if (!canSign() || e.button) return; if (e.pointerType === 'touch' && !body.classList.contains('signing')) return; e.preventDefault(); pad.focus({ preventScroll: true }); pad.setPointerCapture(e.pointerId); byJane = false; const p = toUnits(e); down(p.x, p.y, now(), e.pointerType === 'pen' ? e.pressure : 0); ink(); hint(''); });
  pad.addEventListener('pointermove', e => { if (!cur || key.down) return; for (const q of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const p = toUnits(q); move(p.x, p.y, q.timeStamp || now(), e.pointerType === 'pen' ? q.pressure : 0); } refine(cur); ink(); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(t, () => { if (!key.down) up(); });
  function state() { const has = strokes.length > 0; B.clear.disabled = !strokes.length || busy; B.hand.disabled = !has || busy; B.jane.disabled = busy; body.classList.toggle('inked', has); }
  const LINES = ['Sign his name on the line.', 'Again. Faster. He is always late for something.', 'Again. Bigger. He owns the building.', 'Again. You are thinking about the letters.', 'That was good, and you rubbed it out. That is how people get caught.'];
  function hint(t) { nudge.textContent = t; }
  function clear() { strokes = []; cur = null; byJane = false; tries++; ink(); state(); hint(LINES[min(tries, LINES.length - 1)]); }
  B.clear.onclick = () => { clear(); pad.focus({ preventScroll: true }); };

  /* arrow keys: Space puts the pen down and lifts it, the arrows push it, it glides */
  const key = { x: 0, y: 0, u: 0, v: 0, down: false, held: {}, on: false, el: document.createElement('div') }; key.el.className = 'nibmark'; key.el.hidden = true; sign.view.append(key.el);
  pad.addEventListener('keydown', e => { if (!canSign()) return; const k = e.key; if (/^Arrow/.test(k)) { e.preventDefault(); if (!key.on) { key.on = true; key.x = L.sign.x - 236; key.y = L.sign.y - 56; key.el.hidden = false; } key.held[k] = 1; wake(); } else if (k === ' ') { e.preventDefault(); if (e.repeat) return; if (!key.on) { key.on = true; key.x = L.sign.x - 236; key.y = L.sign.y - 56; key.el.hidden = false; } if (key.down) { key.down = false; up(); } else { key.down = true; byJane = false; hint(''); down(key.x, key.y, now(), 0); ink(); } wake(); } else if (k === 'Enter' && !B.hand.disabled) { e.preventDefault(); hand(); } else if (k === 'Escape' && strokes.length) { clear(); } });
  pad.addEventListener('keyup', e => { delete key.held[e.key]; }); pad.addEventListener('blur', () => { key.held = {}; if (key.down) { key.down = false; up(); } key.on = false; key.el.hidden = true; });
  function steer(dt) { if (!key.on) return false; const h = key.held, a = .0021 * dt, f = Math.pow(.9955, dt); key.u = (key.u + ((h.ArrowRight ? 1 : 0) - (h.ArrowLeft ? 1 : 0)) * a) * f; key.v = (key.v + ((h.ArrowDown ? 1 : 0) - (h.ArrowUp ? 1 : 0)) * a) * f; key.x = clamp(key.x + key.u * dt, L.sign.x - 330, L.sign.x + 330); key.y = clamp(key.y + key.v * dt, L.sign.y - 130, L.sign.y + 110); const c = sign.cam; key.el.style.transform = `translate(${key.x * c.s + c.x}px,${key.y * c.s + c.y}px)`; key.el.classList.toggle('dn', key.down); if (key.down && cur) { move(key.x, key.y, now(), 0); refine(cur); ink(); } return key.down || Object.keys(h).length > 0 || abs(key.u) + abs(key.v) > .004; }

  /* Jane writes it herself. A little different every time. */
  let jane = null;
  function janeSigns(after) {
    if (!canSign()) return; strokes = []; hint(''); byJane = true; const a = Math.random() * 9, k = .95 + Math.random() * .1, q = .8 + Math.random() * .5; const P = modelPath()[0].map((p, i, A) => { const t = i / A.length, dx = p.x - L.sign.x, dy = p.y - L.sign.y; return { x: L.sign.x + dx * k + 5 * q * sin(t * 11 + a), y: L.sign.y + dy * (1.04 - .1 * q * sin(t * 5 + a) * .5) + 4 * q * sin(t * 17 + a * 2), v: 0 }; });
    if (calm.matches) { strokes = [{ raw: P, fine: P.map(p => ({ ...p, v: .5 })) }]; ink(); state(); after && after(); return; }
    busy = true; state(); const s = { raw: [P[0]], fine: [P[0]] }; strokes = [s]; jane = { P, s, i: 0, after }; wake();
  }
  function janeStep(dt) { if (!jane) return false; const { P, s } = jane; let go = dt * .84 / sign.cam.s * (jane.i > P.length * .82 ? 1.9 : 1); while (go > 0 && jane.i < P.length - 1) { const a = P[jane.i], b = P[jane.i + 1], c = P[min(P.length - 1, jane.i + 6)]; const turn = abs(Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x)); go -= hypot(b.x - a.x, b.y - a.y) * (turn > .5 && turn < 5.7 ? 1.7 : 1); jane.i++; s.fine.push({ x: b.x, y: b.y, v: .5 }); } s.raw = s.fine; ink(); if (jane.i >= P.length - 1) { const f = jane.after; jane = null; busy = false; state(); B.hand.focus({ preventScroll: true }); f && f(); return false; } return true; }
  B.jane.onclick = () => janeSigns();

  /* ---- what the clerk thinks ---- */
  function judge() {
    if (byJane) return 'That is better than his.'; const all = strokes.flatMap(s => s.fine), xs = all.map(p => p.x), ys = all.map(p => p.y), w = max(...xs) - min(...xs), h = max(...ys) - min(...ys); let len = 0; for (const s of strokes) for (let i = 1; i < s.fine.length; i++) len += hypot(s.fine[i].x - s.fine[i - 1].x, s.fine[i].y - s.fine[i - 1].y); const ms = strokes.reduce((a, s) => a + max(0, (s.t1 || 0) - (s.t0 || 0)), 0), v = len * sign.cam.s / max(1, ms);
    if (len < 60) return 'A dot. He must be in a hurry.'; if (len < w * 1.12) return 'It is a line. I have taken less from him.'; if (w < 150) return 'Small, for him.'; if (max(...ys) > L.sign.y + 92 || w > 610) return 'All over the form. That is him.'; if (strokes.length > 5) return 'He seems to have added some letters.'; if (v < .28) return 'He took his time. He must have read it.'; if (v > 1.9) return 'Did not even look down. That is him.'; return 'Near enough. They are never the same twice.';
  }

  /* ================= the moment ================= */
  let show = null;
  function pathOf() { const pts = []; strokes.forEach((s, k) => { const f = s.fine; f.forEach((p, i) => pts.push({ x: p.x, y: p.y, air: k > 0 && i === 0 })); }); const Ls = [0]; for (let i = 1; i < pts.length; i++) Ls.push(Ls[i - 1] + hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)); const T = Ls[Ls.length - 1] || 1; return s => { const l = s * T; let a = 0, b = Ls.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (Ls[m] <= l) a = m; else b = m; } const f = (l - Ls[a]) / ((Ls[b] - Ls[a]) || 1); return { x: mix(pts[a].x, pts[b].x, f), y: mix(pts[a].y, pts[b].y, f), air: pts[b].air }; }; }
  function hand() {
    if (busy || st.done || !strokes.length) return; if (cur) up(); busy = true; state(); leavePad(); body.classList.add('handed'); key.on = false; key.el.hidden = true; hint('');
    const say = judge(); remark.textContent = say; remark.classList.remove('go'); slip.classList.remove('off'); void remark.offsetWidth; remark.classList.add('go');
    const cam = R.camFrom(strokes.map(s => s.fine)); cam.path = pathOf(); hand0 = { cam, strokes: strokes.map(s => s.fine) }; result.textContent = 'The clerk says: ' + say;
    const top = sign.box.t; if (abs(scrollY - top) > 2) scrollTo({ top, behavior: calm.matches ? 'auto' : 'smooth' });
    if (calm.matches) { redraw(); finish(); } else setTimeout(() => redraw(() => { show = { t: 0 }; wake(); }), 420);
  }
  B.hand.onclick = hand;
  const TL = { bloom: [.15, 2.9], T: [1.5, 6.4], zoom: [.9, 6.6], pay: [3.2, 5.0], pic: [3.6, 6.0], wheels: [2.6, 7.9], stamp: 8.35, end: 9.2 };
  const seg = (t, [a, b]) => clamp((t - a) / (b - a), 0, 1), inout = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const order = wheel.map((w, i) => w.sep ? -1 : i).filter(i => i >= 0);
  function spin(k) { /* k 0..1 over the whole run: the wheels let go together and stop one after another, left to right */
    order.forEach((i, n) => { const w = wheel[i], end = .30 + .70 * (n + 1) / order.length, x = clamp(k / end, 0, 1), turns = 4 + n * 3, target = +FINAL[i], d = turns * 10 + ((w.from - target) % 10 + 10) % 10; const e = x < .12 ? x * x / .12 * .5 : 1 - Math.pow(1 - x, 2.4); w.pos = k >= end ? target : w.from - d * (x < .12 ? min(e, 1 - Math.pow(1 - x, 2.4)) : e); w.blank = k >= end && n < 5; });
    wheel.forEach((w, i) => { if (w.sep === ',' && i === 4) w.blank = wheel[3].blank; }); showWheels(); }
  function play(dt) {
    if (!show) return false; if (show.hold) dt = 0; show.t += dt / 1000; const t = show.t; st.bloom = seg(t, TL.bloom); st.T = Math.pow(seg(t, TL.T), 1.12); st.pay = seg(t, TL.pay); st.pic = seg(t, TL.pic); zoom = inout(seg(t, TL.zoom));
    push(); spin(seg(t, TL.wheels)); if (t > TL.pay[0]) setWhere(true);
    if (t > TL.stamp - .9) slip.classList.add('off'); if (t > TL.stamp && !show.st) { show.st = true; body.classList.add('paid'); show.j = t; } if (show.st) { const q = t - show.j, a = exp(-q * 9) * 7; shake.x = a * sin(q * 62); shake.y = a * cos(q * 71); }
    if (t > TL.end) { show = null; finish(); return false; } return true;
  }
  function push() { if (F.bloom) { F.bloom.T = st.bloom; F.bloom.on = st.bloom > 0; } for (const k of ['pay0', 'pay1', 'payS0', 'payS1']) F[k].T = st.pay || 0; for (const k of ['pic0', 'pic1']) if (F[k]) F[k].T = st.pic || 0; F.model.on = !st.bloom; dirty = true; }
  function setWhere(after) { for (const e of $$('.f-where span, .f-words span')) { const t = e.dataset[after ? 'after' : 'before']; if (e.textContent !== t) e.textContent = t; } }
  function finish() { st.T = 1; st.bloom = 1; st.pay = 1; st.pic = 1; st.done = true; zoom = 1; shake.x = shake.y = 0; busy = false; push(); spin(1); setWhere(true); body.classList.add('paid', 'signed'); slip.classList.add('off'); tools.hidden = true; done.hidden = false; $('#back').hidden = false; if (document.activeElement === pad || tools.contains(document.activeElement) || document.activeElement === body) B.print.focus({ preventScroll: true }); result.textContent += ' The form has been accepted. Pay to: Globodyne Employees’ Pension Fund, $400,000,000. Balance remaining to originator: $2,238.04. Paid.'; unfold(); hang(); dirty = true; wake(); }
  B.again.onclick = () => { st.T = st.bloom = st.pay = st.pic = 0; st.done = false; zoom = 0; strokes = []; hand0 = null; tries = 0; body.classList.remove('paid', 'signed', 'handed'); tools.hidden = false; done.hidden = true; wheel.forEach(w => { if (!w.sep) w.pos = w.from; w.blank = false; }); showWheels(); setWhere(false); buildFace(); state(); hint('Another one. Nobody needs to know which was first.'); remark.textContent = ''; slip.classList.add('off'); scrollTo(0, sign.box.t); aim(); wake(); pad.focus({ preventScroll: true }); };

  /* the pen surface on a phone */
  function openPad() { scrollTo(0, sign.box.t); body.classList.add('signing'); clearTimeout(openPad.t); state(); hint(LINES[min(tries, 3)]); pad.focus({ preventScroll: true }); wake(); }
  function leavePad() { body.classList.remove('signing'); }
  B.open.onclick = openPad; B.leave.onclick = () => { leavePad(); B.open.focus(); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('signing')) leavePad(); });
  addEventListener('touchmove', e => { if (body.classList.contains('signing')) e.preventDefault(); }, { passive: false });

  function placePad() { const c = cams.pad(), S = L.sign, w = L.id === 'L' ? min(vw - 24, 660 * c.s) : vw, h = L.id === 'L' ? 250 * c.s : vh * .62; const y = S.y * c.s + c.y; Object.assign(pad.style, { width: w + 'px', height: h + 'px', left: (vw - w) / 2 + 'px', top: y - h * (L.id === 'L' ? .56 : .6) + 'px' }); nudge.style.left = (S.x - S.w / 2 + (L.id === 'L' ? 24 : 22)) * c.s + c.x + 'px'; nudge.style.top = y - (L.id === 'L' ? 26 : 30) * c.s + 'px'; }

  /* ================= loop: draws when something moves, sleeps when nothing does ================= */
  let raf = 0, last = 0, inside = false, again = false;
  function wake() { if (inside) { again = true; return; } if (!raf) { last = now(); raf = requestAnimationFrame(tick); } }
  function tick(t) {
    raf = 0; inside = true; again = false; const real = clamp(t - last, 1, 140), dt = min(real, 60); last = t; boxesAt();
    const a = play(real), b = janeStep(dt), c = steer(dt); hang(); aim(); const d = bend(dt);
    if (dirty || a || b || c || d || (moving && fixed)) { press.draw(view, st); dirty = false; }
    moving = false; inside = false; if (d && !a && !lite) { late = real > 55 ? late + 1 : 0; if (late > 14) lite = true; }
    if (a || b || c || d || again) raf = requestAnimationFrame(tick);
  }
  function boxesAt() { for (const s of stages) s.box.at = clamp(scrollY, s.box.t, s.box.b - vh); }
  addEventListener('scroll', () => { moving = true; if (body.classList.contains('signing') && abs(scrollY - sign.box.t) > vh * .4) leavePad(); wake(); }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { dirty = true; wake(); } });
  press.onrestore = () => { dirty = true; wake(); };

  function layout(fresh) { boxes(); aim(); hang(); placePad(); buildFlow(); if (fresh) buildFace(); press.plates.sort((a, b) => rank(a) - rank(b)); aim(); dirty = true; wake(); }
  const rank = p => p === under ? 1 : p.space === 'face' ? 2 : 0;
  let rs = 0, lw = 0, lh = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (root.clientWidth === lw && abs(innerHeight - lh) < 120 && L.id === 'P') return; lw = root.clientWidth; lh = innerHeight; const f = measure(); layout(f); }, 140); });

  /* ================= small things on the form ================= */
  window.FormBits && window.FormBits({ $, $$, R, calm, Press: window.Press, wake, Face });

  /* print: the certificate alone, at the resolution of a printer */
  function plateForPrint() { const c = $('#printplate') || Object.assign(document.createElement('canvas'), { id: 'printplate' }); const k = L.id === 'L' ? 2.56 : 2, W = L.w * k /* whole multiples of 64: some drivers pad the buffer otherwise */, H = L.h * k; const old = [press.w, press.h, press.dpr, base], o = press.g || canvas; const lens = st.lens; press.size(L.w, L.h, k); const v = p => p.space === 'face' && p !== F.model ? { s: 1, x: 0, y: 0 } : null, on = under.on, fl = flow.map(p => p.on); under.on = false; flow.forEach(p => p.on = false); press.draw(v, { T: st.T, lens: { x: -9999, y: 0, r: 1, bulge: 0, px: 0, py: 0 } }, true); c.width = W; c.height = H; c.getContext('2d', { willReadFrequently: true }).drawImage(o, 0, 0); under.on = on; flow.forEach((p, i) => p.on = fl[i]); press.size(old[0], old[1], old[2]); if (!c.parentNode) sign.face.prepend(c); dirty = true; press.draw(view, st); }
  let where = 0; addEventListener('afterprint', () => { scrollTo(0, where); requestAnimationFrame(() => { scrollTo(0, where); boxes(); hang(); dirty = true; wake(); }); });
  addEventListener('beforeprint', () => { where = scrollY; try { plateForPrint(); } catch (e) { /* the page prints without its tint */ } });
  B.print.onclick = () => window.print();

  /* ================= go ================= */
  lw = root.clientWidth; lh = innerHeight; measure(); showWheels(); state(); boxes(); layout(true);
  document.fonts.ready.then(() => { boxes(); layout(false); });
  if ('ResizeObserver' in window) new ResizeObserver(settle).observe(body);
  addEventListener('load', () => { layout(false); });
  window.SignHere = { jane: () => new Promise(r => janeSigns(r)), hand, state: () => ({ hand: hand0 && hand0.cam.hand, done: !!st.done, T: st.T, busy, drawn: press.drawn, gl: !!press.gl, playing: !!show }), seek: t => { if (show) { show.t = t; show.hold = false; wake(); } }, hold: t => { if (show) { show.t = t; show.hold = true; wake(); } } };
})();
