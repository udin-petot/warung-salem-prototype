# Warung Salem, Sistem Pesanan & Rekap

Prototype UAS Analisis dan Desain Sistem. Pesanan dari website, WhatsApp, dan makan di tempat masuk ke satu daftar dan satu rekap.

Susunan kartu dan sidebar terinspirasi template **Sedap, Modern Restaurant Admin Dashboard** (peterdraw), dibangun ulang sebagai HTML, CSS, dan JS sendiri. Tidak ada aset atau file template Sedap yang disalin. Palet biru enamel, ikon, dan animasinya dibuat untuk proyek ini.

## Halaman

| Halaman | Pengguna | Isi | Kebutuhan |
| --- | --- | --- | --- |
| `pelanggan.html` | Pelanggan | Pilih menu dan opsi | FR-03, FR-09 |
| `keranjang.html` | Pelanggan | Cek pesanan, nama, cara bayar | FR-03, FR-04, FR-09 |
| `pembayaran.html?id=` | Pelanggan | Petunjuk bayar dan konfirmasi WhatsApp | FR-04 |
| `login.html` | Pemilik | Masuk | |
| `index.html` | Pemilik | Ringkasan per tanggal | FR-02, FR-06 |
| `orders.html` | Pemilik | Daftar pesanan semua kanal | FR-02 |
| `orders-form.html` | Pemilik | Input pesanan manual | FR-01, FR-03, FR-09 |
| `orders-detail.html?id=` | Pemilik | Isi pesanan dan pembayaran | FR-04, FR-05 |
| `receipt.html?id=` | Pemilik | Nota, kirim WhatsApp, cetak 80 mm | FR-07 |
| `menu.html` | Pemilik | Menu utama, opsi tambahan, stok | FR-08, FR-09 |
| `sales-report.html` | Pemilik | Rekap harian per kanal dan metode | FR-06 |
| `food-detail.html?id=` | Pemilik | Detail satu menu dan penjualannya | Tambahan |
| `customers.html` | Pemilik | Daftar pelanggan dari pesanan yang tercatat | Tambahan |
| `analytics.html` | Pemilik | Pendapatan, menu terlaris, perubahan, kategori | Tambahan |
| `calendar.html` | Pemilik | Penjualan per tanggal dalam satu bulan | Tambahan |

Halaman bertanda "Tambahan" tidak berasal dari kebutuhan fungsional laporan. Isinya hanya tampilan lain dari data pesanan yang sama.

## Menjalankan

```bash
python -m http.server 8765
```

Buka `http://localhost:8765/pelanggan.html` untuk pelanggan, atau `http://localhost:8765/login.html` untuk pemilik. Akun demo: `pemilik` / `salem123`.

## Data

- Semua halaman memakai satu sumber data, `assets/js/warung-data.js`, dan disimpan di `localStorage` dengan key `ws_data_4`. Tidak ada backend, jadi data hanya ada di browser yang dipakai.
- Nama, harga, dan foto 30 menu diambil dari warungsalem.web.id pada 12 Desember 2026. Lima menu belum punya foto di situs.
- Pesanan contoh dibuat otomatis untuk 60 hari terakhir. Nama pelanggan fiktif.
- Opsi bertanda "Contoh" di halaman menu, termasuk harganya, belum dikonfirmasi ke pemilik. Status habis pada dua menu juga contoh.
- Kode QRIS dan nomor rekening sengaja dikosongkan.
- Tombol "Reset data contoh" di sidebar mengembalikan data contoh.

## Struktur

```
assets/css/app.css        tema biru enamel terang dan gelap, komponen, animasi
assets/js/ikon.js         ikon Phosphor yang dipakai
assets/js/warung-data.js  menu, opsi, pesanan, pembayaran, transaksi
assets/js/pilih-menu.js   dialog opsi, daftar baris pesanan, animasi keranjang
assets/js/charts.js       grafik SVG
assets/js/app.js          tema, sidebar HP, pencarian, lencana, toast, angka naik
assets/menu/              foto menu
```

## Build

Tidak ada build step. Untuk GitHub Pages di subfolder repo, semua tautan memakai path relatif sehingga bisa langsung disajikan dari root repo.

## Lisensi dan atribusi

Kode prototype ini ditulis untuk tugas kuliah. Arah visual terinspirasi **Sedap – Modern Restaurant Admin Dashboard** oleh [peterdraw](https://themeforest.net/item/sedap-modern-restaurant-admin-dashboard-figma-template/31129028) (template berbayar di ThemeForest; halaman Figma community hanya berisi preview). Aset preview tidak disertakan. Foto menu milik Warung Salem, dipakai dengan izin pemilik untuk tugas kuliah ini.

Komponen pihak ketiga mengikuti lisensinya masing-masing (font Poppins dari Google Fonts, ikon [Phosphor](https://phosphoricons.com) berlisensi MIT).
