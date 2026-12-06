// Cutscene after Area 1: the Spirit Scout and the four meadow ghosts look toward a faraway glow (the lake) and
// float off toward it. The scene itself is built by crossing.js; this file is just what is specific to it.
import { area1 } from '../areas/area1.js';
import { crossingScene } from './crossing.js';

export const meadowToLake = crossingScene({
  label: 'The Spirit Scout and four ghosts look toward a faraway glow, then float off toward it',
  scenery: area1.scenery,
  goal: {
    id: 'lakeglow',
    markup: `
    <defs><radialGradient id="lakeg"><stop offset="0" stop-color="var(--ghost)" stop-opacity="0.8"/><stop offset="1" stop-color="var(--ghost)" stop-opacity="0"/></radialGradient></defs>
    <ellipse id="lakeglow" cx="392" cy="174" rx="64" ry="20" fill="url(#lakeg)" opacity="0"/>`,
    glow: [{ t: 1400, o: 0 }, { t: 2600, o: 0.4 }, { t: 5000, o: 0.45 }, { t: 5800, o: 0.1 }],
  },
  trail: [[316, 170], [340, 167], [364, 165]],
  // The four meadow ghosts: [x, y, when it drifts off]. The last one points the way.
  ghosts: [[75, 215, 3500], [105, 190, 3600], [250, 218, 3700], [215, 195]],
  pointer: { index: 3, stop: { x: 292, y: 172 } },
  scout: { x: 150, y: 205 },
  exit: { x: 440, y: 175, scale: 0.9 },
});
