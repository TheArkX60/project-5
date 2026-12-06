// Area 2: Lantern Lake, a lakeshore at night. Pure data, same rules as area1.js.
// Coordinates are in the 400x300 scene box; object art is drawn around the object's own origin (0,0).
// Keep the next-area arrow spot (about x 370, y 112) free of tappable objects.
// Ghost 5: discover (under the water). Ghost 6: match 2 frogs and 2 fish. Ghost 7: match dragonflies
// and butterflies. Each pair has its own silhouette and color, so a match is never color alone.
// Ghost 7's creatures appear only after ghost 6 is found (arrives), so a first-time player sees one
// match puzzle at a time.
// Each set leaves when its ghost is found (retires) and the next arrives, so the puzzle being solved is
// always the busiest thing on screen. Ghost 8: order 4 round stones from smallest to largest; the angular
// rock is a decoy (it differs in shape, not only color).

function lilyPad(r) {
  return `<ellipse rx="${r}" ry="${r * 0.38}" fill="var(--indigo-light)"/>
          <path d="M0 0 L${r} ${-r * 0.1} A${r} ${r * 0.38} 0 0 0 ${r * 0.9} ${r * 0.12} Z" fill="var(--indigo-mid)"/>`;
}

// Match-puzzle art. Both members of a pair use the same function. Each kind has its own silhouette
// and color. Bank and shore things stand with their base at (0,0); sky and water things are centered.
const frog = () => `
  <ellipse cy="-9" rx="15" ry="10" fill="var(--indigo-light)"/>
  <circle cx="-8" cy="-19" r="5.5" fill="var(--indigo-light)"/><circle cx="8" cy="-19" r="5.5" fill="var(--indigo-light)"/>
  <circle cx="-8" cy="-19" r="3" fill="var(--ghost)"/><circle cx="8" cy="-19" r="3" fill="var(--ghost)"/>
  <circle cx="-8" cy="-19" r="1.4" fill="var(--navy)"/><circle cx="8" cy="-19" r="1.4" fill="var(--navy)"/>
  <circle cx="-10" cy="-8" r="2.6" fill="var(--warm-peach)"/><circle cx="10" cy="-8" r="2.6" fill="var(--warm-peach)"/>`;

// A fish leaping out of the lake, nose up and to the right.
const fish = () => `<g transform="rotate(-35)">
  <ellipse rx="15" ry="8" fill="var(--warm-yellow)"/>
  <polygon points="-12,0 -23,-8 -23,8" fill="var(--warm-yellow)"/>
  <circle cx="8" cy="-2" r="1.8" fill="var(--navy)"/>
  <path d="M-2 -7 Q2 -13 6 -7 Z" fill="#e8b94a"/></g>`;

const dragonfly = () => `
  <ellipse cx="-8" cy="-5" rx="10" ry="3.2" fill="var(--ghost)" opacity="0.7" transform="rotate(-12 -8 -5)"/>
  <ellipse cx="8" cy="-5" rx="10" ry="3.2" fill="var(--ghost)" opacity="0.7" transform="rotate(12 8 -5)"/>
  <ellipse cx="-7" cy="3" rx="9" ry="3" fill="var(--ghost)" opacity="0.5" transform="rotate(12 -7 3)"/>
  <ellipse cx="7" cy="3" rx="9" ry="3" fill="var(--ghost)" opacity="0.5" transform="rotate(-12 7 3)"/>
  <rect x="-2" y="-8" width="4" height="26" rx="2" fill="var(--indigo-light)"/>
  <circle cy="-9" r="3.6" fill="var(--warm-yellow)"/>`;

const butterfly = () => `
  <path d="M0 0 Q-10 -20 -19 -12 Q-22 -2 0 0 Z" fill="var(--warm-peach)"/>
  <path d="M0 0 Q10 -20 19 -12 Q22 -2 0 0 Z" fill="var(--warm-peach)"/>
  <path d="M0 0 Q-16 6 -11 15 Q-3 14 0 0 Z" fill="var(--warm-yellow)"/>
  <path d="M0 0 Q16 6 11 15 Q3 14 0 0 Z" fill="var(--warm-yellow)"/>
  <rect x="-1.5" y="-8" width="3" height="20" rx="1.5" fill="var(--ghost)"/>`;

