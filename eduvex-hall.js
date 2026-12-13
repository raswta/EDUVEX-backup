<!DOCTYPE html>
<html lang="en" class="dark" style="background:#020617">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="preconnect" href="https://cdn.tailwindcss.com">
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
<link rel="preconnect" href="https://kuescglkkpvsqqxnubww.supabase.co" crossorigin>
<title>EDUVEX - Live Study Planner</title>
<meta name="build" content="20261213-12">
<link rel="icon" type="image/png" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#0f172a">
<style>
html,body{background:#020617;color:#e2e8f0;margin:0}
.hidden{display:none}
.modal{display:none}
.modal.show{display:flex}
#boot{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;background:#020617;color:#94a3b8;font:600 14px system-ui,sans-serif}
#boot b{font-size:26px;letter-spacing:.04em;color:#e2e8f0}
</style>
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="EDUVEX">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"></noscript>
<style type="text/tailwindcss">
body{font-family:Inter,system-ui,sans-serif}
.card{@apply bg-slate-900 border border-slate-800 rounded-2xl p-5}
.inp{@apply w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500}
.btn{@apply w-full text-white py-2.5 rounded-lg text-sm font-medium transition}
.tab-btn{@apply px-3 py-1.5 text-xs font-medium rounded-lg text-slate-400 whitespace-nowrap}
.tab-btn.on{@apply bg-blue-600 text-white}
.row{@apply flex justify-between items-center bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs}
.lbl{@apply block text-xs text-slate-400 mb-1}
.modal{display:none;@apply fixed inset-0 bg-slate-950/80 z-50 items-center justify-center p-4}
.modal.show{display:flex}
.rep{background:#fff;color:#0f172a;font-family:Inter,system-ui,sans-serif;width:794px;padding:32px}
.rep h1{font-size:22px;font-weight:700}
.rep h2{font-size:14px;font-weight:700;margin:16px 0 4px}
.rep table{width:100%;border-collapse:collapse;font-size:14.5px;margin:6px 0 14px}
.rep th{background:#eef2ff;text-align:left;padding:6px 8px;font-weight:600}
.rep td{border-bottom:1px solid #e2e8f0;padding:6px 8px;vertical-align:top}
.rep .box{flex:1;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px}
.rep .box b{display:block;font-size:20px}
.fire-off{color:#475569}
.fire-on{color:#f59e0b;filter:drop-shadow(0 0 4px rgba(245,158,11,.55))}
.fire-blaze{color:#f97316;animation:blaze .8s ease-in-out infinite alternate}
@keyframes blaze{0%{transform:scale(1) rotate(-3deg);filter:drop-shadow(0 0 6px #f97316) drop-shadow(0 0 14px #ef4444)}100%{transform:scale(1.28) rotate(3deg);filter:drop-shadow(0 0 14px #fbbf24) drop-shadow(0 0 30px #ef4444)}}
.fire-glow{animation:glowbox 1.2s ease-in-out infinite alternate}
.sprout-zoom{transform:scale(1.35);transform-origin:50% 60%}
@keyframes glowbox{from{box-shadow:0 0 6px rgba(249,115,22,.35)}to{box-shadow:0 0 22px rgba(239,68,68,.65)}}
</style>
<style>
#focusClock{--w:min(11.5vw,9.5rem);--h:calc(var(--w)*1.45);display:flex;align-items:center;justify-content:center;gap:min(1vw,.6rem)}
#focusClock.nosec{--w:min(17vw,13.5rem)}
#focusClock .fl{position:relative;width:var(--w);height:var(--h);perspective:700px;font:700 calc(var(--w)*1.15)/var(--h) ui-monospace,Menlo,Consolas,monospace;color:#f1f5f9}
#focusClock .fl>div{position:absolute;left:0;right:0;height:50%;overflow:hidden;background:#1e293b;text-align:center;backface-visibility:hidden}
#focusClock .fl .t{top:0;border-radius:10px 10px 0 0;border-bottom:1px solid #020617}
#focusClock .fl .b{bottom:0;border-radius:0 0 10px 10px}
#focusClock .fl span{display:block;height:var(--h);line-height:var(--h)}
#focusClock .fl .b span{position:relative;top:-100%}
#focusClock .fl .ft{transform-origin:bottom;animation:ftA .22s ease-in forwards;z-index:2}
#focusClock .fl .fb{transform-origin:top;transform:rotateX(90deg);animation:fbA .22s .22s ease-out forwards;z-index:2}
@keyframes ftA{to{transform:rotateX(-90deg)}}@keyframes fbA{to{transform:rotateX(0)}}
#focusClock.nosec .sec{display:none}
#focusClock .fc{width:calc(var(--w)*.32);display:flex;align-items:center;justify-content:center;font:700 calc(var(--w)*.9)/1 ui-monospace,monospace;color:#475569}
</style>
<style>
html[data-theme]{--bgc:#0f172a}
html[data-theme="pink"]{--a3:#d79ab5;--a4:#c9759a;--a5:#a14f73;--a6:#8a3d5f;--a7:#6f2f4a;--ar:161,79,115;--s950:#12080d;--s900:#1f0f18;--s800:#2e1824;--s700:#3d2231;--sb:#33192a;--s950r:18,8,13;--s900r:31,15,24}
html[data-theme="purple"]{--a3:#b8a0e0;--a4:#9a7fd0;--a5:#7556b3;--a6:#5f4396;--a7:#4a3378;--ar:117,86,179;--s950:#0d0914;--s900:#171126;--s800:#231b38;--s700:#302648;--sb:#2a2142;--s950r:13,9,20;--s900r:23,17,38}
html[data-theme="green"]{--a3:#8fc4a8;--a4:#66ad88;--a5:#3f8262;--a6:#2f6b4f;--a7:#245640;--ar:63,130,98;--s950:#08100c;--s900:#0f1d16;--s800:#182a21;--s700:#22392d;--sb:#1d3128;--s950r:8,16,12;--s900r:15,29,22}
html[data-theme] .bg-slate-950,html[data-theme] .inp{background-color:var(--s950)!important}
html[data-theme] .bg-slate-900,html[data-theme] .card{background-color:var(--s900)!important}
html[data-theme] .bg-slate-800{background-color:var(--s800)!important}
html[data-theme] .hover\:bg-slate-700:hover{background-color:var(--s700)!important}
html[data-theme] .bg-slate-950\/80{background-color:rgba(var(--s950r),.8)!important}
html[data-theme] .bg-slate-900\/70{background-color:rgba(var(--s900r),.7)!important}
html[data-theme] .border-slate-800,html[data-theme] .card,html[data-theme] .inp{border-color:var(--sb)!important}
html[data-theme] .text-blue-300{color:var(--a3)!important}
html[data-theme] .text-blue-400,html[data-theme] .text-blue-500,html[data-theme] .text-blue-700,html[data-theme] .text-violet-300{color:var(--a4)!important}
html[data-theme] .bg-blue-600,html[data-theme] .bg-indigo-600{background-color:var(--a6)!important}
html[data-theme] .bg-blue-500,html[data-theme] .hover\:bg-blue-500:hover,html[data-theme] .hover\:bg-blue-600:hover,html[data-theme] .hover\:bg-indigo-500:hover{background-color:var(--a5)!important}
html[data-theme] .bg-blue-600\/20,html[data-theme] .bg-violet-600\/20{background-color:rgba(var(--ar),.2)!important}
html[data-theme] .hover\:bg-blue-600\/30:hover,html[data-theme] .hover\:bg-violet-600\/30:hover{background-color:rgba(var(--ar),.3)!important}
html[data-theme] .bg-blue-500\/15{background-color:rgba(var(--ar),.15)!important}
html[data-theme] .bg-blue-500\/10{background-color:rgba(var(--ar),.1)!important}
html[data-theme] .border-blue-500,html[data-theme] .inp:focus{border-color:var(--a5)!important}
html[data-theme] .border-blue-500\/40{border-color:rgba(var(--ar),.4)!important}
html[data-theme] .border-blue-500\/30{border-color:rgba(var(--ar),.3)!important}
html[data-theme] .from-blue-400,html[data-theme] .from-blue-500,html[data-theme] .from-blue-600,html[data-theme] .hover\:from-blue-500:hover{--tw-gradient-from:var(--a5)!important}
html[data-theme] .to-indigo-500,html[data-theme] .to-indigo-600,html[data-theme] .to-violet-500,html[data-theme] .hover\:to-indigo-500:hover{--tw-gradient-to:var(--a7)!important}
html[data-theme] .via-indigo-500{--tw-gradient-stops:var(--tw-gradient-from),var(--a6),var(--tw-gradient-to)!important}
.gd{background:rgba(2,6,23,.55);border:1px solid #1e293b;border-radius:12px}
.gd summary{cursor:pointer;list-style:none;padding:10px 12px;font-weight:600;color:#e2e8f0;display:flex;align-items:center;gap:8px;font-size:12px}
.gd summary::-webkit-details-marker{display:none}
.gd summary::after{content:"\f078";font-family:"Font Awesome 6 Free";font-weight:900;margin-left:auto;font-size:10px;color:#64748b;transition:transform .2s}
.gd[open] summary::after{transform:rotate(180deg)}
.gd>div{padding:0 12px 12px;display:flex;flex-direction:column;gap:6px}
.emp{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:14px 10px;color:#94a3b8;font-size:11px}
.emp i{font-size:20px;color:#475569}
.thc{width:26px;height:26px;border-radius:9999px;border:2px solid transparent;position:relative;flex:none}
.thc.on{border-color:#e2e8f0}.thc.lk{opacity:.45}
</style>
<script>(function(){try{var t=localStorage.getItem('ev_theme');if(t&&t!=='blue')document.documentElement.setAttribute('data-theme',t)}catch(e){}})()</script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col">
<div id="boot"><b>EDUVEX</b><span>Loading…</span></div>

<div id="updBar" class="hidden flex fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] bg-blue-600 text-white text-sm rounded-xl shadow-lg px-4 py-3 items-center gap-3">
  <span>A new version is ready</span><button onclick="applyUpdate()" class="bg-white text-blue-700 font-semibold px-3 py-1 rounded-lg">Update</button>
</div>

<header class="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 px-4 py-3 flex justify-between items-center">
  <div class="flex items-center gap-3">
    <span class="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">EDUVEX</span>
  </div>
  <div id="hdrTools" class="hidden flex items-center gap-2">
    <button id="conn" onclick="modal('offInfo',1)" class="px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
      <span id="connDot" class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span><span id="connText">Online</span></button>
    <button onclick="modal('install',1)" class="bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 px-3 py-1.5 rounded-lg text-xs font-medium"><i class="fa-solid fa-mobile-screen-button mr-1"></i> Add App</button>
    <button onclick="focusOn()" class="p-2 rounded-lg bg-violet-600/20 text-violet-300 hover:bg-violet-600/30" title="Focus mode"><i class="fa-solid fa-expand"></i></button>
    <button onclick="modal('guide',1)" class="p-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30"><i class="fa-solid fa-lightbulb"></i></button>
    <button onclick="modal('settings',1);renderSubjects()" class="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700" title="Settings"><i class="fa-solid fa-gear"></i></button>
  </div>
</header>

<main class="max-w-4xl w-full mx-auto p-4 flex-grow">

<section id="auth" class="hidden max-w-md mx-auto mt-10 card space-y-4">
  <h2 class="text-2xl font-bold text-center">Welcome to EDUVEX</h2>
  <div class="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 text-[11px] text-amber-300">
    <i class="fa-solid fa-triangle-exclamation"></i> Save your username and password somewhere safe. There is NO password recovery!
  </div>
  <div><label class="lbl">Username</label><input id="aUser" class="inp" placeholder="e.g. rasta"></div>
  <div><label class="lbl">Password (min 6 characters)</label><input id="aPass" type="password" class="inp" onkeydown="if(event.key==='Enter')login()"></div>
  <div class="flex gap-3">
    <button onclick="login()" class="btn bg-blue-600 hover:bg-blue-500">Sign In</button>
    <button onclick="signup()" class="btn bg-slate-800 hover:bg-slate-700">Sign Up</button>
  </div>
</section>

<div id="app" class="hidden space-y-6">

  <div class="flex gap-3 items-stretch">
  <div class="card !p-3 space-y-2 flex-1 min-w-0">
    <div class="flex flex-wrap justify-between items-center gap-2 text-xs">
      <div class="flex flex-wrap items-center gap-2">
        <select id="goalType" class="bg-slate-950 border border-slate-800 rounded px-2 py-1">
          <option value="daily">Daily Goal:</option><option value="weekly">Weekly Goal:</option>
        </select>
        <input id="goalIn" type="number" step="0.1" class="w-16 bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5 text-blue-400 font-bold text-center">
        <span class="text-slate-400">hrs</span>
        <button onclick="saveGoal()" class="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded-lg font-medium">Save Goal</button>
      </div>
      <span id="goalText" class="text-blue-400 font-semibold font-mono"></span>
    </div>
    <div class="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden"><div id="goalBar" class="bg-blue-500 h-full w-0 transition-all duration-500"></div></div>
  </div>
  <button id="streakBtn" onclick="openStreak()" class="w-24 shrink-0 rounded-2xl border border-slate-800 bg-slate-900 flex flex-col items-center justify-center py-2 transition" title="Streak">
    <img id="fireIcon" src="streak/angry.png" class="w-12 h-12 object-contain" alt="">
    <span id="streakNum" class="text-lg font-bold leading-tight mt-1">0</span>
    <span class="text-[10px] text-slate-400 -mt-0.5">days</span>
  </button>
  </div>

  <div id="duelBar" class="hidden space-y-2"></div>

  <div id="remBar" class="hidden card !p-3 flex items-center justify-between gap-3 border-blue-500/40">
    <div class="min-w-0"><div class="text-[10px] text-blue-300"><i class="fa-solid fa-mobile-screen mr-1"></i> Stopwatch on another device</div><div class="flex items-baseline gap-2"><span id="remTime" class="font-mono text-xl font-bold">00:00:00</span><span id="remSub" class="text-[11px] text-slate-400 truncate"></span></div></div>
    <div class="flex gap-2 shrink-0"><button id="remPause" onclick="remToggle()" class="btn bg-blue-600 hover:bg-blue-500 !py-1.5 !px-3 text-xs"></button><button onclick="remFinish()" class="btn bg-emerald-600 hover:bg-emerald-500 !py-1.5 !px-3 text-xs"><i class="fa-solid fa-check mr-1"></i> Finish</button></div>
  </div>

  <div class="flex overflow-x-auto gap-2 border-b border-slate-800 pb-2">
    <button class="tab-btn on" data-t="timerTab" onclick="tab('timerTab')">Timer &amp; Study</button>
    <button class="tab-btn" data-t="plannerTab" onclick="tab('plannerTab')">Exams &amp; Classes</button>
    <button class="tab-btn" data-t="testsTab" onclick="tab('testsTab')">Tests</button>
    <button class="tab-btn" data-t="roomTab" onclick="tab('roomTab')"><span class="flex items-center gap-1.5">Study Room <span class="flex h-2 w-2 relative"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span></span></button>
    <button class="tab-btn" data-t="chartsTab" onclick="tab('chartsTab')">Charts &amp; Grades</button>
    <button class="tab-btn" data-t="todoTab" onclick="tab('todoTab')">To-Do</button>
    <button class="tab-btn" data-t="moreTab" onclick="tab('moreTab')">More</button>
  </div>

  <!-- TIMER -->
  <div id="timerTab" class="tab space-y-6">
    <div class="grid md:grid-cols-2 gap-6">
      <div class="card">
        <div class="flex justify-between items-center mb-3">
          <h3 class="text-sm font-semibold text-slate-400"><i class="fa-solid fa-stopwatch text-blue-500 mr-1"></i> General Study Timer</h3>
          <label class="flex items-center gap-1.5 text-xs cursor-pointer"><input type="checkbox" id="pomoOn" onchange="togglePomo()"> Pomodoro</label>
        </div>
        <div id="pomoSet" class="hidden grid grid-cols-2 gap-2 mb-3 text-xs">
          <div><label class="lbl">Study (min)</label><input id="pomoStudy" type="number" value="50" class="inp"></div>
          <div><label class="lbl">Rest (min)</label><input id="pomoRest" type="number" value="10" class="inp"></div>
        </div>
        <label class="lbl">Subject</label>
        <select id="swSubject" class="inp" onchange="pickSubj('swSubject','swCustom');if(this.value!=='__new')syncSub()"></select>
        <input id="swCustom" placeholder="New subject name" class="inp hidden mt-2" onchange="syncSub()">
        <div class="flex gap-2 mt-2">
          <input id="swTopic" placeholder="Topic (optional)" class="inp min-w-0" onkeydown="if(event.key==='Enter')applyTopic()">
          <button onclick="applyTopic()" class="bg-blue-600 hover:bg-blue-500 px-4 rounded-lg text-sm font-medium text-white">Set</button>
        </div>
        <div id="swTopicNow" class="text-xs text-slate-400 mt-1.5 h-5"></div>
        <div id="swDisplay" class="text-4xl font-bold font-mono text-center my-4">00:00:00</div>
        <div id="swStatus" class="text-center text-xs text-blue-400 mb-2 h-4">Ready</div>
        <div id="swBreak" class="text-xs text-slate-400 space-y-1 mb-3"></div>
        <div class="flex gap-2">
          <button id="startBtn" onclick="toggleTimer()" class="btn bg-blue-500 hover:bg-blue-600 flex-1">Start</button>
          <button id="finishBtn" onclick="modal('confirm',1)" disabled class="btn bg-slate-800 text-slate-500 flex-1">Finish &amp; Save</button>
        </div>
      </div>
      <div class="card space-y-3">
        <h3 class="text-sm font-semibold text-slate-400"><i class="fa-solid fa-pen-to-square text-orange-500 mr-1"></i> Manual Time Entry</h3>
        <div><label class="lbl">Subject</label>
          <select id="manSubject" class="inp" onchange="pickSubj('manSubject','manCustom')"></select>
          <input id="manCustom" placeholder="New subject name" class="inp hidden mt-2"></div>
        <div><label class="lbl">Duration (minutes)</label><input id="manMin" type="number" placeholder="45" class="inp"></div>
        <div><label class="lbl">Short explanation / Reason</label><input id="manReason" type="text" placeholder="e.g. studied offline at library" class="inp"></div>
        <div><label class="lbl">Date</label><div id="manDate" class="grid grid-cols-3 gap-2"></div></div>
        <button onclick="saveManual()" class="btn bg-indigo-600 hover:bg-indigo-500">Save Entry</button>
      </div>
    </div>
    <div class="card"><h3 class="text-sm font-semibold text-slate-400 mb-3">Saved Study Logs</h3><div id="sessionsList" class="space-y-2 max-h-60 overflow-y-auto"></div></div>
  </div>

  <!-- PLANNER -->
  <div id="plannerTab" class="tab hidden grid md:grid-cols-2 gap-6">
    <div class="card space-y-3">
      <h3 class="text-sm font-semibold text-slate-400">Exam Countdown</h3>
      <input id="exTitle" placeholder="Exam title" class="inp">
      <select id="exSubject" class="inp"></select>
      <div id="exDate" class="grid grid-cols-3 gap-2"></div>
      <textarea id="exTopics" placeholder="Topics" class="inp"></textarea>
      <button onclick="saveExam()" class="btn bg-blue-600 hover:bg-blue-500">Add Exam</button>
      <div id="examsList" class="space-y-3 max-h-96 overflow-y-auto"></div>
    </div>
    <div class="card space-y-3">
      <h3 class="text-sm font-semibold text-slate-400">Weekly Classes</h3>
      <p class="text-[11px] text-slate-500">Classes repeat every week. If a class time changes, edit it (pen): the change counts from this week on and past weeks keep their old time.</p>
      <input id="clTitle" placeholder="Class title" class="inp">
      <select id="clSubject" class="inp"></select>
      <select id="clDay" class="inp"></select>
      <input id="clDur" type="number" placeholder="Duration in minutes" class="inp">
      <div><label class="lbl">Starts from</label>
        <select id="clFrom" class="inp"><option value="0">This week</option><option value="1">Next week</option></select></div>
      <button onclick="saveClass()" class="btn bg-emerald-500 hover:bg-emerald-600">Add Class</button>
      <div id="classesList" class="space-y-2 max-h-56 overflow-y-auto"></div>
    </div>
  </div>

  <!-- TESTS -->
  <div id="testsTab" class="tab hidden space-y-6">
    <div class="card space-y-3">
      <h3 class="text-sm font-semibold text-slate-400"><i class="fa-solid fa-list-check text-blue-500 mr-1"></i> Practice Tests</h3>
      <p class="text-xs text-slate-400">Optional. Enter how many tests you solved for each subject on a day. Study time from your stopwatch is shown next to each subject.</p>
      <div><label class="lbl">Day</label><div id="tDate" class="grid grid-cols-3 gap-2"></div></div>
      <div id="testsList" class="space-y-2"></div>
      <div class="flex items-center justify-between gap-3 text-xs">
        <span id="testsTotal" class="text-slate-300"></span>
        <button onclick="saveTests()" class="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-medium text-white">Save tests</button>
      </div>
    </div>
    <div class="card space-y-3">
      <div class="flex flex-wrap gap-2 items-center justify-between">
        <h3 class="text-sm font-semibold text-slate-400">Tests chart</h3>
        <select id="testView" onchange="renderTestsChart()" class="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs">
          <option value="daily">Daily (by subject)</option><option value="weekly">Weekly (day by day)</option></select>
      </div>
      <div id="testsSum" class="text-xs text-blue-400 font-mono"></div>
      <div class="relative h-[260px]"><canvas id="testsChart"></canvas></div>
    </div>
  </div>

  <!-- ROOM -->
  <div id="roomTab" class="tab hidden space-y-6">
    <div class="card text-center space-y-3">
      <h3 class="text-lg font-bold">Shared Live Study Room <span class="inline-flex h-3 w-3 relative align-middle ml-1"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span></span></h3>
      <p class="text-xs text-slate-400">You automatically join the room when starting your timer.</p>
      <div class="flex flex-wrap items-center justify-center gap-4 text-xs">
        <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="anon" checked onchange="saveRoomPrefs()"> Anonymous Name</label>
        <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="anonSub" checked onchange="saveRoomPrefs()"> Hide Subject</label>
        <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" id="anonCls" checked onchange="saveRoomPrefs()"> Hide Class Time</label>
      </div>
      <p class="text-[11px] text-slate-500">Active automatically on timer start. Manual join/leave available at 30+ streak 🎖️</p>
      <div id="manualRoomBox" class="hidden flex justify-center gap-2 pt-1">
        <button id="joinBtn" onclick="manualJoin()" class="bg-emerald-600 hover:bg-emerald-500 px-4 py-1.5 rounded-lg text-xs font-medium">Join Room</button>
        <button id="leaveBtn" onclick="manualLeave()" class="bg-red-600 hover:bg-red-500 px-4 py-1.5 rounded-lg text-xs font-medium">Leave Room</button>
      </div>
    </div>
    <div class="card">
      <div class="flex justify-between items-center mb-3"><h4 class="text-sm font-semibold text-slate-400">Active Members</h4>
        <button onclick="syncRoom();loadLB(true);duelsLoad(true);duelUsers(true)" class="bg-slate-800 px-3 py-1 rounded-lg text-xs"><i class="fa-solid fa-rotate"></i> Refresh</button></div>
      <div id="roomDuels" class="mb-3 space-y-2"></div>
      <div id="roomList" class="space-y-2"></div>
    </div>
    <div class="grid md:grid-cols-2 gap-6 items-start">
      <div class="card" id="lbCard">
        <div class="flex justify-between items-center gap-2 cursor-pointer select-none" onclick="toggleLbDrawer()">
          <h4 class="text-sm font-semibold text-amber-400 flex items-center gap-2">
            <i class="fa-solid fa-trophy"></i>
            <span>Leaderboard (by streak)</span>
          </h4>
          <button type="button" id="lbArrowBtn" class="bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg text-xs text-slate-300 transition" title="Open / Close">
            <i id="lbArrowIcon" class="fa-solid fa-chevron-down transition-transform duration-200"></i>
          </button>
        </div>
        <div id="lbDrawer" class="mt-3 space-y-2">
          <div id="lbList" class="space-y-2"></div>
        </div>
      </div>
      <div class="card" id="duelCard">
        <div class="flex justify-between items-center mb-3 gap-2">
          <h4 class="text-sm font-semibold text-rose-400">⚔️ Duel</h4>
          <button onclick="duelUsers();duelsLoad()" class="bg-slate-800 px-3 py-1 rounded-lg text-xs" title="Refresh"><i class="fa-solid fa-rotate"></i></button>
        </div>
        <div class="space-y-2">
          <select id="duelWho" class="inp"><option value="">Choose a person…</option></select>
          <div class="grid grid-cols-2 gap-2">
            <select id="duelDay" class="inp"></select>
            <button onclick="duelSend()" class="btn bg-rose-600 hover:bg-rose-500">Send duel</button>
          </div>
          <p class="text-[11px] text-slate-500">Pick anyone with an account and a day (today up to 3 days ahead). If they accept, whoever studies more with the stopwatch that day wins. Everyone can watch.</p>
        </div>
        <div id="duelList" class="space-y-2 mt-3"></div>
      </div>
    </div>
  </div>

  <!-- CHARTS -->
  <div id="chartsTab" class="tab hidden space-y-6">
    <div class="card !p-4 flex flex-wrap gap-3 items-center text-xs">
      <span class="font-medium">Review Archive:</span>
      <select id="weekSel" onchange="renderCharts()" class="bg-slate-950 border border-slate-800 rounded px-2 py-1"></select>
      <select id="monthSel" onchange="renderCharts()" class="bg-slate-950 border border-slate-800 rounded px-2 py-1"></select>
      <span id="monthRange" class="text-blue-400 font-mono"></span>
    </div>
    <div class="card !p-4 space-y-3">
      <h3 class="text-xs font-semibold text-amber-400"><i class="fa-solid fa-star mr-1"></i> Log Exam Score</h3>
      <div class="grid md:grid-cols-5 gap-3 text-xs">
        <input id="gTitle" placeholder="Exam title" class="inp">
        
        
        <div id="gDate" class="grid grid-cols-3 gap-1"></div>
        <div class="md:col-span-5 space-y-2"><div id="gParts" class="space-y-2"></div><div class="flex items-center justify-between gap-2 flex-wrap"><button onclick="gAddPart()" class="bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg">+ Add subject</button><span id="gTotal" class="text-amber-300 font-mono"></span></div><button onclick="saveGrade()" class="w-full bg-amber-600 hover:bg-amber-500 rounded-lg font-medium py-2">Save Exam</button></div>
      </div>
    </div>
    <div class="card !p-3 flex flex-wrap gap-3 items-center justify-between text-xs">
      <select id="chartMode" onchange="renderCharts()" class="bg-slate-950 border border-slate-800 rounded px-2 py-1">
        <option value="stacked">Stacked (by subject)</option><option value="total">Total hours line</option></select>
      <label class="text-emerald-400 cursor-pointer"><input type="checkbox" id="layerClasses" checked onchange="renderCharts()"> Classes layer</label>
      <label class="hidden"><input type="checkbox" id="layerGrades" onchange="renderCharts()"></label>
    </div>
    <div class="grid md:grid-cols-2 gap-6">
      <div class="card"><h3 class="text-sm font-semibold text-slate-400 mb-2">Weekly (Saturday to Friday)</h3><div class="relative h-[260px]"><canvas id="weeklyChart"></canvas></div></div>
      <div class="card"><h3 class="text-sm font-semibold text-slate-400 mb-2">Monthly (day by day)</h3><div class="relative h-[260px]"><canvas id="monthlyChart"></canvas></div></div><div class="card md:col-span-2"><h3 class="text-sm font-semibold text-slate-400 mb-2">Exams chart (% per subject &amp; total)</h3><div class="overflow-x-auto"><div id="examWrap" class="relative h-[320px]"><canvas id="examChart"></canvas></div></div><div id="gradeSum" class="mt-3 space-y-2"></div></div>
    </div>
  </div>

  <!-- TODO -->
  <div id="todoTab" class="tab hidden space-y-6">
    <div class="card space-y-3">
      <h3 class="text-sm font-semibold text-slate-400"><i class="fa-solid fa-square-check text-emerald-500 mr-1"></i> To-Do List (today)</h3>
      <p class="text-xs text-slate-400">Only for today. It stays on this device and is deleted automatically when the day ends.</p>
      <div class="flex gap-2">
        <input id="tdIn" class="inp min-w-0" placeholder="Add a task" onkeydown="if(event.key==='Enter')todoAdd()">
        <button onclick="todoAdd()" class="bg-blue-600 hover:bg-blue-500 px-4 rounded-lg text-white" title="Add"><i class="fa-solid fa-plus"></i></button>
      </div>
      <div id="tdList" class="space-y-2"></div>
      <div id="tdCount" class="text-xs text-slate-400"></div>
    </div>
  </div>

  <!-- MORE -->
  <div id="moreTab" class="tab hidden space-y-6">
    <div class="card space-y-4">
      <h3 class="text-sm font-semibold text-slate-400"><i class="fa-solid fa-file-pdf text-red-400 mr-1"></i> Download summary (PDF)</h3>
      <div class="grid grid-cols-2 gap-3">
        <div><label class="lbl">Summary type</label>
          <select id="repKind" onchange="fillPeriods()" class="inp"><option value="daily">Daily</option><option value="weekly" selected>Weekly</option><option value="monthly">Monthly</option><option value="range">Certain period</option></select></div>
        <div id="repPerBox"><label class="lbl">Period</label><select id="repPeriod" class="inp"></select></div>
        <div id="repRangeBox" class="hidden col-span-2"><label class="lbl">From → To</label><div class="space-y-2"><div class="flex items-center gap-2"><span class="text-[11px] text-slate-400 w-9 shrink-0">From</span><div id="repFrom" class="grid grid-cols-3 gap-1.5 flex-1"></div></div><div class="flex items-center gap-2"><span class="text-[11px] text-slate-400 w-9 shrink-0">To</span><div id="repTo" class="grid grid-cols-3 gap-1.5 flex-1"></div></div></div></div>
      </div>
      <label class="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" id="repClasses" checked> Include classes in hours and charts</label>
      <label id="repTodoBox" class="hidden flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" id="repTodo"> Include today's to-do list</label>
      <button onclick="openReport()" class="btn bg-blue-600 hover:bg-blue-500"><i class="fa-solid fa-eye mr-1"></i> Preview summary</button>
    </div>

    <div class="rounded-2xl p-[1px] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500">
      <div class="rounded-2xl bg-slate-900 p-5 space-y-4 text-center">
        <div class="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30"><i class="fa-solid fa-comment-dots text-2xl text-white"></i></div>
        <div>
          <h3 class="text-base font-bold text-slate-100">Contact me</h3>
          <p class="text-xs text-slate-400 mt-1">for rating / recommendations / troubles (bugs)</p>
        </div>
        <div class="flex flex-wrap justify-center gap-2 text-[11px]">
          <span class="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25"><i class="fa-solid fa-star mr-1"></i> Rating</span>
          <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"><i class="fa-solid fa-lightbulb mr-1"></i> Recommendations</span>
          <span class="px-3 py-1 rounded-full bg-red-500/10 text-red-300 border border-red-500/25"><i class="fa-solid fa-bug mr-1"></i> Bugs</span>
        </div>
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSf-Lr5hlPesAjzwdNtDLYZ86TLvm9zhnC80moeNW99FeX4GZA/viewform?usp=dialog" target="_blank" rel="noopener" class="btn block text-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500">Open the form <i class="fa-solid fa-arrow-up-right-from-square ml-1"></i></a>
      </div>
    </div>
  </div>
</div>
</main>

<footer class="bg-slate-900 border-t border-slate-800 py-4 text-center text-xs text-slate-400">
  Made by <a href="https://raswta.carrd.co" target="_blank" class="text-blue-400 font-semibold">raswta</a> · v7
</footer>

<div id="focus" class="hidden fixed inset-0 z-[45] bg-slate-950 flex flex-col items-center justify-center p-3 sm:p-6 gap-6 sm:gap-8">
  <div class="flex flex-wrap items-center justify-center gap-6 sm:gap-8 w-full">
    <div id="focusClock"></div>
    <div id="focusRoomBox" class="w-56 max-w-full bg-slate-900/70 border border-slate-800 rounded-2xl p-3">
      <div class="text-[11px] text-slate-400 mb-2 flex items-center gap-1.5"><i class="fa-solid fa-users"></i> Study Room</div>
      <div id="focusRoom" class="space-y-1.5 max-h-40 overflow-y-auto"></div>
    </div>
  </div>
  <button id="roomBtn" onclick="toggleRoomBox()" class="absolute top-6 left-6 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"></button>
  <button id="secBtn" onclick="toggleSec()" class="absolute top-6 right-6 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"></button>
  <button onclick="focusOff()" class="absolute bottom-8 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium"><i class="fa-solid fa-compress mr-1"></i> Exit focus mode</button>
</div>
<div id="streakModal" class="modal"><div class="card max-w-sm w-full space-y-4 text-center relative">
  <button onclick="modal('streakModal',0)" class="absolute top-4 right-4 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
  <div class="py-2 flex justify-center"><img id="streakBig" src="streak/angry.png" class="w-24 h-24 object-contain" alt=""></div>
  <div><span id="streakCount" class="text-4xl font-bold">0</span> <span class="text-slate-400">day streak</span></div>
  <p id="streakNote" class="text-xs text-slate-300"></p>
  <div class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-2.5 text-[11px] text-amber-300 text-left"><i class="fa-solid fa-triangle-exclamation mr-1"></i> <b>Warning:</b> the first <b>2 days</b> of a streak count with any stopwatch time. Days <b>3 to 7</b> need <b>more than 3 hours</b>. From day <b>8</b> on you need <b>more than 5 hours</b> a day (stopwatch time). Your weekly classes are added to that time, but manual entries never count.</div>
  <div class="bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-2.5 text-[11px] text-emerald-300">
    <i class="fa-solid fa-medal mr-1"></i> <b>30 Days Perk:</b> Unlocks manual join/leave room controls!
  </div>
  <div id="streakLevels" class="flex justify-between gap-1"></div>
  <div class="text-xs text-slate-400">Best streak: <b id="streakBest" class="text-slate-200">0</b> days</div>
  <div class="text-left">
    <label class="lbl">Day off (rest day)</label>
    <span class="block text-[11px] text-slate-400 mb-1">This week</span><select id="restDay" onchange="setRestDay(0)" class="inp"></select><span class="block text-[11px] text-slate-400 mt-2 mb-1">Next week</span><select id="restDayNext" onchange="setRestDay(1)" class="inp"></select>
    <p class="text-[11px] text-slate-500 mt-2">On your day off, not studying (or not reaching your goal) will not break the streak. If you study that day it still counts. When you reach your daily goal, the character glows.</p>
  </div>
  <button onclick="modal('streakModal',0)" class="btn bg-blue-600 hover:bg-blue-500">Got it!</button>
</div></div>
<div id="settings" class="modal"><div class="card max-w-md w-full space-y-5 max-h-[85vh] overflow-y-auto relative">
  <button onclick="modal('settings',0)" class="absolute top-4 right-4 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
  <h3 class="text-base font-bold text-slate-200"><i class="fa-solid fa-gear mr-1"></i> Settings</h3>
  <div class="flex items-center gap-3"><span class="text-xs font-semibold text-slate-300">Theme</span><div id="themeRow" class="flex items-center gap-2"></div></div>
  <p id="themeNote" class="hidden text-[11px] text-slate-500 -mt-3">More themes unlock when you reach a 15-day streak.</p>
  <div>
    <p class="lbl"><i class="fa-solid fa-calendar-days mr-1"></i> Calendar type (all dates on the site)</p>
    <div class="grid grid-cols-2 gap-2">
      <button id="calS" onclick="setCal('shamsi')" class="btn">Shamsi</button>
      <button id="calG" onclick="setCal('gregorian')" class="btn">Gregorian</button>
    </div>
  </div>
  <div>
    <p class="lbl"><i class="fa-solid fa-book mr-1"></i> Subjects (stopwatch, manual entries, classes)</p>
    <div id="subjList" class="space-y-2 mb-3"></div>
    <div class="flex gap-2"><input id="newSubj" class="inp" placeholder="Add a new subject" onkeydown="if(event.key==='Enter')addSubj()">
      <button onclick="addSubj()" class="bg-blue-600 hover:bg-blue-500 px-4 rounded-lg" title="Add"><i class="fa-solid fa-plus"></i></button></div>
  </div>
  <div>
    <p class="lbl"><i class="fa-solid fa-bell mr-1"></i> Stopwatch reminders</p>
    <button id="pushBtn" onclick="pushToggle()" class="btn"></button>
    <p class="text-[11px] text-slate-500 mt-2">If you forget the stopwatch is running, you get a message after 10 minutes and again after 30 minutes. You also get a nudge at 10:00 AM if you have not started studying yet, and when you rest for more than an hour.</p>
    <p id="pushInfo" class="text-[11px] text-slate-400 mt-2"></p>
    <button onclick="pushTest()" class="btn bg-slate-800 hover:bg-slate-700 mt-2"><i class="fa-solid fa-paper-plane mr-1"></i> Send test notification</button>
  </div>
  <div>
    <p class="lbl"><i class="fa-solid fa-key mr-1"></i> Change password</p>
    <div class="space-y-2">
      <div class="relative"><input id="cpOld" type="password" class="inp !pr-9" placeholder="Current password" autocomplete="current-password"><button type="button" onclick="togglePw('cpOld',this)" class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 px-1" title="Show / hide"><i class="fa-solid fa-eye"></i></button></div>
      <div class="relative"><input id="cpNew" type="password" class="inp !pr-9" placeholder="New password (min 6 characters)" autocomplete="new-password"><button type="button" onclick="togglePw('cpNew',this)" class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 px-1" title="Show / hide"><i class="fa-solid fa-eye"></i></button></div>
      <button onclick="changePassword()" class="btn bg-slate-800 hover:bg-slate-700">Change password</button>
    </div>
  </div>
  <button id="logoutBtn" onclick="logout()" class="hidden btn bg-slate-800 hover:bg-slate-700 !text-red-400"><i class="fa-solid fa-right-from-bracket mr-1"></i> Logout</button>
</div></div>
<div id="clEdit" class="modal"><div class="card max-w-sm w-full space-y-3">
  <h3 class="text-base font-bold text-slate-200"><i class="fa-solid fa-pen mr-1"></i> Edit class</h3>
  <input type="hidden" id="ceId">
  <div><label class="lbl">Class title</label><input id="ceTitle" class="inp"></div>
  <div><label class="lbl">Subject</label><select id="ceSubject" class="inp"></select></div>
  <div><label class="lbl">Day</label><select id="ceDay" class="inp"></select></div>
  <div><label class="lbl">Duration (minutes)</label><input id="ceDur" type="number" class="inp"></div>
  <div class="border border-amber-500/30 bg-amber-500/5 rounded-xl p-2.5 space-y-2">
    <label class="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" id="ceCancel" onchange="ceCancelUI()"> <span><b>This week's session is cancelled</b></span></label>
    <div id="ceMakeBox" class="hidden space-y-1">
      <label class="lbl">Makeup date (optional, within the next 14 days)</label>
      <select id="ceMake" class="inp"></select>
      <p class="text-[10px] text-slate-400">Only this week is cancelled. Its time is removed from this week's goal, streak and charts. The makeup counts on its own date.</p>
    </div>
  </div>
  <p class="text-[11px] text-slate-400">Changes to title, day or duration count from <b>this week</b> on. Past weeks keep the old time.</p>
  <div class="flex gap-3"><button onclick="modal('clEdit',0)" class="btn bg-slate-800 hover:bg-slate-700">Cancel</button><button onclick="clEditSave()" class="btn bg-emerald-600 hover:bg-emerald-500">Save</button></div>
</div></div>
<div id="offInfo" class="modal"><div class="card max-w-sm w-full space-y-4 relative">
  <button onclick="modal('offInfo',0)" class="absolute top-4 right-4 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
  <h3 class="text-base font-bold text-blue-400">Connection Status Info</h3>
  <p class="text-xs text-slate-300 leading-relaxed">When you are <b>Offline</b> you cannot join the live study room, but your sessions, timers and manual entries are saved on this device. As soon as you reconnect, everything syncs to your account automatically.</p>
  <button onclick="modal('offInfo',0)" class="btn bg-blue-600 hover:bg-blue-500">Got it!</button>
</div></div>
<div id="install" class="modal"><div class="card max-w-md w-full space-y-4 relative">
  <button onclick="modal('install',0)" class="absolute top-4 right-4 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
  <h3 class="text-lg font-bold text-emerald-400">Add to Home Screen</h3>
  <p class="text-xs text-slate-300 leading-relaxed">iOS Safari: tap Share, then Add to Home Screen.<br>Android Chrome: tap Menu (⋮), then Add to Home screen.</p>
</div></div>
<div id="confirm" class="modal"><div class="card max-w-sm w-full text-center space-y-4"><div class="text-amber-400 text-4xl"><i class="fa-solid fa-circle-exclamation"></i></div>
  <div class="text-2xl font-black leading-snug text-red-400 uppercase">ONLY FINISH AT THE END OF THE DAY, WHEN YOU ARE REALLY DONE!!!</div>
  <div dir="rtl" class="text-2xl font-black leading-snug text-red-400">فقط آخر روز، وقتی کامل تموم شد، فینیش کن!!!</div>
  <h3 class="text-lg font-bold">Save &amp; Reset Timer?</h3>
  <p class="text-xs text-slate-300">Your time will be saved to your logs and the stopwatch will reset.</p>
  <div class="flex gap-3"><button onclick="modal('confirm',0)" class="btn bg-slate-800">Cancel</button><button onclick="finishTimer()" class="btn bg-blue-600">Yes, Save</button></div>
</div></div>
<div id="timerOff" class="modal"><div class="card max-w-sm w-full text-center space-y-4"><div class="text-amber-400 text-4xl"><i class="fa-solid fa-triangle-exclamation"></i></div>
  <h3 class="text-lg font-bold">Timer is stopped</h3><p class="text-xs text-slate-300">Start your timer before joining the live room.</p>
  <button onclick="modal('timerOff',0);tab('timerTab')" class="btn bg-blue-600">Go to Timer</button>
</div></div>
<div id="pomoAlert" class="modal"><div class="card max-w-sm w-full text-center space-y-4"><div class="text-5xl text-amber-400 animate-bounce"><i class="fa-solid fa-bell"></i></div>
  <h3 id="pomoTitle" class="text-2xl font-bold"></h3><p id="pomoDesc" class="text-sm text-slate-300"></p>
  <button onclick="modal('pomoAlert',0)" class="btn bg-blue-600">Continue</button>
</div></div>
<div id="repModal" class="modal"><div class="w-full max-w-3xl max-h-[92vh] flex flex-col gap-3">
  <div class="flex gap-3"><button id="repDl" onclick="downloadPdf()" class="btn bg-blue-600 hover:bg-blue-500"><i class="fa-solid fa-download mr-1"></i> Download PDF</button>
    <button id="repShare" onclick="sharePng()" class="btn bg-emerald-600 hover:bg-emerald-500"><i class="fa-solid fa-share-nodes mr-1"></i> Share Photo</button>
    <button onclick="modal('repModal',0)" class="btn bg-slate-800 hover:bg-slate-700">Close</button></div>
  <div id="repBox" class="overflow-auto rounded-xl bg-white mx-auto max-w-full"><div id="repSizer" style="overflow:hidden"><div id="rep" class="rep" style="transform-origin:0 0"></div></div></div>
</div></div>
<div id="presence" class="modal"><div class="card max-w-sm w-full text-center space-y-4">
  <div class="text-amber-400 text-5xl"><i class="fa-solid fa-user-clock"></i></div>
  <h3 class="text-xl font-bold">Are you still studying?</h3>
  <p class="text-sm text-slate-300 leading-relaxed">Your stopwatch has been running for a long time without any activity. Tap the button within <b id="presLeft" class="text-amber-300 font-mono">10:00</b> to keep it going. If you do not, it will pause and the waiting time will not be counted.</p>
  <button onclick="presenceYes()" class="btn bg-emerald-600 hover:bg-emerald-500">Yes, I am still studying</button>
</div></div>
<div id="presStop" class="modal"><div class="card max-w-sm w-full text-center space-y-4">
  <div class="text-slate-300 text-5xl"><i class="fa-solid fa-circle-pause"></i></div>
  <h3 class="text-lg font-bold">Stopwatch paused</h3>
  <p id="presStopMsg" class="text-xs text-slate-300 leading-relaxed"></p>
  <button onclick="modal('presStop',0)" class="btn bg-blue-600 hover:bg-blue-500">OK</button>
</div></div>
<div id="notif" class="modal"><div class="card max-w-sm w-full text-center space-y-4">
  <div class="text-emerald-400 text-5xl"><i class="fa-solid fa-bell"></i></div>
  <h3 class="text-xl font-bold">Turn on reminders?</h3>
  <p class="text-sm text-slate-300 leading-relaxed">If you forget that the stopwatch is running, EDUVEX will send you a message after <b>10 minutes</b> and again after <b>30 minutes</b> to tell you it is still on. After that, no more messages. It works even when the app is closed.</p>
  <p class="text-[11px] text-slate-500">iPhone / iPad: this only works if you added EDUVEX to your Home Screen and opened it from that icon.</p>
  <div class="flex gap-3"><button onclick="notifAnswer(false)" class="btn bg-slate-800 hover:bg-slate-700">No, thanks</button><button onclick="notifAnswer(true)" class="btn bg-emerald-600 hover:bg-emerald-500">Turn on</button></div>
</div></div>
<div id="onb" class="modal"><div class="card max-w-sm w-full text-center space-y-4 relative">
  <button id="onbSkip" onclick="onbClose()" class="absolute top-4 right-4 text-xs text-slate-400 hover:text-white">Skip</button>
  <div class="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 mt-2"><i id="onbIcon" class="fa-solid fa-graduation-cap text-3xl text-white"></i></div>
  <h3 id="onbTitle" class="text-xl font-bold"></h3>
  <p id="onbText" class="text-sm text-slate-300 leading-relaxed min-h-[84px]"></p>
  <button id="onbGo" onclick="onbGo()" class="hidden text-xs text-blue-400 hover:text-blue-300 underline">Open this tab</button>
  <div id="onbDots" class="flex justify-center items-center gap-1.5"></div>
  <div class="flex gap-3">
    <button id="onbBack" onclick="onbBack()" class="btn bg-slate-800 hover:bg-slate-700">Back</button>
    <button id="onbNext" onclick="onbNext()" class="btn bg-blue-600 hover:bg-blue-500">Next</button>
  </div>
</div></div>
<div id="guide" class="modal"><div class="card max-w-xl w-full space-y-3 text-xs text-slate-300 leading-relaxed max-h-[85vh] overflow-y-auto relative">
  <button onclick="modal('guide',0)" class="absolute top-4 right-4 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-lg"></i></button>
  <h3 class="text-base font-bold text-blue-400 pr-8"><i class="fa-solid fa-lightbulb mr-1"></i> EDUVEX Complete Guide</h3>
  <a href="https://t.me/EDUVEXtut" target="_blank" rel="noopener" class="block text-center rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-300 py-2 font-semibold hover:bg-blue-600/30"><i class="fa-solid fa-images mr-1"></i> Illustrated step-by-step guide (with pictures): t.me/EDUVEXtut</a>
  <button onclick="modal('guide',0);onbOpen()" class="btn bg-slate-800 hover:bg-slate-700 !py-2 text-xs"><i class="fa-solid fa-play mr-1"></i> Replay the quick tour</button>
  <div class="space-y-2">
    <details class="gd" open><summary><i class="fa-solid fa-bullseye text-blue-400"></i> Goal bar</summary><div>
      <p>Choose <b>Daily</b> or <b>Weekly</b>, type your target hours (12.5 means 12 hours 30 minutes) and press <b>Save Goal</b>.</p>
      <p>The bar counts your stopwatch sessions, manual entries, your weekly classes and the time currently running on the stopwatch.</p>
      <p>A study day ends at <b>3:00 AM</b>, not at midnight. Studying at 1 AM still counts for the day before.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-stopwatch text-blue-400"></i> Timer &amp; Study</summary><div>
      <p>Pick a subject, optionally type a topic and press <b>Set</b>, then press <b>Start</b>. Press <b>Pause</b> to rest and <b>Resume</b> to continue. Press <b>Finish &amp; Save</b> when you are done and your time goes to your logs.</p>
      <p>You can change subject or topic while the timer runs: each subject gets its own time in the list under the clock. Parts shorter than 15 seconds are not saved.</p>
      <p><b>Pomodoro:</b> tick the box, choose study and rest minutes (50 / 10 by default). You get an alert when each part ends. Rest time is not counted.</p>
      <p><b>Still studying?</b> After 3 hours without touching the screen the app asks you to confirm. If you do not answer within 10 minutes, it pauses and that waiting time is removed.</p>
      <p><b>Forgot it paused?</b> If a paused stopwatch stays untouched past 3:00 AM it is saved automatically to the day you last used it.</p>
      <p><b>Two devices:</b> if the stopwatch runs on another device, a blue bar appears at the top where you can pause, resume or finish it from here.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-pen-to-square text-orange-400"></i> Manual time entry</summary><div>
      <p>Forgot the stopwatch? Enter the subject, minutes, a short reason and the date, then <b>Save Entry</b>.</p>
      <p>Manual entries are marked "Manual entry ( not by stop watch )", show with a <b>yellow border</b> in charts, and <b>never count</b> for streaks or duels.</p>
      <p>To remove any log, tap the trash icon next to it in <b>Saved Study Logs</b>.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-fire text-orange-400"></i> Streak</summary><div>
      <p>The character next to the goal bar counts your days in a row. It is angry until you start studying today, and it <b>glows</b> when you reach your daily goal (or one seventh of your weekly goal).</p>
      <p><b>What counts:</b> days 1 and 2 need any stopwatch time. Days 3 to 7 need more than 3 hours. From day 8 you need more than 5 hours. Your weekly classes are added to that time, but manual entries never count.</p>
      <p><b>Day off:</b> tap the character and choose a weekly rest day. Not studying on that day never breaks your streak, and studying still counts.</p>
      <p><b>Unlocks:</b> 15 days opens the extra colour themes. 30 days opens manual join/leave for the study room. The character changes at 1, 15, 30 and 60 days.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-calendar-check text-emerald-400"></i> Exams &amp; Classes</summary><div>
      <p><b>Exams:</b> add a title, subject, date and topics to get a countdown card. It turns amber at 7 days and red at 3 days, and shows "passed" afterwards.</p>
      <p><b>Weekly classes</b> repeat every week and are added to your study hours automatically. Choose whether a class starts this week or next week.</p>
      <p><b>One week cancelled?</b> Tap the pen on the class and tick <b>This week's session is cancelled</b>. You can also pick a makeup date within the next 14 days (shown in Shamsi and Gregorian). Only this week is affected; the class continues as normal next week.</p>
      <p>Class time changed? Tap the pen: the change counts from this week on and past weeks keep the old time. The trash icon removes the class from this week on, so your history stays correct.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-list-check text-blue-400"></i> Tests</summary><div>
      <p>Optional. Choose a day, type how many practice tests you solved in each subject and press <b>Save tests</b>. The study time of that day is shown next to each subject.</p>
      <p>The chart below shows one day by subject, or a whole week day by day.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-users text-emerald-400"></i> Study Room</summary><div>
      <p>When you start the timer you join the live room automatically and everyone can see who is studying and for how long. You leave when you finish.</p>
      <p><b>Privacy:</b> keep <b>Anonymous Name</b>, <b>Hide Subject</b> and <b>Hide Class Time</b> ticked to share nothing but your time.</p>
      <p>At a 30-day streak you also get <b>Join Room / Leave Room</b> buttons. You cannot join while offline.</p>
      <p>The <b>Leaderboard</b> ranks people by streak. Tap its header to open or close it.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-khanda text-rose-400"></i> Duel</summary><div>
      <p>In Study Room choose a person, a day (today up to 3 days ahead) and press <b>Send duel</b>. If they accept, whoever studies <b>more with the stopwatch</b> that day wins. Manual entries do not count.</p>
      <p>A person can only be in one duel per day. You can cancel a duel with the cross while it is running.</p>
      <p>While you are in a duel today, your real username shows in the Study Room even if <b>Anonymous Name</b> is on.</p>
      <p>The two duelists see a bar at the top of every tab while the duel is on. Everyone else can watch it in the Study Room.</p>
      <p>The duel ends when both players press Finish &amp; Save, or at 3:00 AM. The result then stays visible for up to 12 hours. The winner sees it on every tab, and anyone can close it with the cross.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-chart-column text-violet-400"></i> Charts &amp; Grades</summary><div>
      <p><b>Weekly</b> runs Saturday to Friday. <b>Monthly</b> shows day by day. Use the Review Archive to go back to older weeks and months.</p>
      <p>Switch between <b>Stacked</b> (by subject) and <b>Total hours</b>, and turn the Classes layer and Grades overlay on or off.</p>
      <p><b>Log Exam Score:</b> enter title, score, max score and date. Scores appear as orange diamonds (in %) on the monthly chart.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-square-check text-emerald-400"></i> To-Do</summary><div>
      <p>A simple list for today only. It stays on this device and is deleted automatically when the study day ends (3:00 AM). You can tick, edit or delete tasks.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-file-pdf text-red-400"></i> PDF summary (More tab)</summary><div>
      <p>Choose Daily, Weekly, Monthly or a Certain period, then <b>Preview summary</b> and <b>Download PDF</b>.</p>
      <p>You can include or leave out classes. A daily summary can also include today's to-do list. Manual entries and their reasons are listed separately.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-expand text-violet-300"></i> Focus mode</summary><div>
      <p>The expand icon in the header opens a full-screen flip clock that keeps your screen awake. You can hide the seconds and hide the study room list with the two buttons in the corners.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-gear text-slate-300"></i> Settings &amp; reminders</summary><div>
      <p><b>Theme:</b> blue is default, other colours unlock at a 15-day streak.</p>
      <p><b>Calendar:</b> switch every date on the site between Shamsi and Gregorian.</p>
      <p><b>Subjects:</b> add, rename or delete. A deleted subject keeps its recorded time under "Other".</p>
      <p><b>Reminders:</b> if you forget the stopwatch is running you get a message after 10 minutes and again after 30 minutes. On iPhone/iPad this only works if you added EDUVEX to the Home Screen and opened it from that icon.</p>
      <p><b>Password:</b> you can change it here. There is <b>no password recovery</b>, so keep it safe.</p></div></details>

    <details class="gd"><summary><i class="fa-solid fa-wifi text-amber-400"></i> Offline &amp; install</summary><div>
      <p>Offline, your timer, sessions and manual entries are saved on the device and sync automatically when you reconnect. The green/amber dot in the header shows your connection.</p>
      <p>Use <b>Add App</b> in the header to put EDUVEX on your Home Screen like a normal app.</p></div></details>
  </div>
  <button onclick="modal('guide',0)" class="btn bg-blue-600">Got it!</button>
</div></div>

<!-- libraries load here, AFTER the page and the Loading screen are painted (they used to block the first paint = white screen) -->
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
try { Object.keys(localStorage).filter(k => /^ev_lang/i.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
const sb = supabase.createClient("https://kuescglkkpvsqqxnubww.supabase.co", "sb_publishable_su-MHh5kE2EuainNOAGuJA_EP0p7Mrb");
const BUILD = (document.querySelector('meta[name="build"]') || {}).content;
const VAPID_PUBLIC = 'BMrEAnSHAO645NCUWQheW_MQM9EmLPcNkRFuFxi3T02KjkAo_ZO56qbpvPDWWVCngfIDtjUz3UpnRwV78vJ9Tvg';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY = 864e5;
const DAYS = ['Saturday (Shanbeh)','Sunday (Yekshanbeh)','Monday (Doshanbeh)','Tuesday (Seshanbeh)','Wednesday (Chaharshanbeh)','Thursday (Panjshanbeh)','Friday (Jomeh)'];
const DAYSF = ['Shanbeh','Yekshanbeh','Doshanbeh','Seshanbeh','Chaharshanbeh','Panjshanbeh','Jomeh'];
const DAYSE = ['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'];
const SUBJ_COLORS = { 'mathematics': '#213A5C', 'maths': '#213A5C', 'math': '#213A5C', 'physics': '#C56026', 'biology': '#C94531', 'chemistry': '#388A7F', 'general study': '#888F3D', 'other': '#64748b' };
const COLOR_POOL = ['#C18A48','#2A6F62','#A0525C','#7A8F4A','#B8774A','#4F7C8A','#8B6B4E','#C9A66B'];
const empty = (ic, t, act, lbl) => `<div class="emp"><i class="fa-solid ${ic}"></i><span>${t}</span>${act ? `<button onclick="${act}" class="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[11px] font-medium">${lbl}</button>` : ''}</div>`;
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

let user = null, running = false, base = 0, lastTick = 0, tInt = null, roomInt = null;
let inRoom = false, pomo = false, pState = 'study', pLeft = 0, alerted = {};
let roomLeft = false;
const ROOM_STALE = 180000, ROOM_STALE_STUDY = 15 * 60e3;
let wChart = null, mChart = null, starts = [];
let segs = {}, tops = {}, tseg = {}, curSub = 'General Study', runId = null;
let duelSyncFlag = null;
let focusActive = false, wakeLock = null, roomRows = [], roomAt = 0, pushErr = '', presenceSecs = 0, askOpen = false;
const PRES_EVERY = 3 * 3600, PRES_GRACE = 10 * 60;
let subjects = LS('ev_subjects', ['General Study','Physics','Mathematics','Chemistry','Biology']);
let goalType = localStorage.getItem('ev_goal_type') || 'daily';
let goalVal = parseFloat(localStorage.getItem('ev_goal_val')) || (goalType === 'weekly' ? 70 : 10);
let D = { sessions: [], classes: [], exams: [], grades: [], tests: [], days: [] };

const color = s => {
  const n = String(s || '').trim().toLowerCase();
  if (SUBJ_COLORS[n]) return SUBJ_COLORS[n];
  let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLOR_POOL[h % COLOR_POOL.length];
};
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const dayIdx = d => (d.getDay() + 1) % 7;
function weekStart(d) { const x = new Date(d); x.setHours(0,0,0,0); x.setDate(x.getDate() - dayIdx(x)); return x; }

// ---------- Calendar helpers ----------
let CAL = localStorage.getItem('ev_cal') === 'gregorian' ? 'gregorian' : 'shamsi';
const PM = ['Farvardin','Ordibehesht','Khordad','Tir','Mordad','Shahrivar','Mehr','Aban','Azar','Dey','Bahman','Esfand'];
const GM = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MN = () => CAL === 'shamsi' ? PM : GM;
const pp = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric' });
function pj(d) { const o = {}; pp.formatToParts(d).forEach(x => o[x.type] = +x.value); return { y: o.year, m: o.month, d: o.day }; }
const pc = d => CAL === 'shamsi' ? pj(d) : { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
const fmt = d => { const p = pc(d), n = MN()[p.m - 1]; return `${p.d} ${CAL === 'shamsi' ? n : n.slice(0, 3)}`; };
const toYMD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ymd = str => new Date(str + 'T12:00:00');

// ---------- Study day (3:00 AM cutoff) ----------
const DAY_CUT = 3;
const logicalNow = () => new Date(Date.now() - DAY_CUT * 3600e3);
const shiftD = d => new Date(new Date(d).getTime() - DAY_CUT * 3600e3);
const dayKey = d => toYMD(shiftD(d));
const dayStart = () => { const x = logicalNow(); x.setHours(DAY_CUT, 0, 0, 0); return x; };

function fromJ(y, m, d) {
  let t = new Date(y + 621, 1, 20, 12), best = null;
  for (let i = 0; i < 430; i++) {
    const p = pj(t);
    if (p.y === y && p.m === m && p.d <= d) best = t;
    if (best && (p.y > y || (p.y === y && p.m > m))) break;
    t = addDays(t, 1);
  }
  return best || new Date();
}
const fromC = (y, m, d) => CAL === 'shamsi' ? fromJ(y, m, d) : new Date(y, m - 1, Math.min(d, new Date(y, m, 0).getDate()), 12);
function mkPicker(id, date, back) {
  const t = pc(date || new Date()), now = pc(new Date()), c = 'class="inp !px-1.5"';
  const yr = back ? Array.from({ length: back + 1 }, (_, i) => now.y - i) : [now.y - 1, now.y, now.y + 1, now.y + 2];
  const years = [...new Set([...yr, t.y])].sort();
  $(id).innerHTML =
    `<select ${c}>${years.map(y => `<option ${y === t.y ? 'selected' : ''}>${y}</option>`).join('')}</select>` +
    `<select ${c}>${MN().map((n, i) => `<option value="${i + 1}" ${i + 1 === t.m ? 'selected' : ''}>${n}</option>`).join('')}</select>` +
    `<select ${c}>${Array.from({ length: 31 }, (_, i) => `<option ${i + 1 === t.d ? 'selected' : ''}>${i + 1}</option>`).join('')}</select>`;
}
function pickGet(id) { const [y, m, d] = [...$(id).children].map(e => +e.value); return toYMD(fromC(y, m, d)); }
function pMonthStart(d) { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (pj(x).d - 1)); return x; }
const pMonthEnd = s => pMonthStart(new Date(s.getTime() + 33 * DAY));
const mStart = d => CAL === 'shamsi' ? pMonthStart(d) : new Date(d.getFullYear(), d.getMonth(), 1, 12);
const mEnd = s => CAL === 'shamsi' ? pMonthEnd(s) : new Date(s.getFullYear(), s.getMonth() + 1, 1, 12);
function calUI() {
  $('calS').className = 'btn ' + (CAL === 'shamsi' ? 'bg-blue-600' : 'bg-slate-800 hover:bg-slate-700');
  $('calG').className = 'btn ' + (CAL === 'gregorian' ? 'bg-blue-600' : 'bg-slate-800 hover:bg-slate-700');
}
function setCal(k) {
  const ids = ['manDate', 'exDate', 'gDate', 'tDate'], keep = ids.map(id => ymd(pickGet(id)));
  const rf = ymd(pickGet('repFrom')), rt = ymd(pickGet('repTo'));
  CAL = k; localStorage.setItem('ev_cal', k);
  ids.forEach((id, i) => mkPicker(id, keep[i]));
  mkPicker('repFrom', rf, 3); mkPicker('repTo', rt, 3);
  const w = $('weekSel').value; initArchive(); $('weekSel').value = w;
  calUI(); renderLists(); renderCharts(); fillPeriods(); renderTests();
  duelFillDays(); duSig = ''; duelsRender();
}

// ---------- Weekly classes ----------
const wkKey = d => toYMD(weekStart(d));
const clActive = (c, wk) => (!c.start_date || c.start_date <= wk) && (!c.end_date || c.end_date >= wk);
// --- Cancelled-this-week + makeup (stored as { "<classId>|<weekKey>": "<makeup YYYY-MM-DD or empty>" }) ---
const clxMap = () => LS('ev_clx', {});
const clxKey = (id, wk) => id + '|' + wk;
const clxSkipped = (c, wk) => c.id !== undefined && clxKey(c.id, wk) in clxMap();
function clxMakeups(dk) {
  const m = clxMap(), out = [];
  for (const k in m) {
    if (!m[k] || m[k] !== dk) continue;
    const id = k.slice(0, k.lastIndexOf('|')), c = D.classes.find(x => x.id !== undefined && String(x.id) === id);
    if (c) out.push({ ...c, _makeup: true });
  }
  return out;
}
const clxWeekMakeups = ws => { let o = []; for (let i = 0; i < 7; i++) o = o.concat(clxMakeups(toYMD(addDays(ws, i)))); return o; };
let clxAt = 0;
async function clxSave() {
  if (!user) return;
  localStorage.setItem('ev_clx_dirty', '1');
  if (!navigator.onLine) return;
  try {
    const { data, error } = await sb.auth.updateUser({ data: { class_skips: clxMap() } });
    if (error) console.error('clx save', error);
    else { localStorage.removeItem('ev_clx_dirty'); if (data && data.user) user = data.user; }
  } catch (e) { console.error('clx save', e); }
}
async function clxSync() {
  if (!user || !navigator.onLine || Date.now() - clxAt < 30000) return;
  clxAt = Date.now();
  try {
    if (localStorage.getItem('ev_clx_dirty')) { await clxSave(); return; }
    const { data } = await sb.auth.getUser();
    if (data && data.user) user = data.user;
    const md = (user && user.user_metadata) || {};
    if (md.class_skips && typeof md.class_skips === 'object') {
      if (JSON.stringify(Object.entries(md.class_skips).sort()) !== JSON.stringify(Object.entries(clxMap()).sort())) localStorage.setItem('ev_clx', JSON.stringify(md.class_skips));
    } else if (Object.keys(clxMap()).length) await clxSave();
  } catch (e) { console.error('clxSync', e); }
}
const classesOn = d => { const wk = wkKey(d), dw = d.getDay(); return D.classes.filter(c => +c.day_of_week === dw && clActive(c, wk) && !clxSkipped(c, wk)).concat(clxMakeups(toYMD(d))); };
const classMins = d => classesOn(d).reduce((a, c) => a + (+c.duration_minutes || 0), 0);

// ---------- UI helpers ----------
function modal(id, show) { $(id).classList.toggle('show', !!show); }
function tab(id) {
  document.querySelectorAll('.tab').forEach(e => e.classList.add('hidden'));
  $(id).classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('on', b.dataset.t === id));
  if (id === 'chartsTab') { gRender(); renderCharts(); }
  if (id === 'roomTab') { checkStreakPerks(); syncRoom(); loadLB(); duelFillDays(); duelUsers(); duelsLoad(); }
  if (id === 'testsTab') renderTests();
  if (id === 'todoTab') todoRender();
  if (id === 'moreTab') fillPeriods();
  duSig = ''; duelsRender();
}
function status() {
  const on = navigator.onLine;
  $('conn').className = 'px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1.5 border ' + (on ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' : 'bg-amber-500/10 text-amber-400 border-amber-500/25');
  $('connDot').className = 'h-2 w-2 rounded-full ' + (on ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500');
  $('connText').textContent = on ? 'Online' : 'Offline';
}

// ---------- Data layer ----------
const Q = () => LS('ev_queue', []);
const setQ = q => localStorage.setItem('ev_queue', JSON.stringify(q));

async function save(table, row, conflict) {
  row.user_id = user.id;
  if (navigator.onLine) {
    const { error } = await (conflict ? sb.from(table).upsert(row, { onConflict: conflict }) : sb.from(table).insert(row));
    if (!error) return true;
    console.error(table, error);
    alert('Server save failed: ' + error.message + '\nSaved on this device for now.');
  }
  setQ([...Q(), { table, row, conflict }]);
  return false;
}
async function sync() {
  if (!user || !navigator.onLine) return;
  const rest = [];
  for (const it of Q()) {
    if (it.row.user_id !== user.id) { rest.push(it); continue; }
    const { error } = await (it.conflict ? sb.from(it.table).upsert(it.row, { onConflict: it.conflict }) : sb.from(it.table).insert(it.row));
    if (error) { console.error('sync', error); rest.push(it); }
  }
  setQ(rest);
}
let oldLoaded = false;
const winStart = () => new Date(Date.now() - 35 * 864e5);
async function rows(table, cacheOnly) {
  const key = `ev_c_${user.id}_${table}`;
  let r = LS(key, []);
  if (navigator.onLine && !cacheOnly) {
    const fetchAll = async () => {
      let data = [], error = null;
      for (let i = 0; ; i += 1000) {
        let q = sb.from(table).select('*').eq('user_id', user.id);
        if (table === 'study_sessions' && !oldLoaded) q = q.gte('created_at', winStart().toISOString());
        const resp = await q.order('id').range(i, i + 999);
        if (resp.error) { error = resp.error; break; }
        data = data.concat(resp.data || []); if ((resp.data || []).length < 1000) break;
      }
      return { data, error };
    };
    let res = await fetchAll();
    let authOk = true;
    if (!res.error && !res.data.length && r.length) {
      authOk = await freshAuth(true);
      await new Promise(x => setTimeout(x, 500));
      res = await fetchAll();
    }
    if (res.error) console.error('load ' + table, res.error);
    else if (!authOk && !res.data.length && r.length) console.warn('empty result with bad session, keeping cached ' + table);
    else { r = res.data || []; localStorage.setItem(key, JSON.stringify(r)); }
  }
  const all = [...r, ...Q().filter(i => i.table === table && i.row.user_id === user.id).map(i => ({ ...i.row, _local: 1, _qi: Q().indexOf(i) }))];
  if (table !== 'study_tests') return all;
  const m = {}; all.forEach(t => { m[t.test_date + '|' + t.subject] = t; });
  return Object.values(m);
}
async function del(table, id) {
  if (!confirm('Delete this item?')) return;
  const { data, error } = await sb.from(table).delete().eq('id', id).eq('user_id', user.id).select();
  if (error) return alert('Error: ' + error.message);
  if (!data || !data.length) return alert('Could not delete this item.');
  refresh();
}
function delQ(t, i) {
  if (!confirm('Delete this item?')) return;
  const q = Q(); if (q[i] && q[i].table === t) q.splice(i, 1); setQ(q); refresh();
}
let refreshSeq = 0, dataLoaded = false, guardAt = 0;
async function sessionGuard() {
  if (!user || !navigator.onLine || Date.now() - guardAt < 60000) return true;
  guardAt = Date.now();
  try {
    const { data, error } = await sb.auth.getUser();
    if (error || !data || !data.user) {
      if (error && !/jwt|token|session|unauthor|401|403|not found/i.test((error.message || '') + (error.status || ''))) return true;
      try { await sb.auth.signOut(); } catch (e) {}
      alert('Your login expired. Please sign in again. Your data is safe on the server.');
      location.reload();
      return false;
    }
  } catch (e) { console.error('guard', e); }
  return true;
}
const TABLES = ['study_sessions', 'classes', 'exams', 'exam_grades', 'study_tests'];
function applyData(got, days) {
  [D.sessions, D.classes, D.exams, D.grades, D.tests] = got; D.days = days;
  D.sessions.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  D.sessions.forEach(s => { if (s.subject && !subjects.includes(s.subject)) subjects.push(s.subject); });
  D.classes.forEach(c => { if (c.subject && !subjects.includes(c.subject)) subjects.push(c.subject); });
  localStorage.setItem('ev_subjects', JSON.stringify(subjects));
}
function renderAll() {
  for (const f of [fillSubjects, renderGoal, renderLists, renderSubjects, renderCharts, renderTests]) {
    try { f(); } catch (e) { console.error('render ' + f.name, e); }
  }
}
async function showCached() {
  if (!user || dataLoaded) return;
  try {
    const got = await Promise.all(TABLES.map(t => rows(t, true)));
    if (dataLoaded) return;
    applyData(got, LS('ev_days_' + user.id, [])); renderAll();
  } catch (e) { console.error('cached', e); }
}
async function refresh() {
  if (!user) return;
  const my = ++refreshSeq;
  try {
    await sync(); pushFlush();
    try { await Promise.race([freshAuth(), new Promise(x => setTimeout(x, 6000))]); } catch (e) {}
    if (!await sessionGuard()) return;
    await restSync();
    await clxSync();
    loadSpecial();
    const got = await Promise.all(TABLES.map(t => rows(t)));
    let days; const oldDays = LS('ev_days_' + user.id, []);
    try {
      const r = await sb.from('daily_summary').select('day,minutes').eq('user_id', user.id);
      if (!r.error && ((r.data || []).length || !oldDays.length)) { days = r.data || []; localStorage.setItem('ev_days_' + user.id, JSON.stringify(days)); } else days = oldDays;
    } catch (e) { days = oldDays; }
    if (my !== refreshSeq) return;
    applyData(got, days); dataLoaded = true;
  } catch (e) { console.error('refresh load', e); }
  renderAll();
  duelsLoad();
}

// ---------- First-time tour ----------
const ONB = [
  { ic: 'fa-graduation-cap', t: 'Welcome to EDUVEX', d: 'Track your study time, plan exams and study together with others. This 30-second tour shows the basics.' },
  { ic: 'fa-bullseye', t: 'Set your goal', d: 'At the top, choose Daily or Weekly, type your target hours (12.5 means 12 hours 30 minutes) and press Save Goal. The bar fills as you study.' },
  { ic: 'fa-stopwatch', t: 'Start the timer', d: 'Pick a subject, optionally add a topic, then press Start. Press Finish & Save when you are done. Starting the timer also puts you in the live Study Room.', go: 'timerTab' },
  { ic: 'fa-calendar-check', t: 'Exams & classes', d: 'Add your exams to get a countdown. Add your weekly classes once and they count toward your daily study hours automatically.', go: 'plannerTab' },
  { ic: 'fa-fire', t: 'Streak & duels', d: 'Study every day to grow your streak. Tap the character at the top to choose a day off. In the Study Room you can challenge anyone to a duel.', go: 'roomTab' },
  { ic: 'fa-lightbulb', t: 'Need help later?', d: 'Tap the lightbulb icon at the top any time to open the full guide. You can replay this tour from there.' }
];
let onbI = 0;
const onbKey = () => 'ev_onb_' + (user ? user.id : '');
function onbRender() {
  const st = ONB[onbI], last = onbI === ONB.length - 1;
  $('onbIcon').className = 'fa-solid text-3xl text-white ' + st.ic;
  $('onbTitle').textContent = st.t; $('onbText').textContent = st.d;
  $('onbGo').classList.toggle('hidden', !st.go);
  $('onbDots').innerHTML = ONB.map((_, i) => `<span class="h-1.5 rounded-full ${i === onbI ? 'w-5 bg-blue-500' : 'w-1.5 bg-slate-700'}"></span>`).join('');
  $('onbBack').classList.toggle('invisible', onbI === 0);
  $('onbNext').textContent = last ? 'Start studying' : 'Next';
  $('onbSkip').classList.toggle('hidden', last);
}
function onbOpen() { onbI = 0; onbRender(); modal('onb', 1); }
function onbNext() { if (onbI >= ONB.length - 1) return onbClose(); onbI++; onbRender(); }
function onbBack() { if (onbI > 0) { onbI--; onbRender(); } }
function onbClose() { try { localStorage.setItem(onbKey(), '1'); } catch (e) {} modal('onb', 0); }
function onbGo() { const g = ONB[onbI].go; onbClose(); if (g) tab(g); }
function onbMaybe() {
  if (!user || localStorage.getItem(onbKey())) return;
  const age = Date.now() - new Date(user.created_at || Date.now()).getTime();
  if (age > 3 * DAY) { localStorage.setItem(onbKey(), '1'); return; }
  setTimeout(() => { if (!localStorage.getItem(onbKey())) onbOpen(); }, 1200);
}

// ---------- Auth ----------
const mail = u => `${u.trim().toLowerCase()}@studyapp.local`;
async function signup() {
  const u = $('aUser').value, p = $('aPass').value;
  if (!u.trim() || p.length < 6) return alert('Enter a username and a password of at least 6 characters');
  const { data, error } = await sb.auth.signUp({ email: mail(u), password: p });
  if (error) return alert(error.message);
  if (data.session) { user = data.user; onLogin(); } else alert('Signed up! Now press Sign In.');
}
async function login() {
  const { data, error } = await sb.auth.signInWithPassword({ email: mail($('aUser').value), password: $('aPass').value });
  if (error) return alert(error.message);
  user = data.user; onLogin();
}
async function logout() { await leaveRoom(); await sb.auth.signOut(); location.reload(); }
function onLogin() {
  $('auth').classList.add('hidden'); $('app').classList.remove('hidden'); $('logoutBtn').classList.remove('hidden'); $('hdrTools').classList.remove('hidden');
  loadRoomPrefs(); todoLoad(); applyLbDrawer();
  if (running || base > 0) {
    inRoom = true;
    syncRoom();
  } else {
    leaveRoom();
  }
  showCached();
  autoSaveForgotten().then(saved => { if (!saved) refresh(); });
  remotePull();
  setInterval(() => {
    if (document.hidden) return;
    const busy = running || base > 0 || !!remote;
    if (Date.now() - pullLast >= (busy ? 30000 : 90000)) remotePull();
  }, 5000);
  setTimeout(() => { if (running) remotePush(); }, 4000);
  setInterval(async () => { if (user && running) { await remotePull(); if (running) remotePush(); } }, 60000);
  window.addEventListener('online', remotePull); document.addEventListener('visibilitychange', () => { if (!document.hidden) remotePull(); });
  initCollapse(); onbMaybe();
  duelFillDays(); duelUsers(); duelsLoad();
  setInterval(() => {
    if (!user || document.hidden) return;
    const live = DU.some(d => d.status === 'accepted' && duMine(d));
    const gap = live ? 7500 : !$('roomTab').classList.contains('hidden') ? 20000 : 59500;
    if (Date.now() - duelLast >= gap) duelsLoad();
  }, 5000);
  setInterval(() => { if (user && DU.length) { duSig = ''; duelsRender(); } }, 1000);
  if (!roomInt) {
    roomInt = setInterval(() => {
      if ((running || base > 0) && !inRoom && !roomLeft && navigator.onLine) inRoom = true;
      if (inRoom || running || base > 0 || focusActive || !$('roomTab').classList.contains('hidden')) syncRoom(true);
    }, 5000);
    setInterval(() => { if (focusActive || !$('roomTab').classList.contains('hidden')) renderRoom(); }, 1000);
  }
}

function togglePw(id, btn) {
  const i = $(id), show = i.type === 'password'; i.type = show ? 'text' : 'password';
  btn.innerHTML = show ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
}
async function changePassword() {
  const o = $('cpOld').value, n = $('cpNew').value;
  if (!o || n.length < 6) return alert('Enter your current password and a new password of at least 6 characters.');
  if (!navigator.onLine) return alert('You need to be online to change your password.');
  const { error: e1 } = await sb.auth.signInWithPassword({ email: user.email, password: o });
  if (e1) return alert('Your current password is not correct.');
  const { error } = await sb.auth.updateUser({ password: n });
  if (error) return alert('Error: ' + error.message);
  $('cpOld').value = ''; $('cpNew').value = '';
  alert('Password changed. Use the new password next time you sign in.');
}

// ---------- Subjects ----------
function fillSubjects() {
  try { gFillSubs(); } catch (e) {}
  [['swSubject',1],['manSubject',1],['exSubject',0],['clSubject',0],['ceSubject',0]].forEach(([id, add]) => {
    const e = $(id), v = e.value;
    e.innerHTML = subjects.map(s => `<option>${esc(s)}</option>`).join('') + (add ? '<option value="__new">+ Add New Subject</option>' : '');
    if (v && [...e.options].some(o => o.value === v)) e.value = v;
  });
}
function pickSubj(sel, custom) {
  $(custom).classList.toggle('hidden', $(sel).value !== '__new');
  if ($(sel).value === '__new') $(custom).focus();
}
function getSubject(sel, custom) {
  if ($(sel).value !== '__new') return $(sel).value;
  const n = $(custom).value.trim();
  if (!n) return 'General Study';
  if (!subjects.includes(n)) { subjects.push(n); localStorage.setItem('ev_subjects', JSON.stringify(subjects)); }
  fillSubjects(); $(sel).value = n; $(custom).value = ''; $(custom).classList.add('hidden');
  return n;
}

// ---------- Collapsible cards ----------
function initCollapse() {
  document.querySelectorAll('#app .card').forEach(c => {
    if (c.id === 'lbCard') return;
    const h = c.firstElementChild; if (c.closest('.modal') || c.dataset.col || !h || !/^H[34]$/.test(h.tagName)) return;
    c.dataset.col = 1; const key = 'ev_col_' + h.textContent.trim().slice(0, 40);
    h.style.cursor = 'pointer'; h.insertAdjacentHTML('beforeend', ' <i class="fa-solid fa-chevron-down ml-1 text-[10px]" style="transition:transform .2s"></i>');
    const ap = () => { const o = localStorage.getItem(key) === '1'; [...c.children].forEach(x => { if (x !== h) x.style.display = o ? 'none' : ''; }); h.lastElementChild.style.transform = o ? 'rotate(-90deg)' : ''; };
    h.onclick = () => { localStorage.setItem(key, localStorage.getItem(key) === '1' ? '0' : '1'); ap(); }; ap();
  });
}

// ---------- Collapsible Leaderboard Drawer ----------
const LB_OPEN_KEY = 'ev_lb_drawer_open';
function applyLbDrawer() {
  const drawer = $('lbDrawer'), icon = $('lbArrowIcon');
  if (!drawer || !icon) return;
  const open = localStorage.getItem(LB_OPEN_KEY) !== '0';
  drawer.classList.toggle('hidden', !open);
  icon.style.transform = open ? 'rotate(0deg)' : 'rotate(-90deg)';
}
function toggleLbDrawer() {
  const next = localStorage.getItem(LB_OPEN_KEY) === '0' ? '1' : '0';
  localStorage.setItem(LB_OPEN_KEY, next);
  applyLbDrawer();
}

// ---------- Subjects manager ----------
const saveSubs = () => localStorage.setItem('ev_subjects', JSON.stringify(subjects));
function renderSubjects() {
  $('subjList').innerHTML = subjects.map((s, i) => `<div class="row"><span>${esc(s)}</span><div class="flex gap-4">
    <button onclick="renSubject(${i})" class="text-blue-400" title="Rename"><i class="fa-solid fa-pen"></i></button>
    ${s === 'Other' ? '' : `<button onclick="delSubject(${i})" class="text-red-400" title="Delete"><i class="fa-solid fa-trash"></i></button>`}</div></div>`).join('');
}
function addSubj() {
  const n = $('newSubj').value.trim();
  if (!n) return;
  if (!subjects.includes(n)) { subjects.push(n); saveSubs(); }
  $('newSubj').value = ''; fillSubjects(); renderSubjects();
}
async function remap(oldN, newN) {
  if (!navigator.onLine) { alert('You need to be online to change subjects.'); return false; }
  for (const t of ['study_sessions', 'classes', 'exams']) {
    const { error } = await sb.from(t).update({ subject: newN }).eq('user_id', user.id).eq('subject', oldN);
    if (error) { alert('Error: ' + error.message); return false; }
  }
  setQ(Q().map(i => i.row.subject === oldN ? { ...i, row: { ...i.row, subject: newN } } : i));
  return true;
}
function moveSeg(from, to) { if (segs[from]) { segs[to] = (segs[to] || 0) + segs[from]; delete segs[from]; } if (tops[from]) { tops[to] = tops[from]; delete tops[from]; } if (tseg[from]) { tseg[to] = tseg[from]; delete tseg[from]; } if (curSub === from) curSub = to; }
async function renSubject(i) {
  const old = subjects[i], n = (prompt('Rename subject', old) || '').trim();
  if (!n || n === old) return;
  if (!await remap(old, n)) return;
  subjects = [...new Set(subjects.map(x => x === old ? n : x))]; saveSubs(); moveSeg(old, n); refresh();
}
async function delSubject(i) {
  const n = subjects[i];
  if (!confirm(`Delete "${n}"?\n\nIts name will disappear from the charts and lists, but the study time already recorded stays on the charts (it is counted under "Other").`)) return;
  if (!await remap(n, 'Other')) return;
  subjects = subjects.filter(x => x !== n); if (!subjects.length) subjects = ['General Study'];
  saveSubs(); moveSeg(n, 'Other'); refresh();
}

// ---------- Goal ----------
function saveGoal() {
  const v = parseFloat($('goalIn').value);
  if (!(v > 0)) return alert('Enter a valid number of hours');
  goalVal = v; goalType = $('goalType').value;
  localStorage.setItem('ev_goal_val', v); localStorage.setItem('ev_goal_type', goalType);
  renderGoal();
}
function renderGoal() {
  const now = logicalNow(), t0 = dayStart();
  const sum = (arr, f) => arr.reduce((a, x) => a + (+f(x) || 0), 0);
  const live = Math.floor(base / 60);
  let mins;
  if (goalType === 'daily') {
    mins = sum(D.sessions.filter(s => new Date(s.created_at) >= t0), s => s.duration_minutes) + classMins(now) + live;
  } else {
    const ws = weekStart(now); ws.setHours(DAY_CUT, 0, 0, 0); const wk = wkKey(now);
    mins = sum(D.sessions.filter(s => new Date(s.created_at) >= ws), s => s.duration_minutes)
         + sum(D.classes.filter(c => clActive(c, wk) && !clxSkipped(c, wk)), c => c.duration_minutes)
         + sum(clxWeekMakeups(weekStart(now)), c => c.duration_minutes) + live;
  }
  const h = mins / 60, pct = Math.min(100, Math.round(h / goalVal * 100));
  $('goalText').textContent = `${h.toFixed(1)} / ${goalVal} hrs (${pct}%)`;
  $('goalBar').style.width = pct + '%';
  renderStreak();
}
setInterval(() => { if (user) renderGoal(); }, 30000);

// ---------- Streak ----------
const restMap = () => LS('ev_restmap', {});
const restDefault = () => { const v = localStorage.getItem('ev_restday'); return v === null || v === '' ? -1 : +v; };
const restFor = d => { const m = restMap(), k = wkKey(d); return k in m ? +m[k] : restDefault(); };
const restDay = () => restFor(logicalNow());
const restSetLocal = m => localStorage.setItem('ev_restmap', JSON.stringify(m));
const rj = o => JSON.stringify(Object.entries(o || {}).sort());
let restAt = 0;
async function restSave() {
  if (!user || !navigator.onLine) return;
  const cut = toYMD(addDays(weekStart(logicalNow()), -140)), m = restMap();
  Object.keys(m).forEach(k => { if (k < cut) delete m[k]; }); restSetLocal(m);
  const { data, error } = await sb.auth.updateUser({ data: { rest_map: m, rest_day: restDefault() } });
  if (error) console.error('rest save', error); else if (data && data.user) user = data.user;
}
async function restSync() {
  if (!user || !navigator.onLine || Date.now() - restAt < 30000) return;
  restAt = Date.now();
  try {
    const { data } = await sb.auth.getUser();
    if (data && data.user) user = data.user;
    const md = user.user_metadata || {}; let ch = false;
    if (md.rest_map && typeof md.rest_map === 'object' && rj(md.rest_map) !== rj(restMap())) { restSetLocal(md.rest_map); ch = true; }
    if (md.rest_day !== undefined && md.rest_day !== null && String(md.rest_day) !== String(restDefault())) { localStorage.setItem('ev_restday', String(md.rest_day)); ch = true; }
    if (ch) { lastLB = -1; renderStreak(); }
    else if (md.rest_map === undefined && md.rest_day === undefined && (localStorage.getItem('ev_restday') !== null || Object.keys(restMap()).length)) await restSave();
  } catch (e) { console.error('restSync', e); }
}
function restFill() {
  const names = CAL === 'shamsi' ? DAYSF : DAYSE, ws = weekStart(logicalNow()), today = logicalNow(); today.setHours(0, 0, 0, 0);
  [0, 1].forEach(w => {
    const el = $(w ? 'restDayNext' : 'restDay'); if (!el) return;
    const wk = addDays(ws, 7 * w), cur = restFor(wk);
    el.innerHTML = '<option value="-1">No day off</option>' + names.map((n, i) => {
      const gd = (i + 6) % 7, past = !w && addDays(wk, i) < today && gd !== cur;
      return '<option value="' + gd + '"' + (past ? ' disabled' : '') + '>' + n + (past ? ' (passed)' : '') + '</option>';
    }).join('');
    el.value = String(cur);
  });
}
function fireState() {
  const todayKey = dayKey(new Date()), rest = restDay(), cutK = toYMD(addDays(winStart(), 1)), m = {};
  (D.days || []).forEach(r => { if (r.day < cutK) m[r.day] = +r.minutes || 0; });
  D.sessions.forEach(x => { const k = dayKey(x.created_at); if (x.type !== 'manual' && k >= cutK) m[k] = (m[k] || 0) + (+x.duration_minutes || 0); });
  const live = (running || base) ? base / 60 : 0;
  if (live) m[todayKey] = (m[todayKey] || 0) + live;
  const keys = Object.keys(m).filter(k => m[k] > 0).sort();
  let cur = 0, best = 0;
  if (keys.length) for (let d = ymd(keys[0]); toYMD(d) <= todayKey; d = addDays(d, 1)) {
    const k = toYMD(d), st = m[k] || 0, mins = st > 0 ? st + classMins(d) : 0;
    const need = cur >= 7 ? 300 : cur >= 2 ? 180 : 0;
    if (mins > need) { cur++; best = Math.max(best, cur); }
    else if (k !== todayKey && d.getDay() !== restFor(d)) cur = 0;
  }
  const days = { [todayKey]: (m[todayKey] || 0) > 0 || running || base > 0 };
  const t0 = dayStart();
  const mins = D.sessions.filter(s => new Date(s.created_at) >= t0).reduce((a, s) => a + (+s.duration_minutes || 0), 0)
    + classMins(logicalNow()) + (running || base ? base / 60 : 0);
  const studiedToday = !!days[todayKey], blaze = studiedToday && mins / 60 >= (goalType === 'daily' ? goalVal : goalVal / 7);
  return { cur, best: Math.max(best, cur), studiedToday, blaze };
}

const SIMG = { angry: 'streak/angry.png', calm: 'streak/calm.png', spark: 'streak/spark.png', black: 'streak/black.png', red: 'streak/red.png' };
const levelOf = n => n >= 60 ? 'red' : n >= 30 ? 'black' : n >= 15 ? 'spark' : n >= 1 ? 'calm' : 'angry';
// --- special sprout characters (users listed by hand in the Supabase table special_chars) ---
let SPECIAL = new Set(LS('ev_special', []));
const SPIMG = { calm: 'streak/calm_sprout.png?v=3', spark: 'streak/spark_sprout.png?v=3' };
const skinFor = (name, k) => (SPIMG[k] && SPECIAL.has(String(name || '').trim().toLowerCase())) ? SPIMG[k] : SIMG[k];
const myName = () => (user && user.email) ? user.email.split('@')[0] : '';
let specAt = 0;
async function loadSpecial() {
  if (!user || !navigator.onLine || Date.now() - specAt < 60000) return;
  specAt = Date.now();
  try {
    const { data, error } = await sb.from('special_chars').select('username');
    if (error) return console.error('special_chars', error);
    const ns = new Set((data || []).map(r => String(r.username || '').trim().toLowerCase()));
    if (JSON.stringify([...ns].sort()) === JSON.stringify([...SPECIAL].sort())) return;
    SPECIAL = ns; localStorage.setItem('ev_special', JSON.stringify([...ns]));
    try { renderStreak(); } catch (e) {} try { renderLB(); } catch (e) {} try { renderRoom(); } catch (e) {}
  } catch (e) { console.error('special_chars', e); }
}
const streakImg = f => skinFor(myName(), f.studiedToday ? levelOf(Math.max(1, f.cur)) : 'angry');
const LVLS = [['angry', 'Not started today'], ['calm', '1-14 days'], ['spark', '15 days'], ['black', '30 days'], ['red', '60 days']];
let lastLB = -1;

function checkStreakPerks() {
  const f = fireState();
  const hasPerk = f.cur >= 30;
  const box = $('manualRoomBox');
  if (box) box.classList.toggle('hidden', !hasPerk);
}

function renderStreak() {
  const f = fireState();
  $('fireIcon').src = streakImg(f); $('fireIcon').classList.toggle('sprout-zoom', /_sprout\.png/.test($('fireIcon').src));
  $('fireIcon').className = 'w-12 h-12 object-contain ' + (f.blaze ? 'fire-blaze' : '');
  $('streakNum').textContent = f.cur;
  $('streakBtn').className = 'w-24 shrink-0 rounded-2xl border bg-slate-900 flex flex-col items-center justify-center py-2 transition ' + (f.blaze ? 'border-orange-500/60 fire-glow' : f.studiedToday ? 'border-amber-500/40' : 'border-slate-800');
  checkStreakPerks(); renderThemes();
  if (f.cur !== lastLB && dataLoaded) { lastLB = f.cur; pushStreak(f.cur); }
}
const THEMES = { blue: '#3b82f6', pink: '#c2678f', purple: '#8e6cc9', green: '#4f9d78' };
function renderThemes() {
  const row = $('themeRow'); if (!row) return;
  const cur = localStorage.getItem('ev_theme') || 'blue', ok = fireState().best >= 15;
  row.innerHTML = Object.entries(THEMES).map(([k, c]) => `<button onclick="setTheme('${k}')" title="${k}" class="thc ${cur === k ? 'on' : ''} ${k !== 'blue' && !ok ? 'lk' : ''}" style="background:${c}">${k !== 'blue' && !ok ? '<i class="fa-solid fa-lock text-[10px] text-white absolute inset-0 flex items-center justify-center"></i>' : ''}</button>`).join('');
  $('themeNote').classList.toggle('hidden', ok);
}
function setTheme(k) {
  if (k !== 'blue' && fireState().best < 15) return $('themeNote').classList.remove('hidden');
  localStorage.setItem('ev_theme', k);
  if (k === 'blue') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', k);
  renderThemes(); renderCharts();
}
const ACC = () => getComputedStyle(document.documentElement).getPropertyValue('--a5').trim() || '#3b82f6';
const ACCRGB = () => getComputedStyle(document.documentElement).getPropertyValue('--ar').trim() || '59,130,246';
function openStreak() {
  const f = fireState(), names = CAL === 'shamsi' ? DAYSF : DAYSE;
  $('streakBig').src = streakImg(f); $('streakBig').classList.toggle('sprout-zoom', /_sprout\.png/.test($('streakBig').src));
  $('streakLevels').innerHTML = LVLS.map(([k, t]) => `<div class="flex-1 flex flex-col items-center text-center"><img src="${skinFor(myName(), k)}" class="w-12 h-12 object-contain ${/_sprout\.png/.test(skinFor(myName(), k)) ? 'sprout-zoom' : ''}" alt=""><span class="text-[9px] leading-tight text-slate-400 mt-1">${t}</span></div>`).join('');
  $('streakCount').textContent = f.cur; $('streakBest').textContent = f.best;
  $('streakNote').textContent = f.blaze ? 'You reached your goal today. Your character is glowing!'
    : f.studiedToday ? 'You studied today. Reach your daily goal to make your character glow.'
    : restDay() === logicalNow().getDay() ? 'Today is your day off. Your streak is safe.' : 'Start studying to cheer your character up.';
  restFill();
  modal('streakModal', 1);
}
function setRestDay(w) { const el = $(w ? 'restDayNext' : 'restDay'), m = restMap(); m[wkKey(addDays(weekStart(logicalNow()), 7 * (+w || 0)))] = +el.value; restSetLocal(m); restSave(); lastLB = -1; renderStreak(); openStreak(); }

// ---------- Focus mode ----------
async function wakeOn() { try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {} }
function secApply() { const off = localStorage.getItem('ev_focus_nosec') === '1'; $('focusClock').classList.toggle('nosec', off); $('secBtn').innerHTML = off ? '<i class="fa-solid fa-eye mr-1"></i> Show seconds' : '<i class="fa-solid fa-eye-slash mr-1"></i> Hide seconds'; }
function toggleSec() { localStorage.setItem('ev_focus_nosec', localStorage.getItem('ev_focus_nosec') === '1' ? '0' : '1'); secApply(); }
function roomApply() { const off = localStorage.getItem('ev_focus_noroom') === '1'; $('focusRoomBox').classList.toggle('hidden', off); $('roomBtn').innerHTML = off ? '<i class="fa-solid fa-eye mr-1"></i> Show study room' : '<i class="fa-solid fa-eye-slash mr-1"></i> Hide study room'; }
function toggleRoomBox() { localStorage.setItem('ev_focus_noroom', localStorage.getItem('ev_focus_noroom') === '1' ? '0' : '1'); roomApply(); }
function focusOn() { secApply(); roomApply(); focusActive = true; $('focus').classList.remove('hidden'); draw(); renderRoom(); wakeOn(); if (user) syncRoom(); }
function focusOff() { focusActive = false; $('focus').classList.add('hidden'); try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null; }

// ---------- Lists ----------
function renderLists() {
  const trash = (t, x) => x.id
    ? `<button onclick="del('${t}','${x.id}')" class="text-red-400 hover:text-red-300 ml-3" title="Delete"><i class="fa-solid fa-trash"></i></button>`
    : `<span class="text-[10px] text-amber-400 ml-3">pending sync</span><button onclick="delQ('${t}',${x._qi})" class="text-red-400 hover:text-red-300 ml-2" title="Delete"><i class="fa-solid fa-trash"></i></button>`;
  $('sessionsList').innerHTML = D.sessions.slice(0, 40).map(s => `
    <div class="row"><div><span class="font-medium">${esc(s.subject)}</span>
    <span class="ml-2 px-1.5 py-0.5 rounded text-[10px] ${s.type === 'manual' ? 'bg-orange-500/10 text-orange-400' : 'bg-blue-500/10 text-blue-400'}">${s.type === 'manual' ? 'Manual entry ( not by stop watch )' : 'Stopwatch'}</span>
    ${s.reason ? `<span class="block text-[10px] text-slate-400 mt-0.5">Reason: ${esc(s.reason)}</span>` : ''}</div>
    <div class="flex items-center"><span class="font-mono text-slate-300">${s.duration_minutes} min · ${fmt(shiftD(s.created_at))}</span>${trash('study_sessions', s)}</div></div>`).join('') || empty('fa-stopwatch', 'No study logs yet. Press Start on the timer to record your first session, or add one manually.');
  const today = logicalNow(); today.setHours(0, 0, 0, 0);
  const exams = D.exams.map(e => ({ e, left: Math.ceil((new Date(e.exam_date + 'T00:00:00') - today) / DAY) }))
    .sort((a, b) => ((a.left < 0) - (b.left < 0)) || (a.e.exam_date > b.e.exam_date ? 1 : -1));
  $('examsList').innerHTML = exams.map(({ e, left }) => {
    const tone = left < 0 ? 'bg-slate-800 text-slate-400' : left <= 3 ? 'bg-red-500/15 text-red-300' : left <= 7 ? 'bg-amber-500/15 text-amber-300' : 'bg-blue-500/15 text-blue-300';
    const c = color(e.subject);
    return `<div class="flex items-stretch bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
      <div class="w-24 shrink-0 flex flex-col items-center justify-center py-3 ${tone}">
        ${left < 0 ? '<i class="fa-solid fa-check text-3xl"></i>' : `<span class="text-4xl font-bold leading-none">${left}</span>`}
        <span class="text-[10px] uppercase tracking-wider mt-1">${left < 0 ? 'passed' : left === 0 ? 'today' : left === 1 ? 'day left' : 'days left'}</span></div>
      <div class="flex-1 min-w-0 p-3"><div class="font-semibold text-sm truncate">${esc(e.title)}</div>
        <div class="flex flex-wrap items-center gap-2 mt-1 text-[11px]"><span class="px-2 py-0.5 rounded-full" style="background:${c}22;color:${c}">${esc(e.subject)}</span>
          <span class="text-slate-400"><i class="fa-solid fa-calendar-day mr-1"></i>${fmt(ymd(e.exam_date))}</span></div>
        ${e.topics ? `<div class="text-[11px] text-slate-500 mt-1.5 line-clamp-2">${esc(e.topics)}</div>` : ''}</div>
      <div class="flex items-center pr-3">${trash('exams', e)}</div></div>`;
  }).join('') || empty('fa-calendar-day', 'No exams yet. Fill in the form above and press Add Exam to start a countdown.');
  const wkNow = wkKey(logicalNow());
  const isEnded = c => !!c.end_date && c.end_date < wkNow;
  const cl = D.classes.slice().sort((a, b) => (isEnded(a) - isEnded(b)) || (((+a.day_of_week + 1) % 7) - ((+b.day_of_week + 1) % 7)));
  $('classesList').innerHTML = cl.map(c => {
    const ended = isEnded(c), info = (c.start_date ? ` · from ${fmt(ymd(c.start_date))}` : '') + (c.end_date ? ` · until ${fmt(addDays(ymd(c.end_date), 6))}` : '') + (!ended && c.id ? clxInfo(c) : '');
    const acts = !c.id ? trash('classes', c)
      : ended ? `<button onclick="delOldClass('${c.id}')" class="text-red-400 hover:text-red-300 ml-3" title="Delete from history"><i class="fa-solid fa-trash"></i></button>`
      : `<button onclick="editClass('${c.id}')" class="text-blue-400 hover:text-blue-300 ml-3" title="Edit (from this week on)"><i class="fa-solid fa-pen"></i></button>
         <button onclick="stopClass('${c.id}')" class="text-red-400 hover:text-red-300 ml-3" title="Remove from this week on"><i class="fa-solid fa-trash"></i></button>`;
    return `<div class="row ${ended ? 'opacity-60' : ''}"><div><b>${esc(c.title)}</b> (${esc(c.subject)})<span class="block text-[10px] text-slate-400">${DAYS[(+c.day_of_week + 1) % 7]} · ${c.duration_minutes} min${ended ? ' · ended' : ''}${info}</span></div><div class="flex items-center shrink-0">${acts}</div></div>`;
  }).join('') || empty('fa-chalkboard-user', 'No classes yet. Add your weekly classes above so they count toward your study hours.');
}

// ---------- Stopwatch ----------
const isStale = id => !!id && parseInt(id) <= (+localStorage.getItem('ev_timer_finished_at') || 0);
let actAt = 0;
let runDay = '';
function rollover(d) {
  const k = dayKey(new Date());
  if (!runDay) runDay = k;
  if (k === runDay) return d;
  runDay = k;
  const cutMs = dayStart().getTime(), t0 = lastTick - d * 1000;
  const raw = Math.max(0, Math.min(d, Math.floor((cutMs - t0) / 1000)));
  const before = Math.min(raw, Math.max(0, PRES_EVERY - (presenceSecs - d)));
  if (pState === 'study' && before > 0) { base += before; segs[curSub] = (segs[curSub] || 0) + before; }
  const parts = Object.entries(segs), tp = tops, ts = tseg;
  base = 0; segs = {}; tseg = {}; alerted = {};
  const at = new Date(cutMs - 60000);
  (async () => {
    for (const [subject, secs] of parts)
      if (secs >= 15) { const t = topicPack(tp, ts, subject, secs); await save('study_sessions', { subject, duration_minutes: Math.max(1, Math.round(secs / 60)), type: 'stopwatch', created_at: at.toISOString(), ...(t ? { topic: t } : {}) }); }
    refresh(); duelsPush();
  })();
  return d - raw;
}
function persist() {
  if (runId && (isStale(runId) || localStorage.getItem('ev_timer_done') === runId)) return abandon();
  if (!running && base === 0) return localStorage.removeItem('ev_timer');
  localStorage.setItem('ev_timer', JSON.stringify({ rd: runDay, id: runId, running, base, lastTick, act: actAt, subject: curSub, segs, tops, tseg, pres: presenceSecs }));
}
let remAt = 0, remote = null, pullLast = 0;
const DEV = localStorage.getItem('ev_dev') || (() => { const d = Math.random().toString(36).slice(2, 10); localStorage.setItem('ev_dev', d); return d; })();
async function remoteWrite(st) {
  remAt = Date.now(); st.dev = DEV;
  try { const r = await sb.from('live_timer').upsert({ user_id: user.id, state: st, updated_at: new Date(remAt).toISOString() }, { onConflict: 'user_id' }); if (r.error) console.error('live_timer push', r.error); } catch (e) { console.error(e); }
}
async function remotePush(fin) {
  if (!user || !navigator.onLine) return;
  const st = fin ? { finished: true, id: fin } : LS('ev_timer', null); if (!st) return;
  await remoteWrite({ ...st });
}
async function remotePull() {
  if (!user || !navigator.onLine) return;
  pullLast = Date.now();
  try {
    const { data, error } = await Promise.race([sb.from('live_timer').select('state,updated_at').eq('user_id', user.id).maybeSingle(), new Promise(r => setTimeout(() => r({ data: null, error: { message: 'timeout' } }), 8000))]);
    if (error) console.error('live_timer pull', error);
    if (!data || !data.state) { remote = null; return remBar(); }
    const st = data.state, t = new Date(data.updated_at).getTime();
    if (st.dev === DEV) { remote = (st.finished || running || base > 0) ? null : st; return remBar(); }
    if (st.finished) { remote = null; if (runId && runId === st.id) { localStorage.setItem('ev_timer_done', st.id); abandon(); ui(); leaveRoom(); refresh(); } return remBar(); }
    if (st.id && st.id === localStorage.getItem('ev_timer_done')) { remote = null; return remBar(); }
    if (runId && runId === st.id) {
      if (t <= remAt + 1500) return; remAt = t;
      clearInterval(tInt); running = false; base = 0; segs = {}; tops = {}; tseg = {}; alerted = {};
      localStorage.setItem('ev_timer', JSON.stringify(st)); restoreTimer(); persist(); remote = null; return remBar();
    }
    remote = (running || base > 0) ? null : st; remBar();
  } catch (e) { console.error(e); }
}
function remNow(st) {
  const gap = st.running ? Math.max(0, Math.floor((Date.now() - st.lastTick) / 1000)) : 0, sg = { ...(st.segs || {}) };
  if (gap) sg[st.subject] = (sg[st.subject] || 0) + gap;
  return { base: (st.base || 0) + gap, segs: sg };
}
let remWas = false;
function remBar() {
  const el = $('remBar'); if (!el) return;
  if (!remote || (remote.running && Date.now() - remote.lastTick > 6 * 3600e3)) { el.classList.add('hidden'); if (remWas) { remWas = false; draw(); } return; }
  remWas = true; if (!running && !base) draw();
  const n = remNow(remote), h = Math.floor(n.base / 3600), m = Math.floor(n.base % 3600 / 60), sc = n.base % 60;
  $('remTime').textContent = [h, m, sc].map(x => String(x).padStart(2, '0')).join(':');
  $('remSub').textContent = (remote.subject || 'Study') + (remote.running ? ' · running' : ' · paused');
  $('remPause').innerHTML = remote.running ? '<i class="fa-solid fa-pause mr-1"></i> Pause' : '<i class="fa-solid fa-play mr-1"></i> Resume';
  el.classList.remove('hidden');
}
async function remToggle() {
  if (!remote) return; const n = remNow(remote);
  remote = { ...remote, base: n.base, segs: n.segs, lastTick: Date.now(), running: !remote.running };
  await remoteWrite({ ...remote }); remBar();
}
async function remFinish() {
  if (!remote || !confirm('Finish & save the stopwatch running on your other device?')) return;
  const n = remNow(remote), st = remote, tp = st.tops || {}, ts = st.tseg || {}; remote = null; remBar();
  for (const [subject, secs] of Object.entries(n.segs))
    if (secs >= 15) { const t = topicPack(tp, ts, subject, secs); await save('study_sessions', { subject, duration_minutes: Math.max(1, Math.round(secs / 60)), type: 'stopwatch', created_at: new Date().toISOString(), ...(t ? { topic: t } : {}) }); }
  await remotePush(st.id); await leaveRoom(); await refresh(); await duelsMarkFinished();
}
setInterval(remBar, 1000);
function abandon() {
  clearInterval(tInt); running = false; askOpen = false; presenceSecs = 0; modal('presence', 0); base = 0; segs = {}; tops = {}; tseg = {}; runId = null; pLeft = 0; pState = 'study'; alerted = {};
  $('swTopic').value = '';
  localStorage.removeItem('ev_timer'); showTopic(); ui();
}
function flipSet(str) {
  const el = $('focusClock');
  if (!el.firstChild) el.innerHTML = [...str].map((ch, k) => ch === ':' ? `<div class="fc${k > 4 ? ' sec' : ''}">:</div>` : `<div class="fl${k > 4 ? ' sec' : ''}"><div class="t"><span></span></div><div class="b"><span></span></div></div>`).join('');
  const tiles = el.querySelectorAll('.fl'); let i = 0;
  [...str].forEach(ch => { if (ch === ':') return; const t = tiles[i++]; if (!t) return;
    const ts = t.querySelector('.t span'), bs = t.querySelector('.b span');
    if (t._d === undefined) { ts.textContent = bs.textContent = ch; t._d = ch; return; }
    if (t._d === ch) return;
    const old = t._d; t._d = ch; ts.textContent = ch;
    const ft = document.createElement('div'), fb = document.createElement('div');
    ft.className = 't ft'; ft.innerHTML = `<span>${old}</span>`; fb.className = 'b fb'; fb.innerHTML = `<span>${ch}</span>`;
    t.append(ft, fb); setTimeout(() => { bs.textContent = ch; ft.remove(); fb.remove(); }, 460);
  });
}
function draw() {
  const rem = remote && !running && !base && !(remote.running && Date.now() - remote.lastTick > 6 * 3600e3);
  const s = pomo && !rem ? Math.max(0, pLeft) : rem ? remNow(remote).base : base;
  const p = n => String(n).padStart(2, '0');
  const clk = `${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`;
  $('swDisplay').textContent = clk; flipSet(clk);
  $('swStatus').textContent = rem ? (remote.running ? 'Running on your other device' : 'Paused on your other device') : !running ? (base ? 'Paused' : 'Ready') : (pState === 'rest' ? 'Resting...' : 'Studying...');
  $('swBreak').innerHTML = Object.entries(segs).map(([n, v]) => {
    const tp = Object.entries(tseg[n] || {}).filter(([k]) => k).map(([k, s]) => `<div class="flex justify-between pl-3 text-[11px] text-slate-500"><span>↳ ${esc(k)}</span><span class="font-mono">${Math.floor(s / 60)} min</span></div>`).join('');
    return `<div class="flex justify-between"><span>${esc(n)}</span><span class="font-mono">${Math.floor(v / 60)} min</span></div>${tp}`;
  }).join('');
}
function ui() {
  $('startBtn').textContent = running ? 'Pause' : (base ? 'Resume' : 'Start');
  $('startBtn').className = 'btn flex-1 ' + (running ? 'bg-amber-600' : 'bg-blue-500 hover:bg-blue-600');
  $('finishBtn').disabled = base === 0 && !running;
  $('finishBtn').className = 'btn flex-1 ' + ($('finishBtn').disabled ? 'bg-slate-800 text-slate-500' : 'bg-emerald-600 hover:bg-emerald-500');
  draw();
}
async function notify(t, b, tag) {
  try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (reg && reg.showNotification) await reg.showNotification(t, { body: b, tag: tag || ('ev-' + b), renotify: true, icon: 'icon.png', badge: 'icon.png' });
    else new Notification(t, { body: b, icon: 'icon.png' });
  } catch (e) { console.error('notify', e); }
}
function tick() {
  if (!running) { clearInterval(tInt); return; }
  const d = Math.floor((Date.now() - lastTick) / 1000);
  if (d < 1) return;
  lastTick += d * 1000; presenceSecs += d; actAt = Date.now();
  const dd = rollover(d); if (pState === 'study') { base += dd; segs[curSub] = (segs[curSub] || 0) + dd; const tp = tops[curSub] || ''; (tseg[curSub] = tseg[curSub] || {})[tp] = (tseg[curSub][tp] || 0) + dd; }
  if (pomo) {
    pLeft -= d;
    if (pLeft <= 0) {
      pState = pState === 'study' ? 'rest' : 'study';
      pLeft = (+$(pState === 'study' ? 'pomoStudy' : 'pomoRest').value || (pState === 'study' ? 50 : 10)) * 60;
      $('pomoTitle').textContent = pState === 'rest' ? 'Study completed!' : 'Rest finished!';
      $('pomoDesc').textContent = pState === 'rest' ? 'Time for a break.' : 'Back to studying!';
      modal('pomoAlert', 1); notify($('pomoTitle').textContent, $('pomoDesc').textContent);
    }
  }
  [[600, '10'], [1800, '30']].forEach(([s, m]) => { if (base >= s && !alerted[m]) { alerted[m] = 1; notify('EDUVEX', `Your stopwatch has been running for ${m} minutes!`, 'ev-alert-' + m); } });
  presenceStep();
  if (base % 10 === 0) duelsPush();
  if (base % 30 === 0) renderStreak();
  draw(); persist();
}
function toggleTimer() {
  if (!running) {
    if (!localStorage.getItem('ev_push') && 'Notification' in window) modal('notif', 1);
    presenceSecs = 0; askOpen = false;
    const tv = $('swTopic').value.trim(); curSub = getSubject('swSubject', 'swCustom'); if (tv) tops[curSub] = tv; showTopic();
    if (!runId) runId = Date.now() + '-' + Math.random().toString(36).slice(2, 6); if (!runDay || !base) runDay = dayKey(new Date()); clearInterval(tInt); running = true; lastTick = Date.now(); actAt = Date.now();
    if (pomo && pLeft <= 0) { pState = 'study'; pLeft = (+$('pomoStudy').value || 50) * 60; }
    tInt = setInterval(tick, 1000);
    pushSchedule();
    roomLeft = false;
    if (user && navigator.onLine && !inRoom) {
      inRoom = true;
      syncRoom();
    } else if (inRoom) syncRoom();
  } else {
    running = false; clearInterval(tInt); askOpen = false; modal('presence', 0); actAt = Date.now();
    pushClear().then(pushRestSchedule);
    if (inRoom) syncRoom();
  }
  ui(); persist(); renderStreak(); remotePush(); duelsPush();
}
function syncSub() { curSub = getSubject('swSubject', 'swCustom'); $('swTopic').value = tops[curSub] || ''; showTopic(); }
function showTopic() {
  const t = tops[curSub];
  $('swTopicNow').innerHTML = t ? `<i class="fa-solid fa-tag text-blue-400 mr-1"></i>Current topic: <b class="text-slate-200">${esc(t)}</b>` : 'No topic set';
}
function applyTopic() {
  const v = $('swTopic').value.trim(), old = tops[curSub] || '';
  if (v === old) return flashTopic(v ? 'This topic is already set' : 'No topic to clear', false);
  if (v) tops[curSub] = v; else delete tops[curSub];
  persist(); remotePush();
  try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) {}
  flashTopic(v ? `✓ Topic changed to "${v}"` : '✓ Topic cleared', true);
}
function flashTopic(msg, ok) {
  $('swTopicNow').innerHTML = `<span class="${ok ? 'text-emerald-400' : 'text-amber-400'} font-medium">${esc(msg)}</span>`;
  clearTimeout(flashTopic.t); flashTopic.t = setTimeout(showTopic, 2000);
}
function topicPack(tp, ts, subject, secs) {
  const o = Object.entries(ts[subject] || {}).filter(([k]) => k);
  if (!o.length) return tp[subject] || '';
  const tot = Object.values(ts[subject]).reduce((a, b) => a + b, 0) || 1;
  return JSON.stringify(o.map(([t, s]) => ({ t, s: Math.round(s * secs / tot) })));
}
function topicList(v) {
  if (!v) return [];
  if (v[0] === '[') { try { const a = JSON.parse(v); if (Array.isArray(a)) return a; } catch (e) {} }
  return [{ t: v, s: 0 }];
}
function togglePomo() { pomo = $('pomoOn').checked; $('pomoSet').classList.toggle('hidden', !pomo); pLeft = 0; pState = 'study'; draw(); }
async function finishTimer(at, dedupe) {
  const when = at instanceof Date ? at : new Date();
  modal('confirm', 0);
  clearInterval(tInt); running = false; askOpen = false; presenceSecs = 0; modal('presence', 0); localStorage.removeItem('ev_timer');
  if (runId) { localStorage.setItem('ev_timer_done', runId); remotePush(runId); }
  localStorage.setItem('ev_timer_finished_at', Date.now());
  runId = null;
  pushClear();
  const parts = Object.entries(segs), topics = tops, tsg = tseg;
  base = 0; segs = {}; tops = {}; tseg = {}; $('swTopic').value = ''; showTopic(); pLeft = 0; pState = 'study'; alerted = {};
  localStorage.removeItem('ev_timer');
  ui(); $('swStatus').textContent = 'Finished & Saved!';
  for (const [subject, secs] of parts)
    if (secs >= 15) {
      const mins = Math.max(1, Math.round(secs / 60));
      if (dedupe && D.sessions.some(x => x.type !== 'manual' && x.subject === subject && dayKey(x.created_at) === dayKey(when) && Math.abs((+x.duration_minutes || 0) - mins) <= 1)) continue;
      const tp = topicPack(topics, tsg, subject, secs); await save('study_sessions', { subject, duration_minutes: mins, type: 'stopwatch', created_at: when.toISOString(), ...(tp ? { topic: tp } : {}) });
    }
  localStorage.removeItem('ev_timer');
  await leaveRoom();
  await refresh();
  await duelsMarkFinished();
}
function restoreTimer() {
  const s = LS('ev_timer', null);
  if (!s) return;
  if (s.id && (s.id === localStorage.getItem('ev_timer_done') || isStale(s.id))) { localStorage.removeItem('ev_timer'); return; }
  runId = s.id || null; runDay = s.rd || '';
  base = s.base || 0; presenceSecs = s.pres || 0; actAt = s.act || s.lastTick || Date.now();
  [[600, '10'], [1800, '30']].forEach(([sec, m]) => { if (base >= sec) alerted[m] = 1; });
  curSub = s.subject || 'General Study';
  segs = s.segs || { [curSub]: base };
  tops = s.tops || {}; tseg = s.tseg || {}; $('swTopic').value = tops[curSub] || ''; showTopic();
  if (s.running) { const gap = Math.max(0, Math.floor((Date.now() - s.lastTick) / 1000)); running = true; lastTick = s.lastTick || Date.now(); clearInterval(tInt); tInt = setInterval(tick, 1000); tick(); }
  setTimeout(() => { if ([...$('swSubject').options].some(o => o.value === s.subject)) $('swSubject').value = s.subject; }, 600);
  ui(); presenceStep();
}

// ---------- Still-studying check ----------
function presenceStep() {
  if (!running) return;
  if (presenceSecs >= PRES_EVERY + PRES_GRACE) return presenceExpire();
  if (presenceSecs >= PRES_EVERY && !askOpen) {
    askOpen = true; modal('presence', 1);
    notify('EDUVEX', 'Are you still studying? Open the app and tap Yes to keep the stopwatch going.', 'ev-presence');
  }
  if (askOpen) { const left = Math.max(0, PRES_EVERY + PRES_GRACE - presenceSecs); $('presLeft').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; }
}
function presenceExpire() {
  actAt = Date.now() - Math.max(0, presenceSecs - PRES_EVERY) * 1000;
  const lost = Math.min(Math.max(0, Math.round(presenceSecs - PRES_EVERY)), base);
  let cut = lost;
  base -= cut;
  for (const k of [curSub, ...Object.keys(segs)]) { if (cut <= 0) break; const t = Math.min(segs[k] || 0, cut); if (t) { segs[k] -= t; cut -= t; } }
  clearInterval(tInt); running = false; askOpen = false; presenceSecs = 0; modal('presence', 0);
  pushClear();
  $('presStopMsg').textContent = `It was paused because you did not confirm that you were still studying. The last ${hm(lost / 60)} of waiting time was not counted. Press Resume to continue, or Finish & Save to keep your time.`;
  modal('presStop', 1);
  ui(); persist(); renderStreak(); remotePush(); if (inRoom) syncRoom();
  autoSaveForgotten();
}

// ---------- Auto-save at 3:00 AM ----------
const AUTO_HOUR = DAY_CUT;
let autoBusy = false, autoBusyAt = 0;
async function autoSaveForgotten() {
  if (autoBusy && Date.now() - autoBusyAt > 45000) autoBusy = false;
  if (autoBusy || !user || running || !(base > 0)) return false;
  const cut = new Date(); cut.setHours(AUTO_HOUR, 0, 0, 0); if (cut > new Date()) cut.setDate(cut.getDate() - 1);
  if (!actAt) { actAt = Date.now(); persist(); return false; }
  if (actAt >= cut.getTime()) return false;
  autoBusy = true; autoBusyAt = Date.now();
  try {
    if (navigator.onLine) {
      await remotePull();
      if (!(base > 0)) return false;
      await Promise.race([refresh(), new Promise(r => setTimeout(r, 12000))]);
    }
    const dKey = toYMD(new Date(actAt - AUTO_HOUR * 3600e3));
    const at = toYMD(new Date(actAt)) === dKey ? new Date(actAt) : new Date(dKey + 'T23:59:00');
    modal('presStop', 0);
    await finishTimer(at, true);
    $('swStatus').textContent = 'Auto-saved to ' + fmtY(ymd(dKey));
    notify('EDUVEX', 'Your paused stopwatch was saved automatically to ' + fmtY(ymd(dKey)) + '.', 'ev-autosave');
    return true;
  } catch (e) { console.error('autosave', e); $('swStatus').textContent = 'Auto-save failed: ' + ((e && e.message) || e); return false; }
  finally { autoBusy = false; }
}
setInterval(autoSaveForgotten, 60000);

function presenceYes() { presenceSecs = 0; askOpen = false; modal('presence', 0); persist(); }
function presenceTouch() { if (running && !askOpen) presenceSecs = 0; }

// ---------- Auto-update ----------
let lastUpdChk = 0;
async function checkUpdate(auto) {
  if (!navigator.onLine) return;
  if (!auto && Date.now() - lastUpdChk < 30 * 60e3) return;
  lastUpdChk = Date.now();
  try {
    const r = await fetch(location.pathname + location.search, { cache: 'reload' });
    const m = (await r.text()).match(/<meta name="build" content="([^"]+)"/);
    if (!m || m[1] === BUILD) return;
    if ((!window.evBooted || document.hidden) && sessionStorage.getItem('ev_upd') !== m[1]) { sessionStorage.setItem('ev_upd', m[1]); location.reload(); return; }
    $('updBar').classList.remove('hidden');
  } catch (e) { console.error('update check', e); }
}
function applyUpdate() { location.reload(); }

// ---------- Fresh auth (fixes expired token after minimizing) ----------
let authP = null, authAt = 0;
const authErr = e => !!e && /jwt|token|row-level|permission|unauthor|401|403/i.test((e.message || '') + (e.code || ''));
function freshAuth(force) {
  if (!user || !navigator.onLine) return Promise.resolve(false);
  if (!force && authP) return authP;
  if (!force && Date.now() - authAt < 20000) return Promise.resolve(true);
  authP = (async () => {
    try {
      const { data, error } = await sb.auth.getSession();
      const exp = data && data.session ? data.session.expires_at * 1000 : 0;
      if (force || error || !data.session || exp - Date.now() < 60000) {
        const r = await sb.auth.refreshSession();
        if (r.error || !r.data.session) return false;
        user = r.data.session.user;
      }
      authAt = Date.now();
      return true;
    } catch (e) { console.error('freshAuth', e); return false; }
    finally { authP = null; }
  })();
  return authP;
}

// ---------- Reminders ----------
const b64u = s => Uint8Array.from(atob((s + '='.repeat((4 - s.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pushSupported = () => 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;
const pushOn = () => localStorage.getItem('ev_push') === 'on' && pushSupported() && Notification.permission === 'granted';
async function pushEnsure() {
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('service worker not ready')), 6000))]);
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID_PUBLIC) });
  if (user && navigator.onLine) {
    const { error } = await sb.from('push_subs').upsert({ endpoint: sub.endpoint, user_id: user.id, sub: sub.toJSON() }, { onConflict: 'endpoint' });
    if (error) throw error;
  }
}
async function pushEnable() {
  if (!pushSupported()) return false;
  try {
    if (await Notification.requestPermission() !== 'granted') return false;
    pushErr = '';
    try { await pushEnsure(); } catch (e) { console.error('push subscribe', e); pushErr = (e && e.message) || String(e); }
    return true;
  } catch (e) { console.error('push', e); return false; }
}
async function pushClear() {
  localStorage.setItem('ev_push_clear', '1');
  try {
    if (!user || !navigator.onLine) return;
    const { error } = await sb.from('push_jobs').delete().eq('user_id', user.id).eq('sent', false);
    if (!error) localStorage.removeItem('ev_push_clear');
  } catch (e) { console.error('push clear', e); }
}
async function pushSchedule() {
  try {
    if (!pushOn() || !user || !navigator.onLine) return;
    await pushEnsure();
    const { error: e1 } = await sb.from('push_jobs').delete().eq('user_id', user.id).eq('sent', false);
    if (e1) throw e1;
    localStorage.removeItem('ev_push_clear');
    const jobs = [[600, 10], [1800, 30]].filter(([sec]) => base < sec)
      .map(([sec, m]) => ({ user_id: user.id, minutes: m, fire_at: new Date(Date.now() + (sec - base) * 1000).toISOString() }));
    if (jobs.length) { const { error } = await sb.from('push_jobs').insert(jobs); if (error) throw error; }
  } catch (e) { console.error('push schedule', e); }
}
async function pushRestSchedule() {
  try {
    if (!pushOn() || !user || !navigator.onLine) return;
    const { error } = await sb.from('push_jobs').insert({ user_id: user.id, minutes: -2, fire_at: new Date(Date.now() + 3600e3).toISOString() });
    if (error) throw error;
  } catch (e) { console.error('push rest', e); }
}
async function pushOffDevice() {
  try {
    if (!pushSupported() || !user || !navigator.onLine) return;
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = reg ? await reg.pushManager.getSubscription() : null;
    if (sub) await sb.from('push_subs').delete().eq('endpoint', sub.endpoint);
  } catch (e) { console.error('push off', e); }
}
function pushFlush() { if (localStorage.getItem('ev_push_clear') && !running) pushClear(); }
function pushUI() {
  const on = localStorage.getItem('ev_push') === 'on';
  $('pushBtn').textContent = on ? 'Reminders: ON (tap to turn off)' : 'Reminders: OFF (tap to turn on)';
  $('pushBtn').className = 'btn ' + (on ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-slate-800 hover:bg-slate-700');
  pushInfo();
}
async function pushInfo() {
  const el = $('pushInfo');
  if (!pushSupported()) { el.textContent = 'Background reminders are not available here. On iPhone/iPad, open EDUVEX from the Home Screen icon (iOS 16.4 or newer).'; return; }
  let sub = null;
  try {
    const reg = await Promise.race([navigator.serviceWorker.getRegistration(), new Promise(r => setTimeout(() => r(null), 3000))]);
    sub = reg ? await reg.pushManager.getSubscription() : null;
  } catch (e) {}
  el.textContent = `Permission: ${Notification.permission} · This device registered: ${sub ? 'yes' : 'no'}`;
}
async function pushTest() {
  if (!pushSupported()) return alert('Background reminders are not available here. On iPhone/iPad, open EDUVEX from the Home Screen icon (iOS 16.4 or newer).');
  if (!user || !navigator.onLine) return alert('You need to be online to send a test.');
  if (Notification.permission !== 'granted' && !await pushEnable()) return alert('Please allow notifications for this site first.');
  try {
    await pushEnsure();
    const { error } = await sb.from('push_jobs').insert({ user_id: user.id, minutes: 0, fire_at: new Date().toISOString() });
    if (error) throw error;
    alert('Test sent. It should arrive within a minute, even if you close the app.');
  } catch (e) { alert('Test failed: ' + ((e && e.message) || e)); }
  pushInfo();
}
async function notifAnswer(yes) {
  modal('notif', 0);
  if (!yes) { localStorage.setItem('ev_push', 'off'); pushOffDevice(); pushUI(); return; }
  const ok = await pushEnable();
  localStorage.setItem('ev_push', ok ? 'on' : 'off'); pushUI();
  if (!ok) alert('Reminders could not be turned on. Please allow notifications for this site in your device settings. On iPhone/iPad, open EDUVEX from the Home Screen icon.');
  else { if (pushErr) alert('Reminders are on, but this device could not be registered for background messages (' + pushErr + '). They will only appear while the app is open.'); if (running) pushSchedule(); }
}
function pushToggle() {
  if (localStorage.getItem('ev_push') === 'on') { localStorage.setItem('ev_push', 'off'); pushClear(); pushOffDevice(); pushUI(); }
  else notifAnswer(true);
}

// ---------- Manual / classes / exams / grades ----------
async function saveManual() {
  const mins = parseInt($('manMin').value);
  if (!(mins > 0)) return alert('Enter the minutes');
  const subject = getSubject('manSubject', 'manCustom');
  const reason = $('manReason').value.trim();
  await save('study_sessions', { subject, duration_minutes: mins, type: 'manual', reason, created_at: ymd(pickGet('manDate')).toISOString() });
  $('manMin').value = ''; $('manReason').value = ''; refresh();
}
async function saveClass() {
  const title = $('clTitle').value.trim();
  if (!title) return alert('Enter the class title');
  const from = toYMD(addDays(weekStart(logicalNow()), 7 * (+$('clFrom').value || 0)));
  await save('classes', { title, subject: $('clSubject').value, day_of_week: +$('clDay').value, duration_minutes: parseInt($('clDur').value) || 60, start_date: from });
  $('clTitle').value = ''; refresh();
}
const findClass = id => D.classes.find(x => x.id !== undefined && String(x.id) === String(id));
function clxLabel(d) {
  const p = pj(d), i = dayIdx(d);
  return `${DAYSE[i].slice(0, 3)} ${d.getDate()} ${GM[d.getMonth()].slice(0, 3)}  |  ${DAYSF[i]} ${p.d} ${PM[p.m - 1]}`;
}
function ceFillMake(sel) {
  const t = logicalNow(); t.setHours(12, 0, 0, 0);
  let h = '<option value="">No makeup (just cancelled)</option>', has = !sel;
  for (let i = 0; i <= 14; i++) {
    const d = addDays(t, i), k = toYMD(d); if (k === sel) has = true;
    h += `<option value="${k}">${i === 0 ? 'Today · ' : ''}${clxLabel(d)}</option>`;
  }
  if (!has) h += `<option value="${sel}">${clxLabel(ymd(sel))}</option>`;
  $('ceMake').innerHTML = h; $('ceMake').value = sel || '';
}
function ceCancelUI() { $('ceMakeBox').classList.toggle('hidden', !$('ceCancel').checked); }
const clxInfo = c => { const m = clxMap(), k = clxKey(c.id, wkKey(logicalNow())); return k in m ? ' · cancelled this week' + (m[k] ? ' · makeup ' + fmt(ymd(m[k])) : '') : ''; };
function editClass(id) {
  const c = findClass(id); if (!c) return;
  fillSubjects();
  $('ceId').value = c.id; $('ceTitle').value = c.title; $('ceSubject').value = c.subject; $('ceDay').value = String(+c.day_of_week); $('ceDur').value = c.duration_minutes;
  const ck = clxKey(c.id, wkKey(logicalNow())), cm = clxMap();
  $('ceCancel').checked = ck in cm; ceFillMake(cm[ck] || ''); ceCancelUI();
  modal('clEdit', 1);
}
async function clEditSave() {
  const c = findClass($('ceId').value); if (!c) return modal('clEdit', 0);
  const title = $('ceTitle').value.trim();
  if (!title) return alert('Enter the class title');
  if (!navigator.onLine) return alert('You need to be online to edit a class.');
  const row = { title, subject: $('ceSubject').value, day_of_week: +$('ceDay').value, duration_minutes: parseInt($('ceDur').value) || 60 };
  const wk = wkKey(logicalNow()), prev = toYMD(addDays(weekStart(logicalNow()), -7));
  const changed = row.title !== c.title || row.subject !== c.subject || row.day_of_week !== +c.day_of_week || row.duration_minutes !== +c.duration_minutes;
  let cid = c.id, newId;
  if (changed) {
    if (c.start_date && c.start_date >= wk) {
      const { error } = await sb.from('classes').update(row).eq('id', c.id).eq('user_id', user.id);
      if (error) return alert('Error: ' + error.message);
    } else {
      const r1 = await sb.from('classes').update({ end_date: prev }).eq('id', c.id).eq('user_id', user.id);
      if (r1.error) return alert('Error: ' + r1.error.message);
      const r2 = await sb.from('classes').insert({ ...row, user_id: user.id, start_date: wk }).select();
      if (r2.error) {
        await sb.from('classes').update({ end_date: c.end_date || null }).eq('id', c.id).eq('user_id', user.id);
        return alert('Error: ' + r2.error.message);
      }
      newId = r2.data && r2.data[0] && r2.data[0].id;
      if (newId !== undefined && newId !== null) cid = newId;
    }
  }
  // cancelled this week / makeup
  const cm = clxMap(), before = JSON.stringify(cm);
  if (cid !== c.id) {
    for (const k of Object.keys(cm)) {
      const i = k.lastIndexOf('|');
      if (k.slice(0, i) === String(c.id) && k.slice(i + 1) >= wk) { cm[clxKey(cid, k.slice(i + 1))] = cm[k]; delete cm[k]; }
    }
  }
  if ($('ceCancel').checked) cm[clxKey(cid, wk)] = $('ceMake').value || ''; else delete cm[clxKey(cid, wk)];
  if (JSON.stringify(cm) !== before) { localStorage.setItem('ev_clx', JSON.stringify(cm)); clxSave(); }
  modal('clEdit', 0); refresh();
}
async function stopClass(id) {
  const c = findClass(id); if (!c) return;
  if (!navigator.onLine) return alert('You need to be online to change a class.');
  const wk = wkKey(logicalNow());
  if (c.start_date && c.start_date >= wk) return del('classes', c.id);
  if (!confirm(`Remove "${c.title}" from this week on?\n\nPast weeks keep it (goal, streak, charts and PDF stay the same).`)) return;
  const { error } = await sb.from('classes').update({ end_date: toYMD(addDays(weekStart(logicalNow()), -7)) }).eq('id', c.id).eq('user_id', user.id);
  if (error) return alert('Error: ' + error.message);
  refresh();
}
async function delOldClass(id) {
  if (!confirm('This class already ended. Deleting it also removes it from the past weeks it counted in (goal, streak, charts). Delete anyway?')) return;
  const { error } = await sb.from('classes').delete().eq('id', id).eq('user_id', user.id);
  if (error) return alert('Error: ' + error.message);
  refresh();
}
async function saveExam() {
  const title = $('exTitle').value.trim();
  if (!title) return alert('Enter the exam title');
  await save('exams', { title, subject: $('exSubject').value, exam_date: pickGet('exDate'), topics: $('exTopics').value.trim() });
  $('exTitle').value = ''; $('exTopics').value = ''; refresh();
}
async function saveGradeOld() {
  const title = $('gTitle').value.trim(), score = parseFloat($('gScore').value), max = parseFloat($('gMax').value) || 100;
  if (!title || isNaN(score)) return alert('Enter a valid title and score');
  await save('exam_grades', { title, score, max_score: max, grade_date: pickGet('gDate') });
  $('gTitle').value = ''; $('gScore').value = ''; refresh();
}

// ---------- Exams (multi-subject) ----------
let eChart = null;
let gP = [{ subject: '', score: '', max: '100' }];
const gp = g => Array.isArray(g.parts) ? g.parts : [];
const gpct = (s, m) => +((+s) / (+m || 100) * 100).toFixed(1);
function gSync() { document.querySelectorAll('#gParts [data-gi]').forEach(r => { gP[+r.dataset.gi] = { subject: r.querySelector('select').value, score: r.querySelector('.gs').value, max: r.querySelector('.gm').value }; }); }
function gDraw() {
  $('gParts').innerHTML = gP.map((p, i) => `<div data-gi="${i}" class="grid grid-cols-[1fr_4.5rem_4.5rem_auto] gap-2 items-center">
    <select class="inp !px-2" onchange="gCalc()">${subjects.map(s => `<option ${s === p.subject ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>
    <input type="number" step="any" class="inp gs" placeholder="Score" value="${esc(p.score)}" oninput="gCalc()">
    <input type="number" step="any" class="inp gm" placeholder="Max" value="${esc(p.max)}" oninput="gCalc()">
    <button onclick="gDelPart(${i})" class="text-red-400 px-1"><i class="fa-solid fa-xmark"></i></button></div>`).join('');
  gCalc();
}
function gRender() { gSync(); gDraw(); }
function gFillSubs() { document.querySelectorAll('#gParts select').forEach(s => { const v = s.value; s.innerHTML = subjects.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join(''); }); }
function gAddPart() { gSync(); const used = gP.map(p => p.subject || subjects[0]); gP.push({ subject: subjects.find(s => !used.includes(s)) || '', score: '', max: '100' }); gDraw(); }
function gDelPart(i) { gSync(); gP.splice(i, 1); if (!gP.length) gP.push({ subject: '', score: '', max: '100' }); gDraw(); }
function gCalc() {
  gSync();
  const ok = gP.filter(p => p.score !== '' && +p.max > 0);
  const ts = ok.reduce((a, p) => a + +p.score, 0), tm = ok.reduce((a, p) => a + +p.max, 0);
  $('gTotal').textContent = ok.length ? ok.map(p => `${p.subject} ${gpct(p.score, p.max)}%`).join(' · ') + `  |  Total ${ts}/${tm} = ${gpct(ts, tm)}%` : '';
}
async function saveGrade() {
  gSync();
  const title = $('gTitle').value.trim();
  const parts = gP.filter(p => p.score !== '' && !isNaN(+p.score) && +p.max > 0).map(p => ({ subject: p.subject, score: +p.score, max: +p.max }));
  if (!title || !parts.length) return alert('Enter the exam title and at least one subject score');
  if (new Set(parts.map(p => p.subject)).size !== parts.length) return alert('Each subject can appear only once in an exam');
  const score = parts.reduce((a, p) => a + p.score, 0), max = parts.reduce((a, p) => a + p.max, 0);
  await save('exam_grades', { title, score, max_score: max, grade_date: pickGet('gDate'), parts });
  $('gTitle').value = ''; gP = [{ subject: '', score: '', max: '100' }]; gDraw(); refresh();
}
function renderExamChart() {
  const cv = $('examChart'); if (!cv) return;
  const ex = D.grades.slice().sort((a, b) => a.grade_date < b.grade_date ? -1 : a.grade_date > b.grade_date ? 1 : String(a.created_at || '').localeCompare(String(b.created_at || '')));
  const labels = ex.map(g => [fmt(ymd(g.grade_date)), g.title.length > 14 ? g.title.slice(0, 13) + '…' : g.title]);
  const subs = [...new Set(ex.flatMap(g => gp(g).map(p => p.subject)))];
  const find = (g, n) => gp(g).find(x => x.subject === n);
  const sets = subs.map(n => ({ label: n, data: ex.map(g => { const p = find(g, n); return p ? gpct(p.score, p.max) : null; }),
    raw: ex.map(g => { const p = find(g, n); return p ? `${p.score}/${p.max}` : ''; }),
    borderColor: color(n), backgroundColor: color(n), borderWidth: 2, pointRadius: 5, pointHoverRadius: 7, tension: .15, spanGaps: true }));
  sets.push({ label: 'Total %', data: ex.map(g => gpct(g.score, g.max_score)), raw: ex.map(g => `${g.score}/${g.max_score}`),
    borderColor: '#facc15', backgroundColor: '#facc15', borderDash: [6, 4], borderWidth: 2, pointStyle: 'rectRot', pointRadius: 7, pointHoverRadius: 9, tension: .15, spanGaps: true });
  $('examWrap').style.minWidth = Math.max(0, ex.length * 70) + 'px';
  if (eChart) eChart.destroy();
  eChart = new Chart(cv, { type: 'line', data: { labels, datasets: sets }, options: { responsive: true, maintainAspectRatio: false,
    scales: { y: { min: 0, max: 100, ticks: { stepSize: 10, callback: v => v + '%' }, title: { display: true, text: '% of max score' } } },
    plugins: { legend: { labels: { boxWidth: 12, font: { size: 10 } } },
      tooltip: { callbacks: { title: it => { const g = ex[it[0].dataIndex]; return g.title + ' · ' + fmtY(ymd(g.grade_date)); },
        label: c => `${c.dataset.label}: ${c.parsed.y}% (${c.dataset.raw[c.dataIndex]})` } } } } });
  const arrow = d => d > 0 ? `<span class="text-emerald-400">▲ +${d.toFixed(1)}</span>` : d < 0 ? `<span class="text-red-400">▼ ${d.toFixed(1)}</span>` : '<span class="text-slate-400">= 0</span>';
  const series = [{ n: 'Total', c: '#facc15', v: sets[sets.length - 1].data }, ...subs.map((n, i) => ({ n, c: color(n), v: sets[i].data.filter(x => x !== null) }))];
  $('gradeSum').innerHTML = !ex.length ? empty('fa-star', 'No exams yet. Log your first exam score above.') :
    series.map(s => { const l = s.v[s.v.length - 1];
      return `<div class="row"><span class="flex items-center gap-2"><span class="w-3 h-3 rounded-full" style="background:${s.c}"></span><b>${esc(s.n)}</b></span><span class="font-mono text-right">${l}%${s.v.length > 1 ? ` · vs last ${arrow(l - s.v[s.v.length - 2])} · vs first ${arrow(l - s.v[0])}` : ''}</span></div>`; }).join('')
    + '<div class="text-[11px] font-semibold text-slate-400 pt-2">Logged exams</div><div class="space-y-2 max-h-48 overflow-y-auto">'
    + ex.slice().reverse().map(g => `<div class="row"><span><b>${esc(g.title)}</b> <span class="text-slate-400">· ${fmtY(ymd(g.grade_date))}</span>${gp(g).length ? `<span class="block text-[10px] text-slate-400">${gp(g).map(p => `${esc(p.subject)} ${gpct(p.score, p.max)}%`).join(' · ')}</span>` : ''}</span><span class="flex items-center font-mono shrink-0 ml-2">${gpct(g.score, g.max_score)}%${g.id ? `<button onclick="del('exam_grades','${g.id}')" class="text-red-400 ml-3"><i class="fa-solid fa-trash"></i></button>` : ''}</span></div>`).join('') + '</div>';
}

// ---------- To-Do ----------
const todoKey = () => 'ev_todo_' + (user ? user.id : '');
function todoLoad() {
  const today = dayKey(new Date()); let t = LS(todoKey(), null);
  if (!t || t.day !== today || !Array.isArray(t.items)) { t = { day: today, items: [] }; localStorage.removeItem(todoKey()); }
  return t;
}
function todoSave(t) { if (t.items.length) localStorage.setItem(todoKey(), JSON.stringify(t)); else localStorage.removeItem(todoKey()); todoRender(); }
function todoRender() {
  const el = $('tdList'); if (!el) return;
  const t = todoLoad();
  el.innerHTML = t.items.map(x => `<div class="row !text-sm gap-2">
    <input type="checkbox" ${x.done ? 'checked' : ''} onchange="todoToggle('${x.id}')" class="w-4 h-4 shrink-0">
    <span class="flex-1 min-w-0 break-words ${x.done ? 'line-through text-slate-500' : ''}">${esc(x.t)}</span>
    <button onclick="todoEdit('${x.id}')" class="text-blue-400 ml-2" title="Edit"><i class="fa-solid fa-pen"></i></button>
    <button onclick="todoDel('${x.id}')" class="text-red-400 ml-3" title="Delete"><i class="fa-solid fa-trash"></i></button></div>`).join('') || empty('fa-list-check', 'Nothing planned for today. Type a task above and press +.');
  const d = t.items.filter(x => x.done).length;
  $('tdCount').textContent = t.items.length ? `${d} / ${t.items.length} done` : '';
}
function todoAdd() {
  const v = $('tdIn').value.trim(); if (!v) return;
  const t = todoLoad(); t.items.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: v, done: false });
  $('tdIn').value = ''; todoSave(t);
}
function todoToggle(id) { const t = todoLoad(), x = t.items.find(i => i.id === id); if (x) x.done = !x.done; todoSave(t); }
function todoEdit(id) {
  const t = todoLoad(), x = t.items.find(i => i.id === id); if (!x) return;
  const v = (prompt('Edit task', x.t) || '').trim(); if (!v || v === x.t) return;
  x.t = v; todoSave(t);
}
function todoDel(id) { const t = todoLoad(); t.items = t.items.filter(i => i.id !== id); todoSave(t); }
setInterval(() => { if (user) { todoLoad(); if (!$('todoTab').classList.contains('hidden')) todoRender(); } }, 60000);

// ---------- Practice tests ----------
let tChart = null;
const hm = m => { m = Math.round(m || 0); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`; };
const fmtY = d => `${fmt(d)} ${pc(d).y}`;
async function saveTests() {
  const key = pickGet('tDate');
  for (const i of document.querySelectorAll('#testsList input')) {
    const sub = i.dataset.sub, old = D.tests.find(t => t.test_date === key && t.subject === sub);
    const n = i.value === '' ? 0 : Math.max(0, parseInt(i.value) || 0), cur = old ? +old.count : 0;
    if (n === cur) continue;
    await save('study_tests', { test_date: key, subject: sub, count: n }, 'user_id,test_date,subject');
  }
  refresh();
}
function renderTests() {
  if ($('testsTab').classList.contains('hidden')) return;
  const day = ymd(pickGet('tDate')), key = toYMD(day), mins = {}, cnt = {};
  D.sessions.forEach(s => { if (dayKey(s.created_at) === key) mins[s.subject] = (mins[s.subject] || 0) + (+s.duration_minutes || 0); });
  D.tests.forEach(t => { if (t.test_date === key) cnt[t.subject] = +t.count; });
  const order = [...new Set([...subjects, ...Object.keys(cnt)])].sort((a, b) => (mins[b] || 0) - (mins[a] || 0));
  $('testsList').innerHTML = order.map(s => `<div class="row"><div><b>${esc(s)}</b><span class="block text-[10px] text-slate-400">${mins[s] ? hm(mins[s]) + ' studied' : 'no study time'}</span></div>
    <input type="number" min="0" inputmode="numeric" data-sub="${esc(s)}" value="${cnt[s] ? cnt[s] : ''}" placeholder="0" class="inp !w-24 text-center"></div>`).join('');
  $('testsTotal').textContent = `Total for this day: ${Object.values(cnt).reduce((a, b) => a + b, 0)} tests`;
  renderTestsChart();
}
function renderTestsChart() {
  if ($('testsTab').classList.contains('hidden')) return;
  const day = ymd(pickGet('tDate')), view = $('testView').value, wk = view === 'weekly';
  const days = wk ? Array.from({ length: 7 }, (_, i) => addDays(weekStart(day), i)) : [day], keys = days.map(toYMD), per = {};
  D.tests.forEach(t => { const i = keys.indexOf(t.test_date); if (i >= 0 && +t.count > 0) (per[t.subject] = per[t.subject] || Array(days.length).fill(0))[i] += +t.count; });
  const total = Object.values(per).flat().reduce((a, b) => a + b, 0), names = Object.keys(per);
  $('testsSum').textContent = `${wk ? fmt(days[0]) + ' - ' + fmt(days[6]) : fmt(day)}: ${total} tests` + (total ? '' : ' · enter numbers above and press Save tests');
  const labels = wk ? days.map(d => [(CAL === 'shamsi' ? DAYSF : DAYSE)[dayIdx(d)], fmt(d)]) : names;
  const datasets = wk ? names.map(n => ({ label: n, data: per[n], backgroundColor: color(n), borderRadius: 4 }))
                      : [{ label: 'Tests', data: names.map(n => per[n][0]), backgroundColor: names.map(color), borderRadius: 6 }];
  if (tChart) tChart.destroy();
  tChart = new Chart($('testsChart'), { type: 'bar', data: { labels, datasets },
    options: { responsive: true, maintainAspectRatio: false,
      scales: { x: { stacked: wk }, y: { stacked: wk, beginAtZero: true, ticks: { precision: 0 }, title: { display: true, text: 'tests' } } },
      plugins: { legend: { display: wk, labels: { boxWidth: 12, font: { size: 10 } } } } } });
}

// ---------- Summary report (PDF) ----------
const H2C = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
const REP_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAABgCAYAAAC3+ZRmAAAii0lEQVR42u19d5hV1bn3711r7X3q9M5QpTcFARXb2BuCoBliSdRorrn6JVFjkntjCpJ8X0y96jV6Y0zRmGiUGAIaIsbCqBEREGkDiJQBprczZ07de6/1fn+cM8OAg4oyyPXe8zznOQfmmbXX/u23/N62BhiYFwHA7JMnlYGo59+ET8FLDMSiVVWQAOAlus+dNa7yIZDgTwtoAwJYaQ0YACR4K3TspotHlf4GQhgAVI0MmP8LWJ/XBGQAC3TldyYKOO6Uxm64eFDhI5DCLAJ0VRXUf1dpGxDAFmYBmxCeV09J0RAb65j0sOR1lwwpfvGzp88YU1MDDwBXA/K/m8QN2GarqyEfrKnxRuflzeQy5/j4CDdN7I12dnddMz6/IH3m+adu/0PtjkRtBtz/NvZtwAArKYGsq4MZF84rdYvSs9yQhlPIrAt1COxdFN/Z9PmxeQXHTxgypH1bW0cdmLEAEDVZ6fwfpZIAUFqauXEfF2xATIIAKRxIr9BwdEpaR2fEByVGR66Lc8Mrlwwree7ys2cOWwiYBQO4pyPGlwbwYZhrRp00uL5w67bE1EQQhhgGBAGwn5k1GXKA0E4lfXtDdf7CyrOWrFpftwCghYD5H6WSAHgBIO7vaOganZN7til1j9N+Y2RKku8dm0WMiHONIIJwKowjtFck9urJO6KJ31cxU1Y1qboasqQEcvhwiOF1EMORedftt32fGsCAqowdGx8uIu135jlFHoMgTA7DqlOsGiW8Ck2kId1caKsZxx2fV/H3hzoi+6ZNg9XYCF1bC66rg6mrg6nD/ndGgI++uVMDuXhNDTQABItKl6T2dXeqISLPCGYdNJQ6JU32ZsX+tRanprlkLGaEmUy7Hr0AWLNwLVxmFpeNGlXlpWPTmYTFQlewzQEmrS2Sp7Mv8OSyjXu/v4BZHC0VVgO8PlcDctHat7pmjax4hHd7t3eNS3kyRQoaSE/yyL/OMr6NNqemOsq4BEvkblwImPmnTDvx0pEVD6YLEyd7eQ4EKxjF8NcBwrEAv/27UE74ETDTwqMoagNOGmsBLABE5LyLXvO21l+KgK7wio1LGpI0oMuZZUS6iqHs+sCb06687u5wx74TE90NL8eO7x4ZP87V7BM6Ndj17L1C2fGcdeERoy/865tbH67d29r1qaEVfaUMC4BFixbFigtHXBXcEowGdikLHhkYsIpCcInn00HDRprg7traUiceeTQ5MZFrPOEEV9lCxAWHNlk+/+7QPyZedm3Vohfe2FiFTya8OmoXrK6GXLQIeu7UcTOdaPt/uJY73ShWwpHbZErFEmO6p2kfobS2bGukqG2s5zeGHKbUVFdbHcLKWRNuLJx5ysTHH/9bZ1UVVDa8wqcWMGRVcyFgSEpcPmnMRDfu2iNnT93asS2e17x15aboCYkCq1kKHYQhgNzjPPI3Sfi2BluCOYMuXrx241s9wH8aiev7gnbQHnjWcZX/N50f+XbkDMext0vLX2+70lWNdkptsnPzvr347e3rqwG5CJ8cWJ9ohLEAED1vAFR90ZSSC4cXtM+cb+tzp4b50kFDvn3TtJuCENQLNP73td++AcDs44b89KwzQ3zuGWGeO3rYtwBgwgTYxxJYx9JTI0vl/lVEJTzbQ9o4p4GZJtZCH0txpToWNvHUIhgCOFxYtrsrWh81PpNryB2cDRb1/4j0zkfxPHkjK7olRMz4CUZ6I66bOXNQhsgdO8nFY8qQRmMxAQ3JksEC/nQiEQKAu44hwNQn7CkJAFZUZR5cor3dMtpIACBB2hWCq6qgGmOg6rWgCQBn48ZjOit7RDlYdfWhCx83nVedd96YvO5Tq20+f2xhIzPTodapqoLqoSSfKuK6ABArMrl6r+9lP3fHT0KJt5eUUSKap53kOM9NK2gemkp1/iA9xOPQvmBzsKDoTjeZ8KQvKGEFt1i+/I6SiWc1Pfjg92N9hawKUGcB5mh4UxpIoGoB6mHmJBU+e/4pxyfaWyc7kbbZ2k2fyp5bSmCflBKQPjAImixmbSCUJMkuwAzoNIzxwEwOSdUqbd9aFQgvDZVUvnX5C69vmE+k+5LbgQRuIACjakD0AHXVBVXjupp2zedE96U6nZgmpBIsfDBWGJw7FAgPYvjzjPDnM0OQkJZkNgAJhnY0wOB0FEhFBOLNgrvqoNxoBkTtgmzfRhnMez6QV7ro6dfeWpVNjoiFmb2YYxqwvrHeFWfPmJhsbfg/XixynXSTQc/OAxeOBZVN1RQoYKiggPJl6pFsANZZLTN9tkXZiqUASGYYhnYZbpw5HQW3bhTUtplkqgNG+VgGc//kzy+/Z/HK9asBxkDEnnSkwbrq0kuLIzvXLzSJzhvhpXxesAKidLKLsimC/PkCbAhGIwOSORCY/bF4n8+ej+x3EvsBFBJIR41p2Wy45W2pYnuJhWVkKP9Ju3TInUtqVu0+0qDRkVTBy2ZMvDDdse9XSMWGunY+0/CztSibIkn6iLUDGK8POPSxcpK9IAoFkjZgHDZtW7XZ9YJQiWYBX6jDLq782jOrtz0KcE/FhD9pwLK/TzxryohbvfZ992jyEQbPdOWgkxT78gheKiNJNFDdAJxxDCRA0gd4STZNaz3e+5qlvChk/qAf/W1z/bdgdG+t9JMCjADgKWbx2wmVv0Ss9Ytu4SQjR88C+QsFu4mMXaKjGExknAVIBcBe0pgdzxnZvFrJUOHS0DmXX7PowQdj/eTjjgpgBICYmS8aXfy4SEWudIee68qhZyjTtY8oUAjY4QxgRzuqIQJ0Gog1g3IqoVs2uOrdJRb7cl7zVc27ZOlvf9v9cSTto9wNVQHyFSG9C0YVPEpu+lpv5GxX5B9neWseZDhRUKgEcvJ1BDvnKINGAGvojY8xunYDwoKcfguxE3PllqcsFvzSmK8uvKTp1lu9RRnAeMDLbNOmwVrZCO/iCZXfpGTX173RVzhqyKm23vMaw41DnXA9ibxhBF8uINQnkPdgUKCAxPBzCKlOcKINcsR50oQHubJ53aiOdSuLlrQnnq2qgqqrO3wpo49S+bl0+tgr3KYdfzZDz3bFiAsUO3ECa0BagLAydku7fYz9UTNiGZmRVtYVGbBOZyiIHQI3vOnKdxZborDyq8s27L7/o1Sf5GHxrFroS2ZOP9Vr3LZE5w4XYuw8CaMJ0gKsAEhYEAQQexnpIpGhEkcDNGZACJDyg3qux8hwNTDgpUG5g4VJtmvqeHfWmDFjNr6wsm1zdTVkbe2HV036sJK1cxHEpAULZPMf71ttRHASpvyLFsovyYmCvRSQaIOJN7PT1Qg32gRfThHs0RfDBCsIXnJgvSUbQPpAOgk0r2PDgAyXgQIFxFa4N04FSbB2Db/9EFGqpbl0ygUnjFy8uO1wwij68GUxwpwpw3+ku1r+zc0d7moRsNKtOznd3QEygBSAbYNLKwdR+bCRvH39WsSShsLTroYpGE9wEwMDGhtABUDJZjgb/sROWz0sv+BkwhALQARyYAULIIKFsPMrIPOHEZyoi3eWWvCHn3xua/OV06axtXZtpu/2YwHWE1ZceeFpE7vqdv5brKPlajetYTQoJ1di1OSpNPmkk7l86DAqrRyMkopBqBw2jHIKyrF1/VpecOPnuX7Xbso5cT5M+QyCkziy6skGsIKQXds58fZT8AmXb/vpfRg5fiJt3/gWdmzehJaGfWjaU4d4tBOt9fXo6jSwQwS/z699fksFiiuv/cubWx77sCEUvc9wgqqpgXfFmZPPiO7ZvcwihCvHjDfDx4yh6WeehWlnnoOG3duxac06XPWlLwKyiIAuwGi4ThqWvxB7d9TyVy6bjdb6euROmQ0edBqxdnFkeuEYpAKgjs2ceOtxWJbCPU8v4cknnSOAGAB/VstsOOk2fmDhXSyERHF5BdaseJG2rX+bo50dRkopCwYNuXfJ+j1fq2YjP4hu9J/RXACxcCHMNWefOrZ11+ZXBKH0J0885Uw++Uwb8CPasYcX/fq/+E8PPECtDd0YP30s//j3j9PQUaPITcUglQ3tubACudi7czt/78YvYOuat5E38XTwcbOywfdHjQKy9yJ9EA2vc3zjEuQUlvBdv/4tzTjzfHIS7ZBSwvM8KNuPaCSC7974BbOm5lUqLC3E7M9fy5dcfS0VlRTS7u27+Ylf/My89uyzsmDosIVL1tXd9UGekw5hs/jqq2flR9auWt3d1j7y7j887p120ZWqZd8mPHrvffzi4j9zZ2uEcvIC8Pl8iHREMGT0KDywZBkVlQ+Cm4pCKgvG86D8YUQjnXzn9Z/Dmn+8goJJM2FGXEIQCtDO4YHWEzMqG7RvBUfWLMOwiaPx4z88gWGjJ5Gb6oCUFozxoKwAUqk0bq+ey2+9shKFpXlw02l0d6WQWxjCufOuwA3fuJNKK0fzrfPOcde//pqdN2TEzUvXvvvL9wNN9tdmef31jF0vff3JzvqWU6741y+58//1NuuJ//oZ/+j2W/nNF1eQpUChcAAMQGuNQDCAtsZGvPX6qzj1/Aspp6AYnpOEVBa0k0IgGKLz5s2nhvpd/Pby5RTiRlDeMIKdBxj3w9k1NoC0QDAQu5Zx59svYkrVqfjJH5+kyuHHkZuMQFoWjPag7ADi8QS+e+O1ZvXLNVRQkgvP9UBECIb9YGOw/vU1WPan3zND0zVf+bJ44emndbKrc9YJE8e/9txrzTuqAVnbj2rKg438sjro/O4/3BFrbvzymKlTnG/+7Of2HZ+9nP/y60fAOkXh3FAmT2L2e2FjDPzBABp21+H1F57n0y64EHlFFeSlE5CWBe05UJbCGZfMRjwRwVvPL4eK1kLlVRIHSj4YNDYZfpXuZK59Eh1b3sbMS87Bj37/OBWUFMNNdWfA8jwoXxCxaBTfuPoz/OZLr1BBUS48z+sjpBkMgjkBeK5Dry77B7ZuWIuLPnulWbPiZUnsnD952pQ/PL1zXxz9NNLKvqr4IGDmnn7itHjjnt8Zw/KBZ/4ut65fh4d/eB/KBuX3gtP/PWVAa29spH8+v5xPPuccFJYNJu0mIaQCaw+CQKddOIeKB5fjjef/BmfvGqjcMiBcSYcEjTmTtumuY3f9HxBr2ocrb70Z373/l+Tz29BZSWatofxhRNrb+etXz8fGN1Yhv/BAsA7erxACuXkhbFu/i867YrYYPXmS9/rfXsr3KV20vTW2pDpTl+B+C7krst/T7U13wHNz7vzFA1wxbJJY++qrHAgKGK17n86hXtrzEMrNQcOunXTHZ6/A7m2bWVoBGK1BQoDZwEtFMPfaf6X/WLQEhaUVcLcsBaXaMyHVezSAs1nVDnibnoTw4vj3X9yP2394LwkyMJ4DISXYGJC00drQwN+46jNm0xtvIq/g0GD1lTbP0wiFBTauWoXr7/iOdcLpM5xUR/sNc2eOu3QRoHsaZd4DWA2gSUik49ERheXlfNasWQKI4d3Nm0hK84Fg9QUtnJuD+p27sOCmL3A6mczcFDOICEJKpONNmHLqhXTJ1Vch1t4FmWxhCNUPXgxIG2jfwvHWDtz8/btx2bVfJifZDmYDEvsdBgmJu2+/BetXrhX5RXkfCNb+SxhYtsCWdW/B9knc8ZMfE5jZ6Y6dCwAtLQc6RnGAlGqPpLR8sWiUujo6OBZpQ8OeOli29aEBQ9YRBMN+dLS0ULw7AqEOzFoIqWBMEpG2DhaCwCTfl2Sz1oAg5BcWwpgkiKg3XmRmCCHgOXE072tEKEfB8w4vha8sC5G2NjTv3QWQIAYTtGcBINSg394KAoAv/epXSirK6Y5E0N7SItqam7m1sQHKsg8LMM4u6ToOUvGs7ezz+wRACIF0KgkSDFYBwvusLywfjGZ0tLRAiPc6dhIC6VQabjp1YPHkQ0kYQyqFro5uNOzZy0179iAZ90CEwQDxWQfFmAeQIG/VKj9AuU6a0dnehp1btsBJZozjYWelmCGVhLKztqmvQScCoJFKJogkMkWM9+vRUX7KSK7XPyDZmxZK8uE82AP3C2zbuAGNe/cKzwMbT1d9bt55pQsPrPtlAKvOfrasfWmmMLpUG+hELEaraz76MB4bA8uyYfv8fcppPXgRwGm0NTZCWja4B7BDyav0MxHQ2tRkDg6reh6Osiz4fD7wR8jBMTOUIry54mU07dtLQkEL7eS3btk0p+8Mey9gLdkdGM+dI2AAhknG4hgzeVJGFT9C2MfMULYNpawD1BFZm6M9D+lkDMKfB1ghZKo69N5nbwzInwcoIBbpFO8BlqhXrWy/H2z4sLdLRPA8xugJE8DGMBjMxjCzdymwf4a9F7AaQIMI7DqTjGEIBTJGY94NX6ZRk8YgGU8enloSgY1BMJwLfyBwAMnlrM1JxGLo7uyA8IcPbfQpQ1pZBYmURFd7G2e2Su95OEJaCOXk4nA1kojgOi6KK4rw+dv/jYzWgIBggEjr8QteZpXNYlAPYASAb/rlassYPUhrDwG/oD//5jdIxKK47Yd3k+se3gyBEAJaa1i2guX3wxhz4E0KiUQszsl4DCJYBJBC/3dK2XyXH9Kfi2hnBwAX4mDAjAHgQygcJtdhSPnhSxVSCnRHU7j5u99DIJiLLevXw28Tac+FMaZk7V3T8/s1+qFYjYJxfcZfBF/ZWNqyagPu+dZt5qRzLsf5V1zOXZ0xSPXBRQ0hJZx0GoaJL/7sVQyoAzwsG4bRQFdnByVjcahA3gesaABhQwTy0dXWSonu7gz/6gswEZg9nDvvCg6EA5yIxz/0XqNdMUw78xTM/vxX6L5v384bXltD/pJh4EAxSDt2IJzn68skegHL/drX0mx0FwkJHHcJ51eW4JlHH6eXlz7G3/jp/aJsyCB2UukDyOJ7nJlSSMRi8IfC+MnjT9Bn/uWrQruJXnVmZjAbCJmHjtZ2TqcYJO1M+phN/0yfDRgEy/Yh1t0NpRRIWdB91FwIAePEcM5l88V/LllKJZVD0R2JQlnqfVXRaI1AKITvPvArevOlJbzood+goDwfGDcfFCgEGy8RLB4S78uWRM+I3kIiQ1ZwPcWbmIRgMfIi+H0C9377TvhDYfzLt+5EVyQNKUSGOGYvKoSAEALKUoh0RDFszFj85+JncNqF88hLdfaqYk94ZAXysPzPj/DPv/k1tiWDVSAjRSqQCY96gGOTqfaoIECAVArR1hY8+fDDxnMNW/4QdB82T0LATXVi8ozT6YGlf8PxM2dyR2s0QzdkZo99962UQkdrAlfecjPKhwzDD2/7KnwWQCMvAuwQI7KbyQ5te/T3j0X6chkJACXZydmxQ8pCSEQu18JnxPCzpUo1oGPndrS17sON3/y+6Gqr49WvvknSIhgGe65HjuOw4zjUHUnjrDmzcPejT9Cg4SMy6ZasWmjPgxXIgdbMP//3O8wDdy4gByDf2POB0hOISIJbNzHYIxGuyATcdhBItILbtzCFK4iFRRRvxGtLn6XVr77EJ5xyGhWWDYfnxnqZvxACnptAbmERnX/5fOqKtOKt11ZBawee57ExTAxirQ11dcZx1pwL+N/vfVj853e+blb+/SXKOe54YNSlZBrXaNm2Ucqc4t9sb4nU9K1hUl9/dMMNN+TsW/GXrex55TT9lkxv0dsPcUdzBN/75f2Yfc31tOrl5Wz7/PAFAvAcB+lUipOJOLlpB2dedBFZgRC8VBxCWmDWYMNQ/iK8W7uWf3zbl3njyrWUP/4U0PBzydj5GUnq3gdv/SOsxs0FO3Ey3Q0sgkUQOYPgbH4KaswciLKpxE4XRNNq7tq4DCWlxbj1p/fhnNmfIfa6obXbGwUYo6EsH0DAK8uWMbNBIBRmv99Pts+PdDqFZDyBE08/Cyue/Su+98UvIq8wHzjhRiJfLnurf2EUUm7+6BPHP7m8Znff1gI6uEh70fEjbqTO+l87wUrXmn6zpXc8x+72l5BfORSP/3MlBcKDAKSQ8bSmj+8gaCeWsVFCwmgNZduACGLxow/zf333m4ingdypnwEXn5Btf3Iz9Us3Cb1tMSPWBMopgxh2Nsy+N2C6doP8+ZBj5xL8Rfs9ZqIeyY1Pc6ppL6pv+RLf8r2Fwh8KZzK9Uh2Q95J2zn7nAd3HTgbR1b4XnzvzNI61NMEecx7EqFnkrn/Esds326Kg8md/21j3jYOLI73+t7Y2Y8uWtnStHVlRPFl2109yk52OHHmhkvE6dO7bDUOE4opSsJcgyxIQygJgZXE3vbbCaA3lz0E0EsWPv/YVfuSHP4WqnIjQ9C+QCQ/N1CnB2fQ0A8oPUTyORPEEEoNPJfgKSJRMJFE8jkTZVIIvH+BsWKQdsJ0PNWgq+UM+rHnmSXrz5eU8YdoMlFaOJO0mYIzZ35JnHAgy2Wv17NcAUHj8wXv51aV/R6isEjSumvSO5a5qeMNGuGRl6UnnXT93/Xrz4EGeiPrryrnmmmvCbW8+/0/E2ybpylMdMWiGpdf9Bm6sG3YogNzCYuQVFaF86DAectxxGDxiJCqGDqXywYNRUFREodwCvLtlK//gSzfwlnWbqGjGbHDl6cTay1bCRT/husjkvoy7P/oRWX52cEMLZ2JTsoIQkXe4e+0fYcPhr9/7C1w8/3qxv3fOQToRQ2dbK5obmnjfrp3csGc3Wusb0LBnL3ZsWENpF7CmfZFMa60rdr9gUbCg2Ro+/KRnX1i7p7/WqEMVQcy8qpMGJxvrFnN383SvaJwjyo630PEuTLQeOtkF7aSgHcDTmUUsGwjlBjivqIjySiq4ade7aO9MUN7J18HkjSb2kh+iFHpw+e0DynE9Kup1I73hSU41bEf1LTdzcUUFNdXt5Pq63WhpaEBnazPFIl1wkr1YQ1mAP78QYshMcKLNE/WrLJlTvEuVDZn7zGvrNhxqkJXer9p99axZBR071v6F4u1npX0lWo25lClvuISXJHK6QG6C2Y2DY01gJwHtpqDdNLxoEyx/AL5J88mEB2PAqt49oAkbRAb8zl85um11ZpxXAtKyoCwfVCAMmVMOYYdA/lxwoISEL4d1qtuY3StYxesVQgXrg5WjL/vLyyvr3q+oe8jH11ObvOmhh6yGB//fXW6k9VtsmHTucBblU7UoHifhyydmzqqRAWXTOOSlwCCwsA6/lPaRG1EkiA0o8i6T5Qd8+cQAmCRY+EB2DiAV2E0xOrZp0/y2oI7tQrEDyin5bWjCKbcuWrQo9kEV8A8K7HsJ27wzpp2Yaqv/jolH5sFzoANFoOJJHorHE4XKBCk/ZbrGvazdMVnjKg5xpY/ZFNwfaACgfL3pNyaV+fQc5liT4fZtjNaNSiaaAClBgbyXQ8VDFzy9ct2rPadLfVA7Jx3WoAIJzD158knpaOtNJtl9GbnJYiYFL1AGyhviUcFIIFwhyJcriFQ2xjP7ATwg92f6Cbj5oG1x/37p4AZjomwrOoGYwayZ0zGmRLPhzl3grl1KxJsg2IWRvqgM5S6388ofWrpqw4u8v1mYP3YzSn8V8Z5Fq6svKU/t2DbHi3fP0an4GcI4uWwYbIeh/cWGgkUa/kLIvMHEMiBgBQWMl+3XIkD6M9+JsrjQfpphvEwGg2h/Pz/Rfo/ppbOAZ+mClzTwHMOxBuZ4i0CqU1KyHcLpAoGhpZ1U/tA/7VDu8lD50EWPL1tR14PN4Z5SQB93hggkcM3cCwYnG/aenIx2na/T8ZnwUscL42UNsoTHAkYFmMAg44FJgFQQLG1QT46eBCB9mWDbTYCsAFgokJcGs4YgAhud6Sh0kyDWgJBgSJBOkoIBsYYBYITtCWW9Q77gKn8w7x++3MI3n1zxxo6ezG/PNN1HGXj4WG3nVVWQNTUwfZvRSCpcevqJpziR7jON010ojC4XUpyhu9tHaM9jhEqIjAN4qYxDMF5WM3m/xpIEWIN6D/vL1kiEBClfBljpAyfaWBLIyivd6RnzvGXZ9VDWVlU+bOPFP/jxri9Nn+4e3Mz8cafe6IhNrlWDWhaBDhjzEwpzZoyf47Ts/JmGNZKHngNRPlXAS2U8q5cEe2kGawJM1sVKgCQDhqDdzMCkkMQQTNIGrCBBKJDyQ7dvM9j1Dygd26cKSr/z7Ib6x6DdA1ofUA1MWAQ+UhNuNACH3qqaGniXnXnm5HT9+t/CTU3XZTMghpwO+AvB2snaK8rYWqJ+DD36/z/m/c6CDUj6wE43uP4NqIbXAUm7rLLR1y9due6VgTpuZkCm2S6eNn6uad39CNu5eTziAk+UHi9Zu9n+CXHQ0NWHoQ/Uz46p10aS8jN3vKt5xzIlEs0u5Q/+8nMbd/xqIKbZ5JEcKH0QMJedNPkMt3XXszo8JCgmX+tR3jDFboL2B9t9jqamj/Due4IpZa2edgjBEkHlU7SJtwmK7JwzcdTI2sWN7ZuO9MmddCTXuf32n/s3L/7eRgTKRtIJN3oAFPcbbA/UnJEEpM/w5j8SdW6NhcZXjV28fHnjYZfDB/oYhmyhk7ctv2eukP6RGDvPA4mjB1YPLWEDGEeIMXO0CBTlJHauuv7gQuwxdG4FwcSbp4ji8R5yhzJ7qaM8BdIzmOUAgSKgbKqGm5wGiAMKsccQYAzyBbdTokVxrInI8mfY+tE8YoIEYAVhkp0sY/skK7UNYLRUHTnndkREta4uE9ycM/O6re0NqyaJlvUTdMe7hkKlgC83M9M9oBNtnHk46Sj0O381Ys9LyiTbVuYNPvGO2rrd8ez+jtFTBUjgspljz0js2fYkRs4pp8GnAW6CBnx0RgWY22qB2sdigfIhn1uyetczRMRH0uAf8bN3qqqgwAZuJDJY2LllKBhtYFwacFtGAjAOUf5wLYJl4XS0exwRcfbcfj5WDyuimhro6xb8zu/Gu36AgtGCgiWE3p6uAX4ZDVhBiaIJZFKJ71w5e3ZZlunTMQlYdXUmp9T593tnCtYjTcE4DSJx9Iw+AcYQF47xlKCc2J7NlxxpSnFEAWtZlHmS6e7WOQRi8oXMUR1fpqyntoNgSHbi0dkAoabmGFXJ0h5R0k4JhEWwQpmczFEdyM30krEKELRTkLWdxyZgE3qaVImCMBpk3E/mr1ZoF9AuSMjgMQ1YbSZ9ABJ2F4zDnGxjfKAJ4/35fub+c/r9/vwQVIwkkGpndhNgaUdhGMes0e9h08q21xARmbbtPZ2z/fZ89ZJN5QOsIEjZTMJiAjNYZ5ASFkPZnPm5Lxs5oP9esmyqx0R2smAPwrI2AAZVR5g6qSO10IoaaAIQKhu8tLOr/W5E3g0hFTHw5YlMLwX1ZmGhfIDxDNKdBok2mFgTcXSvIO0QeUmwcUFCglUILBRTTqWmcAVTqATwFxBEQKKnmaW309oGa4fRto1Y+eAL5j8B7MNZgKk51hOIl54w6nbdue8/nJwhjhw334K/gMAGRAKc6jDcutlQxzYlEs0gLwmT7TJkkMuAEUJ6xhglwJIBKaAJJCGUHzpQAs4f5VHJJKJQqcyM5AiwG2ezfamrWjfYyK+477lNe2+rBh+7x2EdABoJfeH4QY/J7pbPpVQuiyGnMSkfkGgT1LoRMt0BrQIbVG7+YyT8cQi50w4Emkj6EjAJzeFCx4snLb8ytnFIpdKxCuM6IwR7uTrWeQW5iZlahmBKJoPC5YaNATesgp1sFiZU9OJzW5vOv4uIBuKAyQE7oW4CM781ZeQ3nK6WheylfZlhWtJk+Ter3NJfFt/68O8e/cLZqY/Q/y8umzbuqnRX81fgJqcZbRTAkMr2ZF7x/WPOveLb99xzTxoDdBrnQPn93oC3umrGlER3ZISb9kRhcXHd2P/zjQ0L5893emPP7N9AmrDo0DdXWw3qmSrrKWw8xSz/ct6px3e2to0g0hwIBvYtXlm7uqdQN1B5pf8PawYk5jKS4UYAAAAASUVORK5CYII='; // small sprout icon baked in, so the report needs no extra download
const JSPDF = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
const _ls = {};
const loadScript = src => _ls[src] || (_ls[src] = new Promise((ok, no) => {
  const el = document.createElement('script'); el.src = src; el.onload = ok;
  el.onerror = () => { delete _ls[src]; no(new Error('Could not load a library. Please check your internet.')); };
  document.head.appendChild(el);
}));
let repC1 = null, repC2 = null, repName = 'EDUVEX-summary', repPngBlob = null;
function fillPeriods() {
  const kind = $('repKind').value, now = logicalNow(); let h = '';
  $('repTodoBox').classList.toggle('hidden', kind !== 'daily'); if (kind !== 'daily') $('repTodo').checked = false;
  $('repPerBox').classList.toggle('hidden', kind === 'range'); $('repRangeBox').classList.toggle('hidden', kind !== 'range');
  if (kind === 'range') return;
  if (kind === 'daily') for (let i = 0; i < 31; i++) { const d = addDays(now, -i); h += `<option value="${toYMD(d)}">${i === 0 ? 'Today' : i === 1 ? 'Yesterday' : fmtY(d)}${i < 2 ? ' · ' + fmtY(d) : ''}</option>`; }
  else if (kind === 'weekly') for (let i = 0; i < 16; i++) { const a = addDays(weekStart(now), -7 * i); h += `<option value="${toYMD(a)}">${i === 0 ? 'This week' : i === 1 ? 'Last week' : 'Week of ' + fmt(a)} · ${fmt(a)} to ${fmt(addDays(a, 6))}</option>`; }
  else starts.forEach((m, i) => { const p = pc(m), nm = MN()[p.m - 1] + ' ' + p.y; h += `<option value="${i}">${i === 0 ? 'This month' : i === 1 ? 'Last month' : nm}${i < 2 ? ' · ' + nm : ''}</option>`; });
  $('repPeriod').innerHTML = h;
}
function repCollect() {
  const kind = $('repKind').value; let days;
  if (kind === 'range') {
    const a = ymd(pickGet('repFrom')), b = ymd(pickGet('repTo')); days = [];
    if (a && b && a <= b) for (let d = a; d <= b && days.length < 120; d = addDays(d, 1)) days.push(d);
    return { kind, days, label: days.length ? fmtY(days[0]) + ' to ' + fmtY(days[days.length - 1]) : '' };
  }
  const val = $('repPeriod').value, label = $('repPeriod').selectedOptions[0].textContent;
  if (kind === 'daily') days = [ymd(val)];
  else if (kind === 'weekly') { const a = ymd(val); days = Array.from({ length: 7 }, (_, i) => addDays(a, i)); }
  else { const ms = starts[+val], me = mEnd(ms); days = []; for (let d = new Date(ms); d < me; d = addDays(d, 1)) days.push(d); }
  return { kind, days, label };
}
async function openReport() {
  if (!oldLoaded && repCollect().days[0] < winStart()) { oldLoaded = true; await refresh(); }
  const { kind, days, label } = repCollect(), withCl = $('repClasses').checked;
  if (!days.length) return alert('Choose a valid period: the From date must not be after the To date.');
  const keys = days.map(toYMD), set = new Set(keys), endT = new Date(); endT.setHours(23, 59, 59, 999);
  const ses = D.sessions.filter(s => set.has(dayKey(s.created_at))).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  const tst = D.tests.filter(t => set.has(t.test_date) && +t.count > 0), sub = {};
  const row = n => sub[n] || (sub[n] = { study: 0, cls: 0, tests: 0, topics: new Map() });
  ses.forEach(s => { const r = row(s.subject); r.study += +s.duration_minutes || 0; topicList(s.topic).forEach(x => r.topics.set(x.t, (r.topics.get(x.t) || 0) + (x.s || 0))); });
  const clsDay = days.map(d => withCl && d <= endT ? classesOn(d) : []);
  clsDay.forEach(cs => cs.forEach(c => { row(c.subject).cls += +c.duration_minutes || 0; }));
  tst.forEach(t => { row(t.subject).tests += +t.count; });
  const names = Object.keys(sub).sort((a, b) => (sub[b].study + sub[b].cls) - (sub[a].study + sub[a].cls));
  const sum = k => names.reduce((a, n) => a + sub[n][k], 0), study = sum('study'), cls = sum('cls'), tests = sum('tests');
  const box = (t, v) => `<div class="box"><span style="font-size:11px;color:#64748b">${t}</span><b>${v}</b></div>`;
  const range = days.length > 1 ? `${fmtY(days[0])} - ${fmtY(days[days.length - 1])}` : fmtY(days[0]);
  let h = `<h1 style="display:flex;align-items:center;gap:10px;margin:0"><img src="${REP_LOGO}" style="display:block;height:38px;width:auto;flex:none" alt=""><span>EDUVEX Study Summary</span></h1><div style="color:#334155;font-size:21px;font-weight:600;margin:6px 0 16px">${esc(label.split(' · ')[0])} · ${esc(range)} · ${esc(user.email.split('@')[0])}</div><div style="text-align:center;padding:14px 10px 8px;margin-bottom:16px;border-radius:14px;background:#eef2ff"><div style="font-size:13px;font-weight:700;color:#475569;letter-spacing:.08em;text-transform:uppercase">${withCl ? 'Total time (study + classes)' : 'Total study time'}</div><div style="font-size:56px;line-height:76px;height:76px;font-weight:800;color:#1d4ed8">${hm(withCl ? study + cls : study)}</div></div>`;
  h += `<div style="display:flex;gap:10px">${box('Study time', hm(study))}${withCl ? box('Class time', hm(cls)) + box('Total with classes', hm(study + cls)) : ''}${box('Tests solved', tests)}</div>`;
  h += '<h2>By subject</h2>';
  if (!names.length) h += '<p style="font-size:12px;color:#64748b">No study time or tests recorded in this period.</p>';
  else {
    const anyTopic = names.some(n => sub[n].topics.size);
    h += `<table><tr><th>Subject</th><th>Study</th>${withCl ? '<th>Classes</th><th>Total</th>' : ''}<th>Tests</th>${anyTopic ? '<th>Topics</th>' : ''}</tr>` +
      names.map(n => { const r = sub[n]; return `<tr><td><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${color(n)};margin-right:6px"></span>${esc(n)}</td><td>${hm(r.study)}</td>${withCl ? `<td>${hm(r.cls)}</td><td>${hm(r.study + r.cls)}</td>` : ''}<td>${r.tests || '-'}</td>${anyTopic ? `<td>${esc([...r.topics].map(([t, sc]) => kind === 'daily' && sc > 0 ? `${t} (${hm(sc / 60)})` : t).join(', ')) || '-'}</td>` : ''}</tr>`; }).join('') + '</table>';
  }
  const manualSessions = ses.filter(s => s.type === 'manual');
  if (manualSessions.length) {
    h += '<h2>Manual Entries & Reasons</h2>';
    h += manualSessions.map(s => {
      const dStr = fmt(shiftD(s.created_at));
      const durStr = `${Math.floor(s.duration_minutes / 60)}h ${s.duration_minutes % 60}m`;
      const reasonStr = s.reason ? ` -> ${esc(s.reason)}` : '';
      return `<div style="font-size:12px;margin-bottom:4px;border-bottom:1px solid #e2e8f0;padding-bottom:4px;">${dStr} | ${esc(s.subject)} | ${durStr} | Manual entry ( not by stop watch )${reasonStr}</div>`;
    }).join('');
  }
  if (kind === 'daily' && ses.length) h += '<h2>Sessions</h2><table><tr><th>Subject</th><th>Time</th><th>Type</th><th>Topic / Reason</th></tr>' +
    ses.map(s => `<tr><td>${esc(s.subject)}</td><td>${hm(s.duration_minutes)}</td><td>${s.type === 'manual' ? 'Manual entry ( not by stop watch )' : 'Stopwatch'}</td><td>${esc(topicList(s.topic).map(x => x.s > 0 ? `${x.t} (${hm(x.s / 60)})` : x.t).join(', ') || s.reason) || '-'}</td></tr>`).join('') + '</table>';
  if (kind === 'daily' && clsDay[0].length) h += '<h2>Classes</h2><table><tr><th>Class</th><th>Subject</th><th>Time</th></tr>' +
    clsDay[0].map(c => `<tr><td>${esc(c.title)}</td><td>${esc(c.subject)}</td><td>${hm(c.duration_minutes)}</td></tr>`).join('') + '</table>';
  if (kind === 'daily' && $('repTodo').checked) {
    h += '<h2>To-Do List</h2>';
    const td = todoLoad();
    if (keys[0] !== dayKey(new Date())) h += '<p style="font-size:12px;color:#64748b">The to-do list is only kept for today.</p>';
    else if (!td.items.length) h += '<p style="font-size:12px;color:#64748b">No tasks.</p>';
    else h += td.items.map(x => `<div style="font-size:12px;margin-bottom:5px"><span style="display:inline-block;width:11px;height:11px;border:1.5px solid #334155;border-radius:2px;margin-right:7px;vertical-align:-1px;background:${x.done ? '#10b981' : '#fff'}"></span>${x.done ? `<span style="color:#64748b;text-decoration:line-through">${esc(x.t)}</span>` : esc(x.t)}</div>`).join('');
  }
  if (kind !== 'daily') {
    h += '<h2>Study hours per day</h2><canvas id="repC1" width="730" height="260"></canvas>';
    if (tests) h += '<h2>Tests per day</h2><canvas id="repC2" width="730" height="260"></canvas>';
  }
  repPngBlob = null; $('rep').innerHTML = h; modal('repModal', 1); fitRep(); repName = `EDUVEX-${kind}-${keys[0]}`;
  if (repC1) repC1.destroy(); if (repC2) repC2.destroy(); repC1 = repC2 = null;
  if (kind === 'daily') return;
  const labels = days.map(d => kind === 'weekly' ? [(CAL === 'shamsi' ? DAYSF : DAYSE)[dayIdx(d)], fmt(d)] : kind === 'range' ? fmt(d) : pc(d).d);
  const opt = (t, tk) => ({ responsive: false, animation: false, scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true, ticks: tk, title: { display: true, text: t } } }, plugins: { legend: { labels: { boxWidth: 10, font: { size: 10 } } } } });
  const hrs = n => keys.map(k => +(ses.filter(s => s.subject === n && dayKey(s.created_at) === k).reduce((a, s) => a + s.duration_minutes, 0) / 60).toFixed(2));
  const sets = names.filter(n => sub[n].study).map(n => ({ label: n, data: hrs(n), backgroundColor: color(n) }));
  if (withCl) sets.push({ label: 'Classes', backgroundColor: '#94a3b8', data: clsDay.map(cs => +(cs.reduce((a, c) => a + (+c.duration_minutes || 0), 0) / 60).toFixed(2)) });
  repC1 = new Chart($('repC1'), { type: 'bar', data: { labels, datasets: sets }, options: opt('hours', {}) });
  if (tests) repC2 = new Chart($('repC2'), { type: 'bar', options: opt('tests', { precision: 0 }),
    data: { labels, datasets: names.filter(n => sub[n].tests).map(n => ({ label: n, backgroundColor: color(n), data: keys.map(k => tst.filter(t => t.subject === n && t.test_date === k).reduce((a, t) => a + +t.count, 0)) })) } });
}
function fitRep(reset) {
  const rep = $('rep'), sz = $('repSizer'), box = $('repBox');
  if (!rep || !sz || !box) return;
  rep.style.transform = ''; sz.style.width = ''; sz.style.height = '';
  if (reset) return;
  const W = 794, H = rep.offsetHeight || 1;
  const availW = Math.min(window.innerWidth - 32, 768);
  const availH = window.innerHeight * 0.92 - 70;
  const sc = Math.min(1, availW / W, availH / H);
  if (sc < 1) {
    rep.style.transform = `scale(${sc})`;
    sz.style.width = (W * sc) + 'px'; sz.style.height = (H * sc) + 'px';
  }
}
window.addEventListener('resize', () => { if ($('repModal').classList.contains('show')) fitRep(); });
async function downloadPdf() {
  const btn = $('repDl'), old = btn.innerHTML;
  btn.disabled = true; btn.textContent = 'Preparing...';
  try {
    await Promise.all([loadScript(H2C), loadScript(JSPDF)]);
    fitRep(true);
    const canvas = await html2canvas($('rep'), { scale: 2, backgroundColor: '#ffffff', useCORS: true });
    fitRep();
    const pdf = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
    const pw = pdf.internal.pageSize.getWidth(), ph = pdf.internal.pageSize.getHeight(), pagePx = Math.floor(canvas.width * ph / pw);
    for (let y = 0, p = 0; y < canvas.height; y += pagePx, p++) {
      const part = document.createElement('canvas'); part.width = canvas.width; part.height = Math.min(pagePx, canvas.height - y);
      part.getContext('2d').drawImage(canvas, 0, y, canvas.width, part.height, 0, 0, canvas.width, part.height);
      if (p) pdf.addPage();
      pdf.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pw, part.height * pw / canvas.width);
    }
    pdf.save(repName + '.pdf');
  } catch (e) { console.error(e); fitRep(); alert('Could not create the PDF: ' + e.message); }
  btn.disabled = false; btn.innerHTML = old;
}

async function sharePng() {
  const btn = $('repShare'), old = btn.innerHTML;
  btn.disabled = true;
  try {
    if (!repPngBlob) {
      btn.textContent = 'Preparing...';
      await loadScript(H2C);
      fitRep(true);
      const rep = $('rep'), sc = Math.min(2, Math.sqrt(14e6 / ((rep.offsetWidth * rep.offsetHeight) || 1)), 9800 / ((rep.offsetWidth + rep.offsetHeight) || 1)); // keeps it a normal 'photo' for Telegram/WhatsApp
      let canvas;
      try { canvas = await html2canvas(rep, { scale: sc, backgroundColor: '#ffffff', useCORS: true }); } finally { fitRep(); }
      repPngBlob = await new Promise(ok => canvas.toBlob(ok, 'image/jpeg', 0.93));
      if (!repPngBlob) throw new Error('Could not create the image.');
    }
    const file = new File([repPngBlob], repName + '.jpg', { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); }
      catch (e) {
        if (e && e.name === 'AbortError') { /* closed the share sheet */ }
        else if (e && e.name === 'NotAllowedError') { btn.innerHTML = '<i class="fa-solid fa-share-nodes mr-1"></i> Tap again to share'; btn.disabled = false; return; }
        else throw e;
      }
    } else {
      const a = document.createElement('a'); a.href = URL.createObjectURL(repPngBlob); a.download = repName + '.jpg';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
  } catch (e) { console.error(e); alert('Could not create the image: ' + e.message); }
  btn.disabled = false; btn.innerHTML = old;
}

// ---------- Leaderboard ----------
async function pushStreak(n) {
  if (!user || !navigator.onLine) return;
  const { error } = await sb.from('leaderboard').upsert({ user_id: user.id, username: user.email.split('@')[0], streak: n, hidden: false, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) console.error('leaderboard', error);
}
let lbData = null, lbAt = 0;
async function loadLB(force) {
  if (!user || !navigator.onLine) return;
  if (!force && lbData && Date.now() - lbAt < 60000) { renderLB(); return; }
  if (!await freshAuth()) return;
  const { data, error } = await sb.from('leaderboard').select('*').gte('streak', LB_MIN).order('streak', { ascending: false }).limit(50);
  if (error) return console.error('leaderboard', error);
  lbData = data || []; lbAt = Date.now(); renderLB();
}
function renderLB() {
  applyLbDrawer();
  const el = $('lbList'); if (!el || !lbData) return;
  el.innerHTML = lbData.map((m, i) => `<div class="row ${m.user_id === user.id ? '!border-blue-500' : ''}">
    <div class="flex items-center gap-2 flex-wrap min-w-0"><span class="w-5 text-slate-400 font-mono">${i + 1}</span>
    <img src="${skinFor(m.username, levelOf(m.streak))}" class="w-9 h-9 object-contain ${/_sprout\.png/.test(skinFor(m.username, levelOf(m.streak))) ? 'sprout-zoom' : ''}" alt=""><b class="truncate">${esc(m.username)}</b>${m.user_id === user.id ? ' (You)' : ''}${duBadge(m.user_id)}</div>
    <span class="font-mono text-sm text-amber-300 shrink-0 ml-2">${m.streak} day${m.streak === 1 ? '' : 's'}</span></div>`).join('') || empty('fa-trophy', 'No streaks on the board yet. Study today to be the first!');
}

const LB_MIN = 1;

// ---------- Duels ----------
let DU = [], duelUsersList = [], duelLast = 0, duelBusy = false, duelSeen = null, duSig = '';
const duelPushed = {};
const DUEL_RESULT_MS = 12 * 3600e3;
const todayK = () => dayKey(new Date());
const yesterdayK = () => toYMD(addDays(logicalNow(), -1));
const uname = () => (user && user.email ? user.email.split('@')[0] : 'User');
const duMine = d => !!user && (d.challenger_id === user.id || d.opponent_id === user.id);

const localFinKey = () => user ? ('ev_duel_fin_' + user.id) : 'ev_duel_fin_anon';
function getLocalFinMap() { return LS(localFinKey(), {}); }
function setLocalFin(duelId, side, isoVal) {
  const m = getLocalFinMap();
  if (!m[duelId]) m[duelId] = {};
  m[duelId][side] = isoVal || new Date().toISOString();
  localStorage.setItem(localFinKey(), JSON.stringify(m));
}

function threeAmAfterDate(dateStr) {
  const [y, m, day] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, day + 1, DAY_CUT, 0, 0, 0).getTime();
}

// Start of the duel's study day (3:00 AM of duel_date). A "finished" marker
// that is older than this cannot belong to this duel (it was set by a
// Finish & Save pressed BEFORE the duel day began), so it is ignored.
function duelDayStartMs(d) {
  const [y, m, day] = String(d.duel_date).split('-').map(Number);
  return new Date(y, m - 1, day, DAY_CUT, 0, 0, 0).getTime();
}

function getFinMarker(d, side) {
  if (!d) return '';
  const col = side === 'c' ? 'challenger_finished_at' : 'opponent_finished_at';
  const startMs = duelDayStartMs(d);
  const ok = v => {
    if (!v) return '';
    const t = new Date(v).getTime();
    return (!isNaN(t) && t >= startMs) ? v : '';
  };
  const loc = getLocalFinMap()[d.id];
  return ok(d[col]) || ok(d.finished_by && d.finished_by[side]) || ok(loc && loc[side]) || '';
}

function duelBothFinished(d) {
  if (!d) return false;
  return !!(getFinMarker(d, 'c') && getFinMarker(d, 'o'));
}

function isDuelFinished(d) {
  if (!d || d.status !== 'accepted') return false;
  if (d.status === 'finished') return true;
  const t = todayK();
  if (d.duel_date < t) return true;
  if (d.duel_date === t && duelBothFinished(d)) return true;
  return false;
}

function isStudyingNow(uid) {
  if (!uid) return false;
  if (user && uid === user.id) return !!(running || base > 0);
  const rm = roomRows.find(m => m.user_id === uid);
  return !!(rm && rm.last_active && (Date.now() - new Date(rm.last_active).getTime() < 20000) && (rm.is_studying || (rm.live_seconds || 0) > 0));
}

function yesterdaySettlement(d) {
  if (d.status !== 'accepted' || d.duel_date !== yesterdayK()) {
    return { show: false, settled: false, settledAt: 0, remainingMs: 0 };
  }
  const threeAm = threeAmAfterDate(d.duel_date);
  const bothStudying = isStudyingNow(d.challenger_id) && isStudyingNow(d.opponent_id);

  const cFinStr = getFinMarker(d, 'c');
  const oFinStr = getFinMarker(d, 'o');
  const cFin = cFinStr && !isNaN(new Date(cFinStr).getTime()) ? new Date(cFinStr).getTime() : 0;
  const oFin = oFinStr && !isNaN(new Date(oFinStr).getTime()) ? new Date(oFinStr).getTime() : 0;
  const bothFinished = !!(cFin && oFin);

  let settledAt = threeAm;
  let settled = false;

  if (bothStudying) {
    settled = Date.now() >= threeAm;
    settledAt = threeAm;
  } else if (bothFinished) {
    settled = true;
    settledAt = d.settled_at ? new Date(d.settled_at).getTime() : Math.max(cFin, oFin);
  } else {
    settled = Date.now() >= threeAm;
    settledAt = d.settled_at ? new Date(d.settled_at).getTime() : threeAm;
  }

  const endWindow = settledAt + DUEL_RESULT_MS;
  const remainingMs = Math.max(0, endWindow - Date.now());
  return { show: settled && remainingMs > 0, settled, settledAt, remainingMs };
}

function duShown(d) {
  if (d.status === 'pending' && d.duel_date >= todayK() && duMine(d)) return true;
  if (d.status !== 'accepted') return false;
  if (d.duel_date > todayK()) return true;
  if (d.duel_date === todayK()) return true;
  if (d.duel_date === yesterdayK()) return yesterdaySettlement(d).show;
  return false;
}

function myStopSecs(key) {
  let s = 0;
  D.sessions.forEach(x => { if (x.type !== 'manual' && dayKey(x.created_at) === key) s += (+x.duration_minutes || 0) * 60; });
  if (key === todayK()) {
    if (running || base > 0) s += base;
    else if (remote && !(remote.running && Date.now() - remote.lastTick > 6 * 3600e3)) s += remNow(remote).base;
  }
  return s;
}

function duSecs(d, side) {
  const isC = side === 'c';
  const uid = isC ? d.challenger_id : d.opponent_id;
  const finMarker = getFinMarker(d, side);
  const saved = +d[isC ? 'challenger_secs' : 'opponent_secs'] || 0;
  if (user && uid === user.id && d.duel_date === todayK() && !finMarker) {
    return Math.max(saved, myStopSecs(d.duel_date));
  }
  if (!finMarker && d.duel_date === todayK() && uid !== (user && user.id)) {
    // other player: tick smoothly between server updates while they are studying
    const key = d.id + side, now = Date.now();
    const rmx = roomRows.find(m => m.user_id === uid);
    const sv = Math.max(saved, rmx && rmx.is_studying ? (+rmx.live_seconds || 0) : 0);
    let L = duLive[key];
    if (!L) L = duLive[key] = { srv: sv, at: now, shown: sv };
    if (L.srv !== sv) { L.srv = sv; L.at = now; }
    if (!isTicking(uid)) { L.shown = Math.max(L.shown, sv); L.at = now; return L.shown; }
    L.shown = Math.max(L.shown, sv + (now - L.at) / 1000);
    return L.shown;
  }
  return saved;
}
const duLive = {};
function isTicking(uid) {
  const rm = roomRows.find(m => m.user_id === uid);
  return !!(rm && rm.is_studying && rm.last_active && Date.now() - new Date(rm.last_active).getTime() < 20000);
}

function leadOf(d) {
  if (d.duel_date > todayK()) return '';
  const a = duSecs(d, 'c'), b = duSecs(d, 'o');
  return a > b ? 'c' : b > a ? 'o' : '';
}

const duTime = (d, side) => d.duel_date > todayK() ? '--:--:--' : hms(duSecs(d, side));

function duelIds() {
  const t = todayK(), s = new Set();
  DU.forEach(d => {
    if (d.status === 'accepted' && d.duel_date === t && !isDuelFinished(d)) {
      s.add(d.challenger_id);
      s.add(d.opponent_id);
    }
  });
  return s;
}

function duelInfo(uid) {
  const t = todayK(), d = DU.find(x => x.status === 'accepted' && x.duel_date === t && !isDuelFinished(x) && (x.challenger_id === uid || x.opponent_id === uid));
  if (!d) return null;
  const l = leadOf(d);
  return { lead: (l === 'c' && d.challenger_id === uid) || (l === 'o' && d.opponent_id === uid) };
}

function duBadge(uid) {
  const di = duelInfo(uid);
  return di ? `<span class="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-rose-500/15 text-rose-300 whitespace-nowrap">${di.lead ? '🎖️ ' : ''}⚔️ In duel</span>` : '';
}

// --- top-bar helpers (dismiss X, winner check, which tab is open) ---
const duDis = () => LS('ev_duel_dis', []);
function duelDismiss(id) {
  const a = duDis();
  if (!a.includes(id)) { a.push(id); localStorage.setItem('ev_duel_dis', JSON.stringify(a.slice(-100))); }
  duSig = ''; duelsRender();
}
const duIWon = d => {
  const l = leadOf(d);
  return !!user && ((l === 'c' && d.challenger_id === user.id) || (l === 'o' && d.opponent_id === user.id));
};
const inRoomTab = () => !$('roomTab').classList.contains('hidden');

function duelRow(d, bar) {
  const t = todayK();
  const future = d.duel_date > t;
  const over = isDuelFinished(d);
  const lead = leadOf(d);
  const mine = duMine(d);
  const aSecs = duSecs(d, 'c'), bSecs = duSecs(d, 'o');
  const winName = lead === 'c' ? d.challenger_name : lead === 'o' ? d.opponent_name : '';
  const winSecs = lead === 'c' ? aSecs : lead === 'o' ? bSecs : 0;
  const st = (over && d.duel_date < t) ? yesterdaySettlement(d) : null;
  const hrsLeft = st ? ` · ${Math.max(1, Math.ceil(st.remainingMs / 3600e3))}h left` : '';

  const side = (s, name, id) => {
    const isWinner = over && lead === s;
    const isDraw = over && !lead;
    const badge = isWinner
      ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 shrink-0">WINNER</span>`
      : isDraw
      ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 shrink-0">DRAW</span>`
      : '';
    return `<div class="flex items-center justify-between gap-2 py-0.5 ${isWinner ? 'bg-amber-500/10 px-2 rounded-lg border border-amber-500/25' : ''}">
      <span class="flex items-center gap-1.5 min-w-0">
        <span class="truncate">${lead === s ? '🎖️ ' : ''}<b>${esc(name)}</b>${id === user.id ? ' (You)' : ''}</span>
        ${badge}
      </span>
      <span data-dt="${d.id}:${s}" class="font-mono shrink-0 ${isWinner || lead === s ? 'text-amber-300 font-semibold' : 'text-slate-400'}">${duTime(d, s)}</span>
    </div>`;
  };

  const tag = future ? `📅 Scheduled · ${fmtY(ymd(d.duel_date))}`
    : over ? (lead
      ? `🏁 Duel finished · Winner: ${esc(winName)} (${hms(winSecs)})${hrsLeft}`
      : `🏁 Duel finished · Draw (${hms(aSecs)})${hrsLeft}`)
    : '⚔️ In duel';

  return `<div class="rounded-xl border-2 ${mine && !over ? 'border-rose-500/60' : over ? 'border-amber-500/50' : 'border-slate-800'} bg-slate-950 p-2.5 text-xs space-y-1.5">
    <div class="flex items-center justify-between gap-2">
      <span class="text-[11px] font-semibold ${over ? 'text-amber-300' : 'text-rose-300'}">${tag}</span>
      ${mine && !over ? `<button onclick="duelDel('${d.id}')" class="text-slate-500 hover:text-red-400" title="Cancel duel"><i class="fa-solid fa-xmark"></i></button>` : ''}
      ${bar === true && over ? `<button onclick="duelDismiss('${d.id}')" class="text-slate-400 hover:text-white" title="Close"><i class="fa-solid fa-xmark"></i></button>` : ''}
    </div>
    ${side('c', d.challenger_name, d.challenger_id)}
    ${side('o', d.opponent_name, d.opponent_id)}
  </div>`;
}

const reqRow = d => `<div class="rounded-xl border-2 border-rose-500/50 bg-slate-950 p-2.5 text-xs flex items-center justify-between gap-2 flex-wrap"><span>⚔️ <b>${esc(d.challenger_name)}</b> challenged you · ${fmtY(ymd(d.duel_date))}</span>
  <span class="flex gap-2"><button onclick="duelAnswer('${d.id}',true)" class="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded-lg font-medium">Accept</button><button onclick="duelAnswer('${d.id}',false)" class="bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-lg">Decline</button></span></div>`;

const outRow = d => `<div class="rounded-xl border-2 border-slate-800 bg-slate-950 p-2.5 text-xs flex items-center justify-between gap-2"><span>You → <b>${esc(d.opponent_name)}</b> · ${fmtY(ymd(d.duel_date))} · waiting…</span>
  <button onclick="duelDel('${d.id}')" class="text-slate-400 hover:text-red-400" title="Cancel"><i class="fa-solid fa-xmark"></i></button></div>`;

function duelsRender() {
  if (!user) return;
  const t = todayK(), list = DU.filter(duShown);
  const room = inRoomTab(), dis = duDis();
  const sig = t + '|' + (room ? 1 : 0) + '|' + dis.length + '|' + list.map(d => [
    d.id,
    d.status,
    isDuelFinished(d) ? 1 : 0,
    leadOf(d),
    duSecs(d, 'c'),
    duSecs(d, 'o'),
    d.duel_date < t ? yesterdaySettlement(d).show : ''
  ].join(':')).join(',');

  if (sig !== duSig) {
    duSig = sig;
    const acc = list.filter(d => d.status === 'accepted');
    const inc = list.filter(d => d.status === 'pending' && d.opponent_id === user.id);
    const out = list.filter(d => d.status === 'pending' && d.challenger_id === user.id);
    const activeToday = acc.filter(d => d.duel_date === t && !isDuelFinished(d));
    const up = acc.filter(d => d.duel_date > t);
    const done = acc.filter(d => isDuelFinished(d));

    const sec = (title, arr, fn) => arr.length ? `<div class="text-[11px] font-semibold text-slate-400 pt-1">${title}</div>` + arr.map(x => fn(x)).join('') : '';
    // Top bar: requests only in Study Room tab; "in duel" bar only for the two duelists;
    // finished result: Study Room tab for both, other tabs only for the winner; X hides it.
    const bar =
      (room ? inc.map(reqRow).join('') : '') +
      activeToday.filter(duMine).map(d => duelRow(d, true)).join('') +
      done.filter(d => duMine(d) && !dis.includes(d.id) && (room || duIWon(d))).map(d => duelRow(d, true)).join('');
    $('duelBar').innerHTML = bar;
    $('duelBar').classList.toggle('hidden', !bar);
    $('duelList').innerHTML =
      sec('Requests for you', inc, reqRow) +
      sec('Sent', out, outRow) +
      sec('In duel today', activeToday, duelRow) +
      sec('Scheduled', up, duelRow) +
      sec('Duel finished', done, duelRow)
      || empty('fa-khanda', 'No duels yet. Choose a person and a day above, then press Send duel.');
    $('roomDuels').innerHTML = activeToday.length ? `<div class="text-[11px] font-semibold text-rose-300">⚔️ In duel</div>` + activeToday.map(x => duelRow(x)).join('') : '';
    renderRoom();
    renderLB();
  }

  document.querySelectorAll('[data-dt]').forEach(sp => {
    const [id, s] = sp.dataset.dt.split(':'), d = DU.find(x => x.id === id);
    if (d) {
      const v = duTime(d, s);
      if (sp.textContent !== v) sp.textContent = v;
    }
  });
}

async function duelsLoad(force) {
  if (!user || !navigator.onLine) return;
  if (duelBusy && !force) return;
  if (!await freshAuth()) return;
  duelBusy = true; duelLast = Date.now();
  try {
    const since = yesterdayK();
    const { data, error } = await sb.from('duels').select('*').gte('duel_date', since).order('created_at', { ascending: false }).limit(200);
    if (error) { console.error('duels', error); return; }
    const locMap = getLocalFinMap();
    DU = (data || []).map(d => {
      const lm = locMap[d.id];
      if (lm) {
        if (lm.c && !d.challenger_finished_at) d.challenger_finished_at = lm.c;
        if (lm.o && !d.opponent_finished_at) d.opponent_finished_at = lm.o;
      }
      return d;
    });
    for (const d of DU) {
      if (d.status === 'accepted' && duMine(d)) {
        const cFinStr = getFinMarker(d, 'c');
        const oFinStr = getFinMarker(d, 'o');
        const cFin = cFinStr && !isNaN(new Date(cFinStr).getTime()) ? new Date(cFinStr).getTime() : 0;
        const oFin = oFinStr && !isNaN(new Date(oFinStr).getTime()) ? new Date(oFinStr).getTime() : 0;
        if (cFin && oFin && !d.settled_at) {
          const setIso = new Date(Math.max(cFin, oFin)).toISOString();
          const { error: eUp } = await sb.from('duels').update({ settled_at: setIso }).eq('id', d.id);
          if (!eUp) d.settled_at = setIso;
        }
      }
    }
    const inc = DU.filter(d => d.status === 'pending' && d.opponent_id === user.id && d.duel_date >= todayK());
    if (duelSeen === null) duelSeen = new Set(inc.map(d => d.id));
    else inc.forEach(d => { if (!duelSeen.has(d.id)) { duelSeen.add(d.id); notify('EDUVEX', `${d.challenger_name} challenged you to a duel!`, 'ev-duel-' + d.id); } });
    duSig = ''; duelsRender();
    duelsPush();
    { const nowIn = duelIds().has(user.id); const ch = duelSyncFlag !== null && nowIn !== duelSyncFlag; duelSyncFlag = nowIn; if (ch && inRoom) syncRoom(); }
  } catch (e) { console.error('duels', e); }
  finally { duelBusy = false; }
}

async function duelsPush() {
  const t = todayK();
  for (const d of DU) {
    if (d.status !== 'accepted' || !duMine(d) || d.duel_date !== t) continue;
    const isC = d.challenger_id === user.id;
    const side = isC ? 'c' : 'o';
    if (getFinMarker(d, side)) {
      // Stale "finished" mark (e.g. set by an old auto-save with 0 seconds) while I am studying now: reopen my side.
      if (!(running || base > 0)) continue;
      const finCol = isC ? 'challenger_finished_at' : 'opponent_finished_at';
      try {
        const m = getLocalFinMap();
        if (m[d.id]) { delete m[d.id][side]; localStorage.setItem(localFinKey(), JSON.stringify(m)); }
      } catch (e) {}
      d[finCol] = null;
      if (d.finished_by) { d.finished_by = Object.assign({}, d.finished_by); delete d.finished_by[side]; }
      if (navigator.onLine) {
        const { error: eR } = await sb.from('duels').update({ [finCol]: null, settled_at: null }).eq('id', d.id);
        if (eR) console.error('duel reopen', eR);
        if (d.finished_by) await sb.from('duels').update({ finished_by: d.finished_by }).eq('id', d.id);
      }
      d.settled_at = null;
      if (getFinMarker(d, side)) continue;
    }
    const col = isC ? 'challenger_secs' : 'opponent_secs', v = Math.round(myStopSecs(d.duel_date));
    if (v === (+d[col] || 0) || duelPushed[d.id + col] === v) continue;
    duelPushed[d.id + col] = v;
    const { error } = await sb.from('duels').update({ [col]: v }).eq('id', d.id);
    if (error) { console.error('duel push', error); delete duelPushed[d.id + col]; if (!duelsPush.warned) { duelsPush.warned = 1; alert('Could not update your duel time: ' + error.message); } } else d[col] = v;
  }
}

async function duelsMarkFinished() {
  if (!user) return;
  const nowIso = new Date().toISOString();
  const tK = todayK();
  for (const d of DU) {
    if (d.status !== 'accepted' || !duMine(d)) continue;
    // A duel that has not started yet (tomorrow / day after) must NOT be
    // marked as finished when the player finishes today's stopwatch.
    if (d.duel_date > tK) continue;
    const isC = d.challenger_id === user.id;
    const side = isC ? 'c' : 'o';
    const otherSide = isC ? 'o' : 'c';
    const finCol = isC ? 'challenger_finished_at' : 'opponent_finished_at';
    const secCol = isC ? 'challenger_secs' : 'opponent_secs';
    const liveSecs = Math.round(myStopSecs(d.duel_date));
    const secs = Math.max(+d[secCol] || 0, liveSecs);
    const otherFin = getFinMarker(d, otherSide);
    const finVal = getFinMarker(d, side) || nowIso;

    setLocalFin(d.id, side, finVal);
    d[secCol] = secs;
    d[finCol] = finVal;
    d.finished_by = Object.assign({}, d.finished_by || {}, { [side]: finVal });
    if (otherFin && !d.settled_at) d.settled_at = nowIso;

    if (!navigator.onLine) continue;

    const { error: eSec } = await sb.from('duels').update({ [secCol]: secs }).eq('id', d.id);
    if (eSec) console.error('duel secs update', eSec);

    const finPatch = { [finCol]: finVal };
    if (otherFin && !d.settled_at) finPatch.settled_at = nowIso;
    const { error: eFin } = await sb.from('duels').update(finPatch).eq('id', d.id);

    if (eFin) {
      const mergedFb = Object.assign({}, d.finished_by || {}, { [side]: finVal });
      await sb.from('duels').update({ finished_by: mergedFb }).eq('id', d.id);
    }
  }
  duSig = ''; duelsRender();
  if (navigator.onLine) {
    await duelsLoad(true);
    duSig = ''; duelsRender();
  }
}

async function duelUsers(force) {
  if (!user || !navigator.onLine) return;
  const e = $('duelWho'); if (!e) return;
  let list = null;
  try { const c = JSON.parse(localStorage.getItem('ev_duel_users') || 'null'); if (!force && c && c.uid === user.id && Date.now() - c.at < 600000) list = c.list; } catch (x) {}
  if (!list) {
    const { data, error } = await sb.from('leaderboard').select('user_id,username,streak').neq('user_id', user.id).order('username').limit(500);
    if (error) return console.error('duel users', error);
    list = data || [];
    try { localStorage.setItem('ev_duel_users', JSON.stringify({ uid: user.id, at: Date.now(), list })); } catch (x) {}
  }
  duelUsersList = list;
  const v = e.value;
  e.innerHTML = '<option value="">Choose a person…</option>' + duelUsersList.map(u => `<option value="${esc(u.user_id)}">${esc(u.username)} · ${u.streak || 0}d</option>`).join('');
  if (v && [...e.options].some(o => o.value === v)) e.value = v;
}

function duelFillDays() {
  const e = $('duelDay'); if (!e) return; const v = e.value || '0';
  e.innerHTML = [0, 1, 2, 3].map(i => `<option value="${i}">${i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : 'In ' + i + ' days'} · ${fmt(addDays(logicalNow(), i))}</option>`).join('');
  e.value = v;
}

async function duelSend() {
  if (!user) return;
  if (!navigator.onLine) return alert('You need to be online to send a duel.');
  const whoEl = $('duelWho'), dayEl = $('duelDay');
  if (!whoEl || !dayEl) return alert('Duel form not ready.');
  const who = whoEl.value;
  if (!who) return alert('Choose a person first.');
  const u = duelUsersList.find(x => String(x.user_id) === String(who));
  const targetName = u ? u.username : (whoEl.selectedOptions[0] ? whoEl.selectedOptions[0].textContent.split(' · ')[0] : '');
  const date = toYMD(addDays(logicalNow(), +dayEl.value || 0));
  if (DU.some(d => (d.status === 'pending' || d.status === 'accepted') && d.duel_date === date && ((d.challenger_id === user.id && d.opponent_id === who) || (d.challenger_id === who && d.opponent_id === user.id))))
    return alert('You already have a duel with this person on that day.');
  const { error } = await sb.from('duels').insert({ challenger_id: user.id, challenger_name: uname(), opponent_id: who, opponent_name: targetName || 'Opponent', duel_date: date, status: 'pending' });
  if (error) return alert('Could not send the duel: ' + error.message);
  alert('Duel request sent to ' + (targetName || 'opponent') + '.');
  duelBusy = false;
  await duelsLoad(true);
}

async function duelAnswer(id, ok) {
  const d = DU.find(x => x.id === id); if (!d) return;
  if (!navigator.onLine) return alert('You need to be online.');
  if (ok && DU.some(x => x.status === 'accepted' && x.duel_date === d.duel_date && (x.challenger_id === d.challenger_id || x.opponent_id === d.challenger_id || x.challenger_id === d.opponent_id || x.opponent_id === d.opponent_id)))
    return alert('One of you already has a duel on that day. A person can be in one duel per day.');
  const { error } = await sb.from('duels').update({ status: ok ? 'accepted' : 'declined' }).eq('id', id);
  if (error) return alert('Error: ' + error.message);
  duelBusy = false;
  await duelsLoad(true);
}

async function duelDel(id) {
  const d = DU.find(x => x.id === id); if (!d) return;
  if (!confirm(d.status === 'accepted' ? 'Cancel this duel for both of you?' : 'Cancel this request?')) return;
  const { error } = await sb.from('duels').delete().eq('id', id);
  if (error) return alert('Error: ' + error.message);
  duelBusy = false;
  await duelsLoad(true);
}

// ---------- Room ----------
function loadRoomPrefs() {
  $('anon').checked = localStorage.getItem('ev_room_anon') !== '0';
  $('anonSub').checked = localStorage.getItem('ev_room_anon_sub') !== '0';
  $('anonCls').checked = localStorage.getItem('ev_room_anon_cls') !== '0';
}
function saveRoomPrefs() {
  localStorage.setItem('ev_room_anon', $('anon').checked ? '1' : '0');
  localStorage.setItem('ev_room_anon_sub', $('anonSub').checked ? '1' : '0');
  localStorage.setItem('ev_room_anon_cls', $('anonCls').checked ? '1' : '0');
  if (inRoom) syncRoom();
}
function todayClassText() {
  if ($('anonCls').checked) return '';
  const m = classMins(logicalNow());
  if (!m) return '';
  return `+ ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}’ class`;
}
function packSubject() {
  const sub = $('anonSub').checked ? '' : ($('swSubject').value === '__new' ? 'General Study' : $('swSubject').value);
  const cls = todayClassText();
  return cls ? `${sub}\x1f${cls}` : sub;
}
function unpackSubject(raw) {
  const [sub, cls] = String(raw || '').split('\x1f');
  return { sub: sub || '', cls: cls || '' };
}
async function manualJoin() {
  if (!running) return modal('timerOff', 1);
  if (!navigator.onLine) return alert('You cannot join the study room while offline.');
  roomLeft = false;
  inRoom = true;
  syncRoom();
}
async function manualLeave() {
  roomLeft = true;
  inRoom = false;
  if (user && navigator.onLine) await sb.from('room_members').delete().eq('user_id', user.id);
  syncRoom();
}
async function leaveRoom() {
  inRoom = false;
  if (user && navigator.onLine) await sb.from('room_members').delete().eq('user_id', user.id);
  syncRoom();
}
// ---- Study companions: a few client-side-only "bots" that are always studying in the room (nothing is sent to the server) ----
const BOTS_ON = true;      // set to false to remove them completely
const BOT_MARK = '';    // text shown before their names (empty = nothing)
const BOTS = [
  { n: 'boredom',   cyc: 4 * 3600 + 35 * 60, ph: 3100,  seg: 3300, st: 1,  subs: ['Biology', 'Chemistry', 'Biology', 'General Study'] },
  { n: 'duh',  cyc: 5 * 3600 + 50 * 60, ph: 9800,  seg: 4200, st: 2, subs: ['Mathematics', 'Physics', 'Mathematics', 'Chemistry'] },
  { n: 'nik8',  cyc: 3 * 3600 + 20 * 60, ph: 15400, seg: 2900, st: 5,  subs: ['Physics', 'Mathematics', 'General Study'] },
  { n: 'lube',   cyc: 6 * 3600 + 40 * 60, ph: 6100,  seg: 3700, st: 6, subs: ['Chemistry', 'Biology', 'Physics', 'Mathematics', 'General Study'] }
];
const botHash = a => { a = Math.imul(a ^ (a >>> 15), 2246822519) >>> 0; a = Math.imul(a ^ (a >>> 13), 3266489917) >>> 0; return (a ^ (a >>> 16)) >>> 0; };
function fakeRoom() {
  if (!BOTS_ON) return [];
  // time is cut into 40-minute slots; a hash decides which slots start a new "session" (about every 4 h on average,
  // from 40 min up to ~7 h), so every companion's study time looks random but is the same on every device
  const SL = 2400, now = Date.now(), iso = new Date(now).toISOString();
  return BOTS.map((b, i) => {
    const x = Math.floor(now / 1000) + b.ph, s = Math.floor(x / SL);
    let n = 0; while (n < 10 && botHash(i * 131 + (s - n) * 7 + 5) % 6 !== 0) n++;
    const e = n * SL + (x % SL), seg = Math.floor(e / b.seg);
    const sub = b.subs[botHash(i * 7919 + (s - n) * 104729 + seg * 1299709) % b.subs.length];
    return { user_id: 'bot-' + (i + 1), username: BOT_MARK + b.n, is_studying: true, live_seconds: e, current_subject: sub, last_active: iso, fakeStreak: b.st };
  });
}
let roomUpAt = 0, roomSelAt = 0;
async function syncRoom(auto) {
  if (!user || !navigator.onLine) return;
  // Saves Supabase data: the full member list is downloaded only while someone is LOOKING at the room
  // (room tab / focus mode) or has a live duel; otherwise only a small heartbeat is sent every 20 s.
  const dIds = duelIds(), duelNow = dIds.has(user.id);
  const viewing = focusActive || !$('roomTab').classList.contains('hidden');
  let doUp = true, doSel = viewing || duelNow;
  if (auto) {
    const t = Date.now();
    doUp = inRoom && t - roomUpAt >= (duelNow ? 4500 : 20000) - 400;
    doSel = doSel && t - roomSelAt >= (duelNow ? 4500 : 10000) - 400;
    if (!doUp && !doSel) return;
  }
  if (!await freshAuth()) return;
  if (inRoom && doUp) {
    roomUpAt = Date.now();
    const inDuel = duelIds().has(user.id);
    const row = {
      user_id: user.id,
      username: ($('anon').checked && !inDuel) ? 'Anonymous Member' : user.email.split('@')[0],
      is_studying: running && pState === 'study',
      live_seconds: base,
      current_subject: packSubject(),
      last_active: new Date().toISOString()
    };
    let { error } = await sb.from('room_members').upsert(row, { onConflict: 'user_id' });
    if (error && authErr(error) && await freshAuth(true)) {
      ({ error } = await sb.from('room_members').upsert({ ...row, user_id: user.id }, { onConflict: 'user_id' }));
    }
    if (error) {
      console.error('room', error);
      if (!authErr(error) && !syncRoom.warned) { syncRoom.warned = 1; alert('Could not join the study room: ' + error.message); }
    }
  }
  if (!doSel) return;
  roomSelAt = Date.now();
  let rq = sb.from('room_members').select('user_id,username,is_studying,live_seconds,current_subject,last_active').order('last_active', { ascending: false }).limit(40);
  if (!viewing) { const ids = [...dIds].filter(id => id !== user.id); if (!ids.length) return; rq = rq.in('user_id', ids); }
  const { data } = await rq;
  roomRows = (data || []).filter(m => !m.last_active || Date.now() - new Date(m.last_active) < (m.is_studying ? ROOM_STALE_STUDY : ROOM_STALE)); roomAt = Date.now();
  if (viewing) roomRows = roomRows.concat(fakeRoom());
  // people in today's duel are always shown by name (use the duel's names if their own row still says Anonymous)
  try { const tk = todayK(); roomRows.forEach(m => { if (m.username !== 'Anonymous Member') return; const d = (DU || []).find(x => x.status === 'accepted' && x.duel_date === tk && !isDuelFinished(x) && (x.challenger_id === m.user_id || x.opponent_id === m.user_id)); if (d) m.username = d.challenger_id === m.user_id ? d.challenger_name : d.opponent_name; }); } catch (e) {}
  renderRoom();
}
const hms = s => { s = Math.max(0, Math.floor(s)); const p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; };
function renderRoom() {
  if (!user) return;
  const el = Math.max(0, Math.min(10, (Date.now() - roomAt) / 1000));
  const secs = m => { if (m.user_id === user.id && (running || base > 0)) return base; const age = m.last_active ? (Date.now() - new Date(m.last_active).getTime()) / 1000 : 0; return (m.live_seconds || 0) + (m.is_studying ? (age > 20 ? Math.min(age, ROOM_STALE_STUDY / 1000) : el) : 0); };
  const ds = duelIds();
  const rowH = m => {
    const { sub, cls } = unpackSubject(m.current_subject);
    return `<div class="row"><div><i class="fa-solid fa-user-graduate text-blue-400 mr-1"></i> <b>${esc(m.username)}</b>${m.user_id === user.id ? ' (You)' : ''}${duBadge(m.user_id)}${sub ? `<span class="block text-[10px] text-slate-400">${esc(sub)}</span>` : ''}</div>
    <div class="text-right"><div class="font-mono text-sm" data-rt="${esc(m.user_id)}">${hms(secs(m))}</div>
    <div class="text-[10px]"><span class="px-1.5 py-0.5 rounded ${m.is_studying ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}">${m.is_studying ? 'Studying' : 'Resting'}</span>${cls ? ` <span class="text-emerald-400 font-mono">${esc(cls)}</span>` : ''}</div></div></div>`;
  };
  if (!$('roomTab').classList.contains('hidden')) {
    const A = roomRows.filter(m => ds.has(m.user_id)), B = roomRows.filter(m => !ds.has(m.user_id));
    const rlHtml = (A.length ? `<div class="text-[11px] font-semibold text-rose-300">⚔️ In duel</div>` + A.map(rowH).join('') + (B.length ? '<div class="border-t-2 border-dashed border-slate-800 my-2"></div>' : '') : '')
      + B.map(rowH).join('') || empty('fa-users', 'Nobody is studying right now. Start your timer to join the room.', "tab('timerTab')", 'Go to Timer');
    // rebuild the list only when something other than the clocks changed; otherwise just update the clock texts
    const rlSig = rlHtml.replace(/>\d+:\d\d:\d\d</g, '><'), rl = $('roomList');
    if (rl._sig !== rlSig) { rl._sig = rlSig; rl.innerHTML = rlHtml; }
    else rl.querySelectorAll('[data-rt]').forEach(e => { const m = roomRows.find(x => x.user_id === e.dataset.rt); if (m) { const tx = hms(secs(m)); if (e.textContent !== tx) e.textContent = tx; } });
  }
  if (focusActive) $('focusRoom').innerHTML = roomRows.map(m => { const di = duelInfo(m.user_id); return `<div class="flex justify-between items-center text-xs"><span class="truncate mr-2 text-slate-300">${di ? (di.lead ? '🎖️' : '') + '⚔️ ' : ''}${esc(m.username)}${m.user_id === user.id ? ' (You)' : ''}</span><span class="font-mono ${m.is_studying ? 'text-emerald-400' : 'text-slate-500'}">${hms(secs(m))}</span></div>`; }).join('') || '<p class="text-[11px] text-slate-500">No active members.</p>';
}

// ---------- Charts ----------
function initArchive() {
  let s = mStart(logicalNow());
  starts = [];
  for (let i = 0; i < 12; i++) { starts.push(s); s = mStart(addDays(s, -1)); }
  $('monthSel').innerHTML = starts.map((m, i) => { const p = pc(m); return `<option value="${i}">${MN()[p.m - 1]} ${p.y}</option>`; }).join('');
  const w0 = weekStart(logicalNow());
  $('weekSel').innerHTML = Array.from({ length: 16 }, (_, i) =>
    `<option value="${i}">${i === 0 ? 'This week' : i === 1 ? 'Last week' : 'Week of ' + fmt(addDays(w0, -7 * i))}</option>`).join('');
}
function dailySets(days, mode, showCl) {
  const by = {};
  D.sessions.forEach(s => { const k = dayKey(s.created_at); (by[k] = by[k] || []).push(s); });
  const day = days.map(d => by[toYMD(d)] || []);
  const hrs = ss => +(ss.reduce((a, s) => a + s.duration_minutes, 0) / 60).toFixed(2);
  const YEL = '#facc15', LEG = 'Manual entry (yellow border)';
  const sets = [];
  if (mode === 'stacked') {
    subjects.forEach(sub => [false, true].forEach(man => {
      const data = day.map(ss => hrs(ss.filter(s => s.subject === sub && (s.type === 'manual') === man)));
      if (data.some(x => x)) sets.push({ label: sub, data, backgroundColor: color(sub), borderRadius: 4, isManual: man,
        ...(man ? { borderColor: YEL, borderWidth: 3, borderSkipped: false } : {}) });
    }));
    if (sets.some(x => x.isManual)) sets.push({ label: LEG, data: days.map(() => 0), backgroundColor: 'transparent', borderColor: YEL, borderWidth: 3 });
  } else {
    const man = day.map(ss => ss.some(s => s.type === 'manual'));
    sets.push({ label: 'Total Hours', data: day.map(hrs), borderColor: ACC(), backgroundColor: `rgba(${ACCRGB()},.2)`, fill: true, tension: .2,
      pointBorderColor: man.map(m => m ? YEL : ACC()), pointBorderWidth: man.map(m => m ? 3 : 1), pointRadius: man.map(m => m ? 6 : 3) });
    if (man.some(Boolean)) sets.push({ label: LEG, data: [], borderColor: YEL, backgroundColor: 'transparent', borderWidth: 3 });
  }
  if (showCl) sets.push({ type: 'line', label: 'Classes', data: days.map(d => +(classMins(d) / 60).toFixed(2)),
    borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,.3)', tension: .2 });
  return sets;
}
function renderCharts() {
  if ($('chartsTab').classList.contains('hidden') || !starts.length) return;
  if (!oldLoaded && (addDays(weekStart(logicalNow()), -7 * +$('weekSel').value) < winStart() || starts[+$('monthSel').value] < winStart())) { oldLoaded = true; refresh(); return; }
  try { renderExamChart(); } catch (e) { console.error(e); } const mode = $('chartMode').value, showCl = $('layerClasses').checked, showGr = $('layerGrades').checked, st = mode === 'stacked';
  const yAxis = (extra = {}) => ({ stacked: st, beginAtZero: true, min: 0, max: 20, ticks: { stepSize: 1 }, title: { display: true, text: 'hours' }, ...extra });
  const legend = { labels: { boxWidth: 12, font: { size: 10 }, filter: (it, d) => {
    const ds = d.datasets[it.datasetIndex];
    return !ds.isManual || !d.datasets.some(o => !o.isManual && o.label === ds.label && o.type !== 'line');
  } } };

  const ws = addDays(weekStart(logicalNow()), -7 * +$('weekSel').value);
  const wdays = Array.from({ length: 7 }, (_, i) => addDays(ws, i));
  if (wChart) wChart.destroy();
  wChart = new Chart($('weeklyChart'), {
    type: st ? 'bar' : 'line',
    data: { labels: wdays.map(d => [(CAL === 'shamsi' ? DAYSF : DAYSE)[dayIdx(d)], fmt(d)]), datasets: dailySets(wdays, mode, showCl) },
    options: { responsive: true, maintainAspectRatio: false, scales: { x: { stacked: st }, y: yAxis() }, plugins: { legend } }
  });

  const ms = starts[+$('monthSel').value], me = mEnd(ms);
  $('monthRange').textContent = `${fmt(ms)} → ${fmt(addDays(me, -1))}`;
  const mdays = []; for (let d = new Date(ms); d < me; d = addDays(d, 1)) mdays.push(d);
  const msets = dailySets(mdays, mode, showCl);
  if (showGr) {
    const by = {};
    D.grades.forEach(g => (by[g.grade_date] = by[g.grade_date] || []).push(g.score / (g.max_score || 100) * 100));
    msets.push({ type: 'line', label: 'Exam Score (%)', yAxisID: 'y1', showLine: false, pointRadius: 6, pointStyle: 'rectRot', borderColor: '#f59e0b', backgroundColor: '#f59e0b',
      data: mdays.map(d => { const a = by[toYMD(d)]; return a ? +(a.reduce((x, y) => x + y) / a.length).toFixed(1) : null; }) });
  }
  if (mChart) mChart.destroy();
  mChart = new Chart($('monthlyChart'), {
    type: st ? 'bar' : 'line',
    data: { labels: mdays.map(d => pc(d).d), datasets: msets },
    options: { responsive: true, maintainAspectRatio: false,
      scales: { x: { stacked: st, title: { display: true, text: 'day of month' } }, y: yAxis(), y1: { display: showGr, position: 'right', min: 0, max: 100, ticks: { stepSize: 10 }, grid: { drawOnChartArea: false } } },
      plugins: { legend } }
  });
}

// ---------- Init ----------
window.evBooted = false;
function bootDone() {
  window.evBooted = true;
  if ($('app').classList.contains('hidden') && $('auth').classList.contains('hidden')) $('auth').classList.remove('hidden');
  const b = $('boot'); if (b) b.remove();
}
setTimeout(bootDone, 12000);
document.addEventListener('DOMContentLoaded', async () => {
 try {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  $('clDay').innerHTML = DAYS.map((n, i) => `<option value="${(i + 6) % 7}">${n}</option>`).join('');
  $('ceDay').innerHTML = $('clDay').innerHTML;
  $('goalType').value = goalType; $('goalIn').value = goalVal;
  $('goalType').onchange = () => { goalType = $('goalType').value; localStorage.setItem('ev_goal_type', goalType); renderGoal(); };
  ['manDate', 'gDate', 'tDate'].forEach(id => mkPicker(id, logicalNow())); mkPicker('exDate');
  mkPicker('repFrom', addDays(logicalNow(), -6), 3); mkPicker('repTo', logicalNow(), 3);
  $('tDate').addEventListener('change', renderTests);
  initArchive(); fillPeriods(); fillSubjects(); restoreTimer(); status(); calUI(); pushUI(); showTopic(); duelFillDays(); applyLbDrawer();
  window.addEventListener('online', () => { status(); refresh(); });
  window.addEventListener('offline', status);
  window.addEventListener('pageshow', () => autoSaveForgotten()); window.addEventListener('focus', () => autoSaveForgotten());
  ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, presenceTouch, { passive: true }));
  document.addEventListener('visibilitychange', async () => { if (document.hidden) { if (inRoom) syncRoom(); return; } if (!document.hidden) { await freshAuth(); if (running) tick(); if (inRoom) syncRoom(); duelsPush(); autoSaveForgotten(); checkUpdate(false); if (focusActive) wakeOn(); } });
  window.addEventListener('storage', e => { if ((e.key === 'ev_timer_done' || e.key === 'ev_timer_finished_at') && runId && (e.newValue === runId || isStale(runId))) abandon(); });
  checkUpdate(true);
  let session = null, slow = false;
  try {
    const r = await Promise.race([sb.auth.getSession(), new Promise(res => setTimeout(() => res(null), 5000))]);
    if (r === null) slow = true; else session = r.data && r.data.session;
  } catch (e) { console.error('getSession', e); slow = true; }
  if (!session && (slow || !navigator.onLine)) {
    const saved = LS('sb-kuescglkkpvsqqxnubww-auth-token', null);
    if (saved && (saved.user || (saved.currentSession && saved.currentSession.user))) session = { user: saved.user || saved.currentSession.user };
  }
  if (session) { user = session.user; onLogin(); }
  else $('auth').classList.remove('hidden');
 } catch (e) {
  console.error('init', e);
 } finally { bootDone(); }
});
</script>
<script src="eduvex-polish.js?v=4"></script>
<script src="eduvex-library.js?v=8"></script>
<script src="eduvex-hall.js?v=18"></script>


</body>
</html>
