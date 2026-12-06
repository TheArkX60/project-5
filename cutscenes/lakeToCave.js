// Cutscene after Area 2: the Spirit Scout and the eight ghosts found so far (four from each area) cross the water.
// One ghost points to a small round glow on the far shore (the cave) and they all drift into it. The scene itself
// is built by crossing.js; this file is just what is specific to it.
import { area2 } from '../areas/area2.js';
import { crossingScene } from './crossing.js';

export const lakeToCave = crossingScene({
  label: 'The Spirit Scout and eight ghosts see a small glowing cave on the far shore and float toward it',
  scenery: area2.scenery,
  goal: {
    id: 'cave',
    markup: `
    <g id="cave" opacity="0">
      <ellipse cx="372" cy="153" rx="22" ry="17" fill="var(--warm-yellow)" opacity="0.45"/>
      <ellipse cx="372" cy="157" rx="11" ry="12" fill="#fff3c4"/>
    </g>`,
    glow: [{ t: 1400, o: 0 }, { t: 2600, o: 0.9 }, { t: 5200, o: 0.9 }, { t: 5900, o: 0.5 }],
  },
  trail: [[318, 176], [338, 168], [356, 161]],
  // Eight ghosts in a loose back row and front row over the water: [x, y, when it drifts off]. Ghost 3 points the way.
  ghosts: [[35, 210, 3500], [85, 203, 3600], [175, 203, 3700], [225, 205], [60, 236, 3500], [115, 238, 3600], [200, 238, 3700], [255, 232, 3800]],
  pointer: { index: 3, stop: { x: 288, y: 180 } },
  scout: { x: 145, y: 215 },
  exit: { x: 372, y: 158, scale: 0.3 },
});
