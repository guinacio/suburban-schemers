/* The counter pen: what you get to use once the cursor has been sold.
   A chain of beads (position-based, a few dozen points) from the till to the pointer. */
(() => {
  const NS = 'http://www.w3.org/2000/svg', N = 34; let svg, back, beads, pen, p = [], raf = 0, last = 0, mx = 0, my = 0, idle = 0, on = false;
  const make = (n, a, par) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); par.append(e); return e; };
  function build() {
    svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'pen'); svg.setAttribute('aria-hidden', 'true');
    back = make('path', { fill: 'none', stroke: '#ECEFF0', 'stroke-width': 8.5, 'stroke-linecap': 'round', 'stroke-dasharray': '0 7.5' }, svg);
    beads = make('path', { fill: 'none', stroke: '#0B0C0D', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': '0 7.5' }, svg);
    pen = make('g', {}, svg);
    const g = make('g', { transform: 'rotate(-38)', 'stroke-linejoin': 'round' }, pen), sh = 'M0 0l-4.5 15-3.5 6v74q0 5 8 5t8-5V21l-3.5-6z';
    make('path', { d: sh, fill: '#ECEFF0', stroke: '#ECEFF0', 'stroke-width': 6 }, g); make('path', { d: sh, fill: '#0B0C0D' }, g);
    make('path', { d: 'M-1.6 9h3.2l2.4 8h-8zM-8 26h16v3H-8z', fill: '#ECEFF0' }, g); make('path', { d: 'M4 60h7v34h-3', fill: 'none', stroke: '#ECEFF0', 'stroke-width': 2 }, g);
    document.body.append(svg);
  }
  const root = () => { const t = document.getElementById('till').getBoundingClientRect(); return [t.right - Math.min(330, t.width * .3), t.top + 6]; };
  function tail() { const a = -38 * Math.PI / 180; return [mx - Math.sin(a) * 98 * 1, my + Math.cos(a) * 98]; }
  function step(dt) {
    const [ax, ay] = root(), [bx, by] = tail(), want = Math.max(Math.hypot(ax - bx, ay - by) * 1.004, Math.min(720, innerWidth * .62)), L = want / (N - 1); let e = 0;
    for (const q of p) { const vx = (q.x - q.px) * .985, vy = (q.y - q.py) * .985; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + 2300 * dt * dt; }
    for (let k = 0; k < 26; k++) {
      p[0].x = ax; p[0].y = ay; p[N - 1].x = bx; p[N - 1].y = by;
      for (let i = 0; i < N - 1; i++) { const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - L) / d * .5; if (i) { a.x += dx * f; a.y += dy * f; } if (i < N - 2) { b.x -= dx * f; b.y -= dy * f; } }
      for (let i = 1; i < N - 1; i++) if (p[i].y > innerHeight - 8) p[i].y = innerHeight - 8;
    }
    for (const q of p) e = Math.max(e, Math.abs(q.x - q.px) + Math.abs(q.y - q.py)); return e;
  }
  function draw() {
    let d = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`; for (let i = 1; i < N - 1; i++) { const a = p[i], b = p[i + 1]; d += `Q${a.x.toFixed(1)} ${a.y.toFixed(1)} ${((a.x + b.x) / 2).toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}`; } d += `L${p[N - 1].x.toFixed(1)} ${p[N - 1].y.toFixed(1)}`;
    back.setAttribute('d', d); beads.setAttribute('d', d); pen.setAttribute('transform', `translate(${mx} ${my})`);
  }
  function frame() { raf = 0; if (!on) return; const e = step(1 / 60); draw(); idle = e < .06 ? idle + 1 : 0; if (idle < 20 && !document.hidden) raf = requestAnimationFrame(frame); }
  const wake = () => { idle = 0; if (on && !raf) raf = requestAnimationFrame(frame); };
  const move = e => { if (e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; if (on) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) { for (let i = 0; i < 40; i++) step(1 / 60); draw(); } else wake(); } };
  addEventListener('pointermove', move, { passive: true });
  addEventListener('resize', wake);
  EMG.pen = {
    take() { if (on || !matchMedia('(hover:hover) and (pointer:fine)').matches) return false; if (!svg) build(); svg.style.display = ''; on = true; if (!mx && !my) { mx = innerWidth * .5; my = innerHeight * .4; }
      const [ax, ay] = root(), [bx, by] = tail(); p = Array.from({ length: N }, (_, i) => { const u = i / (N - 1), x = ax + (bx - ax) * u, y = ay + (by - ay) * u; return { x, y, px: x, py: y }; }); for (let i = 0; i < 30; i++) step(1 / 60); draw();
      document.documentElement.classList.add('has-pen'); wake(); return true; },
    back() { on = false; if (svg) svg.style.display = 'none'; document.documentElement.classList.remove('has-pen'); }
  };
})();
