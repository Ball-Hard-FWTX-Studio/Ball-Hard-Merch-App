/* ============================================================
   🎵 BALL HARD STORE MUSIC — PLAYLIST CONFIG (v50)
   ------------------------------------------------------------
   Drop MP3 files into the  assets/music/  folder, named:
     track-1.mp3, track-2.mp3, track-3.mp3 ... (your beats/songs)
     ad-1.mp3  = short store ad, plays after every 3 tracks
   Missing files are skipped silently — no errors, no broken app.
   Rename titles below, add/remove slots freely. Full guide:
   README-MUSIC.md in the app folder.
   ============================================================ */
window.BALL_HARD_MUSIC = {
  tracks: [
    /* v44: Derrick's first baked-in track, loudness-balanced to -14 LUFS
       (original measured -4.91 LUFS / +5.2 dBTP — way hot). Every future
       track gets balanced to the same -14 LUFS so none blast louder. */
    { src: 'assets/music/southside.mp3', title: 'Southside (Prod. by Rambo)' },
    /* v45: Strait Up, balanced to -14 LUFS (original -7.41 LUFS / +4.63 dBTP hot) */
    { src: 'assets/music/strait-up.mp3', title: 'Strait Up (Prod. by Rambo)' },
    /* v46: Swagged Up, balanced to -14 LUFS (original -18.32 LUFS / -3.68 dBTP — LOW, Derrick called it) */
    { src: 'assets/music/swagged-up.mp3', title: 'Swagged Up (Prod. by Rambo)' },
    /* v47: 4eva Doin' This, balanced to -14 LUFS (original -9.98 LUFS / +2.07 dBTP hot) */
    { src: 'assets/music/4eva-doin-this.mp3', title: "4eva Doin' This (Prod. by Rambo)" },
    /* v48: Ain't Done Yet, balanced to -14 LUFS (original -10.89 LUFS / +2.33 dBTP hot) */
    { src: 'assets/music/aint-done-yet.mp3', title: "Ain't Done Yet (Prod. by Rambo)" },
    /* v49: Big Bad Actor 2.0, balanced to -14 LUFS (original -21.52 LUFS / -2.95 dBTP — LOW) */
    { src: 'assets/music/big-bad-actor.mp3', title: 'Big Bad Actor 2.0 (Prod. by Rambo)' },
    /* v50: Blazed, balanced to -14 LUFS (original -13.92 LUFS / +0.62 dBTP clipping) */
    { src: 'assets/music/blazed.mp3', title: 'Blazed (Prod. by Rambo)' }
    /* add more balanced tracks here, e.g.
    ,{ src: 'assets/music/track-2.mp3', title: 'My Song Name' }
    Playlist loops back to the first track; next/prev wrap around. */
  ],
  ad: 'assets/music/ad-1.mp3',  /* interlude ad (optional, silent if missing) */
  adEvery: 3                    /* play the ad after this many tracks */
};

