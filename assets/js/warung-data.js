// Data contoh Warung Salem untuk halaman detail dan nota.
// Satu sumber supaya angka di daftar, detail, dan nota tidak berbeda.
(function(){
  var nf = new Intl.NumberFormat('id-ID');
  function rp(n){ return 'Rp ' + nf.format(Math.max(0, Math.round(Number(n) || 0))); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function pillClass(s){
    return s === 'Lunas' || s === 'Selesai' ? 'p-good'
      : s === 'Belum' ? 'p-warn'
      : s === 'Diproses' ? 'p-info'
      : s === 'Batal' ? 'p-bad' : 'p-mute';
  }

  var demo = [
    {id:'#WS-1042', tanggal:'10 Des 2026', waktu:'11.42', kanal:'Situs', cara:'Antar', jenis:'Reguler',
     pelanggan:'Anisa', statusPesanan:'Selesai', statusBayar:'Lunas', metode:'Tunai', dibayar:70000, ongkir:5000,
     items:[
       {nama:'Nasi Tutug Oncom Ayam', qty:2, harga:14000, catatan:'Pedas level 2'},
       {nama:'Magelangan', qty:2, harga:12000, catatan:'Tanpa sayur'},
       {nama:'Roti Bakar Sandwich', qty:1, harga:11000, catatan:'Dipanggang setengah'}
     ]},
    {id:'#WS-1041', tanggal:'10 Des 2026', waktu:'11.30', kanal:'WhatsApp', cara:'Bawa pulang', jenis:'Reguler',
     pelanggan:'Rizki', statusPesanan:'Diproses', statusBayar:'Belum', metode:'Tunai', dibayar:0, ongkir:0,
     items:[
       {nama:'Nasi Tutug Oncom Ayam', qty:2, harga:14000, catatan:'Pedas level 2'},
       {nama:'Es Teh Jumbo', qty:1, harga:4000, catatan:'Es sedikit'}
     ]},
    {id:'#WS-1040', tanggal:'10 Des 2026', waktu:'11.15', kanal:'Langsung', cara:'Makan di tempat', jenis:'Reguler',
     pelanggan:'Umum', statusPesanan:'Selesai', statusBayar:'Lunas', metode:'Tunai', dibayar:25000, ongkir:0,
     items:[
       {nama:'Magelangan', qty:2, harga:12000, catatan:'Pedas sedang'}
     ]},
    {id:'#WS-1039', tanggal:'10 Des 2026', waktu:'10.58', kanal:'Situs', cara:'Antar', jenis:'Reguler',
     pelanggan:'Dina', statusPesanan:'Baru', statusBayar:'Belum', metode:'Tunai', dibayar:0, ongkir:5000,
     items:[
       {nama:'Nasi Ayam Chilli Padi', qty:2, harga:15000, catatan:'Pedas level 3'},
       {nama:'Es Milo', qty:2, harga:5000, catatan:'Es sedikit'}
     ]},
    {id:'#WS-1038', tanggal:'10 Des 2026', waktu:'10.40', kanal:'WhatsApp', cara:'Antar', jenis:'Reguler',
     pelanggan:'Budi', statusPesanan:'Diproses', statusBayar:'Lunas', metode:'QRIS', dibayar:51000, ongkir:5000,
     items:[
       {nama:'Magelangan', qty:2, harga:12000, catatan:'Tanpa sayur'},
       {nama:'Roti Bakar Sandwich', qty:2, harga:11000, catatan:'Dipanggang'}
     ]},
    {id:'#WS-1037', tanggal:'10 Des 2026', waktu:'10.22', kanal:'Langsung', cara:'Bawa pulang', jenis:'Reguler',
     pelanggan:'Umum', statusPesanan:'Selesai', statusBayar:'Lunas', metode:'Tunai', dibayar:20000, ongkir:0,
     items:[
       {nama:'Nasi Tutug Oncom Ayam', qty:1, harga:14000, catatan:'Pedas level 1'},
       {nama:'Es Teh Jumbo', qty:1, harga:4000, catatan:'Es sedikit'}
     ]},
    {id:'#WS-1036', tanggal:'10 Des 2026', waktu:'10.12', kanal:'Situs', cara:'Antar', jenis:'Reguler',
     pelanggan:'Anisa', statusPesanan:'Selesai', statusBayar:'Belum', metode:'Transfer', dibayar:0, ongkir:5000,
     items:[
       {nama:'Magelangan', qty:2, harga:12000, catatan:'Tanpa sayur'},
       {nama:'Mie Nyemek', qty:1, harga:12000, catatan:'Pedas level 2'},
       {nama:'Es Milo', qty:2, harga:5000, catatan:'Es sedikit'}
     ]},
    {id:'#WS-1035', tanggal:'10 Des 2026', waktu:'10.05', kanal:'Langsung', cara:'Makan di tempat', jenis:'Reguler',
     pelanggan:'Sari', statusPesanan:'Baru', statusBayar:'Belum', metode:'Tunai', dibayar:0, ongkir:0,
     items:[
       {nama:'Nasi Tutug Oncom Ayam', qty:1, harga:14000, catatan:'Pedas level 2'},
       {nama:'Magelangan', qty:1, harga:12000, catatan:'Tanpa sayur'},
       {nama:'Es Teh Jumbo', qty:1, harga:4000, catatan:'Es sedikit'}
     ]},
    {id:'#WS-1034', tanggal:'10 Des 2026', waktu:'09.55', kanal:'WhatsApp', cara:'Bawa pulang', jenis:'Reguler',
     pelanggan:'Fajar', statusPesanan:'Diproses', statusBayar:'Belum', metode:'Tunai', dibayar:0, ongkir:0,
     items:[
       {nama:'Magelangan', qty:2, harga:12000, catatan:'Tanpa sayur'},
       {nama:'Es Teh Jumbo', qty:1, harga:4000, catatan:'Es sedikit'}
     ]}
  ];

  function saved(){
    try { return JSON.parse(localStorage.getItem('ws_orders') || '[]'); } catch(e){ return []; }
  }

  function normalize(o){
    var items = o.items;
    if(!Array.isArray(items) || !items.length){
      var m = /Rp\s*([\d.]+)/.exec(o.menu || '');
      var harga = m ? Number(m[1].replace(/\./g, '')) : 0;
      var qty = Number(o.qty || 1);
      items = [{nama:String(o.menu || 'Pesanan').split('·')[0].trim(), qty:qty, harga:harga, catatan:o.catatan || ''}];
      o.items = items;
    }
    var sub = items.reduce(function(a,b){ return a + Number(b.harga || 0) * Number(b.qty || 0); }, 0);
    o.subtotal = sub;
    o.ongkir = Number(o.ongkir || 0);
    if(o.total == null || isNaN(Number(o.total))) o.total = sub + o.ongkir;
    o.total = Number(o.total);
    o.dibayar = Number(o.dibayar || 0);
    o.kembalian = o.dibayar >= o.total ? o.dibayar - o.total : 0;
    o.pelanggan = o.pelanggan || 'Umum';
    o.tanggal = o.tanggal || '10 Des 2026';
    return o;
  }

  function find(id){
    var list = saved();
    for(var i=0;i<list.length;i++){ if(list[i].id === id) return normalize(list[i]); }
    for(var j=0;j<demo.length;j++){ if(demo[j].id === id) return normalize(demo[j]); }
    return null;
  }

  window.WARUNG = {rp:rp, esc:esc, pillClass:pillClass, find:find, demo:demo};
})();
