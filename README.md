# Warung Salem — Sistem Pesanan & Rekap

Prototype UAS Analisis dan Desain Sistem: buku kas, pesanan, papan menu, rekap, dan nota Warung Salem.

Tampilan mengikuti arah visual template **Sedap – Modern Restaurant Admin Dashboard** (peterdraw), dibangun ulang sebagai HTML/CSS/JS sendiri. Tidak ada aset gambar, font berbayar, atau file template Sedap yang disalin; palet dan proporsi diukur dari tangkapan layar preview, ilustrasi digambar ulang.

## Halaman

| URL                                 | Isi                                  |
| ----------------------------------- | ------------------------------------ |
| `/index.html`                       | Ringkasan penjualan hari ini         |
| `/orders.html`                      | Daftar dan filter pesanan            |
| `/orders-detail.html?id=%23WS-1042` | Detail satu nota                     |
| `/orders-form.html`                 | Catat pesanan baru                   |
| `/customers.html`                   | Daftar pelanggan dan total belanja   |
| `/analytics.html`                   | Analitik penjualan dan menu          |
| `/menu.html`                        | Grid menu, harga, dan ketersediaan   |
| `/food-detail.html?item=magelangan`  | Detail satu menu                     |
| `/calendar.html`                    | Kalender jadwal dan agenda warung    |
| `/sales-report.html`                | Rekap penjualan dan nota belum lunas |
| `/receipt.html?id=%23WS-1042`       | Nota siap cetak 80 mm                |
| `/login.html`                       | Masuk pemilik                        |

## Menjalankan

```bash
python -m http.server 8765
```

Buka `http://localhost:8765/login.html`.

Akun demo:

- Username: `pemilik`
- Password: `salem123`

Data pesanan disimpan di `localStorage` dengan key `ws_orders`. Tidak ada backend, database, atau autentikasi nyata. Semua nama, nomor, dan alamat adalah dummy.

## Fitur

- Tema terang dan gelap, tersimpan per browser.
- Filter pesanan: pencarian, status pesanan, dan status bayar bisa digabung; jumlah baris dan teks pager ikut berubah.
- Analitik: ringkasan penjualan, menu terlaris, tren menu, pendapatan enam bulan, dan menu favorit.
- Detail menu membaca `?item=` (delapan menu), lengkap dengan pendapatan, info gizi, dan ulasan.
- Detail pesanan dan nota membaca `?id=` dari satu sumber data (`assets/js/warung-data.js`).
- Form menghitung subtotal, ongkir, total, dan kembalian; pesanan tersimpan muncul di atas daftar.
- Cetak nota 80 mm (Chrome, `prefersCSSPageSize`), tetap putih walau tema gelap.
- Layout responsif 390–1920; tabel lebar memberi petunjuk geser.

## Struktur

```
assets/css/app.css      tema Sedap (light/dark) + komponen
assets/js/app.js        tema, filter tabel, pencarian, drawer
assets/js/charts.js     grafik SVG (area, garis, batang)
assets/js/warung-data.js data contoh pesanan + lookup
*.html                  dua belas halaman statis
```

## Build

Tidak ada build step. Untuk GitHub Pages di subfolder repo, semua tautan memakai path relatif sehingga bisa langsung disajikan dari root repo.

## Lisensi dan atribusi

Kode prototype ini ditulis untuk tugas kuliah. Arah visual terinspirasi **Sedap – Modern Restaurant Admin Dashboard** oleh [peterdraw](https://themeforest.net/item/sedap-modern-restaurant-admin-dashboard-figma-template/31129028) (template berbayar di ThemeForest; halaman Figma community hanya berisi preview). Aset preview tidak disertakan. Ilustrasi pada kartu promo, ulasan, dan menu digambar sebagai SVG sederhana.

Komponen pihak ketiga mengikuti lisensinya masing-masing (font Poppins dari Google Fonts).