// Ball Hard Merch v40.0.0 — master workflow: HTML splash, NO service worker, NO redirect.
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
  var DEPTS=['Tees','Hoodies','Long Sleeve','Bottoms','Shoes','Jackets & Activewear','Dresses & Swim','Socks','Beanies & Hats','Jewelry','Accessories','Keychains & Pins','Bags','Phone Cases','Drinkware','Home & Living','Stationery','Kids','Pets','All Merch'];
  var storeGrid=document.getElementById('storeGrid');
  function renderProducts(){var pc=document.getElementById('productCount');if(pc)pc.textContent='· '+catalog.products.length+' products';var g0=document.getElementById('productGrid');if(g0)g0.innerHTML='';
    var g=document.getElementById('productGrid');
    catalog.products.forEach(function(p){
      var a=document.createElement('a');a.className='product-card';a.href=p.url;a.target='_blank';a.rel='noopener';
      var img=document.createElement('img');img.src=p.image;img.alt=p.name;img.loading='lazy';
      var b=document.createElement('b');b.textContent=p.name;
      var s=document.createElement('span');s.textContent=p.price+'  ·  '+catOf(p)+'  ·  Buy on Printify ↗';
      a.appendChild(img);a.appendChild(b);a.appendChild(s);g.appendChild(a);
    });
  }
  /* ===== v72 AUTOMATIC SERVER (no keys in zip/Pages/Electron) =====
     Keys live ONLY on a server: Derrick's Render server, or this PC if
     keys were pasted into /setup here. Localhost WITH local keys uses
     this PC; localhost without keys, GitHub Pages, file:// and Electron
     automatically use Render. Nobody downloading the app needs keys. */
  var BH_RENDER='https://ball-hard-merch.onrender.com';
  var bhApi={base:null,label:'checking…',health:null,ready:null};
  window.__bhApi=bhApi;
  function bhStatus(txt){bhApi.label=txt;var el=document.getElementById('apiServerStatus');
    if(el)el.textContent='Ball Hard Merch v74.0.0 · '+catalog.products.length+' products · Server: '+txt+' · 🔥🏀';}
  function bhTimeoutFetch(url,opts,ms){opts=opts||{};if(!window.AbortController)return fetch(url,opts);
    var c=new AbortController(),t=setTimeout(function(){c.abort();},ms);
    var o={};for(var k in opts)o[k]=opts[k];o.signal=c.signal;
    return fetch(url,o).then(function(r){clearTimeout(t);return r;},function(e){clearTimeout(t);throw e;});}
  function bhHealth(base,ms){return bhTimeoutFetch(base+'/api/health',{},ms)
    .then(function(r){if(!r.ok)throw 0;return r.json();});}
  function bhChoose(){
    var host=(location.hostname||'').toLowerCase();
    var isLocal=/^https?:$/.test(location.protocol)&&
      (host==='localhost'||host==='127.0.0.1'||host==='[::1]'||host==='::1');
    if(host==='ball-hard-merch.onrender.com'){
      return bhHealth(location.origin,65000).then(function(h){
        bhApi.base=location.origin;bhApi.health=h;bhStatus('Render (keys on server)');return bhApi;});}
    if(isLocal){
      return bhHealth(location.origin,4000).then(function(h){
        if(h&&h.tokenConfigured&&h.stripeConfigured){
          bhApi.base=location.origin;bhApi.health=h;bhStatus('this PC (local keys)');return bhApi;}
        throw 0; /* no local keys -> Render below */
      }).catch(function(){return bhUseRender();});}
    return bhUseRender();
  }
  function bhUseRender(){
    bhStatus('Render waking up… (free server can take ~1 minute)');
    return bhHealth(BH_RENDER,75000).then(function(h){
      bhApi.base=BH_RENDER;bhApi.health=h;bhStatus('Render (keys on server, none needed here)');return bhApi;
    }).catch(function(){bhApi.base=null;bhStatus('offline — built-in catalog only');return bhApi;});
  }
  bhApi.ready=bhChoose();
  /* apiFetch: waits for server choice. If this PC was chosen but then
     reports keys missing (503), retries once on Render. GETs also retry
     on network failure. Checkout POST is never blindly retried. */
  function apiFetch(path,opts){
    return bhApi.ready.then(function(){
      if(!bhApi.base)throw new Error('no_server');
      var base=bhApi.base;
      return fetch(base+path,opts).then(function(r){
        if(base!==BH_RENDER&&r.status===503){
          return bhUseRender().then(function(){
            if(!bhApi.base)throw new Error('no_server');
            return fetch(BH_RENDER+path,opts);});
        }
        return r;
      },function(e){
        if(base!==BH_RENDER&&(!opts||!opts.method||opts.method==='GET')){
          return bhUseRender().then(function(){
            if(!bhApi.base)throw e;
            return fetch(BH_RENDER+path,opts);});
        }
        throw e;
      });
    });
  }
  renderProducts();bhStatus(bhApi.label);
  /* Live catalog from whichever server was chosen; snapshot stays if both fail. */
  apiFetch('/api/catalog').then(function(r){if(!r.ok)throw 0;return r.json()})
    .then(function(d){if(d&&d.products&&d.products.length){catalog.products=d.products;
      window.__printifyLive=d.source;renderProducts();bhStatus(bhApi.label);}}).catch(function(){});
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
    runSplash(node, 4800, function () {
      if (window.__bhMaybeDesk) window.__bhMaybeDesk();
    });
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
     /* court fast break */[23.5,71,6,24],[14.8,59,5,17],[20,52,4,14],[29.2,58,5.5,18],[36,59,5.5,17],[49.5,58,6,16],[59.5,68,7,22],[66.5,69,7,23],[71.8,61,6,19],
     /* window bench people */[23.8,50,2.6,7],[25.5,50,2.6,7],[31.8,50,2.6,8],[34.5,50,2.6,8],[37.5,50,2.6,8],[40.5,50,3,11],[43.5,50,2.6,8],[46.2,50,2.6,8],[49,50,2.6,8],[53.8,51,3,11],
     /* foreground crowd (good body amount only) */[2.2,86,6,17],[13,90,9,20],[23.5,99,11,26],[25.5,88,7,17],[32.5,90,7,18],[36,100,11,24],[44.5,96,10,22],[56,97,10,22],
     /* Derrick + camera guy */[83,93,13,44],[95,99,10,42]]},
   {cls:'scene-b', spots:[
     [13,62],[17.8,62],[30.5,65],[36.5,56],[38.5,67],
     [25,67],[26.5,50],[44,59],[46.5,66],[52.5,65],
     [58,55],[63,55],[69.5,57],[73,57],[18,82],
     [60.5,55],[77.5,57],[47.5,50],[50,51],[28,84],[13,90,9,20],[23.5,99,11,26],[36,100,11,24],[44.5,96,10,22],[56,97,10,22],[83,93,13,44],[95,99,10,42]]}
  ];
  function updateArenaStatus(prefix) {
    arenaStatus.textContent = prefix + ' ' + allVideos.length +
      ' games — hover/tap any person, tap the cloud to watch · tap a 🚪 door for next run';
  }
  function clearSelected(){arenaPage.querySelectorAll('.selected').forEach(function(x){x.classList.remove('selected')});}
  function makePersonButton(v,i,spot){
    var team=i<5?'untamed':(i<10?'ballhard':'sideline');
    var p=document.createElement('button');
    p.className='person-hotspot team-'+team+(spot[0]<22?' edge-left':spot[0]>78?' edge-right':'')+(spot[1]-(spot[3]||24)<30?' cloud-below':'');
    p.dataset.videoId=v.id; p.dataset.spot=String(i);
    var sh=spot[3]||24; p.style.left=spot[0]+'%'; p.style.top=(spot[1]-sh/2)+'%'; p.style.width='34px'; p.style.height='34px'; p.style.zIndex=String(4+Math.round(spot[1]/4));
    p.setAttribute('aria-label','Video: '+v.title+'. Tap for memory preview, tap again to watch.');
    var bubble=document.createElement('span'); bubble.className='thought-bubble';
    var img=document.createElement('img'); img.src=v.thumb; img.alt=''; img.loading='lazy';
    var t=document.createElement('b'); t.textContent=v.title;
    var d=document.createElement('small');
    d.textContent=(team==='untamed'?'🟢 Untamed':team==='ballhard'?'🟠 Ball Hard':'🏀 Got next')+
      (fmtDate(v.published)?' · '+fmtDate(v.published):'')+' · ▶ tap again: watch';
    var dots=document.createElement('span');dots.className='thought-dots';dots.innerHTML='<i></i><i></i><i></i>';bubble.appendChild(dots);bubble.appendChild(img);bubble.appendChild(t);bubble.appendChild(d);
    p.appendChild(bubble);
    p.addEventListener('click',function(){if(subbing)return;
      if(p.classList.contains('selected')){openPlayer(v);return;}
      clearSelected();p.classList.add('selected');});
    p.addEventListener('mouseenter',function(){if(!subbing&&!p.classList.contains('selected')){clearSelected();p.classList.add('selected');}});
    p.addEventListener('mouseleave',function(e){if(e.relatedTarget&&e.relatedTarget.classList&&e.relatedTarget.classList.contains('person-hotspot'))return;p.classList.remove('selected');});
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
    var n=spots.length; /* v56: EVERY visible person selectable; videos cycle/rotate across people */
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
    arenaStatus.textContent='👋 Alright, see you later! New guys coming in…';
    bleachers.classList.add('fading');
    showScene('scene-door'); /* v57 leaving scene stays 4.5s: waving, bags, new guys in */
    var ds=document.getElementById('doorSpeech'); if(ds){ds.hidden=false;ds.classList.remove('on');void ds.offsetWidth;ds.classList.add('on');}
    var doorImg=arenaPage.querySelector('.scene-door'); if(doorImg){doorImg.classList.remove('door-zoom');void doorImg.offsetWidth;doorImg.classList.add('door-zoom');}
    setTimeout(function(){
      if(ds){ds.hidden=true;ds.classList.remove('on');}
      subOffset=(subOffset+5)%allVideos.length; /* partial rotation */
      sceneIdx=1-sceneIdx;
      renderCrowd();
      showScene(SCENES[sceneIdx].cls);
      bleachers.classList.remove('fading');
      updateArenaStatus('🔥 New run on court!');
      setTimeout(function(){subbing=false;},700);
    },4500);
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
  /* v18 departments (Printify catalog kinds) + presentation flow per kind:
     clothes -> try-on person, jewelry/accessories -> glass case counter,
     home/drinkware/other -> big preview. Only real catalog items sell;
     empty departments show Coming Soon. */
  /* v20: ALL Printify catalog kinds categorized into departments.
     Empty departments = Coming Soon (no fake items). */
  var DEPTS=['Tees','Hoodies','Long Sleeve','Bottoms','Shoes','Jackets & Activewear','Dresses & Swim','Socks','Beanies & Hats','Jewelry','Accessories','Keychains & Pins','Bags','Phone Cases','Drinkware','Home & Living','Stationery','Kids','Pets','All Merch'];
  /* Strict department by Printify product type. An explicit "dept" field
     in catalog.js always wins; new products without one are auto-filed
     by type keywords in the name (order matters: bottoms and hoodies
     before generic tops, long sleeve before tee, tank/polo = Tees). */
  function catOf(p){
    if(p.dept&&DEPTS.indexOf(p.dept)>-1)return p.dept;
    var n=(' '+p.name.toLowerCase()+' ');
    if(/\b(kids?|youth|toddler|infant|onesie|bodysuit)\b/.test(n))return 'Kids';
    if(/\b(pet|dog bandana|cat bandana|pet bowl|leash)\b/.test(n))return 'Pets';
    if(/\b(shorts|joggers?|leggings?|sweatpants|pants|trousers?|jeans|skirt|boxer briefs|boxers|briefs|underwear|swim trunks|trunks)\b/.test(n))return 'Bottoms';
    if(/\b(hoodie|hooded sweatshirt|sweatshirt|crewneck|pullover|quarter[- ]zip)\b/.test(n))return 'Hoodies';
    if(/\b(beanie|hat|cap|snapback|headband|visor)\b/.test(n))return 'Beanies & Hats';
    if(/\b(phone case|phone cover|iphone|samsung case|laptop sleeve|airpods case)\b/.test(n))return 'Phone Cases';
    if(/\b(backpack|tote|duffel|handbag|lunch bag|fanny pack|bag)\b/.test(n))return 'Bags';
    if(/\b(necklace|bracelet|earrings?|pendant|anklet|jewelry|jewellery)\b/.test(n))return 'Jewelry';
    if(/\b(keychain|key ring|enamel pin|patch)\b/.test(n))return 'Keychains & Pins';
    if(/\b(mug|coffee|tumbler|water bottle|bottle|flask|koozie|coaster|wine glass)\b/.test(n))return 'Drinkware';
    if(/\b(sticker|notebook|journal|calendar|greeting card|planner)\b/.test(n))return 'Stationery';
    if(/\b(pillow|blanket|bedding|poster|canvas|tapestry|curtain|rug|towel|clock|lamp|candle|ornament|picture frame|floor mat|apron|magnet|puzzle|flag|banner|decal|wall art)\b/.test(n))return 'Home & Living';
    if(/\b(shoes?|sneakers?|boots?|sandals?|slides?|slippers?)\b/.test(n))return 'Shoes';
    if(/\bsocks?\b/.test(n))return 'Socks';
    if(/\b(dress(?! shirt)|swim|bikini|swimsuit|one-piece)\b/.test(n))return 'Dresses & Swim';
    if(/\b(jacket|coat|windbreaker|puffer|vest|sports bra|activewear)\b/.test(n))return 'Jackets & Activewear';
    if(/long sleeve/.test(n))return 'Long Sleeve';
    if(/\b(watch|sunglasses|wallet|belt|scarf|gloves)\b/.test(n))return 'Accessories';
    return 'Tees'; /* tee / t-shirt / shirt / tank / polo / crop top / baby tee */}
  function descOf(p){return 'Official Ball Hard '+catOf(p).toLowerCase()+' — printed to order on Printify. Pick size/color on the product page. Ball Hard or go home! 🔥';}
  function wearOf(p){var c=catOf(p),n=p.name.toLowerCase();
    if(c==='Jewelry'||c==='Accessories'||c==='Keychains & Pins')return 'case';
    if(/beanie|hat|cap|headband/.test(n))return 'head';
    if(['Tees','Hoodies','Long Sleeve','Kids','Jackets & Activewear','Dresses & Swim'].indexOf(c)>-1)return 'torso';
    return 'big';}
  var gtaMenu=document.getElementById('gtaMenu'),gtaList=document.getElementById('gtaList');
  var detail=document.getElementById('itemDetail'),curItems=[],curIdx=0;
  var tryOn=document.getElementById('tryOn'),tryImg=document.getElementById('gtaPreviewImg');
  var keyCache={},previewToken=0;
  function keyOut(url,name){ /* v36: white garments skip keying (clean white card, no glitch) */
    if(name&&/\bwhite\b/i.test(name))return Promise.resolve(null);
    if(keyCache[url])return keyCache[url];
    keyCache[url]=new Promise(function(resolve){
      var img=new Image();img.crossOrigin='anonymous';
      img.onload=function(){try{
        var S=512,sc=Math.min(1,S/Math.max(img.width,img.height));
        var w=Math.max(1,Math.round(img.width*sc)),h=Math.max(1,Math.round(img.height*sc));
        var cv=document.createElement('canvas');cv.width=w;cv.height=h;
        var cx=cv.getContext('2d');cx.drawImage(img,0,0,w,h);
        var d=cx.getImageData(0,0,w,h),px=d.data;
        var isBg=function(o){return px[o]>248&&px[o+1]>248&&px[o+2]>248;}; /* v36 stricter: only true bg white */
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
          if(edge&&m>232)px[o+3]=Math.round(px[o+3]*Math.max(0,(252-m))/20);
          /* v36: interior whites keep full alpha — no glitch erosion */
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
    document.getElementById('gtaItemInfo').innerHTML='<b>'+p.price+'</b> · '+catOf(p)+' · 🚚 Shipping calculated at Printify checkout<br><small>'+descOf(p)+'</small>';
    var wear=wearOf(p);
    document.getElementById('tryOnNote').textContent=
      wear==='case'?'💎 On the glass counter… tap item for details':
      wear==='head'?'🧢 On your head… tap item for details':
      wear==='big'?'✨ Big preview… tap item for details':
      '👤 Trying it on… tap item for details';
    document.getElementById('jewelCase').hidden=wear!=='case';
    var tag=document.getElementById('priceTag');tag.hidden=wear!=='case';tag.textContent='🏷️ '+p.price;
    tryOn.className='wear-'+wear;tryOn.hidden=false;
    var token=++previewToken;
    keyOut(p.image,p.name).then(function(src){
      if(token!==previewToken)return; /* user already switched items */
      tryImg.classList.toggle('raw',!src);
      tryImg.src=src||p.image;
      tryOn.classList.remove('pop');void tryOn.offsetWidth; /* restart anim */
      tryOn.classList.add('pop');
    });}
  function hideTryOn(){previewToken++;tryOn.hidden=true;tryOn.classList.remove('pop');document.getElementById('jewelCase').hidden=true;document.getElementById('priceTag').hidden=true;}
  function openDetail(p){detail.hidden=false;
    document.getElementById('detailImg').src=p.image;
    document.getElementById('detailName').textContent=p.name.trim();
    document.getElementById('detailDesc').textContent=descOf(p);
    document.getElementById('detailPrice').textContent=p.price;
    document.getElementById('detailBuy').href=p.url;}
  var SECTION_SCENES={'Tees':'apparel','Hoodies':'apparel','Long Sleeve':'apparel','Bottoms':'apparel','Shoes':'apparel','Jackets & Activewear':'apparel','Dresses & Swim':'apparel','Socks':'apparel','Beanies & Hats':'accessories','Jewelry':'accessories','Accessories':'accessories','Keychains & Pins':'accessories','Bags':'home','Phone Cases':'home','Drinkware':'home','Home & Living':'home','Stationery':'home','Kids':'kids-pets','Pets':'kids-pets'};
  var secToken=0,curSecGroup=null;
  function showSectionScene(sec){var img=document.getElementById('sectionScene'),g=SECTION_SCENES[sec],token=++secToken;
    if(!g){curSecGroup=null;img.hidden=true;img.classList.remove('on','leaving');img.removeAttribute('src');return;}
    if(g===curSecGroup&&!img.hidden){img.classList.remove('leaving');img.classList.add('on');return;}
    var arrive=function(){if(token!==secToken)return;curSecGroup=g;
      img.src='assets/section-'+g+'-scene.jpg';img.alt=sec+' department close-up';
      img.hidden=false;img.classList.remove('on','leaving');void img.offsetWidth;img.classList.add('on');};
    if(!img.hidden&&img.classList.contains('on')){ /* switching areas: fade current perspective out, then walk into the next */
      img.classList.remove('on');img.classList.add('leaving');setTimeout(arrive,300);}
    else arrive();}
  function openSection(sec){document.getElementById('storeScene').dataset.secGroup=SECTION_SCENES[sec]||'';showSectionScene(sec);curItems=catalog.products.filter(function(p){return sec==='All Merch'||catOf(p)===sec;});
    document.getElementById('gtaSection').textContent=sec.toUpperCase()+(curItems.length?' · '+curItems.length+' items':'');
    gtaList.innerHTML='';detail.hidden=true;gtaMenu.hidden=false;
    curItems.forEach(function(p,i){var b=document.createElement('button');b.className='gta-item';b.setAttribute('role','option');
      var sp=document.createElement('span');sp.textContent='★ '+p.name.trim();
      var pr=document.createElement('b');pr.textContent=p.price;
      b.appendChild(sp);b.appendChild(pr);
      b.addEventListener('mouseenter',function(){preview(i);});
      b.addEventListener('focus',function(){preview(i);});
      b.addEventListener('click',function(){preview(i);openDetail(p);});
      gtaList.appendChild(b);});
    document.getElementById('gtaAdd').disabled=!curItems.length;
    if(curItems.length)preview(0);
    else{hideTryOn();
      /* Jewelry/Accessories: switch to the glass-case scene even while
         the department is still Coming Soon, so the click visibly
         takes you to the case. */
      if(sec==='Jewelry'||sec==='Accessories'||sec==='Keychains & Pins')
        document.getElementById('jewelCase').hidden=false;
      var e=document.createElement('div');e.className='gta-empty';
      e.innerHTML='🚧 <b>Coming soon</b><br>No Ball Hard '+sec+' in the store yet — check back, new drops land here first! 🔥';
      gtaList.appendChild(e);}
    /* pre-key the rest of the section so switching feels instant */
    curItems.forEach(function(p){keyOut(p.image,p.name);});}
  /* v19 SECTION ZOOM: tap a section (or dept rail) and the camera pushes
     into that part of the store — close-up view, bigger menu, room for way
     more items. Back out to the whole store, then pick another section. */
  var shopWorld=document.getElementById('shopWorld'),
      storeSceneEl=document.getElementById('storeScene'),
      zoomOutBtn=document.getElementById('zoomOutBtn');
  /* v22: zoom origins remapped to the bigger GTA store layout */
  var ZOOM={'Tees':[14,42,2.05],'Hoodies':[40,58,1.9],
    'Beanies & Hats':[93,38,2.1],'Long Sleeve':[47,58,2.0],'__fitting':[68,38,1.9],
    'Jewelry':[83,86,1.85],'Accessories':[83,86,1.85],
    'Bags':[50,76,1.9],'Phone Cases':[50,76,1.9],
    'Drinkware':[50,76,1.9],'Home & Living':[50,76,1.9],
    'Kids':[9,76,1.9],'Pets':[9,76,1.9],'__posters':[6,45,2.3],'Bottoms':[35,57,1.9],'Shoes':[35,57,1.9],'Jackets & Activewear':[47,58,1.9],'Dresses & Swim':[14,42,1.9],'Socks':[80,40,1.9],'Keychains & Pins':[83,86,1.85],'Stationery':[50,76,1.9],'All Merch':[39,22,1.4]};
  var walkTimer=null;
  function zoomTo(sec){var z=ZOOM[sec]||[50,50,1.8];
    /* v21 walk-in: pan/zoom the camera toward the section, section
       perspective drifts in from the opposite side and settles. */
    var ss=document.getElementById('sectionScene');
    ss.style.setProperty('--sec-dx',((50-z[0])/5)+'%');
    storeSceneEl.classList.remove('walking');void storeSceneEl.offsetWidth;
    storeSceneEl.classList.add('walking');
    clearTimeout(walkTimer);walkTimer=setTimeout(function(){storeSceneEl.classList.remove('walking');},1300);
    shopWorld.style.transformOrigin=z[0]+'% '+z[1]+'%';
    shopWorld.style.transform='scale('+z[2]+')';
    storeSceneEl.classList.add('zoomed');zoomOutBtn.hidden=false;}
  function zoomOut(){var ss=document.getElementById('sectionScene'),token=++secToken;curSecGroup=null;document.getElementById('storeScene').dataset.secGroup='';
    ss.classList.remove('on');ss.classList.add('leaving');
    setTimeout(function(){if(token===secToken){ss.hidden=true;ss.classList.remove('leaving');}},480);
    shopWorld.style.transform='scale(1)';
    storeSceneEl.classList.remove('zoomed','walking');zoomOutBtn.hidden=true;
    var pc=document.getElementById('posterCorner');if(pc)pc.hidden=true;
    gtaMenu.hidden=true;detail.hidden=true;hideTryOn();}
  zoomOutBtn.addEventListener('click',zoomOut);
  Array.prototype.forEach.call(document.querySelectorAll('.shop-hot,.dept-btn'),function(h){
    h.addEventListener('click',function(){var sec=h.getAttribute('data-section');
      if(sec==='__counter'){document.getElementById('cartBtn').click();return;}
      h.classList.add('picked'); /* highlight the section first */
      setTimeout(function(){h.classList.remove('picked');
        if(sec==='__posters'){ /* v42 poster corner: zoom to the corner, big QR poster opens */
          zoomTo('__posters');gtaMenu.hidden=true;detail.hidden=true;hideTryOn();
          setTimeout(function(){document.getElementById('posterCorner').hidden=false;},420);}
        else if(sec==='__fitting'){ /* fitting rooms: zoom to the stalls, try-on menu opens */
          zoomTo('__fitting');openSection('All Merch');
          document.getElementById('gtaSection').textContent='🚪 FITTING ROOMS · TRY IT ON';}
        else{zoomTo(sec);openSection(sec);}},240);});});
  document.getElementById('gtaClose').addEventListener('click',zoomOut);
  document.getElementById('detailClose').addEventListener('click',function(){detail.hidden=true;});
  document.getElementById('shopGridBtn').addEventListener('click',showGrid);
  var g2s=document.getElementById('gridToShop');if(g2s)g2s.addEventListener('click',showShop);
  gtaList.addEventListener('scroll',function(){ /* scrolling menu changes preview to top visible item */
    var kids=gtaList.children;for(var i=0;i<kids.length;i++){if(kids[i].offsetTop+kids[i].offsetHeight>gtaList.scrollTop+8){if(i!==curIdx)preview(i);break;}}});
  document.addEventListener('keydown',function(e){if(gtaMenu.hidden)return;
    if(e.key==='ArrowDown'){e.preventDefault();preview(Math.min(curItems.length-1,curIdx+1));gtaList.children[curIdx].scrollIntoView({block:'nearest'});}
    if(e.key==='ArrowUp'){e.preventDefault();preview(Math.max(0,curIdx-1));gtaList.children[curIdx].scrollIntoView({block:'nearest'});}
    if(e.key==='Enter'&&curItems[curIdx])openDetail(curItems[curIdx]);
    if(e.key==='Escape'){zoomOut();}});


  /* ===== v17 CART / COUNTER (no real purchase; pay on Printify) ===== */
  var cart=[];try{cart=JSON.parse(localStorage.getItem('ballHardCart')||'[]');}catch(e){cart=[];}
  var customer={};try{customer=JSON.parse(localStorage.getItem('ballHardCustomer')||'{}');}catch(e){}
  var pendingProduct=null,pendingQty=1,detailProduct=null;
  function money(n){return '$'+n.toFixed(2);}
  function priceNum(p){return parseFloat(String(p.price).replace(/[^0-9.]/g,''))||0;}
  function cartCount(){return cart.reduce(function(a,i){return a+i.qty;},0);}
  function cartSubtotal(){return cart.reduce(function(a,i){return a+priceNum(i)*i.qty;},0);}
  function saveCart(){try{localStorage.setItem('ballHardCart',JSON.stringify(cart));}catch(e){}
    document.getElementById('cartBtn').textContent='🛒 Cart ('+cartCount()+')'+(cart.length?' · '+money(cartSubtotal()):'');}
  function toast(msg){var t=document.getElementById('cartToast');t.textContent=msg;t.hidden=false;
    clearTimeout(t._h);t._h=setTimeout(function(){t.hidden=true;},2600);}
  function openCartForm(prod){if(!prod)return;pendingProduct=prod;pendingQty=1;
    document.getElementById('cfImg').src=prod.image;
    document.getElementById('cfName').textContent=prod.name.trim();
    document.getElementById('cfPrice').textContent=prod.price;
    document.getElementById('cfQty').textContent='1';
    var wear=wearOf(prod),sizes=wear==='torso'?['S','M','L','XL','2XL','3XL']:['One size'];
    var sel=document.getElementById('cfSize');sel.innerHTML='';
    sizes.forEach(function(z){var o=document.createElement('option');o.textContent=z;if(z==='L')o.selected=true;sel.appendChild(o);});
    ['CustName','Email','Address','City','State','Zip'].forEach(function(k){
      var el=document.getElementById('cf'+k);if(el&&customer[k])el.value=customer[k];});
    document.getElementById('cartForm').hidden=false;}
  document.getElementById('cfMinus').addEventListener('click',function(){pendingQty=Math.max(1,pendingQty-1);document.getElementById('cfQty').textContent=pendingQty;});
  document.getElementById('cfPlus').addEventListener('click',function(){pendingQty=Math.min(99,pendingQty+1);document.getElementById('cfQty').textContent=pendingQty;});
  document.getElementById('cartFormClose').addEventListener('click',function(){document.getElementById('cartForm').hidden=true;});
  document.getElementById('cfConfirm').addEventListener('click',function(){
    if(!pendingProduct)return;
    var size=document.getElementById('cfSize').value,color=document.getElementById('cfColor').value;
    ['CustName','Email','Address','City','State','Zip'].forEach(function(k){customer[k]=document.getElementById('cf'+k).value.trim();});
    try{localStorage.setItem('ballHardCustomer',JSON.stringify(customer));}catch(e){}
    var found=null;cart.forEach(function(i){if(i.url===pendingProduct.url&&i.size===size&&i.color===color)found=i;});
    if(found)found.qty+=pendingQty;
    else cart.push({name:pendingProduct.name.trim(),price:pendingProduct.price,url:pendingProduct.url,image:pendingProduct.image,size:size,color:color,qty:pendingQty});
    saveCart();document.getElementById('cartForm').hidden=true;detail.hidden=true;
    toast('🛒 Added to cart — '+pendingProduct.name.trim()+' ('+size+') × '+pendingQty);});
  function cartLineHTML(i,idx,editable){
    var d=document.createElement('div');d.className='cart-line';
    var img=document.createElement('img');img.src=i.image;img.alt='';
    var mid=document.createElement('div');
    var b=document.createElement('b');b.textContent=i.name;
    var sm=document.createElement('small');sm.textContent='Size '+i.size+' · '+i.color+' · Qty '+i.qty;
    mid.appendChild(b);mid.appendChild(sm);
    var pr=document.createElement('span');pr.className='line-price';pr.textContent=money(priceNum(i)*i.qty);
    d.appendChild(img);d.appendChild(mid);d.appendChild(pr);
    if(editable){
      var minus=document.createElement('button');minus.textContent='−';minus.setAttribute('aria-label','One less');
      minus.addEventListener('click',function(){i.qty--;if(i.qty<1)cart.splice(idx,1);saveCart();renderCart();});
      var plus=document.createElement('button');plus.textContent='+';plus.setAttribute('aria-label','One more');
      plus.addEventListener('click',function(){i.qty=Math.min(99,i.qty+1);saveCart();renderCart();});
      var del=document.createElement('button');del.textContent='✕';del.setAttribute('aria-label','Remove item');
      del.addEventListener('click',function(){cart.splice(idx,1);saveCart();renderCart();});
      d.appendChild(minus);d.appendChild(plus);d.appendChild(del);}
    return d;}
  function renderCart(){
    var box=document.getElementById('cartItems');box.innerHTML='';
    if(!cart.length){var e=document.createElement('p');e.className='cart-empty';
      e.textContent='Your cart is empty — go grab some Ball Hard gear! 🔥';box.appendChild(e);}
    cart.forEach(function(i,idx){box.appendChild(cartLineHTML(i,idx,true));});
    document.getElementById('cartSubtotal').textContent=money(cartSubtotal());
    document.getElementById('cartTotal').textContent=money(cartSubtotal())+' + shipping';
    document.getElementById('goCounter').disabled=!cart.length;}
  function openCart(){renderCart();document.getElementById('cartDrawer').hidden=false;}
  document.getElementById('cartBtn').addEventListener('click',openCart);
  document.getElementById('cartClose').addEventListener('click',function(){document.getElementById('cartDrawer').hidden=true;});
  document.getElementById('keepShopping').addEventListener('click',function(){document.getElementById('cartDrawer').hidden=true;});
  document.getElementById('gtaAdd').addEventListener('click',function(){openCartForm(curItems[curIdx]);});
  document.getElementById('detailAdd').addEventListener('click',function(){openCartForm(detailProduct||curItems[curIdx]);});
  /* remember which product the detail popup is showing */
  var _openDetail=openDetail;openDetail=function(p){detailProduct=p;_openDetail(p);};

  /* ===== SEQUENTIAL PRINTIFY CHECKOUT =====
     Printify Pop-Up stores expose no public cart/add-to-cart URL
     parameters and no customer cart API, and their pages cannot be
     framed/overlaid cross-origin. Closest seamless flow: walk the
     buyer item-by-item (1 of N), open each product tab in sequence,
     show a big size/color/qty reminder overlay in-app + copy button,
     checklist progress saved on-device until the cart changes. */
  var coKey='ballHardCheckout', coState={sig:'',done:[],opened:-1};
  try{coState=JSON.parse(localStorage.getItem(coKey)||'{}');}catch(e){}
  if(!coState||typeof coState!=='object')coState={sig:'',done:[],opened:-1};
  function cartSig(){return cart.map(function(i){return i.url+'|'+i.size+'|'+i.color+'|'+i.qty;}).join(';');}
  function coSave(){try{localStorage.setItem(coKey,JSON.stringify(coState));}catch(e){}}
  function coSync(){var s=cartSig();if(coState.sig!==s){coState={sig:s,done:cart.map(function(){return false;}),opened:-1};coSave();}
    if(!Array.isArray(coState.done)||coState.done.length!==cart.length)coState.done=cart.map(function(_,ix){return !!(coState.done&&coState.done[ix]);});}
  function specsOf(i){return 'Size: '+(i.size||'One size')+'  ·  Color: '+(i.color||'As shown')+'  ·  Qty: '+i.qty;}
  function coOverlay(idx){
    var i=cart[idx];if(!i)return;
    var ov=document.getElementById('coOverlay');
    if(!ov){ov=document.createElement('div');ov.id='coOverlay';document.body.appendChild(ov);}
    ov.innerHTML='';
    var card=document.createElement('div');card.className='co-card';
    var h=document.createElement('h3');h.textContent='🛒 Item '+(idx+1)+' of '+cart.length+' opened on Printify';card.appendChild(h);
    var nm=document.createElement('p');nm.innerHTML='<b></b>';nm.firstChild.textContent=i.name;card.appendChild(nm);
    var big=document.createElement('p');big.className='co-big';big.textContent=specsOf(i);card.appendChild(big);
    var ol=document.createElement('ol');
    ['In the Printify tab, pick that exact size + color and quantity.',
     'Tap ADD TO CART on Printify (don\'t pay yet if more items are left).',
     'Come back to this tab and tap the button below — the next item opens automatically.'].forEach(function(t){
      var li=document.createElement('li');li.textContent=t;ol.appendChild(li);});
    card.appendChild(ol);
    var copy=document.createElement('button');copy.className='big-btn ghost';copy.textContent='📋 Copy size / color / qty';
    copy.addEventListener('click',function(){
      var txt=i.name+' — '+specsOf(i);
      function ok(){copy.textContent='✅ Copied!';}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,function(){window.prompt('Copy this:',txt);});
      else window.prompt('Copy this:',txt);});
    card.appendChild(copy);
    var next=document.createElement('button');next.className='big-btn';
    var isLast=idx>=cart.length-1;
    next.textContent=isLast?'✅ Added it — back to counter to finish':'✅ Added it — open Item '+(idx+2)+' of '+cart.length;
    next.addEventListener('click',function(){ov.hidden=true;coMarkDone(idx);});
    card.appendChild(next);
    var later=document.createElement('button');later.className='big-btn ghost';later.textContent='Not yet — keep checklist';
    later.addEventListener('click',function(){ov.hidden=true;renderCounter();});
    card.appendChild(later);
    ov.appendChild(card);ov.hidden=false;
  }
  function coOpen(idx){
    var i=cart[idx];if(!i)return;
    coState.opened=idx;coSave();
    window.open(i.url,'_blank','noopener');
    coOverlay(idx);renderCounter();
  }
  function coMarkDone(idx){
    coState.done[idx]=true;coSave();
    var nxt=-1;for(var k=0;k<cart.length;k++)if(!coState.done[k]){nxt=k;break;}
    if(nxt>=0){coOpen(nxt);}
    else{renderCounter();toast('🎉 All '+cart.length+' item(s) added — tap the cart icon on Printify and pay there!');}
  }
  function renderCheckout(links){
    coSync();
    var doneCount=coState.done.filter(Boolean).length;
    var cur=-1;for(var k=0;k<cart.length;k++)if(!coState.done[k]){cur=k;break;}
    var prog=document.createElement('p');prog.className='co-progress';
    prog.textContent=cart.length?(doneCount>=cart.length?'✅ All '+cart.length+' item(s) added to Printify — pay in their cart!':
      '🧾 Checkout: Item '+(cur+1)+' of '+cart.length+'  ('+doneCount+' done)'):'';links.appendChild(prog);
    var bar=document.createElement('div');bar.className='co-bar';
    var fill=document.createElement('i');fill.style.width=(cart.length?Math.round(doneCount/cart.length*100):0)+'%';bar.appendChild(fill);links.appendChild(bar);
    var list=document.createElement('div');list.className='co-list';
    cart.forEach(function(i,idx){
      var row=document.createElement('div');row.className='co-row'+(coState.done[idx]?' done':idx===cur?' current':'');
      var chk=document.createElement('span');chk.className='co-check';chk.textContent=coState.done[idx]?'✅':(idx===cur?'👉':'⬜');row.appendChild(chk);
      var info=document.createElement('div');info.className='co-info';
      var b=document.createElement('b');b.textContent='Item '+(idx+1)+' of '+cart.length+': '+i.name;info.appendChild(b);
      var sp=document.createElement('span');sp.className='co-specs';sp.textContent=specsOf(i)+'  ·  '+i.price;info.appendChild(sp);
      row.appendChild(info);
      var btn=document.createElement('button');btn.className='co-open';
      btn.textContent=coState.done[idx]?'Reopen ↗':'Open ↗';
      btn.addEventListener('click',function(){coOpen(idx);});
      row.appendChild(btn);
      if(!coState.done[idx]){
        var done=document.createElement('button');done.className='co-open';done.textContent='Added ✓';
        done.addEventListener('click',function(){coMarkDone(idx);});
        row.appendChild(done);}
      list.appendChild(row);});
    links.appendChild(list);
    if(cur>=0){
      var rem=document.createElement('div');rem.className='co-reminder';
      var rb=document.createElement('b');rb.textContent='👀 On Printify pick exactly:';rem.appendChild(rb);
      var big=document.createElement('div');big.className='co-big';big.textContent=cart[cur].name+' — '+specsOf(cart[cur]);rem.appendChild(big);
      var steps=document.createElement('div');
      steps.textContent='Pick size/color/qty → ADD TO CART → come back here → tap “Added ✓” and the next item opens. Pay once at the end in Printify\'s cart.';
      rem.appendChild(steps);links.appendChild(rem);
      var main=document.createElement('button');main.className='big-btn cart-add-btn';
      main.textContent=(doneCount===0&&coState.opened<0?'▶ Start checkout — open Item 1 of '+cart.length+' on Printify ↗':
        '▶ Open Item '+(cur+1)+' of '+cart.length+' on Printify ↗');
      main.addEventListener('click',function(){coOpen(cur);});
      links.appendChild(main);
      if(cart.length>1){
        var all=document.createElement('button');all.className='big-btn ghost';
        all.textContent='🗂️ Open all '+cart.length+' items in tabs at once';
        all.addEventListener('click',function(){
          var opened=0;cart.forEach(function(i){if(window.open(i.url,'_blank','noopener'))opened++;});
          toast(opened>=cart.length?'🗂️ All '+cart.length+' tabs opened — add each with its size/color/qty from the checklist!':
            '⚠️ Browser blocked some tabs ('+opened+'/'+cart.length+' opened) — use the Item 1 of '+cart.length+' sequence instead.');
          if(cur>=0)coOverlay(cur);});
        links.appendChild(all);}
    }else if(cart.length){
      var fin=document.createElement('a');fin.className='big-btn cart-add-btn';
      fin.href=cfg.STORE_URL||'https://ball-hard.printify.me/';fin.target='_blank';fin.rel='noopener';
      fin.textContent='💳 Open Printify — tap their cart icon to pay ↗';links.appendChild(fin);
      var reset=document.createElement('button');reset.className='big-btn ghost';reset.textContent='↺ Restart checklist';
      reset.addEventListener('click',function(){coState={sig:cartSig(),done:cart.map(function(){return false;}),opened:-1};coSave();renderCounter();});
      links.appendChild(reset);
    }
  }

  function renderCounter(){
    var box=document.getElementById('counterItems');box.innerHTML='';
    cart.forEach(function(i,idx){box.appendChild(cartLineHTML(i,idx,false));});
    var cust=[];
    if(customer.CustName)cust.push('👤 '+customer.CustName);
    var addr=[customer.Address,customer.City,customer.State,customer.Zip].filter(Boolean).join(', ');
    if(addr)cust.push('📦 Ship to: '+addr);
    if(customer.Email)cust.push('✉️ '+customer.Email);
    document.getElementById('counterCustomer').textContent=cust.length?cust.join('  ·  '):'';
    document.getElementById('counterSubtotal').textContent=money(cartSubtotal());
    document.getElementById('counterTotal').textContent=money(cartSubtotal())+' + shipping/tax';
    var links=document.getElementById('counterBuyLinks');links.innerHTML='';
    renderCheckout(links);
    var store=document.createElement('a');store.className='big-btn ghost';
    store.href=cfg.STORE_URL||'https://ball-hard.printify.me/';store.target='_blank';store.rel='noopener';
    store.textContent='Open the full Ball Hard store ↗';links.appendChild(store);}
  document.getElementById('goCounter').addEventListener('click',function(){
    if(!cart.length)return;
    document.getElementById('cartDrawer').hidden=true;
    renderCounter();document.getElementById('counterPage').hidden=false;});
  document.getElementById('counterBack').addEventListener('click',function(){
    document.getElementById('counterPage').hidden=true;showShop();});
  saveCart();


  /* Seamless in-app checkout (Stripe) — checklist below stays backup. */
  var payBtn=document.getElementById('payInApp');
  if(payBtn)payBtn.addEventListener('click',function(){
    var msg=document.getElementById('payInAppMsg');
    var val=function(id){return document.getElementById(id).value.trim();};
    if(!cart.length){msg.textContent='Your cart is empty.';return;}
    var customer={firstName:val('coFirst'),lastName:val('coLast'),email:val('coEmail'),
      phone:val('coPhone'),address1:val('coAddr'),address2:val('coAddr2'),city:val('coCity'),
      region:val('coRegion'),zip:val('coZip'),country:val('coCountry')||'US'};
    for(var k in customer){if(k!=='phone'&&k!=='address2'&&!customer[k]){
      msg.textContent='Please fill in every field with a * first.';return;}}
    payBtn.disabled=true;msg.textContent='Setting up secure payment…';
    var bhReturn=/^https?:$/.test(location.protocol)
      ?location.origin+location.pathname
      :'https://ball-hard-fwtx-studio.github.io/Ball-Hard-Merch-App/';
    apiFetch('/api/checkout/create',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({items:cart.map(function(i){return{name:i.name,size:i.size,color:i.color,qty:i.qty,price:i.price};}),customer:customer,returnUrl:bhReturn})})
    .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});})
    .then(function(x){payBtn.disabled=false;
      if(x.ok&&x.j.url){location.href=x.j.url;return;}
      if(x.j.error==='stripe_not_configured'||x.j.error==='printify_not_configured')
        msg.textContent="In-app payment isn't switched on yet — use the Printify checklist below. 👇";
      else if(x.j.error==='unresolved_items')
        msg.textContent='These items are not live on Printify yet: '+(x.j.unresolved||[]).join(', ')+'. Remove them or use the checklist below.';
      else msg.textContent=x.j.message||'Payment setup hit a snag — use the Printify checklist below.';})
    .catch(function(){payBtn.disabled=false;
      msg.textContent="In-app payment isn't available on this link — use the Printify checklist below. 👇";});
  });
  (function(){var q=new URLSearchParams(location.search);var st=q.get('checkout');
    if(!st)return;
    var banner=document.createElement('div');banner.id='checkoutBanner';document.body.appendChild(banner);
    if(st==='cancel'){banner.textContent='Payment cancelled — your cart is still saved. 🛒';return;}
    if(st==='success'){banner.textContent='Confirming your payment…';
      apiFetch('/api/checkout/verify?session_id='+encodeURIComponent(q.get('session_id')||''))
      .then(function(r){return r.json();})
      .then(function(j){
        if(j.status==='order_placed'){banner.textContent='🎉 Paid! Your order is placed and being made. Confirmation: '+j.order_ref;cart=[];saveCart();}
        else if(j.status==='paid_test_hold'){banner.textContent='✅ Paid (test mode). Order held for review — ref '+j.order_ref;cart=[];saveCart();}
        else banner.textContent='Payment status: '+(j.status||'unknown')+' — if you were charged, keep this page and contact us.';})
      .catch(function(){banner.textContent='Payment done, but confirmation could not load — keep your Stripe receipt email.';});}
  })();


  /* ===== v36 STORE SECTIONS PICKER (replaces cluttered bottom rail) ===== */
  var SEC_ICONS={'Tees':'👕','Hoodies':'🔥','Long Sleeve':'👔','Bottoms':'🩳','Shoes':'👟','Jackets & Activewear':'🧥','Dresses & Swim':'👗','Socks':'🧦','Beanies & Hats':'🧢','Jewelry':'💎','Accessories':'⌚','Keychains & Pins':'🔑','Bags':'🎒','Phone Cases':'📱','Drinkware':'☕','Home & Living':'🛋️','Stationery':'📓','Kids':'🧒','Pets':'🐾','All Merch':'🏀'};
  function secSceneSrc(sec){var g=SECTION_SCENES[sec];return g?'assets/section-'+g+'-scene.jpg':'assets/store-scene.jpg';}
  function goSection(sec){zoomTo(sec);openSection(sec);}
  (function(){var btn=document.getElementById('sectionsBtn'),pk=document.getElementById('sectionsPicker'),
    list=document.getElementById('sectionsList'),bg=document.getElementById('sectionsBg');
    if(!btn||!pk)return;
    function build(){list.innerHTML='';
      DEPTS.forEach(function(sec){var n=catalog.products.filter(function(p){return sec==='All Merch'||catOf(p)===sec;}).length;
        var b=document.createElement('button');b.className='sec-pick'+(n?'':' empty');
        b.innerHTML='<span>'+(SEC_ICONS[sec]||'🏀')+' '+sec+'</span><small>'+(n?n+' items':'Coming Soon')+'</small>';
        var peek=function(){bg.src=secSceneSrc(sec);
          Array.prototype.forEach.call(list.children,function(el){el.classList.toggle('peek',el===b);});};
        b.addEventListener('mouseenter',peek);b.addEventListener('focus',peek);
        b.addEventListener('touchstart',peek,{passive:true});
        b.addEventListener('click',function(){pk.hidden=true;goSection(sec);});
        list.appendChild(b);});}
    btn.addEventListener('click',function(){build();bg.src='assets/store-scene.jpg';pk.hidden=false;});
    document.getElementById('sectionsClose').addEventListener('click',function(){pk.hidden=true;});
    pk.addEventListener('click',function(e){if(e.target===pk||e.target.className==='sections-shade')pk.hidden=true;});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pk.hidden)pk.hidden=true;});
  })();
  /* ===== v41 TWO FONT PICKERS: Aa1 title / Aa2 list, independent + remembered ===== */
  (function(){var fonts=[['Anton',"'Anton',Impact,sans-serif"],['Bebas Neue',"'Bebas Neue',Impact,sans-serif"],
    ['Alfa Slab One',"'Alfa Slab One',Georgia,serif"],['Permanent Marker',"'Permanent Marker',cursive"],
    ['Pacifico (neon cursive)',"'Pacifico',cursive"]];
    var listFonts=[['Default',"system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"]].concat(fonts);
    function picker(btnId,varName,key,options,fallbackKey){
      var i=0;try{var raw=localStorage.getItem(key);if(raw===null&&fallbackKey)raw=localStorage.getItem(fallbackKey);i=+raw||0;}catch(e){}
      if(i<0||i>=options.length)i=0;
      function apply(){document.documentElement.style.setProperty(varName,options[i][1]);
        var b=document.getElementById(btnId);
        if(b){b.removeAttribute('title');b.setAttribute('data-tip',(btnId==='fontBtnTitle'?'Title':'List')+' font: '+options[i][0]+' — tap for next');}}
      apply();
      var btn=document.getElementById(btnId);
      if(btn)btn.addEventListener('click',function(){i=(i+1)%options.length;
        try{localStorage.setItem(key,String(i));}catch(e){}apply();});
    }
    picker('fontBtnTitle','--bh-font','bhMenuFontTitle',fonts,'bhMenuFont');
    picker('fontBtnList','--bh-list-font','bhMenuFontList',listFonts,null);
  })();
  /* ===== v36 ADDRESS AUTOCOMPLETE (free Photon, no key, silent offline) ===== */
  function addrAutocomplete(inputId,fields){
    var input=document.getElementById(inputId);if(!input)return;
    input.setAttribute('autocomplete','off');
    var wrap=document.createElement('span');wrap.className='addr-wrap';
    input.parentNode.insertBefore(wrap,input);wrap.appendChild(input);
    var box=document.createElement('div');box.className='addr-drop';box.hidden=true;wrap.appendChild(box);
    var timer=null,items=[],sel=-1,seq=0;
    function hide(){box.hidden=true;sel=-1;}
    function fill(p){var set=function(id,v){var el=document.getElementById(id);if(el&&v)el.value=v;};
      set(fields.addr,((p.housenumber?p.housenumber+' ':'')+(p.street||p.name||'')).trim());
      set(fields.city,p.city||p.town||p.village||p.county||'');
      set(fields.state,({Texas:'TX',Oklahoma:'OK',Louisiana:'LA',Arkansas:'AR',California:'CA',Florida:'FL',Georgia:'GA',Illinois:'IL',New_York:'NY'})[(p.state||'').replace(/ /g,'_')]||p.state||'');set(fields.zip,p.postcode||'');
      if(fields.country&&p.countrycode)set(fields.country,p.countrycode.toUpperCase());
      hide();}
    function render(){box.innerHTML='';sel=-1;
      items.forEach(function(p,idx){var d=document.createElement('button');d.type='button';d.className='addr-item';
        var line=((p.housenumber?p.housenumber+' ':'')+(p.street||p.name||'')).trim();
        d.textContent='📍 '+(line||p.name||'')+((p.city||p.town)?', '+(p.city||p.town):'')+(p.state?', '+p.state:'')+(p.postcode?' '+p.postcode:'');
        d.addEventListener('mousedown',function(e){e.preventDefault();fill(p);});
        box.appendChild(d);});
      box.hidden=!items.length;}
    input.addEventListener('input',function(){var q=input.value.trim();clearTimeout(timer);
      if(q.length<3){hide();return;}
      timer=setTimeout(function(){var my=++seq;
        fetch('https://photon.komoot.io/api/?q='+encodeURIComponent(q)+'&limit=5&lang=en&lat=32.7555&lon=-97.3308')
        .then(function(r){return r.json();})
        .then(function(d){if(my!==seq)return;
          items=(d.features||[]).map(function(f){return f.properties||{};})
            .filter(function(p){return !p.countrycode||p.countrycode==='US';});
          render();})
        .catch(function(){hide();}); /* offline: type normally, no error shown */
      },300);});
    input.addEventListener('keydown',function(e){if(box.hidden)return;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();
        sel=e.key==='ArrowDown'?Math.min(items.length-1,sel+1):Math.max(0,sel-1);
        Array.prototype.forEach.call(box.children,function(el,k){el.classList.toggle('sel',k===sel);});}
      else if(e.key==='Enter'&&sel>-1&&items[sel]){e.preventDefault();fill(items[sel]);}
      else if(e.key==='Escape')hide();});
    input.addEventListener('blur',function(){setTimeout(hide,150);});
  }
  addrAutocomplete('coAddr',{addr:'coAddr',city:'coCity',state:'coRegion',zip:'coZip',country:'coCountry'});
  addrAutocomplete('coCity',{addr:'coAddr',city:'coCity',state:'coRegion',zip:'coZip',country:'coCountry'});
  addrAutocomplete('cfAddress',{addr:'cfAddress',city:'cfCity',state:'cfState',zip:'cfZip'});
  addrAutocomplete('cfCity',{addr:'cfAddress',city:'cfCity',state:'cfState',zip:'cfZip'});

  /* Themed tooltips: data-tip replaces native title (plain gray box). */
  (function(){var tip=document.createElement('div');tip.className='app-tip';tip.setAttribute('role','tooltip');
    document.body.appendChild(tip);var cur=null;
    function show(el){var t=el.getAttribute('data-tip');if(!t)return;cur=el;tip.textContent=t;
      tip.classList.add('on');var r=el.getBoundingClientRect();
      tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.left+r.width/2-tip.offsetWidth/2))+'px';
      var y=r.top-tip.offsetHeight-10;if(y<6)y=r.bottom+10;tip.style.top=y+'px';}
    function hide(){cur=null;tip.classList.remove('on');}
    document.addEventListener('mouseover',function(e){var el=e.target.closest&&e.target.closest('[data-tip]');
      if(el&&el!==cur)show(el);else if(!el&&cur)hide();});
    document.addEventListener('focusin',function(e){var el=e.target.closest&&e.target.closest('[data-tip]');
      if(el)show(el);});
    document.addEventListener('focusout',hide);
    document.addEventListener('click',hide,true);
    addEventListener('scroll',hide,true);
  })();

})();

