// Discover puzzle: tapping the target object reveals the ghost. Any other tap is harmless.
// Puzzle interface (shared by all puzzle types): handleTap(objectId) returns 'solved' or null.

export function createDiscover(ghost, state) {
  return {
    handleTap(objectId) {
      const isTarget = objectId === ghost.puzzle.target;
      return isTarget && !state.isFound(ghost.id) ? 'solved' : null;
    },

    // The object a hint should point at.
    nextId() {
      return ghost.puzzle.target;
    },
  };
}
