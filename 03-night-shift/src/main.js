// Night Shift. The page is a tape: native scroll is the timeline, everything on the desk is a function of it.
// Built with: esbuild src/main.js --bundle --minify --format=iife --target=es2020 --define:DEV=false --outfile=night.js
import { Color } from 'three';
import { Stage } from './stage.js';
import { clamp, mix, outBack, paintSigns, smooth, span } from './kit.js';
import { devTools } from './dev.js';
import { RH, RW, target } from './look.js';
import { elevator, carpark, stairs } from './places1.js';
import { store, yard, bank } from './places2.js';
import { headshop, coffee, green } from './places3.js';
import { town, road } from './town.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const END = 138, DAWN = 120, still = matchMedia('(prefers-reduced-motion: reduce)');
const el = { tape: $('.tape'), desk: $('.desk'), wall: $('.wall'), cv: $('.wall canvas'), mons: $$('.mon'), big: $('.big'), back: $('.back'), clock: $('.clock'), play: $('.play'), prev: $('.prev'), next: $('.next'), range: $('.roll input'), head: $('.head'), bars: $('.bars'), jog: $('.jog'), turn: $('.turn'), log: $('.log'), paper: $('.paper'), empty: $('.empty'), open: $('.open'), again: $('.again'), out: $('.out'), wake: $('.wake') };

