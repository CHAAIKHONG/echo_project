// All sound is synthesised here with Web Audio: generative music per story line, plus effects.
// Nothing is sampled, so there is nothing to download or license.
import { getSettings } from './store.js';
import { platform } from './platform.js';

let ctx = null;
let master;
let musicBus;
let sfxBus;
let reverb;
let noiseBuffer;
let adPlaying = false;
let wanted = null; // the music that should be playing, even before the browser allows sound
let playing = null;

const midi = (n) => 440 * 2 ** ((n - 69) / 12);

function impulse(seconds) {
  const buffer = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2.6;
  }
  return buffer;
}

function start() {
  if (ctx) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  ctx = new Ctx();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -12;
  master = ctx.createGain();
  master.connect(limiter).connect(ctx.destination);
  musicBus = ctx.createGain();
  sfxBus = ctx.createGain();
  musicBus.connect(master);
  sfxBus.connect(master);
  reverb = ctx.createConvolver();
  reverb.buffer = impulse(3.2);
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  reverb.connect(wet).connect(master);
  noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  applyVolume();
  if (wanted) audio.music(wanted);
}

function applyVolume() {
  if (!ctx) return;
  const s = getSettings();
  const now = ctx.currentTime;
  const silent = platform.settings.muteAudio || adPlaying || document.hidden;
  master.gain.setTargetAtTime(silent ? 0 : 0.9, now, 0.05);
  musicBus.gain.setTargetAtTime(s.music * 0.5, now, 0.1);
  sfxBus.gain.setTargetAtTime(s.sfx, now, 0.02);
}

// Browsers only allow sound after a tap or key press; iOS also suspends it after a phone call.
for (const type of ['pointerdown', 'touchend', 'keydown']) {
  window.addEventListener(type, () => {
    start();
    if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
  }, { passive: true });
}
document.addEventListener('visibilitychange', applyVolume);
platform.onSettings(applyVolume);

/** One enveloped oscillator note. */
function tone({ freq, to, at = 0, attack = 0.005, hold = 0, release = 0.2, gain = 0.2, type = 'sine', bus = sfxBus, send = 0, filter, detune = 0, pan = 0 }) {
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.detune.value = detune;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + attack + hold + release);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + attack);
  env.gain.setValueAtTime(gain, t + attack + hold);
  env.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
  let node = osc;
  if (filter) {
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = filter;
    node = node.connect(f);
  }
  node = node.connect(env);
  if (pan) {
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    node = node.connect(p);
  }
  node.connect(bus);
  if (send) {
    const s = ctx.createGain();
    s.gain.value = send;
    node.connect(s).connect(reverb);
  }
  osc.start(t);
  osc.stop(t + attack + hold + release + 0.05);
}

function noise({ at = 0, length = 0.1, gain = 0.2, freq = 1200, q = 0.8, type = 'bandpass', sweep, bus = sfxBus, send = 0, attack = 0.004 }) {
  const t = ctx.currentTime + at;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(freq, t);
  if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + length);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t + length);
  src.connect(f).connect(env).connect(bus);
  if (send) {
    const s = ctx.createGain();
    s.gain.value = send;
    env.connect(s).connect(reverb);
  }
  src.start(t, Math.random() * 0.8);
  src.stop(t + length + 0.05);
}

// ---- music ----
// Each mood is a slow chord loop with sparse melody notes picked from the scale.
const MOODS = {
  menu: { beat: 0.62, chords: [[45, 52, 57, 60, 64], [41, 48, 57, 60, 65], [43, 50, 55, 59, 64], [40, 47, 55, 59, 62]], scale: [69, 71, 72, 76, 79, 81], lead: 'pluck', density: 0.3, air: 0 },
  archive: { beat: 0.78, chords: [[38, 45, 53, 57, 60], [36, 43, 52, 55, 58], [34, 41, 50, 53, 57], [33, 40, 49, 52, 55]], scale: [62, 65, 69, 70, 72, 77], lead: 'pluck', density: 0.22, air: 0.012 },
  station: { beat: 0.9, chords: [[40, 47, 52, 59, 66], [36, 43, 52, 59, 62], [38, 45, 54, 57, 64], [33, 45, 52, 59, 60]], scale: [71, 74, 76, 78, 83, 86], lead: 'glass', density: 0.24, air: 0.02 },
  noir: { beat: 0.66, chords: [[36, 46, 51, 55, 62], [41, 48, 56, 60, 63], [38, 48, 53, 56, 60], [43, 47, 53, 59, 63]], scale: [60, 63, 65, 66, 67, 70, 75], lead: 'keys', density: 0.34, bass: true, air: 0.016 },
  mine: { beat: 0.92, chords: [[34, 46, 53, 58, 61], [37, 44, 53, 56, 61], [32, 44, 51, 56, 60], [30, 42, 49, 54, 58]], scale: [65, 68, 70, 73, 75, 77], lead: 'pluck', density: 0.18, air: 0.03 },
  sea: { beat: 1.0, chords: [[33, 45, 52, 55, 59], [31, 43, 50, 57, 59], [36, 43, 52, 55, 62], [35, 42, 50, 57, 61]], scale: [64, 67, 69, 71, 74, 79], lead: 'glass', density: 0.2, air: 0.028 },
  theatre: { beat: 0.5, chords: [[45, 52, 57, 60, 64], [44, 52, 56, 59, 64], [41, 48, 57, 60, 65], [40, 47, 56, 59, 62]], scale: [69, 71, 72, 74, 76, 77, 80], lead: 'keys', density: 0.42, waltz: true, air: 0 },
  snow: { beat: 0.84, chords: [[41, 48, 57, 60, 67], [38, 45, 57, 60, 65], [46, 53, 57, 62, 65], [36, 48, 55, 58, 64]], scale: [72, 74, 77, 79, 81, 84], lead: 'pluck', density: 0.26, air: 0.022 },
};

