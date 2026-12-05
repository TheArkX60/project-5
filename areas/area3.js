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

  // Background art: layered rock that darkens toward the edges, an arched cave mouth onto the night lake,
  // tapering stalactites above and rounded stalagmites below.
  scenery: `
    <defs>
      <clipPath id="mouth"><path d="M-40 215 V120 Q-40 50 40 38 Q130 28 150 120 V215 Z"/></clipPath>
      <radialGradient id="cave-dark" gradientUnits="userSpaceOnUse" cx="215" cy="165" r="300">
        <stop offset="0.35" stop-color="var(--navy)" stop-opacity="0"/>
        <stop offset="1" stop-color="var(--navy)" stop-opacity="0.92"/>
      </radialGradient>
    </defs>
    <rect x="-1500" y="-1500" width="3400" height="3300" fill="#252a5c"/>
    <!-- rough rock: overlapping rounded lumps in slightly different dark tones -->
    <ellipse cx="250" cy="70" rx="80" ry="46" fill="#2c3268"/><ellipse cx="330" cy="130" rx="60" ry="40" fill="#21265a"/>
    <ellipse cx="190" cy="140" rx="70" ry="36" fill="#2a3066"/><ellipse cx="380" cy="60" rx="46" ry="34" fill="#2e346c"/>
    <ellipse cx="60" cy="190" rx="50" ry="30" fill="#2a3066"/><ellipse cx="300" cy="185" rx="64" ry="26" fill="#21265a"/>
    <!-- the cave mouth: an arch to the outside, with the starry night lake beyond -->
    <path d="M-48 215 V120 Q-48 42 40 30 Q140 20 160 120 V215 Z" fill="#171c47"/>
    <g clip-path="url(#mouth)">
      <rect x="-60" y="0" width="240" height="230" fill="var(--navy)"/>
      <circle cx="30" cy="70" r="1.6" fill="var(--ghost)"/><circle cx="95" cy="58" r="1.3" fill="var(--ghost)"/>
      <circle cx="120" cy="92" r="1.6" fill="var(--ghost)"/><circle cx="62" cy="48" r="1.2" fill="var(--ghost)"/>
      <circle cx="10" cy="100" r="1.2" fill="var(--ghost)"/>
      <path d="M-60 140 Q10 128 70 138 T180 136 V230 H-60 Z" fill="#232a63"/>
      <path d="M-60 175 Q20 160 80 172 T180 170 V230 H-60 Z" fill="#1d2252"/>
    </g>
    <!-- ceiling: dark, with rounded stalactites that taper -->
    <path d="M-1500 -1500 H1900 V14 H372 Q366 34 358 52 Q350 34 344 14 H282 Q274 30 266 40 Q258 30 252 14 H160 Q148 30 138 48 Q128 30 120 14 H30 Q22 28 14 38 Q6 28 0 14 H-1500 Z" fill="#161b43"/>
    <!-- floor: rounded stalagmites rise from the dark floor -->
    <path d="M-1500 218 H0 Q100 198 200 214 T400 206 H1900 V1800 H-1500 Z" fill="#1a1f4a"/>
    <path d="M-1500 262 H0 Q120 246 240 262 T400 256 H1900 V1800 H-1500 Z" fill="#141944"/>
    <path d="M214 214 Q222 190 230 214 Z M236 214 Q240 200 245 214 Z M388 206 Q396 184 404 206 Z" fill="#2a3066"/>
    <!-- soft glow from a patch of crystals in the back (decoration; not tappable) -->
    <g opacity="0.8">
      <polygon points="296,150 302,128 308,150" fill="var(--indigo-light)"/><polygon points="306,150 313,120 320,150" fill="#8a92e0"/>
      <polygon points="318,150 323,134 328,150" fill="var(--indigo-light)"/>
      <ellipse cx="312" cy="150" rx="34" ry="10" fill="var(--ghost)" opacity="0.12"/>
    </g>
    <rect x="-1500" y="-1500" width="3400" height="3300" fill="url(#cave-dark)"/>`,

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
