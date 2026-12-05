// Area 2: Lantern Lake, a lakeshore at night. Pure data, same rules as area1.js.
// Coordinates are in the 400x300 scene box; object art is drawn around the object's own origin (0,0).
// Keep the next-area arrow spot (about x 370, y 112) free of tappable objects.
// Checkpoint 10 content: ghost 5 (hidden under the water). Later checkpoints add ghosts 6-8.

function lilyPad(r) {
  return `<ellipse rx="${r}" ry="${r * 0.38}" fill="var(--indigo-light)"/>
          <path d="M0 0 L${r} ${-r * 0.1} A${r} ${r * 0.38} 0 0 0 ${r * 0.9} ${r * 0.12} Z" fill="var(--indigo-mid)"/>`;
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

  // Background art: sky, far shore, the lake with a soft moon glow on it, and the near bank.
  scenery: `
    <rect x="-1500" y="-1500" width="3400" height="1800" fill="var(--navy)"/>
    <path d="M-1500 150 H0 Q70 115 150 140 T300 130 T400 142 H1900 V1800 H-1500 Z" fill="var(--indigo)"/>
    <path d="M-1500 165 H1900 V1800 H-1500 Z" fill="#232a63"/>
    <ellipse cx="320" cy="200" rx="26" ry="60" fill="var(--indigo-mid)" opacity="0.45"/>
    <path d="M-1500 262 H0 Q100 240 200 258 T400 250 H1900 V1800 H-1500 Z" fill="var(--ground)"/>`,

  // Ghost 5 rests on the water, rising from beneath the middle lily pad.
  ghosts: [
    { id: 'ghost5', start: { x: 180, y: 228 }, move: { dx: 0, dy: -50 },
      puzzle: { type: 'discover', target: 'padMiddle' } },
  ],

  objects: [
    { id: 'moon', x: 320, y: 50, anim: 'pulse', hit: { cy: 0, r: 30 },
      art: `<circle r="24" fill="var(--ghost)"/><circle cx="-8" cy="-5" r="4.5" fill="#dfe3f5"/><circle cx="8" cy="8" r="3" fill="#dfe3f5"/>` },

    // Fireflies: small, warm, and drifting nowhere. Decoys.
    { id: 'firefly1', x: 70,  y: 90,  anim: 'pulse', hit: { cy: 0, r: 22 }, art: `<circle r="5" fill="var(--warm-yellow)"/>` },
    { id: 'firefly2', x: 250, y: 100, anim: 'pulse', hit: { cy: 0, r: 22 }, art: `<circle r="4" fill="var(--warm-yellow)"/>` },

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