const LEADS = {
  pluck: (n, at, g) => {
    tone({ freq: midi(n), at, release: 1.6, gain: 0.07 * g, type: 'triangle', filter: 2400, bus: musicBus, send: 0.5 });
    tone({ freq: midi(n + 12), at, release: 0.5, gain: 0.018 * g, bus: musicBus, send: 0.4 });
  },
  glass: (n, at, g) => {
    tone({ freq: midi(n), at, attack: 0.02, release: 2.8, gain: 0.042 * g, bus: musicBus, send: 0.9 });
    tone({ freq: midi(n) * 2.76, at, release: 0.9, gain: 0.008 * g, bus: musicBus, send: 0.9 });
  },
  keys: (n, at, g) => {
    tone({ freq: midi(n), at, release: 1.3, gain: 0.075 * g, type: 'triangle', filter: 1500, bus: musicBus, send: 0.35 });
    tone({ freq: midi(n), at, release: 0.35, gain: 0.02 * g, type: 'square', filter: 1800, bus: musicBus, send: 0.2 });
  },
};

function playMood(name) {
  const mood = MOODS[name] || MOODS.menu;
  let beat = 0;
  let next = ctx.currentTime + 0.15;
  let melody = 2;
  const perBar = mood.waltz ? 6 : 8;
  const schedule = () => {
    while (next < ctx.currentTime + 0.6) {
      const at = Math.max(0, next - ctx.currentTime);
      const bar = Math.floor(beat / perBar);
      const chord = mood.chords[bar % mood.chords.length];
      const step = beat % perBar;
      if (step === 0) {
        const length = perBar * mood.beat;
        chord.forEach((n, i) => {
          for (const d of [-6, 6]) {
            tone({ freq: midi(n), at, attack: length * 0.32, hold: length * 0.3, release: length * 0.75, gain: i ? 0.017 : 0.03, type: 'sawtooth', detune: d, filter: 420 + i * 130, bus: musicBus, send: 0.35, pan: (i % 2 ? 1 : -1) * 0.3 });
          }
        });
        if (mood.air) noise({ at, length: length * 1.1, attack: length * 0.5, gain: mood.air, freq: 420, sweep: 900, q: 0.5, bus: musicBus });
      }
      if (mood.bass && step % 2 === 0) {
        const n = [chord[0], chord[0] + 7, chord[0] + 12, chord[0] + 10][step / 2];
        tone({ freq: midi(n), at, release: 0.5, gain: 0.1, type: 'triangle', filter: 500, bus: musicBus });
        noise({ at: at + mood.beat * 0.66, length: 0.06, gain: 0.012, freq: 7000, type: 'highpass', bus: musicBus });
      }
      if (mood.waltz && step % 3 !== 0) tone({ freq: midi(chord[2 + (step % 2)]), at, release: 0.35, gain: 0.03, type: 'triangle', bus: musicBus, send: 0.3 });
      if (Math.random() < mood.density) {
        melody = Math.max(0, Math.min(mood.scale.length - 1, melody + Math.floor(Math.random() * 5) - 2));
        LEADS[mood.lead](mood.scale[melody], at, 0.7 + Math.random() * 0.4);
        if (Math.random() < 0.28) LEADS[mood.lead](mood.scale[Math.max(0, melody - 2)], at + mood.beat * 0.5, 0.55);
      }
      beat++;
      next += mood.beat;
    }
    // after the tab slept, skip ahead instead of rushing through the missed beats
    if (next < ctx.currentTime) next = ctx.currentTime + 0.1;
  };
  schedule();
  return { name, timer: setInterval(schedule, 200) };
}

export const audio = {
  music(name) {
    wanted = name;
    if (!ctx || playing?.name === name) return;
    if (playing) clearInterval(playing.timer);
    playing = name ? playMood(name) : null;
  },
  refresh: applyVolume,
  setAd(on) { adPlaying = on; applyVolume(); },
  play(name, arg) {
    if (!ctx || ctx.state !== 'running') return;
    SFX[name]?.(arg);
  },
};

