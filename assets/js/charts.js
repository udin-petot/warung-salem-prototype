/* Grafik SVG sederhana untuk dashboard Warung Salem (tanpa library). */
(function(){
  var NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs){
    var n = document.createElementNS(NS, name);
    for(var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function smooth(points){
    if(points.length < 2) return '';
    var d = 'M' + points[0][0] + ',' + points[0][1];
    for(var i=0;i<points.length-1;i++){
      var p0 = points[Math.max(0,i-1)], p1 = points[i], p2 = points[i+1], p3 = points[Math.min(points.length-1,i+2)];
      var c1x = p1[0] + (p2[0]-p0[0])/6, c1y = p1[1] + (p2[1]-p0[1])/6;
      var c2x = p2[0] - (p3[0]-p1[0])/6, c2y = p2[1] - (p3[1]-p1[1])/6;
      d += ' C' + c1x + ',' + c1y + ' ' + c2x + ',' + c2y + ' ' + p2[0] + ',' + p2[1];
    }
    return d;
  }

  function label(x, y, text){
    var t = el('text', {x:x, y:y, 'text-anchor':'middle', 'class':'ax'});
    t.textContent = text;
    return t;
  }

  function area(host, labels, values, opts){
    if(!host) return;
    opts = opts || {};
    var W = 760, H = 205, L = 34, R = 10, T = 12, B = 26;
    var max = opts.max || 50, n = values.length;
    var svg = el('svg', {viewBox:'0 0 ' + W + ' ' + H, role:'img'});
    var iw = W - L - R, ih = H - T - B;
    for(var g=0; g<=4; g++){
      var gy = T + ih/4*g;
      svg.appendChild(el('line', {x1:L, y1:gy, x2:W-R, y2:gy, 'class':'grid-line'}));
    }
    var pts = values.map(function(v,i){ return [L + iw*i/(n-1), T + ih - ih*v/max]; });
    var gid = 'wa' + Math.random().toString(36).slice(2,7);
    var defs = el('defs', {});
    var grad = el('linearGradient', {id:gid, x1:'0', y1:'0', x2:'0', y2:'1'});
    grad.appendChild(el('stop', {offset:'0%', style:'stop-color:var(--blue);stop-opacity:.22'}));
    grad.appendChild(el('stop', {offset:'100%', style:'stop-color:var(--blue);stop-opacity:0'}));
    defs.appendChild(grad); svg.appendChild(defs);
    svg.appendChild(el('path', {d: smooth(pts) + ' L' + pts[n-1][0] + ',' + (T+ih) + ' L' + pts[0][0] + ',' + (T+ih) + ' Z', fill:'url(#' + gid + ')'}));
    svg.appendChild(el('path', {d: smooth(pts), fill:'none', 'class':'ln-blue', 'stroke-width':2.6, 'stroke-linecap':'round'}));
    pts.forEach(function(p,i){
      svg.appendChild(el('circle', {cx:p[0], cy:p[1], r:3.5, 'class':'dot-hollow'}));
      svg.appendChild(label(p[0], H-6, labels[i]));
    });
    (opts.yticks || [0,10,20,30,40,50]).forEach(function(v){
      var y = T + ih - ih*v/max;
      if(y < T-2 || y > T+ih+2) return;
      var t = el('text', {x:L-8, y:y+3, 'text-anchor':'end', 'class':'ax'});
      t.textContent = opts.yfmt ? opts.yfmt(v) : v; svg.appendChild(t);
    });
    if(opts.mark !== undefined){
      var mp = pts[opts.mark];
      svg.appendChild(el('line', {x1:mp[0], y1:T, x2:mp[0], y2:T+ih, 'class':'guide'}));
      svg.appendChild(el('circle', {cx:mp[0], cy:mp[1], r:5, 'class':'dot-blue', stroke:'var(--surface)', 'stroke-width':2}));
    }
    host.appendChild(svg);
  }

  function line(host, labels, a, b, opts){
    if(!host) return;
    opts = opts || {};
    var W = 760, H = 245, L = 44, R = 12, T = 16, B = 28, max = 2.5;
    var svg = el('svg', {viewBox:'0 0 ' + W + ' ' + H, role:'img'});
    var iw = W - L - R, ih = H - T - B;
    for(var g=0; g<=4; g++){
      var gy = T + ih/4*g;
      svg.appendChild(el('line', {x1:L, y1:gy, x2:W-R, y2:gy, 'class':'grid-line'}));
    }
    function pts(vals){ return vals.map(function(v,i){ return [L + iw*i/(vals.length-1), T + ih - ih*v/max]; }); }
    var pa = pts(a), pb = pts(b);
    svg.appendChild(el('path', {d:smooth(pa), fill:'none', 'class':'ln-blue', 'stroke-width':2.6, 'stroke-linecap':'round'}));
    svg.appendChild(el('path', {d:smooth(pb), fill:'none', 'class':'ln-red', 'stroke-width':2.6, 'stroke-linecap':'round'}));
    labels.forEach(function(l,i){ svg.appendChild(label(pa[i][0], H-8, l)); });
    [[0,'0'],[1,'1jt'],[2,'2jt'],[2.5,'2,5jt']].forEach(function(pair){
      var y = T + ih - ih*pair[0]/max;
      var t = el('text', {x:L-8, y:y+3, 'text-anchor':'end', 'class':'ax'});
      t.textContent = pair[1]; svg.appendChild(t);
    });
    (opts.marks || []).forEach(function(m){
      var p = (m.series === 'b' ? pb : pa)[m.i];
      svg.appendChild(el('line', {x1:p[0], y1:T, x2:p[0], y2:T+ih, 'class':'guide', opacity:'.5'}));
      svg.appendChild(el('circle', {cx:p[0], cy:p[1], r:5, 'class': m.series === 'b' ? 'dot-red' : 'dot-blue', stroke:'var(--surface)', 'stroke-width':2}));
    });
    host.appendChild(svg);
  }

  function bars(host, labels, values, max){
    if(!host) return;
    max = max || 80;
    var W = 560, H = 215, L = 34, R = 8, T = 12, B = 26;
    var svg = el('svg', {viewBox:'0 0 ' + W + ' ' + H, role:'img'});
    var iw = W - L - R, ih = H - T - B;
    for(var g=0; g<=4; g++){
      var gy = T + ih/4*g;
      svg.appendChild(el('line', {x1:L, y1:gy, x2:W-R, y2:gy, 'class':'grid-line'}));
    }
    var slot = iw/values.length, bw = Math.min(26, slot*0.48);
    values.forEach(function(v,i){
      var x = L + slot*i + (slot-bw)/2;
      var h = ih*v/max;
      svg.appendChild(el('rect', {x:x, y:T+ih-h, width:bw, height:Math.max(h,3), rx:bw/2, 'class': i%2 ? 'bar-gold' : 'bar-red'}));
      svg.appendChild(label(x+bw/2, H-6, labels[i]));
    });
    [0,20,40,60,80].forEach(function(v){
      var y = T + ih - ih*v/max;
      var t = el('text', {x:L-8, y:y+3, 'text-anchor':'end', 'class':'ax'});
      t.textContent = v; svg.appendChild(t);
    });
    host.appendChild(svg);
  }

  window.WSCharts = {area:area, line:line, bars:bars};
})();
