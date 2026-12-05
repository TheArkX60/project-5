# Plan

> EDITING DIRECTIVE: DEVELOPER AND AGENT EDIT THIS FILE COLLABORATIVELY. THE DEVELOPER MUST REVIEW AND APPROVE ITS CONTENT.

Purpose: Track the five-week map, the next build checkpoints, testing, and simplification reviews.

## Working agreement

Developer: Choose priorities, plan only the next few checkpoints in detail, test results directly, and keep the map current.

Agent: Read the project documents and inspect the project. Where practical, keep each checkpoint small enough to run and judge. Do not expand scope or mark the Developer's verification complete.

When you begin this step, start a fresh chat so its transcript stays clean. For example:

`Read the project documents, inspect the project, and help me complete the next checkpoint.`

## Five-week map

The pitch map assumed Areas 1-2 by Nov 16 and Area 3 by Nov 30. No code was written in Phases 2-3 (documents only), so the map is reset to what can ship. Status: **Approved by Developer, Nov 27** (Nov 29 may have issues, so checkpoint 6-7 dates may slip; sound is already first on the cut line).

| Phase | Dates | Plan now |
|---|---|---|
| 2: Prove the core | Nov 2-9 | Done as documents only: pitch, research, story/scope/puzzle plan. No build. |
| 3: Revise, expand | Nov 9-16 | Spec drafted Nov 27 (late). No build. |
| 4: Revise, expand | Nov 16-30 | **Area 1 complete on a public link, ready for peer review Nov 30** (4 ghosts, checkpoints 1-7 below). |
| 5: Finish and showcase | Nov 30-Dec 7 | Peer-review fixes first. Then, as time allows and in this order: Area 2 and the match puzzle, collection screen, Area 3. Then final verification, breakdown, debrief. |

Dec 7 is the final deadline, so Areas 2-3 are at risk. Decide at the Nov 30 review how much of Phase 5 goes to new content versus polish. Stretch goals stay out. Updating `research.md`/pitch scope is the Developer's call; the Dec 7 breakdown must state honestly what shipped.

## Checkpoints

Each checkpoint is small enough to run and judge, and is tested against the `spec.md` section named in brackets. After each one, re-check earlier behavior still works, then commit. Target dates assume Nov 27 is day one.

**Cut line:** if behind, drop in this order: sound (7), Ghost 4's puzzle (keep 3 ghosts), hint polish. Visual response, 4 findable ghosts, and the indicator are the minimum.

1. **Public link (Nov 27).** `index.html`, CSS variables for the palette, fonts, and a placeholder scene pushed to GitHub, with Pages turned on.
   - Produces: a live URL. Test: opens on a real phone and a desktop with no console errors [§1]. Fonts: confirm the Fredoka/Nunito licenses (SIL OFL, unverified) and self-host or load from Google Fonts.
2. **Scene and tap response (Nov 27-28).** `areas/area1.js` data, `scene.js` draws SVG scenery, taps routed to objects. Tappable objects animate; warm glow only on tappable things. Responsive layout, 44 px targets, touch and mouse.
   - Test: tap every object; empty space is harmless; portrait, landscape, desktop, no horizontal scroll [§2, §8].
3. **State, discover puzzles, indicator (Nov 28).** `state.js`, `puzzles/discover.js`, ghosts 1 and 2 with reveal animation, ghost icons indicator (reads only from state, updates immediately).
   - Test: both ghosts findable; non-target taps never block; found ghosts stay found until reload [§3, §4, §7].
4. **Order puzzles (Nov 28-29).** `puzzles/order.js`, ghosts 3 and 4, per-tap progress, gentle reset with no message or penalty. Try one order-display mechanism first (the Open item; for example a brightness or size cue). Decide by watching someone play, and record the result in `spec.md`.
   - Test: order learnable without reading; partial progress acknowledged; wrong tap restarts [§5].
5. **Hints and all-found moment (Nov 29).** Try one hint mechanism first (idle glow or button; Open item). Small "all found" moment when 4 of 4 are found.
   - Test: a stuck player gets a nudge toward each unfound ghost at no cost [§6, §3].
6. **Real-player test, first pass (Nov 29).** One person who has not seen the game plays on their own phone without help. Fix the blockers found.
   - Test: the spec §3 check, can they find all 4 unaided. Use `playtest-sheet.md` to record it.
