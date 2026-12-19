/* Service worker cangkang PWA "Input LHP Pabrik".
   Hanya menyimpan cangkang (halaman ini, manifest, ikon). Data aplikasi Apps Script TIDAK disimpan.
   PENTING: aplikasi ini dan aplikasi LHP Pabrik Teh berada di satu domain github.io, sehingga
   penyimpanan cache (CacheStorage) dipakai bersama. Karena itu:
   - nama cache memakai awalan sendiri ("input-lhp-"), dan hanya cache berawalan itu yang boleh dihapus;
   - pencarian cache selalu lewat caches.open(CACHE) agar tidak pernah mengambil berkas aplikasi LHP.
   Setiap kali berkas cangkang diubah, NAIKKAN angka versi agar pengguna menerima pembaruan. */
const AWALAN = 'input-lhp-';
const CACHE = AWALAN + 'v10';
const SHELL = ['./', './index.html', './manifest.webmanifest', './offline.html',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.indexOf(AWALAN) === 0 && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                 // Apps Script / Google: langsung ke jaringan
  if (url.pathname.indexOf(new URL(self.registration.scope).pathname) !== 0) return;   // di luar folder aplikasi ini: jangan disentuh

  if (req.mode === 'navigate') {                                   // halaman: jaringan dulu, cadangan dari cache sendiri
    e.respondWith(
      fetch(req).then((res) => {
        const salin = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', salin));
        return res;
      }).catch(() => caches.open(CACHE).then((c) => c.match('./index.html').then((x) => x || c.match('./offline.html'))))
    );
    return;
  }
  e.respondWith(                                                   // ikon & manifest: cache sendiri dulu
    caches.open(CACHE).then((c) => c.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200) c.put(req, res.clone());
        return res;
      }).catch(() => cached);
      return cached || net;
    }))
  );
});
