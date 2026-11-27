// Hints: if the player makes no tap for a while, the object that is the next step toward the first
// unfound ghost pulses with a bigger glow. Free, silent, and affects no puzzle. Any tap clears it and
// restarts the wait. Idea: a lost ghost unintentionally helping the player find it.

const HINT_DELAY_MS = 15000; // idle time before a nudge

// puzzles: [{ ghost, puzzle }] in ghost order; each puzzle's nextId() names the object to point at.
export function startHints(svg, puzzles, state) {
  let timer = null;

  function clearHint() {
    svg.querySelectorAll('.obj.hint').forEach(el => el.classList.remove('hint'));
  }

  function showHint() {
    const next = puzzles.find(p => !state.isFound(p.ghost.id));
    if (!next) return;                                  // everything found: no more nudges
    const id = next.puzzle.nextId();
    svg.querySelector(`[data-id="${id}"]`).classList.add('hint');
  }

  // Any tap anywhere (even empty space) counts as activity.
  function restart() {
    clearHint();
    clearTimeout(timer);
    timer = setTimeout(showHint, HINT_DELAY_MS);
  }

  document.addEventListener('pointerdown', restart);
  restart();
}
