## v44.0.0 — Southside store music, loudness-balanced

- First baked-in track: Southside (Prod. by Rambo), assets/music/southside.mp3. Original measured -4.91 LUFS / +5.2 dBTP (hot/clipping); two-pass loudnorm to -14.25 LUFS / -2.78 dBTP. Default background volume 25%, office volume knob + % readout persisted, explicit mute toggle persisted, playlist loops/next/prev. ?v=44.

## v43.0.0 — Derrick likeness + owner office
- Regenerated GTA scenes: store-scene, membership-desk, arena-scene-a (Derrick flame tee/camo shorts/Jordans), managers-office (black suit, orange tie, logo pin, gold DERRICK OWNER plate). New assets/owner-derrick.jpg.
- Persistent bhOwner record; owner email session role=owner; office cutscene owner-only, regular door-hold read-only owner wall, owner-editable note. ?v=43. Untamed KG same pattern next version.

## v42.0.0 — QR poster corner
- Poster hotspot on tees wall zooms to immersive corner: big scannable QR poster (decoded original = youtube.com/@ball_hard, cleaned square modules + small flame logo, scan-verified), rolled posters, smaller posters browse (YouTube QR/Store QR/logo). Original QR preserved in logo-pack. ?v=42.

# Patch Notes v41.0.0 (2026-12-13)
- MEMBERSHIP DESK LOGIN/SIGNUP: first store entry (after splash/entrance) shows the membership desk scene (assets/membership-desk.jpg, GTA animated style, main dude behind the counter). Signup form styled as paper on the desk (name/email/password), Log in tab, Continue as Guest skip — shopping never blocked. On finish: membership card flips/slides in with logo + member name, keychain card rips out beside it, then Enter the store. Account persists in localStorage on-device only; password stored as salted SHA-256 hash, never plaintext. Header chip shows member name (or Guest); log out in the office; returning member/guest choice remembered; login reopenable from header chip / office.
- STORE MUSIC FRAMEWORK: 🔊 side toggle + ⏮️/⏭️ mini controls; playlist config array at top of app.js with commented slots; assets/music/ folder + README-MUSIC.md (drop track-1.mp3…track-6.mp3, ad-1.mp3 plays every 3 tracks, silent if missing). Autoplay only after first tap, default volume 0.25, no tracks included, missing files probed and skipped with zero console errors.
- MANAGER'S OFFICE SETTINGS: ⚙️ gear button (shaped round/dashed, spins on hover) opens the office scene (assets/managers-office.jpg) with theme switcher, music on/off+volume+prev/play/next, account login/logout, and menu-font cycler. Existing 🎨 theme button kept working; both stay in sync.
- LOGO PACK: variants extracted/built into ball-hard-merch/logo-pack/ (main, flame badge, flame ball, MERCH banner, keychain tag, desk/office/store wall crops, text-only BALL HARD wordmarks orange/white/black/+MERCH transparent PNGs) + ball-hard-logo-pack.zip. Wordmark + badge variants mixed into the store scene wall (pointer-events none).
- LOGIN ADD-ON (Derrick spec): separate Sign up / Log in screens; confirm-password field on signup; Forgot password link (on-device reset: confirm email, pick new password — no email sent, membership is local); 👁️ eye show/hide on ALL password fields. Returning login success = membership card handed back (no keychain), then cut to walking-in wide view of the whole store with slow zoom/pan look-around (~3.8s, tap to skip) before shopping. Signup success = card + rip-out keychain as before.
- MUSIC DISCOVERY: tracks probed in order, stop at first missing slot, cached per session; auto-start after first tap once tracks are known to exist (press 🔊 once after first dropping MP3s). Music-less store makes zero failed requests.
- 62 items, checkout/autocomplete/sections picker/fitting rooms intact. Cache-bust ?v=40.

# Patch Notes v39.0.0 (2026-12-13)
- Fitting Rooms neon cursive ON back wall over baked sign, black oval plaque DELETED, smaller/integrated.
- Square hover boxes GONE: shaped polygon outlines trace sections (stalls/racks/counter/jewelry), orange neon, pop+brightness, invisible until hover. Entrance arena/shop outlines orange (not blue).
- Theme switcher 🎨 bottom-right: Ball Hard Orange / Blue / Christmas / Halloween / Gold, whole app + optional scene tint, remembered.
- 62 items, checkout/autocomplete/sections picker intact. Cache-bust ?v=39.

