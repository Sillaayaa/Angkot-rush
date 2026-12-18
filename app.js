// angkot-rush/app.js
// Titik masuk server Express.
const path = require('path');
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const routes = require('./routes');
const { initDatabase } = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS + layout
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/layout');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Fungsi bantu yang bisa dipakai di semua file .ejs
app.locals.fmtTanggal = function (d) {
  return new Date(d).toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};
app.locals.rupiah = function (x) {
  return 'Rp ' + Math.round(x).toLocaleString('id-ID');
};

// Pesan sementara (?pesan=...&jenis=ok|salah) yang ditampilkan di layout
app.use(function (req, res, next) {
  res.locals.pesan = typeof req.query.pesan === 'string' ? req.query.pesan.slice(0, 200) : '';
  res.locals.jenis = req.query.jenis === 'salah' ? 'salah' : 'ok';
  next();
});

// Route
app.use('/', routes);

// Halaman tidak ditemukan
app.use(function (req, res) {
  res.status(404).render('404', { title: 'Tidak ditemukan' });
});

// Penangan error (bug / database bermasalah)
app.use(function (err, req, res, next) {
  console.error(err);
  if (req.originalUrl.indexOf('/api/') === 0) {
    return res.status(500).json({ error: 'Terjadi kesalahan di server.' });
  }
  res.status(500).render('error', { title: 'Kesalahan' });
});

// Jalankan server HANYA setelah database siap (async/await)
async function start() {
  await initDatabase();
  app.listen(PORT, function () {
    console.log('Database siap. Angkot Rush berjalan di http://localhost:' + PORT);
  });
}

if (require.main === module) {
  start().catch(function (err) {
    console.error('Gagal menjalankan aplikasi:', err);
    process.exit(1);
  });
}

module.exports = app;