const chime = (notes, gap, gain = 0.12) => notes.forEach((n, i) => tone({ freq: midi(n), at: i * gap, release: 0.9, gain, type: 'triangle', send: 0.6 }));

const SFX = {
  click: () => { noise({ length: 0.03, gain: 0.12, freq: 2600 }); tone({ freq: 900, to: 500, release: 0.04, gain: 0.05 }); },
  step(kit) {
    const f = kit === 'station' ? 1500 : kit === 'noir' ? 1100 : kit === 'mine' ? 760 : 480;
    noise({ length: 0.08, gain: 0.05 + Math.random() * 0.02, freq: f * (0.85 + Math.random() * 0.3), q: 1.2, send: 0.12 });
    tone({ freq: kit === 'station' ? 170 : 95, to: 60, release: 0.07, gain: 0.08 });
  },
  paper: () => { noise({ length: 0.2, gain: 0.14, freq: 2200, sweep: 5200, q: 0.7 }); noise({ at: 0.09, length: 0.12, gain: 0.08, freq: 4200, sweep: 2600 }); },
  lens: () => { tone({ freq: 520, to: 1300, release: 0.16, gain: 0.09, type: 'triangle', send: 0.5 }); noise({ length: 0.12, gain: 0.05, freq: 5200 }); },
  dial: () => { noise({ length: 0.025, gain: 0.16, freq: 3400, q: 2 }); },
  wrong: () => { tone({ freq: 150, to: 92, hold: 0.14, release: 0.3, gain: 0.22, type: 'sawtooth', filter: 700 }); tone({ freq: 157, to: 95, hold: 0.14, release: 0.3, gain: 0.18, type: 'square', filter: 500 }); },
  unlock: () => { noise({ length: 0.05, gain: 0.3, freq: 1700 }); tone({ freq: 210, to: 120, release: 0.12, gain: 0.25, type: 'square', filter: 900 }); chime([69, 76, 81, 85], 0.09); },
  door(kit) { noise({ at: 0.25, length: 1.1, attack: 0.2, gain: 0.16, freq: kit === 'station' ? 900 : 260, sweep: kit === 'station' ? 260 : 420, q: 0.6, send: 0.3 }); tone({ freq: 62, at: 1.2, to: 40, release: 0.35, gain: 0.3, send: 0.3 }); },
  ping: () => { tone({ freq: 1046, release: 0.5, gain: 0.12, send: 0.7 }); tone({ freq: 1568, at: 0.1, release: 0.6, gain: 0.08, send: 0.7 }); },
  message: () => { tone({ freq: 740, release: 0.09, gain: 0.1 }); tone({ freq: 988, at: 0.07, release: 0.14, gain: 0.08 }); },
  hint: () => chime([64, 71, 76], 0.12, 0.09),
  echo: () => { chime([57, 64, 69, 72, 76], 0.16, 0.08); noise({ length: 1.6, attack: 0.6, gain: 0.03, freq: 900, sweep: 2400, send: 1 }); },
  heart: () => { tone({ freq: 62, to: 42, release: 0.16, gain: 0.34 }); tone({ freq: 56, to: 40, at: 0.24, release: 0.18, gain: 0.24 }); },
  win: () => { chime([57, 64, 69, 73, 76, 81], 0.13, 0.13); [57, 61, 64, 69].forEach((n) => tone({ freq: midi(n), at: 0.85, attack: 0.1, hold: 0.9, release: 1.6, gain: 0.05, type: 'sawtooth', filter: 1400, send: 0.6 })); },
  lose: () => [[57, 60, 64], [55, 58, 62], [53, 56, 60]].forEach((c, k) => c.forEach((n) => tone({ freq: midi(n - 12), at: k * 0.42, attack: 0.04, hold: 0.2, release: 0.9, gain: 0.08, type: 'sawtooth', filter: 700, send: 0.5 }))),
  stamp: () => { noise({ length: 0.09, gain: 0.5, freq: 300, type: 'lowpass' }); tone({ freq: 130, to: 50, release: 0.13, gain: 0.5 }); },
  /** Mine shaft bell: rings[k] strokes, then a pause before the next signal. */
  bells(rings) {
    let at = 0;
    for (const n of rings) {
      for (let i = 0; i < n; i++) {
        tone({ freq: 880, at, attack: 0.002, release: 0.9, gain: 0.16, type: 'triangle', send: 0.4 });
        tone({ freq: 880 * 2.76, at, attack: 0.002, release: 0.35, gain: 0.05, send: 0.3 });
        at += 0.34;
      }
      at += 0.75;
    }
  },
  /** Plays one letter group or a whole message; returns nothing, runs on its own clock. */
  morse(codes) {
    let at = 0;
    const unit = 0.09;
    for (const code of codes) {
      for (const c of code) {
        const on = c === '·' ? unit : unit * 3;
        tone({ freq: 660, at, attack: 0.006, hold: on - 0.012, release: 0.012, gain: 0.16 });
        at += on + unit;
      }
      at += unit * 5;
    }
  },
};
