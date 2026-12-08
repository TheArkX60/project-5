# Project Breakdown

> EDITING DIRECTIVE: THE DEVELOPER WRITES THIS FILE AND MAY ASK THE AGENT FOR HELP. THE DEVELOPER MUST REVIEW AND APPROVE ITS CONTENT.

<p align="center"><img src="logo.png" alt="Spirit Scouts logo: a round scout badge with a ghost wearing a scout hat" width="200"></p>

# Spirit Scouts

Noah Rutledge
AET 330T AI Explorations, Fall 2026
December 7, 2026

Try it: https://thearkx60.github.io/project-5/
Repository: https://github.com/TheArkX60/project-5

<p align="center"><img src="shot-meadow.png" alt="Area 1, the Moonlit Meadow, with three ghosts found" width="300"></p>

## Overview

*Spirit Scouts* is a short, gentle puzzle game for phones and computers. You search three moonlit places for twelve lost ghosts. You tap the scenery to see how it reacts, and you solve small tap puzzles (find the hidden one, tap things in order, match the pairs) to coax each ghost out. Each ghost appears with a little animation and sound. It is meant for anyone from young kids to adults, with no reading, no timers, no losing, and nothing scary. I built it because Project 4 was the one I enjoyed most, and I wanted to grow its ghosts, tap-triggered stories and sounds into a full game that is entirely mine.

## Goals

**Experience goals (from the pitch).** Every tap gets a response. Each area looks and sounds different. Players feel curious, calm and a little proud. They can discover what is tappable, solve order and match puzzles, find every ghost in an area, and watch their count grow.

**Technical goals (from the pitch).** Run in a browser with touch and mouse from a public link. Structure the game so a new area is mostly data, not new code. Make polished scenery from simple geometric shapes only. Make sound from free or generated sources. Work from phone to desktop, with large touch targets and hints.

**What changed after the pitch.**

| Goal or plan | Result |
|---|---|
| 3 areas, 4th as stretch | 3 areas, 12 ghosts. No fourth area. |
| Puzzle types: discover, order, match likely | Discover, order, match, plus a chained finale. Match became core after the pitch review. |
| Scout never shown on screen | The Spirit Scout appears in the cutscenes and ending, never during puzzles. |
| Collection screen with tap-to-replay (added to core after pitch review) | Not built. The ghost counter at the top is the only collection display. |
| Saving between visits, background music, other stretch goals | Not built. I decided music was not necessary. |
| Logo and branding | Built: a round scout badge, drawn from shapes. |
| Schedule: Area 2 by Nov 16 | Slipped. No code was written in Phases 2–3. Area 1 went public on Nov 27, and Areas 2–3 and the cutscenes were built after the Nov 30 peer review. |

## Starting point and tech stack

I started from scratch. Project 4 inspired the ideas (tap-triggered animations, ghosts, order puzzles), but I did not reuse its code or ghost drawings.

- **HTML, CSS and JavaScript with SVG shapes, no framework and no build step.** It is simple, I already know it, and every shape in the game can be drawn and animated without image files. The whole game is about 1,600 lines.
- **Web Audio API for all sound.** Every sound is generated in the browser on a C major pentatonic scale, so notes always sound pleasant together and there are no sound files or licenses to track.
- **GitHub Pages** for the public link, because it is free and static.
- **Fredoka** (SIL Open Font License), self-hosted, for titles. Nunito was planned for body text, but the game uses almost no text, so it was never added.
- **Claude Code** (the only AI tool I used) for planning, building, testing and documenting.
- **Headless Chrome and a small Python script** to run the test pages in `tests/`.

## Design

**Look.** The game is set at night so the white ghosts are always the brightest thing on screen. The palette is deep navy (`#141B3C`) and indigo (`#2A2F6B`), with soft-white ghosts (`#F5F7FF`). Warm yellow (`#FFD86B`) and peach (`#FFB48A`) are the only warm colors, and they are reserved for things you can tap, so the player learns "glow means touch." Everything is drawn from simple, rounded geometric shapes, with no AI-generated or found art. Each area has its own scenery and shape language: round lily pads and frogs at the lake, rounded boulders, crystals and critters in the cave.

| Area 1: Moonlit Meadow | Area 2: Lantern Lake | Area 3: Glowmoss Cave |
|---|---|---|
| <img src="shot-meadow.png" width="190" alt="Meadow"> | <img src="shot-lake.png" width="190" alt="Lake with a frog pair being matched"> | <img src="shot-cave.png" width="190" alt="Cave with lit crystals and three ghosts"> |

*The meadow with three ghosts found; the lake mid-match, with one frog lit and the first ghost found; the cave near the finale, with the crystals lit.*

**How I kept it consistent.** The colors, glow and tap animation are defined once as CSS variables and shared styles rather than per object. The layout is one rule: a header with the title and ghost counter, and below it a 400×300 scene scaled to fit, so nothing floats over a tappable object. Each tappable object has an invisible tap circle of at least 44 px. An automated layout test checks this for every area (see Testing).

