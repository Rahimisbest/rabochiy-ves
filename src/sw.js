// Service worker — «помощник» браузера, который сохраняет приложение на телефоне,
// чтобы оно открывалось без интернета (в зале часто плохая связь).
// Сборка подставляет сюда версию и список файлов.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const APP = 'app-' + VERSION;
const FONTS = 'fonts';

// Установка: скачать и сохранить все файлы приложения
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(APP).then((c) => c.addAll(FILES)));
});

// Приложение просит обновиться (кнопка «Обновить»)
self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting') self.skipWaiting();
});

// Новая версия заработала: удалить старые копии
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('app-') && k !== APP).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Шрифты Google: берём сохранённые, в фоне обновляем
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Открытие страницы: всегда наша сохранённая index.html
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then((hit) => hit || fetch(req)));
    return;
  }

  // Остальные файлы: сначала из сохранённых, иначе из сети
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
