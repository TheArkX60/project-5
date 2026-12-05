// Cutscene after Area 1: the Spirit Scout and the four meadow ghosts gather. One ghost floats to the edge and
// sparkles toward a faraway glow (the lake); the Scout tips his hat, and they all drift off toward it.
import { area1 } from '../areas/area1.js';
import { GHOST_ART, SCOUT_ART } from '../ghost.js';
import { stayThenLeave, glow, sparkle } from './parts.js';

const TOTAL = 6000;
const leave = (x, y, driftStart) => stayThenLeave(x, y, 440, 175, { driftStart, driftEnd: driftStart + 1900, total: TOTAL });

export const meadowToLake = {
  label: 'The Spirit Scout and four ghosts look toward a faraway glow, then float off toward it',
  scenery: area1.scenery + `
    <defs><radialGradient id="lakeg"><stop offset="0" stop-color="var(--ghost)" stop-opacity="0.8"/><stop offset="1" stop-color="var(--ghost)" stop-opacity="0"/></radialGradient></defs>
    <ellipse id="lakeglow" cx="392" cy="174" rx="64" ry="20" fill="url(#lakeg)" opacity="0"/>` +
    sparkle('sp1', 316, 170) + sparkle('sp2', 340, 167) + sparkle('sp3', 364, 165),
  actors: [
    { id: 'ghostA', art: GHOST_ART }, { id: 'ghostB', art: GHOST_ART }, { id: 'ghostD', art: GHOST_ART },
    { id: 'ghostC', art: GHOST_ART },   // the one that points the way
    { id: 'scout', art: SCOUT_ART },
  ],
  tracks: [
    { target: 'ghostA', ...leave(75, 215, 3500) },
    { target: 'ghostB', ...leave(105, 190, 3600) },
    { target: 'ghostD', ...leave(250, 218, 3700) },
    { target: 'scout', ...leave(150, 205, 3400) },
    { target: 'ghostC', duration: TOTAL, points: [
      { t: 0, x: 215, y: 195, s: 0.6, o: 0 }, { t: 900, s: 1, o: 1 },
      { t: 1300 }, { t: 2300, x: 292, y: 172 }, { t: 3300 },
      { t: 5300, x: 440, y: 172, s: 0.9, o: 0 }, { t: TOTAL },
    ] },
    { target: 'lakeglow', ...glow(TOTAL, [{ t: 1400, o: 0 }, { t: 2600, o: 0.4 }, { t: 5000, o: 0.45 }, { t: 5800, o: 0.1 }]) },
    { target: 'sp1', ...glow(TOTAL, [{ t: 1900, o: 0 }, { t: 2200, o: 1 }, { t: 3800, o: 0.6 }, { t: 4800, o: 0 }]) },
    { target: 'sp2', ...glow(TOTAL, [{ t: 2150, o: 0 }, { t: 2450, o: 1 }, { t: 3900, o: 0.6 }, { t: 4800, o: 0 }]) },
    { target: 'sp3', ...glow(TOTAL, [{ t: 2400, o: 0 }, { t: 2700, o: 1 }, { t: 4000, o: 0.6 }, { t: 4800, o: 0 }]) },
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
