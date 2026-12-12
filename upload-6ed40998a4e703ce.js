// خدمة بسيطة: بتخلي الصفحة قابلة للتثبيت وتفتح بسرعة. التسجيل نفسه لازم نت.
const C = 'alb-v10';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'upload-41a549e2d55fbdb0.png', 'upload-10370ecfba927650.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;               // طلبات جوجل تعدي على طول
  e.respondWith(fetch(e.request).then(r => {               // النت الأول، ولو مفيش نت من الكاش
    const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
