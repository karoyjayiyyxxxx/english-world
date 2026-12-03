(function () {
  if (!window.THREE) return;
  const $ = id => document.getElementById(id), T = THREE;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- 存檔 ---------- */
  const KEY = 'walk-into-english';
  const save = Object.assign({ found: {}, star: {}, dlg: {}, ticket: false, checked: false, hideZh: false }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };

  /* ---------- 語音 ---------- */
  let voice;
  const pickVoice = () => { const v = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang)); voice = v.find(v => /Samantha|Google US|Ava|Aria|Jenny/i.test(v.name)) || v[0]; };
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text, rate = 0.95, pitch = 1) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/’/g, "'")); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = rate; u.pitch = pitch;
    speechSynthesis.speak(u);
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec;
  const stopListen = () => { if (rec) { try { rec.abort(); } catch {} rec = null; } };
  function listen(onText, onEnd) {
    stopListen(); if (window.speechSynthesis) speechSynthesis.cancel();
    const r = rec = new SR(); r.lang = 'en-US'; r.maxAlternatives = 5;
    let done = false;
    r.onresult = e => { if (rec !== r) return; done = true; onText([...e.results[0]].map(a => a.transcript)); };
    r.onerror = e => { if (rec !== r) return; done = true; onEnd(e.error === 'not-allowed' ? '瀏覽器沒有麥克風權限' : e.error === 'network' ? '語音辨識服務連不上' : '沒聽清楚，再試一次'); };
    r.onend = () => { if (rec !== r) return; rec = null; if (!done) onEnd('沒聽到聲音，再試一次'); };
    try { r.start(); } catch { onEnd('無法啟動麥克風'); }
  }
  const norm = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  function similar(a, b) { // 依字詞順序比對 0~1
    const x = norm(a), y = norm(b), d = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0));
    for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = x[i - 1] === y[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    return x.length + y.length ? 2 * d[x.length][y.length] / (x.length + y.length) : 0;
  }

  /* ---------- 3D ---------- */
  const canvas = $('view');
  let R;
  try { R = new T.WebGLRenderer({ canvas, antialias: true }); } catch (e) { $('err').textContent = '這個瀏覽器無法使用 WebGL，請換 Chrome 或 Safari 最新版。'; $('err').hidden = false; $('go').disabled = true; return; }
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 0.85;
  const cam = new T.PerspectiveCamera(68, 1, 0.05, 260), ray = new T.Raycaster();
  const me = { x: 0, z: 0, yaw: 0, pitch: -0.06, bob: 0 };
  function size() { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1 ? 78 : 68; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();

  // 簡單的環境反射，讓金屬與玻璃有質感
  const envScene = new T.Scene(); envScene.add(new T.Mesh(new T.SphereGeometry(10, 16, 12), new T.MeshBasicMaterial({ color: '#b9c2c8', side: T.BackSide })));
  for (const [x, y, z, c] of [[0, 6, 0, '#ffffff'], [6, 1, 3, '#fff0d8'], [-6, -1, -3, '#5d6870']]) { const m = new T.Mesh(new T.BoxGeometry(5, 1, 5), new T.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); }
  const env = new T.PMREMGenerator(R).fromScene(envScene, 0.05).texture;

  const worlds = {}; let W, playing = false, pinsOn = true, busy = false;
  function load(id, from) {
    W = worlds[id] || (worlds[id] = window.BUILD[id]()); W.scene.environment = env;
    if (id === 'station') { W.hasTicket = () => save.ticket; W.announce = (en, zh) => { speak(en, 0.9); toast(en + '　' + zh, 6000); }; W.enter(); }
    const s = (W.spawns && W.spawns[from]) || W.spawn;
    Object.assign(me, { x: s.x, z: s.z, yaw: s.yaw, pitch: -0.06 });
    hover = null; $('label').hidden = $('toast').hidden = true; endFind(); closeCard(); refreshPins(); hud();
  }
  function go(id, from) {
    if (busy) return; busy = true; $('fade').classList.add('on');
    setTimeout(() => { load(id, from); $('fade').classList.remove('on'); busy = false; }, 450);
  }
  const wordsIn = w => [...new Set(w.targets.filter(t => t.userData.kind === 'word').map(t => t.userData.id))];
  function hud() {
    const s = SCENES[W.id], ids = wordsIn(W);
    $('pEn').textContent = s.en; $('pZh').textContent = s.zh;
    const g = W.id === 'station' && save.ticket ? '通過閘門到月台，等火車進站後點火車上車' : W.id === 'train' && save.checked ? '點黃色車門下車' : s.goal;
    $('goal').textContent = '任務：' + g;
    $('prog').textContent = `單字 ${ids.filter(i => save.found[i]).length} / ${ids.length}　總共 ${Object.keys(save.found).length} / ${Object.keys(WORDS).length}`;
  }
  function refreshPins() { W.pins.forEach(p => { p.material = save.found[p.userData.id] ? Kit.pinOld : Kit.pinNew; p.visible = pinsOn && !find; }); }

  let toastT;
  function toast(s, ms = 2600) { $('toast').textContent = s; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, ms); }

  /* ---------- 移動 ---------- */
  const keys = {}, MAP = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'l', ArrowRight: 'r', KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd', KeyQ: 'l', KeyE: 'r' };
  const locked = () => !playing || busy || !$('talk').hidden || !$('modal').hidden;
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('modal').hidden) closeModal(); else if (!$('talk').hidden) endTalk(); else closeCard(); return; }
    const k = MAP[e.code]; if (!k || e.metaKey || e.ctrlKey || e.target.tagName === 'INPUT' || locked()) return;
    keys[k] = 1; e.preventDefault();
  });
  addEventListener('keyup', e => { const k = MAP[e.code]; if (k) keys[k] = 0; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
  document.querySelectorAll('#pad button').forEach(b => { const k = b.dataset.k; b.onpointerdown = e => { e.preventDefault(); keys[k] = 1; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => keys[k] = 0; });
  let lastWarn = 0;
  function tryMove(nx, nz) {
    const r = 0.28, b = W.bounds;
    nx = Math.max(b[0], Math.min(b[2], nx)); nz = Math.max(b[1], Math.min(b[3], nz));
    for (const c of W.colliders) if (nx > c[0] - r && nx < c[2] + r && nz > c[1] - r && nz < c[3] + r) return;
    const ok = W.allow({ x: me.x, z: me.z }, { x: nx, z: nz });
    if (ok !== true) { if (ok && performance.now() - lastWarn > 1800) { lastWarn = performance.now(); toast(ok); speak(ok.replace(/[\u4e00-\u9fff，。]+/g, "")); } return; }
    me.x = nx; me.z = nz;
  }
  let time = 0;
  function tick(dt) {
    time += dt;
    if (!locked()) {
      me.yaw += ((keys.l || 0) - (keys.r || 0)) * dt * 1.8;
      let f = (keys.w || 0) - (keys.s || 0), s = (keys.d || 0) - (keys.a || 0);
      if (f || s) {
        const n = Math.hypot(f, s), v = (W.id === 'kitchen' || W.id === 'train' ? 2.2 : 4) * dt / n, sn = Math.sin(me.yaw), cs = Math.cos(me.yaw);
        const dx = (-sn * f + cs * s) * v, dz = (-cs * f - sn * s) * v;
        tryMove(me.x + dx, me.z); tryMove(me.x, me.z + dz); me.bob += dt * 9;
      }
    }
    W.update(dt, time, me);
    cam.position.set(me.x, 1.6 + Math.sin(me.bob) * 0.018 + (W.shake || 0), me.z);
    cam.rotation.set(me.pitch, me.yaw, 0, 'YXZ');
    W.pins.forEach((p, i) => p.position.y = p.userData.y + Math.sin(time * 2 + i) * 0.015);
    if (playing && W.id === 'street') { const s = $('signal'); s.hidden = false; s.className = W.walk ? 'green' : 'red'; s.textContent = W.walk ? `WALK 可以過馬路　${W.left}` : `WAIT 紅燈請等候　${W.left}`; }
    else if (playing && W.id === 'station' && me.z < 4) { const s = $('signal'); s.hidden = false; s.className = W.trainHere ? 'green' : ''; s.textContent = W.trainHere ? 'Train is here. 火車到了，點火車上車' : 'Waiting for the train… 等車中'; }
    else $('signal').hidden = true;
  }
  let last = performance.now();
  function frame(n) { requestAnimationFrame(frame); const dt = Math.min(0.05, Math.max(0, (n - last) / 1000)); last = n; if (W) { tick(dt); if (moved) { doHover(); } R.render(W.scene, cam); } }

  /* ---------- 點擊 ---------- */
  let hover = null, ptr = { x: 0, y: 0 }, moved = false, drag = null;
  function pick(x, y) {
    ray.setFromCamera(new T.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam); ray.far = W.reach;
    W.scene.updateMatrixWorld();
    const h = ray.intersectObjects(W.scene.children, true);
    for (const i of h) {
      if (i.object.isSprite) continue;
      const seeThrough = i.object.material && i.object.material.transparent;
      let o = i.object; while (o && !(o.userData && o.userData.kind)) o = o.parent;
      if (o && o.userData.kind === 'none') return null;
      if (o) return { g: o, d: i.distance };
      if (!seeThrough) return null;
    }
    return null;
  }
  function tint(g, on) { const u = g.userData; u.mats.forEach((m, i) => { if (on) { m.emissive.set('#f2a71b'); m.emissiveIntensity = 0.28; } else { m.emissive.setHex(u.base[i][0]); m.emissiveIntensity = u.base[i][1]; } }); }
  function doHover() {
    moved = false; if (locked() || drag && drag.far) { setHover(null); return; }
    const p = pick(ptr.x, ptr.y); setHover(p && p.g);
    if (hover) { const l = $('label'); l.style.left = ptr.x + 'px'; l.style.top = ptr.y + 'px'; }
  }
  function setHover(g) {
    if (g === hover) return;
    if (hover) tint(hover, false); hover = g; const l = $('label');
    if (!g) { l.hidden = true; canvas.style.cursor = 'grab'; return; }
    tint(g, true); canvas.style.cursor = 'pointer';
    const u = g.userData;
    l.textContent = u.kind === 'npc' ? `和 ${DIALOGS[u.id].who}（${DIALOGS[u.id].role}）說話` : u.kind === 'portal' ? u.label : find ? '就是這個？' : u.id === 'train' && W.trainHere && save.ticket ? '上車 Get on' : save.found[u.id] ? WORDS[u.id][0] : '點我看單字';
    l.hidden = false;
  }
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, far: false }; try { canvas.setPointerCapture(e.pointerId); } catch {} if (document.activeElement) document.activeElement.blur(); });
  canvas.addEventListener('pointermove', e => {
    ptr = { x: e.clientX, y: e.clientY }; moved = true;
    if (!drag || locked()) return;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.far = true;
    if (drag.far) { me.yaw += (e.clientX - drag.x) * 0.0042; me.pitch = Math.max(-1.2, Math.min(1, me.pitch + (e.clientY - drag.y) * 0.0035)); }
    drag.x = e.clientX; drag.y = e.clientY;
  });
  canvas.addEventListener('pointerup', e => { const d = drag; drag = null; if (d && !d.far && !locked()) click(e.clientX, e.clientY); });
  canvas.addEventListener('pointercancel', () => drag = null);
  canvas.addEventListener('pointerleave', () => { if (!drag) setHover(null); });
  function click(x, y) { const p = pick(x, y); if (!p) { closeCard(); return; } act(p.g.userData, p.d); }
  function act(u, d) {
    if (find && u.kind === 'word') return answerFind(u.id);
    if (u.kind === 'word') {
      if (u.id === 'train' && W.trainHere && save.ticket && me.z < 4) { learn('train'); speak('train'); return go('train', 'station'); }
      return showCard(u.id);
    }
    if (u.kind === 'npc') { if (d > 5) return toast('走近一點再說話　Get closer'); return startTalk(u.id); }
    if (u.kind === 'portal') {
      if (d > 5) return toast('走近一點　Get closer');
      if (u.id === 'arrive') { if (!save.checked) return toast('先和列車長說話，讓他查票　Show your ticket first'); return arrive(); }
      go(u.id, W.id);
    }
  }

  /* ---------- 單字卡 ---------- */
  function learn(id) { if (!save.found[id]) { save.found[id] = 1; store(); refreshPins(); hud(); } }
  function showCard(id) {
    const w = WORDS[id]; learn(id); stopListen(); speak(w[0], 0.85);
    const c = $('card');
    c.innerHTML = `<button class="x" aria-label="關閉">×</button><h2>${esc(w[0])}</h2><p class="ipa">${esc(w[1])}</p><p class="zh">${esc(w[2])}</p><p class="ex">${esc(w[3])}</p><p>${esc(w[4])}</p>
      <div class="row"><button data-a="say">發音</button><button data-a="slow">慢速</button><button data-a="ex">念例句</button>${SR ? '<button data-a="mic">跟讀</button>' : ''}<button data-a="star">${save.star[id] ? '已收藏' : '收藏'}</button></div><p class="res" hidden></p>`;
    c.hidden = false;
    c.querySelector('.x').onclick = closeCard;
    c.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a, res = c.querySelector('.res');
      if (a === 'say') speak(w[0], 0.9); if (a === 'slow') speak(w[0], 0.5); if (a === 'ex') speak(w[3], 0.85);
      if (a === 'star') { save.star[id] ? delete save.star[id] : save.star[id] = 1; store(); b.textContent = save.star[id] ? '已收藏' : '收藏'; }
      if (a === 'mic') {
        res.hidden = false; res.className = 'res'; res.textContent = `請念：${w[0]}`;
        listen(alts => { const ok = alts.some(t => similar(t, w[0]) >= 0.99 || norm(t).join('') === norm(w[0]).join('')); res.className = 'res ' + (ok ? 'good' : 'bad'); res.textContent = ok ? '很棒，發音正確！' : `聽起來像「${alts[0]}」，再試一次`; }, m => { res.className = 'res bad'; res.textContent = m; });
      }
    });
  }
  function closeCard() { if (!$('card').hidden) { $('card').hidden = true; stopListen(); } }

  /* ---------- 對話 ---------- */
  let talk = null;
  function startTalk(id) { closeCard(); endFind(); setHover(null); for (const k in keys) keys[k] = 0; talk = { id, i: 0, pts: 0, miss: 0 }; faceNpc(id); $('talk').hidden = false; turn(); }
  function faceNpc(id) { const g = W.npcs.find(n => n.userData.id === id); if (g) { me.yaw = Math.atan2(me.x - g.position.x, me.z - g.position.z); me.pitch = -0.12; } }
  function endTalk() { $('talk').hidden = true; talk = null; stopListen(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  function turn() {
    const D = DIALOGS[talk.id], t = D.turns[talk.i], el = $('talk'); talk.miss = 0;
    const opts = shuffle(t.opts);
    el.className = save.hideZh ? 'hidezh' : '';
    el.innerHTML = `<header><span><b>${esc(D.who)}</b>　${esc(D.role)}　${talk.i + 1} / ${D.turns.length}</span><span class="row"><button data-a="zh">${save.hideZh ? '顯示中文' : '隱藏中文'}</button><button data-a="x">離開</button></span></header>
      <p class="line">${esc(t.say[0])}</p><p class="tr">${esc(t.say[1])}</p>
      <div class="row"><button data-a="re">再聽一次</button><button data-a="slow">慢速</button></div>
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o[0])}<span class="ozh">${esc(o[1])}</span></button>`).join('')}</div>
      <form class="type"><input placeholder="或自己打英文回答…" aria-label="輸入英文回答" autocomplete="off">${SR ? '<button type="button" data-a="mic">開口說</button>' : ''}<button>送出</button></form><p class="res" role="status" hidden></p>`;
    speak(t.say[0], 0.92, D.pitch); el.scrollTop = 0;
    const res = el.querySelector('.res'), msg = (s, c = '') => { res.hidden = false; res.className = 'res ' + c; res.textContent = s; res.scrollIntoView({ block: 'nearest' }); };
    let done = false;
    const choose = i => {
      if (done) return; const o = opts[i], b = el.querySelector(`[data-i="${i}"]`); b.classList.add('s' + o[2]); b.disabled = true;
      if (o[2] === 0) { talk.miss++; msg(o[3] + '　再選一次。', 'bad'); return; }
      done = true; talk.pts += Math.max(0, o[2] - talk.miss * 0.5); el.querySelectorAll('.opt').forEach(x => x.disabled = true);
      el.querySelector('.type').remove(); speak(o[0], 0.95);
      const best = t.opts.find(q => q[2] === 2);
      msg((o[2] === 2 ? '最自然的說法！' : '可以，但還能更好。') + o[3] + (o[2] === 1 ? `　推薦：${best[0]}` : ''), o[2] === 2 ? 'good' : 'mid');
      const n = document.createElement('div'); n.className = 'row'; n.style.marginTop = '12px';
      n.innerHTML = `<button class="main">${talk.i + 1 < D.turns.length ? '繼續' : '完成對話'}</button>${SR ? '<button>跟讀這句</button>' : ''}`; el.append(n);
      n.children[0].onclick = () => { stopListen(); talk.i++; talk.i < D.turns.length ? turn() : finish(); }; n.children[0].focus();
      if (n.children[1]) n.children[1].onclick = () => { msg(`請念：${best[0]}`); listen(a => { const s = Math.round(Math.max(...a.map(x => similar(x, best[0]))) * 100); msg(`聽到「${a[0]}」，相符度 ${s}%`, s >= 80 ? 'good' : 'mid'); }, m => msg(m, 'bad')); };
    };
    const free = alts => {
      let bi = 0, bs = -1; opts.forEach((o, i) => alts.forEach(a => { const s = similar(a, o[0]); if (s > bs) { bs = s; bi = i; } }));
      if (bs >= 0.6) { choose(bi); if (bs < 0.95) res.textContent = `你說「${alts[0]}」，接近「${opts[bi][0]}」。` + res.textContent; }
      else msg(`「${alts[0]}」和這幾個回答不太像，參考上面的句子再試試。`, 'mid');
    };
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.i));
    el.querySelector('form').onsubmit = e => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); if (v) free([v]); };
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 're') speak(t.say[0], 0.92, D.pitch); if (a === 'slow') speak(t.say[0], 0.6, D.pitch); if (a === 'x') endTalk();
      if (a === 'zh') { save.hideZh = !save.hideZh; store(); el.className = save.hideZh ? 'hidezh' : ''; b.textContent = save.hideZh ? '顯示中文' : '隱藏中文'; }
      if (a === 'mic') { msg('請說出上面任一句…'); listen(free, m => msg(m, 'bad')); }
    });
  }
  function finish() {
    const id = talk.id, D = DIALOGS[id], max = D.turns.length * 2, pct = Math.round(talk.pts / max * 100);
    save.dlg[id] = Math.max(save.dlg[id] || 0, pct);
    let extra = '';
    if (id === 'clerk') { save.ticket = true; extra = '你拿到車票了！可以通過閘門。'; }
    if (id === 'conductor') { save.checked = true; extra = '查票完成，可以從黃色車門下車了。'; }
    store(); hud();
    const el = $('talk');
    el.innerHTML = `<header><b>${esc(D.title)}　完成</b></header><p class="line">得分 ${pct} 分</p><p>${extra}</p><p><b>本段重點句</b></p>${D.turns.map(t => { const b = t.opts.find(o => o[2] === 2); return `<button class="opt" data-s="${esc(b[0])}">${esc(b[0])}<span class="ozh">${esc(b[1])}</span></button>`; }).join('')}<div class="row" style="margin-top:12px"><button class="main">回到場景</button><button>再練一次</button></div>`;
    el.scrollTop = 0; el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => speak(b.dataset.s, 0.85));
    const [a, b] = el.querySelectorAll('.row button'); a.onclick = endTalk; b.onclick = () => startTalk(id);
  }

  /* ---------- 聽音找物 ---------- */
  let find = null;
  function startFind() {
    if (find) return endFind();
    closeCard(); find = { list: shuffle(wordsIn(W).filter(i => i !== 'train' && (i !== 'track' || save.ticket))).slice(0, 5), i: 0, ok: 0, miss: 0 }; refreshPins(); askFind();
  }
  function askFind() {
    const id = find.list[find.i], w = WORDS[id]; find.miss = 0; speak('Find the ' + w[0], 0.85); drawFind();
  }
  function drawFind() {
    const w = WORDS[find.list[find.i]], f = $('find'); f.hidden = false;
    f.innerHTML = `${find.i + 1} / 5　Find the <b>${find.miss ? esc(w[0]) : '？'}</b>${find.miss > 1 ? '　' + esc(w[2]) : ''}<button>再聽</button><button>跳過</button><button>結束</button>`;
    const [a, b, c] = f.querySelectorAll('button'); a.onclick = () => speak('Find the ' + w[0], 0.75); b.onclick = () => nextFind(); c.onclick = endFind;
  }
  function nextFind() { find.i++; if (find.i < find.list.length) askFind(); else { const n = find.ok; endFind(); toast(`挑戰結束，答對 ${n} / 5`, 4000); } }
  function answerFind(id) {
    const t = find.list[find.i];
    if (id === t) { if (!find.miss) find.ok++; learn(id); toast(`答對了！${WORDS[id][0]} ${WORDS[id][2]}`); nextFind(); }
    else { find.miss++; toast(`這是 ${WORDS[id][0]}（${WORDS[id][2]}），再找找`); speak("That's the " + WORDS[id][0] + '. Find the ' + WORDS[t][0], 0.9); drawFind(); }
  }
  function endFind() { if (!find) return; find = null; $('find').hidden = true; refreshPins(); }

  /* ---------- 彈窗 ---------- */
  function modal(html) { closeCard(); setHover(null); for (const k in keys) keys[k] = 0; $('sheet').innerHTML = '<button class="x" aria-label="關閉">×</button>' + html; $('modal').hidden = false; $('sheet').querySelector('.x').onclick = closeModal; return $('sheet'); }
  function closeModal() { $('modal').hidden = true; }
  $('modal').onclick = e => { if (e.target === $('modal')) closeModal(); };
  function book(star) {
    const ids = Object.keys(star ? save.star : save.found).filter(i => WORDS[i]);
    const s = modal(`<h2>單字本</h2><div class="row" style="margin-bottom:12px"><button data-t="0" class="${star ? '' : 'main'}">學過 ${Object.keys(save.found).length}</button><button data-t="1" class="${star ? 'main' : ''}">收藏 ${Object.keys(save.star).length}</button></div>${ids.length ? `<ul class="wl">${ids.map(i => `<li><b>${esc(WORDS[i][0])}</b><span>${esc(WORDS[i][2])}</span><button data-say="${i}">發音</button><button data-star="${i}">${save.star[i] ? '已收藏' : '收藏'}</button></li>`).join('')}</ul>` : `<p>${star ? '還沒有收藏的單字。在單字卡按「收藏」就會出現在這裡。' : '還沒有單字。到場景裡點點看物品吧。'}</p>`}`);
    s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => book(b.dataset.t === '1'));
    s.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(WORDS[b.dataset.say][0], 0.85));
    s.querySelectorAll('[data-star]').forEach(b => b.onclick = () => { const i = b.dataset.star; save.star[i] ? delete save.star[i] : save.star[i] = 1; store(); book(star); });
  }
  function quiz() {
    const ids = Object.keys(save.found).filter(i => WORDS[i]);
    if (ids.length < 4) return modal('<h2>單字測驗</h2><p>先在場景裡點過至少 4 個單字，就能開始測驗。</p>');
    const list = shuffle(ids).slice(0, 10); let n = 0, ok = 0; const wrong = [];
    const next = () => {
      if (n >= list.length) { const s = modal(`<h2>測驗結束</h2><p class="q">${ok} / ${list.length}</p>${wrong.length ? '<p>再複習一下：</p><ul class="wl">' + wrong.map(i => `<li><b>${esc(WORDS[i][0])}</b><span>${esc(WORDS[i][2])}</span></li>`).join('') + '</ul>' : '<p>全部答對！</p>'}<p><button class="main">再測一次</button></p>`); s.querySelector('.main').onclick = quiz; return; }
      const id = list[n], mode = n % 3, w = WORDS[id], out = mode === 1 ? 0 : 2; // 0 看英選中、1 看中選英、2 聽音選中
      const ch = shuffle([id, ...shuffle(Object.keys(WORDS).filter(i => WORDS[i][out] !== w[out])).slice(0, 3)]);
      const s = modal(`<h2>單字測驗　${n + 1} / ${list.length}</h2><p class="q">${mode === 2 ? '<button data-h>聽發音</button>' : esc(mode ? w[2] : w[0])}</p>${ch.map(i => `<button class="opt" data-i="${i}">${esc(WORDS[i][out])}</button>`).join('')}<div class="row nx"></div>`);
      if (mode !== 1) speak(w[0], 0.85); const h = s.querySelector('[data-h]'); if (h) h.onclick = () => speak(w[0], 0.75);
      s.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const good = b.dataset.i === id; s.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.i === id) x.classList.add('s2'); }); if (!good) { b.classList.add('s0'); wrong.push(id); } else ok++;
        speak(w[0], 0.85); n++; const nb = document.createElement('button'); nb.className = 'main'; nb.textContent = '下一題'; nb.onclick = next; s.querySelector('.nx').append(nb); nb.focus();
      });
    };
    next();
  }
  function map() {
    const s = modal(`<h2>地圖</h2><div class="maps">${Object.entries(SCENES).map(([k, v]) => `<button data-g="${k}"><b>${v.en}</b> ${v.zh}${k === W.id ? '（目前位置）' : ''}<small>${v.goal}</small></button>`).join('')}</div><h2 style="margin-top:22px">對話紀錄</h2><ul class="wl">${Object.entries(DIALOGS).map(([k, d]) => `<li><b>${d.title}</b><span>${d.who}</span><span>${save.dlg[k] != null ? save.dlg[k] + ' 分' : '尚未練習'}</span></li>`).join('')}</ul>`);
    s.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { closeModal(); go(b.dataset.g, 'map'); });
  }
  function arrive() {
    speak('Welcome to Seaside!', 0.95); save.ticket = save.checked = false; store();
    const s = modal(`<h2>Welcome to Seaside!</h2><p>抵達海濱站，完成這趟旅程了。</p><p>學過單字 ${Object.keys(save.found).length} 個，完成對話 ${Object.keys(save.dlg).length} / ${Object.keys(DIALOGS).length} 段。</p><div class="row"><button class="main">從廚房再出發</button><button>做單字測驗</button></div>`);
    hud(); const [a, b] = s.querySelectorAll('.row button'); a.onclick = () => { closeModal(); go('kitchen', 'map'); }; b.onclick = quiz;
  }
  $('bBook').onclick = () => book(false); $('bQuiz').onclick = quiz; $('bMap').onclick = map; $('bFind').onclick = startFind;
  $('bPins').onclick = e => { pinsOn = !pinsOn; e.target.textContent = pinsOn ? '隱藏標記' : '顯示標記'; refreshPins(); };
  $('go').onclick = () => { $('start').remove(); $('hud').hidden = false; playing = true; hud(); speak('Good morning! Let’s explore.'); setTimeout(() => $('help').style.opacity = 0.75, 8000); };

  load('kitchen');
  requestAnimationFrame(frame);
  window.EW = { me, save, worlds, get W() { return W; }, tick, act, load, pick, R, cam, step(s) { for (let i = 0; i < s * 20; i++) tick(0.05); R.render(W.scene, cam); } }; // 測試用
})();
