// Satu sumber data untuk semua halaman Warung Salem (admin dan pelanggan).
// Menu, harga, dan foto: warungsalem.web.id, diambil 12 Desember 2026.
// Pesanan contoh dibuat otomatis untuk 60 hari terakhir. Nama pelanggan fiktif. Tidak ada data asli.
// Opsi bertanda contoh:true belum dikonfirmasi pemilik.
(function () {
  var KUNCI = 'ws_data_5';
  var WA_WARUNG = '6282325555586';

  var MENU_AWAL = [
    {"id": "nasi-tutug-oncom-ayam", "nama": "Nasi Tutug Oncom Ayam", "ket": "Nasi tutug oncom khas Sunda dengan ayam goreng", "harga": 14000, "kategori": "nasi", "foto": "nasi-tutug-oncom-ayam.jpg", "favorit": true, "stok": true},
    {"id": "magelangan", "nama": "Magelangan", "ket": "Nasi goreng campur mie khas Magelang", "harga": 12000, "kategori": "nasi", "foto": "magelangan.jpg", "favorit": true, "stok": true},
    {"id": "roti-bakar-sandwich", "nama": "Roti Bakar Sandwich", "ket": "Roti bakar isi lengkap ala sandwich", "harga": 11000, "kategori": "roti", "foto": "roti-bakar-sandwich.jpg", "favorit": true, "stok": true},
    {"id": "mie-nyemek", "nama": "Mie Nyemek", "ket": "Mie kuah kental bumbu Jawa nyemek", "harga": 12000, "kategori": "mie", "foto": "mie-nyemek.jpg", "favorit": true, "stok": true},
    {"id": "es-milo", "nama": "Es Milo", "ket": "Minuman coklat Milo dingin segar", "harga": 5000, "kategori": "minuman", "foto": "es-milo.jpg", "favorit": true, "stok": true},
    {"id": "nasi-tutug-oncom-telur", "nama": "Nasi Tutug Oncom Telur", "ket": "Nasi tutug oncom dengan telur goreng/dadar", "harga": 11000, "kategori": "nasi", "foto": "nasi-tutug-oncom-telur.jpg", "stok": true},
    {"id": "nasi-goreng", "nama": "Nasi Goreng", "ket": "Nasi goreng bumbu racikan khas Warung Salem", "harga": 11000, "kategori": "nasi", "foto": "nasi-goreng.jpg", "stok": true},
    {"id": "nasi-ayam-chilli-padi", "nama": "Nasi Ayam Chilli Padi", "ket": "Ayam goreng sambal chilli padi super pedas", "harga": 13000, "kategori": "nasi", "foto": "nasi-ayam-chilli-padi.jpg", "pedas": true, "nasiPutih": true, "stok": true},
    {"id": "nasi-ayam-penyet-cabe-ijo", "nama": "Nasi Ayam Penyet Cabe Ijo", "ket": "Ayam penyet sambal cabe ijo khas", "harga": 13000, "kategori": "nasi", "foto": "nasi-ayam-penyet-cabe-ijo.jpg", "pedas": true, "nasiPutih": true, "stok": true},
    {"id": "nasi-kangkung-ayam-sambal-merah", "nama": "Nasi Kangkung Ayam Sambal Merah", "ket": "Nasi kangkung dengan ayam dan sambal merah nampol", "harga": 15000, "kategori": "nasi", "foto": "", "nasiPutih": true, "stok": true},
    {"id": "nasi-chicken-bbq", "nama": "Nasi Chicken BBQ", "ket": "Ayam bakar BBQ sauce dengan nasi hangat", "harga": 14000, "kategori": "nasi", "foto": "", "nasiPutih": true, "stok": true},
    {"id": "nasi-chicken-teriyaki", "nama": "Nasi Chicken Teriyaki", "ket": "Ayam teriyaki manis gurih ala Jepang", "harga": 14000, "kategori": "nasi", "foto": "nasi-chicken-teriyaki.jpg", "nasiPutih": true, "stok": true},
    {"id": "nasi-ayam-asam-manis", "nama": "Nasi Ayam Asam Manis", "ket": "Ayam crispy saus asam manis segar", "harga": 14000, "kategori": "nasi", "foto": "", "nasiPutih": true, "stok": true},
    {"id": "nasi-ayam-suwir", "nama": "Nasi Ayam Suwir", "ket": "Ayam suwir bumbu meresap dengan nasi hangat", "harga": 11000, "kategori": "nasi", "foto": "nasi-ayam-suwir.jpg", "nasiPutih": true, "stok": false},
    {"id": "nasi-nugget-sambal-matah", "nama": "Nasi Nugget Sambal Matah", "ket": "Nugget crispy dengan sambal matah Bali segar", "harga": 11000, "kategori": "nasi", "foto": "nasi-nugget-sambal-matah.jpg", "nasiPutih": true, "stok": true},
    {"id": "nasi-orak-arik", "nama": "Nasi Orak Arik", "ket": "Nasi orak-arik telur sayur sederhana", "harga": 10000, "kategori": "nasi", "foto": "", "nasiPutih": true, "stok": true},
    {"id": "nasi-omelet", "nama": "Nasi Omelet", "ket": "Omelet telur tebal dengan nasi hangat", "harga": 12000, "kategori": "nasi", "foto": "", "nasiPutih": true, "stok": true},
    {"id": "nasi-bejek-kulit-krispy", "nama": "Nasi Bejek Kulit Krispy", "ket": "Nasi hangat dengan bejekan kulit ayam super krispy", "harga": 12000, "kategori": "nasi", "foto": "nasi-bejek-kulit-krispy.jpg", "nasiPutih": true, "stok": true},
    {"id": "mie-dok-dok", "nama": "Mie Dok-Dok", "ket": "Mie goreng pedas khas gerobakan", "harga": 12000, "kategori": "mie", "foto": "mie-dok-dok.jpg", "pedas": true, "stok": true},
    {"id": "mie-tek-tek", "nama": "Mie Tek Tek", "ket": "Mie goreng ala tek-tek abang gerobak", "harga": 12000, "kategori": "mie", "foto": "mie-tek-tek.jpg", "stok": true},
    {"id": "mie-rebus-telur", "nama": "Mie Rebus Telur", "ket": "Mie rebus kuah dengan telur rebus", "harga": 10000, "kategori": "mie", "foto": "mie-rebus-telur.jpg", "stok": true},
    {"id": "mie-goreng-telur", "nama": "Mie Goreng Telur", "ket": "Mie goreng klasik dengan telur ceplok", "harga": 10000, "kategori": "mie", "foto": "mie-goreng-telur.jpg", "stok": true},
    {"id": "mie-setan", "nama": "Mie Setan", "ket": "Mie super pedas level setan", "harga": 11000, "kategori": "mie", "foto": "mie-setan.jpg", "pedas": true, "stok": true},
    {"id": "lumpia-beef", "nama": "Lumpia Beef", "ket": "Lumpia isi daging sapi crispy", "harga": 11000, "kategori": "roti", "foto": "lumpia-beef.jpg", "stok": true},
    {"id": "roti-bakar-coklat", "nama": "Roti Bakar Coklat", "ket": "Roti bakar manis coklat crunchy", "harga": 11000, "kategori": "roti", "foto": "roti-bakar-coklat.jpg", "stok": true},
    {"id": "roti-bakar-matcha", "nama": "Roti Bakar Matcha", "ket": "Roti bakar manis rasa matcha", "harga": 11000, "kategori": "roti", "foto": "roti-bakar-matcha.jpg", "stok": true},
    {"id": "roti-bakar-strawberry", "nama": "Roti Bakar Strawberry", "ket": "Roti bakar selai strawberry", "harga": 11000, "kategori": "roti", "foto": "roti-bakar-strawberry.jpg", "stok": true},
    {"id": "es-teh", "nama": "Es Teh Jumbo", "ket": "Teh manis dingin segar porsi jumbo", "harga": 3000, "kategori": "minuman", "foto": "es-teh.jpg", "stok": true},
    {"id": "es-nutrisari", "nama": "Es Nutrisari", "ket": "Es jeruk Nutrisari segar", "harga": 5000, "kategori": "minuman", "foto": "es-nutrisari.jpg", "stok": true},
    {"id": "es-goodday", "nama": "Es Good Day", "ket": "Kopi Good Day dingin", "harga": 5000, "kategori": "minuman", "foto": "es-goodday.jpg", "stok": false}
  ];
  // berlaku: 'nasi-putih' = nasi dengan nasi putih, 'nasi-mie', 'roti', 'minuman', 'semua'
  var OPSI_AWAL = [
    { id: 'pedas-0', kelompok: 'Tingkat pedas', nama: 'Tidak pedas', harga: 0, berlaku: 'nasi-mie', stok: true },
    { id: 'pedas-1', kelompok: 'Tingkat pedas', nama: 'Pedas level 1', harga: 0, berlaku: 'nasi-mie', stok: true, contoh: true },
    { id: 'pedas-2', kelompok: 'Tingkat pedas', nama: 'Pedas level 2', harga: 0, berlaku: 'nasi-mie', stok: true, contoh: true },
    { id: 'pedas-setan', kelompok: 'Tingkat pedas', nama: 'Pedas setan', harga: 0, berlaku: 'nasi-mie', stok: true },
    { id: 'nasi-tutug', kelompok: 'Ganti nasi', nama: 'Nasi tutug oncom', harga: 3000, berlaku: 'nasi-putih', stok: true, contoh: true },
    { id: 'lauk-telur', kelompok: 'Tambah lauk', nama: 'Telur', harga: 3000, berlaku: 'nasi-mie', stok: true, contoh: true },
    { id: 'lauk-ayam', kelompok: 'Tambah lauk', nama: 'Ayam', harga: 6000, berlaku: 'nasi-mie', stok: true, contoh: true },
    { id: 'keju', kelompok: 'Tambahan', nama: 'Extra keju', harga: 3000, berlaku: 'roti', stok: true }
  ];
  var KATEGORI = [
    { id: 'nasi', nama: 'Nasi' }, { id: 'mie', nama: 'Mie' },
    { id: 'roti', nama: 'Roti dan snack' }, { id: 'minuman', nama: 'Minuman' }
  ];
  var KELOMPOK = ['Tingkat pedas', 'Ganti nasi', 'Tambah lauk', 'Tambahan'];
  var BERLAKU = { 'nasi-mie': 'Semua nasi dan mie', 'nasi-putih': 'Menu dengan nasi putih', roti: 'Roti bakar', minuman: 'Minuman', semua: 'Semua menu' };
  var KANAL = { website: 'Website', whatsapp: 'WhatsApp', di_tempat: 'Di tempat' };
  // Cara layanan dan aturan ongkir mengikuti situs: gratis di bawah 1 km, selebihnya Rp 3.000 sampai 5.000.
  var CARA = { antar: 'Diantar', bawa_pulang: 'Bawa pulang', makan_di_tempat: 'Makan di tempat' };
  var ONGKIR = [3000, 4000, 5000];
  var METODE = { tunai: 'Tunai', qris: 'QRIS', transfer: 'Transfer' };

  /* ---------- format ---------- */
  var nf = new Intl.NumberFormat('id-ID');
  var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  function dua(n) { return String(n).padStart(2, '0'); }
  function rp(n) { n = Math.round(Number(n) || 0); return (n < 0 ? '-' : '') + 'Rp\u00a0' + nf.format(Math.abs(n)); }
  function kunciTgl(d) { d = new Date(d); return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()); }
  function jam(d) { d = new Date(d); return dua(d.getHours()) + '.' + dua(d.getMinutes()); }
  function tgl(d) { d = new Date(d); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); }
  function geser(hari) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + hari); return d; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Warung buka jam 10.00. Sebelum jam 13.00, hari terakhir yang punya pesanan contoh adalah kemarin,
  // supaya tidak ada pesanan contoh sebelum warung buka.
  function hariContoh() { return geser(new Date().getHours() < 13 ? -1 : 0); }
  function salin(x) { return JSON.parse(JSON.stringify(x)); }

  /* ---------- simpan dan baca ---------- */
  var db;
  function muat() {
    try { db = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { db = null; }
    if (!db || !db.menu) { db = { menu: salin(MENU_AWAL), opsi: salin(OPSI_AWAL), keranjang: [], pesanan: [], contohTgl: '' }; }
    // Pesanan contoh mengikuti tanggal hari ini. Pesanan yang dibuat sendiri tetap disimpan.
    var akhir = kunciTgl(hariContoh());
    if (db.contohTgl !== akhir) {
      db.pesanan = contohPesanan().concat(db.pesanan.filter(function (p) { return !p.contoh; }));
      db.contohTgl = akhir;
      simpan();
    }
    return db;
  }
  function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(db)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KUNCI); } catch (e) { } db = null; muat(); }

  /* ---------- menu dan opsi ---------- */
  function menu(id) { return db.menu.filter(function (m) { return m.id === id; })[0]; }
  function opsi(id) { return db.opsi.filter(function (o) { return o.id === id; })[0]; }
  function opsiUntuk(m) {
    return db.opsi.filter(function (o) {
      return o.berlaku === 'semua' || (o.berlaku === 'nasi-mie' && (m.kategori === 'nasi' || m.kategori === 'mie')) ||
        (o.berlaku === 'nasi-putih' && m.nasiPutih) || (o.berlaku === 'roti' && /^roti/i.test(m.nama)) || (o.berlaku === 'minuman' && m.kategori === 'minuman');
    });
  }
  // Harga satuan = harga menu + opsi + penyesuaian, sama dengan DETAIL_PESANAN di laporan.
  function satuan(b) {
    var m = menu(b.menu);
    return (m ? m.harga : 0) + b.opsi.reduce(function (t, id) { var o = opsi(id); return t + (o ? o.harga : 0); }, 0) + (b.penyesuaian || 0);
  }
  function subtotal(b) { return satuan(b) * b.jumlah; }
  function total(l) { return l.reduce(function (t, b) { return t + subtotal(b); }, 0); }
  function banyak(l) { return l.reduce(function (t, b) { return t + b.jumlah; }, 0); }
  function namaOpsi(o) { return o.kelompok === 'Tambah lauk' ? 'Tambah ' + o.nama.toLowerCase() : o.kelompok === 'Ganti nasi' ? 'Ganti ' + o.nama.toLowerCase() : o.nama; }
  function rincian(b) {
    var r = b.opsi.map(function (id) { var o = opsi(id); return o ? namaOpsi(o) : ''; }).filter(Boolean);
    if (b.catatan) r.push(b.catatan);
    return r.join(', ');
  }
  function tambah(l, b) {
    var kunci = function (x) { return [x.menu, x.opsi.slice().sort().join('+'), x.catatan, x.penyesuaian || 0].join('|'); };
    var ada = l.filter(function (x) { return kunci(x) === kunci(b); })[0];
    if (ada) ada.jumlah += b.jumlah; else l.push(b);
  }
  function habis(l) {
    var nama = [];
    l.forEach(function (b) {
      var m = menu(b.menu);
      if (!m) nama.push(b.nama || 'Menu yang dihapus'); else if (!m.stok) nama.push(m.nama);
      b.opsi.forEach(function (id) { var o = opsi(id); if (o && !o.stok) nama.push(namaOpsi(o)); });
    });
    return nama.filter(function (n, i) { return nama.indexOf(n) === i; });
  }

  /* ---------- pesanan, pembayaran, transaksi ---------- */
  function bekukan(b) { // harga saat dipesan disimpan supaya nota lama tidak ikut berubah
    return { menu: b.menu, nama: menu(b.menu).nama, jumlah: b.jumlah, opsi: b.opsi.slice(), harga: menu(b.menu).harga,
      satuan: satuan(b), penyesuaian: b.penyesuaian || 0, rincian: rincian(b), subtotal: subtotal(b) };
  }
  function buatPesanan(p) {
    var id = db.pesanan.reduce(function (a, x) { return Math.max(a, x.id); }, 1000) + 1;
    var baris = p.baris.map(bekukan);
    var x = { id: id, kanal: p.kanal, nama: p.nama, wa: p.wa || '', waktu: new Date().toISOString(), baris: baris,
      cara: p.cara, alamat: p.cara === 'antar' ? p.alamat : '', ongkir: p.cara === 'antar' ? p.ongkir : 0, bayar: { metode: p.metode || '', status: 'menunggu' } };
    hitungTotal(x); db.pesanan.push(x);
    return simpan() ? id : 0;
  }
  // makanan = jumlah subtotal, total = makanan + ongkir. Ongkir null berarti belum ditentukan pemilik.
  function hitungTotal(p) { p.makanan = p.baris.reduce(function (t, b) { return t + b.subtotal; }, 0); p.total = p.makanan + (p.ongkir || 0); }
  function perluOngkir(p) { return p.cara === 'antar' && p.ongkir == null; }
  function isiOngkir(id, n) {
    var p = pesanan(id); if (!p || p.transaksi || p.cara !== 'antar' || !(n >= 0)) return false;
    p.ongkir = n; hitungTotal(p); return simpan();
  }
  function pesanan(id) { return db.pesanan.filter(function (p) { return p.id === Number(id); })[0]; }
  function nomorNota(p, d) { return kunciTgl(d).replace(/-/g, '') + '-' + p.id; } // tanggal bayar + nomor pesanan, jadi selalu unik
  function terimaBayar(id, metode, uang) {
    var p = pesanan(id), w = new Date();
    if (!p || p.transaksi || perluOngkir(p)) return false;
    if (metode === 'tunai' && !(uang >= p.total)) return false;
    var nota = nomorNota(p, w);
    p.bayar = { metode: metode, status: 'valid', uang: metode === 'tunai' ? uang : null, kembalian: metode === 'tunai' ? uang - p.total : null, waktu: w.toISOString() };
    p.transaksi = { nota: nota, waktu: w.toISOString() };
    return simpan();
  }
  function urut() { return db.pesanan.slice().sort(function (a, b) { return a.waktu < b.waktu ? 1 : a.waktu > b.waktu ? -1 : b.id - a.id; }); }
  function pesananTgl(k) { return urut().filter(function (p) { return kunciTgl(p.waktu) === k; }); }
  function transaksiTgl(k) { return urut().filter(function (p) { return p.transaksi && kunciTgl(p.transaksi.waktu) === k; }); }
  function hariAktif() { var l = db.pesanan.map(function (p) { return kunciTgl(p.waktu); }).sort(); return l[l.length - 1] || kunciTgl(new Date()); }
  function jumlahkan(l) { return l.reduce(function (t, p) { return t + p.total; }, 0); }
  function penjualan(l) { return l.reduce(function (t, p) { return t + p.makanan; }, 0); } // di luar ongkir
  function menunggu() { return urut().filter(function (p) { return !p.transaksi; }); }

  /* ---------- hitungan untuk analitik ---------- */
  function rentang(akhir, n) { // n tanggal berurutan yang berakhir di tanggal akhir
    var l = []; for (var i = n - 1; i >= 0; i--) { var d = new Date(akhir + 'T12:00:00'); d.setDate(d.getDate() - i); l.push(kunciTgl(d)); } return l;
  }
  function perTgl() { // total = penjualan makanan dari transaksi valid, di luar ongkir
    var h = {}; function isi(k) { return h[k] || (h[k] = { pesanan: [], transaksi: [], total: 0 }); }
    db.pesanan.forEach(function (p) { isi(kunciTgl(p.waktu)).pesanan.push(p); if (p.transaksi) { var x = isi(kunciTgl(p.transaksi.waktu)); x.transaksi.push(p); x.total += p.makanan; } });
    return h;
  }
  function terjual(l) { // porsi dan nilai per menu dari daftar transaksi
    var h = {}; l.forEach(function (p) { p.baris.forEach(function (b) { var x = h[b.menu] || (h[b.menu] = { id: b.menu, nama: b.nama, harga: b.harga, porsi: 0, nilai: 0 }); x.porsi += b.jumlah; x.nilai += b.subtotal; }); });
    return Object.keys(h).map(function (k) { return h[k]; }).sort(function (a, b) { return b.porsi - a.porsi || b.nilai - a.nilai; });
  }
  function pelanggan() { // digabung per nomor WhatsApp, atau per nama kalau nomornya kosong
    var h = {}; urut().forEach(function (p) {
      var k = p.wa ? 'wa' + waNomor(p.wa) : 'nama' + p.nama.trim().toLowerCase();
      var x = h[k] || (h[k] = { nama: p.nama, wa: p.wa, pesanan: 0, belanja: 0, terakhir: p.waktu, daftar: [] });
      x.pesanan++; if (p.transaksi) x.belanja += p.makanan; x.daftar.push(p);
    });
    return Object.keys(h).map(function (k) { var x = h[k], m = terjual(x.daftar)[0]; x.favorit = m ? m.nama : ''; return x; });
  }
  function rb(n) { return n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + ' jt' : Math.round(n / 1000) + ' rb'; }

  /* ---------- pesanan contoh, 60 hari ---------- */
  function contohPesanan() {
    var s = 20261213, acak = function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    var ambil = function (l) { return l[Math.floor(acak() * l.length)]; };
    var DEPAN = ['Raka', 'Laras', 'Bayu', 'Sinta', 'Yoga', 'Nia', 'Dimas', 'Fitri', 'Galih', 'Tari', 'Arif', 'Wulan', 'Hendra', 'Mira', 'Ilham', 'Putri', 'Seno', 'Vina'], AKHIR = ['A.', 'H.', 'K.', 'M.', 'P.', 'S.', 'W.'];
    // Sebagian nama sering muncul lagi supaya ada pelanggan yang datang berulang.
    var nama = function () { var i = Math.floor(Math.pow(acak(), 1.4) * 126); return DEPAN[i % 18] + ' ' + AKHIR[(i * 5 + Math.floor(i / 18) * 2) % 7]; };
    var POP = ['nasi-tutug-oncom-ayam', 'nasi-tutug-oncom-ayam', 'nasi-tutug-oncom-ayam', 'magelangan', 'magelangan', 'mie-nyemek', 'mie-nyemek', 'nasi-ayam-chilli-padi', 'nasi-chicken-teriyaki', 'nasi-goreng', 'roti-bakar-sandwich', 'roti-bakar-coklat', 'mie-dok-dok', 'nasi-ayam-penyet-cabe-ijo'];
    var MINUM = ['es-teh', 'es-teh', 'es-milo', 'es-nutrisari'];
    // Jumlah tetap per urutan hari, jadi nomor pesanan contoh selalu sama.
    var PER_HARI = []; for (var u = 0; u < 60; u++) PER_HARI.push([8, 10, 7, 11, 10, 14, 11][u % 7] + Math.floor(u / 15) + (u * 7 % 3));
    var hasil = [], id = 1000, lama = db, kini = new Date();
    db = { menu: MENU_AWAL, opsi: OPSI_AWAL, pesanan: hasil };
    PER_HARI.forEach(function (n, h) {
      var hariIni = h === PER_HARI.length - 1, waktu = [];
      for (var i = 0; i < n; i++) waktu.push(600 + Math.floor(acak() * 600)); // 10.00 sampai 20.00
      waktu.sort(function (a, b) { return a - b; });
      var menitKini = kini.getHours() * 60 + kini.getMinutes();
      if (hariIni && menitKini >= 780 && menitKini < 1205) { // belum malam: rapatkan ke jam sekarang supaya tidak ada pesanan dari masa depan
        waktu = waktu.map(function (m) { return 600 + Math.round((m - 600) / 600 * (menitKini - 604)); });
      }
      waktu.forEach(function (m, i) {
        var d = hariContoh(); d.setDate(d.getDate() + h - PER_HARI.length + 1); d.setHours(Math.floor(m / 60), m % 60, 0, 0);
        var b = [{ menu: ambil(POP), jumlah: acak() < .25 ? 2 : 1, opsi: [], catatan: '', penyesuaian: 0 }];
        if (acak() < .35) tambah(b, { menu: ambil(POP), jumlah: 1, opsi: [], catatan: '', penyesuaian: 0 });
        if (acak() < .6) b.push({ menu: ambil(MINUM), jumlah: b[0].jumlah, opsi: [], catatan: '', penyesuaian: 0 });
        var cocok = opsiUntuk(menu(b[0].menu)); if (cocok.length && acak() < .5) b[0].opsi = [ambil(cocok).id];
        if (acak() < .15 && menu(b[0].menu).kategori !== 'roti') b[0].catatan = ambil(['Tanpa sayur', 'Sambal dipisah', 'Nasi setengah']);
        var baris = b.map(bekukan), r = acak();
        var kanal = r < .38 ? 'website' : r < .74 ? 'whatsapp' : 'di_tempat', r2 = acak(), metode = r2 < .46 ? 'tunai' : r2 < .84 ? 'qris' : 'transfer';
        var belum = hariIni && i >= n - 3, r3 = acak(), cara, ongkir = 0, alamat = '';
        if (hariIni && i === n - 1) { kanal = 'website'; r3 = 0; } // satu contoh pesanan antar yang ongkirnya belum diisi
        cara = kanal === 'di_tempat' ? (r3 < .75 ? 'makan_di_tempat' : 'bawa_pulang') : r3 < .58 ? 'antar' : r3 < .85 ? 'bawa_pulang' : 'makan_di_tempat';
        var r4 = acak(), r5 = acak();
        if (cara === 'antar') { alamat = 'Alamat contoh ' + (1 + Math.floor(r5 * 40)) + ', ' + ['Ledug', 'Teluk', 'Arcawinangun'][Math.floor(r4 * 3)]; ongkir = r4 < .62 ? 0 : ONGKIR[Math.floor(r5 * 3)]; }
        if (hariIni && i === n - 1) ongkir = null;
        var p = { id: ++id, contoh: true, kanal: kanal, nama: nama(), wa: '', waktu: d.toISOString(), baris: baris, cara: cara, alamat: alamat, ongkir: ongkir, bayar: { metode: kanal === 'website' ? metode : '', status: 'menunggu' } };
        hitungTotal(p); var tot = p.total;
        if (!belum) {
          var w = new Date(d.getTime() + 3 * 60000), uang = Math.ceil(tot / 10000) * 10000;
          p.bayar = { metode: metode, status: 'valid', uang: metode === 'tunai' ? uang : null, kembalian: metode === 'tunai' ? uang - tot : null, waktu: w.toISOString() };
          p.transaksi = { nota: nomorNota(p, w), waktu: w.toISOString() };
        }
        hasil.push(p);
      });
    });
    db = lama;
    return hasil;
  }

  /* ---------- nota dan tautan WhatsApp ---------- */
  function no(p) { return '#WS-' + p.id; }
  function waNomor(s) { s = String(s || '').replace(/\D/g, ''); return s.charAt(0) === '0' ? '62' + s.slice(1) : s; }
  function waBenar(s) { return /^(\+?62|0)8\d{7,11}$/.test(String(s).replace(/[\s-]/g, '')); }
  function tautanWa(nomor, teks) { return 'https://wa.me/' + waNomor(nomor) + '?text=' + encodeURIComponent(teks.replace(/\u00a0/g, ' ')); }
  function teksBaris(p) {
    return p.baris.map(function (b) { return b.jumlah + ' x ' + b.nama + (b.rincian ? ' (' + b.rincian + ')' : '') + ' = ' + rp(b.subtotal); }).join('\n');
  }
  function teksLayanan(p) { return '\nLayanan: ' + CARA[p.cara] + (p.alamat ? '\nAlamat: ' + p.alamat : ''); }
  function teksOngkir(p) { return p.cara !== 'antar' ? '' : '\nOngkir: ' + namaOngkir(p); }
  function namaOngkir(p) { return p.ongkir == null ? 'menunggu dari warung' : p.ongkir ? rp(p.ongkir) : 'gratis'; }
  function teksTotal(p) { // dikirim pemilik setelah mengisi ongkir
    return 'Halo ' + p.nama + ', pesanan ' + no(p) + ' di Warung Salem:\n\n' + teksBaris(p) + teksOngkir(p) + '\n\nTotal yang dibayar: ' + rp(p.total) + '\nMetode: ' + (METODE[p.bayar.metode] || 'belum dipilih');
  }
  function teksNota(p) {
    return 'Nota Warung Salem\nNo. nota: ' + p.transaksi.nota + '\nTanggal: ' + tgl(p.transaksi.waktu) + ', ' + jam(p.transaksi.waktu) + '\nPemesan: ' + p.nama + teksLayanan(p) + '\n\n' + teksBaris(p) + teksOngkir(p) +
      '\n\nTotal: ' + rp(p.total) + '\nMetode: ' + METODE[p.bayar.metode] + (p.bayar.metode === 'tunai' ? '\nUang diterima: ' + rp(p.bayar.uang) + '\nKembalian: ' + rp(p.bayar.kembalian) : '') + '\n\nTerima kasih.';
  }
  function teksKonfirmasi(p) {
    return '[Uji prototype UAS, abaikan]\nHalo Warung Salem, saya ' + p.nama + ' mau konfirmasi pesanan ' + no(p) + '.' + teksLayanan(p) + '\n\n' + teksBaris(p) + teksOngkir(p) + '\n\nTotal: ' + rp(p.total) + (perluOngkir(p) ? ' belum termasuk ongkir' : '') + '\nMetode: ' + METODE[p.bayar.metode];
  }

  /* ---------- potongan tampilan bersama ---------- */
  // Foto bawaan berupa nama file di assets/menu. Foto yang diunggah pemilik disimpan langsung sebagai data gambar.
  function gambar(f) { return f ? '<img src="' + (/^data:image\/jpeg;base64,/.test(f) ? '' : 'assets/menu/') + esc(f) + '" alt="" loading="lazy">' : IKON('menu'); }
  function foto(id) { var m = menu(id); return gambar(m && m.foto); }
  function piring(id) { return '<div class="piring">' + foto(id) + '</div>'; }
  function kanal(p) { return '<span class="kanal">' + IKON(p.kanal) + KANAL[p.kanal] + '</span>'; }
  function cara(p) { return '<span class="kanal">' + IKON(p.cara) + CARA[p.cara] + '</span>'; }
  function nota(p) { // isi nota, dipakai halaman pemilik dan halaman pelanggan
    function garis(l) { return l.map(function (x) { return x ? '<div class="rline"><span>' + x[0] + '</span><span>' + esc(x[1]) + '</span></div>' : ''; }).join(''); }
    var b = p.bayar, t = p.transaksi, antar = p.cara === 'antar';
    return '<div class="rhead"><div class="rname">WARUNG SALEM</div><div class="ringan">Jl. Tegal Mulya, belakang gerbang UMP</div><div class="ringan">Ledug, Kembaran, Banyumas</div></div><div class="rmeta">' +
      garis([['No. nota', t.nota], ['Tanggal', tgl(t.waktu) + ', ' + jam(t.waktu)], ['Pemesan', p.nama], ['Kanal', KANAL[p.kanal]], ['Layanan', CARA[p.cara]], antar && ['Alamat', p.alamat]]) + '</div><table><tbody>' +
      p.baris.map(function (x) { return '<tr><td><b>' + esc(x.nama) + '</b><br>' + x.jumlah + ' x ' + rp(x.satuan) + (x.rincian ? '<br><span class="ringan">' + esc(x.rincian) + '</span>' : '') + '</td><td class="num" style="vertical-align:top">' + rp(x.subtotal) + '</td></tr>'; }).join('') +
      '</tbody></table><div class="tot">' + (antar ? garis([['Subtotal', rp(p.makanan)], ['Ongkir', p.ongkir ? rp(p.ongkir) : 'Gratis']]) : '') + '<div class="rline"><b>Total</b><b class="big">' + rp(p.total) + '</b></div>' +
      garis([['Metode', METODE[b.metode]], b.metode === 'tunai' && ['Uang diterima', rp(b.uang)], b.metode === 'tunai' && ['Kembalian', rp(b.kembalian)]]) + '</div><p class="ringan" style="text-align:center;margin-top:18px">Terima kasih.</p>';
  }
  function pilBayar(p) { return p.transaksi ? '<span class="pill p-good">' + IKON('cek') + 'Lunas</span>' : '<span class="pill p-warn">' + IKON('tunggu') + 'Menunggu</span>'; }

  muat();
  window.WARUNG = {
    get db() { return db; }, muat: muat, simpan: simpan, reset: reset, KATEGORI: KATEGORI, KELOMPOK: KELOMPOK, BERLAKU: BERLAKU, KANAL: KANAL, CARA: CARA, ONGKIR: ONGKIR, METODE: METODE, WA_WARUNG: WA_WARUNG, HARI: HARI,
    rp: rp, esc: esc, jam: jam, tgl: tgl, kunciTgl: kunciTgl, geser: geser, menu: menu, opsi: opsi, opsiUntuk: opsiUntuk, satuan: satuan, subtotal: subtotal, total: total, banyak: banyak, rincian: rincian,
    tambah: tambah, habis: habis, buatPesanan: buatPesanan, pesanan: pesanan, terimaBayar: terimaBayar, urut: urut, pesananTgl: pesananTgl, transaksiTgl: transaksiTgl, jumlahkan: jumlahkan, penjualan: penjualan, perluOngkir: perluOngkir, isiOngkir: isiOngkir, namaOngkir: namaOngkir, teksTotal: teksTotal, cara: cara, nota: nota, menunggu: menunggu, hariAktif: hariAktif,
    rentang: rentang, perTgl: perTgl, terjual: terjual, pelanggan: pelanggan, rb: rb, piring: piring, kanal: kanal, BLN: BLN, no: no, waBenar: waBenar, tautanWa: tautanWa, teksNota: teksNota, teksKonfirmasi: teksKonfirmasi, foto: foto, gambar: gambar, pilBayar: pilBayar
  };
})();