# Patch Notes

## v38.0.0 (2026-12-13)
- HUSTLEBUILDER FILE-TREE HOVER, ORANGE: item/department lists now
  hover/selected exactly like Builder's file tree (gradient +
  neon glow shadow + slow 2.2s pulse), recolored orange with a
  silver/white sheen sweeping through, black text kept, slight pop.
- BUTTONS POP: hover grows a tad (scale 1.04) with neon orange
  outline glow.
- SCROLLBARS THEMED: dark track, orange/silver thumb, neon glow,
  brighter on hover. No more plain white/gray bar. Firefox too.
- TOOLTIPS THEMED: plain gray browser tooltip gone — Aa font
  button (and any data-tip) shows a dark tooltip with orange neon
  border/glow in the app font.
- FITTING ROOMS SIGN: neat neon cursive "Fitting Rooms" (Pacifico,
  orange glow) over the real stalls in the whole-store scene.
  Clicks pass through; position is one style line in index.html
  if Derrick's screenshot wants it nudged.
- Cache-bust ?v=38.

## v36.0.0 (2026-12-13)
- ADDRESS AUTOCOMPLETE: checkout + cart address/city fields show
  maps-style suggestions as you type (free Photon, no key, US-biased
  to Fort Worth). Pick one fills street/city/state/ZIP. Offline it
  silently does nothing — type normally.
- WHITE ITEM GLITCH FIXED: white-named products skip background
  keying and show clean on a white card; keying threshold stricter
  (248) and interior whites keep full alpha for everything else.
- NO MORE BLACK BARS: store/section/arena/counter scenes fill the
  whole window (cover) at any size.
- "Whole store" button moved to the TOP next to Grid view.
- "Full store" renamed "Ball Hard Printify".
- BOTTOM RAIL GONE: one centered "☰ Store Sections" button opens an
  in-store picker over the blurred store; hover/tap a section to
  preview its scene behind the list, click to walk in. Counts +
  Coming Soon kept.
- MENU HEADER: black bar, orange neon-glow letters, REAL Ball Hard
  logo aligned with the X, Aa button cycles 5 fonts (Anton, Bebas
  Neue, Alfa Slab One, Permanent Marker, Pacifico neon cursive),
  choice remembered.

## v35.0.0 (2026-12-13)
- KEYS PASTE-ONCE FOREVER: Setup page now saves keys OUTSIDE the
  app folder (~/.ball-hard-merch/.env), so unzipping a new version never
  wipes them. Server loads that file first, app-folder .env as
  fallback. Paste once, present forever; values never shown.

## v34.0.0 (2026-12-13)
- SETUP PAGE, NO FILE EDITING: app creates .env itself with all
  lines ready; open /setup on localhost, paste Printify token +
  Stripe key in boxes, hit Save — app writes .env. Localhost only,
  saved key values never shown.

## v33.0.0 (2026-12-13)
- SEAMLESS IN-APP CHECKOUT (Derrick approved ASAP): buyers pay by
  card inside the app (Stripe Checkout), server resolves each item
  to its exact Printify product/variant, calculates real shipping,
  and after payment places the Printify order + sends to production
  in the background. Buyer never leaves the app / never sees
  Printify. Address form at the counter, confirmation banner on
  return, cart clears only when paid.
- SAFETY GATE: ENABLE_LIVE_ORDERS=false by default and Stripe test
  keys always hold — paid orders recorded as paid_test_hold, NOT
  sent to Printify. Live orders need ENABLE_LIVE_ORDERS=true AND a
  sk_live_ key. Idempotent verify/webhook: never double-orders.
- Unpublished items (not live on Printify) return a plain 422 list
  instead of guessing. Sequential Printify checklist kept as
  backup. No keys in frontend/GitHub; .orders.json gitignored.

## v32.0.0 (2026-12-13)
- PRODUCT COUNT AT TOP: grid header shows total products
  (e.g. "· 62 products"); department menus already show their
  item count. Count updates live when API catalog loads.

## v31.0.0 (2026-12-13)
- Kids & pets section: rainbow rack hoodies replaced with Ball Hard
  kids hoodies (black/orange/cream/charcoal/grey logo + text styles).
