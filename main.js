// Starts the game: runs the areas in order. Each area loads its puzzles and connects
// taps -> puzzles -> state -> reveal + indicator. When an area is fully found, a next-area arrow appears.
import { area1 } from './areas/area1.js';
import { area2 } from './areas/area2.js';
import { area3 } from './areas/area3.js';
import { renderScene, revealGhost, setLit, celebrate, showNextArrow, updateAvailableObjects } from './scene.js';
import { startHints } from './hints.js';
import { initAudio, play } from './audio.js';
import { state } from './state.js';
import { renderIndicator } from './ui.js';
import { createDiscover } from './puzzles/discover.js';
import { createOrder } from './puzzles/order.js';
import { createMatch } from './puzzles/match.js';
import { createChain } from './puzzles/chain.js';
import { playCutscene } from './cutscenes.js';
import { meadowToLake } from './cutscenes/meadowToLake.js';
import { lakeToCave } from './cutscenes/lakeToCave.js';
import { ending } from './cutscenes/ending.js';

// Puzzle modules by type. A new puzzle type is a new module added here.
const puzzleModules = { discover: createDiscover, order: createOrder, match: createMatch };
puzzleModules.chain = (ghost, st) => createChain(ghost, st, puzzleModules); // chains build their parts from the modules above

// Play order. A new area is a new data file added here.
const areas = [area1, area2, area3];
// The cutscene that plays after each area (same order). The last one is the ending.
const cutscenes = [meadowToLake, lakeToCave, ending];

initAudio(); // the first tap anywhere unlocks sound; nothing plays before it

let teardown = null; // stops the current area's hints and indicator

// A fresh <svg> drops the old scene's tap listeners in one step.
function freshSvg() {
  const oldSvg = document.getElementById('scene');
  const svg = oldSvg.cloneNode(false);
  oldSvg.replaceWith(svg);
  return svg;
}

// After an area is complete: play its cutscene, then the next area. The ending offers a replay (a page reload,
// which resets everything) instead.
function startCutscene(index) {
  if (teardown) teardown();
  teardown = null;
  const next = index + 1 < areas.length ? () => startArea(index + 1) : () => location.reload();
  playCutscene(freshSvg(), cutscenes[index], next);
}

function startArea(index) {
  const area = areas[index];
  if (teardown) teardown();

  const svg = freshSvg();
  svg.setAttribute('aria-label', area.label);

  const puzzles = area.ghosts
    .filter(g => puzzleModules[g.puzzle.type])
    .map(g => ({ ghost: g, puzzle: puzzleModules[g.puzzle.type](g, state) }));

  const stopIndicator = renderIndicator(document.getElementById('indicator'), area.ghosts, state);

  // Tap -> each puzzle checks it -> a solved puzzle marks its ghost found (state) and plays the reveal.
  // Puzzles with steps (order) also say which objects to show lit.
  // One sound per tap, most important first: reveal, then a correct step, then a reset, then the plain tap sound.
  renderScene(svg, area, objectId => {
    let sound = ['tap', area.objects.find(o => o.id === objectId).anim];
    const rank = { tap: 0, reset: 1, step: 2, reveal: 3 };
    const offer = (name, arg) => { if (rank[name] > rank[sound[0]]) sound = [name, arg]; };

    for (const { ghost, puzzle } of puzzles) {
      // A puzzle with `requires` stays locked until that ghost is found, so early taps cannot start it.
      if (ghost.puzzle.requires && !state.isFound(ghost.puzzle.requires)) continue;
      const result = puzzle.handleTap(objectId);
      if (result === 'solved') {
        state.markFound(ghost.id);
        revealGhost(svg, ghost);
        setTimeout(() => updateAvailableObjects(svg, area, state, true), 1500); // after the reveal settles
        offer('reveal');
      }
      if (result === 'progress') offer('step', puzzle.litIds().length);
      if (result === 'reset') offer('reset');
      if (puzzle.litIds) setLit(svg, puzzle.ids, puzzle.litIds());
    }
    play(...sound);
  });

  // Nudge a stuck player toward the first unfound ghost.
  const stopHints = startHints(svg, puzzles, state);

  // All of this area's ghosts found: a small celebration timed to follow the last reveal (1.6 s),
  // then the arrow to the cutscene that follows.
  const stopWatching = state.onChange(() => {
    if (state.countFound(area.ghosts) !== area.ghosts.length) return;
    setTimeout(() => {
      celebrate(svg);
      play('allFound');
      showNextArrow(svg, () => startCutscene(index)); // the last area's arrow leads to the ending
    }, 1300);
  });

  teardown = () => { stopIndicator(); stopHints(); stopWatching(); };
}

startArea(0);
