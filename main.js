// Starts the game: loads Area 1, builds its puzzles, and connects taps -> puzzles -> state -> reveal + indicator.
import { area1 } from './areas/area1.js';
import { renderScene, revealGhost } from './scene.js';
import { state } from './state.js';
import { renderIndicator } from './ui.js';
import { createDiscover } from './puzzles/discover.js';

// Puzzle modules by type. Order puzzles are added in checkpoint 4; ghosts with no module yet are skipped.
const puzzleModules = { discover: createDiscover };

const svg = document.getElementById('scene');
const area = area1;

const puzzles = area.ghosts
  .filter(g => puzzleModules[g.puzzle.type])
  .map(g => ({ ghost: g, puzzle: puzzleModules[g.puzzle.type](g, state) }));

renderIndicator(document.getElementById('indicator'), area.ghosts, state);

// Tap -> each puzzle checks it -> a solved puzzle marks its ghost found (state) and plays the reveal.
renderScene(svg, area, objectId => {
  for (const { ghost, puzzle } of puzzles) {
    if (puzzle.handleTap(objectId) === 'solved') {
      state.markFound(ghost.id);
      revealGhost(svg, ghost);
    }
  }
});
