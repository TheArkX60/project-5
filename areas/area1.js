// Area 1: Moonlit Meadow. Pure data: scenery, tappable objects, and (later) ghosts and puzzles.
// Coordinates are in the 400x300 scene box. Object art is drawn around the object's own origin (0,0):
// stars/moon/pond are centered there, trees/mushrooms/lantern stand with their base there.
// Scenery may bleed past the box; tappable objects must stay inside it so they are never cropped.

// A five-point star centered on (0,0) with outer radius r.
function star(r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(rad * Math.cos(a)).toFixed(1)},${(rad * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="var(--warm-yellow)"/>`;
}

function mushroom(r) {
  return `<rect x="${-r * 0.3}" y="${-r * 0.9}" width="${r * 0.6}" height="${r * 0.9}" rx="${r * 0.2}" fill="var(--ghost)"/>
          <path d="M${-r} ${-r * 0.8} A${r} ${r} 0 0 1 ${r} ${-r * 0.8} Z" fill="var(--warm-peach)"/>
          <circle cx="${-r * 0.35}" cy="${-r * 1.25}" r="${r * 0.14}" fill="var(--ghost)"/>
          <circle cx="${r * 0.3}" cy="${-r * 1.1}" r="${r * 0.11}" fill="var(--ghost)"/>`;
}

function tree(s) {
  return `<rect x="${-6 * s}" y="${-40 * s}" width="${12 * s}" height="${40 * s}" rx="${3 * s}" fill="var(--indigo-light)"/>
          <circle cx="0" cy="${-62 * s}" r="${30 * s}" fill="var(--indigo-mid)"/>
          <circle cx="${-22 * s}" cy="${-46 * s}" r="${20 * s}" fill="var(--indigo-mid)"/>
          <circle cx="${22 * s}" cy="${-46 * s}" r="${20 * s}" fill="var(--indigo-mid)"/>`;
}

export const area1 = {
  name: 'Moonlit Meadow',
  label: 'A moonlit meadow at night',

  // Background art. Not tappable, never glows.
  scenery: `
    <rect x="-1500" y="-1500" width="3400" height="1800" fill="var(--navy)"/>
    <path d="M-1500 170 H0 Q60 140 120 165 T250 160 T400 150 H1900 V1800 H-1500 Z" fill="#1a2150"/>
    <path d="M-1500 210 H0 Q100 170 200 205 T400 190 H1900 V1800 H-1500 Z" fill="var(--indigo)"/>
    <path d="M-1500 250 H0 Q120 225 240 250 T400 240 H1900 V1800 H-1500 Z" fill="var(--ground)"/>`,

  // Ghosts. start = where the reveal begins, move = how far it travels (it rests at start + move).
  // puzzle.type picks the puzzle module. Order puzzles go smallest to largest.
  ghosts: [
    { id: 'ghost1', start: { x: 28,  y: 160 }, move: { dx: 14, dy: -50 },
      puzzle: { type: 'discover', target: 'lantern' } },
    { id: 'ghost2', start: { x: 100, y: 160 }, move: { dx: 60, dy: -20 },   // starts hidden behind the big tree
      puzzle: { type: 'discover', target: 'bigTree' } },
    { id: 'ghost3', start: { x: 272, y: 225 }, move: { dx: 0, dy: -55 },
      puzzle: { type: 'order', sequence: ['mushroom1', 'mushroom2', 'mushroom3'] } },
    { id: 'ghost4', start: { x: 200, y: 110 }, move: { dx: 0, dy: -15 },
      puzzle: { type: 'order', sequence: ['star1', 'star2', 'star3', 'star4'] } },
  ],

  // Tappable objects. anim names map to shared CSS animations in styles.css.
  // hit: invisible tap circle (and glow halo) in the object's own coordinates; radius >= 22 for a 44 px target.
  objects: [
    { id: 'moon',   x: 320, y: 55,  anim: 'pulse',  hit: { cy: 0,   r: 30 },
      art: `<circle r="26" fill="var(--ghost)"/><circle cx="-8" cy="-6" r="5" fill="#dfe3f5"/><circle cx="9" cy="9" r="3.5" fill="#dfe3f5"/>` },

    { id: 'star1',  x: 60,  y: 45,  anim: 'pulse',  hit: { cy: 0,   r: 24 }, art: star(7) },
    { id: 'star2',  x: 140, y: 75,  anim: 'pulse',  hit: { cy: 0,   r: 24 }, art: star(9) },
    { id: 'star3',  x: 205, y: 38,  anim: 'pulse',  hit: { cy: 0,   r: 24 }, art: star(12) },
    { id: 'star4',  x: 255, y: 95,  anim: 'pulse',  hit: { cy: 0,   r: 24 }, art: star(15) },

    { id: 'bigTree',   x: 100, y: 205, anim: 'wiggle', hit: { cy: -55, r: 46 }, art: tree(1) },
    { id: 'smallTree', x: 365, y: 205, anim: 'wiggle', hit: { cy: -35, r: 34 }, art: tree(0.7) },

    { id: 'lantern', x: 28, y: 232, anim: 'pulse', hit: { cy: -45, r: 28 },
      art: `<rect x="-2.5" y="-50" width="5" height="50" fill="var(--indigo-light)"/>
            <rect x="-9" y="-72" width="18" height="24" rx="5" fill="var(--warm-yellow)"/>
            <rect x="-5" y="-68" width="10" height="16" rx="3" fill="#fff3c4"/>
            <rect x="-11" y="-76" width="22" height="5" rx="2.5" fill="var(--indigo-light)"/>` },

    { id: 'pond', x: 150, y: 270, anim: 'ripple', hit: { cy: 0, r: 26 },
      art: `<ellipse rx="38" ry="12" fill="var(--indigo-mid)"/><ellipse rx="30" ry="8" fill="var(--indigo-light)" opacity="0.55"/>` },

    { id: 'mushroom1', x: 222, y: 262, anim: 'bounce', hit: { cy: -8,  r: 24 }, art: mushroom(9) },
    { id: 'mushroom2', x: 272, y: 262, anim: 'bounce', hit: { cy: -12, r: 24 }, art: mushroom(13) },
    { id: 'mushroom3', x: 328, y: 262, anim: 'bounce', hit: { cy: -16, r: 26 }, art: mushroom(18) },
  ],
};