// ------------------------------------------------------------------ the tape
const S = { T: 0, goal: 0, play: false, wind: 0, dir: 1, sel: null, auto: 4, bigU: 0, shown: null, swung: [], from: null, dirty: true, live: false, seen: true };
const clockAt = (t) => { const m = 21 * 60 + Math.floor(t <= DAWN ? t * 4 : 480 + (t - DAWN) * .8); return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
let pps = 80; const phone = () => innerWidth <= 600;
const setY = (t) => scrollTo(0, Math.round(el.tape.offsetTop + t * pps));
const readY = () => clamp((scrollY - el.tape.offsetTop) / pps, 0, END);

// ------------------------------------------------------------------ the log. The copy lives in the HTML; here it only gets typed.
const log = $$('.entries li').map((li) => {
  const line = $('.line', li), words = [];
  const wrap = (node) => { for (const c of [...node.childNodes]) { if (c.nodeType === 3) { const f = document.createDocumentFragment(); for (const p of c.textContent.split(/(\s+)/)) { if (!p.trim()) { f.append(p); continue; } const w = document.createElement('span'); w.className = 'w'; w.textContent = p; f.append(w); words.push(w); } c.replaceWith(f); } else wrap(c); } };
  wrap(line); const said = words.length; $$('.more', li).forEach(wrap);
  return { li, t: +li.dataset.t, cam: li.dataset.cam ? +li.dataset.cam : null, at: +(li.dataset.at || 0), words, said, top: 0, bottom: 0, n: -1 };
});
const stops = [{ at: 0 }, ...log.filter((e) => e.t > 0)].map((e) => e.at).sort((a, b) => a - b); // where a reader without motion stands still
const notes = $$('.notes li');
let solo = null;
function measure() { for (const e of log) { e.top = e.li.offsetTop; e.bottom = e.top + e.li.offsetHeight; } S.logH = el.log.clientHeight; S.pin = phone() ? 0 : S.logH * (solo == null ? .74 : .8); typed(true); }
function typed(force) {
  const T = S.T, calm = still.matches; let y = 0, any = false;
  for (const e of log) {
    if (solo != null && e.cam !== solo) continue; const u = T - e.t, on = u >= 0; any = any || on;
    const n = !on ? 0 : calm || force === 'all' ? 1e9 : Math.floor(u * 11);
    if (n !== e.n || on !== e.on || force) { const m = Math.min(n, e.words.length), k = Math.min(e.n < 0 || force ? 0 : e.n, e.words.length); for (let i = Math.min(m, k); i < e.words.length && (i < m || i < Math.max(k, m)); i++) e.words[i].classList.toggle('on', i < m); if (force) e.words.forEach((w, i) => w.classList.toggle('on', i < m)); e.on = on; e.li.classList.toggle('on', on); e.li.classList.toggle('done', n >= (solo == null ? e.said : e.words.length)); e.n = n; }
    if (on) { const goal = phone() ? e.top : Math.max(0, e.bottom - S.pin); y = calm ? goal : mix(y, goal, smooth(-.05, .5, u)); }
  }
  if (S.logY !== y || force) { S.logY = y; el.paper.style.transform = `translate3d(0,${-Math.round(y * 2) / 2}px,0)`; }
  el.empty.hidden = solo == null || any;
}
function soloLog(cam) { if (solo === cam) return; solo = cam; el.log.classList.toggle('solo-log', cam != null); notes.forEach((n, i) => n.classList.toggle('on', i + 1 === cam)); for (const e of log) e.li.hidden = cam != null && e.cam !== cam; for (const e of log) e.n = -1; measure(); }

// ------------------------------------------------------------------ geometry of the wall
const L = { W: 0, H: 0, pad: 10, dpr: 1 };
function layout() {
  pps = parseFloat(getComputedStyle(root).getPropertyValue('--pps')) || 80; const r = el.wall.getBoundingClientRect(); L.W = Math.round(r.width); L.H = Math.round(r.height); L.phone = phone(); L.pad = L.phone ? 6 : 10;
  if (stage) { stage.dpr = L.dpr = Math.min(devicePixelRatio || 1, 1.5); stage.r.setPixelRatio(L.dpr); stage.r.setSize(L.W, L.H, false); stage.wall.size(L.W, L.H); }
  const cell = cellRect(0, L.pad, full()); el.wall.classList.toggle('small', cell.w < 250); measure(); S.dirty = true; S.rects = '';
}
const full = () => ({ x: 0, y: 0, w: L.W, h: L.H });
const mini = () => ({ x: 0, y: 0, w: L.W, h: Math.round(L.H * .455) });
function cellRect(i, g, b) { const w = (b.w - g * 4) / 3, h = (b.h - g * 4) / 3; return { x: b.x + g + (i % 3) * (w + g), y: b.y + g + Math.floor(i / 3) * (h + g), w, h }; }
function sideRect(i) { const g = L.pad, w = (L.W - g * 6) / 5, h = (L.H - g * 6) / 5, a = i < 4 ? [4, i] : [i - 4, 4]; return { x: g + a[0] * (w + g), y: g + a[1] * (h + g), w, h }; } // 1 to 4 down the side, 5 to 9 along the bottom
function bigRect() { const g = L.pad; if (L.phone) { const m = mini(); return { x: g, y: m.h, w: L.W - g * 2, h: L.H - m.h - g }; } const w = (L.W - g * 6) / 5, h = (L.H - g * 6) / 5; return { x: g, y: g, w: w * 4 + g * 3, h: h * 4 + g * 3 }; }
const lerpR = (a, b, u) => ({ x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), w: mix(a.w, b.w, u), h: mix(a.h, b.h, u) });

// ------------------------------------------------------------------ cameras
let stage, quads, bigQ, bigRT, wideRT, roadCam, neutral, tints; const ORDER = [0, 2, 6, 8, 1, 7, 3, 5, 4], RANK = ORDER.map((_, i) => ORDER.indexOf(i));
const FPS = 9, OFF = [0, .45, .2, .7, .35, .9, .1, .6, .8];
const swingAt = (i) => DAWN + .25 + RANK[i] * .24, SW = 1.15;
let couple = []; // when Dick or Jane is on camera i
const hot = (i, t) => couple[i].some(([a, b]) => t >= a && t < b);
// One large monitor needs an editor: [from, camera] for the phone, which cannot show nine at once
const EDIT = [[0, 1], [5.6, 2], [11, 1], [14.8, 5], [17.4, 2], [20, 5], [36, 3], [43.4, 5], [46.2, 4], [57.5, 7], [64.6, 4], [69, 8], [74.1, 2], [77.4, 9], [84, 8], [86.6, 5], [93.6, 2], [97, 6], [105.4, 1], [110, 3], [111.2, 6], [116.2, 4]];
const follow = (t) => EDIT.reduce((c, [a, b]) => t >= a ? b - 1 : c, 0);
const camTime = (i, T, fast) => { if (!S.play && Math.abs(S.goal - S.T) < .004) return T; const f = fast ? 24 : hot(i, T) ? 15 : FPS; return (Math.floor(T * f + OFF[i]) - OFF[i]) / f; };

