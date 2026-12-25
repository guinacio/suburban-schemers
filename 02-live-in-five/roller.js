/* roller.js: the prompter's motor. It scrolls the real document, so the scrollbar, the keys, touch and find-in-page all work.
   The reader can always take over; the machine always resumes, unless Hold is on. */
(function () {
  const now = () => performance.now();
  class Roller {
    constructor({ speed, holds, tick }) {
      Object.assign(this, { speed, holds, tick, held: false, grab: false, armed: false, focus: false, rest: 0, stop: 0, y: scrollY, wrote: scrollY, last: now() });
      this.listen(); requestAnimationFrame(t => this.frame(t));
    }
    get running() { const t = now(); return this.armed && !this.held && !this.grab && !this.focus && t > this.rest && t > this.stop && getSelection().isCollapsed; }
    yield(ms) { this.rest = Math.max(this.rest, now() + ms); this.stop = 0; }
    pause(ms) { this.stop = now() + ms; }
    to(y) { this.y = y; scrollTo(0, y); this.wrote = scrollY; this.rest = 0; this.stop = 0; }
    max() { return document.documentElement.scrollHeight - innerHeight; }
    frame(t) {
      const dt = Math.min(48, t - this.last); this.last = t;
      const y = scrollY;
      if (Math.abs(y - this.wrote) > 1.6) { this.y = y; this.wrote = y; if (this.armed) this.yield(650); }
      if (this.running) {
        const from = this.y; let to = Math.min(this.max(), from + this.speed(from) * dt / 1000);
        for (const h of this.holds()) if (h.y > from && h.y <= to) { to = h.y; this.pause(h.ms); break; }
        if (to !== from) { this.y = to; scrollTo(0, to); this.wrote = scrollY; }
      }
      this.tick(scrollY, t, dt);
      requestAnimationFrame(n => this.frame(n));
    }
    listen() {
      const o = { passive: true }, free = e => !e.target.closest('button,a,input,label');
      addEventListener('wheel', () => { this.yield(700); this.touched?.(); }, o);
      addEventListener('touchstart', e => { if (free(e)) this.grab = true; }, o);
      const up = () => { if (this.grab) { this.grab = false; this.yield(500); } };
      addEventListener('touchend', up, o); addEventListener('touchcancel', up, o);
      addEventListener('touchmove', () => this.touched?.(), o);
      addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0 && free(e)) this.grab = true; }, o);
      addEventListener('pointerup', up, o); addEventListener('blur', up);
      addEventListener('keydown', e => { if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(e.key)) { this.yield(700); this.touched?.(); } });
    }
  }
  window.Roller = Roller;
})();