// Ghost 8's stones: round, growing in size. Centered on (0,0).
const stone = r => `<ellipse rx="${r}" ry="${r * 0.72}" fill="var(--indigo-light)"/>
  <ellipse cx="${-r * 0.2}" cy="${-r * 0.22}" rx="${r * 0.55}" ry="${r * 0.3}" fill="#8a92e0" opacity="0.7"/>`;
// The decoy: an angular rock, clearly not one of the round stones.
const decoyRock = () => `<polygon points="-18,10 -12,-12 4,-17 18,-4 14,12" fill="var(--indigo-mid)"/>
  <polygon points="-12,-12 4,-17 2,-4" fill="var(--indigo-light)" opacity="0.6"/>`;

function reeds(s) {
  const stalk = (x, h, lean) => `<path d="M${x * s} 0 Q${(x + lean / 2) * s} ${-h * s / 2} ${(x + lean) * s} ${-h * s}" stroke="var(--indigo-light)" stroke-width="${3 * s}" stroke-linecap="round" fill="none"/>
    <rect x="${(x + lean) * s - 2.5 * s}" y="${-h * s - 7 * s}" width="${5 * s}" height="${12 * s}" rx="${2.5 * s}" fill="var(--indigo-mid)"/>`;
  return stalk(-8, 40, -4) + stalk(0, 52, 2) + stalk(8, 36, 6);
}

