// The ending: the Spirit Scout leads all twelve ghosts home to a cozy, rounded cottage under the moon. The door
// and windows glow as the ghosts go in one by one; the Scout stays at the door and waves his hat at the player.
// A replay arrow appears when the scene ends (final: true).
import { GHOST_ART, SCOUT_ART } from '../ghost.js';
import { glow, sparkle } from './parts.js';

const TOTAL = 9400;
const GHOSTS = 12;
const STAGGER = 350;            // ms between ghosts
const FIRST = 600;              // when the first ghost starts to walk in
const WALK = 3800;              // how long each ghost takes to reach the door
const DOOR_X = 300;

// When ghost i reaches the door (its sound plays then, and it is out of sight a moment later).
const arrivalMs = i => FIRST + i * STAGGER + WALK + 150;

// Ghost i walks in from the left along the path, shrinks at the door, and goes inside.
function ghostTrack(i) {
  const delay = FIRST + i * STAGGER;
  const y = 204 + ((i % 3) - 1) * 6;
  return {
    target: 'g' + i, duration: TOTAL, points: [
      { t: 0, x: -40, y, s: 1, o: 0 }, { t: delay, o: 0 },
      { t: delay + 300, o: 1 },
      { t: delay + WALK, x: DOOR_X - 4, y: 204, s: 0.9 },
      { t: delay + WALK + 450, x: DOOR_X, y: 200, s: 0.2, o: 0 },
      { t: TOTAL },
    ],
  };
}

export const ending = {
  final: true,
  label: 'The Spirit Scout leads all twelve ghosts home to a cozy cottage, whose windows light up, and waves goodbye',
  scenery: `
    <rect x="-1500" y="-1500" width="3400" height="1800" fill="var(--navy)"/>
    <circle cx="82" cy="62" r="28" fill="var(--ghost)"/>
    <circle cx="72" cy="55" r="5" fill="#dfe3f5"/><circle cx="92" cy="73" r="3.5" fill="#dfe3f5"/>
    <circle cx="150" cy="40" r="1.6" fill="var(--ghost)"/><circle cx="200" cy="85" r="1.3" fill="var(--ghost)"/>
    <circle cx="240" cy="35" r="1.6" fill="var(--ghost)"/><circle cx="30" cy="120" r="1.3" fill="var(--ghost)"/>
    <circle cx="360" cy="60" r="1.6" fill="var(--ghost)"/><circle cx="130" cy="110" r="1.2" fill="var(--ghost)"/>
    <path d="M-1500 190 H0 Q120 150 250 185 T400 175 H1900 V1800 H-1500 Z" fill="var(--indigo)"/>
    <path d="M-1500 215 H0 Q150 200 300 212 T400 208 H1900 V1800 H-1500 Z" fill="var(--ground)"/>
    <!-- the cottage: rounded walls and roof, round windows, a rounded door -->
    <rect x="262" y="150" width="76" height="58" rx="12" fill="var(--indigo-light)"/>
    <rect x="320" y="106" width="14" height="30" rx="5" fill="var(--indigo-mid)"/>
    <path d="M248 158 Q300 88 352 158 Z" fill="var(--indigo-mid)"/>
    <circle cx="280" cy="174" r="10" fill="var(--indigo-mid)"/><circle cx="320" cy="174" r="10" fill="var(--indigo-mid)"/>
    <circle id="win1" cx="280" cy="174" r="8" fill="var(--warm-yellow)" opacity="0.2"/>
    <circle id="win2" cx="320" cy="174" r="8" fill="var(--warm-yellow)" opacity="0.2"/>
    <path id="door" d="M289 208 V192 Q300 176 311 192 V208 Z" fill="#fff3c4" opacity="0.3"/>` +
    sparkle('sp1', 327, 98) + sparkle('sp2', 336, 84) + sparkle('sp3', 320, 70),
  actors: [
    ...Array.from({ length: GHOSTS }, (_, i) => ({ id: 'g' + i, art: GHOST_ART })),
    { id: 'scout', art: SCOUT_ART },
  ],
  tracks: [
    ...Array.from({ length: GHOSTS }, (_, i) => ghostTrack(i)),
    // The Scout leads, then stops by the door.
    { target: 'scout', duration: TOTAL, points: [
      { t: 0, x: -30, y: 200, s: 1.15, o: 0 }, { t: 400, o: 1 },
      { t: 2800, x: 150, y: 198 }, { t: 4900, x: 262, y: 200 }, { t: TOTAL },
    ] },
    { target: 'door', ...glow(TOTAL, [{ t: 3400, o: 0.3 }, { t: 4400, o: 0.95 }, { t: TOTAL, o: 0.95 }]) },
    { target: 'win1', ...glow(TOTAL, [{ t: 5000, o: 0.2 }, { t: 5800, o: 0.95 }, { t: TOTAL, o: 0.95 }]) },
    { target: 'win2', ...glow(TOTAL, [{ t: 6600, o: 0.2 }, { t: 7400, o: 0.95 }, { t: TOTAL, o: 0.95 }]) },
    { target: 'sp1', ...glow(TOTAL, [{ t: 8300, o: 0 }, { t: 8600, o: 1 }, { t: 9400, o: 0.2 }]) },
    { target: 'sp2', ...glow(TOTAL, [{ t: 8450, o: 0 }, { t: 8750, o: 1 }, { t: 9400, o: 0.2 }]) },
    { target: 'sp3', ...glow(TOTAL, [{ t: 8600, o: 0 }, { t: 8900, o: 1 }, { t: 9400, o: 0.2 }]) },
    // The Scout waves his hat at the player once everyone is inside.
    { target: 'hat', rotate: true, duration: TOTAL, points: [
      { t: 0, r: 0 }, { t: 7900, r: 0 }, { t: 8200, r: -24 }, { t: 8500, r: 10 }, { t: 8800, r: -24 }, { t: 9100, r: 0 }, { t: TOTAL, r: 0 },
    ] },
  ],
  // One rising note for every ghost as it reaches the door. The 12th and last ghost gets the highest note, and the
  // warm chord lands with it, so by the top note everyone is inside and nothing plays after.
  sounds: [
    ...Array.from({ length: GHOSTS }, (_, i) => ({ at: arrivalMs(i), name: 'climb', arg: i + 1 })),
    { at: arrivalMs(GHOSTS - 1), name: 'allFound' },
  ],
};