function filmRoad(i, off, rt) { // camera i's ninth of the one picture, turned aside by off degrees
  const p = stage.road, c = roadCam, b = full(); stage.aim(c, p, S.T); c.aspect = b.w / b.h; if (c.aspect < 1) { c.fov = 54; c.rotateY(.15); } // upright: a taller sky, and turned so that the sign and the sun both stay in
  if (i == null) c.clearViewOffset(); else { const r = cellRect(i, S.gap, b); c.setViewOffset(b.w, b.h, r.x, r.y, r.w, r.h); if (off) c.rotateY(off * Math.PI / 180); }
  stage.shoot(p, S.T, c, rt);
}
function film(sync) {
  const T = S.T; let budget = sync ? 99 : S.wind > .2 ? 3 : 2, did = false;
  if (T > DAWN + .2) {
    const cut = (i) => swingAt(i) + SW * .46, settled = T >= swingAt(4) + SW || still.matches;
    if (settled) { const k = Math.floor(T * 30); if (S.wideAt !== k || S.dirty) { S.wideAt = k; filmRoad(null, 0, wideRT); did = true; } S.wide = true; return did; }
    S.wide = false; S.wideAt = null; const turning = (i) => T > swingAt(i) && T < swingAt(i) + SW + .1;
    for (let n = 0; n < 9 && budget > 0; n++) { const i = S.rr = (S.rr + 1) % 9, c = stage.cams[i], q = turning(i) ? T : Math.floor(T * 5 + OFF[i]) + (T >= cut(i) ? .5 : 0); if (S.swung[i] === q) continue; S.swung[i] = q; budget--; did = true; if (T >= cut(i)) { const u = span(cut(i), swingAt(i) + SW, T); filmRoad(i, 46 * (1 - outBack(u)), c.rt); c.last = null; } else { const u = span(swingAt(i), cut(i), T), t = Math.min(T, DAWN); stage.aim(c.cam, c.p, t); c.cam.rotateY(-u * u * 1.0); c.cam.clearViewOffset(); stage.shoot(c.p, t, c.cam, c.rt); c.last = null; } }
    return did;
  }
  S.wide = false; S.wideAt = null; S.swung.length = 0; const T0 = Math.min(T, DAWN);
  if (S.sel != null || L.phone) { const i = S.sel ?? S.auto, t = camTime(i, T0, true); if (S.bigCam !== i || S.bigT !== t) { S.bigCam = i; S.bigT = t; stage.film(i, t, bigRT); did = true; } }
  for (let n = 0; n < 9 && budget > 0; n++) { const i = S.rr = (S.rr + 1) % 9, t = camTime(i, T0); if (stage.cams[i].last !== t) { stage.film(i, t); budget--; did = true; } }
  return did;
}
S.rr = 0;

