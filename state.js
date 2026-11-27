// State: which ghosts are found. The single source of truth; the indicator reads from here
// and never keeps its own copy. Nothing is saved between visits (stretch goal).

const found = new Set();
const listeners = [];

export const state = {
  isFound: id => found.has(id),
  count: () => found.size,

  // Marks a ghost found and tells listeners. Returns false if it was already found.
  markFound(id) {
    if (found.has(id)) return false;
    found.add(id);
    listeners.forEach(fn => fn(id));
    return true;
  },

  // Calls fn(ghostId) whenever a ghost is newly found.
  onChange: fn => listeners.push(fn),
};
