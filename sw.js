// 새로 올릴 때마다 V 를 바꾸면 휴대폰이 새 버전을 받습니다. 인터넷이 되면 늘 새 파일을 먼저 받습니다.
const V = 'ryokan-1', F = ['./', 'index.html', 'story.js', 'art.js', 'game.js', 'galmuri11.woff2', 'galmuri9.woff2', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ryokan-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(q => q.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
