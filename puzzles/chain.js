// Chain puzzle: several puzzles solved one after another, such as an order and then a match.
// The parts are ordinary puzzle modules; this one only passes taps to the current part and moves on when
// that part is solved. It follows the shared puzzle interface (see order.js):
//   'solved'   the last part was just solved
//   'progress' a part was solved, or a part reported progress, with more to go
//   'reset' / null   as reported by the current part
// Each part config is a puzzle config of its own, e.g. { type: 'order', sequence: [...] }.

export function createChain(ghost, state, modules) {
  // Each part is built as if it were the ghost's only puzzle, so it needs no chain-specific code.
  const parts = ghost.puzzle.parts.map(cfg => modules[cfg.type]({ id: ghost.id, puzzle: cfg }, state));
  let stage = 0; // index of the part being solved

  return {
    ids: parts.flatMap(p => p.ids), // every object this puzzle can light

    handleTap(objectId) {
      if (state.isFound(ghost.id)) return null;
      const result = parts[stage].handleTap(objectId);
      if (result !== 'solved') return result;
      stage++;
      return stage === parts.length ? 'solved' : 'progress';
    },

    // The object a hint should point at: whatever the current part needs next.
    nextId() {
      return parts[Math.min(stage, parts.length - 1)].nextId();
    },

    // Objects currently lit: finished parts stay lit, plus the current part's progress.
    litIds() {
      return parts.flatMap(p => p.litIds());
    },
  };
}
