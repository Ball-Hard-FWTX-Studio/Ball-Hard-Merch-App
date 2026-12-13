// Ball Hard Merch v12.0.0 — master workflow: HTML splash, NO service worker, NO redirect.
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
  function showGrid(){document.body.classList.remove('shopping');storeBar.hidden=true;storeGate.hidden=true;arenaPage.hidden=true;center.style.display='none';storeGrid.hidden=false;}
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
    arenaPage.hidden = true; storeBar.hidden = true; storeGate.hidden = true; storeGrid.hidden = true;
    center.style.display = '';
  }
  function showStore() {
    document.body.classList.remove('door-open');
    arenaPage.hidden = true;
    if (!cfg.STORE_URL) { center.style.display = 'none'; storeGate.hidden = false; return; }
    /* Printify blocks framing (grey broken-doc, esp. file://): local file = grid
       straight away; hosted = try iframe, poll for blocked about:blank -> grid. */
    if (location.protocol === 'file:') { showGrid(); return; }
    document.body.classList.add('shopping');
    storeGate.hidden = true; storeGrid.hidden = true; center.style.display = 'none'; storeBar.hidden = false;
    var tries=0, poll=setInterval(function(){
      if(!document.body.classList.contains('shopping')){clearInterval(poll);return;}
      if(frameLoaded && !iframeBlocked()){clearInterval(poll);return;}
      if(++tries>=10){clearInterval(poll);showGrid();}
    },500);
  }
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

  /* v12: STILL 5v5 + bench, every player (court AND bench) IS a video.
     Videos split alternately into two team rosters (Untamed / Ball Hard,
     equal +/-1; roster capacity ~15 per team as the catalog grows).
     Each video-player keeps a permanent jersey number + skin tone.
     A team shows 5 on court + up to 3 on the bench = a window into its
     roster. SUB advances the window by 3: the bench checks into the game,
     3 starters sit, next roster players take the bench — repeated subs
     cycle EVERY video through court and bench on both teams equally. */
  var SKIN = ['#5c3a21','#7a4a2b','#8d5524','#a0663a','#c68642','#e0ac69','#f1c27d','#ffdbac','#6b4226','#96613d'];
  /* [x%, y%, team] — Untamed left half, Ball Hard right half, court depth rows */
  var SPOTS = [
    [38,60,'untamed'],[45,66,'untamed'],[35,74,'untamed'],[43,81,'untamed'],[47,91,'untamed'],
    [62,60,'ballhard'],[55,66,'ballhard'],[65,74,'ballhard'],[57,81,'ballhard'],[53,91,'ballhard']
  ];
  var COURT = 5, BENCH = 3;
  var JERSEY_NUMBERS = {
    untamed:  [3,7,11,23,32,4,8,15,21,30,1,5,9,24,34],
    ballhard: [1,5,9,24,30,6,10,13,22,33,2,7,11,23,32]
  };
  function teamRosters() {
    var rosters = { untamed: [], ballhard: [] };
    allVideos.forEach(function (v, i) {
      var team = (i % 2 === 0) ? 'untamed' : 'ballhard';
      var rosterIdx = Math.floor(i / 2);
      rosters[team].push({
        video: v, team: team, rosterIdx: rosterIdx,
        number: JERSEY_NUMBERS[team][rosterIdx % JERSEY_NUMBERS[team].length],
        skin: SKIN[(i * 3 + 1) % SKIN.length]
      });
    });
    return rosters;
  }
  /* Window of COURT+BENCH players for a team at the current sub offset.
     If a roster is smaller than the window (e.g. 7), show only real
     players — never duplicate a video to fill a bench seat. */
  function teamWindow(roster) {
    var out = [], n = roster.length;
    for (var k = 0; k < Math.min(COURT + BENCH, n); k++)
      out.push(roster[(subOffset + k) % n]);
    return out;
  }
  function updateArenaStatus(prefix) {
    var r = teamRosters();
    arenaStatus.textContent = prefix + ' 5v5+bench · 🟢 Untamed roster ' + r.untamed.length +
      ' vs 🟠 Ball Hard ' + r.ballhard.length + ' · ' + allVideos.length +
      ' videos — hover/tap any player';
  }
  /* Still SVG baller (v12): fixed pose per slot (dribbler, defender,
     shooter, cutter, post) + only a subtle idle bob in CSS, so players
     are easy to hover. Ball shown for dribbler/shooter/post poses. */
  function makePlayerFigure(team, skin, number, role) {
    var NS = 'http://www.w3.org/2000/svg';
    function el(tag, attrs) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    }
    var fig = document.createElement('span');
    fig.className = 'player-fig pose-' + role;
    fig.setAttribute('aria-hidden', 'true');
    var svg = el('svg', { viewBox: '0 0 60 92', 'class': 'player-svg' });
    /* legs (behind shorts) */
    svg.appendChild(el('line', { x1:26, y1:56, x2:19, y2:84, 'class':'limb leg leg-l', stroke:skin }));
    svg.appendChild(el('line', { x1:34, y1:56, x2:42, y2:84, 'class':'limb leg leg-r', stroke:skin }));
    svg.appendChild(el('ellipse', { cx:17, cy:87, rx:7, ry:3.4, 'class':'shoe shoe-l' }));
    svg.appendChild(el('ellipse', { cx:44, cy:87, rx:7, ry:3.4, 'class':'shoe shoe-r' }));
    /* arms (behind torso at shoulder) */
    svg.appendChild(el('line', { x1:20, y1:30, x2:8,  y2:50, 'class':'limb arm arm-l', stroke:skin }));
    svg.appendChild(el('line', { x1:40, y1:30, x2:52, y2:50, 'class':'limb arm arm-r', stroke:skin }));
    /* shorts + jersey torso */
    svg.appendChild(el('rect', { x:19, y:50, width:22, height:14, rx:4, 'class':'svg-shorts' }));
    svg.appendChild(el('path', { d:'M19 24 Q30 19 41 24 L43 52 L17 52 Z', 'class':'svg-jersey' }));
    var num = el('text', { x:30, y:44, 'class':'svg-number', 'text-anchor':'middle' });
    num.textContent = number; svg.appendChild(num);
    /* head + hair */
    svg.appendChild(el('circle', { cx:30, cy:13, r:9.5, fill:skin, 'class':'svg-head' }));
    svg.appendChild(el('path', { d:'M20.5 12 Q21 3.5 30 3.5 Q39 3.5 39.5 12 Q34 7.5 30 7.5 Q26 7.5 20.5 12Z', 'class':'svg-hair' }));
    /* ball for dribbler / shooter / post */
    if (role === 'dribbler' || role === 'shooter' || role === 'post') {
      var g = el('g', { 'class':'svg-ball' });
      g.appendChild(el('circle', { cx:52, cy:56, r:8, 'class':'ball-body' }));
      g.appendChild(el('path', { d:'M44 56 H60 M52 48 V64 M46 50 Q52 56 46 62 M58 50 Q52 56 58 62', 'class':'ball-lines' }));
      svg.appendChild(g);
    }
    fig.appendChild(svg);
    return fig;
  }
  /* Shared player button: court and bench players behave identically —
     hover/tap = thought-memory cloud (thumbnail + title), tap again or
     tap the cloud = jumbotron player. */
  function clearSelected() {
    arenaPage.querySelectorAll('.selected').forEach(function (x) { x.classList.remove('selected'); });
  }
  function makePlayerButton(entry, pose, extraClass) {
    var v = entry.video, team = entry.team;
    var p = document.createElement('button');
    p.className = extraClass + ' team-' + team;
    p.dataset.team = team; p.dataset.videoId = v.id;
    p.dataset.jersey = String(entry.number);
    p.setAttribute('aria-label', (team === 'untamed' ? 'Untamed' : 'Ball Hard') +
      ' #' + entry.number + ', video: ' + v.title +
      '. Tap for preview, tap again to watch on the jumbotron.');
    var fig = makePlayerFigure(team, entry.skin, entry.number, pose);
    fig.style.animationDelay = ((entry.rosterIdx % 5) * 0.45) + 's';
    var bubble = document.createElement('span'); bubble.className = 'thought-bubble';
    var img = document.createElement('img'); img.src = v.thumb; img.alt = ''; img.loading = 'lazy';
    var t = document.createElement('b'); t.textContent = v.title;
    var d = document.createElement('small');
    d.textContent = (team === 'untamed' ? '🟢 Untamed' : '🟠 Ball Hard') + ' #' + entry.number +
      (fmtDate(v.published) ? ' · ' + fmtDate(v.published) : '') + ' · ▶ tap again: jumbotron';
    bubble.appendChild(img); bubble.appendChild(t); bubble.appendChild(d);
    p.appendChild(fig); p.appendChild(bubble);
    p.addEventListener('click', function () {
      if (subbing) return;
      if (p.classList.contains('selected')) { openPlayer(v); return; }
      clearSelected(); p.classList.add('selected');
    });
    p.addEventListener('mouseenter', function () {
      if (subbing) return;
      clearSelected(); p.classList.add('selected');
    });
    p.addEventListener('mouseleave', function () { p.classList.remove('selected'); });
    p.addEventListener('focus', function () { if (!subbing) { clearSelected(); p.classList.add('selected'); } });
    p.addEventListener('blur', function () { p.classList.remove('selected'); });
    return p;
  }
  var POSES = ['dribbler','defender','shooter','cutter','post'];
  function renderCrowd() {
    bleachers.innerHTML = '';
    var bench = document.getElementById('bench');
    bench.innerHTML = '';
    var rosters = teamRosters();
    ['untamed','ballhard'].forEach(function (team, ti) {
      var win = teamWindow(rosters[team]);
      /* court: first 5 of the window */
      win.slice(0, COURT).forEach(function (entry, i) {
        var spot = SPOTS[ti * COURT + i];
        var p = makePlayerButton(entry, POSES[i % POSES.length],
          'bleacher-person' + (spot[0] < 40 ? ' edge-left' : spot[0] > 60 ? ' edge-right' : ''));
        p.style.left = spot[0] + '%'; p.style.top = spot[1] + '%';
        p.style.setProperty('--depth', (0.60 + (spot[1] - 60) / 31 * 0.42).toFixed(2));
        bleachers.appendChild(p);
      });
      /* bench: next players in the window — real videos, hoverable */
      var side = document.createElement('div');
      side.className = 'bench-side bench-' + team;
      var label = document.createElement('div'); label.className = 'bench-label';
      label.textContent = team === 'untamed' ? '🟢 BENCH' : '🟠 BENCH';
      side.appendChild(label);
      win.slice(COURT, COURT + BENCH).forEach(function (entry, i) {
        var bp = makePlayerButton(entry, 'bench', 'bench-player');
        side.appendChild(bp);
      });
      var plank = document.createElement('div'); plank.className = 'bench-plank';
      side.appendChild(plank);
      bench.appendChild(side);
    });
    var canSub = rosters.untamed.length > COURT || rosters.ballhard.length > COURT;
    moreBtn.hidden = !canSub;
    document.getElementById('autoRotate').hidden = !canSub;
  }
  function substitute() {
    var rosters = teamRosters();
    if (subbing || (rosters.untamed.length <= COURT && rosters.ballhard.length <= COURT)) return;
    subbing = true;
    clearSelected();
    /* stills fade + walk toward their own sideline (court and bench) */
    arenaPage.classList.add('sub-out');
    arenaStatus.textContent = '🔄 Subbing — bench checking in…';
    setTimeout(function () {
      subOffset += BENCH; /* bench (3) checks in; window wraps per-roster = loops all */
      arenaPage.classList.remove('sub-out');
      renderCrowd();
      arenaPage.classList.add('sub-in'); /* new stills fade + walk in from sidelines */
      updateArenaStatus('🔥 Subs in!');
      setTimeout(function () { arenaPage.classList.remove('sub-in'); subbing = false; }, 650);
    }, 600);
  }
  moreBtn.addEventListener('click', substitute);
  var autoBtn = document.getElementById('autoRotate');
  function setAutoSub(on) {
    autoSub = on;
    autoBtn.setAttribute('aria-pressed', String(on));
    autoBtn.textContent = on ? '🔁 Auto-sub: ON' : '🔁 Auto-sub: OFF';
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    if (on) autoTimer = setInterval(function () {
      /* only while arena is showing, no video playing, nobody mid-preview */
      if (arenaPage.hidden || !document.getElementById('playerOverlay').hidden) return;
      if (arenaPage.querySelector('.selected')) return;
      substitute();
    }, 25000);
    try { localStorage.setItem('ballHardAutoSub', on ? '1' : '0'); } catch (e) {}
  }
  autoBtn.addEventListener('click', function () { setAutoSub(!autoSub); });
  try { if (localStorage.getItem('ballHardAutoSub') === '1') setAutoSub(true); } catch (e) {}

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

})();
