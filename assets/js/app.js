// Perilaku bersama semua halaman: tema, sidebar di HP, pencarian, lencana, toast, angka naik.
(function () {
  var root = document.documentElement, W = window.WARUNG, KUNCI_TEMA = 'theme-warung-salem';
  var diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function semua(s, f) { document.querySelectorAll(s).forEach(f); }

  semua('[data-theme-toggle]', function (b) {
    b.addEventListener('click', function () {
      var t = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = t;
      try { localStorage.setItem(KUNCI_TEMA, t); } catch (e) { }
    });
  });

  // sidebar di layar sempit
  function buka(v) { document.body.classList.toggle('nav-open', v); semua('[data-burger]', function (b) { b.setAttribute('aria-expanded', v); }); }
  semua('[data-burger]', function (b) { b.addEventListener('click', function () { buka(!document.body.classList.contains('nav-open')); }); });
  document.addEventListener('click', function (e) { if (document.body.classList.contains('nav-open') && !e.target.closest('.sidebar,[data-burger]')) buka(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') buka(false); });

  // pencarian di atas membuka daftar pesanan, kecuali sedang di daftar pesanan
  var cari = document.getElementById('cariAtas');
  if (cari && !document.querySelector('[data-daftar-pesanan]')) cari.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && cari.value.trim()) location.href = 'orders.html?q=' + encodeURIComponent(cari.value.trim());
  });

  // petunjuk geser tabel
  function petunjuk() {
    semua('.tw', function (w) {
      var p = w.nextElementSibling, ada = p && p.classList.contains('table-hint'), perlu = w.scrollWidth > w.clientWidth + 2;
      if (perlu && !ada) { p = document.createElement('p'); p.className = 'table-hint'; p.textContent = 'Geser tabel ke samping untuk melihat kolom lain.'; w.after(p); }
      if (!perlu && ada) p.remove();
    });
  }
  window.addEventListener('load', petunjuk); window.addEventListener('resize', petunjuk);

  function lencana() { var n = W.menunggu().length; semua('[data-menunggu]', function (b) { b.textContent = n; b.hidden = !n; }); }
  lencana(); window.addEventListener('storage', function () { W.muat(); lencana(); });

  var t, tm;
  function toast(teks, ikon) {
    if (!t) { t = document.createElement('div'); t.setAttribute('role', 'status'); }
    t.className = 'toast'; t.innerHTML = IKON(ikon || 'cek') + '<span></span>'; t.lastChild.textContent = teks; document.body.appendChild(t);
    clearTimeout(tm); tm = setTimeout(function () { t.classList.add('hilang'); setTimeout(function () { if (t.classList.contains('hilang')) t.remove(); }, 260); }, 2400);
  }

  // Angka utama menghitung naik sekali saat halaman dibuka. Nilai akhirnya selalu tepat.
  function angka(id, nilai, format) {
    var e = document.getElementById(id), sudah = e.dataset.sudah; format = format || String; e.dataset.sudah = '1'; e.dataset.nilai = nilai;
    if (sudah || diam || !nilai || document.hidden) { e.textContent = format(nilai); return; }
    var mulai = performance.now(), lama = 650;
    window.addEventListener('beforeprint', function () { if (e.dataset.nilai === String(nilai)) { e.dataset.nilai = ''; e.textContent = format(nilai); } });
    (function langkah(kini) {
      if (e.dataset.nilai !== String(nilai)) return;
      var f = Math.min(1, Math.max(0, (kini - mulai) / lama)); f = 1 - Math.pow(1 - f, 3);
      e.textContent = format(f < 1 ? Math.round(nilai * f) : nilai); if (f < 1) requestAnimationFrame(langkah);
    })(mulai);
    setTimeout(function () { if (e.dataset.nilai === String(nilai)) e.textContent = format(nilai); }, lama + 200);
  }

  // foto menu ikut berpindah saat halaman detail dibuka
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="food-detail"]'), k = a && a.closest('.food-card,.fav'), f = k && k.querySelector('.piring,.ph');
    if (f) f.style.viewTransitionName = 'foto-menu';
  });

  semua('[data-reset]', function (b) {
    b.addEventListener('click', function () {
      if (confirm('Kembalikan menu dan pesanan ke data contoh? Pesanan yang dibuat sendiri akan hilang.')) { W.reset(); location.href = 'index.html'; }
    });
  });
  semua('[data-keluar]', function (b) { b.addEventListener('click', function () { try { localStorage.removeItem('ws_masuk'); } catch (e) { } }); });
  window.APP = { toast: toast, angka: angka, lencana: lencana, diam: diam };
})();
