import { Group } from 'three';
import { D, Kit, clamp, hash, mix, smooth, thing } from './kit.js';
// The Harpers' dog. Same idea as the people: keys in, a pure function of time out.
export class Dog {
  constructor(keys, c = '#d8b684') {
    this.k = keys.map(([t, x, z, pose, r]) => ({ t, x, z, pose, r })); let d = 0; this.k.forEach((k, i) => { const n = this.k[i + 1]; k.d = d; k.len = n ? Math.hypot(n.x - k.x, n.z - k.z) : 0; d += k.len; if (k.r == null) k.r = k.len > .03 ? Math.atan2(n.x - k.x, n.z - k.z) / D : (this.k[i - 1]?.r || 0); });
    const p = (fn) => thing(fn), dark = '#8a6238', R = this.root = new Group(), B = this.body = p((k) => { k.box(0, -.11, 0, .24, .24, .58, c); k.box(0, -.1, .22, .28, .28, .22, c); }); R.add(B);
    this.head = p((k) => { k.box(0, -.08, .06, .22, .22, .22, c); k.box(0, -.08, .22, .13, .11, .16, dark); k.ball(0, .0, .3, .035, '#14100c', { n: 5 }); }); this.head.position.set(0, .16, .34); B.add(this.head);
    this.ears = [-1, 1].map((s) => { const e = p((k) => k.box(s * .02, -.2, 0, .05, .22, .13, dark)); e.position.set(s * .12, .13, .05); this.head.add(e); return e; });
    this.tail = p((k) => k.box(0, 0, 0, .05, .3, .05, dark)); this.tail.position.set(0, .06, -.29); B.add(this.tail);
    this.legs = [[-.09, .2], [.09, .2], [-.09, -.22], [.09, -.22]].map(([x, z]) => { const l = p((k) => k.box(0, -.3, 0, .08, .32, .08, c)); l.position.set(x, -.06, z); B.add(l); return l; });
  }
  at(t) {
    const K = this.k, on = t >= K[0].t && t < K[K.length - 1].t; this.root.visible = on; if (!on) return; let i = 0; while (i < K.length - 2 && t >= K[i + 1].t) i++;
    const k = K[i], n = K[i + 1], u = clamp((t - k.t) / (n.t - k.t)), pr = K[i - 1], go = k.len > .03; this.root.position.set(mix(k.x, n.x, u), 0, mix(k.z, n.z, u));
    let r = k.r; if (pr) r = pr.r + (((k.r - pr.r + 540) % 360) - 180) * smooth(0, .25, t - k.t); this.root.rotation.y = r * D;
    const ph = (k.d + k.len * u) * 7, L = this.legs, B = this.body; let y = .4, pitch = 0, hd = 0, tail = -.7, w = Math.sin(t * 16) * .5; L.forEach((l) => l.rotation.x = 0);
    if (go) { y += Math.abs(Math.sin(ph * .5)) * .08; L[0].rotation.x = Math.sin(ph) * .9; L[1].rotation.x = Math.sin(ph + .5) * .9; L[2].rotation.x = -Math.sin(ph) * .9; L[3].rotation.x = -Math.sin(ph + .5) * .9; pitch = Math.sin(ph) * .1; }
    else if (k.pose === 'dig') { y = .36; pitch = .42; hd = .4; L[0].rotation.x = -.6 + Math.sin(t * 18) * .8; L[1].rotation.x = -.6 - Math.sin(t * 18) * .8; L[2].rotation.x = L[3].rotation.x = -.42; }
    else if (k.pose === 'sit') { y = .32; pitch = -.62; hd = .5; L[0].rotation.x = L[1].rotation.x = .62; L[2].rotation.x = L[3].rotation.x = -1.0; }
    else if (k.pose === 'sleep') { y = .15 + Math.sin(t * 1.6) * .012; hd = .35; w = 0; tail = -1.4; L.forEach((l, j) => l.rotation.x = j < 2 ? -1.45 : 1.45); }
    else if (k.pose === 'stand') { hd = -.1; }
    B.position.y = y; B.rotation.x = pitch; this.head.rotation.x = hd; this.tail.rotation.set(tail, 0, w); this.ears.forEach((e, j) => e.rotation.z = (j ? 1 : -1) * (go ? .3 + Math.abs(Math.sin(ph * .5)) * .7 : .08));
    if (this.fly) this.ears.forEach((e, j) => { e.rotation.x = 1.5 + Math.sin(t * 26 + j) * .25; });
  }
}