/* ===== v39/v23 shaped highlights + theme switcher ===== */
(function(){
 var shapes={
  'Tees':'3,8 62,2 97,14 94,78 70,97 8,94 2,45',
  'All Merch':'18,4 82,4 98,30 92,92 50,100 8,92 2,30',
  'Hoodies':'8,6 70,2 96,20 90,96 30,100 4,80',
  '__fitting':'14,8 38,2 64,2 88,9 96,42 93,94 64,100 36,100 7,93 4,40',
  'Beanies & Hats':'6,14 50,3 94,14 96,80 60,97 10,92',
  'Long Sleeve':'22,2 78,6 96,40 84,98 18,96 4,42',
  '__counter':'4,28 60,8 97,22 94,88 40,99 6,84',
  'Jewelry':'3,34 40,10 97,18 96,82 55,99 8,90',
  'Home & Living':'4,22 45,6 96,16 93,80 60,98 10,92',
  'Kids':'6,10 60,3 95,26 90,96 25,100 3,70',
  '__posters':'10,4 88,2 97,30 92,94 48,100 8,92 3,34',
  'Home':'4,22 45,6 96,16 93,80 60,98 10,92',
  'Jackets & Activewear':'3,55 30,30 72,22 98,45 95,95 40,100 5,88'
 };
 document.querySelectorAll('.shop-hot').forEach(function(h){
  var pts=shapes[h.dataset.section]||'8,6 92,6 97,60 88,96 12,96 3,55';
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','shape-outline');svg.setAttribute('viewBox','0 0 100 100');
  svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
  var p=document.createElementNS('http://www.w3.org/2000/svg','polygon');
  p.setAttribute('points',pts);svg.appendChild(p);h.insertBefore(svg,h.firstChild);
 });
 /* Theme switcher: one tap, whole app, persisted */
 var KEY='ballHardTheme', TKEY='ballHardThemeTint';
 var themes=[['default','🔥 Ball Hard Orange'],['blue','🔵 Blue'],['christmas','🎄 Christmas'],['halloween','🎃 Halloween'],['gold','👑 Gold']];
 function apply(t,tint){
  if(t&&t!=='default')document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
  document.documentElement.dataset.sceneTint=tint?'on':'off';
  try{localStorage.setItem(KEY,t||'default');localStorage.setItem(TKEY,tint?'on':'off')}catch(e){}
  panel.querySelectorAll('button[data-theme]').forEach(function(b){b.classList.toggle('on',b.dataset.theme===(t||'default'))});
  tintBox.checked=!!tint;
 }
 var btn=document.createElement('button');btn.id='themeBtn';btn.textContent='🎨';
 btn.setAttribute('aria-label','Change app theme colors');btn.setAttribute('data-tip','Theme colors — tap to change the whole app');
 var panel=document.createElement('div');panel.id='themePanel';panel.hidden=true;
 panel.innerHTML='<b>🎨 THEME COLORS</b>'+themes.map(function(t){
  return '<button data-theme="'+t[0]+'">'+t[1]+'</button>'}).join('')+
  '<label><input type="checkbox" id="themeTint"> Tint the store scene too</label>';
 document.body.appendChild(btn);document.body.appendChild(panel);
 var tintBox=panel.querySelector('#themeTint');
 btn.addEventListener('click',function(){panel.hidden=!panel.hidden});
 panel.querySelectorAll('button[data-theme]').forEach(function(b){
  b.addEventListener('click',function(){apply(b.dataset.theme,tintBox.checked)});
 });
 tintBox.addEventListener('change',function(){
  apply(document.documentElement.dataset.theme||'default',tintBox.checked)});
 var saved='default',tint=true;
 try{saved=localStorage.getItem(KEY)||'default';tint=localStorage.getItem(TKEY)!=='off'}catch(e){}
 apply(saved,tint);
})();

