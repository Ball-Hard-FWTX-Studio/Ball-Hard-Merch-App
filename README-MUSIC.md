# 🎵 Ball Hard Store Music — How to Add Songs

The store has a built-in music player. **v44 ships the first track baked in:
"Southside (Prod. by Rambo)"** (`assets/music/southside.mp3`), loudness-
balanced from -4.91 LUFS/+5.2 dBTP down to -14.25 LUFS/-2.78 dBTP.
**Every future track gets balanced to -14 LUFS before it goes in**, so all
songs sit at the same loudness and none blast. Default volume 25%
(background), office volume knob + mute are remembered on the device.
Drop in more of your own MP3s and they just work. Missing files are skipped
silently, so the app never breaks.

## Add your music (2 minutes)

1. Send the song to Bully first — it gets loudness-balanced to **-14 LUFS**
   (same as Southside) so it doesn't blast louder than the others.
2. The balanced MP3 goes in **`assets/music/`** and gets one playlist line
   at the top of `app.js` (title = song name).
3. Music starts on its own after your first tap anywhere (browsers require
   one tap before sound), at low background volume (25% default).

Use your own beats and clean songs — pick-and-choose per track. For a
kids-safe set, only drop in the clean ones.

## Store ads between songs

- Add **`ad-1.mp3`** to the same folder — a short store ad
  ("Ball Hard Merch, new hoodies just dropped…").
- It plays automatically **after every 3 tracks**.
- No `ad-1.mp3`? No problem — it's skipped silently.
- Ad scripts are ready to record in the merch-apps notes
  (`store-ad-scripts.md`).

## Controls

- **🔊 button** (bottom-left): music on/off. ⏮️ / ⏭️ next to it skip tracks.
- **⚙️ Manager's office** (bottom-right, above 🎨): on/off, volume slider,
  previous / play-pause / next, and what's playing now.
- Your on/off + volume choices are remembered on the device.
- Default volume is low (25%) so it sits under the shopping.

## Want more than 6 tracks, or real song titles?

Open **`app.js`** — the playlist is right at the top:

```js
window.BALL_HARD_MUSIC = {
  tracks: [
    { src: 'assets/music/track-1.mp3', title: 'Track 1' },
    ...
  ],
  ad: 'assets/music/ad-1.mp3',
  adEvery: 3
};
```

- Change `title` to the song name (shows in the office "now playing").
- Add more slots (`track-7.mp3`, `track-8.mp3`, …) — copy a line.
- Change `adEvery` to play the ad more/less often (e.g. `2` or `5`).

## Notes

- MP3 works everywhere. `.m4a`, `.ogg`, `.wav` also play if you name the
  playlist `src` to match.
- Keep files reasonably small (a few MB each) so the store loads fast.
- Only use music you have the rights to play in the store.
