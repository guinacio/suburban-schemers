/* The heap. What happens to a layout when somebody buys the grid.
   A small rigid-body solver written for this page: convex polygons (several per body where a glyph needs it),
   separating axes, clipped manifolds, warm-started impulses, Coulomb friction. No library.
   Elements are never moved in the document: each keeps its place, its name and its tab order, and only gets a transform. */
(() => {
  const G = 2700, H = 1 / 120, ITER = 9, SLOP = .6, FRICTION = .52;

  /* outlines in the unit square of the element; everything not listed is a box (these capitals are nearly slabs) */
  const HULL = {
    tv: [[[.003, .594], [.13, .042], [.173, .005], [.99, .167], [.99, .953], [.222, .995], [.054, .955]]],
    car: [[[.002, .479], [.028, .318], [.178, .029], [.58, .043], [.935, .35], [.996, .643], [.968, .832], [.895, .943], [.271, .993], [.026, .811]]],
    espresso: [[[.004, .745], [.059, .192], [.118, .075], [.786, .004], [.975, .071], [.992, .803], [.958, .879], [.748, .992], [.059, .95]]],
    gun: [[[.004, .229], [.026, .182], [.156, .095], [.491, .004], [.918, .059], [.993, .206], [.86, .47], [.3, .66], [.249, .648], [.011, .304]], [[.56, .5], [.87, .45], [.941, .953], [.859, .984], [.584, .984]]],
    collar: [[[.005, .461], [.023, .276], [.225, .111], [.518, .014], [.716, .005], [.936, .106], [.986, .23], [.936, .871], [.807, .963], [.339, .982], [.018, .627]]],
    lawn: [[[.003, .353], [.055, .19], [.17, .071], [.304, .03], [.761, .004], [.952, .182], [.993, .346], [.986, .528], [.934, .691], [.82, .829], [.239, .993], [.021, .717]]],
    wig: [[[.014, .932], [.226, .164], [.319, .06], [.452, .005], [.606, .008], [.706, .065], [.763, .159], [.982, .96], [.685, .992], [.333, .992]]],
    arrow: [[[.05, .03], [.95, .59], [.05, .81]], [[.34, .64], [.55, .59], [.74, .89], [.53, .94]]],
    T: [[[0, 0], [1, 0], [1, .21], [0, .21]], [[.27, .21], [.73, .21], [.73, 1], [.27, 1]]],
    V: [[[0, 0], [1, 0], [.74, 1], [.26, 1]]],
    Y: [[[0, 0], [1, 0], [.74, .6], [.26, .6]], [[.27, .6], [.73, .6], [.73, 1], [.27, 1]]],
    7: [[[0, 0], [1, 0], [1, .3], [0, .21]], [[.48, .24], [1, .24], [.64, 1], [.12, 1]]],
    4: [[[.46, 0], [.86, 0], [1, .64], [1, .84], [.86, 1], [.46, 1], [0, .84], [0, .6]]]
  };
  let bodies = [], pins = [], held = null, contacts = new Map(), apart = new Set(), raf = 0, t = 0, still = 0, woke = 0, tick = 0, floor = 0, wide = 0, live = false, onThud = null, scrollAt = 0, last = 0, acc = 0;

  /* ---- shapes ---- */
  const area2 = p => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a; };
  function shape(b) {
    const w = b.sw, h = b.sh, key = b.el.dataset.shape || (b.el.classList.contains('g') && !document.documentElement.classList.contains('s-caps') ? b.el.textContent.toUpperCase() : '');
    let parts = HULL[key];
    if (parts) parts = parts.map(p => p.map(([x, y]) => [(x - .5) * w, (y - .5) * h]));
    else { const [l, tp, r, bt] = b.ink || [-w / 2, -h / 2, w / 2, h / 2]; parts = [[[l, tp], [r, tp], [r, bt], [l, bt]]]; }
    let A = 0, cx = 0, cy = 0, I = 0;
    for (const p of parts) {
      if (area2(p) < 0) p.reverse();
      for (let i = 0; i < p.length; i++) { const a = p[i], c = p[(i + 1) % p.length], k = a[0] * c[1] - c[0] * a[1]; A += k / 2; cx += (a[0] + c[0]) * k / 6; cy += (a[1] + c[1]) * k / 6; }
    }
    cx /= A; cy /= A; b.off = [cx, cy];
    for (const p of parts) for (let i = 0; i < p.length; i++) {
      p[i][0] -= cx; p[i][1] -= cy;
    }
    for (const p of parts) for (let i = 0; i < p.length; i++) { const a = p[i], c = p[(i + 1) % p.length], k = a[0] * c[1] - c[0] * a[1]; I += k * (a[0] * a[0] + a[0] * c[0] + c[0] * c[0] + a[1] * a[1] + a[1] * c[1] + c[1] * c[1]) / 12; }
    b.parts = parts.map(l => ({ l, w: l.map(() => [0, 0]), n: l.map(() => [0, 0]) }));
    b.im = 1 / A; b.ii = 1 / I; b.r = 0; for (const p of parts) for (const v of p) b.r = Math.max(b.r, Math.hypot(v[0], v[1]));
  }
  function pose(b) {
    const c = Math.cos(b.a), s = Math.sin(b.a); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const p of b.parts) {
      for (let i = 0; i < p.l.length; i++) { const v = p.l[i], o = p.w[i]; o[0] = b.x + v[0] * c - v[1] * s; o[1] = b.y + v[0] * s + v[1] * c; if (o[0] < x0) x0 = o[0]; if (o[0] > x1) x1 = o[0]; if (o[1] < y0) y0 = o[1]; if (o[1] > y1) y1 = o[1]; }
      for (let i = 0; i < p.w.length; i++) { const a = p.w[i], d = p.w[(i + 1) % p.w.length], ex = d[0] - a[0], ey = d[1] - a[1], L = Math.hypot(ex, ey) || 1; p.n[i][0] = ey / L; p.n[i][1] = -ex / L; }
    }
    b.x0 = x0; b.y0 = y0; b.x1 = x1; b.y1 = y1;
  }

  /* ---- narrow phase ---- */
  function widest(A, B) { // best separating face of A against B
    let best = -1e9, face = 0;
    for (let i = 0; i < A.w.length; i++) { const n = A.n[i], v = A.w[i]; let m = 1e9; for (const q of B.w) { const d = (q[0] - v[0]) * n[0] + (q[1] - v[1]) * n[1]; if (d < m) m = d; } if (m > best) { best = m; face = i; } if (m > 0) break; }
    return [best, face];
  }
  function collide(P, Q, out, tag) {
    const [sa, fa] = widest(P, Q); if (sa > 0) return; const [sb, fb] = widest(Q, P); if (sb > 0) return;
    let R = P, I = Q, f = fa, flip = false; if (sb > sa + .4) { R = Q; I = P; f = fb; flip = true; }
    const n = R.n[f], v1 = R.w[f], v2 = R.w[(f + 1) % R.w.length]; let k = 0, m = 1e9;
    for (let i = 0; i < I.n.length; i++) { const d = I.n[i][0] * n[0] + I.n[i][1] * n[1]; if (d < m) { m = d; k = i; } }
    let a = I.w[k], b = I.w[(k + 1) % I.w.length]; const tx = -n[1], ty = n[0]; // along the face, v1 to v2
    const lo = v1[0] * tx + v1[1] * ty, hi = v2[0] * tx + v2[1] * ty, L0 = Math.min(lo, hi), L1 = Math.max(lo, hi);
    let pa = a[0] * tx + a[1] * ty, pb = b[0] * tx + b[1] * ty; if (pa > pb) { [a, b] = [b, a]; [pa, pb] = [pb, pa]; }
    if (pb < L0 || pa > L1) return; const cut = (p, q, pp, pq, at) => { const u = (at - pp) / ((pq - pp) || 1); return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; };
    const c1 = pa < L0 ? cut(a, b, pa, pb, L0) : a, c2 = pb > L1 ? cut(a, b, pa, pb, L1) : b;
    [c1, c2].forEach((c, i) => { const s = (c[0] - v1[0]) * n[0] + (c[1] - v1[1]) * n[1]; if (s <= 0) out.push({ x: c[0] - n[0] * s / 2, y: c[1] - n[1] * s / 2, nx: flip ? -n[0] : n[0], ny: flip ? -n[1] : n[1], s, id: tag + (flip ? 32 : 0) + f * 2 + i, pn: 0, pt: 0 }); });
  }

  /* ---- one step ---- */
  const WALL = { im: 0, ii: 0, vx: 0, vy: 0, w: 0, x: 0, y: 0, wall: true };
  function step(rate) {
    t += H; const N = bodies.length, next = new Map(), man = [];
    for (const b of bodies) if (t >= b.t0 && !b.im0) { b.vy += G * H; b.vx *= .9995; b.w *= .998; }
    // a pin through one corner: each piece tips before it goes
    pins = pins.filter(p => t < p.until);
    const add = (key, A, B, list) => { const old = contacts.get(key); if (old) for (const c of list) for (const o of old) if (o.id === c.id) { c.pn = o.pn; c.pt = o.pt; } next.set(key, list); man.push([A, B, list]); };
    for (let i = 0; i < N; i++) {
      const A = bodies[i]; if (t < A.t0) continue;
      // floor and walls
      const list = []; let id = 0;
      for (const p of A.parts) for (const v of p.w) { id++;
        if (v[1] > floor) list.push({ x: v[0], y: floor, nx: 0, ny: -1, s: floor - v[1], id, pn: 0, pt: 0 });
        if (v[0] < 0) list.push({ x: 0, y: v[1], nx: 1, ny: 0, s: v[0], id: id + 100, pn: 0, pt: 0 });
        if (v[0] > wide) list.push({ x: wide, y: v[1], nx: -1, ny: 0, s: wide - v[0], id: id + 200, pn: 0, pt: 0 });
      }
      if (list.length && !A.im0) add('w' + A.id, WALL, A, list);
      for (let j = i + 1; j < N; j++) {
        const B = bodies[j]; if (t < B.t0 || A.layer !== B.layer || A.x1 < B.x0 || B.x1 < A.x0 || A.y1 < B.y0 || B.y1 < A.y0) continue;
        if (A.im0 && B.im0) continue; const key = A.id * 1024 + B.id, l = []; let k = 0;
        for (const p of A.parts) for (const q of B.parts) { collide(p, q, l, k * 64); k++; }
        // pieces that were printed over one another do not fight until they have come apart
        if (!l.length) { apart.add(key); continue; }
        if (!apart.has(key) && t < Math.max(A.t0, B.t0) + 1.5) continue;
        if (A.im0 || B.im0) { const [s, f] = A.im0 ? [A, B] : [B, A]; if (Math.hypot(f.vx, f.vy) > 150) rouse(s); }
        add(key, A, B, l);
      }
    }
    contacts = next;
    for (const [A, B, l] of man) for (const c of l) {
      c.ax = c.x - A.x; c.ay = c.y - A.y; c.bx = c.x - B.x; c.by = c.y - B.y; if (A.wall) c.ax = c.ay = 0;
      const an = c.ax * c.ny - c.ay * c.nx, bn = c.bx * c.ny - c.by * c.nx, at = c.ax * c.nx + c.ay * c.ny, bt = c.bx * c.nx + c.by * c.ny; // tangent = (-ny, nx)
      c.mn = 1 / (A.im + B.im + an * an * A.ii + bn * bn * B.ii); c.mt = 1 / (A.im + B.im + at * at * A.ii + bt * bt * B.ii);
      const rvx = B.vx - B.w * c.by - A.vx + A.w * c.ay, rvy = B.vy + B.w * c.bx - A.vy - A.w * c.ax, vn = rvx * c.nx + rvy * c.ny;
      c.bias = Math.min(260, .16 / H * Math.max(0, -c.s - SLOP)) + (vn < -420 ? -vn * .16 : 0);
      if (onThud && vn < -380 && B.im) onThud(-vn, 1 / B.im);
      imp(A, B, c, c.pn, c.pt);
    }
    for (let it = 0; it < ITER; it++) {
      for (const p of pins) pull(p, 1);
      if (held) pull(held, .32);
      for (const [A, B, l] of man) for (const c of l) {
        let rvx = B.vx - B.w * c.by - A.vx + A.w * c.ay, rvy = B.vy + B.w * c.bx - A.vy - A.w * c.ax;
        let dt = -(rvx * -c.ny + rvy * c.nx) * c.mt; const mx = FRICTION * c.pn, ot = c.pt; c.pt = Math.max(-mx, Math.min(mx, ot + dt)); imp(A, B, c, 0, c.pt - ot);
        rvx = B.vx - B.w * c.by - A.vx + A.w * c.ay; rvy = B.vy + B.w * c.bx - A.vy - A.w * c.ax;
        const dn = (c.bias - (rvx * c.nx + rvy * c.ny)) * c.mn, on = c.pn; c.pn = Math.max(0, on + dn); imp(A, B, c, c.pn - on, 0);
      }
    }
    let up = 0; const look = ++tick % 60 === 0, idle = t - woke;
    for (const b of bodies) {
      if (b.im && !b.im0) up++; if (t < b.t0 || b.im0) continue;
      const sp = Math.hypot(b.vx, b.vy); if (sp > 3600) { b.vx *= 3600 / sp; b.vy *= 3600 / sp; } b.w = Math.max(-14, Math.min(14, b.w));
      b.x += b.vx * H; b.y += b.vy * H; b.a += b.w * H; if (b.y > floor + 400) { b.y = -b.r; b.vy = 0; } pose(b);
      // big pieces can press a small one through a wall: ease it back in
      if (t > b.t0 + 1.2) { const dx = b.x0 < -5 ? -5 - b.x0 : b.x1 > wide + 5 ? wide + 5 - b.x1 : 0, dy = b.y1 > floor + 5 ? floor + 5 - b.y1 : 0; if (dx || dy) { b.x += dx * .2; b.y += dy * .2; pose(b); } }
      // twice a second: a piece that has got nowhere since last time lies down, and weighs nothing to the others until it is touched
      if (look && t > b.t0 + 1) { const m = Math.abs(b.x - b.px) + Math.abs(b.y - b.py) + Math.abs(b.a - b.pa) * b.r; if (!held && idle > .8 && m < (idle > 9 ? 40 : idle > 5 ? 6 : 1.4)) { b.im0 = b.im; b.ii0 = b.ii; b.im = b.ii = b.vx = b.vy = b.w = 0; } }
      if (look) { b.px = b.x; b.py = b.y; b.pa = b.a; }
    }
    still = up || held || pins.length ? 0 : still + 1;
  }
  const rouse = b => { if (b.im0) { b.im = b.im0; b.ii = b.ii0; b.im0 = 0; b.px = 1e6; } };
  function imp(A, B, c, n, tt) {
    const x = c.nx * n - c.ny * tt, y = c.ny * n + c.nx * tt;
    if (!A.wall) { A.vx -= x * A.im; A.vy -= y * A.im; A.w -= (c.ax * y - c.ay * x) * A.ii; }
    B.vx += x * B.im; B.vy += y * B.im; B.w += (c.bx * y - c.by * x) * B.ii;
  }
  function pull(p, stiff) { // hold a point of a body to a point of the window
    const b = p.b, c = Math.cos(b.a), s = Math.sin(b.a), rx = p.lx * c - p.ly * s, ry = p.lx * s + p.ly * c;
    const ex = b.x + rx - p.x, ey = b.y + ry - p.y, k = .18 / H, vx = b.vx - b.w * ry + ex * k, vy = b.vy + b.w * rx + ey * k;
    const a = b.im + b.ii * ry * ry, d = b.im + b.ii * rx * rx, o = -b.ii * rx * ry, det = a * d - o * o;
    const ix = -(d * vx - o * vy) / det * stiff, iy = -(a * vy - o * vx) / det * stiff;
    b.vx += ix * b.im; b.vy += iy * b.im; b.w += (rx * iy - ry * ix) * b.ii;
  }

  /* ---- drawing ---- */
  // a sticker is already printed at an angle (a0, in CSS rotate, which applies first): undo it, move, then turn
  const css = (x, y, a, a0) => (a0 ? `rotate(${(-a0).toFixed(4)}rad) ` : '') + `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${a.toFixed(4)}rad)`;
  function draw() {
    for (const b of bodies) {
      const c = Math.cos(b.a), s = Math.sin(b.a), ex = b.x - b.off[0] * c + b.off[1] * s, ey = b.y - b.off[0] * s - b.off[1] * c; // centre of the element
      b.el.style.transform = css(ex - b.hx, ey - b.hy, b.a, b.a0); b.ex = ex; b.ey = ey;
      for (const k of b.riders) { const da = b.a - b.ar, cc = Math.cos(da), ss = Math.sin(da); k.el.style.transform = css(ex + k.dx * cc - k.dy * ss - k.hx, ey + k.dx * ss + k.dy * cc - k.hy, da + k.a0, k.a0); }
    }
  }
  function frame(now) {
    raf = 0; if (!live) return; if (document.hidden) { last = 0; return; }
    acc = Math.min(.05, acc + (last ? (now - last) / 1000 : 1 / 60)); last = now;
    while (acc >= H) { step(); acc -= H; }
    draw(); if (still < 50) raf = requestAnimationFrame(frame); else last = 0;
  }
  const wake = () => { still = 0; woke = t; bodies.forEach(rouse); if (live && !raf) { last = 0; raf = requestAnimationFrame(frame); } };

  /* ---- coming apart and going back ---- */
  const rot = el => { const r = getComputedStyle(el).rotate; return r && r !== 'none' ? parseFloat(r) * Math.PI / 180 : 0; };
  const measure = el => { const r = el.getBoundingClientRect(); return { hx: r.left + r.width / 2, hy: r.top + r.height / 2, sw: el.offsetWidth || r.width, sh: el.offsetHeight || r.height }; };
  function ink(el, m) { // text blocks: the box of the lines, not of the column
    if (!el.matches('.txt,.pc:not(.g,.pic,.arrow,.act,.demo)')) return null;
    const q = document.createRange(); q.selectNodeContents(el); const r = q.getBoundingClientRect(); if (!r.width) return null;
    return [r.left - m.hx - 2, r.top - m.hy - 2, r.right - m.hx + 2, r.bottom - m.hy + 2];
  }
  let ids = 1;
  function add(el, layer, rand) {
    const m = measure(el), b = { id: ids++, el, layer, ...m, a0: rot(el), vx: 0, vy: 0, w: 0, t0: 0, im0: 0, riders: [] }; b.a = b.a0; b.ar = b.a; b.ink = ink(el, m);
    if (m.sw < 3 || m.sh < 3) return null;
    shape(b); b.x = m.hx + b.off[0] * Math.cos(b.a) - b.off[1] * Math.sin(b.a); b.y = m.hy + b.off[0] * Math.sin(b.a) + b.off[1] * Math.cos(b.a); pose(b);
    el.classList.add('body'); b.el._b = b; bodies.push(b); return b;
  }
  const shown = el => el.checkVisibility ? el.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true }) : !!el.offsetParent && getComputedStyle(el).visibility !== 'hidden';

  // a sold letter E is a blank glyph: it has a place but no weight
  const seen = el => shown(el) && !(el.classList.contains('g') && /e/i.test(el.textContent) && document.documentElement.classList.contains('s-e'));

  EMG.heap = {
    get live() { return live; },
    /* opts: root, floorY, still (reduced motion: compute the resting heap, show only that), thud */
    start(opts) {
      const view = innerHeight; live = true; t = 0; still = 0; woke = 2; acc = 0; last = 0; bodies = []; pins = []; contacts = new Map(); apart = new Set(); held = null; ids = 1;
      floor = opts.floorY; wide = document.documentElement.clientWidth; onThud = opts.still ? null : opts.thud; scrollAt = scrollY;
      let seed = 20051221; const rnd = () => ((seed = seed * 16807 % 2147483647) - 1) / 2147483646;
      const all = [...opts.root.querySelectorAll('.pc')].filter(e => seen(e) && !(opts.skip && opts.skip(e)));
      const tags = [...opts.root.querySelectorAll('.tag')].filter(seen);
      const here = el => { const r = el.getBoundingClientRect(); return r.bottom > 4 && r.top < floor - 4 && r.width > 0; };
      const front = el => el.matches('.txt,.act,.menu a,.mast,.since') || el.closest('.account,.foot,.returns') ? 1 : 0;
      let rain = 0, room = wide * view * .5; // the pile may fill about half of the window, no more
      const rest = []; for (const el of all) { if (here(el)) { const b = add(el, front(el)); if (b) { b.here = true; if (!b.layer) room -= 1 / b.im; } } else if (el.hasAttribute('data-rain') || el.getBoundingClientRect().bottom <= 4 && !front(el)) rest.push(el); }
      for (const el of rest) { const r = el.getBoundingClientRect(), a = r.width * r.height * .8; if (a > room) continue; const b = add(el, 0); if (b) { b.here = false; room -= a; } }
      for (const el of tags) {
        const host = el.dataset.on && opts.root.querySelector(el.dataset.on), hb = host && host._b && bodies.includes(host._b) ? host._b : null;
        const on = hb && measure(el); // it rides only if it is stuck on the thing, not beside it
        if (on && Math.abs(on.hx - hb.hx) < hb.sw / 2 && Math.abs(on.hy - hb.hy) < hb.sh / 2 + 8) { const m = on; hb.riders.push({ el, dx: m.hx - hb.hx, dy: m.hy - hb.hy, hx: m.hx, hy: m.hy, a0: rot(el) }); el.classList.add('body'); el._b = hb; }
        else { const h = here(el); if (!h) el.classList.add('rained'); const b = add(el, 1); if (b) { b.here = h; b.tag = true; } }
      }
      // choreography: one small thing lets go, then another, then everything that was leaning on them
      const first = bodies.filter(b => b.here), lead = opts.lead && opts.lead._b;
      for (const b of bodies) {
        if (b.here) {
          const d = (b.x / wide) * .28 + (1 - Math.min(1, b.y / floor)) * .5 + rnd() * .34; b.t0 = .82 + d;
          if (b === lead) b.t0 = 0;
          const big = b.sw * b.sh > 9000 || b.r > 60, side = rnd() < .5 ? 0 : 1, p = b.parts[0].l, c = p.reduce((q, v) => (v[1] * 1.2 + (side ? -v[0] : v[0]) < q[1] * 1.2 + (side ? -q[0] : q[0]) ? v : q));
          if (rnd() < .8) { const cs = Math.cos(b.a), sn = Math.sin(b.a); pins.push({ b, lx: c[0], ly: c[1], x: b.x + c[0] * cs - c[1] * sn, y: b.y + c[0] * sn + c[1] * cs, until: b.t0 + (b === lead ? .5 : .16 + rnd() * (big ? .3 : .22)) }); }
          else b.w = (rnd() - .5) * 2.4;
        } else { // from the other pages of the circular
          b.t0 = 1.75 + rain * .055; b.x = b.r + rnd() * Math.max(1, wide - 2 * b.r); b.y = -b.r - 30 - rnd() * 240; b.a = b.a0 + (rnd() - .5) * 1.6; b.ar = b.a0; b.w = (rnd() - .5) * 3; b.vy = 300; rain++; pose(b);
        }
        b.ar = b.a0;
      }
      if (opts.quick) { pins = []; for (const b of bodies) if (b.here) { b.t0 = rnd() * .2; b.w = (rnd() - .5) * 3; } bodies = bodies.filter(b => b.here); }
      document.documentElement.classList.add('is-heap');
      if (opts.still) { for (let i = 0; i < 120 * 7 && still < 40; i++) step(); draw(); live = true; }
      else raf = requestAnimationFrame(frame);
      if (opts.still) draw();
    },
    /* something in the pile has been sold, or changed size: the pile notices */
    refit() {
      if (!live) return; if (scrollY !== scrollAt) scrollTo(0, scrollAt); for (const b of bodies) { b.el.style.transform = 'none'; for (const k of b.riders) k.el.style.transform = 'none'; }
      const gone = [];
      for (const b of bodies) { const m = measure(b.el); if (!seen(b.el) || m.sw < 3) { gone.push(b); continue; } const ex = b.ex ?? b.x, ey = b.ey ?? b.y; rouse(b); Object.assign(b, m); b.ink = ink(b.el, m); shape(b); const c = Math.cos(b.a), s = Math.sin(b.a); b.x = ex + b.off[0] * c - b.off[1] * s; b.y = ey + b.off[0] * s + b.off[1] * c; pose(b); for (const k of b.riders) { const r = measure(k.el); k.hx = r.hx; k.hy = r.hy; } }
      bodies = bodies.filter(b => !gone.includes(b));
      for (const g of gone) for (const k of g.riders) { // a sticker whose thing has gone falls on its own
        const da = g.a - g.ar, cc = Math.cos(da), ss = Math.sin(da), x = (g.ex ?? g.x) + k.dx * cc - k.dy * ss, y = (g.ey ?? g.y) + k.dx * ss + k.dy * cc;
        const b = add(k.el, 1); if (b) { b.x = x; b.y = y; b.a = b.a0 + da; b.ar = b.a0; b.w = 1.5; pose(b); }
      }
      apart = new Set(); const now = t; for (const b of bodies) b.t0 = Math.min(b.t0, now); contacts = new Map(); draw(); wake();
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) { for (let i = 0; i < 480; i++) step(); draw(); }
    },
    nudge() { for (const b of bodies) { b.vy -= 200 + 500 * Math.random(); b.w += (Math.random() - .5) * 4; } wake(); },
    resize(y) { if (!live) return; wide = document.documentElement.clientWidth; if (floor < innerHeight + 2000) floor = y; this.refit(); }, // a floor that has been taken away stays away
    setFloor(y) { floor = y; apart = new Set(); wake(); },
    stop(back) {
      if (!live) return; live = false; cancelAnimationFrame(raf); raf = 0; const de = document.documentElement, els = bodies.flatMap(b => [b.el, ...b.riders.map(k => k.el)]);
      const clear = () => { for (const e of els) { e.style.transform = ''; e.classList.remove('body', 'held', 'rained'); e._b = null; } de.classList.remove('is-heap', 'coming-back'); };
      if (back) { els.forEach((e, i) => e.style.setProperty('--i', i % 40)); de.classList.add('coming-back'); void de.offsetWidth; for (const e of els) e.style.transform = 'none'; setTimeout(clear, 1150); } else clear();
      bodies = []; pins = []; held = null;
    },
    get scrollAt() { return scrollAt; }, get count() { return bodies.length; }, get top() { return Math.min(...bodies.map(b => b.y0)); }, bench(n) { const a = performance.now(); for (let i = 0; i < n; i++) step(); return (performance.now() - a) / n; }, get still() { return still >= 50; }
  };

  /* ---- hands ---- */
  let down = null;
  addEventListener('pointerdown', e => {
    if (!live || e.button || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const el = e.target.closest && e.target.closest('.body'), b = el && el._b; if (!b) return;
    down = { id: e.pointerId, x: e.clientX, y: e.clientY, b, el, moved: false };
    const c = Math.cos(-b.a), s = Math.sin(-b.a), dx = e.clientX - b.x, dy = e.clientY - b.y; down.lx = dx * c - dy * s; down.ly = dx * s + dy * c;
  }, true);
  addEventListener('pointermove', e => {
    if (!down || e.pointerId !== down.id) return;
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { down.moved = true; held = { b: down.b, lx: down.lx, ly: down.ly }; down.el.classList.add('held'); }
    if (down.moved) { held.x = e.clientX; held.y = e.clientY; wake(); }
  });
  const up = e => {
    if (!down || e.pointerId !== down.id) return; const d = down; down = null; held = null; d.el.classList.remove('held');
    if (d.moved) { const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 60); }
    else if (!d.el.matches('button')) { d.b.vy -= 520; d.b.w += (Math.random() - .5) * 7; d.b.vx += (Math.random() - .5) * 260; } // a poke
    wake();
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && live) wake(); });
  addEventListener('scroll', () => { if (live && scrollY !== scrollAt) scrollTo(0, scrollAt); });
})();
