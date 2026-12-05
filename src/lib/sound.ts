"use client";
/**
 * Site sound: short UI effects and an optional ambient pad, all synthesised with the Web Audio API.
 * No audio files are downloaded.
 *
 * - Both are ON by default; visitors can switch either off with the speaker / music buttons in the
 *   dock, and that choice is remembered in localStorage.
 * - Browsers only allow audio after a click or key press, so the AudioContext is created lazily and
 *   resumed on the first gesture: the music (and any sound) starts on the visitor's first click or key.
 * - Each effect is throttled so a burst of hovers can't turn into noise.
 *
 * Use:  sfx("tick")   ·   toggleSfx() / toggleMusic()   ·   useSoundState() for UI.
 */

export type Sfx =
  | "tick" | "pop" | "thock" | "shing" | "open" | "close"
  | "chime" | "twinkle" | "hum" | "wobble" | "boop" | "surprise"
  | "key" | "enter" | "whoosh" | "win" | "lose" | "draw" | "error" | "boot";

type State = { sfx: boolean; music: boolean };
const KEY = "td-sound";

// Both on by default; a visitor who switches one off keeps it off (saved in localStorage).
let state: State = { sfx: true, music: true };
let loaded = false;
const listeners = new Set<() => void>();

let ctx: AudioContext | null = null;
let master: GainNode, sfxBus: GainNode, musicBus: GainNode;
let noise: AudioBuffer | null = null;
const lastPlayed: Partial<Record<Sfx, number>> = {};

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch {}
  // Unlock audio on the first gesture (needed for music that was left on from an earlier visit).
  const unlock = () => { if (state.sfx || state.music) ensure(); };
  window.addEventListener("pointerdown", unlock, { once: true, capture: true });
  window.addEventListener("keydown", unlock, { once: true, capture: true });
  // Pause everything in background tabs.
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (state.sfx || state.music) ctx.resume();
  });
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach((l) => l());
}

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.35; sfxBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
    // One second of white noise, reused by every noisy effect.
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended" && !document.hidden) ctx.resume();
  if (state.music) startMusic();
  return ctx;
}

/* ---------------------------------------------------------------- building blocks */

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function tone(freq: number, { type = "sine" as OscillatorType, at = 0, peak = 0.3, attack = 0.004, decay = 0.12, to }: { type?: OscillatorType; at?: number; peak?: number; attack?: number; decay?: number; to?: number } = {}) {
  const c = ctx!, t = c.currentTime + at;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
  env(g, t, peak, attack, decay);
  o.connect(g).connect(sfxBus);
  o.start(t); o.stop(t + attack + decay + 0.05);
  return o;
}

function hiss({ at = 0, peak = 0.2, attack = 0.002, decay = 0.05, filter = "highpass" as BiquadFilterType, freq = 2000, to, q = 0.7 }: { at?: number; peak?: number; attack?: number; decay?: number; filter?: BiquadFilterType; freq?: number; to?: number; q?: number } = {}) {
  const c = ctx!, t = c.currentTime + at;
  const s = c.createBufferSource(); s.buffer = noise;
  const f = c.createBiquadFilter(); f.type = filter; f.Q.value = q;
  f.frequency.setValueAtTime(freq, t);
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
  const g = c.createGain(); env(g, t, peak, attack, decay);
  s.connect(f).connect(g).connect(sfxBus);
  s.start(t, Math.random() * 0.5); s.stop(t + attack + decay + 0.05);
}

/* ---------------------------------------------------------------- the effects */

const MIN_GAP: Partial<Record<Sfx, number>> = { tick: 60, pop: 70, shing: 900, key: 25 };

const SOUNDS: Record<Sfx, () => void> = {
  tick: () => tone(2200, { type: "triangle", peak: 0.08, decay: 0.03 }),
  pop: () => tone(520, { peak: 0.14, decay: 0.07, to: 880 }),
  thock: () => { tone(150, { peak: 0.22, decay: 0.07, to: 90 }); hiss({ peak: 0.06, decay: 0.03, filter: "lowpass", freq: 1800 }); },
  // Metallic: inharmonic partials with a quick strike and a ringing tail, like brushed steel.
  shing: () => [1240, 1867, 2731, 3512, 4980].forEach((f, i) => tone(f, { peak: 0.05 / (i + 1) + 0.012, attack: 0.003, decay: 0.55 - i * 0.07 })),
  open: () => { tone(660, { peak: 0.1, decay: 0.06 }); tone(990, { at: 0.05, peak: 0.1, decay: 0.09 }); },
  close: () => { tone(990, { peak: 0.08, decay: 0.05 }); tone(660, { at: 0.045, peak: 0.08, decay: 0.08 }); },
  chime: () => { tone(1046, { peak: 0.14, decay: 0.5 }); tone(1568, { at: 0.07, peak: 0.1, decay: 0.6 }); },
  twinkle: () => [1760, 2349, 2794].forEach((f, i) => tone(f, { at: i * 0.06, peak: 0.07, decay: 0.25 })),
  hum: () => { const o = tone(146, { peak: 0.12, attack: 0.08, decay: 0.7 }); o.detune.setValueAtTime(0, ctx!.currentTime); o.detune.linearRampToValueAtTime(-60, ctx!.currentTime + 0.8); },
  wobble: () => {
    const c = ctx!, o = tone(420, { peak: 0.12, decay: 0.6 });
    const lfo = c.createOscillator(), lg = c.createGain();
    lfo.frequency.value = 9; lg.gain.value = 70; lfo.connect(lg).connect(o.frequency);
    lfo.start(); lfo.stop(c.currentTime + 0.7);
  },
  boop: () => tone(392, { peak: 0.16, decay: 0.12, to: 523 }),
  surprise: () => tone(330, { peak: 0.14, decay: 0.18, to: 990 }),
  key: () => { hiss({ peak: 0.09 + Math.random() * 0.04, decay: 0.018 + Math.random() * 0.01, filter: "bandpass", freq: 2600 + Math.random() * 1600, q: 1.2 }); tone(180 + Math.random() * 40, { peak: 0.05, decay: 0.02 }); },
  enter: () => { hiss({ peak: 0.12, decay: 0.03, filter: "bandpass", freq: 1500, q: 1 }); tone(120, { peak: 0.1, decay: 0.05 }); },
  whoosh: () => hiss({ peak: 0.16, attack: 0.05, decay: 0.22, filter: "bandpass", freq: 500, to: 3500, q: 1.4 }),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, { type: "triangle", at: i * 0.075, peak: 0.12, decay: 0.18 })),
  lose: () => { tone(392, { type: "triangle", peak: 0.12, decay: 0.16 }); tone(277, { type: "triangle", at: 0.13, peak: 0.12, decay: 0.3 }); },
  draw: () => { tone(523, { type: "triangle", peak: 0.1, decay: 0.12 }); tone(523, { type: "triangle", at: 0.12, peak: 0.08, decay: 0.12 }); },
  error: () => tone(110, { type: "square", peak: 0.05, decay: 0.07 }),
  boot: () => { tone(110, { type: "sawtooth", peak: 0.06, attack: 0.3, decay: 0.9, to: 440 }); hiss({ peak: 0.08, attack: 0.25, decay: 0.6, filter: "bandpass", freq: 300, to: 4000, q: 0.8 }); },
};

