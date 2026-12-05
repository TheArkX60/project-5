// UI: the collection indicator, one icon per ghost in the area. Reads only from state.
import { GHOST_ART, GHOST_BODY_PATH } from './ghost.js';

export function renderIndicator(container, ghosts, state) {
  // Found icons are filled ghosts; unfound ones are dim outlines, so the difference is shape, not just color.
  container.innerHTML = ghosts.map(g => `
    <svg class="ghost-icon" data-ghost="${g.id}" viewBox="-19 -26 38 56" aria-hidden="true">
      <path class="icon-empty" d="${GHOST_BODY_PATH}"/>
      <g class="icon-full">${GHOST_ART}</g>
    </svg>`).join('');

  function update(newlyFoundId) {
    let n = 0;
    for (const g of ghosts) {
      const icon = container.querySelector(`[data-ghost="${g.id}"]`);
      const isFound = state.isFound(g.id);
      icon.classList.toggle('found', isFound);
      if (isFound) n++;
      if (g.id === newlyFoundId) {            // small pop on the icon that just filled in
        icon.classList.remove('pop');
        void icon.getBoundingClientRect();
        icon.classList.add('pop');
      }
    }
    container.classList.toggle('complete', n === ghosts.length);
    container.setAttribute('aria-label', `${n} of ${ghosts.length} ghosts found`);
  }

  const stop = state.onChange(update);
  update();
  return stop; // call when the area is replaced
}
