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
