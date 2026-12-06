// Area 3: Glowmoss Cave, a small cozy cave just past the lake (its round window looks back over the lake).
// Pure data, same rules as the other areas. Coordinates are in the 400x300 scene box; object art is drawn
// around the object's own origin (0,0). Keep the next-area arrow spot (about x 370, y 112) free.
// Everything is round and soft; nothing is sharp or dark. Sets come and go as in Area 2 (arrives / retires).
// Ghost 9: discover, hidden behind one of five look-alike boulders.
// Ghost 10: match 2 pairs of cute critters (snails, beetles); the glow-worms are the decoys. The critter set arrives when the boulders leave.
// Ghost 11: order 5 wall crystals from smallest to largest (scattered, so size is the only cue). The crystals
// are on the wall from the start, dim and
// untappable (arrives from 'dim'), and light up gently when ghost 10 is found, so nothing pops in. The critters settle
// down, dimmed and untappable (retires to 'dim'), instead of vanishing. The glow-worms are not part of ghost 10's
// puzzle (decoys until then) and stay awake for the finale.
// Ghost 12 (finale, chain): tap the three ceiling drips smallest to largest, then match the two glow-worms.
// Locked until ghost 11 is found (requires), so nothing has to appear or disappear.

// A smooth boulder standing with its base at (0,0); some have a tuft of glowing moss on top.
function boulder(r, moss) {
  return `<ellipse cy="${-r * 0.7}" rx="${r}" ry="${r * 0.75}" fill="var(--indigo-light)"/>
          <ellipse cx="${-r * 0.25}" cy="${-r * 0.95}" rx="${r * 0.5}" ry="${r * 0.25}" fill="#8a92e0" opacity="0.7"/>
          ${moss ? `<ellipse cx="${r * 0.3}" cy="${-r * 1.4}" rx="${r * 0.45}" ry="${r * 0.2}" fill="var(--ghost)" opacity="0.55"/>` : ''}`;
}

// A hanging drip: a soft rounded stalactite with a glowing tip, scaled by s. Its top edge is at (0,-30*s).
function drip(s) {
  return `<rect x="${-9 * s}" y="${-30 * s}" width="${18 * s}" height="${38 * s}" rx="${9 * s}" fill="var(--indigo-mid)"/>
          <circle cy="${9 * s}" r="${5 * s}" fill="var(--warm-yellow)"/>`;
}

// Cave critters for ghost 10. Both members of a pair use the same function. Each kind has its own silhouette
// and color. All stand with their base at (0,0); all are round and friendly.
const snail = () => `
  <ellipse cx="3" cy="-4" rx="15" ry="5" fill="var(--indigo-light)"/>
  <circle cx="15" cy="-8" r="4.5" fill="var(--indigo-light)"/>
  <path d="M15 -11 L17 -19 M18 -10 L22 -17" stroke="var(--indigo-light)" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="17" cy="-19" r="2" fill="var(--ghost)"/><circle cx="22" cy="-17" r="2" fill="var(--ghost)"/>
  <circle cx="-3" cy="-13" r="11" fill="var(--warm-peach)"/>
  <path d="M-3 -13 m-2 0 a2 2 0 1 1 4 0 a4.5 4.5 0 1 1 -9 0 a7 7 0 1 1 14 0" stroke="#e08f66" stroke-width="1.6" fill="none"/>`;

const beetle = () => `
  <path d="M-14 -3 A14 14 0 0 1 14 -3 Z" fill="var(--warm-yellow)"/>
  <path d="M0 -17 V-3" stroke="#e8b94a" stroke-width="1.6"/>
  <circle cx="-6" cy="-9" r="2" fill="var(--navy)"/><circle cx="6" cy="-9" r="2" fill="var(--navy)"/>
  <circle cx="-13" cy="-4" r="4.5" fill="var(--indigo-light)"/>
  <circle cx="-14" cy="-5" r="1.2" fill="var(--ghost)"/>
  <rect x="-9" y="-3" width="4" height="5" rx="2" fill="var(--indigo-light)"/><rect x="5" y="-3" width="4" height="5" rx="2" fill="var(--indigo-light)"/>`;

