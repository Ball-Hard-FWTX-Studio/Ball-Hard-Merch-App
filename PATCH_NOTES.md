# Patch Notes

## v12.0.0 (2026-12-12)
- Arena players STILL for easy hovering: court 5v5 (5 Untamed green vs 5 Ball Hard orange) are still figures in fixed poses (dribbler/defender/shooter/cutter/post) with only a subtle 2px idle bob — no more full playing motion, button itself never moves.
- BENCH PLAYERS ARE VIDEOS TOO: bench (up to 3 per team) are real video players with the same hover/tap thought-memory cloud (thumbnail + title + team/jersey) and tap-again jumbotron play as court players — not decoration.
- Team rosters: videos split alternately/evenly into Untamed and Ball Hard rosters (~15-per-team capacity as catalog grows; currently 8 vs 7 from 15 videos, so bench shows 3 green + 2 orange — never a duplicated video). Each video-player keeps a permanent jersey number + skin tone across court/bench/subs; numbers change as different players rotate in.
- Substitution = bench checks in: 'Sub in next videos' fades/walks court+bench stills a short step toward their own sideline, advances each roster by 3 (bench enters the game, starters sit, next roster players take the bench), new stills fade/walk in. Repeated subs cycle EVERY video through the court on both teams equally and loop. Auto-sub toggle unchanged (pauses while any court/bench preview is open or a video plays).

## v11.0.0 (2026-12-12)
- Arena 5v5: 10 animated players on court — 5 Untamed green (left) vs 5 Ball Hard orange (right), each player IS a video. Animated SVG ballers in team jerseys with real motion per role: dribbling (ball bouncing), defense (arms wide, sliding), shooting (jump shot, ball arcs), cutting/running, post play. Diverse skin tones, jersey numbers. Hover/tap a player = thought-memory cloud (thumbnail + title), tap again/cloud = jumbotron player.
- Animated bench both sidelines: 3 players per team clapping, stretching, towel-waving, bouncing, waiting to sub; bench stands and heads toward the court during a substitution.
- SUBSTITUTION rotation: 'Sub in next videos' — both teams walk off to their own sidelines, next lineup walks on (5 per team, equal). Rotation advances a full 10 and wraps, cycling through ALL videos (15 baked + RSS refresh) and looping. 'Auto-sub' toggle subs every 25s while arena is showing (pauses during preview/video), remembered between visits.
## v10.0.0 (2026-12-12)
- Arena art final touches: jumbotron displays Derrick's ORIGINAL Ball Hard logo exact (Ball_Hard_Original_logo), same exact logo painted at center court in court perspective, right courtside banner carries the Ball Hard wording pulled from the transparent logo (Ball_Hard_Transparent_Logo_Upright) along the orange banner. Left Untamed green/black/white side unchanged from v9.
## v9.0.0 (2026-12-12)
- Arena = Untamed vs Ball Hard game: left/Untamed side recolored to Untamed Fit green/black/white — left hanging banner with exact Untamed Fit lion logo, neighboring basketball banners green/black/white, white dripping UNTAMED text along left courtside. Right side stays Ball Hard orange. Players on court in bold team jerseys: Untamed green/black/white vs Ball Hard orange/black, mid-action.

## v8.0.0 (2026-12-12)
- Arena art redo per Derrick markup: new arena interior — jumbotron shows Ball Hard logo, center-court Ball Hard logo, top flags alternating Ball Hard logo flag / basketball, crowd waving Ball Hard logo flags, courtside banners right=Ball Hard orange, left=Untamed blue lion (KG shoutout), crowd mainly African American in many brown shades + other races scattered. Removed THE ARENA/BALL HARD GYM title + icon overlay from arena top. Players=videos thought clouds unchanged.

## v7.0.0 (2026-12-12)
- Splash minimum display +3 seconds (initial 5.1s, store entry 4.8s, hard cap ~6.5s) so the animation reads longer, per Derrick.

## v6.0.0 (2026-12-12)
- PC-test fixes: Printify blocks iframe framing (grey broken-doc) so store now = in-app storefront grid from catalog.js (16 real products/prices/images, tap -> Printify product page); hosted still tries iframe and auto-detects blocked frame -> grid; file:// goes straight to grid. Videos: 15 latest @Ball_Hard videos baked into catalog.js (channel UCqASo8CZ4srqknjdGLONJmw hardcoded) so Arena works offline/file/RSS-fail; RSS refreshes when possible. Entrance hotspots invisible, hover = electric cyan neon outline of building + slight pop; tiny canvas walkers removed (stars/fireworks/neon kept). Arena redo: rec-center gym (glass wall, full court, bench, doors), few diverse players on court/bench = videos, cartoon thought cloud with thumbnail+title on hover/tap, tap cloud = player, More videos = players walk out/in doors.
## v5.0.0 (2026-12-12)
- Arena interior UI: generated arena scene (jumbotron + bleachers + court) as the Arena page. Bleacher people ARE the videos (8 per crowd): hover/tap a person = thought-bubble memory preview (thumbnail + title + date), tap again = zoom transition into the jumbotron player (nocookie embed, silver/orange frame). 'More videos — new crowd' = current crowd grabs bags and walks out, next set walks in (wraps around). RSS auto-pull + channel fallback unchanged. Preview start-at-action timestamps + free editing pipeline are roadmap (see hustle-brain/in-game-store-vision.md).
## v4.0.0 (2026-12-12)
- New home/entrance: Derrick's Ball Hard Arena + Merch Shop artwork full-screen, auto-switching portrait/square (phones) vs landscape (phone sideways / PC wide) by orientation, blurred-echo letterbox. Two clickable hotspots with per-image coords: Arena building -> Arena YouTube page; Merch Shop building -> animated arena splash -> store. Animated life: tiny people walking plaza paths toward both doors, twinkling stars, fireworks sparkles over arena, neon sign glow pulse, stadium light shimmer. Hover/tap glow + label chips. Splash/store/arena/player/gate unchanged.
## v3.0.0 (2026-12-12)
- Animated arena splash (Ball_Hard_Merch_App_Splash_Screen_Original art) on initial load AND when entering the store: spinning orange ring loader around the flaming basketball at bottom center (covers the static ring in the artwork), falling confetti, jumbotron glow + fireworks sparkle, crowd light-sweep shimmer, spotlight pulse. Fades when the store iframe loads (short minimum so the animation reads) or after ~3.5s, then removed from DOM. Respects prefers-reduced-motion. Everything else unchanged.
## v2.0.0 (2026-12-12)
- Arena wired to YouTube @Ball_Hard: auto-pulls latest uploads via YouTube RSS (no API key, channel ID resolved from handle + cached), thumbnail grid, tap plays embedded in app-themed orange/silver player with fullscreen, channel-link fallback if feed fails.
## v1.0.0 (2026-12-12)
- First Ball Hard Merch PWA: splash with final logo, Arena + merch door entrance, store gate fallback (ball-hard.printify.me), HOW-TO-RUN included.
