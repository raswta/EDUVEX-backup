/* EDUVEX - Pixel "Reading Hall" for the Study Room (third view next to Names / Library).
   v9: 'Studying Hall' title, counts everyone present. v8: cleaner phone layout. v7: calmer motion. v6: dimmer, smaller shelves, no window, better flowers. v5: study milestones at 3h / 6h / 10h (new look + effects + toast), idle animations
   instead of grey-out, more decoration (door, standing lamps, carpet medallion, wall glow).
   Load AFTER eduvex-library.js (and eduvex-lang.js). */
(function () {
  const VKEY = 'ev_room_view';
  const view = () => { const v = localStorage.getItem(VKEY); return v === 'hall' ? 'hall' : v === 'lib' ? 'lib' : 'list'; };
  const fa = () => document.documentElement.lang === 'fa';

  // study milestones (seconds): 3h = Focus, 6h = Scholar, 10h = Legend
  const TIERS = [10800, 21600, 36000];
  const tierOf = s => s >= TIERS[2] ? 3 : s >= TIERS[1] ? 2 : s >= TIERS[0] ? 1 : 0;
  const TIER_H = [0, 3, 6, 10];
  const TIER_NAME = () => fa() ? ['', 'متمرکز', 'دانشمند', 'افسانه'] : ['', 'Focused', 'Scholar', 'Legend'];
  const hv = s => { let h = 0; String(s).split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h % 3; };

  // ---------- pixel sprite helpers ----------
  const svgUrl = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${body}</svg>`)}")`;
  const sp = (rows, pal) => svgUrl(rows[0].length, rows.length, rows.map((s, y) => [...s].map((c, x) => pal[c] ? `<rect x='${x}' y='${y}' width='1' height='1' fill='${pal[c]}'/>` : '').join('')).join(''));
  const COL = ['#24407f', '#3f5fa6', '#6a3040', '#8a6e2c', '#2e5a95', '#53478a', '#226b6b'];

  const FLOOR = svgUrl(16, 16,
    `<rect width='16' height='16' fill='#14295c'/>` +
    `<rect width='8' height='8' fill='#18326c'/><rect x='8' y='8' width='8' height='8' fill='#18326c'/>` +
    `<rect width='16' height='1' fill='#0e1f48'/><rect y='8' width='16' height='1' fill='#0e1f48'/>` +
    `<rect width='1' height='16' fill='#0e1f48'/><rect x='8' width='1' height='16' fill='#0e1f48'/>` +
    `<rect x='3' y='3' width='2' height='1' fill='#22408a' fill-opacity='.6'/><rect x='11' y='11' width='2' height='1' fill='#22408a' fill-opacity='.6'/>`);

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
      r += `<rect x='${x}' y='${14 - h}' width='${w}' height='${h}' fill='${c}'/><rect x='${x}' y='${14 - h}' width='1' height='${h}' fill='white' fill-opacity='.08'/><rect x='${x}' y='${14 - h}' width='${w}' height='1' fill='#b9ab88' fill-opacity='.2'/>`;
      x += w; i++;
    }
    return svgUrl(48, 16, `<rect width='48' height='16' fill='#0b1a3d'/><rect y='7' width='48' height='1' fill='#16316b'/>` + r + `<rect y='14' width='48' height='2' fill='#5a3a1c'/>`);
  })();
  const PLANT = sp(['..g...g...', '.ggg.ggg..', 'gGggggGgg.', '.gggGgggg.', '..gggggg..', '...gGgg...', '....gg....', '..pppppp..', '..pPPPPp..', '..pppppp..', '...pppp...', '...pppp...'], { g: '#3a8a4a', G: '#256a34', p: '#9a4f1c', P: '#c27a3a' });
  // bouquet vase: red rose, white daisy, pink bloom, yellow bud, leaves, blue vase
  const VASE = sp([
    '....WW..PP..',
    '..RRWwW.PpP.',
    '.RrRR.W.PPpY',
    '..RRg.g.gPYY',
    '...g.gG.g.Y.',
    '....gGg.g...',
    '.....ggg....',
    '..bbbbbbbb..',
    '..bhhbbbbB..',
    '.bbhhbbbbbB.',
    '.bbhbbbbbbB.',
    '.bbbbbbbbBB.',
    '..bbbbbbBB..',
    '...BBBBBB...'
  ], { R: '#e0485a', r: '#a82a3c', P: '#f0a0c8', p: '#c46a9c', W: '#f4f0e0', w: '#c8c0a8', Y: '#ffd54a', g: '#3a8a4a', G: '#256a34', b: '#4f6fb8', B: '#34508f', h: '#8fb4ff' });
  const CROWN = sp(['y...y...y', 'yy.yyy.yy', 'yyyyyyyyy', 'yrryyyrry', 'yyyyyyyyy'], { y: '#ffd54a', r: '#e0485a' });
  const TROPHY = sp(['yyyyyyyy', 'y.yyyy.y', 'y.yyyy.y', '.yyyyyy.', '..yyyy..', '...yy...', '...yy...', '..gggg..', '.gggggg.'], { y: '#ffd54a', g: '#8a5c32' });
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
#hallBox{position:relative;overflow:hidden;border:6px solid #0a1020;box-shadow:inset 0 0 0 3px #b9ab88;background:#14295c;image-rendering:pixelated;font-family:'Pixelify Sans',Vazirmatn,Tahoma,monospace}