/** Play a UI effect if sound is on. Safe to call anywhere, any time. */
export function sfx(name: Sfx) {
  load();
  if (!state.sfx) return;
  const now = performance.now();
  if (now - (lastPlayed[name] ?? 0) < (MIN_GAP[name] ?? 40)) return;
  lastPlayed[name] = now;
  // Before the visitor has clicked or typed, the browser would refuse to start audio (and log a
  // warning), so don't even try.
  if (!ctx && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  const c = ensure();
  if (!c || c.state !== "running") return;
  try { SOUNDS[name](); } catch {}
}

/* ---------------------------------------------------------------- ambient music */

// A slow generative pad: four chords (Am9, Fmaj7, Cmaj7, G6), each voiced by detuned triangle
// pairs through a soft lowpass and a feedback delay. About 12 oscillators at a time.
const CHORDS = [
  [220.0, 261.63, 329.63, 392.0, 493.88],
  [174.61, 220.0, 261.63, 329.63, 440.0],
  [130.81, 196.0, 246.94, 329.63, 392.0],
  [196.0, 246.94, 293.66, 329.63, 392.0],
];
const BAR = 8; // seconds per chord
let musicTimer: ReturnType<typeof setTimeout> | undefined;
let musicOut: GainNode | null = null;
let chordIx = 0;

function playChord() {
  if (!ctx || !musicOut) return;
  // Background tab: the context is suspended, so wait instead of stacking up chords.
  if (ctx.state !== "running") { musicTimer = setTimeout(playChord, 1000); return; }
  const t = ctx.currentTime;
  for (const f of CHORDS[chordIx % CHORDS.length]) {
    for (const det of [-6, 6]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.value = f; o.detune.value = det;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.022, t + 3);
      g.gain.setValueAtTime(0.022, t + BAR - 1);
      g.gain.linearRampToValueAtTime(0.0001, t + BAR + 2.5);
      o.connect(g).connect(musicOut);
      o.start(t); o.stop(t + BAR + 2.6);
    }
  }
  // A quiet bell note on top, now and then.
  if (Math.random() < 0.6) {
    const notes = CHORDS[chordIx % CHORDS.length];
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = notes[Math.floor(Math.random() * notes.length)] * 4;
    const at = t + 1 + Math.random() * 4;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.018, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + 2.5);
    o.connect(g).connect(musicOut); o.start(at); o.stop(at + 2.6);
  }
  chordIx++;
  musicTimer = setTimeout(playChord, BAR * 1000);
}

function startMusic() {
  if (!ctx || musicOut) return;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1400; lp.Q.value = 0.3;
  const delay = ctx.createDelay(1); delay.delayTime.value = 0.42;
  const fb = ctx.createGain(); fb.gain.value = 0.32;
  musicOut = ctx.createGain();
  musicOut.connect(lp);
  lp.connect(musicBus); lp.connect(delay); delay.connect(fb).connect(delay); delay.connect(musicBus);
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(musicBus.gain.value, ctx.currentTime);
  musicBus.gain.linearRampToValueAtTime(1, ctx.currentTime + 2);
  playChord();
}

function stopMusic() {
  clearTimeout(musicTimer);
  if (!ctx || !musicOut) return;
  const out = musicOut;
  musicOut = null;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(musicBus.gain.value, ctx.currentTime);
  musicBus.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
  setTimeout(() => out.disconnect(), 1500);
}

/* ---------------------------------------------------------------- toggles and state */

export function getSoundState(): State { load(); return state; }

export function toggleSfx() {
  load();
  state = { ...state, sfx: !state.sfx };
  save();
  if (state.sfx) { ensure(); sfx("pop"); }
}

export function toggleMusic() {
  load();
  state = { ...state, music: !state.music };
  save();
  if (state.music) ensure();
  else stopMusic();
}

export function subscribeSound(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** Turn effects and music on or off together (the intro's sound chip). */
export function setAllSound(on: boolean) {
  load();
  const musicWas = state.music;
  state = { sfx: on, music: on };
  save();
  if (on) ensure();
  else if (musicWas) stopMusic();
}