// The nine rectangles, the big one, and what each is looking at
function compose(now) {
  const T = S.T, join = smooth(DAWN + .2, DAWN + 2.4, T), bu = L.phone ? 1 - join : S.bigU, e = bu * bu * (3 - 2 * bu); S.gap = mix(L.pad, L.phone ? 2 : 3, join);
  const board = L.phone ? lerpR(mini(), full(), join) : full(), key = [e.toFixed(3), S.gap.toFixed(2), S.sel, L.W, L.H].join(); const moved = key !== S.rects; S.rects = key;
  const cover = (q, r, a = 4 / 3) => { const k = r.w / r.h; k > a ? q.u.sub.value.set(0, .5 - a / k / 2, 1, a / k) : q.u.sub.value.set(.5 - k / a / 2, 0, k / a, 1); };
  for (let i = 0; i < 9; i++) {
    let r = cellRect(i, S.gap, board); if (!L.phone && e > 0) r = lerpR(r, sideRect(i), e); const q = quads[i];
    if (moved) { stage.wall.place(q, r.x, r.y, r.w, r.h, L.dpr); const st = el.mons[i].style; st.transform = `translate(${r.x}px,${r.y}px)`; st.width = r.w + 'px'; st.height = r.h + 'px'; }
    const u = q.u, own = T <= DAWN + .2 || (!S.wide && T < swingAt(i) + SW * .46);
    if (S.wide) { u.tex.value = wideRT.texture; const c = cellRect(i, S.gap, full()); u.sub.value.set(c.x / L.W, 1 - (c.y + c.h) / L.H, c.w / L.W, c.h / L.H); u.res.value.set(RW, RH); } else { u.tex.value = stage.cams[i].rt.texture; if (own) cover(q, r); else u.sub.value.set(0, 0, 1, 1); }
    const clean = own ? 0 : smooth(swingAt(i) + SW * .46, swingAt(i) + SW + .8, T), k = tints[i]; const cl = still.matches && !own ? 1 : clean;
    u.lift.value.copy(k.lift).multiplyScalar(1 - cl); u.tint.value.copy(k.tint).lerp(neutral, cl); u.chroma.value = mix(k.chroma, 1, cl); u.mono.value = 0; u.gain.value = mix(own ? k.gain : 1.1, 1.12, cl); u.warp.value = mix(own ? k.warp : .1, 0, Math.min(1, cl * 3)); u.bad.value = 1 - cl * .82; u.line.value = mix(.10, .035, cl);
    u.blur.value = still.matches ? 0 : own ? .16 * smooth(swingAt(i), swingAt(i) + SW * .46, T) : .16 * (1 - smooth(swingAt(i) + SW * .46, swingAt(i) + SW * .95, T)) * (S.wide ? 0 : 1);
    u.wind.value = still.matches ? 0 : S.wind * (S.wide ? .35 : 1); u.dir.value = S.dir; u.tape.value = T; u.time.value = now; u.off.value = clamp(1 - (now - S.on - i * .07) / .22) * (still.matches ? 0 : 1);
  }
  const b = bigQ; b.visible = bu > .001; el.big.hidden = S.sel == null || L.phone && join > 0;
  if (L.phone) { el.big.hidden = join > .02; const n = join > .02 ? null : S.sel ?? S.auto; if (S.shown !== n) { S.shown = n; el.mons.forEach((m, i) => m.classList.toggle('shown', i === n)); } }
  if (b.visible) {
    const i = S.sel ?? S.auto, to = bigRect(), r = L.phone ? { x: to.x, y: mix(to.y, L.H + 10, e < 1 ? 1 - e : 0), w: to.w, h: to.h } : lerpR(cellRect(S.from ?? i, S.gap, board), to, e), k = tints[i], u = b.u;
    if (moved || S.bigShown !== i) { S.bigShown = i; stage.wall.place(b, r.x, r.y, r.w, r.h, L.dpr); const st = el.big.style; st.transform = `translate(${r.x}px,${r.y}px)`; st.width = r.w + 'px'; st.height = r.h + 'px'; $('.tag', el.big).textContent = `${i + 1} ${el.mons[i].dataset.name}`; u.lift.value.copy(k.lift); u.tint.value.copy(k.tint); u.chroma.value = Math.min(1, k.chroma + (k.chroma > .1 ? .12 : 0)); u.gain.value = k.gain; u.warp.value = k.warp; }
    cover(b, r); u.res.value.set(RW * 1.7, RH * 1.7); u.wind.value = still.matches ? 0 : S.wind; u.dir.value = S.dir; u.tape.value = T; u.time.value = now; u.off.value = clamp(1 - (now - S.on - .3) / .3) * (still.matches ? 0 : 1); u.line.value = .08;
  }
  stage.show();
}

