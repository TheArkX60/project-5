// Order puzzle: tap the objects in sequence. Each correct tap lights its object and counts as progress.
// Any tap that is not the next step (another object, scenery, or a repeat) resets progress to zero,
// with no penalty. If that tap happens to be the first step, it starts the sequence again at step 1.
//
// Puzzle interface (shared by all puzzle types): handleTap(objectId) returns
//   'solved'   the last step was just tapped
//   'progress' a correct step, more to go
//   'reset'    progress was lost
//   null       nothing happened (already found, or no progress to lose)
// Progress lives here and nowhere else; litIds() tells the scene which objects to show lit,
// and nextId() tells hints which object to point at.

export function createOrder(ghost, state) {
  const sequence = ghost.puzzle.sequence;
  let step = 0; // how many steps are correct so far

  return {
    ids: sequence, // every object this puzzle can light

    handleTap(objectId) {
      if (state.isFound(ghost.id)) return null;

      if (objectId === sequence[step]) {
        step++;
        return step === sequence.length ? 'solved' : 'progress';
      }

      if (step === 0) return null;          // nothing to lose
      step = objectId === sequence[0] ? 1 : 0;
      return 'reset';
    },

    // The object a hint should point at: the next step in the sequence.
    nextId() {
      return sequence[step];
    },

    // Objects currently lit: the correct steps so far, or the whole sequence once solved.
    litIds() {
      return sequence.slice(0, step);
    },
  };
}
