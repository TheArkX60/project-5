// Audio: every sound is generated with the Web Audio API, so there are no sound files or licenses.
// Nothing else in the game touches the audio API; callers use play(name, arg).
//
// Browsers (especially iPhone Safari) block audio until the player taps. The audio context is therefore
// created inside the first tap (with a silent unlock sound) and nothing plays before it. If audio is missing or fails for any reason,
// every call quietly does nothing, so sound can never break the game.

// C major pentatonic (C5 D5 E5 G5 A5 C6): always sounds pleasant together.
const NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5 };
const STEP_NOTES = [NOTE.C5, NOTE.D5, NOTE.E5, NOTE.G5]; // step n of an order puzzle plays note n: rises as you progress

const MASTER_VOLUME = 0.5;

let ctx = null;
let master = null;

// Call once at startup. The first tap anywhere creates and resumes the context (capture phase, so it
// happens before any tap handler asks for a sound).
export function initAudio() {
  document.addEventListener('pointerdown', unlock, true);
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
    }
    if (ctx.state !== 'running') ctx.resume();
    playSilence(); // iPhone Safari only counts audio started inside the tap as "unlocked"
  } catch (err) {
    ctx = null; // audio unavailable; stay silent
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

// Named sounds. `arg` is the animation name for 'tap' and the step number (1, 2, ...) for 'step'.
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

// ---- Debug info for the ?debug readout (debug.js). Temporary while the iPhone first-tap issue is diagnosed. ----
const AUDIO_BUILD = 'audio-build-2';          // changes when this file changes, so the readout shows which copy loaded
const playLog = [];                            // what play() did on recent calls
function note(text) { playLog.push(text); if (playLog.length > 6) playLog.shift(); }
export function getDebugInfo() {
  return { build: AUDIO_BUILD, state: ctx ? ctx.state : 'no context yet', playLog };
}

// Plays a named sound if audio has been unlocked. Never throws.
// iPhone Safari leaves a fresh context "suspended" after the first tap and drops sounds scheduled
// meanwhile. So if the context is not running yet, wait for resume() to finish, then schedule the sound
// (a few milliseconds late, but not lost).
export function play(name, arg) {
  if (!ctx || ctx.state === 'closed') { note(`${name}: no context (${ctx ? ctx.state : 'none'})`); return; }
  try {
    if (ctx.state === 'running') {
      note(`${name}: running, played now`);
      SOUNDS[name](arg);
    } else {
      note(`${name}: ${ctx.state}, waiting for resume`);
      ctx.resume()
        .then(() => { note(`${name}: resumed -> ${ctx.state}, scheduled`); SOUNDS[name](arg); })
        .catch(err => note(`${name}: resume FAILED ${err && err.name}`));
    }
  } catch (err) {
    // A sound failing must never affect play.
  }
}