#hallBox::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.14);pointer-events:none;z-index:15}
/* ---- wall ---- */
.hall-wall{position:relative;height:96px;background:var(--wall);background-size:64px 64px;image-rendering:pixelated;border-bottom:6px solid #0a1020;box-shadow:0 3px 0 #b9ab88}
.hall-wall::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;z-index:2;background:linear-gradient(#b9ab88 0 2px,#5a3a1c 2px 4px,#0a1020 4px 6px)}
.hall-wall::after{content:"";position:absolute;left:0;right:0;bottom:0;height:16px;border-top:2px solid #b9ab88;background:repeating-linear-gradient(90deg,#4a2f16 0 14px,#5e3c1d 14px 16px)}
.hall-shelf{position:absolute;bottom:0;width:17%;height:42px;z-index:1;background:var(--shelf) repeat-x;background-size:auto 42px;image-rendering:pixelated;border-top:4px solid #5a3a1c;box-shadow:0 -2px 0 #0a1020}
.hall-shelf.l{left:6%}.hall-shelf.r{right:6%}
.hall-crest{position:absolute;top:28px;left:50%;width:44px;height:38px;margin-left:-22px;z-index:1;background:var(--book) no-repeat center/26px 13px,#0b1a3d;border:3px solid #a98a38;box-shadow:0 0 0 2px #0a1020,inset 0 0 0 2px #16316b}
.hall-ivy{position:absolute;top:6px;left:0;right:0;height:7px;z-index:1;background:repeating-linear-gradient(90deg,#235a2e 0 3px,#35803f 3px 5px,transparent 5px 9px)}
.hall-clock{position:absolute;top:9px;left:50%;margin-left:-8px;width:12px;height:12px;z-index:1;border:2px solid #b9ab88;box-shadow:0 0 0 2px #0a1020;background:linear-gradient(#0a1020,#0a1020) 5px 2px/2px 5px no-repeat,linear-gradient(#0a1020,#0a1020) 5px 5px/4px 2px no-repeat,#f4e8c8}
.hall-frame{position:absolute;top:12px;width:22px;height:16px;z-index:1;border:2px solid #c9a040;box-shadow:0 0 0 2px #0a1020;background:linear-gradient(135deg,#3d6fb5 0 50%,#8ab4e8 50%)}
.hall-ban{position:absolute;top:6px;width:18px;height:48px;z-index:1;background:linear-gradient(90deg,#b9ab88 0 2px,#8a1c28 2px calc(100% - 2px),#b9ab88 calc(100% - 2px));clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%)}
.hall-ban::after{content:"";position:absolute;left:5px;top:12px;width:8px;height:8px;background:#ffd96a;transform:rotate(45deg)}
.hall-sc{position:absolute;top:42px;width:8px;height:14px;z-index:1;background:#5a3a1c;box-shadow:0 2px 0 #0a1020}
.hall-sc::before,.cd::before{content:"";position:absolute;left:2px;top:-7px;width:4px;height:6px;background:#e8c460;box-shadow:0 0 6px 2px rgba(255,200,90,.2);animation:flick 3.2s steps(2) infinite}
.hall-sc::after{content:"";position:absolute;left:-10px;top:-14px;width:28px;height:28px;z-index:-1;background:radial-gradient(rgba(255,200,90,.1),transparent 70%)}
@keyframes flick{50%{height:5px;top:-6px}}

/* ---- floor ---- */
.hall-floor{position:relative;overflow:hidden;padding:14px 20px 44px;background:var(--floor);background-size:64px 64px;image-rendering:pixelated;box-shadow:inset 0 0 36px 6px rgba(2,6,24,.55)}
.hall-pillar{position:absolute;top:0;bottom:0;width:10px;z-index:1;background:linear-gradient(90deg,#0a1020 0 2px,#d9c99c 2px 4px,#8fa4d0 4px 8px,#0a1020 8px)}
.hall-pillar::before,.hall-pillar::after{content:"";position:absolute;left:-3px;right:-3px;height:6px;background:#b9ab88;border:2px solid #0a1020}
.hall-pillar::before{top:0}.hall-pillar::after{bottom:0}
.hall-pillar.l{left:0}.hall-pillar.r{right:0}
.hall-cap{position:relative;z-index:2;text-align:center;font-size:11px;font-weight:700;color:#b9ab88;margin-bottom:22px;text-shadow:2px 2px 0 #0a1020}
.hall-dais{position:relative;z-index:2;width:40%;max-width:220px;height:16px;margin:0 auto 16px;background:repeating-linear-gradient(#c99660 0 4px,#6b4423 4px 8px);border:3px solid #0a1020;box-shadow:0 0 0 2px #b9ab88}
.hall-dais::before{content:"";position:absolute;left:50%;top:-17px;width:30px;height:14px;margin-left:-15px;background:#6b4423;border:2px solid #3b2412;box-shadow:inset 0 3px 0 #8a5c32}
.hall-dais::after{content:"";position:absolute;left:50%;top:-23px;width:22px;height:9px;margin-left:-11px;background:var(--book) no-repeat center/100% 100%;image-rendering:pixelated}
.cd{position:absolute;top:-16px;width:6px;height:14px;background:#c9a040;box-shadow:0 2px 0 #0a1020}
.cd.l{left:10%}.cd.r{right:10%}
.hall-vase{position:absolute;top:6px;width:30px;height:35px;z-index:2;background:var(--vase) no-repeat center/100% 100%;image-rendering:pixelated}
.hall-door{position:absolute;left:50%;bottom:0;width:50px;height:16px;margin-left:-25px;z-index:3;background:#050a18;border:3px solid #b9ab88;border-bottom:0;box-shadow:0 0 0 2px #0a1020}
.hall-door::after{content:"";position:absolute;left:50%;top:-9px;width:14px;height:6px;margin-left:-7px;background:#b9ab88}
.hall-lamp{position:absolute;bottom:8px;width:8px;height:30px;z-index:2}
.hall-lamp::before{content:"";position:absolute;left:0;top:0;width:8px;height:8px;background:#e8c460;box-shadow:0 0 8px 3px rgba(255,200,90,.22);animation:flick2 4s steps(2) infinite}
.hall-lamp::after{content:"";position:absolute;left:3px;top:8px;width:2px;height:22px;background:#c9a040;box-shadow:-2px 22px 0 0 #c9a040,2px 22px 0 0 #c9a040}
@keyframes flick2{50%{opacity:.85;box-shadow:0 0 6px 2px rgba(255,200,90,.15)}}

/* ---- grid: tables left & right of the carpet ---- */
.hall-grid{--rug:44px;position:relative;display:grid;grid-template-columns:1fr var(--rug) 1fr;gap:14px 8px;max-width:330px;min-height:70px;margin:0 auto}
.tbl:nth-of-type(odd){grid-column:1}
.tbl:nth-of-type(even){grid-column:3}
@media (min-width:560px){
  .hall-grid{grid-template-columns:1fr 1fr var(--rug) 1fr 1fr;max-width:620px}
  .tbl:nth-of-type(4n+1){grid-column:1}.tbl:nth-of-type(4n+2){grid-column:2}
  .tbl:nth-of-type(4n+3){grid-column:4}.tbl:nth-of-type(4n+4){grid-column:5}
}
.hall-rug{position:absolute;left:50%;top:-14px;bottom:-30px;width:var(--rug);transform:translateX(-50%);z-index:0;
  background:linear-gradient(90deg,#b9ab88 0 3px,#4a0e13 3px 6px,transparent 6px calc(100% - 6px),#4a0e13 calc(100% - 6px) calc(100% - 3px),#b9ab88 calc(100% - 3px)),
    linear-gradient(45deg,#7a1d2c 25%,transparent 25%) 0 0/12px 12px,linear-gradient(-45deg,#7a1d2c 25%,transparent 25%) 0 0/12px 12px,#531019;
  box-shadow:0 0 0 2px #0a1020}
.hall-rug::before{content:"";position:absolute;left:50%;top:8px;width:16px;height:16px;margin-left:-8px;background:#b9ab88;box-shadow:inset 0 0 0 3px #8a1c28,inset 0 0 0 6px #ffd96a;transform:rotate(45deg)}
.hall-rug::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:6px;background:repeating-linear-gradient(90deg,#b9ab88 0 2px,transparent 2px 4px)}
.tbl{position:relative;z-index:1;width:100%;max-width:128px;margin:0 auto;padding-bottom:14px}
.tbl:nth-of-type(odd){margin-right:0}
.tbl:nth-of-type(even){margin-left:0}
.dl{width:max-content;margin:0 auto 5px;padding:0 6px;font-size:9px;font-weight:700;color:#fff;background:#8a1c28;border:2px solid #b9ab88;box-shadow:2px 2px 0 #0a1020}
.tbl.duel .dk{background:#8a1c28;border-top-color:#b9ab88}
.seats{display:flex;gap:2px}
.seat{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.chip{position:relative;width:calc(100% - 2px);margin:0 1px;padding:1px 3px;background:#0b1a3d;border:2px solid #4f72c0;box-shadow:1px 1px 0 #0a1020;text-align:center;line-height:1.2}
.chip .nm{font-size:9px;font-weight:700;color:#c3cde6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip .tm{font-size:9px;font-weight:700;color:#dcbc66;direction:ltr}
.chip .sb{font-size:8px;color:#9fb4e0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seat.off .chip{border-color:#4a5f96}.seat.off .tm{color:#d9c78a}
.seat.me .chip{border-color:#7dd3fc}.seat.duel .chip{border-color:#f87171}
.seat.empty .chip{visibility:hidden}
.chw{position:relative;height:44px;width:100%;display:flex;justify-content:center;align-items:flex-end;margin-top:2px}
.chw::after{content:"";position:absolute;left:50%;bottom:-3px;width:34px;height:4px;margin-left:-17px;background:rgba(0,0,20,.45)}
.chair{position:absolute;left:50%;bottom:0;width:30px;height:24px;margin-left:-15px;background:#6b4423;border:2px solid #3b2412;box-shadow:0 2px 0 #2a170b}
.chair::before{content:"";position:absolute;left:-2px;right:-2px;top:-8px;height:6px;background:#7d5230;border:2px solid #3b2412;border-bottom:0}
.seat.empty .chair{opacity:.5}
.ch{position:relative;z-index:1;width:40px;height:40px;image-rendering:pixelated;animation-delay:var(--d,0s);transform-origin:50% 100%}

.ch.sp{width:54px;height:54px}
.ch.cp{width:47px;height:47px}
#hallBox.hpause *,#hallBox.hpause *::before,#hallBox.hpause *::after{animation-play-state:paused!important}
/* studying: bob */
.seat.on .ch{animation:hbob 5s steps(1) infinite;animation-delay:var(--d,0s)}
@keyframes hbob{0%{transform:translateY(0)}50%{transform:translateY(-1px)}}
/* idle variants (stay in colour): nap / chill / stretch */
.seat.nap .ch{animation:nap 12s steps(1) infinite;animation-delay:var(--d,0s)}
@keyframes nap{0%{transform:translateY(2px) rotate(-3deg)}50%{transform:translateY(2px) rotate(-2deg)}}
.seat.chill .ch{animation:sway 10s steps(1) infinite;animation-delay:var(--d,0s)}
@keyframes sway{0%{transform:translateX(0) rotate(-1deg)}50%{transform:translateX(0) rotate(1deg)}}
.seat.str .ch{animation:strt 14s steps(1) infinite;animation-delay:var(--d,0s)}
@keyframes strt{0%{transform:scale(1,1)}70%{transform:scale(.97,1.05)}85%{transform:scale(1,1)}}

.dk{position:relative;z-index:2;height:15px;margin-top:-9px;width:100%;background:#a8743c;border-top:3px solid #c99660;border-bottom:4px solid #6b4423;box-shadow:0 3px 0 #3b2412}
.dk::before,.dk::after{content:"";position:absolute;bottom:-12px;width:4px;height:8px;background:#6b4423}
.dk::before{left:6px}.dk::after{right:6px}
.bk{position:absolute;left:50%;top:-9px;width:26px;height:13px;margin-left:-18px;background:var(--book) no-repeat center/100% 100%;image-rendering:pixelated}
.lp{position:absolute;left:50%;top:-10px;width:5px;height:10px;margin-left:-28px;background:linear-gradient(#c9a040 0 4px,#3b2412 4px)}
.seat.on .lp{box-shadow:0 -2px 6px 2px rgba(255,210,100,.2)}
.cup{position:absolute;left:50%;top:-8px;margin-left:12px;width:7px;height:6px;background:#f1f1f1;border:1px solid #555}
.cup b{position:absolute;left:0;top:-6px;width:2px;height:2px;background:#fff;animation:steam 4s steps(4) infinite}
.cup b+b{left:3px;animation-delay:-2s}
@keyframes steam{from{transform:translateY(0);opacity:.9}to{transform:translateY(-8px);opacity:0}}
.zz{position:absolute;right:2px;top:-4px;z-index:3;font:700 9px 'Pixelify Sans',monospace;color:#dbe4f0}
.zz.chill{color:#7dd3fc}.zz.str{color:#ffd96a}
.zz b{position:absolute;animation:zz 11s steps(6) infinite}.zz b+b{display:none}
@keyframes zz{from{transform:translate(0,6px);opacity:0}30%{opacity:1}to{transform:translate(4px,-6px);opacity:0}}

/* ---- milestone tiers ---- */
.bd{position:absolute;right:-3px;top:-8px;z-index:4;font-size:8px;line-height:1;letter-spacing:-1px;text-shadow:1px 1px 0 #0a1020}
.t1 .bd{color:#cd7f32}.t2 .bd{color:#dfe7f2}.t3 .bd{color:#ffd54a}
.t1 .bd::before{content:"★"}.t2 .bd::before{content:"★★"}.t3 .bd::before{content:"★★★"}
.seat.t1 .chip{border-color:#cd7f32}
.seat.t2 .chip{border-color:#dfe7f2}
.seat.t3 .chip{border-color:#ffd54a;box-shadow:0 0 0 1px #ffd54a,0 0 5px 1px rgba(255,213,74,.25)}
@keyframes gold{50%{box-shadow:0 0 0 1px #ffd54a,0 0 6px 2px rgba(255,213,74,.3)}}
.seat.t1 .chair{background:#3d6fb5;border-color:#b9ab88}
.seat.t2 .chair{background:#7a3fb0;border-color:#ffe08a}
.seat.t3 .chair{background:#ffd54a;border-color:#8a5c14}
.seat.t3 .chair::before{top:-15px;height:13px;background:#ffd54a;border-color:#8a5c14}
.seat.t1 .dk{border-top-color:#8fb4ff}
.seat.t2 .dk{background:#c9a040;border-top-color:#ffe08a;border-bottom-color:#8a6a1c}
.seat.t3 .dk{background:#ffd54a;border-top-color:#fff1b0;border-bottom-color:#a87a14}
.seat.t1 .lp{box-shadow:0 -2px 6px 2px rgba(255,210,100,.28)}
.aura{position:absolute;left:50%;bottom:4px;width:46px;height:46px;margin-left:-23px;z-index:0;background:radial-gradient(circle,rgba(125,211,252,.32) 0 35%,transparent 70%);}
.t3 .aura{width:60px;height:60px;margin-left:-30px;bottom:0;background:radial-gradient(circle,rgba(255,213,74,.45) 0 30%,rgba(255,120,30,.25) 52%,transparent 72%)}
@keyframes aur{0%{transform:scale(.95);opacity:.75}50%{transform:scale(1.03);opacity:1}100%{transform:scale(.95);opacity:.75}}
.orb{position:absolute;left:50%;top:18px;width:10px;height:6px;margin-left:-5px;z-index:3;background:var(--book) no-repeat center/100% 100%;image-rendering:pixelated;animation:orb 16s steps(1) infinite}
.orb.o2{animation-delay:-8s}
@keyframes orb{0%{transform:translate(-24px,0)}12.5%{transform:translate(-17px,-10px)}25%{transform:translate(0,-14px)}37.5%{transform:translate(17px,-10px)}50%{transform:translate(24px,0)}62.5%{transform:translate(17px,10px)}75%{transform:translate(0,14px)}87.5%{transform:translate(-17px,10px)}}
.sk{position:absolute;left:12%;top:10px;width:3px;height:3px;background:#fff;z-index:3;opacity:0;display:none}
.sk.s2{left:80%;top:26px;animation-delay:-.7s}
@keyframes tw{50%{opacity:1;box-shadow:0 0 0 1px #ffe9b8}}
.crw{position:absolute;left:50%;top:-5px;width:18px;height:10px;margin-left:-9px;z-index:4;background:var(--crown) no-repeat center/100% 100%;image-rendering:pixelated}
.tro{position:absolute;left:50%;top:-12px;width:8px;height:9px;margin-left:22px;background:var(--trophy) no-repeat center/100% 100%;image-rendering:pixelated}
.fw{position:absolute;left:50%;top:6px;width:2px;height:2px;z-index:5;opacity:0;
  box-shadow:-12px -8px #ff6b8a,12px -8px #ffd96a,0 -16px #7dd3fc,-16px 0 #8aff9a,16px 0 #ff9a4a,-10px 10px #c08aff,10px 10px #ffd96a;
  animation:fw 6s steps(6) infinite}
@keyframes fw{0%{transform:scale(.2);opacity:.75}60%{transform:scale(1);opacity:.75}100%{transform:scale(1.4);opacity:0}}

/* toast when someone hits a milestone */
.hall-toasts{position:absolute;top:106px;left:0;right:0;z-index:20;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none}
.toast{padding:3px 10px;font-size:11px;font-weight:700;color:#0a1020;background:#ffd54a;border:2px solid #0a1020;box-shadow:0 0 0 2px #b9ab88,3px 3px 0 #000;animation:tin .4s steps(4)}
@keyframes tin{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}

.hall-plant{position:absolute;bottom:8px;width:30px;height:36px;background:var(--plant) no-repeat center/100% 100%;image-rendering:pixelated}
.hall-cat{position:absolute;bottom:6px;left:2%;width:36px;height:25px;background:var(--cat) no-repeat 0 0/72px 25px;image-rendering:pixelated;filter:drop-shadow(0 2px 0 #0a1020);animation:catw 90s linear infinite,catf 1s steps(2) infinite}
@keyframes catf{to{background-position:-72px 0}}
@keyframes catw{0%{left:2%;transform:scaleX(1)}48%{left:calc(100% - 40px);transform:scaleX(1)}50%{left:calc(100% - 40px);transform:scaleX(-1)}98%{left:2%;transform:scaleX(-1)}100%{left:2%;transform:scaleX(1)}}
.hall-empty{position:relative;z-index:2;text-align:center;font-size:11px;color:#b9ab88;margin-top:14px;text-shadow:1px 1px 0 #0a1020}

/* ---- phone: fewer decorations, tighter layout ---- */
@media (max-width:480px){
  #hallBox{border-width:4px}
  .hall-frame,.hall-clock,.hall-ivy,.hall-ban,.hall-sc,.hall-lamp,.hall-cat,.cd{display:none}
  .hall-wall{height:78px}
  .hall-crest{top:18px}
  .hall-pillar{width:6px}
  .hall-pillar::before,.hall-pillar::after{display:none}
  .hall-floor{padding:10px 12px 34px}
  .hall-cap{font-size:10px;margin-bottom:18px}
  .hall-vase{width:24px;height:28px;top:4px}
  .hall-plant{width:22px;height:27px}
  .hall-grid{--rug:34px;gap:10px 6px}
  .chip .sb{display:none}
  .lp,.sk,.orb.o2{display:none}
  .tbl{padding-bottom:10px}
}`;
  document.head.appendChild(st);
  if (!document.getElementById('ev-pixfont')) {
    const k = document.createElement('link'); k.id = 'ev-pixfont'; k.rel = 'stylesheet';
    k.href = 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&display=swap'; document.head.appendChild(k);
  }

  // third button next to Names / Library
  function addHallBtn() {
    if (document.getElementById('rvHall')) return;
    const st = 'padding:5px 12px;border-radius:8px;background:#1e293b;color:#e2e8f0;font-size:12px;border:0';
    let tg = document.querySelector('#roomTab .rv-tg'), own = false;
    if (!tg && rl && rl.parentNode) {
      own = true; tg = document.createElement('div'); tg.className = 'rv-tg'; tg.style.cssText = 'display:flex;gap:6px;margin-bottom:8px';
      const l = document.createElement('button'); l.id = 'rvList'; l.className = 'rv-b'; l.style.cssText = st; l.textContent = 'Names';
      l.setAttribute('onclick', "localStorage.setItem('" + VKEY + "','list');renderRoom()");
      tg.appendChild(l); rl.parentNode.insertBefore(tg, rl);
    }
    if (!tg) return;
    const b = document.createElement('button'); b.id = 'rvHall'; b.className = 'rv-b'; if (own) b.style.cssText = st;
    b.setAttribute('onclick', 'setHall()'); tg.appendChild(b);
  }
  window.setHall = function () { localStorage.setItem(VKEY, 'hall'); renderRoom(); };

  const rl = document.getElementById('roomList');
  let box = document.getElementById('hallBox');
  if (rl && !box) { box = document.createElement('div'); box.id = 'hallBox'; box.style.display = 'none'; rl.parentNode.insertBefore(box, rl); }
  if (box) [['--floor', FLOOR], ['--wall', WALL], ['--shelf', SHELF], ['--plant', PLANT], ['--cat', CAT], ['--book', BOOK], ['--vase', VASE], ['--crown', CROWN], ['--trophy', TROPHY]].forEach(([k, v]) => box.style.setProperty(k, v));

  // toast layer (kept outside innerHTML so it survives re-renders)
  const tc = document.createElement('div'); tc.className = 'hall-toasts';
  function toast(txt) {
    const d = document.createElement('div'); d.className = 'toast'; d.textContent = txt; tc.appendChild(d);
    setTimeout(() => d.remove(), 5200);
  }

  // turn the character PNGs into real low-res pixel art (cached)
  const PXC = {}, PXW = {};
  function pixLoad(src, cb) {
    if (PXC[src]) { if (cb) cb(); return; }
    (PXW[src] = PXW[src] || []).push(cb || (() => {}));
    if (PXW[src].length > 1) return;
    const done = () => PXW[src].splice(0).forEach(f => f());
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = c.height = 30;
        const x = c.getContext('2d'), r = Math.min(30 / im.width, 30 / im.height), w = im.width * r, h = im.height * r;
        x.drawImage(im, (30 - w) / 2, (30 - h) / 2, w, h);
        const d = x.getImageData(0, 0, 30, 30);
        for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
        x.putImageData(d, 0, 0);
        // bake a 1px dark outline into the sprite (replaces four CSS drop-shadow filters per character: much lighter on phones)
        const o = document.createElement('canvas'); o.width = o.height = 32;
        const ox = o.getContext('2d'), od = ox.createImageData(32, 32), sd = d.data;
        const A = (a, b) => (a < 0 || b < 0 || a >= 30 || b >= 30) ? 0 : sd[(b * 30 + a) * 4 + 3];
        for (let yy = 0; yy < 32; yy++) for (let xx = 0; xx < 32; xx++) {
          const sx = xx - 1, sy = yy - 1, i = (yy * 32 + xx) * 4;
          if (A(sx, sy)) { const j = (sy * 30 + sx) * 4; od.data[i] = sd[j]; od.data[i + 1] = sd[j + 1]; od.data[i + 2] = sd[j + 2]; od.data[i + 3] = 255; }
          else if (A(sx - 1, sy) || A(sx + 1, sy) || A(sx, sy - 1) || A(sx, sy + 1)) { od.data[i] = 10; od.data[i + 1] = 16; od.data[i + 2] = 32; od.data[i + 3] = 255; }
        }
        ox.putImageData(od, 0, 0); PXC[src] = o.toDataURL();
      } catch (e) { PXC[src] = src; }
      done();
    };
    im.onerror = () => { PXC[src] = src; done(); };
    im.src = src;
  }
  function pixImg(img) {
    const src = img.dataset.pix;
    pixLoad(src, () => { if (img.isConnected) img.src = PXC[src]; });
  }


  function secs(m) {
    if (String(m.user_id).startsWith('bot-')) return m.live_seconds || 0;
    if (m.user_id === user.id && (running || base > 0)) return base;
    const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0;
    const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
    return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, PRES_EVERY + PRES_GRACE) : el) : 0);
  }
  let myCur = 0, myCurAt = 0;
  const lvl = m => {
    const e = (typeof lbData !== 'undefined' && lbData || []).find(x => x.user_id === m.user_id);
    let n;
    if (m.user_id === user.id) { if (Date.now() - myCurAt > 5000) { myCur = fireState().cur; myCurAt = Date.now(); } n = myCur; }
    else n = m.fakeStreak || (e ? +e.streak || 0 : 1);
    return levelOf(Math.max(1, n));
  };

  const prev = window.renderRoom;
  window.renderRoom = function () {
    prev();
    try { hall(); } catch (e) { console.error('hall', e); }
  };

  function hall() {
    if (!box) return;
    addHallBtn(); const cur = view(), on = cur === 'hall';
    box.classList.toggle('hpause', document.hidden);
    box.style.display = on ? '' : 'none'; if (rl) rl.style.display = on ? 'none' : '';
    ['List', 'Lib', 'Hall'].forEach(k => { const b = document.getElementById('rv' + k); if (b) b.classList.toggle('on', cur === k.toLowerCase()); });
    const hb = document.getElementById('rvHall'); if (hb) hb.innerHTML = '<i class="fa-solid fa-building-columns"></i> ' + (fa() ? 'سالن' : 'Hall');
    if (!on || !user || document.getElementById('roomTab').classList.contains('hidden')) return;

    // bots keep a fixed seat (they never jump when they rest); real people sort studying-first
    const pri = m => (String(m.user_id).startsWith('bot-') || m.is_studying) ? 1 : 0;
    const cmp = (a, b) => (pri(b) - pri(a)) || String(a.user_id).localeCompare(String(b.user_id));
    // anti-flicker: someone missing from one fetch keeps their seat for 40 s
    const rn = window.evRoomNo ? window.evRoomNo() : 0; if (box._rn !== rn) { box._rn = rn; box._seen = {}; }   // changed hall: forget the old hall's people at once
    const nowT = Date.now(), seen = box._seen || (box._seen = {});
    roomRows.forEach(m => { seen[m.user_id] = { m: m, t: nowT }; });
    const keep = roomRows.slice();
    Object.keys(seen).forEach(id => { if (nowT - seen[id].t > 40000) delete seen[id]; else if (!roomRows.some(x => x.user_id === id)) keep.push(seen[id].m); });
    const all = keep.sort(cmp), MAXS = 30;
    let rows = all, more = 0;
    if (all.length > MAXS) {   // you and your duel partner always keep a seat; the rest fill up to 30
      const ds0 = duelIds(), must = all.filter(m => m.user_id === user.id || ds0.has(m.user_id));
      rows = must.concat(all.filter(m => !must.includes(m))).slice(0, MAXS).sort(cmp); more = all.length - rows.length;
    }
    const ds = duelIds(), hr = new Date().getHours(), night = hr < 6 || hr >= 18;
    const tiers = {}; rows.forEach(m => { tiers[m.user_id] = tierOf(secs(m)); });
    const sig = (fa() ? 'f' : 'e') + (night ? 'n' : 'd') + more + rows.map(m => { const di = duelInfo(m.user_id); return [m.user_id, m.is_studying ? 1 : 0, m.username, unpackSubject(m.current_subject).sub, (typeof skinFor === 'function' ? skinFor(m.user_id === user.id && typeof myName === 'function' ? myName() : m.username, lvl(m)) : lvl(m)), ds.has(m.user_id) ? 1 : 0, di && di.lead ? 1 : 0, tiers[m.user_id]].join(','); }).join('|');
    if (box._sig !== sig) {
      box._sig = sig;

      // detect people who just crossed 3h / 6h / 10h
      const old = box._tiers, up = new Set();
      if (old) rows.forEach(m => { if ((m.user_id in old) && tiers[m.user_id] > old[m.user_id]) up.add(m.user_id); });
      box._tiers = tiers;
      up.forEach(id => {
        const m = rows.find(x => x.user_id === id), t = tiers[id];
        toast(fa() ? `🎉 ${m.username} · ${TIER_H[t]} ساعت مطالعه · ${TIER_NAME()[t]}!` : `🎉 ${m.username} · ${TIER_H[t]}h · ${TIER_NAME()[t]}!`);
      });

      let k = 0;
      const seat = m => {
        if (!m) return '<div class="seat empty"><div class="chip">.</div><div class="chw"><i class="chair"></i></div><div class="dk"></div></div>';
        const onS = !!m.is_studying, me = m.user_id === user.id, di = duelInfo(m.user_id), s = secs(m), sub = unpackSubject(m.current_subject).sub, src = (typeof skinFor === 'function' ? skinFor(m.user_id === user.id && typeof myName === 'function' ? myName() : m.username, lvl(m)) : SIMG[lvl(m)]);
        const tr = tiers[m.user_id], v = hv(m.user_id), vc = ['nap', 'chill', 'str'][v], lu = up.has(m.user_id);
        const idle = [['z', 'z'], ['♪', '♫'], ['~', '~']][v];
        return `<div class="seat ${onS ? 'on' : 'off ' + vc} t${tr} ${lu ? 'lvup' : ''} ${ds.has(m.user_id) ? 'duel' : ''} ${me ? 'me' : ''}" style="--d:-${(k++ * 0.37).toFixed(2)}s">
          <div class="chip">${tr ? '<i class="bd"></i>' : ''}<div class="nm">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${me ? (fa() ? ' (تو)' : ' (You)') : ''}</div><div class="tm" data-uid="${esc(m.user_id)}">${hms(s)}</div>${sub ? `<div class="sb">${esc(sub)}</div>` : ''}</div>
          <div class="chw">${tr >= 2 ? '<i class="aura"></i><i class="orb"></i><i class="orb o2"></i>' : ''}<i class="chair"></i><img class="ch${src.indexOf('_sprout') > -1 ? ' sp' : /\/(black|red)\.png/.test(src) ? ' cp' : ''}" src="${PXC[src] || 'data:image/gif;base64,R0lGODlhAQABAAAAACw='}" data-pix="${src}" alt="">${tr >= 3 ? '<i class="crw"></i>' : ''}${tr >= 1 ? '<i class="sk"></i><i class="sk s2"></i>' : ''}${tr >= 3 || lu ? '<i class="fw"></i>' : ''}${onS ? '' : `<span class="zz ${vc}"><b>${idle[0]}</b><b>${idle[1]}</b></span>`}</div>
          <div class="dk"><i class="lp"></i><i class="bk"></i>${onS || v === 1 ? '<span class="cup"><b></b><b></b></span>' : ''}${tr >= 3 ? '<i class="tro"></i>' : ''}</div></div>`;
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
      const studying = all.length; // everyone in the hall counts, including those on a break
      box.innerHTML = `<div class="hall-wall"><div class="hall-shelf l"></div><div class="hall-shelf r"></div><i class="hall-frame" style="left:9%"></i><i class="hall-frame" style="right:9%"></i><i class="hall-crest"></i><i class="hall-ivy"></i><i class="hall-clock"></i><i class="hall-ban" style="left:35%"></i><i class="hall-ban" style="left:60%"></i><i class="hall-sc" style="left:31%"></i><i class="hall-sc" style="left:67%"></i></div>
        <div class="hall-floor"><i class="hall-pillar l"></i><i class="hall-pillar r"></i><i class="hall-vase" style="left:9%"></i><i class="hall-vase" style="right:9%"></i>
        <div class="hall-cap">📚 ${fa() ? 'سالن مطالعه' : 'Studying Hall'} · ${studying} ${fa() ? 'نفر در حال مطالعه' : 'studying'}</div>
        <div class="hall-dais"><i class="cd l"></i><i class="cd r"></i></div>
        <div class="hall-grid"><i class="hall-rug"></i>${tables}</div>${more ? `<div class="hall-empty">+${more} ${fa() ? 'نفر دیگر' : 'more'}</div>` : ''}${rows.length ? '' : `<div class="hall-empty">${fa() ? 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن!' : 'Nobody is studying right now. Start your timer!'}</div>`}
        <i class="hall-door"></i><i class="hall-lamp" style="left:calc(50% - 60px)"></i><i class="hall-lamp" style="left:calc(50% + 52px)"></i>
        <i class="hall-plant" style="left:14px"></i><i class="hall-plant" style="right:14px"></i><i class="hall-cat"></i></div>`;
      box.style.setProperty('--win', winSvg(night));
      box.appendChild(tc);
      box.querySelectorAll('img[data-pix]').forEach(pixImg);
      if (up.size) setTimeout(() => {
        box.querySelectorAll('.seat.lvup').forEach(e => e.classList.remove('lvup'));
        box.querySelectorAll('.seat:not(.t3) .fw').forEach(e => e.remove());
      }, 3200);
    }
    box.querySelectorAll('.tm[data-uid]').forEach(el => {
      const m = roomRows.find(x => x.user_id === el.dataset.uid);
      if (m) { const t = hms(secs(m)); if (el.textContent !== t) el.textContent = t; }
    });
  }
  document.addEventListener('visibilitychange', () => { if (box) box.classList.toggle('hpause', document.hidden); });
  Object.values(SIMG).concat(typeof SPIMG !== 'undefined' ? Object.values(SPIMG) : []).forEach(s => pixLoad(s, () => { if (box && box._sig) { box._sig = ''; try { hall(); } catch (e) {} } }));
  hall();
})();
