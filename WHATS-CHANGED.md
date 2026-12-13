# What's Changed — Ball Hard Merch v41.0.0

- Sidebar list header: small logo next to X/Aa removed; logo now sits left of BALL HARD in the title.
- Two smaller font buttons side by side: **Aa¹ Title** changes the top title font, **Aa² List** changes only the item-list font. Independent, both remembered on the device. List starts on Default (unchanged look).
- Everything else kept.

# What's Changed — Ball Hard Merch v40.0.0 (2026-12-13)

- 🚪 MEMBERSHIP DESK: first time you walk into the store, the main dude is at the membership desk. Sign the paper (name/email/password), log in if you already joined, or tap Continue as Guest — shopping is never blocked either way.
- 🔑 Sign up asks you to type your password twice to confirm, and every password box has a 👁️ eye to show/hide what you typed. Forgot your password? Tap "Forgot password?" at the desk and reset it right there (membership lives on that device, so no email needed).
- 🔑 When you finish signing up, he hands you your Ball Hard member card with your name on it, and the keychain card rips out next to it. Coming back and logging in, he hands your card back and you walk in with a slow look around the whole store before shopping. Your name shows in the store header; log out anytime in settings.
- 🎵 STORE MUSIC: 🔊 button bottom-left. No songs included yet — drop your MP3s into `assets/music/` named track-1.mp3, track-2.mp3… and an ad-1.mp3 plays every 3 tracks (silent if you don't add one). Guide: README-MUSIC.md. Music only starts after your first tap, low volume.
- ⚙️ MANAGER'S OFFICE: the gear button opens settings as the manager's office scene — theme colors, music controls + volume, account login/logout, menu font. The 🎨 theme button still works too.
- 🏀 LOGO PACK: separate `ball-hard-logo-pack.zip` with logo variants (flame badge, wordmark text-only in orange/white/black, wall-sign crops, keychain tag…) ready for Printify shirts. A couple variants are mixed into the store walls.
- Everything else stays: 62 products, sections picker, fitting rooms, cart/checkout, autocomplete, themes.
- Honest flags: account is on-device only (no server account yet — clearing browser data clears it; password is hashed, never stored readable). Music needs your MP3s dropped in (press 🔊 once after adding them the first time). Forgot-password reset works on the device itself since there's no server account yet — anyone holding the unlocked device could reset it, same as the membership itself. Verified headless; desk/office art + card animation judge on your screen.
