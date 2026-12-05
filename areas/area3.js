// Area 3: Glowmoss Cave, a small cozy cave just past the lake (its round window looks back over the lake).
// Pure data, same rules as the other areas. Coordinates are in the 400x300 scene box; object art is drawn
// around the object's own origin (0,0). Keep the next-area arrow spot (about x 370, y 112) free.
// Everything is round and soft; nothing is sharp or dark. Sets come and go as in Area 2 (appearsAfter / goesAfter).
// Ghost 9: discover, hidden behind one of five look-alike boulders. Ghosts 10-12 come in later checkpoints.

// A smooth boulder standing with its base at (0,0); some have a tuft of glowing moss on top.
function boulder(r, moss) {
  return `<ellipse cy="${-r * 0.7}" rx="${r}" ry="${r * 0.75}" fill="var(--indigo-light)"/>
          <ellipse cx="${-r * 0.25}" cy="${-r * 0.95}" rx="${r * 0.5}" ry="${r * 0.25}" fill="#8a92e0" opacity="0.7"/>
          ${moss ? `<ellipse cx="${r * 0.3}" cy="${-r * 1.4}" rx="${r * 0.45}" ry="${r * 0.2}" fill="var(--ghost)" opacity="0.55"/>` : ''}`;
}

// A hanging drip: a soft rounded stalactite with a glowing tip. Its top edge is at (0,-30).
function drip() {
  return `<rect x="-9" y="-30" width="18" height="38" rx="9" fill="var(--indigo-mid)"/>
          <circle cy="9" r="5" fill="var(--warm-yellow)"/>`;
}

export const area3 = {
  name: 'Glowmoss Cave',
  label: 'A cozy glowing cave at night',

  // Background art: a smooth cave wall with a round window onto the night lake, soft ceiling drips,
  // glowing moss patches, and a rounded floor.
  scenery: `
    <defs><clipPath id="window"><ellipse cx="95" cy="92" rx="62" ry="54"/></clipPath></defs>
    <rect x="-1500" y="-1500" width="3400" height="3300" fill="var(--indigo)"/>
    <ellipse cx="95" cy="92" rx="70" ry="62" fill="var(--indigo-mid)"/>
    <g clip-path="url(#window)">
      <rect x="0" y="0" width="200" height="200" fill="var(--navy)"/>
      <circle cx="60" cy="68" r="1.6" fill="var(--ghost)"/><circle cx="120" cy="58" r="1.3" fill="var(--ghost)"/>
      <circle cx="140" cy="84" r="1.6" fill="var(--ghost)"/><circle cx="82" cy="50" r="1.2" fill="var(--ghost)"/>
      <path d="M0 108 Q60 98 120 106 T200 104 V200 H0 Z" fill="#232a63"/>
    </g>
    <path d="M-1500 -1500 H1900 V12 Q1700 28 1500 12 H60 Q40 36 22 12 Q-20 30 -60 10 H-1500 Z" fill="var(--ground)"/>
    <rect x="120" y="4" width="22" height="30" rx="11" fill="var(--ground)"/>
    <rect x="250" y="4" width="26" height="22" rx="13" fill="var(--ground)"/>
    <rect x="350" y="4" width="20" height="34" rx="10" fill="var(--ground)"/>
    <ellipse cx="300" cy="150" rx="34" ry="9" fill="var(--ghost)" opacity="0.1"/>
    <ellipse cx="30" cy="190" rx="26" ry="7" fill="var(--ghost)" opacity="0.1"/>
    <path d="M-1500 215 H0 Q100 195 200 212 T400 205 H1900 V1800 H-1500 Z" fill="var(--ground)"/>
    <path d="M-1500 262 H0 Q120 245 240 262 T400 256 H1900 V1800 H-1500 Z" fill="#171c47"/>`,

  // Ghost 9 hides behind the fourth boulder and drifts out and up beside it.
  ghosts: [
    { id: 'ghost9', start: { x: 262, y: 238 }, move: { dx: 0, dy: -40 },
      puzzle: { type: 'discover', target: 'boulder4' } },
  ],

  objects: [
    // Hanging drips (decoys that stay all area).
    { id: 'drip1', x: 205, y: 50, anim: 'pulse', hit: { cy: 0, r: 24 }, art: drip() },
    { id: 'drip2', x: 310, y: 62, anim: 'pulse', hit: { cy: 0, r: 24 }, art: drip() },

    // Boulders (ghost 9): five look-alikes; one hides the ghost. They leave once the ghost is found.
    { id: 'boulder1', x: 38,  y: 262, goesAfter: 'ghost9', anim: 'wiggle', hit: { cy: -16, r: 26 }, art: boulder(24, true) },
    { id: 'boulder2', x: 112, y: 268, goesAfter: 'ghost9', anim: 'wiggle', hit: { cy: -14, r: 26 }, art: boulder(22, false) },
    { id: 'boulder3', x: 188, y: 262, goesAfter: 'ghost9', anim: 'wiggle', hit: { cy: -15, r: 26 }, art: boulder(23, true) },
    { id: 'boulder4', x: 262, y: 266, goesAfter: 'ghost9', anim: 'wiggle', hit: { cy: -15, r: 26 }, art: boulder(24, false) },
    { id: 'boulder5', x: 336, y: 262, goesAfter: 'ghost9', anim: 'wiggle', hit: { cy: -14, r: 26 }, art: boulder(22, true) },
  ],
};
