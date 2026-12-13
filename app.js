// Ball Hard Merch v16.0.0 — master workflow: HTML splash, NO service worker, NO redirect.
// v2: Arena auto-pulls latest @Ball_Hard uploads via YouTube RSS (no API key).
// v3: Animated arena splash (spinning ring loader, falling confetti,
//     jumbotron/crowd shimmer) on initial load AND when entering the store.
//     Fades when the store iframe loads (min display so the animation reads)
//     or after ~6.5s max, then removed from DOM. Store loads behind splash.
(function () {
  var cfg = window.BALL_HARD_CONFIG || {};
  var splash = document.getElementById('splash');
  var center = document.getElementById('center');
  var arenaPage = document.getElementById('arenaPage');
  var storeBar = document.getElementById('storeBar');
  var storeGate = document.getElementById('storeGate');
  var frame = document.getElementById('storeFrame');
  var frameLoaded = false;

  if (cfg.STORE_URL) {
    frame.src = cfg.STORE_URL;
    document.getElementById('storeOpen').href = cfg.STORE_URL;
    var gateBtn = document.getElementById('gateBtn');
    gateBtn.href = cfg.STORE_URL; gateBtn.hidden = false;
    document.getElementById('gateText').textContent =
      'The store is taking a while to load in here. Tap below to open it directly.';
  }
  frame.addEventListener('load', function () { if (cfg.STORE_URL) frameLoaded = !iframeBlocked(); });
  var catalog = window.BALL_HARD_CATALOG || {products:[],videos:[]};
  var storeGrid=document.getElementById('storeGrid');
  (function renderProducts(){
    var g=document.getElementById('productGrid');
    catalog.products.forEach(function(p){
      var a=document.createElement('a');a.className='product-card';a.href=p.url;a.target='_blank';a.rel='noopener';
      var img=document.createElement('img');img.src=p.image;img.alt=p.name;img.loading='lazy';
      var b=document.createElement('b');b.textContent=p.name;
      var s=document.createElement('span');s.textContent=p.price+'  ·  Buy on Printify ↗';
      a.appendChild(img);a.appendChild(b);a.appendChild(s);g.appendChild(a);
    });
  })();
  var storeScene=document.getElementById('storeScene');
  function showGrid(){document.body.classList.remove('shopping');storeBar.hidden=true;storeGate.hidden=true;arenaPage.hidden=true;center.style.display='none';storeScene.hidden=true;storeGrid.hidden=false;}
  function showShop(){document.body.classList.remove('shopping');storeBar.hidden=true;storeGate.hidden=true;arenaPage.hidden=true;center.style.display='none';storeGrid.hidden=true;storeScene.hidden=false;}
  function iframeBlocked(){
    try{var d=frame.contentDocument;return !d||d.URL==='about:blank';}catch(e){return false;} /* cross-origin throw = really loaded */
  }


  /* ================= ANIMATED ARENA SPLASH =================
     One reusable overlay: the node in index.html paints instantly on load;
     a clean clone of it is re-inserted every time the store is entered.
     Dismissal: after a minimum display (so the ring/confetti read), fade
     as soon as the store iframe has loaded — or at ~6.5s, whichever first.
     Always removed from DOM after the fade; confetti rAF is cancelled. */
  var splashClone = splash.cloneNode(true);
  splashClone.removeAttribute('id');
  var splashActive = false;
  var reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function startConfetti(node) {
    var canvas = node.querySelector('.confetti');
    if (!canvas || reducedMotion) return function () {};
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, raf = 0, stopped = false;
    var colors = ['#f57c00', '#ffb74d', '#ffd54f', '#ff5252', '#ff80ab',
                  '#4dd0e1', '#82b1ff', '#ffffff'];
    var pieces = [];
    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(anywhere) {
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -14 - Math.random() * H * 0.25,
        w: 4 + Math.random() * 6, h: 6 + Math.random() * 9,
        vy: 55 + Math.random() * 95,          /* px/sec fall */
        sway: 14 + Math.random() * 30,        /* side-to-side drift */
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 7,
        color: colors[(Math.random() * colors.length) | 0],
        round: Math.random() < 0.3
      };
    }
    resize();
    var count = Math.round(Math.min(110, Math.max(55, W / 5)));
    for (var i = 0; i < count; i++) pieces.push(spawn(true));
    var last = performance.now();
    function tick(now) {
      if (stopped) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < pieces.length; j++) {
        var p = pieces[j];
        p.y += p.vy * dt;
        p.phase += dt * 2.4;
        p.rot += p.vr * dt;
        if (p.y > H + 16) pieces[j] = p = spawn(false);
        var x = p.x + Math.sin(p.phase) * p.sway * 0.35;
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill();
        } else {
          /* flutter: squash width as the piece "turns" */
          var sq = Math.abs(Math.cos(p.phase * 1.7)) * 0.85 + 0.15;
          ctx.fillRect(-p.w * sq / 2, -p.h / 2, p.w * sq, p.h);
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return function stop() {
      stopped = true;
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, W, H);
    };
  }

  function startSparkles(node) {
    var box = node.querySelector('.sparkles');
    if (!box || reducedMotion) return;
    box.innerHTML = '';
    /* twinkles clustered on the jumbotron fireworks + a few over the crowd */
    for (var i = 0; i < 26; i++) {
      var s = document.createElement('i');
      var onJumbo = i < 18;
      s.style.left = (onJumbo ? 57 + Math.random() * 38
                              : 48 + Math.random() * 38) + '%';
      s.style.top = (onJumbo ? 6 + Math.random() * 15
                             : 38 + Math.random() * 16) + '%';
      var size = 2 + Math.random() * 3.5;
      s.style.width = size + 'px'; s.style.height = size + 'px';
      s.style.animationDelay = (Math.random() * 1.6) + 's';
      s.style.animationDuration = (1.1 + Math.random() * 1.3) + 's';
      box.appendChild(s);
    }
  }

  /* Show the splash; minMs = shortest time it stays up. Calls onDone after
     it has faded AND been removed from the DOM. */
  function runSplash(node, minMs, onDone) {
    splashActive = true;
    node.classList.remove('fade');
    startSparkles(node);
    var stopConfetti = startConfetti(node);
    var started = Date.now();
    var poll = setInterval(function () {
      var elapsed = Date.now() - started;
      var ready = !cfg.STORE_URL || frameLoaded || location.protocol==='file:';
      if ((elapsed >= minMs && ready) || elapsed >= 6500) {
        clearInterval(poll);
        node.classList.add('fade');
        setTimeout(function () {
          stopConfetti();
          if (node.parentNode) node.parentNode.removeChild(node);
          splashActive = false;
          if (onDone) onDone();
        }, 650);
      }
    }, 100);
  }

  /* Initial load: splash is already in the DOM painting. */
  runSplash(splash, 5100);

  /* Store entry: fresh clone over everything while the store shows behind. */
  function enterStoreWithSplash() {
    if (splashActive) return;
    var node = splashClone.cloneNode(true);
    document.body.appendChild(node);
    showStore();
    runSplash(node, 4800);
  }

  function showCenter() {
    document.body.classList.remove('shopping', 'door-open');
    arenaPage.hidden = true; storeBar.hidden = true; storeGate.hidden = true; storeGrid.hidden = true; storeScene.hidden = true;
    center.style.display = '';
  }
  function showStore() { showShop(); }
  document.getElementById('arenaChoice').addEventListener('click', function () {
    arenaPage.hidden = false; center.style.display = 'none';
  });
  document.getElementById('doorChoice').addEventListener('click', function () {
    if (splashActive) return;
    /* merch shop hotspot -> animated arena splash covers the store load */
    enterStoreWithSplash();
  });
  document.getElementById('arenaToStore').addEventListener('click', enterStoreWithSplash);
  Array.prototype.forEach.call(document.querySelectorAll('[data-back]'), function (b) {
    b.addEventListener('click', showCenter);
  });
  var yt = document.getElementById('ytLink');
  if (cfg.YOUTUBE_CHANNEL_URL) yt.href = cfg.YOUTUBE_CHANNEL_URL;

  /* ================= ARENA: YouTube RSS auto-pull (no API key) =================
     1) Resolve channel ID from the @handle (config ID wins, then localStorage
        cache, then fetch the channel page through a CORS proxy and parse it).
     2) Fetch https://www.youtube.com/feeds/videos.xml?channel_id=UC...
        (direct first, then CORS proxies — YouTube sends no CORS headers).
     3) Render thumbnail grid; tap plays youtube-nocookie embed inside the
        app-themed player (modestbranding; logos only on tap/hover per YT).
     Any failure -> status message + channel link button stays as fallback. */
  var PROXIES = [
    function (u) { return 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u); },
    function (u) { return 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u); },
    function (u) { return 'https://corsproxy.io/?url=' + encodeURIComponent(u); }
  ];
  var arenaStatus = document.getElementById('arenaStatus');
  var bleachers = document.getElementById('bleachers');
  var moreBtn = document.getElementById('moreVideos');
  var allVideos = [], crowdPage = 0, subOffset = 0, subbing = false, autoSub = false, autoTimer = null;
  var arenaLoaded = false;

  function fetchText(url, useProxies) {
    var attempts = [url];
    if (useProxies) PROXIES.forEach(function (p) { attempts.push(p(url)); });
    var i = 0;
    function next() {
      if (i >= attempts.length) return Promise.reject(new Error('all fetches failed'));
      var u = attempts[i++];
      var ctrl = ('AbortController' in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : null;
      return fetch(u, ctrl ? { signal: ctrl.signal } : undefined)
        .then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error(r.status); return r.text(); })
        .catch(function (e) { if (timer) clearTimeout(timer); if (i < attempts.length) return next(); throw e; });
    }
    return next();
  }

  function resolveChannelId() {
    if (cfg.YOUTUBE_CHANNEL_ID) return Promise.resolve(cfg.YOUTUBE_CHANNEL_ID);
    try {
      var cached = localStorage.getItem('ballHardChannelId');
      if (cached && /^UC[\w-]{22}$/.test(cached)) return Promise.resolve(cached);
    } catch (e) {}
    return fetchText(cfg.YOUTUBE_CHANNEL_URL, true).then(function (html) {
      var m = html.match(/"channelId":"(UC[\w-]{22})"/) ||
              html.match(/"externalId":"(UC[\w-]{22})"/) ||
              html.match(/channel\/(UC[\w-]{22})/);
      if (!m) throw new Error('channel id not found');
      try { localStorage.setItem('ballHardChannelId', m[1]); } catch (e) {}
      return m[1];
    });
  }

  function parseFeed(xmlText) {
    var doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    var entries = doc.getElementsByTagName('entry');
    var videos = [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      var idEl = e.getElementsByTagName('yt:videoId')[0] || e.getElementsByTagName('videoId')[0];
      var titleEl = e.getElementsByTagName('title')[0];
      var pubEl = e.getElementsByTagName('published')[0];
      if (!idEl) continue;
      var id = idEl.textContent.trim();
      videos.push({
        id: id,
        title: titleEl ? titleEl.textContent.trim() : 'Ball Hard video',
        published: pubEl ? pubEl.textContent.trim() : '',
        thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'
      });
    }
    return videos;
  }

  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  /* v14: LOWER-ANGLE REALISTIC SCENES (no balcony, two hoops, 5v5) — v13 scenes replaced; — tiny SVG guys REMOVED. Generated scene stills
     (arena-scene-a/b = two moments of same run, arena-scene-door = guys
     walking in/out) fill a 16:9 stage; invisible hotspots sit over the
     realistic court (10) + sideline (10) people. Hover/tap person =
     thought-memory cloud; tap again = jumbotron. DOOR hotspot (invisible,
     electric neon glow on hover) or Sub button = fade to door scene,
     fade to the other court scene, videos advance by only 5 (partial,
     realistic rotation — not everybody changes; sideline guys check in,
     some sit, new guys arrive over rotations). Cycles all videos, loops;
     as catalog/RSS grows toward 100+, same rotation covers them. */
  var sceneIdx = 0; /* 0=A 1=B */
  var SCENES = [
   {cls:'scene-a', spots:[
     /* court 5 green Untamed */[9.7,61],[19,70],[49,76],[57,58],[67.5,69],
     /* court 5 orange Ball Hard */[15.3,59],[19,50],[29.7,59],[62,61],[76,63],
     /* sideline + bleachers */[25.5,49],[38,49],[47.5,49],[54.5,49],[12,84],
     [32.5,49],[41,47],[44,49],[50,49],[56,90]]},
   {cls:'scene-b', spots:[
     [13,62],[17.8,62],[30.5,65],[36.5,56],[38.5,67],
     [25,67],[26.5,50],[44,59],[46.5,66],[52.5,65],
     [58,55],[63,55],[69.5,57],[73,57],[18,82],
     [60.5,55],[77.5,57],[47.5,50],[50,51],[28,84]]}
  ];
  function updateArenaStatus(prefix) {
    arenaStatus.textContent = prefix + ' ' + allVideos.length +
      ' games — hover/tap a player or sideline guy, tap the cloud to watch · tap a 🚪 door for next run';
  }
  function clearSelected(){arenaPage.querySelectorAll('.selected').forEach(function(x){x.classList.remove('selected')});}
  function makePersonButton(v,i,spot){
    var team=i<5?'untamed':(i<10?'ballhard':'sideline');
    var p=document.createElement('button');
    p.className='person-hotspot team-'+team+(spot[0]<22?' edge-left':spot[0]>78?' edge-right':'')+(spot[1]<52?' cloud-below':'');
    p.dataset.videoId=v.id; p.dataset.spot=String(i);
    p.style.left=spot[0]+'%'; p.style.top=spot[1]+'%';
    p.setAttribute('aria-label','Video: '+v.title+'. Tap for memory preview, tap again to watch.');
    var bubble=document.createElement('span'); bubble.className='thought-bubble';
    var img=document.createElement('img'); img.src=v.thumb; img.alt=''; img.loading='lazy';
    var t=document.createElement('b'); t.textContent=v.title;
    var d=document.createElement('small');
    d.textContent=(team==='untamed'?'🟢 Untamed':team==='ballhard'?'🟠 Ball Hard':'🏀 Got next')+
      (fmtDate(v.published)?' · '+fmtDate(v.published):'')+' · ▶ tap again: watch';
    bubble.appendChild(img);bubble.appendChild(t);bubble.appendChild(d);
    p.appendChild(bubble);
    p.addEventListener('click',function(){if(subbing)return;
      if(p.classList.contains('selected')){openPlayer(v);return;}
      clearSelected();p.classList.add('selected');});
    p.addEventListener('mouseenter',function(){if(!subbing){clearSelected();p.classList.add('selected');}});
    p.addEventListener('mouseleave',function(){p.classList.remove('selected');});
    p.addEventListener('focus',function(){if(!subbing){clearSelected();p.classList.add('selected');}});
    p.addEventListener('blur',function(){p.classList.remove('selected');});
    return p;
  }
  function showScene(cls){
    arenaPage.querySelectorAll('.arena-scene').forEach(function(im){
      im.classList.toggle('on',im.classList.contains(cls));});
  }
  function renderCrowd(){
    bleachers.innerHTML='';
    if(!allVideos.length)return;
    var spots=SCENES[sceneIdx].spots;
    var n=Math.min(spots.length,allVideos.length); /* never duplicate a video */
    for(var i=0;i<n;i++){
      var v=allVideos[(subOffset+i)%allVideos.length];
      bleachers.appendChild(makePersonButton(v,i,spots[i]));
    }
    var canSub=allVideos.length>5;
    moreBtn.hidden=!canSub;
    document.getElementById('autoRotate').hidden=!canSub;
  }
  function substitute(){
    if(subbing||allVideos.length<=5)return;
    subbing=true; clearSelected();
    arenaStatus.textContent='🚪 Next run coming in the door…';
    bleachers.classList.add('fading');
    showScene('scene-door'); /* guys walking in/out */
    setTimeout(function(){
      subOffset=(subOffset+5)%allVideos.length; /* partial rotation */
      sceneIdx=1-sceneIdx;
      renderCrowd();
      showScene(SCENES[sceneIdx].cls);
      bleachers.classList.remove('fading');
      updateArenaStatus('🔥 New run on court!');
      setTimeout(function(){subbing=false;},700);
    },1700);
  }
  moreBtn.addEventListener('click',substitute);
  ['doorLeft','doorRight'].forEach(function(id){
    document.getElementById(id).addEventListener('click',substitute);});
  var autoBtn=document.getElementById('autoRotate');
  function setAutoSub(on){
    autoSub=on; autoBtn.setAttribute('aria-pressed',String(on));
    autoBtn.textContent=on?'🔁 Auto-sub: ON':'🔁 Auto-sub: OFF';
    if(autoTimer){clearInterval(autoTimer);autoTimer=null;}
    if(on)autoTimer=setInterval(function(){
      if(arenaPage.hidden||!document.getElementById('playerOverlay').hidden)return;
      if(arenaPage.querySelector('.selected'))return;
      substitute();},30000);
    try{localStorage.setItem('ballHardAutoSub',on?'1':'0');}catch(e){}
  }
  autoBtn.addEventListener('click',function(){setAutoSub(!autoSub);});
  try{if(localStorage.getItem('ballHardAutoSub')==='1')setAutoSub(true);}catch(e){}

  function loadArena() {
    if (arenaLoaded) return;
    arenaLoaded = true;
    /* Baked-in fallback first: arena works on file:// / RSS-CORS failure. */
    if (catalog.videos && catalog.videos.length) {
      allVideos = catalog.videos; crowdPage = 0; subOffset = 0; renderCrowd(); updateArenaStatus('🏀 Tip-off!');
    }
    if (!cfg.YOUTUBE_CHANNEL_URL) return;
    resolveChannelId()
      .then(function (channelId) {
        arenaPage.dataset.channelId = channelId;
        return fetchText('https://www.youtube.com/feeds/videos.xml?channel_id=' + channelId, true);
      })
      .then(function (xml) {
        var videos = parseFeed(xml);
        if (!videos.length) return;
        arenaPage.dataset.videoCount = String(videos.length);
        allVideos = videos; crowdPage = 0; subOffset = subOffset % videos.length; renderCrowd(); updateArenaStatus('🔥 Latest games!');
      })
      .catch(function () { /* fallback list already showing */ });
  }
  document.getElementById('arenaChoice').addEventListener('click', loadArena);

  /* ---------- in-app player ---------- */
  var overlay = document.getElementById('playerOverlay');
  var frameBox = document.getElementById('playerFrameBox');
  var playerTitle = document.getElementById('playerTitle');
  function openPlayer(v) {
    playerTitle.textContent = v.title;
    frameBox.innerHTML = '';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + v.id +
            '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    f.title = v.title;
    f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    frameBox.appendChild(f);
    overlay.hidden = false;
    overlay.classList.remove('zooming'); void overlay.offsetWidth; overlay.classList.add('zooming');
  }
  function closePlayer() {
    overlay.hidden = true; overlay.classList.remove('zooming');
    frameBox.innerHTML = ''; /* removing iframe stops playback */
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }
  document.getElementById('playerClose').addEventListener('click', closePlayer);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closePlayer(); });
  document.getElementById('playerFs').addEventListener('click', function () {
    var wrap = document.getElementById('playerWrap');
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (wrap.requestFullscreen) wrap.requestFullscreen().catch(function () {});
  });
  /* ================= v4 ENTRANCE LIFE =================
     Twinkling stars, fireworks sparkles over the arena roof, and tiny
     people walking the plaza paths toward the Arena / Merch Shop doors
     (canvas figures, %-paths so they track the art box). Walkers pause
     whenever the entrance isn't the visible screen. */
  (function entranceLife() {
    var art = document.querySelector('.entrance-art');
    if (!art) return;
    var stars = art.querySelector('.entrance-stars');
    var sparks = art.querySelector('.entrance-sparkles');
    if (!reducedMotion) {
      for (var i = 0; i < 42; i++) {
        var s = document.createElement('i');
        s.style.left = (Math.random() * 98) + '%';
        s.style.top = (Math.random() * 15) + '%';
        var sz = 1.4 + Math.random() * 2.2;
        s.style.width = sz + 'px'; s.style.height = sz + 'px';
        s.style.animationDelay = (Math.random() * 2.4) + 's';
        s.style.animationDuration = (1.8 + Math.random() * 1.8) + 's';
        stars.appendChild(s);
      }
      for (var j = 0; j < 22; j++) {
        var f = document.createElement('i');
        f.style.left = (22 + Math.random() * 42) + '%';   /* over arena roof */
        f.style.top = (3 + Math.random() * 15) + '%';
        var fz = 2 + Math.random() * 3.4;
        f.style.width = fz + 'px'; f.style.height = fz + 'px';
        f.style.animationDelay = (Math.random() * 1.7) + 's';
        f.style.animationDuration = (1.2 + Math.random() * 1.2) + 's';
        sparks.appendChild(f);
      }
    }
    var canvas = art.querySelector('.walkers');
    if (!canvas || reducedMotion) return;
    var ctx = canvas.getContext('2d');
    /* plaza paths in % of art box: [from, to] — doors: arena ~47/48, shop ~76/50 */
    var pathsPortrait = [
      [[52, 99], [47, 49]], [[30, 99], [46, 50]], [[8, 92], [45, 51]],
      [[66, 99], [75, 51]], [[92, 96], [77, 52]], [[58, 74], [74, 52]],
      [[36, 68], [47, 50]], [[84, 72], [76, 52]]
    ];
    var pathsLandscape = [
      [[50, 99], [44, 53]], [[26, 99], [43, 54]], [[6, 92], [42, 55]],
      [[68, 99], [79, 56]], [[94, 96], [80, 57]], [[58, 76], [78, 56]],
      [[34, 72], [44, 54]], [[88, 74], [80, 57]]
    ];
    var paths = pathsPortrait;
    var coats = ['#ffd9a0', '#9fd8ff', '#ffb3a0', '#c8ffb0', '#f5f5f5', '#ffc4e1', '#ffe27a'];
    var walkers = [];
    for (var k = 0; k < 16; k++) {
      walkers.push({
        path: paths[k % paths.length], t: Math.random(),
        speed: 0.028 + Math.random() * 0.03, dir: Math.random() < 0.75 ? 1 : -1,
        color: coats[k % coats.length], phase: Math.random() * 6.28,
        lane: (Math.random() - 0.5) * 2.4
      });
    }
    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, r.width * dpr);
      canvas.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return r;
    }
    var last = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (center.style.display === 'none' || document.hidden) return;
      var r = canvas.getBoundingClientRect();
      if (canvas.width !== Math.round(r.width * Math.min(window.devicePixelRatio || 1, 2))) resize();
      ctx.clearRect(0, 0, r.width, r.height);
      paths = (window.innerWidth > window.innerHeight) ? pathsLandscape : pathsPortrait;
      walkers.forEach(function (w, wi) {
        w.path = paths[wi % paths.length];
        w.t += w.dir * w.speed * dt;
        if (w.t > 1) { w.t = 1; w.dir = -1; }
        if (w.t < 0) { w.t = 0; w.dir = 1; }
        var a = w.path[0], b = w.path[1];
        var x = (a[0] + (b[0] - a[0]) * w.t + w.lane) / 100 * r.width;
        var y = (a[1] + (b[1] - a[1]) * w.t) / 100 * r.height;
        var scale = 0.55 + w.t * -0.25 + (y / r.height) * 0.55; /* nearer = bigger */
        var bob = Math.abs(Math.sin(now / 160 + w.phase)) * 2.2 * scale;
        var h = 15 * scale;
        ctx.save();
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = 'rgba(0,0,0,.35)';
        ctx.beginPath(); ctx.ellipse(x, y + 1, 4.4 * scale, 1.6 * scale, 0, 0, 6.29); ctx.fill();
        ctx.fillStyle = w.color;
        ctx.beginPath(); /* head */
        ctx.arc(x, y - h - bob, 3.1 * scale, 0, 6.29); ctx.fill();
        ctx.fillRect(x - 3.4 * scale, y - h + 2.6 * scale - bob, 6.8 * scale, h * 0.62);
        ctx.fillStyle = 'rgba(20,26,40,.95)'; /* legs, alternating stride */
        var stride = Math.sin(now / 160 + w.phase) * 3.4 * scale;
        ctx.fillRect(x - 3 * scale + stride * 0.4, y - h * 0.34 - bob * 0.4, 2.6 * scale, h * 0.36);
        ctx.fillRect(x + 0.6 * scale - stride * 0.4, y - h * 0.34 - bob * 0.4, 2.6 * scale, h * 0.36);
        ctx.restore();
      });
    }
    resize();
    requestAnimationFrame(tick);
  })();


  /* ===== GTA-STYLE PRO SHOP v15, TRY-ON v16 =====
     Menu card sits RIGHT; the character stands center. Switching items
     animates the REAL Printify product image onto the person: tops land
     on the torso, beanies/hats on the head, pillows/other items show
     BIG. The product photo's white background is keyed out in-browser
     (edge flood-fill, so a white shirt stays white) and the garment is
     trimmed to its bounding box so it fills the body like worn clothing.
     Printify images send CORS *, so canvas keying works on the live
     site; any failure falls back to a clean white product card. */
  function catOf(p){var n=p.name.toLowerCase();
    if(wearOf(p)==='big')return 'Home & More'; /* pillows etc: All Merch */
    if(/beanie|hat|cap/.test(n))return 'Beanies & Hats';
    if(/hoodie/.test(n))return 'Hoodies';
    if(/long sleeve/.test(n))return 'Long Sleeve';
    return 'Tees';}
  function wearOf(p){var n=p.name.toLowerCase();
    if(/beanie|hat|cap|headband/.test(n))return 'head';
    if(/pillow|mug|poster|blanket|tote|bag|case|sticker|canvas|flag|towel|mouse|clock|lamp|ornament|puzzle|notebook|journal|bottle|tumbler|backpack|shoes|sneaker|socks|shorts|pants|jogger|legging|dress|skirt|swimsuit|bikini|underwear|boxer|apron|pet|dog|cat|phone|wallet|keychain|pin|patch|plush|toy|game|card|book|calendar|tapestry|curtain|rug|mat|coaster|plate|bowl|glass|candle|soap|perfume|watch|necklace|bracelet|earring|ring|sunglasses|glasses|umbrella|chair|table|mirror|frame|sign|banner|decal|magnet|patch/.test(n))return 'big';
    return 'torso';}
  var gtaMenu=document.getElementById('gtaMenu'),gtaList=document.getElementById('gtaList');
  var detail=document.getElementById('itemDetail'),curItems=[],curIdx=0;
  var tryOn=document.getElementById('tryOn'),tryImg=document.getElementById('gtaPreviewImg');
  var keyCache={},previewToken=0;
  function keyOut(url){ /* -> Promise<dataURL|null> transparent, trimmed */
    if(keyCache[url])return keyCache[url];
    keyCache[url]=new Promise(function(resolve){
      var img=new Image();img.crossOrigin='anonymous';
      img.onload=function(){try{
        var S=512,sc=Math.min(1,S/Math.max(img.width,img.height));
        var w=Math.max(1,Math.round(img.width*sc)),h=Math.max(1,Math.round(img.height*sc));
        var cv=document.createElement('canvas');cv.width=w;cv.height=h;
        var cx=cv.getContext('2d');cx.drawImage(img,0,0,w,h);
        var d=cx.getImageData(0,0,w,h),px=d.data;
        var isBg=function(o){return px[o]>236&&px[o+1]>236&&px[o+2]>236;};
        /* flood-fill the connected near-white background from the edges */
        var seen=new Uint8Array(w*h),stack=[];
        function seed(x,y){var i=y*w+x;if(!seen[i]&&isBg(i*4)){seen[i]=1;stack.push(i);}}
        for(var x=0;x<w;x++){seed(x,0);seed(x,h-1);}
        for(var y=0;y<h;y++){seed(0,y);seed(w-1,y);}
        while(stack.length){var i=stack.pop(),ix=i%w,iy=(i/w)|0;
          if(ix>0)seed(ix-1,iy);if(ix<w-1)seed(ix+1,iy);
          if(iy>0)seed(ix,iy-1);if(iy<h-1)seed(ix,iy+1);}
        var minX=w,minY=h,maxX=-1,maxY=-1;
        for(var j=0;j<w*h;j++){var o=j*4;
          if(seen[j]){px[o+3]=0;continue;}
          /* erode the light fringe where garment meets keyed background */
          var m=Math.min(px[o],px[o+1],px[o+2]),jx0=j%w,jy0=(j/w)|0;
          var edge=(jx0>0&&seen[j-1])||(jx0<w-1&&seen[j+1])||(jy0>0&&seen[j-w])||(jy0<h-1&&seen[j+w]);
          if(edge&&m>185)px[o+3]=Math.round(px[o+3]*Math.max(0,(248-m))/63);
          else if(m>236)px[o+3]=Math.round(255*(255-m)/19*0.35);
          if(px[o+3]>12){var jx=j%w,jy=(j/w)|0;
            if(jx<minX)minX=jx;if(jx>maxX)maxX=jx;if(jy<minY)minY=jy;if(jy>maxY)maxY=jy;}}
        if(maxX<0){resolve(null);return;}
        cx.putImageData(d,0,0);
        var pad=4;minX=Math.max(0,minX-pad);minY=Math.max(0,minY-pad);
        maxX=Math.min(w-1,maxX+pad);maxY=Math.min(h-1,maxY+pad);
        var out=document.createElement('canvas');
        out.width=maxX-minX+1;out.height=maxY-minY+1;
        out.getContext('2d').drawImage(cv,minX,minY,out.width,out.height,0,0,out.width,out.height);
        resolve(out.toDataURL('image/png'));
      }catch(e){resolve(null);}};
      img.onerror=function(){resolve(null);};
      img.src=url;
    });
    return keyCache[url];
  }
  function preview(i){curIdx=i;var p=curItems[i];if(!p)return;
    Array.prototype.forEach.call(gtaList.children,function(el,j){el.classList.toggle('sel',j===i);});
    document.getElementById('gtaPreviewName').textContent=p.name.trim();
    document.getElementById('gtaPreviewPrice').textContent=p.price;
    var wear=wearOf(p);
    document.getElementById('tryOnNote').textContent=
      wear==='head'?'🧢 On your head… tap item for details':
      wear==='big'?'✨ Big preview… tap item for details':
      '👤 Trying it on… tap item for details';
    tryOn.className='wear-'+wear;tryOn.hidden=false;
    var token=++previewToken;
    keyOut(p.image).then(function(src){
      if(token!==previewToken)return; /* user already switched items */
      tryImg.classList.toggle('raw',!src);
      tryImg.src=src||p.image;
      tryOn.classList.remove('pop');void tryOn.offsetWidth; /* restart anim */
      tryOn.classList.add('pop');
    });}
  function hideTryOn(){previewToken++;tryOn.hidden=true;tryOn.classList.remove('pop');}
  function openDetail(p){detail.hidden=false;
    document.getElementById('detailImg').src=p.image;
    document.getElementById('detailName').textContent=p.name.trim();
    document.getElementById('detailDesc').textContent='Official Ball Hard '+catOf(p).replace(/s$/,'').toLowerCase()+' — printed to order on Printify. Pick your size/color on the product page. Ball Hard or go home! 🔥';
    document.getElementById('detailPrice').textContent=p.price;
    document.getElementById('detailBuy').href=p.url;}
  function openSection(sec){curItems=catalog.products.filter(function(p){return sec==='All Merch'||catOf(p)===sec;});
    document.getElementById('gtaSection').textContent=sec.toUpperCase();
    gtaList.innerHTML='';detail.hidden=true;gtaMenu.hidden=false;
    curItems.forEach(function(p,i){var b=document.createElement('button');b.className='gta-item';b.setAttribute('role','option');
      var sp=document.createElement('span');sp.textContent='★ '+p.name.trim();
      var pr=document.createElement('b');pr.textContent=p.price;
      b.appendChild(sp);b.appendChild(pr);
      b.addEventListener('mouseenter',function(){preview(i);});
      b.addEventListener('focus',function(){preview(i);});
      b.addEventListener('click',function(){preview(i);openDetail(p);});
      gtaList.appendChild(b);});
    if(curItems.length)preview(0);
    /* pre-key the rest of the section so switching feels instant */
    curItems.forEach(function(p){keyOut(p.image);});}
  Array.prototype.forEach.call(document.querySelectorAll('.shop-hot'),function(h){
    h.addEventListener('click',function(){openSection(h.getAttribute('data-section'));});});
  document.getElementById('gtaClose').addEventListener('click',function(){gtaMenu.hidden=true;detail.hidden=true;hideTryOn();});
  document.getElementById('detailClose').addEventListener('click',function(){detail.hidden=true;});
  document.getElementById('shopGridBtn').addEventListener('click',showGrid);
  var g2s=document.getElementById('gridToShop');if(g2s)g2s.addEventListener('click',showShop);
  gtaList.addEventListener('scroll',function(){ /* scrolling menu changes preview to top visible item */
    var kids=gtaList.children;for(var i=0;i<kids.length;i++){if(kids[i].offsetTop+kids[i].offsetHeight>gtaList.scrollTop+8){if(i!==curIdx)preview(i);break;}}});
  document.addEventListener('keydown',function(e){if(gtaMenu.hidden)return;
    if(e.key==='ArrowDown'){e.preventDefault();preview(Math.min(curItems.length-1,curIdx+1));gtaList.children[curIdx].scrollIntoView({block:'nearest'});}
    if(e.key==='ArrowUp'){e.preventDefault();preview(Math.max(0,curIdx-1));gtaList.children[curIdx].scrollIntoView({block:'nearest'});}
    if(e.key==='Enter'&&curItems[curIdx])openDetail(curItems[curIdx]);
    if(e.key==='Escape'){gtaMenu.hidden=true;detail.hidden=true;hideTryOn();}});

})();