7. **Sound, where time allows (Nov 29-30).** `audio.js`: unlock on first tap, named sounds, generated Web Audio fallback. Record the source and license of any external sound in `research.md`.
   - Test: first tap on a fresh load makes sound and nothing plays earlier; sound-off play still shows every ghost find [§1, §2, §8].
8. **Peer-review build (Nov 30).** Final check on phone and desktop, public link verified, `commit-log.txt` exported, transcript saved, snapshot ZIP.

### Phase 5 checkpoints (approved by Developer, Dec 5)

Scope: Areas 2 and 3, 4 ghosts each, the new match puzzle. No peer-review fixes came back, other than "finish the game". Match cue to try first: shared shape and color (tap one, it lights; tap its twin, the pair locks; a wrong second tap un-lights both, no message or penalty). Cutscenes are wanted only after everything else works. If behind, cut Area 3 ghosts before cutting final verification, the breakdown, and the debrief. The collection screen is not scheduled; the Developer decides whether it goes ahead of Area 3.

9. **Multi-area plumbing, no new content.** `main.js` runs a list of areas; scene, indicator, and hints reset per area; a wordless glowing arrow appears after the "all found" moment and starts the next area. Test: Area 1 behaves as before; the arrow reaches a placeholder Area 2 [§3, §7].
10. **Area 2 scenery and ghost 5** (discover, hidden, with decoys).
11. **Match puzzle (`puzzles/match.js`), ghosts 6 (2 pairs) and 7 (3 pairs).** Record the cue result in `spec.md`.
12. **Ghost 8** (order with a decoy), finishing Area 2.
13. **Area 3, ghosts 9-12** (plan in detail after Area 2 works).
14. **Final verification, simplification review, breakdown, debrief** (due Dec 7).
15. **Only if time remains: short wordless cutscenes between areas and a small ending.**

## Polish later (Developer's list, Nov 27)

Visual tweaks deferred until the puzzle checkpoints work. In priority order:
1. **Pond:** still needs a clearer separation from the path and grass (moved down once at `608f29e`; Developer wants a further visual pass).
2. **Lantern and left tree:** place them at the path's edge or just off it, not on it. The right tree is the good example.
3. **Mushrooms:** move down so all three are clearly off the path.
4. Other layout tweaks from later play-testing.

## Testing and evidence

Record what you tested and what happened. For peer testing, note what people did or said separately from your interpretation, keep it non-identifying, and record the revisions you made and how you verified them.

