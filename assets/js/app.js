(function(){
  var root=document.documentElement,key='theme-'+(document.body.dataset.app||'app');
  try{var s=localStorage.getItem(key);if(s)root.dataset.theme=s;}catch(e){}
  document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){
    var t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem(key,t)}catch(e){}});});
  document.querySelectorAll('[data-burger]').forEach(function(b){b.addEventListener('click',function(){document.body.classList.toggle('nav-open')});});
  document.addEventListener('click',function(e){if(document.body.classList.contains('nav-open')&&!e.target.closest('.sb,[data-burger]'))document.body.classList.remove('nav-open')});
  // table search, kanal filter, status bayar filter, and visible row count
  document.querySelectorAll('[data-table]').forEach(function(t){
    var id=t.dataset.table,q=document.querySelector('[data-search="'+id+'"]'),chips=document.querySelectorAll('[data-chip="'+id+'"]'),bayar=document.querySelector('[data-bayar="'+id+'"]'),stat=document.querySelector('[data-status="'+id+'"]'),st='all';
    function run(){
      var v=(q&&q.value||'').toLowerCase(),bv=bayar?bayar.value:'all',sv=stat?stat.value:st,n=0;
      t.querySelectorAll('tbody tr').forEach(function(r){
        var ok=(!v||r.textContent.toLowerCase().indexOf(v)>-1)&&(sv==='all'||r.dataset.status===sv)&&(bv==='all'||r.dataset.bayar===bv);
        r.hidden=!ok;if(ok)n++;
      });
      var c=document.querySelector('[data-count="'+id+'"]');if(c)c.textContent='Menampilkan '+n+(c.dataset.total?' dari '+c.dataset.total:'')+' pesanan';
    }
    if(q)q.addEventListener('input',run);
    if(bayar)bayar.addEventListener('change',run);
    if(stat)stat.addEventListener('change',run);
    chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');st=c.dataset.value;run();});});
    t.querySelectorAll('th[data-sort]').forEach(function(th,i){th.addEventListener('click',function(){
      var idx=[].indexOf.call(th.parentNode.children,th),tb=t.querySelector('tbody'),rows=[].slice.call(tb.rows),dir=th.dataset.dir==='asc'?-1:1;th.dataset.dir=dir===1?'asc':'desc';
      rows.sort(function(a,b){var x=a.cells[idx].dataset.v||a.cells[idx].textContent,y=b.cells[idx].dataset.v||b.cells[idx].textContent,nx=parseFloat(x),ny=parseFloat(y);
        return (isNaN(nx)||isNaN(ny)?x.localeCompare(y):nx-ny)*dir;});rows.forEach(function(r){tb.appendChild(r)});});});
    run();
  });
  // topbar search: saring tabel pesanan yang ada, atau buka daftar pesanan
  var top = document.querySelector('.topbar .search input, .tb .search input');
  if (top) {
    var tq = document.querySelector('[data-search="orders"]');
    if (tq && tq !== top) {
      top.addEventListener('input', function(){ tq.value = top.value; tq.dispatchEvent(new Event('input', {bubbles:true})); });
    } else if (!document.querySelector('[data-table="orders"]')) {
      top.addEventListener('keydown', function(e){
        if (e.key === 'Enter') { e.preventDefault(); location.href = 'orders.html?q=' + encodeURIComponent(top.value.trim()); }
      });
    }
  }
  var qp = new URLSearchParams(location.search).get('q');
  if (qp) { var qt = document.querySelector('[data-search="orders"]'); if (qt) { qt.value = qp; qt.dispatchEvent(new Event('input', {bubbles:true})); } }
  // petunjuk geser tabel di layar sempit
  function tableHints(){
    document.querySelectorAll('.tw').forEach(function(w){
      var card = w.closest('.card') || w.parentNode;
      var old = card.querySelector('.table-hint');
      if (w.scrollWidth > w.clientWidth + 2) {
        if (!old) { var p = document.createElement('p'); p.className = 'table-hint'; p.textContent = 'Geser tabel ke samping →'; w.parentNode.insertBefore(p, w.nextSibling); }
      } else if (old) { old.remove(); }
    });
  }
  tableHints();
  window.addEventListener('resize', tableHints);
  // select all
  document.querySelectorAll('[data-all]').forEach(function(a){a.addEventListener('change',function(){a.closest('table').querySelectorAll('tbody input[type=checkbox]').forEach(function(c){c.checked=a.checked})});});
  // tabs
  document.querySelectorAll('[data-tabs]').forEach(function(w){var bs=w.querySelectorAll('.tabs button'),ps=w.querySelectorAll('[data-panel]');
    bs.forEach(function(b,i){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-selected','false')});b.setAttribute('aria-selected','true');ps.forEach(function(p,j){p.hidden=j!==i});});});});
  // toggles
  document.querySelectorAll('.tg').forEach(function(t){t.addEventListener('click',function(){t.setAttribute('aria-checked',t.getAttribute('aria-checked')==='true'?'false':'true')});});
  // demo forms
  document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('[type=submit]');if(b){var o=b.textContent;b.textContent='Saved';setTimeout(function(){b.textContent=o},1400);}});});
})();
