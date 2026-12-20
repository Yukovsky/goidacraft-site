// Очищающий воркер зимнего сезона.
// Прежний сайт регистрировал этот файл и хранил картинки «навсегда» (cache-first).
// Новый сайт воркер не регистрирует. Браузеры, где старый воркер ещё стоит, при следующей проверке
// получат эту версию: она удаляет кэши goidacraft-*, перестаёт перехватывать запросы и снимает себя.
// Страницы не перезагружаются принудительно: HTML и раньше шёл из сети.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('goidacraft-')).map((key) => caches.delete(key))))
      .catch(() => {})
      .then(() => self.registration.unregister())
      .catch(() => {})
  );
});
