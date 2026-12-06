# Final playthrough checklist

Purpose: the Developer's last check of the whole game before the Dec 7 deadline. **Nothing here is checked yet.** Only the Developer marks a box. Record what you see in the Notes column, not what you think it means.

Live link: https://thearkx60.github.io/project-5/ (it serves `main`). Reload with the tab closed and reopened first, because Safari may cache old files.

**What the Agent already tested:** scripted runs in desktop headless Chrome (puzzle rules, area flow, cutscene flow and timing, tap-target sizes and overlaps), plus still screenshots. **Never tested by the Agent:** real touch, real sound, real animation motion, landscape, Android, other browsers. That is what this list is for.

## Before you start

| Item | Fill in |
|---|---|
| Date and time | |
| Phone model and browser (for example iPhone, Safari) | |
| Desktop browser | |
| Sound on? Silent switch? Volume? | |

## Part 1: Solution key (to move fast; skip it to test as a new player)

**Area 1, Moonlit Meadow**
1. Ghost 1: tap the lantern (left).
2. Ghost 2: tap the big tree.
3. Ghost 3: tap the three mushrooms, smallest to largest (left to right).
4. Ghost 4: tap the four stars, smallest to largest.

**Area 2, Lantern Lake** (a set fades in as the one before it is found)
5. Ghost 5: tap the middle lily pad (the lowest of the four).
6. Ghost 6: match the 2 frogs, then the 2 fish.
7. Ghost 7: match the 2 dragonflies, then the 2 butterflies.
8. Ghost 8: tap the 4 round stones, smallest to largest. The angular rock is a decoy.

**Area 3, Glowmoss Cave**
9. Ghost 9: tap the fourth boulder from the left.
10. Ghost 10: match the 2 snails, then the 2 beetles. (The glow-worms are decoys for now.)
11. Ghost 11: the wall crystals light up. Tap the 5 crystals, smallest to largest.
12. Ghost 12: tap the 3 ceiling drips, smallest to largest. Then match the 2 glow-worms.

After the last ghost of an area, wait for the celebration, then tap the glowing arrow at the right edge. Tap a cutscene to skip it.

## Part 2: Checks

Mark each box only after you saw it yourself. Use the Notes column for what happened.

### A. Whole game, on your phone (portrait)

| ✓ | Check | Notes |
|---|---|---|
| [ ] | All 12 ghosts can be found, start to finish, with no reload and nothing stuck | |
| [ ] | Nothing is cut off, nothing scrolls sideways, and the indicator at the top is readable | |
| [ ] | Every object you tap responds (animation, plus sound if on); empty space does nothing | |
| [ ] | Small things are comfortable to tap (smallest wall crystal, small stone, small mushroom, bank frogs) | |
| [ ] | Wrong taps in order and match puzzles reset quietly: no message, no harm | |
| [ ] | The first tap on a fresh load makes sound, and nothing plays before it | |
| [ ] | The arrow after each area is easy to see and works | |
| [ ] | Both cutscenes and the ending play smoothly and are not too long (about 6 s, 6 s, 10 s) | |
| [ ] | Tapping a cutscene skips it and never gets the game stuck | |
| [ ] | The ending: the notes climb as the ghosts go in, the top note comes with the last ghost, and nothing plays after | |
| [ ] | The replay arrow in the ending is a circular arrow, and tapping it restarts the game from Area 1 | |

### B. Hints (wait 15 seconds without tapping an object, in each spot)

| ✓ | Check | Notes |
|---|---|---|
| [ ] | Area 1: the next object glows and swells; tapping it clears the hint | |
| [ ] | Area 1: tapping the background does not clear the hint | |
| [ ] | Area 2: the hint points the right way for the lily pad, a match puzzle, and the stones | |
| [ ] | Area 3: the hint points the right way for the boulders, a match puzzle, the crystals, and the finale (drips, then worms) | |
| [ ] | Are 15 seconds the right wait? Too long, too short? | |

### C. Look and feel

| ✓ | Check | Notes |
|---|---|---|
| [ ] | The three areas look different from each other and cute, not scary (the cave especially) | |
| [ ] | Area 2 and Area 3 never look too crowded, including the very last screen of Area 3 | |
| [ ] | Things that fade in, light up, settle, or leave (set changes, wall crystals, critters) feel natural | |
| [ ] | Ghost reveals are noticeable even with sound off | |
| [ ] | The Spirit Scout looks like a ghost in a scout outfit, and the cutscene story is clear without text | |

### D. Other screens and settings

| ✓ | Check | Notes |
|---|---|---|
| [ ] | Phone in landscape: scene, indicator, cutscenes, and tap targets still work | |
| [ ] | Desktop with a mouse: everything works, nothing overlaps, and the scene fits the window | |
| [ ] | Desktop window resized narrow and wide: nothing is cut off | |
| [ ] | Sound off (muted): every ghost find is still clear from the animation alone | |
| [ ] | Optional, if you can: device setting "Reduce motion" on: the game and cutscenes still work | |
| [ ] | Optional: a different browser (for example Chrome on desktop and Safari on phone) behaves the same | |

### E. Someone who has never seen the game (closes the spec §3 check)

Give one person the link with no explanation beyond "play this", and note what they do. Use `playtest-sheet.md` to record it. Keep it non-identifying.

| ✓ | Check | Notes |
|---|---|---|
| [ ] | They find the first ghosts without help | |
| [ ] | They learn the order puzzles from size alone (no reading) | |
| [ ] | They understand match puzzles without explanation | |
| [ ] | They reach the ending on their own | |
| [ ] | Where did they hesitate or get stuck? | |

## Part 3: What to send back

For anything that failed or felt wrong, write: the check, the device, what happened, and when it happened (for example "after finding ghost 7"). Do not guess the cause; the Agent will investigate. Anything you cannot finish by the deadline gets listed honestly in the Dec 7 breakdown as untested.
