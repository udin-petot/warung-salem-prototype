// Pilih menu dan opsinya. Dipakai di Input pesanan (admin) dan halaman pelanggan.
(function () {
  var W = window.WARUNG, esc = W.esc, dlg;

  function hitung(n) {
    return '<div class="hitung" role="group" aria-label="Jumlah"><button type="button" data-n="-1" aria-label="Kurangi">' + IKON('kurang') + '</button><output>' + n + '</output><button type="button" data-n="1" aria-label="Tambah">' + IKON('tambah') + '</button></div>';
  }

  // Buka dialog opsi. cfg: { menu, baris (kalau mengubah), penyesuaian (khusus admin), simpan(baris) }
  function buka(cfg) {
    var m = W.menu(cfg.menu), b = cfg.baris || { menu: m.id, jumlah: 1, opsi: [], catatan: '', penyesuaian: 0 }, jumlah = b.jumlah, opsi = W.opsiUntuk(m);
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'dlg'; document.body.appendChild(dlg); dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); }
    dlg.setAttribute('aria-label', 'Pilihan ' + m.nama);
    dlg.innerHTML = '<form novalidate><div class="kepala">' + W.piring(m.id) + '<div class="grow"><h2 tabindex="-1" autofocus>' + esc(m.nama) + '</h2><p>' + W.rp(m.harga) + (m.ket ? ', ' + esc(m.ket) : '') + '</p></div><button type="button" class="tutup" aria-label="Tutup">' + IKON('tutup') + '</button></div><div class="isi">' +
      W.KELOMPOK.map(function (k) {
        var l = opsi.filter(function (o) { return o.kelompok === k; }); if (!l.length) return '';
        var satu = k === 'Tingkat pedas', adaPilihan = l.some(function (o) { return b.opsi.indexOf(o.id) > -1; });
        return '<fieldset class="opsi-grup"><legend>' + esc(k) + '</legend><div>' + l.map(function (o, i) {
          var on = b.opsi.indexOf(o.id) > -1 || (satu && !adaPilihan && i === 0 && o.stok);
          return '<label class="cek"><input type="' + (satu ? 'radio' : 'checkbox') + '" name="' + esc(k) + '" value="' + esc(o.id) + '"' + (on && o.stok ? ' checked' : '') + (o.stok ? '' : ' disabled') + '><span>' + esc(o.nama) + (o.harga ? ' <small>+' + W.rp(o.harga) + '</small>' : '') + (o.stok ? '' : ' <small>habis</small>') + '</span></label>';
        }).join('') + '</div></fieldset>';
      }).join('') +
      '<div class="field"><label for="dCat">Catatan</label><textarea id="dCat" maxlength="120" placeholder="Contoh: tanpa sayur, sambal dipisah">' + esc(b.catatan) + '</textarea></div>' +
      (cfg.penyesuaian ? '<div class="field"><label for="dAdj">Penyesuaian harga per porsi</label><input id="dAdj" type="number" step="500" inputmode="numeric" value="' + (b.penyesuaian || 0) + '"><small>Untuk permintaan khusus di luar daftar opsi. Isi minus untuk potongan.</small></div>' : '') +
      '<p class="galat" role="alert" hidden></p></div><div class="kaki">' + hitung(jumlah) + '<button class="btn pri" type="submit"></button></div></form>';
    var f = dlg.querySelector('form'), out = f.querySelector('output'), galat = f.querySelector('.galat'), kirim = f.querySelector('[type=submit]');
    function baca() {
      var adj = f.querySelector('#dAdj');
      return { menu: m.id, jumlah: jumlah, opsi: [].map.call(f.querySelectorAll('.cek input:checked'), function (x) { return x.value; }), catatan: f.querySelector('#dCat').value.trim(), penyesuaian: adj ? Math.round(Number(adj.value) || 0) : 0 };
    }
    function segar() {
      var x = baca(), salah = W.satuan(x) <= 0;
      out.textContent = jumlah; galat.hidden = !salah; galat.textContent = salah ? 'Potongan terlalu besar, harga per porsi harus di atas Rp 0.' : '';
      kirim.disabled = salah; kirim.textContent = (cfg.baris ? 'Simpan ' : 'Tambah ') + W.rp(W.subtotal(x));
    }
    f.addEventListener('input', segar);
    f.querySelector('.hitung').addEventListener('click', function (e) { var k = e.target.closest('[data-n]'), n = k && k.dataset.n; if (n) { jumlah = Math.min(99, Math.max(1, jumlah + Number(n))); segar(); } });
    f.querySelector('.tutup').addEventListener('click', function () { dlg.close(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); var x = baca(); if (W.satuan(x) <= 0) return; var asal = dlg.querySelector('.piring').getBoundingClientRect(); dlg.close(); cfg.simpan(x); if (cfg.tuju) terbang(m.id, asal, cfg.tuju); });
    segar(); dlg.showModal();
  }

  // Daftar baris pesanan dengan ubah jumlah, ubah opsi, dan hapus.
  function daftar(host, l, penyesuaian, berubah) {
    host.innerHTML = l.map(function (b, i) {
      var m = W.menu(b.menu);
      return '<div class="baris" data-i="' + i + '"><div class="item-thumb">' + W.foto(b.menu) + '</div><div class="nm"><b>' + esc(m ? m.nama : 'Menu sudah dihapus') + '</b><small>' + esc(W.rincian(b) || 'Tanpa tambahan') + (b.penyesuaian ? ', penyesuaian ' + W.rp(b.penyesuaian) : '') + '</small></div><div class="sub">' + W.rp(W.subtotal(b)) + '</div><div class="aksi">' + hitung(b.jumlah) + '<span>' + (m ? '<button type="button" class="teks" data-ubah aria-label="Ubah ' + esc(m.nama) + '" title="Ubah">' + IKON('ubah') + '</button>' : '') + '<button type="button" class="teks" data-hapus aria-label="Hapus ' + esc(m ? m.nama : 'menu') + '" title="Hapus">' + IKON('hapus') + '</button></span></div></div>';
    }).join('');
    host.onclick = function (e) {
      var r = e.target.closest('.baris'); if (!r) return;
      var i = Number(r.dataset.i), b = l[i], k = e.target.closest('button'); if (!k) return;
      if (k.dataset.n) { b.jumlah = Math.min(99, Math.max(1, b.jumlah + Number(k.dataset.n))); berubah(); fokus(host, i, k.dataset.n); }
      else if (k.hasAttribute('data-hapus')) { l.splice(i, 1); berubah(); }
      else if (k.hasAttribute('data-ubah')) buka({ menu: b.menu, baris: b, penyesuaian: penyesuaian, simpan: function (x) { l.splice(i, 1); W.tambah(l, x); berubah(); } });
    };
  }

  function fokus(host, i, n) { var b = host.querySelector('[data-i="' + i + '"] [data-n="' + n + '"]'); if (b) b.focus(); } // daftar digambar ulang, fokus keyboard dikembalikan

  // Foto menu bergerak ke tombol keranjang, lalu tombolnya berdenyut.
  function terbang(id, asal, tuju) {
    var t = [].filter.call(document.querySelectorAll(tuju), function (x) { return x.offsetParent !== null || getComputedStyle(x).position === 'fixed'; }).pop(); if (!t || APP.diam) return;
    var k = t.getBoundingClientRect(), d = document.createElement('div');
    d.innerHTML = W.piring(id); d = d.firstChild; d.style.cssText = 'position:fixed;z-index:70;margin:0;pointer-events:none;left:' + asal.left + 'px;top:' + asal.top + 'px;width:' + asal.width + 'px'; document.body.appendChild(d);
    var dx = k.left + k.width / 2 - asal.left - asal.width / 2, dy = k.top + k.height / 2 - asal.top - asal.height / 2;
    function beres() { if (!d.isConnected) return; d.remove(); t.classList.remove('denyut'); void t.offsetWidth; t.classList.add('denyut'); }
    setTimeout(beres, 900); // pengaman kalau perangkat lambat
    d.animate([{ transform: 'none' }, { transform: 'translate(' + dx * .5 + 'px,' + (dy * .5 - 70) + 'px) scale(.7)', offset: .5 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.15)', opacity: .4 }], { duration: 520, easing: 'cubic-bezier(.4,0,.3,1)' })
      .finished.then(beres, beres);
  }

  // Cari dan saring menu. Isi kartu ditentukan halaman pemakai.
  function katalog(cfg) {
    var kat = 'semua';
    cfg.chips.innerHTML = [{ id: 'semua', nama: 'Semua' }].concat(W.KATEGORI).map(function (k) { return '<button type="button" class="chip" data-k="' + k.id + '" aria-pressed="' + (k.id === kat) + '">' + IKON(k.id) + k.nama + '</button>'; }).join('');
    function tampil() {
      var q = cfg.cari.value.trim().toLowerCase(), l = W.db.menu.filter(function (m) { return (kat === 'semua' || m.kategori === kat) && (m.nama + ' ' + (m.ket || '')).toLowerCase().indexOf(q) > -1; });
      cfg.host.innerHTML = l.length ? l.map(cfg.kartu).join('') : '<div class="kosong" style="grid-column:1/-1">' + IKON('cari') + '<b>Menu tidak ditemukan</b>Coba kata lain atau pilih kategori Semua.</div>';
    }
    cfg.chips.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (!c) return; kat = c.dataset.k; cfg.chips.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); tampil(); });
    cfg.cari.addEventListener('input', tampil);
    tampil(); return tampil;
  }

  window.PILIH = { buka: buka, daftar: daftar, katalog: katalog };
})();