/* ===== v40: MEMBERSHIP DESK + MANAGER'S OFFICE + STORE MUSIC =====
   Account lives in localStorage on THIS device only. Password is
   stored as a salted SHA-256 hash (simple-hash fallback) — never
   plaintext, never sent anywhere. Guest is always one tap away;
   shopping is never blocked. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  /* ---------- account ---------- */
  var desk = $('memberDesk'), paper = $('paperForm'), cardWrap = $('memberCardWrap');
  var mode = 'signup'; /* or 'login' */
  function session() { return lsGet('bhSession'); }
  function account() { return lsGet('bhMember'); }
  /* v43 OWNER: persistent owner record, seeded once, survives updates.
     Owner = Derrick signing in with the Ball Hard owner email. */
  var OWNER_EMAIL = 'ballhardfwtx@gmail.com';
  if (!lsGet('bhOwner')) lsSet('bhOwner', { name: 'Derrick Gilliam Sr.', email: OWNER_EMAIL, role: 'owner', note: 'Founder of Ball Hard — Fort Worth, Texas. 🔥🏀' });
  function isOwner() { var s = session(); return !!(s && (s.role === 'owner' || s.email === OWNER_EMAIL)); }
  function withRole(sess) { if (sess && sess.email === OWNER_EMAIL) sess.role = 'owner'; return sess; }
  function hashPass(pass, salt) {
    var s = salt + '::' + pass;
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
      }).catch(function () { return simpleHash(s); });
    }
    return Promise.resolve(simpleHash(s));
  }
  function simpleHash(s) { /* fallback only (file:// / old browsers) */
    var h1 = 5381, h2 = 52711;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = ((h1 << 5) + h1 + c) >>> 0; h2 = ((h2 << 5) + h2 ^ c) >>> 0;
    }
    return 's' + h1.toString(16) + h2.toString(16);
  }
  function refreshAccountUI() {
    var s = session(), chip = $('memberChip'), acc = $('officeAccount');
    if (s && s.mode === 'member') {
      chip.textContent = isOwner() ? '👑 ' + s.name + ' · OWNER' : '👤 ' + s.name;
      acc.textContent = isOwner()
        ? '👑 ' + s.name + ' (' + s.email + ') — OWNER of Ball Hard'
        : '🔥 ' + s.name + ' (' + s.email + ') — Ball Hard member';
      $('officeLogout').hidden = false;
    } else {
      chip.textContent = '👤 Guest';
      acc.textContent = '🚶 Shopping as Guest — join at the membership desk anytime.';
      $('officeLogout').hidden = true;
    }
    var ow = lsGet('bhOwner') || {};
    if ($('ownerNote')) $('ownerNote').textContent = ow.note || '';
    if ($('ownerEdit')) $('ownerEdit').hidden = !isOwner();
    if ($('ownerWallHint')) $('ownerWallHint').textContent = isOwner()
      ? '👑 You are the owner — this wall is yours to edit.' : 'Owner info is read-only.';
    if (typeof applyOwnerImage === 'function') applyOwnerImage();
    /* prefill checkout/cart details for members (only if empty) */
    if (s && s.mode === 'member') {
      var fill = function (id, v) { var el = $(id); if (el && !el.value && v) el.value = v; };
      fill('cfCustName', s.name); fill('cfEmail', s.email);
      fill('coEmail', s.email); fill('coFirst', String(s.name).split(' ')[0]);
    }
  }
  function setMode(m) {
    mode = m;
    $('tabSignup').classList.toggle('on', m === 'signup');
    $('tabLogin').classList.toggle('on', m === 'login');
    $('deskNameRow').style.display = m === 'signup' ? '' : 'none';
    /* confirm password on signup AND reset; eye toggles on every password field */
    $('deskPass2Row').style.display = m === 'login' ? 'none' : '';
    $('deskForgot').textContent = m === 'reset' ? '← Back to log in' : 'Forgot password?';
    $('deskSubmit').textContent = m === 'signup' ? '✍️ Join Ball Hard'
      : m === 'reset' ? '🔑 Reset my password' : '🔑 Log in';
    $('deskPass').placeholder = m === 'reset' ? 'New password' : 'Pick a password';
    $('deskPass').autocomplete = m === 'login' ? 'current-password' : 'new-password';
    $('deskMsg').textContent = m === 'reset'
      ? '📋 This membership lives on this device, so reset happens right here — confirm your email and pick a new password.'
      : '';
  }
  /* 👁️ show/hide eye on ALL password fields */
  ['deskPass', 'deskPass2'].forEach(function (id) {
    var input = $(id); if (!input) return;
    var wrap = document.createElement('span'); wrap.className = 'pw-wrap';
    input.parentNode.insertBefore(wrap, input); wrap.appendChild(input);
    var eye = document.createElement('button');
    eye.type = 'button'; eye.className = 'pw-eye'; eye.textContent = '👁️';
    eye.setAttribute('aria-label', 'Show password'); eye.setAttribute('data-tip', 'Show / hide password');
    eye.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.textContent = show ? '🙈' : '👁️';
      eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      input.focus();
    });
    wrap.appendChild(eye);
  });
  $('deskForgot').addEventListener('click', function () {
    if (mode === 'reset') { setMode('login'); return; }
    if (!account()) {
      setMode('signup');
      $('deskMsg').textContent = '📋 No membership on this device yet — sign up first, it takes 10 seconds.';
      return;
    }
    setMode('reset');
  });
  var deskTimers=[];
  function deskStage(stage){
    deskTimers.forEach(clearTimeout);deskTimers=[];
    var bg=$('deskBg'),plaque=$('deskPlaque'),tip=$('deskPlaqueTip'),guest=$('deskGuestDesk'),say=desk.querySelector('.desk-say');
    plaque.hidden=true;tip.hidden=true;guest.hidden=true;
    if(stage==='door'){bg.src='assets/membership-door-welcome.jpg';paper.hidden=true;cardWrap.hidden=true;say.textContent='“Come on in — welcome to Ball Hard!” 🔥';deskTimers.push(setTimeout(function(){deskStage('desk')},1900));}
    else if(stage==='desk'){bg.src='assets/membership-desk-seated.jpg';paper.hidden=true;cardWrap.hidden=true;plaque.hidden=false;guest.hidden=false;say.textContent='“Step up to the desk — sign up, log in, or walk in as a guest.”';deskTimers.push(setTimeout(function(){if(!plaque.hidden)tip.hidden=false},2600));}
    else if(stage==='handing'){bg.src='assets/membership-handing-papers.jpg';paper.hidden=true;cardWrap.hidden=true;say.textContent='“Here you go — put your name on the sheet.” ✍️';deskTimers.push(setTimeout(function(){deskStage('form')},1700));}
    else{bg.src='assets/membership-desk-seated.jpg';paper.hidden=false;cardWrap.hidden=true;say.textContent='“Welcome to Ball Hard! Sign the sheet, get your member card — or just walk in as a guest.” 🔥';}
  }
  function openDesk(entry) {
    var a = account();
    if (a) { $('deskEmail').value = a.email; if (a.name) $('deskName').value = a.name; setMode('login'); }
    else setMode('signup');
    $('deskClose').hidden = !(session() || account());
    desk.hidden = false;
    deskStage(entry==='entry'?'door':'form');
  }
  $('deskPlaque').addEventListener('click',function(){deskStage('handing')});
  $('deskGuestDesk').addEventListener('click',function(){$('deskGuest').click()});
  function closeDesk() { deskTimers.forEach(clearTimeout);desk.hidden = true; }
  function showCard(name, joined, returning) {
    paper.hidden = true; cardWrap.hidden = false; $('deskPlaque').hidden=true;$('deskPlaqueTip').hidden=true;$('deskGuestDesk').hidden=true;$('deskBg').src='assets/membership-desk-seated.jpg';
    $('cardName').textContent = name; $('kcName').textContent = name;
    $('cardSince').textContent = 'MEMBER SINCE ' + (joined || new Date().getFullYear());
    /* signup = card + rip-out keychain; returning login = card handed back, then walk in */
    $('keychainCard').style.display = returning ? 'none' : '';
    document.querySelector('.card-say').textContent = returning
      ? '“Welcome back, ' + name + '! Here\'s your card — come on in.” 🔥'
      : '“You\'re in! Here\'s your member card — and rip off the keychain, that\'s yours too.” 🔑';
    $('cardEnter').textContent = returning ? '🚶 Walk in →' : '🛍️ Enter the store →';
    cardWrap.classList.remove('play'); void cardWrap.offsetWidth; cardWrap.classList.add('play');
    clearTimeout(showCard._t);
    showCard._t = setTimeout(function () { finishCard(returning); }, returning ? 3400 : 9000);
  }
  function finishCard(returning) {
    clearTimeout(showCard._t);
    if (returning) walkIn(); else closeDesk();
  }
  /* returning member: cut to walking-in wide view, slow zoom/pan look around */
  function walkIn() {
    closeDesk();
    var w = $('walkIn');
    w.hidden = false;
    w.classList.remove('play', 'fade'); void w.offsetWidth; w.classList.add('play');
    clearTimeout(walkIn._t);
    walkIn._t = setTimeout(endWalkIn, 3800);
  }
  function endWalkIn() {
    var w = $('walkIn');
    if (w.hidden) return;
    clearTimeout(walkIn._t);
    w.classList.add('fade');
    setTimeout(function () { w.hidden = true; w.classList.remove('play', 'fade'); }, 650);
  }
  $('walkIn').addEventListener('click', endWalkIn); /* tap to skip */
  window.__bhMaybeDesk = function () { if (!session()) openDesk(); };
  window.__bhOpenDesk = openDesk;

  $('tabSignup').addEventListener('click', function () { setMode('signup'); });
  $('tabLogin').addEventListener('click', function () { setMode('login'); });
  $('deskClose').addEventListener('click', closeDesk);
  $('cardEnter').addEventListener('click', function () {
    finishCard($('keychainCard').style.display === 'none');
  });
  $('deskGuest').addEventListener('click', function () {
    lsSet('bhSession', { mode: 'guest' }); refreshAccountUI(); closeDesk();
  });
  $('deskForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('deskName').value.trim(), email = $('deskEmail').value.trim().toLowerCase(),
        pass = $('deskPass').value, pass2 = $('deskPass2').value, msg = $('deskMsg');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = '✏️ That email looks off — check it and try again.'; return; }
    if (pass.length < 4) { msg.textContent = '✏️ Password needs at least 4 characters.'; return; }
    if (mode !== 'login' && pass !== pass2) {
      msg.textContent = '✏️ Passwords don\'t match — type the same one twice (tap 👁️ to check).'; return;
    }
    var a = account();
    if (mode === 'reset') {
      if (!a) { msg.textContent = '📋 No membership on this device yet — tap Sign up.'; return; }
      if (a.email !== email) { msg.textContent = '✏️ That email is not the one on the sheet for this device.'; return; }
      var salt2 = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      hashPass(pass, salt2).then(function (h) {
        a.salt = salt2; a.passHash = h; lsSet('bhMember', a);
        lsSet('bhSession', withRole({ mode: 'member', name: a.name, email: a.email }));
        $('deskPass').value = ''; $('deskPass2').value = '';
        refreshAccountUI(); showCard(a.name, a.joined, true);
      });
      return;
    }
    if (mode === 'signup') {
      if (!name) { msg.textContent = '✏️ Write your name on the sheet first.'; return; }
      if (a && a.email === email) { msg.textContent = '🔑 You already joined with that email — tap Log in.'; setMode('login'); return; }
      var salt = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      hashPass(pass, salt).then(function (h) {
        var joined = new Date().getFullYear();
        lsSet('bhMember', { name: name, email: email, salt: salt, passHash: h, joined: joined });
        lsSet('bhSession', withRole({ mode: 'member', name: name, email: email }));
        $('deskPass').value = ''; $('deskPass2').value = '';
        refreshAccountUI(); showCard(name, joined, false);
      });
    } else {
      if (!a) { msg.textContent = '📋 No membership on this device yet — tap Sign up, it takes 10 seconds.'; return; }
      if (a.email !== email) { msg.textContent = '✏️ That email is not the one on the sheet for this device.'; return; }
      hashPass(pass, a.salt).then(function (h) {
        if (h !== a.passHash) { msg.textContent = '🔑 Wrong password — try again, or continue as guest.'; return; }
        lsSet('bhSession', withRole({ mode: 'member', name: a.name, email: a.email }));
        $('deskPass').value = ''; refreshAccountUI(); showCard(a.name, a.joined, true);
      });
    }
  });
  $('memberChip').addEventListener('click', function () {
    var s = session();
    if (s && s.mode === 'member') openOffice(); else openDesk();
  });

  /* ---------- manager's office (settings) ---------- */
  var office = $('office');
  var officeCutPlayed = false;
  function openOffice() {
    refreshAccountUI(); syncThemeUI(); syncMusicUI();
    if (isOwner() && !officeCutPlayed) {
      officeCutPlayed = true;
      var cut = $('officeCut'), say = $('officeCutSay');
      cut.hidden = false; cut.classList.remove('play'); void cut.offsetWidth; cut.classList.add('play');
      say.textContent = '🔑 Derrick unlocks the office door…';
      var steps = [[1100, '🚪 Owner coming through — door swings open…'],
                   [2200, '🪑 Derrick takes his seat at the desk. 👑']];
      steps.forEach(function (st) { setTimeout(function () { if (!cut.hidden) say.textContent = st[1]; }, st[0]); });
      var done = function () { cut.hidden = true; office.hidden = false; };
      cut.onclick = done;
      setTimeout(function () { if (!cut.hidden) done(); }, 3400);
    } else {
      office.hidden = false;
      if (!isOwner()) {
        var h = $('ownerWallHint');
        if (h) h.textContent = '🚪 Derrick holds the door — “Go ahead.” Owner info is read-only.';
      }
    }
  }

  /* v55 owner image upload (privacy: logo default, no face; owner-only, saved on this device) */
  function applyOwnerImage() {
    var img = $('ownerImage'), lbl = $('ownerImageLabel');
    if (!img) return;
    var saved = null; try { saved = localStorage.getItem('bhOwnerImage'); } catch (e) {}
    img.src = saved || 'assets/logo.png';
    img.alt = saved ? 'Owner chosen image' : 'Ball Hard logo';
    if (lbl) lbl.textContent = isOwner() ? '🖼️ Click to change image' : '🔒 Owner image';
  }
  if ($('ownerImageBtn')) $('ownerImageBtn').addEventListener('click', function () {
    if (!isOwner()) { if ($('ownerWallHint')) $('ownerWallHint').textContent = '🔒 Only the owner (logged in) can change this image.'; return; }
    $('ownerImageFile').click();
  });
  if ($('ownerImageFile')) $('ownerImageFile').addEventListener('change', function () {
    var f = this.files && this.files[0]; this.value = '';
    if (!f || !isOwner()) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var max = 640, sc = Math.min(1, max / Math.max(im.width, im.height));
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(im.width * sc)); cv.height = Math.max(1, Math.round(im.height * sc));
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        try { localStorage.setItem('bhOwnerImage', cv.toDataURL('image/jpeg', 0.85)); } catch (e) {}
        applyOwnerImage();
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  });
  applyOwnerImage();
  if ($('ownerNoteSave')) $('ownerNoteSave').addEventListener('click', function () {
    if (!isOwner()) return;
    var ow = lsGet('bhOwner') || {}; ow.note = $('ownerNoteInput').value.trim() || ow.note;
    lsSet('bhOwner', ow); refreshAccountUI();
  });
  function closeOffice() { office.hidden = true; }
  window.__bhOpenOffice = openOffice;
  $('officeBtn').addEventListener('click', openOffice);
  $('officeClose').addEventListener('click', closeOffice);
  office.addEventListener('click', function (e) { if (e.target === office) closeOffice(); });
  desk.addEventListener('keydown', function (e) { if (e.key === 'Escape' && session()) closeDesk(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !office.hidden) closeOffice(); });
  $('officeLogin').addEventListener('click', function () { closeOffice(); openDesk(); });
  $('officeLogout').addEventListener('click', function () {
    lsDel('bhSession'); refreshAccountUI(); closeOffice(); openDesk();
  });
  $('officeFont').addEventListener('click', function () {
    var b = $('fontBtnTitle'); if (b) b.click();
    setTimeout(function () {
      var t = b && b.getAttribute('data-tip');
      $('officeFont').textContent = 'Aa — ' + (t ? t.replace('Title font: ', '').replace(' — tap for next', '') : 'tap for next font');
    }, 30);
  });

  /* theme controls mirrored into the office (🎨 button still works too) */
  var THEMES = [['default', '🔥 Ball Hard Orange'], ['blue', '🔵 Blue'], ['christmas', '🎄 Christmas'],
                ['halloween', '🎃 Halloween'], ['gold', '👑 Gold']];
  var themeBox = $('officeThemes');
  THEMES.forEach(function (t) {
    var b = document.createElement('button');
    b.className = 'big-btn ghost'; b.textContent = t[1]; b.dataset.theme = t[0];
    b.addEventListener('click', function () { applyTheme(t[0], $('officeTint').checked); });
    themeBox.appendChild(b);
  });
  function applyTheme(t, tint) {
    if (t && t !== 'default') document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
    document.documentElement.dataset.sceneTint = tint ? 'on' : 'off';
    try {
      localStorage.setItem('ballHardTheme', t || 'default');
      localStorage.setItem('ballHardThemeTint', tint ? 'on' : 'off');
    } catch (e) {}
    var panel = $('themePanel');
    if (panel) {
      panel.querySelectorAll('button[data-theme]').forEach(function (b) {
        b.classList.toggle('on', b.dataset.theme === (t || 'default'));
      });
      var tc = panel.querySelector('#themeTint'); if (tc) tc.checked = !!tint;
    }
    syncThemeUI();
  }
  function syncThemeUI() {
    var t = document.documentElement.dataset.theme || 'default';
    themeBox.querySelectorAll('button[data-theme]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.theme === t);
    });
    $('officeTint').checked = document.documentElement.dataset.sceneTint !== 'off';
  }
  $('officeTint').addEventListener('change', function () {
    applyTheme(document.documentElement.dataset.theme || 'default', this.checked);
  });

  /* ---------- store music ---------- */
  var MUSIC = window.BALL_HARD_MUSIC || { tracks: [], ad: '', adEvery: 3 };
  var prefs = lsGet('bhMusic') || {};
  var musicOn = prefs.on !== false;              /* default on, starts after first tap */
  var volume = typeof prefs.vol === 'number' ? Math.min(1, Math.max(0, prefs.vol)) : 0.25; /* v44: quiet background default 25% */
  var muted = prefs.muted === true;
  var audio = new Audio(); audio.preload = 'auto'; audio.volume = volume; audio.muted = muted; audio.loop = false; /* loop = playlist wraps to first track */
  var idx = 0, played = 0, failures = 0, started = false, playingAd = false, probing = false;
  function savePrefs() { lsSet('bhMusic', { on: musicOn, vol: volume, muted: muted, hasTracks: !!prefs.hasTracks }); }
  function nowText(t) { $('musicNow').textContent = t; }
  function syncMusicUI() {
    $('musicToggle').textContent = musicOn ? '🔊' : '🔇';
    $('musicMiniBtns').hidden = !musicOn;
    var oo = $('musicOnOff');
    oo.textContent = musicOn ? '🔊 On' : '🔇 Off';
    oo.setAttribute('aria-pressed', String(musicOn));
    $('musicVol').value = volume;
    var vp = $('musicVolPct'); if (vp) vp.textContent = Math.round(volume * 100) + '%';
    var mb = $('musicMute'); if (mb) { mb.textContent = muted ? '🔇 Muted' : '🔊 Mute'; mb.setAttribute('aria-pressed', String(muted)); }
    $('musicPlay').textContent = (!audio.paused && started) ? '⏸️ Pause' : '▶️ Play';
  }
  function probe(src) { /* HEAD check so missing files are skipped gracefully */
    if (location.protocol === 'file:') return Promise.resolve(true);
    return fetch(src, { method: 'HEAD' }).then(function (r) {
      if (r.ok) return true;
      if (r.status === 405) return fetch(src).then(function (r2) { return r2.ok; }).catch(function () { return false; });
      return false;
    }).catch(function () { return false; });
  }
  /* Discover dropped-in tracks once: probe track-1, track-2, ... in order
     and stop at the first missing slot (numbered files are contiguous).
     Result cached for the session; auto-start on later visits only if
     tracks were found before, so a music-less store stays silent with
     zero failed requests. Pressing play/🔊 always re-checks. */
  var available = null, discovering = false;
  function discover(cb) {
    if (available) { cb(available); return; }
    if (discovering) return;
    discovering = true;
    var found = [], i = 0;
    (function step() {
      if (i >= MUSIC.tracks.length) return done();
      probe(MUSIC.tracks[i].src).then(function (ok) {
        if (ok) found.push(MUSIC.tracks[i]);
        i++; step(); /* v44: keep checking later slots, skip missing */
      });
    })();
    function done() {
      discovering = false; available = found;
      prefs.hasTracks = found.length > 0; savePrefs();
      cb(found);
    }
  }
  function playSrc(src, label, isAd) {
    playingAd = !!isAd;
    audio.src = src;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { onTrackFail(); });
    nowText(isAd ? '📣 Store ad…' : '🎵 Now playing: ' + label);
    syncMusicUI();
  }
  function noTracks() {
    started = false;
    nowText('No tracks found — see README-MUSIC.md, then tap 🔊');
    syncMusicUI();
  }
  function onTrackFail() {
    if (!musicOn || !available || !available.length) return;
    failures++;
    if (failures > available.length) { available = null; noTracks(); return; }
    idx = (idx + 1) % available.length;
    playCurrent();
  }
  var phoneOwnsMusic=false;
  function playCurrent() {
    if (phoneOwnsMusic) return;
    if (!musicOn) { syncMusicUI(); return; }
    discover(function (tracks) {
      if (!musicOn) return;
      if (!tracks.length) { noTracks(); return; }
      failures = 0; started = true;
      var track = tracks[idx % tracks.length];
      playSrc(track.src, track.title, false);
    });
  }
  function nextTrack(manual) {
    if (!available || !available.length) { playCurrent(); return; }
    if (!manual && !playingAd) {
      played++;
      if (MUSIC.ad && MUSIC.adEvery > 0 && played % MUSIC.adEvery === 0) {
        probe(MUSIC.ad).then(function (ok) {
          if (ok && musicOn) { playSrc(MUSIC.ad, 'Store ad', true); }
          else { idx = (idx + 1) % available.length; playCurrent(); }
        });
        return;
      }
    }
    idx = (idx + 1) % available.length;
    failures = 0; playCurrent();
  }
  function prevTrack() {
    if (!available || !available.length) { playCurrent(); return; }
    idx = (idx - 1 + available.length) % available.length;
    failures = 0; playCurrent();
  }
  audio.addEventListener('ended', function () { if (musicOn && !phoneOwnsMusic) nextTrack(false); });
  audio.addEventListener('error', function () { if (musicOn && started) onTrackFail(); }, true);
  function setMusic(on) {
    musicOn = on; savePrefs();
    if (on) { if (!started) { available = null; playCurrent(); } else audio.play().catch(function () {}); }
    else audio.pause();
    syncMusicUI();
  }
  $('musicToggle').addEventListener('click', function () { setMusic(!musicOn); });
  $('musicOnOff').addEventListener('click', function () { setMusic(!musicOn); });
  $('musicPlay').addEventListener('click', function () {
    if (!musicOn) { setMusic(true); return; }
    if (audio.paused) { if (!started) playCurrent(); else audio.play().catch(function () {}); }
    else audio.pause();
    setTimeout(syncMusicUI, 60);
  });
  $('musicNext').addEventListener('click', function () { if (musicOn) nextTrack(true); });
  $('musicPrev').addEventListener('click', function () { if (musicOn) prevTrack(); });
  $('musicMiniNext').addEventListener('click', function () { if (musicOn) nextTrack(true); });
  $('musicMiniPrev').addEventListener('click', function () { if (musicOn) prevTrack(); });
  $('musicVol').addEventListener('input', function () {
    volume = parseFloat(this.value); audio.volume = volume;
    if (volume > 0 && muted) { muted = false; audio.muted = false; }
    savePrefs(); syncMusicUI();
  });
  var muteBtn = $('musicMute');
  if (muteBtn) muteBtn.addEventListener('click', function () {
    muted = !muted; audio.muted = muted; savePrefs(); syncMusicUI();
  });
  /* autoplay only after the first tap/key anywhere */
  function firstGesture() {
    document.removeEventListener('pointerdown', firstGesture, true);
    document.removeEventListener('keydown', firstGesture, true);
    if (musicOn && !started && prefs.hasTracks !== false) playCurrent(); /* v44: Southside ships in-app, starts low after first tap */
  }
  document.addEventListener('pointerdown', firstGesture, true);
  document.addEventListener('keydown', firstGesture, true);

  /* v69: Ball Hard app on the phone takes over the SAME music.
     Store pauses; phone plays same track/spot. Exit reverses it. */
  window.__bhStoreMusic={
    takeOver:function(){
      var track=(available&&available[idx%available.length])||MUSIC.tracks[0]||{};
      var snap={src:audio.currentSrc||audio.src||track.src||'',title:track.title||'Southside (Prod. by Rambo)',
        time:audio.currentTime||0,playing:started&&!audio.paused,on:musicOn,vol:volume,muted:muted};
      phoneOwnsMusic=true; audio.pause(); syncMusicUI(); return snap;
    },
    giveBack:function(snap){
      phoneOwnsMusic=false;
      if(!musicOn||!snap||snap.on===false){syncMusicUI();return}
      if(snap.src&&audio.src!==snap.src)audio.src=snap.src;
      audio.volume=volume; audio.muted=muted;
      var resume=function(){try{if(snap.time)audio.currentTime=snap.time}catch(e){}
        started=true; var p=audio.play(); if(p&&p.catch)p.catch(function(){});
        nowText('🎵 Now playing: '+(snap.title||'Ball Hard')); syncMusicUI();};
      if(audio.readyState>=1)resume(); else audio.addEventListener('loadedmetadata',resume,{once:true});
    },
    isPhoneOwned:function(){return phoneOwnsMusic}
  };
  refreshAccountUI(); syncMusicUI(); syncThemeUI();
})();

