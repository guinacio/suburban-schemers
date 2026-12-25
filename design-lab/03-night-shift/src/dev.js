// Scratch tools, compiled out of the shipped file (DEV=false): contact sheets of one camera over time.
import { PerspectiveCamera } from 'three';
import { RH, RW, target } from './look.js';
export function devTools(stage, quads) {
  const T = {};
  T.sheet = (cam, t0, t1, cols, rows, o = {}) => {
    const w = o.w || 320, h = o.h || 240, n = cols * rows, c = document.createElement('canvas'); c.width = w * cols; c.height = h * rows; c.id = 'sheet'; c.style.cssText = `position:fixed;left:0;top:0;z-index:999;width:${c.width}px;height:${c.height}px;background:#000`;
    document.getElementById('sheet')?.remove(); const g = c.getContext('2d'), S = stage, rt = target(o.hi ? 704 : RW, o.hi ? 528 : RH);
    const q = quads[cam], keep = [q.position.clone(), q.scale.clone(), q.u.tex.value], cs = S.r.domElement, W = cs.width, H = cs.height;
    quads.forEach((x) => x.visible = x === q); S.r.setPixelRatio(1); S.r.setSize(w, h, false); S.wall.size(w, h); S.wall.place(q, 0, 0, w, h, 1); q.u.tex.value = rt.texture;
    for (let i = 0; i < n; i++) { const t = t0 + (t1 - t0) * i / Math.max(1, n - 1); S.film(cam, t, rt); q.u.time.value = t; S.show(); const x = i % cols * w, y = Math.floor(i / cols) * h; g.drawImage(cs, x, y, w, h); if (!o.clean) { g.fillStyle = '#fff'; g.font = '12px monospace'; g.fillText(t.toFixed(1), x + 5, y + 14); } }
    quads.forEach((x) => x.visible = true); q.position.copy(keep[0]); q.scale.copy(keep[1]); q.u.tex.value = keep[2]; S.r.setPixelRatio(S.dpr); S.r.setDrawingBufferSize(W / S.dpr, H / S.dpr, S.dpr); document.body.append(c); return [c.width, c.height];
  };
  return T;
}
