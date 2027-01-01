/* EDUVEX - 3D Study Room (fourth view next to Names / Library / Hall).
   A small perspective renderer on one <canvas>: no library, no network, no extra server traffic.
   It only DRAWS the people the Study Room already knows about (roomRows); walking around is local to your phone.
   Battery: builds and draws only while the room is actually on screen, 30 fps while you move, ~9 fps when idle (1 fps in saver mode).
   Load AFTER eduvex-hall.js. */
(function () {
  const VKEY = 'ev_room_view';
  const fa = () => document.documentElement.lang === 'fa';
  const T = (en, fas) => fa() ? fas : en;
  const is3d = () => localStorage.getItem(VKEY) === '3d';
  const roomTab = () => document.getElementById('roomTab');
  const tabOn = () => { const r = roomTab(); return !!r && !r.classList.contains('hidden'); };
  const NEAR = 0.15, WH = 7;           // near plane, wall height
  const RW = 9, Z0 = 0, Z1 = 30;       // room half-width, front and back walls

  // ------------------------------------------------------------------ styles + DOM
  const st = document.createElement('style');
  st.textContent = `
#room3d{display:none;position:relative;border-radius:14px;overflow:hidden;background:#140d08;touch-action:none;user-select:none;-webkit-user-select:none}
#room3d canvas{display:block;width:100%;height:100%;opacity:0;transition:opacity .8s}
#room3d.ready canvas{opacity:1}
#room3d .r3load{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#1d120b;color:#f6e7c8;font-size:13px;pointer-events:none;transition:opacity .7s}
#room3d .r3load span{font-size:44px;animation:r3b 1.2s ease-in-out infinite alternate}
#room3d .r3load i{width:150px;height:5px;border-radius:5px;background:#3d2a1c;overflow:hidden}
#room3d .r3load u{display:block;width:0;height:100%;background:#86a958;transition:width .3s}
#room3d.ready .r3load{opacity:0}
#room3d .r3s{display:none;left:50%;bottom:150px;transform:translateX(-50%);font-size:14px;padding:10px 20px}
@keyframes r3b{to{transform:translateY(-8px)}}
#room3d.full{position:fixed;inset:0;z-index:70;border-radius:0}
#room3d .r3b{position:absolute;background:rgba(246,240,230,.92);color:#2b1d12;border:0;border-radius:12px;padding:7px 12px;font-size:12px;font-weight:600}
#room3d .r3b.r3d{background:rgba(54,34,28,.9);color:#fff}
#room3d .r3top{position:absolute;left:50%;top:8px;transform:translateX(-50%);background:rgba(20,13,8,.72);color:#f6e7c8;border-radius:10px;padding:4px 10px;font-size:11px;white-space:nowrap}
#room3d .r3joy{position:absolute;left:14px;bottom:14px;width:112px;height:112px;border-radius:50%;background:rgba(120,80,60,.55);border:2px solid rgba(255,255,255,.35)}
#room3d .r3knob{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#f4efe8}
#room3d .r3hint{position:absolute;left:0;right:0;bottom:140px;text-align:center;color:#f6e7c8;font-size:11px;pointer-events:none;text-shadow:0 1px 3px #000}`;
  document.head.appendChild(st);

  const rl = document.getElementById('roomList');
  if (!rl || !rl.parentNode) return;
  const box = document.createElement('div'); box.id = 'room3d';
  box.innerHTML = '<canvas></canvas><div class="r3top"></div><button class="r3b" id="r3x" style="top:8px;left:8px">⛶</button>' +
    '<button class="r3b r3d" id="r3m" style="right:10px;bottom:66px"></button><button class="r3b r3d" id="r3t" style="right:10px;bottom:14px"></button>' +
    '<div class="r3joy"><div class="r3knob"></div></div><div class="r3hint"></div>';
  rl.parentNode.insertBefore(box, rl);
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  const joy = box.querySelector('.r3joy'), knob = box.querySelector('.r3knob'), top = box.querySelector('.r3top'), hint = box.querySelector('.r3hint');
  const bM = box.querySelector('#r3m'), bT = box.querySelector('#r3t'), bX = box.querySelector('#r3x');
  const bS = document.createElement('button'); bS.className = 'r3b r3s'; box.appendChild(bS);
  const load = document.createElement('div'); load.className = 'r3load'; load.innerHTML = '<span>🪴</span><b></b><i><u></u></i>'; box.appendChild(load);
  const bR = document.createElement('button'); bR.className = 'r3b'; bR.style.cssText = 'right:8px;top:8px;display:none'; box.appendChild(bR);
  bR.onclick = () => { roomNo++; path = []; goal = null; sit = null; scene = null; dirty = true; start(); };
  let audio = null, sound = false;
  const bA = document.createElement('button'); bA.className = "r3b r3d"; bA.style.cssText = 'right:10px;bottom:118px'; box.appendChild(bA);
  const soundUI = () => { bA.textContent = sound ? '🔊 ' + T('Fireplace on', 'صدای شومینه') : '🔇 ' + T('Fireplace sound', 'صدای شومینه'); };
  function makeFire() {
    const a = new (window.AudioContext || window.webkitAudioContext)(), n = a.sampleRate * 6, buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0, last = 0, pop = 0, amp = 0; i < n; i++) {
      last = (last + .02 * (Math.random() * 2 - 1)) / 1.02;
      if (Math.random() < 7 / a.sampleRate) { pop = 40 + Math.random() * 500; amp = .08 + Math.random() * .3; }
      d[i] = last * .9 + (pop > 0 ? (Math.random() * 2 - 1) * amp * (pop-- / 540) : 0);
    }
    const src = a.createBufferSource(), g = a.createGain(); src.buffer = buf; src.loop = true; g.gain.value = .15; src.connect(g); g.connect(a.destination); src.start(); return a;
  }
  bA.onclick = () => { try { sound = !sound; if (sound) { audio = audio || makeFire(); audio.resume(); } else audio.suspend(); } catch (e) { sound = false; } soundUI(); };
  soundUI();
  const bG = document.createElement('button'); bG.className = 'r3b'; bG.style.cssText = 'left:50%;transform:translateX(-50%);bottom:14px;white-space:nowrap'; box.appendChild(bG);
  bG.onclick = () => { if (scene) findSeat(); };
  function seatUI() {
    bG.style.display = sit || !scene || !scene.free.length ? 'none' : 'block'; bG.textContent = goal ? T('Walking…', 'در حال رفتن…') : T('🪑 Find me a seat', '🪑 برو روی صندلی خالی');
    bR.style.display = scene && scene.rooms > 1 ? 'block' : 'none'; if (scene) bR.textContent = T('Room ', 'اتاق ') + (roomNo + 1) + '/' + scene.rooms + ' ⇄';
    near = !sit && scene && scene.free.find(p => Math.hypot(p.x - P.x, p.z - P.z) < 1.6);
    bS.style.display = sit || near ? 'block' : 'none'; bS.textContent = sit ? T('Stand up', 'بلند شو') : T('Sit here', 'بشین');
  }
  bS.onclick = () => {
    if (sit) { P.x += P.x > sit.x - .1 ? .9 : -.9; sit = null; }
    else if (near) { sit = near; P.x = sit.x; P.z = sit.z; const t = scene.tables.find(t => Math.abs(t.x - sit.x) < 1.2 && Math.abs(t.z - sit.z) < 2); yaw = yawT = sit.z < t.z ? 0 : Math.PI; P.face = yawT; }
    dirty = true; start();
  };

  // ------------------------------------------------------------------ state
  const P = { x: 0, z: 3, vx: 0, f: 1, walk: 0, face: 0 };      // player
  let yaw = 0, pitch = 0.36, D = 5.6, mode = 'third';   // camera
  const C = { x: 0, y: 0, z: 0 };
  let W = 300, H = 360, FOC = 300, dpr = 1;
  let rows = [], scene = null, sceneSig = '';
  let jx = 0, jy = 0, keys = {}, dragId = null, dragX = 0, joyId = null;
  let raf = 0, tmr = 0, last = 0, lastDraw = 0, dirty = true, hintT = 0;
  const imgs = {};
  let tilt = .14, dragY = 0, roomNo = 0, yawT = 0, busy = false, sit = null, near = null, step = 0;
  let seen = !('IntersectionObserver' in window), ready = false;
  const img = src => { if (!src) return null; let i = imgs[src]; if (!i) { i = imgs[src] = new Image(); i.onload = () => { dirty = true; }; i.src = src; } return i.complete && i.naturalWidth ? i : null; };

  // ------------------------------------------------------------------ people -> seats
  function secsOf(m) {
    try {
      if (String(m.user_id).startsWith('bot-')) return m.live_seconds || 0;
      if (user && m.user_id === user.id && (running || base > 0)) return base;
      const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
      const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
      return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, PRES_EVERY + PRES_GRACE) : el) : 0);
    } catch (e) { return 0; }
  }
  const hms = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ':' + String(m).padStart(2, '0') + 'h' : m + 'm'; };
  function skinOf(m) {
    try {
      const me = user && m.user_id === user.id;
      let n;
      if (me) n = fireState().cur;
      else { const e = (typeof lbData !== 'undefined' && lbData || []).find(x => x.user_id === m.user_id); n = m.fakeStreak || (e ? +e.streak || 0 : 1); }
      return skinFor(me ? myName() : m.username, levelOf(Math.max(1, n)));
    } catch (e) { return ''; }
  }

  function buildScene() {
    const others = rows.filter(m => !(user && m.user_id === user.id));
    const pri = m => (String(m.user_id).startsWith('bot-') || m.is_studying) ? 1 : 0;
    others.sort((a, b) => (pri(b) - pri(a)) || String(a.user_id).localeCompare(String(b.user_id)));
    const MAX = 19, rooms = Math.max(1, Math.ceil(others.length / MAX)); roomNo %= rooms;
    const shown = others.slice(roomNo * MAX, (roomNo + 1) * MAX), more = 0;
    const nT = 5, tables = [], seats = [];
    const COLX = [-5.4, 0, 5.4], ROWZ = [9, 14.5, 20, 25.5];
    for (let i = 0; i < nT; i++) tables.push({ x: [-4.5, 4.5, 0, -4.5, 4.5][i], z: [10, 10, 15.5, 21, 21][i], w: 3.4, d: 1.5 });
    const free = [];
    for (let i = shown.length; i < nT * 4; i++) { const t = tables[Math.floor(i / 4)], k = i % 4; free.push({ x: t.x + (k % 2 ? 1 : -1), z: t.z + (k < 2 ? -1.35 : 1.35) }); }
    shown.forEach((m, i) => {
      const t = tables[Math.floor(i / 4)], k = i % 4;
      seats.push({ m, x: t.x + (k % 2 ? 1 : -1) * 1.0, z: t.z + (k < 2 ? -1.35 : 1.35), src: skinOf(m), face: k < 2 ? 0 : Math.PI });
    });
    return { tables, seats, free, rooms, more, total: others.length };
  }

  // ------------------------------------------------------------------ projection
  function camSetup() {
    if (mode === 'first') { C.x = P.x; C.y = 1.55; C.z = P.z; return; }
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    C.x = P.x - Math.sin(yaw) * cp * D; C.y = 1.1 + sp * D; C.z = P.z - Math.cos(yaw) * cp * D;
  }
  let cy_ = 1, sy_ = 0, cp_ = 1, sp_ = 0;
  function trig() { cy_ = Math.cos(yaw); sy_ = Math.sin(yaw); const a = pitch - (mode === 'top' ? 0 : tilt); cp_ = Math.cos(a); sp_ = Math.sin(a); }
  function cam(x, y, z) {
    const dx = x - C.x, dy = y - C.y, dz = z - C.z;
    const X = dx * cy_ - dz * sy_, Z0 = dx * sy_ + dz * cy_;
    return [X, dy * cp_ + Z0 * sp_, Z0 * cp_ - dy * sp_];
  }
  const scr = p => [W / 2 + FOC * p[0] / p[2], H / 2 - FOC * p[1] / p[2]];

  function clip(pts) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ia = a[2] >= NEAR, ib = b[2] >= NEAR;
      if (ia) out.push(a);
      if (ia !== ib) { const t = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]); }
    }
    return out;
  }
  function poly(w, col) {
    const c = clip(w.map(p => cam(p[0], p[1], p[2])));
    if (c.length < 3) return;
    ctx.beginPath();
    for (let i = 0; i < c.length; i++) { const s = scr(c[i]); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  }
  const mix = (hex, k) => { const n = parseInt(hex.slice(1), 16); const r = Math.min(255, (n >> 16) * k) | 0, g = Math.min(255, (n >> 8 & 255) * k) | 0, b = Math.min(255, (n & 255) * k) | 0; return 'rgb(' + r + ',' + g + ',' + b + ')'; };

  // a box: only faces that look at the camera are drawn (a convex box never overlaps itself)
  function drawBox(x, z, w, d, y0, y1, col, topCol) {
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
    if (C.y > y1) poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], topCol || mix(col, 1.25));
    if (C.z < z0) poly([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], mix(col, 1.0));
    if (C.z > z1) poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], mix(col, .8));
    if (C.x < x0) poly([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], mix(col, .9));
    if (C.x > x1) poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], mix(col, .72));
  }

  // ------------------------------------------------------------------ wall textures (drawn once)
  function tex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
  const BOOKS = ['#7b2632', '#2b4468', '#2f5d45', '#a87c2c', '#5a2f4a', '#8a3f25', '#d3c3a0', '#4d1f24'];
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  function arch(g, x, y, w, h, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); g.fill(); }
  function shell(g, w, h) {
    R(g, '#e3cdab', 0, 0, w, h); R(g, '#4a2416', 0, 0, w, 22); R(g, '#8a5230', 0, 22, w, 5);
    R(g, '#532a1a', 0, h * .72, w, h * .28); R(g, '#8a5230', 0, h * .72, w, 7);
    for (let x = 8; x < w; x += 74) { g.strokeStyle = '#7d482b'; g.lineWidth = 4; g.strokeRect(x, h * .77, 58, h * .17); }
  }
  function bookcase(g, x, w, h) {
    R(g, '#4a2214', x, 30, w, h - 30); R(g, '#7a4427', x + 5, 34, 7, h - 34); R(g, '#7a4427', x + w - 12, 34, 7, h - 34);
    arch(g, x + 16, 40, w - 32, h - 62, '#231108');
    g.save(); g.beginPath(); g.moveTo(x + 16, h - 22); g.arc(x + w / 2, 40 + (w - 32) / 2, (w - 32) / 2, Math.PI, 0); g.lineTo(x + w - 16, h - 22); g.clip();
    for (let r = 0, k = x | 0; r < 6; r++) {
      const y = 112 + r * 52;
      for (let bx = x + 18; bx < x + w - 24; k++) { const bw = 7 + k * 5 % 7, bh = 32 + k * 11 % 14, c = BOOKS[(k * 3 + r) % 8]; R(g, c, bx, y - bh, bw, bh); R(g, '#e7c36a', bx, y - bh + 6, bw, 2); R(g, '#e7c36a', bx, y - 9, bw, 2); bx += bw + 1; }
      R(g, '#8a5230', x + 16, y, w - 32, 7);
    }
    g.restore();
  }
  function windowArt(g, x, w) {
    arch(g, x - 12, 48, w + 24, 252, '#4a2214'); arch(g, x, 60, w, 228, '#16234a');
    g.save(); g.beginPath(); g.moveTo(x, 288); g.arc(x + w / 2, 60 + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, 288); g.clip();
    for (let i = 0; i < 46; i++) { g.fillStyle = ['#0b1a1c', '#10242a', '#0d1f22'][i % 3]; g.beginPath(); g.arc(x + i * 37 % w, 160 + i * 53 % 130, 17, 0, 7); g.fill(); }
    g.restore();
    for (let i = 0; i < 22; i++) R(g, '#f4efd0', x + 6 + i * 41 % (w - 12), 80 + i * 29 % 80, 2, 2);
    g.fillStyle = '#fdf1c4'; g.beginPath(); g.arc(x + w * .68, 104, 13, 0, 7); g.fill();
    for (let i = 1; i < 4; i++) R(g, '#4a2214', x + i * w / 4 - 2, 62, 5, 226);
    for (let y = 120; y < 280; y += 52) R(g, '#4a2214', x, y, w, 5);
    R(g, '#8a5230', x - 20, 288, w + 40, 12);
  }
  function curtains(g, x, w) {
    R(g, '#c9a24a', x - 24, 42, w + 48, 6);
    for (const [a, d] of [[x - 20, 1], [x + w + 20, -1]]) { g.fillStyle = '#8f2a3c'; g.beginPath(); g.moveTo(a, 46); g.lineTo(a + d * 44, 46); g.quadraticCurveTo(a + d * 36, 150, a + d * 8, 200); g.quadraticCurveTo(a + d * 30, 250, a + d * 24, 296); g.lineTo(a, 296); g.fill(); R(g, '#e7c36a', Math.min(a, a + d * 18), 196, 18, 8); }
  }
  function painting(g, x, y, w, h) { R(g, '#c9a24a', x, y, w, h); R(g, '#35506b', x + 5, y + 5, w - 10, h - 10); g.fillStyle = '#4f7a4a'; g.beginPath(); g.moveTo(x + 5, y + h - 5); g.lineTo(x + w * .4, y + h * .4); g.lineTo(x + w - 5, y + h - 5); g.fill(); g.fillStyle = '#f3d37a'; g.beginPath(); g.arc(x + w * .72, y + h * .32, 6, 0, 7); g.fill(); }
  function sideTex(flip) {
    return tex((Z1 - Z0) * 60, 420, (g, w, h) => {
      shell(g, w, h);
      // segments are 5 units (300px) each
      for (let i = 0; i < 6; i++) { const x = i * 300; if ((i + (flip ? 1 : 0)) % 2 === 0) { windowArt(g, x + 90, 120); curtains(g, x + 90, 120); painting(g, x + 12, 110, 44, 66); painting(g, x + 244, 110, 44, 66); } else { bookcase(g, x + 8, 140, h); bookcase(g, x + 152, 140, h); } }
    });
  }
  function backTex() {
    return tex(RW * 120, 420, (g, w, h) => {
      shell(g, w, h);
      [10, 160, w - 310, w - 160].forEach(x => bookcase(g, x, 140, h));
      [340, w - 450].forEach(x => { windowArt(g, x, 110); curtains(g, x, 110); });
      const m = w / 2;
      R(g, '#8d5a44', m - 130, 30, 260, h - 30);
      for (let y = 34; y < h; y += 22) for (let x = m - 130 + (y / 22 & 1) * 20; x < m + 120; x += 42) R(g, '#a06a50', x, y, 36, 17);
      R(g, '#4a2214', m - 145, 232, 290, 24); R(g, '#d8c3a0', m - 112, 256, 224, 164); arch(g, m - 80, 272, 160, 148, '#160a05');
      g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(m, 130, 54, 0, 7); g.fill(); g.fillStyle = '#f7eedb'; g.beginPath(); g.arc(m, 130, 45, 0, 7); g.fill();
      R(g, '#2b160c', m - 2, 100, 5, 32); R(g, '#2b160c', m, 128, 28, 5);
      [-112, -84, 70, 100].forEach((d, i) => R(g, BOOKS[i], m + d, 190 + i % 2 * 8, 16, 42 - i % 2 * 8));
    });
  }
  function doorTex() {
    return tex(1080, 420, (g, w, h) => {
      shell(g, w, h); arch(g, w / 2 - 90, 80, 180, h - 80, '#4a2214'); arch(g, w / 2 - 74, 96, 148, h - 96, '#6e3b20'); R(g, '#c9a24a', w / 2 + 45, 270, 12, 12);
      bookcase(g, 30, 150, h); bookcase(g, w - 180, 150, h); windowArt(g, 240, 110); windowArt(g, w - 350, 110);
    });
  }
  let TEX = null;
  const STEPS = [['left', () => sideTex(false)], ['right', () => sideTex(true)], ['back', backTex], ['front', doorTex]];
  function texes() { return TEX; }

  // ------------------------------------------------------------------ lights + furniture
  const GLOW = tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,196,110,.3)'); r.addColorStop(1, 'rgba(255,170,80,0)'); R(g, r, 0, 0, 128, 128); });
  function at(x, y, z) { const c = cam(x, y, z); if (c[2] < NEAR + .3) return null; const p = scr(c); return [p[0], p[1], FOC / c[2]]; }
  function glow(x, y, z, r) { const q = at(x, y, z); if (!q) return; const d = r * q[2]; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(GLOW, q[0] - d, q[1] - d, d * 2, d * 2); ctx.globalCompositeOperation = 'source-over'; }
  function oval(x, y, rx, ry, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
  // rings = outline swept along a profile of [inset, height]; faces are lit and sorted
  const corner = (w, d, r) => { const o = []; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([a, b, q]) => { for (let i = 0; i < 4; i++) { const t = (q + i / 3) * Math.PI / 2; o.push([a * (w / 2 - r) + Math.cos(t) * r, b * (d / 2 - r) + Math.sin(t) * r]); } }); return o; };
  function loft(rings, col) {
    const F = [], n = rings[0].length;
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) F.push([rings[j][i], rings[j][(i + 1) % n], rings[j + 1][(i + 1) % n], rings[j + 1][i]]);
    F.push(rings[rings.length - 1]);
    F.map(p => { const c = p.map(v => cam(v[0], v[1], v[2])); return { p, z: c.reduce((a, v) => a + v[2], 0) / c.length }; }).sort((a, b) => b.z - a.z).forEach(({ p }) => {
      const a = p[0], b = p[p.length >> 1], c = p[p.length - 1], e = p[1];
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - e[0], c[1] - e[1], c[2] - e[2]];
      let N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const L = Math.hypot(...N) || 1, m = rings[0].mid, k0 = [a[0] - m[0], a[1] - m[1], a[2] - m[2]];
      N = N.map(x => x / L * (N[0] * k0[0] + N[1] * k0[1] + N[2] * k0[2] < 0 ? -1 : 1));
      if (N[0] * (C.x - a[0]) + N[1] * (C.y - a[1]) + N[2] * (C.z - a[2]) <= 0) return;
      const k = .72 + .42 * Math.max(0, N[1]) + .22 * Math.max(0, -N[2] * .7 - N[0] * .5);
      poly(p, mix(col, k));
    });
  }
  function solid(x, z, outline, prof, col) {
    const rings = prof.map(([inset, y]) => outline(inset).map(q => [x + q[0], y, z + q[1]]));
    rings[0].mid = [x, (prof[0][1] + prof[prof.length - 1][1]) / 2, z];
    loft(rings, col);
  }
  function soft(x, z, w, d, y0, y1, r, col) {
    const e = Math.min(r, (y1 - y0) / 2);
    solid(x, z, i => corner(w - i * 2, d - i * 2, Math.max(.02, r - i)), [[e, y0], [0, y0 + e], [0, y1 - e], [e * .3, y1 - e * .3], [e, y1]], col);
  }
  const lathe = (x, z, y, prof, col) => solid(x, z, i => Array.from({ length: 10 }, (_, k) => [Math.cos(k * .628) * -i, Math.sin(k * .628) * -i]), prof.map(([r, h]) => [-r, y + h]), col);
  const leg = (x, z, h, t) => lathe(x, z, 0, [[t * .5, 0], [t, h * .12], [t * .55, h * .24], [t * .8, h * .55], [t * .5, h * .72], [t, h * .84], [t, h]], '#5a2c19');
  function lamp(x, y, z, green) {
    glow(x, y + .4, z, .75);
    lathe(x, z, y, [[.17, 0], [.15, .04], [.04, .08], [.025, .2], [.055, .26], [.022, .32], [.022, .42]], '#c9a24a');
    lathe(x, z, y + .36, green ? [[.31, 0], [.3, .07], [.24, .14], [.13, .19], [.03, .21]] : [[.32, 0], [.27, .1], [.19, .26], [.15, .3]], green ? '#2f8a5c' : '#f3d9a4');
  }
  function books(x, y, z, n) { for (let i = 0; i < n; i++) soft(x + (i % 2) * .05, z, .55 - i * .04, .38, y + i * .09, y + i * .09 + .085, .03, BOOKS[(i * 3 + (x * 7 & 7)) & 7]); }
  const seenAt = (x, z) => { const c = cam(x, .8, z); return c[2] > -1.5 && Math.abs(c[0]) < Math.max(0, c[2]) * W / (2 * FOC) + 3; };
  const far = (x, z) => Math.hypot(x - C.x, z - C.z) > (busy ? 11 : 16);
  function table(t) {
    if (!seenAt(t.x, t.z)) return;
    if (far(t.x, t.z)) { for (const i of [-1.45, 1.45]) drawBox(t.x + i, t.z, .2, 1.1, 0, .9, '#5a2c19'); drawBox(t.x, t.z, t.w, t.d, .9, 1.03, '#8b4f2b'); for (const i of [-1, 1]) lamp(t.x + i * 1.35, 1.03, t.z + .2, true); return; }
    for (const i of [-1, 1]) for (const j of [-1, 1]) leg(t.x + i * (t.w / 2 - .22), t.z + j * (t.d / 2 - .22), .86, .13);
    soft(t.x, t.z, t.w - .25, t.d - .25, .76, .9, .06, '#5a2c19');
    soft(t.x, t.z, t.w, t.d, .9, 1.03, .16, '#8b4f2b');
    books(t.x, 1.03, t.z, 3);
    mug(t.x - .5, 1.03, t.z + .3, '#d99a45'); mug(t.x + .5, 1.03, t.z + .35, '#f3e3c8');
    if (scene.tables.indexOf(t) % 3 === 0) plant(t.x, t.z + .4, .34, 1.03, 2 + 2 * (scene.tables.indexOf(t) % 2));
    for (const i of [-1, 1]) {
      const bx = t.x + i * .7, bz = t.z - .3, y = 1.05;
      for (const k of [-1, 1]) { poly([[bx, y, bz - .22], [bx + k * .34, y, bz - .22], [bx + k * .34, y, bz + .22], [bx, y, bz + .22]], '#6d1f30'); poly([[bx, y + .09, bz - .2], [bx + k * .16, y + .1, bz - .2], [bx + k * .31, y + .03, bz - .2], [bx + k * .31, y + .03, bz + .2], [bx + k * .16, y + .1, bz + .2], [bx, y + .09, bz + .2]], k < 0 ? '#f7eed8' : '#fffaea'); }
      lamp(t.x + i * 1.35, 1.03, t.z + .2, true);
    }
  }
  function armchair(x, z) {
    const d = Math.sign(x), col = '#8a2a40';
    for (const i of [-.45, .45]) for (const j of [-.55, .55]) leg(x + i, z + j, .2, .09);
    const parts = [
      [x + d * .55, z, () => solid(x + d * .55, z, i => corner(.34 - i * 2, 1.35 - i * 2, .16), [[.04, .45], [0, .7], [0, 1.45], [-.04, 1.7], [.03, 1.88], [.14, 1.97]], '#7b2238')],
      [x, z, () => { soft(x, z, 1.15, 1.05, .18, .5, .14, col); soft(x - d * .08, z, 1, .86, .48, .7, .11, '#a0364d'); }],
      [x, z - .62, () => soft(x, z - .62, 1.2, .3, .18, .98, .15, col)],
      [x, z + .62, () => soft(x, z + .62, 1.2, .3, .18, .98, .15, col)]];
    parts.sort((a, b) => cam(b[0], .8, b[1])[2] - cam(a[0], .8, a[1])[2]).forEach(p => p[2]());
  }
  function sideTable(x, z) { lathe(x, z, 0, [[.34, 0], [.3, .06], [.08, .14], [.06, .4], [.11, .5], [.06, .62], [.1, .75]], '#4a2214'); lathe(x, z, .75, [[.4, 0], [.47, .04], [.45, .09]], '#8b4f2b'); books(x - .18, .84, z, 2); lamp(x + .14, .84, z, false); }
  function chairSeat(x, z) { if (!seenAt(x, z)) return; if (far(x, z)) return drawBox(x, z, .86, .76, 0, .55, '#7b2a38'); for (const i of [-.33, .33]) for (const j of [-.28, .28]) leg(x + i, z + j, .42, .075); soft(x, z, .86, .76, .38, .48, .12, '#6e3b20'); soft(x, z, .74, .64, .47, .58, .1, '#9a3247'); }
  function chairBack(x, z) {
    if (!seenAt(x, z)) return; if (far(x, z)) return drawBox(x, z, .86, .1, .5, 1.4, '#6e3b20');
    for (const i of [-.36, .36]) lathe(x + i, z, .4, [[.055, 0], [.055, .9], [.04, 1], [.07, 1.07], [.02, 1.14]], '#5a2c19');
    for (const i of [-.17, 0, .17]) soft(x + i, z, .08, .05, .5, 1.22, .02, '#7d4527');
    for (let i = -3; i < 3; i++) { const a = i * .12, b = a + .12, h = u => 1.36 + .1 * Math.cos(u * 4.1); poly([[x + a, 1.2, z], [x + b, 1.2, z], [x + b, h(b), z], [x + a, h(a), z]], '#8b4f2b'); }
  }
  function mug(x, y, z, c) { lathe(x, z, y, [[.08, 0], [.1, .03], [.11, .2]], c); const q = at(x, y + .25, z); if (!q) return; ctx.strokeStyle = 'rgba(255,240,220,.45)'; ctx.lineWidth = .025 * q[2]; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.bezierCurveTo(q[0] - .12 * q[2], q[1] - .15 * q[2], q[0] + .12 * q[2], q[1] - .28 * q[2], q[0], q[1] - .42 * q[2]); ctx.stroke(); }
  function globe(x, z) {
    lathe(x, z, 0, [[.45, 0], [.35, .1], [.08, .2], [.07, .85], [.2, .95]], '#5a2c19');
    lathe(x, z, .95, [[.15, 0], [.42, .15], [.52, .45], [.42, .75], [.15, .9]], '#3d7291');
    const q = at(x, 1.4, z); if (q) [[-.18, -.12, .2, .12], [.15, .1, .15, .2], [.1, -.25, .12, .07]].forEach(([a, b, c, d]) => oval(q[0] + a * q[2], q[1] + b * q[2], c * q[2], d * q[2], '#8aa65c'));
  }
  function sofa(x, z) {
    for (const i of [-1.4, 1.4]) leg(x + i, z - .4, .2, .1);
    soft(x, z + .45, 3.3, .4, .2, 1.35, .2, '#315744'); soft(x, z, 3.1, 1, .2, .55, .15, '#3a654f');
    for (const i of [-1.6, 1.6]) soft(x + i, z, .35, 1.1, .2, .95, .17, '#315744');
    for (const [i, c] of [[-1, '#d99a45'], [1, '#a0364d']]) soft(x + i, z + .15, .6, .25, .55, 1.1, .12, c);
    soft(x + .75, z - .15, .9, .9, .55, .66, .06, '#d8b98a');
    for (let i = 0; i < 4; i++) soft(x + .45 + i * .2, z - .15, .06, .92, .655, .67, .01, '#a8503f');
    mug(x - .2, .55, z - .1, '#f3e3c8');
  }
  function hanging(x, z) {
    const top = at(x, WH, z), p = at(x, 4.3, z); if (!top || !p) return; const [a, b, k] = p;
    ctx.strokeStyle = '#c9b48c'; ctx.lineWidth = Math.max(1, .025 * k); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(a, b); ctx.stroke();
    lathe(x, z, 3.9, [[.2, 0], [.36, .2], [.4, .45]], '#a8543a');
    for (let i = -4; i <= 4; i++) { const len = (.7 + (i & 1) * .5) * k; ctx.strokeStyle = '#3f7a44'; ctx.lineWidth = .035 * k; ctx.beginPath(); ctx.moveTo(a + i * .07 * k, b); ctx.quadraticCurveTo(a + i * .2 * k, b - .1 * k, a + i * .17 * k, b + len); ctx.stroke(); for (let j = 1; j < 4; j++) oval(a + i * .17 * k, b + len * j / 3, .09 * k, .055 * k, j & 1 ? '#5a9a50' : '#2f6b39'); }
  }
  function cushion(x, z, c) { soft(x, z, 1.1, 1.1, 0, .32, .3, c); soft(x + .1, z + .1, .6, .6, .3, .48, .2, '#e3c48f'); }
  function pile(x, z) { books(x, 0, z, 6); mug(x, .55, z, '#e8d3b0'); }
  function tree(x, z, now) {
    lathe(x, z, 0, [[.45, 0], [.55, .5], [.6, .55]], '#8f2a3c'); lathe(x, z, .5, [[.18, 0], [.16, .7]], '#5a3218');
    const b = at(x, .9, z); if (!b) return; const [px, py, k] = b;
    ctx.save(); ctx.translate(px, py); ctx.scale(k, k);
    for (let t = 0; t < 5; t++) { const w = 1.5 - t * .24, y = -t * .66, top = y - 1.25 + t * .05;
      for (const [c, m] of [['#1b4a2c', 1], ['#2c6b3c', .62]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-w * .1, top); ctx.lineTo(-w * m, y); for (let i = 1; i <= 8; i++) ctx.lineTo(-w * m + i * w * m / 4, y + (i & 1 ? .16 : 0)); ctx.lineTo(w * .1, top); ctx.fill(); }
      for (let i = 0; i < 6; i++) { const u = i / 5 - .5, ox = u * w * 1.55, oy = y - .12 - (.5 - Math.abs(u)) * .25;
        if ((i + t) % 2) { oval(ox, oy, .085, .085, ['#d9333f', '#e7b43a', '#4a7fd0'][(i + t) % 3]); oval(ox - .025, oy - .03, .025, .025, '#fff'); }
        else { const on = .5 + .5 * Math.sin(now / 320 + i * 2 + t); oval(ox, oy, .13, .13, 'rgba(255,200,90,' + on * .35 + ')'); oval(ox, oy, .04, .04, '#ffeeb0'); } } }
    ctx.fillStyle = '#ffd95e'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .628 - 1.571, r = i & 1 ? .13 : .32; ctx.lineTo(Math.cos(a) * r, -3.9 + Math.sin(a) * r); } ctx.fill();
    ctx.restore(); glow(x, 4.6, z, .8); glow(x, 1.8, z, 1.8);
    for (const [dx, dz, w, c] of [[-.8, -.9, .6, '#c23b4a'], [.2, -1.2, .5, '#2f6b8a'], [.95, -.6, .55, '#d9a23a']]) { soft(x + dx, z + dz, w, w, 0, w * .8, .05, c); soft(x + dx, z + dz, w * .18, w * 1.04, 0, w * .83, .02, '#f6ead2'); }
  }
  function dog(x, z, now) {
    const q = at(x, .04, z); if (!q) return; const wag = Math.sin(now / 180) * .35, fur = '#d89a4e', dark = '#a86a2e';
    ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(q[2] * .01, q[2] * .01);
    const path = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); };
    ctx.save(); ctx.translate(34, -16); ctx.rotate(wag); path('M0 0C20-4 36-18 44-36C52-26 40 2 6 12Z', fur); ctx.restore();
    path('M-30 0C-38-30-28-62-6-66C24-68 48-36 44-8C42 4-20 8-30 0Z', fur); path('M8 2C10-28 38-30 44-8C42 2 24 6 8 2Z', dark);
    path('M-26-34C-30-12-27-2-26 2H-14L-12-34ZM-6-34L-4 2H9C9-6 5-24 6-34Z', '#e3ab62'); path('M-31 4q8-10 19 0ZM-5 4q8-10 19 0Z', '#f4d6a4');
    path('M-22-60q10 26 22 0q-4 22-12 24q-8-4-10-24Z', '#f7e3c0');
    ctx.beginPath(); ctx.ellipse(-14, -80, 27, 24, 0, 0, 7); ctx.fillStyle = fur; ctx.fill();
    path('M-36-96C-54-90-54-62-44-56C-34-60-34-78-28-92ZM6-98C24-94 28-68 18-60C8-64 8-82 0-94Z', dark);
    path('M-30-72q16-14 32 0q-2 18-16 18q-14 0-16-18Z', '#f7e3c0'); oval(-14, -73, 7, 5, '#2b1a10'); oval(-25, -86, 3.4, 4, '#2b1a10'); oval(-3, -86, 3.4, 4, '#2b1a10');
    path('M-19-62q5 14 10 0Z', '#e8707a'); path('M-32-58q18 10 36 0v7q-18 10-36 0Z', '#b93442'); oval(-14, -47, 4, 4, '#f0c14b');
    ctx.restore();
  }
  // shortest walk on a half-metre grid to the closest free chair
  let path = [], goal = null;
  function findSeat() {
    const blocked = (x, z) => Math.abs(x) > RW - .7 || z < .7 || z > Z1 - .7 || scene.tables.some(t => Math.abs(x - t.x) < t.w / 2 + .4 && Math.abs(z - t.z) < t.d / 2 + .4) || PROPS.some(p => Math.hypot(x - p[0], z - p[1]) < p[2] + .3);
    const start = [Math.round(P.x * 2), Math.round(P.z * 2)], Q = [start], from = new Map([[start + '', null]]);
    for (let n = 0; n < Q.length; n++) {
      const c = Q[n], seat = scene.free.find(f => Math.hypot(f.x - c[0] / 2, f.z - c[1] / 2) < .6);
      if (seat) { path = []; for (let p = c; p; p = from.get(p + '')) path.unshift([p[0] / 2, p[1] / 2]); path.push([seat.x, seat.z]); goal = seat; sit = null; dirty = true; start_(); return; }
      for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const m = [c[0] + i, c[1] + j]; if (from.has(m + '') || blocked(m[0] / 2, m[1] / 2)) continue; from.set(m + '', c); Q.push(m); }
    }
  }
  const start_ = () => start();
  function follow(dt) {
    let left = 4.2 * dt;
    while (path.length && left > 0) {
      const [x, z] = path[0], d = Math.hypot(x - P.x, z - P.z);
      if (d <= left) { P.x = x; P.z = z; left -= d; path.shift(); } else { P.x += (x - P.x) / d * left; P.z += (z - P.z) / d * left; left = 0; }
    }
    if (!path.length && goal) { sit = goal; goal = null; const t = scene.tables.find(t => Math.abs(t.x - sit.x) < 1.2 && Math.abs(t.z - sit.z) < 2); yawT = sit.z < t.z ? 0 : Math.PI; P.face = yawT; }
    dirty = true;
  }
  function desk(x, z) {
    soft(x, z, 3.6, 1.1, 0, 1.15, .2, '#5a2c19');
    for (const i of [-1.15, 0, 1.15]) poly([[x + i - .42, .2, z - .56], [x + i + .42, .2, z - .56], [x + i + .42, .82, z - .56], [x + i + .3, .96, z - .56], [x + i - .3, .96, z - .56], [x + i - .42, .82, z - .56]], '#7d4527');
    soft(x, z, 3.85, 1.35, 1.14, 1.27, .2, '#8b4f2b'); soft(x + .2, z, .85, .1, 1.45, 1.98, .05, '#2b2e36'); leg(x + .2, z, .01, .01); lathe(x + .2, z, 1.27, [[.2, 0], [.05, .05], [.04, .2]], '#2b2e36');
    lamp(x - 1.4, 1.27, z, false); books(x + 1.3, 1.27, z, 4);
  }
  function ladder(x, z) {
    const line = (a, b) => { const p = at(...a), q = at(...b); if (!p || !q) return; ctx.strokeStyle = '#9a5c30'; ctx.lineWidth = Math.max(1, .09 * p[2]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
    for (const d of [-.4, .4]) line([x + 1.1, 0, z + d], [x, 4.6, z + d]);
    for (let i = 1; i < 9; i++) { const u = i / 9; line([x + 1.1 * (1 - u), 4.6 * u, z - .4], [x + 1.1 * (1 - u), 4.6 * u, z + .4]); }
  }
  function fire(now) {
    const z = Z1 - .55, P2 = (x, y) => [x, y, z], quad = (x0, y0, x1, y1, c) => poly([P2(x0, y0), P2(x1, y0), P2(x1, y1), P2(x0, y1)], c);
    // stone surround, block by block
    quad(-2.6, 0, 2.6, 3.1, '#3b2a24');
    for (let r = 0; r < 7; r++) for (let x = -2.55 + (r & 1) * .3, k = r; x < 2.4; x += .62, k++) quad(Math.max(-2.55, x), r * .44 + .04, Math.min(2.55, x + .56), r * .44 + .42, ['#8d7768', '#9c8676', '#7c685c', '#a9927f'][(k * 3 + r) & 3]);
    const arch = (w, h, c) => poly([P2(-w, 0), ...Array.from({ length: 13 }, (_, i) => P2(-Math.cos(i * Math.PI / 12) * w, h + Math.sin(i * Math.PI / 12) * w * .55)), P2(w, 0)], c);
    arch(1.72, 1.55, '#c7ae93'); arch(1.52, 1.5, '#2a120a'); arch(1.25, 1.3, '#4a1a0a');
    const q = at(0, .3, z - .05); if (!q) return; const [a, b, k] = q, t = now / 1000;
    ctx.save(); ctx.translate(a, b); ctx.scale(k, k); ctx.globalCompositeOperation = 'lighter';
    const bed = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.3); bed.addColorStop(0, 'rgba(255,120,20,.8)'); bed.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = bed; ctx.fillRect(-1.3, -1.3, 2.6, 1.55);
    // three layers of flame tongues, each swaying on its own
    for (const [col, size, n, wid] of [['rgba(215,52,10,.75)', 1.55, 7, .27], ['rgba(255,128,18,.7)', 1.15, 6, .22], ['rgba(255,226,120,.75)', .7, 5, .16]]) for (let i = 0; i < n; i++) {
      const u = i / (n - 1) - .5, x = u * (size + .35), h = size * (1 - Math.abs(u) * .9) * (.8 + .2 * Math.sin(t * 9 + i * 2.3) + .1 * Math.sin(t * 15 + i * 5)), sway = Math.sin(t * 5 + i * 1.7) * .16;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - wid, 0); ctx.bezierCurveTo(x - wid * 1.1, -h * .45, x + sway * .3 - wid * .1, -h * .5, x + sway, -h); ctx.bezierCurveTo(x + sway * .2 + wid * .3, -h * .55, x + wid * 1.3, -h * .35, x + wid, 0); ctx.quadraticCurveTo(x, wid * .5, x - wid, 0); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    // crossed logs with glowing cracks
    for (const [x, y, ang] of [[-.3, .08, .22], [.3, .08, -.22], [0, .18, .03]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#3a1c0e'; ctx.fillRect(-.6, -.11, 1.2, .22);
      ctx.fillStyle = 'rgba(255,' + (110 + Math.sin(t * 6 + x * 9) * 40 | 0) + ',20,.9)'; for (let i = 0; i < 4; i++) ctx.fillRect(-.45 + i * .26, -.03 + (i & 1) * .06, .13, .025);
      oval(-.6, 0, .07, .11, '#c98a4e'); oval(-.6, 0, .03, .05, '#7a4a26'); ctx.restore();
    }
    for (let i = 0; i < (busy ? 8 : 22); i++) { const l = (t * .7 + i * .379) % 1; oval(Math.sin(i * 7 + l * 6) * .65 * (1 - l * .4), -.2 - l * 1.7, .018, .024, 'rgba(255,190,80,' + (1 - l) + ')'); }
    ctx.restore();
    glow(0, .8, z - .3, 2.6 + Math.sin(now / 130) * .15 + Math.sin(now / 57) * .08); glow(0, .1, z - 2.2, 3.4);
    // mantel, hearth, winter garland and stockings
    soft(0, z - .25, 5.7, .75, 3.1, 3.34, .08, '#5a2c19'); soft(0, z - .5, 4.6, 1, 0, .14, .06, '#6f5b50');
    for (let i = 0; i <= 26; i++) { const u = i / 26, g = at(u * 5.4 - 2.7, 3.08 - Math.abs(Math.sin(u * Math.PI * 3)) * .34, z - .66); if (!g) continue; for (const d of [-1, 1]) oval(g[0] + d * .07 * g[2], g[1] + d * .03 * g[2], .15 * g[2], .08 * g[2], d < 0 ? '#1f4d2b' : '#386b34'); if (i % 3 === 1) oval(g[0], g[1], .055 * g[2], .055 * g[2], '#d9333f'); if (i % 2 === 0) oval(g[0], g[1] + .09 * g[2], .03 * g[2], .03 * g[2], '#ffe3a3'); }
    for (const [x, c] of [[-2.15, '#a8323f'], [2.15, '#2f6b4a']]) { quad(x - .17, 1.95, x + .17, 2.75, c); quad(x - .17, 1.95, x + .42, 2.22, c); quad(x - .2, 2.6, x + .2, 2.8, '#f3e8d2'); }
    // wood stacks
    for (const side of [-1, 1]) for (const [dx, y] of [[0, .18], [.36, .18], [.72, .18], [.18, .48], [.54, .48], [.36, .78]]) { const w = at(side * (2.85 + dx), y, z - .3); if (w) { oval(w[0], w[1], .17 * w[2], .17 * w[2], '#5a3218'); oval(w[0], w[1], .12 * w[2], .12 * w[2], '#c98a4e'); oval(w[0], w[1], .05 * w[2], .05 * w[2], '#a96c38'); } }
  }
  const CATS = [   // body, stripes, tail, tail tip, head, chest, ears, nose, face lines, whiskers
    ['#d98a3d', '#a85f22', '#c9772d', '#f6e3c4', '#e59a4c', '#f8e8cc', '#e9a59a', '#b4545a', '#5a2e12', '#fff4e0'],
    ['#8c919b', '#5b606b', '#7c818c', '#dcdde2', '#9ba0aa', '#e9eaee', '#d8a6ae', '#b86a74', '#2d2f36', '#f4f4f8'],
    ['#2a2a31', '#17171b', '#222228', '#3b3b44', '#34343c', '#cfcfd6', '#6a4a55', '#8a5560', '#d6c874', '#e8e8ee'],
    ['#efe3cf', '#d2bfa0', '#e4d3b8', '#fffaf0', '#f5ead7', '#fffaf0', '#f0b9b0', '#d98a8f', '#6a4a3a', '#cdbda3']];
  function cat(x, z, now, kc) {
    const K = CATS[(kc || 0) % 4];
    const q = at(x, .06, z); if (!q) return; const br = 1 + Math.sin(now / 700) * .04;
    ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(q[2], q[2]);
    const path = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); }, line = (d, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(new Path2D(d)); };
    ctx.scale(.01, .01);
    ctx.save(); ctx.scale(1, br); path('M-42 0C-48-30-20-48 8-46C40-44 56-24 50-6C46 4-20 6-42 0Z', K[0]); ['M-4-45q8 12 3 22', 'M14-44q9 11 6 23', 'M31-37q8 9 5 20'].forEach(d => line(d, K[1], 5)); ctx.restore();
    line('M46-10C62 2 30 10-8 4', K[2], 13); line('M4 7L-8 4', K[3], 12);
    path('M-58-24C-62-38-58-44-56-58L-44-46Q-36-49-28-45L-17-56C-16-42-12-36-15-22C-20-4-52-4-58-24Z', K[4]);
    path('M-52-20Q-37-32-22-20Q-28-7-37-8Q-48-8-52-20Z', K[5]); path('M-54-52l8 7-8 3Z M-20-51l-7 7 8 2Z', K[6]); path('M-40-22h6l-3 4Z', K[7]);
    line('M-50-29q5 4 10 0M-33-29q5 4 10 0M-37-18q-4 5-8 1M-37-18q4 5 8 1', K[8], 2); line('M-50-18l-17-3M-50-14l-16 3M-23-18l17-3M-23-14l16 3', K[9], 1.2);
    ctx.restore();
  }
  // x, z, size, kind: 0 leafy, 1 palm, 2 cactus, 3 snake plant, 4 flowers
  const GREEN = [[-8.2, 2.5, 1.3, 1], [8.2, 2.5, 1.2, 3], [-8.2, 12, 1, 4], [8.2, 13, 1.2, 2], [-8.2, 20, 1.2, 5], [8.2, 20, 1.3, 1], [-3.4, 29, 1, 4], [3.4, 29, 1.1, 5], [8.2, 26, 1, 0]];
  const ARM = [[-7.3, 4.2], [7.3, 4.2], [-7.3, 7.6], [7.3, 7.6]];
  const SIDE = [[-7.6, 5.9], [7.6, 5.9]];
  const PROPS = [[-7.3, 4.2, .8], [7.3, 4.2, .8], [-7.3, 7.6, .8], [7.3, 7.6, .8], [-7.6, 5.9, .4], [7.6, 5.9, .4], [6, 28.4, 1.9], [-7.6, 27.8, 1.2], [1.8, 7.6, .5], [-4.8, 27.1, 1.8], [-7, 15.5, .6], [7, 15.5, .6]];
  GREEN.forEach(p => PROPS.push([p[0], p[1], .4 * p[2]]));

  function wall(ax, az, bx, bz, tx) {
    const Wd = tx.width, Hd = tx.height;
    const pt = (u, v) => cam(ax + (bx - ax) * u, WH * (1 - v), az + (bz - az) * u);
    function tri(p, q) {
      const [a, b, c] = p, [s0, s1, s2] = q;
      const x1 = s1[0] - s0[0], y1 = s1[1] - s0[1], x2 = s2[0] - s0[0], y2 = s2[1] - s0[1], det = x1 * y2 - x2 * y1;
      if (Math.abs(det) < 1e-6) return;
      const A = ((b[0] - a[0]) * y2 - (c[0] - a[0]) * y1) / det, B = ((c[0] - a[0]) * x1 - (b[0] - a[0]) * x2) / det;
      const D = ((b[1] - a[1]) * y2 - (c[1] - a[1]) * y1) / det, E = ((c[1] - a[1]) * x1 - (b[1] - a[1]) * x2) / det;
      const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3;
      ctx.save(); ctx.beginPath();
      p.forEach((v, i) => { const dx = v[0] - cx, dy = v[1] - cy, l = Math.hypot(dx, dy) || 1; ctx[i ? 'lineTo' : 'moveTo'](v[0] + dx / l, v[1] + dy / l); });
      ctx.clip();
      ctx.transform(A, D, B, E, a[0] - A * s0[0] - B * s0[1], a[1] - D * s0[0] - E * s0[1]);
      ctx.drawImage(tx, 0, 0); ctx.restore();
    }
    function cell(u0, u1, v0, v1, lv) {
      const c = [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)];
      const front = c.filter(p => p[2] >= NEAR).length;
      if (!front) return;
      const um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
      let split = front < 4;
      if (!split) {
        const p = c.map(scr);
        if (p.every(q => q[0] < 0) || p.every(q => q[0] > W) || p.every(q => q[1] < 0) || p.every(q => q[1] > H)) return;
        const m = scr(pt(um, vm)), err = Math.max(Math.hypot(m[0] - (p[0][0] + p[2][0]) / 2, m[1] - (p[0][1] + p[2][1]) / 2), Math.hypot(m[0] - (p[1][0] + p[3][0]) / 2, m[1] - (p[1][1] + p[3][1]) / 2));
        split = err > (busy ? 7 : 2.5);
        if (!split || lv > 4) {
          const t = [[u0 * Wd, v0 * Hd], [u1 * Wd, v0 * Hd], [u1 * Wd, v1 * Hd], [u0 * Wd, v1 * Hd]];
          tri([p[0], p[1], p[2]], [t[0], t[1], t[2]]); tri([p[0], p[2], p[3]], [t[0], t[2], t[3]]); return;
        }
      }
      if (lv > 4) return;
      cell(u0, um, v0, vm, lv + 1); cell(um, u1, v0, vm, lv + 1); cell(u0, um, vm, v1, lv + 1); cell(um, u1, vm, v1, lv + 1);
    }
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 5);
    for (let i = 0; i < n; i++) cell(i / n, (i + 1) / n, 0, 1, 0);
  }

  // ------------------------------------------------------------------ frame
  function ceiling(now) {
    const rect = (x0, z0, x1, z1, y, c) => poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], c);
    rect(-RW, Z0, RW, Z1, WH, '#4a2b19');
    for (let x = -RW + .4; x < RW - 1; x += 3) for (let z = .4; z < Z1 - 1; z += 3) { rect(x, z, x + 2.2, z + 2.2, WH - .01, '#6a4027'); rect(x + .3, z + .3, x + 1.9, z + 1.9, WH - .02, '#57321f'); }
    // night-sky skylight
    rect(-4.4, 6.6, 4.4, 24.4, WH - .03, '#d2ab62'); rect(-4.15, 6.85, 4.15, 24.15, WH - .04, '#4a2416'); rect(-3.9, 7.1, 3.9, 23.9, WH - .05, '#101c46');
    rect(-3, 9, 3, 22, WH - .06, '#17265a');
    for (let i = 0; i < 70; i++) { const q = at(-3.7 + (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 7.4, WH - .07, 7.3 + (Math.sin(i * 78.233) * 24634.6345 % 1 + 1) % 1 * 16.4); if (q) { const r = Math.max(.6, (.025 + (i % 3) * .012) * q[2] * (1 + Math.sin(now / 600 + i) * .25)); oval(q[0], q[1], r, r, i % 7 ? '#fdf3c8' : '#bcd4ff'); } }
    const moon = at(1.6, WH - .08, 17); if (moon) { glow(1.6, WH - .1, 17, 1.8); oval(moon[0], moon[1], .7 * moon[2], .55 * moon[2], '#fff1bd'); oval(moon[0] + .25 * moon[2], moon[1] - .1 * moon[2], .58 * moon[2], .46 * moon[2], '#17265a'); }
    for (const x of [-1.35, 1.35]) rect(x - .07, 7.1, x + .07, 23.9, WH - .1, '#8a5a30');
    for (const z of [11.3, 15.5, 19.7]) rect(-3.9, z - .07, 3.9, z + .07, WH - .1, '#8a5a30');
    // heavy beams
    for (let z = 3; z < Z1; z += 6) for (const [a, b] of [[-RW, -4.4], [4.4, RW]]) { rect(a, z - .25, b, z + .25, WH - .4, '#321a0d'); poly([[a, WH - .4, z - .25], [b, WH - .4, z - .25], [b, WH, z - .25], [a, WH, z - .25]], '#54301b'); }
    for (const x of [-4.55, 4.55]) { rect(x - .2, Z0, x + .2, Z1, WH - .42, '#3b200f'); rect(x - .04, Z0, x + .04, Z1, WH - .43, '#c9a24a'); }
  }
  function chandelier(x, z) {
    const y = 5.3, top = at(x, WH, z), mid = at(x, y, z); if (!top || !mid) return;
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = Math.max(1, .04 * mid[2]); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(mid[0], mid[1]); ctx.stroke();
    glow(x, y, z, 1.8);
    const ring = Array.from({ length: 8 }, (_, i) => at(x + Math.cos(i * .785) * .95, y - .25, z + Math.sin(i * .785) * .95));
    if (ring.some(q => !q)) return;
    ctx.beginPath(); ring.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.stroke();
    ring.forEach(q => { ctx.beginPath(); ctx.moveTo(mid[0], mid[1]); ctx.quadraticCurveTo(mid[0], q[1] + .25 * q[2], q[0], q[1]); ctx.stroke(); oval(q[0], q[1] - .14 * q[2], .07 * q[2], .15 * q[2], '#fff1c4'); oval(q[0], q[1], .1 * q[2], .04 * q[2], '#c9a24a'); oval(q[0], q[1] + .2 * q[2], .035 * q[2], .08 * q[2], '#dff0ff'); });
    oval(mid[0], mid[1], .14 * mid[2], .18 * mid[2], '#c9a24a');
  }
  function drawScene(now) {
    trig(); camSetup();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#140d08'; ctx.fillRect(0, 0, W, H);
    const tx = texes(), topv = mode === 'top';
    // ceiling (hidden from above)
    if (!topv) ceiling(now);
    // floor: wooden planks
    for (let i = 0, x = -RW; i < 15; i++, x += 1.2) for (let z = Z0 - 5 - (i * 7 % 5); z < Z1; z += 5) {
      const a = Math.max(Z0 - 5, z), b = Math.min(Z1, z + 5); if (b <= a) continue;
      const k = Math.max(.6, 1 - Math.hypot(x - C.x, z + 2.5 - C.z) / 55);
      poly([[x, 0, a], [x + 1.17, 0, a], [x + 1.17, 0, b - .04], [x, 0, b - .04]], mix(['#6b3f24', '#74462a', '#613820', '#7a4b2c'][(i * 3 + (z + 9) / 5 | 0) % 4], k));
    }
    // soft rugs: a runner from the door and a big one under the middle table (muted colours, easy on the eyes)
    const rug = (x0, z0, x1, z1) => {
      const k = Math.max(.6, 1 - Math.hypot((x0 + x1) / 2 - C.x, (z0 + z1) / 2 - C.z) / 55), q = (i, c, y) => poly([[x0 + i, y, z0 + i], [x1 - i, y, z0 + i], [x1 - i, y, z1 - i], [x0 + i, y, z1 - i]], mix(c, k));
      q(0, '#2a171a', .02); q(.12, '#5e4d30', .025); q(.2, '#35191e', .03); q(.5, '#3f2227', .035);
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hx = (x1 - x0) / 2 - .95, hz = (z1 - z0) / 2 - .95;
      if (hx > .3 && hz > .3) poly([[cx, .04, cz - hz], [cx + hx, .04, cz], [cx, .04, cz + hz], [cx - hx, .04, cz]], mix('#4a2a30', k));
      if (hx > .6 && hz > .6) poly([[cx, .045, cz - hz * .5], [cx + hx * .5, .045, cz], [cx, .045, cz + hz * .5], [cx - hx * .5, .045, cz]], mix('#6d5a38', k));
    };
    rug(-1.5, .8, 1.5, 11); rug(-3.2, 12.3, 3.2, 18.7);
    // walls
    if (C.z < Z1) wall(-RW, Z1, RW, Z1, tx.back);
    if (C.x > -RW) wall(-RW, Z0, -RW, Z1, tx.left);
    if (C.x < RW) wall(RW, Z1, RW, Z0, tx.right);
    if (C.z > Z0) wall(RW, Z0, -RW, Z0, tx.front);
    for (const x of [-RW + .05, RW - .05]) for (let z = 5; z < Z1; z += 5) {
      glow(x, 3.6, z, 1.3); const q = at(x, 3.4, z); if (q) { oval(q[0], q[1] - .2 * q[2], .13 * q[2], .24 * q[2], '#fff0c4'); oval(q[0], q[1] + .08 * q[2], .1 * q[2], .06 * q[2], '#b88a2e'); }
    }

    R(ctx, 'rgba(48,18,4,.26)', 0, 0, W, H);
    scene.tables.forEach(t => glow(t.x, .1, t.z, 1.7));
    // snow falling outside
    const hash = n => (Math.sin(n * 12.9898) * 43758.5453 % 1 + 1) % 1;
    const flake = (x, y, z, r) => { const q = at(x, y, z); if (q) oval(q[0], q[1], Math.max(.7, r * q[2]), Math.max(.7, r * q[2]), 'rgba(235,242,255,.85)'); };
    for (const [x, odd] of [[-RW + .03, 0], [RW - .03, 1]]) if (Math.abs(C.x) < RW) for (let w = odd; w < 6; w += 2) for (let i = 0; i < (busy ? 6 : 16); i++) {
      const u = (w * 300 + 94 + hash(i + w * 31) * 112) / 60; flake(x, 5.6 - (hash(i * 7 + w) * 3.3 + now / 2600) % 3.3, odd ? Z1 - u : u, .025);
    }
    if (!topv) for (let i = 0; i < (busy ? 20 : 60); i++) flake(-3.7 + hash(i + 5) * 7.4 + Math.sin(now / 900 + i) * .12, WH - .09, 7.3 + (hash(i + 99) * 16.4 + now / 1800) % 16.4, .03);
    for (let i = 0; i < 28; i++) { const g = at(Math.cos(i * .2244) * 1.08, 4.83 + Math.sin(i * .2244) * 1.08, Z1 - .1); if (!g) continue; oval(g[0], g[1], .19 * g[2], .16 * g[2], i & 1 ? '#1f4d2b' : '#386b34'); if (i % 4 === 0) oval(g[0], g[1], .06 * g[2], .06 * g[2], '#d9333f'); }
    // fairy lights draped along the walls
    for (const x of [-RW + .08, RW - .08, 0]) for (let i = 0; i <= 60; i++) {
      const u = i / 60, y = 5 - Math.abs(Math.sin(u * Math.PI * 6)) * .55, q = x ? at(x, y, u * Z1) : at(u * 2 * RW - RW, y, Z1 - .08);
      if (!q) continue; const r = Math.max(1, .06 * q[2]); oval(q[0], q[1], r * 2.4, r * 2.4, 'rgba(255,180,80,.18)'); oval(q[0], q[1], r, r, '#ffe3a3');
    }
    // objects, far to near
    const items = [];
    scene.tables.forEach(t => items.push({ z: cam(t.x, .5, t.z)[2], f: () => table(t) }));
    scene.seats.forEach(s => {
      const z = cam(s.x, .5, s.z)[2];
      const bz = s.z + (s.seatBack || 0);
      items.push({ z: z + .02, f: () => chairSeat(s.x, s.z) });
      const back = s.z + (scene.tables.some(t => Math.abs(t.x - s.x) < 1.2 && s.z < t.z && t.z - s.z < 2) ? -.45 : .45);
      items.push({ z: cam(s.x, .8, back)[2], f: () => chairBack(s.x, back) });
      items.push({ z: z, f: () => person(s, now) });
    });
    items.push({ z: cam(P.x, .8, P.z)[2], f: () => me(now) });
    if (vis) items.push({ z: cam(vis.x, .8, vis.z)[2], f: () => visitorDraw(now) });
    scene.free.forEach(p => {
      const t = scene.tables.find(t => Math.abs(t.x - p.x) < 1.2 && Math.abs(t.z - p.z) < 2), back = p.z + (p.z < t.z ? -.45 : .45);
      items.push({ z: cam(p.x, .5, p.z)[2] + .02, f: () => chairSeat(p.x, p.z) });
      items.push({ z: cam(p.x, .8, back)[2], f: () => chairBack(p.x, back) });
    });
    const add = (x, z, f) => items.push({ z: cam(x, .8, z)[2], f });
    if (!topv) for (const z of [8, 15.5, 23]) items.push({ z: cam(0, 5, z)[2], f: () => chandelier(0, z) });
    [[-3, 5, '#a0505a'], [3.2, 5.6, '#c08a45'], [-2.6, 26.8, '#5f7a5a'], [2.6, 27, '#a0505a']].forEach(p => add(p[0], p[1], () => cushion(p[0], p[1], p[2])));
    [[-6.2, 3.8], [6.3, 8.4], [-6.3, 25.5], [3.8, 27.8]].forEach(p => add(p[0], p[1], () => pile(p[0], p[1])));
    add(3.2, 5.6, () => cat(3.2, 5.6, now + 900, 1)); add(-.6, 25, () => cat(-.6, 25, now + 400, 3));
    add(-7.6, 27.8, () => tree(-7.6, 27.8, now)); add(1.8, 7.6, () => dog(1.8, 7.6, now));
    add(-4.8, 27, () => sofa(-4.8, 27)); add(-7, 15.5, () => globe(-7, 15.5)); add(7, 15.5, () => globe(7, 15.5));
    for (const x of [-6, 6]) for (const z of [7, 18]) add(x, z, () => hanging(x, z));
    ARM.forEach(p => add(p[0], p[1], () => armchair(p[0], p[1])));
    SIDE.forEach(p => add(p[0], p[1], () => sideTable(p[0], p[1])));
    add(6, 28.4, () => desk(6, 28.4)); add(0, Z1 - .5, () => fire(now)); add(1.9, 28.3, () => cat(1.9, 28.3, now, 2)); add(-1.9, 3.8, () => cat(-1.9, 3.8, now, 0));
    add(-8.2, 16, () => ladder(-8.9, 16));
    GREEN.forEach(p => add(p[0], p[1], () => plant(p[0], p[1], p[2], 0, p[3])));
    items.sort((a, b) => b.z - a.z);
    const tags = [];
    items.forEach(it => { const r = it.f(); if (r) tags.push(r); });
    tags.sort((a, b) => b.z - a.z).forEach(t => tag(t));
    if (bubble) { drawBubble(bubble); bubble = null; }
    for (let i = 0; i < 14; i++) { const t = (now / 1400 + i * .37) % 1, q = at(Math.sin(i * 7 + t * 5) * .45, .4 + t * 1.8, Z1 - .6); if (q) oval(q[0], q[1], .022 * q[2], .022 * q[2], 'rgba(255,170,60,' + (1 - t) + ')'); }
    ctx.globalCompositeOperation = 'soft-light'; R(ctx, 'rgba(255,150,50,.45)', 0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
    // dust in the lamp light, then a soft vignette
    for (let i = 0; i < (busy ? 0 : 36); i++) oval((i * 97 + now / 90) % W, (i * 53 + Math.sin(now / 1500 + i) * 14 + H) % (H * .75), 1.1, 1.1, 'rgba(255,230,180,.35)');
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75);
    v.addColorStop(0, 'rgba(30,10,4,0)'); v.addColorStop(1, 'rgba(30,10,4,.6)'); R(ctx, v, 0, 0, W, H);
    { const here = scene.total + 1 + (scene.more || 0), all = Math.max(here, (window.evRoomTotal && window.evRoomTotal()) || 0);
      top.textContent = T(all + ' people are studying - ' + here + ' here', all + ' نفر در حال مطالعه - ' + here + ' نفر اینجا'); }
  }

  function sprite(src, x, y, z, wU, zoom) {
    const c = cam(x, y, z); if (c[2] < NEAR + .2) return null;
    const i = img(src), s = FOC / c[2], p = scr(c), w = wU * s * (zoom || 1);
    if (i) { const h = w * i.naturalHeight / i.naturalWidth; ctx.drawImage(i, p[0] - w / 2, p[1] - h, w, h); return { x: p[0], y: p[1] - h, z: c[2], s }; }
    return { x: p[0], y: p[1] - w, z: c[2], s };
  }
  const capZ = src => /\/(black|red)\.png/.test(src || '') ? 1.17 : /_sprout\.png/.test(src || '') ? 1.3 : 1;
  // ------------------------------------------------------------------ the streak characters, built in 3D
  const variantOf = src => { const m = /\/([a-z_]+)\.png/.exec(src || ''); return m ? m[1] : 'calm'; };
  const BLUE = '#46639f', BLUE2 = '#3b5589', INK = '#3a1a0c';
  function facePoly(c, fx, fz, rx, rz, rad, du, dv, col, n) {
    const pts = []; n = n || 8;
    for (let k = 0; k < n; k++) { const a = k * 6.2832 / n + 6.2832 / (2 * n), u = du + Math.cos(a) * rad, v = dv + Math.sin(a) * rad * 1.04; pts.push([c[0] + rx * u, c[1] + v, c[2] + rz * u]); }
    poly(pts, col);
  }
  function char3d(x, z, y0, th, v, now) {
    const cap = v === 'black' || v === 'red', angry = v === 'angry', spark = /spark/.test(v), sprout = /sprout/.test(v);
    const hy = y0 + .42, topY = hy + .53 + (cap ? .2 : 0) + (sprout ? .42 : 0);
    const fx = Math.sin(th), fz = Math.cos(th), rx = Math.cos(th), rz = -Math.sin(th);
    if (far(x, z)) {       // distant: a flat little blob is enough
      const b = at(x, y0 + .25, z), h = at(x, hy + .27, z); if (!b || !h) return null;
      oval(b[0], b[1], .3 * b[2], .3 * b[2], BLUE2); oval(h[0], h[1], .45 * h[2], .33 * h[2], BLUE);
      if (fx * (C.x - x) + fz * (C.z - z) > 0) for (const d of [-1, 1]) {   // eyes with a dark rim and a pupil (plain white discs looked like ghosts); none when the face is turned away
        const ex2 = h[0] + d * .17 * h[2];
        oval(ex2, h[1], .155 * h[2], .165 * h[2], '#3a1a0c'); oval(ex2, h[1], .125 * h[2], .135 * h[2], '#fff3dc'); oval(ex2 - d * .012 * h[2], h[1] + .01 * h[2], .075 * h[2], .085 * h[2], '#3a1a0c'); oval(ex2 + .02 * h[2], h[1] - .035 * h[2], .02 * h[2], .02 * h[2], '#fff');
      }
      if (cap) oval(h[0], h[1] - .36 * h[2], .45 * h[2], .06 * h[2], '#16161a');
      return at(x, topY, z);
    }
    for (const d of [-1, 1]) soft(x + rx * d * .37, z + rz * d * .37, .17, .17, y0 + .08, y0 + .36, .08, BLUE2);
    lathe(x, z, y0, [[.27, 0], [.33, .08], [.31, .24], [.22, .43]], BLUE2);
    lathe(x, z, hy, [[.3, 0], [.4, .07], [.45, .2], [.42, .34], [.3, .45], [.14, .51], [.02, .53]], BLUE);
    if (sprout) {
      lathe(x, z, hy + .5, [[.022, 0], [.02, .22]], '#3f7a44');
      const ty = hy + .72; for (const d of [-1, 1]) poly([[x, ty, z], [x + rx * d * .16 + fx * .04, ty + .1, z + rz * d * .16 + fz * .04], [x + rx * d * .34, ty + .05, z + rz * d * .34], [x + rx * d * .17 - fx * .03, ty - .02, z + rz * d * .17 - fz * .03]], d < 0 ? '#2f6b3c' : '#56a04f');
    }
    // eyes: big octagons that look the way the character faces
    const ey = hy + .27, ex = x + fx * .385, ez = z + fz * .385, HR = .437;
    // eyes sit ON the head surface (flat discs used to stick out of the silhouette and looked like white blobs when the camera turned)
    const sdep = u => Math.sqrt(Math.max(HR * HR - u * u, .0009));
    const sp = (uc, rad, du, dv, col, n, off) => {
      const pts = []; n = n || 8;
      for (let k = 0; k < n; k++) { const a = k * 6.2832 / n + 3.1416 / n, u = uc + du + Math.cos(a) * rad, v = dv + Math.sin(a) * rad * 1.04, dp = sdep(u) + off; pts.push([x + fx * dp + rx * u, ey + v, z + fz * dp + rz * u]); }
      poly(pts, col);
    };
    for (const d of [-1, 1]) {
      const uc = d * .185, dp0 = sdep(uc) + .006, c = [x + fx * dp0 + rx * uc, ey, z + fz * dp0 + rz * uc];
      const nx = (fx * sdep(uc) + rx * uc) / HR, nz = (fz * sdep(uc) + rz * uc) / HR, vx = C.x - x, vz = C.z - z;
      if ((nx * vx + nz * vz) / (Math.hypot(vx, vz) || 1) < .2) continue;   // turned away from the camera
      sp(uc, .17, 0, 0, INK, 8, .006);
      sp(uc, .145, 0, 0, '#fff3dc', 8, .01);
      const px = d * -.012, pr = .105;
      sp(uc, pr, px, -.005, '#3a1a0c', 8, .014);
      sp(uc, .03, px + .03, .045, '#ffffff', 6, .018);
      if (spark) sp(uc, .02, px - .035, -.04, '#ffe08a', 4, .018);
      if (angry) poly([[c[0] + rx * -d * .2, c[1] + .24, c[2] + rz * -d * .2], [c[0] + rx * d * .06, c[1] + .15, c[2] + rz * d * .06], [c[0] + rx * d * .08, c[1] + .21, c[2] + rz * d * .08], [c[0] + rx * -d * .19, c[1] + .3, c[2] + rz * -d * .19]].map(q => [q[0] + fx * .01, q[1], q[2] + fz * .01]), INK);
      if (cap) {   // rimless blue-light-cut glasses: big soft rounded lenses, no frame, a thin dark bridge bar and thin arms
        const lu = d * .21, hw = .18, hh = .125, rr = .045, pts = [], sf = (u, v, o) => { const dp = .455 + o; return [x + fx * dp + rx * u, ey + v, z + fz * dp + rz * u]; };   // flat lenses in front of the face
        for (const [cu, cv, a0] of [[hw - rr, hh - rr, 0], [-hw + rr, hh - rr, 1.5708], [-hw + rr, -hh + rr, 3.1416], [hw - rr, -hh + rr, 4.7124]])
          for (let k = 0; k <= 4; k++) { const an = a0 + k * .3927; pts.push(sf(lu + cu + Math.cos(an) * rr, cv + Math.sin(an) * rr, 0)); }
        poly(pts, 'rgba(105,160,255,.24)');
        const q = pts.map(p => at(p[0], p[1], p[2]));
        if (q.every(Boolean)) { ctx.strokeStyle = 'rgba(235,242,255,.28)'; ctx.lineWidth = Math.max(.5, .004 * q[0][2]); ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke(); }
        const line2 = (p1, p2, col, w) => { const A = at(p1[0], p1[1], p1[2]), B2 = at(p2[0], p2[1], p2[2]); if (A && B2) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(.6, w * A[2]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B2[0], B2[1]); ctx.stroke(); ctx.lineCap = 'butt'; } };
        if (d > 0) line2(sf(.02, .04, 0), sf(-.02, .04, 0), 'rgba(235,242,255,.3)', .005);
        const side = (rx * d * (C.x - x) + rz * d * (C.z - z)) > 0;   // arm on the side the camera can see
        if (side) line2(sf(lu + d * hw, .06, 0), [x + rx * d * .45, ey + .05, z + rz * d * .45], 'rgba(235,242,255,.28)', .004);
      }
    }
    if (fx * (C.x - ex) + fz * (C.z - ez) > 0) { const a = at(ex - rx * .04, ey - .2, ez - rz * .04), b = at(ex, ey - .225, ez), c2 = at(ex + rx * .04, ey - .2, ez + rz * .04); if (a && b && c2) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, .012 * b[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1] + .02 * b[2], c2[0], c2[1]); ctx.stroke(); } }
    if (cap) {
      const cy = hy + .5;
      lathe(x, z, cy - .08, [[.31, 0], [.31, .12]], '#1b1b20'); if (v === 'red') lathe(x, z, cy, [[.315, 0], [.315, .035]], '#c0262d');
      const ty = cy + .12, B = (a, b, yy) => [x + rx * a * .52 + fx * b * .52, yy, z + rz * a * .52 + fz * b * .52];
      if (C.y < ty) poly([B(1, 1, ty - .03), B(1, -1, ty - .03), B(-1, -1, ty - .03), B(-1, 1, ty - .03)], '#07070a');
      poly([B(1, 1, ty), B(1, -1, ty), B(-1, -1, ty), B(-1, 1, ty)], '#202026');
      const q = B(1, 1, ty), t2 = [q[0], ty - .3, q[2]], tq = at(q[0], q[1], q[2]), tb = at(t2[0], t2[1], t2[2]);
      if (tq && tb) { ctx.strokeStyle = v === 'red' ? '#c0262d' : '#d9a23a'; ctx.lineWidth = Math.max(1, .02 * tq[2]); ctx.beginPath(); ctx.moveTo(tq[0], tq[1]); ctx.lineTo(tb[0], tb[1]); ctx.stroke(); oval(tb[0], tb[1] + .02 * tb[2], .03 * tb[2], .045 * tb[2], ctx.strokeStyle); }
    }
    return at(x, topY, z);
  }
  function person(s, now) {
    const r = char3d(s.x, s.z, .5, s.face, variantOf(s.src), now);
    if (!r) return null;
    const m = s.m;
    return { z: cam(s.x, 1, s.z)[2], x: r[0], y: r[1], s: r[2] * .5, name: m.username || '', sub: hms(secsOf(m)), on: !!m.is_studying };
  }
  function me(now) {
    if (mode === 'first') return null;
    const src = user ? skinOf({ user_id: user.id, username: '' }) : '', v = variantOf(src);
    let r;
    if (sit) r = char3d(P.x, P.z, .5, P.face, v, now);
    else {
      const bob = (jx || jy || keys.w || keys.a || keys.s || keys.d || keys.up || keys.down || keys.left || keys.right) ? Math.abs(Math.sin(now / 120)) * .08 : 0;
      const sh = cam(P.x, 0, P.z); if (sh[2] > NEAR) { const q = scr(sh), s = FOC / sh[2]; ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], .6 * s, .22 * s, 0, 0, 7); ctx.fill(); }
      r = char3d(P.x, P.z, bob, P.face, v, now);
    }
    return r ? { z: cam(P.x, 1, P.z)[2], x: r[0], y: r[1], s: r[2] * .5, name: T('You', 'تو'), sub: '', on: true, me: 1 } : null;
  }
  // a leaf: dark half, light half, midrib
  function leafAt(x0, y0, x1, y1, w, dark, light) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w, mx = x0 + dx * .45, my = y0 + dy * .45 - l * .08;
    for (const [d, c] of [[1, dark], [-1, light]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx + nx * d, my + ny * d, x1, y1); ctx.quadraticCurveTo(mx, my, x0, y0); ctx.fill(); }
    if (busy) return;
    ctx.strokeStyle = 'rgba(220,240,170,.5)'; ctx.lineWidth = Math.max(.5, w * .08); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x0 + dx * .9, y0 + dy * .9); ctx.stroke();
  }
  function bloom(x, y, r, c, light) {
    for (const [n, m, col, o] of [[7, 1, c, 0], [5, .65, light, .5]]) { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + o; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * r * m * .55, y + Math.sin(a) * r * m * .42, r * m * .55, r * m * .3, a, 0, 7); ctx.fill(); } }
    oval(x, y, r * .26, r * .2, '#e0a321'); oval(x - r * .06, y - r * .05, r * .1, r * .08, '#ffe58a');
  }
  const GREENS = [['#1f4d2b', '#3f8547'], ['#2a5c33', '#5a9a50'], ['#386b34', '#7cb05a']];
  function plant(x, z, sc = 1, y = 0, kind = 0) {
    sc *= y ? 1.3 : 1.65;
    if (!seenAt(x, z)) return;
    const pot = ['#c97d5d', '#a8543a', '#d8cbb4', '#3f5560', '#e3d5c0', '#6b93ad', '#2e3438'][kind], N = 8;   // 8 sides: faceted low-poly pots
    solid(x, z, i => Array.from({ length: N }, (_, k) => { const a = k / N * 6.283; return [Math.cos(a) * -i, Math.sin(a) * -i]; }),
      [[.2, 0], [.25, .03], [.34, .16], [.41, .36], [.39, .52], [.33, .62], [.4, .66], [.4, .73], [.33, .72]].map(([r, h]) => [-r * sc, y + h * sc]), pot);
    const b = at(x, y + .72 * sc, z); if (!b) return; const [px, py] = b, k = b[2] * sc;
    oval(px, py, .31 * k, .07 * k, '#3a2416');
    if (kind === 1) { // palm with leaflets
      for (let i = 0; i < 6; i++) oval(px, py - i * .24 * k, (.085 - i * .006) * k, .15 * k, i & 1 ? '#8a6238' : '#6f4c2a');
      const ty = py - 1.4 * k;
      for (let i = -4; i <= 4; i++) {
        const ex = px + i * .34 * k, ey = ty - (.55 - Math.abs(i) * .2) * k, cx = px + i * .15 * k, cy = ty - (.75 - Math.abs(i) * .05) * k;
        ctx.strokeStyle = '#4c7a38'; ctx.lineWidth = .022 * k; ctx.beginPath(); ctx.moveTo(px, ty); ctx.quadraticCurveTo(cx, cy, ex, ey); ctx.stroke();
        for (let j = 2; j <= 8; j += busy ? 2 : 1) { const t = j / 8, u = 1 - t, qx = u * u * px + 2 * u * t * cx + t * t * ex, qy = u * u * ty + 2 * u * t * cy + t * t * ey; for (const d of [-1, 1]) leafAt(qx, qy, qx + (i * .03 + d * .12 * (1.1 - t)) * k, qy + .2 * (1.1 - t * .5) * k, .035 * k, ...GREENS[(i + 4) % 3]); }
      }
    } else if (kind === 2) { // ribbed cactus with a bloom
      ctx.lineCap = 'round';
      for (const [w, a, c, d, e] of [[.3, 0, -.05, 0, -1.15], [.16, -.05, -.5, -.36, -.5], [.15, -.36, -.5, -.36, -.85], [.16, .05, -.35, .34, -.35], [.14, .34, -.35, .34, -.68]]) for (const [m, col, o] of [[1, '#2f6b45', 0], [.68, '#4f9a5e', -.02], [.16, '#8cc483', -.06]]) { ctx.strokeStyle = col; ctx.lineWidth = w * m * k; ctx.beginPath(); ctx.moveTo(px + (a + o) * k, py + c * k); ctx.lineTo(px + (d + o) * k, py + e * k); ctx.stroke(); }
      ctx.lineCap = 'butt'; bloom(px, py - 1.3 * k, .13 * k, '#e0567a', '#ff9db5'); bloom(px - .36 * k, py - .93 * k, .08 * k, '#e0567a', '#ff9db5');
    } else if (kind === 3) { // snake plant with yellow edges
      for (let i = 0; i < 9; i++) { const a = ((i * 4) % 9 - 4) * .07, h = (1.4 - (i % 3) * .28) * k, bx = px + a * .6 * k, tx = px + a * 2.8 * k;
        for (const [m, col] of [[1, '#c9c25a'], [.74, i & 1 ? '#4c7d45' : '#2f5d3a']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bx - .08 * m * k, py); ctx.quadraticCurveTo(bx - .15 * m * k + a * k, py - h * .55, tx, py - h * (m < 1 ? .96 : 1)); ctx.quadraticCurveTo(bx + .13 * m * k + a * k, py - h * .5, bx + .08 * m * k, py); ctx.fill(); } }
    } else if (kind === 5) { // monstera: stems ending in split leaves
      ctx.lineCap = 'round';
      for (const [dx, h, an, sz] of [[-.75, 1.1, -2.6, .55], [-.4, 1.6, -2.05, .6], [.2, 1.85, -1.45, .62], [.75, 1.45, -.75, .56], [.95, .85, -.3, .5], [-.05, .95, -1.57, .46], [-.95, .7, -2.9, .45]]) {
        const lx = px + dx * k, ly = py - h * k, s2 = sz * k;
        ctx.strokeStyle = '#5a7a35'; ctx.lineWidth = Math.max(1, .04 * k); ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + dx * .15 * k, py - h * .75 * k, lx, ly); ctx.stroke();
        for (let i = -3; i <= 3; i++) { if (busy && (i & 1)) continue; const aa = an + i * .42, ln = s2 * (1 - .13 * Math.abs(i)); leafAt(lx, ly, lx + Math.cos(aa) * ln, ly + Math.sin(aa) * ln * .85, s2 * .2, '#4a7330', '#86b34a'); }
      }
      ctx.lineCap = 'butt';
    } else if (kind === 0) { // rubber plant: big glossy oval leaves up a stem
      ctx.lineCap = 'round'; ctx.strokeStyle = '#5b7a3a'; ctx.lineWidth = Math.max(1, .05 * k); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + .04 * k, py - 1.55 * k); ctx.stroke(); ctx.lineCap = 'butt';
      const n = busy ? 7 : 10;
      for (let i = 0; i < n; i++) { const sd = i & 1 ? 1 : -1, t = i / (n - 1), ly = py - (.3 + t * 1.15) * k, ex = px + sd * (.85 - .3 * t) * k, ey = ly - (.12 + .3 * t) * k + (t < .3 ? .25 * k : 0); leafAt(px + .02 * k, ly, ex, ey, (.23 - .06 * t) * k, '#16452a', '#2f7d4b'); }
      leafAt(px + .04 * k, py - 1.5 * k, px - .06 * k, py - 2.1 * k, .17 * k, '#16452a', '#37895a');
    } else {
      const n = kind === 4 ? 14 : 22;
      for (let i = 0; i < n; i++) { const a = ((i * 7) % n / (n - 1) - .5) * 2, len = (kind === 4 ? .55 : 1.15) * (1 - (i % 4) * .13) * k; leafAt(px + a * .12 * k, py, px + a * len * .8, py - len * (1.05 - Math.abs(a) * .65), (kind === 4 ? .09 : .17) * k, ...GREENS[i % 3]); }
      if (kind === 4) for (let i = 0; i < 9; i++) {
        const a = ((i * 4) % 9 - 4) / 4, tx = px + a * .55 * k, ty = py - (1.05 - Math.abs(a) * .4 + (i % 3) * .14) * k;
        ctx.strokeStyle = '#3f7a44'; ctx.lineWidth = .025 * k; ctx.beginPath(); ctx.moveTo(px + a * .1 * k, py); ctx.quadraticCurveTo(px + a * .15 * k, ty + .3 * k, tx, ty); ctx.stroke();
        bloom(tx, ty, .15 * k, ...[['#d9607f', '#f7b3c4'], ['#e8b53a', '#ffe49a'], ['#8f6cc4', '#d3bdf0']][i % 3]);
      }
    }
  }

  // ------------------------------------------------------------------ friendly visitors: now and then a character walks up and says something (text only, all local)
  const VLINES = [
    ['Well done, you are studying!', 'آفرین، داری درس می‌خونی!'],
    ['Keep going, you are doing great', 'ادامه بده، عالی داری پیش می‌ری'],
    ['The exam is hard, but you are harder', 'امتحان سخته، ولی تو سخت‌تری'],
    ['Your streak looks good!', 'استریکت داره قشنگ می‌شه!'],
    ['I believe in you', 'بهت ایمان دارم'],
    ['You are closer than you think', 'از اون چیزی که فکر می‌کنی نزدیک‌تری'],
    ['Every hour you study counts', 'هر ساعتی که می‌خونی به حساب میاد'],
    ['Proud of you, keep it up', 'بهت افتخار می‌کنم، ادامه بده'],
    ['Small steps, big results', 'قدم‌های کوچیک، نتیجه‌های بزرگ'],
    ['You can do this', 'تو از پسش برمیای'],
    ['Just one more page!', 'فقط یه صفحه‌ی دیگه!']];
  let vis = null, visWait = 0, visLast = 0, visPick = -1, bubble = null;
  const freeAt = (px, pz) => { const c = collide(px, pz); return Math.abs(c[0] - px) < .01 && Math.abs(c[1] - pz) < .01; };
  const lineFree = (ax, az, bx, bz) => { for (let i = 0; i <= 10; i++) if (!freeAt(ax + (bx - ax) * i / 10, az + (bz - az) * i / 10)) return false; return true; };
  function visitUpdate(t) {
    const dt = visLast ? Math.min(.5, (t - visLast) / 1000) : 0; visLast = t;
    if (!scene) return;
    if (!vis) {
      if (!visWait) visWait = 15 * 60 + Math.random() * 10 * 60;   // first visit after 15-25 min
      visWait -= dt; if (visWait > 0) return;
      for (let i = 0; i < 16; i++) {
        const fw = Math.atan2(P.z - C.z, P.x - C.x), a = fw + (Math.random() - .5) * 1.3, sx = P.x + Math.cos(a) * 6.5, sz = P.z + Math.sin(a) * 6.5, gx = P.x + Math.cos(a) * 1.6, gz = P.z + Math.sin(a) * 1.6;
        if (!freeAt(sx, sz) || !freeAt(gx, gz) || !lineFree(sx, sz, gx, gz)) continue;
        let k; do { k = Math.floor(Math.random() * VLINES.length); } while (k === visPick); visPick = k;
        vis = { x: sx, z: sz, sx, sz, gx, gz, face: Math.atan2(gx - sx, gz - sz), v: Math.floor(Math.random() * 4), st: 0, tm: 0, text: VLINES[k][fa() ? 1 : 0] };
        return;
      }
      visWait = 6; return;
    }
    dirty = true;
    const go = (tx, tz) => { const dx = tx - vis.x, dz = tz - vis.z, d = Math.hypot(dx, dz); if (d < .06) return true; const sp = Math.min(d, 1.7 * dt); vis.x += dx / d * sp; vis.z += dz / d * sp; vis.face = Math.atan2(dx, dz); return false; };
    if (vis.st === 0) { if (go(vis.gx, vis.gz)) { vis.st = 1; vis.tm = 0; } }
    else if (vis.st === 1) { vis.face = Math.atan2(P.x - vis.x, P.z - vis.z); vis.tm += dt; if (vis.tm > 5) vis.st = 2; }
    else if (go(vis.sx, vis.sz)) { vis = null; visWait = 50 * 60 + Math.random() * 20 * 60; }   // then about once an hour
  }
  // a cat that trots over, sits... and says something kind (side view, mirrored toward where it is going)
  function catWalker(x, z, now, kc, tx, tz, walking) {
    const K = CATS[(kc || 0) % 4], a = at(x, 0, z), t2 = at(tx, 0, tz); if (!a) return null;
    const sx = t2 && t2[0] < a[0] - 1 ? -1 : 1, ph = now / 95, sw = walking ? Math.sin(ph) * 16 : 0, bob = walking ? -Math.abs(Math.sin(ph)) * 3 : Math.sin(now / 700) * 1.2;
    ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(a[2] * sx, a[2]); ctx.scale(.012, .012); ctx.translate(0, bob);
    const path = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); }, line = (d, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(new Path2D(d)); };
    const ts = Math.sin(now / 420) * 10;
    line(`M-46 -42Q-78 -50 -70 ${-92 + ts}`, K[2], 12); line(`M-70 ${-92 + ts}l-1 -6`, K[3], 12);
    line(`M-34 -22L${-34 - sw} 0`, K[1], 10); line(`M-20 -22L${-20 + sw} 0`, K[1], 10);       // far legs
    path('M-52 -36C-54 -64 40 -66 46 -38C48 -14 -48 -12 -52 -36Z', K[0]);
    ['M-30 -60q6 12 2 24', 'M-12 -62q7 12 3 26', 'M6 -60q7 11 4 24'].forEach(d => line(d, K[1], 5));
    line(`M30 -22L${30 + sw} 0`, K[0], 10); line(`M18 -22L${18 - sw} 0`, K[0], 10);          // near legs
    path('M56 -78a23 21 0 1 0 .1 0Z', K[4]); path('M40 -92l-2 -22l17 13Z M64 -96l12 -19l5 24Z', K[4]); path('M42 -95l-1 -12l8 7Z M67 -97l7 -11l2 12Z', K[6]);
    path('M43 -58q10 14 26 4q-6 10 -14 10q-10 0 -12 -14Z', K[5]);
    for (const ex of [48, 65]) { path(`M${ex} -69a6 6.5 0 1 0 .1 0Z`, '#e3e07a'); line(`M${ex} -75v12`, '#1e1a14', 3); }
    path('M75 -62l7 2-7 5Z', K[7]); line('M76 -56q-4 5 -9 3', K[8], 2); line('M76 -63l17 -4M76 -59l18 1M76 -56l15 6', K[9], 1.3);
    ctx.restore();
    return at(x, .98, z);
  }
  function visitorDraw(now) {
    if (!vis) return null;
    const walking = vis.st !== 1, tx = vis.st === 1 ? P.x : vis.st === 0 ? vis.gx : vis.sx, tz = vis.st === 1 ? P.z : vis.st === 0 ? vis.gz : vis.sz;
    const sh = cam(vis.x, 0, vis.z); if (sh[2] > NEAR) { const q = scr(sh), s = FOC / sh[2]; ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], .55 * s, .2 * s, 0, 0, 7); ctx.fill(); }
    const r = catWalker(vis.x, vis.z, now, vis.v, tx, tz, walking);
    if (r && vis.st === 1) bubble = { x: r[0], y: r[1], s: r[2], text: vis.text, a: Math.min(1, vis.tm * 3, (5 - vis.tm) * 3) };
    return null;
  }
  function drawBubble(b) {
    const fs = Math.max(11, Math.min(15, b.s * .16)), maxW = Math.min(W * .62, 200);
    ctx.save(); ctx.globalAlpha = Math.max(0, b.a); ctx.font = '600 ' + fs + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; try { ctx.direction = fa() ? 'rtl' : 'ltr'; } catch (e) {}
    const words = b.text.split(' '), lines = []; let cur = '';
    for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(tt).width > maxW) { lines.push(cur); cur = w; } else cur = tt; }
    lines.push(cur);
    const tw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 18, th = lines.length * fs * 1.35 + 12;
    const bx = Math.max(4, Math.min(W - 4 - tw, b.x - tw / 2)), by = Math.max(4, b.y - 16 - th);
    ctx.fillStyle = '#fff7e6'; ctx.strokeStyle = '#c9a66b'; ctx.lineWidth = 1.2;
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(bx, by, tw, th, 10); else ctx.rect(bx, by, tw, th); ctx.fill(); ctx.stroke();
    const tx = Math.max(bx + 12, Math.min(bx + tw - 12, b.x));
    ctx.beginPath(); ctx.moveTo(tx - 6, by + th - .5); ctx.lineTo(tx, by + th + 8); ctx.lineTo(tx + 6, by + th - .5); ctx.fillStyle = '#fff7e6'; ctx.fill();
    ctx.fillStyle = '#3a2416'; lines.forEach((l, i) => ctx.fillText(l, bx + tw / 2, by + 6 + fs * .68 + i * fs * 1.35));
    ctx.restore();
  }
  function tag(t) {
    if (t.z > 17 || t.s < 12) return;
    const fs = Math.max(9, Math.min(13, 1.05 * t.s * .3)), txt = t.name + (t.sub ? ' · ' + t.sub : '');
    ctx.font = '600 ' + fs + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(txt).width + 12, y = t.y - fs * .9;
    ctx.fillStyle = t.me ? 'rgba(37,99,235,.9)' : 'rgba(20,13,8,.78)';
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(t.x - w / 2, y - fs * .85, w, fs * 1.7, 6) : ctx.rect(t.x - w / 2, y - fs * .85, w, fs * 1.7); ctx.fill();
    ctx.fillStyle = t.on ? '#8ff0b0' : '#f1e3c4'; ctx.fillText(txt, t.x, y);
  }

  // ------------------------------------------------------------------ update + loop
  function collide(nx, nz) {
    nx = Math.max(-RW + .6, Math.min(RW - .6, nx)); nz = Math.max(Z0 + .6, Math.min(Z1 - .6, nz));
    if (scene) for (const t of scene.tables) {
      const hx = t.w / 2 + .45, hz = t.d / 2 + .45;
      if (Math.abs(nx - t.x) < hx && Math.abs(nz - t.z) < hz) {
        const ox = hx - Math.abs(nx - t.x), oz = hz - Math.abs(nz - t.z);
        if (ox < oz) nx = t.x + Math.sign(nx - t.x || 1) * hx; else nz = t.z + Math.sign(nz - t.z || 1) * hz;
      }
    }
    for (const [px, pz, h] of PROPS) if (Math.hypot(nx - px, nz - pz) < h + .3) { const a = Math.atan2(nz - pz, nx - px); nx = px + Math.cos(a) * (h + .3); nz = pz + Math.sin(a) * (h + .3); }
    return [nx, nz];
  }
  function update(dt) {
    let ix = jx + ((keys.d || keys.right) ? 1 : 0) - ((keys.a || keys.left) ? 1 : 0), iy = jy + ((keys.w || keys.up) ? 1 : 0) - ((keys.s || keys.down) ? 1 : 0);
    const m = Math.hypot(ix, iy);
    if (m > .05) { path = []; goal = null; } else if (path.length || goal) { follow(dt); return true; }
    if (m > 1) { ix /= m; iy /= m; }
    if (m > .05) {
      sit = null;
      const sp = 4.2 * dt, vx = ix * cy_ + iy * sy_, vz = -ix * sy_ + iy * cy_;
      const r = collide(P.x + vx * sp, P.z + vz * sp); P.x = r[0]; P.z = r[1]; P.face = Math.atan2(vx, vz); dirty = true;
    }
    return m > .05;
  }
  const active = () => is3d() && tabOn() && !document.hidden && seen && typeof user !== 'undefined' && user;
  function size() {
    const full = box.classList.contains('full');
    const w = box.clientWidth || 320, h = full ? window.innerHeight : Math.min(Math.round(w * 1.15), Math.round(window.innerHeight * .72));
    if (!full) box.style.height = h + 'px'; else box.style.height = '';
    dpr = (busy || document.documentElement.classList.contains('ev-save') ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round((full ? window.innerHeight : h) * dpr)) { W = w; H = full ? window.innerHeight : h; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); FOC = Math.min(W, H) * 1.05; dirty = true; }
  }
  function loop(t) {
    raf = 0; tmr = 0;
    if (!active()) { stop(); return; }
    if (step < STEPS.length) {
      load.querySelector('b').textContent = T('Setting up the library', 'در حال چیدن کتابخونه');
      load.querySelector('u').style.width = (step + 1) * 25 + '%';
      tmr = setTimeout(() => { TEX = TEX || {}; TEX[STEPS[step][0]] = STEPS[step][1](); step++; raf = requestAnimationFrame(loop); }, 160); return;
    }
    const dt = Math.min(.06, (t - (last || t)) / 1000); last = t;
    trig();
    const turning = Math.abs(yawT - yaw) > .002;
    yaw = turning ? yaw + (yawT - yaw) * Math.min(1, dt * 12) : yawT;
    try { visitUpdate(t); } catch (e) { vis = null; }
    const walked = update(dt), moving = walked || turning || dragId !== null;
    if (busy !== moving) { busy = moving; dirty = true; }
    const fps = document.documentElement.classList.contains('ev-save') ? 33 : 0;
    const calm = document.documentElement.classList.contains('ev-save') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (dirty || busy || t - lastDraw > (calm ? 1000 : 110)) {
      if (t - lastDraw >= fps) { lastDraw = t; dirty = false; size(); if (!scene) scene = buildScene(); try { drawScene(t); seatUI(); if (!ready) { ready = true; box.classList.add('ready'); } } catch (e) { console.error('room3d', e); } }
    }
    if (hintT && t - hintT > 6000) { hint.style.display = 'none'; hintT = 0; }
    if (moving || dirty) raf = requestAnimationFrame(loop); else tmr = setTimeout(() => { raf = requestAnimationFrame(loop); }, 110);
  }
  function start() { if (sound && audio) audio.resume(); if (raf || tmr) return; last = 0; dirty = true; raf = requestAnimationFrame(loop); }
  function stop() { if (audio) audio.suspend(); if (raf) cancelAnimationFrame(raf); if (tmr) clearTimeout(tmr); raf = tmr = 0; }

  // ------------------------------------------------------------------ input
  function joyMove(e) {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2); const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    jx = dx; jy = -dy; knob.style.transform = 'translate(' + dx * 34 + 'px,' + dy * 34 + 'px)'; dirty = true; start();
  }
  function joyEnd() { joyId = null; jx = jy = 0; knob.style.transform = ''; dirty = true; }
  joy.addEventListener('pointerdown', e => { joyId = e.pointerId; try { joy.setPointerCapture(e.pointerId); } catch (x) {} joyMove(e); e.preventDefault(); });
  joy.addEventListener('pointermove', e => { if (joyId === e.pointerId) joyMove(e); });
  joy.addEventListener('pointerup', joyEnd); joy.addEventListener('pointercancel', joyEnd);
  cv.addEventListener('pointerdown', e => { dragId = e.pointerId; dragX = e.clientX; dragY = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { if (dragId === e.pointerId) { yawT += (e.clientX - dragX) * .006; tilt = Math.max(-.15, Math.min(.85, tilt + (e.clientY - dragY) * .004)); dragY = e.clientY; dragX = e.clientX; dirty = true; start(); } });
  const dragEnd = () => { dragId = null; }; cv.addEventListener('pointerup', dragEnd); cv.addEventListener('pointercancel', dragEnd);
  const KM = { w: 'w', a: 'a', s: 's', d: 'd', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  window.addEventListener('keydown', e => { if (!active() || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return; const k = KM[e.key]; if (k) { keys[k] = 1; start(); e.preventDefault(); } });
  window.addEventListener('keyup', e => { const k = KM[e.key]; if (k) keys[k] = 0; });
  window.addEventListener('blur', () => { keys = {}; });

  function modeUI() {
    bM.textContent = mode === 'first' ? T('Third person', 'سوم‌شخص') : T('First person', 'اول‌شخص');
    bT.textContent = mode === 'top' ? T('Normal view', 'نمای عادی') : T('Top view', 'نمای بالا');
    bX.textContent = box.classList.contains('full') ? T('Exit', 'خروج') : '⛶';
  }
  function setMode(m) { mode = m; if (m === 'top') { pitch = 1.45; D = 26; } else if (m === 'first') { pitch = .06; D = 0; } else { pitch = .36; D = 5.6; } modeUI(); dirty = true; start(); }
  bM.onclick = () => setMode(mode === 'first' ? 'third' : 'first');
  bT.onclick = () => setMode(mode === 'top' ? 'third' : 'top');
  bX.onclick = () => { box.classList.toggle('full'); modeUI(); dirty = true; cv.width = 0; start(); };
  window.addEventListener('resize', () => { dirty = true; start(); });

  if ('IntersectionObserver' in window) new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) start(); else stop(); }, { threshold: .15 }).observe(box);

  // ------------------------------------------------------------------ hook into the Study Room tab
  function addBtn() {
    if (document.getElementById('rv3d')) return;
    const tg = document.querySelector('#roomTab .rv-tg'); if (!tg) return;
    const b = document.createElement('button'); b.id = 'rv3d'; b.className = 'rv-b'; b.setAttribute('onclick', 'setRoom3d()');
    const ref = document.getElementById('rvHall'); if (ref && ref.style.cssText) b.style.cssText = ref.style.cssText;
    tg.appendChild(b);
  }
  window.setRoom3d = function () { localStorage.setItem(VKEY, '3d'); renderRoom(); };
  const prevRender = window.renderRoom;
  window.renderRoom = function () {
    prevRender();
    try { sync(); } catch (e) { console.error('sync3d', e); }
  };
  function sync() {
    addBtn();
    const b = document.getElementById('rv3d'); if (b) { b.innerHTML = '<i class="fa-solid fa-cube"></i> 3D'; b.classList.toggle('on', is3d()); }
    if (is3d() && !(running || base > 0)) { try { localStorage.setItem(VKEY, 'hall'); } catch (e) {} prevRender(); }
    if (!is3d()) { box.style.display = 'none'; stop(); return; }
    ['rvList', 'rvLib', 'rvHall'].forEach(id => { const x = document.getElementById(id); if (x) x.classList.remove('on'); });
    const hb = document.getElementById('hallBox'); if (hb) hb.style.display = 'none';
    rl.style.display = 'none'; box.style.display = 'block';
    if (!tabOn() || !user) { stop(); return; }
    rows = (typeof roomRows !== 'undefined' ? roomRows : []).slice();
    const sig = rows.map(m => m.user_id).sort().join(',') + '|' + rows.length;
    if (sig !== sceneSig || !scene) { sceneSig = sig; scene = buildScene(); dirty = true; }
    if (!hintT && !box._hinted) { box._hinted = 1; hint.style.display = ''; hint.textContent = T('Joystick to walk · drag the screen to look around', 'با جوی‌استیک راه برو · صفحه را بکش تا دور را ببینی'); hintT = performance.now(); }
    modeUI(); start();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (is3d()) { dirty = true; start(); } });
})();
