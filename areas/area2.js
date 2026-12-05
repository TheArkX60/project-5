// Area 2: Lantern Lake, a lakeshore at night. Pure data, same rules as area1.js.
// Coordinates are in the 400x300 scene box; object art is drawn around the object's own origin (0,0).
// Keep the next-area arrow spot (about x 370, y 112) free of tappable objects.
// Ghost 5: discover (under the water). Ghosts 6 and 7: match puzzles with paper lanterns in the sky.
// Lantern pairs share a shape (and a warm color), so the match never depends on color alone. Ghost 8 comes later.

function lilyPad(r) {
  return `<ellipse rx="${r}" ry="${r * 0.38}" fill="var(--indigo-light)"/>
          <path d="M0 0 L${r} ${-r * 0.1} A${r} ${r * 0.38} 0 0 0 ${r * 0.9} ${r * 0.12} Z" fill="var(--indigo-mid)"/>`;
}

// A paper lantern: a small shape in one of the two warm colors. Both members of a pair use the same call.
const LANTERN_SHAPES = {
  circle:   `<circle r="11"/>`,
  diamond:  `<polygon points="0,-13 12,0 0,13 -12,0"/>`,
  triangle: `<polygon points="0,-12 12,10 -12,10"/>`,
  square:   `<rect x="-10" y="-10" width="20" height="20" rx="4"/>`,
  hexagon:  `<polygon points="-6,-11 6,-11 12,0 6,11 -6,11 -12,0"/>`,
};
function lantern(shape, color) {
  return `<g fill="var(--${color})">${LANTERN_SHAPES[shape]}</g>
          <circle r="3.5" fill="#fff3c4" opacity="0.8"/>`;
}

function reeds(s) {
  const stalk = (x, h, lean) => `<path d="M${x * s} 0 Q${(x + lean / 2) * s} ${-h * s / 2} ${(x + lean) * s} ${-h * s}" stroke="var(--indigo-light)" stroke-width="${3 * s}" stroke-linecap="round" fill="none"/>
    <rect x="${(x + lean) * s - 2.5 * s}" y="${-h * s - 7 * s}" width="${5 * s}" height="${12 * s}" rx="${2.5 * s}" fill="var(--indigo-mid)"/>`;
  return stalk(-8, 40, -4) + stalk(0, 52, 2) + stalk(8, 36, 6);
}

function bush(s) {
  return `<circle cx="${-16 * s}" cy="${-12 * s}" r="${15 * s}" fill="var(--indigo-mid)"/>
          <circle cx="${4 * s}" cy="${-20 * s}" r="${19 * s}" fill="var(--indigo-mid)"/>
          <circle cx="${22 * s}" cy="${-10 * s}" r="${14 * s}" fill="var(--indigo-mid)"/>`;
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
    // Ghost 6 floats up from between the first lanterns and rests in the free spot on the top row.
    { id: 'ghost6', start: { x: 112, y: 62 }, move: { dx: 138, dy: 0 },
      puzzle: { type: 'match', pairs: [['circleA', 'circleB'], ['diamondA', 'diamondB']] } },
    // Ghost 7 drifts from the lantern row to rest on the far shore, below the next-area arrow.
    { id: 'ghost7', start: { x: 195, y: 108 }, move: { dx: 160, dy: 57 },
      puzzle: { type: 'match', pairs: [['triangleA', 'triangleB'], ['squareA', 'squareB'], ['hexagonA', 'hexagonB']] } },
  ],

  objects: [
    { id: 'moon', x: 320, y: 50, anim: 'pulse', hit: { cy: 0, r: 30 },
      art: `<circle r="24" fill="var(--ghost)"/><circle cx="-8" cy="-5" r="4.5" fill="#dfe3f5"/><circle cx="8" cy="8" r="3" fill="#dfe3f5"/>` },

    // Lanterns, top row (ghost 6): circle and diamond pairs. The spot at x 250 stays free for the ghost to rest.
    { id: 'circleA',  x: 30,  y: 46, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('circle', 'warm-yellow') },
    { id: 'diamondA', x: 85,  y: 46, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('diamond', 'warm-peach') },
    { id: 'diamondB', x: 140, y: 46, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('diamond', 'warm-peach') },
    { id: 'circleB',  x: 195, y: 46, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('circle', 'warm-yellow') },

    // Lanterns, second row (ghost 7): triangle, square, and hexagon pairs.
    { id: 'triangleA', x: 30,  y: 108, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('triangle', 'warm-yellow') },
    { id: 'squareA',   x: 85,  y: 108, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('square', 'warm-peach') },
    { id: 'hexagonA',  x: 140, y: 108, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('hexagon', 'warm-yellow') },
    { id: 'squareB',   x: 195, y: 108, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('square', 'warm-peach') },
    { id: 'triangleB', x: 250, y: 108, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('triangle', 'warm-yellow') },
    { id: 'hexagonB',  x: 305, y: 108, anim: 'pulse', hit: { cy: 0, r: 23 }, art: lantern('hexagon', 'warm-yellow') },

    // Lily pads: one hides the ghost, the others are decoys. All look and respond the same.
    { id: 'padLeft',   x: 105, y: 205, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(24) },
    { id: 'padMiddle', x: 180, y: 232, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(26) },
    { id: 'padRight',  x: 255, y: 202, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(22) },
    { id: 'padFar',    x: 318, y: 232, anim: 'bounce', hit: { cy: 0, r: 26 }, art: lilyPad(24) },

    // Near bank.
    { id: 'reedsLeft',  x: 42,  y: 262, anim: 'wiggle', hit: { cy: -26, r: 30 }, art: reeds(1) },
    { id: 'reedsRight', x: 362, y: 262, anim: 'wiggle', hit: { cy: -22, r: 28 }, art: reeds(0.85) },
    { id: 'bush',       x: 235, y: 276, anim: 'wiggle', hit: { cy: -16, r: 30 }, art: bush(1) },
  ],
};
