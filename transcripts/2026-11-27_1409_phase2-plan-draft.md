# Transcript: Draft plan.md from the approved spec (2026-11-27)

**Developer:** Read the project documents and help me draft plan.md from the approved spec.

**Agent:** *(Read AGENTS.md, CLAUDE.md, brief.md, pitch.md, research.md, spec.md, plan.md, breakdown.md, commit-log.txt, and the spec transcript.)*

I drafted `plan.md`. It is a draft until you review it. I only edited the five-week map, checkpoints and testing sections, and left the template text and the simplification section as they were.

- **Five-week map:** I reset it to what's real. Phases 2 and 3 produced documents only, with no code, so the map now treats Area 1 on a public link by Nov 30 as the Phase 4 result. Phase 5 is peer-review fixes first, then Area 2, the match puzzle, the collection screen and Area 3 only as time allows. The honest risk is that Areas 2 and 3 may not fit before Dec 7.
- **Checkpoints:** there are eight, each tied to the spec sections it tests.
  1. GitHub Pages live with a placeholder page.
  2. Scene and tap response.
  3. State, discover puzzles and collection indicator.
  4. Order puzzles.
  5. Hints and the "all found" moment.
  6. First test with a player who hasn't seen the game.
  7. Sound.
  8. The Nov 30 peer-review build.
- **Open mechanisms:** checkpoints 4 and 5 each try one mechanism first (an order cue; an idle glow or a button) and settle it by watching someone play, then record the result in the spec.
- **Cut line:** if you fall behind, drop sound first, then ghost 4's puzzle, then hint polish. The minimum is a visual response, four findable ghosts and the indicator.
- **Testing and evidence:** I added an empty entry format (date, device, what happened, fix, re-check).

Things for you to check:
- The dates assume today, Nov 27, is day one, so checkpoints 4 to 7 are tight.
- The spec's Architecture section still says "Proposed". You said you approve the spec, so I assumed that includes it. Change the label if so.
- The simplification reviews were due at the end of Phases 3, 4 and 5. Phase 3 has passed with nothing to review, so I'd run the first one after peer review. I haven't written that in.
- Fredoka and Nunito licenses are still unverified; checkpoint 1 covers it.

I haven't committed anything.

**Developer:** I think this is good. Commit and tell me what we should do next.

**Agent:** *(Committed `plan.md` as e682497.)*

Committed `plan.md` as e682497. I haven't pushed it, and no transcript was saved for this session yet.

**Next: checkpoint 1, the public link.** Open a fresh chat and use this prompt: `Read the project documents, inspect the project, and help me complete the next checkpoint.`

It puts a live page on the web before any content, so every later checkpoint can be tested on your phone. In that chat we would:
1. Create `index.html` and a CSS file with the palette variables and the fonts.
2. Push to GitHub and turn on Pages. This is the step only you can do, in the repo settings.
3. Open the link on your phone and a desktop browser and check the console for errors.

Before then:
- Save this session's transcript if you want it kept. The plan chat is short, but the project requires one per session.
- Push the commits so GitHub has the spec and plan.

**Developer:** push and save transcript

**Agent:** *(Saved this transcript, committed it, and pushed to origin/main.)*
