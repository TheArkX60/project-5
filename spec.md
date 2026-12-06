# Specification

> EDITING DIRECTIVE: DEVELOPER AND AGENT EDIT THIS FILE COLLABORATIVELY. THE DEVELOPER MUST REVIEW AND APPROVE ITS CONTENT.

Purpose: Keep a concise, testable description of what the project should do now and how the system is structured to do it.

## Working agreement

Developer: Approve the intended behavior and the system's structure, test directly, understand each part well enough to explain it in your own words, and update this file whenever either changes.

Agent: Read the project documents and inspect the project. Turn the Developer's decisions into acceptance checks without inventing product choices or freezing details that still need testing. Propose structures suited to the project's scope, with their trade-offs, in plain language. Keep the architecture consistent with the actual project and point out where they have drifted apart. Do not restructure the project without the Developer's approval.

When you begin this step, start a fresh chat so its transcript stays clean. For example:

`Read the project documents, inspect the project, and help me specify what the next version should do.`

## Intended experience

*Spirit Scouts* is a solo browser game for phones and computers. The player is a scout (never shown during play; the Spirit Scout appears only in the cutscenes) searching moonlit outdoor areas for lost ghosts. They tap the scenery, see how it responds, and solve small tap puzzles to coax each ghost out. Each ghost plays a short animation with sound and joins their collection.

Per the pitch, the player should:
- **Notice** that every tap gets a response (small animation and sound).
- **Feel** curious, calm, and a little proud. There are no timers, no losing, and nothing scary.
- **Be able to** discover what is tappable, solve the puzzles, find every ghost in the area, and see their count grow.

**Scope as built (Dec 5; the final deadline is Dec 7).** Three areas with 12 ghosts, five puzzle types (discover, order, match, and a chain of puzzles for the finale), two short cutscenes and an ending, all on a public GitHub Pages link for phone and computer. This section first described only Area 1 for the Nov 30 peer review; Areas 2-3, match puzzles, and cutscenes were built after it. What was **not** built is listed under *Later* below. What the Developer has **not yet verified** is listed in `final-checklist.md` and must be stated in the breakdown.

## Behavior and acceptance checks

Status key: **Approved** = Developer decided. **Open** = needs a playable test before it is fixed; only the outcome is checked, not the mechanism.

