/* EDUVEX - Language switch (English / فارسی) at the top of Settings. Load AFTER eduvex-library.js */
(function () {
  const KEY = 'ev_lang';
  let lang = localStorage.getItem(KEY) === 'fa' ? 'fa' : 'en';

  const FA = {
    'Loading…': 'در حال بارگذاری…', 'A new version is ready': 'نسخه جدید آماده است', 'Update': 'به‌روزرسانی',
    'Online': 'آنلاین', 'Offline': 'آفلاین', 'Add App': 'نصب اپ', 'Welcome to EDUVEX': 'به EDUVEX خوش آمدی',
    'Save your username and password somewhere safe. There is NO password recovery!': 'نام کاربری و رمزت را جایی امن ذخیره کن. بازیابی رمز وجود ندارد!',
    'Username': 'نام کاربری', 'Password (min 6 characters)': 'رمز عبور (حداقل ۶ حرف)', 'Sign In': 'ورود', 'Sign Up': 'ثبت‌نام',
    'Daily Goal:': 'هدف روزانه:', 'Weekly Goal:': 'هدف هفتگی:', 'hrs': 'ساعت', 'Save Goal': 'ذخیره هدف', 'days': 'روز',
    'Stopwatch on another device': 'کرنومتر روی دستگاه دیگر', 'Pause': 'توقف', 'Resume': 'ادامه', 'Finish': 'پایان',
    'Timer & Study': 'تایمر و مطالعه', 'Exams & Classes': 'امتحان‌ها و کلاس‌ها', 'Tests': 'تست‌ها', 'Study Room': 'اتاق مطالعه',
    'Charts & Grades': 'نمودار و نمرات', 'To-Do': 'کارها', 'More': 'بیشتر',
    'General Study Timer': 'کرنومتر مطالعه', 'Pomodoro': 'پومودورو', 'Study (min)': 'مطالعه (دقیقه)', 'Rest (min)': 'استراحت (دقیقه)',
    'Subject': 'درس', 'Topic (optional)': 'مبحث (اختیاری)', 'Set': 'ثبت', 'No topic set': 'مبحثی ثبت نشده', 'Ready': 'آماده',
    'Start': 'شروع', 'Finish & Save': 'پایان و ذخیره', 'Manual Time Entry': 'ثبت دستی زمان', 'Duration (minutes)': 'مدت (دقیقه)',
    'Short explanation / Reason': 'توضیح کوتاه / دلیل', 'Date': 'تاریخ', 'Save Entry': 'ذخیره', 'Saved Study Logs': 'سوابق مطالعه',
    'New subject name': 'نام درس جدید', 'e.g. studied offline at library': 'مثلاً در کتابخانه مطالعه کردم', '+ Add New Subject': '+ افزودن درس جدید',
    'Paused': 'متوقف', 'Studying...': 'در حال مطالعه...', 'Resting...': 'در حال استراحت...', 'Running on your other device': 'در حال اجرا روی دستگاه دیگر',
    'Paused on your other device': 'متوقف روی دستگاه دیگر', 'Finished & Saved!': 'ذخیره شد!',
    'Manual entry ( not by stop watch )': 'ثبت دستی (نه با کرنومتر)', 'Stopwatch': 'کرنومتر',
    'Exam Countdown': 'شمارش معکوس امتحان', 'Exam title': 'عنوان امتحان', 'Topics': 'مباحث', 'Add Exam': 'افزودن امتحان',
    'Weekly Classes': 'کلاس‌های هفتگی', 'Class title': 'عنوان کلاس', 'Duration in minutes': 'مدت به دقیقه', 'Starts from': 'شروع از',
    'This week': 'این هفته', 'Next week': 'هفته بعد', 'Add Class': 'افزودن کلاس', 'days left': 'روز مانده', 'day left': 'روز مانده', 'today': 'امروز', 'passed': 'گذشته',
    'Practice Tests': 'تست‌های تمرینی', 'Day': 'روز', 'Save tests': 'ذخیره تست‌ها', 'Tests chart': 'نمودار تست‌ها',
    'Daily (by subject)': 'روزانه (بر اساس درس)', 'Weekly (day by day)': 'هفتگی (روز به روز)',
    'Shared Live Study Room': 'اتاق مطالعه زنده', 'You automatically join the room when starting your timer.': 'با شروع کرنومتر خودکار وارد اتاق می‌شوی.',
    'Anonymous Name': 'نام ناشناس', 'Hide Subject': 'پنهان کردن درس', 'Hide Class Time': 'پنهان کردن زمان کلاس',
    'Join Room': 'ورود به اتاق', 'Leave Room': 'خروج از اتاق', 'Active Members': 'اعضای فعال', 'Refresh': 'تازه‌سازی',
    'Leaderboard (by streak)': 'جدول برترین‌ها (بر اساس استریک)', '⚔️ Duel': '⚔️ دوئل', 'Choose a person…': 'یک نفر را انتخاب کن…', 'Send duel': 'ارسال دوئل',
    'Studying': 'در حال مطالعه', 'Resting': 'استراحت', '⚔️ In duel': '⚔️ در دوئل', '🎖️ ⚔️ In duel': '🎖️ ⚔️ در دوئل', '(You)': '(تو)',
    'Nobody is studying right now. Start your timer to join the room.': 'الان کسی درس نمی‌خواند. کرنومتر را شروع کن تا وارد اتاق شوی.',
    'Go to Timer': 'برو به کرنومتر', 'Requests for you': 'درخواست‌ها برای تو', 'Sent': 'ارسال‌شده', 'In duel today': 'دوئل‌های امروز',
    'Scheduled': 'برنامه‌ریزی‌شده', 'Duel finished': 'دوئل‌های تمام‌شده', 'Accept': 'قبول', 'Decline': 'رد',
    'Review Archive:': 'آرشیو:', 'Log Exam Score': 'ثبت نمره امتحان', 'Score': 'نمره', 'Max score': 'نمره کل', 'Save Grade': 'ذخیره نمره',
    'Stacked (by subject)': 'انباشته (بر اساس درس)', 'Total hours line': 'خط مجموع ساعت', 'Classes layer': 'لایه کلاس‌ها', 'Grades overlay': 'لایه نمرات',
    'Weekly (Saturday to Friday)': 'هفتگی (شنبه تا جمعه)', 'Monthly (day by day) & grades': 'ماهانه (روزبه‌روز) و نمرات',
    'To-Do List (today)': 'کارهای امروز', 'Add a task': 'یک کار اضافه کن',
    'Download summary (PDF)': 'دانلود خلاصه (PDF)', 'Summary type': 'نوع خلاصه', 'Daily': 'روزانه', 'Weekly': 'هفتگی', 'Monthly': 'ماهانه',
    'Certain period': 'بازه دلخواه', 'Period': 'بازه', 'Include classes in hours and charts': 'احتساب کلاس‌ها در ساعت‌ها و نمودارها', 'Preview summary': 'پیش‌نمایش خلاصه',
    'Contact me': 'ارتباط با من', 'for rating / recommendations / troubles (bugs)': 'برای امتیاز / پیشنهاد / مشکلات (باگ)',
    'Rating': 'امتیاز', 'Recommendations': 'پیشنهادها', 'Bugs': 'باگ‌ها', 'Open the form': 'باز کردن فرم',
    'Settings': 'تنظیمات', 'Language': 'زبان', 'Theme': 'تم', 'Calendar type (all dates on the site)': 'نوع تقویم (همه تاریخ‌ها)', 'Shamsi': 'شمسی', 'Gregorian': 'میلادی',
    'Subjects (stopwatch, manual entries, classes)': 'درس‌ها (کرنومتر، ثبت دستی، کلاس‌ها)', 'Add a new subject': 'درس جدید اضافه کن',
    'Stopwatch reminders': 'یادآور کرنومتر', 'Send test notification': 'ارسال اعلان آزمایشی', 'Change password': 'تغییر رمز',
    'Current password': 'رمز فعلی', 'New password (min 6 characters)': 'رمز جدید (حداقل ۶ حرف)', 'Logout': 'خروج از حساب',
    'Reminders: ON (tap to turn off)': 'یادآور: روشن (برای خاموش کردن بزن)', 'Reminders: OFF (tap to turn on)': 'یادآور: خاموش (برای روشن کردن بزن)',
    'Made by': 'ساخته‌شده توسط', 'Save & Reset Timer?': 'ذخیره و ریست کرنومتر؟',
    'Your time will be saved to your logs and the stopwatch will reset.': 'زمانت ذخیره می‌شود و کرنومتر ریست می‌شود.',
    'Cancel': 'انصراف', 'Yes, Save': 'بله، ذخیره کن', 'Timer is stopped': 'کرنومتر متوقف است', 'Are you still studying?': 'هنوز درس می‌خوانی؟',
    'Yes, I am still studying': 'بله، هنوز درس می‌خوانم', 'Stopwatch paused': 'کرنومتر متوقف شد', 'OK': 'باشه', 'Got it!': 'فهمیدم!', 'Continue': 'ادامه',
    'Exit focus mode': 'خروج از حالت تمرکز', 'Hide seconds': 'مخفی کردن ثانیه', 'Show seconds': 'نمایش ثانیه',
    'Hide study room': 'مخفی کردن اتاق مطالعه', 'Show study room': 'نمایش اتاق مطالعه',
    'day streak': 'روز استریک', 'Day off (rest day)': 'روز استراحت', 'No day off': 'بدون روز استراحت',
    'Turn on reminders?': 'یادآور روشن شود؟', 'No, thanks': 'نه، ممنون', 'Turn on': 'روشن کن', 'Next': 'بعدی', 'Back': 'قبلی', 'Skip': 'رد کردن'
  };
  const MSG = {
    'Enter the minutes': 'تعداد دقیقه را وارد کن', 'Enter the class title': 'عنوان کلاس را وارد کن', 'Enter the exam title': 'عنوان امتحان را وارد کن',
    'Choose a person first.': 'اول یک نفر را انتخاب کن.', 'You need to be online.': 'باید آنلاین باشی.', 'Delete this item?': 'این مورد حذف شود؟',
    'Enter a valid number of hours': 'یک عدد معتبر برای ساعت وارد کن', 'Enter a valid title and score': 'عنوان و نمره معتبر وارد کن'
  };
  ['alert', 'confirm'].forEach(k => { const o = window[k].bind(window); window[k] = m => o(lang === 'fa' && MSG[m] ? MSG[m] : m); });

  const norm = s => s.trim().replace(/\s+/g, ' ');
  const ATTRS = ['placeholder', 'title'];

  function trText(n, toFa) {
    const v = n.nodeValue;
    if (toFa) {
      if (n._fa !== undefined && v === n._fa) return;
      if (!v || !v.trim()) return;
      const t = FA[norm(v)];
      if (!t) return;
      n._en = v; n.nodeValue = v.match(/^\s*/)[0] + t + v.match(/\s*$/)[0]; n._fa = n.nodeValue;
    } else if (n._fa !== undefined && v === n._fa) { n.nodeValue = n._en; n._fa = undefined; }
  }
  function trAttrs(el, toFa) {
    ATTRS.forEach(a => {
      const v = el.getAttribute && el.getAttribute(a); if (!v) return;
      el._a = el._a || {};
      const s = el._a[a];
      if (toFa) {
        if (s && v === s.fa) return;
        const t = FA[norm(v)]; if (!t) return;
        el._a[a] = { en: v, fa: t }; el.setAttribute(a, t);
      } else if (s && v === s.fa) { el.setAttribute(a, s.en); el._a[a] = null; }
    });
  }
  function walk(root, toFa) {
    if (!root) return;
    if (root.nodeType === 3) return trText(root, toFa);
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(root.tagName)) return;
    trAttrs(root, toFa);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.nodeType === 1 && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? trText(n, toFa) : trAttrs(n, toFa);
  }

  const mo = new MutationObserver(recs => {
    if (lang !== 'fa') return;
    mo.disconnect();
    recs.forEach(r => r.addedNodes.forEach(n => walk(n, true)));
    mo.observe(document.body, { childList: true, subtree: true });
  });

  const st = document.createElement('style');
  st.textContent = `
html.ev-fa body{font-family:Vazirmatn,Tahoma,system-ui,sans-serif}
html.ev-fa .font-mono,html.ev-fa #focusClock,html.ev-fa input[type=number]{direction:ltr;unicode-bidi:isolate}
.lg-b{padding:6px 14px;border-radius:8px;font-size:12px;font-weight:600;background:#1e293b;color:#cbd5e1}
.lg-b.on{background:var(--a6,#2563eb);color:#fff}`;
  document.head.appendChild(st);

  function setLang(l) {
    lang = l; localStorage.setItem(KEY, l);
    const h = document.documentElement;
    h.lang = l; h.dir = l === 'fa' ? 'rtl' : 'ltr'; h.classList.toggle('ev-fa', l === 'fa');
    if (l === 'fa' && !document.getElementById('ev-vazir')) {
      const k = document.createElement('link'); k.id = 'ev-vazir'; k.rel = 'stylesheet';
      k.href = 'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700&display=swap'; document.head.appendChild(k);
    }
    mo.disconnect(); walk(document.body, l === 'fa'); mo.observe(document.body, { childList: true, subtree: true });
    const a = document.getElementById('lgEn'), b = document.getElementById('lgFa');
    if (a && b) { a.classList.toggle('on', l === 'en'); b.classList.toggle('on', l === 'fa'); }
  }
  window.setAppLang = setLang;

  // language row at the top of Settings
  const card = document.querySelector('#settings .card'), h3 = card && card.querySelector('h3');
  if (h3 && !document.getElementById('lgEn')) {
    const row = document.createElement('div'); row.className = 'flex items-center gap-3';
    row.innerHTML = '<span class="text-xs font-semibold text-slate-300">Language</span><div class="flex gap-2"><button id="lgEn" class="lg-b" onclick="setAppLang(\'en\')">English</button><button id="lgFa" class="lg-b" onclick="setAppLang(\'fa\')">فارسی</button></div>';
    h3.insertAdjacentElement('afterend', row);
  }
  setLang(lang);
})();
