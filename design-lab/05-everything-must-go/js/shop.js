/* The shop: stickers, sales, consequences, the account, Blanca, and moving between the three scenes. */
(() => {
  const de = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const make = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };
  const parts = v => v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',').split('.');
  const items = EMG.items, ids = Object.keys(items), fx = $('.fx'), till = $('.till'), sale = $('#sale'), plan = $('#plan'), end = $('#end');
  const S = { sold: new Map(), extra: 0, mine: 0, last: 0, scene: 'sale', busy: false, gun: 0, lawn: 0, nudged: false, timers: [] };
  const later = (ms, f) => { const id = setTimeout(f, ms); S.timers.push(id); return id; };
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  EMG.S = S;

  /* ---- set the type: big numerals and the headline get one box per glyph ---- */
  function split(el) {
    const walk = n => { for (const c of [...n.childNodes]) if (c.nodeType === 3) { const f = document.createDocumentFragment(); for (const ch of c.data.trim()) f.append(make('span', ch === ' ' ? 'sp' : 'g pc', ch)); c.replaceWith(f); } else walk(c); };
    walk(el); $$('.g', el).forEach((g, i) => g.style.setProperty('--i', i));
  }
  $$('[data-split]').forEach(split);
  { // the story comes apart by the word; readers of it by ear get it in one piece
    const st = $('.story'), whole = make('span', 'sr', st.textContent), set = make('span'); set.setAttribute('aria-hidden', 'true'); set.append(...st.childNodes); st.append(whole, set);
    const walk = n => { for (const c of [...n.childNodes]) { if (c.nodeType === 1) { if (!c.matches('.semi-mark')) walk(c); continue; }
      const f = document.createDocumentFragment(); let w = null; for (const t of c.data.split(/(\s+)/)) { if (!t) continue; if (/\s/.test(t)) f.append(' '); else f.append(w = make('span', 'w pc', t)); }
      const m = c.nextSibling; c.replaceWith(f); if (m && m.nodeType === 1 && m.matches('.semi-mark')) w.append(m); } };
    walk(set);
  }
  const lab = '<svg><use href="#lab"/></svg>';
  function price(el, v, cur = '$') { const [i, c] = parts(v); el.textContent = ''; if (cur) el.append(make('span', 'cur', cur)); el.append(i, make('span', 'ct', c)); return el; }
  for (const b of $$('.tag')) {
    const it = items[b.dataset.buy]; b.dataset.name = b.textContent; b.textContent = '';
    const f = make('span', 'face recto'), k = make('span', 'face verso'); f.innerHTML = k.innerHTML = lab;
    if (it) { const [i, c] = parts(it.price), p = make('span', 't2', '$' + i); p.append(make('span', 'ct', '.' + c)); f.append(make('span', 't1', it.name), p); k.append(make('span', 't2', 'Sold'), make('span', 't1 who', 'to you')); }
    else if (b.hasAttribute('data-gun')) f.append(make('span', 't1', 'Squirt gun'), make('span', 't2', 'Not for sale'));
    else k.append(make('span', 't2', 'Gone'), make('span', 't1', 'Repossessed'));
    f.setAttribute('aria-hidden', 'true'); k.setAttribute('aria-hidden', 'true'); b.append(f, k); name(b);
  }
  function name(b) { const id = b.dataset.buy, s = S.sold.get(id); b.setAttribute('aria-label', !id ? b.dataset.name : s ? `${items[id].name}, sold to ${s.by === 'you' ? 'you' : 'Blanca'}` : `Buy ${items[id].the}, $${items[id].price.toFixed(2)}`); b.toggleAttribute('aria-disabled', false); if (s) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }
  function place() { // two stickers follow a word, wherever the line breaks
    const w = $('.why').getBoundingClientRect(); if (!w.width) return;
    const at = (tag, el, fn) => { const r = el.getClientRects(), q = r[r.length - 1], t = $(tag); if (!q) return; const [x, y] = fn(q, t.offsetWidth, t.offsetHeight); t.style.left = Math.max(0, Math.min(w.width - t.offsetWidth, x - w.left)) + 'px'; t.style.top = (y - w.top) + 'px'; };
    at('.tag-semi', $('.semi-mark'), (q, tw, th) => [q.left + q.width / 2 - tw * .3, q.top - th * 1.02]);
    const g = document.createRange(); g.selectNodeContents($('.sentence')); at('.tag-sentence', g, (q, tw, th) => q.right + tw + 12 < w.right ? [q.right + 12, q.top + q.height / 2 - th * .5] : [q.right - tw, q.bottom + 7]);
  }
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(place); for (const f of ['Any', 'Copy', 'Gun']) document.fonts.load(`${f === 'Any' ? 900 : 400} 20px "Circular ${f} No E"`, 'Ee').catch(() => {}); }
  place(); let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { place(); EMG.heap.resize(floorY()); if (EMG.heap.live) slabs(true); fit(); }, 120); });

  /* ---- the till ---- */
  const say = $('.say');
  function tell(text) { say.textContent = text; if (!calm()) say.animate([{ transform: 'translateY(9px)', clipPath: 'inset(0 0 100% 0)' }, { transform: 'none', clipPath: 'inset(-20% 0 -20% 0)' }], { duration: 170, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
  EMG.tell = tell;
  const taken = () => [...S.sold.values()].reduce((a, s) => a + (s.by === 'you' ? s.price : 0), 0) + S.extra;
  const wages = () => EMG.owed.blanca - [...S.sold.values()].reduce((a, s) => a + (s.by === 'blanca' ? s.price : 0), 0);
  function sums() {
    const paid = S.scene === 'end', v = { short: paid ? 0 : Math.max(0, EMG.owed.house - taken()), till: taken(), house: EMG.owed.house, blanca: wages(), shares: 0 };
    for (const d of $$('[data-money]')) price(d, v[d.dataset.money]);
    $('[data-days]').textContent = paid ? 'None' : Math.max(1, 9 - Math.floor(S.sold.size / 3));
    const en = $('[data-enough]'); en.textContent = S.scene !== 'sale' ? 'Back' : S.sold.size === ids.length ? 'Now what?' : 'That will do'; if (S.scene !== 'sale') en.append(make('span', 'long', ' to the sale'));
  }

  /* ---- pieces on their way out ---- */
  const inView = r => r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  const turn = el => { let a = 0; const r = getComputedStyle(el).rotate; if (r !== 'none') a += parseFloat(r) * Math.PI / 180; if (el._b) a += el._b.a - el._b.ar; else { const p = el.closest('.body'); if (p && p._b) a += p._b.a - p._b.ar; } return a; };
  function letters(roots, re) {
    const out = [], seen = new Map();
    for (const root of roots) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode()) && out.length < 320) { const p = n.parentElement; if (!re.test(n.data) || p.closest('.sr,[hidden],.verso,.fx,.slip,figcaption')) continue;
        for (let i = 0; i < n.data.length; i++) { if (!re.test(n.data[i])) continue; const g = document.createRange(); g.setStart(n, i); g.setEnd(n, i + 1); const r = g.getBoundingClientRect(); if (!inView(r)) continue;
          let c = seen.get(p); if (!c) { const s = getComputedStyle(p); if (s.visibility === 'hidden') { seen.set(p, 0); } else { c = { fontFamily: s.fontFamily, fontWeight: s.fontWeight, fontStretch: s.fontStretch, fontSize: s.fontSize, color: s.color, textTransform: s.textTransform, webkitTextStroke: s.webkitTextStroke, paintOrder: s.paintOrder }; seen.set(p, c); } }
          if (c) out.push({ ch: n.data[i], x: r.left, y: r.top, w: r.width, h: r.height, a: turn(p), c }); } } }
    return out;
  }
  function ghost(l) { const e = make('span', '', l.ch); Object.assign(e.style, l.c, { left: l.x + 'px', top: l.y + 'px', lineHeight: 'normal', rotate: l.a + 'rad' }); fx.append(e); return e; }
  function copy(el) { const r = el.getBoundingClientRect(), w = el.offsetWidth || r.width, h = el.offsetHeight || r.height, c = el.cloneNode(true); c.removeAttribute('id'); c.classList.remove('body'); Object.assign(c.style, { left: r.left + r.width / 2 - w / 2 + 'px', top: r.top + r.height / 2 - h / 2 + 'px', right: 'auto', bottom: 'auto', width: w + 'px', height: h + 'px', transform: 'none', rotate: turn(el) + 'rad', zIndex: 'auto' }); return c; }
  const go = (e, frames, o) => { const a = e.animate(frames, { fill: 'both', ...o }); a.onfinish = () => e.remove(); a.oncancel = () => e.remove(); return a; };
  function peel(list, spread = 260, order = false) { // a corner lifts, holds, and then it goes
    list.forEach((l, i) => { const e = ghost(l), d = innerHeight - l.y + l.h * 2 + 60; go(e, [{ transform: 'none', easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: `translate(${-l.w * .06}px,${-l.h * .07}px) rotate(${rnd(-16, -7)}deg)`, offset: .2, easing: 'linear' }, { transform: `translate(${-l.w * .06}px,${-l.h * .05}px) rotate(${rnd(-14, -8)}deg)`, offset: .3, easing: 'cubic-bezier(.55,0,.95,.5)' }, { transform: `translate(${rnd(-90, 90)}px,${d}px) rotate(${rnd(-170, 170)}deg)` }], { duration: rnd(780, 1150), delay: order ? i * 16 : (l.x / innerWidth) * spread * .7 + rnd(0, spread * .6) }); });
  }
  function drop(e, delay = 0) { const r = e.getBoundingClientRect(); return go(e, [{ transform: 'none', easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: `translate(${rnd(-40, 40)}px,${innerHeight - r.top + 80}px) rotate(${rnd(-14, 14)}deg)` }], { duration: 760, delay }); }
  function lift(imgs) { imgs.forEach((c, i) => { fx.append(c); go(c, [{ transform: 'none', easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: 'translate(0,-10px) scale(1.035)', offset: .28, easing: 'cubic-bezier(.7,0,.9,.4)' }, { transform: `translate(${rnd(-30, 30)}px,-130vh) scale(1.035) rotate(${rnd(-5, 5)}deg)` }], { duration: 720, delay: i * 85 }); }); }
  const looks = sel => $$(sel, sceneEl()).filter(e => inView(e.getBoundingClientRect()) && getComputedStyle(e).visibility !== 'hidden');
  const sceneEl = () => S.scene === 'sale' ? sale : S.scene === 'plan' ? plan : end;
  const picture = im => { const c = copy(im); const h = im.closest('.body'); if (h) c.style.rotate = turn(h) + 'rad'; return c; };

  /* what each sale does beyond its class: [before the class is set, after it] */
  const FX = {
    e: [() => letters([sceneEl(), till], /e/i), l => peel(l)],
    head: [() => looks('.head .g').map(g => letters([g], /./)[0]).filter(Boolean), l => l.forEach((q, i) => { const e = ghost(q); e.style.transformOrigin = '50% 100%'; go(e, [{ transform: 'perspective(1100px) rotateX(0deg)', easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: 'perspective(1100px) rotateX(-89deg)', offset: .8 }, { transform: 'perspective(1100px) rotateX(-90deg)' }], { duration: 330, delay: i * 42 }); })],
    menu: [() => looks('.menu').map(copy), l => l.forEach(c => { c.style.visibility = 'visible'; fx.append(c); go(c, [{ transform: 'none' }, { transform: 'translateX(-14px)', offset: .3, easing: 'cubic-bezier(.7,0,.9,.4)' }, { transform: 'translateX(100vw)' }], { duration: 620 }); })],
    red: [() => { const col = getComputedStyle(de).getPropertyValue('--red'), out = []; for (const e of [...looks('.tag:not(.is-sold,.is-gone)'), ...looks('.redslab,.retslab,.wrongslab'), ...$$('.till .act:not(.quiet)')]) { const r = e.getBoundingClientRect(), w = e.offsetWidth, h = e.offsetHeight, d = e.matches('.tag') ? make('div') : make('div', 'flat'); if (e.matches('.tag')) { d.innerHTML = lab; d.firstChild.setAttribute('style', `width:100%;height:100%;fill:${col}`); } else d.style.background = col; Object.assign(d.style, { position: 'absolute', left: r.left + r.width / 2 - w / 2 + 'px', top: r.top + r.height / 2 - h / 2 + 'px', width: w + 'px', height: h + 'px', rotate: turn(e) + 'rad' }); out.push(d); } return out; },
      l => { const p = make('div', 'plate'); p.append(...l); document.body.append(p); go(p, [{ transform: 'none', easing: 'cubic-bezier(.2,.9,.3,1)' }, { transform: 'translate(13px,8px)', offset: .16, easing: 'linear' }, { transform: 'translate(13px,8px)', offset: .42, easing: 'cubic-bezier(.75,0,.9,.35)' }, { transform: 'translate(104vw,40px)' }], { duration: 980 }); }],
    pics: [() => looks('.pic img').filter(i => getComputedStyle(i).visibility !== 'hidden').map(picture), lift],
    margin: [() => [parseFloat(getComputedStyle(sceneEl()).paddingRight)], ([w]) => { const s = make('div'); Object.assign(s.style, { right: 0, top: 0, bottom: 0, width: w + 'px', background: 'var(--sheet)', borderLeft: '2px dashed var(--ink)', transformOrigin: '100% 100%' }); fx.append(s); go(s, [{ transform: 'none' }, { transform: 'translateX(5px) rotate(.4deg)', offset: .3, easing: 'cubic-bezier(.7,0,.9,.4)' }, { transform: 'translateX(140%) rotate(5deg)' }], { duration: 640 }); }],
    paper: [null, () => { const s = make('div', 'paper'); $('.paper').after(s); s.style.visibility = 'visible'; go(s, [{ transform: 'none', easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: 'translateY(106vh) rotate(3.5deg)' }], { duration: 900 }); }],
    caps: [null, () => looks('.head .g,h2,h3,.mast,.demo').forEach((e, i) => e.animate({ scale: ['1 1.17', '1 .95', '1 1'] }, { duration: 230, delay: Math.min(400, i * 14), easing: 'ease-out' }))],
    cents: [() => letters(looks('.ct').concat($$('.till .ct')), /[\d.]/), l => { EMG.sound.coins(); const f = till.getBoundingClientRect().top; l.forEach(q => { const e = ghost(q), d = Math.max(20, f - q.y - q.h), x = rnd(-70, 70); go(e, [{ transform: 'none', easing: 'cubic-bezier(.5,0,1,.6)' }, { transform: `translate(${x * .5}px,${d}px) rotate(${x}deg)`, offset: .42, easing: 'cubic-bezier(0,.5,.5,1)' }, { transform: `translate(${x * .8}px,${d * .74}px) rotate(${x * 2}deg)`, offset: .58, easing: 'cubic-bezier(.5,0,1,.5)' }, { transform: `translate(${x}px,${d}px) rotate(${x * 3}deg)`, offset: .74, easing: 'cubic-bezier(0,.5,.5,1)' }, { transform: `translate(${x * 1.2}px,${d * .93}px) rotate(${x * 3.4}deg)`, offset: .83, easing: 'cubic-bezier(.5,0,1,.5)' }, { transform: `translate(${x * 1.4}px,${d + 160}px) rotate(${x * 4}deg)` }], { duration: rnd(1000, 1350), delay: rnd(0, 220) }); }); }],
    semi: [() => letters([$('.semi-mark')], /;/), l => l.forEach(q => { peel([{ ...q, ch: ',' }], 1); const s = parseFloat(q.c.fontSize); peel([{ ...q, ch: '.', y: q.y - s * .3 }], 900); })],
    sentence: [() => letters([$('.sentence')], /\S/), l => peel(l, 0, true)],
    footer: [() => looks('.foot .sellable').map(copy), l => l.forEach(c => { fx.append(c); drop(c); })],
    noise: [() => { EMG.sound.gun(); EMG.quiet = true; }, null]
  };
  for (const [id, sel] of [['tv', 'tv'], ['car', 'car'], ['espresso', 'espresso'], ['wig', 'wig'], ['collar', 'collar']])
    FX[id] = [() => ({ i: looks(`.pic-${sel} img`).map(picture), n: letters(looks(`.n-${sel}`), /[\d$]/) }), d => { lift(d.i); peel(d.n, 120); }];

  /* ---- a sale ---- */
  function sell(id, by = 'you') {
    const it = items[id]; if (!it || S.sold.has(id)) return false;
    const f = FX[id] || [], gridNow = id === 'grid' && S.scene === 'sale' && !calm();
    const before = f[0] ? f[0]() : null;
    S.sold.set(id, { by, price: it.price, at: Date.now() }); S.last = Date.now(); if (by === 'you') S.mine++;
    for (const b of $$(`.tag[data-buy="${id}"]`)) { $('.who', b).textContent = by === 'you' ? 'to you' : 'to Blanca'; b.classList.add('is-sold'); name(b); }
    if (id !== 'noise') by === 'you' ? EMG.sound.gun() : EMG.sound.paper();
    if (!gridNow) de.classList.add('s-' + id);
    if (f[1] && !(calm() && id !== 'cursor') && !document.hidden) f[1](before);
    let line = it.said; if (id === 'cursor' && !EMG.pen.take()) line = it.saidTouch;
    if (id === 'grid') { if (gridNow) { fall(); line = 'The grid is sold.'; } else if (S.scene === 'sale') fall(); }
    if (EMG.heap.live) { EMG.heap.refit(); if (['bold', 'space', 'margin', 'caps', 'cents'].includes(id)) for (const ms of [240, 640]) later(ms, () => EMG.heap.refit()); }
    if (id === 'margin' || id === 'bold') { later(700, place); later(700, fit); }
    if (by === 'you') tell(line); else tell(pick(EMG.blancaLines).replace('%', it.the));
    sums(); if (by === 'you') after(); return true;
  }
  EMG.sell = sell;
  function after() {
    const n = S.sold.size;
    if (n === ids.length) return later(3600, () => tell(`That was the last of it. We are $${parts(Math.max(0, EMG.owed.house - taken()))[0]} short. Shall we talk about the squirt gun?`));
    if (EMG.blancaAfter.includes(S.mine)) later(2600, blanca);
    else if (S.mine >= 9 && !S.nudged) { S.nudged = true; later(4200, () => { if (S.scene === 'sale') tell('At this rate we can keep the porch. If that is enough, say so. There is a button.'); }); }
  }
  function blanca() {
    if (S.scene !== 'sale') return; if (S.busy) return later(2500, blanca);
    const id = EMG.blancaWants.find(i => !S.sold.has(i)); if (!id) return; sell(id, 'blanca'); slip(id);
  }
  const slipEl = $('.slip');
  function slip(id) {
    const it = items[id], row = (a, b) => { const r = make('span', 'row'); r.append(make('span', '', a), make('span', '', b)); return r; }, t = $('.slip-t'), m = v => parts(v).join('.');
    t.textContent = ''; t.append('Received from the Harpers', make('b', '', it.b), row('Against wages', m(it.price)), row('Still owing', m(wages())), row('With thanks', 'B.'));
    slipEl.classList.toggle('hers', S.sold.get('caps')?.by === 'blanca'); slipEl.hidden = false; clearTimeout(slip.t);
    if (!calm()) slipEl.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(62%)', offset: .3 }, { transform: 'translateY(60%)', offset: .42 }, { transform: 'translateY(18%)', offset: .7 }, { transform: 'translateY(16%)', offset: .8 }, { transform: 'none' }], { duration: 760, easing: 'linear' });
    slip.t = setTimeout(spike, 14000);
  }
  function spike() { if (slipEl.hidden) return; clearTimeout(slip.t); if (slipEl.contains(document.activeElement)) till.focus({ preventScroll: true }); if (calm()) { slipEl.hidden = true; return; } slipEl.animate([{ transform: 'none' }, { transform: 'translateY(105%)' }], { duration: 240, easing: 'cubic-bezier(.7,0,.9,.4)' }).onfinish = () => { slipEl.hidden = true; }; }
  $('.slip-x').addEventListener('click', spike);

  /* ---- somebody buys the grid ---- */
  const floorY = () => till.getBoundingClientRect().top;
  function slabs(again) { for (const s of $$('.slab', sale)) { if (again) { s.getAnimations().forEach(a => a.cancel()); s.style.transform = ''; } const r = s.getBoundingClientRect(); if (!inView(r) || r.top > floorY() - 40 || getComputedStyle(s).visibility === 'hidden') continue; const y = floorY() - r.top - Math.min(r.height * .36, innerHeight * .26), a = s.matches('.redslab') ? -7 : 5, x = s.matches('.redslab') ? -innerWidth * .05 : 0; s.style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`; if (!calm() && !again) s.animate([{ transform: 'none' }, { transform: 'translateY(6px) rotate(1.5deg)', offset: .16, easing: 'cubic-bezier(.5,0,.95,.55)' }, { transform: `translate(${x * .7}px,${y * 1.04}px) rotate(${a * 1.5}deg)`, offset: .62, easing: 'cubic-bezier(.1,.6,.4,1)' }, { transform: `translate(${x}px,${y * .95}px) rotate(${a * .8}deg)`, offset: .78, easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: s.style.transform }], { duration: 1350, delay: 880, fill: 'backwards' }); } }
  function fall() {
    if (calm()) { de.classList.add('s-grid'); EMG.heap.start({ root: sale, floorY: floorY(), still: true }); slabs(); return; }
    S.busy = true;
    later(1000, () => { // for one second nothing happens
      de.classList.add('s-grid'); const lead = ['.n-tv .ct .g:last-child', '.n-espresso .ct .g:last-child', '.n-tv .g:last-child', '.mast', '.head .g:last-child'].map(s => $(s, sale)).find(e => e && inView(e.getBoundingClientRect()) && getComputedStyle(e).visibility !== 'hidden');
      EMG.heap.start({ root: sale, floorY: floorY(), lead, thud: EMG.sound.thud }); slabs();
      later(2600, () => { S.busy = false; if (S.scene === 'sale' && S.sold.has('grid')) tell('It was holding everything up. One of us should have said.'); });
    });
  }

  /* ---- returns ---- */
  function restock() {
    const n = S.sold.size, secs = Math.round((Date.now() - S.last) / 1000), hers = [...S.sold.values()].some(s => s.by === 'blanca'), was = S.scene;
    S.timers.forEach(clearTimeout); S.timers = []; S.busy = false; S.sold.clear(); S.mine = 0; S.extra = 0; S.nudged = false; S.gun = 0; EMG.quiet = false; EMG.pen.back(); if (!slipEl.hidden) spike();
    for (const a of document.getAnimations()) if (fx.contains(a.effect?.target)) a.cancel(); fx.textContent = ''; $$('.plate').forEach(p => p.remove());
    for (const c of [...de.classList]) if (c.startsWith('s-')) de.classList.remove(c);
    for (const b of $$('.tag[data-buy]')) { b.classList.remove('is-sold'); name(b); }
    for (const s of $$('.slab')) { const from = s.style.transform; s.style.transform = ''; if (from && !calm()) s.animate([{ transform: from }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.3,0,.1,1)' }); }
    if (EMG.heap.live) EMG.heap.stop(!calm() && was === 'sale');
    scene('sale'); sums(); later(620, place); if (n) EMG.sound.paper();
    if (was === 'end') tell('Welcome back. We opened the sale again. We rather missed it.');
    else tell(!n ? 'You have not bought anything. We know the feeling.' : (secs <= 90 ? `Returned after ${secs} second${secs === 1 ? '' : 's'}. No questions. We had some.` : `That was ${secs} seconds. The limit is 90. We are in no position to argue.`) + (hers ? ' Blanca has sent hers back with an invoice.' : ''));
  }

  /* ---- scenes ---- */
  function scene(id) { S.scene = id; sale.hidden = id !== 'sale'; plan.hidden = id !== 'plan'; end.hidden = id !== 'end'; de.dataset.scene = id; sums(); }
  function fit() { EMG.scheme && EMG.scheme.fit && EMG.scheme.fit(); }
  function enough() {
    if (S.scene !== 'sale') { if (S.scene === 'end') return restock(); scene('sale'); scrollTo(0, 0); if (S.sold.has('grid') && !EMG.heap.live) { EMG.heap.start({ root: sale, floorY: floorY(), still: true }); slabs(); } tell(S.sold.size ? 'We are still open. There is less to be open with.' : EMG.welcome); return; }
    if (S.busy) return; S.busy = true; S.timers.forEach(clearTimeout); S.timers = []; if (!slipEl.hidden) spike();
    const over = () => { S.busy = false; if (EMG.heap.live) EMG.heap.stop(false); for (const s of $$('.slab', sale)) s.style.transform = ''; scene('plan'); scrollTo(0, 0); EMG.scheme.open(); };
    if (calm()) return over();
    if (EMG.heap.live) EMG.heap.setFloor(innerHeight + 4000); else EMG.heap.start({ root: sale, floorY: innerHeight + 4000, quick: true });
    for (const s of looks('.slab')) { const f = s.style.transform || 'none'; s.animate([{ transform: f }, { transform: `translateY(${innerHeight * 1.2}px) rotate(9deg)` }], { duration: 620, delay: 120, easing: 'cubic-bezier(.6,0,.9,.5)', fill: 'both' }).onfinish = e => e.target.cancel(); }
    setTimeout(over, 760);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    if (b.dataset.buy) { const s = S.sold.get(b.dataset.buy); if (s) { EMG.sound.no(); tell(s.by === 'you' ? EMG.againLine : EMG.againBlanca); } else if (!S.busy) { if (!slipEl.hidden) spike(); sell(b.dataset.buy); } }
    else if (b.hasAttribute('data-gun')) { EMG.sound.no(); const i = Math.min(S.gun++, 3); tell(EMG.gunLines[i]); if (i === 3) { S.gun = 0; later(1500, enough); } }
    else if (b.hasAttribute('data-lawn')) { EMG.sound.no(); tell(EMG.lawnLines[Math.min(S.lawn++, 1)]); }
    else if (b.hasAttribute('data-returns')) restock();
    else if (b.hasAttribute('data-enough')) enough();
    else if (EMG.heap.live && b.matches('.menu a')) { e.preventDefault(); tell(`${b.textContent}? In there somewhere.`); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !slipEl.hidden) spike(); });
  EMG.shop = { scene, sums, restock, parts, price, make, split, calm, taken, later, ids, $, $$, wages };
  sums(); de.dataset.scene = 'sale';
  const set = () => { place(); de.classList.remove('setting'); };
  if (document.fonts && document.fonts.load) Promise.all(['900 20px "Circular Any"', '400 20px "Circular Copy"', '400 20px "Circular Gun"'].map(f => document.fonts.load(f, 'Ab1'))).then(set, set); else set();
})();
