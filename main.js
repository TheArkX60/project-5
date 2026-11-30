// Starts the game: loads Area 1, builds its puzzles, and connects taps -> puzzles -> state -> reveal + indicator.
import { area1 } from './areas/area1.js';
import { renderScene, revealGhost, setLit, celebrate } from './scene.js';
import { startHints } from './hints.js';
import { initAudio, play } from './audio.js';
import { state } from './state.js';
import { renderIndicator } from './ui.js';
import { createDiscover } from './puzzles/discover.js';
import { createOrder } from './puzzles/order.js';

// Puzzle modules by type. A new puzzle type is a new module added here.
const puzzleModules = { discover: createDiscover, order: createOrder };

const svg = document.getElementById('scene');
const area = area1;

const puzzles = area.ghosts
  .filter(g => puzzleModules[g.puzzle.type])
  .map(g => ({ ghost: g, puzzle: puzzleModules[g.puzzle.type](g, state) }));

renderIndicator(document.getElementById('indicator'), area.ghosts, state);

initAudio(); // the first tap anywhere unlocks sound; nothing plays before it

// TEMPORARY: open the link with ?debug to see the audio diagnostic readout (see debug.js).
if (location.search.includes('debug')) import('./debug.js');

// Tap -> each puzzle checks it -> a solved puzzle marks its ghost found (state) and plays the reveal.
// Puzzles with steps (order) also say which objects to show lit.
// One sound per tap, most important first: reveal, then a correct step, then a reset, then the plain tap sound.
renderScene(svg, area, objectId => {
  let sound = ['tap', area.objects.find(o => o.id === objectId).anim];
  const rank = { tap: 0, reset: 1, step: 2, reveal: 3 };
  const offer = (name, arg) => { if (rank[name] > rank[sound[0]]) sound = [name, arg]; };

  for (const { ghost, puzzle } of puzzles) {
    const result = puzzle.handleTap(objectId);
    if (result === 'solved') {
      state.markFound(ghost.id);
      revealGhost(svg, ghost);
      offer('reveal');
    }
    if (result === 'progress') offer('step', puzzle.litIds().length);
    if (result === 'reset') offer('reset');
    if (puzzle.litIds) setLit(svg, ghost.puzzle.sequence, puzzle.litIds());
  }
  play(...sound);
});

// Nudge a stuck player toward the first unfound ghost.
startHints(svg, puzzles, state);

// All ghosts found: a small celebration, timed to follow the last ghost's reveal (1.6 s).
state.onChange(() => {
  if (state.count() === area.ghosts.length) {
    setTimeout(() => { celebrate(svg); play('allFound'); }, 1300);
  }
});