- Counter scene: main dude (low cut, black/orange logo hoodie) at
  the counter with the store cashier (orange beanie/apron); old
  bearded man + blonde woman gone. Neon sign now reads Ball Hard
  (no fitting-room sign without a real fitting room in view).
- NOTE: main-store kids star-hoodie fix NOT installed yet — the
  regenerated scene drifted the room layout and would break hotspot
  alignment; v28 store scene stays until redone clean.

## v30.0.0 (2026-12-13)
- ALL 62 PRODUCTS (Derrick caught the undercount): public snapshot
  catalog expanded 16 -> 62, every product from all 4 Printify
  pages with real name/price/image/product link. Departments:
  Bottoms 21 (all the basketball rib shorts + sports shorts),
  Tees 16, Socks 9, Long Sleeve 5, Drinkware 5 (coffee + mugs),
  Hoodies 4, Beanies & Hats 1, Accessories 1 (watch band).
- SHOP PICKER FIX: API server now prefers the Pop-Up store over an
  Etsy shop with a similar name, so localhost pulls the full 62.
  New check page GET /api/shops shows every shop the token sees
  and which one was picked; /api/catalog reports count + deptCounts.
  Coffee now categorizes to Drinkware in app + server rules.

## v29.0.0 (2026-12-12)
- SAME MAIN DUDE EVERY SECTION (Derrick): apparel, accessories, home
  and kids-pets section scenes now all show the same guy from the
  whole-store view — low cut, black hoodie with burnt-orange
  sleeves/hood, Ball Hard logo big on the back — like he's shopping
  around as you cut between sections. Old box-hair/orange-cream
  hoodie guy gone. Same positions/poses so try-on overlays align.
- BALL HARD ONLY ON CLOTHES: apparel + kids walls are Ball Hard logo
  and Ball Hard text designs in different styles/colorways
  (black/orange/cream/charcoal/grey). Skeletons/skulls/evil graphics
  and Cowboys-style star logos banned from all scenes.
- Derrick confirmed on his PC: .env key FOUND, Printify API server
  setup works (localhost run, not double-click HTML).

## v28.0.0 (2026-12-12)
- BALL HARD GEAR EVERYWHERE (Derrick): main dude foreground now wears
  a black/burnt-orange Ball Hard hoodie, logo big across the back;
  everybody in store wears Ball Hard (browser in black logo hoodie,
  new shopper by fitting rooms in cream logo tee holding a black
  Ball Hard hoodie, cashier apron). Left wall tees are all Ball Hard
  logo colorways (black/orange/cream/charcoal) — skeleton/cartoon
  graphic tees GONE, no evil imagery. Left shelves folded stacks
  toned to Ball Hard colors (black/orange/cream/grey logo gear);
  kids hoodies orange/cream. Fitting rooms + logo curtains, torch
  logo, jewelry, counter all kept.

## v27.0.0 (2026-12-12)
- LOGO CURTAINS (Derrick): Ball Hard flaming-basketball logo printed
  centered on each orange fitting room curtain, branded-store style.
  Everything else from v26 unchanged.