/* ===== v42 QR poster corner: flip smaller posters up big ===== */
(function(){
 var POSTERS={
  youtube:{img:'assets/qr-youtube.png',title:'📷 SCAN ME — @Ball_Hard on YouTube',sub:'Point your phone camera at the code'},
  store:{img:'assets/qr-store.png',title:'📷 SCAN ME — Ball Hard Merch Store',sub:'Point your phone camera at the code'},
  logo:{img:'assets/logo.png',title:'🔥 BALL HARD',sub:'Ball Hard or go home'}
 };
 var corner=document.getElementById('posterCorner');if(!corner)return;
 var big=document.getElementById('posterBigImg'),
     title=document.getElementById('posterBigTitle'),
     sub=document.getElementById('posterBigSub');
 corner.querySelectorAll('.poster-thumb').forEach(function(t){
  t.addEventListener('click',function(){
   var p=POSTERS[t.dataset.poster];if(!p)return;
   big.src=p.img;title.textContent=p.title;sub.textContent=p.sub;
   corner.querySelectorAll('.poster-thumb').forEach(function(x){x.classList.toggle('on',x===t)});
  });
 });
 function closeCorner(){corner.hidden=true;
  var z=document.getElementById('zoomOutBtn');if(z&&!z.hidden)z.click();}
 document.getElementById('posterClose').addEventListener('click',closeCorner);
 corner.querySelector('.poster-shade').addEventListener('click',closeCorner);
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&!corner.hidden)closeCorner();});
})();

