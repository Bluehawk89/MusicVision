# MusicVision

**A retro-modern CRT cable television web player** featuring era-authentic set-top boxes, decade-matched EPG guides, synthesized CRT/VHS effects, and historical music-television news tickers.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-ff2ea6?style=flat-square)](https://bluehawk89.github.io/MusicVision/)
[![Stack](https://img.shields.io/badge/Stack-Vanilla%20HTML%20%7C%20CSS%20%7C%20JS-00f0ff?style=flat-square)](#project-structure)
[![Build](https://img.shields.io/badge/Build-Zero%20Dependencies-5aff8f?style=flat-square)](#run-locally)
[![PWA](https://img.shields.io/badge/PWA-Installable-ffe600?style=flat-square)](#features)

> **Disclaimer:** **MusicVision does not host, store, mirror, or redistribute any video files or copyrighted broadcast archives.** All video streams are loaded directly in the user's browser from publicly available third-party sources. This repository contains only the front-end player UI, locally generated CSS/SVG/WAV retro effects, and channel metadata. All trademarks belong to their respective owners.

---

## Features

- **29 Year Channels (`CH 81–09`):** Organized by decade (**80s**, **90s**, **2000s**) with shuffled rotations and background link health checks.
- **Era-Authentic Set-Top Boxes:**
  - **1980s & 1990s:** Analog converter (`JERROLD 400 • CATV`) with red 7-segment LED channel display.
  - **2000s:** Digital set-top box (`MOTOROLA DCT-6412`) with cyan VFD readout.
- **Era-Matching TV Guide (`G`):**
  - **80s:** Neon teletext-style Prevue grid
  - **90s:** Classic blue-and-gold cable TV Guide
  - **2000s:** Frosted dark-slate digital EPG
  - Includes **`♥ MIX`** custom playlists, **`★ SAVED`** timestamp bookmarks, and **`+ ADD TAPE`** custom source importer.
- **Era-Correct Cable Loading Screens:** Amber VHF standby (80s), blue cable-service card (90s), and digital QAM boot screen (2000s).
- **Year-Matched News Ticker:** Scrolling bottom crawl highlighting major music & pop-culture headlines for each year (`1981–2009`).
- **Pop-Out Floating Remote (`R`):** Keeps the CRT centerpiece uncluttered until needed.
- **Unified Settings Hub (`⚙`):** 3 cabinet skins (*Trinitron*, *80s Wood*, *Y2K Silver*), picture presets & 6 CRT/VHS sliders, audio FX, bumpers, ticker toggle, auto-flip, sleep timer, library health check, and JSON export/import.
- **VCR Deck & Couch Mode (`X`):** Play/pause, `±30s` skip, seek bar, `1x–2x` playback speed, Picture-in-Picture (`PIP`), shareable timestamp links, and distraction-free Couch Mode.
- **Installable PWA:** Includes `manifest.webmanifest`, service worker (`sw.js`), and custom SVG icon.

---

## Content Sourcing Roadmap

Every channel from **1981–2009** currently carries at least **4 entries**, though several year slots still rely on shorter clips, single performances, or compilation segments while we continue sourcing **full-length, unbroken broadcasts**:

| Era | Years Well-Stocked | Low-Content / Sourcing In Progress |
| :--- | :--- | :--- |
| **1980s** | 1981, 1985, 1986, 1987, 1988 | **1982, 1983, 1984, 1989** *(seeking additional full-hour+ VJ blocks)* |
| **1990s** | 1990, 1992, 1994, 1995, 1997, 1998, 1999 | **1991, 1993, 1996** *(seeking more uncut broadcast blocks & specials)* |
| **2000s** | 2000, 2001, 2002, 2004 | **2003, 2005, 2006, 2007, 2008, 2009** *(replacing short/partial clips with full broadcasts)* |

> Want to add your own sources locally? Open **`GUIDE → + ADD TAPE`** to search or paste any public item URL directly into your browser (`localStorage`).

---

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| **`8` `1` .. `0` `9`** | Direct 2-digit year channel entry |
| **`↑` / `↓`** or **`K` / `J`** | Channel up / down |
| **`L`** | Previous channel (`LAST CH`) |
| **`S`** | Surf random year & timestamp |
| **`N`** | Next entry in current year |
| **`R`** | Toggle pop-out remote drawer |
| **`G`** | Open era-matched TV Guide |
| **`B`** | Bookmark current timestamp |
| **`I`** | Pop-up era news card |
| **`X`** | Toggle Couch Mode |
| **`C`** | Toggle CRT FX |
| **`M`** | Mute / unmute |
| **`F`** / **Dbl-click** | Fullscreen |
| **`Space`** | Play / pause |
| **`?`** | Show shortcut legend |

---

## Run Locally

No build step or package manager required. From the project folder, start any static HTTP server:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

---

## Project Structure

```text
MusicVision/
├── index.html             # App shell, CRT cabinet, cable box, modals
├── styles.css             # Skins, CRT/VHS shaders, era Guide & loader themes
├── manifest.webmanifest   # PWA manifest
├── sw.js                  # Lightweight app-shell service worker
├── data/
│   ├── channels.js        # Per-year channel definitions & third-party refs
│   ├── commercials.js     # Decade bumper/ident clip references
│   └── ticker.js          # Historical year-matched news ticker text
├── js/
│   ├── app.js             # Player state, EPG, remote, VCR, health check
│   └── audio.js           # Web Audio retro SFX engine (WAV + synth fallback)
└── assets/
    ├── audio/             # Synthesized CRT/tuner WAV sound effects
    └── images/            # Decade bumper cards, SMPTE test card, SVG icon
```

---

## About & AI Disclosure

This is a **passion/hobby project built by a nostalgic human** who just misses flipping on a glowing CRT TV and stumbling into late-night music videos, weird bumpers, and old commercials.

In the spirit of transparency: AI assistance was used to help write code, organize metadata, generate the local retro UI assets (channel cards, test pattern, and synthesized CRT/tuner WAV sound effects), and polish the documentation — guided, tested, and curated by a real person.

---

## Notes

- All user data (bookmarks, custom Mixtapes, imported sources, cabinet skin, picture settings, and preferences) is stored **locally in your browser's `localStorage`** and can be backed up or restored via **`⚙ → EXPORT JSON / IMPORT JSON`**.
- Source code in this repository is provided as-is for educational and personal nostalgic use.