// ------------------------------------------------------------------ what the desk says
let lastClock = '', lastHot = '';
function desk() {
  const T = S.T, c = clockAt(T); if (c !== lastClock) { lastClock = c; el.clock.textContent = c; el.range.setAttribute('aria-valuetext', c); el.jog.setAttribute('aria-valuetext', c); el.jog.setAttribute('aria-valuenow', T.toFixed(1)); $('.stamp', el.big).textContent = c; }
  if (document.activeElement !== el.range || !S.drag) el.range.value = T; el.head.style.transform = `translateX(${(T / END * S.barW).toFixed(1)}px)`; el.turn.setAttribute('transform', `rotate(${(T * 36).toFixed(1)})`);
  const h = T > DAWN + .2 ? 'all' : couple.map((_, i) => hot(i, T) ? 1 : 0).join(''); if (h !== lastHot) { lastHot = h; el.mons.forEach((m, i) => m.classList.toggle('hot', h[i] === '1')); }
  const turned = el.mons.reduce((n, _, i) => n + (T >= swingAt(i) + SW * .46), 0); if (S.turned !== turned) { S.turned = turned; el.mons.forEach((m, i) => { m.firstChild.textContent = `${i + 1} ${T >= swingAt(i) + SW * .46 ? 'CLEAR' : m.dataset.name}`; }); } el.wall.classList.toggle('join', T > 124.6);
  const d = smooth(112, 131, T); if (S.dawn !== d) { S.dawn = d; el.desk.style.backgroundColor = d ? `rgb(${mix(200, 226, d) | 0},${mix(195, 213, d) | 0},${mix(178, 184, d) | 0})` : ''; }
  typed();
}

// ------------------------------------------------------------------ the loop
let last = 0, lastShow = 0, first = true;
function frame(ms) {
  requestAnimationFrame(frame); const now = ms / 1000, dt = Math.min(.1, now - last || .016); last = now; if (document.hidden || !stage) return;
  S.seen = scrollY < el.tape.offsetTop + el.tape.offsetHeight - 4; const was = S.T;
  if (S.play) { S.T = Math.min(END, S.T + dt); S.goal = S.T; const over = S.T >= END; if (over) stop(); setY(S.T); S.y = scrollY; if (over) el.out.scrollIntoView({ behavior: 'smooth' }); }
  else { const d = S.goal - S.T; S.T = still.matches || Math.abs(d) < .004 ? S.goal : S.T + d * (1 - Math.exp(-dt * 13)); if (S.resume && S.T === S.goal) play(); }
  const v = (S.T - was) / dt; if (Math.abs(v) > .05) S.dir = v < 0 ? -1 : 1; const w = S.play ? 0 : smooth(1.6, 13, Math.abs(v)); S.wind += (w - S.wind) * (1 - Math.exp(-dt * (w > S.wind ? 22 : 9))); if (S.wind < .004) S.wind = 0;
  const to = S.sel != null && S.T <= DAWN + .2 ? 1 : 0; if (S.bigU !== to) { S.bigU = still.matches ? to : to > S.bigU ? Math.min(1, S.bigU + dt * 3.4) : Math.max(0, S.bigU - dt * 3.4); S.dirty = true; }
  if (S.sel != null && S.T > DAWN + .2) choose(null); if (!S.seen && !S.dirty) return;
  if (L.phone && S.sel == null) S.auto = follow(S.T);
  const moving = S.play || S.wind > 0 || was !== S.T, warm = now - S.on < 1.4; if (was !== S.T || S.dirty) desk();
  const shot = film(false); if (shot || S.dirty || S.wind > 0 || warm || (moving && now - lastShow > .032)) { lastShow = now; compose(now); S.dirty = false; }
}
function flush() { S.dirty = true; S.swung.length = 0; for (let i = 0; i < 3; i++) film(true); S.on = -9; if (L.phone && S.sel == null) S.auto = follow(S.T); film(true); S.bigU = S.sel != null ? 1 : 0; desk(); compose(S.T + 7); S.dirty = false; }

