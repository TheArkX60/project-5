// Cutscenes: short wordless scenes shown between areas. A scene is plain data (see cutscenes/*.js):
//   label     what a screen reader says
//   scenery   background art, drawn first
//   actors    [{ id, art }] drawn in order; each starts hidden until its track begins
//   tracks    [{ target, duration, points }] where points are keyframes { t (ms), x, y, s, o } for an actor,
//             or { t, o } only for scenery elements; a track with rotate: true uses { t, r } (degrees). Positions are in the 400x300 scene box.
//   sounds    [{ at (ms), name, arg }] played with the game's existing sounds
//   final     true for the ending: it stays on screen and offers a replay arrow instead of moving on
// Tapping skips to the end. With reduced motion, the scene jumps to its end and moves on after a moment.
// Timing uses timers, not animation events, so a scene can never get stuck if animations do not run.

import { play } from './audio.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// One actor's markup: it floats gently (the same bob the resting ghosts use).
const actorMarkup = a => `<g id="${a.id}" class="cut-actor"><g class="ghost-bob">${a.art}</g></g>`;

// Keyframes from points. Each point sets any of x, y, s (scale), o (opacity); later points inherit earlier values.
function framesFor(points, duration) {
  let x = points[0].x, y = points[0].y, s = points[0].s ?? 1, o = points[0].o ?? 1;
  return points.map(p => {
    if (p.x !== undefined) x = p.x;
    if (p.y !== undefined) y = p.y;
    if (p.s !== undefined) s = p.s;
    if (p.o !== undefined) o = p.o;
    const frame = { offset: p.t / duration, opacity: o, easing: 'ease-in-out' }; // smooth each movement, not the whole timeline
    if (x !== undefined) frame.transform = `translate(${x}px, ${y}px) scale(${s})`;
    return frame;
  });
}

// Plays a scene into svg. onDone() is called when the scene ends (or is skipped). For a final scene, onDone is
// called when the player taps the replay arrow instead.
export function playCutscene(svg, scene, onDone) {
  svg.setAttribute('aria-label', scene.label);
  svg.innerHTML = scene.scenery + scene.actors.map(actorMarkup).join('');

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animations = scene.tracks.map(t => {
    const el = svg.querySelector('#' + t.target);
    // A rotate track (points with r, in degrees) turns an element about its own bottom middle, like a hat tipping.
    if (t.rotate) { el.style.transformBox = 'fill-box'; el.style.transformOrigin = '50% 100%'; }
    const frames = t.rotate
      ? t.points.map(p => ({ offset: p.t / t.duration, transform: `rotate(${p.r}deg)`, easing: 'ease-in-out' }))
      : framesFor(t.points, t.duration);
    return el.animate(frames, { duration: t.duration, fill: 'both', easing: 'linear' }); // linear overall, so the timers that play sounds match the picture
  });
  const total = Math.max(...scene.tracks.map(t => t.duration));

  const timers = [];
  let ended = false;

  // The end of the scene: a normal scene moves on; the ending stays and offers a replay arrow.
  function end() {
    if (ended) return;
    ended = true;
    timers.forEach(clearTimeout);
    svg.removeEventListener('pointerdown', skip);
    animations.forEach(a => a.finish());
    if (!scene.final) { onDone(); return; }
    showReplayArrow(svg, onDone);
  }
  function skip() { end(); }

  for (const snd of scene.sounds || []) timers.push(setTimeout(() => play(snd.name, snd.arg), snd.at));
  timers.push(setTimeout(end, reduceMotion ? 1500 : total + (scene.final ? 400 : 200)));
  if (reduceMotion) animations.forEach(a => a.finish());
  // Skipping starts shortly after the scene starts, so the tap that opened the scene cannot also skip it.
  timers.push(setTimeout(() => svg.addEventListener('pointerdown', skip), 400));
}

// A round "play again" arrow (clockwise, head along the circle) at the bottom of the ending. Tapping it calls onReplay.
function showReplayArrow(svg, onReplay) {
  const g = document.createElementNS(SVG_NS, 'g');
  g.setAttribute('class', 'next-arrow');
  g.setAttribute('transform', 'translate(200 270)');
  g.setAttribute('aria-label', 'Play again');
  g.innerHTML = `
    <circle r="26" fill="var(--warm-yellow)" opacity="0.18"/>
    <path d="M9.53 -5.50 A11 11 0 1 1 -3.76 -10.34" fill="none" stroke="var(--warm-yellow)" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="2.82,-12.73 -2.05,-5.64 -5.47,-15.04" fill="var(--warm-yellow)"/>
    <circle class="hit" r="26"/>`;
  g.addEventListener('pointerdown', onReplay, { once: true });
  svg.appendChild(g);
}
