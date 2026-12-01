/* EDUVEX - "Reading Hall": cozy library scene for the Study Room (third view next to Names / Library).
   Load AFTER eduvex-library.js (and eduvex-lang.js). Uses the app's own streak characters. */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  const st = document.createElement('style');
  st.textContent = `
#hallBox{position:relative;border-radius:18px;overflow:hidden;border:1px solid #4a3220;background:#2a1d12;box-shadow:inset 0 0 40px rgba(0,0,0,.45)}
.hall-wall{position:relative;height:70px;background:linear-gradient(#4a3220,#2b1c10);border-bottom:6px solid #1c120a}
.hall-shelf{position:absolute;left:8px;right:8px;bottom:6px;height:34px;display:flex;gap:2px;align-items:flex-end;border-bottom:4px solid #6b4a2b;overflow:hidden}
.hall-shelf i{display:block;width:9px;flex:none;border-radius:2px 2px 0 0;box-shadow:inset -2px 0 rgba(0,0,0,.25)}
.lamp{position:absolute;top:0;width:2px;height:14px;background:#1c120a}
.lamp::after{content:"";position:absolute;top:12px;left:-16px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,130,.95) 0 18%,rgba(255,190,90,.35) 40%,transparent 70%);animation:lampP 3s ease-in-out infinite alternate}
@keyframes lampP{from{opacity:.75}to{opacity:1}}
.hall-floor{padding:12px 10px 18px;background:radial-gradient(ellipse at 50% 30%,rgba(255,200,120,.22),transparent 65%),repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 1px,transparent 1px 30px),linear-gradient(#7a5632,#5a3d27)}
.hall-cap{text-align:center;font-size:11px;font-weight:600;color:#fde8c8;margin-bottom:10px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.hall-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:20px 10px}
.tb{display:flex;flex-direction:column;align-items:stretch}
.seats{display:flex;justify-content:center;gap:4px;margin-bottom:-12px;position:relative;z-index:1}
.seat{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{background:rgba(24,16,9,.8);border:1px solid rgba(255,214,150,.25);border-radius:10px;padding:3px 6px;width:100%;text-align:center;line-height:1.25;min-width:0}
.chip .nm{font-size:11px;font-weight:700;color:#fde8c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font:600 11px ui-monospace,monospace;color:#fbbf24;direction:ltr}
.chip .sb{font-size:9px;color:#c8b08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip .tm{color:#94a3b8}.seat.off .chip .nm{color:#b8a58c}
.seat.me .chip{border-color:#60a5fa;box-shadow:0 0 8px rgba(96,165,250,.45)}
.seat.duel .chip{border-color:#fb7185}
.chw{position:relative;margin-top:3px}
.ch{width:48px;height:48px;object-fit:contain;display:block}
.seat.on .ch{animation:hbob 2.4s ease-in-out infinite}
.seat.on.me .ch{filter:drop-shadow(0 0 6px #60a5fa)}
.seat.on.duel .ch{filter:drop-shadow(0 0 6px #fb7185)}
.seat.off .ch{filter:grayscale(1) brightness(.85);opacity:.6}
@keyframes hbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.fx{position:absolute;top:-4px;right:-8px;font-size:12px;animation:hbob 2s ease-in-out infinite}
.ghost{width:34px;height:34px;margin-top:10px;border:2px dashed rgba(255,226,170,.28);border-radius:50%}
.seat.empty .chip{visibility:hidden}
.desk{height:16px;border-radius:6px;background:linear-gradient(#a16a3a,#7a4d28);border-bottom:4px solid #4a2f18;box-shadow:0 6px 8px rgba(0,0,0,.4);display:flex;justify-content:space-around;align-items:flex-start;padding:0 18px;position:relative;z-index:2}
.desk i{display:block;width:16px;height:6px;margin-top:-4px;border-radius:2px 2px 0 0;box-shadow:inset 0 -2px rgba(0,0,0,.25)}
.hall-empty{text-align:center;font-size:11px;color:#e7d3b0;margin-top:12px;opacity:.85}`;
  document.head.appendChild(st);

  // third button next to Names / Library
  const tg = document.querySelector('#roomTab .rv-tg');
  if (tg && !document.getElementById('rvHall')) {
    const b = document.createElement('button'); b.id = 'rvHall'; b.className = 'rv-b';
    b.setAttribute('onclick', 'setHall()'); tg.appendChild(b);
  }
  window.setHall = function () { localStorage.setItem(VKEY, 'hall'); renderRoom(); };

  const rl = document.getElementById('roomList');
  let box = document.getElementById('hallBox');
  if (rl && !box) { box = document.createElement('div'); box.id = 'hallBox'; box.style.display = 'none'; rl.parentNode.insertBefore(box, rl); }

  const COL = ['#9a3412', '#1e40af', '#166534', '#7c2d12', '#6b21a8', '#854d0e', '#0f766e'];
  const shelf = Array.from({ length: 48 }, (_, i) => `<i style="height:${16 + (i * 7) % 15}px;background:${COL[i % 7]}"></i>`).join('');

  function secs(m) {
    if (m.user_id === user.id && (running || base > 0)) return base;
    const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
    const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
    return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, PRES_EVERY + PRES_GRACE) : el) : 0);
  }
  const lvl = m => {
    const e = (typeof lbData !== 'undefined' && lbData || []).find(x => x.user_id === m.user_id);
    const n = m.user_id === user.id ? fireState().cur : e ? +e.streak || 0 : 1;
    return levelOf(Math.max(1, n));
  };

  const prev = window.renderRoom;
  window.renderRoom = function () {
    prev();
    try { hall(); } catch (e) { console.error('hall', e); }
  };

  function hall() {
    if (!box) return;
    const cur = view(), on = cur === 'hall';
    box.style.display = on ? '' : 'none'; if (rl) rl.style.display = on ? 'none' : '';
    ['List', 'Lib', 'Hall'].forEach(k => { const b = document.getElementById('rv' + k); if (b) b.classList.toggle('on', cur === k.toLowerCase()); });
    const hb = document.getElementById('rvHall'); if (hb) hb.innerHTML = '<i class="fa-solid fa-building-columns"></i> ' + (fa() ? 'سالن' : 'Hall');
    if (!on || !user || document.getElementById('roomTab').classList.contains('hidden')) return;

    const rows = roomRows.slice().sort((a, b) => (!!b.is_studying - !!a.is_studying) || secs(b) - secs(a));
    const ds = duelIds();
    const sig = (fa() ? 'f' : 'e') + rows.map(m => [m.user_id, m.is_studying ? 1 : 0, m.username, m.current_subject, lvl(m), ds.has(m.user_id) ? 1 : 0, secs(m) >= 10800 ? 1 : 0, !!duelInfo(m.user_id) && duelInfo(m.user_id).lead ? 1 : 0].join(',')).join('|');
    if (box._sig !== sig) {
      box._sig = sig;
      const seat = m => {
        if (!m) return '<div class="seat empty"><div class="chip">.</div><div class="ghost"></div></div>';
        const onS = !!m.is_studying, me = m.user_id === user.id, di = duelInfo(m.user_id), s = secs(m), sub = unpackSubject(m.current_subject).sub;
        return `<div class="seat ${onS ? 'on' : 'off'} ${ds.has(m.user_id) ? 'duel' : ''} ${me ? 'me' : ''}">
          <div class="chip"><div class="nm">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? (fa() ? ' (تو)' : ' (You)') : ''}</div><div class="tm" data-uid="${esc(m.user_id)}">${hms(s)}</div>${sub ? `<div class="sb">${esc(sub)}</div>` : ''}</div>
          <div class="chw"><img class="ch" src="${SIMG[lvl(m)]}" alt="">${onS ? (s >= 10800 ? '<span class="fx">✨</span>' : '') : '<span class="fx">💤</span>'}</div></div>`;
      };
      const n = Math.max(2, Math.ceil(rows.length / 2));
      let tables = '';
      for (let i = 0; i < n; i++) tables += `<div class="tb"><div class="seats">${seat(rows[2 * i])}${seat(rows[2 * i + 1])}</div><div class="desk"><i style="background:${COL[(i * 3) % 7]}"></i><i style="background:${COL[(i * 3 + 2) % 7]}"></i></div></div>`;
      const studying = rows.filter(m => m.is_studying).length;
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf">${shelf}</div><span class="lamp" style="left:22%"></span><span class="lamp" style="left:78%"></span></div>
        <div class="hall-floor"><div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Reading Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-grid">${tables}</div>${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}</div>`;
    }
    box.querySelectorAll('.tm[data-uid]').forEach(el => {
      const m = roomRows.find(x => x.user_id === el.dataset.uid);
      if (m) { const t = hms(secs(m)); if (el.textContent !== t) el.textContent = t; }
    });
  }
  hall();
})();
/* EDUVEX - "Reading Hall": cozy library scene for the Study Room (third view next to Names / Library).
   Load AFTER eduvex-library.js (and eduvex-lang.js). Uses the app's own streak characters. */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  const st = document.createElement('style');
  st.textContent = `
#hallBox{position:relative;border-radius:18px;overflow:hidden;border:1px solid #4a3220;background:#2a1d12;box-shadow:inset 0 0 40px rgba(0,0,0,.45)}
.hall-wall{position:relative;height:70px;background:linear-gradient(#4a3220,#2b1c10);border-bottom:6px solid #1c120a}
.hall-shelf{position:absolute;left:8px;right:8px;bottom:6px;height:34px;display:flex;gap:2px;align-items:flex-end;border-bottom:4px solid #6b4a2b;overflow:hidden}
.hall-shelf i{display:block;width:9px;flex:none;border-radius:2px 2px 0 0;box-shadow:inset -2px 0 rgba(0,0,0,.25)}
.lamp{position:absolute;top:0;width:2px;height:14px;background:#1c120a}
.lamp::after{content:"";position:absolute;top:12px;left:-16px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,130,.95) 0 18%,rgba(255,190,90,.35) 40%,transparent 70%);animation:lampP 3s ease-in-out infinite alternate}
@keyframes lampP{from{opacity:.75}to{opacity:1}}
.hall-floor{padding:12px 10px 18px;background:radial-gradient(ellipse at 50% 30%,rgba(255,200,120,.22),transparent 65%),repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 1px,transparent 1px 30px),linear-gradient(#7a5632,#5a3d27)}
.hall-cap{text-align:center;font-size:11px;font-weight:600;color:#fde8c8;margin-bottom:10px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.hall-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:20px 10px}
.tb{display:flex;flex-direction:column;align-items:stretch}
.seats{display:flex;justify-content:center;gap:4px;margin-bottom:-12px;position:relative;z-index:1}
.seat{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{background:rgba(24,16,9,.8);border:1px solid rgba(255,214,150,.25);border-radius:10px;padding:3px 6px;width:100%;text-align:center;line-height:1.25;min-width:0}
.chip .nm{font-size:11px;font-weight:700;color:#fde8c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font:600 11px ui-monospace,monospace;color:#fbbf24;direction:ltr}
.chip .sb{font-size:9px;color:#c8b08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip .tm{color:#94a3b8}.seat.off .chip .nm{color:#b8a58c}
.seat.me .chip{border-color:#60a5fa;box-shadow:0 0 8px rgba(96,165,250,.45)}
.seat.duel .chip{border-color:#fb7185}
.chw{position:relative;margin-top:3px}
.ch{width:48px;height:48px;object-fit:contain;display:block}
.seat.on .ch{animation:hbob 2.4s ease-in-out infinite}
.seat.on.me .ch{filter:drop-shadow(0 0 6px #60a5fa)}
.seat.on.duel .ch{filter:drop-shadow(0 0 6px #fb7185)}
.seat.off .ch{filter:grayscale(1) brightness(.85);opacity:.6}
@keyframes hbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.fx{position:absolute;top:-4px;right:-8px;font-size:12px;animation:hbob 2s ease-in-out infinite}
.ghost{width:34px;height:34px;margin-top:10px;border:2px dashed rgba(255,226,170,.28);border-radius:50%}
.seat.empty .chip{visibility:hidden}
.desk{height:16px;border-radius:6px;background:linear-gradient(#a16a3a,#7a4d28);border-bottom:4px solid #4a2f18;box-shadow:0 6px 8px rgba(0,0,0,.4);display:flex;justify-content:space-around;align-items:flex-start;padding:0 18px;position:relative;z-index:2}
.desk i{display:block;width:16px;height:6px;margin-top:-4px;border-radius:2px 2px 0 0;box-shadow:inset 0 -2px rgba(0,0,0,.25)}
.hall-empty{text-align:center;font-size:11px;color:#e7d3b0;margin-top:12px;opacity:.85}`;
  document.head.appendChild(st);

  // third button next to Names / Library
  const tg = document.querySelector('#roomTab .rv-tg');
  if (tg && !document.getElementById('rvHall')) {
    const b = document.createElement('button'); b.id = 'rvHall'; b.className = 'rv-b';
    b.setAttribute('onclick', 'setHall()'); tg.appendChild(b);
  }
  window.setHall = function () { localStorage.setItem(VKEY, 'hall'); renderRoom(); };

  const rl = document.getElementById('roomList');
  let box = document.getElementById('hallBox');
  if (rl && !box) { box = document.createElement('div'); box.id = 'hallBox'; box.style.display = 'none'; rl.parentNode.insertBefore(box, rl); }

  const COL = ['#9a3412', '#1e40af', '#166534', '#7c2d12', '#6b21a8', '#854d0e', '#0f766e'];
  const shelf = Array.from({ length: 48 }, (_, i) => `<i style="height:${16 + (i * 7) % 15}px;background:${COL[i % 7]}"></i>`).join('');

  function secs(m) {
    if (m.user_id === user.id && (running || base > 0)) return base;
    const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
    const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
    return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, PRES_EVERY + PRES_GRACE) : el) : 0);
  }
  const lvl = m => {
    const e = (typeof lbData !== 'undefined' && lbData || []).find(x => x.user_id === m.user_id);
    const n = m.user_id === user.id ? fireState().cur : e ? +e.streak || 0 : 1;
    return levelOf(Math.max(1, n));
  };

  const prev = window.renderRoom;
  window.renderRoom = function () {
    prev();
    try { hall(); } catch (e) { console.error('hall', e); }
  };

  function hall() {
    if (!box) return;
    const cur = view(), on = cur === 'hall';
    box.style.display = on ? '' : 'none'; if (rl) rl.style.display = on ? 'none' : '';
    ['List', 'Lib', 'Hall'].forEach(k => { const b = document.getElementById('rv' + k); if (b) b.classList.toggle('on', cur === k.toLowerCase()); });
    const hb = document.getElementById('rvHall'); if (hb) hb.innerHTML = '<i class="fa-solid fa-building-columns"></i> ' + (fa() ? 'سالن' : 'Hall');
    if (!on || !user || document.getElementById('roomTab').classList.contains('hidden')) return;

    const rows = roomRows.slice().sort((a, b) => (!!b.is_studying - !!a.is_studying) || secs(b) - secs(a));
    const ds = duelIds();
    const sig = (fa() ? 'f' : 'e') + rows.map(m => [m.user_id, m.is_studying ? 1 : 0, m.username, m.current_subject, lvl(m), ds.has(m.user_id) ? 1 : 0, secs(m) >= 10800 ? 1 : 0, !!duelInfo(m.user_id) && duelInfo(m.user_id).lead ? 1 : 0].join(',')).join('|');
    if (box._sig !== sig) {
      box._sig = sig;
      const seat = m => {
        if (!m) return '<div class="seat empty"><div class="chip">.</div><div class="ghost"></div></div>';
        const onS = !!m.is_studying, me = m.user_id === user.id, di = duelInfo(m.user_id), s = secs(m), sub = unpackSubject(m.current_subject).sub;
        return `<div class="seat ${onS ? 'on' : 'off'} ${ds.has(m.user_id) ? 'duel' : ''} ${me ? 'me' : ''}">
          <div class="chip"><div class="nm">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? (fa() ? ' (تو)' : ' (You)') : ''}</div><div class="tm" data-uid="${esc(m.user_id)}">${hms(s)}</div>${sub ? `<div class="sb">${esc(sub)}</div>` : ''}</div>
          <div class="chw"><img class="ch" src="${SIMG[lvl(m)]}" alt="">${onS ? (s >= 10800 ? '<span class="fx">✨</span>' : '') : '<span class="fx">💤</span>'}</div></div>`;
      };
      const n = Math.max(2, Math.ceil(rows.length / 2));
      let tables = '';
      for (let i = 0; i < n; i++) tables += `<div class="tb"><div class="seats">${seat(rows[2 * i])}${seat(rows[2 * i + 1])}</div><div class="desk"><i style="background:${COL[(i * 3) % 7]}"></i><i style="background:${COL[(i * 3 + 2) % 7]}"></i></div></div>`;
      const studying = rows.filter(m => m.is_studying).length;
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf">${shelf}</div><span class="lamp" style="left:22%"></span><span class="lamp" style="left:78%"></span></div>
        <div class="hall-floor"><div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Reading Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-grid">${tables}</div>${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}</div>`;
    }
    box.querySelectorAll('.tm[data-uid]').forEach(el => {
      const m = roomRows.find(x => x.user_id === el.dataset.uid);
      if (m) { const t = hms(secs(m)); if (el.textContent !== t) el.textContent = t; }
    });
  }
  hall();
})();
/* EDUVEX - "Reading Hall": cozy library scene for the Study Room (third view next to Names / Library).
   Load AFTER eduvex-library.js (and eduvex-lang.js). Uses the app's own streak characters. */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  const st = document.createElement('style');
  st.textContent = `
#hallBox{position:relative;border-radius:18px;overflow:hidden;border:1px solid #4a3220;background:#2a1d12;box-shadow:inset 0 0 40px rgba(0,0,0,.45)}
.hall-wall{position:relative;height:70px;background:linear-gradient(#4a3220,#2b1c10);border-bottom:6px solid #1c120a}
.hall-shelf{position:absolute;left:8px;right:8px;bottom:6px;height:34px;display:flex;gap:2px;align-items:flex-end;border-bottom:4px solid #6b4a2b;overflow:hidden}
.hall-shelf i{display:block;width:9px;flex:none;border-radius:2px 2px 0 0;box-shadow:inset -2px 0 rgba(0,0,0,.25)}
.lamp{position:absolute;top:0;width:2px;height:14px;background:#1c120a}
.lamp::after{content:"";position:absolute;top:12px;left:-16px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,130,.95) 0 18%,rgba(255,190,90,.35) 40%,transparent 70%);animation:lampP 3s ease-in-out infinite alternate}
@keyframes lampP{from{opacity:.75}to{opacity:1}}
.hall-floor{padding:12px 10px 18px;background:radial-gradient(ellipse at 50% 30%,rgba(255,200,120,.22),transparent 65%),repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 1px,transparent 1px 30px),linear-gradient(#7a5632,#5a3d27)}
.hall-cap{text-align:center;font-size:11px;font-weight:600;color:#fde8c8;margin-bottom:10px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.hall-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:20px 10px}
.tb{display:flex;flex-direction:column;align-items:stretch}
.seats{display:flex;justify-content:center;gap:4px;margin-bottom:-12px;position:relative;z-index:1}
.seat{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{background:rgba(24,16,9,.8);border:1px solid rgba(255,214,150,.25);border-radius:10px;padding:3px 6px;width:100%;text-align:center;line-height:1.25;min-width:0}
.chip .nm{font-size:11px;font-weight:700;color:#fde8c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font:600 11px ui-monospace,monospace;color:#fbbf24;direction:ltr}
.chip .sb{font-size:9px;color:#c8b08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip .tm{color:#94a3b8}.seat.off .chip .nm{color:#b8a58c}
.seat.me .chip{border-color:#60a5fa;box-shadow:0 0 8px rgba(96,165,250,.45)}
.seat.duel .chip{border-color:#fb7185}
.chw{position:relative;margin-top:3px}
.ch{width:48px;height:48px;object-fit:contain;display:block}
.seat.on .ch{animation:hbob 2.4s ease-in-out infinite}
.seat.on.me .ch{filter:drop-shadow(0 0 6px #60a5fa)}
.seat.on.duel .ch{filter:drop-shadow(0 0 6px #fb7185)}
.seat.off .ch{filter:grayscale(1) brightness(.85);opacity:.6}
@keyframes hbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.fx{position:absolute;top:-4px;right:-8px;font-size:12px;animation:hbob 2s ease-in-out infinite}
.ghost{width:34px;height:34px;margin-top:10px;border:2px dashed rgba(255,226,170,.28);border-radius:50%}
.seat.empty .chip{visibility:hidden}
.desk{height:16px;border-radius:6px;background:linear-gradient(#a16a3a,#7a4d28);border-bottom:4px solid #4a2f18;box-shadow:0 6px 8px rgba(0,0,0,.4);display:flex;justify-content:space-around;align-items:flex-start;padding:0 18px;position:relative;z-index:2}
.desk i{display:block;width:16px;height:6px;margin-top:-4px;border-radius:2px 2px 0 0;box-shadow:inset 0 -2px rgba(0,0,0,.25)}
.hall-empty{text-align:center;font-size:11px;color:#e7d3b0;margin-top:12px;opacity:.85}`;
  document.head.appendChild(st);

  // third button next to Names / Library
  const tg = document.querySelector('#roomTab .rv-tg');
  if (tg && !document.getElementById('rvHall')) {
    const b = document.createElement('button'); b.id = 'rvHall'; b.className = 'rv-b';
    b.setAttribute('onclick', 'setHall()'); tg.appendChild(b);
  }
  window.setHall = function () { localStorage.setItem(VKEY, 'hall'); renderRoom(); };

  const rl = document.getElementById('roomList');
  let box = document.getElementById('hallBox');
  if (rl && !box) { box = document.createElement('div'); box.id = 'hallBox'; box.style.display = 'none'; rl.parentNode.insertBefore(box, rl); }

  const COL = ['#9a3412', '#1e40af', '#166534', '#7c2d12', '#6b21a8', '#854d0e', '#0f766e'];
  const shelf = Array.from({ length: 48 }, (_, i) => `<i style="height:${16 + (i * 7) % 15}px;background:${COL[i % 7]}"></i>`).join('');

  function secs(m) {
    if (m.user_id === user.id && (running || base > 0)) return base;
    const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
    const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
    return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, PRES_EVERY + PRES_GRACE) : el) : 0);
  }
  const lvl = m => {
    const e = (typeof lbData !== 'undefined' && lbData || []).find(x => x.user_id === m.user_id);
    const n = m.user_id === user.id ? fireState().cur : e ? +e.streak || 0 : 1;
    return levelOf(Math.max(1, n));
  };

  const prev = window.renderRoom;
  window.renderRoom = function () {
    prev();
    try { hall(); } catch (e) { console.error('hall', e); }
  };

  function hall() {
    if (!box) return;
    const cur = view(), on = cur === 'hall';
    box.style.display = on ? '' : 'none'; if (rl) rl.style.display = on ? 'none' : '';
    ['List', 'Lib', 'Hall'].forEach(k => { const b = document.getElementById('rv' + k); if (b) b.classList.toggle('on', cur === k.toLowerCase()); });
    const hb = document.getElementById('rvHall'); if (hb) hb.innerHTML = '<i class="fa-solid fa-building-columns"></i> ' + (fa() ? ' سالن مطالعه' : 'Hall');
    if (!on || !user || document.getElementById('roomTab').classList.contains('hidden')) return;

    const rows = roomRows.slice().sort((a, b) => (!!b.is_studying - !!a.is_studying) || secs(b) - secs(a));
    const ds = duelIds();
    const sig = (fa() ? 'f' : 'e') + rows.map(m => [m.user_id, m.is_studying ? 1 : 0, m.username, m.current_subject, lvl(m), ds.has(m.user_id) ? 1 : 0, secs(m) >= 10800 ? 1 : 0, !!duelInfo(m.user_id) && duelInfo(m.user_id).lead ? 1 : 0].join(',')).join('|');
    if (box._sig !== sig) {
      box._sig = sig;
      const seat = m => {
        if (!m) return '<div class="seat empty"><div class="chip">.</div><div class="ghost"></div></div>';
        const onS = !!m.is_studying, me = m.user_id === user.id, di = duelInfo(m.user_id), s = secs(m), sub = unpackSubject(m.current_subject).sub;
        return `<div class="seat ${onS ? 'on' : 'off'} ${ds.has(m.user_id) ? 'duel' : ''} ${me ? 'me' : ''}">
          <div class="chip"><div class="nm">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? (fa() ? ' (تو)' : ' (You)') : ''}</div><div class="tm" data-uid="${esc(m.user_id)}">${hms(s)}</div>${sub ? `<div class="sb">${esc(sub)}</div>` : ''}</div>
          <div class="chw"><img class="ch" src="${SIMG[lvl(m)]}" alt="">${onS ? (s >= 10800 ? '<span class="fx">✨</span>' : '') : '<span class="fx">💤</span>'}</div></div>`;
      };
      const n = Math.max(2, Math.ceil(rows.length / 2));
      let tables = '';
      for (let i = 0; i < n; i++) tables += `<div class="tb"><div class="seats">${seat(rows[2 * i])}${seat(rows[2 * i + 1])}</div><div class="desk"><i style="background:${COL[(i * 3) % 7]}"></i><i style="background:${COL[(i * 3 + 2) % 7]}"></i></div></div>`;
      const studying = rows.filter(m => m.is_studying).length;
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf">${shelf}</div><span class="lamp" style="left:22%"></span><span class="lamp" style="left:78%"></span></div>
        <div class="hall-floor"><div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Reading Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-grid">${tables}</div>${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}</div>`;
    }
    box.querySelectorAll('.tm[data-uid]').forEach(el => {
      const m = roomRows.find(x => x.user_id === el.dataset.uid);
      if (m) { const t = hms(secs(m)); if (el.textContent !== t) el.textContent = t; }
    });
  }
  hall();
})();
/* EDUVEX - "Reading Hall": cozy library scene for the Study Room (third view next to Names / Library).
   Load AFTER eduvex-library.js (and eduvex-lang.js). Uses the app's own streak characters. */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  const st = document.createElement('style');
  st.textContent = `
#hallBox{position:relative;border-radius:18px;overflow:hidden;border:1px solid #4a3220;background:#2a1d12;box-shadow:inset 0 0 40px rgba(0,0,0,.45)}
.hall-wall{position:relative;height:70px;background:linear-gradient(#4a3220,#2b1c10);border-bottom:6px solid #1c120a}
.hall-shelf{position:absolute;left:8px;right:8px;bottom:6px;height:34px;display:flex;gap:2px;align-items:flex-end;border-bottom:4px solid #6b4a2b;overflow:hidden}
.hall-shelf i{display:block;width:9px;flex:none;border-radius:2px 2px 0 0;box-shadow:inset -2px 0 rgba(0,0,0,.25)}
.lamp{position:absolute;top:0;width:2px;height:14px;background:#1c120a}
.lamp::after{content:"";position:absolute;top:12px;left:-16px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,130,.95) 0 18%,rgba(255,190,90,.35) 40%,transparent 70%);animation:lampP 3s ease-in-out infinite alternate}
@keyframes lampP{from{opacity:.75}to{opacity:1}}
.hall-floor{padding:12px 10px 18px;background:radial-gradient(ellipse at 50% 30%,rgba(255,200,120,.22),transparent 65%),repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 1px,transparent 1px 30px),linear-gradient(#7a5632,#5a3d27)}
.hall-cap{text-align:center;font-size:11px;font-weight:600;color:#fde8c8;margin-bottom:10px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.hall-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:20px 10px}
.tb{display:flex;flex-direction:column;align-items:stretch}
.seats{display:flex;justify-content:center;gap:4px;margin-bottom:-12px;position:relative;z-index:1}
.seat{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{background:rgba(24,16,9,.8);border:1px solid rgba(255,214,150,.25);border-radius:10px;padding:3px 6px;width:100%;text-align:center;line-height:1.25;min-width:0}
.chip .nm{font-size:11px;font-weight:700;color:#fde8c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font:600 11px ui-monospace,monospace;color:#fbbf24;direction:ltr}
.chip .sb{font-size:9px;color:#c8b08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip .tm{color:#94a3b8}.seat.off .chip .nm{color:#b8a58c}
.seat.me .chip{border-color:#60a5fa;box-shadow:0 0 8px rgba(96,165,250,.45)}
.seat.duel .chip{border-color:#fb7185}
.chw{position:relative;margin-top:3px}
.ch{width:48px;height:48px;object-fit:contain;display:block}
.seat.on .ch{animation:hbob 2.4s ease-in-out infinite}
.seat.on.me .ch{filter:drop-shadow(0 0 6px #60a5fa)}
.seat.on.duel .ch{filter:drop-shadow(0 0 6px #fb7185)}
.seat.off .ch{filter:grayscale(1) brightness(.85);opacity:.6}
@keyframes hbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.fx{position:absolute;top:-4px;right:-8px;font-size:12px;animation:hbob 2s ease-in-out infinite}
.ghost{width:34px;height:34px;margin-top:10px;border:2px dashed rgba(255,226,170,.28);border-radius:50%}
.seat.empty .chip{visibility:hidden}
.desk{height:16px;border-radius:6px;background:linear-gradient(#a16a3a,#7a4d28);border-bottom:4px solid #4a2f18;box-shadow:0 6px 8px rgba(0,0,0,.4);display:flex;justify-content:space-around;align-items:flex-start;padding:0 18px;position:relative;z-index:2}
.desk i{display:block;width:16px;height:6px;margin-top:-4px;border-radius:2px 2px 0 0;box-shadow:inset 0 -2px rgba(0,0,0,.25)}
.hall-empty{text-align:center;font-size:11px;color:#e7d3b0;margin-top:12px;opacity:.85}`;
  document.head.appendChild(st);

  // third button next to Names / Library
  const tg = document.querySelector('#roomTab .rv-tg');
  if (tg && !document.getElementById('rvHall')) {
    const b = document.createElement('button'); b.id = 'rvHall'; b.className = 'rv-b';
    b.setAttribute('onclick', 'setHall()'); tg.appendChild(b);
  }
  window.setHall = function () { localStorage.setItem(VKEY, 'hall'); renderRoom(); };

  const rl = document.getElementById('roomList');
  let box = document.getElementById('hallBox');
  if (rl && !box) { box = document.createElement('div'); box.id = 'hallBox'; box.style.display = 'none'; rl.parentNode.insertBefore(box, rl); }

  const COL = ['#9a3412', '#1e40af', '#166534', '#7c2d12', '#6b21a8', '#854d0e', '#0f766e'];
  const shelf = Array.from({ length: 48 }, (_, i) => `<i style="height:${16 + (i * 7) % 15}px;background:${COL[i % 7]}"></i>`).join('');

  function secs(m) {
    if (m.user_id === user.id && (running || base > 0)) return base;
    const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
    const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
    return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, PRES_EVERY + PRES_GRACE) : el) : 0);
  }
  const lvl = m => {
    const e = (typeof lbData !== 'undefined' && lbData || []).find(x => x.user_id === m.user_id);
    const n = m.user_id === user.id ? fireState().cur : e ? +e.streak || 0 : 1;
    return levelOf(Math.max(1, n));
  };

  const prev = window.renderRoom;
  window.renderRoom = function () {
    prev();
    try { hall(); } catch (e) { console.error('hall', e); }
  };

  function hall() {
    if (!box) return;
    const cur = view(), on = cur === 'hall';
    box.style.display = on ? '' : 'none'; if (rl) rl.style.display = on ? 'none' : '';
    ['List', 'Lib', 'Hall'].forEach(k => { const b = document.getElementById('rv' + k); if (b) b.classList.toggle('on', cur === k.toLowerCase()); });
    const hb = document.getElementById('rvHall'); if (hb) hb.innerHTML = '<i class="fa-solid fa-building-columns"></i> ' + (fa() ? 'سالن' : 'Hall');
    if (!on || !user || document.getElementById('roomTab').classList.contains('hidden')) return;

    const rows = roomRows.slice().sort((a, b) => (!!b.is_studying - !!a.is_studying) || secs(b) - secs(a));
    const ds = duelIds();
    const sig = (fa() ? 'f' : 'e') + rows.map(m => [m.user_id, m.is_studying ? 1 : 0, m.username, m.current_subject, lvl(m), ds.has(m.user_id) ? 1 : 0, secs(m) >= 10800 ? 1 : 0, !!duelInfo(m.user_id) && duelInfo(m.user_id).lead ? 1 : 0].join(',')).join('|');
    if (box._sig !== sig) {
      box._sig = sig;
      const seat = m => {
        if (!m) return '<div class="seat empty"><div class="chip">.</div><div class="ghost"></div></div>';
        const onS = !!m.is_studying, me = m.user_id === user.id, di = duelInfo(m.user_id), s = secs(m), sub = unpackSubject(m.current_subject).sub;
        return `<div class="seat ${onS ? 'on' : 'off'} ${ds.has(m.user_id) ? 'duel' : ''} ${me ? 'me' : ''}">
          <div class="chip"><div class="nm">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? (fa() ? ' (تو)' : ' (You)') : ''}</div><div class="tm" data-uid="${esc(m.user_id)}">${hms(s)}</div>${sub ? `<div class="sb">${esc(sub)}</div>` : ''}</div>
          <div class="chw"><img class="ch" src="${SIMG[lvl(m)]}" alt="">${onS ? (s >= 10800 ? '<span class="fx">✨</span>' : '') : '<span class="fx">💤</span>'}</div></div>`;
      };
      const n = Math.max(2, Math.ceil(rows.length / 2));
      let tables = '';
      for (let i = 0; i < n; i++) tables += `<div class="tb"><div class="seats">${seat(rows[2 * i])}${seat(rows[2 * i + 1])}</div><div class="desk"><i style="background:${COL[(i * 3) % 7]}"></i><i style="background:${COL[(i * 3 + 2) % 7]}"></i></div></div>`;
      const studying = rows.filter(m => m.is_studying).length;
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf">${shelf}</div><span class="lamp" style="left:22%"></span><span class="lamp" style="left:78%"></span></div>
        <div class="hall-floor"><div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Reading Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-grid">${tables}</div>${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}</div>`;
    }
    box.querySelectorAll('.tm[data-uid]').forEach(el => {
      const m = roomRows.find(x => x.user_id === el.dataset.uid);
      if (m) { const t = hms(secs(m)); if (el.textContent !== t) el.textContent = t; }
    });
  }
  hall();
})();
