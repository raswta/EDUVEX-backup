// EDUVEX — ADHD Control Pro v8 (add-on). Load AFTER the main script.
// The stopwatch ALWAYS works on its own. This add-on is an optional camera "watcher".
// Camera frames are processed on this device only; nothing is uploaded.
(() => {
  const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  const GS = 'https://storage.googleapis.com/mediapipe-models/';
  // Bigger model first (finds small / partly hidden phones better); falls back to the light one.
  // Each candidate is checked with a quick request first; a missing / blocked (403) / slow URL is skipped.
  // Order: 1) your own copy in the repo (works everywhere, offline)  2) jsDelivr mirror (reachable where Google storage is blocked)  3) Google storage
  const JD = 'https://cdn.jsdelivr.net/npm/ptmaker-vision-models@1.1.0/';
  const PHONE_MODELS = ['models/efficientdet_lite0.tflite',
                        JD + 'efficientdet_lite0.tflite',
                        GS + 'object_detector/efficientdet_lite0/int8/1/efficientdet_lite0.tflite',
                        GS + 'object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite',
                        GS + 'object_detector/efficientdet_lite0/float32/1/efficientdet_lite0.tflite'];
  const POSE_MODEL = GS + 'pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
  const POSE_MODELS = ['models/pose_landmarker_lite.task', JD + 'pose_landmarker_lite.task', POSE_MODEL];

  const get = (k, d) => localStorage.getItem('ev_adhd_' + k) ?? d;
  const set = (k, v) => localStorage.setItem('ev_adhd_' + k, v);
  const el = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtT = s => { s = Math.max(0, Math.floor(s)); const p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; };
  const mmss = s => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

  const more = document.querySelector('.tab-btn[data-t="moreTab"]');
  const moreTab = el('moreTab');
  if (!more || !moreTab || typeof window.toggleTimer !== 'function') return;
  if (window.__evAdhdLoaded) return; window.__evAdhdLoaded = 'v9';

  more.insertAdjacentHTML('beforebegin',
    '<button class="tab-btn" data-t="adhdTab" onclick="tab(\'adhdTab\')">ADHD Control</button>');

  moreTab.insertAdjacentHTML('beforebegin', `
  <div id="adhdTab" class="tab hidden">
    <div class="card space-y-3" data-col="1">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <h3 class="text-sm font-semibold text-violet-300"><i class="fa-solid fa-eye text-violet-400 mr-1"></i> ADHD Control</h3>
        <div class="flex items-center gap-1.5">
          <span id="adPhoneCountBadge" class="text-[11px] px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-700/50">📱 0</span>
          <span id="adPomoBadge" class="text-[11px] px-2 py-0.5 rounded-full bg-violet-950 text-violet-300 border border-violet-700/60">Focus</span>
        </div>
      </div>

      <div id="adTips" class="relative rounded-xl bg-violet-950/40 border border-violet-700/40 p-3 pr-8 space-y-2">
        <button id="adTipsX" type="button" class="absolute top-2 right-2 text-slate-400 hover:text-white" title="Hide tour"><i class="fa-solid fa-xmark"></i></button>
        <div class="text-[10px] text-violet-300/80 font-semibold tracking-wide uppercase">Quick tour · <span id="adTourN">1/8</span></div>
        <div id="adTourBody" class="min-h-[96px] space-y-1"></div>
        <div class="flex items-center justify-between gap-2 pt-1">
          <button id="adTourPrev" type="button" class="btn bg-slate-800 hover:bg-slate-700 !py-1 !px-3 text-xs">Back</button>
          <div id="adTourDots" class="flex items-center gap-1"></div>
          <button id="adTourNext" type="button" class="btn bg-violet-600 hover:bg-violet-500 !py-1 !px-3 text-xs">Next</button>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button id="adBtn" class="btn flex-1"></button>
        <button id="adPipBtn" type="button" class="btn bg-slate-700 hover:bg-slate-600 !px-3 text-xs">PiP</button>
      </div>

      <div id="adState" class="text-sm font-semibold text-center text-slate-200"></div>
      <div id="adStats" class="text-[11px] text-center text-slate-400"></div>

      <details class="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
        <summary class="text-xs font-semibold text-violet-300 cursor-pointer select-none">Settings &amp; tools (tap to open)</summary>
        <div class="pt-3 space-y-3">
          <div id="adPomoInfo" class="text-[11px] text-slate-400">Active: Focus</div>

          <div><label class="lbl">Strictness</label>
            <select id="adPreset" class="inp"><option value="easy">Easy (relaxed)</option><option value="normal">Normal</option><option value="strict">Strict (catches fast)</option><option value="custom">Custom</option></select><div class="text-[11px] text-slate-400 leading-snug mt-0.5">How fast it reacts. Easy = forgiving, Strict = pauses quickly.</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right">سختگیری: «Easy» ملایم است، «Strict» سریع پاز می‌کند.</div></div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div><label class="lbl">Phone (s)</label><input id="adPhone" type="number" min="1" class="inp"></div>
            <div><label class="lbl">Away (s)</label><input id="adAway" type="number" min="5" class="inp"></div>
            <div><label class="lbl">Turn L/R (s)</label><input id="adSide" type="number" min="5" class="inp"></div>
            <div><label class="lbl">Auto-resume (s)</label><input id="adAutoRes" type="number" min="5" class="inp"></div>
          </div>
          <div><div class="text-[11px] text-slate-400 leading-snug mt-0.5">Seconds before it pauses: <b>Phone</b> = phone seen · <b>Away</b> = you left the seat · <b>Turn L/R</b> = looking sideways · <b>Auto-resume</b> = how long it may restart by itself (after that, tap Resume).</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right">ثانیه‌ها: «Phone» دیدن گوشی، «Away» ترک صندلی، «Turn» نگاه به کنار، «Auto-resume» مدتی که خودش دوباره شروع می‌کند (بعدش باید خودتان Resume بزنید).</div></div>

          <div class="space-y-1.5 text-xs text-slate-300">
            <div><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="adLiteMode"> Lite / Battery Saver (640x480, slower checks)</label><div class="text-[11px] text-slate-400 leading-snug mt-0.5 pl-6">Saves battery and works on weak phones.</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right pr-0">کم‌مصرف: باتری کمتر، برای گوشی‌های ضعیف.</div></div>
            <div><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="adAllowDown"> Allow looking down (book / iPad)</label><div class="text-[11px] text-slate-400 leading-snug mt-0.5 pl-6">Looking down is OK (reading a book).</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right pr-0">نگاه به پایین (کتاب/آیپد) مشکلی ندارد.</div></div>
            <div><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="adDrowsyCheck"> Remind if drowsy / head drops motionless</label><div class="text-[11px] text-slate-400 leading-snug mt-0.5 pl-6">Beeps if your head drops and stays still.</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right pr-0">اگر سرتان افتاد و بی‌حرکت ماند هشدار می‌دهد.</div></div>
            <div><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="adEyeBreak"> Eye-break reminder every 20 min of studying</label><div class="text-[11px] text-slate-400 leading-snug mt-0.5 pl-6">Every 20 min: look far away for 20 s.</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right pr-0">هر ۲۰ دقیقه: ۲۰ ثانیه به دور نگاه کنید.</div></div>
            <div><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="adHide"> Pause when leaving browser / app</label><div class="text-[11px] text-slate-400 leading-snug mt-0.5 pl-6">Pauses if you switch to another app.</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right pr-0">با رفتن به برنامه دیگر، تایمر پاز می‌شود.</div></div>
          </div>

          <div class="flex flex-wrap gap-2">
            <button id="adDiagBtn" type="button" class="btn bg-slate-800 hover:bg-slate-700 text-xs flex-1"><i class="fa-solid fa-stethoscope mr-1"></i> Camera self-test</button>
            <button id="adTipsShow" type="button" class="btn bg-slate-800 hover:bg-slate-700 text-xs flex-1">Show quick tour</button>
          </div>
          <div><div class="text-[11px] text-slate-400 leading-snug mt-0.5"><b>Camera self-test</b>: if your camera does not work, tap it and send me a screenshot of the list.</div><div dir="rtl" class="text-[10px] text-slate-500 leading-5 text-right">«Camera self-test»: اگر دوربین کار نکرد روی آن بزنید و عکس صفحه را برایم بفرستید.</div></div>
          <pre id="adDiag" class="hidden whitespace-pre-wrap break-words text-[11px] leading-relaxed text-slate-200 bg-slate-950 border border-slate-800 rounded-lg p-2.5"></pre>

          <div id="adLog" class="space-y-1.5 text-[11px] text-slate-400 max-h-40 overflow-y-auto border-t border-slate-800/80 pt-2"></div>
          <p class="text-[10px] text-slate-500">Snapshots are kept in memory only and disappear when you close the app.</p>
        </div>
      </details>
    </div>
  </div>`);

  // Floating dock (blue frame): camera + subject + time + Pause/Resume + change subject
  document.body.insertAdjacentHTML('beforeend', `
  <div id="adDock" style="display:none;position:fixed;right:10px;bottom:10px;width:172px;z-index:46;flex-direction:column;gap:6px;padding:7px;background:#0f172a;border:2px solid var(--a5,#3b82f6);border-radius:14px;box-shadow:0 10px 25px rgba(0,0,0,.45);transition:box-shadow .2s">
    <video id="adVideo" muted playsinline autoplay style="display:none;width:100%;border-radius:10px;transform:scaleX(-1)"></video>
    <canvas id="adCropCanvas" width="512" height="384" style="display:none"></canvas>
    <canvas id="adDiffCanvas" width="64" height="48" style="display:none"></canvas>
    <div id="adDockSubj" class="text-xs font-bold text-center truncate" style="color:#93c5fd"></div>
    <div id="adDockTopic" class="text-[10px] text-slate-400 text-center truncate" style="display:none"></div>
    <div id="adDockTime" class="font-mono text-lg font-bold text-center text-slate-100 leading-none">00:00:00</div>
    <div id="adDockPomo" class="text-[11px] text-center font-mono text-amber-300" style="display:none"></div>
    <div class="flex items-center justify-between gap-1 text-[10px] text-slate-200 leading-tight font-medium">
      <span id="adDockSt" class="truncate"></span>
      <span id="adDockPhones" class="shrink-0 text-rose-300 bg-rose-950/60 rounded px-1.5 py-0.5">📱 0</span>
    </div>
    <button id="adDockCam" type="button" class="btn bg-slate-800 hover:bg-slate-700 !py-1 text-[11px]"></button>
    <button id="adDockBtn" type="button" class="btn bg-blue-600 hover:bg-blue-500 !py-1.5 text-xs"></button>
    <select id="adDockSub" class="inp !py-1.5 !px-2 text-xs"></select>
  </div>`);

  const video = el('adVideo');
  // Picture-in-Picture shows a canvas (camera + coloured frame + one line: phone detected / not), not the raw video
  document.body.insertAdjacentHTML('beforeend', '<video id="adPipVideo" muted playsinline style="position:fixed;left:0;top:0;width:160px;height:120px;opacity:.01;pointer-events:none;z-index:-1"></video>');
  const pipVideo = el('adPipVideo');
  const pipCanvas = document.createElement('canvas'); pipCanvas.width = 360; pipCanvas.height = 270;
  const pipCtx = pipCanvas.getContext('2d');
  let pipStream = null, pipTimer = null, phoneUntil = 0;
  try { pipStream = pipCanvas.captureStream ? pipCanvas.captureStream(10) : null; if (pipStream) pipVideo.srcObject = pipStream; } catch (e) { pipStream = null; }
  const cropCanvas = el('adCropCanvas');
  const cropCtx = cropCanvas.getContext('2d', { willReadFrequently: true });
  const diffCanvas = el('adDiffCanvas');
  const diffCtx = diffCanvas.getContext('2d', { willReadFrequently: true });

  let on = get('on', '0') === '1';
  let camMode = 'auto'; // auto = follows the timer, on = I opened it by hand, off = I closed it by hand
  let stream = null, models = null, starting = null;
  let failCount = 0, failedAt = 0, lastRun = 0, lastFull = 0, lastTs = 0, prevFrame = null;
  let calibSamples = [], seatY = null, calibStart = 0, calibrated = false;
  let awaySince = 0, sideSince = 0, phoneSince = 0, phoneLast = 0, phoneHits = 0, darkN = 0;
  let phoneCount = 0, phoneTimes = [], lastPhoneBriefAt = 0;
  let lastNoseY = null, stillDownSince = 0, drowsyWarnedAt = 0, awayWhy = '';
  let autoPausedAt = 0, autoPauseClearSince = 0, warn = false;
  let hiddenAt = 0, bgRuns = 0, hadCamOnHide = false, adWL = null, wlBusy = false, actx = null;
  const origToggle = window.toggleTimer;
  let forceCpu = false, detErr = 0, lastBest = 0, loadStage = '', loadT0 = 0;
  const dbg = { runs: 0, pose: false, vis: 0, ms: 0 };
  let focusPending = 0, lastFocusTs = 0, lastEyeBase = 0, sayLockUntil = 0, sayLockMsg = '';
  const warned = { phone: false, away: false, side: false };

  const isLite = () => !!(el('adLiteMode') && el('adLiteMode').checked);
  const inRest = () => typeof pomo !== 'undefined' && pomo && typeof pState !== 'undefined' && pState === 'rest';
  const pipOn = () => pipActive();

  // ---------- small helpers ----------
  const say = t => {
    if (Date.now() < sayLockUntil) t = sayLockMsg;
    if (el('adState')) el('adState').textContent = t;
    if (el('adDockSt')) el('adDockSt').textContent = t;
  };
  const paintCounters = () => {
    if (el('adPhoneCountBadge')) el('adPhoneCountBadge').textContent = `📱 ${phoneCount}`;
    if (el('adDockPhones')) el('adDockPhones').textContent = `📱 ${phoneCount}`;
  };
  function logLine(text, snap) {
    const box = el('adLog'); if (!box) return;
    const line = document.createElement('div'); line.className = 'flex items-center gap-2';
    if (snap) { const i = new Image(); i.src = snap; i.style.cssText = 'width:56px;border-radius:6px;transform:scaleX(-1)'; line.appendChild(i); }
    const s = document.createElement('span'); s.textContent = `${new Date().toLocaleTimeString()} · ${text}`; line.appendChild(s);
    box.prepend(line);
    while (box.children.length > 25) box.lastChild.remove();
  }
  function snapshot() {
    try {
      if (!stream || video.readyState < 2) return '';
      const c = document.createElement('canvas'); c.width = 160; c.height = 120;
      c.getContext('2d').drawImage(video, 0, 0, 160, 120);
      return c.toDataURL('image/jpeg', 0.6);
    } catch (e) { return ''; }
  }
  function primeAudio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {} }
  function alarm() {
    try { navigator.vibrate && navigator.vibrate([300, 100, 300]); } catch (e) {}
    try {
      primeAudio(); if (!actx) return;
      [0, 0.25].forEach(t => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; g.gain.value = 0.18; o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + t); o.stop(actx.currentTime + t + 0.18); });
    } catch (e) {}
  }
  function blip() {                    // short warning beep shortly BEFORE a pause happens
    try { navigator.vibrate && navigator.vibrate(120); } catch (e) {}
    try { primeAudio(); if (!actx) return; const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 660; g.gain.value = 0.12; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.12); } catch (e) {}
  }
  const dkey = () => (typeof dayKey === 'function' ? dayKey(new Date()) : new Date().toISOString().slice(0, 10));
  const statsGet = () => { let st = null; try { st = JSON.parse(get('stats', 'null')); } catch (e) {} return (st && st.day === dkey()) ? st : { day: dkey(), phone: 0, away: 0, side: 0, focus: 0 }; };
  function statBump(k, n) { const st = statsGet(); st[k] = (st[k] || 0) + (n || 1); set('stats', JSON.stringify(st)); }
  const hmin = sec => { const m = Math.floor(sec / 60); return m >= 60 ? Math.floor(m / 60) + 'h ' + (m % 60) + 'm' : m + 'm'; };
  function renderStats() {
    const st = statsGet(), box = el('adStats'); if (!box) return;
    box.textContent = 'Today: ' + hmin(st.focus || 0) + ' watched & focused · 📱 ' + st.phone + ' · away ' + st.away + ' · turned ' + st.side;
  }
  function eyeBreak() {
    sayLockMsg = '👀 Look far away for 20 seconds'; sayLockUntil = Date.now() + 20000;
    el('adState').textContent = sayLockMsg; el('adDockSt').textContent = sayLockMsg;
    logLine('eye-break reminder'); alarm();
    if (typeof notify === 'function') notify('EDUVEX', '20 minutes passed: look at something far away for 20 seconds 👀', 'ev-adhd-eye');
  }
  // take back time that was counted while the page was frozen (only used with "pause when leaving app")
  function deduct(sec) {
    sec = Math.min(Math.floor(sec), base); if (sec <= 0) return;
    base -= sec; let cut = sec;
    for (const k of [curSub, ...Object.keys(segs)]) { if (cut <= 0) break; const t = Math.min(segs[k] || 0, cut); if (t) { segs[k] -= t; cut -= t; } }
    try { persist(); draw(); } catch (e) {}
  }
  async function wakeCheck() {
    if (wlBusy || !('wakeLock' in navigator)) return;
    wlBusy = true;
    try {
      const want = on && !!stream && running;
      if (want && !adWL && !document.hidden) { adWL = await navigator.wakeLock.request('screen'); adWL.addEventListener('release', () => { adWL = null; }); }
      else if (!want && adWL) { await adWL.release(); adWL = null; }
    } catch (e) {} finally { wlBusy = false; }
  }

  // ---------- Pomodoro (follows the site's own Pomodoro) ----------
  function paintPomodoro() {
    const rest = inRest();
    if (el('adPomoBadge')) el('adPomoBadge').textContent = rest ? 'Rest (Break)' : 'Focus';
    if (el('adPomoInfo')) el('adPomoInfo').textContent = rest ? 'Rest break active: camera watching is paused' : 'Focus active: camera watching is on';
  }

  const paint = () => {
    const b = el('adBtn'); if (!b) return;
    b.textContent = on ? 'ADHD Control: ON (tap to turn off)' : 'Turn on ADHD Control (optional)';
    b.className = 'btn flex-1 ' + (on ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-blue-600 hover:bg-blue-500');
    paintPomodoro(); paintCounters();
  };

  function paintDock() {
    const dock = el('adDock'); if (!dock) return;
    const appEl = el('app'), appOn = appEl ? !appEl.classList.contains('hidden') : true;
    dock.style.display = (on && appOn) ? 'flex' : 'none';
    dock.style.boxShadow = warn ? '0 0 0 3px rgba(239,68,68,.6),0 10px 25px rgba(0,0,0,.45)' : '0 10px 25px rgba(0,0,0,.45)';
    video.style.display = stream ? 'block' : 'none';

    const subj = typeof curSub !== 'undefined' ? curSub : '';
    el('adDockSubj').textContent = '📘 ' + (subj || '—');
    const tp = (typeof tops !== 'undefined' && tops[subj]) || '';
    el('adDockTopic').textContent = tp ? '🏷 ' + tp : ''; el('adDockTopic').style.display = tp ? 'block' : 'none';
    el('adDockTime').textContent = fmtT(typeof base !== 'undefined' ? base : 0);

    const pl = el('adDockPomo');
    if (typeof pomo !== 'undefined' && pomo) {
      const left = pLeft > 0 ? pLeft : (pState === 'study' ? (+el('pomoStudy').value || 50) : (+el('pomoRest').value || 10)) * 60;
      pl.textContent = (pState === 'rest' ? '☕ Rest ' : '📖 Study ') + mmss(left); pl.style.display = 'block';
    } else pl.style.display = 'none';

    el('adDockCam').textContent = camMode === 'off' ? '📷 Camera off (tap to open)' : stream ? '📷 Camera on (tap to close)' : '📷 Open camera';
    const b = el('adDockBtn');
    b.textContent = running ? 'Pause' : (base > 0 ? 'Resume' : 'Start');
    b.className = 'btn !py-1.5 text-xs ' + (running ? 'bg-amber-600 hover:bg-amber-500' : 'bg-blue-600 hover:bg-blue-500');

    const s = el('adDockSub');
    if (typeof subjects !== 'undefined' && Array.isArray(subjects)) { // (subjects is a script-level let, NOT window.subjects)
      const list = subjects.join('|');
      if (s._l !== list) { s._l = list; s.innerHTML = subjects.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join(''); }
      if (document.activeElement !== s && s.value !== subj && subjects.includes(subj)) s.value = subj;
    }
    paintPomodoro();
  }

  // ---------- pause / auto-resume ----------
  function pause(reason, force) {
    if (!running) return;
    sayLockUntil = 0;
    if (!force && (!live() || !models)) return; // no working camera = this add-on can never pause your timer
    const snap = snapshot();
    origToggle();
    autoPausedAt = Date.now(); autoPauseClearSince = 0;
    logLine(`paused: ${reason}`, snap);
    say('Paused: ' + reason);
    alarm();
    if (typeof notify === 'function') notify('EDUVEX', 'Stopwatch paused: ' + reason, 'ev-adhd');
    paintDock();
  }
  function tryAutoResume(clearNow) {
    if (running || !autoPausedAt) return;
    if (!(base > 0)) { autoPausedAt = 0; return; } // timer was finished meanwhile: never start a new one by itself
    const maxMs = Math.max(5, +el('adAutoRes').value || 60) * 1000;
    if (Date.now() - autoPausedAt > maxMs) {
      autoPausedAt = 0; autoPauseClearSince = 0;
      say('Long pause — tap Resume'); logLine('pause too long: manual resume required');
      return;
    }
    if (clearNow) {
      autoPauseClearSince ||= performance.now();
      if (performance.now() - autoPauseClearSince >= 1500) {
        autoPausedAt = 0; autoPauseClearSince = 0;
        origToggle(); resetTrackers();
        logLine('auto-resumed'); say('Studying'); paintDock();
      }
    } else autoPauseClearSince = 0;
  }
  function resetTrackers() {
    awaySince = sideSince = phoneSince = phoneHits = stillDownSince = 0; darkN = 0;
    seatY = null; calibSamples = []; calibrated = false; calibStart = performance.now(); warn = false;
  }

  // ---------- models / camera ----------
  async function loadModels() {
    if (models) return models;
    const T = (p, ms, what) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(what + ' timed out after ' + Math.round(ms / 1000) + 's')), ms))]);
    loadStage = 'library';
    const v = await T(import(CDN + '/vision_bundle.mjs'), 60000, 'library');
    loadStage = 'wasm files';
    const files = await T(v.FilesetResolver.forVisionTasks(CDN + '/wasm'), 60000, 'wasm files');
    const order = forceCpu ? ['CPU'] : ['GPU', 'CPU']; // GPU first (fast); CPU if GPU fails or hangs
    const mk = async (Cls, path, extra, what) => {
      let last;
      for (const delegate of order) {
        loadStage = what + ' (' + delegate + ')';
        try { const m = await Cls.createFromOptions(files, { baseOptions: { modelAssetPath: path, delegate }, runningMode: 'VIDEO', ...extra }); dbg.delegate = delegate; return m; }
        catch (e) { last = e; console.warn('adhd model', delegate, e); }
      }
      throw last;
    };
    const reach = async u => { const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 6000); try { const r = await fetch(u, { signal: ac.signal }); ac.abort(); return r.ok ? '' : 'HTTP ' + r.status; } catch (e) { return e.name === 'AbortError' ? 'timeout (blocked or slow)' : (e.name || 'error') + ' ' + (e.message || ''); } finally { clearTimeout(tm); } };
    loadStage = 'checking phone model links';
    let phone = null; const errs = [];
    for (const u of PHONE_MODELS) {
      const nm = u.split('/').slice(-3).join('/');
      const bad = await reach(u);
      if (bad) { errs.push(nm + ': ' + bad); continue; }
      try { phone = await mk(v.ObjectDetector, u, { scoreThreshold: 0.2, maxResults: 12, categoryAllowlist: ['cell phone', 'book'] }, 'phone model'); logLine('phone model: ' + nm); break; }
      catch (e) { errs.push(nm + ': ' + ((e && e.message) || e)); console.warn('adhd phone model', u, e); }
    }
    if (!phone) throw new Error('phone model — ' + errs.join(' | '));
    loadStage = 'checking pose model links';
    let pose = null; const perrs = [];
    for (const u of POSE_MODELS) {
      const nm = u.split('/').slice(-2).join('/'), bad = await reach(u);
      if (bad) { perrs.push(nm + ': ' + bad); continue; }
      try { pose = await mk(v.PoseLandmarker, u, { numPoses: 1 }, 'pose model'); logLine('pose model: ' + nm); break; }
      catch (e) { perrs.push(nm + ': ' + ((e && e.message) || e)); }
    }
    if (!pose) throw new Error('pose model — ' + perrs.join(' | '));
    return (models = { phone, pose });
  }

  const live = () => !!stream && stream.getVideoTracks().some(t => t.readyState === 'live' && !t.muted);

  function stopCam() {
    closePip().catch(() => {});
    if (stream) stream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
    stream = null; video.srcObject = null; prevFrame = null;
    resetTrackers(); lastNoseY = null;
    paintDock();
  }

  // human-readable reason (shown in the status line and the log)
  function camErr(e) {
    const n = (e && e.name) || '';
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Camera permission denied. iPhone: Settings > Apps > Safari > Camera, or delete the Home Screen app, add it again and tap Allow.';
    if (n === 'NotFoundError' || n === 'OverconstrainedError') return 'No usable camera found.';
    if (n === 'NotReadableError' || n === 'AbortError') return 'Camera is busy (another app is using it).';
    return 'Camera error: ' + (n || '') + ' ' + ((e && e.message) || '');
  }
  async function getCamStream() {      // try the nice settings first, then plain video:true
    const md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) throw Object.assign(new Error('getUserMedia is not available in this app view'), { name: 'NotSupportedError' });
    const tries = [
      isLite() ? { video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 8, max: 10 } }, audio: false}
               : { video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 15, max: 20 } }, audio: false },
      { video: { facingMode: 'user' }, audio: false },
      { video: true, audio: false }
    ];
    let last;
    for (const c of tries) {
      try { return await md.getUserMedia(c); }
      catch (e) { last = e; if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError' || e.name === 'NotReadableError')) throw e; }
    }
    throw last;
  }

  // The detector downloads in the background: if that fails (blocked CDN, no internet, service worker),
  // the camera picture STAYS open and it retries every 20 s.
  let modelLoading = null, modelAt = 0, modelErrMsg = '';
  function ensureModels() {
    if (models || modelLoading || Date.now() - modelAt < 20000) return;
    modelAt = Date.now(); loadT0 = Date.now(); loadStage = 'starting';
    const lt = setInterval(() => { if (!models) say('Loading detector: ' + loadStage + ' · ' + Math.round((Date.now() - loadT0) / 1000) + 's'); }, 1000);
    modelLoading = loadModels()
      .then(() => { modelErrMsg = ''; resetTrackers(); say('Calibrating…'); logLine('detector ready'); })
      .catch(e => { const m = (e && e.message) || String(e); modelErrMsg = m; say('Camera on, detector not loaded yet: ' + m); logLine('detector failed: ' + m); })
      .finally(() => { modelLoading = null; clearInterval(lt); });
  }

  function startCam() {
    if (starting) return starting;
    starting = (async () => {
      try {
        say(isLite() ? 'Starting camera (Lite)…' : 'Starting camera…');
        stopCam();
        const ns = await getCamStream();
        if (!on || camMode === 'off') { ns.getTracks().forEach(t => t.stop()); return; }
        stream = ns; video.srcObject = stream; paintDock();
        try { await video.play(); } catch (e) { console.warn('adhd play', e); }
        failCount = 0; resetTrackers();
        say(models ? 'Calibrating…' : 'Camera on, loading detector…');
        try { drawPip(); pipVideo.play().catch(() => {}); } catch (e) {} // keep the PiP picture ready so PiP opens instantly
        ensureModels();                                                  // does not block the camera
      } catch (e) {
        // the camera is optional: the stopwatch keeps running without it
        console.error('adhd', e);
        failCount++; failedAt = Date.now(); stopCam();
        const m = camErr(e);
        say(m); logLine(m);
      } finally { starting = null; }
    })();
    return starting;
  }

  // ---------- detection ----------
  function nextTs(raw) { const t = Math.max(Math.floor(raw), lastTs + 1); lastTs = t; return t; }

  function sampleFrame() {
    diffCtx.drawImage(video, 0, 0, 64, 48);
    const cur = diffCtx.getImageData(0, 0, 64, 48).data;
    let sum = 0, changed = 0;
    for (let i = 0; i < cur.length; i += 4) sum += cur[i] * .3 + cur[i + 1] * .59 + cur[i + 2] * .11;
    if (prevFrame) for (let i = 0; i < cur.length; i += 16) if (Math.abs(cur[i] - prevFrame[i]) > 14) changed++;
    const motion = !prevFrame || changed > 6;
    prevFrame = new Uint8Array(cur);
    return { motion, dark: sum / (cur.length / 4) < 12 }; // very dark = lens covered
  }

  // A squarish "phone" sitting right on a hand is almost always a fist / palm
  function looksLikeHand(box, ratio, lm) {
    if (!lm || ratio >= 1.25) return false;
    return [[15, 17, 19, 21], [16, 18, 20, 22]].some(ids => {
      const pts = ids.map(i => lm[i]).filter(p => p && p.visibility > 0.3);
      if (!pts.length) return false;
      const x = pts.reduce((t, p) => t + p.x, 0) / pts.length, y = pts.reduce((t, p) => t + p.y, 0) / pts.length;
      return x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
    });
  }

  // Where is this box relative to the face?  'chin' = in front of the lower face (a hand on the chin / mouth / cheek),
  // 'ear' = out beside an ear (a phone held to the ear), 'cheek' = the rest of the face area, '' = not near the face.
  // Uses the nose as the anchor too, because long hair / a hand over the mouth makes the mouth points unreliable.
  function faceInfo(lm) {
    const nose = lm && lm[0];
    if (!nose || nose.visibility < 0.3) return null;
    const a = lm[9], b = lm[10], e1 = lm[7], e2 = lm[8];
    const fw = e1 && e2 ? Math.max(0.12, Math.abs(e1.x - e2.x)) : 0.25;   // face width in frame units
    const mx = a && b ? (a.x + b.x) / 2 : nose.x, my = a && b ? (a.y + b.y) / 2 : nose.y + fw * 0.45;
    return { nose, e1, e2, fw, mx, my };
  }
  function faceZone(box, lm) {
    const F = faceInfo(lm); if (!F) return '';
    const { nose, e1, e2, fw, my } = F, cx = box.x + box.w / 2, cy = box.y + box.h / 2;
    if (Math.hypot(cx - nose.x, cy - nose.y) > fw * 2.0) return '';                 // chest / lap / desk are not 'face'
    let de = 9;
    for (const e of [e1, e2]) if (e && e.visibility > 0.2) de = Math.min(de, Math.hypot(cx - e.x, cy - e.y));
    if (de < fw * 0.7 && Math.abs(cx - nose.x) > fw * 0.55 && cy < my + fw * 0.3) return 'ear';
    if (Math.abs(cx - nose.x) < fw * 0.9 && cy > nose.y - fw * 0.3 && cy < my + fw * 1.1) return 'chin';
    return 'cheek';
  }
  // is any hand point (wrist / fingers) close to the face?
  function handNearFace(lm) {
    const F = faceInfo(lm); if (!F) return false;
    return [15, 16, 17, 18, 19, 20, 21, 22].some(i => {
      const p = lm[i];
      return p && p.visibility > 0.3 && Math.hypot(p.x - F.nose.x, p.y - F.nose.y) < F.fw * 1.5;
    });
  }
  // a wrist / finger point sits inside the box
  function handInBox(box, lm) {
    return [15, 16, 17, 18, 19, 20, 21, 22].some(i => {
      const p = lm && lm[i];
      return p && p.visibility > 0.3 && p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h;
    });
  }

  // Local-contrast boost (unsharp mask on brightness). A pale phone against a pale wall has almost no
  // contrast, so the detector misses it; this exaggerates the thin edge around it. Used only as an extra pass.
  const enhCanvas = document.createElement('canvas');
  const enhCtx = enhCanvas.getContext('2d', { willReadFrequently: true });
  let enhInt = null;
  function enhanceCrop() {
    const w = cropCanvas.width, h = cropCanvas.height;
    if (enhCanvas.width !== w || enhCanvas.height !== h) { enhCanvas.width = w; enhCanvas.height = h; }
    const img = cropCtx.getImageData(0, 0, w, h), d = img.data, W = w + 1, n = W * (h + 1);
    if (!enhInt || enhInt.length !== n) enhInt = new Uint32Array(n);
    const I = enhInt;
    for (let x = 0; x <= w; x++) I[x] = 0;
    for (let y = 0; y < h; y++) {
      let row = 0; const o = (y + 1) * W; I[o] = 0;
      for (let x = 0; x < w; x++) {
        const p = (y * w + x) * 4;
        row += (d[p] * 77 + d[p + 1] * 151 + d[p + 2] * 28) >> 8;
        I[o + x + 1] = I[o - W + x + 1] + row;
      }
    }
    const R = 12, K = 3;
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - R), y1 = Math.min(h, y + R + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - R), x1 = Math.min(w, x + R + 1);
        const mean = (I[y1 * W + x1] - I[y0 * W + x1] - I[y1 * W + x0] + I[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
        const p = (y * w + x) * 4;
        const dl = K * (((d[p] * 77 + d[p + 1] * 151 + d[p + 2] * 28) >> 8) - mean);
        d[p] += dl; d[p + 1] += dl; d[p + 2] += dl;
      }
    }
    enhCtx.putImageData(img, 0, 0);
  }

  // one tuned profile (no setting, to keep the UI simple): sure = score that counts as certain, mid = good,
  // goodN = good checks needed out of the last 5, face = score needed for a box in front of the face
  const SENS = { id: 'bal', sure: 0.78, mid: 0.45, weak: false, goodN: 3, face: 0.88 };
  const sensProfile = () => SENS;

  function detectPhoneSmart(now, landmarks) {
    const vw = video.videoWidth, vh = video.videoHeight;
    if (!(vw > 0 && vh > 0)) return false;
    // each detection keeps the area it was found in, so its box can be mapped back to the full frame
    const found = (models.phone.detectForVideo(video, nextTs(now))?.detections || [])
      .map(d => ({ d, ox: 0, oy: 0, aw: vw, ah: vh, iw: vw, ih: vh }));
    if (!isLite() || lastBest > 0 || phoneHits || (detectPhoneSmart.c = (detectPhoneSmart.c || 0) + 1) % 6 === 0) { // lite: zoom only when something looks like a phone, else every 6th check
      // second pass on the lower part of the frame, zoomed in (phones in hands / on the desk are small)
      const sx = vw * 0.08, sy = vh * 0.28, sw = vw * 0.84, sh = vh * 0.72;
      const cw = 512, ch = Math.round(cw * sh / sw);
      if (cropCanvas.width !== cw || cropCanvas.height !== ch) { cropCanvas.width = cw; cropCanvas.height = ch; }
      cropCtx.drawImage(video, sx, sy, sw, sh, 0, 0, cw, ch);
      (models.phone.detectForVideo(cropCanvas, nextTs(now))?.detections || [])
        .forEach(d => found.push({ d, ox: sx, oy: sy, aw: sw, ah: sh, iw: cw, ih: ch }));
      // third pass (only when nothing convincing was found yet): same crop with boosted edges, for pale phones on pale walls
      if (!isLite() && !phoneSince && !handNearFace(landmarks) && (detectPhoneSmart.n = (detectPhoneSmart.n || 0) + 1) % 2 === 0 && !found.some(f => f.d.categories?.[0]?.categoryName === 'cell phone' && f.d.categories[0].score >= 0.5)) {
        try {
          enhanceCrop();
          (models.phone.detectForVideo(enhCanvas, nextTs(now))?.detections || [])
            .forEach(d => found.push({ d, ox: sx, oy: sy, aw: sw, ah: sh, iw: cw, ih: ch, enh: true }));
        } catch (e) { console.warn('adhd enhance pass', e); }
      }
    }

    const norm = f => { const b = f.d.boundingBox; return {
      x: (f.ox + b.originX / f.iw * f.aw) / vw, y: (f.oy + b.originY / f.ih * f.ah) / vh,
      w: b.width / f.iw * f.aw / vw, h: b.height / f.ih * f.ah / vh }; };
    const isBook = f => f.d.categories?.[0]?.categoryName === 'book';
    const books = found.filter(f => isBook(f) && f.d.boundingBox);
    const F = faceInfo(landmarks);
    const overlap = (a, b) => {
      const i = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
                Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
      return i / (a.w * a.h + b.w * b.h - i || 1);
    };
    const phones = found.filter(f => {
      if (isBook(f) || !f.d.boundingBox) return false;
      const p = norm(f), s = f.d.categories?.[0]?.score ?? 0;
      if (p.w * p.h > 0.25) return false; // too big to be a phone
      if (F && Math.max(p.w * vw, p.h * vh) > F.fw * vw * 1.9) return false; // too big next to the face
      return !books.some(b => overlap(p, norm(b)) > 0.45 && b.d.categories[0].score >= s * 0.8);
    });
    const P = sensProfile();
    // level: 0 = nothing, 1 = weak (must be phone-shaped), 2 = good, 3 = certain
    let best = 0, level = 0;
    for (const f of phones) {
      const s = f.d.categories?.[0]?.score ?? 0, bb = f.d.boundingBox;
      if (!bb || !(bb.width > 0 && bb.height > 0)) continue;
      best = Math.max(best, s);
      const ratio = Math.max(bb.width, bb.height) / Math.min(bb.width, bb.height);
      const box = {
        x: (f.ox + bb.originX / f.iw * f.aw) / vw, y: (f.oy + bb.originY / f.ih * f.ah) / vh,
        w: bb.width / f.iw * f.aw / vw, h: bb.height / f.ih * f.ah / vh
      };
      if ((f.enh || s < 0.70) && looksLikeHand(box, ratio, landmarks)) continue;
      // Hand on the chin must NOT count, but a phone held to the ear must. Decide by where the box is and what shape it has.
      const zone = faceZone(box, landmarks), phoneShape = ratio >= 1.45 && ratio <= 3;
      // A hand on the chin / mouth / cheek is not a phone (needs a very sure model). A phone held to the ear is allowed.
      if (f.enh) { if (zone === 'chin' || zone === 'cheek' || (zone === 'ear' && !phoneShape)) continue; }
      else if (zone === 'chin' && s < P.face && (handInBox(box, landmarks) || !phoneShape || handNearFace(landmarks))) continue;
      else if (zone === 'cheek' && s < P.face - 0.02 && (!phoneShape || handInBox(box, landmarks))) continue;
      else if (zone === 'ear' && !phoneShape && s < 0.70) continue;
      const l = s >= P.sure ? 3 : s >= P.mid ? 2 : (P.weak && s >= (f.enh ? 0.30 : 0.36) && ratio >= 1.4 && ratio <= 2.8) ? 1 : 0;
      level = Math.max(level, l);
    }
    lastBest = best;

    // decide from the last 5 checks, not from a single frame
    const hist = detectPhoneSmart.hist || (detectPhoneSmart.hist = []);
    if (!phoneHits) hist.length = 0;
    hist.push(level);
    if (hist.length > 5) hist.shift();
    phoneHits = hist.filter(x => x > 0).length;
    const good = hist.filter(x => x >= 2).length;
    if (P.id === 'high') return level === 3 || (level > 0 && (good >= 2 || phoneHits >= 3));
    return (level === 3 && good >= 2) || good >= P.goodN;   // never from a single lucky frame
  }

  let yawAvg = null, lastSideTurn = false, calm = false, calmSince = 0;
  function analyzePosture(lm, raw) {
    const nose = lm?.[0], le = lm?.[2], re = lm?.[5], lEar = lm?.[7], rEar = lm?.[8];
    const allowDown = el('adAllowDown').checked;
    if (!calibrated && raw - calibStart >= 10000) calibrated = true; // time based: never stuck on "Calibrating"
    if (!nose || nose.visibility < 0.42) return { away: true, awayReason: 'away from desk', sideTurn: false, drowsy: false };
    const out = nose.x < 0.02 || nose.x > 0.98 || nose.y < 0.02 || (!allowDown && nose.y > 0.98);
    if (out) return { away: true, awayReason: 'away from desk', sideTurn: false, drowsy: false };

    if (!calibrated) {
      calibSamples.push(nose.y); if (calibSamples.length > 25) calibSamples.shift();
      const s = calibSamples.slice().sort((a, b) => a - b); seatY = s[Math.floor(s.length / 2)];
      if (raw - calibStart >= 10000) calibrated = true;
    } else if (seatY === null) seatY = nose.y;
    else if (Math.abs(nose.y - seatY) < 0.16) seatY = seatY * 0.95 + nose.y * 0.05;

    if (seatY !== null && nose.y < seatY - 0.22) return { away: true, awayReason: 'stood up / left desk', sideTurn: false, drowsy: false };
    if (!allowDown && seatY !== null && nose.y > seatY + 0.16) return { away: true, awayReason: 'looking down', sideTurn: false, drowsy: false };

    // turned sideways: nose far from the middle of the ears, or one ear hidden (profile)
    let sideTurn = false;
    if (lEar && rEar) {
      const span = Math.max(0.05, Math.abs(lEar.x - rEar.x)), mid = (lEar.x + rEar.x) / 2;
      const yawNow = Math.abs(nose.x - mid) / span;
      // smooth over a few checks, so a quick glance at the book / a small head tilt does not count
      yawAvg = yawAvg === null ? yawNow : yawAvg * 0.6 + yawNow * 0.4;
      const profile = Math.min(lEar.visibility, rEar.visibility) < 0.2 && Math.max(lEar.visibility, rEar.visibility) > 0.5;
      // clearly turned away (not just a slightly turned head); once flagged it stays flagged until you are clearly facing the screen again
      sideTurn = lastSideTurn ? (yawAvg > 0.6 || (profile && yawAvg > 0.4)) : (yawAvg > 0.9 || (profile && yawAvg > 0.7));
      lastSideTurn = sideTurn;
    } else { yawAvg = null; lastSideTurn = false; }

    let drowsy = false;
    const mv = lastNoseY === null ? 1 : Math.abs(nose.y - lastNoseY); lastNoseY = nose.y;
    if (el('adDrowsyCheck').checked && seatY !== null && nose.y > seatY + 0.20 && mv < 0.008) {
      stillDownSince ||= raw; if (raw - stillDownSince >= 25000) drowsy = true;
    } else stillDownSince = 0;
    return { away: false, awayReason: '', sideTurn, drowsy };
  }

  // camera should be on while the timer is running/paused (any tab), or while the ADHD tab / PiP is open
  const needed = () => camMode === 'on' || (typeof running !== 'undefined' && running)
    || !!autoPausedAt || !!starting || !el('adhdTab').classList.contains('hidden') || pipOn();

  // after a system popup (low battery, call) iOS can leave the video paused or frozen
  let mutedAt = 0, frameT = -1, frameAt = 0;
  function wakeVideo() {
    if (!stream) return;
    [video, pipVideo].forEach(v => { if (v.paused && v.srcObject) v.play().catch(() => {}); });
  }
  function cameraStuck() {
    const t = performance.now(), muted = stream.getVideoTracks().some(x => x.muted);
    if (muted) { mutedAt ||= t; wakeVideo(); return t - mutedAt > 5000; }
    mutedAt = 0;
    if (video.paused) wakeVideo();
    if (video.currentTime !== frameT || t - frameAt > 20000) { frameT = video.currentTime; frameAt = t; return false; }
    return t - frameAt > 5000;
  }
  ['focus', 'pageshow', 'pointerdown'].forEach(ev => window.addEventListener(ev, () => { wakeVideo(); frameAt = performance.now(); }));

  function processFrame() {
    if (!on) return;
    if (!running && base === 0) autoPausedAt = 0;
    if (camMode === 'off') { if (stream) stopCam(); say('Camera off — the timer still works'); return; }

    if (!needed()) { if (stream) { stopCam(); say('Ready'); } return; }

    if (stream && !starting && !document.hidden && stream.getVideoTracks().every(x => x.readyState === 'live')) {
      if (cameraStuck()) { mutedAt = 0; frameT = -1; logLine('camera froze: restarting'); startCam(); return; }
      if (!live()) { say('Camera interrupted…'); return; }
    }

    if (!live()) {
      if (starting || document.hidden) return;
      if (failCount >= 3) return; // keep the last error message; tap "Open camera" to try again
      if (Date.now() - failedAt > (failCount ? 15000 : 800)) startCam();
      return;
    }
    if (!models) { ensureModels(); return; }
    if (video.readyState < 2) return;

    if (inRest()) { awaySince = sideSince = phoneSince = phoneHits = 0; warn = false; say('Rest break'); return; }

    const raw = performance.now();
    // calm (nothing suspicious last time) = check rarely; the moment something looks like a phone / you leave, check fast
    if (raw - lastRun < (calm ? (isLite() ? (raw - calmSince > 45000 ? 3000 : 2000) : 900) : (isLite() ? 550 : 380))) return;
    lastRun = raw;

    const fr = sampleFrame();
    darkN = fr.dark ? darkN + 1 : 0;
    const covered = darkN >= 3;
    // skip heavy work when nothing moves, but ALWAYS look at least every 2 s (so an empty chair is still noticed)
    const busy = phoneSince || phoneHits || awaySince || sideSince || autoPausedAt;
    if (!fr.motion && !busy && raw - lastFull < (isLite() ? 2500 : 2000)) return;
    lastFull = raw;

    let lm = null, seesPhone = false, posture;
    if (covered) posture = { away: true, awayReason: 'camera is covered', sideTurn: false, drowsy: false };
    else {
      try {
        const t0 = performance.now();
        lm = models.pose.detectForVideo(video, nextTs(raw))?.landmarks?.[0];
        seesPhone = detectPhoneSmart(raw, lm);
        posture = analyzePosture(lm, raw);
        dbg.runs++; dbg.t0 ||= Date.now(); dbg.pose = !!lm; dbg.vis = (lm && lm[0] && lm[0].visibility) || 0; dbg.ms = Math.round(performance.now() - t0); detErr = 0;
      } catch (e) {
        detErr++; const m = (e && e.message) || String(e);
        say('Detector error: ' + m); if (detErr === 1) logLine('detector error: ' + m);
        if (detErr >= 5 && !forceCpu) { forceCpu = true; models = null; modelAt = 0; detErr = 0; logLine('switching detector to CPU mode'); }
        return;
      }
    }
    if (seesPhone) phoneUntil = raw + 1500; // PiP label stays on for 1.5 s after the last hit
    if (document.hidden || pipOn()) bgRuns++; // proof that detection keeps running outside the page

    if (!running) {
      warn = false;
      if (autoPausedAt) tryAutoResume(!seesPhone && !posture.away);
      else say(covered ? 'Camera is covered' : seesPhone ? 'Phone!' : posture.away ? 'Away' : 'Paused');
      return;
    }

    calm = !covered && !seesPhone && !phoneHits && lastBest < 0.3 && !posture.away && !posture.sideTurn && !handNearFace(lm);
    if (!calm) calmSince = raw; else if (!calmSince) calmSince = raw;   // calm for 45 s+ = checks drop to every 3 s
    const okNow = calibrated && !posture.away && !seesPhone && !posture.sideTurn && !covered;
    if (okNow && lastFocusTs) focusPending += Math.min(2, (raw - lastFocusTs) / 1000);
    lastFocusTs = okNow ? raw : 0;

    if (posture.drowsy && raw - drowsyWarnedAt > 45000) {
      drowsyWarnedAt = raw; logLine('drowsiness reminder');
      if (typeof notify === 'function') notify('EDUVEX', 'Feeling sleepy? Stretch a bit!', 'ev-adhd-drowsy');
    }

    if (seesPhone) {
      if (!phoneSince && raw - lastPhoneBriefAt > 3000) {
        lastPhoneBriefAt = raw; phoneCount++; phoneTimes.push(Date.now()); paintCounters();
        statBump('phone');
        logLine(`phone seen (#${phoneCount})`, snapshot());
      }
      phoneSince ||= raw; phoneLast = raw;
    } else if (raw - phoneLast > 1600) phoneSince = 0;
    phoneTimes = phoneTimes.filter(t => Date.now() - t <= 60000);

    if (posture.away) { awayWhy = posture.awayReason; awaySince ||= raw; } else awaySince = 0;
    sideSince = posture.sideTurn ? (sideSince || raw) : 0;
    warn = !!(phoneSince || awaySince || sideSince);

    const phoneLimit = Math.max(1, +el('adPhone').value || 2) * 1000;
    const awayLimit = Math.max(5, +el('adAway').value || 30) * 1000;
    const sideLimit = Math.max(5, +el('adSide').value || 120) * 1000;

    // short beep shortly before a pause, so you can still fix it (put the phone away / sit down)
    if (!phoneSince) warned.phone = false; else if (!warned.phone && phoneLimit >= 2000 && raw - phoneSince >= phoneLimit - 1000) { warned.phone = true; blip(); }
    if (!awaySince) warned.away = false; else if (!warned.away && awayLimit >= 10000 && raw - awaySince >= awayLimit - 5000) { warned.away = true; blip(); }
    if (!sideSince) warned.side = false; else if (!warned.side && sideLimit >= 20000 && raw - sideSince >= sideLimit - 10000) { warned.side = true; blip(); }

    if ((phoneSince && raw - phoneSince >= phoneLimit) || phoneTimes.length >= 4) {
      pause(phoneTimes.length >= 4 ? 'repeated phone use' : 'phone detected');
      phoneSince = phoneHits = 0; phoneTimes = [];
    } else if (awaySince && raw - awaySince >= awayLimit) {
      pause(awayWhy); statBump('away'); awaySince = 0;
    } else if (sideSince && raw - sideSince >= sideLimit) {
      pause('looking sideways too long'); statBump('side'); sideSince = 0;
    } else {
      say(seesPhone ? 'Phone! put it away' : covered ? 'Uncover the camera' : posture.drowsy ? 'Sleepy?'
        : posture.away ? 'Away… (I can’t see you)' : posture.sideTurn ? 'Sideways…' : !calibrated ? 'Calibrating…' : 'Studying');
    }
    paintDock();
  }

  // ---------- the stopwatch NEVER depends on the camera ----------
  window.toggleTimer = function () {
    autoPausedAt = 0; autoPauseClearSince = 0;
    const wasRunning = running, fresh = !wasRunning && base === 0;
    const r = origToggle.apply(this, arguments);       // the real timer ALWAYS starts / pauses first
    try {
      if (on && !wasRunning && running) {               // optional: open the camera together with the timer
        primeAudio();
        if (fresh) { phoneCount = 0; phoneTimes = []; paintCounters(); camMode = 'auto'; }
        resetTrackers();
        if (camMode !== 'off' && !live()) { failCount = 0; failedAt = 0; startCam(); }
      }
      paintDock();
    } catch (e) { console.error('adhd', e); }
    return r;
  };

  // ---------- PiP picture: blue frame (red when a phone is seen) + "Phone detected / No phone" ----------
  function drawPip() {
    const W = pipCanvas.width, H = pipCanvas.height, c = pipCtx;
    c.fillStyle = '#0f172a'; c.fillRect(0, 0, W, H);
    const vw = video.videoWidth, vh = video.videoHeight, camOk = live();
    if (camOk && vw > 0 && video.readyState >= 2) {
      const k = Math.max(W / vw, H / vh), dw = vw * k, dh = vh * k;
      c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(video, (W - dw) / 2, (H - dh) / 2, dw, dh); c.restore();
    }
    const det = camOk && performance.now() < phoneUntil;
    c.lineWidth = 12; c.strokeStyle = det ? '#ef4444' : '#3b82f6'; c.strokeRect(6, 6, W - 12, H - 12);
    c.fillStyle = det ? 'rgba(127,29,29,.92)' : 'rgba(2,6,23,.78)'; c.fillRect(14, H - 56, W - 28, 42);
    c.fillStyle = '#ffffff'; c.font = 'bold 22px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(!camOk ? 'Camera off' : det ? '📱 Phone detected' : '✅ No phone', W / 2, H - 35);
  }
  function pipActive() {
    return !!document.pictureInPictureElement || pipVideo.webkitPresentationMode === 'picture-in-picture' || video.webkitPresentationMode === 'picture-in-picture';
  }
  async function openPip(v) {           // must be called straight from the tap (no awaits before it)
    if (document.pictureInPictureEnabled && v.requestPictureInPicture) return await v.requestPictureInPicture();
    if (v.webkitSupportsPresentationMode && v.webkitSupportsPresentationMode('picture-in-picture')) return v.webkitSetPresentationMode('picture-in-picture');
    throw new Error('PiP not supported');
  }
  async function closePip() {
    if (document.pictureInPictureElement) await document.exitPictureInPicture();
    [pipVideo, video].forEach(v => { if (v.webkitPresentationMode === 'picture-in-picture') v.webkitSetPresentationMode('inline'); });
  }
  pipVideo.addEventListener('webkitpresentationmodechanged', () => {
    if (pipVideo.webkitPresentationMode === 'picture-in-picture') { drawPip(); clearInterval(pipTimer); pipTimer = setInterval(drawPip, 400); }
    else { clearInterval(pipTimer); pipTimer = null; }
  });
  pipVideo.addEventListener('enterpictureinpicture', () => { drawPip(); clearInterval(pipTimer); pipTimer = setInterval(drawPip, 400); });
  pipVideo.addEventListener('leavepictureinpicture', () => { clearInterval(pipTimer); pipTimer = null; });
  video.addEventListener('enterpictureinpicture', () => {}); // (raw-video fallback needs no drawing)

  // ---------- UI wiring ----------
  el('adBtn').onclick = () => {
    primeAudio();
    on = !on; set('on', on ? '1' : '0'); failCount = 0; failedAt = 0; camMode = 'auto'; paint();
    if (on) startCam(); else { stopCam(); say(''); }
    paintDock();
  };

  el('adPipBtn').onclick = async () => {
    try {
      if (pipActive()) return await closePip();
      if (camMode === 'off') camMode = 'on';
      // The tap must open PiP immediately (Safari/iOS drop the permission after a wait), so the camera has to be ready first.
      if (!live()) { startCam(); return say('Camera is starting… tap PiP again in a few seconds'); }
      if (pipStream && pipVideo.readyState >= 1) {          // 1) camera + coloured frame + "Phone detected / No phone"
        try { drawPip(); await openPip(pipVideo); return; }
        catch (e) { console.warn('pip canvas failed, trying plain camera', e); }
      }
      await openPip(video);                                  // 2) fallback: plain camera picture
      say('PiP: camera only (this browser cannot show the frame)');
    } catch (e) {
      console.error('pip', e);
      const n = (e && (e.name || e.message)) || 'unknown';
      say(/NotSupported|not supported|NotAllowed|Invalid/i.test(n) ? 'PiP is blocked here (' + n + '). Apple blocks it in iPhone/iPad Home Screen apps: open EDUVEX in Safari, or on iPad use Split View / Slide Over.' : 'PiP failed: ' + n);
    }
  };

  // ---- quick tour (UI only; can be hidden and shown again from Settings) ----
  const TOUR = [
    ['What is ADHD Control?', 'An optional camera helper. It watches for your phone and for leaving your seat. Your timer works perfectly without it.', 'یک کمک‌ابزار اختیاری با دوربین؛ گوشی و ترک صندلی را می‌بیند. تایمر بدون آن هم کامل کار می‌کند.'],
    ['It is NOT required', 'Skip it any time. Turn it off and everything is a normal stopwatch.', 'اجباری نیست؛ هر وقت خواستید خاموشش کنید، تایمر عادی می‌ماند.'],
    ['Turn it on', 'Tap the big button, allow the camera, then start your timer. The camera opens with the timer. Pictures are processed on your device only, nothing is uploaded.', 'دکمه بزرگ را بزنید، اجازه دوربین بدهید و تایمر را شروع کنید. تصویر فقط روی گوشی خودتان پردازش می‌شود و جایی ارسال نمی‌شود.'],
    ['Floating box (bottom right)', '📷 opens/closes only the camera · Pause/Resume controls the timer · the menu changes the subject.', 'جعبه پایین سمت راست: 📷 فقط دوربین، Pause/Resume تایمر، و منو برای تغییر درس.'],
    ['Sound & vibration', 'It beeps shortly before a pause and when it pauses. Mind the volume in a library or class!', 'قبل از پاز و هنگام پاز صدا می‌دهد؛ در کتابخانه یا کلاس حواستان به صدا باشد!'],
    ['Phone too often = manual resume', 'If you pick up your phone many times, the timer pauses and will NOT restart by itself. Put the phone away and tap Resume yourself.', 'اگر زیاد گوشی را بردارید، تایمر پاز می‌شود و خودش شروع نمی‌شود؛ گوشی را کنار بگذارید و خودتان Resume بزنید.'],
    ['Do not fully close the app', 'If the small PiP picture does not appear, keep the app open (do not swipe it away), use Picture-in-Picture, or place another device in front of you.', 'اپ را کامل نبندید. اگر PiP بالا نیامد، اپ را باز نگه دارید، حالت Picture-in-Picture را بزنید یا یک دستگاه دیگر جلوی خودتان بگذارید.'],
    ['Works offline · camera problem?', 'The timer always works offline, and the detector too once it has loaded on this device. Camera not working? Open Settings and run “Camera self-test”.', 'تایمر آفلاین هم کار می‌کند و تشخیص‌دهنده هم بعد از یک‌بار بارگذاری. دوربین کار نکرد؟ از تنظیمات «Camera self-test» را بزنید.']
  ];
  let tourI = 0;
  function tourPaint() {
    const t = TOUR[tourI], body = el('adTourBody'); if (!body) return;
    body.textContent = '';
    const h = document.createElement('div'); h.className = 'text-sm font-bold text-violet-200'; h.textContent = t[0];
    const e = document.createElement('div'); e.className = 'text-xs text-slate-200 leading-relaxed'; e.textContent = t[1];
    const f = document.createElement('div'); f.dir = 'rtl'; f.className = 'text-[10px] text-slate-400 leading-5 text-right'; f.textContent = t[2];
    body.append(h, e, f);
    el('adTourN').textContent = (tourI + 1) + '/' + TOUR.length;
    el('adTourDots').innerHTML = TOUR.map((_, i) => '<span style="width:6px;height:6px;border-radius:9999px;background:' + (i === tourI ? '#a78bfa' : '#475569') + '"></span>').join('');
    el('adTourPrev').style.visibility = tourI ? 'visible' : 'hidden';
    el('adTourNext').textContent = tourI === TOUR.length - 1 ? 'Done' : 'Next';
  }
  el('adTourPrev').onclick = () => { if (tourI > 0) { tourI--; tourPaint(); } };
  el('adTourNext').onclick = () => { if (tourI < TOUR.length - 1) { tourI++; tourPaint(); } else { set('tips', '0'); tipsApply(); } };
  tourPaint();

  // ---- quick guide (can be hidden, and shown again from Settings) ----
  const tipsApply = () => { el('adTips').style.display = get('tips', '1') === '1' ? '' : 'none'; };
  el('adTipsX').onclick = () => { set('tips', '0'); tipsApply(); };
  el('adTipsShow').onclick = () => { set('tips', '1'); tourI = 0; tourPaint(); tipsApply(); };
  tipsApply();

  // Self-test: tells exactly what blocks the camera / detector (run it inside the Home Screen web app)
  el('adDiagBtn').onclick = async () => {
    const out = el('adDiag'); out.classList.remove('hidden'); out.textContent = 'Testing…\n';
    const L = (ok, t) => { out.textContent += (ok === null ? '• ' : ok ? '✅ ' : '❌ ') + t + '\n'; };
    out.textContent = '';
    try {
      const standalone = !!(navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches));
      L(null, 'Opened as: ' + (standalone ? 'Home Screen web app' : 'normal browser tab'));
      L(!!window.isSecureContext, 'Secure page (https): ' + !!window.isSecureContext);
      L(null, 'Service worker controls this page: ' + !!(navigator.serviceWorker && navigator.serviceWorker.controller));
      L(navigator.onLine, 'Internet: ' + (navigator.onLine ? 'online' : 'offline'));
      const hasApi = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
      L(hasApi, 'Camera API available in this view');
      try { const pm = await navigator.permissions.query({ name: 'camera' }); L(pm.state !== 'denied', 'Camera permission: ' + pm.state); }
      catch (e) { L(null, 'Camera permission: cannot be read here (normal on iPhone)'); }
      if (hasApi) {
        if (live()) L(true, 'Camera is already running in the app');
        else {
          try {
            const ts = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            const st = ts.getVideoTracks()[0], se = (st && st.getSettings && st.getSettings()) || {};
            L(true, 'Camera opened: ' + ((st && st.label) || 'camera') + ' ' + (se.width || '?') + 'x' + (se.height || '?'));
            ts.getTracks().forEach(t => t.stop());
          } catch (e) { L(false, 'Camera failed: ' + (e.name || '') + ' — ' + (e.message || '') + '\n   → ' + camErr(e)); }
        }
      }
      L(!!models, 'Detector loaded: ' + (models ? 'yes' : 'not yet' + (modelErrMsg ? ' — ' + modelErrMsg : (modelLoading ? ' (loading: ' + loadStage + ', ' + Math.round((Date.now() - loadT0) / 1000) + 's)' : ''))));
      const lab = u => u.startsWith('models/') ? 'your own copy (optional)' : new URL(u).host;
      L(null, 'Detector activity: ' + dbg.runs + ' runs · sees you: ' + (dbg.pose ? 'yes' : 'no') + ' · last run ' + dbg.ms + ' ms · ' + (dbg.delegate || '?') + ' · ' + (dbg.t0 ? (dbg.runs / Math.max(1 / 60, (Date.now() - dbg.t0) / 60000)).toFixed(0) : 0) + ' checks/min · best phone score ' + lastBest.toFixed(2) + (forceCpu ? ' · CPU mode' : ''));
      for (const [name, url] of [['Detector library (jsdelivr)', CDN + '/vision_bundle.mjs'], ...PHONE_MODELS.map(u => ['Phone model — ' + lab(u), u]), ...POSE_MODELS.map(u => ['Pose model — ' + lab(u), u])]) {
        const ac = new AbortController(), t0 = Date.now();
        try { const r = await fetch(url, { signal: ac.signal }); L(r.ok, name + ': HTTP ' + r.status + ' (' + (Date.now() - t0) + ' ms)'); ac.abort(); }
        catch (e) { L(false, name + ': ' + (e.name || '') + ' — ' + (e.message || '')); }
      }
      L(null, 'Send me a screenshot of this list.');
    } catch (e) { L(false, 'Self-test crashed: ' + e.message); }
  };
  el('adDockBtn').onclick = () => window.toggleTimer();
  el('adDockCam').onclick = () => {   // camera only: the stopwatch is never touched
    primeAudio();
    if (stream || starting) { camMode = 'off'; stopCam(); say('Camera off — the timer still works'); }
    else { camMode = 'on'; failCount = 0; failedAt = 0; startCam(); }
    paintDock();
  };
  el('adDockSub').onchange = () => {
    const sw = el('swSubject');
    if (!sw || typeof syncSub !== 'function') return;
    sw.value = el('adDockSub').value;
    if (sw.value !== el('adDockSub').value) return;
    syncSub(); paintDock();
  };

  [['adPhone', 'phone', 2, 1], ['adAway', 'away', 30, 5], ['adSide', 'side', 120, 5], ['adAutoRes', 'autoRes', 60, 5]].forEach(([id, key, d, minV]) => {
    el(id).min = minV; el(id).value = get(key, d);
    el(id).onchange = () => { const v = Math.max(minV, +el(id).value || d); el(id).value = v; set(key, v); el('adPreset').value = presetFromValues(); };
  });
  const PRESETS = { easy: [5, 60, 240, 90], normal: [2, 30, 120, 60], strict: [1, 10, 45, 30] }; // phone, away, turn, auto-resume (seconds)
  const PNUM = ['adPhone', 'adAway', 'adSide', 'adAutoRes'], PKEY = ['phone', 'away', 'side', 'autoRes'];
  function presetFromValues() { const v = PNUM.map(id => +el(id).value); return Object.keys(PRESETS).find(k => PRESETS[k].every((x, i) => x === v[i])) || 'custom'; }
  el('adPreset').value = presetFromValues();
  el('adPreset').onchange = () => { const pr = PRESETS[el('adPreset').value]; if (!pr) return; PNUM.forEach((id, i) => { el(id).value = pr[i]; set(PKEY[i], pr[i]); }); };
  const eyeEl = el('adEyeBreak'); eyeEl.checked = get('eye', '0') === '1';
  eyeEl.onchange = () => { set('eye', eyeEl.checked ? '1' : '0'); lastEyeBase = base; };
  const liteEl = el('adLiteMode'); liteEl.checked = get('lite2', '1') === '1';
  liteEl.onchange = () => { set('lite2', liteEl.checked ? '1' : '0'); if (on && live() && !starting) startCam(); };
  const allowDownEl = el('adAllowDown'); allowDownEl.checked = get('allowDown', '1') === '1';
  allowDownEl.onchange = () => set('allowDown', allowDownEl.checked ? '1' : '0');
  const drowsyEl = el('adDrowsyCheck'); drowsyEl.checked = get('drowsy', '1') === '1';
  drowsyEl.onchange = () => set('drowsy', drowsyEl.checked ? '1' : '0');
  const hideEl = el('adHide'); hideEl.checked = get('hide', '0') === '1';
  hideEl.onchange = () => set('hide', hideEl.checked ? '1' : '0');

  // Leaving the page: optional pause + a built-in test that tells you if detection really ran while you were away
  document.addEventListener('visibilitychange', () => {
    if (!on) return;
    frameAt = performance.now(); mutedAt = 0;
    if (!document.hidden) wakeVideo();
    if (document.hidden) {
      hiddenAt = Date.now(); bgRuns = 0; hadCamOnHide = !!stream;
      if (hideEl.checked && running && !pipOn()) pause('left app', true);
      return;
    }
    const gap = hiddenAt ? (Date.now() - hiddenAt) / 1000 : 0; hiddenAt = 0;
    if (gap > 8 && hadCamOnHide) {
      const ok = bgRuns > 0;
      const msg = ok ? `Background check: detector ran ${bgRuns}× in ${Math.round(gap)}s — it kept watching while you were away`
                     : `Background check: detector did NOT run for ${Math.round(gap)}s — the browser froze the page, so nothing was watched`;
      logLine(msg); say(ok ? 'Background OK' : 'Background froze');
    }
    if (hideEl.checked && running && gap > 0 && !pipOn()) { deduct(gap); pause('left app', true); } // the pause could not run in time
    paintDock();
    if (needed() && !live() && !starting && failCount < 3) startCam();
  });

  window.addEventListener('beforeunload', () => { try { stopCam(); } catch (e) {} });

  paint(); paintDock();
  setInterval(() => { try { processFrame(); } catch (e) { console.error('adhd loop', e); } }, 250);
  setInterval(() => {
    paintDock(); wakeCheck();
    if (focusPending >= 1) { const n = Math.floor(focusPending); focusPending -= n; statBump('focus', n); }
    renderStats();
    if (on && eyeEl.checked && running) { if (base < lastEyeBase) lastEyeBase = base; if (base - lastEyeBase >= 1200) { lastEyeBase = base; eyeBreak(); } }
    else if (!running) lastEyeBase = base;
    if (stream && pipStream && !pipActive()) { drawPip(); if (pipVideo.paused) pipVideo.play().catch(() => {}); } // keep the PiP picture ready
  }, 1000);
})();