- **Nov 27, checkpoint 1, phone (iPhone, Safari) and desktop.** Public link opened. Developer saw: a clear line between the wavy scenery and the bottom of the screen. Cause: `meet` scaling left the page background showing below the scene. Changed: scenery now bleeds past the viewBox. Re-verified by Developer on phone: looks right. Remaining: a faint line just above Safari's bottom toolbar (likely toolbar tint vs. page background); tried matching the page background to the ground color and adding `theme-color`; on the phone the bottom bar turned black, so that change was reverted. Developer decision: keep the line (it sits over browser UI the player won't tap, same as in Project 4). Checkpoint 1 passed.
- **Nov 27, checkpoint 2, headless Chrome on desktop (agent test; Developer phone test pending).** Scripted tap on each of the 12 objects: all reported the tap and started their animation; taps on sky and ground did nothing; 0 script errors. Hit targets 47-90 px at a 390 px-wide phone. Screenshots at 900x600 and 600x1000 show the full scene with no cropping. Changes during the test: pond centre lightened (read as a ring). Not yet verified: feel of the animations, touch on a real phone, landscape.
- **Nov 27, checkpoint 3, headless Chrome on desktop (agent test; Developer phone test pending).** Ran the real `main.js` with scripted taps. Non-target taps (decoy tree, moon, a star, a mushroom): no ghost, indicator unchanged. Lantern: ghost 1 revealed, indicator 1 of 4. Lantern again: no second ghost. Big tree: ghost 2 revealed, indicator 2 of 4. Taps afterward still work. 0 script errors. Screenshot shows both ghosts resting in view and the indicator filled 2 of 4. Found during the test: the floating header overlapped star 3. Fix at the rule level: header now occupies its own space and the scene fills the rest (see spec layout model). Not yet verified: reveal animation feel on a real phone, touch, landscape, ghost 2 emerging from behind the tree (only the end state was captured).
- **Nov 27, checkpoint 3, Developer's phone (Safari).** Developer reported: both ghosts work. Pond move from checkpoint 2 confirmed on the phone and liked (the earlier "no change" was most likely a cached copy). Checkpoints 2 and 3 passed on the phone for the tested behavior; landscape and animation feel were not specifically reported.
- **Nov 27, checkpoint 4, headless Chrome on desktop (agent test; Developer phone test pending).** Ran the real game with a scripted tap sequence, 10 checks, all passed, 0 script errors: stray taps with no progress do nothing; m1,m2 lights 2; a tap on the moon resets the mushrooms; m1 then star1 resets mushrooms and starts stars at step 1; star2 then star4 resets stars; repeating m1 restarts at step 1; completing mushrooms reveals ghost 3; completing stars reveals ghost 4; taps after solving change nothing; ghosts 1-2 still work (4 of 4 on the indicator). Screenshot shows all 4 ghosts, 4 icons filled, solved mushrooms and stars lit. Headless Chrome's test clock froze transitions mid-way (mushrooms looked dim); forcing them to finish showed all three lit identically, so this is a test artifact, not confirmed on a phone. Not yet verified: whether a new player can learn the order without reading (the real test, checkpoint 6), animation feel, touch.
- **Nov 27, checkpoint 4, Developer's phone (Safari).** Developer reported: everything works (order puzzles, reset rule, lit states, ghosts 3 and 4). Not yet tested on a player who has not seen the game (checkpoint 6).
- **Nov 27, checkpoint 5, headless Chrome on desktop (agent test; Developer phone test pending).** Ran the real game on the browser's virtual clock, 15 checks, all passed, 0 script errors: no hint at start or before 15 s idle; hint on the lantern after ~16 s; any tap clears it and restarts the wait; after ghost 1 the hint moves to the big tree, then the first mushroom; with the mushroom puzzle in progress it points at the next step (mushroom 2); then the first star; no sparkles until all 4 are found; then the indicator glows, 16 sparkles appear after the last reveal, and no hints appear afterward. Screenshots show the hinted star 4 and the celebration (paused mid-animation, since the test clock freezes animations). Not yet verified: whether the glow is noticeable enough on a phone, whether 15 s feels right, and the sparkle size (they look small and quiet). These are what the playtest should tell us.
- **Nov 27, checkpoint 5, Developer's phone (Safari).** Developer reported: works. Requested change: tapping the background must not clear the hint; only tapping an interactable object does. Changed `hints.js` to listen for taps on objects only (spec updated). Re-verified in headless Chrome, 4 checks passed: background taps leave the hint showing; an object tap clears it; a background tap mid-wait does not restart the 15 s wait. Phone re-check pending.
- **Checkpoint 6, informal first playtest (one player, their own phone; date not recorded). Reported by the Developer from memory; the observation sheet was not used.** *What happened (as reported):* the player found all four ghosts and did not need the hint glow. The Developer told them beforehand, in a short explanation, that they were looking for ghosts, and later showed them what a hint looks like; they said the hint was good. Their only feedback: finish it. *Not recorded:* device and browser, times, wrong taps, whether the order puzzles were learned by size or by position, their answers to the sheet's questions. *Developer's interpretation:* the player liked it. *Agent's caution:* this does not meet the spec §3 check as written, because the player was told the goal and shown a hint, and it says nothing about the 15 s hint timing, since they never needed it. It is encouraging evidence that the puzzles are solvable, not proof they are learnable unaided. *Changes made:* none, since no blockers were reported. *Open:* a second player who gets no explanation beyond "play this", with `playtest-sheet.md` filled in, would close the check.
- **Nov 30, checkpoint 7 (sound), headless Chrome with a recording stand-in for Web Audio (agent test; Developer phone test pending). Built on branch `sound`; the snapshot `peer-review-v1` (`b17cbfb`) stays on `main` as the ready peer-review version until the Developer approves the merge.** 14 checks passed: no audio context and no sound before the first tap; the hint appearing makes no sound; the first tap creates the context, resumes it and still produces sound; each object type plays its own sound; order steps rise C5, D5; a wrong step plays the soft reset pair; each ghost reveal plays the four-note sparkle; the all-found chord follows the last reveal; sound keeps working afterward; 0 errors. A separate run with no audio support at all: all 4 ghosts still found, 0 errors. **Not tested, and cannot be from here:** how the sounds actually sound, volume, the real Safari unlock behavior, and the iPhone silent switch.
- **Nov 30, checkpoint 7 (sound), live link on the Developer's iPhone (Safari).** *What the Developer reported:* sound works, except that on the very first tap nothing plays. If the first tap is the tree or lantern, the ghost and animations play but not the sound; the second tap plays sound, and everything after works. *Cause:* iPhone Safari starts the audio context suspended and drops sounds scheduled before it is running; the previous guard only scheduled them early. Desktop Chrome starts running at once, so it never showed there. *Change:* `audio.js` now plays a silent one-sample sound inside the first tap (the standard iOS unlock) and, if the context is not yet running, waits for `resume()` to finish before scheduling the sound. *Re-verification (headless Chrome, iPhone-like test double that is suspended at first, resumes later and drops early sounds):* the previous code reproduced the bug (first tap's 2 sounds dropped, nothing played); the fixed code plays them and drops none; regression run (first tap on the lantern, order steps, reset, solves, all-found chord) all passed with 0 errors. *Pending:* Developer's phone re-check on the live link.
- **Nov 30, checkpoint 7 (sound), diagnosing the silent first tap on the Developer's iPhone (Safari).** After two fixes that did not help (schedule-early guard; silent unlock sound plus wait for `resume()`), I stopped guessing and added a temporary readout (`?debug` on the link: `debug.js`). *What the Developer saw:* before any tap, "no context yet"; after the first tap, every event line (pointerdown, touchend, click) showed `suspended / suspended`; after the second tap, `running`. *Interpretation (Agent):* iPhone Safari ignores audio unlock at finger-down; I only tried at finger-down. The first full tap does not unlock it and later taps work. *Change:* `audio.js` now tries to unlock on `pointerdown`, `pointerup`, `touchend` and `click`, queues any sound requested while still locked (dropped if older than 1.5 s), and plays the queue the moment the context is running (`audio-build-3`). *Re-verification (headless Chrome, test double modeling the observed behavior: resume only works during a finger-lift event):* the new code plays the first tap's reveal after the finger lifts, drops nothing, and plays later taps at finger-down; the stale-queue case drops the late sound; the previous code fails the same model; 0 errors. The double is a simplified model of the phone, not proof. *Pending:* Developer's phone re-check, then remove the debug readout.
- **Nov 30, checkpoint 7 (sound), Developer's iPhone (Safari), live link, after `audio-build-3`.** Developer reported: it works (first tap now plays sound). Temporary `?debug` readout (`debug.js` and its hooks in `audio.js` and `main.js`) removed afterward; re-verified in headless Chrome with the iPhone-model double (first tap on the lantern plays after the finger lifts, later taps play at once, no debug panel even with `?debug`, 0 errors). Checkpoint 7 passed on the Developer's phone. Lesson recorded: two fixes failed before the on-screen readout gave evidence; the cause was iPhone Safari ignoring audio unlock at finger-down.

