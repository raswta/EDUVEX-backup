/* EDUVEX - Pixel "Reading Hall" for the Study Room (third view next to Names / Library).
   Load AFTER eduvex-library.js (and eduvex-lang.js). Uses the app's own streak characters, pixelated. */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  // ---------- pixel sprite helpers ----------
  const svgUrl = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${body}</svg>`)}")`;
  const sp = (rows, pal) => svgUrl(rows[0].length, rows.length, rows.map((s, y) => [...s].map((c, x) => pal[c] ? `<rect x='${x}' y='${y}' width='1' height='1' fill='${pal[c]}'/>` : '').join('')).join(''));
  const COL = ['#8a3320', '#24467d', '#2f6b38', '#a07a2a', '#5a3780', '#97571f', '#206b65'];

  const FLOOR = (() => {
    let r = '';
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const d = Math.abs(x - 7.5) + Math.abs(y - 7.5), dc = Math.min(x, 15 - x) + Math.min(y, 15 - y);
      const c = d <= 1.5 ? '#8a6a2a' : d <= 3.5 ? '#16264d' : d <= 4.5 ? '#8c7a52' : d <= 6.5 ? (d > 5.5 && (x + y) % 2 === 0 ? '#4a0e13' : '#5e1219') : d <= 7.5 ? '#8c7a52' : dc <= 1 ? '#2c4a8a' : '#16264d';
      r += `<rect x='${x}' y='${y}' width='1' height='1' fill='${c}'/>`;
    }
    return svgUrl(16, 16, r);
  })();
  const WALL = sp(Array.from({ length: 16 }, (_, y) => y === 15 ? 'd'.repeat(16) : 'd' + (y === 3 ? 'wwwwwwwwwlwwwww' : y === 10 ? 'wwwlwwwwwwwwwww' : 'w'.repeat(15))),
    { d: '#0c1630', w: '#122450', l: '#183066' });
  const SHELF = (() => {
    let r = '', x = 0, i = 0;
    while (x < 48) {
      let w = 2 + (i % 3 === 0 ? 1 : 0); if (x + w > 48) w = 48 - x;
      const h = 8 + (i * 5) % 7, c = COL[i % 7];
      r += `<rect x='${x}' y='${14 - h}' width='${w}' height='${h}' fill='${c}'/><rect x='${x}' y='${14 - h}' width='1' height='${h}' fill='white' fill-opacity='.25'/>`;
      x += w; i++;
    }
    return svgUrl(48, 16, r + `<rect y='14' width='48' height='2' fill='#2a170b'/>`);
  })();
  const PLANT = sp(['..g..g..', '.ggggg..', 'gggggggg', '.gggggg.', '..gggg..', '...gg...', '..pppp..', '..pppp..', '...pp...'], { g: '#2f6b38', p: '#b5651d' });
  const CAT = (() => {
    const fr = (dx, alt) => {
      const R = (x, y, w, h, c) => `<rect x='${x + dx}' y='${y}' width='${w}' height='${h}' fill='${c}'/>`, o = '#c97a30', d = '#8f4a16', w = '#e6d6bd', k = '#1a1008';
      return R(3, 4, 9, 5, o) + R(4, 8, 7, 1, w) + R(5, 4, 1, 2, d) + R(7, 4, 1, 3, d) + R(9, 4, 1, 2, d) +
        R(10, 1, 6, 6, o) + R(10, 0, 2, 2, o) + R(14, 0, 2, 2, o) + R(11, 1, 1, 1, '#f4a6b0') + R(14, 1, 1, 1, '#f4a6b0') +
        R(12, 3, 1, 1, k) + R(14, 3, 1, 1, k) + R(15, 4, 1, 1, '#f4a6b0') + R(13, 5, 3, 1, w) + R(11, 2, 4, 1, d) +
        R(2, 6, 2, 2, o) + R(1, 4, 2, 3, o) + R(0, alt ? 1 : 2, 2, 3, o) + R(0, alt ? 1 : 2, 2, 1, d) +
        (alt ? R(4, 9, 2, 1, o) + R(10, 9, 2, 2, o) + R(7, 9, 2, 2, o) + R(12, 9, 2, 1, o) + R(10, 10, 2, 1, w) + R(7, 10, 2, 1, w)
             : R(4, 9, 2, 2, o) + R(12, 9, 2, 2, o) + R(7, 9, 2, 1, o) + R(10, 9, 2, 1, o) + R(4, 10, 2, 1, w) + R(12, 10, 2, 1, w));
    };
    return svgUrl(32, 11, fr(0, false) + fr(16, true));
  })();
  const LAMP = sp(['...k...', '..kkk..', '.yyyyy.', 'yyyyyyy', '.yyyyy.'], { k: '#2a170b', y: '#c9a040' });
  const BOOK = sp(['kkkkkkkkkkkk', 'kwwwwwkwwwwk', 'kwtwtwkwtwwk', 'kwwwwwkwwwwk', 'kwtwwwkwwtwk', 'kkkkkkkkkkkk'], { k: '#3b2412', w: '#f4e8c8', t: '#9a8a6a' });
  const winSvg = night => svgUrl(14, 12,
    `<rect width='14' height='12' fill='#3b2412'/><rect x='1' y='1' width='12' height='10' fill='${night ? '#14213d' : '#4f86ad'}'/>` +
    (night ? `<rect x='3' y='3' width='1' height='1' fill='#fff'/><rect x='9' y='7' width='1' height='1' fill='#fff'/><rect x='4' y='8' width='1' height='1' fill='#cfd8ff'/><rect x='10' y='2' width='2' height='2' fill='#f5f0c8'/>`
      : `<rect x='2' y='2' width='3' height='1' fill='#fff'/><rect x='3' y='1' width='2' height='1' fill='#fff'/><rect x='10' y='2' width='2' height='2' fill='#ffd54a'/>`) +
    `<rect x='6' y='1' width='2' height='10' fill='#3b2412'/><rect x='1' y='5' width='12' height='2' fill='#3b2412'/>`);

  const st = document.createElement('style');
  st.textContent = `
#hallBox{filter:brightness(.88) saturate(.9);position:relative;overflow:hidden;border:4px solid #080f22;box-shadow:0 0 0 4px #1a2e5e;background:#16264d;image-rendering:pixelated;font-family:'Pixelify Sans',Vazirmatn,Tahoma,monospace}
.hall-wall{position:relative;height:80px;background:var(--wall);background-size:64px 64px;image-rendering:pixelated;border-bottom:8px solid #080f22}
.hall-shelf{position:absolute;left:0;right:0;bottom:0;height:64px;background:var(--shelf) repeat-x;background-size:auto 64px;image-rendering:pixelated}
.hall-win{position:absolute;top:8px;left:50%;width:56px;height:48px;margin-left:-28px;background:var(--win) no-repeat center/100% 100%;image-rendering:pixelated}
.lamp{position:absolute;top:0;width:28px;height:36px;background:var(--lamp) no-repeat center bottom/28px 20px,linear-gradient(#2a170b,#2a170b) no-repeat center top/2px 16px;image-rendering:pixelated;animation:lampf 5s steps(1) infinite}
@keyframes lampf{0%{filter:brightness(1)}88%{filter:brightness(.8)}92%{filter:brightness(1)}}
.hall-floor{position:relative;overflow:hidden;padding:18px 16px 46px;box-shadow:inset 0 0 0 4px #8c7a52,inset 0 0 0 8px #4a0e13,inset 0 0 0 12px #16264d;background:var(--floor);background-size:64px 64px;image-rendering:pixelated}
.hall-floor::before{display:none}
.hall-cap{position:relative;text-align:center;font-size:13px;font-weight:700;color:#d9c3a0;margin-bottom:12px;text-shadow:2px 2px 0 #000}
.hall-grid{position:relative;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:30px 18px}
.tbl{width:100%;max-width:176px;margin:0 auto;padding-bottom:24px}
.dl{width:max-content;margin:0 auto 8px;padding:0 8px;font-size:11px;font-weight:700;color:#fff;background:#5a1620;border:2px solid #8a6a2a;box-shadow:2px 2px 0 #000}
.tbl.duel .dk{background:#5a1620;border-top-color:#8a6a2a;border-bottom-color:#2e0a0e}
.seats{display:flex}
.seat{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{width:calc(100% - 8px);margin:0 4px;padding:2px 4px;background:#2b1a0e;border:2px solid #a8855a;box-shadow:2px 2px 0 #000;text-align:center;line-height:1.25}
.chip .nm{font-size:12px;font-weight:700;color:#d9c3a0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font-size:12px;font-weight:700;color:#c9a040;direction:ltr}
.chip .sb{font-size:10px;color:#a8936f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip{border-color:#8a7a66}.seat.off .tm,.seat.off .nm{color:#a8998a}
.seat.me .chip{border-color:#7dd3fc}.seat.duel .chip{border-color:#f87171}
.seat.empty .chip{visibility:hidden}
.chw{position:relative;height:60px;width:100%;display:flex;justify-content:center;align-items:flex-end;margin-top:4px}
.chair{position:absolute;left:50%;bottom:0;width:44px;height:34px;margin-left:-22px;background:#4a2c14;border:3px solid #3b2412;box-shadow:0 3px 0 #2a170b}
.seat.empty .chair{opacity:.5}
.ch{position:relative;z-index:1;width:60px;height:60px;image-rendering:pixelated;filter:drop-shadow(2px 0 0 #1a1008) drop-shadow(-2px 0 0 #1a1008) drop-shadow(0 2px 0 #1a1008) drop-shadow(0 -2px 0 #1a1008)}
.seat.on .ch{animation:hbob 1.2s steps(1) infinite;animation-delay:var(--d,0s)}
@keyframes hbob{0%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.seat.off .ch{transform:rotate(-8deg) translateY(3px);filter:grayscale(1) brightness(.8) drop-shadow(2px 0 0 #1a1008) drop-shadow(-2px 0 0 #1a1008) drop-shadow(0 2px 0 #1a1008) drop-shadow(0 -2px 0 #1a1008)}
.dk{position:relative;z-index:2;height:22px;margin-top:-14px;width:100%;background:#8a5c32;border-top:4px solid #a67a48;border-bottom:6px solid #523118;box-shadow:0 4px 0 #3b2412}
.dk::before,.dk::after{content:"";position:absolute;bottom:-18px;width:6px;height:12px;background:#5a3318}
.dk::before{left:8px}.dk::after{right:8px}
.bk{position:absolute;left:50%;top:-12px;width:36px;height:18px;margin-left:-26px;background:var(--book) no-repeat center/100% 100%;image-rendering:pixelated}
.cup{position:absolute;left:50%;top:-12px;margin-left:14px;width:10px;height:9px;background:#f1f1f1;border:2px solid #555}
.cup b{position:absolute;left:1px;top:-8px;width:3px;height:3px;background:#fff;animation:steam 1.6s steps(4) infinite}
.cup b+b{left:5px;animation-delay:-.8s}
@keyframes steam{from{transform:translateY(0);opacity:.9}to{transform:translateY(-10px);opacity:0}}
.zz{position:absolute;right:-2px;top:-6px;z-index:3;font:700 11px 'Pixelify Sans',monospace;color:#dbe4f0}
.zz b{position:absolute;animation:zz 2.4s steps(6) infinite}.zz b+b{animation-delay:-1.2s}
@keyframes zz{from{transform:translate(0,8px);opacity:0}30%{opacity:1}to{transform:translate(8px,-10px);opacity:0}}
.hall-plant{position:absolute;bottom:8px;width:32px;height:44px;background:var(--plant) no-repeat center/100% 100%;image-rendering:pixelated}
.hall-cat{position:absolute;bottom:6px;left:2%;width:48px;height:33px;background:var(--cat) no-repeat 0 0/96px 33px;image-rendering:pixelated;filter:drop-shadow(3px 0 0 #1a1008) drop-shadow(-3px 0 0 #1a1008) drop-shadow(0 3px 0 #1a1008) drop-shadow(0 -3px 0 #1a1008);animation:catw 50s steps(70) infinite,catf .5s steps(2) infinite}
@keyframes catf{to{background-position:-96px 0}}
@keyframes catw{0%{left:2%;transform:scaleX(1)}48%{left:calc(100% - 50px);transform:scaleX(1)}50%{left:calc(100% - 50px);transform:scaleX(-1)}98%{left:2%;transform:scaleX(-1)}100%{left:2%;transform:scaleX(1)}}
.mote{position:absolute;width:3px;height:3px;background:#ffe9b8;opacity:.55;animation:mote 10s steps(20) infinite}
@keyframes mote{from{transform:translateY(0)}to{transform:translateY(-80px)}}
.hall-empty{position:relative;text-align:center;font-size:12px;color:#d9c3a0;margin-top:14px;text-shadow:1px 1px 0 #000}`;
  document.head.appendChild(st);
  if (!document.getElementById('ev-pixfont')) {
    const k = document.createElement('link'); k.id = 'ev-pixfont'; k.rel = 'stylesheet';
    k.href = 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&display=swap'; document.head.appendChild(k);
  }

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
  if (box) [['--floor', FLOOR], ['--wall', WALL], ['--shelf', SHELF], ['--plant', PLANT], ['--cat', CAT], ['--lamp', LAMP], ['--book', BOOK]].forEach(([k, v]) => box.style.setProperty(k, v));

  // turn the character PNGs into real low-res pixel art (cached)
  const PXC = {};
  function pixImg(img) {
    const src = img.dataset.pix;
    if (PXC[src]) { img.src = PXC[src]; return; }
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = c.height = 30;
        const x = c.getContext('2d'), r = Math.min(30 / im.width, 30 / im.height), w = im.width * r, h = im.height * r;
        x.drawImage(im, (30 - w) / 2, (30 - h) / 2, w, h);
        const d = x.getImageData(0, 0, 30, 30);
        for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
        x.putImageData(d, 0, 0); PXC[src] = c.toDataURL(); img.src = PXC[src];
      } catch (e) {}
    };
    im.src = src;
  }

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

    const rows = roomRows.slice().sort((a, b) => (!!b.is_studying - !!a.is_studying) || String(a.user_id).localeCompare(String(b.user_id)));
    const ds = duelIds(), hr = new Date().getHours(), night = hr < 6 || hr >= 18;
    const sig = (fa() ? 'f' : 'e') + (night ? 'n' : 'd') + rows.map(m => { const di = duelInfo(m.user_id); return [m.user_id, m.is_studying ? 1 : 0, m.username, m.current_subject, lvl(m), ds.has(m.user_id) ? 1 : 0, di && di.lead ? 1 : 0].join(','); }).join('|');
    if (box._sig !== sig) {
      box._sig = sig;
      let k = 0;
      const seat = m => {
        if (!m) return '<div class="seat empty"><div class="chip">.</div><div class="chw"><i class="chair"></i></div><div class="dk"></div></div>';
        const onS = !!m.is_studying, me = m.user_id === user.id, di = duelInfo(m.user_id), s = secs(m), sub = unpackSubject(m.current_subject).sub, src = SIMG[lvl(m)];
        return `<div class="seat ${onS ? 'on' : 'off'} ${ds.has(m.user_id) ? 'duel' : ''} ${me ? 'me' : ''}" style="--d:-${(k++ * 0.37).toFixed(2)}s">
          <div class="chip"><div class="nm">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? (fa() ? ' (تو)' : ' (You)') : ''}</div><div class="tm" data-uid="${esc(m.user_id)}">${hms(s)}</div>${sub ? `<div class="sb">${esc(sub)}</div>` : ''}</div>
          <div class="chw"><i class="chair"></i><img class="ch" src="${PXC[src] || src}" data-pix="${src}" alt="">${onS ? '' : '<span class="zz"><b>z</b><b>z</b></span>'}</div>
          <div class="dk"><i class="bk"></i>${onS ? '<span class="cup"><b></b><b></b></span>' : ''}</div></div>`;
      };
      const used = new Set(), T = [], tk = todayK();
      DU.filter(d => d.status === 'accepted' && d.duel_date === tk && !isDuelFinished(d)).forEach(d => {
        const a = rows.find(m => m.user_id === d.challenger_id), b = rows.find(m => m.user_id === d.opponent_id);
        if (!a && !b) return;
        if (a) used.add(a.user_id); if (b) used.add(b.user_id);
        T.push({ duel: 1, a, b });
      });
      const rest = rows.filter(m => !used.has(m.user_id));
      for (let i = 0; i < rest.length; i += 2) T.push({ a: rest[i], b: rest[i + 1] });
      while (T.length < 6) T.push({});
      const tables = T.map(t => `<div class="tbl ${t.duel ? 'duel' : ''}">${t.duel ? `<div class="dl">⚔️ ${fa() ? 'دوئل' : 'DUEL'}</div>` : ''}<div class="seats">${seat(t.a)}${seat(t.b)}</div></div>`).join('');
      const studying = rows.filter(m => m.is_studying).length;
      const motes = Array.from({ length: 7 }, (_, i) => `<i class="mote" style="left:${(i * 37 + 8) % 96}%;top:${35 + (i * 13) % 55}%;animation-delay:-${(i * 1.4).toFixed(1)}s"></i>`).join('');
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf"></div><i class="hall-win"></i><i class="lamp" style="left:18%"></i><i class="lamp" style="left:72%"></i></div>
        <div class="hall-floor"><div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Reading Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-grid">${tables}</div>${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}
        ${motes}<i class="hall-plant" style="left:4px"></i><i class="hall-plant" style="right:4px"></i><i class="hall-cat"></i></div>`;
      box.style.setProperty('--win', winSvg(night));
      box.querySelectorAll('img[data-pix]').forEach(pixImg);
    }
    box.querySelectorAll('.tm[data-uid]').forEach(el => {
      const m = roomRows.find(x => x.user_id === el.dataset.uid);
      if (m) { const t = hms(secs(m)); if (el.textContent !== t) el.textContent = t; }
    });
  }
  hall();
})();
