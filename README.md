# ANGKOT RUSH

Game simulasi pixel art untuk mengatur **jumlah angkot** dan **waktu ngetem** berdasarkan teori antrean
(Discrete-Event Simulation). Proyek UAS Logika Pemrograman - Teknik Industri.

## Teknologi
Node.js, Express, EJS + express-ejs-layouts, Sequelize ORM, SQLite, HTML/CSS, JavaScript tanpa framework.

## Cara instalasi dan menjalankan
Butuh Node.js (versi LTS). Buka terminal di folder proyek ini.

Windows PowerShell (jika `npm` ditolak karena Execution Policy, pakai `npm.cmd`):

    npm.cmd install
    node app.js

Lalu buka http://localhost:3000 di browser. Database `database/angkot-rush.sqlite` dibuat otomatis saat pertama jalan.
Hentikan server dengan `Ctrl + C`.

Uji logika inti tanpa tampilan (harus 17 dari 17 lulus):

    node public/js/angkot-core.js

## Cara bermain
1. Di Beranda isi nama pemain dan pilih level, lalu klik **Mulai Main**.
2. Atur jumlah angkot (1-10) dan waktu ngetem (10-300 detik), lalu **Start**. Ada Pause, Resume, Reset, dan kecepatan simulasi.
3. Setelah 1 jam simulasi selesai, muncul skor, rating, evaluasi, dan saran. Hasil otomatis tersimpan.
4. Lihat **Riwayat** untuk daftar pemain (ubah nama / hapus) dan riwayat permainan.

## Struktur folder
    app.js                      server Express, middleware, penangan error
    config/database.js          koneksi Sequelize -> SQLite
    models/                     Player.js, GameSession.js, index.js (relasi)
    services/                   playerService.js, sessionService.js, levelService.js, errors.js
    controllers/                pageController.js, playerController.js, sessionController.js, helpers.js
    routes/index.js             daftar alamat (route)
    views/                      layouts/layout.ejs, home, game, results, riwayat, 404, error (EJS)
    public/js/angkot-core.js    inti simulasi (OOP, rumus, skor, advisor) - jalan di Node dan browser
    public/js/game.js           tampilan pixel art (canvas) dan kontrol game
    public/css/                 style.css, game.css
    database/                   file SQLite (otomatis, tidak ikut Git)

## Pemenuhan syarat brief
| Syarat | Lokasi |
|---|---|
| OOP, minimal 2 class, inheritance, polymorphism | `TransportVehicle` -> `Angkot` (override `getBiayaPerjalanan`), `SimulationEngine` di `angkot-core.js`; model `Player`, `GameSession`; `ValidasiError` |
| Algoritma matematis | Discrete-Event Simulation, proses Poisson (selang eksponensial), Wq, Lq, keterisian, biaya, skor berbobot ternormalisasi |
| Promise / async-await (>= 2 proses) | Semua query di `services/*.js`, `initDatabase()` di `models/index.js`, `Promise.all` di `pageController.riwayat`, `fetch` di `game.js` |
| EJS (>= 3 halaman + layout) | `views/home.ejs` (form input), `game.ejs`, `results.ejs`, `riwayat.ejs`, `layouts/layout.ejs` |
| Sequelize (2 tabel relasi + CRUD lengkap) | `Players` 1 - N `GameSessions`; CRUD penuh untuk `Player` |

## Relasi database (ERD ringkas)
    Players (id PK, nama UNIQUE, createdAt, updatedAt)
        1 ---- N
    GameSessions (id PK, playerId FK -> Players.id, levelId, jumlahAngkot, waktuNgetem, seed,
                  datang, terlayani, menunggu, wq, lq, keterisian, biaya, perjalanan,
                  skor, rating, ringkasan, evaluasi, detail, createdAt, updatedAt)

## Catatan keamanan data
Browser hanya mengirim pengaturan (level, angkot, ngetem, seed). Server menjalankan ulang simulasi dengan
`angkot-core.js` dan menyimpan hasilnya, sehingga skor tidak bisa dipalsukan lewat browser.

## Strategy Advisor
Saran perbaikan dibuat dengan aturan if-else sederhana (rule-based), bukan AI generatif.