**Interaction.** Every tap on scenery animates and sounds, and tapping empty space does nothing. A wrong tap in an order or match puzzle resets it quietly, with no message, no penalty and no losing. Order puzzles are learned from size alone (smallest to largest), and each correct step plays a higher note, so the order is audible too. Match puzzles use pairs that share a silhouette and color. If the player is stuck, the next step glows and swells after 15 seconds without tapping an object.

**Logo.** A round indigo felt badge with a yellow stitched border, a night sky with stars and hills, "SPIRIT SCOUTS" arched across the top, and a ghost in a scout hat and neckerchief at the center. It is the same character as the cutscene Scout. The same badge is the browser-tab icon and sits in the game's header.

<p align="center"><img src="shot-ending.png" alt="The Spirit Scout beside the cottage in the ending" width="220"></p>

*The Spirit Scout and the cottage in the ending (an early frame, before the ghosts walk in).*

## How the system works

In plain terms: every area is a data file that lists its scenery, which objects can be tapped, and its ghosts with their puzzle type. A small set of shared parts reads that data and runs the game, so I never wrote Area 2 or Area 3 as new logic, only as new data.

<p align="center"><img src="architecture.svg" alt="Diagram of main.js connected to the area data, state, indicator, scene, puzzles, hints and audio modules" width="640"></p>

**The interaction loop.** A tap lands on the scene. `scene.js` works out which object was tapped and plays its tap animation. `main.js` offers the tap to each puzzle. Each puzzle module owns the rules of one type and answers "solved," "progress," "reset" or nothing. When a puzzle is solved, `state.js` marks the ghost found, the ghost's reveal plays, and the counter updates from state. One sound plays per tap, with the most important winning: reveal, then a correct step, then a reset, then the plain tap sound.

**State.** Area content never changes while playing. The only game state is which ghosts are found (`state.js`, the single source of truth, which the counter reads and never copies), plus each puzzle's own progress, which resets with the puzzle. Nothing is saved between visits.

**Keeping it lean.**
- A new area is a new data file. A new ghost is a data entry. A new puzzle type is a new module with the same small interface.
- Two small rules in the area data (`arrives` and `retires`) handle every "this set fades in" or "that set leaves" case, so the game shows one puzzle at a time. They replaced four earlier, overlapping rules in the final cleanup.
- Both between-area cutscenes are built by one shared helper from their own data, so their timing cannot drift apart.
- No libraries, no build step, no image files, and no sound files.

## Process and key decisions

**From pitch to result.** I pitched two ideas and chose the puzzle game. The pitch review raised two concerns, that the game needed a story and that the puzzles might make it too short. I responded with a research step: a story told in order, zone by zone with short wordless scenes, a deliberately short game whose replay value would be seeing the ghosts again, and a plan of 3 areas with 4 ghosts each. Phases 2 and 3 produced documents but no code, so the schedule slipped by about three weeks. The first build was Area 1, on a public link on Nov 27, tested on my iPhone and snapshotted for peer review on Nov 30. I then spent the final week on Areas 2 and 3, the cutscenes, the logo, a test suite and a cleanup pass.

**Decision 1: one polished area first.**
- *Alternatives:* build all three areas thinly, or two.
- *Chose:* one complete area before building more.
- *Why:* I started building late, and one area would test the two biggest risks, the art style and puzzle clarity, before I invested in more.
- *Result:* Area 1 held up on a phone, and the data-driven structure made Areas 2–3 much cheaper to add.

**Decision 2: 3 areas × 4 ghosts, not more areas or more ghosts per area.**
- *Alternatives:* more ghosts per area, or more areas.
- *Chose:* 3 areas with 4 ghosts each.
- *Why:* more areas would add art-style risk. In a data-driven game a ghost is a small entry that can be cut individually if time runs short.

**Decision 3: less on screen at once.**
- *Problem:* my first match-puzzle scenery (a grid of small abstract lanterns) looked wrong to me, then the re-skin as lakeshore creatures was too crowded.
- *Alternatives:* show one match set at a time, cut ghost 7 to two pairs, or have fewer lily pads.
- *Chose:* one puzzle set at a time, with the next set fading in after the last ghost is found. I also removed the shells, so ghost 7 has 2 pairs, not the planned 3.
- *Why:* it kept each scene readable. The cost is that ghost 7 is no harder than ghost 6.
- *Later:* the same idea shaped the cave. The critters settle instead of vanishing and the wall crystals light up, because things appearing and disappearing abruptly felt wrong to me.

**Decision 4: the Spirit Scout appears.**
- *Alternatives:* keep the scout hidden as the pitch said, or add cutscenes with an anonymous ghost.
- *Chose:* when I said there was time for cutscenes, the Agent proposed three wordless scenes with one ghost pointing the way. I replied with a better idea: the player character appears as a Spirit Scout, a ghost in a scout outfit, guiding the ghosts, and in the ending leading all twelve home to a cottage. He is still never shown during puzzles.
- *Why:* it gave the game the story the pitch review asked for, reusing the existing ghost drawing and sounds, with no text and no music. It changed what the pitch said, and I recorded that in the project documents.

