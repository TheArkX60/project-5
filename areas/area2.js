// Area 2: PLACEHOLDER for checkpoint 9 (multi-area plumbing). Checkpoint 10 replaces it with the real area.
// One tappable object and one discover ghost, just enough to prove the switch from Area 1 works.
export const area2 = {
  name: 'Area 2 (placeholder)',
  label: 'A placeholder area',
  scenery: `
    <rect x="-1500" y="-1500" width="3400" height="1800" fill="var(--indigo)"/>
    <path d="M-1500 200 H1900 V1800 H-1500 Z" fill="var(--ground)"/>`,
  ghosts: [
    { id: 'ghost5', start: { x: 200, y: 180 }, move: { dx: 0, dy: -40 },
      puzzle: { type: 'discover', target: 'rock' } },
  ],
  objects: [
    { id: 'rock', x: 200, y: 250, anim: 'bounce', hit: { cy: -10, r: 28 },
      art: `<ellipse rx="26" ry="16" cy="-12" fill="var(--indigo-light)"/>` },
  ],
};
