// Match puzzle: find each pair of identical objects. Tap one (it lights), then tap its twin (the pair
// locks and stays lit). Any other second tap just un-lights the first, with no penalty; if that tap is
// itself a pair member it becomes the new first pick, the same way an order puzzle restarts.
// Locked pairs are never lost.
//
// Puzzle interface (shared by all puzzle types): handleTap(objectId) returns
//   'solved'   the last pair was just locked
//   'progress' a first pick or a locked pair, more to go
//   'reset'    the first pick was dropped (a new pick may have started)
//   null       nothing happened (already found, or the tap is not part of this puzzle)

export function createMatch(ghost, state) {
  const pairs = ghost.puzzle.pairs;               // e.g. [['circleA', 'circleB'], ['diamondA', 'diamondB']]
  const ids = pairs.flat();
  const locked = new Set();                       // object ids in locked pairs
  let picked = null;                              // the first pick of a pair, or null

  const twinOf = id => pairs.find(p => p.includes(id)).find(x => x !== id);

  return {
    ids, // every object this puzzle can light

    handleTap(objectId) {
      if (state.isFound(ghost.id)) return null;
      const inPuzzle = ids.includes(objectId) && !locked.has(objectId);

      if (picked === null) {
        if (!inPuzzle) return null;               // nothing to lose
        picked = objectId;
        return 'progress';
      }

      if (objectId === twinOf(picked)) {          // a match: lock both
        locked.add(picked).add(objectId);
        picked = null;
        return locked.size === ids.length ? 'solved' : 'progress';
      }

      picked = inPuzzle && objectId !== picked ? objectId : null; // wrong tap (or a repeat): drop the pick
      return 'reset';
    },

    // The object a hint should point at: the twin of the current pick, or the first unmatched object.
    nextId() {
      return picked !== null ? twinOf(picked) : ids.find(id => !locked.has(id));
    },

    // Objects currently lit: locked pairs plus the first pick.
    litIds() {
      return picked === null ? [...locked] : [...locked, picked];
    },
  };
}
