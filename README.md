# Warung Salem, Sistem Pesanan & Rekap

Prototype UAS Analisis dan Desain Sistem. Pesanan dari website, WhatsApp, dan makan di tempat masuk ke satu daftar dan satu rekap.

Susunan kartu dan sidebar terinspirasi template **Sedap, Modern Restaurant Admin Dashboard** (peterdraw), dibangun ulang sebagai HTML, CSS, dan JS sendiri. Tidak ada aset atau file template Sedap yang disalin. Warna merah dan kuning diambil dari situs warungsalem.web.id.

## Halaman

| Halaman | Pengguna | Isi | Kebutuhan |
| --- | --- | --- | --- |
| `pelanggan.html` | Pelanggan | Pilih menu dan opsi | FR-03, FR-09 |
| `keranjang.html` | Pelanggan | Cek pesanan, cara layanan, alamat, cara bayar | FR-03, FR-04, FR-09 |
| `pembayaran.html?id=` | Pelanggan | Petunjuk bayar, konfirmasi WhatsApp, dan nota setelah lunas | FR-04, FR-07 |
| `login.html` | Pemilik | Masuk | |
| `index.html` | Pemilik | Ringkasan per tanggal | FR-02, FR-06 |
| `orders.html` | Pemilik | Daftar pesanan semua kanal, tombol bayar dan nota | FR-02, FR-07 |
| `orders-form.html` | Pemilik | Input pesanan manual | FR-01, FR-03, FR-09 |
| `orders-detail.html?id=` | Pemilik | Isi pesanan, alamat, ongkir, pembayaran, cetak nota | FR-04, FR-05, FR-07 |
| `receipt.html?id=` | Pemilik | Nota, kirim WhatsApp, cetak 80 mm | FR-07 |
| `menu.html` | Pemilik | Menu utama, opsi tambahan, stok | FR-08, FR-09 |
| `sales-report.html` | Pemilik | Rekap harian per kanal dan metode | FR-06 |
| `food-detail.html?id=` | Pemilik | Detail satu menu dan penjualannya | Tambahan |
| `customers.html` | Pemilik | Daftar pelanggan dari pesanan yang tercatat | Tambahan |
| `analytics.html` | Pemilik | Pendapatan, menu terlaris, perubahan, kategori | Tambahan |
| `calendar.html` | Pemilik | Penjualan per tanggal dalam satu bulan | Tambahan |

Halaman bertanda "Tambahan" tidak berasal dari kebutuhan fungsional laporan. Isinya hanya tampilan lain dari data pesanan yang sama.

Cara layanan (diantar, bawa pulang, makan di tempat), alamat, dan ongkir juga belum tertulis di FR-01 sampai FR-09. Bagian ini mengikuti layanan di situs warung dan menunggu persetujuan kelompok. Ongkir gratis di bawah 1 km, selebihnya Rp 3.000 sampai Rp 5.000 dan diisi pemilik. Pada rekap, ongkir dipisah dari penjualan makanan.

## Menjalankan

```bash
python -m http.server 8765
```

Buka `http://localhost:8765/pelanggan.html` untuk pelanggan, atau `http://localhost:8765/login.html` untuk pemilik. Akun demo: `pemilik` / `salem123`.

## Data

- Semua halaman memakai satu sumber data, `assets/js/warung-data.js`, dan disimpan di `localStorage` dengan key `ws_data_5`. Tidak ada backend, jadi data hanya ada di browser yang dipakai.
- Nama, harga, dan foto 30 menu diambil dari warungsalem.web.id pada 12 Desember 2026. Lima menu belum punya foto di situs.
- Pesanan contoh dibuat otomatis untuk 60 hari terakhir. Nama dan alamat pelanggan fiktif. Sebelum jam 13.00, hari terakhir yang berisi pesanan contoh adalah kemarin.
- Opsi bertanda "Contoh" di halaman menu, termasuk harganya, belum dikonfirmasi ke pemilik. Status habis pada dua menu juga contoh.
- Kode QRIS dan nomor rekening sengaja dikosongkan.
- Foto menu yang diunggah lewat halaman menu dikecilkan ke 640 px dan ikut disimpan di `localStorage`, jadi hanya terlihat di browser itu. Foto bawaan ada di `assets/menu/`.
- Tombol "Reset data contoh" di sidebar mengembalikan data contoh.

## Struktur

```
assets/css/app.css        tema merah terang dan gelap, komponen, animasi
assets/js/ikon.js         ikon Phosphor yang dipakai
assets/js/warung-data.js  menu, opsi, pesanan, pembayaran, transaksi
assets/js/pilih-menu.js   dialog opsi, daftar baris pesanan, animasi keranjang
assets/js/charts.js       grafik SVG
assets/js/app.js          tema, sidebar HP, pencarian, lencana, toast, angka naik
assets/menu/              foto menu bawaan
versi.txt                 versi terbaru, dipakai halaman untuk menyegarkan simpanan browser
```

## Build

Tidak ada build step. Untuk GitHub Pages di subfolder repo, semua tautan memakai path relatif sehingga bisa langsung disajikan dari root repo.

## Lisensi dan atribusi

Kode prototype ini ditulis untuk tugas kuliah. Arah visual terinspirasi **Sedap – Modern Restaurant Admin Dashboard** oleh [peterdraw](https://themeforest.net/item/sedap-modern-restaurant-admin-dashboard-figma-template/31129028) (template berbayar di ThemeForest; halaman Figma community hanya berisi preview). Aset preview tidak disertakan. Foto menu milik Warung Salem, dipakai dengan izin pemilik untuk tugas kuliah ini.

Komponen pihak ketiga mengikuti lisensinya masing-masing (font Poppins dari Google Fonts, ikon [Phosphor](https://phosphoricons.com) berlisensi MIT).
