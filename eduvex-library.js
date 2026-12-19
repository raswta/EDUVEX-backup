/* EDUVEX - Study Room: Library view + keep studying members visible while their app is closed.
   Load AFTER eduvex-polish.js. Duel logic is not touched. */
(function () {
  // Self-contained constants (do not depend on index.html having them)
  const STUDY_STALE = (3 * 3600 + 10 * 60) * 1000;
  const ROOM_STALE_MS = 180000;
  const origSync = window.syncRoom, origRender = window.renderRoom;

  // ---------- styles ----------
  const st = document.createElement('style');
  st.textContent = `
.lib-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}
.lib-cell{position:relative;align-self:stretch;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:12px 6px 10px;border-radius:16px;min-width:0;background:linear-gradient(180deg,rgba(30,41,59,.55),rgba(2,6,23,.55));border:1px solid #1e293b;transition:transform .15s}
.lib-cell:active{transform:scale(.97)}
.lib-cell.me{border-color:var(--a5,#3b82f6);box-shadow:0 0 0 1px var(--a5,#3b82f6) inset}
.lib-cell.lib-on{border-color:rgba(127,181,163,.28)}
.lib-cell.lib-duel{border-color:rgba(251,113,133,.45)}
.lib-cell svg{width:54px;height:54px}
.lib-on{color:#7fb5a3}.lib-off{color:#64748b}.lib-duel{color:#fb7185}
.lib-name{font-size:12px;font-weight:600;line-height:1.2;max-width:100%;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px}
.lib-time{margin-bottom:6px;font:600 13px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.02em}
.lib-sub{margin-bottom:2px;font-size:10px;color:#94a3b8;max-width:100%;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
.lib-pill{margin-top:auto;font-size:9px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;padding:1px 7px;border-radius:9999px;background:currentColor}
.lib-pill>span{color:#020617}
.lib-hot.lib-duel svg{animation:libglow 1.6s ease-in-out infinite alternate}
@keyframes libglow{from{filter:drop-shadow(0 0 2px currentColor)}to{filter:drop-shadow(0 0 9px currentColor)}}
.rv-wrap{display:flex;align-items:center;gap:8px}
.rv-tg{display:flex;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:2px;font-size:12px}
.rv-b{padding:4px 10px;border-radius:6px;color:#94a3b8}
.rv-b.on{background:var(--a6,#2563eb);color:#fff}`;
  document.head.appendChild(st);

  // ---------- toggle (Names / Library) ----------
  const RV = () => localStorage.getItem('ev_room_view') === 'lib' ? 'lib' : 'list';
  const h4 = [...document.querySelectorAll('#roomTab h4')].find(h => /Active Members/i.test(h.textContent));
  if (h4 && h4.parentElement && !document.getElementById('rvLib')) {
    const head = h4.parentElement, btn = head.querySelector('button');
    const wrap = document.createElement('div'); wrap.className = 'rv-wrap';
    wrap.innerHTML = '<div class="rv-tg"><button id="rvList" class="rv-b" onclick="setRoomView(\'list\')"><i class="fa-solid fa-list"></i> Names</button><button id="rvLib" class="rv-b" onclick="setRoomView(\'lib\')"><i class="fa-solid fa-book-open-reader"></i> Library</button></div>';
    head.appendChild(wrap);
    if (btn) { btn.innerHTML = '<i class="fa-solid fa-rotate"></i>'; wrap.appendChild(btn); }
  }
  function roomViewUI() {
    const lib = RV() === 'lib', a = document.getElementById('rvLib'), b = document.getElementById('rvList');
    if (a && b) { a.classList.toggle('on', lib); b.classList.toggle('on', !lib); }
  }
  window.setRoomView = function (v) { localStorage.setItem('ev_room_view', v); renderRoom(); };

  // ---------- desk icon ----------
  function deskSVG(on, tier) {
    const F = (o) => ' fill="currentColor" fill-opacity="' + o + '"';
    const stars = (tier >= 1 ? '<path d="M54 8v7M50.5 11.5h7"/>' : '') +
      (tier >= 2 ? '<path d="M10 14v7M6.5 17.5h7"/><circle cx="26" cy="26" r="16" stroke-opacity=".28" stroke-dasharray="2 4"/>' : '') +
      (tier >= 3 ? '<path d="M26 2.5v4M24 4.5h4"/><path d="M19 17l2-5 3 3 2-5 2 5 3-3 2 5z"' + F('.35') + '/>' : '');
    const desk = '<path d="M5 49h54"/><path d="M11 49v9M53 49v9"/>';
    const body = on
      ? '<path d="M13 47c0-9 5-14 13-14s13 5 13 14z"' + F('.14') + '/>' +
        '<circle cx="26" cy="25" r="6.5"' + F('.22') + '/>' +
        '<path d="M15 49c3.5-2.4 7-2.4 11 0 4-2.4 7.5-2.4 11 0v-6c-3.500-2.400-7-2.400-11 0-4-2.400-7.500-2.400-11 0z"' + F('.2') + '/>' +
        '<path d="M52 49V37l-7-9"/><path d="M41 28.500l8-6 5 6.500-8 5z"' + F('.3') + '/><path d="M46 49h12"/>' +
        '<path d="M44 35l-3 6M49 36l-1 7" stroke-opacity=".35" stroke-width="1.6"/>'
      : '<rect x="30" y="41" width="18" height="8" rx="1.5"' + F('.12') + '/><path d="M39 41v8"/><path d="M13 38h9v5a4.500 4.500 0 0 1-9 0zM22 39.500h1.500a2 2 0 0 1 0 4H22M16 34c-1.200-1.600 1.200-2.600 0-4.200"/><path d="M50 18h6l-6 7h6"/>';
    return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + stars + desk + body + '</svg>';
  }

  // ---------- sync: studying members stay visible while the app is closed ----------
  const sync2 = async function () {
    if (!user || !navigator.onLine) return;
    if (typeof LIVE_OFF !== 'undefined' && LIVE_OFF) {   // Supabase saver: no upsert / no select, only bots + my own row on this device
      roomRows = typeof evMix === 'function' ? evMix([]) : [];
      withMe(); roomAt = Date.now(); renderRoom();
      return;
    }
    if (inRoom) {
      const { error } = await sb.from('room_members').upsert({
        user_id: user.id,
        username: $('anon').checked ? 'Anonymous Member' : user.email.split('@')[0],
        is_studying: running && pState === 'study',
        live_seconds: base,
        current_subject: packSubject(),
        last_active: new Date().toISOString()
      }, { onConflict: 'user_id' });
      if (error) { console.error('room', error); if (!window._roomWarned) { window._roomWarned = 1; alert('Could not join the study room: ' + error.message); } }
    }
    const { data, error: selErr } = await sb.from('room_members').select('*');
    window._rd = { raw: (data || []).length, err: selErr ? selErr.message : '' };
    roomRows = (data || []).filter(m => !m.last_active || Date.now() - new Date(m.last_active) < (m.is_studying ? STUDY_STALE : ROOM_STALE_MS));
    if (typeof evMix === 'function') roomRows = evMix(roomRows);   // study companions (bots)
    withMe();
    roomAt = Date.now();
    renderRoom();
  };
  function withMe() {
    if (!user || !(running || base > 0) || roomRows.some(m => m.user_id === user.id)) return;
    roomRows.push({ user_id: user.id, username: $('anon').checked ? 'Anonymous Member' : user.email.split('@')[0],
      is_studying: running && pState === 'study', live_seconds: base, current_subject: packSubject(), last_active: new Date().toISOString() });
  }
  window.syncRoom = async function () {
    try { await sync2(); }
    catch (e) { console.error('library sync', e); try { await origSync(); } catch (e2) {} }
  };

  // ---------- render ----------
  const render2 = function () {
    if (!user) return;
    if (typeof evMix === 'function') roomRows = evMix(roomRows);   // study companions (bots)
    const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
    const secs = m => {
      if (String(m.user_id).startsWith('bot-')) return m.live_seconds || 0;
      if (m.user_id === user.id && (running || base > 0)) return base;
      const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
      return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, STUDY_STALE / 1000) : el) : 0);
    };
    const ds = duelIds();
    if (user) roomRows.forEach(m => { if (m.user_id === user.id) {
      m.username = $('anon').checked ? 'Anonymous Member' : user.email.split('@')[0];
      m.current_subject = packSubject();
    } });
    const rowH = m => {
      const { sub, cls } = unpackSubject(m.current_subject);
      return `<div class="row"><div><i class="fa-solid fa-user-graduate text-blue-400 mr-1"></i> <b>${esc(m.username)}</b>${m.user_id === user.id ? ' (You)' : ''}${duBadge(m.user_id)}${sub ? `<span class="block text-[10px] text-slate-400">${esc(sub)}</span>` : ''}</div>
      <div class="text-right"><div class="font-mono text-sm">${hms(secs(m))}</div>
      <div class="text-[10px]"><span class="px-1.5 py-0.5 rounded ${m.is_studying ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}">${m.is_studying ? 'Studying' : 'Resting'}</span>${cls ? ` <span class="text-emerald-400 font-mono">${esc(cls)}</span>` : ''}</div></div></div>`;
    };
    const libH = m => {
      const { sub } = unpackSubject(m.current_subject), s = secs(m), me = m.user_id === user.id, on = !!m.is_studying, di = duelInfo(m.user_id);
      const tier = !on ? 0 : s >= 36000 ? 3 : s >= 21600 ? 2 : s >= 10800 ? 1 : 0, duel = ds.has(m.user_id);
      return `<div class="lib-cell ${on ? (duel ? 'lib-duel' : 'lib-on') : 'lib-off'} ${tier >= 2 ? 'lib-hot' : ''} ${me ? 'me' : ''}">${deskSVG(on, tier)}
        <span class="lib-name ${on ? 'text-slate-100' : 'text-slate-400'}">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? ' (You)' : ''}</span>
        <span class="lib-time ${on ? 'text-slate-100' : 'text-slate-500'}">${hms(s)}</span>
        ${sub ? `<span class="lib-sub">${esc(sub)}</span>` : ''}
        <span class="lib-pill"><span>${on ? (duel ? 'Duel' : 'Studying') : 'Resting'}</span></span></div>`;
    };
    const body = a => !a.length ? '' : RV() === 'lib'
      ? `<div class="lib-grid">${a.slice().sort((x, y) => (!!y.is_studying - !!x.is_studying) || secs(y) - secs(x)).map(libH).join('')}</div>`
      : a.map(rowH).join('');
    withMe();
    roomViewUI();
    if (!$('roomTab').classList.contains('hidden')) {
      const A = roomRows.filter(m => ds.has(m.user_id)), B = roomRows.filter(m => !ds.has(m.user_id));
      $('roomList').innerHTML = (A.length ? `<div class="text-[11px] font-semibold text-rose-300 mb-1.5">⚔️ In duel</div>` + body(A) + (B.length ? '<div class="border-t-2 border-dashed border-slate-800 my-3"></div>' : '') : '')
        + body(B) || empty('fa-users', 'Nobody is studying right now. Start your timer to join the room.', "tab('timerTab')", 'Go to Timer');
    }
    if (focusActive) $('focusRoom').innerHTML = roomRows.map(m => { const di = duelInfo(m.user_id); return `<div class="flex justify-between items-center text-xs"><span class="truncate mr-2 text-slate-300">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${m.user_id === user.id ? ' (You)' : ''}</span><span class="font-mono ${m.is_studying ? 'text-emerald-400' : 'text-slate-500'}">${hms(secs(m))}</span></div>`; }).join('') || '<p class="text-[11px] text-slate-500">No active members.</p>';
  };
  window.renderRoom = function () {
    try { render2(); }
    catch (e) {
      console.error('library render', e);
      try { origRender(); } catch (e2) {}
      const l = document.getElementById('roomList');
      if (l && !l.querySelector('.rv-err')) l.insertAdjacentHTML('afterbegin', '<div class="rv-err text-[11px] text-red-400 mb-2">Library error: ' + esc(String(e && e.message || e)) + '</div>');
    }
  };

  roomViewUI();
  ['anon', 'anonSub', 'anonCls'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => {
      try { localStorage.setItem('ev_room_anon', $('anon').checked ? '1' : '0'); localStorage.setItem('ev_room_anon_sub', $('anonSub').checked ? '1' : '0'); localStorage.setItem('ev_room_anon_cls', $('anonCls').checked ? '1' : '0'); } catch (e) {}
      renderRoom();
      if (user && (inRoom || running || base > 0)) { inRoom = true; window.syncRoom(); }
    });
  });
})();
