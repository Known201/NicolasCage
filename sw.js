/** 화면 파일을 아이폰에 담아 두어 인터넷이 없어도 열립니다. 화면 파일 말고는 아무것도 다루지 않습니다. */
const VERSION = 'a2e5e46c'; // make.py가 파일 내용으로 만든 값을 넣습니다
const FILES = ['', 'app.css', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'js/app.js', 'js/i18n.js', 'js/main.js', 'js/name.js', 'js/parse.js', 'js/phone.js', 'js/sheet.js', 'js/store.js', 'js/util.js', 'js/views.js'];
const CACHE = `nicolascage-${VERSION}`;
const ROOT = new URL('./', location.href).href;

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((f) => new Request(ROOT + f, { cache: 'reload' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('nicolascage-') && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const path = e.request.url.split(/[?#]/)[0].slice(ROOT.length);
  if (e.request.method !== 'GET' || !e.request.url.startsWith(ROOT) || !FILES.includes(path === 'index.html' ? '' : path)) return;
  e.respondWith((async () => (await (await caches.open(CACHE)).match(ROOT + (path === 'index.html' ? '' : path))) || fetch(e.request))());
});
