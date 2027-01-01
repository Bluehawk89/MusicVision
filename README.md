# MusicVision — Classic MTV Archive Television (1981–2009)

A retro-modern CRT cable television web app streaming **29 unbroken year channels** of classic MTV broadcasts (**1981–2009**), complete with custom sound and visual assets, era-authentic set-top boxes, and vintage **MTV News** archive tickers.

## Run Locally

```powershell
python -m http.server 8000
```

Open **http://localhost:8000** in Brave, Chrome, Edge, or Firefox and click **POWER ON TV**.

## Key Features

- **29 Year Channels (`CH 81–09`):** Every single year from **1981 to 2009**, grouped by decade (**80s**, **90s**, **2000s**) with shuffled multi-tape lineups and automatic per-decade boot rescan for new broadcasts.
- **Era-Authentic Set-Top Cable Box:**
  - **80s & 90s:** `JERROLD 400 • CATV` (`ANALOG RF`) with glowing red 7-segment LED channel readout.
  - **2000s:** `MOTOROLA DCT-6412 • HDTV` (`DIGITAL QAM`) with cyan VFD readout.
- **Era-Matching TV Guide (`G`):** 80s neon teletext Prevue grid, 90s classic blue/gold TV Guide, and 2000s digital frosted EPG — plus **`♥ MIX`** playlists, **`★ SAVED`** bookmarks, and **`+ ADD TAPE`** live search.
- **Era-Correct Cable Loading Screens:** Amber VHF standby (80s), blue cable service card (90s), and digital QAM boot screen (2000s).
- **Authentic `MTV NEWS YYYY` Ticker:** Year-specific scrolling headlines across 1981–2009.
- **Pop-Out Floating Remote (`R`):** Keeps the CRT TV centered on stage until you need the remote.
- **Unified `⚙` Settings Hub:** 3 TV cabinet skins (**Trinitron**, **80s Wood**, **Y2K Silver**), picture presets & 6 CRT sliders, **`CRT FX / VHS / Flicker / Bumpers / Ticker / SFX / Tube Hum / Shuffle / Auto-Flip / Sleep`**, **`RESCAN TAPES`**, and **Export / Import JSON**.
- **VCR Deck & Couch Mode (`X`):** Play/pause, `«30 / 30»`, seek bar, `1x–2x` speed, `PIP`, `★` bookmark, `SHARE` deep links, and distraction-free Couch Mode.
- **Installable PWA:** Includes `manifest.webmanifest`, `sw.js`, and custom SVG icon (`assets/images/icon.svg`).

## Hosting Notes

Upload everything **except `scripts/`** to any static host (Cloudflare Pages, Netlify, GitHub Pages, or shared hosting). Total local footprint is ~4 MB.
