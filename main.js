// Starts the game: loads Area 1 and draws it. Puzzles, state, and audio are wired in here in later checkpoints.
import { area1 } from './areas/area1.js';
import { renderScene } from './scene.js';

const svg = document.getElementById('scene');

renderScene(svg, area1, id => {
  // Checkpoint 3 routes this to the puzzle modules.
});