export const area2 = {
  name: 'Lantern Lake',
  label: 'A lakeshore at night',

  // Background art: sky, far shore, the lake, and the near bank.
  scenery: `
    <rect x="-1500" y="-1500" width="3400" height="1800" fill="var(--navy)"/>
    <path d="M-1500 150 H0 Q70 115 150 140 T300 130 T400 142 H1900 V1800 H-1500 Z" fill="var(--indigo)"/>
    <path d="M-1500 165 H1900 V1800 H-1500 Z" fill="#232a63"/>
    <path d="M-1500 262 H0 Q100 240 200 258 T400 250 H1900 V1800 H-1500 Z" fill="var(--ground)"/>`,

  // Ghost 5 rests on the water, rising from beneath the middle lily pad.
  ghosts: [
    { id: 'ghost5', start: { x: 180, y: 228 }, move: { dx: 0, dy: -50 },
      puzzle: { type: 'discover', target: 'padMiddle' } },
    // Ghost 6 floats up from the left fish and rests on the far shore, left of the middle.
    { id: 'ghost6', start: { x: 48, y: 184 }, move: { dx: 62, dy: -34 },
      puzzle: { type: 'match', pairs: [['frogA', 'frogB'], ['fishA', 'fishB']] } },
    // Ghost 7 drifts from a butterfly and rests on the far shore, right of the middle.
    { id: 'ghost7', start: { x: 190, y: 108 }, move: { dx: 75, dy: 42 },
      puzzle: { type: 'match', pairs: [['dragonflyA', 'dragonflyB'], ['butterflyA', 'butterflyB']] } },
    // Ghost 8 rises at the middle of the bank, between the stones.
    { id: 'ghost8', start: { x: 188, y: 290 }, move: { dx: 0, dy: -14 },
      puzzle: { type: 'order', sequence: ['stone1', 'stone2', 'stone3', 'stone4'] } },
  ],

  objects: [
    { id: 'moon', x: 320, y: 50, anim: 'pulse', hit: { cy: 0, r: 30 },
      art: `<circle r="24" fill="var(--ghost)"/><circle cx="-8" cy="-5" r="4.5" fill="#dfe3f5"/><circle cx="8" cy="8" r="3" fill="#dfe3f5"/>` },

    // Fireflies: warm, small, and just there. Decoys.
    { id: 'firefly1', x: 70,  y: 90,  anim: 'pulse', hit: { cy: 0, r: 22 }, art: `<circle r="5" fill="var(--warm-yellow)"/>` },
    { id: 'firefly2', x: 250, y: 100, anim: 'pulse', hit: { cy: 0, r: 22 }, art: `<circle r="4" fill="var(--warm-yellow)"/>` },

    // Sky (ghost 7, appears after ghost 6): dragonflies and butterflies. The arrow spot (x 370, y 112) stays clear.
    { id: 'dragonflyA',  x: 30,  y: 48,  arrives: { after: 'ghost6', from: 'hidden' }, retires: { after: 'ghost7', to: 'gone' }, anim: 'pulse', hit: { cy: 0, r: 24 }, art: dragonfly() },
    { id: 'butterflyA',  x: 125, y: 55,  arrives: { after: 'ghost6', from: 'hidden' }, retires: { after: 'ghost7', to: 'gone' }, anim: 'pulse', hit: { cy: 0, r: 24 }, art: butterfly() },
    { id: 'butterflyB',  x: 190, y: 108, arrives: { after: 'ghost6', from: 'hidden' }, retires: { after: 'ghost7', to: 'gone' }, anim: 'pulse', hit: { cy: 0, r: 24 }, art: butterfly() },
    { id: 'dragonflyB',  x: 305, y: 112, arrives: { after: 'ghost6', from: 'hidden' }, retires: { after: 'ghost7', to: 'gone' }, anim: 'pulse', hit: { cy: 0, r: 24 }, art: dragonfly() },

    // Fish leaping from the lake (ghost 6).
    { id: 'fishA', retires: { after: 'ghost6', to: 'gone' }, x: 48,  y: 184, anim: 'bounce', hit: { cy: 0, r: 24 }, art: fish() },
    { id: 'fishB', retires: { after: 'ghost6', to: 'gone' }, x: 330, y: 184, anim: 'bounce', hit: { cy: 0, r: 24 }, art: fish() },

    // Lily pads: one hides the ghost, the others are decoys. All look and respond the same.
    { id: 'padLeft',   x: 105, y: 205, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(24) },
    { id: 'padMiddle', x: 180, y: 232, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(26) },
    { id: 'padRight',  x: 255, y: 202, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(22) },
    { id: 'padFar',    x: 318, y: 232, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(24) },

    // Ghost 8's stones (appear after ghost 7). Sizes grow 1 to 4 but the positions are scattered, so size is
    // the only cue. Hit circles stay inside the 400x300 box.
    { id: 'stone1', x: 300, y: 276, arrives: { after: 'ghost7', from: 'hidden' }, anim: 'bounce', hit: { cy: 0, r: 22 }, art: stone(10) },
    { id: 'stone2', x: 45,  y: 185, arrives: { after: 'ghost7', from: 'hidden' }, anim: 'bounce', hit: { cy: 0, r: 22 }, art: stone(14) },
    { id: 'stone3', x: 150, y: 274, arrives: { after: 'ghost7', from: 'hidden' }, anim: 'bounce', hit: { cy: 0, r: 24 }, art: stone(19) },
    { id: 'stone4', x: 345, y: 175, arrives: { after: 'ghost7', from: 'hidden' }, anim: 'bounce', hit: { cy: 0, r: 27 }, art: stone(25) },
    { id: 'rockDecoy', x: 225, y: 276, arrives: { after: 'ghost7', from: 'hidden' }, anim: 'bounce', hit: { cy: 0, r: 22 }, art: decoyRock() },

    // Near bank.
    { id: 'reedsLeft',  x: 42,  y: 262, anim: 'wiggle', hit: { cy: -26, r: 30 }, art: reeds(1) },
    { id: 'reedsRight', x: 366, y: 262, anim: 'wiggle', hit: { cy: -22, r: 28 }, art: reeds(0.85) },

    // Frogs (ghost 6), spaced along the bank between the reeds.
    { id: 'frogA', retires: { after: 'ghost6', to: 'gone' },  x: 112, y: 288, anim: 'bounce', hit: { cy: -12, r: 24 }, art: frog() },
    { id: 'frogB', retires: { after: 'ghost6', to: 'gone' },  x: 225, y: 288, anim: 'bounce', hit: { cy: -12, r: 24 }, art: frog() },
  ],
};
