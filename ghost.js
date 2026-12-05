// The ghost's look, drawn once and shared by the scene reveal and the collection indicator.
// Centered on (0,0), about 30 wide and 46 tall.

export const GHOST_BODY_PATH =
  'M-15 20 V-5 A15 15 0 0 1 15 -5 V20 Q11.25 27 7.5 20 T0 20 T-7.5 20 T-15 20 Z';

export const GHOST_FACE = `
  <circle cx="-5" cy="-4" r="2.3" fill="var(--navy)"/>
  <circle cx="5" cy="-4" r="2.3" fill="var(--navy)"/>
  <path d="M-3.5 3 Q0 6.5 3.5 3" fill="none" stroke="var(--navy)" stroke-width="1.6" stroke-linecap="round"/>`;

// Full ghost: body plus face.
export const GHOST_ART = `<path d="${GHOST_BODY_PATH}" fill="var(--ghost)"/>${GHOST_FACE}`;

// The Spirit Scout: a regular ghost in a little scout outfit (round hat with a band, neckerchief, badge).
// Seen only in cutscenes. The hat is its own group (id "hat") so a scene can tip it.
export const SCOUT_ART = `${GHOST_ART}
  <polygon points="-9,6 9,6 0,17" fill="var(--warm-yellow)"/>
  <circle cx="0" cy="11" r="1.6" fill="var(--navy)"/>
  <g id="hat">
    <ellipse cx="0" cy="-19" rx="16" ry="3.6" fill="var(--indigo-light)"/>
    <path d="M-10 -19 Q-10 -33 0 -33 Q10 -33 10 -19 Z" fill="var(--indigo-light)"/>
    <rect x="-10" y="-24" width="20" height="3.4" fill="var(--warm-peach)"/>
  </g>`;
