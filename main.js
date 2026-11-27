// Starts the game: loads Area 1, builds its puzzles, and connects taps -> puzzles -> state -> reveal + indicator.
import { area1 } from './areas/area1.js';
import { renderScene, revealGhost, setLit, celebrate } from './scene.js';
import { startHints } from './hints.js';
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

// Tap -> each puzzle checks it -> a solved puzzle marks its ghost found (state) and plays the reveal.
// Puzzles with steps (order) also say which objects to show lit.
renderScene(svg, area, objectId => {
  for (const { ghost, puzzle } of puzzles) {
    const result = puzzle.handleTap(objectId);
    if (result === 'solved') {
      state.markFound(ghost.id);
      revealGhost(svg, ghost);
    }
    if (puzzle.litIds) setLit(svg, ghost.puzzle.sequence, puzzle.litIds());
  }
});

// Nudge a stuck player toward the first unfound ghost.
startHints(svg, puzzles, state);

// All ghosts found: a small celebration, timed to follow the last ghost's reveal (1.6 s).
state.onChange(() => {
  if (state.count() === area.ghosts.length) setTimeout(() => celebrate(svg), 1300);
});
