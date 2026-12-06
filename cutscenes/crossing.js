// A "crossing" cutscene, shared by the two between-area scenes: the Spirit Scout and the ghosts found so far gather;
// one ghost floats ahead and sparkles toward a faraway glow (the next place); the Scout tips his hat; they all
// drift off toward the glow. The scene files (meadowToLake.js, lakeToCave.js) only supply what differs: the
// scenery, the glow, where each ghost starts, and where they exit.
import { GHOST_ART, SCOUT_ART } from '../ghost.js';
import { stayThenLeave, glow, sparkle } from './parts.js';

const TOTAL = 6000;

// The sparkle trail: three dots that light up one after another toward the glow ([fade-in start, peak, fade-out start]).
const TRAIL_TIMES = [[1900, 2200, 3800], [2150, 2450, 3900], [2400, 2700, 4000]];

// Options:
//   label     what a screen reader says
//   scenery   the background art
//   goal      { markup, id, glow }: the distant glow (markup is drawn with id `id`; glow is its opacity over time)
//   trail     three [x, y] points for the sparkle trail
//   ghosts    one [x, y, driftStart] per ghost, in drawing order; the one at `pointer` points the way (its driftStart is unused)
//   pointer   { index, stop: { x, y } }: which ghost points, and where it floats to while pointing
//   scout     { x, y } where the Scout stands
//   exit      { x, y, scale } where everyone ends up as they fade out
export function crossingScene({ label, scenery, goal, trail, ghosts, pointer, scout, exit }) {
  const ghostId = i => 'ghost' + i;
  const leaveTo = (x, y, driftStart) => stayThenLeave(x, y, exit.x, exit.y, { driftStart, driftEnd: driftStart + 1900, total: TOTAL, outScale: exit.scale });

  const ghostTracks = ghosts.map(([x, y, driftStart], i) => {
    if (i !== pointer.index) return { target: ghostId(i), ...leaveTo(x, y, driftStart) };
    return {   // the pointing ghost: appears, floats ahead to where it points, waits, then follows the rest out
      target: ghostId(i), duration: TOTAL, points: [
        { t: 0, x, y, s: 0.6, o: 0 }, { t: 900, s: 1, o: 1 },
        { t: 1300 }, { t: 2300, x: pointer.stop.x, y: pointer.stop.y }, { t: 3300 },
        { t: 5300, x: exit.x, y: exit.y, s: exit.scale, o: 0 }, { t: TOTAL },
      ],
    };
  });

  return {
    label,
    scenery: scenery + goal.markup + trail.map(([x, y], i) => sparkle('sp' + (i + 1), x, y)).join(''),
    actors: [
      ...ghosts.map((_, i) => ({ id: ghostId(i), art: GHOST_ART })),
      { id: 'scout', art: SCOUT_ART },
    ],
    tracks: [
      ...ghostTracks,
      { target: 'scout', ...leaveTo(scout.x, scout.y, 3400) },
      { target: goal.id, ...glow(TOTAL, goal.glow) },
      ...TRAIL_TIMES.map(([start, peak, fade], i) => ({
        target: 'sp' + (i + 1), ...glow(TOTAL, [{ t: start, o: 0 }, { t: peak, o: 1 }, { t: fade, o: 0.6 }, { t: 4800, o: 0 }]),
      })),
      // The Scout tips his hat after the ghost points.
      { target: 'hat', rotate: true, duration: TOTAL, points: [
        { t: 0, r: 0 }, { t: 2700, r: 0 }, { t: 3000, r: -22 }, { t: 3400, r: 0 }, { t: TOTAL, r: 0 },
      ] },
    ],
    sounds: [
      { at: 2200, name: 'reveal' },            // the sparkle trail
      { at: 3000, name: 'tap', arg: 'pulse' },  // the tipped hat
    ],
  };
}
