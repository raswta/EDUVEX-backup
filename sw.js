// sw.js - EDUVEX: notifications, offline support
const CACHE = 'eduvex-v14';   // own files: bump this on every release
const CDN = 'eduvex-cdn';       // libraries from other sites (tailwind, supabase, charts, fonts): NEVER deleted on a release, so updates stay fast   // bumped: older caches may hold saved error answers (403/404) for the detector files

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(c => Promise.all(
    ['angry', 'calm', 'spark', 'black', 'red'].map(n => c.add('streak/' + n + '.png').catch(() => {}))
  )));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = await caches.open(CDN), ks = await caches.keys();
    for (const k of ks) {
      if (k === CACHE || k === CDN) continue;
      try {   // rescue saved library files from the old cache before it is deleted
        const old = await caches.open(k);
        for (const q of await old.keys()) if (new URL(q.url).origin !== location.origin && !(await keep.match(q))) { const r = await old.match(q); if (r && r.status === 200) await keep.put(q, r); }
      } catch (e) {}
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const r = event.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.endsWith('supabase.co')) return;

  // Other websites (fonts, CDN libraries): use the saved copy, otherwise fetch and save
  if (u.origin !== location.origin) {
    event.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
      if (res && res.status === 200) { const c = res.clone(); caches.open(CDN).then(x => x.put(r, c)).catch(() => {}); }   // only good answers are saved, never a 403 / 404 / error page
      return res;
    })));
    return;
  }

  // Images: show the saved copy instantly, refresh it in the background
  if (/\.(png|jpe?g|webp|svg)$/i.test(u.pathname)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(r).then(hit => {
      const net = fetch(r).then(res => { if (res.ok) cache.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }

  // Pages and scripts: network first, but use the saved copy if the network takes more than 2.5 seconds
  const net = fetch(r, { cache: 'no-cache' }).then(res => {
    if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)).catch(() => {}); }
    return res;
  });
  event.waitUntil(net.catch(() => {}));
  event.respondWith(caches.match(r).then(hit => {
    if (!hit) return net.catch(() => caches.match(r));
    return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 2500))]);
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});

// Reminders sent from the server (work even when the app is closed)
self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) {}
  event.waitUntil(self.registration.showNotification(d.title || 'EDUVEX', {
    body: d.body || 'Your stopwatch is still running.',
    icon: 'icon.png',
    badge: 'icon.png',
    tag: d.tag || 'eduvex-alert'
  }));
});

// Handle incoming notification requests from index.html
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'START_STOPWATCH_NOTIFICATION') {
    const subject = event.data.subject || 'Study Session';
    self.registration.showNotification('EDUVEX - Session in Progress', {
      body: `Currently studying: ${subject}. Keep focusing!`,
      icon: 'icon.png',
      badge: 'icon.png',
      tag: 'eduvex-stopwatch',
      renotify: true,
      requireInteraction: true
    });
  } else if (event.data && event.data.type === 'STOP_STOPWATCH_NOTIFICATION') {
    self.registration.getNotifications({ tag: 'eduvex-stopwatch' }).then((notifications) => {
      notifications.forEach((notification) => notification.close());
    });
  }
});
