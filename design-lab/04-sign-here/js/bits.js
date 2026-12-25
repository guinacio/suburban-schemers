/* The small mechanisms on the form: boxes that answer, entries struck out, a witness who cannot hold a line, a proof with four mistakes. */
window.FormBits = function (kit) {
  'use strict';
  const { $, $$, R, calm, Press, Face } = kit;
  const later = (f, t) => calm.matches ? f() : setTimeout(f, t);
  const seen = (el, f, m = '0px 0px -22% 0px') => { if (calm.matches || !('IntersectionObserver' in window)) return f(); const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin: m }); o.observe(el); };

  /* 2f */
  const ex = $('#exists'), ring = $('#ringing');
  ex.addEventListener('change', () => { if (!ex.checked) return; later(() => { ex.closest('.fld').classList.add('no'); ex.disabled = true; ring.hidden = false; }, 1100); });

  /* 6: the clerk has telephoned */
  const NS = 'http://www.w3.org/2000/svg';
  $$('.struck').forEach((tr, i) => { const th = tr.cells[0], s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'), sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = '. Struck out.'; tr.cells[2].append(sr); s.setAttribute('class', 'strike'); s.setAttribute('aria-hidden', 'true'); s.append(p); th.append(s);
    const draw = () => { const w = tr.offsetWidth, h = tr.offsetHeight, a = Math.sin(i * 7.3 + 1), b = Math.cos(i * 4.1); s.style.width = w + 'px'; s.style.height = h + 'px'; s.setAttribute('viewBox', `0 0 ${w} ${h}`); const card = innerWidth < 761, y = card ? 13 + th.offsetHeight * .52 : h * .5, e = w * (.90 + .06 * a); p.setAttribute('d', `M${10 + 8 * b} ${y + 5 * a}C${w * .25} ${y - 9 + 5 * b} ${w * .5} ${y + 10 * a} ${w * .72} ${y - 3}S${e - 30} ${y + 9 * b} ${e} ${y - 6 * a}` + (i === 3 ? `C${e + 20} ${y - 14} ${e - 60} ${y + 16} ${w * .5} ${y + 7}S${w * .2} ${y + 13} ${w * .12} ${y + 9}` : '')); p.style.setProperty('--l', Math.ceil(p.getTotalLength()) + 2); };
    draw(); addEventListener('resize', draw); document.fonts.ready.then(draw); });
  seen($('.jobs'), () => $('.jobs').classList.add('go'));

  /* 7 */
  const office = $('#office'); $$('.reasons input').forEach(i => i.addEventListener('change', () => { office.textContent = i.dataset.r; }));

  /* 8: Frank */
  $$('[data-wobble]').forEach((el, k) => { const sup = el.querySelector('sup'), text = el.firstChild.textContent, sr = document.createElement('span'), box = document.createElement('span'); sr.className = 'sr'; sr.textContent = text; box.setAttribute('aria-hidden', 'true'); box.className = 'hand'; let n = k * 31;
    text.split(' ').forEach((w, j, A) => { const q = document.createElement('span'); q.className = 'w'; for (const ch of w) { const s = document.createElement('span'); n++; const a = Math.sin(n * 12.9) * 43758.5, r = a - Math.floor(a) - .5; s.textContent = ch; s.style.setProperty('--r', (r * 13).toFixed(1) + 'deg'); s.style.setProperty('--y', (Math.sin(n * 1.9) * .055 + r * .05).toFixed(3) + 'em'); s.style.setProperty('--d', (n % 40) * 22 + 'ms'); q.append(s); } if (j === A.length - 1 && sup) q.append(sup); box.append(q, ' '); });
    el.textContent = ''; el.append(sr, box); seen(el, () => el.classList.add('go')); });

  /* the proof */
  const proof = $('#proof'), say = $('#say'), count = $('#count'); let found = 0;
  const LINES = { fun: 'Fun is not transferred at this window.', zero: 'One zero short. That is $360,000,000, or one key.', dick: 'The originator is Jack. Force of habit.', reg: 'In register. He has stopped squinting.' };
  const good = id => { found++; count.textContent = found + ' of 4 corrected'; say.textContent = LINES[id]; if (found === 4) { later(() => { say.textContent = 'He looks at it twice. He asks if it has always said that. It has now.'; proof.classList.add('clean'); }, 1900); } };
  $$('.ln button').forEach(b => b.addEventListener('click', () => { if (b.dataset.ok) { say.textContent = b.dataset.ok; return; } if (b.dataset.done) return; b.dataset.done = 1; const was = document.createElement('s'); was.className = 'was'; was.textContent = b.textContent; b.textContent = b.dataset.fix; b.prepend(was); b.closest('.ln').classList.add('fixed'); good(b.dataset.bad); }));
  seen($('.fan'), () => proof.classList.add('go'), '0px 0px -30% 0px');

  /* the see-through register: each plate prints half of the same mark, in pieces */
  const T = $('#target'), c = document.createElement('canvas'); T.append(c); const press = new Press(c, '#ecedf4'); let off = { x: 34, y: -31 }, locked = false, S = 0, plates = [], raf = 0, lens = { x: -999, y: 0, r: 80, bulge: 0, px: 0, py: 0 };
  function build() { plates.forEach(p => press.drop(p)); plates = []; const V = new window.Pen(1 << 14), W = new window.Pen(1 << 14), B = R.bankCam, m = 200; /* 400 x 400 */
    R.net(V, B, { x: m, y: m, r0: 128, r1: 178, N: 24, K: 14, w: .9 }); R.net(W, B, { x: m, y: m, r0: 112, r1: 162, N: 24, K: 14, w: .9 }); R.lace(W, B, { x: m, y: m, r: 184, a: 7, m: 48, K: 2, w: .8, q: 36, mirror: true });
    for (const [r, w, p] of [[180, 1.6, V], [110, .8, W], [104, 1.8, V]]) R.circle(p, m, m, r, w, 240);
    const g = R.set('fig', '$', 190, { x: 0, y: 0 }), dx = m - g.width / 2, dy = m + 62; for (const q of g) { for (const r of q.rings) for (let i = 0; i < r.length; i += 2) { r[i] += dx; r[i + 1] += dy; } q.box = [q.box[0] + dx, q.box[1] + dy, q.box[2] + dx, q.box[3] + dy]; }
    for (const q of g) for (let y = Math.ceil(q.box[1] / 3) * 3; y < q.box[3]; y += 3) { const t = R.cuts(q.rings, 0, y + 1e-3, 1, 0); for (let i = 0; i + 1 < t.length; i += 2) { let a = t[i]; while (a < t[i + 1] - .01) { const cell = Math.floor((a - y * .6) / 17), e = Math.min(t[i + 1], (cell + 1) * 17 + y * .6 + .001), p = (cell + Math.floor(y / 24)) & 1 ? V : W; if (e - a > .2) { p.up(); p.to(a, y, 2.5, 0); p.to(e, y, 2.5, 0); } a = e + .001; } } }
    for (const [p, r] of [[V, 9], [W, 6]]) for (const [x, y] of [[24, 24], [376, 24], [24, 376], [376, 376]]) { R.circle(p, x, y, r, .9, 40); R.rule(p, x - 14, y, x + 14, y, .8); R.rule(p, x, y - 14, x, y + 14, .8); }
    plates.push(press.plate(window.zip(W), { ink: Face.INK.T, sign: 1, me: 'T' }), press.plate(window.zip(V), { ink: Face.INK.V, sign: .5, me: 'V' })); }
  function size() { const w = T.clientWidth; if (!w || w === S) return; S = w; press.size(w, w, Math.min(window.devicePixelRatio || 1, 2)); c.style.width = c.style.height = w + 'px'; paint(); }
  function paint() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const k = S / 470, o = 35 * k; press.draw(p => p.me === 'T' ? { s: k, x: o + off.x * k, y: o + off.y * k, r: off.x * .0009 } : { s: k, x: o, y: o }, { T: 0, lens }); }); }
  function put(x, y) { if (locked) return; off.x = R.clamp(x, -60, 60); off.y = R.clamp(y, -60, 60); const d = Math.hypot(off.x, off.y); if (d < 5) { locked = true; T.setAttribute('aria-valuetext', 'In register.'); T.setAttribute('aria-valuenow', 0); T.classList.add('ok'); const a = { ...off }, t0 = performance.now(), go = () => { const t = calm.matches ? 1 : Math.min(1, (performance.now() - t0) / 420), e = Math.exp(-t * 5) * Math.cos(t * 16) * (1 - t); off.x = a.x * e; off.y = a.y * e; paint(); if (t < 1) requestAnimationFrame(go); else { off.x = off.y = 0; paint(); } }; go(); good('reg'); return; } T.setAttribute('aria-valuenow', Math.round(d)); T.setAttribute('aria-valuetext', Math.round(d) + ' units out of register. Use the arrow keys to move the teal plate.'); paint(); }
  let grab = null; T.addEventListener('pointerdown', e => { if (locked || e.button) return; grab = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y }; T.setPointerCapture(e.pointerId); });
  T.addEventListener('pointermove', e => { if (!grab) return; const k = 470 / S; put(grab.ox + (e.clientX - grab.x) * k, grab.oy + (e.clientY - grab.y) * k); if (locked) grab = null; }); for (const n of ['pointerup', 'pointercancel']) T.addEventListener(n, () => { grab = null; });
  T.addEventListener('keydown', e => { const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (d) { e.preventDefault(); put(off.x + d[0], off.y + d[1]); } });
  build(); size(); addEventListener('resize', size); press.onrestore = paint; seen(T, () => { S = 0; size(); }, '300px');
};
