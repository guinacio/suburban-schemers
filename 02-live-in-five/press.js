/* press.js: sets a statement as a full block, then crushes it.
   q = 1 is full width, q = 0 is slivers. The width axis does the work down to 62; below that the letters are scaled. */
(function () {
  const MIN = 0.013;                                  // what is left of a letter, as a share of its width
  const meter = document.createElement('span'), box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true'); box.append(meter);
  box.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden';   // measured, never part of the page
  meter.style.cssText = 'position:absolute;white-space:pre;font-size:100px;letter-spacing:0';
  const em = (t, wdth, wght = 800) => {
    if (!box.isConnected) document.body.append(box);
    meter.style.fontVariationSettings = `"wdth" ${wdth}, "wght" ${wght}`;
    meter.textContent = t;
    return meter.getBoundingClientRect().width / 100;
  };

  // Side bearings of the first letters, so that the block starts exactly on the margin.
  const LSB = {}; const put = (s, v) => [...s].forEach(c => LSB[c] = v);
  put('BDEFHIKLMNPRU', .078); put('CGOQS"\u201c', .047); put('bhiklmnpru1', .063); put('acdeoqs', .031); put('TJAXYt$', .016);

  // Which letters go first. Returns 0 (first) to 1 (last) for the letter at share s of line n of N.
  const ORDER = {
    no:   s => 1 - s,                                  // from the wall inwards
    who:  (s, n) => n === 0 ? 0 : 1 - s,               // Jack leaves first
    fine: () => .5,                                    // everything at once
    yes:  s => Math.abs(s - .5) * 2,                   // it caves in
    own:  (s, n, r) => r,                              // whatever you said, in no order
    um:   s => 1 - s,
  };

  class Press {
    constructor(el) { this.el = el; this.lines = []; }

    // Every line is set to the full measure, then the tallest are cut down until the block fits the height.
    set(lines, kind, box) {
      this.kind = kind; this.box = box;
      const LH = .74;
      const set = lines.map(t => ({ t, lsb: LSB[t[0]] || 0, em: em(t, 125) - 1.6 * (LSB[t[0]] || 0) }));
      let cap = 1e4, H;
      const size = l => Math.min(box.w / l.em, cap);
      const H_ = () => set.reduce((a, l) => a + size(l) * LH, 0) + (set.length - 1) * box.gap;
      while ((H = H_()) > box.h) cap = Math.min(cap, Math.max(...set.map(size))) * .985;
      this.height = H;
      this.el.textContent = '';
      let y = 0;
      this.lines = set.map((l, n) => {
        const fs = size(l), row = document.createElement('span');
        row.className = 'row'; row.style.cssText = `font-size:${fs.toFixed(1)}px;top:${y.toFixed(1)}px`;
        y += fs * LH + box.gap;
        const chars = [...l.t]; let a = 0, b = 0, acc = '';
        const g = chars.map(c => {
          acc += c; const a1 = em(acc, 125), b1 = em(acc, 62);
          const e = document.createElement('span'); e.textContent = c; row.append(e);
          const r = { e, wide: (a1 - a) * fs, thin: (b1 - b) * fs, rnd: Math.random(), wd: 0 }; a = a1; b = b1; return r;
        });
        this.el.append(row);
        const total = g.reduce((s, x) => s + x.wide, 0); let x = 0;
        for (const k of g) { k.key = (ORDER[kind] || ORDER.no)((x + k.wide / 2) / total, n, k.rnd); x += k.wide; }
        return { g, total, n, off: l.lsb * fs };
      });
      this.q = -1; this.draw(1);
    }

    draw(q) {
      if (q === this.q) return; this.q = q;
      for (const L of this.lines) {
        const goal = (this.kind === 'who' && L.n === 0 ? q * q * q : q) * L.total;
        // One soft front moves through the letters; solve for the position that gives the right total.
        const soft = 1.15, f = (k, a) => MIN + (1 - MIN) * Math.max(0, Math.min(1, (a * (1 + soft) - (1 - k) ) / soft)) ** 1.25;
        let lo = 0, hi = 1;
        for (let i = 0; i < 16; i++) { const a = (lo + hi) / 2; let s = 0; for (const g of L.g) s += g.wide * f(g.key, a); if (s > goal) hi = a; else lo = a; }
        const a = (lo + hi) / 2; let x = -L.off * f(L.g[0].key, a);
        for (const g of L.g) {
          const share = f(g.key, a), min = g.thin / g.wide, w = g.wide * share;
          const wd = share >= min ? Math.round(62 + 63 * (share - min) / (1 - min)) : 62;
          const natural = g.thin + (g.wide - g.thin) * (wd - 62) / 63;
          if (wd !== g.wd) { g.wd = wd; g.e.style.fontVariationSettings = `"wdth" ${wd}, "wght" 800`; }
          g.e.style.transform = `translate3d(${x.toFixed(2)}px,0,0) scaleX(${(w / natural).toFixed(4)})`;
          x += w;
        }
      }
    }
  }
  window.Press = Press; window.measureEm = em; window.bearing = t => LSB[(t.trim() || ' ')[0]] || 0;
})();
