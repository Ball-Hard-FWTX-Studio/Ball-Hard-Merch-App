# Test Checklist — Ball Hard Merch v44.0.0

- [ ] Open app, tap anywhere once: Southside starts playing LOW in the background (not blasting)
- [ ] 🔊 bottom-left turns music off/on; ⏮️/⏭️ work (one track, so it restarts/loops Southside)
- [ ] ⚙️ Manager's office: now-playing says Southside (Prod. by Rambo)
- [ ] Volume knob slider moves volume up/down, % number follows; reload app — your volume is remembered
- [ ] Mute button silences without losing your volume setting; unmute brings it back; reload remembers mute choice
- [ ] Fresh device/cleared data: default volume is 25%
- [ ] Let the song finish: it loops back and plays again (or ad slot if added later)
- [ ] Regression: Derrick likeness, owner office, QR poster, fonts, login, themes, cart, 62 items still work

# Test Checklist — Ball Hard Merch v43.0.0

- [ ] Store: Derrick in flame tee + silver camo shorts facing you, fitting rooms/logo wall unchanged
- [ ] Membership desk: Derrick in same outfit, signup form design unchanged, guest still works
- [ ] Arena: Derrick courtside in same outfit
- [ ] Sign up/log in with ballhardfwtx@gmail.com: chip shows 👑 OWNER
- [ ] Owner opens ⚙️ office: unlock-door cutscene plays, tap skips, Derrick in black suit/orange tie at desk, gold OWNER plate
- [ ] Owner wall shows Derrick photo/name/gold OWNER tag; owner can edit + save note, survives reload
- [ ] Log out, guest/regular opens office: no cutscene, "holds the door" note, owner wall read-only (no edit box)
- [ ] QR poster, fonts, music, themes, cart still work; 62 items

# Test Checklist — Ball Hard Merch v42.0.0

- [ ] Store scene: small QR poster visible on left tees wall, hover shows "📷 QR POSTER — scan me" with shaped orange outline
- [ ] Tap poster: camera zooms to corner, big QR poster opens taped-up with rolled posters beside it, store still behind
- [ ] Scan big QR with phone camera: opens youtube.com/@ball_hard
- [ ] Tap "Store QR" small poster: big poster swaps, scanning opens the merch store site
- [ ] Tap "Logo poster": logo hangs big; tap back to YouTube QR
- [ ] ✕ / tap outside / Esc: back to whole store, sections still work after
- [ ] Regression: sections, fitting rooms, cart, login desk, music toggle, office, themes still work

# Test Checklist — Ball Hard Merch v41.0.0

- [ ] Open store list: logo beside title word (left of BALL HARD), no logo next to X
- [ ] Aa¹ Title cycles title font only; list unchanged
- [ ] Aa² List cycles list font only (Default first); title unchanged
- [ ] Reload: both font choices remembered separately
- [ ] Header not clogged on phone width; X still closes list

# Test Checklist — v40.0.0

- [ ] Fresh visit: entrance → Merch Shop → splash → MEMBERSHIP DESK appears (main dude, paper form on desk)
- [ ] Sign up with name/email/password → member card flips in with YOUR name + keychain rips out → Enter the store
- [ ] Store header chip shows 👤 your name; cart/checkout name+email prefilled
- [ ] Reload + re-enter store: desk does NOT show again (remembered)
- [ ] ⚙️ gear (bottom-right) opens MANAGER'S OFFICE scene; Log out → desk returns; Log in with same password → card handed back → walking-in look-around → store; wrong password shows friendly error
- [ ] Sign up: mismatched confirm password is caught; 👁️ eye shows/hides BOTH password boxes (and on log in)
- [ ] Forgot password? → confirm email + new password twice → card handed back + walk-in; old password no longer works, new one does
- [ ] Continue as Guest from desk → straight into store, header shows 👤 Guest, shopping works
- [ ] Tap 👤 Guest chip → desk reopens; ✕ closes it
- [ ] Office: theme colors switch whole app (and 🎨 button stays in sync), scene tint toggle, Aa font cycles
- [ ] 🔊 music toggle bottom-left: with no MP3s added, no errors, office says "No tracks yet"
- [ ] Drop track-1.mp3 (+ad-1.mp3) into assets/music/, reload, tap once → music plays low; ⏭️/⏮️ skip; volume slider works; ad plays after 3 tracks
- [ ] Logo wordmark/badge visible on store walls, clicks pass through to sections
- [ ] 62 products, sections picker, fitting rooms try-on, grid, cart, checkout + autocomplete still work
- [ ] Hover shapes/theme/scrollbars/tooltips still themed, no square boxes
