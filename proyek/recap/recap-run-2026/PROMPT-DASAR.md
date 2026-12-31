# Prompt Dasar — Recap Run 2026

> Status: konsep dipilih 31 Des 2026: **ikut video referensi**, lari saja, km, @tegar.ov, label "Pelari Pemula", musik menyusul. Naskah v1 di `naskah.md`; kalau berbeda dari prompt, naskah yang berlaku.

- **ID proyek:** `recap-run-2026`
- **Folder kerja:** `proyek/recap/recap-run-2026/`
- **Video referensi:** `referensi/Konsep Video lari.mp4` (bedah: `BEDAH-REFERENSI.md`)
- **Data Strava:** `data-strava/` (tidak ikut ke GitHub)

## Prompt asli

Create an Instagram Reel (1080x1920, 30 fps, 30 seconds, MP4) of my 2026 year in sport from Strava.

DATA
- Fetch ALL my Strava activities from Jan 1 to Dec 31, 2026, including the routes (polylines). Page through the results until nothing is left.
- Count every sport: distance, moving time, elevation gain and number of activities. Calculate with code, don't estimate.

ANIMATION
- The routes draw themselves one after another in chronological order, in bright orange (#FC6412) with a soft glow and a light dot at the tip. Always several at once.
- They then fade into thin, semi-transparent black lines that stack on top of each other.
- Center every route and scale them all to a similar size so they form a round circle. No map, no place names.
- Activities without GPS only count towards the numbers.
- All numbers count up live. Everything is drawn after about 25.5 seconds.
- At about 26.3 seconds the whole circle pulses once in orange and fades back to black over 1.5 seconds. If I send you a sound, put the pulse on the strongest bass hit near the end.

LAYOUT
- Background: light gradient from cream white to soft apricot
- Top left: round profile picture and my name. Top right: small label with a text I give you (e.g. "Aspiring Ironman")
- Middle: the circle of routes
- Below: "YEAR IN SPORT" in orange, a huge extra-wide "2026" in black, next to it the number of activities and "JAN — DEC"
- Below that, three columns: TOTAL DISTANCE, MOVING TIME, ELEVATION GAIN
- At the very bottom: a line I give you (e.g. "Ironman 70.3 coming 2027")
- Leave some space at the bottom, because Instagram shows text there.

HOW TO WORK
1. First ask me for my profile picture, name, label, bottom line, preferred units (km or miles) and sound.
2. Show me stills of the start, middle, pulse and end before you render.
3. Then give me the Reel with and without sound, plus the pulse moment as a cover image (PNG).

> Catatan: still & render tetap mengikuti aturan render di `AGENTS.md` (perlu izin Tegar).