// ------------------------------------------------------------------ controls
function play() { if (still.matches) return; if (S.T >= END - .05) { S.T = S.goal = 0; } S.play = true; S.resume = false; S.goal = S.T; el.desk.classList.add('rolling'); $('span', el.play).textContent = 'Stop'; }
function stop() { S.resume = false; if (!S.play) return; S.play = false; el.desk.classList.remove('rolling'); $('span', el.play).textContent = 'Play'; S.goal = S.T; }
function wind(t) { stop(); t = clamp(t, 0, END); if (still.matches) t = nearest(t); S.goal = t; setY(still.matches ? stepY(t) : t); S.y = scrollY; }
// Without motion the scroll distance is shared out evenly between the incidents
const nearest = (t) => stops.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a), stepY = (t) => (stops.indexOf(nearest(t)) + .5) / stops.length * END;
// Previous and next stop on the best instant of an incident; if the tape was running, they start a little before it and let it run on
const step = (d) => { const run = S.play || S.resume, T = S.goal + d * .3, list = still.matches ? stops : [0, ...log.filter((e) => e.t > 0).map((e) => e.at - (run ? 1.2 : 0))].sort((a, b) => a - b); const i = still.matches ? clamp(stops.indexOf(nearest(S.goal)) + d, 0, stops.length - 1) : 0; wind(still.matches ? stops[i] : d > 0 ? list.find((t) => t > T) ?? END : [...list].reverse().find((t) => t < T - (run ? 1.2 : 0)) ?? 0); S.resume = run; };
function choose(i) {
  if (i === S.sel) return; if (i != null) { if (S.sel == null) S.from = i; } S.sel = i; if (S.from == null) S.from = i; S.rects = ''; S.dirty = true; el.wall.classList.toggle('solo', i != null); el.wall.classList.toggle('small', i != null || cellRect(0, L.pad, full()).w < 250);
  el.mons.forEach((m, j) => m.setAttribute('aria-pressed', j === i)); if (!L.phone) soloLog(i == null ? null : i + 1);
}
function bind() {
  addEventListener('scroll', () => { if (S.play) { if (Math.abs(scrollY - S.y) > 40) { stop(); } else return; } if (S.y === scrollY) return; S.y = null; const t = readY(); S.goal = still.matches ? stops[Math.min(stops.length - 1, Math.floor(t / END * stops.length))] : t; }, { passive: true });
  for (const k of ['wheel', 'touchmove']) addEventListener(k, () => stop(), { passive: true });
  el.play.onclick = () => S.play ? stop() : play(); el.prev.onclick = () => step(-1); el.next.onclick = () => step(1);
  el.again.onclick = () => { scrollTo(0, 0); S.T = S.goal = 0; S.y = 0; S.dirty = true; play(); el.play.focus({ preventScroll: true }); };
  el.range.oninput = () => { S.drag = true; wind(+el.range.value); }; el.range.onchange = () => { S.drag = false; };
  el.mons.forEach((m, i) => { m.onclick = () => { const was = S.sel; choose(was === i ? null : i); }; m.tabIndex = i ? -1 : 0; m.onfocus = () => el.mons.forEach((q) => q.tabIndex = q === m ? 0 : -1); });
  el.back.onclick = () => { const i = S.sel; choose(null); el.mons[i ?? 0].focus({ preventScroll: true }); };
  el.open.onclick = () => { const on = el.log.classList.toggle('sheet'); el.open.textContent = on ? 'Close' : 'Whole log'; stop(); if (on) { typed('all'); log.forEach((e) => { e.words.forEach((w) => w.classList.add('on')); e.li.classList.add('on', 'done'); }); el.log.scrollTop = 0; } else measure(); };
  // the desk is pinned and the last page slides over it: whoever tabs back to it gets it back
  el.desk.addEventListener('focusin', () => { if (scrollY > el.tape.offsetTop + END * pps + 4) setY(END); });
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; const f = document.activeElement, i = el.mons.indexOf(f), k = e.key;
    if (k === 'Escape') { if (el.log.classList.contains('sheet')) el.open.click(); else if (S.sel != null) { const s = S.sel; choose(null); el.mons[s].focus({ preventScroll: true }); } return; }
    const d = f === el.jog && { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -END, End: END }[k]; if (d) { e.preventDefault(); still.matches ? step(Math.sign(d)) : wind(S.goal + d); return; }
    if (i >= 0 && k.startsWith('Arrow')) { const x = i % 3, y = i / 3 | 0, n = S.sel != null ? (i + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : 8)) % 9 : k === 'ArrowLeft' ? y * 3 + Math.max(0, x - 1) : k === 'ArrowRight' ? y * 3 + Math.min(2, x + 1) : k === 'ArrowUp' ? Math.max(0, y - 1) * 3 + x : Math.min(2, y + 1) * 3 + x; e.preventDefault(); el.mons[n].focus({ preventScroll: true }); if (S.sel != null) choose(n); return; }
    if (/^[1-9]$/.test(k) && S.seen && f !== el.range) { choose(S.sel === k - 1 ? null : k - 1); return; }
    if (k === ' ' && S.seen && (f === document.body || f === el.jog || i >= 0) && !still.matches) { e.preventDefault(); S.play ? stop() : play(); return; }
    if (S.play && /^(Page|Home|End|Arrow)/.test(k) && f !== el.range) stop();
  });
  // the wheel: hold it anywhere and turn. Let go and it runs on a little.
  let a = null, v = 0, tm = 0, raf = 0; const ang = (e) => { const r = el.jog.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  const coast = () => { raf = 0; if (a != null || Math.abs(v) < .02) return; wind(S.goal + v * 1.0); v *= .93; raf = requestAnimationFrame(coast); };
  let acc = 0;
  el.jog.onpointerdown = (e) => { el.jog.setPointerCapture(e.pointerId); a = ang(e); v = 0; acc = 0; stop(); };
  el.jog.onpointermove = (e) => { if (a == null) return; const b = ang(e); let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); a = b; const t = d / 6.2832 * 10; if (still.matches) { acc += d; if (Math.abs(acc) > .5) { step(Math.sign(acc)); acc = 0; } return; } wind(S.goal + t); v = mix(v, t, .5); tm = e.timeStamp; };
  el.jog.onpointerup = el.jog.onpointercancel = (e) => { if (a == null) return; a = null; if (e.timeStamp - tm > 80) v = 0; if (!still.matches && !raf) coast(); };
  let rs = 0; addEventListener('resize', () => { cancelAnimationFrame(rs); rs = requestAnimationFrame(() => { const t = S.goal; layout(); bars(); if (S.seen && scrollY > 0) { setY(still.matches ? stepY(t) : t); S.y = scrollY; } }); });
  still.addEventListener?.('change', () => { stop(); layout(); }); document.addEventListener('visibilitychange', () => { last = performance.now() / 1000; });
}
function bars() {
  S.barW = $('.roll').clientWidth; el.bars.setAttribute('viewBox', `0 0 ${END} 9`); let h = '';
  const put = (list, c) => list.forEach((l, i) => l.forEach(([a, b]) => { h += `<rect x="${Math.max(0, a).toFixed(1)}" y="${i + .14}" width="${(b - Math.max(0, a)).toFixed(1)}" height=".72" fill="${c}"/>`; }));
  put(S.other, '#8d8773'); put(couple, '#1b1b18'); h += `<rect x="${DAWN + 2}" y=".14" width="${END - DAWN - 2}" height="8.72" fill="#1b1b18"/>`; el.bars.innerHTML = h;
}