### 1. Access and start — Approved
- The game opens from a public link with no account, install, or sign-in.
- Check: opening the link on a phone and a desktop browser shows the Area 1 scene with no errors in the console.
- Where sound is included, it starts only after the first tap (browsers block earlier audio). Check: first tap on a fresh load produces sound; nothing plays or errors before it. Sound is added where time allows in this version.
- **Sound as built (Nov 30, verified on the Developer's iPhone, merged to `main`):** all sounds are generated with Web Audio (no files). A plain tap sounds by animation type (bell for pulse, boing for bounce, rustle for wiggle, drips for ripple). A correct order step plays a rising note (step 1, 2, 3...), so the order is also audible. A wrong step plays a soft falling pair. A ghost reveal plays a rising four-note sparkle; all ghosts found plays a warm chord. Hints are silent. If audio is unsupported or fails, the game plays on silently. On iPhone, Web Audio is muted by the ringer/silent switch. **Unlock rule:** iPhone Safari ignores audio unlock at finger-down, so `audio.js` tries to unlock on finger-down, finger-up and click, queues any sound requested while locked, and plays it the moment audio is running (dropped if older than 1.5 s). The first tap's sound therefore plays just after the finger lifts.

### 2. Tap response — Approved
- Tapping any scenery object gives visible feedback. Tapping empty space does nothing harmful.
- Check: every tappable object in Area 1 animates when tapped, and makes a sound where sound has been added. Objects not tappable never look tappable (warm glow is reserved for tappable things).

### 3. Ghosts and puzzles — Approved (from the research puzzle plan; built version below)

| Area | Ghost | Type | What the player does |
|---|---|---|---|
| 1 Moonlit Meadow | 1 | Discover | Tap the glowing lantern (tutorial) |
| 1 | 2 | Discover | Tap the big tree; the ghost is behind it |
| 1 | 3 | Order | 3 mushrooms, smallest to largest |
| 1 | 4 | Order | 4 stars, smallest to largest |
| 2 Lantern Lake | 5 | Discover | The middle of four lily pads hides it under the water |
| 2 | 6 | Match | 2 frogs, 2 fish |
| 2 | 7 | Match | 2 dragonflies, 2 butterflies (the plan said 3 pairs; shells were removed at the Developer's request) |
| 2 | 8 | Order | 4 round stones, smallest to largest; an angular rock is a decoy |
| 3 Glowmoss Cave | 9 | Discover | The fourth of five look-alike boulders hides it |
| 3 | 10 | Match | 2 snails, 2 beetles; the glow-worms are decoys (the plan said 3 pairs) |
| 3 | 11 | Order | 5 wall crystals, smallest to largest (the plan had no decoy here) |
| 3 | 12 | Chain | Order the 3 ceiling drips (small, medium, large), then match the 2 glow-worms |

- Solving a puzzle plays that ghost's reveal (animation plus sound) and marks it found.
- Check: each ghost can be found by a player who has not seen the game, without help from the developer. Found ghosts stay found until the page is closed. **Not yet checked with such a player** (see `final-checklist.md`, part E).
- Failure case (Approved): a wrong tap in an order or match puzzle resets that puzzle gently, with no penalty, message, or loss.
- An area is complete when all its 4 ghosts are found: a small "all found" moment, then a glowing arrow to the next scene.

### 4. Discover puzzles — Approved
- A hidden ghost appears after the player taps the right object (or the right object behind reactive scenery).
- Check: tapping non-target objects never blocks progress; the player can always keep exploring.

### 5. Order puzzles — Approved outcome, mechanism Open
- The player taps a set of objects in the correct sequence to reveal a ghost.
- Check: a player can learn the required order **without reading text**. Partial progress is visibly acknowledged (for example each correct tap responds), and a wrong tap restarts the sequence.
- **Reset rule (Developer decision, Nov 27):** once a puzzle has progress, any tap that is not its next step resets it to zero, including taps on other objects or scenery. With no progress, stray taps do nothing. If the resetting tap is the puzzle's first step, it starts the sequence again at step 1. Applies to every order puzzle.
- **Open:** how the order is shown (size or brightness, a light or sound pattern, or a clue from another object). Decide by testing. **Being tried first:** size, smallest to largest (mushrooms 1-3, stars 1-4). Note: in Area 1 size also matches left-to-right position, so a playtest cannot tell which cue a player used.

### 5b. Match puzzles — Approved outcome, mechanism being tried (Dec 5)
- The player finds pairs of identical objects. Tap one (it lights), then tap its twin (the pair locks and stays lit). A wrong second tap un-lights the first pick with no message or penalty; if that tap is itself a pair member it becomes the new first pick. Locked pairs are never lost. Hints point at the twin of the current pick, or the first unmatched object.
- **Being tried first (Developer default, Dec 5): pairs share a silhouette and color.** Each kind of object has its own shape and color, so a pair is never told apart by color alone. The first look, a grid of small abstract lanterns, was changed at the Developer's request to scattered creatures where they would naturally be (bank, lake, sky, cave floor). Decide by watching someone play and record the result here.

### 5c. Sets that come and go, locks, and chains (Dec 5; Developer decisions)
Goal: an area shows one puzzle at a time, and things never pop in or out abruptly. Area data controls it with two optional fields on an object, each naming a ghost and taking effect when that ghost is found:
- `arrives: { after: '<ghostId>', from: 'hidden' | 'dim' }`: not tappable until that ghost is found. Before then it is hidden (`hidden`) or dim (`dim`); then it fades in or lights up gently and stays.
- `retires: { after: '<ghostId>', to: 'gone' | 'dim' }`: tappable until that ghost is found. Then it fades out and is removed (`gone`), or dims and becomes untappable (`dim`).
(These replaced four separate fields, `appearsAfter`, `wakesAfter`, `goesAfter`, and `calmAfter`, in the Phase 5 simplification; behavior is unchanged.)
A puzzle can be locked with `requires: '<ghostId>'` in its config, so taps cannot start it early. Puzzles can be chained (`puzzles/chain.js`): the Area 3 finale is an order puzzle (the drips) and then a match puzzle (the worms). Hints depend on ghost order: they point at the first unfound ghost, which is always one whose objects are already visible and unlocked.

### 6. Hints — Approved outcome, mechanism Open
- A stuck player can get help without reading and without penalty.
- Check: for each unfound ghost, a new player who is stuck can get a nudge toward the right area or objects, and using it has no cost.
- **Being tried first (Developer decision, Nov 27): idle glow.** After 15 seconds with no tap on a tappable object, the next step toward the first unfound ghost glows and swells (motion, not just color). For an order puzzle it points at the next step, so the hint reveals the sequence one object at a time. Only a tap on a tappable object clears it and restarts the wait (Developer decision: tapping the background shows the player is still stuck, so it must not dismiss the hint). It is free and silent. Idea behind it: a lost ghost unintentionally helping the player find it. A hint button is the fallback if playtesting shows the glow goes unnoticed. The 15 s delay is a first guess to tune by testing.
- **All found:** when the last ghost of an area is found, the indicator glows and white sparkles drift outward after the reveal, then the arrow to the next scene appears. The scene stays playable.

### 7. Collection indicator — Approved
- A visible, non-text-heavy indicator shows how many of the area's ghosts are found (for example 2 of 4 ghost icons filled in).
- Check: it updates immediately when a ghost is found, and is readable on a phone screen.

### 7b. Cutscenes and ending (added Dec 5; Developer decisions) — Approved
- Short wordless scenes play when an area is complete and the player taps the glowing arrow: meadow to lake, lake to cave, and the ending. Tapping a scene skips it (a tap in the first 0.4 s is ignored); with reduced motion it jumps to its end and moves on.
- **The Spirit Scout appears (Developer decision):** a regular ghost in a scout outfit (round hat with a band, neckerchief). He appears only in cutscenes, never in the puzzles. This changes the pitch, which said the scout is never shown on screen. One ghost points the way (a sparkle trail toward a faraway glow), the Scout tips his hat, and they drift off. In the ending he leads all twelve ghosts home to a cozy, rounded cottage under the moon, the windows light as they go in, and he waves his hat at the player; then a replay arrow (a page reload) appears.
- Sound reuses the existing generated sounds only, with no music (Developer decision): a sparkle for the trail, the pulse tap for the tipped hat, a rising note for each of the 12 ghosts going into the house, climbing so the last ghost gets the highest note with the all-found chord and nothing plays after (Developer's idea), timed from the scene data to the moment each ghost reaches the door.
- Each scene is data in `cutscenes/*.js`; the two between-area scenes are built by one shared helper (`crossing.js`) from their own scenery, glow, and ghost positions, so their timing, hat tip, sounds, and sparkle trail cannot drift apart. `cutscenes.js` plays a scene with the Web Animations API and uses timers so it cannot get stuck.
- Check: scenes start only from the arrow, can always be skipped, never block the game, and contain no text.

### 8. Accessibility and responsiveness — Approved
- Layout fits phone portrait and landscape and desktop with no horizontal scroll and nothing cut off.
- Tap targets are large enough for fingers (target at least 44 px). Mouse and touch both work.
- Little or no reading is required to play. Information is not carried by color alone (tappable things also differ by shape or motion).
- Check: tested on a real phone and a desktop browser. Sound is part of the intended experience and recommended: every tap response and ghost reveal is designed to be both visual and audible. For this first test, the visual response is the minimum that must work, and sound is added where time allows. Sound-off play must still work: a ghost find is noticeable from animation alone.

### Later (not built; kept for the full game)
The collection screen with tap-to-replay; saving found ghosts between visits; a hint button (the idle glow is the only hint); background music; a fourth area; cause-and-effect puzzles; new ghost designs.

## Architecture

**Status: updated by the Agent on Dec 5 to match the built game; needs Developer review.** Plain HTML, CSS, and JavaScript with SVG shapes, no framework, no build step, hosted on GitHub Pages (as in the pitch).

### Overview

```
index.html
   |
   v
main.js  (starts game, wires input)
   |-- state.js   (found ghosts; the one source of truth)
   |-- scene.js   (draws an area from data, handles taps)
   |-- puzzles/   (discover.js, order.js, match.js, chain.js)
   |-- cutscenes.js  (plays a scene; scenes are data in cutscenes/)
   |-- audio.js   (Web Audio: unlock on first tap, play named sounds)
   |-- ui.js      (collection indicator)
   |-- hints.js   (idle nudge toward the next step of the first unfound ghost)
   |-- ghost.js   (the ghost's drawing, shared by scene and indicator)
   |-- areas/     (area1.js, area2.js, area3.js: data for objects, ghosts, puzzles)
   '-- cutscenes/ (meadowToLake.js, lakeToCave.js, ending.js: scene data; crossing.js builds the two between-area scenes; parts.js: shared helpers)
```

- **Area data** describes the scenery objects, which are tappable, and the ghosts with their puzzle type and parameters.
- **Puzzle modules** each own the rules of one puzzle type and report 'solved', 'progress', 'reset', or nothing.
- **Scene** draws whatever the area data says and routes taps to the right object and puzzle.

### Data and state

- Area content (objects, ghosts, puzzle settings): lives in `areas/*.js`; never changes while playing.
- Found ghosts: `state.js`; the single source of truth. The collection indicator reads from it and never keeps its own copy.
- Puzzle progress (for example how many order taps are correct): lives inside that puzzle module and resets when the puzzle resets.
- Nothing is saved between visits in this version (stretch goal).

### Interaction loop

Tap → scene finds the tapped object → object plays its tap response → if it belongs to a puzzle, that puzzle checks the tap → on solve, state marks the ghost found → ghost reveal plays → indicator updates from state.

### Visual and content rules

From the pitch (working branding, may change):
- Palette: night navy `#141B3C`, indigo `#2A2F6B`, soft-white ghosts `#F5F7FF`. Warm yellow `#FFD86B` and peach `#FFB48A` are the only warm colors and mark tappable things.
- Type: Fredoka for titles, Nunito for text (check font licenses and self-host or load from Google Fonts).
- Art: simple geometric shapes only; no AI-generated or found art. Ghosts are the brightest element.
- **Logo (built Dec 5; Developer chose the Scout version):** a round scout badge: an indigo felt disc with a yellow stitched border, a night-sky face with stars and hills, the title "SPIRIT SCOUTS" arched over the top in Fredoka, and a white ghost in the scout hat and neckerchief at the center, the same character as the cutscene Scout. `logo.svg` is self-contained (Fredoka is embedded); `favicon.svg` is the same badge without the title, used as the browser tab icon and as a small badge in front of the title in the game header (1.5 times the text height, with negative margins so the header grows by at most 1 px); `breakdown/logo.png` is a 1024 px render for the breakdown. All of it is drawn from simple shapes by the Agent; there is no AI-generated or found art. The pitch described a plain ghost; the hat version replaces it.
- Sound: as built, every sound is generated with Web Audio, so there are no sound files and nothing to license.
- Motion and sound are gentle; nothing sudden or scary.

### Structure rules

- A new area is a new data file, not new code. A new ghost is a data entry.
- A new puzzle type is a new module with the same small interface (handle a tap; report solved or reset).
- Layout model: a header (title and ghost indicator) on top, the scene fills the rest of the screen. Nothing floats over the scene box, so the HUD never covers a tappable object.
- The scene is a 400x300 box scaled to fit the screen. Tappable objects stay inside it so they are never cropped; background scenery may bleed past it to fill any screen shape. Each tappable object has an invisible hit circle of at least 44 px on a phone.
- Shared look (colors, sizes, glow, tap animation) is defined once in CSS variables and shared styles, not repeated per object.
- Sounds are called by name from `audio.js`; nothing else touches the audio API.
- Credit every external asset and sound in `research.md` or the breakdown when it is added. As built, the only external asset is the Fredoka font (SIL Open Font License, `fonts/FREDOKA-OFL.txt`).

### Decisions and changes

- **Scope of first public version:** one full area before building more. Alternatives: three areas, or two. Chosen because the project started late and peer review is Nov 30; one polished area tests the art style and puzzle clarity, the main risks. (Developer decision.)
- **Data-driven areas and puzzle modules** over hard-coded scenes: a trade-off of slightly more setup now for much cheaper areas 2-3. (Proposed.)
- **Open puzzle mechanisms** (order display, hints) are left to playable tests so the spec does not claim untested behavior.
- **Scope grew from one area to three (Developer decision, after the Nov 30 peer-review snapshot):** peer review produced no fixes beyond "finish the game", so the remaining week went to Areas 2 and 3, then cutscenes. The cost is that less of the later content has been tested with a first-time player.
- **The Spirit Scout appears in cutscenes (Developer decision, Dec 5):** this changes the pitch's "never shown on screen". The scout is still never shown while solving puzzles.
- **Sets of objects come and go** (section 5c) instead of showing every object at once, after the Developer found Area 2 too crowded. This added four small rules to the area data, which the Phase 5 simplification merged into two (`arrives` and `retires`).
- **Page tests live in `tests/`** (added Dec 5) so results can be rerun; they run in desktop headless Chrome only.