const worm = () => `
  <circle cx="14" cy="-6" r="5.5" fill="var(--warm-yellow)"/><circle cx="14" cy="-6" r="9" fill="var(--warm-yellow)" opacity="0.25"/>
  <circle cx="5" cy="-5" r="5" fill="var(--ghost)"/><circle cx="-4" cy="-8" r="5.5" fill="var(--ghost)"/>
  <circle cx="-13" cy="-7" r="6.5" fill="var(--ghost)"/>
  <circle cx="-15" cy="-9" r="1.3" fill="var(--navy)"/><circle cx="-10" cy="-9" r="1.3" fill="var(--navy)"/>
  <path d="M-15 -4.5 Q-12.5 -2 -10 -4.5" stroke="var(--navy)" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;

// Ghost 11's gems: a rounded diamond centered on (0,0) with half-height r.
const gem = r => `<polygon points="0,${-r} ${r * 0.7},0 0,${r} ${-r * 0.7},0" fill="var(--indigo-light)"
    stroke="var(--indigo-light)" stroke-width="${Math.max(3, r * 0.4)}" stroke-linejoin="round"/>
  <polygon points="${-r * 0.2},${-r * 0.7} ${r * 0.25},${-r * 0.1} ${-r * 0.3},${-r * 0.05}" fill="#b4baf0" opacity="0.8"/>`;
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
    <rect x="-1500" y="-1500" width="3400" height="3300" fill="url(#cave-dark)"/>`,

  // Ghost 9 hides behind the fourth boulder and drifts out and up beside it.
  ghosts: [
    { id: 'ghost9', start: { x: 262, y: 238 }, move: { dx: 23, dy: -35 },
      puzzle: { type: 'discover', target: 'boulder4' } },
    // The four ghosts end up in one even row (y 203, x 45 to 285) between the wall crystals and the floor critters.
    // Ghost 10 drifts up from the middle of the floor.
    { id: 'ghost10', start: { x: 190, y: 250 }, move: { dx: 15, dy: -47 },
      puzzle: { type: 'match', pairs: [['snailA', 'snailB'], ['beetleA', 'beetleB']] } },
    // Ghost 11 floats out from the wall crystals.
    { id: 'ghost11', start: { x: 230, y: 112 }, move: { dx: -105, dy: 91 },
      puzzle: { type: 'order', sequence: ['gem1', 'gem2', 'gem3', 'gem4', 'gem5'] } },
    // Ghost 12 (finale) drifts up from the first glow-worm and rests at the left end of the row.
    { id: 'ghost12', start: { x: 190, y: 284 }, move: { dx: -145, dy: -81 },
      puzzle: { type: 'chain', requires: 'ghost11', parts: [
        { type: 'order', sequence: ['drip2', 'drip3', 'drip1'] },     // small, medium, large
        { type: 'match', pairs: [['wormA', 'wormB']] },
      ] } },
  ],

  objects: [
    // Hanging drips: decoys until the finale, when they are ghost 12's order (small, medium, large; scattered).
    { id: 'drip1', x: 205, y: 52, anim: 'pulse', hit: { cy: 0, r: 30 }, art: drip(1.3) },   // large
    { id: 'drip2', x: 310, y: 62, anim: 'pulse', hit: { cy: 0, r: 22 }, art: drip(0.8) },   // small
    { id: 'drip3', x: 80,  y: 50, anim: 'pulse', hit: { cy: 0, r: 24 }, art: drip(1) },     // medium

    // Boulders (ghost 9): five look-alikes; one hides the ghost. They leave once the ghost is found.
    { id: 'boulder1', x: 38,  y: 262, retires: { after: 'ghost9', to: 'gone' }, anim: 'wiggle', hit: { cy: -16, r: 26 }, art: boulder(24, true) },
    { id: 'boulder2', x: 112, y: 268, retires: { after: 'ghost9', to: 'gone' }, anim: 'wiggle', hit: { cy: -14, r: 26 }, art: boulder(22, false) },
    { id: 'boulder3', x: 188, y: 262, retires: { after: 'ghost9', to: 'gone' }, anim: 'wiggle', hit: { cy: -15, r: 26 }, art: boulder(23, true) },
    { id: 'boulder4', x: 262, y: 266, retires: { after: 'ghost9', to: 'gone' }, anim: 'wiggle', hit: { cy: -15, r: 26 }, art: boulder(24, false) },
    { id: 'boulder5', x: 336, y: 262, retires: { after: 'ghost9', to: 'gone' }, anim: 'wiggle', hit: { cy: -14, r: 26 }, art: boulder(22, true) },

    // Critters (ghost 10), scattered over the floor and ledge. They appear after ghost 9 and leave after ghost 10.
    { id: 'snailA',  x: 55,  y: 284, arrives: { after: 'ghost9', from: 'hidden' }, retires: { after: 'ghost10', to: 'dim' }, anim: 'bounce', hit: { cy: -12, r: 24 }, art: snail() },
    { id: 'beetleA', x: 120, y: 255, arrives: { after: 'ghost9', from: 'hidden' }, retires: { after: 'ghost10', to: 'dim' }, anim: 'bounce', hit: { cy: -10, r: 24 }, art: beetle() },
    { id: 'wormA',   x: 190, y: 284, arrives: { after: 'ghost9', from: 'hidden' }, anim: 'wiggle', hit: { cy: -8,  r: 24 }, art: worm() },
    { id: 'snailB',  x: 300, y: 284, arrives: { after: 'ghost9', from: 'hidden' }, retires: { after: 'ghost10', to: 'dim' }, anim: 'bounce', hit: { cy: -12, r: 24 }, art: snail() },
    { id: 'beetleB', x: 360, y: 255, arrives: { after: 'ghost9', from: 'hidden' }, retires: { after: 'ghost10', to: 'dim' }, anim: 'bounce', hit: { cy: -10, r: 24 }, art: beetle() },
    { id: 'wormB',   x: 255, y: 262, arrives: { after: 'ghost9', from: 'hidden' }, anim: 'wiggle', hit: { cy: -8,  r: 24 }, art: worm() },
    // Decoys: single, never part of a pair.

    // Wall crystals (ghost 11): sizes grow 1 to 5; positions are scattered so size is the only order cue.
    // They sit dim and untappable until ghost 10 is found, then light up and stay lit.
    { id: 'gem1', x: 225, y: 118, arrives: { after: 'ghost10', from: 'dim' }, anim: 'pulse', hit: { cy: 0, r: 22 }, art: gem(9) },
    { id: 'gem2', x: 338, y: 160, arrives: { after: 'ghost10', from: 'dim' }, anim: 'pulse', hit: { cy: 0, r: 22 }, art: gem(13) },
    { id: 'gem3', x: 258, y: 78,  arrives: { after: 'ghost10', from: 'dim' }, anim: 'pulse', hit: { cy: 0, r: 24 }, art: gem(17) },
    { id: 'gem4', x: 176, y: 100, arrives: { after: 'ghost10', from: 'dim' }, anim: 'pulse', hit: { cy: 0, r: 26 }, art: gem(22) },
    { id: 'gem5', x: 300, y: 112, arrives: { after: 'ghost10', from: 'dim' }, anim: 'pulse', hit: { cy: 0, r: 30 }, art: gem(27) },
  ],
};