## v26.0.0 (2026-12-12)
- REAL FITTING ROOMS (Derrick: "fitting room signs needs a real
  fitting room for it if going to use that — i do on mines for sure"):
  back-right wall now has an orange neon Fitting Rooms sign directly
  over three real stalls with orange curtains, middle stall open
  showing mirror, bench and Ball Hard hoodies on hooks, bench in
  front. Tap the fitting rooms = camera zooms to the stalls and the
  try-on menu opens (🚪 FITTING ROOMS · TRY IT ON) — pick an item and
  it lands on the character. Extra section, fully go-into-able.
- Same room/torch-fire logo first view/tees wall/center racks/home
  table/kids-pets corner/jewelry case/counter, GTA V animated style,
  Black characters. Hotspots + zoom origins remapped (logo, hoodies,
  hats far-right shelves, long-sleeve center rack, fitting rooms).
  Includes everything from v25 (Printify API server).

## v25.0.0 (2026-12-12)
- PRINTIFY API SERVER: zero-dependency Node `server.js` reads
  PRINTIFY_API_TOKEN from local `.env` only (never committed;
  `.env.example` + `.gitignore` included). `GET /api/catalog`
  fetches shops/products live and strict-auto-categorizes
  (shorts→Bottoms etc.); `POST /api/order/calculate` does DRAFT
  shipping/total calculation only — never creates/sends an order.
  App tries live catalog first, silently falls back to catalog.js
  on GitHub Pages/file://. Startup banner shows port 8170.
  HOW-TO has Derrick's paste-token steps.

## v24.0.0 (2026-12-12)
- SEQUENTIAL PRINTIFY CHECKOUT (Derrick: multi-item cart only pulled up
  one item, Printify cart was empty): counter now walks the buyer
  Item 1 of N with a checklist + progress bar. "Start checkout" opens
  item 1's Printify page in a new tab and shows a big reminder overlay
  in-app (exact size/color/qty, step-by-step, copy-to-clipboard button);
  tapping "Added ✓" checks it off and automatically opens the next
  item's tab, until all N are in Printify's cart, then one final
  "tap their cart icon to pay" step. Per-item Open/Added buttons,
  optional "open all tabs at once" (with popup-blocker warning), and
  checklist progress saved on-device (resets when the cart changes).
- RESEARCH NOTE: Printify Pop-Up stores expose no public cart /
  add-to-cart URL parameters and no customer cart API, and Printify
  pages cannot be framed or overlaid cross-origin — so the app cannot
  pre-fill Printify's cart or draw on their page. This sequence is the
  closest seamless flow; payment still completes once on Printify,
  nothing is charged in the app.
- Verified headless 1920x855 with a 3-item cart (both apps): Item 1 of
  3 checklist + reminder, Start opens item 1 tab + overlay with specs,
  Added x3 opens items 2 and 3 in sequence, all-done state + pay step,
  zero page errors.


## v23.0.0 (2026-12-12)
- STRICT DEPARTMENTS: every catalog product carries an explicit
  "dept" matching its Printify type (Tees 8, Hoodies 4, Long Sleeve 3,
  Beanies & Hats 1). app.js catOf() uses dept when present and
  auto-categorizes new products by strict type keywords — shorts/
  joggers/leggings/pants -> Bottoms, hoodie/sweatshirt -> Hoodies,
  tee/tank/polo -> Tees, long sleeve -> Long Sleeve, etc. (25/25
  rule tests pass, incl. "Ball Hard Basketball Shorts" -> Bottoms;
  current 16-product snapshot has no shorts yet, they file correctly
  when added). Dept label shows on grid cards + menu info. Bottoms/
  Shoes/Socks preview big instead of torso try-on.

## v22.0.0 (2026-12-12)
- GTA GAME-ART REDO per Derrick: scenes were photorealistic/real-life — now ALL 14 scene images are GTA V animated video-game art style (stylized 3D game render, animated-but-realistic GTA people, clean game textures/lighting), NOT photorealistic. Same filenames: store, 4 department sections, counter, jewelry case, arena A/B/door/gym (5v5 Untamed green vs Ball Hard orange, black Ball Hard banner, tripod camera + Derrick, sideline people), entrance, entrance-landscape, arena-splash. Scenes 2048x1152 (arena-gym 1920x1280, entrance 1024x1024, entrance-landscape 1376x768, arena-splash 768x1376).
- BIGGER STORE, DERRICK'S SCREENSHOT THEME: main store + all 4 department close-ups rebuilt from his screenshot store — same room/walls (dark charcoal paneled walls, orange spotlights, orange/black swirl carpet, giant torch/fire Ball Hard wall logo center back wall — flaming basketball torch bowl over bold Ball Hard lettering — colorful graphic tees left, hoodies center, hat shelves both sides of the logo, man in black puffer right) but BIGGER with more sections and way more products packed in: tees + folded stacks left, kids & pets corner bottom-left (pet beds), logo + hat shelves + shopping bags back wall, two hoodie racks center, home tables (blankets/mugs/bags) center-bottom, hats + long-sleeve/jackets + checkout counter right, glass jewelry case bottom-right. Department scenes match the same room: apparel (tees/hoodies/shoe wall), accessories (beanies/caps, sunglasses, keychains, jewelry case), home (pillows/blankets/mugs/bags/phone cases), kids-pets (kids tees/hoodies, pet beds, dogs).
- HOTSPOTS + TRY-ON REMAPPED to the new layout: whole-store hotspot boxes and walk-in zoom origins updated (tees/logo/hoodies/hats/long-sleeve/counter/jewelry/home/kids); main character stays back-to-camera at x~26% in burnt-orange/cream so whole-store try-on still lands on him, and department try-on (torso + head) now aligns per department scene via data-sec-group.
- No other logic changes: cart, counter checkout, catalog, arena, entrance flow unchanged.
- Verified headless 1920x855 file://: splash -> entrance -> Merch Shop (9 hotspots, 2048x1152 store bg) -> Hoodies walk-in (apparel scene on, 4 items, wear-torso, zoom origin 51% 57%) -> Beanies & Hats (accessories scene, wear-head) -> grid view opens and returns to shop -> Arena (15 people hotspots, arena scenes A/B/door); zero page errors. Screenshots: store-v22-shot.png / store-v22-hoodies.png / store-v22-hats.png / arena-v22-shot.png. (Try-on product image injected locally in test; loads from Printify live.)

## v21.0.0 (2026-12-12)
- NEW TRY-ON CHARACTER per Derrick: the GTA-style white guy in the blue shirt is GONE. Store-scene + all four section scenes (apparel, accessories, home, kids-pets) regenerated with a Black man like the guy on the right in Derrick's screenshot (beard, streetwear) as the shopper/try-on person, in a different outfit/colors — burnt-orange + cream color-block top/hoodie, black pants, no blue shirt, no backpack covering the torso. Same position/scale (head/torso ~x26%) so try-on overlays still land on him; store, signage, racks and products unchanged.
- WALK-IN CAMERA TRANSITION: tapping a section now plays a smooth GTA-style camera move into that area — whole-store world pans/zooms toward the section origin (1.15s) with a subtle walking bob + motion blur/brightness lift, the section close-up perspective crossfades in from slightly overscaled/offset and settles to full frame, and the GTA menu slides in on arrival. Switching departments while zoomed fades the current perspective out and walks into the next; '← Whole store' reverses the move. prefers-reduced-motion = instant.
- Verified headless 1920x855 file://: mid-transition walking class on + world scale(2.15) + section scene arriving overscaled (matrix 1.145); settled scene opacity 1, HOODIES 4 items, wear-torso; switch to Beanies & Hats -> accessories scene, wear-head; zoom out -> scene/menu hidden, world scale(1); zero page errors. Screenshots: store-v21-whole.png / store-v21-walkin.png / store-v21-hoodies.png / store-v21-accessories.png. (Try-on product image blank in offline test only; loads live.)

## v20.0.0 (2026-12-12)
- DEPARTMENT SECTION PAGES: every department now has its own close-up page/scene + full GTA menu. Four generated section scenes: section-apparel-scene.jpg (tops/hoodies/bottoms/shoes/jackets), section-accessories-scene.jpg (hats + jewelry/keychains/accessories glass case), section-home-scene.jpg (home/drinkware/bags/phone cases/stationery), section-kids-pets-scene.jpg (kids/pets). Flow: highlight a section in the whole store first (electric cyan 'picked' glow), camera zooms in, then the department close-up page fades in with its menu full of items; '← Whole store' zooms back out. Department rail switches section pages while zoomed. New whole-store hotspots: Home tables + Kids & Pets corner (9 hotspots).
- ALL PRINTIFY CATALOG KINDS CATEGORIZED: 20 departments in the menu rail — Tees, Hoodies, Long Sleeve, Bottoms, Shoes, Jackets & Activewear, Dresses & Swim, Socks, Beanies & Hats, Jewelry, Accessories, Keychains & Pins, Bags, Phone Cases, Drinkware, Home & Living, Stationery, Kids, Pets, All Merch. Products auto-file by name into the right department; empty departments show Coming Soon with Add disabled — only real catalog items sell, nothing fake.
- ITEM INFO ON HOVER/CLICK: hovering/scrolling an item now shows an info card in the menu with price + 'Shipping calculated at Printify checkout' (no invented shipping price) + description; tapping opens the detail popup with the same price/shipping/description + thanks-for-support + Buy on Printify.
- Try-on (torso/head/glass-case/big), cart, and checkout counter unchanged.
- Verified headless 1920x855 file://: 9 hotspots, 20 departments, Hoodies click -> picked highlight -> zoom -> apparel scene loaded/on, menu 4 items, info card $37.58 + shipping + description, wear-torso; item click -> detail price/desc/shipping; Jewelry -> accessories scene + Coming soon + Add disabled + glass case shown; Drinkware -> home scene; Pets -> kids-pets scene + Coming soon; Whole store -> scene/menu hidden; cart add still works (Cart (1) $20.51); zero page errors. Screenshots: store-v20-apparel.png / store-v20-accessories.png / store-v20-kids-pets.png. (Try-on product image blank in offline test only; loads live.)

## v19.0.0 (2026-12-12)
- ENTRANCE-ANGLE WHOLE STORE: store-scene.jpg regenerated from Derrick's GTA Suburban reference angle — character from behind center-left just entering, WHOLE store visible in one zoomed-out view: Tops grid wall + folded shelves left, big black BALL HARD sign center over hanging hoodies, center folded-clothes tables, neon Fitting Rooms sign, beanie/hat shelves right, long-sleeve/jacket rack right-center, illuminated glass jewelry case front-right, checkout counter with cashier back-right, glass door far right, shoppers, orange/black theme.
- SECTION ZOOM (bigger store feel): tap/click a section in the scene (or the department rail) and the camera smoothly zooms/pushes into that section close-up (~1.85-2.2x, per-section origin) with the GTA menu opening bigger (wider card, taller item list, item count in header) — room for way more items as the catalog grows. '← Whole store' button (or menu ✕ / Esc) zooms back out to the whole store; then tap another section. Department rail switches sections while zoomed. Hotspots remapped to the new scene (Tops, All Merch sign, Hoodies, Hats, Long Sleeve, Counter, Jewelry) with walk-up prompts on hover ('👕 TOPS — walk up'); Counter hotspot opens the cart. Try-on re-aimed at the center-left character (torso/head), big preview center-right; menu/cart/counter unchanged.
- FIXES: departments rail raised fully on-screen at short desktop heights (1920x855) clear of hint/caption/zoom-out button; Jewelry/Accessories click now switches to the glass-case scene even while Coming Soon (no fake items), so the click visibly takes you to the case.
- Verified headless 1920x855 file://: 7 hotspots with walk-up labels, hover prompt opacity 1, Hoodies hotspot -> zoom scale(2.15) origin 43%/42%, menu 'HOODIES · 4 items', wear-torso; Whole store -> scale(1), menu hidden; Jewelry hotspot -> zoom + glass-case scene shown + Coming soon menu; dept rail Tees while zoomed -> origin 14%/34%, 8 items; zero page errors. Screenshots: store-v19-whole.png / store-v19-hoodies-zoom.png / store-v19-jewelry-zoom.png. (Try-on product image blank in offline test only; loads live.)

## v18.0.0 (2026-12-12)
- PRINTIFY CATALOG RESEARCH (web, 2026-12-12): Printify offers 2,000+ products. Kinds we can drop Ball Hard designs on: APPAREL — tees, hoodies, sweatshirts, long sleeve, tank tops, polos, jackets, activewear/leggings, shorts/joggers, dresses/skirts, swimwear, socks, kids/youth/baby, shoes; HATS — beanies, snapbacks, dad hats, trucker, bucket; JEWELRY — necklaces, bracelets, earrings, rings, anklets, pendants; ACCESSORIES — watches, sunglasses, wallets, belts, scarves, ties, gloves, keychains, pins/patches; BAGS — totes, backpacks, duffels, handbags, lunch bags; PHONE/TECH — phone cases, laptop sleeves, AirPods cases; DRINKWARE — mugs, tumblers, bottles, glassware, flasks, coasters; HOME & LIVING — pillows, blankets, bedding, towels, rugs, curtains, wall art/canvas/posters, clocks, lamps, candles, ornaments, kitchen; STATIONERY — notebooks, journals, stickers, calendars, cards; PETS — bandanas, bowls; plus car accessories, games/puzzles, skincare/coffee lines. (Sources: printify.com catalog comparison/gift pages.)
- EXPANDED DEPARTMENTS: department rail across the Pro Shop — Tees, Hoodies, Beanies & Hats, Long Sleeve, Jewelry, Accessories, Bags, Phone Cases, Drinkware, Home & Living, Kids, Pets, All Merch. Products auto-file by name into departments. Empty departments show a 'Coming soon' menu (Add to Cart disabled) — ONLY real catalog items are purchasable, nothing fake listed.
- ITEM-TYPE PRESENTATION FLOWS: clothes -> try-on person (torso/head as before); JEWELRY + ACCESSORIES -> glass-case close-up scene (generated assets/jewelry-case-scene.jpg: illuminated glass case, velvet trays, Ball Hard signage), selected item pulled out BIG onto the glass counter with a hanging price tag; HOME/DRINKWARE/BAGS/PHONE/other -> big floating preview. Switching items in the GTA menu animates each item in its own flow; cart/counter checkout unchanged (jewelry/home = One size).
- Verified headless 1600x900 file:// (test-only injected necklace + pillow, NOT in shipped catalog): 13 department buttons; Jewelry -> case scene shown, wear-case, price tag $24.99, 'On the glass counter' note; Home & Living -> wear-big, case hidden; Pets (empty) -> Coming soon + Add disabled; Hoodies -> wear-torso 4 items; zero page errors. Screenshot: store-v18-jewelry.png. (Product image blank/keyed offline only; loads live.)

## v17.0.0 (2026-12-12)
- IN-APP CART + GTA CHECKOUT COUNTER (no real purchase in app): GTA menu gets 'Add selected to cart' button; item detail gets 'Add to Cart' (Buy now on Printify kept). Add opens a Ball Hard menu form: size (S-3XL / One size), color, quantity stepper, optional name/email/address/city/state/ZIP (saved only on this device, never sent; confirmed on Printify).
- CART: header Cart button with count + subtotal, toast on add, cart drawer with item lines (thumb/size/color/qty, +/-/remove), subtotal, shipping calculated on Printify, estimated total, Keep shopping / Go to the counter. Cart persists in localStorage; same item+size+color merges quantities.
- COUNTER: 'Go to the counter' opens a GTA Suburban-style checkout scene (generated Ball Hard version: counter in back with cashier + customer, racks and folded-clothes tables foreground, hoodie mannequin, neon Fitting Rooms sign, beanie shelves, Ball Hard logo signage) with order summary card (items, customer details if entered, subtotal, shipping/tax on Printify, estimated total) and per-item 'Finish & pay on Printify' buttons linking to the real Printify product pages + full store link. Honest copy throughout: payment completes on Printify, nothing charged in the app; re-pick same size/color there.
- Try-on/sections/grid/arena unchanged.
- Verified headless 1600x900 file://: Hoodies menu -> Add -> form (XL, qty 2, name/city) -> toast + Cart (2) $75.16; second item via detail Add; cart drawer 2 lines subtotal $112.74; counter scene + summary + 2 Printify product links + store link; zero page errors. Screenshots: store-v17-cart.png / store-v17-counter.png. (Product thumbs blank in offline test only; load live.)

## v16.0.0 (2026-12-12)
- TRY-ON UPGRADE: GTA menu card moved to the RIGHT side (slides in from the right, item list + prices as a card); character stays center; detail popup moved left so it never covers the menu.
- REAL PRODUCT ON THE PERSON: switching items (hover/scroll/arrow keys) animates the actual Printify product image from the menu onto the character with a fade/slide/scale settle + cyan scan sweep + glow. Tops (tees/hoodies/long sleeve) land on the torso, beanies/hats land on the head, pillows/other non-wearable items show BIG as a floating preview. Name + price caption under the character.
- BACKGROUND KEYING: product photo white background is removed in-browser (edge flood-fill canvas keying + fringe erosion + garment trim, cached + pre-keyed per section for instant switching), so the real garment reads as worn clothing, not a white card. Printify images allow CORS; any keying failure falls back to a clean white product card. Non-wearables auto-file under Home & More (shown in All Merch).
- Sections/hotspots, detail popup (description/price/shipping/thanks/logo), Buy on Printify, grid fallback all kept. Try-on layer inside the exact 16:9 stage so it tracks the character at every viewport; prefers-reduced-motion respected.
- Verified headless 1600x900 file:// with real Printify product images served locally: menu right edge (40px margin), tee keyed to transparent PNG on torso (272px wide, centered on character), item switch re-animates, beanie on head, injected pillow = big preview (496px), detail + Printify buy link work, zero page errors. Screenshots: store-v16-menu.png / store-v16-beanie.png / store-v16-big.png.

## v15.0.0 (2026-12-12)
- GTA V-STYLE PRO SHOP: Merch Shop now opens inside a zoomed-out Ball Hard Pro Shop interior (generated scene, character from behind center like GTA, racks/sections around walls, Ball Hard logo signage, shoppers). Sections: Tees (left rack), Beanies & Hats (shelves), Hoodies (center racks), Long Sleeve (right rack), All Merch (logo wall). Hover/tap section = electric cyan glow + label.
- PONSONBYS-STYLE MENU: top-left category menu, orange BALL HARD header with small flame logo in menu corner (not huge), category subheader, ★ item list with prices, white highlighted selected row. Scroll/hover/arrow-keys changes center try-on preview (selected item + name + price over the character). Tap item = detail popup: description, price, shipping (calculated at Printify checkout), thanks-for-support, small logo corner, Buy on Printify link.
- Products auto-categorized from catalog.js (16 products). Grid view kept as fallback button (+ back to Pro Shop), full-store link kept. Hotspots on exact 16:9 contain stage (never cropped, align all viewports).
- Verified headless 1600x900 file://: shop scene opens, 6 hotspots, hover glow, Hoodies menu 4 items, arrow changes preview, detail popup + Printify buy link, grid fallback 16 cards, zero page errors. (Remote product images don't load in offline headless test; load on live site.)

## v14.0.0 (2026-12-12)
- ARENA SCENE FIX per Derrick: LOWER sideline/bleacher camera angle, NO top balcony/mezzanine layer, single-level gym. Black Ball Hard banner brought DOWN low on the wall behind the right basketball goal; Untamed Fit lion banner kept on the left glass wall. Bleachers visible in the foreground, glass entrance doors visible far left.
- EXACTLY 10 players on court, 5v5 (5 Untamed green vs 5 Ball Hard orange, counted in both court scenes + door scene), TWO basketball goals — one at each end, full-court game. Camera tripod ~6ft (player height) on the floor in the near right corner with Derrick behind it filming. Sideline people spaced out with backpacks/gym bags; framed past packed-game photos on the right wall. Door scene = same lower angle, guys walking in/out the left glass doors.
- HOTSPOT ALIGNMENT FIX: arena stage is now exact 16:9 aspect-ratio with object-fit:contain — scene is NEVER cropped, so %-hotspots sit on the people at every viewport (wide desktop + phone). Person hotspots enlarged (9.5% x 24%, min 48x72px). Hotspot coordinates remapped to the new scenes (court 10 + sideline/bleachers 10 per scene); door hotspot moved onto the left glass doors.
- Verified headless: 1920x1080 stage 1920x1080 ratio 1.778 contain, hover cloud opacity 1 on center player, tap opens jumbotron embed; phone 390x844 stage 390x219 ratio 1.778, hover + tap player work; zero page errors. (Thumbnail img blank in offline file:// test only; loads on live site.)

## v13.0.0 (2026-12-12)
- REALISTIC ARENA: tiny orange SVG jersey guys REMOVED entirely. Three generated photorealistic scene stills (arena-scene-a/b = two moments of same run, arena-scene-door = guys walking in/out) in a 16:9 stage: glass-wall rec gym, 10 realistic players 5v5 (Untamed green vs Ball Hard orange, mainly African American various brown shades + others), ~10-12 people spaced around sidelines/bleachers with backpacks, bench guys, camera on tripod far top-right with Derrick behind it (neat side beard, smaller narrower goatee), BLACK banner with Ball Hard logo high on far wall (not white), Untamed banner, framed past packed-game photos on right wall.
- Invisible hotspots over realistic court (10) + sideline (10) people: hover/tap = thought-memory cloud (thumbnail+title), tap again = jumbotron player. With current 15 videos, 15 people are active (never duplicate a video); all 20 spots activate as catalog grows.
- DOOR sub sequence: invisible door hotspots (left glass doors + right door), hover = electric cyan neon glow around door. Tap door (or Sub button / auto-sub) = fade to door scene (guys walking in/out), fade to other court scene, videos advance by only 5 — partial realistic rotation, not everybody changes; sideline guys check in, some sit, new guys arrive over rotations. Cycles all videos and loops; rotation scales to 100+ as catalog/RSS expands (RSS currently returns latest 15).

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