- **Dec 5, checkpoint 9 (multi-area plumbing), headless Chrome on desktop (agent test; Developer phone test pending).** Ran the real game in a page that taps objects. 10 checks passed, 0 script errors: Area 1 starts with 4 icons, 0 found, no arrow; 3 of 4 found shows no arrow; the 4th shows the arrow; the arrow is not a tappable `.obj`; tapping it loads a placeholder Area 2 with 1 icon, 0 found, none of Area 1's objects or ghosts, and a new scene label; its ghost can be found; no arrow after the last area. Structure change: `main.js` has one `startArea(index)`; `state.onChange` returns an unsubscribe; `state.countFound(ghosts)` replaces the global count; `hints.js` and `ui.js` return a stop function; each area gets a fresh `<svg>`, which drops the old tap listeners. `areas/area2.js` is a placeholder for checkpoint 10. *Not verified:* arrow look, position, and feel on a phone, and Area 1 hints and sound after the change (the hint wait and audio were not re-tested).

- **Dec 5, checkpoint 9 (multi-area plumbing), Developer's phone (Safari), live link.** The first attempt showed no arrow because the change was only on branch `areas` and Pages publishes `main`. Developer chose to merge to `main` (`cfebdc5`); after the rebuild the Developer reported: it works (arrow appears after Area 1 and opens the placeholder Area 2). Checkpoint 9 passed on the phone. Area 1 hint timing and sound after the refactor were not specifically reported.

Format for new entries: use one entry per test: date, checkpoint, device and browser, what happened, what I changed, how I re-verified.

## Simplification reviews

A project this size invites Agents to pile on code. Redirect them away from bloat, stacked patches, obsolete features, and edge cases that a simpler design or code-structure rule would prevent. At the end of Phases 3, 4, and 5, have the Agent identify these problems, then decide yourself what to change. Record what it found, what you decided and why, and the result. Update the architecture in `spec.md` if the structure changes.
