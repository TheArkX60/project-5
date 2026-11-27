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
    <g class="obj" data-id="${o.id}" transform="translate(${o.x} ${o.y})">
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

// Shows the objects in litIds as lit (puzzle progress) and the rest of objectIds as normal.
export function setLit(svg, objectIds, litIds) {
  for (const id of objectIds) {
    svg.querySelector(`[data-id="${id}"]`).classList.toggle('lit', litIds.includes(id));
  }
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
