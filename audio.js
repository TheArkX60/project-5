// Audio: every sound is generated with the Web Audio API, so there are no sound files or licenses.
// Nothing else in the game touches the audio API; callers use play(name, arg).
//
// Browsers (especially iPhone Safari) block audio until the player taps. The audio context is therefore
// created inside the first tap (with a silent unlock sound) and nothing plays before it. If audio is
// missing or fails for any reason, every call quietly does nothing, so sound can never break the game.

// C major pentatonic (C5 D5 E5 G5 A5 C6): always sounds pleasant together.
const NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5 };
const STEP_NOTES = [NOTE.C5, NOTE.D5, NOTE.E5, NOTE.G5, NOTE.A5]; // step n of an order puzzle plays note n: rises as you progress

// The ending's climb: one note per ghost going into the house, rising up the pentatonic scale from A3 so that the
// 12th (the last ghost) is the highest note, C6.
const CLIMB_NOTES = [220, 261.63, 293.66, 329.63, 392, 440, NOTE.C5, NOTE.D5, NOTE.E5, NOTE.G5, NOTE.A5, NOTE.C6];

const MASTER_VOLUME = 0.5;

let ctx = null;
let master = null;

// iPhone Safari refuses to unlock audio when the finger touches down; it only accepts the finger
// lifting (touchend / click). So we try to unlock on every part of a tap, and stop trying once running.
// Sounds asked for while still locked wait in a short queue and play the moment audio is running.
const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'touchend', 'click'];
const QUEUE_MAX_AGE_MS = 1500;   // a queued sound older than this is dropped, not played late
let pending = [];                // sounds waiting for the context to run: { name, arg, time }

// Call once at startup (capture phase, so it happens before any tap handler asks for a sound).
export function initAudio() {
  for (const type of UNLOCK_EVENTS) document.addEventListener(type, unlock, true);
}

function unlock() {
  try {
    if (!ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ctx = new Ctx();
      master = ctx.createGain();
      master.gain.value = MASTER_VOLUME;
      master.connect(ctx.destination);
      ctx.addEventListener('statechange', flushPending);
    }
    if (ctx.state !== 'running') {
      ctx.resume().then(flushPending).catch(() => {});
      playSilence(); // a silent sound inside the gesture also counts as an unlock on iPhone
    }
  } catch (err) {
    ctx = null; // audio unavailable; stay silent
  }
}

// Plays the queued sounds, if the context is now running and they are still fresh.
function flushPending() {
  if (!ctx || ctx.state !== 'running') return;
  const now = performance.now();
  const queued = pending;
  pending = [];
  for (const p of queued) {
    if (now - p.time > QUEUE_MAX_AGE_MS) continue;
    try { SOUNDS[p.name](p.arg); } catch (err) { /* never break play */ }
  }
}

// A one-sample silent sound. Starting it inside the first tap unlocks audio on iPhone.
function playSilence() {
  const src = ctx.createBufferSource();
  src.buffer = ctx.createBuffer(1, 1, 22050);
  src.connect(ctx.destination);
  src.start(0);
}

// One tone with a quick attack and a smooth fade, so it never clicks. Optional pitch glide to endFreq.
function tone({ freq, endFreq = freq, type = 'sine', delay = 0, dur = 0.3, gain = 0.2 }) {
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A soft rustle: filtered noise (used for trees).
function rustle({ delay = 0, dur = 0.35, gain = 0.18 }) {
  const t0 = ctx.currentTime + delay;
  const length = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const g = ctx.createGain();
  src.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = 900;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  src.start(t0);
}

// Named sounds. `arg` is the animation name for 'tap', the step number (1, 2, ...) for 'step', and the ghost number for 'climb'.
const SOUNDS = {
  // Plain tap response, matched to the object's animation.
  tap(anim) {
    if (anim === 'pulse')  { tone({ freq: NOTE.G5, dur: 0.4, gain: 0.18 }); tone({ freq: NOTE.G5 * 2, dur: 0.25, gain: 0.06 }); }
    if (anim === 'bounce') tone({ freq: 220, endFreq: 440, dur: 0.18, gain: 0.2 });
    if (anim === 'wiggle') rustle({});
    if (anim === 'ripple') { tone({ freq: 700, endFreq: 300, dur: 0.18, gain: 0.15 }); tone({ freq: 600, endFreq: 250, delay: 0.14, dur: 0.2, gain: 0.08 }); }
  },

  // A correct order step: the note rises with each step.
  step(n) {
    const f = STEP_NOTES[Math.min(n, STEP_NOTES.length) - 1];
    tone({ freq: f, type: 'triangle', dur: 0.5, gain: 0.22 });
  },

  // A note of the ending's climb: n = 1 (lowest) to 12 (highest).
  climb(n) {
    const f = CLIMB_NOTES[Math.min(Math.max(n, 1), CLIMB_NOTES.length) - 1];
    tone({ freq: f, type: 'triangle', dur: 0.5, gain: 0.2 });
  },

  // A gentle reset: two soft falling notes, nothing harsh.
  reset() {
    tone({ freq: NOTE.E5, dur: 0.25, gain: 0.1 });
    tone({ freq: NOTE.C5, delay: 0.16, dur: 0.35, gain: 0.1 });
  },

  // A ghost appears: a rising sparkle.
  reveal() {
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f, i) =>
      tone({ freq: f, type: 'triangle', delay: i * 0.11, dur: i === 3 ? 1.0 : 0.4, gain: 0.2 }));
  },

  // All ghosts found: a warm, slow chord.
  allFound() {
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach(f => tone({ freq: f, dur: 1.6, gain: 0.12 }));
  },
};

// Plays a named sound if audio has been unlocked. Never throws.
// iPhone Safari keeps a fresh context "suspended" until the finger lifts and drops sounds scheduled
// meanwhile. So while it is not running, the sound waits in a queue and plays as soon as it is.
export function play(name, arg) {
  if (!ctx || ctx.state === 'closed') return;
  try {
    if (ctx.state === 'running') {
      SOUNDS[name](arg);
    } else {
      pending.push({ name, arg, time: performance.now() });
      if (pending.length > 4) pending.shift();
    }
  } catch (err) {
    // A sound failing must never affect play.
  }
}
