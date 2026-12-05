// Small helpers shared by the cutscene files: a drift-off path, a sparkle, and a glow.

// An actor that fades in at (x, y), waits, then drifts off to (outX, outY) and fades out.
// inMs / driftStartMs / driftEndMs are times in the scene; the scene lasts `total` ms.
export function stayThenLeave(x, y, outX, outY, { inAt = 0, inMs = 900, driftStart, driftEnd, total, outScale = 0.9 }) {
  return {
    duration: total,
    points: [
      { t: 0, x, y, s: 0.6, o: 0 },
      { t: inAt, o: 0 },
      { t: inAt + inMs, s: 1, o: 1 },
      { t: driftStart },
      { t: driftEnd, x: outX, y: outY, s: outScale, o: 0 },
      { t: total },
    ],
  };
}

// A scenery glow or sparkle that fades in and out: o values at given times.
export function glow(duration, points) {
  return { duration, points: [{ t: 0, o: 0 }, ...points, { t: duration }] };
}

export const sparkle = (id, x, y, r = 3) => `<circle id="${id}" cx="${x}" cy="${y}" r="${r}" fill="var(--ghost)" opacity="0"/>`;
