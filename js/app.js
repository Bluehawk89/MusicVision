/**
 * MusicVision v2.0 — Classic MTV Archive Television
 * Full cable-box experience: 5 channels, skins, CRT collapse, Service Menu,
 * VCR deck & resume memory, bookmarks, custom Archive.org tapes, EPG grid,
 * channel surf, auto-flip timer, shareable timestamp links, and Pop-Up Info.
 */

(() => {
  const STORAGE_KEYS = {
    skin: "mv_skin_v8",
    box: "mv_box_v8",
    picture: "mv_picture_v2",
    resume: "mv_resume_v2",
    bookmarks: "mv_bookmarks_v2",
    customTapes: "mv_custom_tapes_v2",
    mixtape: "mv_mixtape_v5",
    prefs: "mv_prefs_v6",
    discovered: "mv_discovered_v8",
    tutorialSeen: "mv_tutorial_seen_v1",
    syncUrl: "mv_sync_url_v1",
    healthCache: "mv_health_cache_v1",
    lastSeenUpdate: "mv_last_seen_update_v1"
  };

  const SKINS = [
    { id: "trinitron", label: "TRINITRON", brand: "TRINITRON • MUSICVISION" },
    { id: "wood", label: "80s WOOD", brand: "QUASAR WOOD • MUSICVISION" },
    { id: "y2k", label: "Y2K SILVER", brand: "WEGA Y2K • MUSICVISION" }
  ];

  const PICTURE_PRESETS = {
    clean: { brightness: 100, contrast: 100, saturation: 100, scanlines: 0, blur: 0, sepia: 0 },
    cable: { brightness: 100, contrast: 104, saturation: 108, scanlines: 28, blur: 0, sepia: 0 },
    vhs: { brightness: 96, contrast: 112, saturation: 122, scanlines: 48, blur: 8, sepia: 14 },
    latenight: { brightness: 86, contrast: 116, saturation: 94, scanlines: 36, blur: 3, sepia: 6 }
  };

  const channels = window.MUSICVISION_CHANNELS || [];
  const audio = new window.RetroAudioEngine();

  // Merge user's saved custom tapes from localStorage
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  const customTapes = loadJSON(STORAGE_KEYS.customTapes, []);
  const discoveredTapes = loadJSON(STORAGE_KEYS.discovered, []);
  function applyCustomTapes() {
    [...customTapes, ...discoveredTapes].forEach((t) => {
      const ch = channels.find((c) => c.id === t.channelId || c.year === Number(t.year));
      if (ch && !ch.broadcasts.some((b) => b.id === t.id)) {
        ch.broadcasts.push({ ...t, custom: Boolean(t.custom) });
      }
    });
  }
  applyCustomTapes();

  const savedPrefs = loadJSON(STORAGE_KEYS.prefs, {});

  const state = {
    poweredOn: false,
    channelIndex: 0,
    prevChannelIndex: null,
    activeDecade: "80s",
    broadcastIndex: 0,
    playbackMode: "auto", // auto | embed | direct
    activeEngine: "direct",
    muted: false,
    volume: typeof savedPrefs.volume === "number" ? savedPrefs.volume : 0.7,
    speed: 1,
    crtFx: savedPrefs.crtFx !== undefined ? savedPrefs.crtFx : true,
    vhsFx: Boolean(savedPrefs.vhsFx),
    flickerFx: Boolean(savedPrefs.flickerFx),
    shuffleOn: savedPrefs.shuffleOn !== undefined ? savedPrefs.shuffleOn : true,
    tickerOn: savedPrefs.tickerOn !== undefined ? savedPrefs.tickerOn : true,
    bumpersOn: savedPrefs.bumpersOn !== undefined ? savedPrefs.bumpersOn : true,
    dateStampOn: Boolean(savedPrefs.dateStampOn),
    fastStartOn: Boolean(savedPrefs.fastStartOn),
    couchMode: false,
    sfxOn: true,
    humOn: false,
    theaterMode: false,
    autoSkin: (localStorage.getItem(STORAGE_KEYS.skin) || "auto") === "auto",
    skinIndex: Math.max(0, SKINS.findIndex((s) => s.id === localStorage.getItem(STORAGE_KEYS.skin))),
    boxMode: localStorage.getItem(STORAGE_KEYS.box) || "auto",
    picture: { ...PICTURE_PRESETS.cable, ...loadJSON(STORAGE_KEYS.picture, {}) },
    bookmarks: loadJSON(STORAGE_KEYS.bookmarks, []),
    mixtape: loadJSON(STORAGE_KEYS.mixtape, []),
    healthMap: new Map(),
    activeBlock: null, // { name, items: [{ chIdx, brIdx }], pos }
    guideTab: "onnow",
    autoFlipMinutes: 0,
    autoFlipRemaining: 0,
    autoFlipInterval: null,
    sleepMinutes: 0,
    sleepTimer: null,
    keypadBuffer: "",
    keypadTimer: null,
    metadataCache: new Map(),
    staticTimer: null,
    staticRaf: null,
    osdTimer: null,
    toastTimer: null,
    lowerThirdTimer: null,
    triviaTimer: null,
    resumeTimer: null,
    vuTimer: null,
    seeking: false,
    tuningToken: 0,
    pendingDeepLink: null
  };

  // DOM refs
  const el = {
    body: document.body,
    screen: document.getElementById("crt-screen"),
    video: document.getElementById("video-player"),
    embed: document.getElementById("embed-player"),
    collapseBeam: document.getElementById("crt-collapse-beam"),
    staticCanvas: document.getElementById("static-canvas"),
    bumperOverlay: document.getElementById("bumper-overlay"),
    bumperImg: document.getElementById("bumper-img"),
    bumperCh: document.getElementById("bumper-ch"),
    bumperSub: document.getElementById("bumper-sub"),
    powerOverlay: document.getElementById("power-overlay"),
    btnPowerOn: document.getElementById("btn-power-on"),
    btnPowerToggle: document.getElementById("btn-power-toggle"),
    ledPwr: document.getElementById("led-pwr"),
    ledSig: document.getElementById("led-sig"),
    bezelBrand: document.getElementById("bezel-brand"),
    bugLabel: document.getElementById("bug-label"),
    osdTop: document.getElementById("osd-top"),
    osdChannel: document.getElementById("osd-channel"),
    osdClock: document.getElementById("osd-clock"),
    osdToast: document.getElementById("osd-toast"),
    autoflipBadge: document.getElementById("autoflip-badge"),
    autoflipCountdown: document.getElementById("autoflip-countdown"),
    triviaCard: document.getElementById("trivia-card"),
    triviaText: document.getElementById("trivia-text"),
    btnCloseTrivia: document.getElementById("btn-close-trivia"),
    lowerThird: document.getElementById("lower-third"),
    ltChannelName: document.getElementById("lt-channel-name"),
    ltDate: document.getElementById("lt-date"),
    ltWoc: document.getElementById("lt-woc"),
    ltTitle: document.getElementById("lt-title"),
    ltSub: document.getElementById("lt-sub"),
    tuningBadge: document.getElementById("tuning-badge"),
    tuningText: document.getElementById("tuning-text"),
    loaderHeader: document.getElementById("loader-header"),
    loaderChannel: document.getElementById("loader-channel"),
    loaderSub: document.getElementById("loader-sub"),
    vuMeter: document.getElementById("vu-meter"),
    btnPlayPause: document.getElementById("btn-play-pause"),
    btnRew30: document.getElementById("btn-rew-30"),
    btnFwd30: document.getElementById("btn-fwd-30"),
    vcrSeek: document.getElementById("vcr-seek"),
    vcrTime: document.getElementById("vcr-time"),
    btnBookmark: document.getElementById("btn-bookmark"),
    btnShare: document.getElementById("btn-share"),
    btnSpeed: document.getElementById("btn-speed"),
    btnPip: document.getElementById("btn-pip"),
    btnCast: document.getElementById("btn-cast"),
    yearStrip: document.getElementById("year-strip"),
    remYearGrid: document.getElementById("rem-year-grid"),
    remDecadeLabel: document.getElementById("rem-decade-label"),
    btnLastCh: document.getElementById("btn-last-ch"),
    btnSleep: document.getElementById("btn-sleep"),
    btnFxFlicker: document.getElementById("btn-fx-flicker"),
    btnFxBumpers: document.getElementById("btn-fx-bumpers"),
    btnFxDateStamp: document.getElementById("btn-fx-datestamp"),
    btnFxFastStart: document.getElementById("btn-fx-faststart"),
    vhsDateStamp: document.getElementById("vhs-date-stamp"),
    btnPlayBumper: document.getElementById("btn-play-bumper"),
    btnHealthCheck: document.getElementById("btn-health-check"),
    healthSummary: document.getElementById("health-summary"),
    btnExportLib: document.getElementById("btn-export-lib"),
    inputImportLib: document.getElementById("input-import-lib"),
    bufferingBadge: document.getElementById("buffering-badge"),
    slowTapePill: document.getElementById("slow-tape-pill"),
    btnSlowNext: document.getElementById("btn-slow-next"),
    btnSlowFast: document.getElementById("btn-slow-fast"),
    shortcutsModal: document.getElementById("shortcuts-modal"),
    btnCloseShortcuts: document.getElementById("btn-close-shortcuts"),
    tutorialModal: document.getElementById("tutorial-modal"),
    btnCloseTutorial: document.getElementById("btn-close-tutorial"),
    btnTutorialGotIt: document.getElementById("btn-tutorial-gotit"),
    btnShowTutorial: document.getElementById("btn-show-tutorial"),
    btnReportRemote: document.getElementById("btn-report-remote"),
    btnReportSettings: document.getElementById("btn-report-settings"),
    btnReportVcr: document.getElementById("btn-report-vcr"),
    radioOverlay: document.getElementById("radio-overlay"),
    radioCanvas: document.getElementById("radio-canvas"),
    radioName: document.getElementById("radio-name"),
    radioSub: document.getElementById("radio-sub"),
    radioAudio: document.getElementById("radio-audio"),
    btnStopRadio: document.getElementById("btn-stop-radio"),
    reportModal: document.getElementById("report-modal"),
    btnCloseReport: document.getElementById("btn-close-report"),
    reportForm: document.getElementById("report-form"),
    reportType: document.getElementById("report-type"),
    reportContext: document.getElementById("report-context"),
    reportDetails: document.getElementById("report-details"),
    reportSubmitLink: document.getElementById("report-submit-link"),
    btnCopyReport: document.getElementById("btn-copy-report"),
    updatesModal: document.getElementById("updates-modal"),
    btnCloseUpdates: document.getElementById("btn-close-updates"),
    btnUpdatesGotIt: document.getElementById("btn-updates-gotit"),
    btnShowUpdates: document.getElementById("btn-show-updates"),
    updatesSub: document.getElementById("updates-sub"),
    updatesList: document.getElementById("updates-list"),
    inputSyncUrl: document.getElementById("input-sync-url"),
    btnFxShuffle: document.getElementById("btn-fx-shuffle"),
    btnFxTicker: document.getElementById("btn-fx-ticker"),
    eraTicker: document.getElementById("era-ticker"),
    tickerLabel: document.getElementById("ticker-label"),
    tickerTrack: document.getElementById("ticker-track"),
    cableBox: document.getElementById("cable-box"),
    cboxBrand: document.getElementById("cbox-brand"),
    cboxModeTag: document.getElementById("cbox-mode-tag"),
    cboxCh: document.getElementById("cbox-ch"),
    cboxInfo: document.getElementById("cbox-info"),
    cboxChPrev: document.getElementById("cbox-ch-prev"),
    cboxChNext: document.getElementById("cbox-ch-next"),
    cboxShuffle: document.getElementById("cbox-shuffle"),
    cboxTicker: document.getElementById("cbox-ticker"),
    cboxGuide: document.getElementById("cbox-guide"),
    cboxPwr: document.getElementById("cbox-pwr"),
    remCh: document.getElementById("rem-ch"),
    remEra: document.getElementById("rem-era"),
    remTitle: document.getElementById("rem-title"),
    remDuration: document.getElementById("rem-duration"),
    archiveLink: document.getElementById("archive-link"),
    btnSurf: document.getElementById("btn-surf"),
    btnRemoteToggle: document.getElementById("btn-remote-toggle"),
    btnRemoteClose: document.getElementById("btn-remote-close"),
    remotePanel: document.getElementById("remote-panel"),
    btnCouch: document.getElementById("btn-couch"),
    btnExitCouch: document.getElementById("btn-exit-couch"),
    btnSettings: document.getElementById("btn-settings"),
    btnTheater: document.getElementById("btn-theater"),
    btnChPrev: document.getElementById("btn-ch-prev"),
    btnChNext: document.getElementById("btn-ch-next"),
    btnPrevTape: document.getElementById("btn-prev-tape"),
    btnNextTape: document.getElementById("btn-next-tape"),
    btnSyncLive: document.getElementById("btn-sync-live"),
    btnFromStart: document.getElementById("btn-from-start"),
    btnAutoflip: document.getElementById("btn-autoflip"),
    btnInfoCard: document.getElementById("btn-info-card"),
    btnMute: document.getElementById("btn-mute"),
    volumeSlider: document.getElementById("volume-slider"),
    volReadout: document.getElementById("vol-readout"),
    btnServiceMenu: document.getElementById("btn-service-menu"),
    btnCloseService: document.getElementById("btn-close-service"),
    serviceModal: document.getElementById("service-modal"),
    btnFxCrt: document.getElementById("btn-fx-crt"),
    btnFxVhs: document.getElementById("btn-fx-vhs"),
    btnFxSfx: document.getElementById("btn-fx-sfx"),
    btnFxHum: document.getElementById("btn-fx-hum"),
    btnGuide: document.getElementById("btn-guide"),
    btnCloseGuide: document.getElementById("btn-close-guide"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    guideModal: document.getElementById("guide-modal"),
    guideTabs: document.getElementById("guide-tabs"),
    guideList: document.getElementById("guide-list"),
    fxBrightness: document.getElementById("fx-brightness"),
    fxContrast: document.getElementById("fx-contrast"),
    fxSaturation: document.getElementById("fx-saturation"),
    fxScanlines: document.getElementById("fx-scanlines"),
    fxBlur: document.getElementById("fx-blur"),
    fxSepia: document.getElementById("fx-sepia"),
    lblBright: document.getElementById("lbl-bright"),
    lblContrast: document.getElementById("lbl-contrast"),
    lblSat: document.getElementById("lbl-sat"),
    lblScan: document.getElementById("lbl-scan"),
    lblBlur: document.getElementById("lbl-blur"),
    lblSepia: document.getElementById("lbl-sepia")
  };

  const staticCtx = el.staticCanvas.getContext("2d");

  function currentChannel() {
    return channels[state.channelIndex] || channels[0];
  }

  function currentBroadcast() {
    const ch = currentChannel();
    return ch.broadcasts[state.broadcastIndex] || ch.broadcasts[0];
  }

  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function getLiveBroadcastSlot(ch) {
    const total = ch.broadcasts.reduce((sum, b) => sum + (b.durationSec || 5400), 0);
    const nowSec = Math.floor(Date.now() / 1000);
    let offset = nowSec % total;
    for (let i = 0; i < ch.broadcasts.length; i++) {
      const dur = ch.broadcasts[i].durationSec || 5400;
      if (offset < dur) {
        return { index: i, startSec: offset, duration: dur };
      }
      offset -= dur;
    }
    return { index: 0, startSec: 0, duration: ch.broadcasts[0]?.durationSec || 5400 };
  }

  function updateClock() {
    const d = new Date();
    const tStr = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    el.osdClock.textContent = tStr;
    if (el.vhsDateStamp) {
      const ch = currentChannel();
      const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
      const hr12 = d.getHours() % 12 || 12;
      const ampm = d.getHours() >= 12 ? "PM" : "AM";
      el.vhsDateStamp.textContent = `${months[d.getMonth()]} ${d.getDate()} ${ch.year || 1981}  ${hr12}:${String(d.getMinutes()).padStart(2, "0")} ${ampm}`;
      el.vhsDateStamp.hidden = !state.dateStampOn;
    }
  }

  // Cabinet Skin (auto-matches decade by default, or lock any TV skin + decade combo)
  function getDecadeSkinId(decadeGroup) {
    if (decadeGroup === "80s") return "wood";
    if (decadeGroup === "2000s") return "y2k";
    return "trinitron";
  }

  function applySkin() {
    const ch = currentChannel();
    const targetId = state.autoSkin ? getDecadeSkinId(ch.decadeGroup) : (SKINS[state.skinIndex]?.id || "trinitron");
    const skin = SKINS.find((s) => s.id === targetId) || SKINS[0];
    el.body.classList.remove("skin-trinitron", "skin-wood", "skin-y2k");
    el.body.classList.add(`skin-${skin.id}`);
    el.bezelBrand.textContent = skin.brand;
    document.querySelectorAll(".skin-choice").forEach((b) => {
      const isActive = state.autoSkin ? b.dataset.skin === "auto" : b.dataset.skin === skin.id;
      b.classList.toggle("active", isActive);
    });
    try { localStorage.setItem(STORAGE_KEYS.skin, state.autoSkin ? "auto" : skin.id); } catch (_) {}
  }

  // Service Menu Live Picture Filters
  function applyPictureSettings() {
    const p = state.picture;
    const root = document.documentElement.style;
    root.setProperty("--pic-brightness", `${p.brightness / 100}`);
    root.setProperty("--pic-contrast", `${p.contrast / 100}`);
    root.setProperty("--pic-saturation", `${p.saturation / 100}`);
    root.setProperty("--pic-blur", `${(p.blur / 10).toFixed(1)}px`);
    root.setProperty("--pic-sepia", `${p.sepia / 100}`);
    root.setProperty("--scanline-opacity", `${p.scanlines / 100}`);

    el.fxBrightness.value = p.brightness;
    el.fxContrast.value = p.contrast;
    el.fxSaturation.value = p.saturation;
    el.fxScanlines.value = p.scanlines;
    el.fxBlur.value = p.blur;
    el.fxSepia.value = p.sepia;
    el.lblBright.textContent = `${p.brightness}%`;
    el.lblContrast.textContent = `${p.contrast}%`;
    el.lblSat.textContent = `${p.saturation}%`;
    el.lblScan.textContent = `${p.scanlines}%`;
    el.lblBlur.textContent = `${(p.blur / 10).toFixed(1)}px`;
    el.lblSepia.textContent = `${p.sepia}%`;
    saveJSON(STORAGE_KEYS.picture, p);
  }

  // Static Canvas
  function drawStaticFrame() {
    const w = el.staticCanvas.width;
    const h = el.staticCanvas.height;
    const img = staticCtx.createImageData(w, h);
    const data = img.data;
    const barY = Math.floor((performance.now() * 0.25) % h);
    for (let y = 0; y < h; y++) {
      const inBar = Math.abs(y - barY) < 7;
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        let v = Math.random() * 255;
        if (inBar) v = Math.min(255, v * 0.55 + 120);
        data[idx] = data[idx + 1] = data[idx + 2] = v;
        data[idx + 3] = 255;
      }
    }
    staticCtx.putImageData(img, 0, 0);
    state.staticRaf = requestAnimationFrame(drawStaticFrame);
  }

  function showStatic(ms = 600) {
    el.staticCanvas.classList.add("active");
    if (!state.staticRaf) drawStaticFrame();
    clearTimeout(state.staticTimer);
    state.staticTimer = setTimeout(() => {
      el.staticCanvas.classList.remove("active");
      if (state.staticRaf) {
        cancelAnimationFrame(state.staticRaf);
        state.staticRaf = null;
      }
    }, ms);
  }

  function showToast(msg) {
    el.osdToast.textContent = msg;
    el.osdToast.classList.add("visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.osdToast.classList.remove("visible"), 2000);
  }

  function savePrefs() {
    saveJSON(STORAGE_KEYS.prefs, {
      volume: state.volume,
      crtFx: state.crtFx,
      vhsFx: state.vhsFx,
      flickerFx: state.flickerFx,
      shuffleOn: state.shuffleOn,
      tickerOn: state.tickerOn,
      bumpersOn: state.bumpersOn,
      dateStampOn: state.dateStampOn,
      fastStartOn: state.fastStartOn
    });
  }

  function showTriviaCard() {
    const ch = currentChannel();
    const yrNews = (window.MUSICVISION_TICKER && window.MUSICVISION_TICKER[ch.year]) || [];
    const pool = yrNews.length ? yrNews : (ch.trivia || []);
    if (!pool.length) return;
    el.triviaText.textContent = pool[Math.floor(Math.random() * pool.length)];
    el.triviaCard.classList.add("visible");
    clearTimeout(state.triviaTimer);
    state.triviaTimer = setTimeout(() => el.triviaCard.classList.remove("visible"), 9500);
  }

  function flashOSDAndLowerThird() {
    const ch = currentChannel();
    const br = currentBroadcast();
    updateClock();
    el.osdChannel.textContent = ch.label;
    el.osdTop.classList.add("visible");
    clearTimeout(state.osdTimer);
    state.osdTimer = setTimeout(() => el.osdTop.classList.remove("visible"), 4500);

    el.ltChannelName.textContent = ch.name;
    el.ltDate.textContent = br.date;
    el.ltWoc.style.display = br.woc ? "inline-block" : "none";
    el.ltTitle.textContent = br.title;
    el.ltSub.textContent = br.hostOrBlock;
    el.lowerThird.classList.add("visible");
    clearTimeout(state.lowerThirdTimer);
    state.lowerThirdTimer = setTimeout(() => el.lowerThird.classList.remove("visible"), 6200);
  }

  function renderYearControls() {
    const ch = currentChannel();
    state.activeDecade = ch.decadeGroup || "80s";

    document.querySelectorAll("[data-decade]").forEach((btn) => {
      const active = btn.dataset.decade === state.activeDecade;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const decadeChannels = channels
      .map((c, idx) => ({ ch: c, idx }))
      .filter((x) => x.ch.decadeGroup === state.activeDecade);

    el.yearStrip.innerHTML = "";
    el.remYearGrid.innerHTML = "";
    el.remDecadeLabel.textContent = state.activeDecade;

    decadeChannels.forEach(({ ch: yc, idx }) => {
      const chip = document.createElement("button");
      chip.className = "yr-chip" + (idx === state.channelIndex ? " active" : "");
      chip.textContent = yc.year || yc.number;
      chip.title = `${yc.label} — ${yc.name}`;
      chip.addEventListener("click", () => tuneDecade(yc.id, true));
      el.yearStrip.appendChild(chip);

      const rb = document.createElement("button");
      rb.className = "rem-num" + (idx === state.channelIndex ? " active" : "");
      rb.textContent = yc.number;
      rb.title = yc.name;
      rb.addEventListener("click", () => tuneDecade(yc.id, true));
      el.remYearGrid.appendChild(rb);
    });
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  function shuffleAllPlaylists() {
    channels.forEach((ch) => {
      if (ch.broadcasts.length > 1) shuffleArray(ch.broadcasts);
    });
  }

  function updateTicker() {
    const ch = currentChannel();
    const yr = ch.year || 1981;
    const pool = (window.MUSICVISION_TICKER && window.MUSICVISION_TICKER[yr]) || [
      `NOW WATCHING ${ch.name} • ${ch.tagline}`
    ];
    el.tickerLabel.textContent = `MTV NEWS ${yr}`;
    el.tickerTrack.textContent = pool.join("   ★   ") + "   ★   ";
    el.eraTicker.classList.toggle("hidden", !state.tickerOn);
    el.body.classList.toggle("ticker-on", state.tickerOn);
    if (el.btnFxTicker) el.btnFxTicker.classList.toggle("active", state.tickerOn);
    if (el.cboxTicker) el.cboxTicker.classList.toggle("active", state.tickerOn);
  }

  function updateCableBox() {
    const ch = currentChannel();
    const isDigital = state.boxMode === "digital" || (state.boxMode === "auto" && ch.decadeGroup === "2000s");
    el.cableBox.classList.toggle("box-digital", isDigital);
    el.cableBox.classList.toggle("box-analog", !isDigital);
    el.cboxBrand.textContent = isDigital ? "MOTOROLA DCT-6412 • HDTV" : "JERROLD 400 • CATV";
    el.cboxModeTag.textContent = isDigital ? "DIGITAL QAM" : "ANALOG RF";
    el.cboxCh.textContent = ch.number;
    el.cboxInfo.textContent = isDigital ? `MTV ${ch.year} • DIGI` : `MTV ${ch.year}`;
    document.querySelectorAll(".box-choice").forEach((b) => {
      b.classList.toggle("active", b.dataset.box === state.boxMode);
    });
  }

  function applyTheme() {
    const ch = currentChannel();
    el.body.classList.remove("theme-80s", "theme-90s", "theme-2000s");
    el.body.classList.add(ch.themeClass);
    el.bugLabel.textContent = ch.year ? String(ch.year) : ch.number;
    if (state.autoSkin) applySkin();
    renderYearControls();
    updateCableBox();
    updateTicker();
  }

  function updateReadouts() {
    const ch = currentChannel();
    const br = currentBroadcast();
    el.remCh.textContent = `CH ${ch.number}`;
    el.remEra.textContent = ch.years;
    el.remTitle.textContent = br.title;
    el.remDuration.textContent = `${br.durationLabel || "Tape"} • ${br.date}`;
    el.archiveLink.href = `https://archive.org/details/${encodeURIComponent(br.id)}`;
  }

  // Animated visual VU meter (never touches cross-origin video samples)
  function startVuMeter() {
    if (state.vuTimer) return;
    const bars = Array.from(el.vuMeter.querySelectorAll("span"));
    state.vuTimer = setInterval(() => {
      const active = state.poweredOn && !state.muted && (state.activeEngine === "embed" || !el.video.paused);
      const level = active ? Math.max(1, Math.round((Math.random() * 0.75 + 0.25) * bars.length * state.volume)) : 0;
      bars.forEach((b, i) => {
        const lit = i < level;
        b.classList.toggle("lit", lit);
        b.classList.toggle("hot", lit && i >= bars.length - 2);
        b.style.height = lit ? `${4 + i * 1.1}px` : "3px";
      });
    }, 140);
  }

  function saveResumeState() {
    if (!state.poweredOn) return;
    const ch = currentChannel();
    const t = state.activeEngine === "direct" ? Math.floor(el.video.currentTime || 0) : 0;
    saveJSON(STORAGE_KEYS.resume, {
      channelId: ch.id,
      broadcastIndex: state.broadcastIndex,
      timeSec: t,
      title: currentBroadcast().title
    });
  }

  async function resolveDirectMp4(archiveId) {
    if (state.metadataCache.has(archiveId)) return state.metadataCache.get(archiveId);
    try {
      const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(archiveId)}`);
      if (!res.ok) return null;
      const meta = await res.json();
      const files = Array.isArray(meta?.files) ? meta.files : [];
      const mp4s = files.filter((f) => {
        const name = (f.name || "").toLowerCase();
        return name.endsWith(".mp4") && !name.includes("_512kb");
      });
      const candidates = mp4s.length ? mp4s : files.filter((f) => (f.name || "").toLowerCase().endsWith(".mp4"));
      if (!candidates.length) {
        state.metadataCache.set(archiveId, null);
        return null;
      }
      // Prefer Archive.org's standardized .ia.mp4 (H.264 + AAC, best for Chromecast/AirPlay & browsers)
      // and skip tiny DVD menu clips (< 20 MB) when full broadcasts exist
      const big = candidates.filter((f) => (Number(f.size) || 0) > 20 * 1024 * 1024);
      const pool = big.length ? big : candidates;
      pool.sort((a, b) => {
        const aIsIa = (a.name || "").toLowerCase().endsWith(".ia.mp4") ? 1 : 0;
        const bIsIa = (b.name || "").toLowerCase().endsWith(".ia.mp4") ? 1 : 0;
        if (aIsIa !== bIsIa) return bIsIa - aIsIa;
        const aIsH264 = (a.format || "").toLowerCase().includes("h.264") ? 1 : 0;
        const bIsH264 = (b.format || "").toLowerCase().includes("h.264") ? 1 : 0;
        if (aIsH264 !== bIsH264) return bIsH264 - aIsH264;
        // Prefer highest quality in normal browser playback; smallest valid file only when FAST START is on
        if (state.fastStartOn) return (Number(a.size) || 0) - (Number(b.size) || 0);
        return (Number(b.size) || 0) - (Number(a.size) || 0);
      });
      const chosen = pool[0];
      const encodedName = chosen.name.split("/").map(encodeURIComponent).join("/");
      const url = `https://archive.org/download/${encodeURIComponent(archiveId)}/${encodedName}`;
      state.metadataCache.set(archiveId, url);
      return url;
    } catch (_) {
      return null;
    }
  }

  function loadEmbed(archiveId, startSec = 0) {
    state.activeEngine = "embed";
    el.body.classList.add("mode-embed");
    try {
      el.video.pause();
      el.video.removeAttribute("src");
      el.video.load();
    } catch (_) {}
    const startParam = startSec > 10 ? `&start=${Math.floor(startSec)}` : "";
    el.embed.src = `https://archive.org/embed/${encodeURIComponent(archiveId)}?autoplay=1${startParam}`;
    el.tuningBadge.classList.remove("visible");
    el.ledSig.classList.add("locked");
    el.btnPlayPause.textContent = "❚❚";
    updateReadouts();
  }

  async function tuneBroadcast(channelIdx, broadcastIdx, startSec = 0, playBumper = true, syncBase = null) {
    const token = ++state.tuningToken;
    const nextIdx = (channelIdx + channels.length) % channels.length;
    if (nextIdx !== state.channelIndex) {
      state.prevChannelIndex = state.channelIndex;
    }
    state.channelIndex = nextIdx;
    const ch = currentChannel();
    state.broadcastIndex = (broadcastIdx + ch.broadcasts.length) % ch.broadcasts.length;
    const br = currentBroadcast();

    applyTheme();
    updateReadouts();
    el.ledSig.classList.remove("locked");

    if (playBumper && state.poweredOn) {
      const isDigi = ch.decadeGroup === "2000s";
      el.screen.classList.remove("analog-flip", "digital-flip");
      void el.screen.offsetWidth;
      el.screen.classList.add(isDigi ? "digital-flip" : "analog-flip");
      setTimeout(() => el.screen.classList.remove("analog-flip", "digital-flip"), 320);
    }

    if (playBumper && state.poweredOn && state.bumpersOn) {
      audio.playClick();
      audio.playStaticBurst(540);
      showStatic(520);
      el.bumperImg.src = ch.poster;
      el.bumperCh.textContent = ch.label;
      el.bumperSub.textContent = `${ch.years} • ${br.date.toUpperCase()}`;
      el.bumperOverlay.classList.add("visible");
      setTimeout(() => audio.playIdent(ch.id), 140);
      setTimeout(() => {
        if (token === state.tuningToken) el.bumperOverlay.classList.remove("visible");
      }, 950);
    }

    const era = ch.decadeGroup || "90s";
    el.tuningBadge.classList.remove("loader-era-80s", "loader-era-90s", "loader-era-2000s");
    el.tuningBadge.classList.add(`loader-era-${era}`);
    if (el.loaderHeader) {
      el.loaderHeader.textContent =
        era === "80s" ? "CATV CONVERTER • ANALOG VHF"
        : era === "90s" ? "ONE MOMENT PLEASE • CABLE SERVICE"
        : "DIGITAL QAM • HD SET-TOP";
    }
    if (el.loaderChannel) el.loaderChannel.textContent = ch.label;
    if (el.loaderSub) {
      el.loaderSub.textContent =
        era === "80s" ? "LOCKING CABLE FEED • PLEASE STAND BY"
        : era === "90s" ? `${ch.name.toUpperCase()} • ACQUIRING FEED`
        : `INITIALIZING ${ch.name.toUpperCase()} STREAM`;
    }
    el.tuningText.textContent = `TUNING ${ch.label}...`;
    el.tuningBadge.classList.add("visible");
    flashOSDAndLowerThird();
    saveResumeState();
    sendRoomUpdate();

    if (state.playbackMode === "embed") {
      loadEmbed(br.id, startSec);
      return;
    }

    const mp4Url = await resolveDirectMp4(br.id);
    if (token !== state.tuningToken) return;

    if (!mp4Url) {
      if (state.playbackMode === "auto") {
        loadEmbed(br.id, startSec);
        showToast("EMBED MODE");
      } else {
        el.tuningBadge.classList.remove("visible");
        showToast("NO DIRECT MP4 — SWITCH TO AUTO");
      }
      return;
    }

    state.activeEngine = "direct";
    el.body.classList.remove("mode-embed");
    el.embed.src = "about:blank";
    el.video.src = mp4Url;
    el.video.muted = state.muted;
    el.video.volume = state.muted ? 0 : state.volume;

    el.video.addEventListener("loadedmetadata", () => {
      if (token !== state.tuningToken) return;
      let targetSec = startSec;
      if (syncBase && syncBase.epoch > 0) {
        targetSec = syncBase.baseT + Math.max(0, Math.floor(Date.now() / 1000) - syncBase.epoch);
      }
      if (targetSec > 5 && el.video.duration && targetSec < el.video.duration - 15) {
        el.video.currentTime = targetSec;
      } else if (targetSec > 5 && el.video.duration) {
        el.video.currentTime = targetSec % Math.max(1, Math.floor(el.video.duration - 15));
      }
      el.tuningBadge.classList.remove("visible");
      el.ledSig.classList.add("locked");
      el.video.muted = state.muted;
      el.video.volume = state.muted ? 0 : state.volume;
      el.video.playbackRate = state.speed;
      el.video.play()
        .then(() => {
          el.btnPlayPause.textContent = "❚❚";
          // Background pre-fetch next tape's MP4 URL for instant NEXT »
          const nextIdx = (state.broadcastIndex + 1) % ch.broadcasts.length;
          if (ch.broadcasts[nextIdx] && ch.broadcasts[nextIdx].id !== br.id) {
            resolveDirectMp4(ch.broadcasts[nextIdx].id).catch(() => {});
          }
        })
        .catch(() => {
          el.btnPlayPause.textContent = "▶";
          showToast("CLICK SCREEN TO PLAY");
        });
    }, { once: true });

    el.video.addEventListener("error", () => {
      if (token !== state.tuningToken) return;
      if (state.playbackMode === "auto") {
        loadEmbed(br.id, startSec);
        showToast("FALLBACK: EMBED");
      } else {
        el.tuningBadge.classList.remove("visible");
        showToast("SKIPPING BROKEN TAPE...");
        if (currentChannel().broadcasts.length > 1) {
          setTimeout(() => tuneBroadcast(state.channelIndex, state.broadcastIndex + 1, 0, false), 900);
        }
      }
    }, { once: true });

    el.video.load();
    updateReadouts();
  }

  function tuneDecade(channelId, syncLive = true) {
    const idx = channels.findIndex((c) => c.id === channelId);
    if (idx === -1) return;
    if (!state.poweredOn) return powerOn(idx);
    const slot = syncLive ? getLiveBroadcastSlot(channels[idx]) : { index: 0, startSec: 0 };
    tuneBroadcast(idx, slot.index, slot.startSec, true);
  }

  function surfRandom() {
    if (!state.poweredOn) {
      powerOn(Math.floor(Math.random() * channels.length));
      return;
    }
    const chIdx = Math.floor(Math.random() * channels.length);
    const ch = channels[chIdx];
    let pool = ch.broadcasts.map((b, i) => ({ b, i }));
    if (state.fastStartOn) {
      const fast = pool.filter(({ b }) => !b.durationLabel?.includes("GB") || parseFloat(b.durationLabel) < 2.0);
      if (fast.length) pool = fast;
    }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const maxStart = Math.max(0, (pick.b.durationSec || 3600) - 300);
    const randSec = Math.floor(Math.random() * maxStart);
    tuneBroadcast(chIdx, pick.i, randSec, true);
    showToast(`SURF → ${ch.label} @ ${formatTime(randSec)}`);
  }

  function powerOn(startChannelIdx = state.channelIndex, forcedBroadcastIdx = null, forcedSec = null) {
    audio.unlock();
    el.video.muted = state.muted;
    el.video.volume = state.volume;
    state.poweredOn = true;

    el.collapseBeam.classList.remove("powering-off");
    void el.collapseBeam.offsetWidth;
    el.collapseBeam.classList.add("powering-on");
    setTimeout(() => el.collapseBeam.classList.remove("powering-on"), 600);

    el.powerOverlay.classList.add("hidden");
    el.ledPwr.classList.add("on");
    startVuMeter();

    if (forcedBroadcastIdx !== null) {
      tuneBroadcast(startChannelIdx, forcedBroadcastIdx, forcedSec || 0, true);
    } else if (state.pendingDeepLink) {
      const dl = state.pendingDeepLink;
      state.pendingDeepLink = null;
      tuneBroadcast(dl.chIdx, dl.brIdx, dl.t, true, dl.syncBase || null);
    } else {
      const slot = getLiveBroadcastSlot(channels[startChannelIdx] || channels[0]);
      tuneBroadcast(startChannelIdx, slot.index, slot.startSec, true);
    }
    clearInterval(state.resumeTimer);
    state.resumeTimer = setInterval(saveResumeState, 5000);
  }

  function powerOff() {
    saveResumeState();
    state.poweredOn = false;
    state.tuningToken++;
    clearInterval(state.resumeTimer);
    el.collapseBeam.classList.remove("powering-on");
    void el.collapseBeam.offsetWidth;
    el.collapseBeam.classList.add("powering-off");
    audio.playClick();
    setTimeout(() => {
      try {
        el.video.pause();
        el.video.removeAttribute("src");
        el.video.load();
      } catch (_) {}
      el.embed.src = "about:blank";
      audio.stopHum();
      audio.stopStatic();
      el.ledSig.classList.remove("locked");
      el.tuningBadge.classList.remove("visible");
      el.collapseBeam.classList.remove("powering-off");
      el.powerOverlay.classList.remove("hidden");
      refreshResumeButton();
    }, 460);
  }

  // Volume
  function setVolume(percent) {
    state.volume = Math.max(0, Math.min(1, percent / 100));
    state.muted = state.volume === 0;
    el.video.volume = state.volume;
    el.video.muted = state.muted;
    audio.setVolume(state.volume);
    el.volumeSlider.value = String(Math.round(state.volume * 100));
    el.volReadout.textContent = `${Math.round(state.volume * 100)}%`;
    el.btnMute.classList.toggle("muted", state.muted);
    showToast(state.muted ? "MUTE" : `VOL ${Math.round(state.volume * 100)}`);
  }

  function toggleMute() {
    audio.playBeep();
    state.muted = !state.muted;
    el.video.muted = state.muted;
    el.btnMute.classList.toggle("muted", state.muted);
    showToast(state.muted ? "MUTE" : `VOL ${Math.round(state.volume * 100)}`);
  }

  // Auto-Flip Ambient Surf Timer
  function cycleAutoFlip() {
    audio.playBeep();
    const steps = [0, 5, 10, 15];
    const next = steps[(steps.indexOf(state.autoFlipMinutes) + 1) % steps.length];
    state.autoFlipMinutes = next;
    el.btnAutoflip.textContent = next ? `AUTO: ${next}M` : "AUTO: OFF";
    clearInterval(state.autoFlipInterval);
    if (!next) {
      el.autoflipBadge.hidden = true;
      showToast("AUTO-FLIP OFF");
      return;
    }
    state.autoFlipRemaining = next * 60;
    el.autoflipBadge.hidden = false;
    el.autoflipCountdown.textContent = formatTime(state.autoFlipRemaining);
    showToast(`AUTO-FLIP EVERY ${next}M`);
    state.autoFlipInterval = setInterval(() => {
      if (!state.poweredOn) return;
      state.autoFlipRemaining--;
      if (state.autoFlipRemaining <= 0) {
        surfRandom();
        state.autoFlipRemaining = state.autoFlipMinutes * 60;
      }
      el.autoflipCountdown.textContent = formatTime(state.autoFlipRemaining);
    }, 1000);
  }

  // Bookmarks
  function saveBookmark() {
    if (!state.poweredOn) return showToast("TURN TV ON FIRST");
    audio.playBeep();
    const ch = currentChannel();
    const br = currentBroadcast();
    const timeSec = state.activeEngine === "direct" ? Math.floor(el.video.currentTime || 0) : 0;
    const label = prompt("Label this moment:", `${br.title} @ ${formatTime(timeSec)}`);
    if (label === null) return;
    state.bookmarks.unshift({
      id: Date.now(),
      channelId: ch.id,
      channelLabel: ch.label,
      broadcastId: br.id,
      broadcastTitle: br.title,
      timeSec,
      label: label.trim() || `${br.title} @ ${formatTime(timeSec)}`
    });
    saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
    showToast("★ BOOKMARK SAVED");
  }

    // Live Watch Party Sync: PeerJS P2P out of the gate, upgradeable to custom wss:// relay
    let syncWs = null;
    let syncRoom = null;
    let peer = null;
    let peerConns = [];
    let isPeerHost = false;
    let applyingRemoteSync = false;

    function getSyncUrl() {
      return (localStorage.getItem(STORAGE_KEYS.syncUrl) || "").trim().replace(/\/+$/, "");
    }

    function buildSyncPayload() {
      const ch = currentChannel();
      const br = currentBroadcast();
      return {
        type: "sync",
        ch: ch.id,
        id: br.id,
        t: state.activeEngine === "direct" ? Math.floor(el.video.currentTime || 0) : 0,
        playing: state.activeEngine === "direct" ? !el.video.paused : true
      };
    }

    function applyIncomingSync(msg) {
      if (!msg || msg.type !== "sync") return;
      applyingRemoteSync = true;
      const chIdx = channels.findIndex((c) => c.id === msg.ch);
      if (chIdx !== -1) {
        const ch = channels[chIdx];
        const brIdx = msg.id ? Math.max(0, ch.broadcasts.findIndex((b) => b.id === msg.id)) : 0;
        const sameTape = chIdx === state.channelIndex && brIdx === state.broadcastIndex && state.poweredOn;
        if (!sameTape) {
          if (!state.poweredOn) powerOn(chIdx, brIdx, msg.t || 0);
          else tuneBroadcast(chIdx, brIdx, msg.t || 0, false);
        } else if (state.activeEngine === "direct" && el.video.duration) {
          if (Math.abs((el.video.currentTime || 0) - (msg.t || 0)) > 2.5) {
            el.video.currentTime = Math.min(el.video.duration - 2, msg.t || 0);
          }
          if (msg.playing && el.video.paused) el.video.play().catch(() => {});
          if (!msg.playing && !el.video.paused) el.video.pause();
        }
      }
      setTimeout(() => { applyingRemoteSync = false; }, 450);
    }

    function sendRoomUpdate() {
      if (applyingRemoteSync || !state.poweredOn) return;
      const payload = buildSyncPayload();
      // 1. If a dedicated wss:// relay is configured, use it
      if (syncWs && syncWs.readyState === 1) {
        syncWs.send(JSON.stringify({ ...payload, type: "update" }));
      }
      // 2. Otherwise broadcast directly over PeerJS WebRTC connections
      if (peerConns.length) {
        peerConns = peerConns.filter((c) => c.open);
        peerConns.forEach((c) => {
          try { c.send(payload); } catch (_) {}
        });
      }
    }

    function ensurePeerHost() {
      return new Promise((resolve) => {
        if (peer && peer.id && isPeerHost) return resolve(peer.id);
        if (typeof window.Peer !== "function") return resolve(null);
        try {
          if (peer) peer.destroy();
          const id = "mv-" + Math.random().toString(36).slice(2, 9);
          peer = new window.Peer(id);
          isPeerHost = true;
          peer.on("open", (pid) => resolve(pid));
          peer.on("connection", (conn) => {
            peerConns.push(conn);
            conn.on("open", () => {
              showToast(`WATCH PARTY: ${peerConns.filter((c) => c.open).length + 1} VIEWERS`);
              try { conn.send(buildSyncPayload()); } catch (_) {}
            });
            conn.on("data", (data) => applyIncomingSync(data));
            conn.on("close", () => {
              peerConns = peerConns.filter((c) => c !== conn);
            });
          });
          peer.on("error", () => resolve(null));
        } catch (_) {
          resolve(null);
        }
      });
    }

    function joinPeerParty(hostId) {
      if (!hostId || typeof window.Peer !== "function") return;
      try {
        if (peer) peer.destroy();
        peer = new window.Peer();
        isPeerHost = false;
        peer.on("open", () => {
          const conn = peer.connect(hostId, { reliable: true });
          peerConns = [conn];
          conn.on("open", () => showToast("LIVE WATCH PARTY CONNECTED"));
          conn.on("data", (data) => applyIncomingSync(data));
          conn.on("close", () => showToast("HOST DISCONNECTED"));
        });
      } catch (_) {}
    }

    function connectSyncRoom(roomId) {
      const base = getSyncUrl();
      if (!base || !roomId) return;
      const wsBase = base.replace(/^http/i, "ws");
      syncRoom = roomId;
      try { if (syncWs) syncWs.close(); } catch (_) {}
      try {
        syncWs = new WebSocket(`${wsBase}?room=${encodeURIComponent(roomId)}`);
      } catch (_) {
        return;
      }
      syncWs.addEventListener("open", () => {
        showToast(`ROOM LIVE: ${roomId}`);
      });
      syncWs.addEventListener("message", (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg.type === "viewers") {
            showToast(`WATCH PARTY: ${msg.viewers} VIEWERS`);
            return;
          }
          applyIncomingSync(msg);
        } catch (_) {
          applyingRemoteSync = false;
        }
      });
      syncWs.addEventListener("close", () => {
        syncWs = null;
      });
    }

    if (el.inputSyncUrl) {
      el.inputSyncUrl.value = getSyncUrl();
      el.inputSyncUrl.addEventListener("change", () => {
        const val = el.inputSyncUrl.value.trim();
        try { localStorage.setItem(STORAGE_KEYS.syncUrl, val); } catch (_) {}
        showToast(val ? "SYNC SERVER SAVED" : "SYNC SERVER CLEARED");
        if (val && syncRoom) connectSyncRoom(syncRoom);
      });
    }

    // Broadcast live play/pause/seek events when in a connected Watch Party room
    el.video.addEventListener("play", sendRoomUpdate);
    el.video.addEventListener("pause", sendRoomUpdate);
    el.video.addEventListener("seeked", sendRoomUpdate);

  // Watch Party Live-Sync Shareable Link (?ch=...&id=<archiveId>&t=...&sync=<unix>)
  async function copyShareLink() {
    audio.playBeep();
    const ch = currentChannel();
    const br = currentBroadcast();
    const t = state.activeEngine === "direct" ? Math.floor(el.video.currentTime || 0) : 0;
    const syncEpoch = Math.floor(Date.now() / 1000);
    const url = new URL(window.location.href);
    url.searchParams.set("ch", ch.id);
    url.searchParams.set("id", br.id);
    url.searchParams.set("t", String(t));
    url.searchParams.set("sync", String(syncEpoch));
    url.searchParams.delete("tape");
    if (getSyncUrl()) {
      const room = syncRoom || `mv-${Math.random().toString(36).slice(2, 7)}`;
      url.searchParams.set("room", room);
      if (!syncWs) connectSyncRoom(room);
      sendRoomUpdate();
    } else {
      const hostId = await ensurePeerHost();
      if (hostId) url.searchParams.set("party", hostId);
    }
    try {
      await navigator.clipboard.writeText(url.toString());
      showToast(getSyncUrl() || url.searchParams.has("party") ? "LIVE WATCH PARTY LINK COPIED!" : "WATCH PARTY LINK COPIED!");
    } catch (_) {
      prompt("Copy this live-sync Watch Party link:", url.toString());
    }
  }

  function extractArchiveId(raw) {
    const trimmed = (raw || "").trim();
    const match = trimmed.match(/archive\.org\/(?:details|embed|download)\/([^/?#]+)/i);
    return match ? decodeURIComponent(match[1]) : trimmed.replace(/[^a-zA-Z0-9._-]/g, "");
  }

  // Cable TV Guide / EPG / Bookmarks / Add Tape
  function renderGuide(tabId) {
    state.guideTab = tabId;
    const chEra = currentChannel().decadeGroup || "90s";
    const dlg = el.guideModal.querySelector(".guide-dialog");
    if (dlg) {
      dlg.classList.remove("guide-era-80s", "guide-era-90s", "guide-era-2000s");
      dlg.classList.add(`guide-era-${chEra}`);
    }
    el.guideTabs.innerHTML = "";

    const fixedTabs = [
      { id: "onnow", label: "📺 ALL YEARS" },
      { id: "blocks", label: "🎬 BLOCKS" },
      { id: "extras", label: "✨ EXTRAS" },
      { id: "d-80s", label: "80s (81–89)" },
      { id: "d-90s", label: "90s (90–99)" },
      { id: "d-2000s", label: "00s (00–09)" },
      { id: "mixtape", label: `♥ MIX (${state.mixtape.length})` },
      { id: "bookmarks", label: `★ SAVED (${state.bookmarks.length})` },
      { id: "add", label: "+ ADD TAPE" }
    ];

    fixedTabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.className = "guide-tab" + (tab.id === tabId ? " active" : "");
      btn.textContent = tab.label;
      btn.addEventListener("click", () => {
        audio.playBeep();
        renderGuide(tab.id);
      });
      el.guideTabs.appendChild(btn);
    });

    el.guideList.innerHTML = "";

    if (tabId === "extras") {
      const extras = window.MUSICVISION_EXTRAS || { sisterChannels: [], radioStations: [] };
      const hdr1 = document.createElement("div");
      hdr1.className = "epg-timeline-hdr";
      hdr1.style.gridTemplateColumns = "1fr";
      hdr1.textContent = "SISTER MUSIC-TV CHANNELS (MUCHMUSIC CANADA • VH1 CLASSIC)";
      el.guideList.appendChild(hdr1);

      const grid1 = document.createElement("div");
      grid1.className = "block-card-grid";
      extras.sisterChannels.forEach((sc) => {
        sc.tapes.forEach((tape) => {
          const card = document.createElement("div");
          card.className = "block-card";
          card.innerHTML = `
            <div class="block-card-title">${tape.title}</div>
            <div class="block-card-sub">${sc.name} &bull; ${tape.date}</div>
            <div class="block-card-count">CLICK TO TUNE</div>
          `;
          card.addEventListener("click", async () => {
            el.guideModal.hidden = true;
            stopRadioMode();
            state.poweredOn = true;
            el.powerOverlay.classList.add("hidden");
            el.ledPwr.classList.add("on");
            showToast(`TUNING ${tape.title}`);
            el.tuningBadge.classList.add("visible");
            const mp4 = await resolveDirectMp4(tape.id);
            if (mp4) {
              state.activeEngine = "direct";
              el.body.classList.remove("mode-embed");
              el.embed.src = "about:blank";
              el.video.src = mp4;
              el.video.muted = state.muted;
              el.video.volume = state.muted ? 0 : state.volume;
              el.video.play().catch(() => {});
              el.tuningBadge.classList.remove("visible");
              el.ledSig.classList.add("locked");
            } else {
              loadEmbed(tape.id, 0);
            }
          });
          grid1.appendChild(card);
        });
      });
      el.guideList.appendChild(grid1);

      const hdr2 = document.createElement("div");
      hdr2.className = "epg-timeline-hdr";
      hdr2.style.gridTemplateColumns = "1fr";
      hdr2.style.marginTop = "12px";
      hdr2.textContent = "LIVE RETRO RADIO + CRT VISUALIZER (FREE PUBLIC STREAMS)";
      el.guideList.appendChild(hdr2);

      const grid2 = document.createElement("div");
      grid2.className = "block-card-grid";
      extras.radioStations.forEach((st) => {
        const card = document.createElement("div");
        card.className = "block-card";
        card.innerHTML = `
          <div class="block-card-title">&#9835; ${st.name}</div>
          <div class="block-card-sub">${st.sub}</div>
          <div class="block-card-count">LIVE AUDIO + VISUALIZER</div>
        `;
        card.addEventListener("click", () => {
          el.guideModal.hidden = true;
          startRadioMode(st);
        });
        grid2.appendChild(card);
      });
      el.guideList.appendChild(grid2);
      return;
    }

    if (tabId === "blocks") {
      const BLOCK_DEFS = [
        { name: "Headbangers & Rock Night", sub: "Metal, hard rock & late-80s/90s loud blocks", match: ["headbangers", "metal", "slayer", "metallica", "superock", "rock", "vines"] },
        { name: "120 Minutes / Alternative", sub: "Indie, grunge, post-punk & alt-rock marathons", match: ["120 minutes", "dreamtime", "alternative", "primus", "goo goo"] },
        { name: "MTV Unplugged Marathon", sub: "Intimate acoustic live performances", match: ["unplugged"] },
        { name: "Yo! MTV Raps / Hip-Hop", sub: "Classic golden-era hip-hop broadcasts", match: ["yo!", "raps", "outkast"] },
        { name: "TRL & VMAs Specials", sub: "Awards shows, countdowns & Times Square live", match: ["trl", "vma", "video music awards", "movie awards", "ema"] },
        { name: "Spring Break & Late-Night", sub: "Beach specials, AMP electronic & overnight TV", match: ["spring break", "amp", "after hours", "dancefloor", "europe"] }
      ];
      const grid = document.createElement("div");
      grid.className = "block-card-grid";
      BLOCK_DEFS.forEach((blk) => {
        const matches = [];
        channels.forEach((ch, chIdx) => {
          ch.broadcasts.forEach((b, brIdx) => {
            const hay = `${b.title} ${b.hostOrBlock} ${b.notes}`.toLowerCase();
            if (blk.match.some((k) => hay.includes(k))) {
              matches.push({ chIdx, brIdx, ch, b });
            }
          });
        });
        const card = document.createElement("div");
        card.className = "block-card";
        card.innerHTML = `
          <div class="block-card-title">${blk.name}</div>
          <div class="block-card-sub">${blk.sub}</div>
          <div class="block-card-count">${matches.length} MATCHING TAPES &bull; CLICK TO TUNE</div>
        `;
        card.addEventListener("click", () => {
          if (!matches.length) return showToast("NO TAPES IN BLOCK");
          // Shuffle the marathon block into an active queue!
          const queue = matches.map(({ chIdx, brIdx }) => ({ chIdx, brIdx }));
          shuffleArray(queue);
          state.activeBlock = { name: blk.name, items: queue, pos: 0 };
          const first = queue[0];
          el.guideModal.hidden = true;
          if (!state.poweredOn) powerOn(first.chIdx, first.brIdx, 0);
          else tuneBroadcast(first.chIdx, first.brIdx, 0, true);
          showToast(`MARATHON: ${blk.name.toUpperCase()} (${queue.length} TAPES)`);
        });
        grid.appendChild(card);
      });
      el.guideList.appendChild(grid);
      return;
    }

    if (tabId === "onnow" || tabId.startsWith("d-")) {
      const nowD = new Date();
      const m0 = nowD.getHours();
      const hdr = document.createElement("div");
      hdr.className = "epg-timeline-hdr";
      hdr.innerHTML = `<span>CHANNEL</span><span>ON NOW (${String(m0).padStart(2,"0")}:00) &mdash; +30 MIN</span><span>UP NEXT (+60 MIN)</span>`;
      el.guideList.appendChild(hdr);
      const filterDecade = tabId.startsWith("d-") ? tabId.slice(2) : null;
      channels.forEach((ch, chIdx) => {
        if (filterDecade && ch.decadeGroup !== filterDecade) return;
        const slot = getLiveBroadcastSlot(ch);
        const nowBr = ch.broadcasts[slot.index];
        const nextBr = ch.broadcasts[(slot.index + 1) % ch.broadcasts.length];
        const pct = Math.min(100, Math.round((slot.startSec / (slot.duration || 3600)) * 100));
        const row = document.createElement("div");
        row.className = "epg-row";
        const healthBadge = (id) => {
          const h = state.healthMap.get(id);
          if (!h) return "";
          if (h === "ok") return `<span class="health-pill ok">LIVE</span>`;
          if (h === "large") return `<span class="health-pill large">5GB+</span>`;
          return `<span class="health-pill bad">OFFLINE</span>`;
        };
        const inMix = state.mixtape.some((m) => m.id === nowBr.id && m.channelId === ch.id);
        row.innerHTML = `
          <div class="epg-ch">${ch.label}<small>${ch.name}</small></div>
          <div class="epg-now">
            <div class="epg-now-title">${nowBr.title}${healthBadge(nowBr.id)}</div>
            <div class="epg-now-sub">${nowBr.date} &bull; ${nowBr.hostOrBlock} &bull; ${formatTime(slot.startSec)} in</div>
            <div class="epg-prog-track"><div class="epg-prog-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="epg-next" style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;">
            <div><strong>${ch.broadcasts.length} TAPE${ch.broadcasts.length > 1 ? "S" : ""}</strong><br>${nextBr.title}</div>
            <button class="mix-star-btn ${inMix ? "in-mix" : ""}" data-mix-btn>${inMix ? "♥ IN MIX" : "+ MIX"}</button>
          </div>
        `;
        row.querySelector("[data-mix-btn]").addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (inMix) {
            state.mixtape = state.mixtape.filter((m) => !(m.id === nowBr.id && m.channelId === ch.id));
          } else {
            state.mixtape.unshift({ channelId: ch.id, channelLabel: ch.label, id: nowBr.id, title: nowBr.title, date: nowBr.date });
          }
          saveJSON(STORAGE_KEYS.mixtape, state.mixtape);
          renderGuide(tabId);
        });
        row.querySelector(".epg-now").addEventListener("click", () => {
          el.guideModal.hidden = true;
          if (!state.poweredOn) powerOn(chIdx, slot.index, slot.startSec);
          else tuneBroadcast(chIdx, slot.index, slot.startSec, true);
        });
        el.guideList.appendChild(row);
      });
      return;
    }

    if (tabId === "mixtape") {
      if (!state.mixtape.length) {
        el.guideList.innerHTML = `<div class="empty-state">Your Mixtape is empty! Click <strong>+ MIX</strong> on any channel in <strong>ALL YEARS</strong> to build a custom marathon.</div>`;
        return;
      }
      state.mixtape.forEach((m) => {
        const row = document.createElement("div");
        row.className = "guide-item";
        row.innerHTML = `
          <div>
            <div class="gi-title">♥ ${m.title}</div>
            <div class="gi-meta">${m.channelLabel} &bull; ${m.date}</div>
          </div>
          <div class="gi-right">
            <button class="gi-del">REMOVE</button>
          </div>
        `;
        row.querySelector(".gi-del").addEventListener("click", (e) => {
          e.stopPropagation();
          state.mixtape = state.mixtape.filter((x) => !(x.id === m.id && x.channelId === m.channelId));
          saveJSON(STORAGE_KEYS.mixtape, state.mixtape);
          renderGuide("mixtape");
        });
        row.addEventListener("click", () => {
          const chIdx = Math.max(0, channels.findIndex((c) => c.id === m.channelId));
          const brIdx = Math.max(0, channels[chIdx].broadcasts.findIndex((b) => b.id === m.id));
          el.guideModal.hidden = true;
          if (!state.poweredOn) powerOn(chIdx, brIdx, 0);
          else tuneBroadcast(chIdx, brIdx, 0, true);
        });
        el.guideList.appendChild(row);
      });
      return;
    }

    if (tabId === "bookmarks") {
      if (!state.bookmarks.length) {
        el.guideList.innerHTML = `<div class="empty-state">No bookmarks yet. While watching any broadcast, click <strong>★ SAVE</strong> on the VCR deck (or press <strong>B</strong>) to save a moment!</div>`;
        return;
      }
      state.bookmarks.forEach((bm) => {
        const row = document.createElement("div");
        row.className = "guide-item";
        row.innerHTML = `
          <div>
            <div class="gi-title">★ ${bm.label}</div>
            <div class="gi-meta">${bm.channelLabel} &bull; ${bm.broadcastTitle} @ ${formatTime(bm.timeSec)}</div>
          </div>
          <div class="gi-right">
            <button class="gi-del">DELETE</button>
          </div>
        `;
        row.querySelector(".gi-del").addEventListener("click", (e) => {
          e.stopPropagation();
          state.bookmarks = state.bookmarks.filter((x) => x.id !== bm.id);
          saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
          renderGuide("bookmarks");
        });
        row.addEventListener("click", () => {
          const chIdx = Math.max(0, channels.findIndex((c) => c.id === bm.channelId));
          const brIdx = Math.max(0, channels[chIdx].broadcasts.findIndex((b) => b.id === bm.broadcastId));
          el.guideModal.hidden = true;
          if (!state.poweredOn) powerOn(chIdx, brIdx, bm.timeSec);
          else tuneBroadcast(chIdx, brIdx, bm.timeSec, true);
        });
        el.guideList.appendChild(row);
      });
      return;
    }

    if (tabId === "add") {
      const form = document.createElement("form");
      form.className = "add-tape-form";
      form.innerHTML = `
        <label>
          Search Full Broadcasts (e.g. "MTV 1987", "Headbangers Ball", "MTV Unplugged")
          <div class="search-row">
            <input type="text" id="ia-search-input" placeholder="Search classic MTV broadcasts..." />
            <button type="button" id="ia-search-btn" class="add-tape-submit">SEARCH</button>
          </div>
        </label>
        <div id="ia-search-results" class="search-results"></div>
        <hr style="border:0;border-top:1px solid rgba(255,255,255,0.12);margin:4px 0;">
        <label>
          Or Paste Broadcast URL / ID
          <input type="text" name="archiveId" required placeholder="https://archive.org/details/..." />
        </label>
        <div class="add-tape-row">
          <label>
            Year Channel
            <select name="channelId">
              ${channels.map((c) => `<option value="${c.id}">${c.label} — ${c.name}</option>`).join("")}
            </select>
          </label>
          <label>
            Year / Date Label
            <input type="text" name="date" placeholder="e.g. Oct 1995" />
          </label>
        </div>
        <label>
          Broadcast Title
          <input type="text" name="title" placeholder="e.g. MTV Headbangers Ball Full Broadcast" />
        </label>
        <button type="submit" class="add-tape-submit">ADD TAPE TO LINEUP</button>
      `;

      // Wire live Archive.org search
      const sInput = form.querySelector("#ia-search-input");
      const sBtn = form.querySelector("#ia-search-btn");
      const sResults = form.querySelector("#ia-search-results");
      const runIaSearch = async () => {
        const q = (sInput.value || "").trim();
        if (!q) return;
        sResults.innerHTML = `<div class="search-hit-meta">Searching for "${q}"...</div>`;
        try {
          const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q + " mediatype:movies")}&fl[]=identifier&fl[]=title&fl[]=year&rows=8&output=json`;
          const res = await fetch(url);
          const data = await res.json();
          const docs = data?.response?.docs || [];
          if (!docs.length) {
            sResults.innerHTML = `<div class="search-hit-meta">No matches found. Try another keyword!</div>`;
            return;
          }
          sResults.innerHTML = "";
          docs.forEach((doc) => {
            const hit = document.createElement("div");
            hit.className = "search-hit";
            hit.innerHTML = `
              <div>
                <div class="search-hit-title">${doc.title || doc.identifier}</div>
                <div class="search-hit-meta">${doc.year || "Broadcast"} &bull; ${doc.identifier}</div>
              </div>
              <button type="button" class="gi-woc" style="cursor:pointer;">+ USE</button>
            `;
            hit.querySelector("button").addEventListener("click", () => {
              form.archiveId.value = doc.identifier;
              form.title.value = doc.title || doc.identifier;
              if (doc.year) {
                form.date.value = String(doc.year);
                const matchCh = channels.find((c) => String(c.year) === String(doc.year));
                if (matchCh) form.channelId.value = matchCh.id;
              }
              showToast("SELECTED — CLICK ADD TAPE");
            });
            sResults.appendChild(hit);
          });
        } catch (_) {
          sResults.innerHTML = `<div class="search-hit-meta">Search failed (network/CORS). Paste URL below instead.</div>`;
        }
      };
      sBtn.addEventListener("click", runIaSearch);
      sInput.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") { ev.preventDefault(); runIaSearch(); }
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const id = extractArchiveId(fd.get("archiveId"));
        if (!id) return showToast("INVALID ARCHIVE ID");
        const channelId = String(fd.get("channelId"));
        const tape = {
          id,
          channelId,
          title: String(fd.get("title") || "").trim() || id,
          date: String(fd.get("date") || "").trim() || "Custom",
          year: parseInt(String(fd.get("date") || "").match(/\d{4}/)?.[0] || "1995", 10),
          durationSec: 5400,
          durationLabel: "Custom",
          hostOrBlock: "User Imported Tape",
          woc: true,
          notes: "Added via MusicVision custom tape importer.",
          custom: true
        };
        customTapes.push(tape);
        saveJSON(STORAGE_KEYS.customTapes, customTapes);
        const ch = channels.find((c) => c.id === channelId);
        if (ch) ch.broadcasts.push(tape);
        showToast(`ADDED TO ${ch?.label || "LINEUP"}!`);
        renderGuide(channelId);
      });
      el.guideList.appendChild(form);
      return;
    }

    // Channel tape list
    const chIdx = channels.findIndex((c) => c.id === tabId);
    const ch = channels[chIdx];
    ch.broadcasts.forEach((br, idx) => {
      const row = document.createElement("div");
      const isCurrent = state.poweredOn && chIdx === state.channelIndex && idx === state.broadcastIndex;
      row.className = "guide-item" + (isCurrent ? " current" : "");
      row.innerHTML = `
        <div>
          <div class="gi-title">${br.title}</div>
          <div class="gi-meta">${br.date} &bull; ${br.hostOrBlock}</div>
          <div class="gi-notes">${br.notes}</div>
        </div>
        <div class="gi-right">
          <div class="gi-dur">${br.durationLabel}</div>
          ${br.woc ? '<span class="gi-woc">WOC</span>' : ""}
          ${br.custom ? '<button class="gi-del">REMOVE</button>' : ""}
        </div>
      `;
      const del = row.querySelector(".gi-del");
      if (del) {
        del.addEventListener("click", (e) => {
          e.stopPropagation();
          ch.broadcasts.splice(idx, 1);
          const ci = customTapes.findIndex((x) => x.id === br.id && x.channelId === ch.id);
          if (ci !== -1) {
            customTapes.splice(ci, 1);
            saveJSON(STORAGE_KEYS.customTapes, customTapes);
          }
          renderGuide(ch.id);
        });
      }
      row.addEventListener("click", () => {
        el.guideModal.hidden = true;
        if (!state.poweredOn) powerOn(chIdx, idx, 0);
        else tuneBroadcast(chIdx, idx, 0, true);
      });
      el.guideList.appendChild(row);
    });
  }

  function openGuide(tab = "onnow") {
    audio.playBeep();
    renderGuide(tab);
    el.guideModal.hidden = false;
  }

  function refreshResumeButton() {}

  // Event Bindings
  el.btnPowerOn.addEventListener("click", () => powerOn(state.channelIndex));
  el.btnPowerToggle.addEventListener("click", () => (state.poweredOn ? powerOff() : powerOn(state.channelIndex)));

  document.querySelectorAll("[data-decade]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dec = btn.dataset.decade;
      const firstIdx = channels.findIndex((c) => c.decadeGroup === dec);
      if (firstIdx !== -1) tuneDecade(channels[firstIdx].id, true);
    });
  });

  el.btnLastCh.addEventListener("click", () => {
    if (state.prevChannelIndex === null) return showToast("NO LAST CH");
    tuneDecade(channels[state.prevChannelIndex].id, true);
  });

  el.btnSleep.addEventListener("click", () => {
    audio.playBeep();
    const steps = [0, 15, 30, 60];
    state.sleepMinutes = steps[(steps.indexOf(state.sleepMinutes) + 1) % steps.length];
    el.btnSleep.textContent = state.sleepMinutes ? `SLEEP: ${state.sleepMinutes}M` : "SLEEP: OFF";
    clearTimeout(state.sleepTimer);
    if (state.sleepMinutes) {
      showToast(`SLEEP TIMER: ${state.sleepMinutes}M`);
      state.sleepTimer = setTimeout(() => {
        if (state.poweredOn) powerOff();
      }, state.sleepMinutes * 60 * 1000);
    } else {
      showToast("SLEEP TIMER OFF");
    }
  });

  el.btnSpeed.addEventListener("click", () => {
    audio.playBeep();
    const speeds = [1, 1.25, 1.5, 2];
    state.speed = speeds[(speeds.indexOf(state.speed) + 1) % speeds.length];
    el.video.playbackRate = state.speed;
    el.btnSpeed.textContent = `${state.speed}x`;
    showToast(`SPEED ${state.speed}x`);
  });

  el.btnPip.addEventListener("click", async () => {
    audio.playBeep();
    if (state.activeEngine !== "direct") return showToast("PIP NEEDS DIRECT MP4");
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await el.video.requestPictureInPicture();
    } catch (_) {
      showToast("PIP UNAVAILABLE");
    }
  });

  el.btnCast?.addEventListener("click", async () => {
    audio.playBeep();
    if (state.activeEngine !== "direct") {
      return showToast("USE BROWSER MENU → CAST TAB");
    }
    const br = currentBroadcast();
    if (br.durationLabel && br.durationLabel.includes("GB") && parseFloat(br.durationLabel) >= 3) {
      showToast("LARGE TAPE — TAB CAST WORKS BEST");
    }
    try {
      if (typeof el.video.webkitShowPlaybackTargetPicker === "function") {
        el.video.webkitShowPlaybackTargetPicker();
        return;
      }
      if (el.video.remote && typeof el.video.remote.prompt === "function") {
        await el.video.remote.prompt();
        return;
      }
    } catch (err) {
      if (err && err.name === "NotFoundError") {
        showToast("NO CAST DEVICE FOUND — TRY TAB CAST");
        return;
      }
      if (err && err.name === "AbortError") return;
    }
    // Fallback: toggle native controls so the user can cast cleanly without double-click conflicts
    el.video.controls = !el.video.controls;
    showToast(el.video.controls ? "NATIVE CONTROLS ON — OR CAST TAB" : "NATIVE CONTROLS OFF");
  });

  if (el.video.remote && typeof el.video.remote.addEventListener === "function") {
    el.video.remote.addEventListener("connecting", () => showToast("CASTING..."));
    el.video.remote.addEventListener("connect", () => showToast("CAST CONNECTED"));
    el.video.remote.addEventListener("disconnect", () => showToast("CAST ENDED"));
  }

  el.btnFxFlicker.addEventListener("click", () => {
    audio.playBeep();
    state.flickerFx = !state.flickerFx;
    el.body.classList.toggle("flicker-enabled", state.flickerFx);
    el.btnFxFlicker.textContent = state.flickerFx ? "FLICKER: ON" : "FLICKER: OFF";
    el.btnFxFlicker.classList.toggle("active", state.flickerFx);
  });

  el.btnFxBumpers?.addEventListener("click", () => {
    audio.playBeep();
    state.bumpersOn = !state.bumpersOn;
    el.btnFxBumpers.textContent = state.bumpersOn ? "BUMPERS: ON" : "BUMPERS: OFF";
    el.btnFxBumpers.classList.toggle("active", state.bumpersOn);
  });

  el.btnFxDateStamp?.addEventListener("click", () => {
    audio.playBeep();
    state.dateStampOn = !state.dateStampOn;
    el.btnFxDateStamp.textContent = state.dateStampOn ? "VHS STAMP: ON" : "VHS STAMP";
    el.btnFxDateStamp.classList.toggle("active", state.dateStampOn);
    updateClock();
    savePrefs();
  });

  el.btnFxFastStart?.addEventListener("click", () => {
    audio.playBeep();
    state.fastStartOn = !state.fastStartOn;
    el.btnFxFastStart.textContent = state.fastStartOn ? "FAST START: ON" : "FAST START";
    el.btnFxFastStart.classList.toggle("active", state.fastStartOn);
    showToast(state.fastStartOn ? "FAST START: <2GB FIRST" : "FAST START OFF");
    savePrefs();
  });

  // Live Archive.org Per-Decade Rescan (runs automatically on every page refresh)
  async function runArchiveRescan(silent = false) {
    const existingIds = new Set(channels.flatMap((c) => c.broadcasts.map((b) => b.id)));
    const ids = [...existingIds];
    let done = 0, ok = 0, large = 0, bad = 0;
    const addedByDecade = { "80s": 0, "90s": 0, "2000s": 0 };

    const render = () => {
      if (!el.healthSummary) return;
      if (!silent) el.healthSummary.hidden = false;
      const totalNew = addedByDecade["80s"] + addedByDecade["90s"] + addedByDecade["2000s"];
      el.healthSummary.textContent =
        `ARCHIVE ${done}/${ids.length} • LIVE: ${ok} • 5GB+: ${large} • OFFLINE: ${bad} • NEW: +${totalNew} (80s:${addedByDecade["80s"]} 90s:${addedByDecade["90s"]} 00s:${addedByDecade["2000s"]})`;
    };
    if (!silent) render();

    // 1. Validate existing links in gentle batches
    const batchSize = 6;
    for (let i = 0; i < ids.length; i += batchSize) {
      await Promise.all(
        ids.slice(i, i + batchSize).map(async (id) => {
          try {
            const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(id)}`);
            const data = await res.json();
            const mp4s = (data?.files || []).filter((f) => (f.name || "").toLowerCase().endsWith(".mp4"));
            if (!mp4s.length) { state.healthMap.set(id, "bad"); bad++; }
            else {
              const maxGb = Math.max(...mp4s.map((f) => Number(f.size) || 0)) / (1024 ** 3);
              if (maxGb >= 5) { state.healthMap.set(id, "large"); large++; }
              else { state.healthMap.set(id, "ok"); ok++; }
            }
          } catch (_) {
            state.healthMap.set(id, "bad");
            bad++;
          }
          done++;
          render();
        })
      );
    }

    // 2. Discover new MTV broadcasts across ALL THREE DECADES (1981–1989, 1990–1999, 2000–2009)
    const decadeQueries = [
      { decade: "80s", range: "[1981 TO 1989]" },
      { decade: "90s", range: "[1990 TO 1999]" },
      { decade: "2000s", range: "[2000 TO 2009]" }
    ];

    for (const dq of decadeQueries) {
      try {
        const q = `title:(MTV (broadcast OR WOC OR "120 Minutes" OR TRL OR "Headbangers" OR "Unplugged")) year:${dq.range} mediatype:movies`;
        const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier&fl[]=title&fl[]=year&rows=12&sort[]=addeddate+desc&output=json`;
        const res = await fetch(url);
        const docs = (await res.json())?.response?.docs || [];
        const BLOCKLIST = ["good morning", "gma", "oprah", "jeopardy", "wheel of fortune", "fox news", "cnn", "cnbc", "espn", "monty python", "flying circus", "commercial break", "logo", "bumpers only"];
        for (const doc of docs) {
          const id = doc.identifier;
          const rawTitle = String(doc.title || id);
          const low = (rawTitle + " " + id).toLowerCase();
          const yr = parseInt(doc.year, 10);
          if (!id || existingIds.has(id) || isNaN(yr) || yr < 1981 || yr > 2009) continue;
          if (!low.includes("mtv")) continue;
          if (BLOCKLIST.some((bad) => low.includes(bad))) continue;
          const ch = channels.find((c) => c.year === yr);
          if (!ch) continue;
          // Verify candidate has a real >20MB MP4 before adding
          try {
            const mRes = await fetch(`https://archive.org/metadata/${encodeURIComponent(id)}`);
            const mData = await mRes.json();
            const mp4s = (mData?.files || []).filter(
              (f) => (f.name || "").toLowerCase().endsWith(".mp4") && (Number(f.size) || 0) > 20 * 1024 * 1024
            );
            if (!mp4s.length) continue;
            const maxGb = Math.max(...mp4s.map((f) => Number(f.size) || 0)) / (1024 ** 3);
            const tape = {
              id,
              channelId: ch.id,
              title: String(doc.title || id).slice(0, 90),
              date: String(yr),
              year: yr,
              durationSec: 5400,
              durationLabel: `${maxGb.toFixed(1)} GB`,
              hostOrBlock: `Auto-Synced • ${dq.decade}`,
              woc: true,
              notes: "Discovered & verified automatically on boot rescan."
            };
            existingIds.add(id);
            ch.broadcasts.push(tape);
            discoveredTapes.push(tape);
            state.healthMap.set(id, maxGb >= 5 ? "large" : "ok");
            addedByDecade[dq.decade]++;
          } catch (_) {}
        }
      } catch (_) {}
    }

    if (addedByDecade["80s"] + addedByDecade["90s"] + addedByDecade["2000s"] > 0) {
      saveJSON(STORAGE_KEYS.discovered, discoveredTapes.slice(-80));
    }

    const totalNew = addedByDecade["80s"] + addedByDecade["90s"] + addedByDecade["2000s"];
    // Save 24-hour health cache so subsequent page refreshes load instantly
    saveJSON(STORAGE_KEYS.healthCache, {
      ts: Date.now(),
      entries: Array.from(state.healthMap.entries())
    });
    render();
    if (totalNew > 0 || !silent) {
      showToast(
        totalNew > 0
          ? `SYNC: +${totalNew} NEW (80s:${addedByDecade["80s"]} 90s:${addedByDecade["90s"]} 00s:${addedByDecade["2000s"]})`
          : `SYNC OK: ${ok + large}/${ids.length} LIVE`
      );
    }
  }

  el.btnHealthCheck?.addEventListener("click", () => runArchiveRescan(false));

  // Export / Import Library JSON
  el.btnExportLib?.addEventListener("click", () => {
    audio.playBeep();
    const payload = {
      app: "MusicVision",
      version: 5,
      skin: SKINS[state.skinIndex]?.id || "trinitron",
      picture: state.picture,
      bookmarks: state.bookmarks,
      mixtape: state.mixtape,
      customTapes
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "musicvision-library.json";
    a.click();
    showToast("EXPORTED LIBRARY JSON");
  });

  el.inputImportLib?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.picture) { state.picture = { ...PICTURE_PRESETS.cable, ...data.picture }; applyPictureSettings(); }
        if (data.skin) { state.skinIndex = Math.max(0, SKINS.findIndex((s) => s.id === data.skin)); applySkin(); }
        if (Array.isArray(data.bookmarks)) { state.bookmarks = data.bookmarks; saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks); }
        if (Array.isArray(data.mixtape)) { state.mixtape = data.mixtape; saveJSON(STORAGE_KEYS.mixtape, state.mixtape); }
        if (Array.isArray(data.customTapes)) {
          customTapes.splice(0, customTapes.length, ...data.customTapes);
          saveJSON(STORAGE_KEYS.customTapes, customTapes);
          applyCustomTapes();
        }
        showToast("IMPORTED LIBRARY!");
      } catch (_) {
        showToast("INVALID JSON FILE");
      }
    };
    reader.readAsText(file);
  });

  const doShuffle = () => {
    audio.playBeep();
    shuffleAllPlaylists();
    showToast("ALL PLAYLISTS SHUFFLED");
    if (state.poweredOn) surfRandom();
  };
  el.btnFxShuffle?.addEventListener("click", doShuffle);
  el.cboxShuffle?.addEventListener("click", doShuffle);

  const toggleTicker = () => {
    audio.playBeep();
    state.tickerOn = !state.tickerOn;
    updateTicker();
    showToast(state.tickerOn ? "TICKER ON" : "TICKER OFF");
  };
  el.btnFxTicker?.addEventListener("click", toggleTicker);
  el.cboxTicker?.addEventListener("click", toggleTicker);

  el.cboxChPrev?.addEventListener("click", () => el.btnChPrev.click());
  el.cboxChNext?.addEventListener("click", () => el.btnChNext.click());
  el.cboxGuide?.addEventListener("click", () => openGuide("onnow"));
  el.cboxPwr?.addEventListener("click", () => el.btnPowerToggle.click());

  const toggleRemote = (force) => {
    audio.playBeep();
    const open = typeof force === "boolean" ? force : !el.body.classList.contains("remote-open");
    el.body.classList.toggle("remote-open", open);
    el.remotePanel?.setAttribute("aria-hidden", String(!open));
    el.btnRemoteToggle?.classList.toggle("active", open);
  };
  el.btnRemoteToggle?.addEventListener("click", () => toggleRemote());
  el.btnRemoteClose?.addEventListener("click", () => toggleRemote(false));

  el.btnSurf.addEventListener("click", surfRandom);

  const toggleCouch = () => {
    audio.playBeep();
    state.couchMode = !state.couchMode;
    el.body.classList.toggle("couch-mode", state.couchMode);
    el.btnExitCouch.hidden = !state.couchMode;
    showToast(state.couchMode ? "COUCH MODE" : "STANDARD VIEW");
  };
  el.btnCouch?.addEventListener("click", toggleCouch);
  el.btnExitCouch?.addEventListener("click", toggleCouch);

  el.btnSettings?.addEventListener("click", () => {
    audio.playBeep();
    el.serviceModal.hidden = false;
  });

  document.querySelectorAll(".box-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playBeep();
      state.boxMode = btn.dataset.box || "auto";
      try { localStorage.setItem(STORAGE_KEYS.box, state.boxMode); } catch (_) {}
      updateCableBox();
      showToast(`CABLE BOX: ${btn.textContent.toUpperCase()}`);
    });
  });

  document.querySelectorAll(".skin-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playBeep();
      if (btn.dataset.skin === "auto") {
        state.autoSkin = true;
        applySkin();
        showToast("SKIN: AUTO ERA");
      } else {
        state.autoSkin = false;
        state.skinIndex = Math.max(0, SKINS.findIndex((s) => s.id === btn.dataset.skin));
        applySkin();
        showToast(`SKIN: ${SKINS[state.skinIndex].label} (LOCKED)`);
      }
    });
  });

  el.btnTheater.addEventListener("click", () => {
    audio.playBeep();
    state.theaterMode = !state.theaterMode;
    el.body.classList.toggle("theater-mode", state.theaterMode);
    el.btnTheater.textContent = state.theaterMode ? "SHOW REMOTE" : "HIDE REMOTE";
  });

  el.btnChPrev.addEventListener("click", () => {
    if (!state.poweredOn) return powerOn(state.channelIndex);
    tuneDecade(channels[(state.channelIndex - 1 + channels.length) % channels.length].id, true);
  });
  el.btnChNext.addEventListener("click", () => {
    if (!state.poweredOn) return powerOn(state.channelIndex);
    tuneDecade(channels[(state.channelIndex + 1) % channels.length].id, true);
  });
  el.btnPrevTape.addEventListener("click", () => {
    if (!state.poweredOn) return powerOn(state.channelIndex);
    tuneBroadcast(state.channelIndex, state.broadcastIndex - 1, 0, true);
  });
  el.btnNextTape.addEventListener("click", () => {
    if (!state.poweredOn) return powerOn(state.channelIndex);
    if (state.activeBlock && state.activeBlock.items.length > 1) {
      state.activeBlock.pos = (state.activeBlock.pos + 1) % state.activeBlock.items.length;
      const nxt = state.activeBlock.items[state.activeBlock.pos];
      tuneBroadcast(nxt.chIdx, nxt.brIdx, 0, true);
      showToast(`${state.activeBlock.name.toUpperCase()} (${state.activeBlock.pos + 1}/${state.activeBlock.items.length})`);
      return;
    }
    tuneBroadcast(state.channelIndex, state.broadcastIndex + 1, 0, true);
  });
  el.btnSyncLive.addEventListener("click", () => {
    if (!state.poweredOn) return powerOn(state.channelIndex);
    const slot = getLiveBroadcastSlot(currentChannel());
    tuneBroadcast(state.channelIndex, slot.index, slot.startSec, false);
    showToast("SYNCED TO LIVE CLOCK");
  });
  el.btnFromStart.addEventListener("click", () => {
    if (!state.poweredOn) return powerOn(state.channelIndex);
    tuneBroadcast(state.channelIndex, state.broadcastIndex, 0, false);
    showToast("RESTARTED TAPE");
  });
  el.btnAutoflip.addEventListener("click", cycleAutoFlip);
  el.btnInfoCard.addEventListener("click", () => {
    audio.playBeep();
    showTriviaCard();
  });
  el.btnCloseTrivia.addEventListener("click", () => el.triviaCard.classList.remove("visible"));

  // VCR Deck
  el.btnPlayPause.addEventListener("click", () => {
    if (!state.poweredOn) return;
    if (state.activeEngine !== "direct") {
      showToast("USE CONTROLS ON VIDEO");
      return;
    }
    audio.unlock();
    if (el.video.paused) {
      el.video.muted = state.muted;
      el.video.volume = state.volume;
      el.video.play().catch(() => showToast("CLICK SCREEN TO PLAY"));
    } else {
      el.video.pause();
    }
  });
  // Always keep VCR play/pause button synced to actual <video> state
  el.video.addEventListener("play", () => {
    el.btnPlayPause.textContent = "❚❚";
  });
  el.video.addEventListener("pause", () => {
    el.btnPlayPause.textContent = "▶";
  });
  el.btnRew30.addEventListener("click", () => {
    if (!state.poweredOn || state.activeEngine !== "direct") return;
    audio.playBeep();
    el.video.currentTime = Math.max(0, (el.video.currentTime || 0) - 30);
    showToast("« -30s");
  });
  el.btnFwd30.addEventListener("click", () => {
    if (!state.poweredOn || state.activeEngine !== "direct") return;
    audio.playBeep();
    el.video.currentTime = Math.min(el.video.duration || 99999, (el.video.currentTime || 0) + 30);
    showToast("+30s »");
  });
  el.vcrSeek.addEventListener("input", () => { state.seeking = true; });
  el.vcrSeek.addEventListener("change", () => {
    if (state.activeEngine === "direct" && el.video.duration) {
      el.video.currentTime = (Number(el.vcrSeek.value) / 100) * el.video.duration;
    }
    state.seeking = false;
  });
  el.btnBookmark.addEventListener("click", saveBookmark);
  el.btnShare.addEventListener("click", copyShareLink);

  el.video.addEventListener("timeupdate", () => {
    const cur = el.video.currentTime || 0;
    const dur = el.video.duration || currentBroadcast().durationSec || 0;
    el.vcrTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    if (!state.seeking && dur > 0) el.vcrSeek.value = String((cur / dur) * 100);
  });

  el.btnMute.addEventListener("click", toggleMute);
  el.volumeSlider.addEventListener("input", (e) => setVolume(Number(e.target.value)));

  // FX & Service Menu
  el.btnFxCrt.addEventListener("click", () => {
    audio.playBeep();
    state.crtFx = !state.crtFx;
    el.body.classList.toggle("crt-enabled", state.crtFx);
    el.btnFxCrt.classList.toggle("active", state.crtFx);
    showToast(state.crtFx ? "CRT FX ON" : "CRT FX OFF");
  });
  el.btnFxVhs.addEventListener("click", () => {
    audio.playBeep();
    state.vhsFx = !state.vhsFx;
    el.body.classList.toggle("vhs-enabled", state.vhsFx);
    el.btnFxVhs.classList.toggle("active", state.vhsFx);
    showToast(state.vhsFx ? "VHS TRACKING ON" : "VHS TRACKING OFF");
  });
  el.btnFxSfx.addEventListener("click", () => {
    state.sfxOn = !state.sfxOn;
    audio.enabled = state.sfxOn;
    el.btnFxSfx.classList.toggle("active", state.sfxOn);
    showToast(state.sfxOn ? "TV SFX ON" : "TV SFX OFF");
  });
  el.btnFxHum.addEventListener("click", () => {
    audio.playBeep();
    state.humOn = !state.humOn;
    audio.setHumEnabled(state.humOn);
    el.btnFxHum.classList.toggle("active", state.humOn);
    showToast(state.humOn ? "TUBE HUM ON" : "TUBE HUM OFF");
  });

  el.btnServiceMenu?.addEventListener("click", () => {
    audio.playBeep();
    el.serviceModal.hidden = false;
  });
  el.btnCloseService.addEventListener("click", () => (el.serviceModal.hidden = true));
  el.serviceModal.addEventListener("click", (e) => {
    if (e.target === el.serviceModal) el.serviceModal.hidden = true;
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playBeep();
      state.picture = { ...PICTURE_PRESETS[btn.dataset.preset] };
      applyPictureSettings();
      showToast(`PRESET: ${btn.textContent}`);
    });
  });

  [
    [el.fxBrightness, "brightness"],
    [el.fxContrast, "contrast"],
    [el.fxSaturation, "saturation"],
    [el.fxScanlines, "scanlines"],
    [el.fxBlur, "blur"],
    [el.fxSepia, "sepia"]
  ].forEach(([input, key]) => {
    input.addEventListener("input", () => {
      state.picture[key] = Number(input.value);
      applyPictureSettings();
    });
  });

  el.btnGuide.addEventListener("click", () => openGuide("onnow"));
  el.btnCloseGuide.addEventListener("click", () => (el.guideModal.hidden = true));
  el.guideModal.addEventListener("click", (e) => {
    if (e.target === el.guideModal) el.guideModal.hidden = true;
  });

  el.btnFullscreen.addEventListener("click", () => {
    audio.playBeep();
    if (!document.fullscreenElement) el.screen.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  // Slow-tape recovery pill (>8s buffering)
  let slowTapeTimer = null;
  const clearSlowTape = () => {
    clearTimeout(slowTapeTimer);
    if (el.bufferingBadge) el.bufferingBadge.hidden = true;
    if (el.slowTapePill) el.slowTapePill.hidden = true;
  };
  const armSlowTape = () => {
    if (!state.poweredOn || state.activeEngine !== "direct") return;
    if (el.bufferingBadge) el.bufferingBadge.hidden = false;
    clearTimeout(slowTapeTimer);
    slowTapeTimer = setTimeout(() => {
      if (state.poweredOn && state.activeEngine === "direct" && el.bufferingBadge && !el.bufferingBadge.hidden) {
        if (el.slowTapePill) el.slowTapePill.hidden = false;
      }
    }, 8000);
  };
  el.video.addEventListener("waiting", armSlowTape);
  el.video.addEventListener("stalled", armSlowTape);
  el.video.addEventListener("playing", clearSlowTape);
  el.video.addEventListener("canplay", clearSlowTape);
  el.btnSlowNext?.addEventListener("click", () => {
    clearSlowTape();
    el.btnNextTape.click();
  });
  el.btnSlowFast?.addEventListener("click", () => {
    clearSlowTape();
    if (!state.fastStartOn && el.btnFxFastStart) el.btnFxFastStart.click();
    tuneBroadcast(state.channelIndex, state.broadcastIndex, 0, false);
  });

  // Click-outside-to-close floating remote drawer
  document.addEventListener("click", (e) => {
    if (!el.body.classList.contains("remote-open")) return;
    if (el.remotePanel?.contains(e.target) || el.btnRemoteToggle?.contains(e.target)) return;
    toggleRemote(false);
  });

  // Couch Mode & Fullscreen idle auto-hide (3s)
  let idleTimer = null;
  const resetCouchIdle = () => {
    el.body.classList.remove("couch-idle");
    clearTimeout(idleTimer);
    if (state.couchMode || document.fullscreenElement) {
      idleTimer = setTimeout(() => el.body.classList.add("couch-idle"), 3000);
    }
  };
  ["mousemove", "mousedown", "keydown", "touchstart"].forEach((evt) => {
    document.addEventListener(evt, resetCouchIdle, { passive: true });
  });
  el.video.addEventListener("dblclick", () => {
    if (!document.fullscreenElement) el.screen.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  el.btnCloseShortcuts?.addEventListener("click", () => (el.shortcutsModal.hidden = true));
  el.shortcutsModal?.addEventListener("click", (e) => {
    if (e.target === el.shortcutsModal) el.shortcutsModal.hidden = true;
  });

  function playVintageAdBreak(thenCallback, remaining = 1) {
    const dec = currentChannel().decadeGroup || "90s";
    const pool = (window.MUSICVISION_COMMERCIALS && window.MUSICVISION_COMMERCIALS[dec]) || [];
    if (!pool.length || remaining <= 0) {
      thenCallback?.();
      return;
    }
    const clip = pool[Math.floor(Math.random() * pool.length)];
    showToast(`AD BREAK: ${clip.title}`);
    el.tuningBadge.classList.remove("visible");
    el.body.classList.remove("mode-embed");
    el.video.src = clip.url;
    el.video.muted = state.muted;
    el.video.volume = state.muted ? 0 : state.volume;
    const finish = () => {
      el.video.removeEventListener("ended", finish);
      el.video.removeEventListener("error", finish);
      if (remaining > 1) playVintageAdBreak(thenCallback, remaining - 1);
      else thenCallback?.();
    };
    el.video.addEventListener("ended", finish, { once: true });
    el.video.addEventListener("error", finish, { once: true });
    el.video.play().catch(finish);
  }

  el.btnPlayBumper?.addEventListener("click", () => {
    el.serviceModal.hidden = true;
    if (!state.poweredOn) {
      state.poweredOn = true;
      el.powerOverlay.classList.add("hidden");
    }
    playVintageAdBreak(() => tuneBroadcast(state.channelIndex, state.broadcastIndex, 0, false), 2);
  });

  el.video.addEventListener("ended", () => {
    if (!state.poweredOn) return;
    if (state.bumpersOn) {
      playVintageAdBreak(() => tuneBroadcast(state.channelIndex, state.broadcastIndex + 1, 0, true), 2);
    } else {
      tuneBroadcast(state.channelIndex, state.broadcastIndex + 1, 0, true);
    }
  });

  el.video.addEventListener("click", () => {
    if (!state.poweredOn || state.activeEngine !== "direct") return;
    // Don't fight native controls when enabled (e.g. during cast fallback)
    if (el.video.controls) return;
    audio.unlock();
    if (el.video.paused) {
      el.video.muted = state.muted;
      el.video.volume = state.volume;
      el.video.play().catch(() => {});
      showToast("PLAYING");
    } else {
      el.video.pause();
      showToast("PAUSED");
    }
  });

  // Keyboard shortcuts + 2-digit direct year channel keypad (e.g. 81, 94, 02)
  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    if (/^[0-9]$/.test(e.key)) {
      state.keypadBuffer += e.key;
      clearTimeout(state.keypadTimer);
      if (state.keypadBuffer.length === 1) {
        el.osdChannel.textContent = `CH ${state.keypadBuffer}_`;
        el.osdTop.classList.add("visible");
        state.keypadTimer = setTimeout(() => { state.keypadBuffer = ""; }, 1600);
      } else {
        const num = state.keypadBuffer.slice(-2);
        state.keypadBuffer = "";
        const match = channels.find((c) => c.number === num);
        if (match) {
          tuneDecade(match.id, true);
        } else {
          showToast(`NO CHANNEL ${num}`);
        }
      }
      return;
    }
    switch (e.key.toLowerCase()) {
      case "l": el.btnLastCh.click(); break;
      case "arrowup":
      case "k": e.preventDefault(); el.btnChNext.click(); break;
      case "arrowdown":
      case "j": e.preventDefault(); el.btnChPrev.click(); break;
      case "n": el.btnNextTape.click(); break;
      case "s": surfRandom(); break;
      case "b": saveBookmark(); break;
      case "i": showTriviaCard(); break;
      case "t": el.btnTheater.click(); break;
      case "r": toggleRemote(); break;
      case "x": toggleCouch(); break;
      case "m": toggleMute(); break;
      case "g": el.guideModal.hidden ? openGuide("onnow") : (el.guideModal.hidden = true); break;
      case "c": el.btnFxCrt.click(); break;
      case "f": el.btnFullscreen.click(); break;
      case "?":
        if (el.shortcutsModal) el.shortcutsModal.hidden = !el.shortcutsModal.hidden;
        break;
      case " ":
        if (state.poweredOn && state.activeEngine === "direct") {
          e.preventDefault();
          el.btnPlayPause.click();
        }
        break;
      case "escape":
        el.guideModal.hidden = true;
        el.serviceModal.hidden = true;
        if (el.shortcutsModal) el.shortcutsModal.hidden = true;
        if (el.tutorialModal) el.tutorialModal.hidden = true;
        if (el.reportModal) el.reportModal.hidden = true;
        if (el.updatesModal) el.updatesModal.hidden = true;
        if (el.body.classList.contains("remote-open")) toggleRemote(false);
        el.triviaCard.classList.remove("visible");
        break;
    }
  });

  // Check URL deep link & Watch Party Live-Sync (?ch=...&id=<archiveId>&t=...&sync=<unix>)
  const params = new URLSearchParams(window.location.search);
  const hasDeepLink = params.has("ch") || params.has("id");
  if (hasDeepLink) {
    const chIdx = Math.max(0, channels.findIndex((c) => c.id === params.get("ch")));
    const ch = channels[chIdx];
    const targetId = params.get("id");
    let brIdx = 0;
    if (targetId) {
      const foundIdx = ch.broadcasts.findIndex((b) => b.id === targetId);
      brIdx = foundIdx !== -1 ? foundIdx : 0;
    } else {
      brIdx = Math.max(0, parseInt(params.get("tape") || "0", 10) || 0);
    }
    state.channelIndex = chIdx;
    const baseT = Math.max(0, parseInt(params.get("t") || "0", 10) || 0);
    const syncEpoch = parseInt(params.get("sync") || "0", 10) || 0;
    const syncBase = syncEpoch > 0 ? { baseT, epoch: syncEpoch } : null;
    if (syncBase) {
      setTimeout(() => showToast("WATCH PARTY SYNC READY"), 900);
    }
    state.pendingDeepLink = { chIdx, brIdx, t: baseT, syncBase };
  }

  // Mobile touch swipe left/right on CRT screen to flip channels
  let touchStartX = 0;
  el.screen.addEventListener("touchstart", (e) => {
    touchStartX = e.touches?.[0]?.clientX || 0;
  }, { passive: true });
  el.screen.addEventListener("touchend", (e) => {
    if (!state.poweredOn) return;
    const endX = e.changedTouches?.[0]?.clientX || 0;
    const dx = endX - touchStartX;
    if (Math.abs(dx) > 65) {
      if (dx < 0) el.btnChNext.click();
      else el.btnChPrev.click();
    }
  }, { passive: true });

  // Build GitHub issue URL & text live so popup blockers never catch the link
  const buildReportData = () => {
    const type = el.reportType?.value || "bug";
    const typeLabels = {
      "wrong-decade": "Wrong Decade/Year",
      "off-topic": "Off-Topic / Non-MTV",
      "broken-tape": "Broken / Offline Tape",
      "bug": "General Bug / UI"
    };
    const ch = currentChannel();
    const br = currentBroadcast();
    const details = (el.reportDetails?.value || "").trim() || "(no additional notes)";
    const title = `[${typeLabels[type] || "Issue"}] ${ch.label}: ${br.title}`.slice(0, 120);
    const body = [
      `**Type:** ${typeLabels[type] || type}`,
      `**Channel:** ${ch.label} (${ch.year})`,
      `**Broadcast:** ${br.title}`,
      `**Broadcast ID:** \`${br.id}\``,
      `**Notes:** ${details}`,
      "",
      "_Submitted via MusicVision in-app reporter (no personal data collected)._"
    ].join("\n");
    const ghUrl = `https://github.com/Bluehawk89/MusicVision/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    return { title, body, ghUrl };
  };

  const syncReportLink = () => {
    if (el.reportSubmitLink) el.reportSubmitLink.href = buildReportData().ghUrl;
  };

  // Report an Issue modal -> real <a target="_blank"> link + Copy button
  const openReportModal = () => {
    audio.playBeep();
    if (el.serviceModal) el.serviceModal.hidden = true;
    const ch = currentChannel();
    const br = currentBroadcast();
    if (el.reportContext) {
      el.reportContext.value = `${ch.label} (${ch.year}) — ${br.title} [id: ${br.id}]`;
    }
    if (el.reportDetails) el.reportDetails.value = "";
    syncReportLink();
    if (el.reportModal) el.reportModal.hidden = false;
  };
  el.reportType?.addEventListener("change", syncReportLink);
  el.reportDetails?.addEventListener("input", syncReportLink);
  el.reportSubmitLink?.addEventListener("click", () => {
    syncReportLink();
    setTimeout(() => { if (el.reportModal) el.reportModal.hidden = true; }, 120);
    showToast("OPENED GITHUB TICKET ↗");
  });
  el.btnCopyReport?.addEventListener("click", async () => {
    const { title, body } = buildReportData();
    try {
      await navigator.clipboard.writeText(`${title}\n\n${body}`);
      showToast("REPORT COPIED!");
    } catch (_) {
      prompt("Copy this report:", `${title}\n\n${body}`);
    }
  });
  // Live Retro Radio + CRT Oscilloscope Visualizer
  let radioRaf = null;
  function stopRadioMode() {
    if (el.radioAudio) {
      el.radioAudio.pause();
      el.radioAudio.removeAttribute("src");
    }
    if (el.radioOverlay) el.radioOverlay.hidden = true;
    if (radioRaf) {
      cancelAnimationFrame(radioRaf);
      radioRaf = null;
    }
  }
  function drawRadioViz() {
    if (!el.radioCanvas || el.radioOverlay.hidden) return;
    const ctx = el.radioCanvas.getContext("2d");
    const w = el.radioCanvas.width;
    const h = el.radioCanvas.height;
    ctx.fillStyle = "rgba(4, 10, 18, 0.28)";
    ctx.fillRect(0, 0, w, h);
    const t = performance.now() * 0.0028;
    // Glowing CRT sine oscilloscope
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#5aff8f";
    ctx.shadowColor = "#5aff8f";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = h / 2
        + Math.sin(x * 0.018 + t * 2.1) * 44
        + Math.sin(x * 0.045 - t * 1.4) * 22;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Secondary cyan harmonic trace
    ctx.strokeStyle = "#00f0ff";
    ctx.shadowColor = "#00f0ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const y = h / 2 + Math.cos(x * 0.025 + t * 1.7) * 32;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    radioRaf = requestAnimationFrame(drawRadioViz);
  }
  function startRadioMode(station) {
    state.poweredOn = true;
    el.powerOverlay.classList.add("hidden");
    el.ledPwr.classList.add("on");
    try { el.video.pause(); } catch (_) {}
    if (el.radioName) el.radioName.textContent = station.name;
    if (el.radioSub) el.radioSub.textContent = station.sub;
    if (el.radioOverlay) el.radioOverlay.hidden = false;
    if (el.radioAudio) {
      el.radioAudio.src = station.url;
      el.radioAudio.volume = state.muted ? 0 : state.volume;
      el.radioAudio.play().catch(() => showToast("CLICK TO PLAY RADIO"));
    }
    drawRadioViz();
    showToast(`RADIO: ${station.name.toUpperCase()}`);
  }
  el.btnStopRadio?.addEventListener("click", () => {
    stopRadioMode();
    tuneBroadcast(state.channelIndex, state.broadcastIndex, 0, false);
  });

  // Always exit radio mode when switching back to a TV channel
  const origTuneBroadcast = tuneBroadcast;
  el.btnReportVcr?.addEventListener("click", openReportModal);
  el.btnReportRemote?.addEventListener("click", openReportModal);
  el.btnReportSettings?.addEventListener("click", openReportModal);
  el.btnCloseReport?.addEventListener("click", () => { if (el.reportModal) el.reportModal.hidden = true; });
  el.reportModal?.addEventListener("click", (e) => { if (e.target === el.reportModal) el.reportModal.hidden = true; });
  el.reportForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    syncReportLink();
  });

  // Anonymous "What's Fixed" Update Notes modal
  const updates = window.MUSICVISION_UPDATES;
  const populateUpdates = () => {
    if (!updates || !el.updatesList) return;
    if (el.updatesSub) {
      el.updatesSub.textContent = `v${updates.version} • ${updates.date} — ${updates.headline}`;
    }
    el.updatesList.innerHTML = "";
    (updates.notes || []).forEach((n) => {
      const li = document.createElement("li");
      li.textContent = n;
      el.updatesList.appendChild(li);
    });
  };
  const closeUpdates = () => {
    if (el.updatesModal) el.updatesModal.hidden = true;
    if (updates?.version) {
      try { localStorage.setItem(STORAGE_KEYS.lastSeenUpdate, updates.version); } catch (_) {}
    }
  };
  el.btnCloseUpdates?.addEventListener("click", closeUpdates);
  el.btnUpdatesGotIt?.addEventListener("click", closeUpdates);
  el.updatesModal?.addEventListener("click", (e) => { if (e.target === el.updatesModal) closeUpdates(); });
  el.btnShowUpdates?.addEventListener("click", () => {
    audio.playBeep();
    if (el.serviceModal) el.serviceModal.hidden = true;
    populateUpdates();
    if (el.updatesModal) el.updatesModal.hidden = false;
  });

  // First-visit tutorial modal (shows once, always reopenable in Settings)
  const closeTutorial = () => {
    if (el.tutorialModal) el.tutorialModal.hidden = true;
    try { localStorage.setItem(STORAGE_KEYS.tutorialSeen, "1"); } catch (_) {}
  };
  el.btnCloseTutorial?.addEventListener("click", closeTutorial);
  el.btnTutorialGotIt?.addEventListener("click", closeTutorial);
  el.tutorialModal?.addEventListener("click", (e) => {
    if (e.target === el.tutorialModal) closeTutorial();
  });
  el.btnShowTutorial?.addEventListener("click", () => {
    audio.playBeep();
    el.serviceModal.hidden = true;
    if (el.tutorialModal) el.tutorialModal.hidden = false;
  });

  // Ensure radio overlay closes on any channel tune click
  document.querySelectorAll("[data-decade], #btn-ch-prev, #btn-ch-next, #btn-surf, #btn-next-tape, #btn-prev-tape, #cbox-ch-prev, #cbox-ch-next").forEach((b) => {
    b.addEventListener("click", stopRadioMode);
  });

  // Restore saved visual preferences on startup
  if (el.btnFxDateStamp) {
    el.btnFxDateStamp.textContent = state.dateStampOn ? "VHS STAMP: ON" : "VHS STAMP";
    el.btnFxDateStamp.classList.toggle("active", state.dateStampOn);
  }
  if (el.btnFxFastStart) {
    el.btnFxFastStart.textContent = state.fastStartOn ? "FAST START: ON" : "FAST START";
    el.btnFxFastStart.classList.toggle("active", state.fastStartOn);
  }

  // Persist preference changes
  el.volumeSlider.addEventListener("change", savePrefs);
  el.btnFxCrt.addEventListener("click", savePrefs);
  el.btnFxVhs.addEventListener("click", savePrefs);
  el.btnFxFlicker?.addEventListener("click", savePrefs);
  el.btnFxBumpers?.addEventListener("click", savePrefs);
  el.btnFxTicker?.addEventListener("click", savePrefs);
  el.cboxTicker?.addEventListener("click", savePrefs);

  // Ensure radio overlay closes on any channel tune click
  document.querySelectorAll("[data-decade], #btn-ch-prev, #btn-ch-next, #btn-surf, #btn-next-tape, #btn-prev-tape, #cbox-ch-prev, #cbox-ch-next").forEach((b) => {
    b.addEventListener("click", stopRadioMode);
  });

  // Restore saved visual preferences on startup
  el.body.classList.toggle("crt-enabled", state.crtFx);
  el.btnFxCrt.classList.toggle("active", state.crtFx);
  el.body.classList.toggle("vhs-enabled", state.vhsFx);
  el.btnFxVhs.classList.toggle("active", state.vhsFx);
  el.body.classList.toggle("flicker-enabled", state.flickerFx);
  if (el.btnFxFlicker) {
    el.btnFxFlicker.textContent = state.flickerFx ? "FLICKER: ON" : "FLICKER: OFF";
    el.btnFxFlicker.classList.toggle("active", state.flickerFx);
  }
  if (el.btnFxBumpers) {
    el.btnFxBumpers.textContent = state.bumpersOn ? "BUMPERS: ON" : "BUMPERS: OFF";
    el.btnFxBumpers.classList.toggle("active", state.bumpersOn);
  }
  el.volumeSlider.value = String(Math.round(state.volume * 100));
  el.volReadout.textContent = `${Math.round(state.volume * 100)}%`;

  // Initialize (shuffle playlists for fresh live-TV feel, except when joining a Watch Party link)
  if (!state.pendingDeepLink) shuffleAllPlaylists();
  applySkin();
  applyPictureSettings();
  applyTheme();
  updateReadouts();
  updateClock();
  refreshResumeButton();
  setInterval(updateClock, 15000);

  // Register lightweight PWA service worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Auto-connect to live Watch Party room: wss:// relay if configured, else zero-setup PeerJS P2P
  const roomParam = params.get("room");
  const partyParam = params.get("party");
  if (roomParam && getSyncUrl()) {
    syncRoom = roomParam;
    setTimeout(() => connectSyncRoom(roomParam), 600);
  } else if (partyParam) {
    setTimeout(() => joinPeerParty(partyParam), 600);
  }

  // Load 24-hour cached health status; only re-scan Archive.org if stale (>24h)
  const cachedHealth = loadJSON(STORAGE_KEYS.healthCache, null);
  const TWENTY_FOUR_H = 24 * 60 * 60 * 1000;
  if (cachedHealth && Array.isArray(cachedHealth.entries) && Date.now() - (cachedHealth.ts || 0) < TWENTY_FOUR_H) {
    cachedHealth.entries.forEach(([k, v]) => state.healthMap.set(k, v));
  } else {
    setTimeout(() => runArchiveRescan(true), 1200);
  }

  // Show one-time welcome tutorial on first visit (skip if joining a Watch Party link)
  if (!state.pendingDeepLink && !localStorage.getItem(STORAGE_KEYS.tutorialSeen) && el.tutorialModal) {
    setTimeout(() => { el.tutorialModal.hidden = false; }, 350);
    // Avoid double-popping update notes on a user's very first visit
    if (updates?.version) {
      try { localStorage.setItem(STORAGE_KEYS.lastSeenUpdate, updates.version); } catch (_) {}
    }
  } else if (
    !state.pendingDeepLink &&
    updates?.version &&
    localStorage.getItem(STORAGE_KEYS.lastSeenUpdate) !== updates.version &&
    el.updatesModal
  ) {
    populateUpdates();
    setTimeout(() => { el.updatesModal.hidden = false; }, 450);
  }
})();