**Decision 5: fix the iPhone's silent first tap by finding the cause.**
- *Problem:* on my iPhone, the first tap made no sound.
- *What happened:* two guesses by the Agent did not fix it. I asked it to stop guessing, and it added a temporary on-screen readout, which showed that Safari keeps the audio context suspended through the first touch events.
- *Chose:* queue the sound and play it as soon as audio is running (usually just after the finger lifts), then remove the readout.
- *Lesson:* when a fix fails twice, measure instead of guessing.

**Redirecting the Agent.**
- When I said I did not like how the match puzzles looked, I asked whether ghosts 6 and 7 had to be rethought. The Agent asked what bothered me. I named the grid layout and the small, plain shapes and chose to keep the puzzle and change only the look. It then re-skinned them as scattered lakeshore creatures, which I judged too crowded, and that led to Decision 3.
- The Agent claimed a logo change would "add nothing" to the header's height. A test showed it grew by 2–5 px, so I had it re-measure, and it corrected the badge size so the header stays the same height on phones.

**Cuts.** The collection screen with tap-to-replay, saving, background music, a hint button, the fourth area, cause-and-effect puzzles and new ghost designs.

## Testing and results

**Automated tests** (`tests/`, run with `python tests/run.py`). Right now **118 checks pass and none fail**. They run the real game in headless Chrome and check:
- every puzzle rule, including the reset rules and hints;
- every area's data (unique ids, tap circles inside the scene and at least 44 px, no overlapping tap targets, ghosts spaced apart);
- the game at five screen sizes (no sideways scroll, the header never covers the scene);
- a full playthrough from the first tap to the ending, with no script errors.

These tests found real problems, including two layout overlaps in Area 2, and a bug where sets waited on an animation event that never fires when animations are off, which I fixed with a timer. They cannot check how the game looks or feels, or sound, or real touch.

**Testing on my phone.** After each checkpoint I checked the live link on my iPhone (Safari) and reported what I saw. That is how I found that tapping the background should not clear a hint, an unexplained oval in the lake, the crowding in Areas 2 and 3, the cave not looking like a cave, and problems with the replay arrow and the ending sounds, and each was fixed and re-checked. The silent first tap was also found and fixed there.

**Peer review (Nov 30).** The peer-review version had Area 1 only. Review produced no fixes beyond "finish the game," so the final week went to Areas 2 and 3.

**Compared with my goals.**

| Goal | Status |
|---|---|
| Public link, no install or account | Met. |
| 12 ghosts, 3 areas, discover, order, match puzzles | Met. |
| Every tap responds, with sound | Met on my phone and in the tests. |
| Little or no reading | Met. The only text is the title. |
| Hints so nobody gets stuck | Partly. The idle glow exists, but the 15 s delay was never tuned and I have not tested the hints in Areas 2–3 by hand. |
| A first-time player finds every ghost unaided | **Not verified.** One informal playtest (Area 1, before sound) went well, but I had told that player what to look for. Nobody who has never seen the game has played Areas 2–3. |
| Phone and desktop | Phone portrait (iPhone, Safari) checked by hand. Desktop layouts are checked by the tests only. |
| Stretch goals and collection screen | Not built. |

**Not verified, honestly.** I have not completed `final-checklist.md`. The following have not been checked by a person: landscape, Android, other browsers, hints in Areas 2 and 3, the game with sound off, and "Reduce motion." The tests cannot show how the cutscenes look in motion. On iPhone, sound is muted by the silent switch.

## Reflection

- **Learned:** a data-driven structure paid off. Once Area 1 worked, adding Areas 2 and 3 was mostly content. Testing early on a real phone found problems that desktop tests could not, such as the iPhone audio unlock. Measuring beat guessing when a fix failed twice.
- **Would do differently:** start building in Phase 2 instead of writing documents for three weeks, which cost most of the schedule. Playtest with a stranger early and keep notes on the observation sheet, instead of relying on a memory of it. This situation happened to external factors, but the point still stands.
- **Next:** the collection screen with tap-to-replay, saving found ghosts, a hint button as a fallback for the idle glow, a fourth area, and a testing round with first-time players on several devices.

## Credits and sources

- **Fredoka** font: SIL Open Font License 1.1, Copyright 2016 The Fredoka Project Authors. Self-hosted from the Fontsource package `@fontsource-variable/fredoka` 5.2.10. License text in `fonts/FREDOKA-OFL.txt`.
- **All sounds:** generated in the browser with the Web Audio API in `audio.js`. No sound files or samples.
- **All art, including the logo:** drawn from simple SVG shapes by the Agent under my direction. No AI-generated images or found art.
- **Code:** written with Claude Code. No external libraries or open-source code.
- **References used for inspiration only (no assets or code):** *Thomas Was Alone* (see [Wikipedia](https://en.wikipedia.org/wiki/Thomas_Was_Alone), [PopMatters](https://popmatters.com/171594-thomas-2495756275.html), [Engadget](https://www.engadget.com/2013-05-01-thomas-was-alone-review.html)); *Sonic 3 & Knuckles* and *Sonic Mania* for the story structure (my reference; not verified by the Agent); and my own Project 4.
- **Privacy:** the game collects no data, has no accounts, and stores nothing.