// ------------------------------------------------------------------ boot
async function boot() {
  if (!root.classList.contains('live')) return;
  history.scrollRestoration = 'manual'; let g = ''; for (let i = 0; i < 48; i++) g += `<path d="M0 -130V-${i % 4 ? 121 : 114}" transform="rotate(${i * 7.5})"/>`; $('.ticks').innerHTML = g;
  el.mons.forEach((m, i) => { m.innerHTML = `<span class="tag">${i + 1} ${m.dataset.name}</span>`; m.setAttribute('aria-label', `Camera ${i + 1}, ${m.dataset.name.toLowerCase()}`); m.setAttribute('aria-pressed', 'false'); });
  layout(); for (let i = 0; i < 9; i++) { const r = cellRect(i, L.pad, L.phone ? mini() : full()), s = el.mons[i].style; s.transform = `translate(${r.x}px,${r.y}px)`; s.width = r.w + 'px'; s.height = r.h + 'px'; }
  const rest = () => new Promise((ok) => setTimeout(ok)); await rest();
  const places = []; for (const f of [elevator, carpark, stairs, store, yard, bank, headshop, coffee, green]) { places.push(f()); await rest(); } const out = road(); await rest(); const T = town();
  const range = (p, re) => { const l = p.actors.filter((a) => re.test(a.who)).map((a) => [a.t0, a.t1]).sort((a, b) => a[0] - b[0]), o = []; for (const [a, b] of l) { const q = o[o.length - 1]; q && a <= q[1] + .6 ? q[1] = Math.max(q[1], b) : o.push([a, b]); } return o; };
  couple = places.map((p) => range(p, /^(dick|jane|cher|sonny)/)); S.other = places.map((p) => range(p, /^(oz|deb)/));
  try { stage = new Stage(el.cv, [...places, out], T, L.dpr); } catch (e) { root.classList.remove('live'); return; }
  stage.road = out; roadCam = stage.cams.pop().cam; bigRT = target(704, 528); wideRT = target(RW * 3, RH * 3);
  neutral = new Color(1, 1, 1); tints = places.map((p) => ({ lift: new Color().setRGB(...p.look.lift), tint: new Color().setRGB(...p.look.tint), chroma: p.look.chroma, gain: p.look.gain ?? 1, warp: p.look.warp ?? .16 }));
  quads = places.map((p, i) => stage.wall.quad(stage.cams[i].rt.texture, p.look, i + 1)); bigQ = stage.wall.quad(bigRT.texture, places[4].look, .5); bigQ.renderOrder = 3; bigQ.visible = false; quads.forEach((q, i) => q.renderOrder = i === 4 ? 1 : 0);
  paintSigns(); document.fonts?.load('700 40px B612').then(() => document.fonts.load('22px "Departure Mono"')).then(() => { paintSigns(); measure(); S.dirty = true; });
  el.cv.addEventListener('webglcontextlost', () => { stop(); root.classList.remove('live'); });
  layout(); bars(); bind(); S.T = S.goal = 0; S.on = performance.now() / 1000 + .1; film(true); desk(); el.wall.classList.add('lit'); compose(S.on); requestAnimationFrame(frame);
  if (!still.matches) setTimeout(() => { if (scrollY < 4 && S.T === 0 && !S.touched) play(); }, 900);
  window.nightShift = { total: END, seek(t) { S.touched = true; wind(t); S.T = S.goal; S.wind = 0; flush(); return S.T; }, play, stop, select(n) { S.touched = true; choose(n ? n - 1 : null); flush(); }, state: S };
  if (DEV) { const all = [...quads, stage.wall.quad(wideRT.texture, out.look, 1)]; all[9].visible = false; stage.cams.push({ p: out, cam: roadCam, rt: wideRT }); Object.assign(window.nightShift, devTools(stage, all), { stage }); }
}
el.wake.onclick = () => { root.className = 'live'; scrollTo(0, 0); boot(); };
boot();
