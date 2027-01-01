/**
 * MusicVision — Retro Broadcast Audio Engine
 * Uses generated WAV assets in assets/audio/ with automatic Web Audio synthesis fallback
 * so sound effects work cleanly even if opened directly over file://.
 */

class RetroAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.humEnabled = false;
    this.volume = 0.7;
    this.buffers = new Map();
    this.humSource = null;
    this.humGain = null;
    this.staticSource = null;
    this.staticGain = null;
    this.unlocked = false;

    this.assetMap = {
      click: "assets/audio/channel-click.wav",
      static: "assets/audio/tv-static.wav",
      hum: "assets/audio/crt-hum.wav",
      beep: "assets/audio/remote-beep.wav",
      "ident-80s": "assets/audio/ident-80s.wav",
      "ident-90s": "assets/audio/ident-90s.wav",
      "ident-2000s": "assets/audio/ident-2000s.wav"
    };
  }

  async unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch (_) {}
    }
    if (!this.unlocked) {
      this.unlocked = true;
      this.preloadAssets();
    }
  }

  async preloadAssets() {
    if (!this.ctx) return;
    await Promise.all(
      Object.entries(this.assetMap).map(async ([key, url]) => {
        if (this.buffers.has(key)) return;
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          const buf = await this.ctx.decodeAudioData(arr);
          this.buffers.set(key, buf);
        } catch (_) {
          // Graceful fallback to synthesized sounds when offline or file:// restricts fetch
        }
      })
    );
  }

  playBuffer(key, gainLevel = 0.6, loop = false) {
    if (!this.enabled || !this.ctx) return null;
    const buf = this.buffers.get(key);
    if (!buf) return null;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = loop;
    const gain = this.ctx.createGain();
    gain.gain.value = gainLevel * this.volume;
    src.connect(gain);
    gain.connect(this.ctx.destination);
    src.start();
    return { src, gain };
  }

  playClick() {
    if (!this.enabled) return;
    this.unlock();
    if (this.playBuffer("click", 0.55)) return;
    if (!this.ctx) return;
    // Synth fallback
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.08);
    gain.gain.setValueAtTime(0.35 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playBeep() {
    if (!this.enabled) return;
    this.unlock();
    if (this.playBuffer("beep", 0.28)) return;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1240, now);
    gain.gain.setValueAtTime(0.12 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playStaticBurst(durationMs = 520) {
    if (!this.enabled) return;
    this.unlock();
    this.stopStatic();
    const handle = this.playBuffer("static", 0.28, true);
    if (handle) {
      this.staticSource = handle.src;
      this.staticGain = handle.gain;
      setTimeout(() => this.stopStatic(), durationMs);
      return;
    }
    if (!this.ctx) return;
    // Synth noise fallback
    const len = Math.floor(this.ctx.sampleRate * (durationMs / 1000));
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.6;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.2 * this.volume;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start();
    this.staticSource = src;
    this.staticGain = gain;
  }

  stopStatic() {
    if (this.staticGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.staticGain.gain.setTargetAtTime(0.0001, now, 0.06);
      } catch (_) {}
    }
    if (this.staticSource) {
      const old = this.staticSource;
      setTimeout(() => {
        try { old.stop(); } catch (_) {}
      }, 180);
      this.staticSource = null;
      this.staticGain = null;
    }
  }

  playIdent(channelId) {
    if (!this.enabled) return;
    this.unlock();
    const key = `ident-${channelId}`;
    if (this.playBuffer(key, 0.34)) return;
    if (!this.ctx) return;
    // Synth chord fallback per decade
    const now = this.ctx.currentTime;
    const chords = {
      "80s": [220, 277.18, 329.63, 440],
      "90s": [110, 164.81, 220],
      "2000s": [523.25, 659.25, 783.99, 1046.5]
    };
    const freqs = chords[channelId] || chords["80s"];
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = channelId === "90s" ? "sawtooth" : channelId === "80s" ? "triangle" : "sine";
      const t = now + i * 0.04;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09 * this.volume, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  setHumEnabled(on) {
    this.humEnabled = on;
    if (on) {
      this.unlock();
      this.startHum();
    } else {
      this.stopHum();
    }
  }

  startHum() {
    if (!this.ctx || !this.humEnabled || this.humSource) return;
    const buf = this.buffers.get("hum");
    if (buf) {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.12 * this.volume;
      src.connect(gain);
      gain.connect(this.ctx.destination);
      src.start();
      this.humSource = src;
      this.humGain = gain;
      return;
    }
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 60;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.025 * this.volume;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.humSource = osc;
    this.humGain = gain;
  }

  stopHum() {
    if (this.humSource) {
      try { this.humSource.stop(); } catch (_) {}
      this.humSource = null;
      this.humGain = null;
    }
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.humGain && this.ctx) {
      this.humGain.gain.setTargetAtTime(0.12 * this.volume, this.ctx.currentTime, 0.05);
    }
  }
}

window.RetroAudioEngine = RetroAudioEngine;
