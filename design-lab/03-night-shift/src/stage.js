// One world, one light rig that is carried from set to set, nine cameras.
import { Color, Fog, Group, HemisphereLight, PCFShadowMap, PerspectiveCamera, PointLight, Scene, SpotLight, Vector3, WebGLRenderer } from 'three';
import { Actor } from './rig.js';
import { Kit, thing } from './kit.js';
import { RH, RW, Wall, target } from './look.js';

export class Place {
  constructor(name, x, z) { this.name = name; this.group = new Group(); this.group.position.set(x, 0, z); this.actors = []; this.jobs = []; this.kit = new Kit(); this.town = false; this.sky = '#05070c'; this.fog = [18, 70]; this.look = {}; }
  actor(who, keys, o) { const a = new Actor(who, keys, o); this.actors.push(a); this.group.add(a.root); return a; }
  add(o) { this.group.add(o); return o; }
  thing(fn, o) { return this.add(thing(fn, o)); }
  each(fn) { this.jobs.push(fn); }
  finish() { const g = this.kit.build(); this.group.add(g); this.kit = null; this.group.visible = false; this.group.updateMatrixWorld(true); return this; }
  at(t) { for (const a of this.actors) a.at(t, a.o.flat ? null : this.ground); for (const j of this.jobs) j(t); }
}

export class Stage {
  constructor(canvas, places, town, dpr) {
    const r = this.r = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    r.setClearColor(0, 0); r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; r.autoClear = true; this.dpr = dpr; r.setPixelRatio(dpr);
    const s = this.scene = new Scene(); s.matrixWorldAutoUpdate = false; s.background = new Color(); s.fog = new Fog(0, 10, 60);
    this.hemi = new HemisphereLight(0xffffff, 0x222222, 1);
    const k = this.key = new SpotLight(0xffffff, 1, 0, .7, .5, 2); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.bias = -.0016; k.shadow.normalBias = .02; k.shadow.camera.near = .5;
    this.pts = [0, 1, 2].map(() => new PointLight(0xffffff, 1, 0, 2));
    s.add(this.hemi, k, k.target, ...this.pts);
    this.places = places; this.townG = town; if (town) { s.add(town); town.updateMatrixWorld(true); }
    places.forEach((p) => s.add(p.group));
    this.wall = new Wall(dpr > 1.4 ? 4 : 3);
    this.cams = places.map((p, i) => ({ p, cam: new PerspectiveCamera(p.cam.fov, RW / RH, .1, 260), rt: target(RW, RH), last: null }));
    this.v = new Vector3(); this.o = new Vector3();
  }
  light(p, t) {
    const L = p.light, o = p.group.position, h = L.hemi, k = L.key;
    this.hemi.color.set(h[0]); this.hemi.groundColor.set(h[1]); this.hemi.intensity = h[2];
    this.key.color.set(k.c); this.key.intensity = k.i * (k.f ? k.f(t) : 1); this.key.angle = k.a; this.key.penumbra = k.p ?? .6; this.key.position.set(...k.from).add(o); this.key.target.position.set(...k.to).add(o);
    this.key.shadow.camera.far = k.far || 30; this.key.updateMatrixWorld(); this.key.target.updateMatrixWorld();
    this.pts.forEach((l, i) => { const q = L.pts[i]; if (!q) { l.intensity = 0; return; } const at = typeof q[0] === 'function' ? q[0](t) : q; l.position.set(at[0], at[1], at[2]).add(o); l.color.set(at[3]); l.intensity = at[4]; l.distance = at[5] || 0; l.updateMatrixWorld(); });
    this.scene.background.set(typeof p.sky === 'function' ? p.sky(t) : p.sky); this.scene.fog.color.copy(this.scene.background); this.scene.fog.near = p.fog[0]; this.scene.fog.far = p.fog[1];
  }
  aim(cam, p, t) {
    const c = p.cam, o = this.o.copy(p.group.position), pan = c.pan ? c.pan(t) : null;
    const z = c.tele ? c.tele(t) : null; cam.fov = c.fov * (z ? z[2] : 1); cam.position.set(...c.at).add(o); this.v.set(...c.to).add(o); if (pan) { this.v.x += pan[0]; this.v.y += pan[1] || 0; }
    if (z) { this.v.x += z[0]; this.v.y += z[1]; } cam.far = p.far || 260; cam.up.set(0, 1, 0); cam.lookAt(this.v); if (c.roll) cam.rotateZ(c.roll);
  }
  shoot(p, t, cam, rt) {
    for (const q of this.places) q.group.visible = q === p; if (this.townG) this.townG.visible = p.town;
    p.at(t); p.group.updateMatrixWorld(true); this.light(p, t); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.r.setRenderTarget(rt); this.r.render(this.scene, cam);
  }
  film(i, t, rt) { const c = this.cams[i]; this.aim(c.cam, c.p, t); c.cam.clearViewOffset(); this.shoot(c.p, t, c.cam, rt || c.rt); if (!rt) c.last = t; }
  show() { this.r.setRenderTarget(null); this.r.render(this.wall.scene, this.wall.cam); }
}
