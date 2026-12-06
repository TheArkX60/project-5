# Tests

Automated checks that anyone can rerun. They run the real game in headless Chrome on your computer; nothing is installed or sent anywhere.

## Run them

You need Python 3 and Chrome (or Chromium or Edge). From the project folder:

```
python tests/run.py                 # every test page
python tests/run.py layout          # only pages whose name contains "layout"
CHROME="C:/path/to/chrome.exe" python tests/run.py     # if Chrome is not found
```

It prints one `PASS` or `FAIL` line per check and ends with `ALL PASSED` or the number that failed (exit code 1 if any failed). A full run takes a few seconds (the page's virtual clock runs much faster than real time).

## What each page checks

| Page | What it checks |
|---|---|
| `rules.html` | The puzzle modules (discover, order, match, chain) with a fake state: every rule in `spec.md` sections 4-5c, including the reset rules and hints. |
| `layout.html` | Every area's data: object ids are unique; puzzles refer to real objects; tap circles are inside the 400x300 box and at least 22 radius (44 px); no two tap circles that are on screen together overlap; resting ghosts are 50 px apart and not under a tap circle. |
| `responsive.html` | The real game at five screen sizes (small and normal phone portrait, phone landscape, tablet, desktop): nothing scrolls sideways, the header never overlaps the scene, the scene fills the rest of the screen, and the logo badge in the header loads. It also prints the measured header and scene sizes. |
| `playthrough.html` | The real game, tapped from the first tap to the ending: every ghost, wrong taps, decoys, sets that come and go, the finale lock, both cutscenes (skip and run to the end), the ending's sound timing, and that no script errors happen. |

## What they do not check

- **How it looks and feels.** Headless Chrome freezes animations on its virtual clock, so motion, the look of the art, and sound are not tested. Those are checked by eye and ear (see `../final-checklist.md`).
- **Real devices.** Touch, a phone's Safari or Chrome, audio unlock, the silent switch, landscape, and other browsers are checked by hand.
- **Whether a new player understands it.** That needs a person (`../playtest-sheet.md`).

## Adding a check

Add a line to the page that owns it: `check('what should be true', condition)`. A new area is picked up by `layout.html` once it is added to its import list. To see that a test can fail, break the thing it protects on purpose and run it again; the tests here were checked that way.
