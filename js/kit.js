// 建造 3D 場景的小工具
(function () {
  const T = THREE, mats = {};
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  function mat(c, o = {}) {
    const k = c + JSON.stringify(o);
    return mats[k] || (mats[k] = new T.MeshStandardMaterial({ color: c, roughness: 0.75, ...o }));
  }
  function canvasTex(w, h, draw, rx = 1, ry = 1) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    return t;
  }
  const texMat = (t, o = {}) => new T.MeshStandardMaterial({ map: t, roughness: 0.8, ...o });
  const speckle = (g, w, h, n, colors) => { for (let i = 0; i < n; i++) { g.fillStyle = colors[i % colors.length]; g.fillRect(rnd() * w, rnd() * h, 2, 2); } };
  const tex = {
    wood: (rx, ry, base = '#b98a5a') => canvasTex(512, 512, (g, w, h) => {
      for (let i = 0; i < 4; i++) {
        g.fillStyle = base; g.fillRect(0, i * 128, w, 128);
        g.fillStyle = `rgba(60,30,0,${0.03 + rnd() * 0.1})`; g.fillRect(0, i * 128, w, 128);
        for (let j = 0; j < 22; j++) { g.fillStyle = `rgba(70,35,5,${rnd() * 0.12})`; g.fillRect(0, i * 128 + rnd() * 128, w, 1 + rnd() * 2); }
        g.fillStyle = 'rgba(40,20,0,.5)'; g.fillRect(0, i * 128, w, 2); g.fillRect((i * 190) % w, i * 128, 2, 128);
      }
    }, rx, ry),
    tile: (rx, ry, a = '#f3f1ea', line = '#cfcabd') => canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = line; g.fillRect(0, 0, w, h); g.fillStyle = a; g.fillRect(2, 2, w - 4, h - 4); speckle(g, w, h, 60, ['rgba(0,0,0,.03)']);
    }, rx, ry),
    asphalt: (rx, ry) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#4a4c50'; g.fillRect(0, 0, w, h); speckle(g, w, h, 2500, ['#3f4145', '#56585c', '#606266']); }, rx, ry),
    pave: (rx, ry) => canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#8f8b84'; g.fillRect(0, 0, w, h);
      for (let y = 0; y < 4; y++) for (let x = -1; x < 4; x++) { const v = 172 + rnd() * 22 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 12})`; g.fillRect(x * 64 + (y % 2) * 32 + 1, y * 64 + 1, 62, 62); }
    }, rx, ry),
    facade: (wall, rx, ry) => canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = wall; g.fillRect(0, 0, w, h); speckle(g, w, h, 200, ['rgba(0,0,0,.05)']);
      g.fillStyle = '#f2eee4'; g.fillRect(34, 26, 60, 78); g.fillStyle = '#7d9db5'; g.fillRect(39, 31, 50, 68);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(39, 80); g.lineTo(70, 31); g.lineTo(84, 31); g.lineTo(39, 99); g.fill();
      g.fillStyle = '#f2eee4'; g.fillRect(62, 31, 4, 68); g.fillRect(39, 62, 50, 4); g.fillRect(28, 104, 72, 6);
    }, rx, ry),
    sign: (lines, bg, fg, w = 512, h = 128) => canvasTex(w, h, (g) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      const L = [].concat(lines), fs = Math.min(h / L.length * 0.6, 90);
      L.forEach((s, i) => { let f = fs; do { g.font = `700 ${f}px Helvetica, Arial, sans-serif`; f -= 2; } while (g.measureText(s).width > w * 0.9); g.fillText(s, w / 2, h * (i + 0.5) / L.length); });
    }),
  };
  const pinTex = (c) => canvasTex(64, 64, (g) => {
    g.beginPath(); g.arc(32, 32, 20, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 7; g.strokeStyle = '#fff'; g.stroke();
  });

  class Kit {
    constructor(id) {
      this.id = id; this.scene = new T.Scene(); this.root = this.scene;
      this.colliders = []; this.targets = []; this.pins = []; this.reach = 14;
      this.spawn = { x: 0, z: 0, yaw: 0 }; this.allow = () => true; this.update = () => {};
      if (!Kit.pinNew) { Kit.pinNew = new T.SpriteMaterial({ map: pinTex('#f2a71b'), transparent: true }); Kit.pinOld = new T.SpriteMaterial({ map: pinTex('#2f9e6e'), transparent: true }); }
    }
    mesh(geo, m, x, y, z, parent) {
      const o = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m);
      o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (parent || this.root).add(o); return o;
    }
    box(w, h, d, m, x, y, z, p) { return this.mesh(new T.BoxGeometry(w, h, d), m, x, y, z, p); }
    cyl(r1, r2, h, m, x, y, z, p, seg = 24) { return this.mesh(new T.CylinderGeometry(r1, r2, h, seg), m, x, y, z, p); }
    sph(r, m, x, y, z, p) { return this.mesh(new T.SphereGeometry(r, 24, 16), m, x, y, z, p); }
    torus(r, t, m, x, y, z, p, arc = Math.PI * 2) { return this.mesh(new T.TorusGeometry(r, t, 10, 32, arc), m, x, y, z, p); }
    plane(w, h, m, x, y, z, p) { return this.mesh(new T.PlaneGeometry(w, h), m, x, y, z, p); }
    floor(w, d, m, x, y, z, p) { const o = this.plane(w, d, m, x, y, z, p); o.rotation.x = -Math.PI / 2; o.castShadow = false; return o; }
    wall(x1, z1, x2, z2) { this.colliders.push([Math.min(x1, x2), Math.min(z1, z2), Math.max(x1, x2), Math.max(z1, z2)]); }
    // 可點擊物件：build(g) 用區域座標建模
    target(data, x, y, z, rot, build) {
      const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = rot || 0; this.root.add(g);
      build(g); g.userData = data;
      const seen = new Map();
      g.traverse(o => { if (o.isMesh) { const m = o.material; if (!seen.has(m)) seen.set(m, m.clone()); o.material = seen.get(m); } });
      data.mats = [...seen.values()].filter(m => m.emissive);
      data.base = data.mats.map(m => [m.emissive.getHex(), m.emissiveIntensity]);
      g.updateMatrixWorld(true);
      const b = new T.Box3().setFromObject(g), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
      if (Math.min(s.x, s.y, s.z) < 0.25 && Math.max(s.x, s.y, s.z) < 0.7) { // 小東西加大點擊範圍
        const hit = this.mesh(new T.BoxGeometry(s.x + 0.08, s.y + 0.08, s.z + 0.08), new T.MeshBasicMaterial({ visible: false }), 0, 0, 0, g);
        hit.castShadow = false; hit.position.copy(g.worldToLocal(c.clone())); hit.rotation.y = -(rot || 0);
      }
      data.size = s; this.targets.push(g);
      return g;
    }
    item(id, x, y, z, rot, build, opt = {}) {
      const g = this.target({ kind: 'word', id }, x, y, z, rot, build);
      if (opt.solid) { const b = new T.Box3().setFromObject(g); this.wall(b.min.x, b.min.z, b.max.x, b.max.z); }
      if (!opt.nopin) {
        const p = new T.Sprite(Kit.pinNew), b = new T.Box3().setFromObject(g);
        p.userData.id = id; p.raycast = () => {}; p.scale.setScalar(opt.pinSize || 0.09);
        if (opt.pin) p.position.set(...opt.pin); else p.position.set((b.min.x + b.max.x) / 2, b.max.y + 0.1, (b.min.z + b.max.z) / 2);
        p.userData.y = p.position.y; this.scene.add(p); this.pins.push(p);
        g.userData.pin = p;
      }
      return g;
    }
    person(id, x, z, rot, c, opt = {}) {
      const g = this.target(id ? { kind: 'npc', id } : { kind: 'none' }, x, opt.y || 0, z, rot, g => this.body(g, c, opt));
      if (!opt.nosolid) this.wall(x - 0.3, z - 0.3, x + 0.3, z + 0.3);
      return g;
    }
    body(g, c, opt = {}) { // 面向 +z
      const skin = c.skin || '#e8b999', dy = opt.sit ? -0.38 : 0;
      for (const s of [-1, 1]) {
        if (opt.sit) {
          const th = this.cyl(0.085, 0.08, 0.45, c.pants, s * 0.11, 0.5, 0.2, g); th.rotation.x = Math.PI / 2;
          this.cyl(0.07, 0.06, 0.45, c.pants, s * 0.11, 0.25, 0.42, g); this.box(0.12, 0.08, 0.26, '#2b2b30', s * 0.11, 0.04, 0.47, g);
        } else { this.cyl(0.09, 0.07, 0.8, c.pants, s * 0.11, 0.45, 0, g); this.box(0.12, 0.08, 0.26, '#2b2b30', s * 0.11, 0.04, 0.04, g); }
        const arm = this.cyl(0.06, 0.05, 0.52, c.top, s * 0.28, 1.14 + dy, 0.02, g); arm.rotation.z = s * 0.14;
        this.sph(0.075, c.top, s * 0.235, 1.37 + dy, 0.02, g);
        this.sph(0.06, skin, s * 0.325, 0.86 + dy, 0.02, g);
      }
      const torso = this.mesh(new T.CapsuleGeometry(0.2, 0.36, 6, 20), c.top, 0, 1.14 + dy, 0, g); torso.scale.z = 0.72;
      this.cyl(0.065, 0.075, 0.12, skin, 0, 1.46 + dy, 0, g);
      const head = this.sph(0.155, skin, 0, 1.63 + dy, 0, g); head.scale.set(0.92, 1.12, 0.96);
      const hair = this.mesh(new T.SphereGeometry(0.168, 24, 16, 0, 7, 0, 1.75), c.hair, 0, 1.66 + dy, -0.015, g); hair.rotation.x = -0.35;
      if (c.long) { const b = this.mesh(new T.CapsuleGeometry(0.12, 0.2, 4, 12), c.hair, 0, 1.52 + dy, -0.09, g); b.scale.z = 0.6; }
      for (const s of [-1, 1]) {
        this.sph(0.026, '#ffffff', s * 0.055, 1.65 + dy, 0.133, g).scale.z = 0.5; this.sph(0.015, '#26211e', s * 0.055, 1.65 + dy, 0.146, g);
        const br = this.box(0.05, 0.009, 0.01, c.hair, s * 0.055, 1.698 + dy, 0.14, g); br.castShadow = false;
      }
      this.sph(0.022, skin, 0, 1.61 + dy, 0.15, g);
      const m = this.torus(0.035, 0.007, '#a84a43', 0, 1.575 + dy, 0.133, g, Math.PI); m.rotation.z = Math.PI;
      if (c.hat) { this.cyl(0.165, 0.165, 0.1, c.hat, 0, 1.79 + dy, 0, g); this.box(0.24, 0.02, 0.14, '#1d1d22', 0, 1.75 + dy, 0.16, g); }
      if (c.apron) { this.box(0.3, 0.5, 0.02, c.apron, 0, 1.02 + dy, 0.15, g); }
    }
    portal(id, label, x, y, z, rot, build) { return this.target({ kind: 'portal', id, label }, x, y, z, rot, build); }
    sky(top, bottom) {
      const m = new T.MeshBasicMaterial({ map: canvasTex(16, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, top); q.addColorStop(0.5, bottom); q.addColorStop(1, bottom); g.fillStyle = q; g.fillRect(0, 0, w, h); }), side: T.BackSide, fog: false, depthWrite: false });
      const s = new T.Mesh(new T.SphereGeometry(180, 24, 16), m); s.raycast = () => {}; this.scene.add(s);
    }
    sun(x, y, z, i, r = 24) {
      const l = new T.DirectionalLight('#fff1d8', i); l.position.set(x, y, z); l.castShadow = true;
      l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 90 });
      l.shadow.bias = -0.0004; l.shadow.normalBias = 0.03; this.scene.add(l); return l;
    }
    hemi(a, b, i) { this.scene.add(new T.HemisphereLight(a, b, i)); }
    lamp(x, y, z, i, c = '#ffdfb0') { const l = new T.PointLight(c, i, 12, 1.6); l.position.set(x, y, z); this.scene.add(l); }
  }
  window.Kit = Kit; window.KX = { mat, tex, texMat, canvasTex, rnd };
})();
