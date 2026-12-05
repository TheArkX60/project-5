// Cutscene after Area 2: the Scout and the lake ghosts cross the water. One ghost points to a small round glow
// on the far shore (the cave); they all drift into it.
import { area2 } from '../areas/area2.js';
import { GHOST_ART, SCOUT_ART } from '../ghost.js';
import { stayThenLeave, glow, sparkle } from './parts.js';

const TOTAL = 6000;
const leave = (x, y, driftStart) => stayThenLeave(x, y, 372, 158, { driftStart, driftEnd: driftStart + 1900, total: TOTAL, outScale: 0.3 });

export const lakeToCave = {
  label: 'The Spirit Scout and four ghosts see a small glowing cave on the far shore and float toward it',
  scenery: area2.scenery + `
    <g id="cave" opacity="0">
      <ellipse cx="372" cy="153" rx="22" ry="17" fill="var(--warm-yellow)" opacity="0.45"/>
      <ellipse cx="372" cy="157" rx="11" ry="12" fill="#fff3c4"/>
    </g>` +
    sparkle('sp1', 318, 176) + sparkle('sp2', 338, 168) + sparkle('sp3', 356, 161),
  actors: [
    { id: 'ghostA', art: GHOST_ART }, { id: 'ghostB', art: GHOST_ART }, { id: 'ghostD', art: GHOST_ART },
    { id: 'ghostC', art: GHOST_ART },
    { id: 'scout', art: SCOUT_ART },
  ],
  tracks: [
    { target: 'ghostA', ...leave(70, 232, 3500) },
    { target: 'ghostB', ...leave(100, 200, 3600) },
    { target: 'ghostD', ...leave(250, 225, 3700) },
    { target: 'scout', ...leave(140, 215, 3400) },
    { target: 'ghostC', duration: TOTAL, points: [
      { t: 0, x: 200, y: 212, s: 0.6, o: 0 }, { t: 900, s: 1, o: 1 },
      { t: 1300 }, { t: 2300, x: 288, y: 180 }, { t: 3300 },
      { t: 5300, x: 372, y: 158, s: 0.3, o: 0 }, { t: TOTAL },
    ] },
    { target: 'cave', ...glow(TOTAL, [{ t: 1400, o: 0 }, { t: 2600, o: 0.9 }, { t: 5200, o: 0.9 }, { t: 5900, o: 0.5 }]) },
    { target: 'sp1', ...glow(TOTAL, [{ t: 1900, o: 0 }, { t: 2200, o: 1 }, { t: 3800, o: 0.6 }, { t: 4800, o: 0 }]) },
    { target: 'sp2', ...glow(TOTAL, [{ t: 2150, o: 0 }, { t: 2450, o: 1 }, { t: 3900, o: 0.6 }, { t: 4800, o: 0 }]) },
    { target: 'sp3', ...glow(TOTAL, [{ t: 2400, o: 0 }, { t: 2700, o: 1 }, { t: 4000, o: 0.6 }, { t: 4800, o: 0 }]) },
    { target: 'hat', rotate: true, duration: TOTAL, points: [
      { t: 0, r: 0 }, { t: 2700, r: 0 }, { t: 3000, r: -22 }, { t: 3400, r: 0 }, { t: TOTAL, r: 0 },
    ] },
  ],
  sounds: [
    { at: 2200, name: 'reveal' },
    { at: 3000, name: 'tap', arg: 'pulse' },
  ],
};
