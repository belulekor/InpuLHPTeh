# Input LHP Pabrik (PWA — GitHub Pages)

Wrapper Progressive Web App (PWA) untuk aplikasi **Form Input Harian LHP v2** (Google Apps Script).

## Struktur File
- `index.html` — Halaman utama PWA yang memuat Google Apps Script Web App dalam iframe layar penuh sambil mengirimkan parameter `?o=<origin>` sesuai validasi `doGet(e)` di Apps Script.
- `manifest.webmanifest` — Konfigurasi Web App Manifest agar dapat diinstal di Android, iOS, maupun Desktop.
- `sw.js` — Service Worker untuk caching aset aplikasi dan penanganan mode offline.
- `offline.html` — Halaman pemberitahuan saat perangkat kehilangan koneksi internet.
- `404.html` — Fallback pengalihan otomatis di GitHub Pages.
- `.nojekyll` — Menonaktifkan pemrosesan Jekyll di GitHub Pages.
- `icons/` — Paket ikon PWA (`icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`) bertema *simple nature in industrial minimalist*.

## Cara Upload & Deploy ke GitHub Pages
1. Buka file `index.html`, lalu ganti nilai `GAS_WEB_APP_URL` dengan URL Web App (`/exec`) dari hasil deploy Google Apps Script Anda.
2. Upload seluruh isi folder ini ke repositori GitHub Anda (misalnya `belulekor.github.io` atau repositori proyek baru).
3. Buka **Settings > Pages** di repositori GitHub, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Pastikan domain GitHub Pages Anda (contoh: `https://belulekor.github.io`) sudah terdaftar pada pengaturan **IFRAME_ORIGINS** di menu Admin aplikasi LHP.
5. Buka URL GitHub Pages di browser HP/PC, lalu pilih **Install App / Tambahkan ke Layar Utama**.


## Catatan
- Warna status bar/theme-color mengikuti tema aplikasi di dalam iframe (aplikasi GAS mengirim `postMessage` berisi warna latar); warna terakhir disimpan di localStorage.
- Warna bilah navigasi HP (tombol Back/Home/Recent) tidak bisa diubah dari halaman; Android mengambilnya dari `theme_color` di `manifest.webmanifest`, jadi dibuat hijau tetap `#1C5D3C` (sama dengan aplikasi LHP). Setelah mengubah manifest, aplikasi harus dihapus lalu dipasang ulang dari Chrome.
- Nama di layar HP berasal dari `manifest.webmanifest` (`name`/`short_name` = Input LHP Pabrik). Pada aplikasi yang sudah terpasang, hapus lalu pasang ulang agar nama baru terbaca.

## Berdampingan dengan aplikasi LHP Pabrik Teh (satu domain github.io)
- `manifest.webmanifest` memakai `id` sendiri (`input-lhp-pabrik`). Sebelumnya `id: "./"` sama dengan aplikasi LHP sehingga Chrome menganggap keduanya satu aplikasi.
- `sw.js` memakai cache berawalan `input-lhp-` dan hanya membuka cache miliknya sendiri. Jangan memakai `caches.match(...)` tanpa `caches.open(...)` karena itu mencari di semua cache satu domain, termasuk milik aplikasi LHP.
- Warna baris judul jendela di laptop dibuat hijau tua tetap (`#0B1A12`); di HP bilah status tetap mengikuti tema terang/gelap.
