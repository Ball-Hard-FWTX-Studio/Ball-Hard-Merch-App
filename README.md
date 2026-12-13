# Ball Hard Merch App v44.0.0
PWA cloned from Untamed Merch structure. Dark smoke/ember theme, final Ball Hard Merch logo icon.
- Entrance artwork (assets/entrance.jpg portrait/square + assets/entrance-landscape.jpg landscape, auto-switch by orientation) with Arena + Merch Shop hotspots and animated plaza life.
- Animated arena splash (assets/arena-splash.jpg) on initial load and store entry: spinning ring loader around the flaming basketball, falling confetti, jumbotron/crowd shimmer. Fades on store iframe load or ~6.5s, removed from DOM.
- Config: top of index.html — BALL_HARD_CONFIG (STORE_URL, YOUTUBE_CHANNEL_URL), store real, YouTube @Ball_Hard.
- Arena auto-pulls latest @Ball_Hard uploads via YouTube RSS (no API key); in-app themed player. Promo text placeholder.
- Rules: HTML splash, NO service worker, NO redirect, splash removed from DOM, safe-area padding, manifest standalone/portrait.

- Arena interior (assets/arena-gym.jpg): bleacher people = videos, thought-bubble previews, zoom-to-jumbotron player, crowd rotation for more videos.

- catalog.js: baked products + videos fallback (refresh snapshot periodically).

- v40: Membership desk login/signup (paper form on the desk, member card + rip-out keychain, guest always allowed, account on-device only), store music framework (assets/music/ MP3s + ad interlude, see README-MUSIC.md), manager's office settings (theme/music/account/font), logo pack variants mixed into the store scene.
