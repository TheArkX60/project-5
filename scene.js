// Scene: draws an area from its data and plays tap responses.
// Puzzle logic is not here; the scene only reports which object was tapped (onObjectTap).

import { GHOST_ART } from './ghost.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Draws the area into the given <svg>. onObjectTap(id) is called after the tap animation starts.
export function renderScene(svg, area, onObjectTap) {
  const defs = `
    <defs>
      <radialGradient id="halo">
        <stop offset="0%" stop-color="var(--warm-yellow)" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="var(--warm-yellow)" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="ghost-glow">
        <stop offset="0%" stop-color="var(--ghost)" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="var(--ghost)" stop-opacity="0"/>
      </radialGradient>
    </defs>`;

  // Each object: halo (the warm glow), art (animated), hit (invisible tap target).
  const objects = area.objects.map(o => `
    <g class="obj${o.arrives ? ' ' + BEFORE_ARRIVING[o.arrives.from] : ''}" data-id="${o.id}" transform="translate(${o.x} ${o.y})">
      <circle class="halo" cy="${o.hit.cy}" r="${o.hit.r * 1.15}" fill="url(#halo)"/>
      <g class="art anim-${o.anim}">${o.art}</g>
      <circle class="hit" cy="${o.hit.cy}" r="${o.hit.r}"/>
    </g>`).join('');

  // The ghost layer sits between scenery and objects, so a ghost can start hidden behind a tree.
  // It ignores taps, so a revealed ghost never blocks the objects underneath.
  svg.innerHTML = defs + area.scenery + '<g id="ghost-layer" style="pointer-events:none"></g>' + objects;

  const byId = Object.fromEntries(area.objects.map(o => [o.id, o]));

  // pointerdown gives an instant response on touch and mouse. Taps on empty space find no .obj and do nothing.
  svg.addEventListener('pointerdown', e => {
    const g = e.target.closest('.obj');
    if (!g) return;
    const obj = byId[g.dataset.id];
    playTapAnimation(g, obj);
    onObjectTap(obj.id);
  });
}

// Objects can come and go as ghosts are found, so a scene shows one puzzle at a time. Two optional fields:
//   arrives: { after: ghostId, from: 'hidden' | 'dim' }
//       not tappable until that ghost is found. Before then it is hidden, or dim; then it fades in, or lights up.
//   retires: { after: ghostId, to: 'gone' | 'dim' }
//       tappable until that ghost is found. Then it fades out and is removed, or settles (dimmed, untappable).
// With animate off (a fresh area), nothing fades; it only applies to a ghost found during play.
// The matching styles are the pending, dormant, calm, leave, and gone classes in styles.css.
const BEFORE_ARRIVING = { hidden: 'pending', dim: 'dormant' }; // the class an arriving object wears until its ghost is found

export function updateAvailableObjects(svg, area, state, animate) {
  for (const o of area.objects) {
    const g = svg.querySelector(`[data-id="${o.id}"]`);

    if (o.arrives && state.isFound(o.arrives.after)) {
      const waiting = BEFORE_ARRIVING[o.arrives.from];
      if (g.classList.contains(waiting)) {
        g.classList.remove(waiting);
        if (animate && o.arrives.from === 'hidden') g.classList.add('arrive'); // a dim object just brightens (CSS transition)
      }
    }

    if (o.retires && state.isFound(o.retires.after)) {
      if (o.retires.to === 'dim') {
        g.classList.add('calm');
      } else if (!g.classList.contains('leave')) {
        g.classList.add('leave');
        setTimeout(() => g.classList.add('gone'), 1000); // after the 1 s fade; a timer, since animationend may never fire
      }
    }
  }
}

// Shows the objects in litIds as lit (puzzle progress) and the rest of objectIds as normal.
export function setLit(svg, objectIds, litIds) {
  for (const id of objectIds) {
    svg.querySelector(`[data-id="${id}"]`).classList.toggle('lit', litIds.includes(id));
  }
}

// The "all found" moment: a gentle ring of white sparkles drifts outward from the middle of the scene.
// The scene stays playable; the sparkles ignore taps and remove themselves when done.
export function celebrate(svg) {
  const layer = document.createElementNS(SVG_NS, 'g');
  layer.setAttribute('transform', 'translate(200 110)');
  layer.style.pointerEvents = 'none';
  const count = 16;
  let sparkles = '';
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const dist = 90 + (i % 2) * 40;                      // alternate near and far for a fuller burst
    sparkles += `<circle class="sparkle" r="${i % 3 === 0 ? 3.5 : 2.5}"
      style="--dx:${(Math.cos(angle) * dist).toFixed(0)}px; --dy:${(Math.sin(angle) * dist).toFixed(0)}px;
             animation-delay:${(i % 4) * 0.12}s"/>`;
  }
  layer.innerHTML = sparkles;
  layer.lastElementChild.addEventListener('animationend', () => layer.remove());
  svg.appendChild(layer);
}

// The wordless "go to the next area" control, shown once an area is complete: a glowing arrow at the
// right edge. Keep this spot (about x 370, y 112) free of tappable objects in every area.
// It is not an .obj, so it never counts as a puzzle tap or clears a hint.
export function showNextArrow(svg, onNext) {
  const arrow = document.createElementNS(SVG_NS, 'g');
  arrow.setAttribute('class', 'next-arrow');
  arrow.setAttribute('transform', 'translate(370 112)');
  arrow.innerHTML = `
    <circle class="halo" r="28" fill="url(#halo)"/>
    <path class="arrow-art" d="M-8 -12 L10 0 L-8 12 L-4 0 Z" fill="var(--warm-yellow)"/>
    <circle class="hit" r="24"/>`;
  arrow.addEventListener('pointerdown', onNext, { once: true });
  svg.appendChild(arrow);
}

// Plays a ghost's reveal: it fades in at its start point, travels and spins to its resting spot, then bobs.
// The ghost stays where it ends up. Layers: position (attribute), reveal movement, idle bob.
export function revealGhost(svg, ghost) {
  const el = document.createElementNS(SVG_NS, 'g');
  el.setAttribute('transform', `translate(${ghost.start.x} ${ghost.start.y})`);
  el.innerHTML = `
    <g class="ghost-move" style="--dx:${ghost.move.dx}px; --dy:${ghost.move.dy}px">
      <g class="ghost-bob">
        <circle r="34" fill="url(#ghost-glow)"/>
        ${GHOST_ART}
      </g>
    </g>`;
  svg.querySelector('#ghost-layer').appendChild(el);
}

// Restarts the object's CSS animation (or draws ripple rings for water).
function playTapAnimation(g, obj) {
  if (obj.anim === 'ripple') {
    for (let i = 0; i < 2; i++) {
      const ring = document.createElementNS(SVG_NS, 'ellipse');
      ring.setAttribute('class', 'ripple-ring');
      ring.setAttribute('rx', 14);
      ring.setAttribute('ry', 4);
      ring.style.animationDelay = `${i * 0.25}s`;
      ring.addEventListener('animationend', () => ring.remove());
      g.insertBefore(ring, g.querySelector('.hit'));
    }
    return;
  }
  const art = g.querySelector('.art');
  art.classList.remove('playing');
  void art.getBoundingClientRect(); // force reflow so the animation restarts on rapid taps
  art.classList.add('playing');
}
