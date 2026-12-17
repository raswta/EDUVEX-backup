// EDUVEX — ADHD Control (add-on). Load AFTER the main script.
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

  more.insertAdjacentHTML('beforebegin',
    '<button class="tab-btn" data-t="adhdTab" onclick="tab(\'adhdTab\')">ADHD Control</button>');
  moreTab.insertAdjacentHTML('beforebegin', `
  <div id="adhdTab" class="tab hidden">
    <div class="card space-y-4" data-col="1">
      <h3 class="text-sm font-semibold text-slate-400"><i class="fa-solid fa-eye text-violet-400 mr-1"></i> ADHD Control</h3>
      <p class="text-xs text-slate-400">While this is on, the stopwatch cannot start without your camera. It pauses if you stand up, leave your seat, or a phone shows up. Video never leaves this device.</p>
      <button id="adBtn" class="btn"></button>
      <div id="adState" class="text-sm font-semibold text-center text-slate-300"></div>
      <div class="grid grid-cols-2 gap-3">
        <div><label class="lbl">Away / standing: pause after (sec)</label><input id="adAway" type="number" min="3" class="inp"></div>
        <div><label class="lbl">Phone seen: pause after (sec)</label><input id="adPhone" type="number" min="1" class="inp"></div>
      </div>
      <label class="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" id="adHide"> Also pause if I leave this page or app</label>
      <div id="adLog" class="space-y-1 text-xs text-slate-400"></div>
    </div>
  </div>`);

  // Floating dock on every tab: camera preview + Pause/Resume + Change subject
  document.body.insertAdjacentHTML('beforeend', `
  <div id="adDock" style="display:none;position:fixed;right:10px;bottom:10px;width:156px;z-index:46;flex-direction:column;gap:6px;padding:6px;background:#0f172a;border:2px solid #7c3aed;border-radius:14px">
    <video id="adVideo" muted playsinline autoplay style="display:none;width:100%;border-radius:10px;transform:scaleX(-1)"></video>
    <div id="adDockSt" class="text-[10px] text-center text-slate-300 leading-tight"></div>
    <button id="adDockBtn" class="btn bg-blue-600 hover:bg-blue-500 !py-1.5 text-xs"></button>
    <select id="adDockSub" class="inp !py-1.5 !px-2 text-xs"></select>
  </div>`);

  const video = el('adVideo');
  let on = get('on', '0') === '1';
  let stream = null, models = null, starting = null, failedAt = 0;
  let awaySince = 0, phoneSince = 0, phoneLast = 0, lastRun = 0, seatY = null, awayWhy = '';
  const origToggle = window.toggleTimer;

  const say = t => { el('adState').textContent = t; el('adDockSt').textContent = t; };
  const paint = () => {
    el('adBtn').textContent = on ? 'ADHD Control: ON (tap to turn off)' : 'Turn on ADHD Control';
    el('adBtn').className = 'btn ' + (on ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-500');
  };

  function paintDock() {
    const appOn = !el('app').classList.contains('hidden');
    el('adDock').style.display = (on && appOn) ? 'flex' : 'none';
    video.style.display = stream ? 'block' : 'none';
    const b = el('adDockBtn');
    b.textContent = running ? 'Pause' : (base > 0 ? 'Resume' : 'Start');
    b.className = 'btn !py-1.5 text-xs ' + (running ? 'bg-amber-600' : 'bg-blue-600 hover:bg-blue-500');
    const s = el('adDockSub'), list = subjects.join('|');
    if (s._l !== list) { s._l = list; s.innerHTML = subjects.map(x => `<option>${x.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</option>`).join(''); }
    if (document.activeElement !== s && s.value !== curSub && subjects.includes(curSub)) s.value = curSub;
  }

  function pause(reason) {
    if (!running) return;
    origToggle(); // the app's own Pause
    const line = document.createElement('div');
    line.textContent = `${new Date().toLocaleTimeString()} · paused: ${reason}`;
    el('adLog').prepend(line);
    say('Paused: ' + reason);
    notify('EDUVEX', 'Stopwatch paused: ' + reason, 'ev-adhd');
    paintDock();
  }

  async function loadModels() {
    if (models) return models;
    const v = await import(CDN + '/vision_bundle.mjs');
    const files = await v.FilesetResolver.forVisionTasks(CDN + '/wasm');
    const phone = await v.ObjectDetector.createFromOptions(files, {
      baseOptions: { modelAssetPath: PHONE_MODEL }, runningMode: 'VIDEO',
      scoreThreshold: 0.35, categoryAllowlist: ['cell phone'] });
    const pose = await v.PoseLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: POSE_MODEL }, runningMode: 'VIDEO', numPoses: 1 });
    return (models = { phone, pose });
  }

  const live = () => !!stream && stream.getVideoTracks().some(t => t.readyState === 'live' && !t.muted);

  function stopCam() {
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null; video.srcObject = null;
    awaySince = phoneSince = 0; seatY = null;
    paintDock();
  }

  function startCam() {
    if (starting) return starting;
    starting = (async () => {
      try {
        say('Starting camera… (first time takes a moment)');
        stopCam();
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 }, audio: false });
        video.srcObject = stream; paintDock();
        await video.play();
        await loadModels();
        if (!on) stopCam(); else say('Watching');
      } catch (e) {
        console.error('adhd', e);
        failedAt = Date.now(); stopCam();
        pause('camera is not available');
        say('Camera or detector failed. Allow camera access, check your internet, then try again.');
      } finally { starting = null; }
    })();
    return starting;
  }

  // Camera is mandatory: Start / Resume only works once the camera is live and the detector is ready.
  window.toggleTimer = async function () {
    if (!on || running) return origToggle.apply(this, arguments);
    if (starting) return;
    if (!live() || !models) { failedAt = 0; await startCam(); }
    if (!live() || !models) return alert('ADHD Control is on: the camera must be on to start the stopwatch. Allow camera access and try again.');
    seatY = null; awaySince = phoneSince = 0;
    origToggle(); paintDock();
  };

  function check() {
    paintDock();
    if (!on) return;
    const needed = running || starting || !el('adhdTab').classList.contains('hidden');
    if (!needed) { if (stream) { stopCam(); say('Camera starts with the stopwatch'); } return; }
    if (!live()) {
      if (starting) return;
      if (Date.now() - failedAt > 5000) startCam();
      else pause('camera is off');
      return;
    }
    if (!models || video.readyState < 2) return;
    const now = performance.now();
    if (now - lastRun < 600) return;
    lastRun = now;

    const seesPhone = models.phone.detectForVideo(video, now).detections.length > 0;
    const nose = models.pose.detectForVideo(video, now).landmarks[0]?.[0];
    const inFrame = !!nose && nose.visibility > 0.5 && nose.x > 0 && nose.x < 1 && nose.y > 0 && nose.y < 1;
    // Standing up = head rises well above where it was while seated (or goes out of the top of the frame).
    let stood = false;
    if (inFrame) {
      if (seatY === null) seatY = nose.y;
      else if (nose.y >= seatY - 0.12) seatY = seatY * 0.9 + nose.y * 0.1;
      stood = nose.y < seatY - 0.2 || nose.y < 0.05;
    }
    const seated = inFrame && !stood;
    awayWhy = stood ? 'you stood up' : 'you left your seat';
    // Pomodoro rest is a real break: don't count anything then.
    if (!running || pState === 'rest') { awaySince = phoneSince = 0; say(seesPhone ? 'Phone visible' : seated ? 'Ready, I can see you' : 'I can’t see you'); return; }

    if (seesPhone) { phoneSince ||= now; phoneLast = now; }
    else if (now - phoneLast > 2000) phoneSince = 0; // tolerate a missed frame
    awaySince = seated ? 0 : (awaySince || now);

    if (phoneSince && now - phoneSince >= +el('adPhone').value * 1000) { pause('phone detected'); phoneSince = 0; }
    else if (awaySince && now - awaySince >= +el('adAway').value * 1000) { pause(awayWhy); awaySince = 0; }
    else say(seesPhone ? 'Phone visible…' : stood ? 'Sit down…' : seated ? 'Watching' : 'Where are you?');
  }

  el('adBtn').onclick = () => {
    if (on && running) return say('Pause the stopwatch first to turn this off.');
    on = !on; set('on', on ? '1' : '0'); failedAt = 0; paint();
    if (on) startCam(); else { stopCam(); say(''); }
    paintDock();
  };
  el('adDockBtn').onclick = () => window.toggleTimer();
  el('adDockSub').onchange = () => {
    const sw = el('swSubject'); sw.value = el('adDockSub').value;
    if (sw.value !== el('adDockSub').value) return;
    syncSub();
  };
  [['adAway', 'away', 10], ['adPhone', 'phone', 2]].forEach(([id, key, d]) => {
    el(id).value = get(key, d);
    el(id).onchange = () => { const v = Math.max(+el(id).min, +el(id).value || d); el(id).value = v; set(key, v); };
  });
  el('adHide').checked = get('hide', '1') === '1';
  el('adHide').onchange = () => set('hide', el('adHide').checked ? '1' : '0');
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && on && el('adHide').checked) pause('you left the app');
  });

  paint();
  setInterval(() => { try { check(); } catch (e) { console.error('adhd check', e); } }, 700);
})();
