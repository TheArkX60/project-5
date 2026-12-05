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

  // How many of the given ghosts (an area's list) are found.
  countFound: ghosts => ghosts.filter(g => found.has(g.id)).length,

  // Calls fn(ghostId) whenever a ghost is newly found. Returns a function that stops the calls.
  onChange(fn) {
    listeners.push(fn);
    return () => listeners.splice(listeners.indexOf(fn), 1);
  },
};