/* ===== v53 Derrick's phone + BLUE Tube (@Ball_Hard) ===== */
(function(){
 var $=function(id){return document.getElementById(id)};
 var flow=$('bhPhoneFlow'); if(!flow)return;
 var desk=$('bhDesk'),pov=$('bhPov'),pick=$('bhPickUp'),dev=$('bhDevice'),hint=$('bhPhoneHint'),skip=$('bhSkip'),timers=[];
 var CHANNEL_ID='UCqASo8CZ4srqknjdGLONJmw';
 var UPLOADS='UU'+CHANNEL_ID.slice(2), SHORTS_PL='UUSH'+CHANNEL_ID.slice(2);
 function themeForWall(w){return /arena/.test(w)?'blue':/entrance/.test(w)?'purple':/desk/.test(w)?'gold':'flame'}
 function setMusicTheme(t,save){var m=$('bhMusic'); if(m)m.dataset.mtheme=t; document.querySelectorAll('#bhMusicThemes button').forEach(function(b){b.classList.toggle('on',b.dataset.mtheme===t)}); if(save!==false)try{localStorage.setItem('bhMusicTheme',t)}catch(e){}}
 function clock(){var d=new Date();$('bhClock').textContent=d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}).replace(/\s?[AP]M/i,'')}
 clock(); setInterval(clock,30000);
 try{var w=localStorage.getItem('bhPhoneWallV74')||'assets/logo.png'; $('bhWall').src=w; setMusicTheme(localStorage.getItem('bhMusicTheme')||themeForWall(w),false);}catch(e){}
 function clearTimers(){timers.forEach(clearTimeout);timers=[]}
 function openPhone(){
   flow.hidden=false; clearTimers();
   desk.hidden=false; pov.hidden=true; pick.hidden=false; dev.hidden=true; skip.hidden=true; hint.hidden=true;
 }
 function pickup(){
   pick.hidden=true; hint.hidden=true; skip.hidden=false;
   timers.push(setTimeout(function(){desk.hidden=true;pov.hidden=false;},450));
   timers.push(setTimeout(showDevice,950));
 }
 function showDevice(){clearTimers();desk.hidden=true;pov.hidden=false;pick.hidden=true;skip.hidden=true;hint.hidden=true;dev.hidden=false;showScreen('bhHome')}
 var inBallHard=false,turning=false,phoneSnap=null;
 function putDown(){
   exitBallHardMusic();
   clearTimers(); dev.hidden=true; pov.hidden=true; desk.hidden=false; pick.hidden=false; hint.hidden=true; dev.classList.remove('full');dev.classList.remove('landscape');
   var a=$('bhAudio'); if(a)a.pause();
   ['btFrame','btShortFrame'].forEach(function(id){var f=$(id); if(f)f.removeAttribute('src')});
 }
 ['entrancePhoneBtn','shopPhoneBtn'].forEach(function(id){var b=$(id); if(b)b.addEventListener('click',openPhone)});
 pick.addEventListener('click',pickup);
 skip.addEventListener('click',showDevice);
 $('bhPutDown').addEventListener('click',putDown);
 $('bhPhoneBack').addEventListener('click',function(){exitBallHardMusic();clearTimers();flow.hidden=true;dev.classList.remove('full','landscape')});
 $('bhExpand').addEventListener('click',function(){dev.classList.toggle('full')});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!flow.hidden)putDown()});

 var SCREENS=['bhHome','bhBluetube','bhBrowser','bhMusic','bhPhotos','bhSettings','bhBallHard','bhBallArena','bhBallSimple']; var fromBallApp=false;
 function showScreen(id){SCREENS.forEach(function(x){$(x).hidden=x!==id})}
 /* v69 quick turn cutscene: POV image + phone turns, then app lands
    sideways (smaller fit) or back upright on Home. */
 function turnCut(toLandscape,mid,done){
   if(turning)return; turning=true;
   var cut=$('bhTurnCut'),txt=$('bhTurnText');
   txt.textContent=toLandscape?'↻ Turning phone sideways…':'↺ Turning phone back up…';
   cut.className=toLandscape?'to-side':'to-up'; cut.hidden=false;
   dev.classList.add('turning-cut');
   timers.push(setTimeout(function(){
     if(toLandscape)dev.classList.add('landscape'); else dev.classList.remove('landscape');
     if(mid)mid();
   },560));
   timers.push(setTimeout(function(){
     cut.hidden=true; dev.classList.remove('turning-cut'); turning=false; if(done)done();
   },1180));
 }
 function goHome(){
   var wasLandscape=dev.classList.contains('landscape');
   exitBallHardMusic();
   if(wasLandscape)turnCut(false,function(){showScreen('bhHome')});
   else showScreen('bhHome');
 }
 function enterBallHardMusic(){
   if(inBallHard)return; inBallHard=true;
   var snap=window.__bhStoreMusic?window.__bhStoreMusic.takeOver():null;
   phoneSnap=snap||{src:'assets/music/southside.mp3',title:'Southside (Prod. by Rambo)',time:0,on:true,vol:.25};
   var a=$('bhAudio'),pill=$('bhPhoneMusic');
   if(phoneSnap.on===false){pill.hidden=true;return}
   if(a.src!==phoneSnap.src)a.src=phoneSnap.src;
   a.volume=Math.max(.25,Math.min(.65,phoneSnap.vol||.25)); a.muted=!!phoneSnap.muted;
   var play=function(){try{if(phoneSnap.time)a.currentTime=phoneSnap.time}catch(e){}
     a.play().catch(function(){});};
   if(a.readyState>=1)play(); else a.addEventListener('loadedmetadata',play,{once:true});
   $('bhNow').textContent='🎵 Now playing on phone: '+phoneSnap.title;
   pill.querySelector('span').textContent=phoneSnap.title+' — playing on phone';
   pill.hidden=false;
 }
 function exitBallHardMusic(){
   if(!inBallHard)return; inBallHard=false;
   var a=$('bhAudio'),snap=phoneSnap||{};
   snap.time=a?a.currentTime||snap.time||0:snap.time||0;
   if(a)a.pause();
   $('bhPhoneMusic').hidden=true;
   if(window.__bhStoreMusic)window.__bhStoreMusic.giveBack(snap);
   phoneSnap=null;
 }
 flow.querySelectorAll('[data-bhhome]').forEach(function(b){b.addEventListener('click',goHome)});
 var bhMode='arena';try{bhMode=localStorage.getItem('bhBallMode')||'arena'}catch(e){}
 function setBhMode(m){bhMode=m;try{localStorage.setItem('bhBallMode',m)}catch(e){}
  $('bhModeArena').classList.toggle('on',m==='arena');$('bhModeSimple').classList.toggle('on',m==='simple')}
 $('bhModeArena').addEventListener('click',function(){setBhMode('arena')});
 $('bhModeSimple').addEventListener('click',function(){setBhMode('simple')});setBhMode(bhMode);
 function openSimple(){showScreen('bhBallSimple');loadBluetube();renderSimple()}
 $('bhBallStart').addEventListener('click',function(){if(bhMode==='simple'){openSimple()}else{turnCut(true,function(){showScreen('bhBallArena')})}});
 $('bhArenaToSimple').addEventListener('click',function(){setBhMode('simple');turnCut(false,function(){openSimple()})});
 $('bhSimpleToArena').addEventListener('click',function(){setBhMode('arena');turnCut(true,function(){showScreen('bhBallArena')})});
 $('bhSimpleHome').addEventListener('click',goHome);
 $('bhBallHome').addEventListener('click',goHome);
 $('bhBallMerch').addEventListener('click',function(){exitBallHardMusic();dev.classList.remove('landscape');flow.hidden=true;var d=$('doorChoice');if(d)d.click()});
 $('bhBallFull').addEventListener('click',function(){fromBallApp=true;exitBallHardMusic();flow.hidden=true;var a=$('arenaChoice');if(a)a.click()});
 document.querySelector('#arenaPage [data-back]').addEventListener('click',function(e){if(fromBallApp){e.preventDefault();e.stopImmediatePropagation();fromBallApp=false;$('arenaPage').hidden=true;flow.hidden=false;dev.hidden=false;dev.classList.add('landscape');showScreen('bhBallArena');enterBallHardMusic()}},true);
 flow.querySelectorAll('[data-bhapp]').forEach(function(b){b.addEventListener('click',function(){
   var a=b.dataset.bhapp;
   if(a==='merch'){exitBallHardMusic();flow.hidden=true;var d=$('doorChoice');if(d)d.click();return}
   if(a==='ballhard'){showScreen('bhBallHard');enterBallHardMusic()}
   else if(a==='bluetube'){showScreen('bhBluetube');loadBluetube()}
   else if(a==='browser'){turnCut(true,function(){showScreen('bhBrowser');if(!$('bhWeb').src)goUrl($('bhUrl').value)})}
   else showScreen('bh'+a.charAt(0).toUpperCase()+a.slice(1));
 })});
 $('bhOfficeBtn').addEventListener('click',function(){flow.hidden=true;var o=$('officeBtn');if(o)o.click()});
 $('bhWalls').querySelectorAll('[data-wall]').forEach(function(b){b.addEventListener('click',function(){
   $('bhWall').src=b.dataset.wall; setMusicTheme(themeForWall(b.dataset.wall)); try{localStorage.setItem('bhPhoneWallV74',b.dataset.wall)}catch(e){}
 })});

 document.querySelectorAll('#bhMusicThemes button').forEach(function(b){b.addEventListener('click',function(){setMusicTheme(b.dataset.mtheme)})});
 /* Browser */
 function goUrl(u){if(!/^https?:\/\//i.test(u))u='https://'+u;$('bhUrl').value=u;$('bhWeb').src=u;$('bhOpenFull').href=u}
 $('bhGo').addEventListener('click',function(){goUrl($('bhUrl').value.trim())});
 $('bhUrl').addEventListener('keydown',function(e){if(e.key==='Enter')goUrl(this.value.trim())});
 flow.querySelectorAll('[data-bhurl]').forEach(function(b){b.addEventListener('click',function(){goUrl(b.dataset.bhurl)})});

 /* Music */
 var TRACKS=[['Southside','assets/music/southside.mp3'],['Strait Up','assets/music/strait-up.mp3'],
  ['Swagged Up','assets/music/swagged-up.mp3'],["4eva Doin' This",'assets/music/4eva-doin-this.mp3'],
  ["Ain't Done Yet",'assets/music/aint-done-yet.mp3'],['Big Bad Actor 2.0','assets/music/big-bad-actor.mp3'],
  ['Blazed','assets/music/blazed.mp3']];
 var tracksBox=$('bhTracks');
 TRACKS.forEach(function(t,i){var b=document.createElement('button');b.innerHTML='<img src="assets/logo.png" alt=""><span><b>'+t[0]+'</b><small>Rambo • Ball Hard</small></span><i>▶</i>';
  b.addEventListener('click',function(){var a=$('bhAudio');a.src=t[1];a.volume=.6;a.play().catch(function(){});
   $('bhNow').textContent='🎵 Now playing: '+t[0]; if(inBallHard&&phoneSnap){phoneSnap.src=t[1];phoneSnap.title=t[0]+' (Prod. by Rambo)';phoneSnap.time=0;$('bhPhoneMusic').querySelector('span').textContent=phoneSnap.title+' — playing on phone'}
   tracksBox.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});});
  tracksBox.appendChild(b)});

 /* ===== BLUE Tube ===== */
 var videos=[],shorts=[],btLoaded=false,btLoading=false,currentId=null,shortIdx=0,query='';
 function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function fmtDate(iso){if(!iso)return'';var d=new Date(iso);return isNaN(d)?'':d.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}
 function embed(id,auto){return 'https://www.youtube-nocookie.com/embed/'+id+'?rel=0&playsinline=1'+(auto?'&autoplay=1':'')}
 function library(){try{return JSON.parse(localStorage.getItem('bluetubeLibrary')||'[]')}catch(e){return[]}}
 function saveToLibrary(v){var lib=library().filter(function(x){return x.id!==v.id});lib.unshift(v);
  try{localStorage.setItem('bluetubeLibrary',JSON.stringify(lib.slice(0,40)))}catch(e){} renderLibrary()}
 function playVideo(v,auto){
   currentId=v.id; $('btFrame').src=embed(v.id,auto!==false);
   $('btTitle').textContent=v.title; saveToLibrary(v);
   $('btList').querySelectorAll('.bt-item').forEach(function(el){el.classList.toggle('on',el.dataset.id===v.id)});
 }
 function playShort(i,auto){
   if(!shorts.length){$('btShortFrame').src='https://www.youtube-nocookie.com/embed?listType=playlist&list='+SHORTS_PL+'&rel=0&playsinline=1';return}
   shortIdx=(i+shorts.length)%shorts.length; var v=shorts[shortIdx];
   $('btShortFrame').src=embed(v.id,auto!==false); $('btShortTitle').textContent=v.title; saveToLibrary(v);
   $('btShortList').querySelectorAll('button').forEach(function(el,j){el.classList.toggle('on',j===shortIdx)});
 }
 function renderList(){
   var q=query.toLowerCase(), list=videos.filter(function(v){return !q||v.title.toLowerCase().indexOf(q)>-1});
   var box=$('btList'); box.innerHTML='';
   if(!list.length){box.innerHTML='<p class="bt-status">No videos match — clear the search.</p>';return}
   list.forEach(function(v){var b=document.createElement('button');b.className='bt-item'+(v.id===currentId?' on':'');b.dataset.id=v.id;
    b.innerHTML='<img loading="lazy" src="'+v.thumb+'" alt=""><b>'+esc(v.title)+'</b><small>Ball Hard • '+esc(fmtDate(v.published))+'</small>';
    b.addEventListener('click',function(){playVideo(v);$('btHomePane').scrollTop=0});box.appendChild(b)});
 }
 function renderSimple(){var box=$('bhSimpleList');if(!box)return;box.innerHTML='';
   if(!videos.length){box.innerHTML='<p class="bt-status">Loading TVs… if this stays, check your connection.</p>';
     if(!$('bhSimpleFrame').src)$('bhSimpleFrame').src='https://www.youtube-nocookie.com/embed?listType=playlist&list='+UPLOADS+'&rel=0&playsinline=1';return}
   videos.forEach(function(v){var b=document.createElement('button');b.className='bh-tv'+(v.id===currentId?' on':'');
    b.innerHTML='<span class="bh-tv-screen"><img loading="lazy" src="'+v.thumb+'" alt=""><i>▶</i></span><b>'+esc(v.title)+'</b><small>Ball Hard • '+esc(fmtDate(v.published))+'</small>';
    b.addEventListener('click',function(){currentId=v.id;$('bhSimpleFrame').src=embed(v.id,true);$('bhSimpleTitle').textContent=v.title;saveToLibrary(v);renderSimple();var sp=$('bhBallSimple');if(sp&&!dev.classList.contains('landscape'))sp.scrollTop=0});box.appendChild(b)});
   if(!$('bhSimpleFrame').src&&videos[0]){$('bhSimpleFrame').src=embed(videos[0].id,false);$('bhSimpleTitle').textContent=videos[0].title}}
 function renderShorts(){
   var box=$('btShortList'); box.innerHTML='';
   if(!shorts.length){box.innerHTML='<p class="bt-status">Shorts playlist is playing above — swipe inside it, or tap Open ↗ for the Shorts page.</p>';return}
   shorts.forEach(function(v,i){var b=document.createElement('button');b.className=i===shortIdx?'on':'';
    b.innerHTML='<img loading="lazy" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt=""><small>'+esc(v.title)+'</small>';
    b.addEventListener('click',function(){playShort(i);$('btShortsPane').scrollTop=0});box.appendChild(b)});
 }
 function renderLibrary(){
   var box=$('btLibrary'); if(!box)return; var lib=library(); box.innerHTML='';
   if(!lib.length){box.innerHTML='<p class="bt-status">Nothing yet — tap a video on Home.</p>';return}
   lib.forEach(function(v){var b=document.createElement('button');b.className='bt-item';
    b.innerHTML='<img loading="lazy" src="'+(v.thumb||('https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg'))+'" alt=""><b>'+esc(v.title)+'</b><small>Ball Hard</small>';
    b.addEventListener('click',function(){setTab('home');playVideo(v)});box.appendChild(b)});
 }
 $('btClearLib').addEventListener('click',function(){try{localStorage.removeItem('bluetubeLibrary')}catch(e){}renderLibrary()});
 function setTab(tab){
   flow.querySelectorAll('[data-bttab]').forEach(function(b){b.classList.toggle('on',b.dataset.bttab===tab)});
   $('btHomePane').hidden=tab!=='home'; $('btShortsPane').hidden=tab!=='shorts'; $('btLibraryPane').hidden=tab!=='library';
   if(tab==='shorts'&&!$('btShortFrame').src)playShort(shortIdx,false);
   if(tab==='library')renderLibrary();
 }
 flow.querySelectorAll('[data-bttab]').forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.bttab)})});
 $('btBottomMerch').addEventListener('click',function(){putDown();var d=$('doorChoice');if(d)d.click()});
 $('btShortNext').addEventListener('click',function(){playShort(shortIdx+1)});
 $('btShortPrev').addEventListener('click',function(){playShort(shortIdx-1)});
 function doSearch(){query=$('btSearch').value.trim();setTab('home');renderList();
   $('btStatus').textContent=query?('Showing Ball Hard videos matching “'+query+'”'):'Latest from @Ball_Hard — scroll and tap one 👇'}
 $('btSearchBtn').addEventListener('click',doSearch);
 $('btSearch').addEventListener('keydown',function(e){if(e.key==='Enter')doSearch()});
 $('btSearch').addEventListener('input',function(){if(!this.value.trim()){query='';renderList()}});
 /* swipe: left/right switches Home<->Shorts; up/down on Shorts = next/prev */
 var tx=0,ty=0,bt=$('bhBluetube');
 bt.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 bt.addEventListener('touchend',function(e){
   var dx=e.changedTouches[0].clientX-tx, dy=e.changedTouches[0].clientY-ty;
   if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)){setTab(dx<0?'shorts':'home')}
   else if(!$('btShortsPane').hidden&&Math.abs(dy)>70){playShort(shortIdx+(dy<0?1:-1))}
 },{passive:true});

 var PROXIES=[function(u){return 'https://api.allorigins.win/raw?url='+encodeURIComponent(u)},
  function(u){return 'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(u)},
  function(u){return 'https://corsproxy.io/?url='+encodeURIComponent(u)}];
 function fetchText(url){
   var attempts=[url].concat(PROXIES.map(function(p){return p(url)})),i=0;
   function next(){if(i>=attempts.length)return Promise.reject(new Error('fetch failed'));
     var u=attempts[i++],ctrl=('AbortController' in window)?new AbortController():null;
     var timer=ctrl?setTimeout(function(){ctrl.abort()},12000):null;
     return fetch(u,ctrl?{signal:ctrl.signal}:undefined).then(function(r){if(timer)clearTimeout(timer);
       if(!r.ok)throw new Error(r.status);return r.text()})
      .catch(function(e){if(timer)clearTimeout(timer);if(i<attempts.length)return next();throw e})}
   return next();
 }
 function parseFeed(xml){
   var doc=new DOMParser().parseFromString(xml,'text/xml'),entries=doc.getElementsByTagName('entry'),out=[];
   for(var i=0;i<entries.length;i++){var e=entries[i];
     var idEl=e.getElementsByTagName('yt:videoId')[0]||e.getElementsByTagName('videoId')[0];
     var tEl=e.getElementsByTagName('title')[0],pEl=e.getElementsByTagName('published')[0];
     if(!idEl)continue;var id=idEl.textContent.trim();
     out.push({id:id,title:tEl?tEl.textContent.trim():'Ball Hard video',
       published:pEl?pEl.textContent.trim():'',thumb:'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'});}
   return out;
 }
 function loadBluetube(){
   if(btLoaded||btLoading)return; btLoading=true;
   /* fallback player first so something plays even if RSS is blocked */
   $('btFrame').src='https://www.youtube-nocookie.com/embed?listType=playlist&list='+UPLOADS+'&rel=0&playsinline=1';
   $('btTitle').textContent='Ball Hard — latest uploads';
   fetchText('https://www.youtube.com/feeds/videos.xml?channel_id='+CHANNEL_ID).then(function(xml){
     videos=parseFeed(xml); btLoading=false;
     if(!videos.length)throw new Error('empty feed');
     btLoaded=true;
     shorts=videos.filter(function(v){return /#shorts?\b/i.test(v.title)});
     $('btStatus').textContent='Latest from @Ball_Hard — scroll and tap one 👇';
     renderList(); renderShorts(); renderSimple(); playVideo(videos[0],false);
   }).catch(function(){
     btLoading=false;
     $('btStatus').textContent='Video list could not load here — the channel playlist is playing above. Tap Open ↗ for everything.';
     renderShorts();
   });
   renderLibrary();
 }
})();

/* clear gear tour */
(function(){var steps=[['#doorChoice','🛍️ Merch Shop','Tap the shop glass to walk into the Ball Hard store, sign up or shop as a guest.'],['#arenaChoice','🏀 Arena','Tap the arena for videos and music.'],['#doorChoice','🚪 Walk In','Derrick holds the door, then tap the SIGN UP / LOG IN plaque on his desk — or continue as guest. Saved members tap their badge.'],['#sectionsBtn','☰ Store Sections','Inside the store, this picks a department — tees, hoodies, bottoms and more.'],['#cartBtn','🛒 Cart','Your picks wait here. Go to the counter to pay in the app.'],['#officeBtn','⚙️ Settings','This real gear opens the manager\'s office: account, theme colors, music volume and fonts.'],['#tourBtn','🧭 Tour','Tap Tour any time to see this again. That\'s the store — Ball Hard! 🔥']];var i=0,active=[];
 function vis(el){if(!el)return false;var r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&r.bottom>0&&r.top<innerHeight}
 function show(){var st=active[i],el=document.querySelector(st[0]);if(!el)return end();var r=el.getBoundingClientRect(),pad=8,ring=document.getElementById('tourRing');
  ring.style.left=Math.max(4,r.left-pad)+'px';ring.style.top=Math.max(4,r.top-pad)+'px';ring.style.width=(r.width+pad*2)+'px';ring.style.height=(r.height+pad*2)+'px';
  document.getElementById('tourTitle').textContent=st[1];document.getElementById('tourText').textContent=st[2];
  document.getElementById('tourCount').textContent=(i+1)+' / '+active.length;
  document.getElementById('tourBack').disabled=i===0;
  document.getElementById('tourNext').textContent=i===active.length-1?'Finish ✓':'Next →';}
 function start(){var office=document.getElementById('office');if(office)office.hidden=true;
  active=steps.filter(function(st){return vis(document.querySelector(st[0]))});if(!active.length)return;
  i=0;document.getElementById('tourOverlay').hidden=false;show();document.getElementById('tourNext').focus();}
 function end(){document.getElementById('tourOverlay').hidden=true}
 document.getElementById('tourBtn').addEventListener('click',start);
 var ot=document.getElementById('officeTour');if(ot)ot.addEventListener('click',start);
 document.getElementById('tourNext').addEventListener('click',function(){if(i>=active.length-1)end();else{i++;show()}});
 document.getElementById('tourBack').addEventListener('click',function(){if(i>0){i--;show()}});
 document.getElementById('tourEnd').addEventListener('click',end);
 addEventListener('resize',function(){if(!document.getElementById('tourOverlay').hidden)show()});
 addEventListener('keydown',function(e){if(e.key==='Escape')end()});
})();

/* v58: shop entry = phone sign-in; saved member = badge tap scan */
(function(){
 var bypass=false;
 function ls(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
 function badge(name,done){
  var o=document.createElement('div');o.className='badge-scan';o.setAttribute('role','status');
  o.innerHTML='<div class="badge-stage"><div class="badge-card">🔥 BALL HARD<br><small>'+name+'</small></div><div class="badge-reader">📶</div><div class="badge-ok">✅ Beep! Welcome back — walk right in 🚶</div><p>Tap your badge…</p></div>';
  document.body.appendChild(o);var fin=function(){if(o.parentNode){o.remove();done()}};setTimeout(fin,2200);o.addEventListener('click',fin);
 }
 document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('#doorChoice');if(!t||bypass)return;
  var s=ls('bhSession');
  if(s&&s.mode==='member'){e.preventDefault();e.stopPropagation();badge(s.name||'Member',function(){bypass=true;t.click();bypass=false});}
  else{e.preventDefault();e.stopPropagation();var d=document.getElementById('memberDesk');d.classList.remove('phone-entry');if(window.__bhOpenDesk)window.__bhOpenDesk('entry');
   var poll=setInterval(function(){var w=document.getElementById('walkIn');if(d.hidden&&(!w||w.hidden)){clearInterval(poll);if(ls('bhSession')){bypass=true;t.click();bypass=false;}}},300);}
 },true);
})();
