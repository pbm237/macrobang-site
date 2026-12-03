(function () {
  var Y = '#F5B700', PK = '#FF4F8B';
  var U = 'USA', C = 'Canada', A = 'Asia', E = 'Europe', O = 'Australia & NZ';
  function xy(lat, lon) { return { x: (lon + 180) / 3.6, y: (84 - lat) / 1.42 }; }
    var cities = {
      la:{city:'Los Angeles',lat:34.05,lon:-118.24}, sf:{city:'San Francisco',lat:37.77,lon:-122.42},
      den:{city:'Denver',lat:39.74,lon:-104.99}, tor:{city:'Toronto',lat:43.65,lon:-79.38},
      ny:{city:'New York',lat:40.71,lon:-74.0}, hk:{city:'Hong Kong',lat:22.3,lon:114.17}
    };
    var list = [
      {id:'ol',name:'Outside Lands Music Festival',c:'sf',line:'Ran sponsored social for the festival and its brand partners, before, during and after the weekend.'},
      {id:'ps',name:'Psychedelic Science',sub:'with Flying Lotus, Vic Mensa, Jim James & more',c:'den',line:'Led global comms and registration, from speakers to sponsors to the afterparties.'},
      {id:'emb',name:'Embrace Presents',sub:'400+ concerts and tours',c:'tor',line:'Marketed live music and comedy for Toronto’s biggest independent promoter. Brought 88rising artists to the city for the first time.'},
      {id:'ei',name:'Electric Island Festival',c:'tor',line:'Island festival marketing, with dates selling out in advance.'}
    ];
    var artistsData = [
      {id:'hk',name:'Macro Bang HQ',teal:true,tours:[{name:'',stops:[[40.71,-74.0,'New York','r'],[43.65,-79.38,'Toronto','l'],[34.05,-118.24,'Los Angeles','l'],[22.3,114.17,'Hong Kong','r']]}]},
      {id:'treat',name:'The Treatment × FIFA Hospitality',teal:true,line:'Cast soccer legends, entertainers and creators to front a luxury World Cup hospitality campaign, market by market.',tours:[{name:'',stops:[[49.28,-123.12,'Vancouver','r'],[33.75,-84.39,'Atlanta','r'],[32.78,-96.80,'Dallas','ld'],[25.76,-80.19,'Miami','r'],[34.05,-118.24,'Los Angeles','l'],[19.43,-99.13,'Mexico City','l']]}]},
      {id:'demi',name:'Demi Lovato',tours:[
        {name:'The Neon Lights Tour',stops:[[49.28,-123.12,U],[37.34,-121.89,U],[33.84,-117.91,U],[33.54,-112.19,U],[32.75,-97.0,U],[29.76,-95.37,U],[33.75,-84.39,U],[35.23,-80.84,U],[26.13,-80.11,U],[27.95,-82.46,U],[39.93,-75.12,U],[38.85,-77.31,U],[40.63,-75.37,U],[42.26,-71.8,U],[40.83,-74.1,U],[41.46,-72.82,U],[40.7,-73.59,U],[42.69,-83.23,U],[41.99,-87.87,U],[41.26,-95.93,U],[44.95,-93.09,U],[38.63,-90.2,U],[39.96,-83.0,U],[42.96,-85.67,U],[43.65,-79.38,U],[41.5,-81.69,U],[36.16,-86.78,U],[39.77,-86.16,U],[-23.55,-46.63,U],[-22.91,-43.17,U],[-15.79,-47.88,U],[-19.92,-43.94,U],[-30.03,-51.23,U],[-34.6,-58.38,U],[-33.45,-70.67,U],[-2.17,-79.92,U],[19.43,-99.13,U],[25.69,-100.32,U],[51.51,-0.13,U],[34.05,-118.24,U]]}]},
      {id:'zd',name:'Zeds Dead',tours:[
        {name:'Deadbeats Tour',stops:[[51.05,-114.07,C],[39.74,-104.99,U],[25.76,-80.19,U],[39.10,-94.58,U],[48.43,-123.37,C],[40.76,-111.89,U],[42.98,-81.25,C],[44.05,-123.09,U],[41.88,-87.63,U],[37.77,-122.42,U],[36.16,-86.78,U]]},
        {name:'Deadbeats Tour',stops:[[21.31,-157.86,U],[40.76,-111.89,U],[51.05,-114.07,C],[39.65,-105.19,U],[45.42,-75.70,C],[45.50,-73.57,C],[43.65,-79.38,C],[32.78,-96.80,U],[44.98,-93.27,U],[40.71,-74.0,U],[26.37,-80.13,U],[36.17,-115.14,U],[44.05,-123.09,U],[41.88,-87.63,U],[42.33,-83.05,U],[47.61,-122.33,U]]},
        {name:'Deadrocks at Red Rocks',stops:[[39.665,-105.205,U]]},
        {name:'Deadbeats Tour',stops:[[43.64,-79.42,C],[25.78,-80.19,U],[40.82,-73.88,U]]},
        {name:'Creamfields Hong Kong',stops:[[22.32,113.94,A]]},
        {name:'Lollapalooza',br:true,stops:[[41.88,-87.62,U]]},
        {name:'HARD Summer',stops:[[34.09,-117.50,U]]},
        {name:'Electric Zoo\u00a0&\u00a0more',stops:[[40.79,-73.92,U]]},
        {name:'',stops:[[39.35,-76.68,U],[41.11,-75.45,U],[30.29,-82.98,U]]},
        {name:'',stops:[[31.23,121.47,A],[-6.15,106.85,A],[-34.93,138.60,O],[-27.47,153.03,O],[-32.93,151.78,O],[39.29,-76.61,U],[45.12,-92.67,U],[41.41,-75.66,U],[45.42,-75.70,C]]}]},
      {id:'rezz',name:'Rezz',tours:[
        {name:'Mass Manipulation World Tour',stops:[[40.71,-74.0,U],[31.76,-106.49,U],[19.08,72.88,A],[28.61,77.21,A],[-8.65,115.22,A],[22.32,114.17,A],[35.68,139.69,A],[29.95,-90.07,U],[39.95,-75.17,U],[39.89,-82.42,U],[43.65,-79.38,C],[42.96,-85.67,U],[43.07,-89.40,U],[42.49,-83.14,U],[41.88,-87.63,U],[36.17,-115.14,U],[45.52,-122.68,U],[47.61,-122.33,U],[42.36,-71.06,U],[44.98,-93.27,U],[33.75,-84.39,U],[35.47,-97.52,U],[37.77,-122.42,U],[33.31,-111.84,U],[39.74,-104.99,U],[51.51,-0.13,E],[47.50,19.04,E],[48.11,-1.68,E],[-38.66,178.02,O],[-31.95,115.86,O],[-27.47,153.03,O],[-34.93,138.60,O]]},
        {name:'Certain Kind of Magic Tour',stops:[[42.36,-71.06,U],[44.98,-93.27,U],[29.76,-95.37,U],[34.05,-118.24,U],[39.65,-105.19,U],[43.65,-79.38,C]]},
        {name:'Rezz Rocks at Red Rocks',stops:[[39.665,-105.205,U]]},
        {name:'Coachella',br:true,stops:[[33.68,-116.24,U]]},
        {name:'Ultra Music Festival',stops:[[25.78,-80.19,U]]},
        {name:'Road to Ultra Asia',stops:[[19.08,72.88,A],[28.61,77.21,A],[25.03,121.57,A],[22.32,114.17,A]]},
        {name:'EDC',stops:[[36.27,-115.01,U],[28.54,-81.38,U]]},
        {name:'EDC Japan',stops:[[35.61,140.11,A]]},
        {name:'Electric Forest',stops:[[43.51,-86.35,U]]},
        {name:'Electric Zoo',stops:[[40.79,-73.92,U]]},
        {name:'Tomorrowland',stops:[[51.09,4.37,E]]},
        {name:'Lollapalooza\u00a0&\u00a0more',stops:[[41.88,-87.62,U],[48.86,2.35,E]]},
        {name:'',stops:[[29.95,-90.07,U],[27.95,-82.46,U],[39.33,-82.10,U],[41.84,-75.38,U],[45.42,-75.70,C],[45.50,-73.57,C],[43.65,-79.38,C],[49.19,-117.28,C],[-8.65,115.22,A],[-38.66,178.02,O]]}]},
      {id:'adid',name:'All Day I Dream',tours:[
        {name:'Journeys of 2018 World Tour',stops:[[-25.43,-49.27,'Curitiba'],[25.20,55.27,'Dubai'],[51.51,-0.13,E],[47.38,8.54,E],[38.91,1.43,E],[41.39,2.17,E],[40.71,-74.0,U],[41.01,28.98,E],[64.15,-21.94,E],[37.45,25.33,E],[37.77,-122.42,U],[34.05,-118.24,U],[45.50,-73.57,C],[43.65,-79.38,C],[40.71,-74.0,U],[38.91,1.43,E],[51.09,4.37,E],[52.52,13.40,E],[37.45,25.33,E],[52.40,4.62,E],[38.91,1.43,E],[41.88,-87.63,U],[40.71,-74.0,U],[38.91,1.43,E],[37.14,-8.54,E],[34.05,-118.24,U],[37.80,-122.27,U],[36.17,-115.14,U],[39.74,-104.99,U],[-26.91,-48.66,'Itajai'],[52.37,4.90,E],[25.76,-80.19,U],[34.05,-118.24,U]]}]},
      {id:'djj',name:'DJ Jazzy Jeff',tours:[
        {name:'The F.O.R.C.E. Live, Hip-Hop 50 Tour',stops:[[39.29,-76.61,U],[41.50,-81.69,U],[41.88,-87.63,U],[42.33,-83.05,U],[43.65,-79.38,C],[33.75,-84.39,U],[35.15,-90.05,U],[32.76,-97.33,U],[29.76,-95.37,U],[35.08,-106.65,U],[39.74,-104.99,U],[37.77,-122.42,U],[36.17,-115.14,U],[34.05,-118.24,U],[35.23,-80.84,U],[35.78,-78.64,U],[38.91,-77.04,U],[42.36,-71.06,U]]}]},
      {id:'yym',name:'Yo-Yo Ma',teal:true,tours:[
        {name:'Tanglewood, the Berkshires',where:'',stops:[[42.35,-73.31,'Tanglewood','r']]}]},
      {id:'jet',name:'jetsonmade',teal:true,line:'Launched BoyMeetSpace Academy and a music label for music producers.',tours:[
        {name:'Atlanta',where:'',stops:[[33.75,-84.39,'Atlanta','r']]}]},
      {id:'skrl',name:'Skrillex',tours:[
        {name:'The Mothership Tour',stops:[[35.78,-78.64,U],[36.85,-76.29,U],[39.29,-76.61,U],[38.91,-77.04,U],[37.54,-77.44,U],[39.95,-75.17,U],[40.46,-74.36,U],[40.71,-74.0,U],[42.89,-78.88,U],[43.05,-76.15,U],[43.66,-70.26,U]]}]},
      {id:'kk',name:'Keys N Krates',tours:[
        {name:'Cura World Tour',stops:[[42.89,-78.88,U],[43.05,-76.15,U],[44.48,-73.21,U],[39.95,-75.17,U],[38.03,-78.48,U],[35.23,-80.84,U],[35.60,-82.55,U],[35.96,-83.92,U],[38.63,-90.20,U],[38.95,-92.33,U],[39.10,-94.58,U],[40.59,-105.08,U],[40.01,-105.27,U],[39.19,-106.82,U],[36.15,-95.99,U],[30.27,-97.74,U],[32.78,-96.80,U],[29.76,-95.37,U],[53.55,-113.49,C],[32.22,-110.97,U],[33.45,-112.07,U],[32.72,-117.16,U],[34.05,-118.24,U],[37.77,-122.42,U],[35.28,-120.66,U],[44.05,-123.09,U],[43.62,-116.20,U],[45.52,-122.68,U],[47.61,-122.33,U],[47.66,-117.43,U],[43.07,-89.40,U],[42.96,-85.67,U],[43.04,-87.91,U],[41.88,-87.63,U],[42.33,-83.05,U],[42.36,-71.06,U],[40.68,-73.94,U],[39.29,-76.61,U],[-27.47,153.03,O],[-28.64,153.61,O],[-36.85,174.76,O],[-33.87,151.21,O],[-31.95,115.86,O],[51.51,-0.13,E],[52.09,5.12,E],[47.50,19.04,E],[53.55,9.99,E],[50.94,6.96,E],[52.52,13.40,E],[48.21,16.37,E],[43.65,-79.38,C]]},
        {name:'Sónar Hong Kong',stops:[[22.30,114.17,A]]},
        {name:'Ultra Music Festival',stops:[[25.78,-80.19,U]]},
        {name:'Electric Forest',stops:[[43.51,-86.35,U]]},
        {name:'Spring Awakening',stops:[[41.88,-87.63,U]]},
        {name:'Paradiso',stops:[[47.10,-119.99,U]]},
        {name:'Phoenix Lights',stops:[[33.45,-112.07,U]]},
        {name:'Middlelands\u00a0&\u00a0more',stops:[[30.26,-95.83,U]]},
        {name:'',stops:[[40.73,-73.99,U],[32.78,-96.80,U],[38.91,-77.04,U],[34.05,-118.24,U],[32.72,-117.16,U],[33.31,-111.84,U],[42.22,-79.83,U]]}]},
      {id:'gt',name:'Grandtheft',tours:[
        {name:'Easy Go Tour',stops:[[39.57,2.65,E],[41.39,2.17,E],[51.81,5.73,E],[51.51,-0.13,E],[50.11,8.68,E],[45.86,9.40,E],[59.33,18.07,E],[47.68,16.58,E],[51.56,5.09,E],[53.34,-2.63,E],[52.30,4.69,E]]},
        {name:'Steve Aoki Kolony Tour',stops:[[38.91,-77.04,U]]},
        {name:'Ultra Music Festival',stops:[[25.78,-80.19,U]]},
        {name:'Creamfields\u00a0&\u00a0more',stops:[[53.34,-2.63,E]]},
        {name:'',stops:[[33.75,-84.39,U],[43.04,-87.91,U],[39.74,-104.99,U],[48.20,15.62,E],[34.11,-117.29,U],[39.29,-76.61,U]]},
        {name:'',stops:[[55.75,37.62,E],[31.23,121.47,A],[35.68,139.69,A],[21.03,105.85,A],[-6.20,106.85,A]]}]}
    ];

  var seq = ['ol', 'demi', 'emb', 'zd', 'rezz', 'hk', 'djj', 'skrl', 'treat', 'gt', 'ps', 'adid', 'ei', 'kk'];
  var map = document.getElementById('map'), layer = document.getElementById('map-layer');
  var nameEl = document.getElementById('cap-name'), tourEl = document.getElementById('cap-tours');
  var fadeEls = [layer, nameEl, tourEl];
  var active = null, paused = false, ft = null;

  // project pins (hoverable)
  var pinEls = {};
  Object.keys(cities).forEach(function (k) {
    var p = list.filter(function (x) { return x.c === k; })[0]; if (!p) return;
    var q = xy(cities[k].lat, cities[k].lon);
    var b = document.createElement('button');
    b.className = 'pin'; b.setAttribute('aria-label', cities[k].city);
    b.style.left = q.x + '%'; b.style.top = q.y + '%';
    b.addEventListener('mouseenter', function () { go(p.id, true); });
    b.addEventListener('focus', function () { go(p.id, true); });
    b.addEventListener('click', function () { go(p.id, true); });
    map.appendChild(b); pinEls[k] = b;
  });
  map.parentNode.addEventListener('mouseleave', function () { paused = false; });
  // keep arc lines ~1.4px on screen at any width (scaling the stroke, not the dash, so lines reach their end points)
  function setStroke() { if (map.clientWidth) map.style.setProperty('--sw', (1400 / map.clientWidth).toFixed(3)); }
  setStroke(); window.addEventListener('resize', setStroke);

  function label(text, q, side, color) {
    var d = document.createElement('div'); d.className = 'map-label'; d.textContent = text;
    d.style.left = q.x + '%'; d.style.top = q.y + '%'; d.style.color = color;
    var dy = side.charAt(1) === 'd' ? 'calc(-50% + 18px)' : '-50%'; // 'ld'/'rd' nudge a label down
    d.style.transform = side.charAt(0) === 'l' ? 'translate(calc(-100% - 14px),' + dy + ')' : 'translate(14px,' + dy + ')';
    layer.appendChild(d);
  }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function arcPath(a, b) {
    var x1 = a.x * 10, y1 = a.y * 3.9444, x2 = b.x * 10, y2 = b.y * 3.9444;
    var dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy);
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.min(140, d * 0.28);
    return 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
  }
  function render(id) {
    layer.innerHTML = ''; tourEl.textContent = '';
    Object.keys(pinEls).forEach(function (k) { pinEls[k].classList.remove('on'); pinEls[k].classList.remove('dim'); });
    var art = artistsData.filter(function (a) { return a.id === id; })[0];
    if (art) {
      Object.keys(pinEls).forEach(function (k) { pinEls[k].classList.add('dim'); });
      var gold = !!art.teal, seen = {};
      var svg = document.createElementNS(SVGNS, 'svg');
      svg.setAttribute('viewBox', '0 0 1000 394.44'); svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('class', 'arcs' + (gold ? ' gold' : '')); layer.appendChild(svg);
      var total = 0; art.tours.forEach(function (t) { total += Math.max(0, t.stops.length - 1); });
      var step = total ? Math.min(220, 2600 / total) : 0, n = 0, lit = {};
      art.tours.forEach(function (t) {
        var prev = null;
        t.stops.forEach(function (s) {
          var q = xy(s[0], s[1]), delay = 0;
          if (prev && !(prev.x === q.x && prev.y === q.y)) {
            var p = document.createElementNS(SVGNS, 'path');
            p.setAttribute('d', arcPath(prev, q)); p.setAttribute('pathLength', '1');
            p.style.animationDelay = (n * step) + 'ms'; svg.appendChild(p);
            delay = n * step + 700; n++;
          }
          prev = q;
          var key = q.x.toFixed(2) + ',' + q.y.toFixed(2);
          if (!lit[key]) {
            lit[key] = 1;
            var d = document.createElement('div');
            d.className = 'light ' + (gold ? 'gold' : 'pink'); d.style.left = q.x + '%'; d.style.top = q.y + '%';
            d.style.animationDelay = delay + 'ms'; layer.appendChild(d);
          }
          if (s[3] && !seen[s[2]]) { seen[s[2]] = 1; label(s[2], q, s[3], '#075E6E'); }
        });
      });
      nameEl.textContent = art.name;
      if (!gold) {
        var names = [], txt = ''; art.tours.forEach(function (t) {
          if (!t.name || names.indexOf(t.name) >= 0) return;
          txt += names.length ? (t.br ? '\n' : '  \u00b7  ') : ''; txt += t.name; names.push(t.name); });
        tourEl.textContent = txt; // a tour with br:true starts a new line
      }
    } else {
      var p = list.filter(function (x) { return x.id === id; })[0];
      pinEls[p.c].classList.add('on');
      label(cities[p.c].city, xy(cities[p.c].lat, cities[p.c].lon), 'r', '#075E6E');
      nameEl.textContent = p.name;
      tourEl.textContent = p.sub || '';
    }
    var btns = document.querySelectorAll('.nm');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-id') === id);
  }
  function go(id, pause) {
    if (pause) paused = true;
    if (id === active) return;
    clearTimeout(ft);
    fadeEls.forEach(function (e) { e.style.opacity = 0; });
    Object.keys(pinEls).forEach(function (k) { pinEls[k].classList.remove('on'); });
    ft = setTimeout(function () { active = id; render(id); fadeEls.forEach(function (e) { e.style.opacity = 1; }); }, active ? 1000 : 0);
  }
  // names in the list light up the map
  var nmBtns = document.querySelectorAll('.nm');
  for (var b = 0; b < nmBtns.length; b++) (function (btn) {
    var id = btn.getAttribute('data-id');
    btn.addEventListener('mouseenter', function () { go(id, true); });
    btn.addEventListener('focus', function () { go(id, true); });
    btn.addEventListener('mouseleave', function () { paused = false; });
    btn.addEventListener('click', function () {
      go(id, true);
      var r = map.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) map.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  })(nmBtns[b]);
  // stars in the night sky
  var sky = document.querySelector('.stars');
  if (sky) for (var st = 0; st < 16; st++) {
    var e = document.createElement('i'); e.className = 'star';
    var top = 35 + Math.random() * 62;
    e.style.left = (Math.random() * 100) + '%'; e.style.top = top + '%';
    e.style.setProperty('--d', (2.5 + Math.random() * 4) + 's'); e.style.setProperty('--dl', (-Math.random() * 6) + 's');
    if (Math.random() < .1) { e.style.width = '3px'; e.style.height = '3px'; }
    sky.appendChild(e);
  }
  go(seq[0]);
  setInterval(function () { if (paused) return; go(seq[(seq.indexOf(active) + 1) % seq.length]); }, 9000);
})();
