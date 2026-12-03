(function () {
  const { mat, tex, texMat, canvasTex, rnd } = KX, T = THREE, PI = Math.PI;
  const steel = mat('#c3c8cc', { metalness: 0.75, roughness: 0.32 }), dark = mat('#26292d', { roughness: 0.4 });
  const glass = new T.MeshStandardMaterial({ color: '#a9cfe0', transparent: true, opacity: 0.32, roughness: 0.1 });
  const glow = (c, i = 1) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i });

  /* ---------------- 廚房 ---------------- */
  function kitchen() {
    const k = new Kit('kitchen'), S = k.scene; k.reach = 9;
    S.background = new T.Color('#bfe0f0');
    k.hemi('#fff6e8', '#b09a80', 0.8); k.sun(-3, 7, -9, 2.2, 8); k.lamp(0, 1.9, 0.6, 2.5); k.lamp(1, 1.6, -2, 1.5);
    k.floor(8, 7, texMat(tex.wood(3, 3)), 0, 0, 0);
    const w = mat('#f1e4cb');
    k.floor(8, 7, mat('#fbf7ee'), 0, 2.8, 0).rotation.x = PI / 2;
    // 後牆留窗洞
    k.box(1.6, 2.8, 0.1, w, -3.2, 1.4, -3.55); k.box(5.2, 2.8, 0.1, w, 1.4, 1.4, -3.55);
    k.box(1.2, 1.2, 0.1, w, -1.8, 0.6, -3.55); k.box(1.2, 0.55, 0.1, w, -1.8, 2.53, -3.55);
    k.box(8, 2.8, 0.1, w, 0, 1.4, 3.55); k.box(0.1, 2.8, 7, w, -4.05, 1.4, 0); k.box(0.1, 2.8, 7, w, 4.05, 1.4, 0);
    k.plane(5, 0.55, texMat(tex.tile(16, 2, '#dfeae6', '#b4c5bf'), { roughness: 0.3 }), 1.3, 1.2, -3.49);
    for (const [bw, x, z, r] of [[8, 0, 3.49, 0], [7, -3.99, 0, 1], [7, 3.99, 0, 1]]) k.box(r ? 0.03 : bw, 0.12, r ? bw : 0.03, '#ffffff', x, 0.06, z);
    k.wall(-4, -3.5, 4, -2.75);
    // 流理台
    const cab = mat('#54766c'), top = mat('#ece6da', { roughness: 0.35 });
    k.box(3.15, 0.86, 0.62, cab, -1.22, 0.43, -3.18); k.box(2.0, 0.86, 0.62, cab, 2.6, 0.43, -3.18);
    k.box(3.2, 0.05, 0.68, top, -1.22, 0.885, -3.16); k.box(2.05, 0.05, 0.68, top, 2.6, 0.885, -3.16);
    for (const x of [-2.45, -1.65, -0.85, -0.05, 1.95, 2.6, 3.25]) { k.box(0.7, 0.7, 0.02, mat('#5f8478'), x, 0.46, -2.865); k.box(0.16, 0.02, 0.03, steel, x, 0.74, -2.845); }
    k.item('fridge', -3.4, 0, -3.1, 0, g => {
      k.box(0.95, 1.9, 0.75, steel, 0, 0.95, 0, g); k.box(0.93, 1.1, 0.03, mat('#d6dadd', { metalness: 0.5, roughness: 0.35 }), 0, 1.33, 0.39, g); k.box(0.93, 0.7, 0.03, mat('#d6dadd', { metalness: 0.5, roughness: 0.35 }), 0, 0.4, 0.39, g);
      k.box(0.03, 0.6, 0.05, dark, 0.38, 1.25, 0.43, g); k.box(0.03, 0.35, 0.05, dark, 0.38, 0.5, 0.43, g);
      k.box(0.14, 0.18, 0.01, '#f5d25a', -0.15, 1.5, 0.41, g); k.box(0.12, 0.1, 0.01, '#e98f86', 0.07, 1.42, 0.41, g);
    });
    k.item('window', -1.8, 1.72, -3.53, 0, g => {
      k.plane(1.2, 1.06, glass, 0, 0, 0, g).castShadow = false;
      for (const y of [-0.53, 0, 0.53]) k.box(1.26, 0.06, 0.12, '#ffffff', 0, y, 0, g);
      for (const x of [-0.6, 0, 0.6]) k.box(0.06, 1.1, 0.12, '#ffffff', x, 0, 0, g);
    }, { pin: [-1.8, 2.0, -3.4] });
    k.sky('#5aa9dc', '#d8eef6');
    k.floor(40, 20, mat('#7fae62'), 0, -0.5, -14); for (let i = 0; i < 6; i++) k.sph(1 + rnd(), '#5f9350', -7 + i * 2.2, 0.6, -9 - rnd() * 3);
    k.item('sink', -1.8, 0.9, -3.16, 0, g => {
      for (const z of [-0.2, 0.2]) k.box(0.72, 0.04, 0.03, steel, 0, 0.02, z, g); for (const x of [-0.36, 0.36]) k.box(0.03, 0.04, 0.43, steel, x, 0.02, 0, g);
      k.box(0.69, 0.012, 0.37, mat('#80878c', { metalness: 0.6, roughness: 0.35 }), 0, 0.015, 0, g); k.cyl(0.04, 0.04, 0.005, dark, 0, 0.026, 0, g);
    }, { pin: [-1.95, 1.0, -3.0] });
    k.item('faucet', -1.8, 0.91, -3.43, 0, g => { k.cyl(0.02, 0.028, 0.25, steel, 0, 0.12, 0, g); const t = k.torus(0.08, 0.015, steel, 0, 0.24, 0.08, g, PI); t.rotation.y = PI / 2; k.box(0.09, 0.02, 0.02, steel, 0.06, 0.06, 0, g); });
    k.item('stove', 0.98, 0.9, -3.16, 0, g => {
      k.box(0.9, 0.04, 0.66, dark, 0, 0, 0, g); for (const [x, z] of [[-0.22, -0.15], [0.22, -0.15], [-0.22, 0.15], [0.22, 0.15]]) { const t = k.torus(0.1, 0.013, mat('#55595e'), x, 0.03, z, g); t.rotation.x = PI / 2; }
    }, { pin: [1.25, 1.02, -3.0] });
    k.item('oven', 0.98, 0, -3.18, 0, g => {
      k.box(0.88, 0.86, 0.62, steel, 0, 0.43, 0, g); k.box(0.68, 0.42, 0.02, mat('#15181b', { roughness: 0.1 }), 0, 0.36, 0.32, g); k.box(0.7, 0.03, 0.04, steel, 0, 0.63, 0.35, g);
      for (const x of [-0.3, -0.1, 0.1, 0.3]) k.cyl(0.03, 0.03, 0.04, dark, x, 0.75, 0.33, g).rotation.x = PI / 2;
    }, { pin: [0.98, 0.55, -2.75] });
    k.box(0.9, 0.12, 0.5, steel, 0.98, 1.75, -3.25); k.box(0.3, 0.9, 0.3, steel, 0.98, 2.25, -3.35);
    k.item('fryingpan', 0.76, 0.96, -3.0, -0.5, g => { k.cyl(0.15, 0.12, 0.045, mat('#1b1c1f', { roughness: 0.5 }), 0, 0, 0, g); k.box(0.035, 0.02, 0.24, '#1b1c1f', 0, 0.02, 0.25, g); k.cyl(0.07, 0.07, 0.006, '#fffdf2', 0, 0.026, 0, g); k.sph(0.028, '#f5b52e', 0, 0.03, 0, g); });
    k.item('kettle', 1.2, 0.95, -3.3, 0.5, g => { const r = mat('#c9463c', { roughness: 0.3 }); k.sph(0.12, r, 0, 0.1, 0, g).scale.y = 0.9; k.cyl(0.05, 0.05, 0.03, dark, 0, 0.21, 0, g); const s = k.cyl(0.015, 0.03, 0.14, r, 0.13, 0.15, 0, g); s.rotation.z = -0.8; k.torus(0.09, 0.012, dark, 0, 0.22, 0, g, PI); });
    k.item('toaster', -0.45, 0.91, -3.25, 0, g => { k.box(0.32, 0.2, 0.18, steel, 0, 0.1, 0, g); k.box(0.24, 0.1, 0.025, '#d8a35c', 0, 0.21, 0.04, g); k.box(0.24, 0.1, 0.025, '#d8a35c', 0, 0.21, -0.04, g); k.box(0.02, 0.03, 0.05, dark, 0.17, 0.13, 0, g); });
    k.item('microwave', 2.9, 0.91, -3.2, 0, g => { k.box(0.56, 0.32, 0.4, '#e6e6e4', 0, 0.16, 0, g); k.box(0.36, 0.22, 0.01, mat('#1a1d20', { roughness: 0.15 }), -0.06, 0.16, 0.205, g); k.box(0.1, 0.05, 0.01, glow('#4be08a', 0.7), 0.2, 0.25, 0.205, g); for (let i = 0; i < 3; i++) k.box(0.1, 0.03, 0.012, '#a5a7a8', 0.2, 0.17 - i * 0.05, 0.205, g); });
    k.item('cuttingboard', 2.0, 0.915, -3.05, 0, g => { k.box(0.46, 0.025, 0.3, texMat(tex.wood(1, 0.5, '#d9ab70')), 0, 0.012, 0, g); k.sph(0.045, '#d2452f', -0.13, 0.06, 0.03, g); k.cyl(0.04, 0.04, 0.012, '#e0664f', -0.05, 0.035, 0.07, g); });
    k.item('knife', 2.12, 0.95, -3.02, 0.4, g => { k.box(0.035, 0.006, 0.2, steel, 0, 0, -0.06, g); k.box(0.028, 0.02, 0.11, dark, 0, 0, 0.09, g); });
    k.item('cabinet', 2.75, 2.05, -3.33, 0, g => { k.box(1.7, 0.75, 0.36, cab, 0, 0, 0, g); for (const x of [-0.56, 0, 0.56]) { k.box(0.52, 0.68, 0.02, mat('#5f8478'), x, 0, 0.19, g); k.sph(0.018, steel, x + 0.18, -0.25, 0.21, g); } }, { pin: [2.75, 2.05, -3.05] });
    // 餐桌
    k.item('table', 0, 0, 0.4, 0, g => { const wd = texMat(tex.wood(1, 1, '#9c6b3e')); k.box(1.9, 0.06, 1.05, wd, 0, 0.74, 0, g); for (const x of [-0.85, 0.85]) for (const z of [-0.43, 0.43]) k.box(0.07, 0.72, 0.07, wd, x, 0.36, z, g); }, { pin: [0.9, 0.9, 0.85] });
    k.wall(-0.95, -0.12, 0.95, 0.92);
    const chair = g => { const wd = mat('#b98453'); k.box(0.42, 0.05, 0.42, wd, 0, 0.45, 0, g); for (const x of [-0.18, 0.18]) { for (const z of [-0.18, 0.18]) k.box(0.04, 0.45, 0.04, wd, x, 0.22, z, g); k.box(0.04, 0.5, 0.04, wd, x, 0.7, 0.19, g); } for (const y of [0.65, 0.78, 0.9]) k.box(0.4, 0.06, 0.03, wd, 0, y, 0.19, g); };
    k.item('chair', -0.45, 0, 1.2, 0.15, chair, { solid: 1 }); k.item('chair', 0.5, 0, 1.18, -0.1, chair, { solid: 1, nopin: 1 });
    k.item('plate', -0.45, 0.775, 0.65, 0, g => { k.cyl(0.14, 0.09, 0.02, mat('#f7f6f2', { roughness: 0.25 }), 0, 0.01, 0, g); k.torus(0.125, 0.006, '#4b7fa8', 0, 0.021, 0, g).rotation.x = PI / 2; });
    k.item('fork', -0.68, 0.78, 0.65, 0, g => { k.box(0.014, 0.008, 0.13, steel, 0, 0, 0.04, g); k.box(0.04, 0.008, 0.02, steel, 0, 0, -0.03, g); for (const x of [-0.016, -0.005, 0.006, 0.017]) k.box(0.005, 0.008, 0.06, steel, x, 0, -0.065, g); });
    k.item('spoon', -0.24, 0.78, 0.65, 0, g => { k.box(0.014, 0.008, 0.13, steel, 0, 0, 0.05, g); k.sph(0.028, steel, 0, 0.002, -0.04, g).scale.set(1, 0.3, 1.4); });
    k.item('bowl', 0.1, 0.77, 0.25, 0, g => { const b = k.mesh(new T.SphereGeometry(0.16, 28, 14, 0, 7, PI / 2, PI / 2), new T.MeshStandardMaterial({ color: '#4b7fa8', side: 2, roughness: 0.3 }), 0, 0.15, 0, g); b.scale.y = 0.9; k.cyl(0.07, 0.08, 0.02, '#4b7fa8', 0, 0.01, 0, g); });
    k.item('apple', 0.1, 0.9, 0.22, 0, g => { k.sph(0.06, mat('#c8322e', { roughness: 0.35 }), 0, 0.02, 0, g); k.cyl(0.005, 0.005, 0.04, '#5a3a1c', 0, 0.09, 0, g); });
    k.item('banana', 0.38, 0.8, 0.12, 0.3, g => { for (let i = 0; i < 3; i++) { const b = k.torus(0.11, 0.023, mat('#eec93d'), 0, 0.01 + i * 0.012, i * 0.04, g, 2); b.rotation.set(PI / 2 - 0.2, 0, 0.3); } });
    k.item('bread', 0.6, 0.77, 0.6, 0.4, g => { k.mesh(new T.CapsuleGeometry(0.085, 0.2, 6, 20), mat('#bd7a37'), 0, 0.075, 0, g).rotation.z = PI / 2; for (const x of [-0.1, 0, 0.1]) { k.torus(0.084, 0.008, mat('#e2b377'), x, 0.076, 0, g).rotation.y = PI / 2; } });
    k.item('mug', -0.05, 0.77, 0.75, 0.6, g => { const m = mat('#e7b23b', { roughness: 0.3 }); k.cyl(0.05, 0.045, 0.11, m, 0, 0.055, 0, g); k.cyl(0.043, 0.043, 0.004, '#4b2a14', 0, 0.111, 0, g); k.torus(0.032, 0.009, m, 0.06, 0.055, 0, g); });
    // 牆邊
    k.item('clock', -3.97, 1.95, -0.4, PI / 2, g => { k.cyl(0.24, 0.24, 0.05, '#ffffff', 0, 0, 0, g).rotation.x = PI / 2; k.torus(0.24, 0.022, dark, 0, 0, 0.02, g); const a = k.box(0.02, 0.14, 0.01, dark, 0.05, 0.03, 0.035, g); a.rotation.z = -1; const b = k.box(0.015, 0.19, 0.01, dark, 0, 0.09, 0.035, g); b.rotation.z = 0; });
    k.item('broom', -3.75, 0, 1.6, 0, g => { const s = k.cyl(0.015, 0.015, 1.3, '#b98453', -0.06, 0.85, 0, g); s.rotation.z = 0.12; k.mesh(new T.CylinderGeometry(0.05, 0.16, 0.26, 4), mat('#d9b24c'), 0.02, 0.14, 0, g); });
    k.item('trashcan', 3.55, 0, -2.2, 0, g => { k.cyl(0.19, 0.16, 0.55, steel, 0, 0.28, 0, g); k.cyl(0.2, 0.2, 0.05, dark, 0, 0.57, 0, g); }, { solid: 1 });
    k.item('umbrella', 3.75, 0, 1.6, 0, g => { k.cyl(0.13, 0.11, 0.4, mat('#6a5f57'), 0, 0.2, 0, g); const u = k.mesh(new T.ConeGeometry(0.07, 0.6, 10), mat('#3557a3'), 0, 0.45, 0, g); u.rotation.x = PI; k.cyl(0.01, 0.01, 0.2, dark, 0, 0.82, 0, g); k.torus(0.05, 0.012, '#7a4a24', 0.05, 0.92, 0, g, PI); }, { solid: 1 });
    k.portal('street', '出門 Go out', 3.97, 0, 0.3, -PI / 2, g => { k.box(1.1, 2.2, 0.06, '#ffffff', 0, 1.1, 0, g); k.box(0.95, 2.1, 0.08, mat('#a5512f'), 0, 1.05, 0.02, g); for (const y of [0.55, 1.5]) k.box(0.65, 0.7, 0.02, mat('#b86340'), 0, y, 0.07, g); k.sph(0.04, mat('#d9b24c', { metalness: 0.8, roughness: 0.3 }), 0.36, 1.02, 0.1, g); });
    const pic = k.plane(1.2, 0.8, texMat(canvasTex(256, 170, g => { g.fillStyle = '#f5d9a8'; g.fillRect(0, 0, 256, 170); g.fillStyle = '#ee8d5c'; g.beginPath(); g.arc(180, 70, 32, 0, 7); g.fill(); g.fillStyle = '#54766c'; g.beginPath(); g.moveTo(0, 170); g.lineTo(80, 70); g.lineTo(150, 140); g.lineTo(200, 100); g.lineTo(256, 170); g.fill(); })), -3.98, 1.7, 1.2); pic.rotation.y = PI / 2;
    k.box(2.2, 0.01, 1.4, mat('#8fa9a3'), 0, 0.005, 2.2);
    const npc = k.person('amy', -1.9, -1.4, 0.9, { top: '#e07a5f', pants: '#3d5a80', hair: '#3a241a', long: 1, apron: '#f4f1de' });
    k.npcs = [npc]; k.bounds = [-3.7, -3.2, 3.7, 3.2]; k.spawn = { x: 0.6, z: 2.7, yaw: 0.12 };
    return k;
  }

  /* ---------------- 共用：車、樹 ---------------- */
  function carBody(k, g, c, taxi) {
    const m = mat(c, { metalness: 0.35, roughness: 0.3 });
    k.box(4.1, 0.55, 1.7, m, 0, 0.6, 0, g);
    const cab = k.mesh(new T.CylinderGeometry(1.15, 1.75, 0.6, 4, 1), mat('#22303a', { roughness: 0.1 }), -0.15, 1.16, 0, g); cab.rotation.y = PI / 4; cab.scale.set(0.98, 1, 0.62); cab.geometry = cab.geometry.clone();
    k.box(1.7, 0.06, 1.1, m, -0.15, 1.48, 0, g);
    for (const x of [-1.25, 1.25]) for (const z of [-0.8, 0.8]) { k.cyl(0.33, 0.33, 0.22, '#17181a', x, 0.33, z, g).rotation.x = PI / 2; k.cyl(0.18, 0.18, 0.24, steel, x, 0.33, z, g).rotation.x = PI / 2; }
    for (const z of [-0.6, 0.6]) { k.box(0.05, 0.14, 0.3, glow('#fff7d6', 0.6), 2.06, 0.68, z, g); k.box(0.05, 0.14, 0.3, glow('#c22a22', 0.5), -2.06, 0.68, z, g); }
    if (taxi) { k.box(0.5, 0.2, 0.24, glow('#fff2b0', 0.6), -0.15, 1.6, 0, g); k.box(4.12, 0.12, 1.72, '#222222', 0, 0.6, 0, g); }
  }
  function tree(k, g) { k.cyl(0.12, 0.18, 2.2, '#6b4a30', 0, 1.1, 0, g); for (const [x, y, z, r, c] of [[0, 2.9, 0, 1.05, '#5d9448'], [0.6, 2.5, 0.2, 0.7, '#6aa352'], [-0.5, 2.5, -0.3, 0.75, '#548a41'], [0.1, 3.5, -0.1, 0.65, '#72ad58']]) k.mesh(new T.IcosahedronGeometry(r, 2), mat(c), x, y, z, g); }
  function bench(k, g) { const w = mat('#9a6a3d'); for (const z of [-0.15, 0, 0.15]) k.box(1.7, 0.05, 0.12, w, 0, 0.45, z, g); for (const y of [0.62, 0.78]) k.box(1.7, 0.12, 0.04, w, 0, y, -0.22, g); for (const x of [-0.7, 0.7]) { k.box(0.06, 0.45, 0.4, dark, x, 0.22, 0, g); k.box(0.06, 0.45, 0.05, dark, x, 0.65, -0.25, g); } }
  function vending(k, g) { k.box(1.1, 1.9, 0.75, '#c43b36', 0, 0.95, 0, g); k.box(0.72, 1.2, 0.02, mat('#dfeef5', { emissive: '#8fb8cc', emissiveIntensity: 0.4 }), -0.12, 1.15, 0.385, g); const cs = ['#3b82c4', '#e8a92e', '#3f9e62', '#d94c43', '#8d5fb0']; for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) k.cyl(0.045, 0.045, 0.2, cs[(i + r) % 5], -0.4 + i * 0.14, 0.75 + r * 0.38, 0.41, g); k.box(0.14, 0.2, 0.02, dark, 0.42, 1.2, 0.385, g); k.box(0.6, 0.18, 0.02, dark, -0.12, 0.3, 0.385, g); }

  /* ---------------- 街道 ---------------- */
  function street() {
    const k = new Kit('street'), S = k.scene; k.reach = 26;
    k.sky('#4c9ad6', '#dcedf4'); S.fog = new T.Fog('#dcedf4', 35, 95);
    k.hemi('#e8f4ff', '#9a9383', 0.8); k.sun(14, 24, 16, 2.6, 26);
    k.floor(160, 120, mat('#8b9a7c'), 0, -0.14, 0);
    k.item('road', 0, -0.06, 0, 0, g => { k.floor(120, 8, texMat(tex.asphalt(30, 2)), 0, 0, 0, g); for (let x = -58; x < 58; x += 4) if (x < -2 || x > 4) k.floor(2, 0.14, mat('#e9d88a'), x, 0.012, 0, g); }, { pin: [-8, 0.15, 3.2], pinSize: 0.16 });
    k.item('crosswalk', 2, -0.04, 0, 0, g => { for (let z = -3.5; z <= 3.5; z += 1) k.floor(3.6, 0.55, mat('#f2f0ea'), 0, 0, z, g); }, { pin: [2, 0.25, 2.6], pinSize: 0.16 });
    const pv = texMat(tex.pave(50, 2));
    k.item('sidewalk', 0, 0, 6, 0, g => { k.box(120, 0.12, 4, pv, 0, -0.06, 0, g); k.box(120, 0.14, 0.2, '#b5b1a8', 0, -0.06, -2, g); }, { pin: [-11, 0.2, 5], pinSize: 0.14 });
    k.box(120, 0.12, 4, pv, 0, -0.06, -6); k.box(120, 0.14, 0.2, '#b5b1a8', 0, -0.06, -4);
    // 建築
    const cols = ['#c9826b', '#d9c19a', '#8fa3ad', '#b9a7c1', '#a8b792', '#d7a27c'];
    const bld = (x, z, w, h, c) => k.box(w, h, 8, [0, 1, 2, 3, 4, 5].map(i => i === 2 ? mat('#77726a') : texMat(tex.facade(c, Math.round((i < 2 ? 8 : w) / 2.5), Math.round(h / 3)))), x, h / 2, z);
    let x = -50, i = 0; while (x < 50) { const w = 8 + (i * 3) % 5, h = 9 + (i * 5) % 12; bld(x + w / 2, 12, w - 0.15, h, cols[i % 6]); if (x + w < 7 || x > 21) bld(x + w / 2, -12, w - 0.15, h + 2, cols[(i + 2) % 6]); x += w; i++; }
    // 家門
    k.portal('kitchen', '回家 Go home', -14, 0, 7.97, PI, g => { k.box(1.5, 2.6, 0.1, '#f2eee4', 0, 1.3, 0, g); k.box(1.1, 2.3, 0.14, mat('#a5512f'), 0, 1.15, 0.02, g); k.sph(0.05, '#d9b24c', 0.4, 1.1, 0.12, g); k.plane(1.2, 0.3, texMat(tex.sign('HOME', '#37474f', '#fff', 256, 64)), 0, 2.8, 0.12, g); });
    k.item('flowerpot', -12.6, 0, 7.5, 0, g => { k.cyl(0.26, 0.18, 0.4, '#b5633f', 0, 0.2, 0, g); for (let j = 0; j < 9; j++) { const a = j * 0.7; k.sph(0.09, ['#e8607a', '#f5c542', '#ffffff'][j % 3], Math.cos(a) * 0.16, 0.6 + (j % 3) * 0.1, Math.sin(a) * 0.16, g); } k.sph(0.22, '#4f8a45', 0, 0.48, 0, g); }, { solid: 1 });
    // 店面
    const shop = (id, x, z, r, name, c, awn) => k.item(id, x, 0, z, r, g => {
      k.box(5, 3.2, 0.2, c, 0, 1.6, 0, g); k.box(3, 1.7, 0.1, mat('#31424d', { roughness: 0.1, emissive: '#e9a55a', emissiveIntensity: 0.18 }), -0.7, 1.45, 0.1, g); k.box(1, 2.2, 0.1, mat('#3b2c22'), 1.7, 1.1, 0.1, g);
      k.plane(4.4, 0.65, texMat(tex.sign(name, c, '#fff7e6', 512, 80)), 0, 2.85, 0.12, g);
      for (let j = 0; j < 10; j++) { const a = k.box(0.5, 0.05, 1.1, j % 2 ? '#fff8ec' : awn, -2.25 + j * 0.5, 2.35, 0.5, g); a.rotation.x = 0.35; }
      if (id === 'bakery') for (let j = 0; j < 5; j++) k.sph(0.16, '#c98b48', -1.8 + j * 0.55, 0.85, 0.2, g).scale.y = 0.7;
      else for (let j = 0; j < 12; j++) k.box(0.12, 0.4, 0.12, cols[j % 6], -1.9 + j * 0.2, 0.85, 0.2, g);
    }, { pin: [x, 3.6, z + (r ? -0.9 : 0.9)], pinSize: 0.22 });
    shop('bakery', -6, 7.9, PI, 'BAKERY', '#8a4b2d', '#d9694a'); shop('bookstore', -8, -7.9, 0, 'BOOKSTORE', '#2f5d62', '#3f8f86');
    // 車站入口
    k.box(13.5, 8, 8, mat('#d8d2c4'), 14, 4, -12.2); k.box(13.5, 0.5, 8.6, '#4a5c66', 14, 8.2, -12.2);
    k.plane(9, 1.2, texMat(tex.sign('CENTRAL STATION', '#25507a', '#ffffff', 1024, 136)), 14, 5.6, -8.17);
    k.cyl(0.8, 0.8, 0.1, '#ffffff', 14, 7.1, -8.15).rotation.x = PI / 2;
    k.portal('station', '進入車站 Enter the station', 14, 0, -8.1, 0, g => { k.box(5, 3.8, 0.1, '#5c6a72', 0, 1.9, 0, g); for (const q of [-1.2, 1.2]) k.box(2.1, 3.3, 0.14, mat('#9cc3d4', { roughness: 0.1, emissive: '#ffe2ab', emissiveIntensity: 0.25 }), q, 1.65, 0, g); });
    for (const q of [8.3, 19.7]) k.box(0.7, 7.5, 0.7, '#c4bcab', q, 3.75, -8.1);
    // 號誌
    k.walk = false;
    const lamps = [];
    const signal = (z, r, pin) => k.item('trafficlight', 4.5, 0, z, r, g => {
      k.cyl(0.07, 0.09, 3, dark, 0, 1.5, 0, g); k.box(0.36, 0.78, 0.22, dark, 0, 2.75, 0, g);
      g.userData.r = k.cyl(0.12, 0.12, 0.04, glow('#ff3b30', 0), 0, 2.93, 0.12, g); g.userData.r.rotation.x = PI / 2;
      lamps.push([g.userData.r, k.cyl(0.12, 0.12, 0.04, glow('#2fd06a', 0), 0, 2.57, 0.12, g)]); lamps[lamps.length - 1][1].rotation.x = PI / 2;
    }, { pinSize: 0.16, nopin: !pin });
    const s1 = signal(-4.4, 0, true), s2 = signal(4.4, PI, false); s1.userData.base = s2.userData.base = []; s1.userData.mats = s2.userData.mats = [];
    // 街道物件
    for (const [lx, lz] of [[-19, 4.5], [-4, 4.5], [10, 4.5], [-12, -4.5], [22, -4.5]]) k.item('streetlight', lx, 0, lz, lz > 0 ? PI : 0, g => { k.cyl(0.06, 0.1, 4.6, '#3d4a4f', 0, 2.3, 0, g); k.box(0.08, 0.08, 1.1, '#3d4a4f', 0, 4.6, 0.5, g); k.box(0.26, 0.1, 0.5, glow('#fff0c2', 0.6), 0, 4.53, 0.95, g); }, { nopin: lx !== -4, pin: [lx, 2.2, lz + 0.2], pinSize: 0.16 });
    [[-17, 5], [-1.5, 5], [8, 5], [17, 5], [-16, -5.2], [-3, -5.2], [24, 5]].forEach(([a, b], j) => { k.item('tree', a, 0, b, j, g => tree(k, g), { nopin: j !== 1, pin: [a, 1.7, b + 0.3], pinSize: 0.15 }); k.wall(a - 0.2, b - 0.2, a + 0.2, b + 0.2); });
    k.item('bench', -10, 0, 4.8, PI * 2, g => bench(k, g), { solid: 1, pinSize: 0.13 });
    k.item('mailbox', -7.6, 0, 4.7, PI, g => { k.box(0.6, 0.85, 0.5, '#28569c', 0, 0.6, 0, g); const c = k.cyl(0.25, 0.25, 0.6, '#28569c', 0, 1.02, 0, g); c.rotation.z = PI / 2; for (const a of [-0.22, 0.22]) k.box(0.08, 0.2, 0.4, dark, a, 0.1, 0, g); k.box(0.4, 0.04, 0.02, dark, 0, 1.02, 0.25, g); k.plane(0.45, 0.16, texMat(tex.sign('MAIL', '#28569c', '#fff', 256, 80)), 0, 0.68, 0.256, g); }, { solid: 1, pinSize: 0.13 });
    k.item('hydrant', -5.4, 0, 4.6, 0, g => { const r = mat('#d0392f'); k.cyl(0.15, 0.17, 0.55, r, 0, 0.28, 0, g); k.sph(0.15, r, 0, 0.56, 0, g); k.cyl(0.04, 0.04, 0.1, r, 0, 0.73, 0, g); const c = k.cyl(0.07, 0.07, 0.46, r, 0, 0.4, 0, g); c.rotation.z = PI / 2; k.cyl(0.2, 0.2, 0.05, r, 0, 0.03, 0, g); }, { solid: 1, pinSize: 0.13 });
    k.item('bicycle', -3, 0, 7.4, 0.05, g => { for (const q of [-0.5, 0.5]) { k.torus(0.32, 0.025, dark, q, 0.34, 0, g); for (let a = 0; a < 4; a++) { const sp = k.box(0.6, 0.006, 0.006, steel, q, 0.34, 0, g); sp.rotation.z = a * PI / 4; } } const bar = (x1, y1, x2, y2) => { const d = Math.hypot(x2 - x1, y2 - y1), b = k.cyl(0.02, 0.02, d, mat('#1f8a8a'), (x1 + x2) / 2, (y1 + y2) / 2, 0, g); b.rotation.z = Math.atan2(y2 - y1, x2 - x1) - PI / 2; }; bar(-0.5, 0.34, -0.22, 0.8); bar(-0.5, 0.34, 0, 0.34); bar(0, 0.34, -0.22, 0.8); bar(0, 0.34, 0.38, 0.8); bar(-0.2, 0.75, 0.38, 0.8); bar(0.5, 0.34, 0.36, 0.95); k.box(0.24, 0.05, 0.12, dark, -0.24, 0.85, 0, g); k.box(0.04, 0.04, 0.5, dark, 0.36, 0.96, 0, g); }, { solid: 1, pinSize: 0.13 });
    k.item('cone', 6.4, 0, 4.7, 0, g => { k.mesh(new T.ConeGeometry(0.18, 0.65, 20), mat('#f06a22'), 0, 0.36, 0, g); k.cyl(0.085, 0.12, 0.13, '#ffffff', 0, 0.36, 0, g); k.box(0.42, 0.04, 0.42, '#f06a22', 0, 0.02, 0, g); }, { solid: 1 });
    k.item('manhole', -1.5, -0.045, 1.8, 0, g => { k.cyl(0.42, 0.42, 0.02, mat('#33363a', { metalness: 0.5 }), 0, 0, 0, g); for (const r of [0.14, 0.26, 0.37]) k.torus(r, 0.012, steel, 0, 0.012, 0, g).rotation.x = PI / 2; }, { pin: [-1.5, 0.2, 1.8], pinSize: 0.14 });
    k.item('busstop', 14, 0, 5.2, PI, g => { for (const q of [-1.6, 1.6]) k.box(0.08, 2.5, 0.08, dark, q, 1.25, -0.5, g); k.box(3.5, 0.1, 1.5, '#3d5a6b', 0, 2.5, 0, g); k.plane(3.2, 1.8, glass, 0, 1.3, -0.5, g); k.box(2, 0.06, 0.4, '#9a6a3d', 0, 0.5, -0.2, g); k.cyl(0.03, 0.03, 2.8, steel, 2.1, 1.4, 0.4, g); k.plane(0.6, 0.6, texMat(tex.sign('BUS', '#1f6fb2', '#fff', 128, 128), { side: 2 }), 2.1, 2.6, 0.44, g); }, { pin: [14, 2.75, 5.2], pinSize: 0.18 });
    k.wall(12.3, 5.4, 15.7, 5.8);
    const dog = k.item('dog', -9, 0, 6.6, 0, g => { const f = mat('#b98044'); const b = k.mesh(new T.CapsuleGeometry(0.15, 0.36, 6, 16), f, 0, 0.42, 0, g); b.rotation.x = PI / 2; k.sph(0.14, f, 0, 0.64, 0.34, g); k.box(0.1, 0.08, 0.14, '#d8b083', 0, 0.6, 0.48, g); k.sph(0.025, '#1a1a1a', 0, 0.63, 0.56, g); for (const q of [-1, 1]) { k.sph(0.02, '#1a1a1a', q * 0.06, 0.69, 0.46, g); k.box(0.05, 0.14, 0.08, '#7d4f24', q * 0.13, 0.66, 0.32, g); for (const z of [-0.2, 0.2]) k.cyl(0.04, 0.035, 0.32, f, q * 0.09, 0.16, z, g); } const t = k.cyl(0.02, 0.035, 0.28, f, 0, 0.58, -0.38, g); t.rotation.x = -0.7; k.torus(0.1, 0.018, '#c9302c', 0, 0.54, 0.26, g).rotation.x = 1; }, { pinSize: 0.13 });
    [[6, 6], [6.5, 6.5], [5.6, 6.7]].forEach(([a, b], j) => k.item('pigeon', a, 0, b, j * 2, g => { const b1 = k.sph(0.09, '#8a929e', 0, 0.14, 0, g); b1.scale.z = 1.5; k.sph(0.05, '#566070', 0, 0.26, 0.11, g); k.mesh(new T.ConeGeometry(0.015, 0.05, 8), mat('#e0a03a'), 0, 0.26, 0.17, g).rotation.x = PI / 2; for (const q of [-0.03, 0.03]) k.cyl(0.006, 0.006, 0.08, '#d9705a', q, 0.04, 0, g); }, { nopin: j }));
    k.item('coffeecart', 8.6, 0, 7.1, PI, g => { k.box(2, 1, 0.8, '#2f5d4f', 0, 0.6, 0, g); k.box(2.1, 0.06, 0.9, '#c99a62', 0, 1.12, 0, g); for (const q of [-0.95, 0.95]) k.cyl(0.03, 0.03, 1.3, steel, q, 1.75, 0, g); for (let j = 0; j < 8; j++) k.box(0.28, 0.06, 1.3, j % 2 ? '#fff8ec' : '#c9553d', -0.98 + j * 0.28, 2.42, 0, g); k.plane(1.5, 0.4, texMat(tex.sign('COFFEE', '#2f5d4f', '#fff3d6', 256, 68)), 0, 0.7, 0.41, g); k.box(0.4, 0.4, 0.4, steel, 0.6, 1.35, 0, g); for (let j = 0; j < 3; j++) k.cyl(0.05, 0.04, 0.14, '#ffffff', -0.7 + j * 0.14, 1.22, 0.2, g); }, { pin: [8.6, 2.65, 7.0], pinSize: 0.16 });
    k.wall(7.5, 6.5, 9.7, 8);
    const n1 = k.person('tourist', -0.2, 6, -PI / 2, { top: '#e9c46a', pants: '#5b6e58', hair: '#8a5a2b', skin: '#e3ac86' });
    const n2 = k.person('barista', 8.6, 7.75, PI, { top: '#f1faee', pants: '#333a44', hair: '#1c1412', long: 1, apron: '#2f5d4f', skin: '#b9805b' });
    k.npcs = [n1, n2];
    for (let j = 0; j < 4; j++) { const p = k.person(null, -18 + j * 11, -6.4 - (j % 2) * 0.7, PI / 2 * (j % 2 ? -1 : 1), { top: cols[j], pants: '#3b4350', hair: ['#2a1a12', '#c49a58', '#1a1a1a', '#6b4226'][j], long: j % 2 }, { nosolid: 1 }); (k.walkers = k.walkers || []).push(p); }
    const cars = [['#b23a3a', 2], ['taxi', 2], ['#2f5f9e', -2], ['#e4e4e0', -2], ['#3c6e54', 2]].map(([c, z], j) => { const g = k.item(c === 'taxi' ? 'taxi' : 'car', -40 + j * 17, -0.06, z, z > 0 ? 0 : PI, g => carBody(k, g, c === 'taxi' ? '#f0bb22' : c, c === 'taxi'), { nopin: 1 }); return { g, dir: z > 0 ? 1 : -1, v: 0, max: 7 + j % 3 }; });
    const inX = x => x > 0.3 && x < 3.7, inRoad = z => Math.abs(z) < 3.8;
    k.allow = (o, n) => {
      if (!inRoad(n.z)) return true;
      if (!inX(n.x)) return inRoad(o.z) ? false : 'Use the crosswalk! 請走斑馬線';
      if (!inRoad(o.z) && !k.walk) return 'Wait! The light is red. 紅燈，等一下';
      return true;
    };
    let clk = 0;
    k.update = (dt, t, pl) => {
      clk = (clk + dt) % 24; k.walk = clk > 12; // 紅燈 12 秒、綠燈 12 秒
      k.left = Math.ceil(k.walk ? 24 - clk : 12 - clk);
      lamps.forEach(([r, g]) => { r.material.emissiveIntensity = k.walk ? 0 : 1.6; g.material.emissiveIntensity = k.walk ? 1.6 : 0; r.material.color.set(k.walk ? '#4a1512' : '#ff3b30'); g.material.color.set(k.walk ? '#2fd06a' : '#123a20'); });
      const stop = clk > 9 || clk < 0.5 || inRoad(pl.z);
      for (const c of cars) {
        const q = c.g.position.x * c.dir, line = c.dir > 0 ? -2.6 : -6.4; let target = c.max;
        const room = (d) => { target = Math.min(target, Math.max(0, d * 1.6)); };
        if (stop && q <= line + 0.3) room(line - q);
        for (const o of cars) if (o !== c && o.dir === c.dir) { const d = o.g.position.x * o.dir - q; if (d > 0 && d < 14) room(d - 5.4); }
        c.v += Math.max(-14 * dt, Math.min(5 * dt, target - c.v)); c.g.position.x += c.v * c.dir * dt;
        if (c.g.position.x * c.dir > 50 && !cars.some(o => o !== c && o.dir === c.dir && o.g.position.x * o.dir < -42)) c.g.position.x = -50 * c.dir;
      }
      dog.position.x = -9 + Math.sin(t * 0.4) * 1.5; dog.rotation.y = Math.cos(t * 0.4) > 0 ? PI / 2 : -PI / 2; dog.userData.pin.position.x = dog.position.x;
      k.walkers.forEach((p, j) => { const d = j % 2 ? -1 : 1; p.position.x += d * dt * 1.1; if (p.position.x * d > 26) p.position.x = -26 * d; p.position.y = Math.abs(Math.sin(t * 5 + j)) * 0.03; });
    };
    k.bounds = [-24, -7.6, 26, 7.6]; k.spawn = { x: -14, z: 6.6, yaw: -PI / 2 + 0.2 }; k.spawns = { station: { x: 14, z: -6.6, yaw: PI } };
    return k;
  }

  /* ---------------- 車站 ---------------- */
  function trainBody(k, g) {
    k.box(34, 2.6, 2.8, mat('#e9ecee', { metalness: 0.3, roughness: 0.35 }), 0, 1.75, 0, g); k.box(34.02, 0.45, 2.82, '#25507a', 0, 0.85, 0, g); k.box(34, 0.25, 2.4, '#5b646b', 0, 3.1, 0, g);
    for (let x = -15; x <= 15; x += 2.5) { const door = Math.round((x + 15) / 2.5) % 4 === 2; k.box(door ? 1.5 : 1.8, door ? 2.1 : 1, 0.06, door ? mat('#e8a92e') : mat('#1f2d38', { roughness: 0.1, emissive: '#ffe7b8', emissiveIntensity: 0.25 }), x, door ? 1.5 : 2, 1.41, g); if (door) for (const q of [-0.35, 0.35]) k.box(0.5, 0.9, 0.08, mat('#1f2d38', { roughness: 0.1 }), x + q, 1.95, 1.41, g); }
    for (let x = -14; x <= 14; x += 4) for (const z of [-0.8, 0.8]) k.cyl(0.4, 0.4, 0.16, dark, x, 0.1, z, g).rotation.x = PI / 2;
  }
  function station() {
    const k = new Kit('station'), S = k.scene; k.reach = 22;
    k.sky('#6eb0dc', '#e3eff4'); S.fog = new T.Fog('#e3eff4', 30, 90);
    k.hemi('#ffffff', '#a09a90', 1.2); k.sun(-8, 18, -16, 1.6, 22); k.lamp(-6, 3, 6, 5); k.lamp(6, 3, 6, 5);
    const fl = texMat(tex.tile(22, 8, '#dad6cd', '#b9b4a8'), { roughness: 0.45 });
    k.box(34, 0.8, 5.6, fl, 0, -0.4, 6.9).castShadow = false;
    k.item('platform', 0, -0.4, 1.1, 0, g => { k.box(34, 0.8, 6, texMat(tex.tile(20, 4, '#c9c8c4', '#a3a29c')), 0, 0, 0, g); }, { pin: [-5, 0.15, 1.4], pinSize: 0.14 });
    k.item('yellowline', 0, 0.005, -1.1, 0, g => { k.box(34, 0.012, 0.4, texMat(canvasTex(64, 64, q => { q.fillStyle = '#f0bf2c'; q.fillRect(0, 0, 64, 64); q.fillStyle = '#d7a517'; for (let a = 8; a < 64; a += 16) for (let b = 8; b < 64; b += 16) { q.beginPath(); q.arc(a, b, 5, 0, 7); q.fill(); } }, 85, 1)), 0, 0, 0, g); }, { pin: [2, 0.15, -1.1], pinSize: 0.12 });
    k.floor(120, 14, mat('#7d766c'), 0, -1.1, -8);
    k.item('track', 0, -1, -3.6, 0, g => { for (let x = -40; x < 40; x += 0.9) k.box(0.3, 0.1, 2.4, '#5a4636', x, 0, 0, g); for (const z of [-0.72, 0.72]) k.box(90, 0.14, 0.08, steel, 0, 0.12, z, g); }, { pin: [5, -0.6, -3.2], pinSize: 0.18 });
    k.floor(120, 60, mat('#86a86c'), 0, -1.15, -42); for (let j = 0; j < 14; j++) { const g = new T.Group(); g.position.set(-32 + j * 5, -1.1, -11 - rnd() * 6); S.add(g); tree(k, g); }
    for (let j = 0; j < 9; j++) k.box(5, 7 + (j * 4) % 9, 5, texMat(tex.facade(['#c7b49a', '#a7b3ba', '#c49a86'][j % 3], 2, 3)), -32 + j * 8, 3, -26);
    // 牆與屋頂
    k.box(34, 5, 0.2, '#ebe6da', 0, 2.5, 9.7); k.box(0.2, 5, 12, '#ebe6da', -17, 2.5, 4); k.box(0.2, 5, 12, '#ebe6da', 17, 2.5, 4);
    const roof = k.box(34, 0.2, 12.4, '#f4f2ec', 0, 5, 3.8); roof.castShadow = false;
    for (let x = -15; x <= 15; x += 6) { k.box(0.35, 5, 0.35, '#54707f', x, 2.5, 0.8); k.wall(x - 0.18, 0.62, x + 0.18, 0.98); for (const z of [-1, 3, 7]) k.box(2.2, 0.05, 0.2, glow('#fff8e6', 0.9), x + 2.5, 4.87, z); }
    // 閘門
    k.hasTicket = () => false; const flaps = [];
    k.item('ticketgate', 0, 0, 4.1, 0, g => { for (let j = -2; j <= 2; j++) { k.box(0.35, 1.05, 1.3, steel, j * 1.4, 0.52, 0, g); k.box(0.28, 0.02, 0.4, glow('#2fa8d0', 0.7), j * 1.4, 1.06, 0.4, g); } for (let j = -2; j < 2; j++) for (const s of [-1, 1]) flaps.push([k.box(0.5, 0.7, 0.05, mat('#d9483b'), (j + 0.5) * 1.4 + s * 0.27, 0.65, 0, g), s, (j + 0.5) * 1.4]); }, { pin: [0, 1.35, 4.3], pinSize: 0.13 });
    for (let j = -2; j <= 2; j++) k.wall(j * 1.4 - 0.17, 3.45, j * 1.4 + 0.17, 4.75);
    for (const s of [-1, 1]) { k.box(14, 1.2, 0.06, glass, s * 10, 0.6, 4.1); k.box(14, 0.06, 0.1, steel, s * 10, 1.2, 4.1); }
    k.wall(-17, 3.9, -3, 4.3); k.wall(3, 3.9, 17, 4.3);
    k.allow = (o, n) => (o.z >= 4.4 && n.z < 4.4 && Math.abs(n.x) < 3 && !k.hasTicket()) ? 'You need a ticket first. 請先向售票員買票' : true;
    // 大廳
    k.item('ticketmachine', -6, 0, 9.2, PI, g => { k.box(1.1, 1.9, 0.6, '#25507a', 0, 0.95, 0, g); k.box(0.65, 0.5, 0.02, glow('#9ad4ee', 0.5), -0.1, 1.35, 0.31, g); k.box(0.4, 0.12, 0.03, dark, -0.1, 0.6, 0.31, g); k.box(0.14, 0.2, 0.03, dark, 0.38, 1.2, 0.31, g); k.plane(0.9, 0.2, texMat(tex.sign('TICKETS', '#e8a92e', '#222', 256, 56)), 0, 1.76, 0.305, g); }, { solid: 1, pinSize: 0.12 });
    k.item('infodesk', 4, 0, 7.6, 0, g => { k.box(3.4, 1.05, 0.7, texMat(tex.wood(2, 1, '#a97848')), 0, 0.52, 0, g); k.box(3.6, 0.06, 0.85, '#f4f2ec', 0, 1.08, 0, g); for (const s of [-1.6, 1.6]) k.cyl(0.03, 0.03, 1.5, steel, s, 1.85, 0, g); const p = k.plane(3.4, 0.5, texMat(tex.sign('TICKETS & INFORMATION', '#25507a', '#fff', 1024, 150), { side: 1 }), 0, 2.6, 0, g); p.scale.x = -1; }, { pin: [5.3, 1.35, 7.4], pinSize: 0.12 });
    k.wall(2.2, 7.1, 5.8, 8.5);
    k.item('board', 0, 3.6, 4.1, 0, g => { k.box(5.2, 1.5, 0.16, dark, 0, 0, 0, g); const bt = texMat(canvasTex(1024, 280, q => { q.fillStyle = '#12161a'; q.fillRect(0, 0, 1024, 280); q.font = '700 38px Menlo, monospace'; [['DEPARTURES', '', ''], ['09:15  Seaside', 'Plat 2', 'On time'], ['09:40  Green Hill', 'Plat 1', 'Delayed'], ['10:05  Airport', 'Plat 3', 'On time']].forEach((r, n) => { q.fillStyle = n ? '#f5b93a' : '#ffffff'; r.forEach((s, c) => q.fillText(s, [30, 500, 760][c], 58 + n * 64)); }); }), { roughness: 1, envMapIntensity: 0.2 }); k.plane(5, 1.36, bt, 0, 0, 0.09, g); const b = k.plane(5, 1.36, bt, 0, 0, -0.09, g); b.rotation.y = PI; }, { pin: [0, 4.5, 4.2], pinSize: 0.14 });
    k.item('elevator', -11, 0, 9.55, PI, g => { k.box(2.2, 2.9, 0.1, '#7e8990', 0, 1.45, 0, g); for (const s of [-0.5, 0.5]) k.box(0.96, 2.4, 0.06, steel, s, 1.2, 0.06, g); k.box(0.14, 0.3, 0.04, dark, 1.3, 1.2, 0.06, g); k.box(0.06, 0.06, 0.05, glow('#f5b93a'), 1.3, 1.25, 0.07, g); }, { pin: [-11, 2.4, 9.2], pinSize: 0.13 });
    k.item('map', 9, 1.6, 9.57, PI, g => { k.box(2, 1.4, 0.05, steel, 0, 0, 0, g); k.plane(1.9, 1.3, texMat(canvasTex(380, 260, q => { q.fillStyle = '#f7f3e6'; q.fillRect(0, 0, 380, 260); q.fillStyle = '#a9d3e8'; q.fillRect(0, 190, 380, 70); q.fillStyle = '#bedba6'; q.fillRect(40, 30, 90, 60); q.strokeStyle = '#d9d0b8'; q.lineWidth = 10; for (let a = 30; a < 380; a += 70) { q.beginPath(); q.moveTo(a, 0); q.lineTo(a, 190); q.stroke(); } q.beginPath(); q.moveTo(0, 110); q.lineTo(380, 110); q.stroke(); q.strokeStyle = '#c43b36'; q.lineWidth = 6; q.beginPath(); q.moveTo(0, 160); q.lineTo(200, 150); q.lineTo(380, 60); q.stroke(); q.fillStyle = '#c43b36'; q.beginPath(); q.arc(200, 150, 11, 0, 7); q.fill(); q.font = '700 20px Arial'; q.fillText('YOU ARE HERE', 215, 178); })), 0, 0, 0.03, g); }, { pin: [9, 2.4, 9.4], pinSize: 0.12 });
    k.item('vending', 12.5, 0, 9.2, PI, g => vending(k, g), { solid: 1, pinSize: 0.13 });
    k.item('extinguisher', 7, 0.6, 9.5, PI, g => { k.cyl(0.11, 0.11, 0.45, mat('#cf2f28', { roughness: 0.3 }), 0, 0.3, 0.05, g); k.sph(0.11, '#cf2f28', 0, 0.52, 0.05, g); k.cyl(0.03, 0.03, 0.12, dark, 0, 0.66, 0.05, g); k.box(0.16, 0.03, 0.03, dark, 0.06, 0.71, 0.05, g); });
    k.item('exitsign', -1.5, 3.3, 9.5, PI, g => { k.plane(1.6, 0.5, texMat(tex.sign('EXIT', '#1c8a4f', '#fff', 256, 80), { emissive: '#1c8a4f', emissiveIntensity: 0.5 }), 0, 0, 0.06, g); k.box(1.64, 0.54, 0.08, dark, 0, 0, 0, g); }, { pinSize: 0.12 });
    k.portal('street', '離開車站 Exit', -1.5, 0, 9.56, PI, g => { k.box(3, 2.9, 0.1, '#5c6a72', 0, 1.45, 0, g); for (const q of [-0.7, 0.7]) k.box(1.25, 2.5, 0.14, mat('#b9dbe8', { roughness: 0.1, emissive: '#ffffff', emissiveIntensity: 0.2 }), q, 1.25, 0, g); });
    // 月台
    k.item('bench', -7, 0, 2.6, PI, g => bench(k, g), { solid: 1 }); k.item('bench', 7, 0, 2.6, PI, g => bench(k, g), { solid: 1, nopin: 1 });
    k.item('suitcase', -5.4, 0, 2.3, 0.4, g => { k.box(0.45, 0.65, 0.26, '#d9713c', 0, 0.4, 0, g); for (const x of [-0.12, 0, 0.12]) k.box(0.03, 0.6, 0.28, '#b9562a', x, 0.4, 0, g); for (const x of [-0.12, 0.12]) k.cyl(0.012, 0.012, 0.35, steel, x, 0.88, -0.1, g); k.box(0.28, 0.03, 0.04, dark, 0, 1.06, -0.1, g); for (const x of [-0.17, 0.17]) k.sph(0.04, dark, x, 0.04, 0, g); }, { solid: 1, pinSize: 0.11 });
    k.item('backpack', -7.3, 0.48, 2.65, PI, g => { k.box(0.36, 0.45, 0.2, '#3f6f8f', 0, 0.23, 0, g); k.box(0.28, 0.2, 0.08, '#335b76', 0, 0.14, 0.13, g); k.torus(0.06, 0.012, dark, 0, 0.47, 0, g, PI); });
    k.item('loudspeaker', 3.2, 3.6, 0.8, PI * 1.1, g => { const c = k.mesh(new T.ConeGeometry(0.28, 0.5, 20, 1, true), new T.MeshStandardMaterial({ color: '#b9bfc4', side: 2 }), 0, 0, 0.1, g); c.rotation.x = -PI / 2; k.box(0.18, 0.18, 0.18, dark, 0, 0, -0.18, g); k.box(0.04, 0.04, 0.5, dark, -0.1, 0, -0.1, g); });
    k.item('camera', -3, 3.5, 1.1, 0.4, g => { k.box(0.16, 0.16, 0.4, '#f0f0ee', 0, 0, 0.1, g); k.cyl(0.06, 0.06, 0.06, dark, 0, 0, 0.32, g).rotation.x = PI / 2; k.box(0.05, 0.25, 0.05, dark, 0, 0.15, -0.05, g); });
    const sg = k.plane(1.6, 0.6, texMat(tex.sign(['PLATFORM 2', 'to Seaside'], '#25507a', '#fff', 320, 120), { side: 2 }), 0, 3.2, 0.2); sg.castShadow = false;
    const n1 = k.person('clerk', 4, 8.2, PI, { top: '#25507a', pants: '#22303c', hair: '#8a8a88', hat: '#25507a' }, { nosolid: 1 });
    const n2 = k.person('waiter', 2.6, 1.6, 0.3, { top: '#7b5ea7', pants: '#3a3f4a', hair: '#1f1511', long: 1, skin: '#c98f68' });
    k.person(null, -9, 1.2, PI, { top: '#5a8f7b', pants: '#4a4038', hair: '#c49a58' }); k.person(null, 10, 0.6, PI, { top: '#c8553d', pants: '#30333b', hair: '#1a1a1a' });
    k.npcs = [n1, n2];
    // 火車進站
    const tr = k.item('train', 70, -0.9, -3.6, 0, g => trainBody(k, g), { nopin: 1 });
    let st = 'away', tm = 8; k.trainHere = false;
    k.enter = () => { st = 'away'; tm = 8; tr.position.x = 70; k.trainHere = false; };
    k.enter();
    k.update = (dt, t, pl) => {
      const onP = pl.z < 4; tm -= dt;
      if (st === 'away') { tr.position.x = 70; if (!onP && tm < 5) tm = 5; k.eta = Math.ceil(tm) + 5; if (tm <= 0 && onP) { st = 'in'; k.announce && k.announce('The train to Seaside is now arriving at platform two. Please stand behind the yellow line.', '往海濱站的列車即將進站，請站在黃線後方。'); } }
      else if (st === 'in') { tr.position.x *= Math.exp(-dt * 0.9); if (tr.position.x < 0.15) { tr.position.x = 0; st = 'stop'; tm = 40; k.trainHere = true; k.announce && k.announce('The doors are open. Please board the train.', '車門已開，請點火車上車。'); } }
      else if (st === 'stop') { if (tm <= 0) { st = 'out'; tm = 7; k.trainHere = false; } }
      else { tr.position.x -= dt * 4 * (8 - tm); if (tm <= 0) { st = 'away'; tm = 12; } }
      const open = k.hasTicket() && pl.z < 6.2 && pl.z > 2.4;
      flaps.forEach(([m, s, c]) => { const w = c + s * (open ? 0.55 : 0.27); m.position.x += (w - m.position.x) * Math.min(1, dt * 6); });
    };
    k.bounds = [-16.5, -0.9, 16.5, 9.2]; k.spawn = { x: -1.5, z: 8.6, yaw: 0 }; k.spawns = { train: { x: 0, z: 0.3, yaw: PI } };
    return k;
  }

  /* ---------------- 火車上 ---------------- */
  function train() {
    const k = new Kit('train'), S = k.scene; k.reach = 14;
    k.sky('#5fb0e0', '#e6f2f5'); S.fog = new T.Fog('#e6f2f5', 40, 120);
    k.hemi('#ffffff', '#a8a090', 1.1); k.sun(8, 16, -14, 2.0, 12); for (const x of [-6, 0, 6]) k.lamp(x, 1.8, 0, 1.2, '#fff3dc');
    k.floor(18, 3, texMat(tex.tile(36, 6, '#6f7c86', '#66727b')), 0, 0, 0);
    const w = mat('#eeece6'), ceil = k.floor(18, 3, mat('#f7f6f2'), 0, 2.5, 0); ceil.rotation.x = PI / 2;
    for (const z of [-1.5, 1.5]) {
      k.box(18, 0.95, 0.1, w, 0, 0.47, z); k.box(18, 0.65, 0.1, w, 0, 2.2, z); k.box(18, 0.1, 0.14, '#25507a', 0, 0.95, z);
      for (let x = -9; x <= 9; x += 2.25) k.box(0.4, 1.1, 0.1, w, x, 1.4, z);
      k.box(18, 0.06, 0.12, glow('#fff9ea', 1), 0, 2.47, z * 0.5);
    }
    for (const x of [-9, 9]) { k.box(0.1, 2.5, 3, w, x, 1.25, 0); k.box(0.12, 2, 0.9, mat('#8e9aa2'), x, 1, 0); k.box(0.13, 0.7, 0.5, mat('#9cc3d4'), x, 1.5, 0); }
    k.item('trainwindow', -1.1, 1.45, -1.5, 0, g => { const p = k.plane(1.85, 0.95, glass, 0, 0, 0, g); p.castShadow = false; }, { pin: [-1.1, 1.5, -1.4], pinSize: 0.07 });
    // 座椅：靠牆縱向長椅
    const seatRow = (g, n, c) => { for (let j = 0; j < n; j++) { k.box(0.52, 0.1, 0.45, c, j * 0.55, 0.45, 0.05, g); const b = k.box(0.52, 0.5, 0.08, c, j * 0.55, 0.75, -0.2, g); b.rotation.x = -0.1; } k.box(n * 0.55, 0.38, 0.35, '#565e64', (n - 1) * 0.275, 0.2, 0, g); };
    for (const [id, x, z, r, n, c, pin] of [['seat', -6, -1.22, 0, 5, '#2f6f9f', 0], ['seat', 1.4, -1.22, 0, 5, '#2f6f9f', 1], ['priority', -3.8, 1.22, PI, 3, '#c9553d', 1], ['seat', 4, 1.22, PI, 5, '#2f6f9f', 0], ['seat', 8.2, 1.22, PI, 4, '#2f6f9f', 0]]) {
      k.item(id, x, 0, z, r, g => seatRow(g, n, mat(c, { roughness: 0.9 })), { nopin: !pin, pin: [x + (r ? -0.3 : 0.3), 1.12, z * 0.95], pinSize: 0.08 });
      const x2 = x + (r ? -1 : 1) * (n - 1) * 0.55; k.wall(Math.min(x, x2) - 0.27, z > 0 ? 0.95 : -1.5, Math.max(x, x2) + 0.27, z > 0 ? 1.5 : -0.95);
    }
    k.plane(0.5, 0.25, texMat(tex.sign(['PRIORITY', 'SEAT'], '#c9553d', '#fff', 200, 100)), -4.35, 1.95, 1.44).rotation.y = PI;
    // 車門
    k.portal('arrive', '下車 Get off', 0, 0, 1.43, PI, g => { k.box(1.8, 2.15, 0.06, '#c8ccd0', 0, 1.07, 0, g); for (const s of [-0.42, 0.42]) { k.box(0.8, 2.05, 0.08, mat('#e8a92e'), s, 1.03, 0.02, g); k.box(0.45, 0.8, 0.1, mat('#9cc3d4', { roughness: 0.1 }), s, 1.45, 0.02, g); } });
    k.item('traindoor', 0, 0, -1.43, 0, g => { for (const s of [-0.42, 0.42]) { k.box(0.8, 2.05, 0.08, mat('#e8a92e'), s, 1.03, 0, g); k.box(0.45, 0.8, 0.1, mat('#9cc3d4', { roughness: 0.1 }), s, 1.45, 0, g); } }, { pin: [0, 1.0, -1.32], pinSize: 0.08 });
    k.item('screen', 0, 2.32, 1.4, PI, g => { k.box(1.3, 0.26, 0.08, dark, 0, 0, 0, g); k.plane(1.24, 0.21, texMat(tex.sign('Next stop: Seaside', '#101418', '#f5b93a', 620, 100), { emissive: '#f5b93a', emissiveIntensity: 0.12 }), 0, 0, 0.045, g); }, { pin: [0.75, 2.32, 1.35], pinSize: 0.07 });
    k.item('routemap', 0, 2.3, -1.43, 0, g => { k.plane(1.5, 0.34, texMat(canvasTex(600, 136, q => { q.fillStyle = '#fff'; q.fillRect(0, 0, 600, 136); q.strokeStyle = '#25507a'; q.lineWidth = 9; q.beginPath(); q.moveTo(50, 50); q.lineTo(550, 50); q.stroke(); q.font = '700 21px Arial'; q.textAlign = 'center'; ['Central', 'Park', 'Museum', 'Seaside'].forEach((s, n) => { q.fillStyle = n === 3 ? '#c9553d' : '#fff'; q.beginPath(); q.arc(60 + n * 160, 50, 14, 0, 7); q.fill(); q.lineWidth = 5; q.stroke(); q.fillStyle = '#222'; q.fillText(s, 60 + n * 160, 105); }); })), 0, 0, 0.03, g); }, { pin: [0.85, 2.3, -1.38], pinSize: 0.07 });
    k.item('emergency', 1.12, 1.35, -1.42, 0, g => { k.box(0.17, 0.24, 0.05, '#f0c52e', 0, 0, 0, g); k.cyl(0.05, 0.05, 0.05, mat('#d0281f'), 0, 0.02, 0.04, g).rotation.x = PI / 2; });
    [[-1.2, -0.7], [1.2, -0.7], [-1.2, 0.75], [1.2, 0.75]].forEach(([x, z], j) => { k.item('pole', x, 0, z, 0, g => k.cyl(0.022, 0.022, 2.5, steel, 0, 1.25, 0, g), { nopin: j, pin: [-1.2, 1.35, -0.65], pinSize: 0.07 }); k.wall(x - 0.03, z - 0.03, x + 0.03, z + 0.03); });
    const straps = [];
    for (const z of [-0.65, 0.65]) { const b = k.cyl(0.018, 0.018, 18, steel, 0, 2.2, z); b.rotation.z = PI / 2; for (let x = -7.5; x <= 7.5; x += 0.9) if (Math.abs(x) > 1.4) straps.push(k.item('handstrap', x, 2.2, z, 0, g => { k.box(0.02, 0.24, 0.03, '#e8e3d6', 0, -0.12, 0, g); const t = k.torus(0.075, 0.012, '#f0ede4', 0, -0.31, 0, g); }, { nopin: !(z < 0 && Math.abs(x - 2.4) < 0.1), pinSize: 0.07, pin: [x, 1.75, z] })); }
    for (const [x, z] of [[-4.5, -1.28], [4.5, -1.28], [4.5, 1.28]]) k.item('rack', x, 1.95, z, 0, g => { for (let q = -0.15; q <= 0.16; q += 0.06) k.box(4.6, 0.015, 0.02, steel, 0, 0, q, g); for (const s of [-2.2, 0, 2.2]) k.box(0.03, 0.03, 0.36, dark, s, 0, 0, g); }, { nopin: !(x > 0 && z < 0), pin: [5, 2.05, -1.1], pinSize: 0.07 });
    k.item('suitcase', 3.2, 1.97, -1.28, 0, g => { k.box(0.6, 0.3, 0.32, '#8a5a3c', 0, 0.15, 0, g); k.box(0.16, 0.03, 0.04, dark, 0, 0.15, 0.18, g); }, { pinSize: 0.07 });
    // 乘客
    const n1 = k.person('passenger', 1.95, -1.02, 0, { top: '#d98e73', pants: '#4b5d7a', hair: '#b07b3e', long: 1 }, { sit: 1, nosolid: 1 });
    k.person(null, -5.4, -1.02, 0, { top: '#4f6f52', pants: '#37404a', hair: '#8f8f8b' }, { sit: 1, nosolid: 1 });
    k.person(null, 5.6, 1.02, PI, { top: '#394b6b', pants: '#2b2f36', hair: '#17120f', skin: '#9b6a48' }, { sit: 1, nosolid: 1 });
    k.item('newspaper', -5.4, 0.98, -0.62, 0, g => { for (const s of [-1, 1]) { const p = k.box(0.28, 0.36, 0.008, texMat(canvasTex(128, 160, q => { q.fillStyle = '#eeeae0'; q.fillRect(0, 0, 128, 160); q.fillStyle = '#333'; q.fillRect(10, 10, 108, 18); q.fillStyle = '#999'; for (let y = 40; y < 150; y += 8) q.fillRect(10, y, 108, 3); })), s * 0.14, 0, 0, g); p.rotation.y = s * 0.25; } }, { pinSize: 0.07 });
    k.item('headphones', 5.6, 1.27, 1.02, PI, g => { const t = k.torus(0.165, 0.016, '#c9302c', 0, 0.03, 0, g, PI); for (const s of [-1, 1]) k.cyl(0.055, 0.055, 0.05, dark, s * 0.16, 0, 0, g).rotation.z = PI / 2; }, { pinSize: 0.07 });
    k.item('laptop', 5.6, 0.6, 0.72, 0, g => { k.box(0.34, 0.018, 0.24, steel, 0, 0, 0, g); const s = k.box(0.34, 0.22, 0.014, mat('#2c3036', { emissive: '#4a86b8', emissiveIntensity: 0.35 }), 0, 0.11, -0.13, g); s.rotation.x = -0.2; }, { pinSize: 0.07 });
    k.item('bottle', 2.5, 0.5, -1.15, 0, g => { k.cyl(0.04, 0.04, 0.2, mat('#4aa3c7', { transparent: true, opacity: 0.8, roughness: 0.2 }), 0, 0.1, 0, g); k.cyl(0.025, 0.03, 0.05, '#ffffff', 0, 0.225, 0, g); }, { pinSize: 0.07 });
    k.item('backpack', -4.35, 0.5, 1.2, PI, g => { k.box(0.34, 0.42, 0.2, '#8f4f6f', 0, 0.21, 0, g); k.box(0.26, 0.18, 0.08, '#743f59', 0, 0.13, 0.13, g); }, { pinSize: 0.07 });
    const n2 = k.person('conductor', -4.2, 0, PI / 2, { top: '#22344f', pants: '#1d2633', hair: '#2a1d16', hat: '#22344f', skin: '#dca883' });
    k.npcs = [n1, n2];
    // 窗外風景（往後捲動）
    const move = [];
    k.floor(300, 200, mat('#8fb56e'), 0, -1.6, 0);
    const add = (o, span, v) => { move.push([o, span, v]); };
    for (let j = 0; j < 40; j++) { const g = new T.Group(); g.position.set(-60 + j * 3 + rnd() * 2, -1.6, (j % 2 ? 1 : -1) * (6 + rnd() * 12)); S.add(g); tree(k, g); g.traverse(o => { o.raycast = () => {}; o.castShadow = false; }); add(g, 60, 14); }
    for (let j = 0; j < 12; j++) { const o = k.box(4, 3 + (j % 3), 4, texMat(tex.facade(['#d9b38c', '#c98872', '#b8c2c8'][j % 3], 2, 1)), -60 + j * 10, 0.2, (j % 2 ? 1 : -1) * (22 + rnd() * 6)); o.raycast = () => {}; add(o, 60, 14); }
    for (let j = 0; j < 12; j++) { const o = k.sph(14 + rnd() * 8, j % 2 ? '#78a08a' : '#86ac92', -110 + j * 20, -6, (j % 2 ? 1 : -1) * 70); o.scale.y = 0.8; o.raycast = () => {}; add(o, 120, 3); }
    k.sea = k.floor(400, 60, mat('#5fa9c9', { roughness: 0.2 }), 0, -1.55, -70);
    k.update = (dt, t) => {
      for (const [o, span, v] of move) { o.position.x -= v * dt; if (o.position.x < -span) o.position.x += span * 2; }
      straps.forEach((s, j) => { s.rotation.x = Math.sin(t * 2 + j * 0.15) * 0.07; });
      k.shake = Math.sin(t * 11) * 0.004 + Math.sin(t * 3.1) * 0.004;
    };
    k.bounds = [-8.6, -1.1, 8.6, 1.1]; k.spawn = { x: -0.6, z: 0, yaw: -PI / 2 };
    return k;
  }
  window.BUILD = { kitchen, street, station, train };
})();
