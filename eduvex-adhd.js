// EDUVEX — ADHD Control Pro v5.0 (add-on). Load AFTER the main script.
// Camera frames are processed on this device only; nothing is uploaded.
(() => {
  const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  const PHONE_MODEL = 'https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite';
  const POSE_MODEL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

  const get = (k, d) => localStorage.getItem('ev_adhd_' + k) ?? d;
  const set = (k, v) => localStorage.setItem('ev_adhd_' + k, v);
  const el = id => document.getElementById(id);

  const more = document.querySelector('.tab-btn[data-t="moreTab"]');
  const moreTab = el('moreTab');
  if (!more || !moreTab || typeof window.toggleTimer !== 'function') return;

  // --- Inline Web Worker for non-blocking session analytics & state math ---
  let worker = null;
  try {
    const workerCode = `
      let samples = [];
      let phoneEvents = [];
      self.onmessage = (e) => {
        const msg = e.data;
        if (msg.type === 'reset') {
          samples = [];
          phoneEvents = [];
          self.postMessage({ type: 'stats', phoneCount: 0, seatY: null });
          return;
        }
        if (msg.type === 'calibrate') {
          samples.push(msg.y);
          if (samples.length > 25) samples.shift();
          const sorted = samples.slice().sort((a, b) => a - b);
          const median = sorted[Math.floor(sorted.length / 2)];
          self.postMessage({ type: 'calib', seatY: median, count: samples.length });
          return;
        }
        if (msg.type === 'phoneEvent') {
          const now = msg.now;
          phoneEvents.push(now);
          // Keep last 60s for repeated brief distraction detection
          const recent = phoneEvents.filter(t => now - t <= 60000);
          self.postMessage({
            type: 'phoneStats',
            totalCount: phoneEvents.length,
            recentCount: recent.length
          });
        }
      };
    `;
    worker = new Worker(URL.createObjectURL(new Blob([workerCode], { type: 'application/javascript' })));
  } catch (err) {
    console.warn('Worker fallback active:', err);
  }

  more.insertAdjacentHTML('beforebegin',
    '<button class="tab-btn" data-t="adhdTab" onclick="tab(\'adhdTab\')">ADHD Control</button>');

  moreTab.insertAdjacentHTML('beforebegin', `
  <div id="adhdTab" class="tab hidden">
    <div class="card space-y-4" data-col="1">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <h3 class="text-sm font-semibold text-violet-300"><i class="fa-solid fa-eye text-violet-400 mr-1"></i> ADHD Control Pro v5</h3>
        <div class="flex items-center gap-1.5">
          <span id="adPhoneCountBadge" class="text-[11px] px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-700/50">Phones: 0</span>
          <span id="adPomoBadge" class="text-[11px] px-2 py-0.5 rounded-full bg-violet-950 text-violet-300 border border-violet-700/60">Pomo: --</span>
        </div>
      </div>

      <p class="text-xs text-slate-400">Uses requestAnimationFrame + motion gating + auto-calibration. Book/iPad look-down is allowed. Short pauses auto-resume; long pauses require manual resume.</p>

      <div class="flex flex-wrap gap-2">
        <button id="adBtn" class="btn flex-1"></button>
        <button id="adPipBtn" type="button" class="btn bg-slate-700 hover:bg-slate-600 !px-3 text-xs">PiP Cam</button>
      </div>

      <div id="adState" class="text-sm font-semibold text-center text-slate-200"></div>

      <div class="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-violet-300">Pomodoro Quick Control</span>
          <span id="adPomoInfo" class="text-slate-400">Synced with app</span>
        </div>
        <div class="flex gap-2">
          <button id="adPomoToggle" type="button" class="btn bg-violet-600 hover:bg-violet-500 !py-1.5 text-xs flex-1">Toggle Focus / Rest</button>
          <button id="adPomoSyncBtn" type="button" class="btn bg-slate-800 hover:bg-slate-700 !py-1.5 text-xs">Refresh</button>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div><label class="lbl">Phone (sec)</label><input id="adPhone" type="number" min="1" class="inp"></div>
        <div><label class="lbl">Away desk (sec)</label><input id="adAway" type="number" min="5" class="inp"></div>
        <div><label class="lbl">Turn L/R (sec)</label><input id="adSide" type="number" min="5" class="inp"></div>
        <div><label class="lbl">Auto-resume (sec)</label><input id="adAutoRes" type="number" min="5" class="inp"></div>
      </div>

      <div class="space-y-1.5 text-xs text-slate-300">
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" id="adAllowDown"> Allow looking down (book / iPad on desk)
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" id="adDrowsyCheck"> Remind if drowsy / head drops motionless
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" id="adHide"> Also pause when switching away from browser / app
        </label>
      </div>

      <div id="adLog" class="space-y-1 text-xs text-slate-400 max-h-40 overflow-y-auto"></div>
    </div>
  </div>`);

  document.body.insertAdjacentHTML('beforeend', `
  <div id="adDock" style="display:none;position:fixed;right:10px;bottom:10px;width:170px;z-index:46;flex-direction:column;gap:6px;padding:7px;background:#0f172a;border:2px solid #7c3aed;border-radius:14px;box-shadow:0 10px 25px rgba(0,0,0,0.45)">
    <video id="adVideo" muted playsinline autoplay style="display:none;width:100%;border-radius:10px;transform:scaleX(-1)"></video>
    <canvas id="adCropCanvas" width="384" height="288" style="display:none"></canvas>
    <canvas id="adDiffCanvas" width="64" height="48" style="display:none"></canvas>
    <div id="adDockSt" class="text-[10px] text-center text-slate-200 leading-tight font-medium"></div>
    <div class="flex items-center justify-between gap-1 text-[10px]">
      <span id="adDockPomo" class="flex-1 text-center text-violet-300 bg-violet-950/60 rounded-md py-0.5 px-1">Pomo: --</span>
      <span id="adDockPhones" class="text-rose-300 bg-rose-950/60 rounded-md py-0.5 px-1.5">📱 0</span>
    </div>
    <button id="adDockBtn" type="button" class="btn bg-blue-600 hover:bg-blue-500 !py-1.5 text-xs"></button>
    <button id="adDockPomoBtn" type="button" class="btn bg-violet-600 hover:bg-violet-500 !py-1 text-[11px]">Pomodoro Mode</button>
    <select id="adDockSub" class="inp !py-1.5 !px-2 text-xs"></select>
  </div>`);

  const video = el('adVideo');
  const cropCanvas = el('adCropCanvas');
  const cropCtx = cropCanvas.getContext('2d', { willReadFrequently: true });
  const diffCanvas = el('adDiffCanvas');
  const diffCtx = diffCanvas.getContext('2d', { willReadFrequently: true });

  let on = get('on', '1') === '1';
  let stream = null, models = null, starting = null, rafId = null;
  let failedAt = 0, lastRun = 0, lastTs = 0, prevFrameData = null;

  // Tracking & calibration state
  let seatY = null, calibStart = 0, calibrated = false;
  let awaySince = 0, sideSince = 0, phoneSince = 0, phoneLast = 0, phoneHits = 0;
  let phoneCount = 0, recentPhoneCount = 0, lastPhoneBriefAt = 0;
  let lastNoseY = null, stillDownSince = 0, drowsyWarnedAt = 0;
  let awayWhy = '';

  // Auto-resume state (short pause -> auto resume, long pause -> manual)
  let autoPausedAt = 0, autoPauseReason = '', autoPauseClearSince = 0, dockPoll = null;
  const origToggle = window.toggleTimer;

  if (worker) {
    worker.onmessage = (e) => {
      const msg = e.data;
      if (msg.type === 'calib' && typeof msg.seatY === 'number') {
        seatY = msg.seatY;
      } else if (msg.type === 'phoneStats') {
        phoneCount = msg.totalCount;
        recentPhoneCount = msg.recentCount;
        paintCounters();
      }
    };
  }

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const logLine = (text) => {
    const line = document.createElement('div');
    line.textContent = `${new Date().toLocaleTimeString()} · ${text}`;
    el('adLog')?.prepend(line);
  };
  const say = t => {
    if (el('adState')) el('adState').textContent = t;
    if (el('adDockSt')) el('adDockSt').textContent = t;
  };
  const paintCounters = () => {
    if (el('adPhoneCountBadge')) el('adPhoneCountBadge').textContent = `Phones: ${phoneCount}`;
    if (el('adDockPhones')) el('adDockPhones').textContent = `📱 ${phoneCount}`;
  };

  function getPomodoroSnapshot() {
    const state = (typeof pState !== 'undefined' && pState) ? String(pState) : 'focus';
    const remCandidates = ['pRemain', 'pRem', 'pLeft', 'pSec', 'pomodoroSec', 'pTime'];
    let sec = null;
    for (const k of remCandidates) {
      if (typeof window[k] === 'number' && Number.isFinite(window[k])) {
        sec = Math.max(0, Math.floor(window[k]));
        break;
      }
    }
    const mmss = sec !== null
      ? `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`
      : '';
    const isRest = state.toLowerCase().includes('rest') || state.toLowerCase().includes('break');
    return { state, mmss, isRest };
  }

  function triggerPomodoroAction() {
    const fns = ['togglePomodoro', 'switchPomodoro', 'togglePomo', 'pomoToggle', 'cyclePomodoro'];
    for (const name of fns) {
      if (typeof window[name] === 'function') {
        window[name]();
        paintPomodoro();
        return;
      }
    }
    const domBtn = document.querySelector('[data-pomo], #pomoBtn, #pomodoroBtn, .pomo-toggle');
    if (domBtn && typeof domBtn.click === 'function') {
      domBtn.click();
      paintPomodoro();
      return;
    }
    window.toggleTimer();
    paintPomodoro();
  }

  function paintPomodoro() {
    const snap = getPomodoroSnapshot();
    const label = `${snap.isRest ? 'Rest' : 'Focus'}${snap.mmss ? ' · ' + snap.mmss : ''}`;
    if (el('adPomoBadge')) el('adPomoBadge').textContent = `Pomo: ${label}`;
    if (el('adDockPomo')) el('adDockPomo').textContent = `Pomo: ${label}`;
    if (el('adPomoInfo')) {
      el('adPomoInfo').textContent = snap.isRest ? 'Break mode (auto-pause skipped)' : 'Smart study monitoring';
    }
  }

  const paint = () => {
    const b = el('adBtn');
    if (!b) return;
    b.textContent = on ? 'ADHD Control: ON (tap to turn off)' : 'Turn on ADHD Control';
    b.className = 'btn flex-1 ' + (on ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-blue-600 hover:bg-blue-500');
    paintPomodoro();
    paintCounters();
  };

  function paintDock() {
    const appEl = el('app');
    const dock = el('adDock');
    if (!dock) return;
    const appOn = appEl ? !appEl.classList.contains('hidden') : true;
    dock.style.display = (on && appOn) ? 'flex' : 'none';
    video.style.display = stream ? 'block' : 'none';

    const b = el('adDockBtn');
    b.textContent = running ? 'Pause' : (base > 0 ? 'Resume' : 'Start');
    b.className = 'btn !py-1.5 text-xs ' + (running ? 'bg-amber-600 hover:bg-amber-500' : 'bg-blue-600 hover:bg-blue-500');

    const s = el('adDockSub');
    if (Array.isArray(window.subjects)) {
      const list = subjects.join('|');
      if (s._l !== list) {
        s._l = list;
        s.innerHTML = subjects.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
      }
      if (document.activeElement !== s && typeof curSub !== 'undefined' && s.value !== curSub && subjects.includes(curSub)) {
        s.value = curSub;
      }
    }
    paintPomodoro();
  }

  function pause(reason) {
    if (!running) return;
    origToggle();
    autoPausedAt = Date.now();
    autoPauseReason = reason;
    autoPauseClearSince = 0;
    logLine(`paused: ${reason}`);
    say('Paused: ' + reason);
    if (typeof notify === 'function') notify('EDUVEX', 'Stopwatch paused: ' + reason, 'ev-adhd');
    paintDock();
  }

  function tryAutoResume(clearNow) {
    if (running || !autoPausedAt) return;
    const maxWindowMs = Math.max(5, +el('adAutoRes')?.value || 30) * 1000;
    const elapsed = Date.now() - autoPausedAt;

    if (elapsed > maxWindowMs) {
      // Too long: lock manual resume only
      autoPausedAt = 0;
      autoPauseReason = '';
      autoPauseClearSince = 0;
      say('Long pause — tap Resume manually');
      logLine('pause too long: manual resume required');
      return;
    }

    if (clearNow) {
      autoPauseClearSince ||= performance.now();
      if (performance.now() - autoPauseClearSince >= 1500) {
        autoPausedAt = 0;
        autoPauseReason = '';
        autoPauseClearSince = 0;
        origToggle();
        logLine('auto-resumed after brief pause');
        say('Back to studying (auto-resumed)');
        paintDock();
      }
    } else {
      autoPauseClearSince = 0;
    }
  }

  async function loadModels() {
    if (models) return models;
    const v = await import(CDN + '/vision_bundle.mjs');
    const files = await v.FilesetResolver.forVisionTasks(CDN + '/wasm');
    const phone = await v.ObjectDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: PHONE_MODEL, delegate: 'GPU' },
      runningMode: 'VIDEO',
      scoreThreshold: 0.2,
      maxResults: 8,
      categoryAllowlist: ['cell phone']
    }).catch(async () => v.ObjectDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: PHONE_MODEL },
      runningMode: 'VIDEO',
      scoreThreshold: 0.2,
      maxResults: 8,
      categoryAllowlist: ['cell phone']
    }));

    const pose = await v.PoseLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: POSE_MODEL },
      runningMode: 'VIDEO',
      numPoses: 1
    });
    return (models = { phone, pose });
  }

  const live = () => !!stream && stream.getVideoTracks().some(t => t.readyState === 'live' && !t.muted);

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function stopCam() {
    stopLoop();
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(() => {});
    }
    if (stream) {
      stream.getTracks().forEach(t => {
        try { t.stop(); } catch (_) {}
      });
    }
    stream = null;
    video.srcObject = null;
    prevFrameData = null;
    awaySince = sideSince = phoneSince = phoneHits = stillDownSince = 0;
    lastNoseY = null;
    seatY = null;
    calibrated = false;
    paintDock();
  }

  function startLoop() {
    stopLoop();
    const tick = () => {
      try {
        processFrame();
      } catch (e) {
        console.error('adhd loop', e);
      }
      if (on && stream) rafId = requestAnimationFrame(tick);
      else rafId = null;
    };
    rafId = requestAnimationFrame(tick);
  }

  function startCam() {
    if (starting) return starting;
    starting = (async () => {
      try {
        say('Starting camera…');
        stopCam();
        const newStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
        if (!on) {
          newStream.getTracks().forEach(t => t.stop());
          return;
        }
        stream = newStream;
        video.srcObject = stream;
        paintDock();
        await video.play();
        await loadModels();
        if (!on) { stopCam(); return; }
        calibStart = performance.now();
        calibrated = false;
        say('Calibrating seat (10s)…');
        startLoop();
      } catch (e) {
        console.error('adhd', e);
        failedAt = Date.now();
        stopCam();
        pause('camera is not available');
        say('Camera failed. Allow camera access and check connection.');
      } finally {
        starting = null;
      }
    })();
    return starting;
  }

  function nextTs(rawNow) {
    const t = Math.max(Math.floor(rawNow), lastTs + 1);
    lastTs = t;
    return t;
  }

  // Lightweight motion gate so static frames save CPU/battery
  function hasMeaningfulMotion() {
    diffCtx.drawImage(video, 0, 0, 64, 48);
    const cur = diffCtx.getImageData(0, 0, 64, 48).data;
    if (!prevFrameData) {
      prevFrameData = new Uint8Array(cur);
      return true;
    }
    let changed = 0;
    for (let i = 0; i < cur.length; i += 16) {
      if (Math.abs(cur[i] - prevFrameData[i]) > 14) changed++;
    }
    prevFrameData.set(cur);
    return changed > 6;
  }

  // Smart phone detection: aspect ratio + hand proximity boost + full & crop scan
  function detectPhoneSmart(now, landmarks) {
    const fullDet = models.phone.detectForVideo(video, nextTs(now))?.detections || [];
    let cropDet = [];
    if (video.videoWidth > 0 && video.videoHeight > 0) {
      const sx = Math.floor(video.videoWidth * 0.12);
      const sy = Math.floor(video.videoHeight * 0.30);
      const sw = Math.floor(video.videoWidth * 0.76);
      const sh = Math.floor(video.videoHeight * 0.70);
      cropCtx.drawImage(video, sx, sy, sw, sh, 0, 0, cropCanvas.width, cropCanvas.height);
      cropDet = models.phone.detectForVideo(cropCanvas, nextTs(now))?.detections || [];
    }

    const leftWrist = landmarks?.[15];
    const rightWrist = landmarks?.[16];
    const handActive = (leftWrist && leftWrist.visibility > 0.35 && leftWrist.y < 0.92) ||
                       (rightWrist && rightWrist.visibility > 0.35 && rightWrist.y < 0.92);

    let bestScore = 0;
    for (const d of [...fullDet, ...cropDet]) {
      const s = d.categories?.[0]?.score ?? 0;
      const bb = d.boundingBox;
      let boosted = s;

      if (bb && bb.width > 0 && bb.height > 0) {
        const ratio = Math.max(bb.width, bb.height) / Math.min(bb.width, bb.height);
        // Phone-like rectangular aspect ratio boost
        if (ratio >= 1.35 && ratio <= 2.6) boosted += 0.05;
      }
      if (handActive && s >= 0.18) boosted += 0.04;

      if (boosted > bestScore) bestScore = boosted;
    }

    if (bestScore >= 0.34) {
      phoneHits = Math.max(phoneHits + 1, 2);
      return true;
    }
    if (bestScore >= 0.22) {
      phoneHits += 1;
      return phoneHits >= 2;
    }

    phoneHits = Math.max(0, phoneHits - 1);
    return false;
  }

  function analyzePosture(landmarks, rawNow) {
    const nose = landmarks?.[0];
    const leftEye = landmarks?.[2];
    const rightEye = landmarks?.[5];
    const leftEar = landmarks?.[7];
    const rightEar = landmarks?.[8];
    const allowDown = el('adAllowDown')?.checked ?? true;

    if (!nose || nose.visibility < 0.42) {
      return { away: true, awayReason: 'you were away from your desk', sideTurn: false, drowsy: false };
    }

    const outSideOrTop = nose.x < 0.02 || nose.x > 0.98 || nose.y < 0.02;
    const outBottom = !allowDown && nose.y > 0.98;
    if (outSideOrTop || outBottom) {
      return { away: true, awayReason: 'you were away from your desk', sideTurn: false, drowsy: false };
    }

    // 10-second personal calibration via Web Worker
    if (!calibrated) {
      if (worker) worker.postMessage({ type: 'calibrate', y: nose.y });
      else seatY = seatY === null ? nose.y : seatY * 0.85 + nose.y * 0.15;
      if (rawNow - calibStart >= 10000) {
        calibrated = true;
        logLine('personal posture calibrated');
      }
    } else if (seatY === null) {
      seatY = nose.y;
    } else if (Math.abs(nose.y - seatY) < 0.16) {
      seatY = seatY * 0.95 + nose.y * 0.05;
    }

    if (seatY !== null && nose.y < seatY - 0.22) {
      return { away: true, awayReason: 'you stood up / left your desk', sideTurn: false, drowsy: false };
    }

    if (!allowDown && seatY !== null && nose.y > seatY + 0.16) {
      return { away: true, awayReason: 'looking down too long', sideTurn: false, drowsy: false };
    }

    // Head turn L/R
    let sideTurn = false;
    if (leftEye && rightEye && leftEar && rightEar) {
      const eyeMidX = (leftEye.x + rightEye.x) / 2;
      const earSpan = Math.max(0.05, Math.abs(leftEar.x - rightEar.x));
      if (Math.abs(nose.x - eyeMidX) / earSpan > 0.55) sideTurn = true;
    }

    // Drowsiness detection: head drops very low AND stays nearly motionless
    let drowsy = false;
    const movement = lastNoseY === null ? 1 : Math.abs(nose.y - lastNoseY);
    lastNoseY = nose.y;
    if (el('adDrowsyCheck')?.checked && seatY !== null && nose.y > seatY + 0.20 && movement < 0.008) {
      stillDownSince ||= rawNow;
      if (rawNow - stillDownSince >= 25000) drowsy = true;
    } else {
      stillDownSince = 0;
    }

    return { away: false, awayReason: '', sideTurn, drowsy };
  }

  function processFrame() {
    paintDock();
    if (!on) return;

    const tabHidden = el('adhdTab')?.classList.contains('hidden') ?? true;
    const needed = running || autoPausedAt || starting || !tabHidden;
    if (!needed) {
      if (stream) { stopCam(); say('Camera starts with the stopwatch'); }
      return;
    }

    if (!live()) {
      if (starting) return;
      if (Date.now() - failedAt > 3500) startCam();
      else pause('camera is off');
      return;
    }

    if (!models || video.readyState < 2) return;

    const rawNow = performance.now();
    // Adaptive cadence: skip frames closer than 380ms
    if (rawNow - lastRun < 380) return;
    lastRun = rawNow;

    // Save battery when video frame is completely static (unless already tracking a trigger)
    const activeTrigger = phoneSince || awaySince || sideSince || autoPausedAt;
    if (!activeTrigger && !hasMeaningfulMotion()) return;

    const poseRes = models.pose.detectForVideo(video, nextTs(rawNow));
    const landmarks = poseRes?.landmarks?.[0];
    const seesPhone = detectPhoneSmart(rawNow, landmarks);
    const posture = analyzePosture(landmarks, rawNow);

    const pomo = getPomodoroSnapshot();
    if (pomo.isRest) {
      awaySince = sideSince = phoneSince = 0;
      say('Rest break (monitoring paused)');
      return;
    }

    // If paused automatically for a short time, auto-resume once clear
    if (!running) {
      const clearNow = !seesPhone && !posture.away;
      if (autoPausedAt) tryAutoResume(clearNow);
      else say(seesPhone ? 'Phone detected!' : posture.away ? 'Not at desk' : 'Ready');
      return;
    }

    // Drowsiness gentle reminder (does not force-pause book/iPad readers)
    if (posture.drowsy && rawNow - drowsyWarnedAt > 45000) {
      drowsyWarnedAt = rawNow;
      logLine('drowsiness reminder: head motionless & low');
      if (typeof notify === 'function') notify('EDUVEX', 'Feeling sleepy? Take a quick stretch!', 'ev-adhd-drowsy');
    }

    // Brief phone distraction vs sustained/repeated phone
    if (seesPhone) {
      if (!phoneSince && rawNow - lastPhoneBriefAt > 3000) {
        lastPhoneBriefAt = rawNow;
        if (worker) worker.postMessage({ type: 'phoneEvent', now: rawNow });
        else { phoneCount += 1; recentPhoneCount += 1; paintCounters(); }
        logLine(`brief phone detected (#${phoneCount})`);
      }
      phoneSince ||= rawNow;
      phoneLast = rawNow;
    } else if (rawNow - phoneLast > 1600) {
      phoneSince = 0;
    }

    if (posture.away) {
      awayWhy = posture.awayReason;
      awaySince ||= rawNow;
    } else {
      awaySince = 0;
    }

    sideSince = posture.sideTurn ? (sideSince || rawNow) : 0;

    const phoneLimit = Math.max(1, +el('adPhone')?.value || 1) * 1000;
    const awayLimit = Math.max(5, +el('adAway')?.value || 240) * 1000;
    const sideLimit = Math.max(5, +el('adSide')?.value || 300) * 1000;

    if ((phoneSince && rawNow - phoneSince >= phoneLimit) || recentPhoneCount >= 4) {
      pause(recentPhoneCount >= 4 ? 'repeated phone distractions' : 'phone detected');
      phoneSince = phoneHits = 0;
      recentPhoneCount = 0;
    } else if (awaySince && rawNow - awaySince >= awayLimit) {
      pause(awayWhy);
      awaySince = 0;
    } else if (sideSince && rawNow - sideSince >= sideLimit) {
      pause('looking left/right for over 5 minutes');
      sideSince = 0;
    } else {
      say(
        !calibrated ? 'Calibrating seat…' :
        seesPhone ? 'Phone detected!' :
        posture.drowsy ? 'Feeling sleepy?' :
        posture.away ? 'Away from desk…' :
        posture.sideTurn ? 'Looking sideways…' :
        'Studying'
      );
    }
  }

  window.toggleTimer = async function () {
    // Manual toggle clears any auto-pause lock
    autoPausedAt = 0;
    autoPauseReason = '';
    autoPauseClearSince = 0;

    if (!on || running) return origToggle.apply(this, arguments);
    if (starting) return;
    if (!live() || !models) {
      failedAt = 0;
      await startCam();
    }
    if (!live() || !models) {
      return alert('ADHD Control is on: camera must be active to start the stopwatch.');
    }
    phoneCount = recentPhoneCount = 0;
    paintCounters();
    if (worker) worker.postMessage({ type: 'reset' });
    calibStart = performance.now();
    calibrated = false;
    seatY = null;
    awaySince = sideSince = phoneSince = phoneHits = 0;
    origToggle();
    paintDock();
  };

  el('adBtn').onclick = () => {
    if (on && running) return say('Pause the stopwatch first to turn this off.');
    on = !on;
    set('on', on ? '1' : '0');
    failedAt = 0;
    paint();
    if (on) startCam();
    else { stopCam(); say(''); }
    paintDock();
  };

  el('adPipBtn').onclick = async () => {
    try {
      if (!live()) await startCam();
      if (!document.pictureInPictureEnabled || !video.requestPictureInPicture) {
        return say('PiP is not supported on this browser/device.');
      }
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await video.requestPictureInPicture();
    } catch (e) {
      console.error('pip', e);
      say('Could not open PiP window.');
    }
  };

  el('adPomoToggle').onclick = triggerPomodoroAction;
  el('adDockPomoBtn').onclick = triggerPomodoroAction;
  el('adPomoSyncBtn').onclick = paintPomodoro;
  el('adDockBtn').onclick = () => window.toggleTimer();

  el('adDockSub').onchange = () => {
    const sw = el('swSubject');
    if (!sw || typeof syncSub !== 'function') return;
    sw.value = el('adDockSub').value;
    if (sw.value !== el('adDockSub').value) return;
    syncSub();
  };

  // Defaults: Phone = 1s, Away = 240s (4m), Side L/R = 300s (5m), Auto-resume window = 30s
  [
    ['adPhone', 'phone', 1, 1],
    ['adAway', 'away', 240, 5],
    ['adSide', 'side', 300, 5],
    ['adAutoRes', 'autoRes', 30, 5]
  ].forEach(([id, key, d, minV]) => {
    el(id).min = minV;
    el(id).value = get(key, d);
    el(id).onchange = () => {
      const v = Math.max(minV, +el(id).value || d);
      el(id).value = v;
      set(key, v);
    };
  });

  const allowDownEl = el('adAllowDown');
  allowDownEl.checked = get('allowDown', '1') === '1';
  allowDownEl.onchange = () => set('allowDown', allowDownEl.checked ? '1' : '0');

  const drowsyEl = el('adDrowsyCheck');
  drowsyEl.checked = get('drowsy', '1') === '1';
  drowsyEl.onchange = () => set('drowsy', drowsyEl.checked ? '1' : '0');

  const hideEl = el('adHide');
  hideEl.checked = get('hide', '0') === '1';
  hideEl.onchange = () => set('hide', hideEl.checked ? '1' : '0');

  document.addEventListener('visibilitychange', () => {
    if (!on) return;
    if (document.hidden) {
      if (hideEl.checked) pause('you left the app');
    } else {
      paintDock();
      if ((running || autoPausedAt) && !live() && !starting) startCam();
    }
  });

  window.addEventListener('beforeunload', () => {
    stopCam();
    if (dockPoll) clearInterval(dockPoll);
    if (worker) worker.terminate();
  });

  paint();
  dockPoll = setInterval(paintDock, 1000);
})();
