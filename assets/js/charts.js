// Grafik SVG sederhana tanpa library. Lebar mengikuti kartu, jadi teksnya tidak mengecil di HP.
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(nama, attr, teks) {
    var n = document.createElementNS(NS, nama);
    for (var k in attr) n.setAttribute(k, attr[k]);
    if (teks != null) n.textContent = teks;
    return n;
  }
  function halus(p) {
    var d = 'M' + p[0].join();
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
      d += ' C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].join();
    }
    return d;
  }
  // Batas atas yang enak dibaca: 1, 2, 4, 6, 8, atau 10 kali pangkat sepuluh.
  function batas(v, min) {
    v = Math.max(v, min || 1);
    var p = Math.pow(10, Math.floor(Math.log10(v)));
    return [1, 2, 4, 6, 8, 10].filter(function (x) { return x * p >= v; })[0] * p;
  }
  function dasar(host, o, label) {
    var W = Math.max(host.clientWidth, 240), H = o.tinggi || 210, K = { L: o.kiri || 36, R: 14, T: 26, B: 26, W: W, H: H };
    host.textContent = '';
    host.classList.toggle('gambar', !host.dataset.sudah); host.dataset.sudah = '1'; // animasi hanya saat pertama tampil
    K.iw = W - K.L - K.R; K.ih = H - K.T - K.B;
    K.svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': label });
    K.max = batas(Math.max.apply(null, o.nilai), o.min);
    [0, .5, 1].forEach(function (f) {
      var y = K.T + K.ih * (1 - f);
      K.svg.appendChild(el('line', { x1: K.L, y1: y, x2: W - K.R, y2: y, 'class': 'grid-line' }));
      K.svg.appendChild(el('text', { x: K.L - 8, y: y + 4, 'text-anchor': 'end', 'class': 'ax' }, (o.sumbu || String)(K.max * f)));
    });
    host.appendChild(K.svg);
    return K;
  }
  function tip(host, x, y, i, o) {
    var t = host.querySelector('.tip');
    if (!t) { t = document.createElement('div'); t.className = 'tip'; host.appendChild(t); }
    t.hidden = false; t.textContent = (o.format || String)(o.nilai[i]);
    var s = document.createElement('small'); s.textContent = (o.judul || o.label)[i]; t.appendChild(s);
    t.style.top = (y - 12) + 'px'; t.style.left = Math.min(Math.max(x, t.offsetWidth / 2), host.clientWidth - t.offsetWidth / 2) + 'px';
  }
  function dengar(host, cari) {
    host.onpointermove = host.onpointerdown = cari;
    host.onpointerleave = function () { var t = host.querySelector('.tip'); if (t) t.hidden = true; var p = host.querySelector('.sorot'); if (p) p.remove(); };
  }
  function uraian(o) { return o.label.map(function (l, i) { return (o.judul || o.label)[i] + ' ' + (o.format || String)(o.nilai[i]); }).join(', '); }

  // o: { label, nilai, judul, format, sumbu, tampilNilai, tiap, tinggi }
  function area(host, o) {
    var K = dasar(host, o, uraian(o)), n = o.nilai.length, id = 'g' + host.id;
    var p = o.nilai.map(function (v, i) { return [K.L + K.iw * i / (n - 1), K.T + K.ih * (1 - v / K.max)]; });
    var defs = el('defs', {}), g = el('linearGradient', { id: id, x1: 0, y1: 0, x2: 0, y2: 1 });
    g.appendChild(el('stop', { offset: 0, style: 'stop-color:var(--pri);stop-opacity:.2' }));
    g.appendChild(el('stop', { offset: 1, style: 'stop-color:var(--pri);stop-opacity:0' }));
    defs.appendChild(g); K.svg.appendChild(defs);
    K.svg.appendChild(el('path', { d: halus(p) + ' L' + p[n - 1][0] + ',' + (K.T + K.ih) + ' L' + p[0][0] + ',' + (K.T + K.ih) + ' Z', fill: 'url(#' + id + ')', 'class': 'area' }));
    K.svg.appendChild(el('path', { d: halus(p), 'class': 'garis', pathLength: 1 }));
    var tiap = o.tiap || 1;
    p.forEach(function (q, i) {
      var akhir = i === n - 1;
      if ((n - 1 - i) % tiap === 0) K.svg.appendChild(el('text', { x: q[0], y: K.H - 6, 'text-anchor': 'middle', 'class': 'ax' }, o.label[i]));
      if (n <= 10 || akhir) K.svg.appendChild(el('circle', { cx: q[0], cy: q[1], r: akhir ? 5 : 3.5, 'class': 'titik' + (akhir ? ' isi' : '') }));
      if (o.tampilNilai) K.svg.appendChild(el('text', { x: q[0], y: q[1] - 12, 'text-anchor': 'middle', 'class': 'ax nilai' }, o.nilai[i]));
    });
    dengar(host, function (e) {
      var x = e.clientX - host.getBoundingClientRect().left, i = Math.min(n - 1, Math.max(0, Math.round((x - K.L) / K.iw * (n - 1))));
      var s = K.svg.querySelector('.sorot') || K.svg.appendChild(el('circle', { r: 5, 'class': 'titik isi sorot', style: 'animation:none' }));
      s.setAttribute('cx', p[i][0]); s.setAttribute('cy', p[i][1]); tip(host, p[i][0], p[i][1], i, o);
    });
  }

  // o: { label, nilai, judul, format, sumbu, kuat: indeks yang ditonjolkan }
  function bars(host, o) {
    var K = dasar(host, o, uraian(o)), n = o.nilai.length, slot = K.iw / n, w = Math.min(30, slot * .56);
    o.nilai.forEach(function (v, i) {
      var h = K.ih * v / K.max, x = K.L + slot * i + (slot - w) / 2;
      if (v) K.svg.appendChild(el('rect', { x: x, y: K.T + K.ih - h, width: w, height: h, rx: Math.min(5, w / 3), 'class': 'batang' + (i === o.kuat ? ' kuat' : ''), style: 'animation-delay:' + i * 25 + 'ms' }));
      if (o.tampilNilai && v) K.svg.appendChild(el('text', { x: x + w / 2, y: K.T + K.ih - h - 7, 'text-anchor': 'middle', 'class': 'ax nilai' }, (o.format || String)(v)));
      K.svg.appendChild(el('text', { x: x + w / 2, y: K.H - 6, 'text-anchor': 'middle', 'class': 'ax' }, o.label[i]));
    });
    dengar(host, function (e) {
      var i = Math.floor((e.clientX - host.getBoundingClientRect().left - K.L) / slot);
      if (i >= 0 && i < n) tip(host, K.L + slot * (i + .5), K.T + K.ih * (1 - o.nilai[i] / K.max), i, o);
    });
  }
  window.WSCharts = { area: area, bars: bars };
})();
