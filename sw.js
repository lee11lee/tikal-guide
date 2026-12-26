// Alles liegt im Cache und wird zuerst von dort geladen: Die App startet ohne Netz und auch bei schlechtem Empfang sofort.
// Die Versionsnummer zählt tools/version.py hoch.
const NAME = 'tikal-v3';
self.addEventListener('install', e => e.waitUntil((async () => {
  const { dateien } = await (await fetch('dateien.json', { cache: 'reload' })).json();
  const c = await caches.open(NAME);
  await c.addAll(dateien.map(d => new Request(d, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('tikal-') && k !== NAME) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.cache === 'no-store') return; // Versionsprüfung geht immer direkt ins Netz
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(NAME);
    const da = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('index.html'));
    return da || fetch(e.request);
  })());
});
