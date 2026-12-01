/* EDUVEX - Pixel "Reading Hall" for the Study Room (third view next to Names / Library).
   v4: two people per desk (duelists share a desk), desks appear only as people join,
   darker floor, smaller + tighter sprites, much more detail.
   Load AFTER eduvex-library.js (and eduvex-lang.js). */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  // ---------- pixel sprite helpers ----------
  const svgUrl = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${body}</svg>`)}")`;
  const sp = (rows, pal) => svgUrl(rows[0].length, rows.length, rows.map((s, y) => [...s].map((c, x) => pal[c] ? `<rect x='${x}' y='${y}' width='1' height='1' fill='${pal[c]}'/>` : '').join('')).join(''));
  const COL = ['#2f4f9a', '#5b7fd0', '#8a3a4a', '#c9a040', '#3d6fb5', '#6f5aa8', '#2a8a8a'];

  // darker two-tone blue tile floor
  const FLOOR = svgUrl(16, 16,
    `<rect width='16' height='16' fill='#14295c'/>` +
    `<rect width='8' height='8' fill='#18326c'/><rect x='8' y='8' width='8' height='8' fill='#18326c'/>` +
    `<rect width='16' height='1' fill='#0e1f48'/><rect y='8' width='16' height='1' fill='#0e1f48'/>` +
    `<rect width='1' height='16' fill='#0e1f48'/><rect x='8' width='1' height='16' fill='#0e1f48'/>` +
    `<rect x='3' y='3' width='2' height='1' fill='#22408a' fill-opacity='.6'/><rect x='11' y='11' width='2' height='1' fill='#22408a' fill-opacity='.6'/>`);

  // blue stone-brick wall
  const WALL = sp([
    'm'.repeat(16),
    'm' + 'h'.repeat(15),
    ...Array.from({ length: 6 }, () => 'm' + 'b'.repeat(15)),
    'm'.repeat(16),
    'hhhhhhhmhhhhhhhh',
    ...Array.from({ length: 6 }, () => 'b'.repeat(7) + 'm' + 'b'.repeat(8))
  ], { m: '#0f2250', b: '#16316b', h: '#1e3f82' });

  const SHELF = (() => {
    let r = '', x = 0, i = 0;
    while (x < 48) {
      let w = 2 + (i % 3 === 0 ? 1 : 0); if (x + w > 48) w = 48 - x;
      const h = 8 + (i * 5) % 6, c = COL[i % 7];
      r += `<rect x='${x}' y='${14 - h}' width='${w}' height='${h}' fill='${c}'/><rect x='${x}' y='${14 - h}' width='1' height='${h}' fill='white' fill-opacity='.22'/><rect x='${x}' y='${14 - h}' width='${w}' height='1' fill='#e8d9b0' fill-opacity='.5'/>`;
      x += w; i++;
    }
    return svgUrl(48, 16, `<rect width='48' height='16' fill='#0b1a3d'/><rect y='7' width='48' height='1' fill='#16316b'/>` + r + `<rect y='14' width='48' height='2' fill='#5a3a1c'/>`);
  })();
  const PLANT = sp(['..g..g..', '.ggggg..', 'gggggggg', '.gggggg.', '..gggg..', '...gg...', '..pppp..', '..pppp..', '...pp...'], { g: '#3a8a4a', p: '#b5651d' });
  const VASE = sp(['..r..r..', '.rrr.rrr', '..g..g..', '.gggggg.', '..gggg..', '..bbbb..', '.bbbbbb.', '.bbbbbb.', '..bbbb..'], { r: '#e0485a', g: '#3a8a4a', b: '#5b7fd0' });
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
  const BOOK = sp(['kkkkkkkkkkkk', 'kwwwwwkwwwwk', 'kwtwtwkwtwwk', 'kwwwwwkwwwwk', 'kwtwwwkwwtwk', 'kkkkkkkkkkkk'], { k: '#3b2412', w: '#f4e8c8', t: '#9a8a6a' });
  const winSvg = night => svgUrl(14, 12,
    `<rect width='14' height='12' fill='#5a3a1c'/><rect x='1' y='1' width='12' height='10' fill='${night ? '#14213d' : '#6fa8d8'}'/>` +
    (night ? `<rect x='3' y='3' width='1' height='1' fill='#fff'/><rect x='9' y='7' width='1' height='1' fill='#fff'/><rect x='4' y='8' width='1' height='1' fill='#cfd8ff'/><rect x='10' y='2' width='2' height='2' fill='#f5f0c8'/>`
      : `<rect x='2' y='2' width='3' height='1' fill='#fff'/><rect x='3' y='1' width='2' height='1' fill='#fff'/><rect x='10' y='2' width='2' height='2' fill='#ffd54a'/>`) +
    `<rect x='6' y='1' width='2' height='10' fill='#5a3a1c'/><rect x='1' y='5' width='12' height='2' fill='#5a3a1c'/>`);

  const st = document.createElement('style');
  st.textContent = `
#hallBox{position:relative;overflow:hidden;border:6px solid #0a1020;box-shadow:inset 0 0 0 3px #e8d9b0;background:#14295c;image-rendering:pixelated;font-family:'Pixelify Sans',Vazirmatn,Tahoma,monospace}

/* ---- wall ---- */
.hall-wall{position:relative;height:96px;background:var(--wall);background-size:64px 64px;image-rendering:pixelated;border-bottom:6px solid #0a1020;box-shadow:0 3px 0 #e8d9b0}
.hall-wall::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;z-index:2;background:linear-gradient(#e8d9b0 0 2px,#5a3a1c 2px 4px,#0a1020 4px 6px)}
.hall-wall::after{content:"";position:absolute;left:0;right:0;bottom:0;height:16px;border-top:2px solid #e8d9b0;background:repeating-linear-gradient(90deg,#4a2f16 0 14px,#5e3c1d 14px 16px)}
.hall-shelf{position:absolute;bottom:0;width:26%;height:64px;z-index:1;background:var(--shelf) repeat-x;background-size:auto 64px;image-rendering:pixelated;border-top:4px solid #5a3a1c;box-shadow:0 -2px 0 #0a1020}
.hall-shelf.l{left:3%}.hall-shelf.r{right:3%}
.hall-win{position:absolute;top:26px;left:50%;width:56px;height:48px;margin-left:-28px;z-index:1;background:var(--win) no-repeat center/100% 100%;image-rendering:pixelated;box-shadow:0 0 0 2px #0a1020,0 0 0 4px #e8d9b0}
.hall-clock{position:absolute;top:9px;left:50%;margin-left:-8px;width:12px;height:12px;z-index:1;border:2px solid #e8d9b0;box-shadow:0 0 0 2px #0a1020;background:linear-gradient(#0a1020,#0a1020) 5px 2px/2px 5px no-repeat,linear-gradient(#0a1020,#0a1020) 5px 5px/4px 2px no-repeat,#f4e8c8}
.hall-frame{position:absolute;top:12px;width:22px;height:16px;z-index:1;border:2px solid #c9a040;box-shadow:0 0 0 2px #0a1020;background:linear-gradient(135deg,#3d6fb5 0 50%,#8ab4e8 50%)}
.hall-ban{position:absolute;top:6px;width:18px;height:48px;z-index:1;background:linear-gradient(90deg,#e8d9b0 0 2px,#8a1c28 2px calc(100% - 2px),#e8d9b0 calc(100% - 2px));clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%)}
.hall-ban::after{content:"";position:absolute;left:5px;top:12px;width:8px;height:8px;background:#ffd96a;transform:rotate(45deg)}
.hall-sc{position:absolute;top:42px;width:8px;height:14px;z-index:1;background:#5a3a1c;box-shadow:0 2px 0 #0a1020}
.hall-sc::before,.cd::before{content:"";position:absolute;left:2px;top:-7px;width:4px;height:6px;background:#ffd96a;box-shadow:0 0 8px 3px rgba(255,200,90,.4);animation:flick 1.4s steps(2) infinite}
@keyframes flick{50%{height:5px;top:-6px}}

/* ---- floor ---- */
.hall-floor{position:relative;overflow:hidden;padding:14px 20px 36px;background:var(--floor);background-size:64px 64px;image-rendering:pixelated;box-shadow:inset 0 0 36px 6px rgba(2,6,24,.55)}
.hall-pillar{position:absolute;top:0;bottom:0;width:10px;z-index:1;background:linear-gradient(90deg,#0a1020 0 2px,#d9c99c 2px 4px,#8fa4d0 4px 8px,#0a1020 8px)}
.hall-pillar::before,.hall-pillar::after{content:"";position:absolute;left:-3px;right:-3px;height:6px;background:#e8d9b0;border:2px solid #0a1020}
.hall-pillar::before{top:0}.hall-pillar::after{bottom:0}
.hall-pillar.l{left:0}.hall-pillar.r{right:0}
.hall-cap{position:relative;z-index:2;text-align:center;font-size:11px;font-weight:700;color:#e8d9b0;margin-bottom:22px;text-shadow:2px 2px 0 #0a1020}
.hall-dais{position:relative;z-index:2;width:40%;max-width:220px;height:16px;margin:0 auto 16px;background:repeating-linear-gradient(#c99660 0 4px,#6b4423 4px 8px);border:3px solid #0a1020;box-shadow:0 0 0 2px #e8d9b0}
.hall-dais::before{content:"";position:absolute;left:50%;top:-17px;width:30px;height:14px;margin-left:-15px;background:#6b4423;border:2px solid #3b2412;box-shadow:inset 0 3px 0 #8a5c32}
.hall-dais::after{content:"";position:absolute;left:50%;top:-23px;width:22px;height:9px;margin-left:-11px;background:var(--book) no-repeat center/100% 100%;image-rendering:pixelated}
.cd{position:absolute;top:-16px;width:6px;height:14px;background:#c9a040;box-shadow:0 2px 0 #0a1020}
.cd.l{left:10%}.cd.r{right:10%}
.hall-vase{position:absolute;top:10px;width:26px;height:29px;z-index:2;background:var(--vase) no-repeat center/100% 100%;image-rendering:pixelated}

/* ---- grid: tables left & right of the carpet ---- */
.hall-grid{--rug:44px;position:relative;display:grid;grid-template-columns:1fr var(--rug) 1fr;gap:14px 8px;max-width:330px;min-height:70px;margin:0 auto}
.tbl:nth-of-type(odd){grid-column:1}
.tbl:nth-of-type(even){grid-column:3}
@media (min-width:560px){
  .hall-grid{grid-template-columns:1fr 1fr var(--rug) 1fr 1fr;max-width:620px}
  .tbl:nth-of-type(4n+1){grid-column:1}.tbl:nth-of-type(4n+2){grid-column:2}
  .tbl:nth-of-type(4n+3){grid-column:4}.tbl:nth-of-type(4n+4){grid-column:5}
}
.hall-rug{position:absolute;left:50%;top:-14px;bottom:-24px;width:var(--rug);transform:translateX(-50%);z-index:0;
  background:linear-gradient(90deg,#e8d9b0 0 3px,#4a0e13 3px 6px,transparent 6px calc(100% - 6px),#4a0e13 calc(100% - 6px) calc(100% - 3px),#e8d9b0 calc(100% - 3px)),
    linear-gradient(45deg,#a8283a 25%,transparent 25%) 0 0/12px 12px,linear-gradient(-45deg,#a8283a 25%,transparent 25%) 0 0/12px 12px,#6e1620;
  box-shadow:0 0 0 2px #0a1020}
.hall-rug::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:6px;background:repeating-linear-gradient(90deg,#e8d9b0 0 2px,transparent 2px 4px)}
.tbl{position:relative;z-index:1;width:100%;max-width:128px;margin:0 auto;padding-bottom:14px}
.tbl:nth-of-type(odd){margin-right:0}
.tbl:nth-of-type(even){margin-left:0}
.dl{width:max-content;margin:0 auto 5px;padding:0 6px;font-size:9px;font-weight:700;color:#fff;background:#8a1c28;border:2px solid #e8d9b0;box-shadow:2px 2px 0 #0a1020}
.tbl.duel .dk{background:#8a1c28;border-top-color:#e8d9b0}
.seats{display:flex;gap:2px}
.seat{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{width:calc(100% - 2px);margin:0 1px;padding:1px 3px;background:#0b1a3d;border:2px solid #4f72c0;box-shadow:1px 1px 0 #0a1020;text-align:center;line-height:1.2}
.chip .nm{font-size:9px;font-weight:700;color:#e8eefc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font-size:9px;font-weight:700;color:#ffd96a;direction:ltr}
.chip .sb{font-size:8px;color:#9fb4e0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip{border-color:#3d4a6e}.seat.off .tm,.seat.off .nm{color:#8d9ab8}
.seat.me .chip{border-color:#7dd3fc}.seat.duel .chip{border-color:#f87171}
.seat.empty .chip{visibility:hidden}
.chw{position:relative;height:44px;width:100%;display:flex;justify-content:center;align-items:flex-end;margin-top:2px}
.chw::after{content:"";position:absolute;left:50%;bottom:-3px;width:34px;height:4px;margin-left:-17px;background:rgba(0,0,20,.45)}
.chair{position:absolute;left:50%;bottom:0;width:30px;height:24px;margin-left:-15px;background:#6b4423;border:2px solid #3b2412;box-shadow:0 2px 0 #2a170b}
.chair::before{content:"";position:absolute;left:-2px;right:-2px;top:-8px;height:6px;background:#7d5230;border:2px solid #3b2412;border-bottom:0}
.seat.empty .chair{opacity:.5}
.ch{position:relative;z-index:1;width:40px;height:40px;image-rendering:pixelated;filter:drop-shadow(1px 0 0 #0a1020) drop-shadow(-1px 0 0 #0a1020) drop-shadow(0 1px 0 #0a1020) drop-shadow(0 -1px 0 #0a1020)}
.seat.on .ch{animation:hbob 1.2s steps(1) infinite;animation-delay:var(--d,0s)}
@keyframes hbob{0%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.seat.off .ch{transform:rotate(-8deg) translateY(2px);filter:grayscale(1) brightness(.85) drop-shadow(1px 0 0 #0a1020) drop-shadow(-1px 0 0 #0a1020) drop-shadow(0 1px 0 #0a1020) drop-shadow(0 -1px 0 #0a1020)}
.dk{position:relative;z-index:2;height:15px;margin-top:-9px;width:100%;background:#a8743c;border-top:3px solid #c99660;border-bottom:4px solid #6b4423;box-shadow:0 3px 0 #3b2412}
.dk::before,.dk::after{content:"";position:absolute;bottom:-12px;width:4px;height:8px;background:#6b4423}
.dk::before{left:6px}.dk::after{right:6px}
.bk{position:absolute;left:50%;top:-9px;width:26px;height:13px;margin-left:-18px;background:var(--book) no-repeat center/100% 100%;image-rendering:pixelated}
.lp{position:absolute;left:50%;top:-10px;width:5px;height:10px;margin-left:-28px;background:linear-gradient(#c9a040 0 4px,#3b2412 4px)}
.seat.on .lp{box-shadow:0 -2px 8px 3px rgba(255,210,100,.35)}
.cup{position:absolute;left:50%;top:-8px;margin-left:12px;width:7px;height:6px;background:#f1f1f1;border:1px solid #555}
.cup b{position:absolute;left:0;top:-6px;width:2px;height:2px;background:#fff;animation:steam 1.6s steps(4) infinite}
.cup b+b{left:3px;animation-delay:-.8s}
@keyframes steam{from{transform:translateY(0);opacity:.9}to{transform:translateY(-8px);opacity:0}}
.zz{position:absolute;right:2px;top:-4px;z-index:3;font:700 9px 'Pixelify Sans',monospace;color:#dbe4f0}
.zz b{position:absolute;animation:zz 2.4s steps(6) infinite}.zz b+b{animation-delay:-1.2s}
@keyframes zz{from{transform:translate(0,6px);opacity:0}30%{opacity:1}to{transform:translate(6px,-8px);opacity:0}}
.hall-plant{position:absolute;bottom:8px;width:24px;height:33px;background:var(--plant) no-repeat center/100% 100%;image-rendering:pixelated}
.hall-cat{position:absolute;bottom:6px;left:2%;width:36px;height:25px;background:var(--cat) no-repeat 0 0/72px 25px;image-rendering:pixelated;filter:drop-shadow(2px 0 0 #0a1020) drop-shadow(-2px 0 0 #0a1020) drop-shadow(0 2px 0 #0a1020) drop-shadow(0 -2px 0 #0a1020);animation:catw 50s steps(70) infinite,catf .5s steps(2) infinite}
@keyframes catf{to{background-position:-72px 0}}
@keyframes catw{0%{left:2%;transform:scaleX(1)}48%{left:calc(100% - 40px);transform:scaleX(1)}50%{left:calc(100% - 40px);transform:scaleX(-1)}98%{left:2%;transform:scaleX(-1)}100%{left:2%;transform:scaleX(1)}}
.hall-empty{position:relative;z-index:2;text-align:center;font-size:11px;color:#e8d9b0;margin-top:14px;text-shadow:1px 1px 0 #0a1020}`;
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
  if (box) [['--floor', FLOOR], ['--wall', WALL], ['--shelf', SHELF], ['--plant', PLANT], ['--cat', CAT], ['--book', BOOK], ['--vase', VASE]].forEach(([k, v]) => box.style.setProperty(k, v));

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
          <div class="dk"><i class="lp"></i><i class="bk"></i>${onS ? '<span class="cup"><b></b><b></b></span>' : ''}</div></div>`;
      };
      // duelists share one desk; everyone else is paired two per desk. Desks exist only for people who are here.
      const used = new Set(), T = [], tk = todayK();
      DU.filter(d => d.status === 'accepted' && d.duel_date === tk && !isDuelFinished(d)).forEach(d => {
        const a = rows.find(m => m.user_id === d.challenger_id), b = rows.find(m => m.user_id === d.opponent_id);
        if (!a && !b) return;
        if (a) used.add(a.user_id); if (b) used.add(b.user_id);
        T.push({ duel: 1, a, b });
      });
      const rest = rows.filter(m => !used.has(m.user_id));
      for (let i = 0; i < rest.length; i += 2) T.push({ a: rest[i], b: rest[i + 1] });
      const tables = T.map(t => `<div class="tbl ${t.duel ? 'duel' : ''}">${t.duel ? `<div class="dl">⚔️ ${fa() ? 'دوئل' : 'DUEL'}</div>` : ''}<div class="seats">${seat(t.a)}${seat(t.b)}</div></div>`).join('');
      const studying = rows.filter(m => m.is_studying).length;
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf l"></div><div class="hall-shelf r"></div><i class="hall-frame" style="left:9%"></i><i class="hall-frame" style="right:9%"></i><i class="hall-win"></i><i class="hall-clock"></i><i class="hall-ban" style="left:35%"></i><i class="hall-ban" style="left:60%"></i><i class="hall-sc" style="left:31%"></i><i class="hall-sc" style="left:67%"></i></div>
        <div class="hall-floor"><i class="hall-pillar l"></i><i class="hall-pillar r"></i><i class="hall-vase" style="left:9%"></i><i class="hall-vase" style="right:9%"></i>
        <div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Reading Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-dais"><i class="cd l"></i><i class="cd r"></i></div>
        <div class="hall-grid"><i class="hall-rug"></i>${tables}</div>${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}
        <i class="hall-plant" style="left:14px"></i><i class="hall-plant" style="right:14px"></i><i class="hall-cat"></i></div>`;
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
